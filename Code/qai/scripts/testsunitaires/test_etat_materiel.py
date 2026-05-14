#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file test_etat_materiel.py
@brief Test complet du module services/etat.py.

@details
Ce script teste :
- les variables globales ;
- les verrous LOCK_ETAT ;
- les erreurs actives ;
- les codes LED ;
- les snapshots d'état ;
- les transitions d'état ;
- les accès concurrents simples.

Le script affiche :
- les fonctions appelées ;
- les paramètres transmis ;
- les valeurs de retour ;
- les états internes avant/après modification.

Ce test ne nécessite pas MQTT ni le capteur SGP30.
"""

import sys
import threading
import time
from pathlib import Path


REPERTOIRE_SCRIPT = Path(__file__).resolve().parent
REPERTOIRE_PROJET = REPERTOIRE_SCRIPT.parent
REPERTOIRE_SERVICES = REPERTOIRE_PROJET / "services"

for chemin in [REPERTOIRE_PROJET, REPERTOIRE_SERVICES]:
    if str(chemin) not in sys.path:
        sys.path.insert(0, str(chemin))

from services import etat


NB_THREADS_TEST = 5
NB_ITERATIONS_THREAD = 20


def afficher_titre(titre: str) -> None:
    """
    @brief Affiche un titre de section.

    @param titre Titre à afficher.
    """

    print()
    print("=" * 80)
    print(titre)
    print("=" * 80)


def afficher_appel(fonction: str, attributs: dict | None = None) -> None:
    """
    @brief Affiche une fonction appelée et ses attributs.

    @param fonction Nom de la fonction.
    @param attributs Paramètres, retours ou états.
    """

    print()
    print(f"[APPEL] {fonction}")

    if attributs:
        for nom, valeur in attributs.items():
            print(f"        {nom} = {valeur}")


def afficher_snapshot(contexte: str) -> None:
    """
    @brief Affiche le snapshot complet de l'état global.

    @param contexte Contexte d'affichage.
    """

    snapshot = etat.snapshot_etat()

    afficher_appel(
        contexte,
        {
            "MESURE_ACTIVE": snapshot["mesure_active"],
            "MQTT_CONNECTE": snapshot["mqtt_connecte"],
            "ETALONNAGE_EN_COURS": snapshot["etalonnage_en_cours"],
            "ETAT_ETALONNAGE_DETAIL": snapshot["etat_etalonnage_detail"],
            "PROGRESSION_ETALONNAGE": snapshot["progression_etalonnage"],
            "TEMPS_RESTANT_ETALONNAGE_S": snapshot["temps_restant_etalonnage_s"],
            "ERREURS_ACTIVES": snapshot["erreurs_actives"],
            "CODES_LED_ACTIFS": snapshot["codes_led_actifs"],
            "STATUS_MESURE": snapshot["status_mesure"]
        }
    )


def reinitialiser_etat() -> None:
    """
    @brief Réinitialise complètement l'état global.

    @details
    Cette fonction remet toutes les variables globales dans un état propre avant
    les tests.
    """

    afficher_titre("Réinitialisation état global")

    with etat.LOCK_ETAT:
        etat.MESURE_ACTIVE = False
        etat.MQTT_CONNECTE = False
        etat.ETALONNAGE_EN_COURS = False
        etat.ETAT_ETALONNAGE_DETAIL = "aucun"
        etat.PROGRESSION_ETALONNAGE = 0
        etat.TEMPS_RESTANT_ETALONNAGE_S = 0
        etat.ERREURS_ACTIVES.clear()
        etat.CODES_LED_ACTIFS.clear()

    afficher_snapshot("Etat après réinitialisation")


def tester_snapshot_etat() -> None:
    """
    @brief Teste snapshot_etat().
    """

    afficher_titre("Test snapshot_etat()")

    afficher_appel("etat.snapshot_etat()")
    snapshot = etat.snapshot_etat()

    afficher_appel(
        "résultat snapshot_etat()",
        {
            "type": type(snapshot).__name__,
            "cles": list(snapshot.keys())
        }
    )

    afficher_snapshot("Snapshot complet")


def tester_ajout_erreurs() -> None:
    """
    @brief Teste signaler_erreur().
    """

    afficher_titre("Test signaler_erreur()")

    erreurs = [
        ("WIFI_ERR", "Wi-Fi indisponible"),
        ("MQTT_ERR", "Broker inaccessible"),
        ("TLS_ERR", "Certificat TLS invalide")
    ]

    for code, detail in erreurs:
        afficher_appel(
            "etat.signaler_erreur()",
            {
                "code": code,
                "detail": detail
            }
        )

        retour = etat.signaler_erreur(code, detail)

        afficher_appel(
            "résultat signaler_erreur()",
            {
                "retour": retour
            }
        )

        afficher_snapshot(f"Etat après ajout erreur {code}")


def tester_resolution_erreurs() -> None:
    """
    @brief Teste resoudre_erreur().
    """

    afficher_titre("Test resoudre_erreur()")

    erreurs = [
        "MQTT_ERR",
        "TLS_ERR",
        "WIFI_ERR"
    ]

    for code in erreurs:
        afficher_appel(
            "etat.resoudre_erreur()",
            {
                "code": code
            }
        )

        retour = etat.resoudre_erreur(code)

        afficher_appel(
            "résultat resoudre_erreur()",
            {
                "retour": retour
            }
        )

        afficher_snapshot(f"Etat après suppression erreur {code}")


def tester_codes_led() -> None:
    """
    @brief Teste ajouter_code_led() et retirer_code_led().
    """

    afficher_titre("Test gestion codes LED")

    codes = [
        "MESURE_OK",
        "AIR_MOYEN",
        "MQTT_ERR",
        "ETALONNAGE"
    ]

    for code in codes:
        afficher_appel(
            "etat.ajouter_code_led()",
            {
                "code": code
            }
        )

        retour = etat.ajouter_code_led(code)

        afficher_appel(
            "résultat ajouter_code_led()",
            {
                "retour": retour
            }
        )

        afficher_snapshot(f"Etat après ajout code LED {code}")

    for code in codes:
        afficher_appel(
            "etat.retirer_code_led()",
            {
                "code": code
            }
        )

        retour = etat.retirer_code_led(code)

        afficher_appel(
            "résultat retirer_code_led()",
            {
                "retour": retour
            }
        )

        afficher_snapshot(f"Etat après retrait code LED {code}")


def tester_modifications_etat() -> None:
    """
    @brief Teste les modifications directes des variables globales.
    """

    afficher_titre("Test modifications état global")

    afficher_snapshot("Etat initial")

    with etat.LOCK_ETAT:
        etat.MESURE_ACTIVE = True
        etat.MQTT_CONNECTE = True
        etat.ETALONNAGE_EN_COURS = True
        etat.ETAT_ETALONNAGE_DETAIL = "etalonnage_en_cours"
        etat.PROGRESSION_ETALONNAGE = 42
        etat.TEMPS_RESTANT_ETALONNAGE_S = 120

    afficher_snapshot("Etat après modifications")

    with etat.LOCK_ETAT:
        etat.MESURE_ACTIVE = False
        etat.MQTT_CONNECTE = False
        etat.ETALONNAGE_EN_COURS = False
        etat.ETAT_ETALONNAGE_DETAIL = "aucun"
        etat.PROGRESSION_ETALONNAGE = 0
        etat.TEMPS_RESTANT_ETALONNAGE_S = 0

    afficher_snapshot("Etat après retour valeurs normales")


def thread_test(thread_id: int) -> None:
    """
    @brief Thread de test concurrent.

    @param thread_id Identifiant du thread.
    """

    for iteration in range(NB_ITERATIONS_THREAD):

        code_led = f"THREAD_LED_{thread_id}"
        erreur = f"THREAD_ERR_{thread_id}"

        etat.ajouter_code_led(code_led)
        etat.signaler_erreur(erreur, f"Erreur thread {thread_id}")

        with etat.LOCK_ETAT:
            etat.PROGRESSION_ETALONNAGE = iteration

        time.sleep(0.01)

        etat.retirer_code_led(code_led)
        etat.resoudre_erreur(erreur)


def tester_concurrence() -> None:
    """
    @brief Teste les accès concurrents au module etat.
    """

    afficher_titre("Test concurrence LOCK_ETAT")

    threads = []

    for index in range(NB_THREADS_TEST):

        afficher_appel(
            "threading.Thread()",
            {
                "thread_id": index
            }
        )

        thread = threading.Thread(
            target=thread_test,
            args=(index,),
            daemon=True
        )

        threads.append(thread)

    afficher_appel(
        "démarrage threads",
        {
            "nombre_threads": len(threads)
        }
    )

    for thread in threads:
        thread.start()

    for thread in threads:
        thread.join()

    afficher_snapshot("Etat après test concurrence")

    afficher_appel(
        "résultat concurrence",
        {
            "codes_led_restants": len(etat.CODES_LED_ACTIFS),
            "erreurs_restantes": len(etat.ERREURS_ACTIVES)
        }
    )


def tester_codes_invalides() -> None:
    """
    @brief Teste les cas invalides.
    """

    afficher_titre("Test valeurs invalides")

    tests = [
        None,
        "",
        "   "
    ]

    for valeur in tests:

        afficher_appel(
            "etat.ajouter_code_led(valeur_invalide)",
            {
                "valeur": valeur
            }
        )

        try:
            retour = etat.ajouter_code_led(valeur)

            afficher_appel(
                "résultat",
                {
                    "retour": retour
                }
            )

        except Exception as erreur:
            afficher_appel(
                "exception",
                {
                    "type": type(erreur).__name__,
                    "message": str(erreur)
                }
            )


def main() -> None:
    """
    @brief Lance tous les tests du module etat.py.
    """

    afficher_titre("Démarrage test services/etat.py")

    print(f"[CONFIG] REPERTOIRE_PROJET = {REPERTOIRE_PROJET}")
    print(f"[CONFIG] REPERTOIRE_SERVICES = {REPERTOIRE_SERVICES}")
    print(f"[CONFIG] NB_THREADS_TEST = {NB_THREADS_TEST}")
    print(f"[CONFIG] NB_ITERATIONS_THREAD = {NB_ITERATIONS_THREAD}")

    reinitialiser_etat()

    tester_snapshot_etat()
    tester_ajout_erreurs()
    tester_resolution_erreurs()
    tester_codes_led()
    tester_modifications_etat()
    tester_concurrence()
    reinitialiser_etat()
    tester_codes_invalides()

    afficher_titre("Etat final")

    afficher_snapshot("Snapshot final")

    print()
    print("[FIN] Test services/etat.py terminé.")


if __name__ == "__main__":
    main()