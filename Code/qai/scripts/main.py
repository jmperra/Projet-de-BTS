#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file main.py
@brief Point d'entrée principal du boîtier QAI.

@details
Ce fichier orchestre le fonctionnement global du boîtier QAI :
- vérification et chargement des fichiers de configuration ;
- initialisation du matériel local ;
- initialisation de l'étalonnage ;
- initialisation de la communication MQTT ;
- exécution continue de la boucle de mesure.

La configuration est passée sous forme de dictionnaire partagé afin que les
mises à jour reçues par MQTT restent visibles dans la boucle principale.
"""

import sys
import time

from services.configuration import verifier_fichiers_obligatoires, charger_config_boitier, charger_config_leds, parametres
from services.etat import signaler_erreur, resoudre_erreur, snapshot_etat
from services.mesure_service import initialiser_materiel, executer_cycle_mesure, activer_mesure
from services.mqtt_service import initialiser_mqtt
from services.etalonnage_service import initialiser_etalonnage, detecter_etalonnage_interrompu, sauvegarder_baseline_periodique


def initialiser_application() -> tuple:
    """
    @brief Initialise l'application QAI.

    @details
    La fonction prépare le boîtier avant l'entrée dans la boucle principale.
    Elle vérifie les fichiers indispensables, charge les configurations,
    initialise le matériel, l'étalonnage et le service MQTT.

    Une vérification est réalisée sur l'adresse MAC Wi-Fi. Cette adresse sert
    d'identifiant au boîtier dans les échanges MQTT et dans la base serveur. Le
    programme s'arrête si elle est absente afin d'éviter des topics invalides.

    @return Tuple contenant le client MQTT, le contexte matériel et la
    configuration partagée du boîtier.
    @raise RuntimeError Si l'adresse MAC Wi-Fi du boîtier est absente.
    @raise Exception Propage toute erreur critique empêchant le démarrage.
    """

    verifier_fichiers_obligatoires()

    config = charger_config_boitier()
    config_leds = charger_config_leds()

    contexte = initialiser_materiel(config_leds)

    if not contexte.get("mac"):
        raise RuntimeError("Adresse MAC Wi-Fi introuvable : démarrage MQTT impossible.")

    if not contexte.get("mac_topic"):
        contexte["mac_topic"] = contexte["mac"].replace(":", "-").lower()

    initialiser_etalonnage(contexte)

    client_mqtt = initialiser_mqtt(contexte=contexte, config=config)
    if config.get("active") is True and config.get("campagne_id") is not None:
        activer_mesure()
        print("[REPRISE] Campagne active détectée : reprise automatique des mesures après démarrage")

    detecter_etalonnage_interrompu()

    return client_mqtt, contexte, config


def afficher_erreurs_actives(contexte: dict) -> None:
    """
    @brief Met à jour l'affichage LED à partir des erreurs actives.

    @details
    L'état global du boîtier contient la liste des codes LED actifs. Cette
    fonction transmet cette liste à l'afficheur, qui applique ensuite ses règles
    internes de priorité.

    @param contexte Contexte matériel contenant l'objet afficheur.
    @return Aucun retour.
    """

    afficheur = contexte.get("afficheur")
    if afficheur:
        afficheur.afficherCodePrioritaire(snapshot_etat()["codes_led_actifs"])


def boucle_principale(client_mqtt, contexte: dict, config: dict) -> None:
    """
    @brief Exécute la boucle principale du boîtier QAI.

    @details
    La boucle principale réalise les traitements périodiques :
    - maintien du client MQTT actif ;
    - sauvegarde régulière de la baseline du capteur ;
    - exécution d'un cycle de mesure ;
    - publication des mesures et statuts par les services spécialisés ;
    - gestion des erreurs non bloquantes.

    Le dictionnaire config est conservé comme objet partagé. Si mqtt_service le
    modifie avec clear() puis update(), les nouvelles valeurs sont directement
    utilisées ici sans recharger le fichier de configuration.

    @param client_mqtt Client MQTT initialisé.
    @param contexte Contexte matériel du boîtier.
    @param config Configuration courante du boîtier.
    @return Aucun retour.
    """

    dernier_status = 0
    derniere_sauvegarde_baseline = time.time()

    while True:
        try:
            maintenant = time.time()

            if client_mqtt:
                client_mqtt.loop(timeout=0.1)

            if maintenant - derniere_sauvegarde_baseline >= parametres.QAI_INTERVALLE_SAUVEGARDE_BASELINE:
                sauvegarder_baseline_periodique()
                derniere_sauvegarde_baseline = maintenant

            dernier_status = executer_cycle_mesure(contexte, config, dernier_status)

            resoudre_erreur("SYSTEM_ERR")

        except Exception as erreur:
            signaler_erreur("SYSTEM_ERR", f"Erreur non bloquante boucle principale : {erreur}")

            try:
                afficher_erreurs_actives(contexte)
            except Exception:
                pass

            time.sleep(parametres.QAI_INTERVALLE_ATTENTE)


if __name__ == "__main__":
    try:
        client_mqtt, contexte, config = initialiser_application()
        boucle_principale(client_mqtt=client_mqtt, contexte=contexte, config=config)

    except Exception as erreur:
        print(f"[ERREUR CRITIQUE] Initialisation impossible : {erreur}")
        sys.exit(1)