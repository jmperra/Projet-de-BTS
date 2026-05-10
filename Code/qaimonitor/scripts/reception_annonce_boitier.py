#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file reception_annonce_boitier.py
@brief Réception MQTT des annonces de boîtiers QAI et enregistrement MariaDB.

Ce service écoute le topic MQTT d'annonce des boîtiers QAI.

À chaque annonce reçue :
- le message JSON est décodé ;
- l'adresse MAC est normalisée ;
- le boîtier est créé s'il n'existe pas ;
- sinon, ses informations sont mises à jour.

La table boitier_qai utilise mac_wifi comme clé primaire.
"""

import json
import os
from pathlib import Path

import mysql.connector
import paho.mqtt.client as mqtt
from dotenv import load_dotenv


# ============================================================================
# Chemins du projet
# ============================================================================

REPERTOIRE_SCRIPT = Path(__file__).resolve().parent
FICHIER_ENV = REPERTOIRE_SCRIPT / "config" / ".env"


# ============================================================================
# Chargement strict de la configuration
# ============================================================================

if not FICHIER_ENV.exists():
    raise RuntimeError(f"Fichier .env introuvable : {FICHIER_ENV}")

load_dotenv(FICHIER_ENV)


def lire_variable_env(nom: str) -> str:
    """
    Lit une variable du fichier .env.

    Le service s'arrête si la variable est absente.
    Cela évite d'utiliser des valeurs codées en dur.
    """

    valeur = os.getenv(nom)

    if valeur is None or valeur.strip() == "":
        raise RuntimeError(f"Variable absente dans le .env : {nom}")

    return valeur.strip()


MQTT_BROKER = lire_variable_env("MQTT_BROKER")
MQTT_PORT = int(lire_variable_env("MQTT_PORT"))
MQTT_USER = lire_variable_env("MQTT_USER")
MQTT_PASSWORD = lire_variable_env("MQTT_PASSWORD")
MQTT_CERT = lire_variable_env("MQTT_CERT")
MQTT_TOPIC_ANNONCE = lire_variable_env("MQTT_TOPIC_ANNONCE")

MYSQL_HOST = lire_variable_env("MYSQL_HOST")
MYSQL_PORT = int(lire_variable_env("MYSQL_PORT"))
MYSQL_DATABASE = lire_variable_env("MYSQL_DATABASE")
MYSQL_USER = lire_variable_env("MYSQL_USER")
MYSQL_PASSWORD = lire_variable_env("MYSQL_PASSWORD")


# ============================================================================
# Vérification complémentaire
# ============================================================================

def verifier_configuration() -> None:
    """
    Vérifie les éléments non contrôlables par os.getenv :
    - existence du certificat MQTT.
    """

    if not Path(MQTT_CERT).exists():
        raise RuntimeError(f"Certificat MQTT introuvable : {MQTT_CERT}")


# ============================================================================
# Base MariaDB
# ============================================================================

def connecter_bdd():
    """
    Ouvre une connexion à MariaDB.
    """

    return mysql.connector.connect(
        host=MYSQL_HOST,
        port=MYSQL_PORT,
        database=MYSQL_DATABASE,
        user=MYSQL_USER,
        password=MYSQL_PASSWORD
    )


def enregistrer_ou_mettre_a_jour_boitier(donnees: dict) -> None:
    """
    Crée ou met à jour un boîtier QAI.

    La requête utilise un UPSERT MariaDB :
    - INSERT lors de la première annonce ;
    - UPDATE lors des annonces suivantes.

    Cela garantit une seule ligne par boîtier grâce à la clé primaire mac_wifi.
    """

    mac = donnees.get("mac")

    if not mac:
        print("[ERREUR] Message sans adresse MAC")
        return

    # Normalisation unique en base :
    # D8-3A-DD-DD-16-44 ou d8:3a:... deviennent D8:3A:DD:DD:16:44.
    mac = str(mac).strip().upper().replace("-", ":")

    hostname = donnees.get("hostname")
    ip = donnees.get("ip")

    etat_appairage = donnees.get("etat", "en_attente_appairage")
    etat_etalonnage = donnees.get("etat_etalonnage", "non_verifie")
    etat_connexion = donnees.get("etat_connexion", "connecte_mqtt")
    qualite_signal_wifi = donnees.get("qualite_signal_wifi")

    requete = """
        INSERT INTO boitier_qai
        (
            mac_wifi,
            hostname,
            date_dernier_contact,
            etat_appairage,
            etat_etalonnage,
            etat_connexion,
            ip,
            qualite_signal_wifi
        )
        VALUES (%s, %s, NOW(), %s, %s, %s, %s, %s)
        ON DUPLICATE KEY UPDATE
            hostname = VALUES(hostname),
            date_dernier_contact = NOW(),
            etat_appairage = VALUES(etat_appairage),
            etat_etalonnage = VALUES(etat_etalonnage),
            etat_connexion = VALUES(etat_connexion),
            ip = VALUES(ip),
            qualite_signal_wifi = VALUES(qualite_signal_wifi)
    """

    connexion = connecter_bdd()
    curseur = connexion.cursor()

    try:
        curseur.execute(
            requete,
            (
                mac,
                hostname,
                etat_appairage,
                etat_etalonnage,
                etat_connexion,
                ip,
                qualite_signal_wifi
            )
        )

        connexion.commit()

        if curseur.rowcount == 1:
            print(f"[NOUVEAU] Boîtier ajouté : {mac} - {ip}")
        else:
            print(f"[MAJ] Boîtier mis à jour : {mac} - {ip}")

    finally:
        curseur.close()
        connexion.close()


# ============================================================================
# MQTT
# ============================================================================

def on_connect(client, userdata, flags, reason_code, properties=None) -> None:
    """
    Callback appelée lors de la connexion MQTT.
    """

    if reason_code == 0:
        print("[MQTT] Connexion réussie")
        client.subscribe(MQTT_TOPIC_ANNONCE)
        print(f"[MQTT] Abonnement au topic : {MQTT_TOPIC_ANNONCE}")
    else:
        print(f"[MQTT] Erreur de connexion : {reason_code}")


def on_message(client, userdata, msg) -> None:
    """
    Callback appelée lorsqu'une annonce de boîtier est reçue.
    """

    try:
        payload = msg.payload.decode("utf-8")
        donnees = json.loads(payload)

        print(f"[MQTT] Message reçu sur {msg.topic}")
        print(json.dumps(donnees, indent=4, ensure_ascii=False))

        enregistrer_ou_mettre_a_jour_boitier(donnees)

    except json.JSONDecodeError:
        print("[ERREUR] Message MQTT non valide : JSON incorrect")

    except mysql.connector.Error as erreur:
        print(f"[ERREUR BDD] {erreur}")

    except Exception as erreur:
        print(f"[ERREUR] {erreur}")


# ============================================================================
# Programme principal
# ============================================================================

def main() -> None:
    """
    Point d'entrée du service.
    """

    verifier_configuration()

    client = mqtt.Client(
        callback_api_version=mqtt.CallbackAPIVersion.VERSION2,
        client_id="qaimonitor-reception-annonces",
        protocol=mqtt.MQTTv311
    )

    client.username_pw_set(MQTT_USER, MQTT_PASSWORD)
    client.tls_set(ca_certs=MQTT_CERT)

    client.on_connect = on_connect
    client.on_message = on_message

    print("[DEMARRAGE] Réception des annonces de boîtiers QAI")
    print(f"[CONFIG] Fichier .env : {FICHIER_ENV}")
    print(f"[CONFIG] Broker MQTT : {MQTT_BROKER}:{MQTT_PORT}")
    print(f"[CONFIG] Topic écouté : {MQTT_TOPIC_ANNONCE}")
    print(f"[CONFIG] Base MariaDB : {MYSQL_DATABASE}")

    client.connect(MQTT_BROKER, MQTT_PORT, 60)
    client.loop_forever()


if __name__ == "__main__":
    main()