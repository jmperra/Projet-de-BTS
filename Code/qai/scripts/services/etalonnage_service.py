#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file etalonnage_service.py
@brief Gestion de l'étalonnage et des baselines SGP30.

@details
Ce module centralise l'état persistant d'étalonnage, la détection des
étalonnages interrompus, le lancement de l'étalonnage dans un thread séparé, la
progression de l'étalonnage, la sauvegarde périodique de la baseline SGP30 et
le reset de la baseline.

Les erreurs actives sont signalées à etat.py. Elles sont ensuite utilisées pour
le status MQTT et l'affichage LED prioritaire.
"""

import json
import threading
from datetime import datetime

from services.configuration import FICHIER_BASELINE, FICHIER_ETAT_ETALONNAGE, parametres
from services.etat import LOCK_ETAT, ajouter_code_led, retirer_code_led, signaler_erreur, resoudre_erreur
from services.mqtt_service import publier_status


CONTEXTE = None


def initialiser_etalonnage(contexte: dict) -> None:
    """
    @brief Initialise le contexte matériel utilisé par le service.

    @details
    Le contexte contient les objets partagés du boîtier, notamment le capteur
    SGP30 et l'afficheur LED.

    @param contexte Contexte matériel fourni par mesure_service.
    @return Aucun retour.
    """

    global CONTEXTE
    CONTEXTE = contexte


def afficher_codes_actifs() -> None:
    """
    @brief Met à jour l'affichage LED à partir de l'état global.

    @details
    La méthode lit les codes LED actifs depuis snapshot_etat() puis délègue
    l'affichage prioritaire à AfficheurLED. Une erreur d'affichage ne bloque pas
    le service d'étalonnage.

    @return Aucun retour.
    """

    if CONTEXTE is None:
        return

    try:
        from services.etat import snapshot_etat
        CONTEXTE["afficheur"].afficherCodePrioritaire(snapshot_etat()["codes_led_actifs"])
    except Exception as erreur:
        signaler_erreur("SYSTEM_ERR", f"Erreur affichage LED étalonnage : {erreur}")


def get_etat_etalonnage_defaut(resultat: str = "aucun") -> dict:
    """
    @brief Retourne un état d'étalonnage par défaut.

    @param resultat Résultat initial placé dans l'état persistant.
    @return Dictionnaire représentant un état d'étalonnage propre.
    """

    return {
        "en_cours": False,
        "date_debut": None,
        "date_fin": None,
        "duree_s": None,
        "resultat": resultat
    }


def valider_etat_etalonnage(etat: dict) -> bool:
    """
    @brief Vérifie le format d'un état d'étalonnage.

    @details
    La validation évite qu'un ancien fichier, un JSON incomplet ou une baseline
    soit interprété comme un état d'étalonnage valide.

    @param etat Dictionnaire à vérifier.
    @return True si le format est valide, False sinon.
    """

    if not isinstance(etat, dict):
        return False

    cles = ["en_cours", "date_debut", "date_fin", "duree_s", "resultat"]
    resultats = ["aucun", "en_cours", "succes", "erreur", "interrompu", "erreur_lecture", "reinitialise"]

    for cle in cles:
        if cle not in etat:
            return False

    return isinstance(etat["en_cours"], bool) and etat["resultat"] in resultats


def sauvegarder_etat_etalonnage(etat: dict) -> None:
    """
    @brief Sauvegarde l'état persistant d'étalonnage.

    @param etat État à écrire dans etat_etalonnage.json.
    @return Aucun retour.
    """

    FICHIER_ETAT_ETALONNAGE.parent.mkdir(parents=True, exist_ok=True)

    with open(FICHIER_ETAT_ETALONNAGE, "w", encoding="utf-8") as fichier:
        json.dump(etat, fichier, indent=4, ensure_ascii=False)


def charger_etat_etalonnage() -> dict:
    """
    @brief Charge l'état persistant d'étalonnage.

    @details
    Si le fichier est absent, illisible ou invalide, un état propre est recréé.
    Cette réparation est locale : elle n'est pas publiée comme erreur active car
    le défaut est corrigé immédiatement par le service.

    @return Dictionnaire d'état d'étalonnage valide.
    """

    etat_defaut = get_etat_etalonnage_defaut()

    if not FICHIER_ETAT_ETALONNAGE.exists():
        sauvegarder_etat_etalonnage(etat_defaut)
        return etat_defaut

    try:
        with open(FICHIER_ETAT_ETALONNAGE, "r", encoding="utf-8") as fichier:
            etat = json.load(fichier)
    except Exception as erreur:
        print(f"[ETALONNAGE] Etat illisible, réinitialisation : {erreur}")
        etat_reinitialise = get_etat_etalonnage_defaut("erreur_lecture")
        sauvegarder_etat_etalonnage(etat_reinitialise)
        return etat_reinitialise

    if not valider_etat_etalonnage(etat):
        print("[ETALONNAGE] Etat invalide, réinitialisation")
        etat_reinitialise = get_etat_etalonnage_defaut("reinitialise")
        sauvegarder_etat_etalonnage(etat_reinitialise)
        return etat_reinitialise

    return etat


def marquer_etalonnage_demarre(duree_s: int) -> None:
    """
    @brief Marque un étalonnage comme démarré dans le fichier persistant.

    @param duree_s Durée prévue de l'étalonnage en secondes.
    @return Aucun retour.
    """

    sauvegarder_etat_etalonnage({
        "en_cours": True,
        "date_debut": datetime.now().isoformat(timespec="seconds"),
        "date_fin": None,
        "duree_s": duree_s,
        "resultat": "en_cours"
    })


def marquer_etalonnage_termine(resultat: str) -> None:
    """
    @brief Marque un étalonnage comme terminé dans le fichier persistant.

    @param resultat Résultat final : succes, erreur ou interrompu.
    @return Aucun retour.
    """

    etat = charger_etat_etalonnage()

    sauvegarder_etat_etalonnage({
        "en_cours": False,
        "date_debut": etat.get("date_debut"),
        "date_fin": datetime.now().isoformat(timespec="seconds"),
        "duree_s": etat.get("duree_s"),
        "resultat": resultat
    })


def detecter_etalonnage_interrompu() -> None:
    """
    @brief Détecte un étalonnage interrompu au démarrage.

    @details
    Si un étalonnage était marqué en cours avant un arrêt du boîtier, il est
    clôturé avec le résultat interrompu et une erreur active ETALONNAGE_ERR est
    signalée.

    @return Aucun retour.
    """

    from services import etat

    etat_persistant = charger_etat_etalonnage()

    if etat_persistant.get("en_cours") is not True:
        return

    print("[ETALONNAGE] Interruption détectée")

    with LOCK_ETAT:
        etat.ETAT_ETALONNAGE_DETAIL = "etalonnage_interrompu"
        etat.PROGRESSION_ETALONNAGE = 0
        etat.TEMPS_RESTANT_ETALONNAGE_S = 0

    marquer_etalonnage_termine("interrompu")
    signaler_erreur("ETALONNAGE_ERR", "Etalonnage interrompu")
    afficher_codes_actifs()
    publier_status()


def sauvegarder_baseline_periodique() -> None:
    """
    @brief Sauvegarde périodiquement la baseline SGP30.

    @details
    La baseline n'est pas sauvegardée pendant un étalonnage afin d'éviter de
    conserver une valeur intermédiaire non stabilisée.

    @return Aucun retour.
    """

    from services.etat import snapshot_etat

    if CONTEXTE is None:
        signaler_erreur("SYSTEM_ERR", "Contexte étalonnage non initialisé")
        publier_status()
        return

    if snapshot_etat()["etalonnage_en_cours"]:
        return

    try:
        if CONTEXTE["capteur"].sauvegarder_baseline():
            print("[BASELINE] Baseline sauvegardée")
            resoudre_erreur("SYSTEM_ERR")
        else:
            signaler_erreur("SYSTEM_ERR", "Sauvegarde baseline impossible")
    except Exception as erreur:
        signaler_erreur("SYSTEM_ERR", f"Erreur baseline : {erreur}")

    afficher_codes_actifs()
    publier_status()


def reset_baseline() -> None:
    """
    @brief Supprime la baseline locale du capteur SGP30.

    @details
    La mesure est arrêtée, le fichier local de baseline est supprimé, puis le
    capteur recharge son état baseline.

    @return Aucun retour.
    """

    from services import etat

    if CONTEXTE is None:
        signaler_erreur("SYSTEM_ERR", "Contexte étalonnage non initialisé")
        publier_status()
        return

    with LOCK_ETAT:
        etat.MESURE_ACTIVE = False
        etat.ETAT_ETALONNAGE_DETAIL = "baseline_reset"
        etat.PROGRESSION_ETALONNAGE = 0
        etat.TEMPS_RESTANT_ETALONNAGE_S = 0

    try:
        if FICHIER_BASELINE.exists():
            FICHIER_BASELINE.unlink()

        CONTEXTE["capteur"].charger_baseline()
        resoudre_erreur("ETALONNAGE_ERR")
        print("[BASELINE] Reset baseline")
    except Exception as erreur:
        signaler_erreur("ETALONNAGE_ERR", f"Erreur reset baseline : {erreur}")

        with LOCK_ETAT:
            etat.ETAT_ETALONNAGE_DETAIL = "erreur_reset_baseline"

    afficher_codes_actifs()
    publier_status()


def maj_progression_etalonnage(
    progression: int,
    temps_restant: int,
    eco2: int,
    tvoc: int,
    baseline_eco2,
    baseline_tvoc
) -> None:
    """
    @brief Met à jour la progression de l'étalonnage.

    @param progression Pourcentage de progression.
    @param temps_restant Temps restant estimé en secondes.
    @param eco2 Dernière valeur eCO2 lue.
    @param tvoc Dernière valeur TVOC lue.
    @param baseline_eco2 Baseline eCO2 courante.
    @param baseline_tvoc Baseline TVOC courante.
    @return Aucun retour.
    """

    from services import etat

    with LOCK_ETAT:
        etat.PROGRESSION_ETALONNAGE = int(progression)
        etat.TEMPS_RESTANT_ETALONNAGE_S = int(temps_restant)

    publier_status()


def thread_etalonnage(duree_s: int) -> None:
    """
    @brief Exécute l'étalonnage dans un thread séparé.

    @details
    La fonction arrête temporairement les mesures, lance l'étalonnage du capteur
    SGP30, met à jour l'état global et publie le status final.

    @param duree_s Durée de l'étalonnage en secondes.
    @return Aucun retour.
    """

    from services import etat

    if CONTEXTE is None:
        signaler_erreur("SYSTEM_ERR", "Contexte étalonnage non initialisé")
        publier_status()
        return

    ajouter_code_led("ETALONNAGE")
    retirer_code_led("CAMPAGNE_INACTIVE")
    resoudre_erreur("ETALONNAGE_ERR")
    afficher_codes_actifs()

    with LOCK_ETAT:
        etat.MESURE_ACTIVE = False
        etat.ETALONNAGE_EN_COURS = True
        etat.ETAT_ETALONNAGE_DETAIL = "etalonnage_en_cours"
        etat.PROGRESSION_ETALONNAGE = 0
        etat.TEMPS_RESTANT_ETALONNAGE_S = duree_s

    publier_status()
    print(f"[ETALONNAGE] Début {duree_s} seconde(s)")

    try:
        resultat = CONTEXTE["capteur"].etalonner(
            duree_heures=duree_s / 3600,
            intervalle_lecture=parametres.QAI_ETALONNAGE_INTERVALLE_LECTURE,
            intervalle_sauvegarde=parametres.QAI_ETALONNAGE_INTERVALLE_SAUVEGARDE,
            callback_progression=maj_progression_etalonnage
        )
    except Exception as erreur:
        signaler_erreur("ETALONNAGE_ERR", f"Erreur étalonnage : {erreur}")
        resultat = False

    with LOCK_ETAT:
        etat.ETALONNAGE_EN_COURS = False
        etat.TEMPS_RESTANT_ETALONNAGE_S = 0

        if resultat:
            etat.ETAT_ETALONNAGE_DETAIL = "etalonnage_termine"
            etat.PROGRESSION_ETALONNAGE = 100
            resultat_persistant = "succes"
        else:
            etat.ETAT_ETALONNAGE_DETAIL = "etalonnage_erreur"
            resultat_persistant = "erreur"

    retirer_code_led("ETALONNAGE")

    if resultat:
        resoudre_erreur("ETALONNAGE_ERR")
    else:
        signaler_erreur("ETALONNAGE_ERR", "Etalonnage échoué")

    marquer_etalonnage_termine(resultat_persistant)
    afficher_codes_actifs()
    publier_status()


def lancer_etalonnage(duree_s: int) -> None:
    """
    @brief Lance un étalonnage dans un thread séparé.

    @details
    La fonction vérifie la durée demandée, refuse un lancement si un étalonnage
    est déjà en cours, marque l'état comme démarré puis crée le thread.

    @param duree_s Durée de l'étalonnage en secondes.
    @return Aucun retour.
    """

    from services import etat

    if duree_s <= 0:
        signaler_erreur("ETALONNAGE_ERR", "Durée étalonnage invalide")
        afficher_codes_actifs()
        publier_status()
        return

    if CONTEXTE is None:
        signaler_erreur("SYSTEM_ERR", "Contexte étalonnage non initialisé")
        publier_status()
        return

    with LOCK_ETAT:
        if etat.ETALONNAGE_EN_COURS:
            print("[ETALONNAGE] Déjà en cours")
            return

        etat.MESURE_ACTIVE = False
        etat.ETALONNAGE_EN_COURS = True
        etat.ETAT_ETALONNAGE_DETAIL = "demande"
        etat.PROGRESSION_ETALONNAGE = 0
        etat.TEMPS_RESTANT_ETALONNAGE_S = duree_s

    marquer_etalonnage_demarre(duree_s)
    ajouter_code_led("ETALONNAGE")
    resoudre_erreur("ETALONNAGE_ERR")
    afficher_codes_actifs()
    publier_status()

    thread = threading.Thread(target=thread_etalonnage, args=(duree_s,), daemon=True)
    thread.start()