#!/usr/bin/env python3
# -*- coding: utf-8 -*-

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

from carteReseau import CarteReseau
from capteurSGP30 import CapteurSGP30
from afficheurLED import AfficheurLED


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
# Chargement configuration boîtier
# ============================================================================

with open(FICHIER_CONFIG, "r", encoding="utf-8") as fichier:
    config = json.load(fichier)

with open(FICHIER_LEDS, "r", encoding="utf-8") as fichier:
    config_leds = json.load(fichier)


# ============================================================================
# Initialisation
# ============================================================================

print("Initialisation réseau...")
carte = CarteReseau()

print("MAC :", carte.getMac())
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
    client_id=f"qai-{carte.getMac().replace(':', '-')}",
    protocol=mqtt.MQTTv311
)

client.username_pw_set(MQTT_USER, MQTT_PASSWORD)
client.tls_set(ca_certs=CERT_CA)

client.connect(BROKER, PORT, 60)

print("MQTT connecté")


# ============================================================================
# Boucle principale
# ============================================================================

while True:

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

    topic = f"qai/mesures/{carte.getMac()}"

    payload = {
        "mac": carte.getMac(),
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