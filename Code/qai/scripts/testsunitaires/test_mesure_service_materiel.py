#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file test_mesure_service_materiel.py
@brief Test matériel réel du service mesure_service.py.

@details
Ce script teste le service de mesure du boîtier QAI avec :
- la vraie carte réseau ;
- le vrai capteur SGP30 ;
- les vraies LEDs ;
- la vraie connexion MQTT ;
- la vraie publication de status et de mesure.

Il affiche :
- les fonctions appelées ;
- les paramètres transmis ;
- les retours ;
- l'état global du module etat.py ;
- les attributs du contexte matériel ;
- les valeurs CO2/TVOC mesurées.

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

from services import etat
from services import mesure_service
from services import mqtt_service
from services.configuration import charger_config_boitier, charger_config_leds


FREQUENCE_TEST_S = 5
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
            "status_mesure": snapshot["status_mesure"],
            "erreurs_actives": snapshot["erreurs_actives"],
            "codes_led_actifs": snapshot["codes_led_actifs"]
        }
    )


def reinitialiser_etat_global() -> None:
    """
    @brief Réinitialise l'état global avant le test.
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


def afficher_contexte(contexte: dict, titre: str) -> None:
    """
    @brief Affiche les informations principales du contexte matériel.

    @param contexte Contexte matériel du boîtier.
    @param titre Texte décrivant le moment de l'affichage.
    """

    capteur = contexte.get("capteur")
    carte = contexte.get("carte")
    afficheur = contexte.get("afficheur")

    afficher_appel(
        titre,
        {
            "cles_contexte": list(contexte.keys()),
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


def preparer_config_test() -> dict:
    """
    @brief Charge la configuration boîtier et prépare une copie pour le test.

    @details
    La configuration n'est pas sauvegardée. Le test force seulement active=True
    et une fréquence courte en mémoire pour valider rapidement un cycle complet.

    @return Configuration de test.
    """

    afficher_titre("Chargement configuration de test")

    afficher_appel("charger_config_boitier()")
    config = charger_config_boitier()

    afficher_appel(
        "configuration originale",
        {
            "campagne_id": config.get("campagne_id"),
            "active": config.get("active"),
            "frequence_echantillonnage": config.get("frequence_echantillonnage"),
            "seuil_bas_co2": config.get("seuil_bas_co2"),
            "seuil_haut_co2": config.get("seuil_haut_co2")
        }
    )

    config_test = dict(config)
    config_test["active"] = True
    config_test["frequence_echantillonnage"] = FREQUENCE_TEST_S

    afficher_appel(
        "configuration utilisée pour le test",
        {
            "campagne_id": config_test.get("campagne_id"),
            "active": config_test.get("active"),
            "frequence_echantillonnage": config_test.get("frequence_echantillonnage"),
            "seuil_bas_co2": config_test.get("seuil_bas_co2"),
            "seuil_haut_co2": config_test.get("seuil_haut_co2")
        }
    )

    return config_test


def tester_determiner_code_qualite_air(config: dict) -> None:
    """
    @brief Teste la fonction determiner_code_qualite_air().

    @param config Configuration contenant les seuils CO2.
    """

    afficher_titre("Test determiner_code_qualite_air()")

    seuil_bas = int(config["seuil_bas_co2"])
    seuil_haut = int(config["seuil_haut_co2"])

    valeurs = [
        seuil_bas - 1,
        seuil_bas,
        seuil_haut - 1,
        seuil_haut,
        seuil_haut + 200
    ]

    for co2 in valeurs:
        afficher_appel(
            "mesure_service.determiner_code_qualite_air(valeurCO2, seuilBasCO2, seuilHautCO2)",
            {
                "valeurCO2": co2,
                "seuilBasCO2": seuil_bas,
                "seuilHautCO2": seuil_haut
            }
        )

        retour = mesure_service.determiner_code_qualite_air(co2, seuil_bas, seuil_haut)

        afficher_appel(
            "résultat determiner_code_qualite_air",
            {
                "retour": retour
            }
        )


def initialiser_materiel_test() -> dict:
    """
    @brief Initialise le vrai matériel via mesure_service.initialiser_materiel().

    @return Contexte matériel.
    """

    afficher_titre("Initialisation matériel réel")

    afficher_appel("charger_config_leds()")
    config_leds = charger_config_leds()

    afficher_appel(
        "résultat charger_config_leds()",
        {
            "pinLedVerte": config_leds.get("pinLedVerte"),
            "pinLedOrange": config_leds.get("pinLedOrange"),
            "pinLedRouge": config_leds.get("pinLedRouge")
        }
    )

    afficher_appel("mesure_service.initialiser_materiel(config_leds)", {"config_leds": config_leds})
    contexte = mesure_service.initialiser_materiel(config_leds)

    afficher_contexte(contexte, "contexte après initialiser_materiel()")
    afficher_etat_global("etat après initialiser_materiel()")

    return contexte


def initialiser_mqtt_test(contexte: dict, config: dict):
    """
    @brief Initialise la vraie connexion MQTT.

    @param contexte Contexte matériel.
    @param config Configuration métier de test.
    @return Client MQTT connecté.
    """

    afficher_titre("Initialisation MQTT réelle")

    afficher_appel(
        "mqtt_service.initialiser_mqtt(contexte, config)",
        {
            "mac": contexte.get("mac"),
            "mac_topic": contexte.get("mac_topic"),
            "campagne_id": config.get("campagne_id"),
            "active": config.get("active")
        }
    )

    client = mqtt_service.initialiser_mqtt(contexte=contexte, config=config)

    afficher_appel(
        "résultat mqtt_service.initialiser_mqtt",
        {
            "client": type(client).__name__,
            "connecte": client.is_connected()
        }
    )

    afficher_etat_global("etat après initialiser_mqtt()")

    return client


def tester_reseau(contexte: dict) -> None:
    """
    @brief Teste verifier_reseau().

    @param contexte Contexte matériel.
    """

    afficher_titre("Test verifier_reseau()")

    afficher_contexte(contexte, "contexte avant verifier_reseau()")

    afficher_appel("mesure_service.verifier_reseau(contexte)")
    retour = mesure_service.verifier_reseau(contexte)

    afficher_appel("résultat verifier_reseau", {"retour": retour})
    afficher_contexte(contexte, "contexte après verifier_reseau()")
    afficher_etat_global("etat après verifier_reseau()")


def tester_activation_desactivation() -> None:
    """
    @brief Teste activer_mesure() et desactiver_mesure().
    """

    afficher_titre("Test activer_mesure() / desactiver_mesure()")

    afficher_etat_global("etat avant activer_mesure()")

    afficher_appel("mesure_service.activer_mesure()")
    retour = mesure_service.activer_mesure()
    afficher_appel("résultat activer_mesure", {"retour": retour})
    afficher_etat_global("etat après activer_mesure()")

    afficher_appel("mesure_service.desactiver_mesure()")
    retour = mesure_service.desactiver_mesure()
    afficher_appel("résultat desactiver_mesure", {"retour": retour})
    afficher_etat_global("etat après desactiver_mesure()")


def tester_affichage_codes(contexte: dict) -> None:
    """
    @brief Teste definir_et_afficher_codes() et afficher_codes_actifs().

    @param contexte Contexte matériel.
    """

    afficher_titre("Test affichage codes LED via mesure_service")

    tests = [
        ["MESURE_OK"],
        ["AIR_MOYEN"],
        ["AIR_DEGRADE"],
        ["CAMPAGNE_INACTIVE"]
    ]

    for codes in tests:
        afficher_appel("mesure_service.definir_et_afficher_codes(contexte, codes)", {"codes": codes})
        retour = mesure_service.definir_et_afficher_codes(contexte, codes)
        afficher_appel("résultat definir_et_afficher_codes", {"retour": retour})
        afficher_etat_global(f"etat après codes {codes}")
        time.sleep(2)

    afficher_appel("mesure_service.afficher_codes_actifs(contexte)")
    retour = mesure_service.afficher_codes_actifs(contexte)
    afficher_appel("résultat afficher_codes_actifs", {"retour": retour})


def tester_cycle_inactif(client_mqtt, contexte: dict, config: dict) -> None:
    """
    @brief Teste un cycle lorsque la mesure est désactivée.

    @param client_mqtt Client MQTT.
    @param contexte Contexte matériel.
    @param config Configuration de test.
    """

    afficher_titre("Test cycle mesure inactive")

    mesure_service.desactiver_mesure()
    afficher_etat_global("etat avant cycle inactif")

    afficher_appel(
        "mesure_service.executer_cycle_mesure(...)",
        {
            "dernier_status": 0,
            "derniere_sauvegarde_baseline": time.time(),
            "config.active": config.get("active"),
            "config.frequence_echantillonnage": config.get("frequence_echantillonnage")
        }
    )

    dernier_status, derniere_sauvegarde = mesure_service.executer_cycle_mesure(
        client_mqtt=client_mqtt,
        contexte=contexte,
        config=config,
        dernier_status=0,
        derniere_sauvegarde_baseline=time.time()
    )

    afficher_appel(
        "résultat executer_cycle_mesure inactive",
        {
            "dernier_status": dernier_status,
            "derniere_sauvegarde_baseline": derniere_sauvegarde
        }
    )

    afficher_etat_global("etat après cycle inactif")


def tester_cycle_actif(client_mqtt, contexte: dict, config: dict) -> None:
    """
    @brief Teste un cycle complet avec mesure active.

    @details
    Ce test doit lire le capteur, mettre à jour les LEDs, publier le status et
    publier une mesure MQTT si le réseau est disponible.

    @param client_mqtt Client MQTT.
    @param contexte Contexte matériel.
    @param config Configuration de test.
    """

    afficher_titre("Test cycle mesure active avec publication MQTT")

    mesure_service.activer_mesure()
    afficher_etat_global("etat avant cycle actif")
    afficher_contexte(contexte, "contexte avant cycle actif")

    afficher_appel(
        "mesure_service.executer_cycle_mesure(...)",
        {
            "dernier_status": 0,
            "derniere_sauvegarde_baseline": time.time(),
            "config.active": config.get("active"),
            "config.frequence_echantillonnage": config.get("frequence_echantillonnage"),
            "config.seuil_bas_co2": config.get("seuil_bas_co2"),
            "config.seuil_haut_co2": config.get("seuil_haut_co2")
        }
    )

    dernier_status, derniere_sauvegarde = mesure_service.executer_cycle_mesure(
        client_mqtt=client_mqtt,
        contexte=contexte,
        config=config,
        dernier_status=0,
        derniere_sauvegarde_baseline=time.time()
    )

    afficher_appel(
        "résultat executer_cycle_mesure actif",
        {
            "dernier_status": dernier_status,
            "derniere_sauvegarde_baseline": derniere_sauvegarde
        }
    )

    afficher_contexte(contexte, "contexte après cycle actif")
    afficher_etat_global("etat après cycle actif")


def tester_cycle_config_inactive(client_mqtt, contexte: dict, config: dict) -> None:
    """
    @brief Teste un cycle avec mesure active mais campagne inactive.

    @param client_mqtt Client MQTT.
    @param contexte Contexte matériel.
    @param config Configuration de test.
    """

    afficher_titre("Test cycle campagne inactive")

    config_inactive = dict(config)
    config_inactive["active"] = False

    mesure_service.activer_mesure()

    afficher_appel(
        "mesure_service.executer_cycle_mesure(...) avec config.active=False",
        {
            "config.active": config_inactive.get("active")
        }
    )

    dernier_status, derniere_sauvegarde = mesure_service.executer_cycle_mesure(
        client_mqtt=client_mqtt,
        contexte=contexte,
        config=config_inactive,
        dernier_status=0,
        derniere_sauvegarde_baseline=time.time()
    )

    afficher_appel(
        "résultat executer_cycle_mesure campagne inactive",
        {
            "dernier_status": dernier_status,
            "derniere_sauvegarde_baseline": derniere_sauvegarde
        }
    )

    afficher_etat_global("etat après cycle campagne inactive")


def arreter_mqtt(client_mqtt) -> None:
    """
    @brief Arrête proprement le client MQTT.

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


