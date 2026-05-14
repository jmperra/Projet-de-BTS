#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file surveillance_mesures.py
@brief Surveillance automatique des mesures QAI.

@details
Ce service vérifie périodiquement que les boîtiers associés à une campagne
active publient bien des mesures. Si aucune mesure n'est reçue ou si la dernière
mesure est trop ancienne, il republie la configuration du boîtier puis une
commande START.

Le service applique aussi un délai anti-relance afin d'éviter de relancer en
boucle un même boîtier en cas de panne capteur, réseau ou MQTT persistante.
"""

import time
from datetime import datetime, timedelta

import mysql.connector
import paho.mqtt.client as mqtt

from qai_common.bdd import MYSQL_DATABASE, connecter_bdd
from qai_common.config import FICHIER_ENV, lire_env, lire_env_int, lire_env_int_optionnelle
from qai_common.mqtt_client import MQTT_BROKER, MQTT_PORT, connecter_client_mqtt, creer_client_mqtt, publier_json
from qai_common.validation import borner_entier, normaliser_mac_topic


QAI_DELAI_ENTRE_CONFIG_ET_START_DEFAUT = lire_env_int("QAI_DELAI_ENTRE_CONFIG_ET_START_DEFAUT", 0)
QAI_DELAI_ENTRE_CONFIG_ET_START_MAX = lire_env_int("QAI_DELAI_ENTRE_CONFIG_ET_START_MAX", QAI_DELAI_ENTRE_CONFIG_ET_START_DEFAUT)
QAI_FREQUENCE_ECHANTILLONNAGE_MIN = lire_env_int("QAI_FREQUENCE_ECHANTILLONNAGE_MIN", 1)
QAI_FREQUENCE_ECHANTILLONNAGE_MAX = lire_env_int("QAI_FREQUENCE_ECHANTILLONNAGE_MAX", QAI_FREQUENCE_ECHANTILLONNAGE_MIN)
QAI_SEUIL_CO2_MIN = lire_env_int("QAI_CO2_MIN", 0)
QAI_SEUIL_CO2_MAX = lire_env_int("QAI_CO2_MAX", QAI_SEUIL_CO2_MIN)
QAI_TAILLE_MAX_PAYLOAD_SORTANT = lire_env_int("QAI_TAILLE_MAX_PAYLOAD_SORTANT", 1)

MQTT_CLIENT_ID_SURVEILLANCE = lire_env("MQTT_CLIENT_ID_SURVEILLANCE")
MQTT_TOPIC_CMD_TEMPLATE = lire_env("MQTT_TOPIC_CMD_TEMPLATE")
MQTT_TOPIC_CONFIG_TEMPLATE = lire_env("MQTT_TOPIC_CONFIG_TEMPLATE")

QAI_RELANCE_MULTIPLICATEUR_ECHANTILLONNAGE = lire_env_int("QAI_RELANCE_MULTIPLICATEUR_ECHANTILLONNAGE", 1)
QAI_INTERVALLE_SURVEILLANCE_RELANCE = lire_env_int("QAI_INTERVALLE_SURVEILLANCE_RELANCE", 1)
QAI_ID_TECHNICIEN_SYSTEME = lire_env_int("QAI_ID_TECHNICIEN_SYSTEME", 1)
QAI_DELAI_MIN_ENTRE_RELANCES = lire_env_int("QAI_DELAI_MIN_ENTRE_RELANCES", 0)
QAI_DELAI_ENTRE_CONFIG_ET_START = lire_env_int_optionnelle(
    "QAI_DELAI_ENTRE_CONFIG_ET_START",
    QAI_DELAI_ENTRE_CONFIG_ET_START_DEFAUT,
    0
)


def construire_topic_commande(mac_wifi: str) -> str:
    """
    @brief Construit le topic MQTT de commande d'un boîtier.

    @param mac_wifi Adresse MAC Wi-Fi du boîtier.
    @return Topic MQTT de commande.
    @throw ValueError Si la MAC est invalide.
    """

    return MQTT_TOPIC_CMD_TEMPLATE.format(mac=normaliser_mac_topic(mac_wifi))


def construire_topic_config(mac_wifi: str) -> str:
    """
    @brief Construit le topic MQTT de configuration d'un boîtier.

    @param mac_wifi Adresse MAC Wi-Fi du boîtier.
    @return Topic MQTT de configuration.
    @throw ValueError Si la MAC est invalide.
    """

    return MQTT_TOPIC_CONFIG_TEMPLATE.format(mac=normaliser_mac_topic(mac_wifi))


def recuperer_boitiers_a_surveiller(connexion) -> list[dict]:
    """
    @brief Récupère les boîtiers associés à des campagnes actives.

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
            b.date_derniere_relance,
            p.id_piece,
            p.nom AS nom_piece,
            c.id_campagne,
            c.nom AS nom_campagne,
            c.frequence_echantillonnage,
            c.seuil_bas_co2,
            c.seuil_haut_co2
        FROM piece p
        INNER JOIN boitier_qai b ON p.mac_wifi_boitier = b.mac_wifi
        INNER JOIN campagne_mesure c ON p.id_campagne = c.id_campagne
        WHERE c.active = 1
          AND p.mac_wifi_boitier IS NOT NULL
    """

    curseur = connexion.cursor(dictionary=True)

    try:
        curseur.execute(requete)
        return curseur.fetchall()
    finally:
        curseur.close()


def journaliser_relance(connexion, id_campagne: int, detail: str) -> None:
    """
    @brief Journalise une relance automatique dans journal_technicien.

    @param connexion Connexion MariaDB ouverte.
    @param id_campagne Identifiant de la campagne concernée.
    @param detail Description de l'action de relance.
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
        curseur.execute(requete, (QAI_ID_TECHNICIEN_SYSTEME, id_campagne, "RELANCE_AUTOMATIQUE_MESURES", detail[:1024]))
    finally:
        curseur.close()


