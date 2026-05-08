"""
@file afficheurLED.py
@brief Gestion des LEDs du boîtier QAI.
"""

import time
from gpiozero import LED


class AfficheurLED:
    """
    @class AfficheurLED
    @brief Pilote les LEDs verte, orange et rouge du boîtier QAI.
    """

    def __init__(self, pin_led_verte: int, pin_led_orange: int, pin_led_rouge: int):
        """
        @brief Constructeur.
        @param pin_led_verte Broche GPIO de la LED verte.
        @param pin_led_orange Broche GPIO de la LED orange.
        @param pin_led_rouge Broche GPIO de la LED rouge.
        """

        self.pinLedVerte = pin_led_verte
        self.pinLedOrange = pin_led_orange
        self.pinLedRouge = pin_led_rouge

        self.ledVerte = LED(self.pinLedVerte)
        self.ledOrange = LED(self.pinLedOrange)
        self.ledRouge = LED(self.pinLedRouge)

        self.etatCourant = "ETEINT"
        self.eteindre()

    def afficherEtatCO2(self, valeurCO2: int, seuilBasCO2: int, seuilHautCO2: int) -> None:
        """
        @brief Affiche l'état CO2 avec les LEDs.
        @param valeurCO2 Valeur CO2 mesurée en ppm.
        @param seuilBasCO2 Seuil bas CO2.
        @param seuilHautCO2 Seuil haut CO2.
        """

        if valeurCO2 < seuilBasCO2:
            self.__afficherVert()
        elif valeurCO2 < seuilHautCO2:
            self.__afficherOrange()
        else:
            self.__afficherRouge()

    def afficherCode(self, code: str) -> None:
        """
        @brief Affiche un code système avec les LEDs.
        @param code Code à afficher : INIT, WIFI_ERR, MQTT_ERR, CAPTEUR_ERR, APPAIRAGE.
        """

        code = code.upper()

        if code == "INIT":
            self.etatCourant = "INIT"
            self.__clignoter(self.ledVerte, 2, 50)

        elif code == "WIFI_ERR":
            self.etatCourant = "WIFI_ERR"
            self.__clignoter(self.ledOrange, 2, 50)

        elif code == "MQTT_ERR":
            self.etatCourant = "MQTT_ERR"
            self.__clignoter(self.ledRouge, 2, 50)

        elif code == "CAPTEUR_ERR":
            self.etatCourant = "CAPTEUR_ERR"
            self.__clignoter(self.ledRouge, 4, 50)

        elif code == "APPAIRAGE":
            self.etatCourant = "APPAIRAGE"
            self.__clignoter(self.ledOrange, 1, 50)

        else:
            self.eteindre()

    def eteindre(self) -> None:
        """
        @brief Éteint toutes les LEDs.
        """

        self.ledVerte.off()
        self.ledOrange.off()
        self.ledRouge.off()
        self.etatCourant = "ETEINT"

    def __afficherVert(self) -> None:
        """
        @brief Allume uniquement la LED verte.
        """

        self.eteindre()
        self.ledVerte.on()
        self.etatCourant = "VERT"

    def __afficherOrange(self) -> None:
        """
        @brief Allume uniquement la LED orange.
        """

        self.eteindre()
        self.ledOrange.on()
        self.etatCourant = "ORANGE"

    def __afficherRouge(self) -> None:
        """
        @brief Allume uniquement la LED rouge.
        """

        self.eteindre()
        self.ledRouge.on()
        self.etatCourant = "ROUGE"

    def __clignoter(self, led: LED, frequence: int, dutyCycle: int) -> None:
        """
        @brief Fait clignoter une LED.
        @param led LED gpiozero à faire clignoter.
        @param frequence Fréquence de clignotement en Hz.
        @param dutyCycle Rapport cyclique en pourcentage.
        """

        self.ledVerte.off()
        self.ledOrange.off()
        self.ledRouge.off()

        periode = 1 / frequence
        temps_on = periode * (dutyCycle / 100)
        temps_off = periode - temps_on

        for _ in range(5):
            led.on()
            time.sleep(temps_on)
            led.off()
            time.sleep(temps_off)

    def __del__(self):
        """
        @brief Destructeur.
        @details Éteint les LEDs lors de la destruction de l'objet.
        """

        self.eteindre()