#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file test_afficheurLED_materiel.py
@brief Test matériel réel de la bibliothèque afficheurLED.py.

@details
Ce script teste physiquement les LEDs verte, orange et rouge du boîtier QAI.

Il affiche :
- les méthodes appelées ;
- les paramètres utilisés ;
- les attributs internes de AfficheurLED ;
- l'état courant mémorisé ;
- les broches GPIO utilisées.

Les broches GPIO sont lues depuis config/leds_config.json.
"""

import json
import sys
import time
from pathlib import Path

REPERTOIRE_SCRIPT = Path(__file__).resolve().parent
REPERTOIRE_PROJET = REPERTOIRE_SCRIPT.parent
REPERTOIRE_MODULES = REPERTOIRE_PROJET / "modules"

if str(REPERTOIRE_MODULES) not in sys.path:
    sys.path.insert(0, str(REPERTOIRE_MODULES))

from afficheurLED import AfficheurLED

FICHIER_LEDS = REPERTOIRE_PROJET / "config" / "leds_config.json"

DUREE_ETAT_FIXE = 2
DUREE_ANIMATION = 5


def afficher_titre(titre: str) -> None:
    """
    @brief Affiche un titre de section.

    @param titre Titre à afficher.
    """

    print()
    print("=" * 80)
    print(titre)
    print("=" * 80)


def afficher_appel(methode: str, attributs: dict | None = None) -> None:
    """
    @brief Affiche une méthode appelée et les attributs associés.

    @param methode Nom de la méthode appelée.
    @param attributs Dictionnaire des paramètres, retours ou attributs.
    """

    print()
    print(f"[APPEL] {methode}")

    if attributs:
        for nom, valeur in attributs.items():
            print(f"        {nom} = {valeur}")


def afficher_attributs_afficheur(afficheur: AfficheurLED, contexte: str) -> None:
    """
    @brief Affiche les attributs internes importants de AfficheurLED.

    @param afficheur Instance de AfficheurLED.
    @param contexte Texte décrivant le moment de l'affichage.
    """

    afficher_appel(
        contexte,
        {
            "pinLedVerte": afficheur.pinLedVerte,
            "pinLedOrange": afficheur.pinLedOrange,
            "pinLedRouge": afficheur.pinLedRouge,
            "etatCourant": afficheur.etatCourant,
            "ledVerte.value": afficheur.ledVerte.value,
            "ledOrange.value": afficheur.ledOrange.value,
            "ledRouge.value": afficheur.ledRouge.value,
            "__animationActive": getattr(afficheur, "_AfficheurLED__animationActive"),
            "__threadAnimation": getattr(afficheur, "_AfficheurLED__threadAnimation")
        }
    )


def charger_config_leds() -> dict:
    """
    @brief Charge la configuration des broches LED.

    @return Dictionnaire contenant pinLedVerte, pinLedOrange et pinLedRouge.
    @raise RuntimeError Si le fichier est absent ou incomplet.
    """

    afficher_appel("charger_config_leds()", {"FICHIER_LEDS": FICHIER_LEDS})

    if not FICHIER_LEDS.exists():
        raise RuntimeError(f"Fichier leds_config.json introuvable : {FICHIER_LEDS}")

    with open(FICHIER_LEDS, "r", encoding="utf-8") as fichier:
        config = json.load(fichier)

    for cle in ["pinLedVerte", "pinLedOrange", "pinLedRouge"]:
        if cle not in config:
            raise RuntimeError(f"Clé absente dans leds_config.json : {cle}")

    afficher_appel(
        "résultat charger_config_leds()",
        {
            "pinLedVerte": config["pinLedVerte"],
            "pinLedOrange": config["pinLedOrange"],
            "pinLedRouge": config["pinLedRouge"]
        }
    )

    return config


def pause(message: str, duree: int = DUREE_ETAT_FIXE) -> None:
    """
    @brief Affiche une étape de test et attend.

    @param message Description de l'état attendu.
    @param duree Durée d'observation en secondes.
    """

    print(f"\n[TEST] {message}")
    time.sleep(duree)


def tester_codes_simples(afficheur: AfficheurLED) -> None:
    """
    @brief Teste les codes fixes principaux.

    @param afficheur Instance de AfficheurLED.
    """

    afficher_titre("Tests des codes fixes")

    for code, description in [
        ("MESURE_OK", "LED verte fixe attendue"),
        ("AIR_MOYEN", "LED orange fixe attendue"),
        ("AIR_DEGRADE", "LED rouge fixe attendue")
    ]:
        afficher_appel("afficheur.afficherCode(code)", {"code": code})
        afficheur.afficherCode(code)
        afficher_attributs_afficheur(afficheur, f"attributs après afficherCode('{code}')")
        pause(f"{code} : {description}")

    afficher_appel("afficheur.eteindre()")
    afficheur.eteindre()
    afficher_attributs_afficheur(afficheur, "attributs après eteindre()")
    pause("Toutes les LEDs doivent être éteintes", 1)


def tester_etat_co2(afficheur: AfficheurLED) -> None:
    """
    @brief Teste l'affichage basé sur les seuils CO2.

    @param afficheur Instance de AfficheurLED.
    """

    afficher_titre("Tests afficherEtatCO2()")

    tests = [
        (600, 800, 1200, "LED verte fixe attendue"),
        (950, 800, 1200, "LED orange fixe attendue"),
        (1400, 800, 1200, "LED rouge fixe attendue")
    ]

    for co2, seuil_bas, seuil_haut, description in tests:
        afficher_appel(
            "afficheur.afficherEtatCO2(valeurCO2, seuilBasCO2, seuilHautCO2)",
            {
                "valeurCO2": co2,
                "seuilBasCO2": seuil_bas,
                "seuilHautCO2": seuil_haut
            }
        )

        afficheur.afficherEtatCO2(co2, seuil_bas, seuil_haut)
        afficher_attributs_afficheur(afficheur, f"attributs après afficherEtatCO2({co2}, {seuil_bas}, {seuil_haut})")
        pause(f"CO2 = {co2} ppm : {description}")


def tester_animations(afficheur: AfficheurLED) -> None:
    """
    @brief Teste les codes animés.

    @param afficheur Instance de AfficheurLED.
    """

    afficher_titre("Tests des animations")

    tests = [
        ("INIT", "LED verte clignotante moyenne"),
        ("NON_APPAIRE", "LED orange clignotante lente"),
        ("APPAIRAGE", "alias NON_APPAIRE : LED orange clignotante lente"),
        ("CAMPAGNE_INACTIVE", "LED orange clignotante moyenne"),
        ("ETALONNAGE", "LED verte et orange alternées lentement"),
        ("ETALONNAGE_ERR", "LED rouge et orange alternées rapidement"),
        ("WIFI_ERR", "LED orange clignotante rapide"),
        ("MQTT_ERR", "LED rouge clignotante lente"),
        ("TLS_ERR", "LED rouge clignotante moyenne"),
        ("CONFIG_ERR", "LED rouge clignotante moyenne"),
        ("CAPTEUR_ERR", "LED rouge clignotante rapide"),
        ("SYSTEM_ERR", "LED rouge presque fixe avec extinction courte")
    ]

    for code, description in tests:
        afficher_appel("afficheur.afficherCode(code)", {"code": code})
        afficheur.afficherCode(code)
        afficher_attributs_afficheur(afficheur, f"attributs après afficherCode('{code}')")
        pause(f"{code} : {description}", DUREE_ANIMATION)


def tester_priorites(afficheur: AfficheurLED) -> None:
    """
    @brief Teste la priorité entre plusieurs codes actifs.

    @param afficheur Instance de AfficheurLED.
    """

    afficher_titre("Tests afficherCodePrioritaire()")

    tests = [
        (["MESURE_OK", "MQTT_ERR"], "Priorité MQTT_ERR : LED rouge clignotante lente attendue"),
        (["AIR_DEGRADE", "WIFI_ERR", "CONFIG_ERR"], "Priorité CONFIG_ERR : LED rouge clignotante moyenne attendue"),
        (["CAMPAGNE_INACTIVE", "ETALONNAGE"], "Priorité ETALONNAGE : LEDs verte et orange alternées attendues"),
        ([], "Liste vide : toutes les LEDs doivent être éteintes")
    ]

    for codes, description in tests:
        afficher_appel(
            "afficheur.afficherCodePrioritaire(codesActifs)",
            {
                "codesActifs": codes,
                "PRIORITES_CODES": AfficheurLED.PRIORITES_CODES
            }
        )

        afficheur.afficherCodePrioritaire(codes)
        afficher_attributs_afficheur(afficheur, f"attributs après afficherCodePrioritaire({codes})")
        pause(description, DUREE_ANIMATION if codes else 1)


def main() -> None:
    """
    @brief Lance le test matériel complet de l'afficheur LED.
    """

    afficher_titre("Démarrage test matériel AfficheurLED")

    config_leds = charger_config_leds()

    afficher_appel(
        "AfficheurLED(pin_led_verte, pin_led_orange, pin_led_rouge)",
        {
            "pin_led_verte": int(config_leds["pinLedVerte"]),
            "pin_led_orange": int(config_leds["pinLedOrange"]),
            "pin_led_rouge": int(config_leds["pinLedRouge"])
        }
    )

    afficheur = AfficheurLED(
        pin_led_verte=int(config_leds["pinLedVerte"]),
        pin_led_orange=int(config_leds["pinLedOrange"]),
        pin_led_rouge=int(config_leds["pinLedRouge"])
    )

    afficher_attributs_afficheur(afficheur, "attributs après création AfficheurLED")

    try:
        tester_codes_simples(afficheur)
        tester_etat_co2(afficheur)
        tester_animations(afficheur)
        tester_priorites(afficheur)

    finally:
        afficher_appel("afficheur.eteindre() final")
        afficheur.eteindre()
        afficher_attributs_afficheur(afficheur, "attributs après extinction finale")
        print("\n[FIN] Test terminé, LEDs éteintes.")


if __name__ == "__main__":
    main()