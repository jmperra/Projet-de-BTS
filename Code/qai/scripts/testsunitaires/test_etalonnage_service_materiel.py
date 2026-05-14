#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file test_etalonnage_service_materiel.py
@brief Test matériel réel du service etalonnage_service.py avec MQTT.

@details
Ce script teste le service d'étalonnage avec :
- le vrai capteur SGP30 ;
- les vraies LEDs ;
- la vraie carte réseau ;
- la vraie publication MQTT.

Il affiche :
- les fonctions appelées ;
- les paramètres transmis ;
- les valeurs de retour ;
- l'état global du module etat.py ;
- les fichiers JSON d'étalonnage et de baseline ;
- les étapes de publication MQTT indirectes via publier_status().

Avant de lancer ce test, arrêter le service principal du boîtier pour éviter les
conflits GPIO et MQTT.
"""

import json
import shutil
import sys
import time
from pathlib import Path


REPERTOIRE_SCRIPT = Path(__file__).resolve().parent
REPERTOIRE_PROJET = REPERTOIRE_SCRIPT.parent
REPERTOIRE_MODULES = REPERTOIRE_PROJET / "modules"
REPERTOIRE_SERVICES = REPERTOIRE_PROJET / "services"
FICHIER_LEDS = REPERTOIRE_PROJET / "config" / "leds_config.json"

for chemin in [REPERTOIRE_PROJET, REPERTOIRE_MODULES, REPERTOIRE_SERVICES]:
    if str(chemin) not in sys.path:
        sys.path.insert(0, str(chemin))

from modules.afficheurLED import AfficheurLED
from modules.capteurSGP30 import CapteurSGP30
from modules.carteReseau import CarteReseau
from services import etat
from services import etalonnage_service
from services import mqtt_service
from services.configuration import FICHIER_BASELINE, FICHIER_ETAT_ETALONNAGE, charger_config_boitier


DUREE_ETALONNAGE_TEST_S = 30
ATTENTE_THREAD_MAX_S = 45

CLIENT_MQTT = None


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
    @brief Affiche une fonction appelée et ses informations.

    @param fonction Nom de la fonction appelée.
    @param attributs Paramètres, retours ou attributs à afficher.
    """

    print()
    print(f"[APPEL] {fonction}")

    if attributs:
        for nom, valeur in attributs.items():
            print(f"        {nom} = {valeur}")


def afficher_fichier_json(chemin: Path, titre: str) -> None:
    """
    @brief Affiche le contenu d'un fichier JSON.

    @param chemin Chemin du fichier JSON.
    @param titre Titre affiché.
    """

    afficher_titre(titre)
    afficher_appel("lecture fichier JSON", {"chemin": chemin, "existe": chemin.exists()})

    if not chemin.exists():
        print("[INFO] Fichier absent")
        return

    try:
        with open(chemin, "r", encoding="utf-8") as fichier:
            donnees = json.load(fichier)

        print(json.dumps(donnees, indent=4, ensure_ascii=False))

    except Exception as erreur:
        print(f"[ERREUR] Lecture impossible : {erreur}")


def afficher_etat_global(contexte: str) -> None:
    """
    @brief Affiche l'état global du boîtier.

    @param contexte Moment de l'affichage.
    """

    snapshot = etat.snapshot_etat()

    afficher_appel(
        contexte,
        {
            "mesure_active": snapshot["mesure_active"],
            "mqtt_connecte": snapshot["mqtt_connecte"],
            "etalonnage_en_cours": snapshot["etalonnage_en_cours"],
            "etat_etalonnage_detail": snapshot["etat_etalonnage_detail"],
            "progression_etalonnage": snapshot["progression_etalonnage"],
            "temps_restant_etalonnage_s": snapshot["temps_restant_etalonnage_s"],
            "erreurs_actives": snapshot["erreurs_actives"],
            "codes_led_actifs": snapshot["codes_led_actifs"],
            "status_mesure": snapshot["status_mesure"]
        }
    )