def mettre_a_jour_date_derniere_relance(connexion, mac_wifi: str) -> None:
    """
    @brief Met à jour la date de dernière relance automatique d'un boîtier.

    @param connexion Connexion MariaDB ouverte.
    @param mac_wifi Adresse MAC Wi-Fi du boîtier relancé.
    """

    requete = """
        UPDATE boitier_qai
        SET date_derniere_relance = NOW()
        WHERE mac_wifi = %s
    """

    curseur = connexion.cursor()

    try:
        curseur.execute(requete, (mac_wifi,))
    finally:
        curseur.close()


def connecter_mqtt_surveillance() -> mqtt.Client:
    """
    @brief Crée et connecte le client MQTT du service de surveillance.

    @return Client MQTT connecté avec boucle réseau démarrée.
    """

    client = creer_client_mqtt(MQTT_CLIENT_ID_SURVEILLANCE)
    connecter_client_mqtt(client)
    client.loop_start()
    return client


def publier_configuration_boitier(client_mqtt: mqtt.Client, boitier: dict) -> bool:
    """
    @brief Publie la configuration complète vers un boîtier.

    @param client_mqtt Client MQTT connecté.
    @param boitier Dictionnaire issu de la requête SQL.
    @return True si la configuration a été publiée et confirmée.
    """

    try:
        frequence = borner_entier(
            boitier["frequence_echantillonnage"],
            QAI_FREQUENCE_ECHANTILLONNAGE_MIN,
            QAI_FREQUENCE_ECHANTILLONNAGE_MAX,
            QAI_FREQUENCE_ECHANTILLONNAGE_MIN
        )
        seuil_bas = borner_entier(boitier["seuil_bas_co2"], QAI_SEUIL_CO2_MIN, QAI_SEUIL_CO2_MAX, QAI_SEUIL_CO2_MIN)
        seuil_haut = borner_entier(boitier["seuil_haut_co2"], QAI_SEUIL_CO2_MIN, QAI_SEUIL_CO2_MAX, QAI_SEUIL_CO2_MAX)

        if seuil_bas >= seuil_haut:
            raise ValueError(f"Seuils CO2 incohérents : bas={seuil_bas}, haut={seuil_haut}")

        topic = construire_topic_config(boitier["mac_wifi"])

    except (KeyError, ValueError) as erreur:
        print(f"[MQTT] Configuration non publiée : données boîtier invalides ({erreur})")
        return False

    payload = {
        "campagne_id": int(boitier["id_campagne"]),
        "active": True,
        "frequence_echantillonnage": frequence,
        "seuil_bas_co2": seuil_bas,
        "seuil_haut_co2": seuil_haut
    }

    ok = publier_json(client_mqtt, topic, payload, QAI_TAILLE_MAX_PAYLOAD_SORTANT, attendre_ack=True)

    if ok:
        print(f"[MQTT] CONFIG publiée sur {topic}")

    return ok


