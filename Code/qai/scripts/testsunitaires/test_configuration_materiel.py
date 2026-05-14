#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file test_configuration_materiel.py
@brief Test réel du module services.configuration.

@details
Ce script teste le module de configuration du boîtier QAI avec les vrais fichiers
présents sur le Raspberry Pi.

Il vérifie :
- l'import du module services.configuration ;
- les chemins projet ;
- la présence des fichiers obligatoires ;
- la lecture des variables .env ;
- les attributs chargés dans parametres ;
- le chargement des fichiers JSON ;
- la validation de config_boitier.json ;
- la validation de leds_config.json ;
- la sauvegarde contrôlée de config_boitier.json.

Les valeurs sensibles comme MQTT_PASSWORD ne sont pas affichées en clair.
"""

import json
import shutil
import sys
from pathlib import Path


REPERTOIRE_SCRIPT = Path(__file__).resolve().parent
REPERTOIRE_PROJET = REPERTOIRE_SCRIPT.parent
REPERTOIRE_SERVICES = REPERTOIRE_PROJET / "services"

if str(REPERTOIRE_PROJET) not in sys.path:
    sys.path.insert(0, str(REPERTOIRE_PROJET))


from services import configuration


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
    @brief Affiche une méthode appelée et les informations associées.

    @param methode Nom de la fonction ou méthode appelée.
    @param attributs Dictionnaire des paramètres, retours ou attributs.
    """

    print()
    print(f"[APPEL] {methode}")

    if attributs:
        for nom, valeur in attributs.items():
            print(f"        {nom} = {valeur}")


def masquer_secret(valeur: str) -> str:
    """
    @brief Masque une valeur sensible.

    @param valeur Chaîne à masquer.
    @return Chaîne masquée.
    """

    if valeur is None:
        return "None"

    valeur = str(valeur)

    if len(valeur) <= 4:
        return "****"

    return valeur[:2] + "****" + valeur[-2:]


def afficher_chemins_configuration() -> None:
    """
    @brief Affiche les chemins définis dans services.configuration.
    """

    afficher_titre("Chemins du module configuration")

    afficher_appel(
        "attributs chemins",
        {
            "REPERTOIRE_SCRIPT": configuration.REPERTOIRE_SCRIPT,
            "REPERTOIRE_CONFIG": configuration.REPERTOIRE_CONFIG,
            "FICHIER_ENV": configuration.FICHIER_ENV,
            "FICHIER_CONFIG": configuration.FICHIER_CONFIG,
            "FICHIER_LEDS": configuration.FICHIER_LEDS,
            "FICHIER_BASELINE": configuration.FICHIER_BASELINE,
            "FICHIER_ETAT_ETALONNAGE": configuration.FICHIER_ETAT_ETALONNAGE
        }
    )


def tester_presence_fichiers() -> None:
    """
    @brief Vérifie la présence des fichiers attendus.
    """

    afficher_titre("Présence des fichiers de configuration")

    fichiers = [
        configuration.FICHIER_ENV,
        configuration.FICHIER_CONFIG,
        configuration.FICHIER_LEDS,
        configuration.FICHIER_BASELINE,
        configuration.FICHIER_ETAT_ETALONNAGE
    ]

    for fichier in fichiers:
        afficher_appel(
            "Path.exists()",
            {
                "fichier": fichier,
                "existe": fichier.exists()
            }
        )


def tester_variables_env() -> None:
    """
    @brief Teste la lecture de variables d'environnement.
    """

    afficher_titre("Lecture des variables .env")

    variables = [
        "MQTT_BROKER",
        "MQTT_PORT",
        "MQTT_USER",
        "MQTT_PASSWORD",
        "MQTT_CERT",
        "MQTT_KEEPALIVE",
        "MQTT_RECONNECT_MIN_DELAY",
        "MQTT_RECONNECT_MAX_DELAY",
        "MQTT_TOPIC_ANNONCE",
        "QAI_TOPIC_PREFIX",
        "QAI_INTERVALLE_STATUS",
        "QAI_INTERVALLE_ATTENTE",
        "QAI_INTERVALLE_SAUVEGARDE_BASELINE",
        "QAI_ETALONNAGE_DUREE_DEFAUT_S",
        "QAI_ETALONNAGE_INTERVALLE_LECTURE",
        "QAI_ETALONNAGE_INTERVALLE_SAUVEGARDE"
    ]

    for nom in variables:
        try:
            afficher_appel("configuration.lire_variable_env(nom)", {"nom": nom})
            valeur = configuration.lire_variable_env(nom)

            if "PASSWORD" in nom:
                valeur_affichee = masquer_secret(valeur)
            else:
                valeur_affichee = valeur

            afficher_appel("résultat lire_variable_env", {"nom": nom, "retour": valeur_affichee})

        except Exception as erreur:
            print(f"[ERREUR] {nom} : {erreur}")


