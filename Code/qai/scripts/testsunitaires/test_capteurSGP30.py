#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file test_capteurSGP30.py
@brief Test manuel console de la classe Capteur.
"""

import sys
import time
from pathlib import Path


REPERTOIRE_TESTS = Path(__file__).resolve().parent
REPERTOIRE_SCRIPTS = REPERTOIRE_TESTS.parent
REPERTOIRE_MODULES = REPERTOIRE_SCRIPTS / "modules"

sys.path.insert(0, str(REPERTOIRE_MODULES))

from capteurSGP30 import Capteur  # noqa: E402


def pause(message: str = "Appuie sur Entrée pour continuer...") -> None:
    """
    @brief Met le test en pause.
    @param message Message affiché.
    """
    input(f"\n{message}")


def titre(texte: str) -> None:
    """
    @brief Affiche un titre de test.
    @param texte Texte du titre.
    """
    print("\n" + "=" * 60)
    print(texte)
    print("=" * 60)


def afficher_capteur(capteur: Capteur) -> None:
    """
    @brief Affiche l'état du capteur.
    @param capteur Instance de Capteur.
    """
    print(f"Capteur actif  : {capteur.estActif()}")
    print(f"CO2            : {capteur.getCO2()} ppm")
    print(f"TVOC           : {capteur.getTVOC()} ppb")
    print(f"Baseline eCO2  : {capteur.getBaselineEco2()}")
    print(f"Baseline TVOC  : {capteur.getBaselineTvoc()}")


def main() -> None:
    """
    @brief Point d'entrée du test.
    """

    titre("TEST CLASSE CAPTEUR SGP30")

    print(f"Répertoire tests   : {REPERTOIRE_TESTS}")
    print(f"Répertoire modules : {REPERTOIRE_MODULES}")

    pause("Vérifie que le SGP30 est branché, puis appuie sur Entrée...")

    titre("1 - INITIALISATION")
    capteur = Capteur()
    afficher_capteur(capteur)
    pause()

    if not capteur.estActif():
        titre("ERREUR CAPTEUR")
        print("Le capteur n'est pas actif.")
        print("Vérifications à faire :")
        print("- I2C activé avec raspi-config")
        print("- capteur visible avec : i2cdetect -y 1")
        print("- bibliothèque installée : pip install adafruit-circuitpython-sgp30")
        return

    titre("2 - LECTURE SIMPLE")
    resultat = capteur.lire_mesure()
    print(f"Lecture réussie : {resultat}")
    afficher_capteur(capteur)
    pause()

    titre("3 - LECTURES SUCCESSIVES")
    print("60 lectures espacées d'une seconde.")

    for i in range(1, 60):
        resultat = capteur.lire_mesure()
        print(
            f"Lecture {i}/5 | "
            f"OK={resultat} | "
            f"CO2={capteur.getCO2()} ppm | "
            f"TVOC={capteur.getTVOC()} ppb"
        )
        time.sleep(1)

    pause()

    titre("4 - CHARGEMENT BASELINE")
    resultat = capteur.charger_baseline()
    print(f"Chargement baseline : {resultat}")
    afficher_capteur(capteur)
    pause()

    titre("5 - SAUVEGARDE BASELINE")
    print("Attention : utile surtout après stabilisation du capteur.")
    resultat = capteur.sauvegarder_baseline()
    print(f"Sauvegarde baseline : {resultat}")
    afficher_capteur(capteur)
    pause()

    titre("FIN DU TEST")
    print("Test terminé.")


if __name__ == "__main__":
    main()