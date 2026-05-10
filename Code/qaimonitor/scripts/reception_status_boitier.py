#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file reception_status_boitier.py
@brief Réception MQTT des états des boîtiers QAI.

@details
Ce service écoute les messages MQTT de status publiés par les boîtiers QAI.

Fonctions principales :
- connexion au broker MQTT en TLS ;
- abonnement au topic de status des boîtiers ;
- décodage du payload JSON ;
- normalisation de l'adresse MAC ;
- mise à jour de l'état de connexion du boîtier ;
- mise à jour de l'état de mesure ;
- mise à jour des informations d'étalonnage ;
- mise à jour de la date du dernier contact.

Payload MQTT attendu :

{
    "mac": "D8:3A:DD:DD:16:44",
    "mac_topic": "D8-3A-DD-DD-16-44",
    "hostname": "qai",
    "ip": "192.168.70.13",
    "status_mesure": "etalonnage",
    "active": false,
    "campagne_id": 6,
    "baseline_eco2": 39490,
    "baseline_tvoc": 39351,
    "etat_etalonnage_detail": "etalonnage_en_cours",
    "progression_etalonnage": 42,
    "temps_restant_etalonnage_s": 20880,
    "temps_restant_etalonnage_hms": "05:48:00"
}

@note
Les paramètres techniques sont chargés depuis :
/opt/qai/scripts/config/.env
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
# Chargement configuration .env
# ============================================================================

if not FICHIER_ENV.exists():
    raise RuntimeError(f"Fichier .env introuvable : {FICHIER_ENV}")

load_dotenv(FICHIER_ENV)


def lire_variable_env(nom: str) -> str:
    """
    @brief Lit une variable obligatoire depuis le fichier .env.

    @param nom Nom de la variable d'environnement.
    @return Valeur de la variable sous forme de chaîne.

    @throws RuntimeError Si la variable est absente ou vide.

    @details
    Le service est volontairement strict :
    si une variable obligatoire manque, le service s'arrête immédiatement.
    Cela évite un fonctionnement silencieux avec une configuration incomplète.
    """

    valeur = os.getenv(nom)

    if valeur is None or valeur.strip() == "":
        raise RuntimeError(f"Variable absente dans le .env : {nom}")

    return valeur.strip()


def lire_variable_env_int(nom: str) -> int:
    """
    @brief Lit une variable obligatoire entière depuis le fichier .env.

    @param nom Nom de la variable.
    @return Valeur entière.

    @throws RuntimeError Si la valeur n'est pas convertible en entier.
    """

    valeur = lire_variable_env(nom)

    try:
        return int(valeur)
    except ValueError as erreur:
        raise RuntimeError(
            f"Variable entière invalide dans le .env : {nom}={valeur}"
        ) from erreur


# ============================================================================
# Paramètres MQTT depuis .env
# ============================================================================

MQTT_BROKER = lire_variable_env("MQTT_BROKER")
MQTT_PORT = lire_variable_env_int("MQTT_PORT")
MQTT_USER = lire_variable_env("MQTT_USER")
MQTT_PASSWORD = lire_variable_env("MQTT_PASSWORD")
MQTT_CERT = lire_variable_env("MQTT_CERT")

MQTT_TOPIC_STATUS = lire_variable_env("MQTT_TOPIC_STATUS")

MQTT_KEEPALIVE = int(os.getenv("MQTT_KEEPALIVE", "60"))
MQTT_RECONNECT_MIN_DELAY = int(os.getenv("MQTT_RECONNECT_MIN_DELAY", "5"))
MQTT_RECONNECT_MAX_DELAY = int(os.getenv("MQTT_RECONNECT_MAX_DELAY", "60"))


# ============================================================================
# Paramètres MariaDB depuis .env
# ============================================================================

MYSQL_HOST = lire_variable_env("MYSQL_HOST")
MYSQL_PORT = lire_variable_env_int("MYSQL_PORT")
MYSQL_DATABASE = lire_variable_env("MYSQL_DATABASE")
MYSQL_USER = lire_variable_env("MYSQL_USER")
MYSQL_PASSWORD = lire_variable_env("MYSQL_PASSWORD")


# ============================================================================
# Vérification configuration
# ============================================================================

def verifier_configuration() -> None:
    """
    @brief Vérifie les prérequis de configuration du service.

    @throws RuntimeError Si le certificat MQTT est introuvable.
    """

    if not Path(MQTT_CERT).exists():
        raise RuntimeError(f"Certificat MQTT introuvable : {MQTT_CERT}")


# ============================================================================
# Fonctions utilitaires
# ============================================================================

def normaliser_mac(mac: str) -> str:
    """
    @brief Normalise une adresse MAC.

    @param mac Adresse MAC reçue depuis le payload MQTT.
    @return Adresse MAC en majuscules avec séparateurs deux-points.

    @details
    Accepte les formats :
    - D8:3A:DD:DD:16:44
    - D8-3A-DD-DD-16-44
    """

    return str(mac).strip().upper().replace("-", ":")


def convertir_booleen(valeur) -> int:
    """
    @brief Convertit une valeur booléenne Python en entier SQL.

    @param valeur Valeur à convertir.
    @return 1 si vrai, 0 sinon.
    """

    return 1 if bool(valeur) else 0


# ============================================================================
# Connexion MariaDB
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


# ============================================================================
# Mise à jour boîtier
# ============================================================================

