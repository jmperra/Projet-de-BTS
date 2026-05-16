#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file reception_status_boitier.py
@brief Réception MQTT des états des boîtiers QAI.

@details
Ce service écoute les messages MQTT de status publiés par les boîtiers QAI. Il
contrôle le payload JSON, vérifie la cohérence entre la MAC du topic MQTT et la
MAC du JSON, valide les champs réseau, puis met à jour dans MariaDB l'état de
connexion, l'état de mesure, les baselines du capteur, l'avancement de
l'étalonnage et la date du dernier contact.

Le boîtier ne modifie pas etat_appairage. Cet état reste piloté côté serveur ou
interface technicien.
"""

import mysql.connector

from qai_common.bdd import MYSQL_DATABASE, connecter_bdd
from qai_common.config import FICHIER_ENV, lire_env, lire_env_int
from qai_common.json_mqtt import decoder_payload_json
from qai_common.mqtt_client import MQTT_BROKER, MQTT_CERT, MQTT_PORT, MQTT_QOS, connecter_client_mqtt, creer_client_mqtt
from qai_common.validation import borner_entier, convertir_entier_ou_none, mac_valide, nettoyer_hostname, nettoyer_ip, nettoyer_texte, normaliser_mac, verifier_valeur_autorisee
from qai_common.temps import convertir_timestamp_mqtt_mariadb


MQTT_TOPIC_STATUS = lire_env("MQTT_TOPIC_STATUS")
MQTT_CLIENT_ID_STATUS = lire_env("MQTT_CLIENT_ID_STATUS")
TAILLE_MAX_PAYLOAD = lire_env_int("QAI_TAILLE_MAX_PAYLOAD_STATUS", 1)

STATUTS_MESURE_AUTORISES = ["stop", "start", "mesure", "etalonnage"]
ETATS_ETALONNAGE_AUTORISES = [
    "aucun",
    "demande",
    "etalonnage_en_cours",
    "etalonnage_termine",
    "etalonnage_erreur",
    "etalonnage_interrompu",
    "baseline_reset",
    "erreur_reset_baseline"
]

def journaliser_evenement_status(mac: str, action: str, detail: str, delai_antirebond_s: int = 30) -> None:
    """
    @brief Journalise un événement issu d'un status MQTT avec anti-rebond.

    @details
    Cette fonction insère une ligne dans journal_technicien uniquement si le même
    événement n'a pas déjà été journalisé récemment pour le même boîtier. Elle
    permet d'éviter la multiplication des lignes car les status MQTT sont publiés
    régulièrement.

    @param mac Adresse MAC du boîtier concerné.
    @param action Code de l'événement à enregistrer.
    @param detail Détail lisible de l'événement.
    @param delai_antirebond_s Durée minimale entre deux événements identiques.
    """

    connexion = connecter_bdd()
    curseur = connexion.cursor()

    try:
        curseur.execute(
            """
            SELECT id_journal
            FROM journal_technicien
            WHERE action = %s
              AND detail LIKE %s
              AND timestamp_action >= UTC_TIMESTAMP() - INTERVAL %s SECOND
            LIMIT 1
            """,
            (action, f"%{mac}%", delai_antirebond_s)
        )

        if curseur.fetchone():
            print(f"[JOURNAL] {action} déjà journalisé récemment pour {mac}")
            return

        curseur.execute(
            """
            INSERT INTO journal_technicien
            (id_technicien, id_campagne, action, detail, timestamp_action)
            VALUES (1, NULL, %s, %s, UTC_TIMESTAMP())
            """,
            (action, detail)
        )

        connexion.commit()
        print(f"[JOURNAL] {action} journalisé pour {mac}")

    finally:
        curseur.close()
        connexion.close()



def traiter_evenement_etalonnage(mac: str, etat_etalonnage: str, baseline_eco2: int | None, baseline_tvoc: int | None) -> None:
    """
    @brief Convertit un état d'étalonnage en événement journalisé.

    @param mac Adresse MAC du boîtier concerné.
    @param etat_etalonnage État d'étalonnage reçu.
    @param baseline_eco2 Baseline eCO2 connue.
    @param baseline_tvoc Baseline TVOC connue.
    """

    evenements = {
        "etalonnage_termine": (
            "ETALONNAGE_TERMINE",
            f"Étalonnage terminé pour le boîtier {mac}. Baseline eCO2={baseline_eco2}, baseline TVOC={baseline_tvoc}."
        ),
        "etalonnage_erreur": (
            "ETALONNAGE_ERREUR",
            f"Erreur d'étalonnage pour le boîtier {mac}. Baseline eCO2={baseline_eco2}, baseline TVOC={baseline_tvoc}."
        ),
        "etalonnage_interrompu": (
            "ETALONNAGE_INTERROMPU",
            f"Étalonnage interrompu pour le boîtier {mac}. Baseline eCO2={baseline_eco2}, baseline TVOC={baseline_tvoc}."
        ),
        "baseline_reset": (
            "BASELINE_RESET",
            f"Baseline réinitialisée pour le boîtier {mac}. Baseline eCO2={baseline_eco2}, baseline TVOC={baseline_tvoc}."
        ),
        "erreur_reset_baseline": (
            "ERREUR_RESET_BASELINE",
            f"Erreur de réinitialisation baseline pour le boîtier {mac}. Baseline eCO2={baseline_eco2}, baseline TVOC={baseline_tvoc}."
        )
    }

    if etat_etalonnage not in evenements:
        return

    action, detail = evenements[etat_etalonnage]
    journaliser_evenement_status(mac, action, detail)



    

def journaliser_evenement_etalonnage(mac: str, etat_etalonnage: str, baseline_eco2: int | None, baseline_tvoc: int | None) -> None:
    """
    @brief Journalise un événement d'étalonnage avec anti-rebond.

    @details
    Cette fonction journalise les fins, erreurs et interruptions d'étalonnage
    remontées dans les status MQTT du boîtier. Un anti-rebond de 30 secondes
    évite de créer une ligne à chaque publication de status.

    @param mac Adresse MAC du boîtier concerné.
    @param etat_etalonnage État d'étalonnage reçu du boîtier.
    @param baseline_eco2 Baseline eCO2 connue.
    @param baseline_tvoc Baseline TVOC connue.
    """

    correspondance = {
        "etalonnage_termine": (
            "ETALONNAGE_TERMINE",
            f"Étalonnage terminé pour le boîtier {mac}. Baseline eCO2={baseline_eco2}, baseline TVOC={baseline_tvoc}."
        ),
        "etalonnage_erreur": (
            "ETALONNAGE_ERREUR",
            f"Erreur d'étalonnage pour le boîtier {mac}. Baseline eCO2={baseline_eco2}, baseline TVOC={baseline_tvoc}."
        ),
        "etalonnage_interrompu": (
            "ETALONNAGE_INTERROMPU",
            f"Étalonnage interrompu pour le boîtier {mac}. Baseline eCO2={baseline_eco2}, baseline TVOC={baseline_tvoc}."
        ),
        "erreur_reset_baseline": (
            "ERREUR_RESET_BASELINE",
            f"Erreur de réinitialisation baseline pour le boîtier {mac}. Baseline eCO2={baseline_eco2}, baseline TVOC={baseline_tvoc}."
        ),
        "baseline_reset": (
            "BASELINE_RESET",
            f"Baseline réinitialisée pour le boîtier {mac}. Baseline eCO2={baseline_eco2}, baseline TVOC={baseline_tvoc}."
        )
    }

    if etat_etalonnage not in correspondance:
        return

    action, detail = correspondance[etat_etalonnage]

    connexion = connecter_bdd()
    curseur = connexion.cursor()

    try:
        curseur.execute(
            """
            SELECT id_journal
            FROM journal_technicien
            WHERE action = %s
              AND detail LIKE %s
              AND timestamp_action >= UTC_TIMESTAMP() - INTERVAL 30 SECOND
            LIMIT 1
            """,
            (action, f"%{mac}%")
        )

        if curseur.fetchone():
            print(f"[JOURNAL] {action} déjà journalisé récemment pour {mac}")
            return

        curseur.execute(
            """
            INSERT INTO journal_technicien
            (id_technicien, id_campagne, action, detail, timestamp_action)
            VALUES (1, NULL, %s, %s, UTC_TIMESTAMP())
            """,
            (action, detail)
        )

        connexion.commit()
        print(f"[JOURNAL] {action} journalisé pour {mac}")

    finally:
        curseur.close()
        connexion.close()

def extraire_mac_topic_status(topic: str) -> str | None:
    """
    @brief Extrait la MAC présente dans un topic MQTT de status.

    @details
    Le format attendu est : qai/boitiers/AA-BB-CC-DD-EE-FF/status.
    La MAC extraite est normalisée au format AA:BB:CC:DD:EE:FF.

    @param topic Topic MQTT reçu.
    @return MAC normalisée, ou None si le topic est invalide.
    """

    morceaux = str(topic).split("/")

    if len(morceaux) != 4 or morceaux[0] != "qai" or morceaux[1] != "boitiers" or morceaux[3] != "status":
        print(f"[ERREUR] Topic status invalide : {topic}")
        return None

    mac_topic = normaliser_mac(morceaux[2])

    if not mac_valide(mac_topic):
        print(f"[ERREUR] MAC invalide dans le topic status : {morceaux[2]}")
        return None

    return mac_topic


def verifier_coherence_topic_payload(topic: str, donnees: dict) -> str | None:
    """
    @brief Vérifie que la MAC du topic MQTT correspond à la MAC du payload JSON.

    @param topic Topic MQTT reçu.
    @param donnees Payload JSON décodé.
    @return MAC validée et normalisée, ou None si la cohérence est invalide.
    """

    mac_topic = extraire_mac_topic_status(topic)
    mac_payload = donnees.get("mac")

    if mac_topic is None:
        return None

    if not mac_payload:
        print("[ERREUR] Status sans adresse MAC dans le payload")
        return None

    mac_payload = normaliser_mac(mac_payload)

    if not mac_valide(mac_payload):
        print(f"[ERREUR] Adresse MAC invalide dans le payload : {mac_payload}")
        return None

    if mac_topic != mac_payload:
        print(f"[ERREUR] Incohérence MAC topic/payload : topic={mac_topic}, payload={mac_payload}")
        return None

    return mac_payload


def mettre_a_jour_boitier(donnees: dict, topic: str) -> None:
    """
    @brief Met à jour l'état d'un boîtier QAI dans MariaDB.

    @details
    La MAC est validée à partir du topic MQTT et du payload JSON. La mise à jour
    ne touche pas etat_appairage afin d'éviter qu'un boîtier puisse modifier son
    propre état d'appairage.

    @param donnees Payload MQTT décodé sous forme de dictionnaire.
    @param topic Topic MQTT sur lequel le message a été reçu.
    """

    mac = verifier_coherence_topic_payload(topic, donnees)

    if mac is None:
        return

    hostname = nettoyer_hostname(donnees.get("hostname"))
    ip = nettoyer_ip(donnees.get("ip"))
    status_mesure = nettoyer_texte(donnees.get("status_mesure"), "stop", 32)
    etat_etalonnage = nettoyer_texte(donnees.get("etat_etalonnage_detail"), "aucun", 64)

    status_mesure = verifier_valeur_autorisee(status_mesure, STATUTS_MESURE_AUTORISES, "stop", "status_mesure")
    etat_etalonnage = verifier_valeur_autorisee(etat_etalonnage, ETATS_ETALONNAGE_AUTORISES, "aucun", "etat_etalonnage_detail")

    baseline_eco2 = convertir_entier_ou_none(donnees.get("baseline_eco2"))
    baseline_tvoc = convertir_entier_ou_none(donnees.get("baseline_tvoc"))
    progression_etalonnage = borner_entier(donnees.get("progression_etalonnage"), 0, 100, 0)
    temps_restant_etalonnage_s = borner_entier(donnees.get("temps_restant_etalonnage_s"), 0, 86400, 0)
    timestamp_contact = convertir_timestamp_mqtt_mariadb(donnees.get("timestamp"))

    requete = """
        UPDATE boitier_qai
        SET
            hostname = COALESCE(%s, hostname),
            ip = COALESCE(%s, ip),
            status_mesure = %s,
            baseline_eco2 = COALESCE(%s, baseline_eco2),
            baseline_tvoc = COALESCE(%s, baseline_tvoc),
            etat_connexion = %s,
            date_dernier_contact = %s,
            etat_etalonnage = %s,
            progression_etalonnage = %s,
            temps_restant_etalonnage_s = %s
        WHERE mac_wifi = %s
    """

    connexion = connecter_bdd()
    curseur = connexion.cursor()

    try:
        curseur.execute(
            requete,
            (
                hostname,
                ip,
                status_mesure,
                baseline_eco2,
                baseline_tvoc,
                "connecte_mqtt",
                timestamp_contact,
                etat_etalonnage,
                progression_etalonnage,
                temps_restant_etalonnage_s,
                mac
            )
        )

        connexion.commit()

        if etat_etalonnage in [
            "etalonnage_termine",
            "etalonnage_erreur",
            "etalonnage_interrompu",
            "baseline_reset",
            "erreur_reset_baseline"
        ]:
            journaliser_evenement_etalonnage(mac, etat_etalonnage, baseline_eco2, baseline_tvoc)

        if curseur.rowcount == 0:
            print(f"[AVERTISSEMENT] Boîtier inconnu en base : {mac}")
        else:
            print(
                f"[STATUS] {mac} | "
                f"hostname={hostname} | "
                f"ip={ip} | "
                f"status={status_mesure} | "
                f"baseline_eco2={baseline_eco2} | "
                f"baseline_tvoc={baseline_tvoc} | "
                f"etalonnage={etat_etalonnage} | "
                f"progression={progression_etalonnage}% | "
                f"reste={temps_restant_etalonnage_s}s | "
                f"contact={timestamp_contact}"
            )

    finally:
        curseur.close()
        connexion.close()


def on_connect(client, userdata, flags, reason_code, properties=None) -> None:
    """
    @brief Callback appelée lors de la connexion au broker MQTT.

    @param client Client MQTT.
    @param userdata Données utilisateur.
    @param flags Drapeaux MQTT.
    @param reason_code Code de retour MQTT.
    @param properties Propriétés MQTT optionnelles.
    """

    if reason_code == 0:
        print("[MQTT] Connexion réussie")
        client.subscribe(MQTT_TOPIC_STATUS, qos=MQTT_QOS)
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
    @brief Callback appelée à la réception d'un message MQTT status.

    @param client Client MQTT.
    @param userdata Données utilisateur.
    @param msg Message MQTT reçu.
    """

    try:
        donnees = decoder_payload_json(msg.payload, TAILLE_MAX_PAYLOAD)

        if donnees is None:
            return

        print(f"[MQTT] Status reçu sur {msg.topic}")
        print(f"[MQTT] Payload status reçu pour mac={donnees.get('mac')}")

        mettre_a_jour_boitier(donnees, msg.topic)

    except mysql.connector.Error as erreur:
        print(f"[ERREUR BDD] {erreur}")

    except Exception as erreur:
        print(f"[ERREUR] {erreur}")


def main() -> None:
    """
    @brief Point d'entrée principal du service reception_status_boitier.

    @details
    Crée le client MQTT TLS avec la configuration commune, associe les callbacks,
    se connecte au broker puis démarre l'écoute permanente des statuts boîtiers.
    """

    client = creer_client_mqtt(MQTT_CLIENT_ID_STATUS)

    client.on_connect = on_connect
    client.on_disconnect = on_disconnect
    client.on_message = on_message

    print("[DEMARRAGE] Service réception status boîtiers QAI")
    print(f"[CONFIG] Fichier .env : {FICHIER_ENV}")
    print(f"[CONFIG] Broker MQTT : {MQTT_BROKER}:{MQTT_PORT}")
    print(f"[CONFIG] Topic status : {MQTT_TOPIC_STATUS}")
    print(f"[CONFIG] Certificat MQTT : {MQTT_CERT}")
    print(f"[CONFIG] Base MariaDB : {MYSQL_DATABASE}")

    connecter_client_mqtt(client)
    client.loop_forever()



if __name__ == "__main__":
    main()