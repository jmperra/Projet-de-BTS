#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file test_main_integration_materiel.py
@brief Test d'intégration matériel du fichier main.py.

@details
Ce script teste le point d'entrée principal du boîtier QAI sans lancer la boucle
infinie. Il vérifie :
- l'import de main.py ;
- initialiser_application() ;
- le contexte matériel créé ;
- la configuration chargée ;
- la connexion MQTT ;
- la publication annonce/status réalisée par l'initialisation MQTT ;
- afficher_erreurs_actives() ;
- quelques cycles de mesure exécutés manuellement.

Le test utilise le vrai matériel et publie réellement sur MQTT.

Avant de lancer ce test, arrêter le service principal du boîtier pour éviter les
conflits GPIO, I2C et MQTT.
"""

import sys
import time
from pathlib import Path


REPERTOIRE_SCRIPT = Path(__file__).resolve().parent
REPERTOIRE_PROJET = REPERTOIRE_SCRIPT.parent
REPERTOIRE_SERVICES = REPERTOIRE_PROJET / "services"
REPERTOIRE_MODULES = REPERTOIRE_PROJET / "modules"

for chemin in [REPERTOIRE_PROJET, REPERTOIRE_SERVICES, REPERTOIRE_MODULES]:
    if str(chemin) not in sys.path:
        sys.path.insert(0, str(chemin))

import main as main_qai
from services import etat
from services import mesure_service
from services import mqtt_service
from services.configuration import parametres


NB_CYCLES_TEST = 2
FREQUENCE_TEST_S = 5
DELAI_MQTT_INIT_S = 2

CLIENT_MQTT = None
CONTEXTE = None


def afficher_titre(titre: str) -> None:
    """
    @brief Affiche un titre de section.

    @param titre Titre à afficher.
    @return Aucun retour.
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
    @return Aucun retour.
    """

    print()
    print(f"[APPEL] {fonction}")

    if attributs:
        for nom, valeur in attributs.items():
            print(f"        {nom} = {valeur}")


def afficher_etat_global(contexte: str) -> None:
    """
    @brief Affiche le snapshot de l'état global.

    @param contexte Moment de l'affichage.
    @return Aucun retour.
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
            "status_mesure": snapshot["status_mesure"],
            "erreurs_actives": snapshot["erreurs_actives"],
            "codes_led_actifs": snapshot["codes_led_actifs"]
        }
    )


def afficher_contexte(contexte: dict, titre: str) -> None:
    """
    @brief Affiche le contexte matériel retourné par main.initialiser_application().

    @param contexte Contexte matériel du boîtier.
    @param titre Moment de l'affichage.
    @return Aucun retour.
    """

    carte = contexte.get("carte")
    capteur = contexte.get("capteur")
    afficheur = contexte.get("afficheur")

    afficher_appel(
        titre,
        {
            "cles": list(contexte.keys()),
            "mac": contexte.get("mac"),
            "mac_topic": contexte.get("mac_topic"),
            "carte.interface": carte.getInterface() if carte else None,
            "carte.interface_wifi": carte.getInterfaceWifi() if carte else None,
            "carte.ip": carte.getIP() if carte else None,
            "carte.estWifi": carte.estWifi() if carte else None,
            "carte.estConnecte": carte.estConnecte() if carte else None,
            "carte.qualiteSignalWifi": carte.qualiteSignalWifi() if carte else None,
            "capteur.actif": capteur.estActif() if capteur else None,
            "capteur.eco2": capteur.getCO2() if capteur else None,
            "capteur.tvoc": capteur.getTVOC() if capteur else None,
            "capteur.baseline_eco2": capteur.getBaselineEco2() if capteur else None,
            "capteur.baseline_tvoc": capteur.getBaselineTvoc() if capteur else None,
            "afficheur.etatCourant": afficheur.etatCourant if afficheur else None
        }
    )


def afficher_config(config: dict, titre: str) -> None:
    """
    @brief Affiche la configuration métier utilisée par le test.

    @param config Configuration boîtier.
    @param titre Moment de l'affichage.
    @return Aucun retour.
    """

    afficher_appel(
        titre,
        {
            "campagne_id": config.get("campagne_id"),
            "active": config.get("active"),
            "frequence_echantillonnage": config.get("frequence_echantillonnage"),
            "seuil_bas_co2": config.get("seuil_bas_co2"),
            "seuil_haut_co2": config.get("seuil_haut_co2")
        }
    )


