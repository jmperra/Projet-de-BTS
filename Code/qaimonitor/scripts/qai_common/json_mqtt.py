#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file json_mqtt.py
@brief Décodage sécurisé des payloads JSON reçus par MQTT.

@details
Ce module évite de répéter dans chaque callback MQTT les mêmes contrôles :
décodage UTF-8, limite de taille, décodage JSON et vérification que le payload
correspond bien à un objet JSON.
"""

import json


def decoder_payload_json(payload_bytes: bytes, taille_max: int) -> dict | None:
    """
    @brief Décode un payload MQTT JSON en dictionnaire Python.

    @param payload_bytes Payload brut reçu depuis paho-mqtt.
    @param taille_max Taille maximale autorisée en caractères après décodage UTF-8.
    @return Dictionnaire décodé, ou None si le payload est invalide.
    """

    try:
        payload = payload_bytes.decode("utf-8")
    except UnicodeDecodeError:
        print("[ERREUR] Message MQTT non valide : encodage UTF-8 incorrect")
        return None

    if len(payload) > taille_max:
        print("[ERREUR] Payload MQTT ignoré : taille excessive")
        return None

    try:
        donnees = json.loads(payload)
    except json.JSONDecodeError:
        print("[ERREUR] Message MQTT non valide : JSON incorrect")
        return None

    if not isinstance(donnees, dict):
        print("[ERREUR] Payload MQTT ignoré : objet JSON attendu")
        return None

    return donnees
