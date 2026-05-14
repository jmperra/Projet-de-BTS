#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file etat.py
@brief Gestion centralisée de l'état global du boîtier QAI.
"""

import threading
from datetime import datetime


# ============================================================================
# État global
# ============================================================================

MESURE_ACTIVE = False
ETALONNAGE_EN_COURS = False
MQTT_CONNECTE = False

ETAT_ETALONNAGE_DETAIL = "aucun"

PROGRESSION_ETALONNAGE = 0
TEMPS_RESTANT_ETALONNAGE_S = 0

DERNIERE_ERREUR = None

LOCK_ETAT = threading.Lock()


# ============================================================================
# Fonctions erreurs
# ============================================================================

def memoriser_erreur(message: str) -> None:
    """
    @brief Mémorise la dernière erreur connue.

    @param message Message erreur.
    """

    global DERNIERE_ERREUR

    DERNIERE_ERREUR = {
        "date": datetime.now().isoformat(timespec="seconds"),
        "message": message
    }

    print(f"[ERREUR] {message}")


# ============================================================================
# Fonctions état
# ============================================================================

def get_status_mesure_sans_lock() -> str:
    """
    @brief Retourne le status métier courant.

    @return start, stop ou etalonnage.
    """

    if ETALONNAGE_EN_COURS:
        return "etalonnage"

    if MESURE_ACTIVE:
        return "start"

    return "stop"


def snapshot_etat() -> dict:
    """
    @brief Retourne une copie thread-safe de l'état.

    @return Dictionnaire état.
    """

    with LOCK_ETAT:

        return {
            "mesure_active": MESURE_ACTIVE,
            "etalonnage_en_cours": ETALONNAGE_EN_COURS,
            "mqtt_connecte": MQTT_CONNECTE,
            "etat_etalonnage_detail":
                ETAT_ETALONNAGE_DETAIL,
            "progression_etalonnage":
                PROGRESSION_ETALONNAGE,
            "temps_restant_etalonnage_s":
                TEMPS_RESTANT_ETALONNAGE_S,
            "status_mesure":
                get_status_mesure_sans_lock(),
            "derniere_erreur":
                DERNIERE_ERREUR
        }