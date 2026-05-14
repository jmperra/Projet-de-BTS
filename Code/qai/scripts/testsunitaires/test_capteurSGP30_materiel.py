#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file test_capteurSGP30_materiel.py
@brief Test matériel réel de la bibliothèque capteurSGP30.py.

@details
Ce script teste le capteur SGP30 réel branché au Raspberry Pi.

Il affiche :
- les méthodes appelées ;
- les paramètres transmis ;
- les valeurs de retour ;
- les attributs internes de CapteurSGP30 ;
- les valeurs eCO2, TVOC et baseline ;
- le contenu du fichier baseline.

Le script doit être exécuté sur le Raspberry Pi avec le capteur SGP30 branché
et l'I2C activé.
"""

import json
import sys
import time
from pathlib import Path


REPERTOIRE_SCRIPT = Path(__file__).resolve().parent
REPERTOIRE_PROJET = REPERTOIRE_SCRIPT.parent
REPERTOIRE_MODULES = REPERTOIRE_PROJET / "modules"
REPERTOIRE_SERVICES = REPERTOIRE_PROJET / "services"
FICHIER_BASELINE = REPERTOIRE_PROJET / "config" / "sgp30_baseline.json"

for chemin in [REPERTOIRE_PROJET, REPERTOIRE_MODULES, REPERTOIRE_SERVICES]:
    if str(chemin) not in sys.path:
        sys.path.insert(0, str(chemin))

from capteurSGP30 import CapteurSGP30


NB_LECTURES = 10
DELAI_ENTRE_LECTURES = 1
DUREE_ETALONNAGE_TEST_HEURES = 0.002
INTERVALLE_LECTURE_ETALONNAGE = 1
INTERVALLE_SAUVEGARDE_ETALONNAGE = 3


def afficher_titre(titre: str) -> None:
    """
    @brief Affiche un titre de section.

    @param titre Titre à afficher.
    """

    print()
    print("=" * 80)
    print(titre)
    print("=" * 80)


def afficher_appel(methode: str, attributs: dict | None = None) -> None:
    """
    @brief Affiche une méthode appelée et les attributs associés.

    @param methode Nom de la méthode appelée.
    @param attributs Dictionnaire des paramètres, retours ou attributs.
    """

    print()
    print(f"[APPEL] {methode}")

    if attributs:
        for nom, valeur in attributs.items():
            print(f"        {nom} = {valeur}")


def afficher_attributs_capteur(capteur: CapteurSGP30, contexte: str) -> None:
    """
    @brief Affiche les attributs internes importants de CapteurSGP30.

    @param capteur Instance de CapteurSGP30.
    @param contexte Texte décrivant le moment de l'affichage.
    """

    afficher_appel(
        contexte,
        {
            "capteur.capteur": type(capteur.capteur).__name__ if capteur.capteur else None,
            "capteur.eco2": capteur.eco2,
            "capteur.tvoc": capteur.tvoc,
            "capteur.actif": capteur.actif,
            "capteur.baseline_eco2": capteur.baseline_eco2,
            "capteur.baseline_tvoc": capteur.baseline_tvoc,
            "capteur.fichier_baseline": capteur.fichier_baseline
        }
    )


def afficher_fichier_baseline(contexte: str) -> None:
    """
    @brief Affiche le contenu du fichier baseline s'il existe.

    @param contexte Texte décrivant le moment de l'affichage.
    """

    afficher_titre(contexte)
    afficher_appel("lecture fichier baseline", {"FICHIER_BASELINE": FICHIER_BASELINE})

    if not FICHIER_BASELINE.exists():
        print("[INFO] Fichier baseline absent.")
        return

    try:
        with open(FICHIER_BASELINE, "r", encoding="utf-8") as fichier:
            donnees = json.load(fichier)

        print("[FICHIER] Contenu actuel de la baseline :")
        print(json.dumps(donnees, indent=4, ensure_ascii=False))

    except Exception as erreur:
        print(f"[AVERTISSEMENT] Lecture fichier baseline impossible : {erreur}")


def tester_initialisation() -> CapteurSGP30:
    """
    @brief Teste l'instanciation et l'initialisation du capteur.

    @return Instance initialisée de CapteurSGP30.
    @raise RuntimeError Si le capteur n'est pas actif.
    """

    afficher_titre("Initialisation du capteur SGP30")

    afficher_appel("CapteurSGP30()")
    capteur = CapteurSGP30()

    afficher_attributs_capteur(capteur, "attributs après CapteurSGP30()")

    afficher_appel(
        "capteur.estActif()",
        {
            "retour": capteur.estActif(),
            "capteur.actif": capteur.actif
        }
    )

    afficher_appel(
        "capteur.getBaselineEco2() / capteur.getBaselineTvoc()",
        {
            "getBaselineEco2()": capteur.getBaselineEco2(),
            "getBaselineTvoc()": capteur.getBaselineTvoc()
        }
    )

    if not capteur.estActif():
        raise RuntimeError(
            "Capteur SGP30 non actif. Vérifier le branchement I2C, "
            "l'adresse du capteur et l'activation I2C."
        )

    print("[OK] Capteur initialisé")
    return capteur


def tester_initialiser_explicitement(capteur: CapteurSGP30) -> None:
    """
    @brief Teste un appel explicite à initialiser().

    @details
    Le constructeur appelle déjà initialiser(). Cet appel vérifie que la méthode
    peut être relancée et que les attributs restent cohérents.

    @param capteur Instance de CapteurSGP30.
    """

    afficher_titre("Appel explicite initialiser()")

    afficher_attributs_capteur(capteur, "attributs avant capteur.initialiser()")
    afficher_appel("capteur.initialiser()")

    retour = capteur.initialiser()

    afficher_appel("résultat capteur.initialiser()", {"retour": retour})
    afficher_attributs_capteur(capteur, "attributs après capteur.initialiser()")


def tester_chargement_baseline(capteur: CapteurSGP30) -> None:
    """
    @brief Teste explicitement charger_baseline().

    @param capteur Instance de CapteurSGP30.
    """

    afficher_titre("Chargement baseline")

    afficher_fichier_baseline("Fichier baseline avant chargement")
    afficher_attributs_capteur(capteur, "attributs avant capteur.charger_baseline()")

    afficher_appel("capteur.charger_baseline()")
    retour = capteur.charger_baseline()

    afficher_appel(
        "résultat capteur.charger_baseline()",
        {
            "retour": retour,
            "capteur.baseline_eco2": capteur.baseline_eco2,
            "capteur.baseline_tvoc": capteur.baseline_tvoc
        }
    )

    afficher_attributs_capteur(capteur, "attributs après capteur.charger_baseline()")


def tester_lectures(capteur: CapteurSGP30) -> None:
    """
    @brief Effectue plusieurs lectures eCO2 et TVOC.

    @param capteur Instance de CapteurSGP30.
    @raise RuntimeError Si aucune lecture valide n'est obtenue.
    """

    afficher_titre("Lectures eCO2 / TVOC")

    lectures_ok = 0

    for numero in range(1, NB_LECTURES + 1):
        afficher_appel(
            "capteur.lire_mesure()",
            {
                "lecture_numero": numero,
                "avant capteur.eco2": capteur.eco2,
                "avant capteur.tvoc": capteur.tvoc,
                "avant capteur.actif": capteur.actif
            }
        )

        retour = capteur.lire_mesure()

        afficher_appel(
            "résultat capteur.lire_mesure()",
            {
                "retour": retour,
                "après capteur.eco2": capteur.eco2,
                "après capteur.tvoc": capteur.tvoc,
                "après capteur.actif": capteur.actif
            }
        )

        afficher_appel(
            "capteur.getCO2() / capteur.getTVOC()",
            {
                "getCO2()": capteur.getCO2(),
                "getTVOC()": capteur.getTVOC()
            }
        )

        if retour:
            lectures_ok += 1

        time.sleep(DELAI_ENTRE_LECTURES)

    if lectures_ok == 0:
        raise RuntimeError("Aucune lecture valide obtenue sur le capteur SGP30.")

    print(f"[OK] Lectures valides : {lectures_ok}/{NB_LECTURES}")


def tester_sauvegarde_baseline(capteur: CapteurSGP30) -> None:
    """
    @brief Teste la sauvegarde de la baseline SGP30.

    @details
    La baseline peut ne pas être immédiatement disponible selon l'état
    d'échauffement du capteur. Dans ce cas, l'échec est informatif.

    @param capteur Instance de CapteurSGP30.
    """

    afficher_titre("Sauvegarde baseline")

    afficher_attributs_capteur(capteur, "attributs avant capteur.sauvegarder_baseline()")

    afficher_appel(
        "capteur.sauvegarder_baseline()",
        {
            "fichier_baseline": capteur.fichier_baseline,
            "avant capteur.baseline_eco2": capteur.baseline_eco2,
            "avant capteur.baseline_tvoc": capteur.baseline_tvoc
        }
    )

    retour = capteur.sauvegarder_baseline()

    afficher_appel(
        "résultat capteur.sauvegarder_baseline()",
        {
            "retour": retour,
            "après capteur.baseline_eco2": capteur.baseline_eco2,
            "après capteur.baseline_tvoc": capteur.baseline_tvoc
        }
    )

    afficher_fichier_baseline("Fichier baseline après sauvegarder_baseline()")

    if retour:
        print("[OK] Baseline sauvegardée")
    else:
        print("[INFO] Baseline non sauvegardée. Possible si le capteur n'a pas encore fourni de baseline stable.")


def callback_progression(progression, temps_restant, co2, tvoc, baseline_eco2, baseline_tvoc) -> None:
    """
    @brief Callback utilisé pendant le mini-étalonnage de test.

    @param progression Progression en pourcentage.
    @param temps_restant Temps restant en secondes.
    @param co2 Dernière valeur eCO2.
    @param tvoc Dernière valeur TVOC.
    @param baseline_eco2 Baseline eCO2 actuelle.
    @param baseline_tvoc Baseline TVOC actuelle.
    """

    afficher_appel(
        "callback_progression(...)",
        {
            "progression": progression,
            "temps_restant": temps_restant,
            "co2": co2,
            "tvoc": tvoc,
            "baseline_eco2": baseline_eco2,
            "baseline_tvoc": baseline_tvoc
        }
    )


def tester_mini_etalonnage(capteur: CapteurSGP30) -> None:
    """
    @brief Lance un étalonnage court pour valider etalonner().

    @details
    Ce test ne remplace pas l'étalonnage réel de plusieurs heures. Il sert à
    vérifier la boucle d'étalonnage, les lectures, le callback et la sauvegarde.

    @param capteur Instance de CapteurSGP30.
    """

    afficher_titre("Mini-étalonnage de test")

    afficher_attributs_capteur(capteur, "attributs avant capteur.etalonner(...)")

    afficher_appel(
        "capteur.etalonner(...)",
        {
            "duree_heures": DUREE_ETALONNAGE_TEST_HEURES,
            "intervalle_lecture": INTERVALLE_LECTURE_ETALONNAGE,
            "intervalle_sauvegarde": INTERVALLE_SAUVEGARDE_ETALONNAGE,
            "callback_progression": "callback_progression"
        }
    )

    retour = capteur.etalonner(
        duree_heures=DUREE_ETALONNAGE_TEST_HEURES,
        intervalle_lecture=INTERVALLE_LECTURE_ETALONNAGE,
        intervalle_sauvegarde=INTERVALLE_SAUVEGARDE_ETALONNAGE,
        callback_progression=callback_progression
    )

    afficher_appel(
        "résultat capteur.etalonner(...)",
        {
            "retour": retour,
            "capteur.eco2": capteur.eco2,
            "capteur.tvoc": capteur.tvoc,
            "capteur.baseline_eco2": capteur.baseline_eco2,
            "capteur.baseline_tvoc": capteur.baseline_tvoc,
            "capteur.actif": capteur.actif
        }
    )

    afficher_fichier_baseline("Fichier baseline après mini-étalonnage")

    if retour:
        print("[OK] Mini-étalonnage terminé")
    else:
        print("[INFO] Mini-étalonnage terminé avec échec de sauvegarde finale ou interruption.")


def main() -> None:
    """
    @brief Lance tous les tests matériels du capteur SGP30.
    """

    afficher_titre("Démarrage test matériel CapteurSGP30")

    print(f"[CONFIG] Répertoire projet : {REPERTOIRE_PROJET}")
    print(f"[CONFIG] Répertoire modules : {REPERTOIRE_MODULES}")
    print(f"[CONFIG] Répertoire services : {REPERTOIRE_SERVICES}")
    print(f"[CONFIG] Fichier baseline : {FICHIER_BASELINE}")
    print(f"[CONFIG] NB_LECTURES : {NB_LECTURES}")
    print(f"[CONFIG] DELAI_ENTRE_LECTURES : {DELAI_ENTRE_LECTURES} s")
    print(f"[CONFIG] DUREE_ETALONNAGE_TEST_HEURES : {DUREE_ETALONNAGE_TEST_HEURES}")
    print(f"[CONFIG] INTERVALLE_LECTURE_ETALONNAGE : {INTERVALLE_LECTURE_ETALONNAGE} s")
    print(f"[CONFIG] INTERVALLE_SAUVEGARDE_ETALONNAGE : {INTERVALLE_SAUVEGARDE_ETALONNAGE} s")

    afficher_fichier_baseline("Fichier baseline avant les tests")

    capteur = tester_initialisation()
    tester_initialiser_explicitement(capteur)
    tester_chargement_baseline(capteur)
    tester_lectures(capteur)
    tester_sauvegarde_baseline(capteur)
    tester_mini_etalonnage(capteur)

    print()
    print("[FIN] Test matériel CapteurSGP30 terminé.")


if __name__ == "__main__":
    main()