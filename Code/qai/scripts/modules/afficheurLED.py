#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file afficheurLED.py
@brief Gestion des LEDs du boîtier QAI.

@details
Ce module centralise l'affichage lumineux du boîtier QAI à partir de codes
métier. Il reçoit un code ou une liste de codes actifs, puis affiche l'état LED
correspondant.

La priorité des codes est gérée dans cette classe afin d'éviter de disperser la
logique d'affichage dans les autres services.
"""

import time
import threading
from gpiozero import LED


class AfficheurLED:
    """
    @class AfficheurLED
    @brief Pilote les LEDs verte, orange et rouge du boîtier QAI.

    @details
    La classe fournit :
    - afficherCode() pour afficher directement un code métier ;
    - afficherEtatCO2() pour conserver l'ancien appel basé sur les seuils CO2 ;
    - afficherCodePrioritaire() pour choisir le code actif le plus important.

    Le code APPAIRAGE est conservé comme alias de NON_APPAIRE pour garder la
    compatibilité avec les anciens scripts.
    """

    PRIORITES_CODES = {
        "CAPTEUR_ERR": 1,
        "CONFIG_ERR": 1,
        "TLS_ERR": 1,
        "SYSTEM_ERR": 1,
        "WIFI_ERR": 2,
        "MQTT_ERR": 2,
        "ETALONNAGE": 3,
        "ETALONNAGE_ERR": 3,
        "NON_APPAIRE": 4,
        "APPAIRAGE": 4,
        "CAMPAGNE_INACTIVE": 4,
        "MESURE_OK": 5,
        "AIR_MOYEN": 5,
        "AIR_DEGRADE": 5
    }

    def __init__(self, pin_led_verte: int, pin_led_orange: int, pin_led_rouge: int):
        """
        @brief Initialise l'afficheur LED.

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
        self.__threadAnimation = None
        self.__animationActive = False

        self.eteindre()

    def afficherEtatCO2(self, valeurCO2: int, seuilBasCO2: int, seuilHautCO2: int) -> None:
        """
        @brief Affiche l'état de qualité d'air à partir du CO2.

        @details
        Cette méthode conserve l'interface historique. Elle convertit la mesure
        CO2 en code métier puis délègue l'affichage à afficherCode().

        @param valeurCO2 Valeur CO2 mesurée en ppm.
        @param seuilBasCO2 Seuil bas CO2 de la campagne.
        @param seuilHautCO2 Seuil haut CO2 de la campagne.
        """

        if valeurCO2 < seuilBasCO2:
            self.afficherCode("MESURE_OK")
        elif valeurCO2 < seuilHautCO2:
            self.afficherCode("AIR_MOYEN")
        else:
            self.afficherCode("AIR_DEGRADE")

    def afficherCodePrioritaire(self, codesActifs: list) -> None:
        """
        @brief Affiche le code actif le plus prioritaire.

        @details
        Les services transmettent la liste des codes actifs. La méthode filtre
        les codes inconnus, applique la table de priorité, puis affiche le code
        le plus important. Une priorité faible correspond à un état plus grave.

        @param codesActifs Liste des codes métier actifs.
        """

        if not codesActifs:
            self.eteindre()
            return

        codes_valides = []
        for code in codesActifs:
            code = self.__normaliserCode(code)
            if code in self.PRIORITES_CODES:
                codes_valides.append(code)

        if not codes_valides:
            self.eteindre()
            return

        code_prioritaire = min(codes_valides, key=lambda code: self.PRIORITES_CODES[code])
        self.afficherCode(code_prioritaire)

    def afficherCode(self, code: str) -> None:
        """
        @brief Affiche un code système ou métier avec les LEDs.

        @details
        Codes pris en charge :
        - INIT : vert clignotant moyen ;
        - MESURE_OK : vert fixe ;
        - AIR_MOYEN : orange fixe ;
        - AIR_DEGRADE : rouge fixe ;
        - NON_APPAIRE / APPAIRAGE : orange clignotant lent ;
        - CAMPAGNE_INACTIVE : orange clignotant moyen ;
        - ETALONNAGE : vert et orange alternés lentement ;
        - ETALONNAGE_ERR : rouge et orange alternés rapidement ;
        - WIFI_ERR : orange clignotant rapide ;
        - MQTT_ERR : rouge clignotant lent ;
        - TLS_ERR / CONFIG_ERR : rouge clignotant moyen ;
        - CAPTEUR_ERR : rouge clignotant rapide ;
        - SYSTEM_ERR : rouge fixe avec extinction courte répétée.

        @param code Code métier ou système à afficher.
        """

        code = self.__normaliserCode(code)

        if code is None:
            self.eteindre()
            return

        if code == "APPAIRAGE":
            code = "NON_APPAIRE"

        if code == self.etatCourant:
            return

        self.__arreterAnimations()
        self.etatCourant = code

        if code == "INIT":
            self.__clignoter(self.ledVerte, 2, 50)
        elif code == "MESURE_OK":
            self.__afficherVert("MESURE_OK")
        elif code == "AIR_MOYEN":
            self.__afficherOrange("AIR_MOYEN")
        elif code == "AIR_DEGRADE":
            self.__afficherRouge("AIR_DEGRADE")
        elif code == "NON_APPAIRE":
            self.__clignoter(self.ledOrange, 1, 50)
        elif code == "CAMPAGNE_INACTIVE":
            self.__clignoter(self.ledOrange, 2, 50)
        elif code == "ETALONNAGE":
            self.__alterner(self.ledVerte, self.ledOrange, 1)
        elif code == "ETALONNAGE_ERR":
            self.__alterner(self.ledRouge, self.ledOrange, 4)
        elif code == "WIFI_ERR":
            self.__clignoter(self.ledOrange, 4, 50)
        elif code == "MQTT_ERR":
            self.__clignoter(self.ledRouge, 1, 50)
        elif code in ["TLS_ERR", "CONFIG_ERR"]:
            self.__clignoter(self.ledRouge, 2, 50)
        elif code == "CAPTEUR_ERR":
            self.__clignoter(self.ledRouge, 4, 50)
        elif code == "SYSTEM_ERR":
            self.__erreurSysteme()
        else:
            self.eteindre()

    def eteindre(self) -> None:
        """
        @brief Éteint toutes les LEDs.

        @details
        La méthode arrête les animations en cours, coupe les trois LEDs et
        place l'état courant à ETEINT.
        """

        self.__arreterAnimations()
        self.ledVerte.off()
        self.ledOrange.off()
        self.ledRouge.off()
        self.etatCourant = "ETEINT"

    def __normaliserCode(self, code: str) -> str | None:
        """
        @brief Normalise un code LED.

        @details
        La normalisation évite les erreurs liées à la casse ou aux valeurs None.

        @param code Code à normaliser.
        @return Code en majuscules ou None si aucun code valide n'est fourni.
        """

        if code is None:
            return None

        code = str(code).strip().upper()
        return code if code else None

    def __afficherVert(self, etat: str = "VERT") -> None:
        """
        @brief Allume uniquement la LED verte.

        @param etat Nom de l'état courant à mémoriser.
        """

        self.ledVerte.on()
        self.ledOrange.off()
        self.ledRouge.off()
        self.etatCourant = etat

    def __afficherOrange(self, etat: str = "ORANGE") -> None:
        """
        @brief Allume uniquement la LED orange.

        @param etat Nom de l'état courant à mémoriser.
        """

        self.ledVerte.off()
        self.ledOrange.on()
        self.ledRouge.off()
        self.etatCourant = etat

    def __afficherRouge(self, etat: str = "ROUGE") -> None:
        """
        @brief Allume uniquement la LED rouge.

        @param etat Nom de l'état courant à mémoriser.
        """

        self.ledVerte.off()
        self.ledOrange.off()
        self.ledRouge.on()
        self.etatCourant = etat

    def __clignoter(self, led: LED, frequence: int, dutyCycle: int) -> None:
        """
        @brief Fait clignoter une LED de façon continue.

        @details
        Le clignotement est lancé en arrière-plan avec gpiozero.blink(), ce qui
        évite de bloquer la boucle principale du programme.

        @param led LED gpiozero à faire clignoter.
        @param frequence Fréquence de clignotement en Hz.
        @param dutyCycle Rapport cyclique en pourcentage.
        """

        self.ledVerte.off()
        self.ledOrange.off()
        self.ledRouge.off()

        periode = 1 / frequence
        temps_on = periode * dutyCycle / 100
        temps_off = periode - temps_on

        led.blink(on_time=temps_on, off_time=temps_off, background=True)

    def __alterner(self, led1: LED, led2: LED, frequence: int) -> None:
        """
        @brief Alterne deux LEDs de façon continue.

        @details
        L'alternance est gérée dans un thread dédié. Ce choix permet de garder
        un affichage continu sans bloquer les autres services.

        @param led1 Première LED à alterner.
        @param led2 Deuxième LED à alterner.
        @param frequence Fréquence d'alternance en Hz.
        """

        self.__animationActive = True

        def boucle_alternance():
            demi_periode = 1 / frequence / 2

            while self.__animationActive:
                self.__eteindreLeds()
                led1.on()
                time.sleep(demi_periode)

                if not self.__animationActive:
                    break

                led1.off()
                led2.on()
                time.sleep(demi_periode)

            self.__eteindreLeds()

        self.__threadAnimation = threading.Thread(target=boucle_alternance, daemon=True)
        self.__threadAnimation.start()

    def __erreurSysteme(self) -> None:
        """
        @brief Affiche une erreur système non classée.

        @details
        L'affichage utilise une LED rouge presque fixe avec une extinction courte
        répétée. Cela permet de distinguer SYSTEM_ERR d'un simple état
        AIR_DEGRADE.
        """

        self.__animationActive = True

        def boucle_erreur_systeme():
            while self.__animationActive:
                self.ledVerte.off()
                self.ledOrange.off()
                self.ledRouge.on()
                time.sleep(1.8)

                if not self.__animationActive:
                    break

                self.ledRouge.off()
                time.sleep(0.2)

            self.ledRouge.off()

        self.__threadAnimation = threading.Thread(target=boucle_erreur_systeme, daemon=True)
        self.__threadAnimation.start()

    def __eteindreLeds(self) -> None:
        """
        @brief Éteint les trois LEDs sans modifier l'état courant.

        @details
        Cette méthode interne évite de répéter les trois appels off() dans les
        animations.
        """

        self.ledVerte.off()
        self.ledOrange.off()
        self.ledRouge.off()

    def __arreterAnimations(self) -> None:
        """
        @brief Arrête toutes les animations LED en cours.

        @details
        La méthode stoppe les clignotements gpiozero et les animations gérées
        par thread avant de changer d'état LED.
        """

        self.__animationActive = False
        self.ledVerte.off()
        self.ledOrange.off()
        self.ledRouge.off()

        if self.__threadAnimation is not None and self.__threadAnimation.is_alive():
            self.__threadAnimation.join(timeout=0.3)

        self.__threadAnimation = None

    def __del__(self):
        """
        @brief Destructeur.

        @details
        Le destructeur tente d'éteindre les LEDs lors de la destruction de
        l'objet. Les exceptions sont ignorées car gpiozero peut déjà être en
        cours de fermeture.
        """

        try:
            self.eteindre()
        except Exception:
            pass