#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file test_capteurSGP30_continu.py
@brief Test continu du capteur SGP30.

@details
Affiche en permanence les mesures eCO2 et TVOC.
Arrêt avec CTRL+C.
"""

import sys
import time
from pathlib import Path


REPERTOIRE_TESTS = Path(__file__).resolve().parent
REPERTOIRE_SCRIPTS = REPERTOIRE_TESTS.parent
REPERTOIRE_MODULES = REPERTOIRE_SCRIPTS / "modules"

sys.path.insert(0, str(REPERTOIRE_MODULES))

from capteurSGP30 import Capteur  # noqa: E402


def main() -> None:
    """
    @brief Lance le test continu du capteur SGP30.
    """

    print("Initialisation du capteur SGP30...")

    capteur = Capteur()

    if not capteur.estActif():
        print("Erreur : capteur SGP30 non actif.")
        return

    print("Capteur actif.")
    print("Affichage continu des mesures.")
    print("Arrêt avec CTRL+C.")
    print()

    try:
        while True:
            lecture_ok = capteur.lire_mesure()

            if lecture_ok:
                print(
                    f"CO2 : {capteur.getCO2()} ppm | "
                    f"TVOC : {capteur.getTVOC()} ppb | "
                    f"Baseline eCO2 : {capteur.getBaselineEco2()} | "
                    f"Baseline TVOC : {capteur.getBaselineTvoc()}"
                )
            else:
                print("Erreur de lecture du capteur.")

            time.sleep(1)

    except KeyboardInterrupt:
        print("\nArrêt du test demandé par l'utilisateur.")

        print("Sauvegarde de la baseline...")
        if capteur.sauvegarder_baseline():
            print("Baseline sauvegardée.")
        else:
            print("Baseline non sauvegardée.")


if __name__ == "__main__":
    main()