def sauvegarder_fichier(chemin: Path) -> Path | None:
    """
    @brief Crée une sauvegarde d'un fichier s'il existe.

    @param chemin Fichier à sauvegarder.
    @return Chemin de sauvegarde, ou None si le fichier n'existe pas.
    """

    if not chemin.exists():
        return None

    sauvegarde = chemin.with_suffix(chemin.suffix + ".testbak")
    shutil.copy2(chemin, sauvegarde)
    return sauvegarde


def restaurer_fichier(chemin: Path, sauvegarde: Path | None) -> None:
    """
    @brief Restaure un fichier sauvegardé.

    @param chemin Fichier original.
    @param sauvegarde Fichier de sauvegarde.
    """

    if sauvegarde and sauvegarde.exists():
        shutil.copy2(sauvegarde, chemin)
        sauvegarde.unlink()


def charger_config_leds() -> dict:
    """
    @brief Charge leds_config.json.

    @return Dictionnaire de configuration des LEDs.
    """

    afficher_appel("charger_config_leds()", {"FICHIER_LEDS": FICHIER_LEDS})

    with open(FICHIER_LEDS, "r", encoding="utf-8") as fichier:
        config = json.load(fichier)

    afficher_appel(
        "résultat charger_config_leds()",
        {
            "pinLedVerte": config.get("pinLedVerte"),
            "pinLedOrange": config.get("pinLedOrange"),
            "pinLedRouge": config.get("pinLedRouge")
        }
    )

    return config


def creer_contexte_materiel() -> dict:
    """
    @brief Crée le contexte matériel réel pour l'étalonnage.

    @return Contexte contenant capteur, afficheur, carte, mac et mac_topic.
    @raise RuntimeError Si le capteur SGP30 n'est pas actif.
    """

    afficher_titre("Création du contexte matériel réel")

    config_leds = charger_config_leds()

    afficher_appel(
        "AfficheurLED(...)",
        {
            "pin_led_verte": config_leds["pinLedVerte"],
            "pin_led_orange": config_leds["pinLedOrange"],
            "pin_led_rouge": config_leds["pinLedRouge"]
        }
    )

    afficheur = AfficheurLED(
        pin_led_verte=int(config_leds["pinLedVerte"]),
        pin_led_orange=int(config_leds["pinLedOrange"]),
        pin_led_rouge=int(config_leds["pinLedRouge"])
    )

    afficher_appel("CarteReseau()")
    carte = CarteReseau()

    afficher_appel(
        "attributs carte réseau",
        {
            "interface": carte.getInterface(),
            "interface_wifi": carte.getInterfaceWifi(),
            "ip": carte.getIP(),
            "mac": carte.getMac(),
            "estConnecte": carte.estConnecte(),
            "estWifi": carte.estWifi(),
            "qualiteSignalWifi": carte.qualiteSignalWifi()
        }
    )

    afficher_appel("CapteurSGP30()")
    capteur = CapteurSGP30()

    afficher_appel(
        "attributs capteur",
        {
            "capteur.actif": capteur.actif,
            "capteur.eco2": capteur.eco2,
            "capteur.tvoc": capteur.tvoc,
            "capteur.baseline_eco2": capteur.baseline_eco2,
            "capteur.baseline_tvoc": capteur.baseline_tvoc,
            "capteur.fichier_baseline": capteur.fichier_baseline
        }
    )

    if not capteur.estActif():
        raise RuntimeError("Capteur SGP30 non actif : test d'étalonnage impossible.")

    mac = carte.getMac()
    mac_topic = mac.replace(":", "-").lower()

    return {
        "capteur": capteur,
        "afficheur": afficheur,
        "carte": carte,
        "mac": mac,
        "mac_topic": mac_topic
    }


