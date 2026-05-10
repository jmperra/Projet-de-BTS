#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file main.py
@brief Programme principal du boîtier QAI.

@details
Ce script :
- initialise le réseau ;
- initialise les LEDs ;
- initialise le capteur SGP30 ;
- se connecte au broker MQTT en TLS ;
- publie les mesures CO2/TVOC ;
- écoute la configuration envoyée par le serveur de monitoring ;
- sauvegarde la configuration reçue dans config_boitier.json.
"""

import json
import os
import sys
import time
from pathlib import Path

import paho.mqtt.client as mqtt
from dotenv import load_dotenv


# ============================================================================
# Chemins
# ============================================================================

REPERTOIRE_SCRIPT = Path(__file__).resolve().parent
REPERTOIRE_MODULES = REPERTOIRE_SCRIPT / "modules"

sys.path.insert(0, str(REPERTOIRE_MODULES))

from carteReseau import CarteReseau  # noqa: E402
from capteurSGP30 import CapteurSGP30  # noqa: E402
from afficheurLED import AfficheurLED  # noqa: E402


# ============================================================================
# Configuration
# ============================================================================

FICHIER_ENV = REPERTOIRE_SCRIPT / "config" / ".env"
FICHIER_CONFIG = REPERTOIRE_SCRIPT / "config" / "config_boitier.json"
FICHIER_LEDS = REPERTOIRE_SCRIPT / "config" / "leds_config.json"

load_dotenv(FICHIER_ENV)

BROKER = os.getenv("MQTT_BROKER")
PORT = int(os.getenv("MQTT_PORT", "8883"))

MQTT_USER = os.getenv("MQTT_USER")
MQTT_PASSWORD = os.getenv("MQTT_PASSWORD")
CERT_CA = os.getenv("MQTT_CERT")


# ============================================================================
# Fonctions de configuration
# ============================================================================

def charger_config_boitier() -> dict:
    """
    @brief Charge la configuration locale du boîtier.
    @return Dictionnaire de configuration.
    """

    with open(FICHIER_CONFIG, "r", encoding="utf-8") as fichier:
        return json.load(fichier)


def sauvegarder_config_boitier(nouvelle_config: dict) -> None:
    """
    @brief Sauvegarde la configuration reçue par MQTT.
    @param nouvelle_config Nouvelle configuration du boîtier.
    """

    with open(FICHIER_CONFIG, "w", encoding="utf-8") as fichier:
        json.dump(
            nouvelle_config,
            fichier,
            indent=4,
            ensure_ascii=False
        )


def charger_config_leds() -> dict:
    """
    @brief Charge la configuration GPIO des LEDs.
    @return Dictionnaire contenant les broches GPIO.
    """

    with open(FICHIER_LEDS, "r", encoding="utf-8") as fichier:
        return json.load(fichier)


# ============================================================================
# Callback MQTT
# ============================================================================

def on_message(client, userdata, msg) -> None:
    """
    @brief Callback appelée à la réception d'une configuration MQTT.

    @details
    Le message reçu est sauvegardé dans :
    /opt/qai/scripts/config/config_boitier.json

    @param client Client MQTT.
    @param userdata Données utilisateur.
    @param msg Message MQTT reçu.
    """

    global config

    try:
        payload = msg.payload.decode("utf-8")

        print("Configuration MQTT reçue :")
        print(payload)

        nouvelle_config = json.loads(payload)

        cles_obligatoires = [
            "campagne_id",
            "active",
            "frequence_echantillonnage",
            "seuil_bas_co2",
            "seuil_haut_co2"
        ]

        for cle in cles_obligatoires:
            if cle not in nouvelle_config:
                print(f"Configuration ignorée : clé absente {cle}")
                return

        sauvegarder_config_boitier(nouvelle_config)
        config = nouvelle_config

        print("Configuration sauvegardée et appliquée.")

    except Exception as erreur:
        print(f"Erreur réception configuration : {erreur}")


# ============================================================================
# Chargement initial
# ============================================================================

config = charger_config_boitier()
config_leds = charger_config_leds()


# ============================================================================
# Initialisation
# ============================================================================

print("Initialisation réseau...")
carte = CarteReseau()

mac = carte.getMac()
mac_topic = mac.upper().replace(":", "-")

print("MAC :", mac)
print("IP :", carte.getIP())

print("Initialisation LEDs...")
afficheur = AfficheurLED(
    config_leds["pinLedVerte"],
    config_leds["pinLedOrange"],
    config_leds["pinLedRouge"]
)

afficheur.afficherCode("INIT")

print("Initialisation capteur...")
capteur = CapteurSGP30()

if not capteur.estActif():
    print("Erreur capteur")
    afficheur.afficherCode("CAPTEUR_ERR")
    sys.exit(1)

print("Connexion MQTT...")

client = mqtt.Client(
    callback_api_version=mqtt.CallbackAPIVersion.VERSION2,
    client_id=f"qai-{mac.replace(':', '-')}",
    protocol=mqtt.MQTTv311
)

client.username_pw_set(MQTT_USER, MQTT_PASSWORD)
client.tls_set(ca_certs=CERT_CA)
client.on_message = on_message

client.connect(BROKER, PORT, 60)

topic_config = f"qai/boitiers/{mac_topic}/config"

client.subscribe(topic_config)
client.loop_start()

print("MQTT connecté")
print("Abonnement configuration :", topic_config)


# ============================================================================
# Boucle principale
# ============================================================================

while True:

    if not config.get("active", False):
        print("Campagne inactive : attente...")
        afficheur.afficherCode("APPAIRAGE")
        time.sleep(10)
        continue

    lecture_ok = capteur.lire_mesure()

    if not lecture_ok:
        print("Erreur lecture capteur")
        afficheur.afficherCode("CAPTEUR_ERR")
        time.sleep(5)
        continue

    co2 = capteur.getCO2()
    tvoc = capteur.getTVOC()

    print(f"CO2={co2} ppm | TVOC={tvoc} ppb")

    afficheur.afficherEtatCO2(
        co2,
        config["seuil_bas_co2"],
        config["seuil_haut_co2"]
    )

    topic = f"qai/mesures/{mac}"

    payload = {
        "mac": mac,
        "campagne_id": config["campagne_id"],
        "co2": co2,
        "tvoc": tvoc
    }

    print("Topic MQTT :", topic)
    print("Payload MQTT :", json.dumps(payload, ensure_ascii=False))

    client.publish(
        topic,
        json.dumps(payload),
        qos=1
    )

    time.sleep(config["frequence_echantillonnage"])