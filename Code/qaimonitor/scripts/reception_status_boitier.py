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

Le service journalise aussi dans journal_technicien :
- les commandes vues depuis le status publié par le boîtier ;
- les événements d'étalonnage ;
- les erreurs actives remontées par le boîtier.

Les erreurs utilisent un anti-rebond de 10 minutes afin d'éviter une ligne de
journal à chaque publication périodique du status MQTT. Les événements détectés
par changement d'état ne nécessitent pas d'anti-rebond.
"""

import json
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

ID_TECHNICIEN_SYSTEME = 1
DELAI_ANTIREBOND_ERREUR_S = 600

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

ACTIONS_STATUT_MESURE = {
    "start": ("COMMANDE_BOITIER_START", "Commande START confirmée par le status MQTT du boîtier."),
    "mesure": ("COMMANDE_BOITIER_START", "Commande START confirmée par le passage en mesure du boîtier."),
    "stop": ("COMMANDE_BOITIER_STOP", "Commande STOP confirmée par le status MQTT du boîtier."),
    "etalonnage": ("COMMANDE_BOITIER_ETALONNAGE", "Commande ETALONNAGE confirmée par le status MQTT du boîtier.")
}

ACTIONS_ETALONNAGE = {
    "demande": ("COMMANDE_BOITIER_ETALONNAGE", "Commande ETALONNAGE reçue et prise en compte par le boîtier."),
    "etalonnage_en_cours": ("ETALONNAGE_EN_COURS", "Étalonnage en cours sur le boîtier."),
    "etalonnage_termine": ("ETALONNAGE_TERMINE", "Étalonnage terminé sur le boîtier."),
    "etalonnage_erreur": ("ETALONNAGE_ERREUR", "Erreur d'étalonnage remontée par le boîtier."),
    "etalonnage_interrompu": ("ETALONNAGE_INTERROMPU", "Étalonnage interrompu sur le boîtier."),
    "baseline_reset": ("COMMANDE_BOITIER_RESET_BASELINE", "Réinitialisation de baseline confirmée par le boîtier."),
    "erreur_reset_baseline": ("ERREUR_RESET_BASELINE", "Erreur de réinitialisation baseline remontée par le boîtier.")
}

CODES_LED_ERREUR = [
    "WIFI_ERR",
    "MQTT_ERR",
    "TLS_ERR",
    "CONFIG_ERR",
    "CAPTEUR_ERR",
    "SYSTEM_ERR",
    "ETALONNAGE_ERR"
]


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


def extraire_liste(donnees: dict, cle: str) -> list:
    """
    @brief Extrait une liste depuis le payload MQTT.

    @details
    Le champ est ignoré s'il n'est pas une liste. Les valeurs sont converties en
    chaînes non vides.

    @param donnees Payload MQTT décodé.
    @param cle Nom du champ à lire.
    @return Liste nettoyée.
    """

    valeur = donnees.get(cle)

    if not isinstance(valeur, list):
        return []

    return [str(element).strip() for element in valeur if str(element).strip()]


def extraire_erreurs_actives(donnees: dict) -> dict:
    """
    @brief Extrait les erreurs actives remontées par le boîtier.

    @details
    Le boîtier publie normalement un dictionnaire erreurs_actives. Par sécurité,
    la fonction ajoute aussi les codes LED de type erreur si le status contient
    codes_led_actifs. Cela permet de journaliser une erreur visible en LED même
    si le détail n'est pas présent dans erreurs_actives.

    @param donnees Payload MQTT décodé.
    @return Dictionnaire code_erreur -> detail.
    """

    erreurs = {}
    erreurs_payload = donnees.get("erreurs_actives")

    if isinstance(erreurs_payload, dict):
        for code, detail in erreurs_payload.items():
            code_erreur = str(code).strip().upper()
            if code_erreur:
                erreurs[code_erreur] = str(detail).strip() if detail is not None else ""

    for code_led in extraire_liste(donnees, "codes_led_actifs"):
        code_led = code_led.upper()
        if code_led in CODES_LED_ERREUR and code_led not in erreurs:
            erreurs[code_led] = "Erreur active déduite du code LED publié par le boîtier."

    return erreurs


def lire_etat_boitier(curseur, mac: str) -> dict | None:
    curseur.execute(
        """
        SELECT status_mesure, etat_etalonnage_detail, baseline_eco2, baseline_tvoc
        FROM boitier_qai
        WHERE mac_wifi = %s
        LIMIT 1
        """,
        (mac,)
    )

    ligne = curseur.fetchone()

    if not ligne:
        return None

    return {
        "status_mesure": ligne[0],
        "etat_etalonnage": ligne[1],
        "baseline_eco2": ligne[2],
        "baseline_tvoc": ligne[3]
    }


def journaliser_evenement(
    curseur,
    mac: str,
    action: str,
    detail: str,
    id_campagne: int | None = None,
    delai_antirebond_s: int | None = None
) -> bool:
    """
    @brief Insère un événement dans journal_technicien.

    @details
    Le détail contient systématiquement la mention que l'événement provient du
    status MQTT publié par le boîtier. Cela permet de distinguer ces lignes des
    actions déclenchées depuis Node-RED ou par un technicien.

    Si delai_antirebond_s est renseigné, la fonction n'insère pas l'événement si
    une ligne identique existe déjà récemment pour la même MAC. Cette option est
    utilisée pour les erreurs persistantes.

    @param curseur Curseur MariaDB actif.
    @param mac Adresse MAC du boîtier concerné.
    @param action Code d'action à enregistrer.
    @param detail Détail lisible de l'événement.
    @param id_campagne Identifiant de campagne associé si disponible.
    @param delai_antirebond_s Délai anti-rebond en secondes, ou None.
    @return True si une ligne a été insérée, False sinon.
    """

    detail_complet = f"[SOURCE=BOITIER_STATUS_MQTT] Boîtier MAC={mac}. {detail}"

    if delai_antirebond_s is not None:
        curseur.execute(
            """
            SELECT id_journal
            FROM journal_technicien
            WHERE action = %s
              AND detail LIKE %s
              AND timestamp_action >= UTC_TIMESTAMP() - INTERVAL %s SECOND
            LIMIT 1
            """,
            (action, f"%MAC={mac}%", delai_antirebond_s)
        )

        if curseur.fetchone():
            print(f"[JOURNAL] Anti-rebond actif : {action} déjà journalisé pour {mac}")
            return False

    curseur.execute(
        """
        INSERT INTO journal_technicien
        (id_technicien, id_campagne, action, detail, timestamp_action)
        VALUES (%s, %s, %s, %s, UTC_TIMESTAMP())
        """,
        (ID_TECHNICIEN_SYSTEME, id_campagne, action, detail_complet)
    )

    print(f"[JOURNAL] {action} journalisé pour {mac}")
    return True


def journaliser_changement_status_mesure(
    curseur,
    mac: str,
    ancien_status: str | None,
    nouveau_status: str,
    id_campagne: int | None
) -> None:
    """
    @brief Journalise les commandes visibles via les changements de status mesure.

    @details
    Le service de réception status ne reçoit pas directement le topic de commande
    du boîtier. Il journalise donc la commande confirmée par le boîtier lorsque
    le status publié change. Comme il s'agit d'une transition, aucun anti-rebond
    n'est nécessaire.

    @param curseur Curseur MariaDB actif.
    @param mac Adresse MAC du boîtier.
    @param ancien_status Ancien status_mesure lu en base.
    @param nouveau_status Nouveau status_mesure reçu.
    @param id_campagne Identifiant de campagne associé si disponible.
    """

    if ancien_status == nouveau_status or nouveau_status not in ACTIONS_STATUT_MESURE:
        return

    action, message = ACTIONS_STATUT_MESURE[nouveau_status]
    detail = f"{message} Transition status_mesure : {ancien_status} -> {nouveau_status}."
    journaliser_evenement(curseur, mac, action, detail, id_campagne)


def journaliser_changement_etalonnage(
    curseur,
    mac: str,
    ancien_etat: str | None,
    nouvel_etat: str,
    baseline_eco2: int | None,
    baseline_tvoc: int | None,
    id_campagne: int | None
) -> None:
    """
    @brief Journalise les changements d'état d'étalonnage.

    @details
    Les événements sont journalisés uniquement lorsque l'état reçu est différent
    de l'état déjà présent en base. Cette logique évite les doublons sans
    anti-rebond, car l'événement est traité comme une transition.

    @param curseur Curseur MariaDB actif.
    @param mac Adresse MAC du boîtier.
    @param ancien_etat Ancien état d'étalonnage en base.
    @param nouvel_etat Nouvel état d'étalonnage reçu.
    @param baseline_eco2 Baseline eCO2 publiée par le boîtier.
    @param baseline_tvoc Baseline TVOC publiée par le boîtier.
    @param id_campagne Identifiant de campagne associé si disponible.
    """

    if ancien_etat == nouvel_etat or nouvel_etat not in ACTIONS_ETALONNAGE:
        return

    action, message = ACTIONS_ETALONNAGE[nouvel_etat]
    detail = (
        f"{message} Transition etat_etalonnage_detail : {ancien_etat} -> {nouvel_etat}. "
        f"Baseline eCO2={baseline_eco2}, baseline TVOC={baseline_tvoc}."
    )
    journaliser_evenement(curseur, mac, action, detail, id_campagne)


def journaliser_erreurs_actives(
    curseur,
    mac: str,
    erreurs_actives: dict,
    id_campagne: int | None
) -> None:
    """
    @brief Journalise les erreurs actives remontées par le boîtier.

    @details
    Les erreurs peuvent rester actives pendant plusieurs publications MQTT. Un
    anti-rebond de 10 minutes est donc appliqué pour chaque couple MAC/action.

    @param curseur Curseur MariaDB actif.
    @param mac Adresse MAC du boîtier.
    @param erreurs_actives Dictionnaire des erreurs actives.
    @param id_campagne Identifiant de campagne associé si disponible.
    """

    for code_erreur, detail_erreur in erreurs_actives.items():
        action = f"ERREUR_BOITIER_{code_erreur}"
        detail = f"Erreur active remontée par le boîtier : code={code_erreur}, detail={detail_erreur}."
        journaliser_evenement(curseur, mac, action, detail, id_campagne, DELAI_ANTIREBOND_ERREUR_S)


def mettre_a_jour_boitier(donnees: dict, topic: str) -> None:
    """
    @brief Met à jour l'état d'un boîtier QAI dans MariaDB.

    @details
    La MAC est validée à partir du topic MQTT et du payload JSON. La mise à jour
    ne touche pas etat_appairage afin d'éviter qu'un boîtier puisse modifier son
    propre état d'appairage.

    Après mise à jour, le service journalise :
    - les changements de status_mesure comme confirmation de commande boîtier ;
    - les changements d'état d'étalonnage ;
    - les erreurs actives avec anti-rebond de 10 minutes.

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
    id_campagne = convertir_entier_ou_none(donnees.get("campagne_id"))
    erreurs_actives = extraire_erreurs_actives(donnees)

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
            etat_etalonnage_detail = %s,
            progression_etalonnage = %s,
            temps_restant_etalonnage_s = %s,
            date_dernier_etalonnage = CASE
                WHEN %s = 'etalonnage_termine' THEN UTC_TIMESTAMP()
                ELSE date_dernier_etalonnage
            END
        WHERE mac_wifi = %s
    """

    connexion = connecter_bdd()
    curseur = connexion.cursor()

    try:
        ancien_etat = lire_etat_boitier(curseur, mac)

        if ancien_etat is None:
            print(f"[AVERTISSEMENT] Boîtier inconnu en base : {mac}")
            return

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
                etat_etalonnage,
                progression_etalonnage,
                temps_restant_etalonnage_s,
                etat_etalonnage,
                mac
            )
)

        journaliser_changement_status_mesure(
            curseur,
            mac,
            ancien_etat.get("status_mesure"),
            status_mesure,
            id_campagne
        )

        journaliser_changement_etalonnage(
            curseur,
            mac,
            ancien_etat.get("etat_etalonnage"),
            etat_etalonnage,
            baseline_eco2,
            baseline_tvoc,
            id_campagne
        )

        journaliser_erreurs_actives(curseur, mac, erreurs_actives, id_campagne)

        connexion.commit()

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
            f"erreurs={json.dumps(erreurs_actives, ensure_ascii=False)} | "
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
    print(f"[CONFIG] Anti-rebond erreurs : {DELAI_ANTIREBOND_ERREUR_S}s")

    connecter_client_mqtt(client)
    client.loop_forever()


if __name__ == "__main__":
    main()
