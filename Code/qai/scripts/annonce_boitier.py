#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file annonce_boitier.py
@brief Publication de l'annonce MQTT du boîtier QAI.

@details
Ce script permet au boîtier QAI de s'annoncer automatiquement
au serveur de monitoring lors de son démarrage.

Il utilise la classe CarteReseau pour récupérer :
- l'adresse MAC Wi-Fi ;
- l'adresse IP active ;
- la qualité du signal Wi-Fi.

Les paramètres MQTT sont chargés depuis :

/opt/qai/scripts/config/.env

Le message est publié sur le topic MQTT :

qai/boitiers/annonce
"""

import json
import os
import socket
import sys
from datetime import datetime
from pathlib import Path

import paho.mqtt.client as mqtt
from dotenv import load_dotenv


# ============================================================================
# Chemins du projet
# ============================================================================

REPERTOIRE_SCRIPT = Path(__file__).resolve().parent
"""Répertoire contenant le script courant."""

REPERTOIRE_MODULES = REPERTOIRE_SCRIPT / "modules"
"""Répertoire contenant les modules Python du projet QAI."""

FICHIER_ENV = REPERTOIRE_SCRIPT / "config" / ".env"
"""Chemin vers le fichier d'environnement contenant les paramètres MQTT."""

sys.path.insert(0, str(REPERTOIRE_MODULES))

from carteReseau import CarteReseau  # noqa: E402


# ============================================================================
# Chargement de la configuration
# ============================================================================

load_dotenv(FICHIER_ENV)

BROKER = os.getenv("MQTT_BROKER")
"""Adresse DNS ou IP du broker MQTT."""

PORT = int(os.getenv("MQTT_PORT", "8883"))
"""Port MQTT sécurisé TLS."""

MQTT_USER = os.getenv("MQTT_USER")
"""Nom d'utilisateur MQTT utilisé par le boîtier."""

MQTT_PASSWORD = os.getenv("MQTT_PASSWORD")
"""Mot de passe MQTT du boîtier."""

CERT_CA = os.getenv("MQTT_CERT")
"""Chemin vers le certificat utilisé pour vérifier le broker MQTT."""

TOPIC_ANNONCE = os.getenv("MQTT_TOPIC_ANNONCE")
"""Topic MQTT utilisé pour annoncer la présence du boîtier."""


# ============================================================================
# Fonctions utilitaires
# ============================================================================

def verifier_configuration() -> None:
    """
    @brief Vérifie la présence des paramètres obligatoires.

    @details
    Le script nécessite :
    - un broker MQTT ;
    - un port MQTT ;
    - un utilisateur MQTT ;
    - un mot de passe MQTT ;
    - un certificat TLS ;
    - un topic d'annonce.

    @return Aucun retour.
    @exception RuntimeError Si la configuration est incomplète.
    """
    if not BROKER:
        raise RuntimeError("MQTT_BROKER absent du fichier .env")

    if not MQTT_USER:
        raise RuntimeError("MQTT_USER absent du fichier .env")

    if not MQTT_PASSWORD:
        raise RuntimeError("MQTT_PASSWORD absent du fichier .env")

    if not CERT_CA:
        raise RuntimeError("MQTT_CERT absent du fichier .env")

    if not TOPIC_ANNONCE:
        raise RuntimeError("MQTT_TOPIC_ANNONCE absent du fichier .env")

    if not Path(CERT_CA).exists():
        raise RuntimeError(f"Certificat MQTT introuvable : {CERT_CA}")


def construire_annonce() -> dict:
    """
    @brief Construit le message d'annonce du boîtier.

    @details
    Les informations réseau sont récupérées avec la classe CarteReseau.

    Champs envoyés :
    - type du message ;
    - adresse MAC Wi-Fi ;
    - nom d'hôte ;
    - adresse IP ;
    - état d'appairage ;
    - état de connexion ;
    - état d'étalonnage ;
    - type de capteur ;
    - version logicielle ;
    - qualité du signal Wi-Fi ;
    - horodatage.

    @return Dictionnaire Python représentant le message JSON d'annonce.
    """
    carte_reseau = CarteReseau()
    mac = carte_reseau.getMac().upper()

    return {
        "type": "annonce_boitier",
        "mac": mac,
        "hostname": socket.gethostname(),
        "ip": carte_reseau.getIP(),
        "etat": "en_attente_appairage",
        "etat_connexion": "connecte_mqtt",
        "etat_etalonnage": "non_verifie",
        "capteur": "SGP30",
        "version": "1.0",
        "qualite_signal_wifi": carte_reseau.qualiteSignalWifi(),
        "timestamp": datetime.now().isoformat(timespec="seconds")
    }


def main() -> None:
    """
    @brief Point d'entrée principal du script.

    @details
    Cette fonction :
    - vérifie la configuration ;
    - récupère la MAC Wi-Fi du boîtier ;
    - crée un client MQTT ;
    - force l'utilisation de MQTT v3.1.1 ;
    - configure l'authentification ;
    - active TLS ;
    - se connecte au broker ;
    - publie le message d'annonce ;
    - affiche le message publié ;
    - ferme la connexion MQTT.

    @return Aucun retour.
    """
    verifier_configuration()

    carte_reseau = CarteReseau()
    mac = carte_reseau.getMac().upper()

    if not mac:
        raise RuntimeError("Adresse MAC Wi-Fi introuvable")

    client_id = f"qai-{mac.replace(':', '-')}"

    client = mqtt.Client(
        callback_api_version=mqtt.CallbackAPIVersion.VERSION2,
        client_id=client_id,
        protocol=mqtt.MQTTv311
    )

    client.username_pw_set(MQTT_USER, MQTT_PASSWORD)
    client.tls_set(ca_certs=CERT_CA)

    client.connect(BROKER, PORT, 60)

    annonce = construire_annonce()

    resultat = client.publish(
        TOPIC_ANNONCE,
        json.dumps(annonce),
        qos=1
    )

    resultat.wait_for_publish()

    print("Annonce publiée :")
    print(json.dumps(annonce, indent=4, ensure_ascii=False))

    client.disconnect()


if __name__ == "__main__":
    main()