def publier_commande_start(client_mqtt: mqtt.Client, mac_wifi: str) -> bool:
    """
    @brief Publie une commande START vers un boîtier.

    @param client_mqtt Client MQTT connecté.
    @param mac_wifi Adresse MAC Wi-Fi du boîtier.
    @return True si la commande START a été publiée et confirmée.
    """

    try:
        topic = construire_topic_commande(mac_wifi)
    except ValueError as erreur:
        print(f"[MQTT] START non publié : {erreur}")
        return False

    payload = {
        "commande": "START",
        "origine": "surveillance_mesures",
        "date": datetime.now().isoformat(timespec="seconds")
    }

    ok = publier_json(client_mqtt, topic, payload, QAI_TAILLE_MAX_PAYLOAD_SORTANT, attendre_ack=True)

    if ok:
        print(f"[MQTT] START publié sur {topic}")

    return ok


def calculer_delai_maximal(frequence_echantillonnage: int) -> int:
    """
    @brief Calcule le délai maximal sans mesure avant relance.

    @param frequence_echantillonnage Fréquence d'échantillonnage en secondes.
    @return Délai maximal autorisé en secondes.
    """

    frequence = borner_entier(
        frequence_echantillonnage,
        QAI_FREQUENCE_ECHANTILLONNAGE_MIN,
        QAI_FREQUENCE_ECHANTILLONNAGE_MAX,
        QAI_FREQUENCE_ECHANTILLONNAGE_MIN
    )

    return frequence * QAI_RELANCE_MULTIPLICATEUR_ECHANTILLONNAGE


def relance_autorisee(boitier: dict) -> tuple[bool, str]:
    """
    @brief Vérifie le délai anti-relance d'un boîtier.

    @param boitier Dictionnaire issu de la requête SQL.
    @return Tuple : relance autorisée, raison.
    """

    derniere_relance = boitier.get("date_derniere_relance")

    if derniere_relance is None:
        return True, "aucune relance précédente"

    age_relance = datetime.now() - derniere_relance

    if age_relance < timedelta(seconds=QAI_DELAI_MIN_ENTRE_RELANCES):
        reste = timedelta(seconds=QAI_DELAI_MIN_ENTRE_RELANCES) - age_relance
        return False, f"anti-relance actif, prochaine relance possible dans {reste}"

    return True, f"dernière relance ancienne : {age_relance}"


def boitier_doit_etre_relance(boitier: dict) -> tuple[bool, str, int]:
    """
    @brief Détermine si un boîtier doit être relancé.

    @param boitier Dictionnaire issu de la requête SQL.
    @return Tuple : besoin de relance, raison, délai maximal en secondes.
    """

    try:
        delai_max = calculer_delai_maximal(boitier["frequence_echantillonnage"])
    except KeyError as erreur:
        return False, f"données surveillance invalides : champ absent {erreur}", 0

    derniere_mesure = boitier.get("date_derniere_mesure")

    if derniere_mesure is None:
        return True, "aucune mesure reçue", delai_max

    age_mesure = datetime.now() - derniere_mesure

    if age_mesure > timedelta(seconds=delai_max):
        return True, f"dernière mesure trop ancienne : {age_mesure}", delai_max

    return False, "mesures reçues normalement", delai_max