def mettre_a_jour_boitier(donnees: dict) -> None:
    """
    @brief Met à jour l'état d'un boîtier QAI dans MariaDB.

    @param donnees Payload MQTT décodé sous forme de dictionnaire.

    @details
    Champs exploités :
    - mac ;
    - hostname ;
    - ip ;
    - status_mesure ;
    - active ;
    - etat_etalonnage_detail ;
    - progression_etalonnage ;
    - temps_restant_etalonnage_s.

    La colonne date_dernier_contact est mise à jour avec NOW().
    """

    mac = donnees.get("mac")

    if not mac:
        print("[ERREUR] Status sans adresse MAC")
        return

    mac = normaliser_mac(mac)

    hostname = donnees.get("hostname")
    ip = donnees.get("ip")

    status_mesure = donnees.get("status_mesure", "stop")
    active = convertir_booleen(donnees.get("active", False))

    etat_etalonnage = donnees.get("etat_etalonnage_detail", "aucun")
    progression_etalonnage = donnees.get("progression_etalonnage", 0)
    temps_restant_etalonnage_s = donnees.get("temps_restant_etalonnage_s", 0)

    try:
        progression_etalonnage = int(progression_etalonnage)
    except (TypeError, ValueError):
        progression_etalonnage = 0

    try:
        temps_restant_etalonnage_s = int(temps_restant_etalonnage_s)
    except (TypeError, ValueError):
        temps_restant_etalonnage_s = 0

    connexion = connecter_bdd()
    curseur = connexion.cursor()

    try:
        requete = """
            UPDATE boitier_qai
            SET
                hostname = COALESCE(%s, hostname),
                ip = %s,
                status_mesure = %s,
                etat_connexion = %s,
                date_dernier_contact = NOW(),
                etat_etalonnage = %s,
                progression_etalonnage = %s,
                temps_restant_etalonnage_s = %s
            WHERE mac_wifi = %s
        """

        curseur.execute(
            requete,
            (
                hostname,
                ip,
                status_mesure,
                "connecte_mqtt",
                etat_etalonnage,
                progression_etalonnage,
                temps_restant_etalonnage_s,
                mac
            )
        )

        connexion.commit()

        if curseur.rowcount == 0:
            print(f"[AVERTISSEMENT] Boîtier inconnu en base : {mac}")
        else:
            print(
                f"[STATUS] {mac} | "
                f"hostname={hostname} | "
                f"ip={ip} | "
                f"status={status_mesure} | "
                f"etalonnage={etat_etalonnage} | "
                f"progression={progression_etalonnage}% | "
                f"reste={temps_restant_etalonnage_s}s"
            )

    finally:
        curseur.close()
        connexion.close()


# ============================================================================
# Callbacks MQTT
# ============================================================================

def on_connect(client, userdata, flags, reason_code, properties=None) -> None:
    """
    @brief Callback appelée lors de la connexion MQTT.

    @param client Client MQTT.
    @param userdata Données utilisateur.
    @param flags Drapeaux MQTT.
    @param reason_code Code de retour MQTT.
    @param properties Propriétés MQTT optionnelles.
    """

    if reason_code == 0:
        print("[MQTT] Connexion réussie")

        client.subscribe(MQTT_TOPIC_STATUS)

        print(f"[MQTT] Abonnement au topic : {MQTT_TOPIC_STATUS}")

    else:
        print(f"[MQTT] Erreur de connexion : {reason_code}")


def on_disconnect(client, userdata, disconnect_flags, reason_code, properties=None) -> None:
    """
    @brief Callback appelée lors d'une déconnexion MQTT.

    @param client Client MQTT.
    @param userdata Données utilisateur.
    @param disconnect_flags Drapeaux de déconnexion.
    @param reason_code Code de déconnexion.
    @param properties Propriétés MQTT optionnelles.
    """

    print(f"[MQTT] Déconnexion : {reason_code}")


def on_message(client, userdata, msg) -> None:
    """
    @brief Callback appelée à la réception d'un message MQTT.

    @param client Client MQTT.
    @param userdata Données utilisateur.
    @param msg Message MQTT reçu.

    @details
    Le message est décodé en UTF-8, converti depuis JSON,
    puis transmis à mettre_a_jour_boitier().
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
    @brief Point d'entrée principal du service reception_status_boitier.

    @details
    Initialise :
    - la vérification de configuration ;
    - le client MQTT ;
    - l'authentification MQTT ;
    - TLS ;
    - les callbacks ;
    - la boucle MQTT bloquante.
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
    client.on_disconnect = on_disconnect
    client.on_message = on_message

    client.reconnect_delay_set(
        min_delay=MQTT_RECONNECT_MIN_DELAY,
        max_delay=MQTT_RECONNECT_MAX_DELAY
    )

    print("[DEMARRAGE] Service réception status boîtiers QAI")
    print(f"[CONFIG] Fichier .env : {FICHIER_ENV}")
    print(f"[CONFIG] Broker MQTT : {MQTT_BROKER}:{MQTT_PORT}")
    print(f"[CONFIG] Topic status : {MQTT_TOPIC_STATUS}")
    print(f"[CONFIG] Certificat MQTT : {MQTT_CERT}")
    print(f"[CONFIG] Base MariaDB : {MYSQL_DATABASE}")

    client.connect(
        MQTT_BROKER,
        MQTT_PORT,
        MQTT_KEEPALIVE
    )

    client.loop_forever()


if __name__ == "__main__":
    main()