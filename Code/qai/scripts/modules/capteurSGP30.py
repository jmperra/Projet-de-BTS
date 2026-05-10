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
- de transmettre une progression d'étalonnage via callback ;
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
    """

    def __init__(self):
        """
        @brief Constructeur de la classe CapteurSGP30.
        """

        self.capteur = None
        self.eco2 = 0
        self.tvoc = 0
        self.actif = False

        self.baseline_eco2 = None
        self.baseline_tvoc = None

        self.fichier_baseline = Path("/opt/qai/scripts/config/sgp30_baseline.json")

        self.initialiser()

    def initialiser(self) -> bool:
        """
        @brief Initialise le capteur SGP30.
        @return True si le capteur est initialisé, False sinon.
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
        @brief Lit les valeurs eCO2 et TVOC du capteur.
        @return True si la lecture est réussie, False sinon.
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
        @brief Retourne la dernière valeur eCO2 mesurée.
        @return Valeur eCO2 en ppm.
        """

        return self.eco2

    def getTVOC(self) -> int:
        """
        @brief Retourne la dernière valeur TVOC mesurée.
        @return Valeur TVOC en ppb.
        """

        return self.tvoc

    def estActif(self) -> bool:
        """
        @brief Indique si le capteur est disponible.
        @return True si le capteur est actif, False sinon.
        """

        return self.actif

    def charger_baseline(self) -> bool:
        """
        @brief Charge la baseline SGP30 depuis le fichier JSON.
        @return True si la baseline est lue depuis le fichier, False sinon.
        """

        if not self.actif:
            return False

        if not self.fichier_baseline.exists():
            self.__creer_fichier_baseline()
            return False

        try:
            with open(self.fichier_baseline, "r", encoding="utf-8") as fichier:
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
        @brief Sauvegarde la baseline actuelle du capteur dans le fichier JSON.
        @return True si la sauvegarde est réussie, False sinon.
        """

        if not self.actif:
            return False

        try:
            self.baseline_eco2 = self.capteur.baseline_eCO2
            self.baseline_tvoc = self.capteur.baseline_TVOC

            if self.baseline_eco2 is None or self.baseline_tvoc is None:
                return False

            donnees = {
                "baselineEco2": self.baseline_eco2,
                "baselineTvoc": self.baseline_tvoc,
                "dateSauvegarde": datetime.now().isoformat(timespec="seconds")
            }

            self.fichier_baseline.parent.mkdir(parents=True, exist_ok=True)

            with open(self.fichier_baseline, "w", encoding="utf-8") as fichier:
                json.dump(donnees, fichier, indent=4)

            return True

        except Exception as erreur:
            print(f"Erreur sauvegarde baseline SGP30 : {erreur}")
            return False

    def getBaselineEco2(self):
        """
        @brief Retourne la baseline eCO2 actuellement connue.
        @return Valeur baseline eCO2, ou None.
        """

        return self.baseline_eco2

    def getBaselineTvoc(self):
        """
        @brief Retourne la baseline TVOC actuellement connue.
        @return Valeur baseline TVOC, ou None.
        """

        return self.baseline_tvoc

    def etalonner(
        self,
        duree_heures: float = 12,
        intervalle_lecture: int = 1,
        intervalle_sauvegarde: int = 1800,
        callback_progression=None
    ) -> bool:
        """
        @brief Lance une phase longue d'étalonnage du capteur SGP30.

        @param duree_heures Durée de l'étalonnage en heures.
        @param intervalle_lecture Intervalle entre deux mesures en secondes.
        @param intervalle_sauvegarde Intervalle entre deux sauvegardes de baseline en secondes.
        @param callback_progression Fonction appelée à chaque cycle avec :
            progression,
            temps_restant,
            eco2,
            tvoc,
            baseline_eco2,
            baseline_tvoc

        @return True si l'étalonnage est terminé avec sauvegarde finale, False sinon.
        """

        if not self.actif:
            print("Erreur : capteur SGP30 non actif.")
            return False

        duree_totale = int(duree_heures * 60 * 60)

        if duree_totale <= 0:
            print("Erreur : durée d'étalonnage invalide.")
            return False

        debut = time.time()
        derniere_sauvegarde = 0

        print("=" * 80)
        print("ÉTALONNAGE LONG DU CAPTEUR SGP30")
        print("=" * 80)
        print(f"Début              : {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        print(f"Durée prévue       : {duree_heures} heure(s)")
        print(f"Lecture toutes les : {intervalle_lecture} seconde(s)")
        print(f"Sauvegarde toutes  : {intervalle_sauvegarde} seconde(s)")
        print(f"Fichier baseline   : {self.fichier_baseline}")
        print("Arrêt manuel       : CTRL+C")
        print("=" * 80)

        try:
            while time.time() - debut < duree_totale:

                maintenant = time.time()
                horodatage = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

                temps_ecoule = int(maintenant - debut)
                temps_restant = max(0, duree_totale - temps_ecoule)

                progression = int((temps_ecoule / duree_totale) * 100)
                progression = min(99, max(0, progression))

                heures = temps_ecoule // 3600
                minutes = (temps_ecoule % 3600) // 60
                secondes = temps_ecoule % 60

                lecture_ok = self.lire_mesure()

                try:
                    self.baseline_eco2 = self.capteur.baseline_eCO2
                    self.baseline_tvoc = self.capteur.baseline_TVOC
                except Exception:
                    self.baseline_eco2 = None
                    self.baseline_tvoc = None

                if callback_progression is not None:
                    callback_progression(
                        progression,
                        temps_restant,
                        self.eco2,
                        self.tvoc,
                        self.baseline_eco2,
                        self.baseline_tvoc
                    )

                print(
                    f"[{horodatage}] "
                    f"T+{heures:02d}:{minutes:02d}:{secondes:02d} | "
                    f"progression={progression}% | "
                    f"reste={temps_restant}s | "
                    f"lecture={lecture_ok} | "
                    f"CO2={self.eco2} ppm | "
                    f"TVOC={self.tvoc} ppb | "
                    f"baseline_eCO2={self.baseline_eco2} | "
                    f"baseline_TVOC={self.baseline_tvoc}",
                    flush=True
                )

                if time.time() - derniere_sauvegarde >= intervalle_sauvegarde:
                    derniere_sauvegarde = time.time()

                    if self.sauvegarder_baseline():
                        print(
                            f"[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] "
                            "Baseline sauvegardée.",
                            flush=True
                        )
                    else:
                        print(
                            f"[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] "
                            "Baseline non sauvegardée.",
                            flush=True
                        )

                time.sleep(intervalle_lecture)

        except KeyboardInterrupt:
            print()
            print(f"[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] Arrêt manuel demandé.")
            print("Étalonnage interrompu avant la fin.")
            return False

        print("=" * 80)
        print("Sauvegarde finale de la baseline")
        print("=" * 80)

        sauvegarde_finale = self.sauvegarder_baseline()

        if sauvegarde_finale:
            if callback_progression is not None:
                callback_progression(
                    100,
                    0,
                    self.eco2,
                    self.tvoc,
                    self.baseline_eco2,
                    self.baseline_tvoc
                )

            print(f"[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] Baseline finale sauvegardée.")
            print("Étalonnage terminé avec succès.")
            return True

        print(f"[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] Échec sauvegarde baseline finale.")
        print("Étalonnage terminé avec erreur.")
        return False

    def __creer_fichier_baseline(self) -> None:
        """
        @brief Crée un fichier JSON de baseline vide si absent.
        """

        donnees = {
            "baselineEco2": None,
            "baselineTvoc": None,
            "dateSauvegarde": None
        }

        self.fichier_baseline.parent.mkdir(parents=True, exist_ok=True)

        with open(self.fichier_baseline, "w", encoding="utf-8") as fichier:
            json.dump(donnees, fichier, indent=4)