#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file mqtt_client.py
@brief Création centralisée des clients MQTT TLS QAI Monitor.

@details
Ce module prépare un client paho-mqtt avec TLS, authentification, keepalive,
délais de reconnexion et paramètres communs issus du fichier .env. Il fournit
aussi une fonction commune pour publier des objets JSON sur MQTT.
"""

import json
from pathlib import Path

import paho.mqtt.client as mqtt

from Code.qai.scripts.qai_common.config import lire_env, lire_env_int


MQTT_BROKER = lire_env("MQTT_BROKER")
MQTT_PORT = lire_env_int("MQTT_PORT", 1)
MQTT_USER = lire_env("MQTT_USER")
MQTT_PASSWORD = lire_env("MQTT_PASSWORD")
MQTT_CERT = lire_env("MQTT_CERT")
MQTT_KEEPALIVE = lire_env_int("MQTT_KEEPALIVE", 10)
MQTT_QOS = lire_env_int("MQTT_QOS", 0)
MQTT_PUBLISH_TIMEOUT = lire_env_int("MQTT_PUBLISH_TIMEOUT", 1)
MQTT_RECONNECT_MIN_DELAY = lire_env_int("MQTT_RECONNECT_MIN_DELAY", 1)
MQTT_RECONNECT_MAX_DELAY = lire_env_int("MQTT_RECONNECT_MAX_DELAY", MQTT_RECONNECT_MIN_DELAY)


def verifier_certificat_mqtt() -> None:
    """
    @brief Vérifie l'existence du certificat TLS MQTT.

    @throws RuntimeError Si le certificat est introuvable.
    """

    if not MQTT_CERT or not Path(MQTT_CERT).exists():
        raise RuntimeError(f"Certificat MQTT introuvable : {MQTT_CERT}")


def creer_client_mqtt(client_id: str) -> mqtt.Client:
    """
    @brief Crée un client MQTT TLS configuré pour QAI Monitor.

    @param client_id Identifiant MQTT unique du service.
    @return Client paho-mqtt configuré mais non connecté.
    """

    verifier_certificat_mqtt()
    client = mqtt.Client(callback_api_version=mqtt.CallbackAPIVersion.VERSION2, client_id=client_id, protocol=mqtt.MQTTv311)
    client.username_pw_set(MQTT_USER, MQTT_PASSWORD)
    client.tls_set(ca_certs=MQTT_CERT)
    client.reconnect_delay_set(min_delay=MQTT_RECONNECT_MIN_DELAY, max_delay=MQTT_RECONNECT_MAX_DELAY)
    return client


def connecter_client_mqtt(client: mqtt.Client) -> None:
    """
    @brief Connecte un client MQTT au broker configuré.

    @param client Client paho-mqtt déjà configuré.
    @throws OSError Si la connexion réseau échoue.
    """

    client.connect(MQTT_BROKER, MQTT_PORT, MQTT_KEEPALIVE)


def publier_json(client: mqtt.Client, topic: str, payload: dict, taille_max: int | None = None, attendre_ack: bool = True) -> bool:
    """
    @brief Publie un dictionnaire Python sous forme JSON sur un topic MQTT.

    @param client Client MQTT connecté.
    @param topic Topic MQTT cible.
    @param payload Données à sérialiser en JSON.
    @param taille_max Taille maximale autorisée pour le message sérialisé.
    @param attendre_ack True pour attendre la confirmation de publication.
    @return True si la publication est acceptée et confirmée, False sinon.
    """

    if client is None or not client.is_connected():
        print("[MQTT] Publication refusée : client non connecté")
        return False

    if not topic:
        print("[MQTT] Publication refusée : topic vide")
        return False

    if not isinstance(payload, dict):
        print("[MQTT] Publication refusée : payload JSON objet attendu")
        return False

    try:
        message = json.dumps(payload, ensure_ascii=False)
    except (TypeError, ValueError) as erreur:
        print(f"[MQTT] Publication refusée : payload non sérialisable ({erreur})")
        return False

    if taille_max is not None and len(message.encode("utf-8")) > taille_max:
        print("[MQTT] Publication refusée : payload trop volumineux")
        return False

    info = client.publish(topic, message, qos=MQTT_QOS)
    if info.rc != mqtt.MQTT_ERR_SUCCESS:
        print(f"[MQTT] Publication refusée sur {topic}, rc={info.rc}")
        return False

    if attendre_ack:
        info.wait_for_publish(timeout=MQTT_PUBLISH_TIMEOUT)
        if not info.is_published():
            print(f"[MQTT] Publication non confirmée : {topic}")
            return False

    return True