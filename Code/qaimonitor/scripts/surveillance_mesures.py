#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file surveillance_mesures.py
@brief Surveillance automatique des mesures QAI.

@details
Ce service vérifie périodiquement que les boîtiers associés à une campagne
active publient bien des mesures.

Le service utilise la colonne boitier_qai.date_derniere_mesure, mise à jour
par reception_mesures.py à chaque mesure reçue.

Principe :
- rechercher les campagnes actives ;
- rechercher les pièces associées à un boîtier ;
- lire la fréquence d'échantillonnage de la campagne ;
- lire les seuils CO2 de la campagne ;
- calculer le délai maximal autorisé sans mesure ;
- si la dernière mesure est absente ou trop ancienne :
  - publier la configuration complète vers le boîtier ;
  - publier une commande START ;
  - journaliser la relance automatique.

Le délai maximal autorisé est calculé ainsi :

delai_max = frequence_echantillonnage * QAI_RELANCE_MULTIPLICATEUR_ECHANTILLONNAGE

La configuration est lue strictement depuis :

/opt/qaimonitor/scripts/config/.env
"""

import json
import os
import time
from datetime import datetime, timedelta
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
    @brief Lit une variable d'environnement obligatoire.

    @details
    Le service s'arrête si une variable obligatoire est absente ou vide.
    Cela évite d'avoir des paramètres codés en dur dans le script.

    @param nom Nom de la variable attendue dans le fichier .env.
    @return Valeur de la variable.
    @throw RuntimeError Si la variable est absente ou vide.
    """

    valeur = os.getenv(nom)

    if valeur is None or valeur.strip() == "":
        raise RuntimeError(f"Variable absente dans le .env : {nom}")

    return valeur.strip()


def lire_variable_env_int(nom: str, minimum: int = 0) -> int:
    """
    @brief Lit une variable d'environnement entière obligatoire.

    @param nom Nom de la variable attendue.
    @param minimum Valeur minimale autorisée.
    @return Valeur entière.
    @throw RuntimeError Si la variable est absente, vide ou invalide.
    """

    valeur = lire_variable_env(nom)

    try:
        entier = int(valeur)

    except ValueError as erreur:
        raise RuntimeError(
            f"Variable entière invalide dans le .env : {nom}={valeur}"
        ) from erreur

    if entier < minimum:
        raise RuntimeError(
            f"Variable trop petite dans le .env : {nom}={entier}"
        )

    return entier


MQTT_BROKER = lire_variable_env("MQTT_BROKER")
MQTT_PORT = lire_variable_env_int("MQTT_PORT", 1)
MQTT_USER = lire_variable_env("MQTT_USER")
MQTT_PASSWORD = lire_variable_env("MQTT_PASSWORD")
MQTT_CERT = lire_variable_env("MQTT_CERT")
MQTT_KEEPALIVE = lire_variable_env_int("MQTT_KEEPALIVE", 10)
MQTT_RECONNECT_MIN_DELAY = lire_variable_env_int(
    "MQTT_RECONNECT_MIN_DELAY",
    1
)
MQTT_RECONNECT_MAX_DELAY = lire_variable_env_int(
    "MQTT_RECONNECT_MAX_DELAY",
    MQTT_RECONNECT_MIN_DELAY
)

MYSQL_HOST = lire_variable_env("MYSQL_HOST")
MYSQL_PORT = lire_variable_env_int("MYSQL_PORT", 1)
MYSQL_DATABASE = lire_variable_env("MYSQL_DATABASE")
MYSQL_USER = lire_variable_env("MYSQL_USER")
MYSQL_PASSWORD = lire_variable_env("MYSQL_PASSWORD")

QAI_RELANCE_MULTIPLICATEUR_ECHANTILLONNAGE = lire_variable_env_int(
    "QAI_RELANCE_MULTIPLICATEUR_ECHANTILLONNAGE",
    1
)

QAI_INTERVALLE_SURVEILLANCE_RELANCE = lire_variable_env_int(
    "QAI_INTERVALLE_SURVEILLANCE_RELANCE",
    1
)

QAI_ID_TECHNICIEN_SYSTEME = lire_variable_env_int(
    "QAI_ID_TECHNICIEN_SYSTEME",
    1
)

QAI_DELAI_ENTRE_CONFIG_ET_START = int(
    os.getenv("QAI_DELAI_ENTRE_CONFIG_ET_START", "1")
)


# ============================================================================
# Vérification configuration
# ============================================================================

def verifier_configuration() -> None:
    """
    @brief Vérifie les éléments externes nécessaires au service.

    @details
    Vérifie notamment l'existence du certificat MQTT TLS.

    @throw RuntimeError Si le certificat MQTT est introuvable.
    """

    if not Path(MQTT_CERT).exists():
        raise RuntimeError(f"Certificat MQTT introuvable : {MQTT_CERT}")


