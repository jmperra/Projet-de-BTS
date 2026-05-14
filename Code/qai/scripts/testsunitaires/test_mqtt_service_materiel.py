#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file test_mqtt_service_materiel.py
@brief Test matériel réel du service mqtt_service.py.

@details
Ce script teste mqtt_service.py avec :
- vraie connexion MQTT TLS ;
- vraie carte réseau ;
- vrai capteur SGP30 ;
- vraies LEDs ;
- publication annonce ;
- publication status ;
- publication mesure ;
- réception d'une commande STOP puis START ;
- réception d'une configuration MQTT.

Le test publie réellement sur le broker MQTT.
Avant de lancer ce test, arrêter le service principal du boîtier.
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

for chemin in [REPERTOIRE_PROJET, REPERTOIRE_MODULES, REPERTOIRE_SERVICES]:
    if str(chemin) not in sys.path:
        sys.path.insert(0, str(chemin))

from services import etat
from services import mqtt_service
from services.configuration import (
    FICHIER_CONFIG,
    charger_config_boitier,
    charger_config_leds
)
from services.mesure_service import initialiser_materiel


CLIENT_MQTT = None
DELAI_RECEPTION_MQTT = 3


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
    @param attributs Paramètres, retours ou attributs.
    """

    print()
    print(f"[APPEL] {fonction}")

    if attributs:
        for nom, valeur in attributs.items():
            print(f"        {nom} = {valeur}")


def afficher_etat_global(contexte: str) -> None:
    """
    @brief Affiche le snapshot de services.etat.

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


