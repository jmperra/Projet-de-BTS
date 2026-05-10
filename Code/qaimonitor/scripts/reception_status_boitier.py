#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file reception_status_boitier.py
@brief Réception MQTT des états des boîtiers QAI.

Ce service écoute le topic MQTT défini dans config/.env :

MQTT_TOPIC_STATUS=qai/boitiers/+/status

À chaque status reçu :
- le JSON est décodé ;
- la MAC est normalisée ;
- status_mesure est récupéré ;
- l'adresse IP est récupérée ;
- boitier_qai est mis à jour dans MariaDB.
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
    Lit une variable obligatoire depuis le fichier .env.
    Le service s'arrête si la variable est absente.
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
MQTT_TOPIC_STATUS = lire_variable_env("MQTT_TOPIC_STATUS")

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
    Vérifie l'existence du certificat MQTT.
    """

    if not Path(MQTT_CERT).exists():
        raise RuntimeError(f"Certificat MQTT introuvable : {MQTT_CERT}")


# ============================================================================
# Base MariaDB
# ============================================================================

def connecter_bdd():
    """
    Ouvre une connexion MariaDB.
    """

    return mysql.connector.connect(
        host=MYSQL_HOST,
        port=MYSQL_PORT,
        database=MYSQL_DATABASE,
        user=MYSQL_USER,
        password=MYSQL_PASSWORD
    )


def mettre_a_jour_boitier(donnees: dict) -> None:
    """
    Met à jour l'état d'un boîtier QAI dans la table boitier_qai.
    """

    mac = donnees.get("mac")

    if not mac:
        print("[ERREUR] Status sans adresse MAC")
        return

    mac = str(mac).strip().upper().replace("-", ":")

    status_mesure = donnees.get("status_mesure", "stop")
    ip = donnees.get("ip")
    active = donnees.get("active", False)

    connexion = connecter_bdd()
    curseur = connexion.cursor()

    try:
        requete = """
            UPDATE boitier_qai
            SET
                status_mesure = %s,
                ip = %s,
                etat_connexion = %s,
                date_dernier_contact = NOW()
            WHERE mac_wifi = %s
        """

        curseur.execute(
            requete,
            (
                status_mesure,
                ip,
                "connecte_mqtt",
                mac
            )
        )

        connexion.commit()

        if curseur.rowcount == 0:
            print(f"[AVERTISSEMENT] Boîtier inconnu en base : {mac}")
        else:
            print(
                f"[STATUS] {mac} | "
                f"status={status_mesure} | "
                f"ip={ip} | "
                f"active={active}"
            )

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
        client.subscribe(MQTT_TOPIC_STATUS)
        print(f"[MQTT] Abonnement au topic : {MQTT_TOPIC_STATUS}")
    else:
        print(f"[MQTT] Erreur de connexion : {reason_code}")


def on_message(client, userdata, msg) -> None:
    """
    Callback appelée à la réception d'un status MQTT.
    """

    try:
        payload = msg.payload.decode("utf-8")
        donnees = json.loads(payload)

        print(f"[MQTT] Status reçu sur {msg.topic}")
        print(json.dumps(donnees, indent=4, ensure_ascii=False))

        mettre_a_jour_boitier(donnees)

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
    Point d'entrée principal du service.
    """

    verifier_configuration()

    client = mqtt.Client(
        callback_api_version=mqtt.CallbackAPIVersion.VERSION2,
        client_id="qaimonitor-status-boitiers",
        protocol=mqtt.MQTTv311
    )

    client.username_pw_set(MQTT_USER, MQTT_PASSWORD)
    client.tls_set(ca_certs=MQTT_CERT)

    client.on_connect = on_connect
    client.on_message = on_message

    print("[DEMARRAGE] Service réception status boîtiers QAI")
    print(f"[CONFIG] Fichier .env : {FICHIER_ENV}")
    print(f"[CONFIG] Broker MQTT : {MQTT_BROKER}:{MQTT_PORT}")
    print(f"[CONFIG] Topic écouté : {MQTT_TOPIC_STATUS}")
    print(f"[CONFIG] Base MariaDB : {MYSQL_DATABASE}")

    client.connect(MQTT_BROKER, MQTT_PORT, 60)
    client.loop_forever()


if __name__ == "__main__":
    main()