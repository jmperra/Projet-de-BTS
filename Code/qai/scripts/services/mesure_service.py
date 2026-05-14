#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file mesure_service.py
@brief Gestion des mesures du boîtier QAI.

@details
Ce module centralise :
- l'initialisation matérielle ;
- la lecture du capteur SGP30 ;
- l'affichage des LEDs ;
- l'activation et l'arrêt des mesures ;
- le cycle principal de mesure ;
- la publication MQTT des mesures.
"""

import sys
import time
from pathlib import Path

from services.configuration import (
    REPERTOIRE_SCRIPT,
    parametres
)

from services.etat import (
    LOCK_ETAT,
    memoriser_erreur,
    snapshot_etat
)

from services.mqtt_service import (
    publier_mesure,
    publier_status
)


# ============================================================================
# Chargement modules matériels
# ============================================================================

REPERTOIRE_MODULES = REPERTOIRE_SCRIPT / "modules"

sys.path.insert(0, str(REPERTOIRE_MODULES))

from carteReseau import CarteReseau  # noqa: E402
from capteurSGP30 import CapteurSGP30  # noqa: E402
from afficheurLED import AfficheurLED  # noqa: E402


# ============================================================================
# Variables globales
# ============================================================================

CONTEXTE_MATERIEL = None


# ============================================================================
# Fonctions état mesures
# ============================================================================

def activer_mesure() -> None:
    """
    @brief Active les mesures du boîtier.
    """

    from services import etat

    with LOCK_ETAT:
        etat.MESURE_ACTIVE = True
        etat.ETAT_ETALONNAGE_DETAIL = "aucun"

    print("[MESURE] Mesures activées")


def desactiver_mesure() -> None:
    """
    @brief Désactive les mesures du boîtier.
    """

    from services import etat

    with LOCK_ETAT:
        etat.MESURE_ACTIVE = False

    print("[MESURE] Mesures arrêtées")


# ============================================================================
# Initialisation matérielle
# ============================================================================

def initialiser_materiel(
    config_leds: dict
) -> dict:
    """
    @brief Initialise le matériel du boîtier.

    @param config_leds Configuration LEDs.
    @return Contexte matériel.
    """

    global CONTEXTE_MATERIEL

    print("Initialisation réseau...")

    carte = CarteReseau()

    mac = carte.getMac().upper()
    mac_topic = mac.replace(":", "-")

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

        afficheur.afficherCode("CAPTEUR_ERR")

        raise RuntimeError(
            "Capteur SGP30 absent"
        )

    CONTEXTE_MATERIEL = {
        "carte": carte,
        "capteur": capteur,
        "afficheur": afficheur,
        "mac": mac,
        "mac_topic": mac_topic
    }

    return CONTEXTE_MATERIEL


# ============================================================================
# Cycle mesure
# ============================================================================

def executer_cycle_mesure(
    client_mqtt,
    contexte: dict,
    config: dict,
    dernier_status: float,
    derniere_sauvegarde_baseline: float
):
    """
    @brief Exécute un cycle de fonctionnement.

    @param client_mqtt Client MQTT.
    @param contexte Contexte matériel.
    @param config Configuration métier.
    @param dernier_status Timestamp dernier status.
    @param derniere_sauvegarde_baseline Timestamp baseline.
    @return Nouveaux timestamps.
    """

    maintenant = time.time()

    # ------------------------------------------------------------------------
    # Publication status périodique
    # ------------------------------------------------------------------------

    if (
        maintenant - dernier_status
        >= parametres.QAI_INTERVALLE_STATUS
    ):

        publier_status()

        dernier_status = maintenant

    # ------------------------------------------------------------------------
    # État courant
    # ------------------------------------------------------------------------

    etat = snapshot_etat()

    # ------------------------------------------------------------------------
    # Étalonnage
    # ------------------------------------------------------------------------

    if etat["etalonnage_en_cours"]:

        contexte["afficheur"].afficherCode(
            "APPAIRAGE"
        )

        time.sleep(
            parametres.QAI_INTERVALLE_ATTENTE
        )

        return (
            dernier_status,
            derniere_sauvegarde_baseline
        )

    # ------------------------------------------------------------------------
    # Mesures désactivées
    # ------------------------------------------------------------------------

    if not etat["mesure_active"]:

        contexte["afficheur"].afficherCode(
            "APPAIRAGE"
        )

        time.sleep(
            parametres.QAI_INTERVALLE_ATTENTE
        )

        return (
            dernier_status,
            derniere_sauvegarde_baseline
        )

    # ------------------------------------------------------------------------
    # Campagne inactive
    # ------------------------------------------------------------------------

    if not config.get("active", False):

        contexte["afficheur"].afficherCode(
            "APPAIRAGE"
        )

        time.sleep(
            parametres.QAI_INTERVALLE_ATTENTE
        )

        return (
            dernier_status,
            derniere_sauvegarde_baseline
        )

    # ------------------------------------------------------------------------
    # Lecture capteur
    # ------------------------------------------------------------------------

    lecture_ok = contexte["capteur"].lire_mesure()

    if not lecture_ok:

        memoriser_erreur(
            "Lecture capteur impossible"
        )

        contexte["afficheur"].afficherCode(
            "CAPTEUR_ERR"
        )

        time.sleep(
            parametres.QAI_INTERVALLE_ATTENTE
        )

        return (
            dernier_status,
            derniere_sauvegarde_baseline
        )

    # ------------------------------------------------------------------------
    # Récupération valeurs
    # ------------------------------------------------------------------------

    co2 = contexte["capteur"].getCO2()

    tvoc = contexte["capteur"].getTVOC()

    print(
        f"CO2={co2} ppm | "
        f"TVOC={tvoc} ppb"
    )

    # ------------------------------------------------------------------------
    # LEDs qualité air
    # ------------------------------------------------------------------------

    try:

        contexte["afficheur"].afficherEtatCO2(
            co2,
            config["seuil_bas_co2"],
            config["seuil_haut_co2"]
        )

    except Exception as erreur:

        memoriser_erreur(
            f"Erreur LEDs : {erreur}"
        )

    # ------------------------------------------------------------------------
    # Publication MQTT mesure
    # ------------------------------------------------------------------------

    publier_mesure(
        co2,
        tvoc
    )

    # ------------------------------------------------------------------------
    # Temporisation fréquence échantillonnage
    # ------------------------------------------------------------------------

    time.sleep(
        int(
            config["frequence_echantillonnage"]
        )
    )

    return (
        dernier_status,
        derniere_sauvegarde_baseline
    )