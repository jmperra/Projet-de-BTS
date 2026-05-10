#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file main.py
@brief Programme principal du boîtier QAI.

@details
Ce script pilote le boîtier de mesure de qualité de l'air intérieur.

Fonctions principales :
- initialisation du réseau ;
- initialisation des LEDs ;
- initialisation du capteur SGP30 ;
- connexion MQTT TLS ;
- réception des configurations MQTT ;
- réception des commandes START / STOP / ETALONNAGE / RESET_BASELINE ;
- publication des mesures CO2 / TVOC ;
- publication périodique du status du boîtier ;
- gestion non bloquante de l'étalonnage ;
- détection d'un étalonnage interrompu après coupure ;
- sauvegarde périodique de la baseline SGP30.

Architecture retenue :
- le boîtier reste connecté en permanence au broker MQTT ;
- les mesures sont activées uniquement via START ;
- l'étalonnage fonctionne dans un thread séparé ;
- le heartbeat MQTT reste actif pendant l'étalonnage ;
- un fichier etat_etalonnage.json permet de détecter une interruption.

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

load_dotenv(FICHIER_ENV)


# ============================================================================
# Paramètres MQTT
# ============================================================================

MQTT_BROKER = os.getenv("MQTT_BROKER")
MQTT_PORT = int(os.getenv("MQTT_PORT"))
MQTT_USER = os.getenv("MQTT_USER")
MQTT_PASSWORD = os.getenv("MQTT_PASSWORD")
MQTT_CERT = os.getenv("MQTT_CERT")

MQTT_KEEPALIVE = int(os.getenv("MQTT_KEEPALIVE"))
MQTT_RECONNECT_MIN_DELAY = int(os.getenv("MQTT_RECONNECT_MIN_DELAY"))
MQTT_RECONNECT_MAX_DELAY = int(os.getenv("MQTT_RECONNECT_MAX_DELAY"))

MQTT_TOPIC_ANNONCE = os.getenv("MQTT_TOPIC_ANNONCE")
QAI_TOPIC_PREFIX = os.getenv("QAI_TOPIC_PREFIX")


# ============================================================================
# Paramètres fonctionnement
# ============================================================================

QAI_INTERVALLE_STATUS = int(os.getenv("QAI_INTERVALLE_STATUS"))
QAI_INTERVALLE_ATTENTE = int(os.getenv("QAI_INTERVALLE_ATTENTE"))
QAI_INTERVALLE_SAUVEGARDE_BASELINE = int(
    os.getenv("QAI_INTERVALLE_SAUVEGARDE_BASELINE")
)


# ============================================================================
# Paramètres étalonnage
# ============================================================================

QAI_ETALONNAGE_DUREE_DEFAUT_S = int(
    os.getenv("QAI_ETALONNAGE_DUREE_DEFAUT_S")
)

QAI_ETALONNAGE_INTERVALLE_LECTURE = int(
    os.getenv("QAI_ETALONNAGE_INTERVALLE_LECTURE")
)

QAI_ETALONNAGE_INTERVALLE_SAUVEGARDE = int(
    os.getenv("QAI_ETALONNAGE_INTERVALLE_SAUVEGARDE")
)


# ============================================================================
# État global du boîtier
# ============================================================================

MESURE_ACTIVE = False
ETALONNAGE_EN_COURS = False

ETAT_ETALONNAGE_DETAIL = "aucun"

PROGRESSION_ETALONNAGE = 0
TEMPS_RESTANT_ETALONNAGE_S = 0

LOCK_ETAT = threading.Lock()


# ============================================================================
# Fonctions configuration
# ============================================================================

def charger_config_boitier() -> dict:
    """
    @brief Charge la configuration locale du boîtier.

    @return Dictionnaire contenant la configuration.
    """

    with open(FICHIER_CONFIG, "r", encoding="utf-8") as fichier:
        return json.load(fichier)


def sauvegarder_config_boitier(nouvelle_config: dict) -> None:
    """
    @brief Sauvegarde la configuration locale du boîtier.

    @param nouvelle_config Configuration à enregistrer.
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

    @return Dictionnaire configuration LEDs.
    """

    with open(FICHIER_LEDS, "r", encoding="utf-8") as fichier:
        return json.load(fichier)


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
            "etat_etalonnage_detail": ETAT_ETALONNAGE_DETAIL,
            "progression_etalonnage": PROGRESSION_ETALONNAGE,
            "temps_restant_etalonnage_s": TEMPS_RESTANT_ETALONNAGE_S,
            "status_mesure": get_status_mesure_sans_lock()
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
        print(f"[ETALONNAGE] Erreur lecture état : {erreur}")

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
    Si le fichier etat_etalonnage.json indique qu'un étalonnage était
    en cours lors du dernier arrêt, alors cet étalonnage est considéré
    comme invalide et doit être relancé depuis le début.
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
# Fonctions MQTT
# ============================================================================

