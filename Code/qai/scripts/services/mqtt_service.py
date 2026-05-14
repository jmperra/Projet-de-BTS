#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file mqtt_service.py
@brief Gestion MQTT du boîtier QAI.

@details
Ce module centralise :
- la connexion MQTT TLS ;
- les reconnexions automatiques ;
- les publications MQTT ;
- les callbacks MQTT ;
- les abonnements MQTT ;
- le traitement des commandes et configurations.
"""

import json
import socket
import time

import paho.mqtt.client as mqtt

from services.configuration import parametres
from services.etat import (
    LOCK_ETAT,
    memoriser_erreur,
    snapshot_etat
)


# ============================================================================
# Variables globales MQTT
# ============================================================================

CLIENT_MQTT = None

TOPIC_CONFIG = None
TOPIC_COMMANDE = None
TOPIC_STATUS = None
TOPIC_MESURES = None

CONTEXTE = None
CONFIG = None


# ============================================================================
# Fonctions utilitaires
# ============================================================================

def format_hms(secondes: int) -> str:
    """
    @brief Convertit des secondes en HH:MM:SS.

    @param secondes Temps en secondes.
    @return Temps formaté.
    """

    secondes = max(0, int(secondes))

    heures = secondes // 3600
    minutes = (secondes % 3600) // 60
    reste = secondes % 60

    return f"{heures:02d}:{minutes:02d}:{reste:02d}"


# ============================================================================
# Publication MQTT
# ============================================================================

def publier_json(
    topic: str,
    payload: dict,
    qos: int = 1,
    attendre_ack: bool = False,
    timeout_s: float = 5.0
) -> bool:
    """
    @brief Publie un message JSON MQTT.

    @details
    Par défaut, la fonction n'attend pas l'accusé local de publication afin
    d'éviter les blocages dans les callbacks MQTT.

    @param topic Topic MQTT.
    @param payload Payload JSON.
    @param qos Niveau QoS.
    @param attendre_ack Attend la confirmation locale de publication.
    @param timeout_s Timeout d'attente.
    @return True si la publication est acceptée par le client MQTT.
    """

    if CLIENT_MQTT is None:
        memoriser_erreur("Client MQTT non initialisé")
        return False

    try:
        info = CLIENT_MQTT.publish(
            topic,
            json.dumps(payload),
            qos=qos
        )

        if info.rc != mqtt.MQTT_ERR_SUCCESS:
            memoriser_erreur(
                f"Publication MQTT refusée : topic={topic}, rc={info.rc}"
            )
            return False

        if attendre_ack:
            info.wait_for_publish(timeout=timeout_s)

            if not info.is_published():
                memoriser_erreur(
                    f"Publication MQTT non confirmée : {topic}"
                )
                return False

        return True

    except Exception as erreur:
        memoriser_erreur(
            f"Erreur publication MQTT {topic} : {erreur}"
        )
        return False


# ============================================================================
# Publications métier
# ============================================================================

def publier_annonce() -> bool:
    """
    @brief Publie l'annonce du boîtier.

    @return True si la publication est acceptée.
    """

    payload = {
        "mac": CONTEXTE["mac"],
        "mac_topic": CONTEXTE["mac_topic"],
        "hostname": socket.gethostname(),
        "ip": CONTEXTE["carte"].getIP(),
        "status_mesure": snapshot_etat()["status_mesure"]
    }

    ok = publier_json(
        topic=parametres.MQTT_TOPIC_ANNONCE,
        payload=payload,
        qos=1,
        attendre_ack=False
    )

    if ok:
        print("[ANNONCE]", json.dumps(payload, ensure_ascii=False))

    return ok


def publier_status() -> bool:
    """
    @brief Publie le status complet du boîtier.

    @return True si la publication est acceptée.
    """

    etat = snapshot_etat()

    payload = {
        "mac": CONTEXTE["mac"],
        "mac_topic": CONTEXTE["mac_topic"],
        "hostname": socket.gethostname(),
        "ip": CONTEXTE["carte"].getIP(),

        "mqtt_connecte": etat["mqtt_connecte"],
        "status_mesure": etat["status_mesure"],
        "active": etat["mesure_active"],

        "campagne_id": CONFIG.get("campagne_id"),

        "baseline_eco2": CONTEXTE["capteur"].getBaselineEco2(),
        "baseline_tvoc": CONTEXTE["capteur"].getBaselineTvoc(),

        "etat_etalonnage_detail": etat["etat_etalonnage_detail"],
        "progression_etalonnage": etat["progression_etalonnage"],
        "temps_restant_etalonnage_s": etat["temps_restant_etalonnage_s"],
        "temps_restant_etalonnage_hms": format_hms(
            etat["temps_restant_etalonnage_s"]
        ),

        "derniere_erreur": etat["derniere_erreur"]
    }

    ok = publier_json(
        topic=TOPIC_STATUS,
        payload=payload,
        qos=1,
        attendre_ack=False
    )

    if ok:
        print("[STATUS]", json.dumps(payload, ensure_ascii=False))

    return ok


def publier_mesure(
    co2: int,
    tvoc: int
) -> bool:
    """
    @brief Publie une mesure CO2/TVOC.

    @param co2 Valeur CO2.
    @param tvoc Valeur TVOC.
    @return True si la publication est confirmée.
    """

    payload = {
        "mac": CONTEXTE["mac"],
        "campagne_id": CONFIG.get("campagne_id"),
        "co2": co2,
        "tvoc": tvoc
    }

    ok = publier_json(
        topic=TOPIC_MESURES,
        payload=payload,
        qos=1,
        attendre_ack=True,
        timeout_s=5.0
    )

    if ok:
        print("[MESURE]", json.dumps(payload, ensure_ascii=False))

    return ok


# ============================================================================
# Traitement messages MQTT
# ============================================================================

def traiter_configuration(
    donnees: dict
) -> None:
    """
    @brief Applique une configuration MQTT.

    @param donnees Configuration reçue.
    """

    global CONFIG

    try:
        from services.configuration import (
            valider_config_boitier,
            sauvegarder_config_boitier
        )

        valider_config_boitier(donnees)
        sauvegarder_config_boitier(donnees)

        CONFIG = donnees

        print("[CONFIG] Configuration appliquée")
        publier_status()

    except Exception as erreur:
        memoriser_erreur(
            f"Erreur configuration MQTT : {erreur}"
        )
        publier_status()


def traiter_commande(
    donnees: dict
) -> None:
    """
    @brief Traite une commande MQTT.

    @param donnees Payload JSON reçu.
    """

    try:
        from services.mesure_service import (
            activer_mesure,
            desactiver_mesure
        )

        from services.etalonnage_service import (
            lancer_etalonnage,
            reset_baseline
        )

        commande = str(
            donnees.get("commande", "")
        ).upper()

        if commande == "START":
            activer_mesure()

        elif commande == "STOP":
            desactiver_mesure()

        elif commande == "ETALONNAGE":
            duree_s = donnees.get(
                "duree_s",
                parametres.QAI_ETALONNAGE_DUREE_DEFAUT_S
            )

            lancer_etalonnage(int(duree_s))

        elif commande == "RESET_BASELINE":
            reset_baseline()

        else:
            memoriser_erreur(
                f"Commande inconnue : {commande}"
            )

        publier_status()

    except Exception as erreur:
        memoriser_erreur(
            f"Erreur commande MQTT : {erreur}"
        )
        publier_status()


# ============================================================================
# Callbacks MQTT
# ============================================================================

def on_connect(
    client_mqtt,
    userdata,
    flags,
    reason_code,
    properties=None
):
    """
    @brief Callback connexion MQTT.
    """

    from services import etat

    if reason_code == 0:
        with LOCK_ETAT:
            etat.MQTT_CONNECTE = True

        print("[MQTT] Connecté")

        client_mqtt.subscribe(TOPIC_CONFIG)
        client_mqtt.subscribe(TOPIC_COMMANDE)

        publier_annonce()
        publier_status()

    else:
        with LOCK_ETAT:
            etat.MQTT_CONNECTE = False

        memoriser_erreur(
            f"Connexion MQTT refusée : {reason_code}"
        )


def on_disconnect(
    client_mqtt,
    userdata,
    disconnect_flags,
    reason_code,
    properties=None
):
    """
    @brief Callback déconnexion MQTT.
    """

    from services import etat

    with LOCK_ETAT:
        etat.MQTT_CONNECTE = False

    print(f"[MQTT] Déconnexion : {reason_code}")


def on_message(
    client_mqtt,
    userdata,
    msg
):
    """
    @brief Callback réception MQTT.
    """

    try:
        payload = msg.payload.decode("utf-8")
        donnees = json.loads(payload)

        print(f"[MQTT] Message : {msg.topic}")

        if msg.topic == TOPIC_CONFIG:
            traiter_configuration(donnees)

        elif msg.topic == TOPIC_COMMANDE:
            traiter_commande(donnees)

    except json.JSONDecodeError as erreur:
        memoriser_erreur(
            f"JSON MQTT invalide : {erreur}"
        )

    except Exception as erreur:
        memoriser_erreur(
            f"Erreur réception MQTT : {erreur}"
        )


# ============================================================================
# Initialisation MQTT
# ============================================================================

def initialiser_mqtt(
    contexte: dict,
    config: dict
) -> mqtt.Client:
    """
    @brief Initialise le client MQTT.

    @param contexte Contexte matériel.
    @param config Configuration métier.
    @return Client MQTT connecté.
    """

    global CLIENT_MQTT
    global CONTEXTE
    global CONFIG

    global TOPIC_CONFIG
    global TOPIC_COMMANDE
    global TOPIC_STATUS
    global TOPIC_MESURES

    CONTEXTE = contexte
    CONFIG = config

    TOPIC_CONFIG = (
        f"{parametres.QAI_TOPIC_PREFIX}"
        f"/boitiers/{contexte['mac_topic']}/config"
    )

    TOPIC_COMMANDE = (
        f"{parametres.QAI_TOPIC_PREFIX}"
        f"/boitiers/{contexte['mac_topic']}/cmd"
    )

    TOPIC_STATUS = (
        f"{parametres.QAI_TOPIC_PREFIX}"
        f"/boitiers/{contexte['mac_topic']}/status"
    )

    TOPIC_MESURES = (
        f"{parametres.QAI_TOPIC_PREFIX}"
        f"/mesures/{contexte['mac']}"
    )

    client = mqtt.Client(
        callback_api_version=mqtt.CallbackAPIVersion.VERSION2,
        client_id=f"qai-{contexte['mac_topic']}",
        protocol=mqtt.MQTTv311
    )

    CLIENT_MQTT = client

    client.username_pw_set(
        parametres.MQTT_USER,
        parametres.MQTT_PASSWORD
    )

    client.tls_set(
        ca_certs=parametres.MQTT_CERT
    )

    client.reconnect_delay_set(
        min_delay=parametres.MQTT_RECONNECT_MIN_DELAY,
        max_delay=parametres.MQTT_RECONNECT_MAX_DELAY
    )

    client.on_connect = on_connect
    client.on_disconnect = on_disconnect
    client.on_message = on_message

    while True:
        try:
            client.connect(
                parametres.MQTT_BROKER,
                parametres.MQTT_PORT,
                parametres.MQTT_KEEPALIVE
            )

            break

        except Exception as erreur:
            memoriser_erreur(
                f"Connexion MQTT impossible : {erreur}"
            )

            time.sleep(
                parametres.MQTT_RECONNECT_MIN_DELAY
            )

    client.loop_start()

    print("[MQTT] Initialisé")

    return client