def initialiser_mqtt_test(contexte: dict):
    """
    @brief Initialise la vraie connexion MQTT pour le test.

    @param contexte Contexte matériel du boîtier.
    @return Client MQTT connecté.
    """

    afficher_titre("Initialisation MQTT réelle")

    config = charger_config_boitier()

    afficher_appel(
        "charger_config_boitier()",
        {
            "campagne_id": config.get("campagne_id"),
            "active": config.get("active"),
            "frequence_echantillonnage": config.get("frequence_echantillonnage"),
            "seuil_bas_co2": config.get("seuil_bas_co2"),
            "seuil_haut_co2": config.get("seuil_haut_co2")
        }
    )

    afficher_appel(
        "mqtt_service.initialiser_mqtt(contexte, config)",
        {
            "mac": contexte["mac"],
            "mac_topic": contexte["mac_topic"],
            "ip": contexte["carte"].getIP(),
            "campagne_id": config.get("campagne_id")
        }
    )

    client = mqtt_service.initialiser_mqtt(contexte=contexte, config=config)

    afficher_appel(
        "résultat mqtt_service.initialiser_mqtt(...)",
        {
            "client": type(client).__name__,
            "connecte": client.is_connected()
        }
    )

    return client


def tester_etats_persistants() -> None:
    """
    @brief Teste les fonctions de gestion du fichier etat_etalonnage.json.
    """

    afficher_titre("Tests état persistant d'étalonnage")

    afficher_appel("etalonnage_service.get_etat_etalonnage_defaut()")
    etat_defaut = etalonnage_service.get_etat_etalonnage_defaut()
    afficher_appel("résultat get_etat_etalonnage_defaut", {"retour": etat_defaut})

    afficher_appel("etalonnage_service.valider_etat_etalonnage(etat_defaut)", {"etat": etat_defaut})
    retour = etalonnage_service.valider_etat_etalonnage(etat_defaut)
    afficher_appel("résultat valider_etat_etalonnage", {"retour": retour})

    afficher_appel("etalonnage_service.sauvegarder_etat_etalonnage(etat_defaut)", {"etat": etat_defaut})
    retour = etalonnage_service.sauvegarder_etat_etalonnage(etat_defaut)
    afficher_appel("résultat sauvegarder_etat_etalonnage", {"retour": retour})

    afficher_appel("etalonnage_service.charger_etat_etalonnage()")
    etat_charge = etalonnage_service.charger_etat_etalonnage()
    afficher_appel("résultat charger_etat_etalonnage", {"retour": etat_charge})

    afficher_fichier_json(FICHIER_ETAT_ETALONNAGE, "Contenu etat_etalonnage.json après tests état")


def tester_marqueurs_etalonnage() -> None:
    """
    @brief Teste marquer_etalonnage_demarre() et marquer_etalonnage_termine().
    """

    afficher_titre("Tests marqueurs démarrage / fin étalonnage")

    afficher_appel("etalonnage_service.marquer_etalonnage_demarre(duree_s)", {"duree_s": DUREE_ETALONNAGE_TEST_S})
    retour = etalonnage_service.marquer_etalonnage_demarre(DUREE_ETALONNAGE_TEST_S)
    afficher_appel("résultat marquer_etalonnage_demarre", {"retour": retour})
    afficher_fichier_json(FICHIER_ETAT_ETALONNAGE, "Etat après marquer_etalonnage_demarre()")

    afficher_appel("etalonnage_service.marquer_etalonnage_termine(resultat)", {"resultat": "succes"})
    retour = etalonnage_service.marquer_etalonnage_termine("succes")
    afficher_appel("résultat marquer_etalonnage_termine", {"retour": retour})
    afficher_fichier_json(FICHIER_ETAT_ETALONNAGE, "Etat après marquer_etalonnage_termine()")


def datetime_iso() -> str:
    """
    @brief Retourne la date courante au format ISO court.

    @return Date ISO.
    """

    from datetime import datetime
    return datetime.now().isoformat(timespec="seconds")


