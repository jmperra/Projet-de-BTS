##
# @file test_capteur.py
# @brief Test unitaire du capteur SGP30 sur Raspberry Pi.
#
# Ce programme vérifie le bon fonctionnement du capteur SGP30
# utilisé pour mesurer la qualité de l’air.
#
# Le test permet de contrôler :
# - la présence du capteur sur le bus I2C ;
# - la lecture de la valeur eCO2 ;
# - la lecture de la valeur TVOC ;
# - la cohérence minimale des valeurs retournées.
#
# Capteur utilisé :
# - SGP30 : capteur de qualité d’air
# - eCO2 : équivalent CO2 en ppm
# - TVOC : composés organiques volatils totaux en ppb
#
# @author Jean-Michel Perra
# @date 2026
##

import unittest
import board
import busio
import adafruit_sgp30


##
# @class TestCapteurSGP30
# @brief Classe de test unitaire pour le capteur SGP30.
#
# Cette classe regroupe les tests permettant de vérifier
# que le capteur SGP30 est détecté et retourne des mesures exploitables.
#
class TestCapteurSGP30(unittest.TestCase):

    ##
    # @brief Initialise le capteur avant chaque test.
    #
    # Cette méthode est exécutée automatiquement avant chaque méthode
    # de test. Elle initialise le bus I2C puis crée l’objet capteur.
    #
    def setUp(self):
        self.i2c = busio.I2C(board.SCL, board.SDA)
        self.capteur = adafruit_sgp30.Adafruit_SGP30(self.i2c)
        self.capteur.iaq_init()

    ##
    # @brief Vérifie que le capteur retourne un numéro de série.
    #
    # Le numéro de série permet de confirmer que le capteur répond
    # correctement sur le bus I2C.
    #
    def test_numero_serie(self):
        numero_serie = self.capteur.serial
        self.assertIsNotNone(numero_serie)

    ##
    # @brief Vérifie que la mesure eCO2 est valide.
    #
    # La valeur eCO2 doit être un entier positif.
    # Une valeur typique minimale est 400 ppm.
    #
    def test_mesure_eco2(self):
        eco2 = self.capteur.eCO2
        self.assertIsInstance(eco2, int)
        self.assertGreaterEqual(eco2, 400)

    ##
    # @brief Vérifie que la mesure TVOC est valide.
    #
    # La valeur TVOC doit être un entier positif ou nul.
    #
    def test_mesure_tvoc(self):
        tvoc = self.capteur.TVOC
        self.assertIsInstance(tvoc, int)
        self.assertGreaterEqual(tvoc, 0)


##
# @brief Point d’entrée du programme de test.
#
# Lance automatiquement les tests unitaires lorsque le fichier
# est exécuté directement avec Python.
#
if __name__ == "__main__":
    unittest.main()