def eteindre_leds(contexte: dict | None) -> None:
    """
    @brief Éteint les LEDs si l'afficheur existe.

    @param contexte Contexte matériel.
    """

    if contexte is None:
        return

    try:
        contexte["afficheur"].eteindre()
    except Exception:
        pass


def main() -> None:
    """
    @brief Lance tous les tests matériels de mesure_service.py.
    """

    global CLIENT_MQTT

    afficher_titre("Démarrage test mesure_service.py")

    print(f"[CONFIG] REPERTOIRE_PROJET = {REPERTOIRE_PROJET}")
    print(f"[CONFIG] REPERTOIRE_SERVICES = {REPERTOIRE_SERVICES}")
    print(f"[CONFIG] REPERTOIRE_MODULES = {REPERTOIRE_MODULES}")
    print(f"[CONFIG] FREQUENCE_TEST_S = {FREQUENCE_TEST_S}")

    contexte = None

    try:
        reinitialiser_etat_global()

        config = preparer_config_test()
        tester_determiner_code_qualite_air(config)

        contexte = initialiser_materiel_test()
        CLIENT_MQTT = initialiser_mqtt_test(contexte, config)

        time.sleep(2)

        tester_reseau(contexte)
        tester_activation_desactivation()
        tester_affichage_codes(contexte)

        tester_cycle_inactif(CLIENT_MQTT, contexte, config)
        tester_cycle_config_inactive(CLIENT_MQTT, contexte, config)
        tester_cycle_actif(CLIENT_MQTT, contexte, config)

    finally:
        afficher_titre("Nettoyage final")

        mesure_service.desactiver_mesure()
        eteindre_leds(contexte)
        arreter_mqtt(CLIENT_MQTT)

        reinitialiser_etat_global()

    print()
    print("[FIN] Test mesure_service.py terminé.")


if __name__ == "__main__":
    main()