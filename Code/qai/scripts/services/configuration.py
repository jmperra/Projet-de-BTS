#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file configuration.py
@brief Gestion de la configuration du boîtier QAI.

@details
Ce module centralise :
- les chemins du projet ;
- le chargement du fichier .env ;
- la validation des variables d'environnement ;
- le chargement des fichiers JSON ;
- la validation de la configuration métier du boîtier.
"""

import json
import os
from pathlib import Path

from dotenv import load_dotenv


# ============================================================================
# Chemins projet
# ============================================================================

REPERTOIRE_SCRIPT = Path(__file__).resolve().parent.parent

REPERTOIRE_CONFIG = REPERTOIRE_SCRIPT / "config"

FICHIER_ENV = REPERTOIRE_CONFIG / ".env"
FICHIER_CONFIG = REPERTOIRE_CONFIG / "config_boitier.json"
FICHIER_LEDS = REPERTOIRE_CONFIG / "leds_config.json"
FICHIER_BASELINE = REPERTOIRE_CONFIG / "sgp30_baseline.json"
FICHIER_ETAT_ETALONNAGE = (
    REPERTOIRE_CONFIG / "etat_etalonnage.json"
)


# ============================================================================
# Chargement .env
# ============================================================================

if not FICHIER_ENV.exists():
    raise RuntimeError(f"Fichier .env introuvable : {FICHIER_ENV}")

load_dotenv(FICHIER_ENV)


# ============================================================================
# Lecture variables environnement
# ============================================================================

def lire_variable_env(nom: str) -> str:
    """
    @brief Lit une variable obligatoire du fichier .env.

    @param nom Nom de la variable.
    @return Valeur lue.
    @raise RuntimeError Si absente ou vide.
    """

    valeur = os.getenv(nom)

    if valeur is None or valeur.strip() == "":
        raise RuntimeError(
            f"Variable .env absente ou vide : {nom}"
        )

    return valeur.strip()


def lire_variable_env_int(
    nom: str,
    minimum: int | None = None
) -> int:
    """
    @brief Lit une variable entière du fichier .env.

    @param nom Nom de la variable.
    @param minimum Valeur minimale autorisée.
    @return Valeur entière.
    @raise RuntimeError Si invalide.
    """

    valeur = lire_variable_env(nom)

    try:
        entier = int(valeur)

    except ValueError as erreur:
        raise RuntimeError(
            f"Variable entière invalide : {nom}={valeur}"
        ) from erreur

    if minimum is not None and entier < minimum:
        raise RuntimeError(
            f"Variable trop petite : {nom}={entier}"
        )

    return entier


# ============================================================================
# Paramètres globaux
# ============================================================================

class Parametres:
    """
    @brief Contient tous les paramètres du boîtier.
    """

    # MQTT

    MQTT_BROKER = lire_variable_env("MQTT_BROKER")
    MQTT_PORT = lire_variable_env_int("MQTT_PORT", 1)

    MQTT_USER = lire_variable_env("MQTT_USER")
    MQTT_PASSWORD = lire_variable_env("MQTT_PASSWORD")

    MQTT_CERT = lire_variable_env("MQTT_CERT")

    MQTT_KEEPALIVE = lire_variable_env_int(
        "MQTT_KEEPALIVE",
        10
    )

    MQTT_RECONNECT_MIN_DELAY = lire_variable_env_int(
        "MQTT_RECONNECT_MIN_DELAY",
        1
    )

    MQTT_RECONNECT_MAX_DELAY = lire_variable_env_int(
        "MQTT_RECONNECT_MAX_DELAY",
        MQTT_RECONNECT_MIN_DELAY
    )

    MQTT_TOPIC_ANNONCE = lire_variable_env(
        "MQTT_TOPIC_ANNONCE"
    )

    QAI_TOPIC_PREFIX = lire_variable_env(
        "QAI_TOPIC_PREFIX"
    )

    # Fonctionnement

    QAI_INTERVALLE_STATUS = lire_variable_env_int(
        "QAI_INTERVALLE_STATUS",
        1
    )

    QAI_INTERVALLE_ATTENTE = lire_variable_env_int(
        "QAI_INTERVALLE_ATTENTE",
        1
    )

    QAI_INTERVALLE_SAUVEGARDE_BASELINE = (
        lire_variable_env_int(
            "QAI_INTERVALLE_SAUVEGARDE_BASELINE",
            60
        )
    )

    # Étalonnage

    QAI_ETALONNAGE_DUREE_DEFAUT_S = (
        lire_variable_env_int(
            "QAI_ETALONNAGE_DUREE_DEFAUT_S",
            60
        )
    )

    QAI_ETALONNAGE_INTERVALLE_LECTURE = (
        lire_variable_env_int(
            "QAI_ETALONNAGE_INTERVALLE_LECTURE",
            1
        )
    )

    QAI_ETALONNAGE_INTERVALLE_SAUVEGARDE = (
        lire_variable_env_int(
            "QAI_ETALONNAGE_INTERVALLE_SAUVEGARDE",
            1
        )
    )


parametres = Parametres()


# ============================================================================
# Vérifications fichiers
# ============================================================================

def verifier_fichiers_obligatoires() -> None:
    """
    @brief Vérifie les fichiers indispensables.

    @raise RuntimeError Si un fichier est absent.
    """

    fichiers = [
        FICHIER_ENV,
        FICHIER_CONFIG,
        FICHIER_LEDS,
        Path(parametres.MQTT_CERT)
    ]

    for fichier in fichiers:

        if not fichier.exists():
            raise RuntimeError(
                f"Fichier obligatoire introuvable : {fichier}"
            )


# ============================================================================
# Validation configuration boîtier
# ============================================================================

def valider_config_boitier(
    config_boitier: dict
) -> None:
    """
    @brief Vérifie la cohérence métier de la configuration.

    @param config_boitier Configuration à vérifier.
    @raise ValueError Si invalide.
    """

    cles_obligatoires = [
        "campagne_id",
        "active",
        "frequence_echantillonnage",
        "seuil_bas_co2",
        "seuil_haut_co2"
    ]

    for cle in cles_obligatoires:

        if cle not in config_boitier:
            raise ValueError(
                f"Clé absente : {cle}"
            )

    frequence = int(
        config_boitier["frequence_echantillonnage"]
    )

    seuil_bas = int(
        config_boitier["seuil_bas_co2"]
    )

    seuil_haut = int(
        config_boitier["seuil_haut_co2"]
    )

    if frequence <= 0:
        raise ValueError(
            "frequence_echantillonnage invalide"
        )

    if seuil_bas >= seuil_haut:
        raise ValueError(
            "seuil_bas_co2 >= seuil_haut_co2"
        )

    if not isinstance(config_boitier["active"], bool):
        raise ValueError(
            "active doit être booléen"
        )


# ============================================================================
# Chargement fichiers JSON
# ============================================================================

def charger_config_boitier() -> dict:
    """
    @brief Charge la configuration locale du boîtier.

    @return Configuration validée.
    """

    with open(
        FICHIER_CONFIG,
        "r",
        encoding="utf-8"
    ) as fichier:

        config = json.load(fichier)

    valider_config_boitier(config)

    return config


def sauvegarder_config_boitier(
    nouvelle_config: dict
) -> None:
    """
    @brief Sauvegarde la configuration locale.

    @param nouvelle_config Configuration à enregistrer.
    """

    with open(
        FICHIER_CONFIG,
        "w",
        encoding="utf-8"
    ) as fichier:

        json.dump(
            nouvelle_config,
            fichier,
            indent=4,
            ensure_ascii=False
        )


def charger_config_leds() -> dict:
    """
    @brief Charge la configuration LEDs.

    @return Configuration LEDs.
    """

    with open(
        FICHIER_LEDS,
        "r",
        encoding="utf-8"
    ) as fichier:

        config_leds = json.load(fichier)

    cles = [
        "pinLedVerte",
        "pinLedOrange",
        "pinLedRouge"
    ]

    for cle in cles:

        if cle not in config_leds:
            raise ValueError(
                f"Clé LED absente : {cle}"
            )

    return config_leds