# ============================================================================
# Fonctions utilitaires
# ============================================================================

def normaliser_mac_topic(mac_wifi: str) -> str:
    """
    @brief Convertit une adresse MAC en format compatible topic MQTT.

    @details
    Le boîtier utilise dans ses topics une adresse MAC avec des tirets.

    Exemple :
    D8:3A:DD:DD:16:44 devient D8-3A-DD-DD-16-44.

    @param mac_wifi Adresse MAC au format classique.
    @return Adresse MAC au format topic MQTT.
    """

    return str(mac_wifi).strip().upper().replace(":", "-")


def construire_topic_commande(mac_wifi: str) -> str:
    """
    @brief Construit le topic MQTT de commande d'un boîtier.

    @param mac_wifi Adresse MAC Wi-Fi du boîtier.
    @return Topic MQTT de commande.
    """

    mac_topic = normaliser_mac_topic(mac_wifi)

    return f"qai/boitiers/{mac_topic}/cmd"


def construire_topic_config(mac_wifi: str) -> str:
    """
    @brief Construit le topic MQTT de configuration d'un boîtier.

    @param mac_wifi Adresse MAC Wi-Fi du boîtier.
    @return Topic MQTT de configuration.
    """

    mac_topic = normaliser_mac_topic(mac_wifi)

    return f"qai/boitiers/{mac_topic}/config"


# ============================================================================
# MariaDB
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


def recuperer_boiters_a_surveiller(connexion) -> list[dict]:
    """
    @brief Récupère les boîtiers associés à des campagnes actives.

    @details
    Le schéma actuel associe un boîtier à une campagne par la table piece :
    - campagne_mesure contient la campagne ;
    - piece contient id_campagne et mac_wifi_boitier ;
    - boitier_qai contient l'état courant du boîtier.

    Le service ne surveille que les campagnes actives.

    @param connexion Connexion MariaDB ouverte.
    @return Liste de dictionnaires décrivant les boîtiers à surveiller.
    """

    requete = """
        SELECT
            b.mac_wifi,
            b.hostname,
            b.ip,
            b.status_mesure,
            b.etat_connexion,
            b.date_dernier_contact,
            b.date_derniere_mesure,

            p.id_piece,
            p.nom AS nom_piece,

            c.id_campagne,
            c.nom AS nom_campagne,
            c.frequence_echantillonnage,
            c.seuil_bas_co2,
            c.seuil_haut_co2
        FROM piece p
        INNER JOIN boitier_qai b
            ON p.mac_wifi_boitier = b.mac_wifi
        INNER JOIN campagne_mesure c
            ON p.id_campagne = c.id_campagne
        WHERE c.active = 1
          AND p.mac_wifi_boitier IS NOT NULL
    """

    curseur = connexion.cursor(dictionary=True)

    try:
        curseur.execute(requete)
        return curseur.fetchall()

    finally:
        curseur.close()


def journaliser_relance(
    connexion,
    id_campagne: int,
    detail: str
) -> None:
    """
    @brief Journalise une relance automatique dans journal_technicien.

    @details
    La table journal_technicien impose un id_technicien non nul. Le service
    utilise QAI_ID_TECHNICIEN_SYSTEME, qui doit correspondre à un compte
    technique existant dans la table technicien.

    @param connexion Connexion MariaDB ouverte.
    @param id_campagne Identifiant de la campagne concernée.
    @param detail Description détaillée de l'action.
    """

    requete = """
        INSERT INTO journal_technicien
        (
            id_technicien,
            id_campagne,
            timestamp_action,
            action,
            detail
        )
        VALUES
        (
            %s,
            %s,
            NOW(),
            %s,
            %s
        )
    """

    curseur = connexion.cursor()

    try:
        curseur.execute(
            requete,
            (
                QAI_ID_TECHNICIEN_SYSTEME,
                id_campagne,
                "RELANCE_AUTOMATIQUE_MESURES",
                detail
            )
        )

    finally:
        curseur.close()


# ============================================================================
# MQTT
# ============================================================================

def connecter_mqtt() -> mqtt.Client:
    """
    @brief Initialise et connecte le client MQTT TLS.

    @details
    Le client MQTT est utilisé pour publier :
    - la configuration complète vers un boîtier ;
    - la commande START vers un boîtier.

    @return Client MQTT connecté.
    """

    client = mqtt.Client(
        callback_api_version=mqtt.CallbackAPIVersion.VERSION2,
        client_id="qaimonitor-surveillance-mesures",
        protocol=mqtt.MQTTv311
    )

    client.username_pw_set(MQTT_USER, MQTT_PASSWORD)
    client.tls_set(ca_certs=MQTT_CERT)

    client.reconnect_delay_set(
        min_delay=MQTT_RECONNECT_MIN_DELAY,
        max_delay=MQTT_RECONNECT_MAX_DELAY
    )

    client.connect(
        MQTT_BROKER,
        MQTT_PORT,
        MQTT_KEEPALIVE
    )

    client.loop_start()

    return client


