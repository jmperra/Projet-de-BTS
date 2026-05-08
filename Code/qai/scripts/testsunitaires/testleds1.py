##
# @file feu_tricolore.py
# @brief Gestion de trois LEDs sur Raspberry Pi avec gpiozero.
#
# Ce programme pilote trois LEDs reliées aux GPIO du Raspberry Pi
# afin de simuler un fonctionnement de type feu tricolore.
#
# GPIO utilisés (numérotation BCM) :
# - GPIO17 : LED verte  (broche physique 11)
# - GPIO27 : LED orange (broche physique 13)
# - GPIO22 : LED rouge  (broche physique 15)
#
# Bibliothèques utilisées :
# - gpiozero : gestion simplifiée des GPIO
# - time.sleep : temporisation
#
# @author Jean-Michel Perra
# @date 2026
##

from gpiozero import LED
from time import sleep

##
# @brief Initialisation de la LED verte.
#
# LED connectée sur le GPIO BCM 17.
#
ledVerte = LED(17)

##
# @brief Initialisation de la LED orange.
#
# LED connectée sur le GPIO BCM 27.
#
ledOrange = LED(27)

##
# @brief Initialisation de la LED rouge.
#
# LED connectée sur le GPIO BCM 22.
#
ledRouge = LED(22)

##
# @brief Boucle principale du programme.
#
# Cette boucle exécute en continu la séquence :
# - Vert
# - Orange
# - Rouge
#
# Chaque état est maintenu pendant une durée définie
# avec la fonction sleep().
#
while True:

    ##
    # @brief Activation de la LED verte.
    #
    # Les autres LEDs sont éteintes.
    #
    ledVerte.on()
    ledOrange.off()
    ledRouge.off()

    print("Vert")
    sleep(5)

    ##
    # @brief Activation de la LED orange.
    #
    # Les autres LEDs sont éteintes.
    #
    ledVerte.off()
    ledOrange.on()
    ledRouge.off()

    print("Orange")
    sleep(2)

    ##
    # @brief Activation de la LED rouge.
    #
    # Les autres LEDs sont éteintes.
    #
    ledVerte.off()
    ledOrange.off()
    ledRouge.on()

    print("Rouge")
    sleep(5)