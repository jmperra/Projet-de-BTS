#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file capteurSGP30.py
@brief Gestion du capteur de qualité de l'air SGP30.

@details
Cette classe permet d'initialiser le capteur SGP30, de lire les mesures eCO2 et
TVOC, de charger et sauvegarder une baseline JSON, de lancer une phase
d'étalonnage longue et de fournir l'état actif du capteur.

Le chemin du fichier baseline est fourni par services.configuration afin de
conserver une seule définition des chemins du projet.
"""

import json
import time
from datetime import datetime

import board
import busio
import adafruit_sgp30

from services.configuration import FICHIER_BASELINE


class CapteurSGP30:
    """
    @class CapteurSGP30
    @brief Gère le capteur SGP30 du boîtier QAI.

    @details
    La classe encapsule l'accès matériel au capteur, les dernières valeurs lues,
    l'état actif du capteur et la baseline utilisée par l'algorithme SGP30.
    """

    def __init__(self):
        """
        @brief Initialise les attributs et tente l'initialisation du capteur.
        """

        self.capteur = None
        self.eco2 = 0
        self.tvoc = 0
        self.actif = False
        self.baseline_eco2 = None
        self.baseline_tvoc = None
        self.fichier_baseline = FICHIER_BASELINE

        self.initialiser()

    def initialiser(self) -> bool:
        """
        @brief Initialise le capteur SGP30 sur le bus I2C.

        @details
        Si l'initialisation réussit, la baseline locale est chargée. En cas
        d'échec, le capteur est marqué inactif.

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

        @details
        Les valeurs lues sont conservées dans les attributs eco2 et tvoc. En cas
        d'erreur de lecture, le capteur est marqué inactif.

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
        @brief Charge et applique la baseline SGP30 depuis le fichier JSON.

        @details
        Si le fichier n'existe pas, un fichier vide est créé. Si les deux valeurs
        baseline sont présentes, elles sont mémorisées localement puis appliquées au
        capteur lorsque la bibliothèque expose set_iaq_baseline().

        @return True si la baseline est complète et appliquée ou mémorisée, False sinon.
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

            if self.baseline_eco2 is None or self.baseline_tvoc is None:
                return False

            if hasattr(self.capteur, "set_iaq_baseline"):
                self.capteur.set_iaq_baseline(self.baseline_eco2, self.baseline_tvoc)
                print("[SGP30] Baseline appliquée au capteur")
            else:
                print("[SGP30] Baseline chargée mais non appliquée : méthode absente")

            return True

        except Exception as erreur:
            print(f"Erreur chargement baseline SGP30 : {erreur}")
            return False

    def sauvegarder_baseline(self) -> bool:
        """
        @brief Sauvegarde la baseline actuelle du capteur dans le fichier JSON.

        @details
        Les valeurs baseline_eCO2 et baseline_TVOC sont lues depuis la
        bibliothèque SGP30 puis enregistrées avec une date de sauvegarde.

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
                json.dump(donnees, fichier, indent=4, ensure_ascii=False)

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

        @details
        La méthode lit régulièrement le capteur, met à jour les baselines
        disponibles, appelle le callback de progression si fourni et sauvegarde
        la baseline à intervalle régulier.

        @param duree_heures Durée de l'étalonnage en heures.
        @param intervalle_lecture Intervalle entre deux mesures en secondes.
        @param intervalle_sauvegarde Intervalle entre deux sauvegardes de baseline en secondes.
        @param callback_progression Fonction appelée avec progression, temps restant, mesures et baselines.
        @return True si l'étalonnage est terminé avec sauvegarde finale, False sinon.
        """

        if not self.actif:
            print("Erreur : capteur SGP30 non actif.")
            return False

        duree_totale = int(duree_heures * 3600)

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
                progression = min(99, max(0, int((temps_ecoule / duree_totale) * 100)))
                heures = temps_ecoule // 3600
                minutes = (temps_ecoule % 3600) // 60
                secondes = temps_ecoule % 60

                lecture_ok = self.lire_mesure()
                self.__mettre_a_jour_baseline_locale()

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
                    f"[{horodatage}] T+{heures:02d}:{minutes:02d}:{secondes:02d} | "
                    f"progression={progression}% | reste={temps_restant}s | lecture={lecture_ok} | "
                    f"CO2={self.eco2} ppm | TVOC={self.tvoc} ppb | "
                    f"baseline_eCO2={self.baseline_eco2} | baseline_TVOC={self.baseline_tvoc}",
                    flush=True
                )

                if time.time() - derniere_sauvegarde >= intervalle_sauvegarde:
                    derniere_sauvegarde = time.time()
                    message = "Baseline sauvegardée." if self.sauvegarder_baseline() else "Baseline non sauvegardée."
                    print(f"[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] {message}", flush=True)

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

        if sauvegarde_finale and callback_progression is not None:
            callback_progression(100, 0, self.eco2, self.tvoc, self.baseline_eco2, self.baseline_tvoc)

        if sauvegarde_finale:
            print(f"[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] Baseline finale sauvegardée.")
            print("Étalonnage terminé avec succès.")
            return True

        print(f"[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] Échec sauvegarde baseline finale.")
        print("Étalonnage terminé avec erreur.")
        return False

    def __mettre_a_jour_baseline_locale(self) -> None:
        """
        @brief Met à jour les valeurs baseline locales depuis le capteur.

        @details
        La méthode protège la boucle d'étalonnage contre une exception de lecture
        baseline. En cas d'échec, les valeurs locales sont remises à None.
        """

        try:
            self.baseline_eco2 = self.capteur.baseline_eCO2
            self.baseline_tvoc = self.capteur.baseline_TVOC
        except Exception:
            self.baseline_eco2 = None
            self.baseline_tvoc = None

    def __creer_fichier_baseline(self) -> None:
        """
        @brief Crée un fichier JSON de baseline vide si absent.
        """

        donnees = {"baselineEco2": None, "baselineTvoc": None, "dateSauvegarde": None}

        self.fichier_baseline.parent.mkdir(parents=True, exist_ok=True)

        with open(self.fichier_baseline, "w", encoding="utf-8") as fichier:
            json.dump(donnees, fichier, indent=4, ensure_ascii=False)