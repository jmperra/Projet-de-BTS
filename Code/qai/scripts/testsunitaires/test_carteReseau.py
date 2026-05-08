#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import sys
from pathlib import Path

REPERTOIRE_TESTS = Path(__file__).resolve().parent
REPERTOIRE_SCRIPTS = REPERTOIRE_TESTS.parent
REPERTOIRE_MODULES = REPERTOIRE_SCRIPTS / "modules"

sys.path.insert(0, str(REPERTOIRE_MODULES))

from carteReseau import CarteReseau

carte = CarteReseau()

print("Interface active :", carte.getInterface())
print("Interface Wi-Fi :", carte.getInterfaceWifi())
print("IP :", carte.getIP())
print("MAC identifiant :", carte.getMac())
print("Connecté :", carte.estConnecte())
print("Wi-Fi présent :", carte.estWifi())
print("Qualité Wi-Fi :", carte.qualiteSignalWifi())