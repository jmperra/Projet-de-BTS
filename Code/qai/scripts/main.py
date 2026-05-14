#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file main.py
@brief Point d'entrée principal du boîtier QAI.

@details
Ce fichier orchestre le fonctionnement global du boîtier QAI.

Il délègue les responsabilités aux modules spécialisés :
- services.configuration : lecture et validation de la configuration ;
- services.etat : état global et erreurs ;
- services.mesure_service : matériel, LEDs et mesures ;
- services.mqtt_service : communication MQTT ;
- services.etalonnage_service : étalonnage et baseline.

Le main.py reste volontairement court afin de conserver une architecture
modulaire, lisible et maintenable.
"""

import sys
import time

from services.configuration import (
    verifier_fichiers_obligatoires,
    charger_config_boitier,
    charger_config_leds,
    parametres
)

from services.etat import memoriser_erreur

from services.mesure_service import (
    initialiser_materiel,
    executer_cycle_mesure
)

from services.mqtt_service import initialiser_mqtt

from services.etalonnage_service import (
    initialiser_etalonnage,
    detecter_etalonnage_interrompu,
    sauvegarder_baseline_periodique
)


# ============================================================================
# Initialisation application
# ============================================================================

def initialiser_application() -> tuple:
    """
    @brief Initialise l'application QAI.

    @details
    Cette fonction vérifie les fichiers obligatoires, charge les configurations,
    initialise le matériel, initialise le service d'étalonnage puis connecte
    le client MQTT.

    @return Tuple contenant :
            - client MQTT ;
            - contexte matériel ;
            - configuration boîtier.
    @raise Exception En cas d'erreur critique d'initialisation.
    """

    verifier_fichiers_obligatoires()

    config = charger_config_boitier()
    config_leds = charger_config_leds()

    contexte = initialiser_materiel(
        config_leds
    )

    initialiser_etalonnage(
        contexte
    )

    client_mqtt = initialiser_mqtt(
        contexte=contexte,
        config=config
    )

    detecter_etalonnage_interrompu()

    return (
        client_mqtt,
        contexte,
        config
    )


# ============================================================================
# Boucle principale
# ============================================================================

def boucle_principale(
    client_mqtt,
    contexte: dict,
    config: dict
) -> None:
    """
    @brief Exécute la boucle principale du boîtier.

    @details
    La boucle appelle le service de mesure à chaque cycle. Elle protège le
    programme contre les erreurs non critiques afin que le service ne s'arrête
    pas brutalement.

    @param client_mqtt Client MQTT connecté.
    @param contexte Contexte matériel.
    @param config Configuration boîtier.
    """

    dernier_status = 0
    derniere_sauvegarde_baseline = time.time()

    while True:

        try:
            if (
                time.time() - derniere_sauvegarde_baseline
                >= parametres.QAI_INTERVALLE_SAUVEGARDE_BASELINE
            ):
                sauvegarder_baseline_periodique()

                derniere_sauvegarde_baseline = time.time()

            (
                dernier_status,
                derniere_sauvegarde_baseline
            ) = executer_cycle_mesure(
                client_mqtt=client_mqtt,
                contexte=contexte,
                config=config,
                dernier_status=dernier_status,
                derniere_sauvegarde_baseline=(
                    derniere_sauvegarde_baseline
                )
            )

        except Exception as erreur:
            memoriser_erreur(
                f"Erreur non bloquante boucle principale : {erreur}"
            )

            try:
                contexte["afficheur"].afficherCode(
                    "CAPTEUR_ERR"
                )

            except Exception:
                pass

            time.sleep(
                parametres.QAI_INTERVALLE_ATTENTE
            )


# ============================================================================
# Programme principal
# ============================================================================

if __name__ == "__main__":

    try:
        (
            client_mqtt,
            contexte,
            config
        ) = initialiser_application()

    except Exception as erreur:
        print(
            f"[ERREUR CRITIQUE] "
            f"Initialisation impossible : {erreur}"
        )

        sys.exit(1)

    boucle_principale(
        client_mqtt=client_mqtt,
        contexte=contexte,
        config=config
    )