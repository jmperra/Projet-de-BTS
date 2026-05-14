#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file configuration.py
@brief Gestion de la configuration du boîtier QAI.

@details
Ce module centralise les chemins du projet, le chargement du fichier .env, la
lecture des variables d'environnement, le chargement des fichiers JSON et la
validation des configurations locales.

Les erreurs levées par ce module sont traitées par les services appelants :
- CONFIG_ERR pour une configuration absente ou incohérente ;
- TLS_ERR pour un certificat TLS absent ou invalide.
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
FICHIER_ETAT_ETALONNAGE = REPERTOIRE_CONFIG / "etat_etalonnage.json"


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

    @details
    La variable est lue depuis l'environnement chargé par python-dotenv. Une
    variable absente ou vide est considérée comme une erreur de configuration.

    @param nom Nom de la variable d'environnement.
    @return Valeur de la variable sans espaces en début ou fin.
    @raise RuntimeError Si la variable est absente ou vide.
    """

    valeur = os.getenv(nom)

    if valeur is None or valeur.strip() == "":
        raise RuntimeError(f"Variable .env absente ou vide : {nom}")

    return valeur.strip()


def lire_variable_env_int(nom: str, minimum: int | None = None) -> int:
    """
    @brief Lit une variable entière obligatoire du fichier .env.

    @details
    La valeur est d'abord lue comme une chaîne, puis convertie en entier. Un
    minimum peut être fourni pour éviter une configuration incohérente.

    @param nom Nom de la variable d'environnement.
    @param minimum Valeur minimale autorisée, ou None si aucun minimum.
    @return Valeur entière de la variable.
    @raise RuntimeError Si la variable est absente, vide, non entière ou trop petite.
    """

    valeur = lire_variable_env(nom)

    try:
        entier = int(valeur)
    except ValueError as erreur:
        raise RuntimeError(f"Variable entière invalide : {nom}={valeur}") from erreur

    if minimum is not None and entier < minimum:
        raise RuntimeError(f"Variable trop petite : {nom}={entier}")

    return entier


# ============================================================================
# Paramètres globaux
# ============================================================================

class Parametres:
    """
    @class Parametres
    @brief Regroupe les paramètres globaux du boîtier QAI.

    @details
    Les attributs sont chargés depuis le fichier .env au démarrage du programme.
    Cette classe évite de relire les variables d'environnement dans chaque
    service.

    Les valeurs sensibles, comme le mot de passe MQTT, ne doivent pas être
    affichées dans les logs.
    """

    MQTT_BROKER = lire_variable_env("MQTT_BROKER")
    MQTT_PORT = lire_variable_env_int("MQTT_PORT", 1)
    MQTT_USER = lire_variable_env("MQTT_USER")
    MQTT_PASSWORD = lire_variable_env("MQTT_PASSWORD")
    MQTT_CERT = lire_variable_env("MQTT_CERT")

    MQTT_KEEPALIVE = lire_variable_env_int("MQTT_KEEPALIVE", 10)
    MQTT_RECONNECT_MIN_DELAY = lire_variable_env_int("MQTT_RECONNECT_MIN_DELAY", 1)
    MQTT_RECONNECT_MAX_DELAY = lire_variable_env_int(
        "MQTT_RECONNECT_MAX_DELAY",
        MQTT_RECONNECT_MIN_DELAY
    )

    MQTT_TOPIC_ANNONCE = lire_variable_env("MQTT_TOPIC_ANNONCE")
    QAI_TOPIC_PREFIX = lire_variable_env("QAI_TOPIC_PREFIX")

    QAI_INTERVALLE_STATUS = lire_variable_env_int("QAI_INTERVALLE_STATUS", 1)
    QAI_INTERVALLE_ATTENTE = lire_variable_env_int("QAI_INTERVALLE_ATTENTE", 1)
    QAI_INTERVALLE_SAUVEGARDE_BASELINE = lire_variable_env_int(
        "QAI_INTERVALLE_SAUVEGARDE_BASELINE",
        60
    )

    QAI_ETALONNAGE_DUREE_DEFAUT_S = lire_variable_env_int(
        "QAI_ETALONNAGE_DUREE_DEFAUT_S",
        60
    )
    QAI_ETALONNAGE_INTERVALLE_LECTURE = lire_variable_env_int(
        "QAI_ETALONNAGE_INTERVALLE_LECTURE",
        1
    )
    QAI_ETALONNAGE_INTERVALLE_SAUVEGARDE = lire_variable_env_int(
        "QAI_ETALONNAGE_INTERVALLE_SAUVEGARDE",
        1
    )


parametres = Parametres()


# ============================================================================
# Vérifications fichiers
# ============================================================================

def verifier_certificat_tls() -> None:
    """
    @brief Vérifie la présence du certificat TLS MQTT.

    @details
    Cette vérification est séparée des autres fichiers obligatoires afin que les
    services puissent distinguer une erreur TLS d'une erreur de configuration
    générale.

    @return Aucun retour.
    @raise RuntimeError Si le certificat TLS est introuvable.
    """

    certificat = Path(parametres.MQTT_CERT)

    if not certificat.exists():
        raise RuntimeError(f"Certificat TLS introuvable : {certificat}")


def verifier_fichiers_obligatoires() -> None:
    """
    @brief Vérifie les fichiers indispensables au démarrage du boîtier.

    @details
    La fonction contrôle la présence du fichier .env, de la configuration du
    boîtier, de la configuration des LEDs et du certificat TLS.

    @return Aucun retour.
    @raise RuntimeError Si un fichier obligatoire est absent.
    """

    for fichier in [FICHIER_ENV, FICHIER_CONFIG, FICHIER_LEDS]:
        if not fichier.exists():
            raise RuntimeError(f"Fichier obligatoire introuvable : {fichier}")

    verifier_certificat_tls()


# ============================================================================
# Chargement fichiers JSON
# ============================================================================

def charger_json(chemin_fichier: Path) -> dict:
    """
    @brief Charge un fichier JSON sous forme de dictionnaire.

    @details
    La fonction vérifie que le fichier existe, que son contenu est un JSON
    valide et que la racine du JSON est un objet.

    @param chemin_fichier Chemin du fichier JSON à charger.
    @return Dictionnaire issu du fichier JSON.
    @raise RuntimeError Si le fichier est absent, invalide ou mal structuré.
    """

    if not chemin_fichier.exists():
        raise RuntimeError(f"Fichier JSON introuvable : {chemin_fichier}")

    try:
        with open(chemin_fichier, "r", encoding="utf-8") as fichier:
            contenu = json.load(fichier)
    except json.JSONDecodeError as erreur:
        raise RuntimeError(f"JSON invalide dans {chemin_fichier} : {erreur}") from erreur

    if not isinstance(contenu, dict):
        raise RuntimeError(f"Le fichier JSON doit contenir un objet : {chemin_fichier}")

    return contenu


# ============================================================================
# Validation configuration boîtier
# ============================================================================

def valider_config_boitier(config_boitier: dict) -> None:
    """
    @brief Valide la configuration métier du boîtier.

    @details
    La configuration doit contenir les informations nécessaires au cycle de
    mesure : campagne, état actif, fréquence d'échantillonnage et seuils CO2.

    @param config_boitier Configuration locale du boîtier.
    @return Aucun retour.
    @raise ValueError Si une clé est absente ou si une valeur est incohérente.
    """

    cles = ["campagne_id", "active", "frequence_echantillonnage", "seuil_bas_co2", "seuil_haut_co2"]

    for cle in cles:
        if cle not in config_boitier:
            raise ValueError(f"Clé absente : {cle}")

    try:
        frequence = int(config_boitier["frequence_echantillonnage"])
        seuil_bas = int(config_boitier["seuil_bas_co2"])
        seuil_haut = int(config_boitier["seuil_haut_co2"])
    except (TypeError, ValueError) as erreur:
        raise ValueError(
            "frequence_echantillonnage, seuil_bas_co2 et seuil_haut_co2 doivent être des entiers"
        ) from erreur

    if not isinstance(config_boitier["active"], bool):
        raise ValueError("active doit être booléen")

    if frequence <= 0:
        raise ValueError("frequence_echantillonnage invalide")

    if seuil_bas < 0:
        raise ValueError("seuil_bas_co2 invalide")

    if seuil_haut <= 0:
        raise ValueError("seuil_haut_co2 invalide")

    if seuil_bas >= seuil_haut:
        raise ValueError("seuil_bas_co2 >= seuil_haut_co2")


def valider_config_leds(config_leds: dict) -> None:
    """
    @brief Valide la configuration GPIO des LEDs.

    @details
    Les trois broches GPIO doivent être présentes, entières, positives et
    différentes. Les noms des clés sont conservés pour rester compatibles avec
    les autres scripts.

    @param config_leds Configuration des LEDs.
    @return Aucun retour.
    @raise ValueError Si une broche est absente, invalide ou dupliquée.
    """

    cles = ["pinLedVerte", "pinLedOrange", "pinLedRouge"]

    for cle in cles:
        if cle not in config_leds:
            raise ValueError(f"Clé LED absente : {cle}")

    try:
        broches = [int(config_leds[cle]) for cle in cles]
    except (TypeError, ValueError) as erreur:
        raise ValueError("Les broches LED doivent être des entiers") from erreur

    for broche in broches:
        if broche <= 0:
            raise ValueError(f"Broche GPIO LED invalide : {broche}")

    if len(set(broches)) != len(broches):
        raise ValueError("Les broches GPIO des LEDs doivent être différentes")


# ============================================================================
# Chargement et sauvegarde configuration
# ============================================================================

def charger_config_boitier() -> dict:
    """
    @brief Charge et valide la configuration locale du boîtier.

    @return Configuration locale validée.
    @raise RuntimeError Si le fichier JSON est absent ou invalide.
    @raise ValueError Si la configuration métier est incohérente.
    """

    config = charger_json(FICHIER_CONFIG)
    valider_config_boitier(config)

    return config


def sauvegarder_config_boitier(nouvelle_config: dict) -> None:
    """
    @brief Valide puis sauvegarde la configuration locale du boîtier.

    @details
    La validation avant écriture évite d'enregistrer une configuration
    incohérente dans config_boitier.json.

    @param nouvelle_config Nouvelle configuration à enregistrer.
    @return Aucun retour.
    @raise ValueError Si la nouvelle configuration est invalide.
    @raise RuntimeError Si l'écriture du fichier échoue.
    """

    valider_config_boitier(nouvelle_config)

    try:
        with open(FICHIER_CONFIG, "w", encoding="utf-8") as fichier:
            json.dump(nouvelle_config, fichier, indent=4, ensure_ascii=False)
    except OSError as erreur:
        raise RuntimeError(f"Impossible d'écrire la configuration : {FICHIER_CONFIG}") from erreur


def charger_config_leds() -> dict:
    """
    @brief Charge et valide la configuration des LEDs.

    @return Configuration LEDs validée.
    @raise RuntimeError Si le fichier JSON est absent ou invalide.
    @raise ValueError Si la configuration des LEDs est incohérente.
    """

    config_leds = charger_json(FICHIER_LEDS)
    valider_config_leds(config_leds)

    return config_leds