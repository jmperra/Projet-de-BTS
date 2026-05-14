#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file mesure_service.py
@brief Gestion des mesures du boîtier QAI.

@details
Ce module centralise l'initialisation matérielle, l'activation des mesures, la
lecture du capteur SGP30, la détermination de la qualité d'air, la vérification
réseau locale, la mise à jour des codes LED actifs et la publication MQTT des
mesures.

Les erreurs actives sont signalées à etat.py avec signaler_erreur(). Elles sont
ensuite exploitées par le status MQTT et par l'afficheur LED.
"""

import sys
import time

from services.configuration import REPERTOIRE_SCRIPT, parametres
from services.etat import (
    LOCK_ETAT,
    ajouter_code_led,
    retirer_code_led,
    definir_codes_led,
    signaler_erreur,
    resoudre_erreur,
    snapshot_etat
)
from services.mqtt_service import publier_mesure, publier_status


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
# Fonctions utilitaires LEDs et réseau
# ============================================================================

def afficher_codes_actifs(contexte: dict) -> None:
    """
    @brief Met à jour l'affichage LED à partir de l'état global.

    @details
    La fonction lit les codes LED actifs dans le snapshot de l'état, puis les
    transmet à AfficheurLED. La priorité reste gérée dans afficheurLED.py.

    @param contexte Contexte matériel contenant l'objet afficheur.
    @return Aucun retour.
    """

    try:
        contexte["afficheur"].afficherCodePrioritaire(snapshot_etat()["codes_led_actifs"])
    except Exception as erreur:
        signaler_erreur("SYSTEM_ERR", f"Erreur affichage LED : {erreur}")


def definir_et_afficher_codes(contexte: dict, codes: list) -> None:
    """
    @brief Définit les codes LED non-erreur puis met à jour l'affichage.

    @details
    Les erreurs actives déjà présentes sont conservées par definir_codes_led().
    Cette fonction sert aux états métier normaux comme ETALONNAGE,
    CAMPAGNE_INACTIVE, MESURE_OK, AIR_MOYEN ou AIR_DEGRADE.

    @param contexte Contexte matériel contenant l'objet afficheur.
    @param codes Liste des codes LED métier à appliquer.
    @return Aucun retour.
    """

    definir_codes_led(codes)
    afficher_codes_actifs(contexte)


def verifier_reseau(contexte: dict) -> bool:
    """
    @brief Vérifie l'état du réseau Wi-Fi local.

    @details
    La fonction rafraîchit d'abord l'état de la carte réseau, puis vérifie si
    l'interface Wi-Fi est disponible et connectée. En cas d'échec, WIFI_ERR
    devient une erreur active. Si le réseau revient, WIFI_ERR est résolue.

    @param contexte Contexte matériel contenant l'objet carte réseau.
    @return True si le réseau est disponible, False sinon.
    """

    try:
        carte = contexte["carte"]
        carte.rafraichir()

        if carte.estWifi() and carte.estConnecte():
            resoudre_erreur("WIFI_ERR")
            return True

        signaler_erreur("WIFI_ERR", "Réseau Wi-Fi indisponible")
        return False

    except Exception as erreur:
        signaler_erreur("WIFI_ERR", f"Vérification Wi-Fi impossible : {erreur}")
        return False


def determiner_code_qualite_air(valeurCO2: int, seuilBasCO2: int, seuilHautCO2: int) -> str:
    """
    @brief Détermine le code LED associé à la qualité d'air.

    @details
    La valeur CO2 est comparée aux seuils de campagne pour produire un code
    métier exploitable par l'afficheur LED.

    @param valeurCO2 Valeur CO2 mesurée en ppm.
    @param seuilBasCO2 Seuil bas de CO2.
    @param seuilHautCO2 Seuil haut de CO2.
    @return MESURE_OK, AIR_MOYEN ou AIR_DEGRADE.
    """

    if valeurCO2 < seuilBasCO2:
        return "MESURE_OK"

    if valeurCO2 < seuilHautCO2:
        return "AIR_MOYEN"

    return "AIR_DEGRADE"


# ============================================================================
# Fonctions état mesures
# ============================================================================

def activer_mesure() -> None:
    """
    @brief Active les mesures du boîtier.

    @details
    La mesure passe à l'état actif et l'état détaillé d'étalonnage est remis à
    aucun. Les codes d'attente sont retirés, car le cycle de mesure pourra
    ensuite afficher la qualité d'air.

    @return Aucun retour.
    """

    from services import etat

    with LOCK_ETAT:
        etat.MESURE_ACTIVE = True
        etat.ETAT_ETALONNAGE_DETAIL = "aucun"

    retirer_code_led("CAMPAGNE_INACTIVE")
    retirer_code_led("NON_APPAIRE")
    print("[MESURE] Mesures activées")


def desactiver_mesure() -> None:
    """
    @brief Désactive les mesures du boîtier.

    @details
    La mesure passe à l'état arrêté. Le prochain cycle affichera
    CAMPAGNE_INACTIVE si aucune erreur plus prioritaire n'est active.

    @return Aucun retour.
    """

    from services import etat

    with LOCK_ETAT:
        etat.MESURE_ACTIVE = False

    ajouter_code_led("CAMPAGNE_INACTIVE")
    print("[MESURE] Mesures arrêtées")


# ============================================================================
# Initialisation matérielle
# ============================================================================

def initialiser_materiel(config_leds: dict) -> dict:
    """
    @brief Initialise le matériel du boîtier QAI.

    @details
    La fonction initialise la carte réseau, l'afficheur LED et le capteur SGP30.
    Le code INIT est affiché pendant le démarrage. Si le réseau Wi-Fi est absent,
    WIFI_ERR est signalé. Si le capteur est absent, CAPTEUR_ERR est signalé
    comme erreur active.

    @param config_leds Configuration des broches GPIO des LEDs.
    @return Contexte matériel contenant carte, capteur, afficheur, mac et mac_topic.
    @raise RuntimeError Si le capteur SGP30 est absent ou non fonctionnel.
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

    CONTEXTE_MATERIEL = {
        "carte": carte,
        "capteur": capteur,
        "afficheur": afficheur,
        "mac": mac,
        "mac_topic": mac_topic
    }

    verifier_reseau(CONTEXTE_MATERIEL)
    afficher_codes_actifs(CONTEXTE_MATERIEL)

    if not capteur.estActif():
        signaler_erreur("CAPTEUR_ERR", "Capteur SGP30 absent")
        afficher_codes_actifs(CONTEXTE_MATERIEL)
        raise RuntimeError("Capteur SGP30 absent")

    resoudre_erreur("CAPTEUR_ERR")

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
    @brief Exécute un cycle de fonctionnement du boîtier.

    @details
    Le cycle publie périodiquement le status, vérifie le réseau Wi-Fi, traite les
    états d'attente, lit le capteur SGP30, met à jour la qualité d'air, publie
    la mesure MQTT et temporise selon la fréquence d'échantillonnage.

    Les erreurs actives sont ajoutées avec signaler_erreur() et retirées avec
    resoudre_erreur() lorsque le défaut n'est plus présent.

    @param client_mqtt Client MQTT utilisé par les services de publication.
    @param contexte Contexte matériel du boîtier.
    @param config Configuration métier de la campagne locale.
    @param dernier_status Timestamp de la dernière publication de status.
    @param derniere_sauvegarde_baseline Timestamp de dernière sauvegarde baseline.
    @return Tuple contenant le nouveau dernier_status et derniere_sauvegarde_baseline.
    """

    maintenant = time.time()
    reseau_ok = verifier_reseau(contexte)
    afficher_codes_actifs(contexte)

    if maintenant - dernier_status >= parametres.QAI_INTERVALLE_STATUS:
        publier_status()
        dernier_status = maintenant

    etat = snapshot_etat()

    if etat["etalonnage_en_cours"]:
        definir_et_afficher_codes(contexte, ["ETALONNAGE"])
        time.sleep(parametres.QAI_INTERVALLE_ATTENTE)
        return dernier_status, derniere_sauvegarde_baseline

    retirer_code_led("ETALONNAGE")

    if not etat["mesure_active"]:
        definir_et_afficher_codes(contexte, ["CAMPAGNE_INACTIVE"])
        time.sleep(parametres.QAI_INTERVALLE_ATTENTE)
        return dernier_status, derniere_sauvegarde_baseline

    if not config.get("active", False):
        definir_et_afficher_codes(contexte, ["CAMPAGNE_INACTIVE"])
        time.sleep(parametres.QAI_INTERVALLE_ATTENTE)
        return dernier_status, derniere_sauvegarde_baseline

    retirer_code_led("CAMPAGNE_INACTIVE")

    lecture_ok = contexte["capteur"].lire_mesure()

    if not lecture_ok:
        signaler_erreur("CAPTEUR_ERR", "Lecture capteur impossible")
        afficher_codes_actifs(contexte)
        publier_status()
        time.sleep(parametres.QAI_INTERVALLE_ATTENTE)
        return dernier_status, derniere_sauvegarde_baseline

    resoudre_erreur("CAPTEUR_ERR")

    co2 = contexte["capteur"].getCO2()
    tvoc = contexte["capteur"].getTVOC()
    print(f"CO2={co2} ppm | TVOC={tvoc} ppb")

    code_qualite_air = determiner_code_qualite_air(co2, config["seuil_bas_co2"], config["seuil_haut_co2"])
    definir_et_afficher_codes(contexte, [code_qualite_air])

    if reseau_ok:
        publier_mesure(co2, tvoc)

    time.sleep(int(config["frequence_echantillonnage"]))

    return dernier_status, derniere_sauvegarde_baseline