def afficher_mqtt_service(contexte: str) -> None:
    """
    @brief Affiche les variables globales de mqtt_service.

    @param contexte Moment de l'affichage.
    """

    afficher_appel(
        contexte,
        {
            "CLIENT_MQTT": type(mqtt_service.CLIENT_MQTT).__name__ if mqtt_service.CLIENT_MQTT else None,
            "CLIENT_MQTT.is_connected": mqtt_service.CLIENT_MQTT.is_connected() if mqtt_service.CLIENT_MQTT else None,
            "TOPIC_CONFIG": mqtt_service.TOPIC_CONFIG,
            "TOPIC_COMMANDE": mqtt_service.TOPIC_COMMANDE,
            "TOPIC_STATUS": mqtt_service.TOPIC_STATUS,
            "TOPIC_MESURES": mqtt_service.TOPIC_MESURES,
            "CONTEXTE.mac": mqtt_service.CONTEXTE.get("mac") if mqtt_service.CONTEXTE else None,
            "CONTEXTE.mac_topic": mqtt_service.CONTEXTE.get("mac_topic") if mqtt_service.CONTEXTE else None,
            "CONFIG": mqtt_service.CONFIG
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


def sauvegarder_config() -> Path | None:
    """
    @brief Sauvegarde config_boitier.json avant test.

    @return Chemin de sauvegarde ou None.
    """

    if not FICHIER_CONFIG.exists():
        return None

    sauvegarde = FICHIER_CONFIG.with_suffix(FICHIER_CONFIG.suffix + ".testbak")
    shutil.copy2(FICHIER_CONFIG, sauvegarde)
    return sauvegarde


def restaurer_config(sauvegarde: Path | None) -> None:
    """
    @brief Restaure config_boitier.json après test.

    @param sauvegarde Chemin de sauvegarde.
    """

    if sauvegarde and sauvegarde.exists():
        shutil.copy2(sauvegarde, FICHIER_CONFIG)
        sauvegarde.unlink()


def afficher_contexte(contexte: dict, titre: str) -> None:
    """
    @brief Affiche le contexte matériel.

    @param contexte Contexte matériel.
    @param titre Moment de l'affichage.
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
            "carte.ip": carte.getIP() if carte else None,
            "carte.interface": carte.getInterface() if carte else None,
            "carte.interface_wifi": carte.getInterfaceWifi() if carte else None,
            "carte.qualiteSignalWifi": carte.qualiteSignalWifi() if carte else None,
            "capteur.actif": capteur.estActif() if capteur else None,
            "capteur.co2": capteur.getCO2() if capteur else None,
            "capteur.tvoc": capteur.getTVOC() if capteur else None,
            "capteur.baseline_eco2": capteur.getBaselineEco2() if capteur else None,
            "capteur.baseline_tvoc": capteur.getBaselineTvoc() if capteur else None,
            "afficheur.etatCourant": afficheur.etatCourant if afficheur else None
        }
    )


def initialiser_materiel_test() -> dict:
    """
    @brief Initialise le vrai matériel via mesure_service.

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

    afficher_appel("initialiser_materiel(config_leds)", {"config_leds": config_leds})
    contexte = initialiser_materiel(config_leds)

    afficher_contexte(contexte, "contexte après initialiser_materiel()")
    return contexte


def initialiser_mqtt_test(contexte: dict, config: dict):
    """
    @brief Initialise le vrai client MQTT.

    @param contexte Contexte matériel.
    @param config Configuration boîtier.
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

    time.sleep(DELAI_RECEPTION_MQTT)

    afficher_appel(
        "résultat initialiser_mqtt",
        {
            "client": type(client).__name__,
            "connecte": client.is_connected()
        }
    )

    afficher_mqtt_service("variables mqtt_service après initialisation")
    afficher_etat_global("etat après initialisation MQTT")

    return client


def tester_format_hms() -> None:
    """
    @brief Teste format_hms().
    """

    afficher_titre("Test format_hms()")

    for secondes in [0, 59, 60, 3600, 3661, -5]:
        afficher_appel("mqtt_service.format_hms(secondes)", {"secondes": secondes})
        retour = mqtt_service.format_hms(secondes)
        afficher_appel("résultat format_hms", {"retour": retour})


def tester_client_disponible() -> None:
    """
    @brief Teste client_mqtt_disponible().
    """

    afficher_titre("Test client_mqtt_disponible()")

    afficher_appel("mqtt_service.client_mqtt_disponible()")
    retour = mqtt_service.client_mqtt_disponible()
    afficher_appel("résultat client_mqtt_disponible", {"retour": retour})


def tester_publications_directes() -> None:
    """
    @brief Teste publier_annonce(), publier_status(), publier_mesure() et publier_json().
    """

    afficher_titre("Tests publications MQTT")

    afficher_appel("mqtt_service.publier_annonce()")
    retour = mqtt_service.publier_annonce()
    afficher_appel("résultat publier_annonce", {"retour": retour})

    afficher_appel("mqtt_service.publier_status()")
    retour = mqtt_service.publier_status()
    afficher_appel("résultat publier_status", {"retour": retour})

    capteur = mqtt_service.CONTEXTE["capteur"]

    afficher_appel("capteur.lire_mesure()")
    lecture_ok = capteur.lire_mesure()

    co2 = capteur.getCO2()
    tvoc = capteur.getTVOC()

    afficher_appel(
        "résultat capteur.lire_mesure()",
        {
            "lecture_ok": lecture_ok,
            "co2": co2,
            "tvoc": tvoc
        }
    )

    afficher_appel("mqtt_service.publier_mesure(co2, tvoc)", {"co2": co2, "tvoc": tvoc})
    retour = mqtt_service.publier_mesure(co2, tvoc)
    afficher_appel("résultat publier_mesure", {"retour": retour})

    payload_test = {
        "type": "test_mqtt_service",
        "mac": mqtt_service.CONTEXTE["mac"],
        "timestamp": int(time.time())
    }

    afficher_appel(
        "mqtt_service.publier_json(TOPIC_STATUS, payload_test, attendre_ack=True)",
        {
            "topic": mqtt_service.TOPIC_STATUS,
            "payload": payload_test
        }
    )

    retour = mqtt_service.publier_json(
        mqtt_service.TOPIC_STATUS,
        payload_test,
        qos=1,
        attendre_ack=True,
        timeout_s=5.0
    )

    afficher_appel("résultat publier_json", {"retour": retour})
    afficher_etat_global("etat après publications")


def publier_message_recu(topic: str, payload: dict) -> None:
    """
    @brief Publie un message sur un topic auquel le client est abonné.

    @param topic Topic MQTT.
    @param payload Payload JSON.
    """

    afficher_appel(
        "CLIENT_MQTT.publish(topic, payload)",
        {
            "topic": topic,
            "payload": payload
        }
    )

    info = mqtt_service.CLIENT_MQTT.publish(topic, json.dumps(payload), qos=1)
    info.wait_for_publish(timeout=5)

    afficher_appel(
        "résultat publish local",
        {
            "rc": info.rc,
            "is_published": info.is_published()
        }
    )

    time.sleep(DELAI_RECEPTION_MQTT)


def tester_reception_commandes() -> None:
    """
    @brief Teste la réception des commandes STOP et START via MQTT.
    """

    afficher_titre("Test réception commandes MQTT")

    afficher_etat_global("etat avant commandes")

    publier_message_recu(
        mqtt_service.TOPIC_COMMANDE,
        {
            "commande": "STOP",
            "origine": "test_mqtt_service"
        }
    )

    afficher_etat_global("etat après commande STOP")

    publier_message_recu(
        mqtt_service.TOPIC_COMMANDE,
        {
            "commande": "START",
            "origine": "test_mqtt_service"
        }
    )

    afficher_etat_global("etat après commande START")


def tester_reception_configuration(config: dict) -> None:
    """
    @brief Teste la réception d'une configuration MQTT.

    @details
    La configuration envoyée est basée sur la configuration actuelle, donc elle
    reste valide. Le fichier config_boitier.json est restauré en fin de script.

    @param config Configuration actuelle.
    """

    afficher_titre("Test réception configuration MQTT")

    nouvelle_config = dict(config)
    nouvelle_config["active"] = True

    afficher_appel(
        "publication configuration sur TOPIC_CONFIG",
        {
            "topic": mqtt_service.TOPIC_CONFIG,
            "configuration": nouvelle_config
        }
    )

    publier_message_recu(mqtt_service.TOPIC_CONFIG, nouvelle_config)

    afficher_appel(
        "CONFIG après réception",
        {
            "CONFIG": mqtt_service.CONFIG
        }
    )

    afficher_etat_global("etat après configuration MQTT")


def tester_message_json_invalide() -> None:
    """
    @brief Teste la réception d'un message JSON invalide.
    """

    afficher_titre("Test réception JSON invalide")

    afficher_appel(
        "CLIENT_MQTT.publish(TOPIC_COMMANDE, payload invalide)",
        {
            "topic": mqtt_service.TOPIC_COMMANDE,
            "payload": "{json_invalide"
        }
    )

    info = mqtt_service.CLIENT_MQTT.publish(mqtt_service.TOPIC_COMMANDE, "{json_invalide", qos=1)
    info.wait_for_publish(timeout=5)

    time.sleep(DELAI_RECEPTION_MQTT)

    afficher_etat_global("etat après JSON invalide")


def tester_topic_vide() -> None:
    """
    @brief Teste publier_json() avec un topic vide.
    """

    afficher_titre("Test publier_json topic vide")

    afficher_appel("mqtt_service.publier_json('', {'test': True})")
    retour = mqtt_service.publier_json("", {"test": True})
    afficher_appel("résultat topic vide", {"retour": retour})
    afficher_etat_global("etat après topic vide")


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
    @brief Éteint les LEDs.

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
    @brief Lance tous les tests de mqtt_service.py.
    """

    global CLIENT_MQTT

    afficher_titre("Démarrage test mqtt_service.py")

    print(f"[CONFIG] REPERTOIRE_PROJET = {REPERTOIRE_PROJET}")
    print(f"[CONFIG] REPERTOIRE_MODULES = {REPERTOIRE_MODULES}")
    print(f"[CONFIG] REPERTOIRE_SERVICES = {REPERTOIRE_SERVICES}")

    sauvegarde_config = sauvegarder_config()
    contexte = None

    try:
        reinitialiser_etat_global()

        afficher_appel("charger_config_boitier()")
        config = charger_config_boitier()

        afficher_appel(
            "configuration chargée",
            {
                "campagne_id": config.get("campagne_id"),
                "active": config.get("active"),
                "frequence_echantillonnage": config.get("frequence_echantillonnage"),
                "seuil_bas_co2": config.get("seuil_bas_co2"),
                "seuil_haut_co2": config.get("seuil_haut_co2")
            }
        )

        contexte = initialiser_materiel_test()
        CLIENT_MQTT = initialiser_mqtt_test(contexte, config)

        tester_format_hms()
        tester_client_disponible()
        tester_publications_directes()
        tester_reception_commandes()
        tester_reception_configuration(config)
        tester_message_json_invalide()
        tester_topic_vide()

    finally:
        afficher_titre("Nettoyage final")

        arreter_mqtt(CLIENT_MQTT)
        eteindre_leds(contexte)
        restaurer_config(sauvegarde_config)
        reinitialiser_etat_global()

    print()
    print("[FIN] Test mqtt_service.py terminé.")


if __name__ == "__main__":
    main()