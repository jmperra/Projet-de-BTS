#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file mqtt_service.py
@brief Gestion MQTT du boîtier QAI.

@details
Ce module centralise la connexion MQTT TLS, les publications JSON, les callbacks,
les abonnements, ainsi que le traitement des commandes et configurations reçues.

La configuration du boîtier est conservée dans un dictionnaire partagé. Lorsqu'une
nouvelle configuration MQTT est reçue, le dictionnaire est modifié avec clear()
puis update() afin que les autres modules conservent la même référence mémoire.
"""

import json
import socket
import ssl
import time
from datetime import datetime, timezone

import paho.mqtt.client as mqtt

from services.configuration import parametres
from services.etat import LOCK_ETAT, signaler_erreur, resoudre_erreur, snapshot_etat
from qai_common.json_mqtt import decoder_payload_json
from qai_common.validation import nettoyer_hostname, nettoyer_ip, normaliser_mac, normaliser_mac_topic, verifier_coherence_mac_topic


CLIENT_MQTT = None

TOPIC_CONFIG = None
TOPIC_COMMANDE = None
TOPIC_STATUS = None
TOPIC_MESURES = None

CONTEXTE = None
CONFIG = None


def horodatage_utc() -> str:
    """
    @brief Génère un horodatage UTC au format ISO 8601.

    @details
    Cet horodatage est ajouté aux messages MQTT émis par le boîtier afin de
    dater les annonces, les statuts et les mesures côté serveur.

    @return Timestamp UTC au format ISO 8601.
    """

    return datetime.now(timezone.utc).isoformat()


def afficher_codes_actifs() -> None:
    """
    @brief Met à jour l'affichage LED à partir des codes actifs.

    @details
    La fonction lit les codes LED actifs dans l'état global et les transmet à
    l'afficheur LED. Si l'afficheur n'est pas disponible, aucune exception n'est
    propagée afin de ne pas bloquer le service MQTT.

    @return Aucun retour.
    """

    if not CONTEXTE or not CONTEXTE.get("afficheur"):
        return

    try:
        CONTEXTE["afficheur"].afficherCodePrioritaire(snapshot_etat()["codes_led_actifs"])
    except Exception as erreur:
        signaler_erreur("SYSTEM_ERR", f"Erreur affichage LED MQTT : {erreur}")


def format_hms(secondes: int) -> str:
    """
    @brief Convertit une durée en secondes au format HH:MM:SS.

    @param secondes Durée en secondes.
    @return Durée formatée sous forme HH:MM:SS.
    """

    secondes = max(0, int(secondes))
    heures = secondes // 3600
    minutes = (secondes % 3600) // 60
    reste = secondes % 60
    return f"{heures:02d}:{minutes:02d}:{reste:02d}"


def client_mqtt_disponible() -> bool:
    """
    @brief Vérifie si le client MQTT peut publier.

    @return True si le client MQTT existe et est connecté, False sinon.
    """

    return CLIENT_MQTT is not None and CLIENT_MQTT.is_connected()


def publier_json(topic: str, payload: dict, qos: int = 1, attendre_ack: bool = False, timeout_s: float = 5.0) -> bool:
    """
    @brief Publie un message JSON MQTT.

    @param topic Topic MQTT de destination.
    @param payload Dictionnaire à sérialiser en JSON.
    @param qos Niveau QoS MQTT.
    @param attendre_ack Indique si la confirmation locale doit être attendue.
    @param timeout_s Durée maximale d'attente de l'accusé local.
    @return True si la publication est acceptée, False sinon.
    """

    if not topic:
        signaler_erreur("MQTT_ERR", "Topic MQTT vide")
        afficher_codes_actifs()
        return False

    if not client_mqtt_disponible():
        signaler_erreur("MQTT_ERR", "Client MQTT non connecté")
        afficher_codes_actifs()
        return False

    try:
        info = CLIENT_MQTT.publish(topic, json.dumps(payload), qos=qos)

        if info.rc != mqtt.MQTT_ERR_SUCCESS:
            signaler_erreur("MQTT_ERR", f"Publication MQTT refusée : topic={topic}, rc={info.rc}")
            afficher_codes_actifs()
            return False

        if attendre_ack:
            info.wait_for_publish(timeout=timeout_s)
            if not info.is_published():
                signaler_erreur("MQTT_ERR", f"Publication MQTT non confirmée : {topic}")
                afficher_codes_actifs()
                return False

        resoudre_erreur("MQTT_ERR")
        afficher_codes_actifs()
        return True

    except Exception as erreur:
        signaler_erreur("MQTT_ERR", f"Erreur publication MQTT {topic} : {erreur}")
        afficher_codes_actifs()
        return False


def publier_annonce() -> bool:
    """
    @brief Publie l'annonce du boîtier.

    @details
    L'annonce permet au serveur de connaître ou mettre à jour les informations
    principales du boîtier : adresse MAC, nom réseau, adresse IP, état courant,
    état d'étalonnage et qualité du signal Wi-Fi.

    @return True si la publication est acceptée, False sinon.
    """

    etat = snapshot_etat()

    payload = {
        "timestamp": horodatage_utc(),
        "mac": CONTEXTE["mac"],
        "mac_topic": CONTEXTE["mac_topic"],
        "hostname": nettoyer_hostname(socket.gethostname()),
        "ip": nettoyer_ip(CONTEXTE["carte"].getIP()),
        "etat": etat["status_mesure"],
        "status_mesure": etat["status_mesure"],
        "etat_etalonnage": etat["etat_etalonnage_detail"],
        "etat_connexion": "connecte_mqtt",
        "qualite_signal_wifi": CONTEXTE["carte"].qualiteSignalWifi()
    }

    ok = publier_json(parametres.MQTT_TOPIC_ANNONCE, payload, qos=1)

    if ok:
        print("[ANNONCE]", json.dumps(payload, ensure_ascii=False))

    return ok


def publier_status() -> bool:
    """
    @brief Publie le status complet du boîtier.

    @details
    Le status contient l'état courant du boîtier, les informations réseau,
    l'état de la mesure, la campagne active, la baseline du capteur et les
    erreurs actives.

    @return True si la publication est acceptée, False sinon.
    """

    if not client_mqtt_disponible():
        signaler_erreur("MQTT_ERR", "Client MQTT non connecté")
        afficher_codes_actifs()
        return False

    resoudre_erreur("MQTT_ERR")
    etat = snapshot_etat()

    try:
        baseline_eco2 = CONTEXTE["capteur"].getBaselineEco2()
        baseline_tvoc = CONTEXTE["capteur"].getBaselineTvoc()
    except Exception as erreur:
        baseline_eco2 = None
        baseline_tvoc = None
        signaler_erreur("CAPTEUR_ERR", f"Lecture baseline impossible : {erreur}")

    payload = {
        "timestamp": horodatage_utc(),
        "mac": CONTEXTE["mac"],
        "mac_topic": CONTEXTE["mac_topic"],
        "hostname": nettoyer_hostname(socket.gethostname()),
        "ip": nettoyer_ip(CONTEXTE["carte"].getIP()),
        "mqtt_connecte": etat["mqtt_connecte"],
        "status_mesure": etat["status_mesure"],
        "campagne_active": CONFIG.get("active", False) if CONFIG else False,
        "mesure_active": etat["mesure_active"],
        "campagne_id": CONFIG.get("campagne_id") if CONFIG else None,
        "baseline_eco2": baseline_eco2,
        "baseline_tvoc": baseline_tvoc,
        "etat_etalonnage_detail": etat["etat_etalonnage_detail"],
        "progression_etalonnage": etat["progression_etalonnage"],
        "temps_restant_etalonnage_s": etat["temps_restant_etalonnage_s"],
        "temps_restant_etalonnage_hms": format_hms(etat["temps_restant_etalonnage_s"]),
        "erreurs_actives": etat["erreurs_actives"],
        "codes_led_actifs": etat["codes_led_actifs"]
    }

    ok = publier_json(TOPIC_STATUS, payload, qos=1)

    if ok:
        print("[STATUS]", json.dumps(payload, ensure_ascii=False))

    return ok


def publier_mesure(co2: int, tvoc: int) -> bool:
    """
    @brief Publie une mesure CO2/TVOC.

    @param co2 Valeur CO2 mesurée en ppm.
    @param tvoc Valeur TVOC mesurée en ppb.
    @return True si la publication est confirmée, False sinon.
    """

    payload = {
        "timestamp": horodatage_utc(),
        "mac": CONTEXTE["mac"],
        "mac_topic": CONTEXTE["mac_topic"],
        "campagne_id": CONFIG.get("campagne_id") if CONFIG else None,
        "co2": co2,
        "tvoc": tvoc
    }

    ok = publier_json(TOPIC_MESURES, payload, qos=1, attendre_ack=True, timeout_s=5.0)

    if ok:
        print("[MESURE]", json.dumps(payload, ensure_ascii=False))

    return ok


def traiter_configuration(donnees: dict) -> None:
    """
    @brief Applique une configuration MQTT reçue.

    @details
    Le message MQTT peut contenir des champs techniques comme mac, utilisés
    uniquement pour contrôler la cohérence entre le topic et le payload. Seules
    les clés métier utiles au boîtier sont conservées dans config_boitier.json.

    @param donnees Configuration reçue depuis le topic de configuration.
    @return Aucun retour.
    """

    try:
        from services.configuration import sauvegarder_config_boitier, valider_config_boitier

        config_locale = {
            "campagne_id": donnees.get("campagne_id"),
            "active": donnees.get("active"),
            "frequence_echantillonnage": donnees.get("frequence_echantillonnage"),
            "seuil_bas_co2": donnees.get("seuil_bas_co2"),
            "seuil_haut_co2": donnees.get("seuil_haut_co2")
        }

        valider_config_boitier(config_locale)
        sauvegarder_config_boitier(config_locale)

        if CONFIG is None:
            raise RuntimeError("Configuration locale non initialisée")

        CONFIG.clear()
        CONFIG.update(config_locale)

        resoudre_erreur("CONFIG_ERR")
        print("[CONFIG] Configuration appliquée")

    except Exception as erreur:
        signaler_erreur("CONFIG_ERR", f"Erreur configuration MQTT : {erreur}")

    afficher_codes_actifs()
    publier_status()


def traiter_commande(donnees: dict) -> None:
    """
    @brief Traite une commande MQTT.

    @details
    Les commandes acceptées sont START, STOP, ETALONNAGE et RESET_BASELINE.
    La durée d'étalonnage reçue par MQTT est convertie en entier puis bornée
    afin d'éviter une durée négative, nulle ou trop longue.

    @param donnees Payload JSON reçu depuis le topic de commande.
    @return Aucun retour.
    """

    try:
        from services.mesure_service import activer_mesure, desactiver_mesure
        from services.etalonnage_service import lancer_etalonnage, reset_baseline

        commande = str(donnees.get("commande", "")).upper()

        if commande == "START":
            if CONFIG is None or not CONFIG.get("active") or CONFIG.get("campagne_id") is None:
                signaler_erreur("CONFIG_ERR", "Commande START refusée : aucune campagne active configurée")
            else:
                activer_mesure()
                resoudre_erreur("CONFIG_ERR")

        elif commande == "STOP":
            desactiver_mesure()
            resoudre_erreur("CONFIG_ERR")

        elif commande == "ETALONNAGE":
            try:
                duree_s = int(donnees.get("duree_s", parametres.QAI_ETALONNAGE_DUREE_DEFAUT_S))
            except (TypeError, ValueError) as erreur:
                raise ValueError("duree_s doit être un entier") from erreur

            if duree_s < parametres.QAI_ETALONNAGE_DUREE_MIN_S:
                raise ValueError(f"duree_s trop courte : minimum {parametres.QAI_ETALONNAGE_DUREE_MIN_S} s")

            if duree_s > parametres.QAI_ETALONNAGE_DUREE_MAX_S:
                raise ValueError(f"duree_s trop longue : maximum {parametres.QAI_ETALONNAGE_DUREE_MAX_S} s")

            lancer_etalonnage(duree_s)
            resoudre_erreur("CONFIG_ERR")

        elif commande == "RESET_BASELINE":
            reset_baseline()
            resoudre_erreur("CONFIG_ERR")

        else:
            signaler_erreur("CONFIG_ERR", f"Commande inconnue : {commande}")

    except Exception as erreur:
        signaler_erreur("SYSTEM_ERR", f"Erreur commande MQTT : {erreur}")

    afficher_codes_actifs()
    publier_status()


def on_connect(client_mqtt, userdata, flags, reason_code, properties=None):
    """
    @brief Callback appelée lors d'une connexion MQTT.

    @return Aucun retour.
    """

    from services import etat

    if reason_code == 0:
        with LOCK_ETAT:
            etat.MQTT_CONNECTE = True

        resoudre_erreur("MQTT_ERR")
        resoudre_erreur("TLS_ERR")
        print("[MQTT] Connecté")

        client_mqtt.subscribe(TOPIC_CONFIG, qos=1)
        client_mqtt.subscribe(TOPIC_COMMANDE, qos=1)

        publier_annonce()
        publier_status()
        return

    with LOCK_ETAT:
        etat.MQTT_CONNECTE = False

    signaler_erreur("MQTT_ERR", f"Connexion MQTT refusée : {reason_code}")
    afficher_codes_actifs()


def on_disconnect(client_mqtt, userdata, disconnect_flags, reason_code, properties=None):
    """
    @brief Callback appelée lors d'une déconnexion MQTT.

    @details
    La déconnexion volontaire du client MQTT, par exemple pendant l'arrêt du
    service ou d'un test matériel, ne doit pas être considérée comme une erreur.
    Seules les pertes anormales de connexion sont signalées dans l'état global.

    @param client_mqtt Client MQTT concerné.
    @param userdata Données utilisateur associées au client.
    @param disconnect_flags Drapeaux de déconnexion fournis par Paho MQTT.
    @param reason_code Code ou raison de déconnexion.
    @param properties Propriétés MQTT v5 éventuelles.
    @return Aucun retour.
    """

    from services import etat

    with LOCK_ETAT:
        etat.MQTT_CONNECTE = False

    raison = str(reason_code)

    if raison == "Normal disconnection" or raison == "0":
        resoudre_erreur("MQTT_ERR")
        afficher_codes_actifs()
        print(f"[MQTT] Déconnexion normale : {reason_code}")
        return

    signaler_erreur("MQTT_ERR", f"Déconnexion MQTT : {reason_code}")
    afficher_codes_actifs()
    print(f"[MQTT] Déconnexion anormale : {reason_code}")


def on_message(client_mqtt, userdata, msg):
    """
    @brief Callback appelée lors de la réception d'un message MQTT.

    @details
    Le payload est décodé par qai_common afin de centraliser les contrôles
    UTF-8, JSON et taille maximale. Avant d'appliquer une configuration ou une
    commande, la fonction vérifie aussi que la MAC contenue dans le JSON
    correspond bien à la MAC présente dans le topic MQTT.

    @return Aucun retour.
    """

    try:
        donnees = decoder_payload_json(msg.payload, taille_max=2048)
        if donnees is None:
            signaler_erreur("CONFIG_ERR", "Payload MQTT invalide")
            afficher_codes_actifs()
            return

        print(f"[MQTT] Message : {msg.topic}")
        prefixe = f"{parametres.QAI_TOPIC_PREFIX}/boitiers/"

        if msg.topic == TOPIC_CONFIG:
            if not verifier_coherence_mac_topic(msg.topic, donnees.get("mac"), prefixe, "/config"):
                signaler_erreur("CONFIG_ERR", "MAC incohérente entre topic et JSON")
                afficher_codes_actifs()
                return
            traiter_configuration(donnees)

        elif msg.topic == TOPIC_COMMANDE:
            if not verifier_coherence_mac_topic(msg.topic, donnees.get("mac"), prefixe, "/cmd"):
                signaler_erreur("CONFIG_ERR", "MAC incohérente entre topic et JSON")
                afficher_codes_actifs()
                return
            traiter_commande(donnees)

    except Exception as erreur:
        signaler_erreur("MQTT_ERR", f"Erreur réception MQTT : {erreur}")
        afficher_codes_actifs()


def initialiser_mqtt(contexte: dict, config: dict) -> mqtt.Client:
    """
    @brief Initialise le client MQTT.

    @details
    Cette fonction prépare les topics MQTT du boîtier, configure le client Paho,
    active TLS, installe les callbacks puis tente la connexion au broker.

    Les topics propres au boîtier utilisent mac_topic, c'est-à-dire l'adresse MAC
    transformée avec des tirets. Cela évite de mélanger deux formats de topics
    dans l'application.

    @param contexte Contexte matériel du boîtier.
    @param config Configuration métier locale du boîtier.
    @return Client MQTT initialisé et connecté.
    @raise RuntimeError Si la configuration TLS est invalide ou si la MAC est absente.
    """

    global CLIENT_MQTT, CONTEXTE, CONFIG
    global TOPIC_CONFIG, TOPIC_COMMANDE, TOPIC_STATUS, TOPIC_MESURES

    if not contexte.get("mac"):
        raise RuntimeError("Adresse MAC Wi-Fi absente")

    if not contexte.get("mac_topic"):
        contexte["mac_topic"] = normaliser_mac_topic(contexte["mac"])

    contexte["mac"] = normaliser_mac(contexte["mac"])

    CONTEXTE = contexte
    CONFIG = config

    TOPIC_CONFIG = f"{parametres.QAI_TOPIC_PREFIX}/boitiers/{contexte['mac_topic']}/config"
    TOPIC_COMMANDE = f"{parametres.QAI_TOPIC_PREFIX}/boitiers/{contexte['mac_topic']}/cmd"
    TOPIC_STATUS = f"{parametres.QAI_TOPIC_PREFIX}/boitiers/{contexte['mac_topic']}/status"
    TOPIC_MESURES = f"{parametres.QAI_TOPIC_PREFIX}/mesures/{contexte['mac_topic']}"

    client = mqtt.Client(
        callback_api_version=mqtt.CallbackAPIVersion.VERSION2,
        client_id=f"qai-{contexte['mac_topic']}",
        protocol=mqtt.MQTTv311
    )

    CLIENT_MQTT = client
    client.username_pw_set(parametres.MQTT_USER, parametres.MQTT_PASSWORD)

    try:
        client.tls_set(ca_certs=parametres.MQTT_CERT)
        resoudre_erreur("TLS_ERR")
    except (ssl.SSLError, FileNotFoundError, OSError) as erreur:
        signaler_erreur("TLS_ERR", f"Erreur TLS MQTT : {erreur}")
        afficher_codes_actifs()
        raise RuntimeError("Configuration TLS MQTT invalide") from erreur

    client.reconnect_delay_set(
        min_delay=parametres.MQTT_RECONNECT_MIN_DELAY,
        max_delay=parametres.MQTT_RECONNECT_MAX_DELAY
    )

    client.on_connect = on_connect
    client.on_disconnect = on_disconnect
    client.on_message = on_message

    while True:
        try:
            client.connect(parametres.MQTT_BROKER, parametres.MQTT_PORT, parametres.MQTT_KEEPALIVE)
            resoudre_erreur("MQTT_ERR")
            break

        except ssl.SSLError as erreur:
            signaler_erreur("TLS_ERR", f"Connexion TLS MQTT impossible : {erreur}")
            afficher_codes_actifs()
            time.sleep(parametres.MQTT_RECONNECT_MIN_DELAY)

        except Exception as erreur:
            signaler_erreur("MQTT_ERR", f"Connexion MQTT impossible : {erreur}")
            afficher_codes_actifs()
            time.sleep(parametres.MQTT_RECONNECT_MIN_DELAY)

    client.loop_start()
    print("[MQTT] Initialisé")

    return client