def tester_detection_interruption() -> None:
    """
    @brief Teste detecter_etalonnage_interrompu().
    """

    afficher_titre("Test détection étalonnage interrompu")

    etat_interrompu = {
        "en_cours": True,
        "date_debut": datetime_iso(),
        "date_fin": None,
        "duree_s": DUREE_ETALONNAGE_TEST_S,
        "resultat": "en_cours"
    }

    afficher_appel("etalonnage_service.sauvegarder_etat_etalonnage(etat_interrompu)", {"etat": etat_interrompu})
    etalonnage_service.sauvegarder_etat_etalonnage(etat_interrompu)
    afficher_fichier_json(FICHIER_ETAT_ETALONNAGE, "Etat avant detecter_etalonnage_interrompu()")

    afficher_appel("etalonnage_service.detecter_etalonnage_interrompu()")
    retour = etalonnage_service.detecter_etalonnage_interrompu()
    afficher_appel("résultat detecter_etalonnage_interrompu", {"retour": retour})

    afficher_etat_global("etat global après detecter_etalonnage_interrompu()")
    afficher_fichier_json(FICHIER_ETAT_ETALONNAGE, "Etat après detecter_etalonnage_interrompu()")


def tester_sauvegarde_baseline_periodique() -> None:
    """
    @brief Teste sauvegarder_baseline_periodique().
    """

    afficher_titre("Test sauvegarder_baseline_periodique()")

    afficher_etat_global("etat global avant sauvegarder_baseline_periodique()")
    afficher_appel("etalonnage_service.sauvegarder_baseline_periodique()")

    retour = etalonnage_service.sauvegarder_baseline_periodique()

    afficher_appel("résultat sauvegarder_baseline_periodique", {"retour": retour})
    afficher_etat_global("etat global après sauvegarder_baseline_periodique()")
    afficher_fichier_json(FICHIER_BASELINE, "Fichier baseline après sauvegarde périodique")


def tester_reset_baseline() -> None:
    """
    @brief Teste reset_baseline().

    @details
    Le fichier baseline est restauré à la fin du script grâce à la sauvegarde de
    sécurité réalisée dans main().
    """

    afficher_titre("Test reset_baseline()")

    afficher_fichier_json(FICHIER_BASELINE, "Baseline avant reset_baseline()")
    afficher_appel("etalonnage_service.reset_baseline()")

    retour = etalonnage_service.reset_baseline()

    afficher_appel("résultat reset_baseline", {"retour": retour})
    afficher_etat_global("etat global après reset_baseline()")
    afficher_fichier_json(FICHIER_BASELINE, "Baseline après reset_baseline()")


def tester_lancer_etalonnage() -> None:
    """
    @brief Teste lancer_etalonnage() avec une durée courte.

    @details
    La fonction lance un thread. Le test attend ensuite que l'état global indique
    la fin de l'étalonnage ou que le délai maximal soit atteint.
    """

    afficher_titre("Test lancer_etalonnage() avec publication MQTT")

    afficher_etat_global("etat global avant lancer_etalonnage()")
    afficher_appel("etalonnage_service.lancer_etalonnage(duree_s)", {"duree_s": DUREE_ETALONNAGE_TEST_S})

    retour = etalonnage_service.lancer_etalonnage(DUREE_ETALONNAGE_TEST_S)

    afficher_appel("résultat lancer_etalonnage", {"retour": retour})
    afficher_etat_global("etat global juste après lancer_etalonnage()")

    debut = time.time()

    while time.time() - debut < ATTENTE_THREAD_MAX_S:
        snapshot = etat.snapshot_etat()

        afficher_appel(
            "attente fin étalonnage",
            {
                "etalonnage_en_cours": snapshot["etalonnage_en_cours"],
                "progression_etalonnage": snapshot["progression_etalonnage"],
                "temps_restant_etalonnage_s": snapshot["temps_restant_etalonnage_s"],
                "etat_etalonnage_detail": snapshot["etat_etalonnage_detail"],
                "mqtt_connecte": snapshot["mqtt_connecte"]
            }
        )

        if not snapshot["etalonnage_en_cours"]:
            break

        time.sleep(2)

    afficher_etat_global("etat global après attente thread")
    afficher_fichier_json(FICHIER_ETAT_ETALONNAGE, "Etat persistant après lancer_etalonnage()")
    afficher_fichier_json(FICHIER_BASELINE, "Baseline après lancer_etalonnage()")