def publier_json(
    client_mqtt: mqtt.Client,
    topic: str,
    payload: dict,
    attendre_ack: bool = True
) -> bool:
    """
    @brief Publie un payload JSON sur un topic MQTT.

    @param client_mqtt Client MQTT connecté.
    @param topic Topic MQTT.
    @param payload Dictionnaire à publier en JSON.
    @param attendre_ack True pour attendre la fin de publication.
    @return True si la publication est acceptée.
    """

    info = client_mqtt.publish(
        topic,
        json.dumps(payload),
        qos=1
    )

    if info.rc != mqtt.MQTT_ERR_SUCCESS:
        print(f"[MQTT] Publication refusée sur {topic}, rc={info.rc}")
        return False

    if attendre_ack:
        info.wait_for_publish(timeout=5)

        if not info.is_published():
            print(f"[MQTT] Publication non confirmée : {topic}")
            return False

    return True


def publier_configuration_boitier(
    client_mqtt: mqtt.Client,
    boitier: dict
) -> bool:
    """
    @brief Publie la configuration complète vers un boîtier.

    @details
    Cette configuration est envoyée avant START afin que le boîtier mette à
    jour son fichier config_boitier.json et connaisse :
    - la campagne active ;
    - la fréquence d'échantillonnage ;
    - les seuils CO2.

    @param client_mqtt Client MQTT connecté.
    @param boitier Dictionnaire issu de la requête SQL.
    @return True si la publication est confirmée.
    """

    topic = construire_topic_config(
        boitier["mac_wifi"]
    )

    payload = {
        "campagne_id": boitier["id_campagne"],
        "active": True,
        "frequence_echantillonnage": int(
            boitier["frequence_echantillonnage"]
        ),
        "seuil_bas_co2": int(
            boitier["seuil_bas_co2"]
        ),
        "seuil_haut_co2": int(
            boitier["seuil_haut_co2"]
        )
    }

    ok = publier_json(
        client_mqtt,
        topic,
        payload,
        attendre_ack=True
    )

    if ok:
        print(f"[MQTT] CONFIG publiée sur {topic}")
        print(json.dumps(payload, ensure_ascii=False))

    return ok


def publier_commande_start(
    client_mqtt: mqtt.Client,
    mac_wifi: str
) -> bool:
    """
    @brief Publie une commande START vers un boîtier.

    @param client_mqtt Client MQTT connecté.
    @param mac_wifi Adresse MAC Wi-Fi du boîtier.
    @return True si la publication est confirmée.
    """

    topic = construire_topic_commande(mac_wifi)

    payload = {
        "commande": "START",
        "origine": "surveillance_mesures",
        "date": datetime.now().isoformat(timespec="seconds")
    }

    ok = publier_json(
        client_mqtt,
        topic,
        payload,
        attendre_ack=True
    )

    if ok:
        print(f"[MQTT] START publié sur {topic}")

    return ok


# ============================================================================
# Logique de surveillance
# ============================================================================

def calculer_delai_maximal(frequence_echantillonnage: int) -> int:
    """
    @brief Calcule le délai maximal sans mesure avant relance.

    @param frequence_echantillonnage Fréquence d'échantillonnage en secondes.
    @return Délai maximal autorisé en secondes.
    """

    return (
        int(frequence_echantillonnage)
        * QAI_RELANCE_MULTIPLICATEUR_ECHANTILLONNAGE
    )


def boitier_doit_etre_relance(boitier: dict) -> tuple[bool, str, int]:
    """
    @brief Détermine si un boîtier doit être relancé.

    @details
    Un boîtier est relancé si :
    - aucune mesure n'a encore été reçue ;
    - ou la dernière mesure est plus ancienne que le délai maximal autorisé.

    @param boitier Dictionnaire issu de la requête SQL.
    @return Tuple :
            - booléen indiquant si le boîtier doit être relancé ;
            - raison textuelle ;
            - délai maximal autorisé en secondes.
    """

    frequence = int(boitier["frequence_echantillonnage"])
    delai_max = calculer_delai_maximal(frequence)

    derniere_mesure = boitier["date_derniere_mesure"]

    if derniere_mesure is None:
        return (
            True,
            "aucune mesure reçue",
            delai_max
        )

    age_mesure = datetime.now() - derniere_mesure

    if age_mesure > timedelta(seconds=delai_max):
        return (
            True,
            f"dernière mesure trop ancienne : {age_mesure}",
            delai_max
        )

    return (
        False,
        "mesures reçues normalement",
        delai_max
    )


