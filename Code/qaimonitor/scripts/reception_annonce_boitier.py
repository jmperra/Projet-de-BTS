#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file reception_annonce_boitier.py
@brief Réception MQTT des annonces de boîtiers QAI et enregistrement MariaDB.

@details
Ce script écoute le topic MQTT d'annonce des boîtiers QAI :

qai/boitiers/annonce

À chaque annonce reçue :
- le message JSON est décodé ;
- l'adresse MAC du boîtier est récupérée ;
- la base MariaDB est interrogée ;
- si le boîtier n'existe pas, il est créé ;
- si le boîtier existe déjà, sa date de dernier contact est mise à jour.

La table utilisée est boitier_qai avec mac_wifi comme clé primaire.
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
"""Répertoire contenant le script courant."""

FICHIER_ENV = REPERTOIRE_SCRIPT / "config" / ".env"
"""Fichier contenant les paramètres MQTT et MariaDB."""


# ============================================================================
# Chargement de la configuration
# ============================================================================

load_dotenv(FICHIER_ENV)

MQTT_BROKER = os.getenv("MQTT_BROKER", "vmmonitoring.eryann.lan")
"""Adresse DNS ou IP du broker MQTT."""

MQTT_PORT = int(os.getenv("MQTT_PORT", "8883"))
"""Port MQTT sécurisé TLS."""

MQTT_USER = os.getenv("MQTT_USER")
"""Nom d'utilisateur MQTT du serveur de monitoring."""

MQTT_PASSWORD = os.getenv("MQTT_PASSWORD")
"""Mot de passe MQTT du serveur de monitoring."""

MQTT_CERT = os.getenv("MQTT_CERT", "/etc/mosquitto/certs/server.crt")
"""Certificat utilisé pour vérifier le broker MQTT."""

MQTT_TOPIC_ANNONCE = os.getenv("MQTT_TOPIC_ANNONCE", "qai/boitiers/annonce")
"""Topic MQTT d'annonce des boîtiers."""

MYSQL_HOST = os.getenv("MYSQL_HOST", "localhost")
"""Adresse du serveur MariaDB."""

MYSQL_PORT = int(os.getenv("MYSQL_PORT", "3306"))
"""Port MariaDB."""

MYSQL_DATABASE = os.getenv("MYSQL_DATABASE", "qai_db")
"""Nom de la base de données QAI."""

MYSQL_USER = os.getenv("MYSQL_USER")
"""Utilisateur applicatif MariaDB."""

MYSQL_PASSWORD = os.getenv("MYSQL_PASSWORD")
"""Mot de passe de l'utilisateur applicatif MariaDB."""


# ============================================================================
# Vérification de la configuration
# ============================================================================

def verifier_configuration() -> None:
    """
    @brief Vérifie les paramètres obligatoires.

    @details
    Le script a besoin des identifiants MQTT, du certificat TLS,
    ainsi que des identifiants MariaDB.

    @return Aucun retour.
    @exception RuntimeError Si un paramètre obligatoire est absent.
    """
    variables_obligatoires = {
        "MQTT_USER": MQTT_USER,
        "MQTT_PASSWORD": MQTT_PASSWORD,
        "MQTT_CERT": MQTT_CERT,
        "MYSQL_USER": MYSQL_USER,
        "MYSQL_PASSWORD": MYSQL_PASSWORD,
    }

    for nom, valeur in variables_obligatoires.items():
        if not valeur:
            raise RuntimeError(f"Variable absente dans le .env : {nom}")

    if not Path(MQTT_CERT).exists():
        raise RuntimeError(f"Certificat MQTT introuvable : {MQTT_CERT}")


# ============================================================================
# Fonctions MariaDB
# ============================================================================