def tester_variables_env_int() -> None:
    """
    @brief Teste la lecture des variables entières d'environnement.
    """

    afficher_titre("Lecture des variables .env entières")

    tests = [
        ("MQTT_PORT", 1),
        ("MQTT_KEEPALIVE", 10),
        ("MQTT_RECONNECT_MIN_DELAY", 1),
        ("MQTT_RECONNECT_MAX_DELAY", 1),
        ("QAI_INTERVALLE_STATUS", 1),
        ("QAI_INTERVALLE_ATTENTE", 1),
        ("QAI_INTERVALLE_SAUVEGARDE_BASELINE", 60),
        ("QAI_ETALONNAGE_DUREE_DEFAUT_S", 60),
        ("QAI_ETALONNAGE_INTERVALLE_LECTURE", 1),
        ("QAI_ETALONNAGE_INTERVALLE_SAUVEGARDE", 1)
    ]

    for nom, minimum in tests:
        try:
            afficher_appel("configuration.lire_variable_env_int(nom, minimum)", {"nom": nom, "minimum": minimum})
            valeur = configuration.lire_variable_env_int(nom, minimum)
            afficher_appel("résultat lire_variable_env_int", {"nom": nom, "retour": valeur})

        except Exception as erreur:
            print(f"[ERREUR] {nom} : {erreur}")


def afficher_parametres() -> None:
    """
    @brief Affiche les attributs chargés dans configuration.parametres.
    """

    afficher_titre("Attributs de configuration.parametres")

    p = configuration.parametres

    afficher_appel(
        "configuration.parametres",
        {
            "MQTT_BROKER": p.MQTT_BROKER,
            "MQTT_PORT": p.MQTT_PORT,
            "MQTT_USER": p.MQTT_USER,
            "MQTT_PASSWORD": masquer_secret(p.MQTT_PASSWORD),
            "MQTT_CERT": p.MQTT_CERT,
            "MQTT_KEEPALIVE": p.MQTT_KEEPALIVE,
            "MQTT_RECONNECT_MIN_DELAY": p.MQTT_RECONNECT_MIN_DELAY,
            "MQTT_RECONNECT_MAX_DELAY": p.MQTT_RECONNECT_MAX_DELAY,
            "MQTT_TOPIC_ANNONCE": p.MQTT_TOPIC_ANNONCE,
            "QAI_TOPIC_PREFIX": p.QAI_TOPIC_PREFIX,
            "QAI_INTERVALLE_STATUS": p.QAI_INTERVALLE_STATUS,
            "QAI_INTERVALLE_ATTENTE": p.QAI_INTERVALLE_ATTENTE,
            "QAI_INTERVALLE_SAUVEGARDE_BASELINE": p.QAI_INTERVALLE_SAUVEGARDE_BASELINE,
            "QAI_ETALONNAGE_DUREE_DEFAUT_S": p.QAI_ETALONNAGE_DUREE_DEFAUT_S,
            "QAI_ETALONNAGE_INTERVALLE_LECTURE": p.QAI_ETALONNAGE_INTERVALLE_LECTURE,
            "QAI_ETALONNAGE_INTERVALLE_SAUVEGARDE": p.QAI_ETALONNAGE_INTERVALLE_SAUVEGARDE
        }
    )


def tester_verifications_fichiers() -> None:
    """
    @brief Teste verifier_certificat_tls() et verifier_fichiers_obligatoires().
    """

    afficher_titre("Vérifications fichiers obligatoires")

    try:
        afficher_appel("configuration.verifier_certificat_tls()")
        retour = configuration.verifier_certificat_tls()
        afficher_appel("résultat verifier_certificat_tls", {"retour": retour})
    except Exception as erreur:
        print(f"[ERREUR] verifier_certificat_tls : {erreur}")

    try:
        afficher_appel("configuration.verifier_fichiers_obligatoires()")
        retour = configuration.verifier_fichiers_obligatoires()
        afficher_appel("résultat verifier_fichiers_obligatoires", {"retour": retour})
    except Exception as erreur:
        print(f"[ERREUR] verifier_fichiers_obligatoires : {erreur}")


def tester_chargement_json() -> None:
    """
    @brief Teste charger_json() sur les fichiers JSON du projet.
    """

    afficher_titre("Chargement JSON")

    fichiers = [
        configuration.FICHIER_CONFIG,
        configuration.FICHIER_LEDS,
        configuration.FICHIER_BASELINE,
        configuration.FICHIER_ETAT_ETALONNAGE
    ]

    for fichier in fichiers:
        try:
            afficher_appel("configuration.charger_json(chemin_fichier)", {"chemin_fichier": fichier})
            donnees = configuration.charger_json(fichier)
            afficher_appel("résultat charger_json", {"type": type(donnees).__name__, "contenu": json.dumps(donnees, ensure_ascii=False)})

        except Exception as erreur:
            print(f"[ERREUR] charger_json({fichier}) : {erreur}")