def relancer_boitier(
    client_mqtt: mqtt.Client,
    boitier: dict
) -> bool:
    """
    @brief Relance un boîtier en envoyant config puis START.

    @details
    L'ordre est important :
    - la configuration est envoyée en premier ;
    - le boîtier la sauvegarde localement ;
    - START est envoyé ensuite.

    @param client_mqtt Client MQTT connecté.
    @param boitier Dictionnaire décrivant le boîtier et la campagne.
    @return True si config et START ont été publiés.
    """

    config_ok = publier_configuration_boitier(
        client_mqtt,
        boitier
    )

    if not config_ok:
        return False

    time.sleep(QAI_DELAI_ENTRE_CONFIG_ET_START)

    start_ok = publier_commande_start(
        client_mqtt,
        boitier["mac_wifi"]
    )

    return start_ok


def surveiller_une_fois(
    connexion,
    client_mqtt: mqtt.Client
) -> None:
    """
    @brief Exécute un cycle complet de surveillance.

    @details
    Pour chaque boîtier associé à une campagne active :
    - calcule le délai maximal autorisé sans mesure ;
    - vérifie date_derniere_mesure ;
    - publie la configuration complète si nécessaire ;
    - publie START si nécessaire ;
    - journalise l'action.

    @param connexion Connexion MariaDB ouverte.
    @param client_mqtt Client MQTT connecté.
    """

    boitiers = recuperer_boiters_a_surveiller(connexion)

    for boitier in boitiers:

        doit_relancer, raison, delai_max = boitier_doit_etre_relance(
            boitier
        )

        if not doit_relancer:
            continue

        relance_ok = relancer_boitier(
            client_mqtt,
            boitier
        )

        id_campagne = boitier["id_campagne"]
        mac_wifi = boitier["mac_wifi"]

        if relance_ok:
            resultat = "succès"
        else:
            resultat = "échec"

        detail = (
            f"Relance automatique du boîtier {mac_wifi} "
            f"pour la campagne {id_campagne} "
            f"({boitier['nom_campagne']}). "
            f"Pièce : {boitier['nom_piece']}. "
            f"Raison : {raison}. "
            f"Fréquence échantillonnage : "
            f"{boitier['frequence_echantillonnage']} s. "
            f"Seuil bas CO2 : {boitier['seuil_bas_co2']} ppm. "
            f"Seuil haut CO2 : {boitier['seuil_haut_co2']} ppm. "
            f"Multiplicateur : "
            f"{QAI_RELANCE_MULTIPLICATEUR_ECHANTILLONNAGE}. "
            f"Délai maximal : {delai_max} s. "
            f"Résultat publication MQTT : {resultat}."
        )

        journaliser_relance(
            connexion,
            id_campagne,
            detail
        )

        print(f"[RELANCE] {detail}")

    connexion.commit()


def boucle_principale() -> None:
    """
    @brief Boucle principale du service de surveillance.

    @details
    Le service conserve une connexion MQTT active. À chaque cycle, il ouvre une
    connexion MariaDB, effectue les vérifications, puis referme la connexion.
    """

    verifier_configuration()

    client_mqtt = connecter_mqtt()

    print("[DEMARRAGE] Surveillance automatique des mesures QAI")
    print(f"[CONFIG] Fichier .env : {FICHIER_ENV}")
    print(f"[CONFIG] Broker MQTT : {MQTT_BROKER}:{MQTT_PORT}")
    print(f"[CONFIG] Base MariaDB : {MYSQL_DATABASE}")
    print(
        "[CONFIG] Multiplicateur relance : "
        f"{QAI_RELANCE_MULTIPLICATEUR_ECHANTILLONNAGE}"
    )
    print(
        "[CONFIG] Intervalle surveillance : "
        f"{QAI_INTERVALLE_SURVEILLANCE_RELANCE} s"
    )
    print(
        "[CONFIG] Délai entre config et START : "
        f"{QAI_DELAI_ENTRE_CONFIG_ET_START} s"
    )

    while True:
        connexion = None

        try:
            connexion = connecter_bdd()

            surveiller_une_fois(
                connexion,
                client_mqtt
            )

        except mysql.connector.Error as erreur_bdd:
            print(f"[ERREUR BDD] {erreur_bdd}")

            if connexion:
                connexion.rollback()

        except Exception as erreur:
            print(f"[ERREUR] {erreur}")

            if connexion:
                connexion.rollback()

        finally:
            if connexion:
                connexion.close()

        time.sleep(QAI_INTERVALLE_SURVEILLANCE_RELANCE)


# ============================================================================
# Programme principal
# ============================================================================

if __name__ == "__main__":
    boucle_principale()