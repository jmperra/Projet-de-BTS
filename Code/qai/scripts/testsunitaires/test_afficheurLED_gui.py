#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file test_afficheurLED_console.py
@brief Script de test manuel en console de la classe AfficheurLED.

@details
Ce script est prévu pour être placé dans :
Code/qai/scripts/testsunitaires/

Il charge :
- la classe AfficheurLED depuis Code/qai/scripts/modules/afficheurLED.py
- la configuration GPIO depuis Code/qai/scripts/config/leds_config.json

Le test est volontairement simple :
une action est lancée, un retour écran est affiché, puis le script attend
que l'utilisateur appuie sur Entrée avant de passer au test suivant.
"""

import json
import sys
from pathlib import Path


# ============================================================================
# Chemins du projet
# ============================================================================

REPERTOIRE_TESTS = Path(__file__).resolve().parent
REPERTOIRE_SCRIPTS = REPERTOIRE_TESTS.parent
REPERTOIRE_MODULES = REPERTOIRE_SCRIPTS / "modules"
FICHIER_CONFIG_LEDS = REPERTOIRE_SCRIPTS / "config" / "leds_config.json"

sys.path.insert(0, str(REPERTOIRE_MODULES))

from afficheurLED import AfficheurLED


# ============================================================================
# Fonctions utilitaires
# ============================================================================

def pause(message: str = "Appuie sur Entrée pour continuer...") -> None:
    """
    @brief Met le script en pause.
    @param message Message affiché avant l'attente clavier.
    """
    input(f"\n{message}")


def afficher_titre(titre: str) -> None:
    """
    @brief Affiche un titre dans la console.
    @param titre Titre à afficher.
    """
    print("\n" + "=" * 70)
    print(titre)
    print("=" * 70)


def charger_configuration_leds() -> dict:
    """
    @brief Charge la configuration des LEDs depuis le fichier JSON.
    @return Dictionnaire contenant les GPIO des LEDs.
    """

    with open(FICHIER_CONFIG_LEDS, "r", encoding="utf-8") as fichier:
        configuration = json.load(fichier)

    cles_obligatoires = [
        "pinLedVerte",
        "pinLedOrange",
        "pinLedRouge"
    ]

    for cle in cles_obligatoires:
        if cle not in configuration:
            raise KeyError(f"Clé absente du fichier JSON : {cle}")

    return configuration


def afficher_configuration(configuration: dict) -> None:
    """
    @brief Affiche la configuration GPIO.
    @param configuration Configuration des LEDs.
    """

    print("Configuration GPIO chargée :")
    print(f"  LED verte  : GPIO {configuration['pinLedVerte']}")
    print(f"  LED orange : GPIO {configuration['pinLedOrange']}")
    print(f"  LED rouge  : GPIO {configuration['pinLedRouge']}")


def afficher_etat(afficheur: AfficheurLED) -> None:
    """
    @brief Affiche l'état courant.
    @param afficheur Instance de AfficheurLED.
    """

    print(f"État courant : {afficheur.etat_courant}")


# ============================================================================
# Tests
# ============================================================================

def tester_affichage_co2(afficheur: AfficheurLED) -> None:
    """
    @brief Teste afficher_etat_co2().
    @param afficheur Instance de AfficheurLED.
    """

    seuil_bas = 1000
    seuil_haut = 1700

    afficher_titre("TEST CO2 : LED VERTE")
    print("Valeur testée : 800 ppm")
    print("Résultat attendu : LED verte allumée")
    afficheur.afficher_etat_co2(800, seuil_bas, seuil_haut)
    afficher_etat(afficheur)
    pause()

    afficher_titre("TEST CO2 : LED ORANGE")
    print("Valeur testée : 1200 ppm")
    print("Résultat attendu : LED orange allumée")
    afficheur.afficher_etat_co2(1200, seuil_bas, seuil_haut)
    afficher_etat(afficheur)
    pause()

    afficher_titre("TEST CO2 : LED ROUGE")
    print("Valeur testée : 2000 ppm")
    print("Résultat attendu : LED rouge allumée")
    afficheur.afficher_etat_co2(2000, seuil_bas, seuil_haut)
    afficher_etat(afficheur)
    pause()


def tester_codes_systeme(afficheur: AfficheurLED) -> None:
    """
    @brief Teste afficher_code().
    @param afficheur Instance de AfficheurLED.
    """

    tests = [
        ("INIT", "LED verte clignotante"),
        ("WIFI_ERR", "LED orange clignotante"),
        ("MQTT_ERR", "LED rouge clignotante"),
        ("CAPTEUR_ERR", "LED rouge clignotante rapide"),
        ("APPAIRAGE", "LED orange clignotante"),
        ("CODE_INCONNU", "Toutes LEDs éteintes")
    ]

    for code, description in tests:

        afficher_titre(f"TEST CODE : {code}")

        print(f"Résultat attendu : {description}")

        afficheur.afficher_code(code)

        afficher_etat(afficheur)

        pause()


def tester_extinction(afficheur: AfficheurLED) -> None:
    """
    @brief Teste eteindre().
    @param afficheur Instance de AfficheurLED.
    """

    afficher_titre("TEST ETEINDRE")

    print("Résultat attendu : toutes les LEDs éteintes")

    afficheur.eteindre()

    afficher_etat(afficheur)

    pause("Appuie sur Entrée pour terminer...")


# ============================================================================
# Programme principal
# ============================================================================

def main() -> None:
    """
    @brief Point d'entrée principal.
    """

    afficher_titre("TEST MANUEL AFFICHAGE LEDs")

    configuration = charger_configuration_leds()

    afficher_configuration(configuration)

    pause("Appuie sur Entrée pour initialiser les LEDs...")

    afficheur = AfficheurLED(
        configuration["pinLedVerte"],
        configuration["pinLedOrange"],
        configuration["pinLedRouge"]
    )

    print("\nAfficheur initialisé.")

    afficher_etat(afficheur)

    pause("Appuie sur Entrée pour commencer les tests...")

    try:

        tester_affichage_co2(afficheur)

        tester_codes_systeme(afficheur)

        tester_extinction(afficheur)

        afficher_titre("FIN DES TESTS")

        print("Tous les tests sont terminés.")

    finally:

        afficheur.eteindre()

        print("Sécurité : LEDs éteintes.")


if __name__ == "__main__":
    main()