#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file capteurSGP30.py
@brief Gestion du capteur de qualité de l'air SGP30.

@details
Cette classe permet :
- d'initialiser le capteur SGP30 ;
- de lire les mesures eCO2 et TVOC ;
- de charger une baseline depuis un fichier JSON ;
- de sauvegarder une baseline dans un fichier JSON ;
- de lancer une phase d'étalonnage longue ;
- de vérifier si le capteur est actif.

Le fichier de baseline est stocké dans :
/opt/qai/scripts/config/sgp30_baseline.json
"""

import json
import time
from datetime import datetime
from pathlib import Path

import board
import busio
import adafruit_sgp30


class CapteurSGP30:
    """
    @class CapteurSGP30
    @brief Gère le capteur SGP30 du boîtier QAI.

    @details
    Cette classe encapsule l'accès au capteur SGP30 via le bus I2C.

    Elle permet :
    - l'initialisation matérielle du capteur ;
    - la lecture des mesures eCO2 et TVOC ;
    - le chargement et la sauvegarde des baselines ;
    - la réalisation d'un étalonnage long.

    @var capteur
    Instance Python du capteur Adafruit_SGP30.

    @var eco2
    Dernière valeur eCO2 mesurée en ppm.

    @var tvoc
    Dernière valeur TVOC mesurée en ppb.

    @var actif
    Indique si le capteur est initialisé et fonctionnel.

    @var baseline_eco2
    Dernière baseline eCO2 connue.

    @var baseline_tvoc
    Dernière baseline TVOC connue.

    @var fichier_baseline
    Chemin du fichier JSON contenant les baselines.
    """

    def __init__(self):
        """
        @brief Constructeur de la classe CapteurSGP30.

        @details
        Initialise les attributs Python puis tente
        l'initialisation du capteur physique.
        """

        ## Instance bas niveau du capteur SGP30.
        self.capteur = None

        ## Dernière mesure eCO2 en ppm.
        self.eco2 = 0

        ## Dernière mesure TVOC en ppb.
        self.tvoc = 0

        ## État d’activité du capteur.
        self.actif = False

        ## Baseline eCO2 chargée ou lue depuis le capteur.
        self.baseline_eco2 = None

        ## Baseline TVOC chargée ou lue depuis le capteur.
        self.baseline_tvoc = None

        ## Fichier JSON utilisé pour sauvegarder les baselines.
        self.fichier_baseline = Path(
            "/opt/qai/scripts/config/sgp30_baseline.json"
        )

        self.initialiser()

    def initialiser(self) -> bool:
        """
        @brief Initialise le capteur SGP30.

        @details
        Cette méthode :
        - initialise le bus I2C ;
        - crée l'objet Adafruit_SGP30 ;
        - charge les baselines sauvegardées.

        @return
        - True si l'initialisation réussit ;
        - False sinon.
        """

        try:
            i2c = busio.I2C(board.SCL, board.SDA)
            self.capteur = adafruit_sgp30.Adafruit_SGP30(i2c)

            self.actif = True

            self.charger_baseline()

            return True

        except Exception as erreur:

            print(f"Erreur initialisation capteur SGP30 : {erreur}")

            self.capteur = None
            self.actif = False

            return False

    def lire_mesure(self) -> bool:
        """
        @brief Lit les mesures du capteur SGP30.

        @details
        Lit :
        - la concentration eCO2 ;
        - la concentration TVOC.

        Les valeurs sont stockées dans :
        - self.eco2 ;
        - self.tvoc.

        @return
        - True si la lecture réussit ;
        - False sinon.
        """

        if not self.actif:
            return False

        try:

            self.eco2 = self.capteur.eCO2
            self.tvoc = self.capteur.TVOC

            return True

        except Exception as erreur:

            print(f"Erreur lecture capteur SGP30 : {erreur}")

            self.actif = False

            return False

    def getCO2(self) -> int:
        """
        @brief Retourne la dernière valeur eCO2.

        @return Valeur eCO2 en ppm.
        """

        return self.eco2

    def getTVOC(self) -> int:
        """
        @brief Retourne la dernière valeur TVOC.

        @return Valeur TVOC en ppb.
        """

        return self.tvoc

    def estActif(self) -> bool:
        """
        @brief Indique si le capteur est actif.

        @return
        - True si le capteur fonctionne ;
        - False sinon.
        """

        return self.actif

    def charger_baseline(self) -> bool:
        """
        @brief Charge les baselines depuis le fichier JSON.

        @details
        Lit le fichier :
        /opt/qai/scripts/config/sgp30_baseline.json

        Les valeurs chargées sont stockées dans :
        - self.baseline_eco2 ;
        - self.baseline_tvoc.

        @return
        - True si le chargement réussit ;
        - False sinon.
        """

        if not self.actif:
            return False

        if not self.fichier_baseline.exists():
            self.__creer_fichier_baseline()
            return False

        try:

            with open(
                self.fichier_baseline,
                "r",
                encoding="utf-8"
            ) as fichier:

                donnees = json.load(fichier)

            self.baseline_eco2 = donnees.get("baselineEco2")
            self.baseline_tvoc = donnees.get("baselineTvoc")

            if self.baseline_eco2 is None:
                return False

            if self.baseline_tvoc is None:
                return False

            return True

        except Exception as erreur:

            print(f"Erreur chargement baseline SGP30 : {erreur}")

            return False

    def sauvegarder_baseline(self) -> bool:
        """
        @brief Sauvegarde la baseline du capteur.

        @details
        Lit les baselines courantes depuis le capteur
        puis les sauvegarde dans le fichier JSON.

        @return
        - True si la sauvegarde réussit ;
        - False sinon.
        """

        if not self.actif:
            return False

        try:

            self.baseline_eco2 = self.capteur.baseline_eCO2
            self.baseline_tvoc = self.capteur.baseline_TVOC

            if self.baseline_eco2 is None:
                return False

            if self.baseline_tvoc is None:
                return False

            donnees = {
                "baselineEco2": self.baseline_eco2,
                "baselineTvoc": self.baseline_tvoc,
                "dateSauvegarde":
                    datetime.now().isoformat(timespec="seconds")
            }

            self.fichier_baseline.parent.mkdir(
                parents=True,
                exist_ok=True
            )

            with open(
                self.fichier_baseline,
                "w",
                encoding="utf-8"
            ) as fichier:

                json.dump(donnees, fichier, indent=4)

            return True

        except Exception as erreur:

            print(f"Erreur sauvegarde baseline SGP30 : {erreur}")

            return False

    def getBaselineEco2(self) -> int | None:
        """
        @brief Retourne la baseline eCO2.

        @return
        Valeur de baseline eCO2 ou None.
        """

        return self.baseline_eco2

    def getBaselineTvoc(self) -> int | None:
        """
        @brief Retourne la baseline TVOC.

        @return
        Valeur de baseline TVOC ou None.
        """

        return self.baseline_tvoc

    def etalonner(
        self,
        duree_heures: int = 12,
        intervalle_lecture: int = 1,
        intervalle_sauvegarde: int = 1800
    ) -> bool:
        """
        @brief Lance un étalonnage long du capteur.

        @param duree_heures
        Durée totale de l'étalonnage.

        @param intervalle_lecture
        Temps entre deux lectures en secondes.

        @param intervalle_sauvegarde
        Temps entre deux sauvegardes de baseline.

        @return
        - True si l'étalonnage se termine correctement ;
        - False sinon.
        """

        if not self.actif:

            print("Erreur : capteur SGP30 non actif.")

            return False

        duree_totale = duree_heures * 3600

        debut = time.time()

        derniere_sauvegarde = 0

        print("=" * 80)
        print("ÉTALONNAGE LONG DU CAPTEUR SGP30")
        print("=" * 80)

        try:

            while time.time() - debut < duree_totale:

                lecture_ok = self.lire_mesure()

                print(
                    f"lecture={lecture_ok} | "
                    f"CO2={self.eco2} ppm | "
                    f"TVOC={self.tvoc} ppb"
                )

                if (
                    time.time() - derniere_sauvegarde
                    >= intervalle_sauvegarde
                ):

                    derniere_sauvegarde = time.time()

                    self.sauvegarder_baseline()

                time.sleep(intervalle_lecture)

        except KeyboardInterrupt:

            print("Étalonnage interrompu.")

            return False

        return self.sauvegarder_baseline()

    def __creer_fichier_baseline(self) -> None:
        """
        @brief Crée un fichier JSON de baseline vide.

        @details
        Ce fichier est créé automatiquement si aucun
        fichier de baseline n'existe.
        """

        donnees = {
            "baselineEco2": None,
            "baselineTvoc": None,
            "dateSauvegarde": None
        }

        self.fichier_baseline.parent.mkdir(
            parents=True,
            exist_ok=True
        )

        with open(
            self.fichier_baseline,
            "w",
            encoding="utf-8"
        ) as fichier:

            json.dump(donnees, fichier, indent=4)