def afficher_mqtt_service(titre: str) -> None:
    """
    @brief Affiche les variables globales du service MQTT.

    @param titre Moment de l'affichage.
    @return Aucun retour.
    """

    afficher_appel(
        titre,
        {
            "CLIENT_MQTT": type(mqtt_service.CLIENT_MQTT).__name__ if mqtt_service.CLIENT_MQTT else None,
            "CLIENT_MQTT.is_connected": mqtt_service.CLIENT_MQTT.is_connected() if mqtt_service.CLIENT_MQTT else None,
            "TOPIC_CONFIG": mqtt_service.TOPIC_CONFIG,
            "TOPIC_COMMANDE": mqtt_service.TOPIC_COMMANDE,
            "TOPIC_STATUS": mqtt_service.TOPIC_STATUS,
            "TOPIC_MESURES": mqtt_service.TOPIC_MESURES
        }
    )


def reinitialiser_etat_global() -> None:
    """
    @brief Réinitialise l'état global avant le test.

    @return Aucun retour.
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

    afficher_etat_global("etat après réinitialisation")


def tester_initialisation_application():
    """
    @brief Teste main.initialiser_application().

    @return Tuple contenant le client MQTT, le contexte matériel et la configuration.
    """

    afficher_titre("Test main.initialiser_application()")

    afficher_appel("main_qai.initialiser_application()")
    client_mqtt, contexte, config = main_qai.initialiser_application()

    time.sleep(DELAI_MQTT_INIT_S)

    afficher_appel(
        "résultat initialiser_application",
        {
            "client_mqtt": type(client_mqtt).__name__,
            "client_mqtt.is_connected": client_mqtt.is_connected(),
            "type_contexte": type(contexte).__name__,
            "type_config": type(config).__name__
        }
    )

    afficher_contexte(contexte, "contexte après initialiser_application()")
    afficher_config(config, "configuration après initialiser_application()")
    afficher_mqtt_service("mqtt_service après initialiser_application()")
    afficher_etat_global("etat après initialiser_application()")

    return client_mqtt, contexte, config


def tester_afficher_erreurs_actives(contexte: dict) -> None:
    """
    @brief Teste main.afficher_erreurs_actives().

    @param contexte Contexte matériel.
    @return Aucun retour.
    """

    afficher_titre("Test main.afficher_erreurs_actives()")

    afficher_appel("etat.signaler_erreur('SYSTEM_ERR', ...)")
    etat.signaler_erreur("SYSTEM_ERR", "Erreur factice test main")

    afficher_etat_global("etat avant afficher_erreurs_actives()")

    afficher_appel("main_qai.afficher_erreurs_actives(contexte)")
    retour = main_qai.afficher_erreurs_actives(contexte)

    afficher_appel("résultat afficher_erreurs_actives", {"retour": retour})

    time.sleep(2)

    afficher_appel("etat.resoudre_erreur('SYSTEM_ERR')")
    etat.resoudre_erreur("SYSTEM_ERR")

    afficher_etat_global("etat après afficher_erreurs_actives()")


def preparer_config_test(config: dict) -> dict:
    """
    @brief Prépare une configuration courte pour le test.

    @details
    Le fichier config_boitier.json n'est pas modifié. Une copie mémoire est
    créée pour éviter d'altérer la configuration réelle du boîtier.

    @param config Configuration chargée par main.
    @return Configuration de test.
    """

    afficher_titre("Préparation configuration de test")

    config_test = dict(config)
    config_test["active"] = True
    config_test["frequence_echantillonnage"] = FREQUENCE_TEST_S

    afficher_config(config_test, "configuration utilisée pour les cycles de test")

    return config_test


def tester_cycles_manuels(contexte: dict, config: dict) -> None:
    """
    @brief Exécute quelques cycles de mesure sans lancer la boucle infinie.

    @details
    La fonction mesure_service.executer_cycle_mesure() utilise le client MQTT
    global du module mqtt_service. Le test n'a donc pas besoin de lui passer un
    client MQTT en paramètre.

    @param contexte Contexte matériel.
    @param config Configuration de test.
    @return Aucun retour.
    """

    afficher_titre("Test cycles manuels executer_cycle_mesure()")

    afficher_appel("mesure_service.activer_mesure()")
    retour = mesure_service.activer_mesure()
    afficher_appel("résultat activer_mesure", {"retour": retour})

    dernier_status = 0

    for numero in range(1, NB_CYCLES_TEST + 1):
        afficher_titre(f"Cycle de mesure manuel {numero}/{NB_CYCLES_TEST}")

        afficher_etat_global("etat avant cycle")
        afficher_contexte(contexte, "contexte avant cycle")

        afficher_appel(
            "mesure_service.executer_cycle_mesure(contexte, config, dernier_status)",
            {
                "dernier_status": dernier_status,
                "config.active": config.get("active"),
                "config.frequence_echantillonnage": config.get("frequence_echantillonnage")
            }
        )

        dernier_status = mesure_service.executer_cycle_mesure(contexte, config, dernier_status)

        afficher_appel("résultat executer_cycle_mesure", {"dernier_status": dernier_status})
        afficher_contexte(contexte, "contexte après cycle")
        afficher_etat_global("etat après cycle")

        if numero < NB_CYCLES_TEST:
            time.sleep(FREQUENCE_TEST_S)


def tester_sauvegarde_baseline_periodique() -> None:
    """
    @brief Teste la sauvegarde périodique appelée normalement par boucle_principale().

    @return Aucun retour.
    """

    afficher_titre("Test sauvegarde_baseline_periodique() appelée par main")

    from services.etalonnage_service import sauvegarder_baseline_periodique

    afficher_appel("sauvegarder_baseline_periodique()")
    retour = sauvegarder_baseline_periodique()

    afficher_appel("résultat sauvegarder_baseline_periodique", {"retour": retour})
    afficher_etat_global("etat après sauvegarde_baseline_periodique()")


def arreter_mqtt(client_mqtt) -> None:
    """
    @brief Arrête proprement le client MQTT.

    @param client_mqtt Client MQTT.
    @return Aucun retour.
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


