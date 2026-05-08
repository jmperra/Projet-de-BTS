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
        self.led_verte = LED(pin_led_verte)
        self.led_orange = LED(pin_led_orange)
        self.led_rouge = LED(pin_led_rouge)
        self.etat_courant = "ETEINT"
        self.eteindre()

    def afficher_etat_co2(self, valeur_co2: int, seuil_bas_co2: int, seuil_haut_co2: int) -> None:
        """
        @brief Affiche l'état CO2 avec les LEDs.
        @param valeur_co2 Valeur CO2 mesurée en ppm.
        @param seuil_bas_co2 Seuil bas CO2.
        @param seuil_haut_co2 Seuil haut CO2.
        """
        if valeur_co2 < seuil_bas_co2:
            self.__afficher_vert()
        elif valeur_co2 < seuil_haut_co2:
            self.__afficher_orange()
        else:
            self.__afficher_rouge()

    def afficher_code(self, code: str) -> None:
        """
        @brief Affiche un code système avec les LEDs.
        @param code Code à afficher : INIT, WIFI_ERR, MQTT_ERR, CAPTEUR_ERR, APPAIRAGE.
        """
        code = code.upper()

        if code == "INIT":
            self.__clignoter(self.led_verte, "INIT", 2, 50)

        elif code == "WIFI_ERR":
            self.__clignoter(self.led_orange, "WIFI_ERR", 2, 50)

        elif code == "MQTT_ERR":
            self.__clignoter(self.led_rouge, "MQTT_ERR", 2, 50)

        elif code == "CAPTEUR_ERR":
            self.__clignoter(self.led_rouge, "CAPTEUR_ERR", 4, 50)

        elif code == "APPAIRAGE":
            self.__clignoter(self.led_orange, "APPAIRAGE", 1, 50)

        else:
            self.eteindre()

    def eteindre(self) -> None:
        """
        @brief Éteint toutes les LEDs.
        """
        self.led_verte.off()
        self.led_orange.off()
        self.led_rouge.off()
        self.etat_courant = "ETEINT"

    def __afficher_vert(self) -> None:
        """
        @brief Allume uniquement la LED verte.
        """
        self.eteindre()
        self.led_verte.on()
        self.etat_courant = "VERT"

    def __afficher_orange(self) -> None:
        """
        @brief Allume uniquement la LED orange.
        """
        self.eteindre()
        self.led_orange.on()
        self.etat_courant = "ORANGE"

    def __afficher_rouge(self) -> None:
        """
        @brief Allume uniquement la LED rouge.
        """
        self.eteindre()
        self.led_rouge.on()
        self.etat_courant = "ROUGE"

    def __clignoter(self, led: LED, code: str, frequence: int, duty_cycle: int) -> None:
        """
        @brief Fait clignoter une LED.
        @param led LED gpiozero à faire clignoter.
        @param code Code affiché.
        @param frequence Fréquence de clignotement en Hz.
        @param duty_cycle Rapport cyclique en pourcentage.
        """
        self.eteindre()
        self.etat_courant = code

        periode = 1 / frequence
        temps_on = periode * (duty_cycle / 100)
        temps_off = periode - temps_on

        for _ in range(5):
            led.on()
            time.sleep(temps_on)
            led.off()
            time.sleep(temps_off)

        self.eteindre()