def relancer_boitier(client_mqtt: mqtt.Client, boitier: dict) -> bool:
    """
    @brief Relance un boîtier en envoyant une configuration puis START.

    @param client_mqtt Client MQTT connecté.
    @param boitier Dictionnaire décrivant le boîtier et la campagne.
    @return True si la configuration et la commande START ont été publiées.
    """

    config_ok = publier_configuration_boitier(client_mqtt, boitier)

    if not config_ok:
        return False

    time.sleep(QAI_DELAI_ENTRE_CONFIG_ET_START)
    return publier_commande_start(client_mqtt, boitier["mac_wifi"])


def surveiller_une_fois(connexion, client_mqtt: mqtt.Client) -> None:
    """
    @brief Exécute un cycle complet de surveillance.

    @param connexion Connexion MariaDB ouverte.
    @param client_mqtt Client MQTT connecté.
    """

    boitiers = recuperer_boitiers_a_surveiller(connexion)

    for boitier in boitiers:
        doit_relancer, raison, delai_max = boitier_doit_etre_relance(boitier)

        if not doit_relancer:
            if raison.startswith("données surveillance invalides"):
                print(f"[SURVEILLANCE] Boîtier ignoré : {raison}")
            continue

        autorisee, raison_anti_relance = relance_autorisee(boitier)

        if not autorisee:
            print(f"[SURVEILLANCE] Relance ignorée pour {boitier['mac_wifi']} : {raison_anti_relance}")
            continue

        relance_ok = relancer_boitier(client_mqtt, boitier)
        id_campagne = boitier["id_campagne"]
        mac_wifi = boitier["mac_wifi"]
        resultat = "succès" if relance_ok else "échec"

        if relance_ok:
            mettre_a_jour_date_derniere_relance(connexion, mac_wifi)

        detail = (
            f"Relance automatique du boîtier {mac_wifi} "
            f"pour la campagne {id_campagne} "
            f"({boitier['nom_campagne']}). "
            f"Pièce : {boitier['nom_piece']}. "
            f"Raison : {raison}. "
            f"Anti-relance : {raison_anti_relance}. "
            f"Fréquence échantillonnage : {boitier['frequence_echantillonnage']} s. "
            f"Seuil bas CO2 : {boitier['seuil_bas_co2']} ppm. "
            f"Seuil haut CO2 : {boitier['seuil_haut_co2']} ppm. "
            f"Multiplicateur : {QAI_RELANCE_MULTIPLICATEUR_ECHANTILLONNAGE}. "
            f"Délai maximal : {delai_max} s. "
            f"Résultat publication MQTT : {resultat}."
        )

        journaliser_relance(connexion, id_campagne, detail)
        print(f"[RELANCE] {detail}")

    connexion.commit()


def boucle_principale() -> None:
    """
    @brief Boucle principale du service de surveillance.

    @details
    Le client MQTT reste connecté pendant toute la durée du service. Une
    connexion MariaDB est ouverte puis refermée à chaque cycle pour éviter de
    conserver une connexion inactive trop longtemps.
    """

    client_mqtt = connecter_mqtt_surveillance()

    print("[DEMARRAGE] Surveillance automatique des mesures QAI")
    print(f"[CONFIG] Fichier .env : {FICHIER_ENV}")
    print(f"[CONFIG] Broker MQTT : {MQTT_BROKER}:{MQTT_PORT}")
    print(f"[CONFIG] Base MariaDB : {MYSQL_DATABASE}")
    print(f"[CONFIG] Multiplicateur relance : {QAI_RELANCE_MULTIPLICATEUR_ECHANTILLONNAGE}")
    print(f"[CONFIG] Intervalle surveillance : {QAI_INTERVALLE_SURVEILLANCE_RELANCE} s")
    print(f"[CONFIG] Délai entre config et START : {QAI_DELAI_ENTRE_CONFIG_ET_START} s")
    print(f"[CONFIG] Délai minimum entre deux relances : {QAI_DELAI_MIN_ENTRE_RELANCES} s")

    while True:
        connexion = None

        try:
            connexion = connecter_bdd()
            surveiller_une_fois(connexion, client_mqtt)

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


if __name__ == "__main__":
    boucle_principale()