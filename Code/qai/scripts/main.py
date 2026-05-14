#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file main.py
@brief Programme principal du boîtier QAI.

@details
Ce script pilote le boîtier de mesure de qualité de l'air intérieur.

Fonctions principales :
- vérification stricte du fichier .env ;
- vérification des fichiers de configuration obligatoires ;
- validation de la configuration locale du boîtier ;
- initialisation du réseau ;
- initialisation des LEDs ;
- initialisation du capteur SGP30 ;
- connexion MQTT TLS avec réessais ;
- reconnexion MQTT automatique ;
- réception des configurations MQTT ;
- validation des configurations MQTT reçues ;
- réception des commandes START / STOP / ETALONNAGE / RESET_BASELINE ;
- publication des mesures CO2 / TVOC avec contrôle de publication ;
- publication périodique du status du boîtier ;
- publication de la dernière erreur connue dans le status MQTT ;
- gestion non bloquante de l'étalonnage ;
- détection d'un étalonnage interrompu après coupure ;
- sauvegarde périodique de la baseline SGP30 ;
- protection globale de la boucle principale contre les erreurs non prévues.

Architecture retenue :
- le boîtier reste connecté en permanence au broker MQTT ;
- les mesures sont activées uniquement via START ;
- l'étalonnage fonctionne dans un thread séparé ;
- le heartbeat MQTT reste actif pendant l'étalonnage ;
- un fichier etat_etalonnage.json permet de détecter une interruption ;
- le broker MQTT est reconnecté automatiquement par paho-mqtt ;
- les erreurs non critiques ne doivent pas arrêter le service.