def connecter_bdd():
    """
    @brief Ouvre une connexion à la base MariaDB.

    @return Objet connexion MariaDB.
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
    @brief Enregistre ou met à jour un boîtier QAI.

    @details
    La table boitier_qai utilise mac_wifi comme clé primaire.

    Si le boîtier n'existe pas :
    - une nouvelle ligne est créée ;
    - l'état d'appairage est placé à en_attente_appairage ;
    - la date de dernier contact est renseignée.

    Si le boîtier existe déjà :
    - son hostname est mis à jour ;
    - son IP est mise à jour ;
    - sa date de dernier contact est actualisée ;
    - ses états sont mis à jour.

    @param donnees Dictionnaire contenant les données reçues par MQTT.
    @return Aucun retour.
    """
    mac = donnees.get("mac")

    if not mac:
        print("[ERREUR] Message sans adresse MAC")
        return

    hostname = donnees.get("hostname")
    ip = donnees.get("ip")

    etat_appairage = donnees.get("etat", "en_attente_appairage")
    etat_etalonnage = donnees.get("etat_etalonnage", "non_verifie")
    etat_connexion = donnees.get("etat_connexion", "connecte_mqtt")
    qualite_signal_wifi = donnees.get("qualite_signal_wifi")

    connexion = connecter_bdd()
    curseur = connexion.cursor()

    requete_select = """
        SELECT mac_wifi
        FROM boitier_qai
        WHERE mac_wifi = %s
    """

    curseur.execute(requete_select, (mac,))
    resultat = curseur.fetchone()

    if resultat is None:
        requete_insert = """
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
        """

        curseur.execute(
            requete_insert,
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

        print(f"[NOUVEAU] Boîtier ajouté : {mac} - {ip}")

    else:
        requete_update = """
            UPDATE boitier_qai
            SET
                hostname = %s,
                date_dernier_contact = NOW(),
                etat_appairage = %s,
                etat_etalonnage = %s,
                etat_connexion = %s,
                ip = %s,
                qualite_signal_wifi = %s
            WHERE mac_wifi = %s
        """

        curseur.execute(
            requete_update,
            (
                hostname,
                etat_appairage,
                etat_etalonnage,
                etat_connexion,
                ip,
                qualite_signal_wifi,
                mac
            )
        )

        print(f"[MAJ] Boîtier déjà connu : {mac} - dernier contact mis à jour")

    connexion.commit()
    curseur.close()
    connexion.close()


# ============================================================================
# Fonctions MQTT
# ============================================================================

def on_connect(client, userdata, flags, reason_code, properties=None) -> None:
    """
    @brief Callback appelée lors de la connexion au broker MQTT.

    @details
    Si la connexion réussit, le service s'abonne au topic
    d'annonce des boîtiers QAI.

    @param client Client MQTT.
    @param userdata Données utilisateur.
    @param flags Drapeaux MQTT.
    @param reason_code Code de retour de connexion.
    @param properties Propriétés MQTT.
    @return Aucun retour.
    """
    if reason_code == 0:
        print("[MQTT] Connexion réussie")
        client.subscribe(MQTT_TOPIC_ANNONCE)
        print(f"[MQTT] Abonnement au topic : {MQTT_TOPIC_ANNONCE}")
    else:
        print(f"[MQTT] Erreur de connexion : {reason_code}")


def on_message(client, userdata, msg) -> None:
    """
    @brief Callback appelée à la réception d'un message MQTT.

    @details
    Le message reçu est :
    - décodé en UTF-8 ;
    - converti depuis JSON ;
    - transmis à la fonction d'enregistrement ou de mise à jour.

    @param client Client MQTT.
    @param userdata Données utilisateur.
    @param msg Message MQTT reçu.
    @return Aucun retour.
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


def main() -> None:
    """
    @brief Point d'entrée principal du service.

    @details
    Cette fonction :
    - vérifie la configuration ;
    - crée le client MQTT ;
    - force MQTT v3.1.1 ;
    - active TLS ;
    - configure les callbacks ;
    - se connecte au broker ;
    - lance l'écoute continue.

    @return Aucun retour.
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
    print(f"[CONFIG] Broker MQTT : {MQTT_BROKER}:{MQTT_PORT}")
    print(f"[CONFIG] Topic écouté : {MQTT_TOPIC_ANNONCE}")
    print(f"[CONFIG] Base MariaDB : {MYSQL_DATABASE}")

    client.connect(MQTT_BROKER, MQTT_PORT, 60)
    client.loop_forever()


if __name__ == "__main__":
    main()