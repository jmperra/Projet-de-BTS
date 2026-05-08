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

from capteurSGP30 import CapteurSGP30  # noqa: E402


def main() -> None:
    """
    @brief Point d'entrée du programme d'étalonnage.
    """

    print("Initialisation du capteur SGP30...")

    capteur = CapteurSGP30()

    if not capteur.estActif():
        print("Résultat final : échec, capteur SGP30 non actif.")
        return

    resultat = capteur.etalonner(
        duree_heures=12,
        intervalle_lecture=1,
        intervalle_sauvegarde=1800
    )

    if resultat:
        print("Résultat final : étalonnage terminé avec succès.")
    else:
        print("Résultat final : étalonnage échoué ou interrompu.")


if __name__ == "__main__":
    main()