@note
Les paramètres techniques sont chargés depuis :
/opt/qai/scripts/config/.env
"""

import json
import os
import socket
import sys
import threading
import time
from datetime import datetime
from pathlib import Path

import paho.mqtt.client as mqtt
from dotenv import load_dotenv


# ============================================================================
# Chemins projet
# ============================================================================

REPERTOIRE_SCRIPT = Path(__file__).resolve().parent
REPERTOIRE_MODULES = REPERTOIRE_SCRIPT / "modules"

sys.path.insert(0, str(REPERTOIRE_MODULES))

from carteReseau import CarteReseau  # noqa: E402
from capteurSGP30 import CapteurSGP30  # noqa: E402
from afficheurLED import AfficheurLED  # noqa: E402


# ============================================================================
# Fichiers configuration
# ============================================================================

FICHIER_ENV = REPERTOIRE_SCRIPT / "config" / ".env"
FICHIER_CONFIG = REPERTOIRE_SCRIPT / "config" / "config_boitier.json"
FICHIER_LEDS = REPERTOIRE_SCRIPT / "config" / "leds_config.json"
FICHIER_BASELINE = REPERTOIRE_SCRIPT / "config" / "sgp30_baseline.json"
FICHIER_ETAT_ETALONNAGE = (
    REPERTOIRE_SCRIPT / "config" / "etat_etalonnage.json"
)

if not FICHIER_ENV.exists():
    raise RuntimeError(f"Fichier .env introuvable : {FICHIER_ENV}")

load_dotenv(FICHIER_ENV)


# ============================================================================
# Fonctions de lecture et validation du .env
# ============================================================================

def lire_variable_env(nom: str) -> str:
    """
    @brief Lit une variable obligatoire du fichier .env.

    @details
    Le programme s'arrête volontairement si une variable obligatoire est
    absente ou vide. Cela évite les erreurs silencieuses au démarrage.

    @param nom Nom de la variable attendue.
    @return Valeur de la variable.
    @raise RuntimeError Si la variable est absente ou vide.
    """

    valeur = os.getenv(nom)

    if valeur is None or valeur.strip() == "":
        raise RuntimeError(f"Variable .env absente ou vide : {nom}")

    return valeur.strip()


def lire_variable_env_int(nom: str, minimum: int | None = None) -> int:
    """
    @brief Lit une variable entière obligatoire du fichier .env.

    @param nom Nom de la variable attendue.
    @param minimum Valeur minimale acceptée, ou None si pas de minimum.
    @return Valeur entière lue.
    @raise RuntimeError Si la variable est absente, vide ou invalide.
    """

    valeur = lire_variable_env(nom)

    try:
        entier = int(valeur)
    except ValueError as erreur:
        raise RuntimeError(
            f"Variable .env non entière : {nom}={valeur}"
        ) from erreur

    if minimum is not None and entier < minimum:
        raise RuntimeError(
            f"Variable .env trop petite : {nom}={entier}, "
            f"minimum={minimum}"
        )

    return entier


# ============================================================================
# Paramètres MQTT
# ============================================================================

MQTT_BROKER = lire_variable_env("MQTT_BROKER")
MQTT_PORT = lire_variable_env_int("MQTT_PORT", 1)
MQTT_USER = lire_variable_env("MQTT_USER")
MQTT_PASSWORD = lire_variable_env("MQTT_PASSWORD")
MQTT_CERT = lire_variable_env("MQTT_CERT")

MQTT_KEEPALIVE = lire_variable_env_int("MQTT_KEEPALIVE", 10)
MQTT_RECONNECT_MIN_DELAY = lire_variable_env_int(
    "MQTT_RECONNECT_MIN_DELAY",
    1
)
MQTT_RECONNECT_MAX_DELAY = lire_variable_env_int(
    "MQTT_RECONNECT_MAX_DELAY",
    MQTT_RECONNECT_MIN_DELAY
)

MQTT_TOPIC_ANNONCE = lire_variable_env("MQTT_TOPIC_ANNONCE")
QAI_TOPIC_PREFIX = lire_variable_env("QAI_TOPIC_PREFIX")


# ============================================================================
# Paramètres fonctionnement
# ============================================================================

QAI_INTERVALLE_STATUS = lire_variable_env_int("QAI_INTERVALLE_STATUS", 1)
QAI_INTERVALLE_ATTENTE = lire_variable_env_int("QAI_INTERVALLE_ATTENTE", 1)
QAI_INTERVALLE_SAUVEGARDE_BASELINE = lire_variable_env_int(
    "QAI_INTERVALLE_SAUVEGARDE_BASELINE",
    60
)


# ============================================================================
# Paramètres étalonnage
# ============================================================================

QAI_ETALONNAGE_DUREE_DEFAUT_S = lire_variable_env_int(
    "QAI_ETALONNAGE_DUREE_DEFAUT_S",
    60
)

QAI_ETALONNAGE_INTERVALLE_LECTURE = lire_variable_env_int(
    "QAI_ETALONNAGE_INTERVALLE_LECTURE",
    1
)

QAI_ETALONNAGE_INTERVALLE_SAUVEGARDE = lire_variable_env_int(
    "QAI_ETALONNAGE_INTERVALLE_SAUVEGARDE",
    1
)


# ============================================================================
# État global du boîtier
# ============================================================================

MESURE_ACTIVE = False
ETALONNAGE_EN_COURS = False
MQTT_CONNECTE = False

ETAT_ETALONNAGE_DETAIL = "aucun"
DERNIERE_ERREUR = None

PROGRESSION_ETALONNAGE = 0
TEMPS_RESTANT_ETALONNAGE_S = 0

LOCK_ETAT = threading.Lock()


# ============================================================================
# Fonctions erreurs
# ============================================================================

def memoriser_erreur(message: str) -> None:
    """
    @brief Mémorise et affiche la dernière erreur connue du boîtier.

    @details
    La dernière erreur est intégrée au status MQTT pour permettre à la VM de
    supervision de connaître le dernier problème local rencontré.

    @param message Message d'erreur à mémoriser.
    """

    global DERNIERE_ERREUR

    DERNIERE_ERREUR = {
        "date": datetime.now().isoformat(timespec="seconds"),
        "message": message
    }

    print(f"[ERREUR] {message}")


def verifier_fichiers_obligatoires() -> None:
    """
    @brief Vérifie l'existence des fichiers obligatoires.

    @details
    Cette vérification est réalisée au démarrage avant l'initialisation du
    matériel et de MQTT.

    @raise RuntimeError Si un fichier obligatoire est absent.
    """

    fichiers = [
        FICHIER_ENV,
        FICHIER_CONFIG,
        FICHIER_LEDS,
        Path(MQTT_CERT)
    ]

    for fichier in fichiers:
        if not fichier.exists():
            raise RuntimeError(f"Fichier obligatoire introuvable : {fichier}")


# ============================================================================
# Fonctions configuration
# ============================================================================

def valider_config_boitier(config_boitier: dict) -> None:
    """
    @brief Vérifie la cohérence d'une configuration boîtier.

    @details
    Cette fonction est utilisée au démarrage pour la configuration locale et à
    la réception d'une nouvelle configuration MQTT.

    @param config_boitier Configuration à valider.
    @raise ValueError Si la configuration est incomplète ou incohérente.
    """

    cles_obligatoires = [
        "campagne_id",
        "active",
        "frequence_echantillonnage",
        "seuil_bas_co2",
        "seuil_haut_co2"
    ]

    for cle in cles_obligatoires:
        if cle not in config_boitier:
            raise ValueError(f"Clé absente : {cle}")

    frequence = int(config_boitier["frequence_echantillonnage"])
    seuil_bas = int(config_boitier["seuil_bas_co2"])
    seuil_haut = int(config_boitier["seuil_haut_co2"])

    if frequence <= 0:
        raise ValueError("frequence_echantillonnage doit être > 0")

    if seuil_bas >= seuil_haut:
        raise ValueError("seuil_bas_co2 doit être inférieur à seuil_haut_co2")

    if not isinstance(config_boitier["active"], bool):
        raise ValueError("active doit être un booléen true/false")


def charger_config_boitier() -> dict:
    """
    @brief Charge et valide la configuration locale du boîtier.

    @return Dictionnaire contenant la configuration validée.
    @raise ValueError Si la configuration est invalide.
    @raise OSError Si le fichier est inaccessible.
    @raise json.JSONDecodeError Si le JSON est invalide.
    """

    with open(FICHIER_CONFIG, "r", encoding="utf-8") as fichier:
        config_lue = json.load(fichier)

    valider_config_boitier(config_lue)

    return config_lue


def sauvegarder_config_boitier(nouvelle_config: dict) -> None:
    """
    @brief Sauvegarde la configuration locale du boîtier.

    @param nouvelle_config Configuration validée à enregistrer.
    """

    with open(FICHIER_CONFIG, "w", encoding="utf-8") as fichier:
        json.dump(
            nouvelle_config,
            fichier,
            indent=4,
            ensure_ascii=False
        )


def charger_config_leds() -> dict:
    """
    @brief Charge la configuration des LEDs.

    @return Dictionnaire contenant la configuration LEDs.
    @raise ValueError Si une clé LED obligatoire est absente.
    """

    with open(FICHIER_LEDS, "r", encoding="utf-8") as fichier:
        config_leds_lue = json.load(fichier)

    for cle in ["pinLedVerte", "pinLedOrange", "pinLedRouge"]:
        if cle not in config_leds_lue:
            raise ValueError(f"Clé LED absente : {cle}")

    return config_leds_lue


# ============================================================================
# Fonctions état
# ============================================================================

def format_hms(secondes: int) -> str:
    """
    @brief Convertit un temps en secondes vers HH:MM:SS.

    @param secondes Temps en secondes.
    @return Temps formaté.
    """

    secondes = max(0, int(secondes))

    heures = secondes // 3600
    minutes = (secondes % 3600) // 60
    reste = secondes % 60

    return f"{heures:02d}:{minutes:02d}:{reste:02d}"


def get_status_mesure_sans_lock() -> str:
    """
    @brief Retourne le status métier courant.

    @return État métier courant : etalonnage, start ou stop.
    """

    if ETALONNAGE_EN_COURS:
        return "etalonnage"

    if MESURE_ACTIVE:
        return "start"

    return "stop"


def snapshot_etat() -> dict:
    """
    @brief Retourne une copie thread-safe de l'état global.

    @return Dictionnaire état.
    """

    with LOCK_ETAT:
        return {
            "mesure_active": MESURE_ACTIVE,
            "etalonnage_en_cours": ETALONNAGE_EN_COURS,
            "mqtt_connecte": MQTT_CONNECTE,
            "etat_etalonnage_detail": ETAT_ETALONNAGE_DETAIL,
            "progression_etalonnage": PROGRESSION_ETALONNAGE,
            "temps_restant_etalonnage_s": TEMPS_RESTANT_ETALONNAGE_S,
            "status_mesure": get_status_mesure_sans_lock(),
            "derniere_erreur": DERNIERE_ERREUR
        }


# ============================================================================
# État persistant d'étalonnage
# ============================================================================

def charger_etat_etalonnage() -> dict:
    """
    @brief Charge l'état persistant du processus d'étalonnage.

    @return Dictionnaire décrivant l'état d'étalonnage.

    @details
    Si le fichier n'existe pas, un état par défaut est retourné.
    Si le fichier est illisible, le boîtier continue à fonctionner.
    """

    if not FICHIER_ETAT_ETALONNAGE.exists():
        return {
            "en_cours": False,
            "date_debut": None,
            "date_fin": None,
            "duree_s": None,
            "resultat": "aucun"
        }

    try:
        with open(
            FICHIER_ETAT_ETALONNAGE,
            "r",
            encoding="utf-8"
        ) as fichier:
            return json.load(fichier)

    except Exception as erreur:
        memoriser_erreur(f"Erreur lecture état étalonnage : {erreur}")

        return {
            "en_cours": False,
            "date_debut": None,
            "date_fin": None,
            "duree_s": None,
            "resultat": "erreur_lecture"
        }


def sauvegarder_etat_etalonnage(etat: dict) -> None:
    """
    @brief Sauvegarde l'état persistant du processus d'étalonnage.

    @param etat Dictionnaire à écrire dans etat_etalonnage.json.
    """

    FICHIER_ETAT_ETALONNAGE.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    with open(
        FICHIER_ETAT_ETALONNAGE,
        "w",
        encoding="utf-8"
    ) as fichier:
        json.dump(
            etat,
            fichier,
            indent=4,
            ensure_ascii=False
        )


def marquer_etalonnage_demarre(duree_s: int) -> None:
    """
    @brief Marque un étalonnage comme démarré.

    @param duree_s Durée prévue de l'étalonnage en secondes.
    """

    sauvegarder_etat_etalonnage(
        {
            "en_cours": True,
            "date_debut": datetime.now().isoformat(timespec="seconds"),
            "date_fin": None,
            "duree_s": duree_s,
            "resultat": "en_cours"
        }
    )


def marquer_etalonnage_termine(resultat: str) -> None:
    """
    @brief Marque un étalonnage comme terminé.

    @param resultat Résultat final : succes, erreur ou interrompu.
    """

    etat = charger_etat_etalonnage()

    sauvegarder_etat_etalonnage(
        {
            "en_cours": False,
            "date_debut": etat.get("date_debut"),
            "date_fin": datetime.now().isoformat(timespec="seconds"),
            "duree_s": etat.get("duree_s"),
            "resultat": resultat
        }
    )


def detecter_etalonnage_interrompu() -> None:
    """
    @brief Détecte un étalonnage interrompu au démarrage.

    @details
    Si le fichier etat_etalonnage.json indique qu'un étalonnage était en cours
    lors du dernier arrêt, alors cet étalonnage est considéré comme invalide.
    """

    global ETAT_ETALONNAGE_DETAIL
    global PROGRESSION_ETALONNAGE
    global TEMPS_RESTANT_ETALONNAGE_S

    etat = charger_etat_etalonnage()

    if etat.get("en_cours") is True:
        print("[ETALONNAGE] Interruption détectée au démarrage.")

        with LOCK_ETAT:
            ETAT_ETALONNAGE_DETAIL = "etalonnage_interrompu"
            PROGRESSION_ETALONNAGE = 0
            TEMPS_RESTANT_ETALONNAGE_S = 0

        marquer_etalonnage_termine("interrompu")


# ============================================================================
# Fonctions MQTT publication
# ============================================================================

def publier_json(
    client_mqtt: mqtt.Client,
    topic: str,
    payload: dict,
    qos: int = 1,
    attendre_ack: bool = True,
    timeout_s: float = 5.0
) -> bool:
    """
    @brief Publie un message JSON MQTT avec contrôle de publication.

    @details
    Cette fonction vérifie que paho-mqtt a bien terminé la publication du
    message. Cela confirme que le message a été remis au client MQTT local et
    traité selon le QoS demandé. Ce n'est pas un accusé applicatif de la VM.

    @param client_mqtt Client MQTT.
    @param topic Topic de publication.
    @param payload Dictionnaire à sérialiser en JSON.
    @param qos Niveau QoS MQTT.
    @param attendre_ack True pour attendre la fin de publication.
    @param timeout_s Durée maximale d'attente de l'acquittement local.
    @return True si la publication est confirmée, False sinon.
    """

    try:
        info = client_mqtt.publish(
            topic,
            json.dumps(payload),
            qos=qos
        )

        if attendre_ack:
            info.wait_for_publish(timeout=timeout_s)

        if not info.is_published():
            memoriser_erreur(f"Publication MQTT non confirmée : {topic}")
            return False

        return True

    except Exception as erreur:
        memoriser_erreur(f"Erreur publication MQTT {topic} : {erreur}")
        return False


def publier_annonce(client_mqtt: mqtt.Client) -> bool:
    """
    @brief Publie l'annonce initiale du boîtier.

    @param client_mqtt Client MQTT connecté.
    @return True si la publication est confirmée, False sinon.
    """

    payload = {
        "mac": mac,
        "mac_topic": mac_topic,
        "hostname": socket.gethostname(),
        "ip": carte.getIP(),
        "status_mesure": snapshot_etat()["status_mesure"]
    }

    ok = publier_json(client_mqtt, MQTT_TOPIC_ANNONCE, payload, qos=1)

    if ok:
        print("[ANNONCE]", json.dumps(payload, ensure_ascii=False))

    return ok


def publier_status(client_mqtt: mqtt.Client) -> bool:
    """
    @brief Publie le status complet du boîtier.

    @param client_mqtt Client MQTT connecté.
    @return True si la publication est confirmée, False sinon.
    """

    etat = snapshot_etat()

    payload = {
        "mac": mac,
        "mac_topic": mac_topic,
        "hostname": socket.gethostname(),
        "ip": carte.getIP(),
        "mqtt_connecte": etat["mqtt_connecte"],
        "status_mesure": etat["status_mesure"],
        "active": etat["mesure_active"],
        "campagne_id": config.get("campagne_id"),
        "baseline_eco2": capteur.getBaselineEco2(),
        "baseline_tvoc": capteur.getBaselineTvoc(),
        "etat_etalonnage_detail": etat["etat_etalonnage_detail"],
        "progression_etalonnage": etat["progression_etalonnage"],
        "temps_restant_etalonnage_s": etat["temps_restant_etalonnage_s"],
        "temps_restant_etalonnage_hms": format_hms(
            etat["temps_restant_etalonnage_s"]
        ),
        "derniere_erreur": etat["derniere_erreur"]
    }

    ok = publier_json(client_mqtt, topic_status, payload, qos=1)

    if ok:
        print("[STATUS]", json.dumps(payload, ensure_ascii=False))

    return ok


def publier_mesure(
    client_mqtt: mqtt.Client,
    co2: int,
    tvoc: int
) -> bool:
    """
    @brief Publie une mesure CO2 / TVOC avec contrôle de publication.

    @param client_mqtt Client MQTT connecté.
    @param co2 Valeur CO2 en ppm.
    @param tvoc Valeur TVOC en ppb.
    @return True si la publication est confirmée, False sinon.
    """

    payload = {
        "mac": mac,
        "campagne_id": config.get("campagne_id"),
        "co2": co2,
        "tvoc": tvoc
    }

    ok = publier_json(client_mqtt, topic_mesures, payload, qos=1)

    if ok:
        print("[MESURE]", json.dumps(payload, ensure_ascii=False))
    else:
        memoriser_erreur("Mesure lue mais publication MQTT non confirmée")

    return ok


# ============================================================================
# Gestion baseline
# ============================================================================

def sauvegarder_baseline_periodique() -> None:
    """
    @brief Sauvegarde périodiquement la baseline SGP30.
    """

    etat = snapshot_etat()

    if etat["etalonnage_en_cours"]:
        return

    if capteur.sauvegarder_baseline():
        print("[BASELINE] Baseline sauvegardée.")
    else:
        memoriser_erreur("Sauvegarde baseline impossible")


def reset_baseline(client_mqtt: mqtt.Client) -> None:
    """
    @brief Supprime la baseline locale.

    @param client_mqtt Client MQTT connecté.
    """

    global MESURE_ACTIVE
    global ETAT_ETALONNAGE_DETAIL
    global PROGRESSION_ETALONNAGE
    global TEMPS_RESTANT_ETALONNAGE_S

    with LOCK_ETAT:
        MESURE_ACTIVE = False
        ETAT_ETALONNAGE_DETAIL = "baseline_reset"
        PROGRESSION_ETALONNAGE = 0
        TEMPS_RESTANT_ETALONNAGE_S = 0

    try:
        if FICHIER_BASELINE.exists():
            FICHIER_BASELINE.unlink()

        capteur.charger_baseline()

    except Exception as erreur:
        memoriser_erreur(f"Erreur reset baseline : {erreur}")

        with LOCK_ETAT:
            ETAT_ETALONNAGE_DETAIL = "erreur_reset_baseline"

    publier_status(client_mqtt)


# ============================================================================
# Gestion étalonnage
# ============================================================================

def maj_progression_etalonnage(
    progression: int,
    temps_restant: int,
    eco2: int,
    tvoc: int,
    baseline_eco2,
    baseline_tvoc
) -> None:
    """
    @brief Met à jour la progression de l'étalonnage.

    @param progression Pourcentage de progression.
    @param temps_restant Temps restant en secondes.
    @param eco2 Dernière valeur eCO2.
    @param tvoc Dernière valeur TVOC.
    @param baseline_eco2 Baseline eCO2.
    @param baseline_tvoc Baseline TVOC.
    """

    global PROGRESSION_ETALONNAGE
    global TEMPS_RESTANT_ETALONNAGE_S

    with LOCK_ETAT:
        PROGRESSION_ETALONNAGE = progression
        TEMPS_RESTANT_ETALONNAGE_S = temps_restant

    publier_status(client)


def thread_etalonnage(
    client_mqtt: mqtt.Client,
    duree_s: int
) -> None:
    """
    @brief Exécute l'étalonnage dans un thread séparé.

    @param client_mqtt Client MQTT connecté.
    @param duree_s Durée de l'étalonnage en secondes.
    """

    global MESURE_ACTIVE
    global ETALONNAGE_EN_COURS
    global ETAT_ETALONNAGE_DETAIL
    global PROGRESSION_ETALONNAGE
    global TEMPS_RESTANT_ETALONNAGE_S

    with LOCK_ETAT:
        MESURE_ACTIVE = False
        ETALONNAGE_EN_COURS = True
        ETAT_ETALONNAGE_DETAIL = "etalonnage_en_cours"
        PROGRESSION_ETALONNAGE = 0
        TEMPS_RESTANT_ETALONNAGE_S = duree_s

    publier_status(client_mqtt)

    print(f"[ETALONNAGE] Début {duree_s} seconde(s).")

    try:
        resultat = capteur.etalonner(
            duree_heures=duree_s / 3600,
            intervalle_lecture=QAI_ETALONNAGE_INTERVALLE_LECTURE,
            intervalle_sauvegarde=QAI_ETALONNAGE_INTERVALLE_SAUVEGARDE,
            callback_progression=maj_progression_etalonnage
        )

    except Exception as erreur:
        memoriser_erreur(f"Erreur étalonnage : {erreur}")
        resultat = False

    with LOCK_ETAT:
        ETALONNAGE_EN_COURS = False
        TEMPS_RESTANT_ETALONNAGE_S = 0

        if resultat:
            ETAT_ETALONNAGE_DETAIL = "etalonnage_termine"
            PROGRESSION_ETALONNAGE = 100
            resultat_persistant = "succes"
        else:
            ETAT_ETALONNAGE_DETAIL = "etalonnage_erreur"
            resultat_persistant = "erreur"

    marquer_etalonnage_termine(resultat_persistant)

    publier_status(client_mqtt)


def lancer_etalonnage(
    client_mqtt: mqtt.Client,
    duree_s: int
) -> None:
    """
    @brief Lance un thread d'étalonnage.

    @param client_mqtt Client MQTT connecté.
    @param duree_s Durée de l'étalonnage en secondes.
    """

    global MESURE_ACTIVE
    global ETALONNAGE_EN_COURS
    global ETAT_ETALONNAGE_DETAIL
    global PROGRESSION_ETALONNAGE
    global TEMPS_RESTANT_ETALONNAGE_S

    if duree_s <= 0:
        memoriser_erreur("Durée d'étalonnage invalide")
        return

    with LOCK_ETAT:
        if ETALONNAGE_EN_COURS:
            print("[ETALONNAGE] Déjà en cours.")
            return

        MESURE_ACTIVE = False
        ETALONNAGE_EN_COURS = True
        ETAT_ETALONNAGE_DETAIL = "demande"
        PROGRESSION_ETALONNAGE = 0
        TEMPS_RESTANT_ETALONNAGE_S = duree_s

    marquer_etalonnage_demarre(duree_s)

    publier_status(client_mqtt)

    thread = threading.Thread(
        target=thread_etalonnage,
        args=(client_mqtt, duree_s),
        daemon=True
    )

    thread.start()


# ============================================================================
# MQTT réception
# ============================================================================

def traiter_configuration(donnees: dict) -> None:
    """
    @brief Applique une configuration MQTT après validation.

    @param donnees Configuration reçue.
    """

    global config
    global ETAT_ETALONNAGE_DETAIL

    try:
        valider_config_boitier(donnees)

    except Exception as erreur:
        memoriser_erreur(f"Configuration MQTT refusée : {erreur}")

        with LOCK_ETAT:
            ETAT_ETALONNAGE_DETAIL = "erreur_config"

        publier_status(client)
        return

    try:
        sauvegarder_config_boitier(donnees)
        config = donnees
        print("[CONFIG] Configuration appliquée.")
        publier_status(client)

    except Exception as erreur:
        memoriser_erreur(f"Erreur sauvegarde configuration : {erreur}")
        publier_status(client)


def traiter_commande(
    client_mqtt: mqtt.Client,
    donnees: dict
) -> None:
    """
    @brief Traite une commande MQTT.

    @param client_mqtt Client MQTT connecté.
    @param donnees Payload JSON reçu.
    """

    global MESURE_ACTIVE
    global ETAT_ETALONNAGE_DETAIL

    commande = donnees.get("commande")

    if not commande:
        memoriser_erreur("Commande MQTT sans champ commande")
        return

    commande = str(commande).upper()

    if commande == "START":
        with LOCK_ETAT:
            if ETALONNAGE_EN_COURS:
                ETAT_ETALONNAGE_DETAIL = "etalonnage_en_cours"
            else:
                MESURE_ACTIVE = True
                ETAT_ETALONNAGE_DETAIL = "aucun"

        publier_status(client_mqtt)

    elif commande == "STOP":
        with LOCK_ETAT:
            MESURE_ACTIVE = False

        publier_status(client_mqtt)

    elif commande == "ETALONNAGE":
        duree_s = donnees.get("duree_s")

        if duree_s is None:
            duree_s = QAI_ETALONNAGE_DUREE_DEFAUT_S

        try:
            duree_s = int(duree_s)
        except ValueError:
            memoriser_erreur("Durée étalonnage MQTT invalide")
            publier_status(client_mqtt)
            return

        lancer_etalonnage(
            client_mqtt,
            duree_s
        )

    elif commande == "RESET_BASELINE":
        reset_baseline(client_mqtt)

    else:
        memoriser_erreur(f"Commande inconnue : {commande}")
        publier_status(client_mqtt)


def on_message(client_mqtt, userdata, msg) -> None:
    """
    @brief Callback réception MQTT.

    @param client_mqtt Client MQTT connecté.
    @param userdata Données utilisateur.
    @param msg Message MQTT reçu.
    """

    try:
        payload = msg.payload.decode("utf-8")
        donnees = json.loads(payload)

        print(f"[MQTT] Message : {msg.topic}")

        if msg.topic == topic_config:
            traiter_configuration(donnees)

        elif msg.topic == topic_commande:
            traiter_commande(
                client_mqtt,
                donnees
            )

    except json.JSONDecodeError as erreur:
        memoriser_erreur(f"Message MQTT JSON invalide : {erreur}")

    except Exception as erreur:
        memoriser_erreur(f"Erreur traitement MQTT : {erreur}")


def on_connect(client_mqtt, userdata, flags, reason_code, properties=None):
    """
    @brief Callback connexion MQTT.

    @details
    Cette fonction est appelée lors de la connexion initiale et lors des
    reconnexions automatiques. Elle réabonne le boîtier à ses topics et publie
    son annonce ainsi que son status.

    @param client_mqtt Client MQTT.
    @param userdata Données utilisateur.
    @param flags Drapeaux MQTT.
    @param reason_code Code de retour de connexion.
    @param properties Propriétés MQTT optionnelles.
    """

    global MQTT_CONNECTE

    if reason_code == 0:
        with LOCK_ETAT:
            MQTT_CONNECTE = True

        print("[MQTT] Connecté")

        client_mqtt.subscribe(topic_config)
        client_mqtt.subscribe(topic_commande)

        publier_annonce(client_mqtt)
        publier_status(client_mqtt)

    else:
        with LOCK_ETAT:
            MQTT_CONNECTE = False

        memoriser_erreur(f"Connexion MQTT refusée : {reason_code}")


def on_disconnect(
    client_mqtt,
    userdata,
    disconnect_flags,
    reason_code,
    properties=None
):
    """
    @brief Callback déconnexion MQTT.

    @param client_mqtt Client MQTT.
    @param userdata Données utilisateur.
    @param disconnect_flags Drapeaux de déconnexion.
    @param reason_code Code de déconnexion.
    @param properties Propriétés MQTT optionnelles.
    """

    global MQTT_CONNECTE

    with LOCK_ETAT:
        MQTT_CONNECTE = False

    print(f"[MQTT] Déconnexion : {reason_code}")


# ============================================================================
# Initialisation MQTT
# ============================================================================

def connecter_mqtt_avec_reessai(client_mqtt: mqtt.Client) -> None:
    """
    @brief Connecte le client MQTT avec réessais.

    @details
    Si le broker MQTT est indisponible au démarrage, le boîtier ne s'arrête
    pas. Il retente la connexion toutes les MQTT_RECONNECT_MIN_DELAY secondes.

    @param client_mqtt Client MQTT configuré.
    """

    while True:
        try:
            client_mqtt.connect(
                MQTT_BROKER,
                MQTT_PORT,
                MQTT_KEEPALIVE
            )

            print("[MQTT] Connexion initiale demandée")
            return

        except Exception as erreur:
            memoriser_erreur(f"Connexion MQTT impossible : {erreur}")
            time.sleep(MQTT_RECONNECT_MIN_DELAY)


# ============================================================================
# Boucle principale
# ============================================================================

def executer_cycle_mesure() -> None:
    """
    @brief Exécute un cycle de fonctionnement du boîtier.

    @details
    Le cycle comprend :
    - publication périodique du status ;
    - sauvegarde périodique de la baseline ;
    - vérification de l'état courant ;
    - lecture du capteur si les mesures sont actives ;
    - affichage LED ;
    - publication MQTT de la mesure.
    """

    global dernier_status
    global derniere_sauvegarde_baseline

    maintenant = time.time()

    if maintenant - dernier_status >= QAI_INTERVALLE_STATUS:
        publier_status(client)
        dernier_status = maintenant

    if (
        maintenant - derniere_sauvegarde_baseline
        >= QAI_INTERVALLE_SAUVEGARDE_BASELINE
    ):
        sauvegarder_baseline_periodique()
        derniere_sauvegarde_baseline = maintenant

    etat = snapshot_etat()

    if etat["etalonnage_en_cours"]:
        afficheur.afficherCode("APPAIRAGE")
        time.sleep(QAI_INTERVALLE_ATTENTE)
        return

    if not etat["mesure_active"]:
        afficheur.afficherCode("APPAIRAGE")
        time.sleep(QAI_INTERVALLE_ATTENTE)
        return

    if not config.get("active", False):
        afficheur.afficherCode("APPAIRAGE")
        time.sleep(QAI_INTERVALLE_ATTENTE)
        return

    lecture_ok = capteur.lire_mesure()

    if not lecture_ok:
        memoriser_erreur("Lecture capteur SGP30 impossible")
        afficheur.afficherCode("CAPTEUR_ERR")
        time.sleep(QAI_INTERVALLE_ATTENTE)
        return

    co2 = capteur.getCO2()
    tvoc = capteur.getTVOC()

    print(f"CO2={co2} ppm | TVOC={tvoc} ppb")

    afficheur.afficherEtatCO2(
        co2,
        config["seuil_bas_co2"],
        config["seuil_haut_co2"]
    )

    publier_mesure(
        client,
        co2,
        tvoc
    )

    time.sleep(
        int(config["frequence_echantillonnage"])
    )


# ============================================================================
# Initialisation application
# ============================================================================

try:
    verifier_fichiers_obligatoires()

    config = charger_config_boitier()
    config_leds = charger_config_leds()

    print("Initialisation réseau...")

    carte = CarteReseau()

    mac = carte.getMac().upper()
    mac_topic = mac.replace(":", "-")

    print("MAC :", mac)
    print("IP :", carte.getIP())

    print("Initialisation LEDs...")

    afficheur = AfficheurLED(
        config_leds["pinLedVerte"],
        config_leds["pinLedOrange"],
        config_leds["pinLedRouge"]
    )

    afficheur.afficherCode("INIT")

    print("Initialisation capteur...")

    capteur = CapteurSGP30()

    if not capteur.estActif():
        print("[ERREUR] Capteur SGP30 absent")
        afficheur.afficherCode("CAPTEUR_ERR")
        sys.exit(1)

except Exception as erreur_initialisation:
    print(f"[ERREUR CRITIQUE] Initialisation impossible : {erreur_initialisation}")
    sys.exit(1)


# ============================================================================
# Topics MQTT
# ============================================================================

topic_config = f"{QAI_TOPIC_PREFIX}/boitiers/{mac_topic}/config"
topic_commande = f"{QAI_TOPIC_PREFIX}/boitiers/{mac_topic}/cmd"
topic_status = f"{QAI_TOPIC_PREFIX}/boitiers/{mac_topic}/status"
topic_mesures = f"{QAI_TOPIC_PREFIX}/mesures/{mac}"


# ============================================================================
# Connexion MQTT
# ============================================================================

print("Connexion MQTT...")

client = mqtt.Client(
    callback_api_version=mqtt.CallbackAPIVersion.VERSION2,
    client_id=f"qai-{mac_topic}",
    protocol=mqtt.MQTTv311
)

client.username_pw_set(
    MQTT_USER,
    MQTT_PASSWORD
)

client.tls_set(
    ca_certs=MQTT_CERT
)

client.on_connect = on_connect
client.on_message = on_message
client.on_disconnect = on_disconnect

client.reconnect_delay_set(
    min_delay=MQTT_RECONNECT_MIN_DELAY,
    max_delay=MQTT_RECONNECT_MAX_DELAY
)

connecter_mqtt_avec_reessai(client)

client.loop_start()

print("MQTT initialisé")
print("Broker :", MQTT_BROKER)
print("Certificat :", MQTT_CERT)

detecter_etalonnage_interrompu()


# ============================================================================
# Variables boucle principale
# ============================================================================

dernier_status = 0
derniere_sauvegarde_baseline = time.time()


# ============================================================================
# Boucle principale
# ============================================================================

while True:
    try:
        executer_cycle_mesure()

    except Exception as erreur:
        memoriser_erreur(f"Erreur non bloquante boucle principale : {erreur}")

        try:
            afficheur.afficherCode("CAPTEUR_ERR")
        except Exception:
            pass

        time.sleep(QAI_INTERVALLE_ATTENTE)