def publier_annonce(client_mqtt: mqtt.Client) -> None:
    """
    @brief Publie l'annonce initiale du boîtier.

    @param client_mqtt Client MQTT connecté.
    """

    payload = {
        "mac": mac,
        "mac_topic": mac_topic,
        "hostname": socket.gethostname(),
        "ip": carte.getIP(),
        "status_mesure": snapshot_etat()["status_mesure"]
    }

    client_mqtt.publish(
        MQTT_TOPIC_ANNONCE,
        json.dumps(payload),
        qos=1
    )

    print("[ANNONCE]", json.dumps(payload, ensure_ascii=False))


def publier_status(client_mqtt: mqtt.Client) -> None:
    """
    @brief Publie le status complet du boîtier.

    @param client_mqtt Client MQTT connecté.
    """

    etat = snapshot_etat()

    payload = {
        "mac": mac,
        "mac_topic": mac_topic,
        "hostname": socket.gethostname(),
        "ip": carte.getIP(),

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
        )
    }

    client_mqtt.publish(
        topic_status,
        json.dumps(payload),
        qos=1
    )

    print("[STATUS]", json.dumps(payload, ensure_ascii=False))


def publier_mesure(
    client_mqtt: mqtt.Client,
    co2: int,
    tvoc: int
) -> None:
    """
    @brief Publie une mesure CO2 / TVOC.

    @param client_mqtt Client MQTT connecté.
    @param co2 Valeur CO2 en ppm.
    @param tvoc Valeur TVOC en ppb.
    """

    payload = {
        "mac": mac,
        "campagne_id": config.get("campagne_id"),
        "co2": co2,
        "tvoc": tvoc
    }

    client_mqtt.publish(
        topic_mesures,
        json.dumps(payload),
        qos=1
    )

    print("[MESURE]", json.dumps(payload, ensure_ascii=False))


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
        print("[BASELINE] Sauvegarde impossible.")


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
        print(f"[BASELINE] Erreur : {erreur}")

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

    @details
    À la fin de l'étalonnage, le fichier etat_etalonnage.json est mis à jour
    avec le résultat final.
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
        print(f"[ETALONNAGE] Erreur : {erreur}")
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
    @brief Applique une configuration MQTT.

    @param donnees Configuration reçue.
    """

    global config

    cles_obligatoires = [
        "campagne_id",
        "active",
        "frequence_echantillonnage",
        "seuil_bas_co2",
        "seuil_haut_co2"
    ]

    for cle in cles_obligatoires:
        if cle not in donnees:
            print(f"[CONFIG] Clé absente : {cle}")
            return

    sauvegarder_config_boitier(donnees)

    config = donnees

    print("[CONFIG] Configuration appliquée.")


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

        lancer_etalonnage(
            client_mqtt,
            int(duree_s)
        )

    elif commande == "RESET_BASELINE":
        reset_baseline(client_mqtt)

    else:
        print(f"[COMMANDE] Inconnue : {commande}")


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

    except Exception as erreur:
        print(f"[MQTT] Erreur : {erreur}")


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

    print(f"[MQTT] Déconnexion : {reason_code}")


# ============================================================================
# Chargement configuration
# ============================================================================

config = charger_config_boitier()
config_leds = charger_config_leds()


# ============================================================================
# Initialisation matériel
# ============================================================================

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

client.on_message = on_message
client.on_disconnect = on_disconnect

client.reconnect_delay_set(
    min_delay=MQTT_RECONNECT_MIN_DELAY,
    max_delay=MQTT_RECONNECT_MAX_DELAY
)

client.connect(
    MQTT_BROKER,
    MQTT_PORT,
    MQTT_KEEPALIVE
)

client.subscribe(topic_config)
client.subscribe(topic_commande)

client.loop_start()

print("MQTT connecté")
print("Broker :", MQTT_BROKER)
print("Certificat :", MQTT_CERT)

detecter_etalonnage_interrompu()

publier_annonce(client)
publier_status(client)


# ============================================================================
# Variables boucle principale
# ============================================================================

dernier_status = 0
derniere_sauvegarde_baseline = time.time()


# ============================================================================
# Boucle principale
# ============================================================================

while True:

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
        continue

    if not etat["mesure_active"]:
        afficheur.afficherCode("APPAIRAGE")
        time.sleep(QAI_INTERVALLE_ATTENTE)
        continue

    if not config.get("active", False):
        afficheur.afficherCode("APPAIRAGE")
        time.sleep(QAI_INTERVALLE_ATTENTE)
        continue

    lecture_ok = capteur.lire_mesure()

    if not lecture_ok:
        afficheur.afficherCode("CAPTEUR_ERR")
        time.sleep(QAI_INTERVALLE_ATTENTE)
        continue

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
        config["frequence_echantillonnage"]
    )