def arreter_mqtt(client_mqtt) -> None:
    """
    @brief Arrête proprement le client MQTT du test.

    @param client_mqtt Client MQTT.
    """

    if client_mqtt is None:
        return

    try:
        afficher_appel("client_mqtt.loop_stop()")
        client_mqtt.loop_stop()
    except Exception as erreur:
        print(f"[AVERTISSEMENT] loop_stop impossible : {erreur}")

    try:
        afficher_appel("client_mqtt.disconnect()")
        client_mqtt.disconnect()
    except Exception as erreur:
        print(f"[AVERTISSEMENT] disconnect impossible : {erreur}")


def main() -> None:
    """
    @brief Lance tous les tests matériels du service d'étalonnage avec MQTT.
    """

    global CLIENT_MQTT

    afficher_titre("Démarrage test etalonnage_service.py avec MQTT")

    print(f"[CONFIG] Répertoire projet : {REPERTOIRE_PROJET}")
    print(f"[CONFIG] Répertoire modules : {REPERTOIRE_MODULES}")
    print(f"[CONFIG] Répertoire services : {REPERTOIRE_SERVICES}")
    print(f"[CONFIG] FICHIER_BASELINE : {FICHIER_BASELINE}")
    print(f"[CONFIG] FICHIER_ETAT_ETALONNAGE : {FICHIER_ETAT_ETALONNAGE}")
    print(f"[CONFIG] DUREE_ETALONNAGE_TEST_S : {DUREE_ETALONNAGE_TEST_S}")
    print(f"[CONFIG] ATTENTE_THREAD_MAX_S : {ATTENTE_THREAD_MAX_S}")

    sauvegarde_etat = sauvegarder_fichier(FICHIER_ETAT_ETALONNAGE)
    sauvegarde_baseline = sauvegarder_fichier(FICHIER_BASELINE)

    contexte = None

    try:
        contexte = creer_contexte_materiel()

        afficher_appel("etalonnage_service.initialiser_etalonnage(contexte)", {"cles_contexte": list(contexte.keys())})
        retour = etalonnage_service.initialiser_etalonnage(contexte)
        afficher_appel("résultat initialiser_etalonnage", {"retour": retour})

        CLIENT_MQTT = initialiser_mqtt_test(contexte)

        time.sleep(2)

        afficher_fichier_json(FICHIER_ETAT_ETALONNAGE, "Etat étalonnage avant tests")
        afficher_fichier_json(FICHIER_BASELINE, "Baseline avant tests")
        afficher_etat_global("etat global avant tests")

        tester_etats_persistants()
        tester_marqueurs_etalonnage()
        tester_detection_interruption()
        tester_sauvegarde_baseline_periodique()
        tester_reset_baseline()
        tester_lancer_etalonnage()

    finally:
        if contexte and "afficheur" in contexte:
            contexte["afficheur"].eteindre()

        arreter_mqtt(CLIENT_MQTT)

        restaurer_fichier(FICHIER_ETAT_ETALONNAGE, sauvegarde_etat)
        restaurer_fichier(FICHIER_BASELINE, sauvegarde_baseline)

        afficher_fichier_json(FICHIER_ETAT_ETALONNAGE, "Etat étalonnage restauré")
        afficher_fichier_json(FICHIER_BASELINE, "Baseline restaurée")

    print()
    print("[FIN] Test etalonnage_service.py avec MQTT terminé.")


if __name__ == "__main__":
    main()