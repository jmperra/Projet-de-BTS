#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file test_etalonage_sgp30.py
@brief Lance l'étalonnage long du capteur SGP30.
"""

import sys
from pathlib import Path

REPERTOIRE_TESTS = Path(__file__).resolve().parent
REPERTOIRE_SCRIPTS = REPERTOIRE_TESTS.parent
REPERTOIRE_MODULES = REPERTOIRE_SCRIPTS / "modules"

sys.path.insert(0, str(REPERTOIRE_MODULES))

from capteurSGP30 import Capteur  # noqa: E402


def main() -> None:
    """
    @brief Point d'entrée du programme d'étalonnage.
    """

    capteur = Capteur()

    if not capteur.estActif():
        print("Capteur SGP30 non actif.")
        return

    capteur.etalonner(
        duree_heures=12,
        intervalle_lecture=1,
        intervalle_sauvegarde=10
    )


if __name__ == "__main__":
    main()