def tester_config_boitier() -> None:
    """
    @brief Teste charger_config_boitier() et valider_config_boitier().
    """

    afficher_titre("Configuration boîtier")

    try:
        afficher_appel("configuration.charger_config_boitier()")
        config = configuration.charger_config_boitier()
        afficher_appel("résultat charger_config_boitier", {"retour": json.dumps(config, ensure_ascii=False)})

        afficher_appel("configuration.valider_config_boitier(config)", {"config": config})
        retour = configuration.valider_config_boitier(config)
        afficher_appel("résultat valider_config_boitier", {"retour": retour})

    except Exception as erreur:
        print(f"[ERREUR] Configuration boîtier : {erreur}")


def tester_config_leds() -> None:
    """
    @brief Teste charger_config_leds() et valider_config_leds().
    """

    afficher_titre("Configuration LEDs")

    try:
        afficher_appel("configuration.charger_config_leds()")
        config_leds = configuration.charger_config_leds()
        afficher_appel("résultat charger_config_leds", {"retour": json.dumps(config_leds, ensure_ascii=False)})

        afficher_appel("configuration.valider_config_leds(config_leds)", {"config_leds": config_leds})
        retour = configuration.valider_config_leds(config_leds)
        afficher_appel("résultat valider_config_leds", {"retour": retour})

    except Exception as erreur:
        print(f"[ERREUR] Configuration LEDs : {erreur}")


def tester_validations_invalides() -> None:
    """
    @brief Teste quelques configurations invalides sans modifier les fichiers.
    """

    afficher_titre("Tests de validations invalides")

    configs_invalides = [
        {},
        {"campagne_id": 1, "active": "true", "frequence_echantillonnage": 10, "seuil_bas_co2": 800, "seuil_haut_co2": 1200},
        {"campagne_id": 1, "active": True, "frequence_echantillonnage": 0, "seuil_bas_co2": 800, "seuil_haut_co2": 1200},
        {"campagne_id": 1, "active": True, "frequence_echantillonnage": 10, "seuil_bas_co2": 1200, "seuil_haut_co2": 800}
    ]

    for config in configs_invalides:
        try:
            afficher_appel("configuration.valider_config_boitier(config_invalide)", {"config": config})
            configuration.valider_config_boitier(config)
            print("[ERREUR] Une configuration invalide a été acceptée.")
        except Exception as erreur:
            print(f"[OK] Erreur attendue : {erreur}")

    leds_invalides = [
        {},
        {"pinLedVerte": 17, "pinLedOrange": 17, "pinLedRouge": 22},
        {"pinLedVerte": 17, "pinLedOrange": "abc", "pinLedRouge": 22},
        {"pinLedVerte": 17, "pinLedOrange": 27, "pinLedRouge": 0}
    ]

    for config_leds in leds_invalides:
        try:
            afficher_appel("configuration.valider_config_leds(config_leds_invalide)", {"config_leds": config_leds})
            configuration.valider_config_leds(config_leds)
            print("[ERREUR] Une configuration LED invalide a été acceptée.")
        except Exception as erreur:
            print(f"[OK] Erreur attendue : {erreur}")


def tester_sauvegarde_config_boitier() -> None:
    """
    @brief Teste sauvegarder_config_boitier() avec sauvegarde de sécurité.

    @details
    Le test réécrit exactement la configuration actuelle puis restaure le fichier
    original depuis une copie .testbak. Il ne change donc pas la configuration du
    boîtier.
    """

    afficher_titre("Sauvegarde contrôlée config_boitier.json")

    fichier = configuration.FICHIER_CONFIG
    sauvegarde = fichier.with_suffix(fichier.suffix + ".testbak")

    try:
        afficher_appel("copie de sécurité", {"source": fichier, "destination": sauvegarde})
        shutil.copy2(fichier, sauvegarde)

        config = configuration.charger_config_boitier()

        afficher_appel("configuration.sauvegarder_config_boitier(config)", {"config": config})
        retour = configuration.sauvegarder_config_boitier(config)
        afficher_appel("résultat sauvegarder_config_boitier", {"retour": retour})

    except Exception as erreur:
        print(f"[ERREUR] Sauvegarde contrôlée : {erreur}")

    finally:
        if sauvegarde.exists():
            afficher_appel("restauration config_boitier.json", {"source": sauvegarde, "destination": fichier})
            shutil.copy2(sauvegarde, fichier)
            sauvegarde.unlink()


def main() -> None:
    """
    @brief Lance tous les tests réels du module configuration.
    """

    afficher_titre("Démarrage test configuration.py")

    print(f"[CONFIG] Répertoire projet : {REPERTOIRE_PROJET}")
    print(f"[CONFIG] Répertoire services : {REPERTOIRE_SERVICES}")

    afficher_chemins_configuration()
    tester_presence_fichiers()
    tester_variables_env()
    tester_variables_env_int()
    afficher_parametres()
    tester_verifications_fichiers()
    tester_chargement_json()
    tester_config_boitier()
    tester_config_leds()
    tester_validations_invalides()
    tester_sauvegarde_config_boitier()

    print()
    print("[FIN] Test configuration.py terminé.")


if __name__ == "__main__":
    main()