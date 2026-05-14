#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file etalonnage_service.py
@brief Gestion de l'étalonnage et des baselines SGP30.

@details
Ce module centralise :
- l'état persistant d'étalonnage ;
- la validation du fichier etat_etalonnage.json ;
- l'auto-réparation du fichier d'état si son contenu est invalide ;
- la détection d'un étalonnage interrompu après reboot ;
- le lancement de l'étalonnage dans un thread séparé ;
- la progression de l'étalonnage ;
- la sauvegarde périodique de la baseline SGP30 ;
- le reset de la baseline SGP30.

Le fichier etat_etalonnage.json doit normalement contenir :

{
    "en_cours": false,
    "date_debut": null,
    "date_fin": null,
    "duree_s": null,
    "resultat": "aucun"
}

Si le fichier contient un ancien format, un JSON incomplet ou une baseline,
il est automatiquement réinitialisé avec un état propre.
"""

import json
import threading
from datetime import datetime

from services.configuration import (
    FICHIER_BASELINE,
    FICHIER_ETAT_ETALONNAGE,
    parametres
)

from services.etat import (
    LOCK_ETAT,
    memoriser_erreur
)

from services.mqtt_service import publier_status


# ============================================================================
# Variables globales
# ============================================================================

CONTEXTE = None


# ============================================================================
# Fonctions utilitaires
# ============================================================================

def initialiser_etalonnage(
    contexte: dict
) -> None:
    """
    @brief Initialise le contexte matériel utilisé par le service.

    @details
    Le contexte contient notamment le capteur SGP30. Il est fourni par
    mesure_service.initialiser_materiel() au démarrage de l'application.

    @param contexte Contexte matériel global du boîtier.
    """

    global CONTEXTE

    CONTEXTE = contexte


def get_etat_etalonnage_defaut(
    resultat: str = "aucun"
) -> dict:
    """
    @brief Retourne un état d'étalonnage par défaut.

    @param resultat Résultat initial à placer dans l'état.
    @return Dictionnaire d'état d'étalonnage.
    """

    return {
        "en_cours": False,
        "date_debut": None,
        "date_fin": None,
        "duree_s": None,
        "resultat": resultat
    }


def valider_etat_etalonnage(
    etat: dict
) -> bool:
    """
    @brief Vérifie si un dictionnaire correspond au format attendu.

    @details
    Cette validation évite qu'un fichier baseline ou un JSON incomplet soit
    interprété comme un état d'étalonnage valide.

    @param etat Dictionnaire à vérifier.
    @return True si le format est valide, False sinon.
    """

    if not isinstance(etat, dict):
        return False

    cles_attendues = [
        "en_cours",
        "date_debut",
        "date_fin",
        "duree_s",
        "resultat"
    ]

    for cle in cles_attendues:
        if cle not in etat:
            return False

    if not isinstance(etat["en_cours"], bool):
        return False

    if etat["resultat"] not in [
        "aucun",
        "en_cours",
        "succes",
        "erreur",
        "interrompu",
        "erreur_lecture",
        "reinitialise"
    ]:
        return False

    return True


def sauvegarder_etat_etalonnage(
    etat: dict
) -> None:
    """
    @brief Sauvegarde l'état persistant d'étalonnage.

    @param etat État à sauvegarder dans etat_etalonnage.json.
    """

    FICHIER_ETAT_ETALONNAGE.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    with open(
        FICHIER_ETAT_ETALONNAGE,
        "w",
        encoding="utf-8"
    ) as fichier:

        json.dump(
            etat,
            fichier,
            indent=4,
            ensure_ascii=False
        )


# ============================================================================
# Gestion état persistant
# ============================================================================

def charger_etat_etalonnage() -> dict:
    """
    @brief Charge l'état persistant d'étalonnage.

    @details
    La fonction est défensive :
    - si le fichier n'existe pas, il est créé ;
    - si le fichier est illisible, il est réinitialisé ;
    - si le fichier ne contient pas les clés attendues, il est réinitialisé ;
    - si le fichier contient par erreur une baseline, il est réinitialisé.

    @return Dictionnaire état étalonnage valide.
    """

    etat_defaut = get_etat_etalonnage_defaut()

    if not FICHIER_ETAT_ETALONNAGE.exists():

        sauvegarder_etat_etalonnage(etat_defaut)

        return etat_defaut

    try:

        with open(
            FICHIER_ETAT_ETALONNAGE,
            "r",
            encoding="utf-8"
        ) as fichier:

            etat = json.load(fichier)

    except Exception as erreur:

        memoriser_erreur(
            f"Etat étalonnage illisible, réinitialisation : {erreur}"
        )

        etat_reinitialise = get_etat_etalonnage_defaut(
            resultat="erreur_lecture"
        )

        sauvegarder_etat_etalonnage(etat_reinitialise)

        return etat_reinitialise

    if not valider_etat_etalonnage(etat):

        memoriser_erreur(
            "Etat étalonnage invalide détecté, réinitialisation"
        )

        etat_reinitialise = get_etat_etalonnage_defaut(
            resultat="reinitialise"
        )

        sauvegarder_etat_etalonnage(etat_reinitialise)

        return etat_reinitialise

    return etat


def marquer_etalonnage_demarre(
    duree_s: int
) -> None:
    """
    @brief Marque un étalonnage comme démarré.

    @param duree_s Durée prévue de l'étalonnage en secondes.
    """

    sauvegarder_etat_etalonnage(
        {
            "en_cours": True,
            "date_debut": datetime.now().isoformat(
                timespec="seconds"
            ),
            "date_fin": None,
            "duree_s": duree_s,
            "resultat": "en_cours"
        }
    )


def marquer_etalonnage_termine(
    resultat: str
) -> None:
    """
    @brief Marque un étalonnage comme terminé.

    @param resultat Résultat final : succes, erreur ou interrompu.
    """

    etat = charger_etat_etalonnage()

    sauvegarder_etat_etalonnage(
        {
            "en_cours": False,
            "date_debut": etat.get("date_debut"),
            "date_fin": datetime.now().isoformat(
                timespec="seconds"
            ),
            "duree_s": etat.get("duree_s"),
            "resultat": resultat
        }
    )


# ============================================================================
# Détection interruption
# ============================================================================

def detecter_etalonnage_interrompu() -> None:
    """
    @brief Détecte un étalonnage interrompu au démarrage.

    @details
    Si le fichier d'état indique qu'un étalonnage était en cours avant l'arrêt
    du boîtier, l'étalonnage est marqué comme interrompu. Il devra être relancé
    depuis le début.
    """

    from services import etat

    etat_persistant = charger_etat_etalonnage()

    if etat_persistant.get("en_cours") is True:

        print("[ETALONNAGE] Interruption détectée")

        with LOCK_ETAT:

            etat.ETAT_ETALONNAGE_DETAIL = (
                "etalonnage_interrompu"
            )

            etat.PROGRESSION_ETALONNAGE = 0

            etat.TEMPS_RESTANT_ETALONNAGE_S = 0

        marquer_etalonnage_termine(
            "interrompu"
        )


# ============================================================================
# Sauvegarde baseline
# ============================================================================

def sauvegarder_baseline_periodique() -> None:
    """
    @brief Sauvegarde périodiquement la baseline SGP30.

    @details
    La baseline n'est pas sauvegardée pendant un étalonnage afin d'éviter de
    figer un état intermédiaire non stabilisé.
    """

    from services.etat import snapshot_etat

    if CONTEXTE is None:

        memoriser_erreur(
            "Contexte étalonnage non initialisé"
        )

        return

    etat = snapshot_etat()

    if etat["etalonnage_en_cours"]:
        return

    try:

        ok = (
            CONTEXTE["capteur"]
            .sauvegarder_baseline()
        )

        if ok:

            print("[BASELINE] Baseline sauvegardée")

        else:

            memoriser_erreur(
                "Sauvegarde baseline impossible"
            )

    except Exception as erreur:

        memoriser_erreur(
            f"Erreur baseline : {erreur}"
        )


# ============================================================================
# Reset baseline
# ============================================================================

def reset_baseline() -> None:
    """
    @brief Supprime la baseline locale du capteur SGP30.

    @details
    Le boîtier arrête les mesures, supprime le fichier local de baseline,
    recharge l'état baseline côté capteur puis publie son status.
    """

    from services import etat

    if CONTEXTE is None:

        memoriser_erreur(
            "Contexte étalonnage non initialisé"
        )

        return

    with LOCK_ETAT:

        etat.MESURE_ACTIVE = False

        etat.ETAT_ETALONNAGE_DETAIL = (
            "baseline_reset"
        )

        etat.PROGRESSION_ETALONNAGE = 0

        etat.TEMPS_RESTANT_ETALONNAGE_S = 0

    try:

        if FICHIER_BASELINE.exists():
            FICHIER_BASELINE.unlink()

        CONTEXTE["capteur"].charger_baseline()

        print("[BASELINE] Reset baseline")

    except Exception as erreur:

        memoriser_erreur(
            f"Erreur reset baseline : {erreur}"
        )

        with LOCK_ETAT:

            etat.ETAT_ETALONNAGE_DETAIL = (
                "erreur_reset_baseline"
            )

    publier_status()


# ============================================================================
# Progression étalonnage
# ============================================================================

def maj_progression_etalonnage(
    progression: int,
    temps_restant: int,
    eco2: int,
    tvoc: int,
    baseline_eco2,
    baseline_tvoc
) -> None:
    """
    @brief Callback appelée pendant l'étalonnage.

    @param progression Pourcentage de progression.
    @param temps_restant Temps restant estimé en secondes.
    @param eco2 Dernière valeur eCO2 lue.
    @param tvoc Dernière valeur TVOC lue.
    @param baseline_eco2 Baseline eCO2 courante.
    @param baseline_tvoc Baseline TVOC courante.
    """

    from services import etat

    with LOCK_ETAT:

        etat.PROGRESSION_ETALONNAGE = int(
            progression
        )

        etat.TEMPS_RESTANT_ETALONNAGE_S = int(
            temps_restant
        )

    publier_status()


# ============================================================================
# Thread étalonnage
# ============================================================================

def thread_etalonnage(
    duree_s: int
) -> None:
    """
    @brief Exécute l'étalonnage dans un thread séparé.

    @param duree_s Durée de l'étalonnage en secondes.
    """

    from services import etat

    if CONTEXTE is None:

        memoriser_erreur(
            "Contexte étalonnage non initialisé"
        )

        return

    with LOCK_ETAT:

        etat.MESURE_ACTIVE = False

        etat.ETALONNAGE_EN_COURS = True

        etat.ETAT_ETALONNAGE_DETAIL = (
            "etalonnage_en_cours"
        )

        etat.PROGRESSION_ETALONNAGE = 0

        etat.TEMPS_RESTANT_ETALONNAGE_S = (
            duree_s
        )

    publier_status()

    print(
        f"[ETALONNAGE] Début {duree_s} seconde(s)"
    )

    try:

        resultat = CONTEXTE["capteur"].etalonner(
            duree_heures=duree_s / 3600,
            intervalle_lecture=(
                parametres
                .QAI_ETALONNAGE_INTERVALLE_LECTURE
            ),
            intervalle_sauvegarde=(
                parametres
                .QAI_ETALONNAGE_INTERVALLE_SAUVEGARDE
            ),
            callback_progression=(
                maj_progression_etalonnage
            )
        )

    except Exception as erreur:

        memoriser_erreur(
            f"Erreur étalonnage : {erreur}"
        )

        resultat = False

    with LOCK_ETAT:

        etat.ETALONNAGE_EN_COURS = False

        etat.TEMPS_RESTANT_ETALONNAGE_S = 0

        if resultat:

            etat.ETAT_ETALONNAGE_DETAIL = (
                "etalonnage_termine"
            )

            etat.PROGRESSION_ETALONNAGE = 100

            resultat_persistant = "succes"

        else:

            etat.ETAT_ETALONNAGE_DETAIL = (
                "etalonnage_erreur"
            )

            resultat_persistant = "erreur"

    marquer_etalonnage_termine(
        resultat_persistant
    )

    publier_status()


# ============================================================================
# Lancement étalonnage
# ============================================================================

def lancer_etalonnage(
    duree_s: int
) -> None:
    """
    @brief Lance un étalonnage dans un thread séparé.

    @param duree_s Durée de l'étalonnage en secondes.
    """

    from services import etat

    if duree_s <= 0:

        memoriser_erreur(
            "Durée étalonnage invalide"
        )

        return

    if CONTEXTE is None:

        memoriser_erreur(
            "Contexte étalonnage non initialisé"
        )

        return

    with LOCK_ETAT:

        if etat.ETALONNAGE_EN_COURS:

            print("[ETALONNAGE] Déjà en cours")

            return

        etat.MESURE_ACTIVE = False

        etat.ETALONNAGE_EN_COURS = True

        etat.ETAT_ETALONNAGE_DETAIL = (
            "demande"
        )

        etat.PROGRESSION_ETALONNAGE = 0

        etat.TEMPS_RESTANT_ETALONNAGE_S = (
            duree_s
        )

    marquer_etalonnage_demarre(
        duree_s
    )

    publier_status()

    thread = threading.Thread(
        target=thread_etalonnage,
        args=(duree_s,),
        daemon=True
    )

    thread.start()