def eteindre_leds(contexte: dict | None) -> None:
    """
    @brief Éteint les LEDs.

    @param contexte Contexte matériel.
    @return Aucun retour.
    """

    if contexte is None:
        return

    try:
        afficher_appel("contexte['afficheur'].eteindre()")
        contexte["afficheur"].eteindre()
    except Exception as erreur:
        print(f"[AVERTISSEMENT] Extinction LEDs impossible : {erreur}")


def main() -> None:
    """
    @brief Lance le test d'intégration de main.py.

    @return Aucun retour.
    """

    global CLIENT_MQTT, CONTEXTE

    afficher_titre("Démarrage test intégration main.py")

    print(f"[CONFIG] REPERTOIRE_PROJET = {REPERTOIRE_PROJET}")
    print(f"[CONFIG] REPERTOIRE_SERVICES = {REPERTOIRE_SERVICES}")
    print(f"[CONFIG] REPERTOIRE_MODULES = {REPERTOIRE_MODULES}")
    print(f"[CONFIG] NB_CYCLES_TEST = {NB_CYCLES_TEST}")
    print(f"[CONFIG] FREQUENCE_TEST_S = {FREQUENCE_TEST_S}")
    print(f"[CONFIG] QAI_INTERVALLE_STATUS = {parametres.QAI_INTERVALLE_STATUS}")
    print(f"[CONFIG] QAI_INTERVALLE_ATTENTE = {parametres.QAI_INTERVALLE_ATTENTE}")

    try:
        reinitialiser_etat_global()

        CLIENT_MQTT, CONTEXTE, config = tester_initialisation_application()

        tester_afficher_erreurs_actives(CONTEXTE)

        config_test = preparer_config_test(config)

        tester_sauvegarde_baseline_periodique()
        tester_cycles_manuels(CONTEXTE, config_test)

    except Exception as erreur:
        print()
        print(f"[ERREUR] Test intégration main.py interrompu : {erreur}")
        sys.exit(1)

    finally:
        afficher_titre("Nettoyage final")

        try:
            mesure_service.desactiver_mesure()
        except Exception:
            pass

        eteindre_leds(CONTEXTE)
        arreter_mqtt(CLIENT_MQTT)
        reinitialiser_etat_global()

    print()
    print("[FIN] Test intégration main.py terminé.")


if __name__ == "__main__":
    main()