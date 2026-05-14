#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file reception_mesures.py
@brief Réception MQTT des mesures QAI et insertion dans MariaDB.

@details
Ce service écoute les mesures publiées par les boîtiers QAI sur le topic
défini dans le fichier config/.env.

À chaque mesure reçue :
- le message JSON est décodé ;
- l'adresse MAC du boîtier est normalisée ;
- la pièce associée au boîtier est recherchée ;
- les seuils CO2 de la campagne sont récupérés ;
- la qualité de l'air est calculée ;
- la mesure est insérée dans la table mesure ;
- la date de dernière mesure du boîtier est mise à jour dans boitier_qai.

Cette dernière mise à jour permet au service de supervision de vérifier
rapidement si un boîtier publie encore des mesures, sans parcourir la table
historique mesure.

La configuration est lue strictement depuis :

/opt/qaimonitor/scripts/config/.env
"""

import json
import os
from datetime import datetime
from pathlib import Path

import mysql.connector
import paho.mqtt.client as mqtt
from dotenv import load_dotenv


# ============================================================================
# Chemins du projet
# ============================================================================

REPERTOIRE_SCRIPT = Path(__file__).resolve().parent
FICHIER_ENV = REPERTOIRE_SCRIPT / "config" / ".env"


# ============================================================================
# Chargement strict de la configuration
# ============================================================================

if not FICHIER_ENV.exists():
    raise RuntimeError(f"Fichier .env introuvable : {FICHIER_ENV}")

load_dotenv(FICHIER_ENV)


def lire_variable_env(nom: str) -> str:
    """
    @brief Lit une variable d'environnement obligatoire.

    @details
    Le service s'arrête volontairement si une variable est absente.
    Cela évite d'utiliser des valeurs codées en dur dans le code source.

    @param nom Nom de la variable attendue.
    @return Valeur de la variable.
    @throw RuntimeError Si la variable est absente ou vide.
    """

    valeur = os.getenv(nom)

    if valeur is None or valeur.strip() == "":
        raise RuntimeError(f"Variable absente dans le .env : {nom}")

    return valeur.strip()


MQTT_BROKER = lire_variable_env("MQTT_BROKER")
MQTT_PORT = int(lire_variable_env("MQTT_PORT"))
MQTT_USER = lire_variable_env("MQTT_USER")
MQTT_PASSWORD = lire_variable_env("MQTT_PASSWORD")
MQTT_CERT = lire_variable_env("MQTT_CERT")
MQTT_TOPIC_MESURES = lire_variable_env("MQTT_TOPIC_MESURES")

MYSQL_HOST = lire_variable_env("MYSQL_HOST")
MYSQL_PORT = int(lire_variable_env("MYSQL_PORT"))
MYSQL_DATABASE = lire_variable_env("MYSQL_DATABASE")
MYSQL_USER = lire_variable_env("MYSQL_USER")
MYSQL_PASSWORD = lire_variable_env("MYSQL_PASSWORD")


# ============================================================================
# Vérification complémentaire
# ============================================================================

def verifier_configuration() -> None:
    """
    @brief Vérifie les éléments de configuration externes au fichier .env.

    @details
    Actuellement, la vérification porte sur l'existence du certificat CA MQTT.

    @throw RuntimeError Si le certificat MQTT est introuvable.
    """

    if not Path(MQTT_CERT).exists():
        raise RuntimeError(f"Certificat MQTT introuvable : {MQTT_CERT}")


# ============================================================================
# Fonctions MariaDB
# ============================================================================

def connecter_bdd():
    """
    @brief Ouvre une connexion à la base MariaDB.

    @return Objet connexion MariaDB.
    """

    return mysql.connector.connect(
        host=MYSQL_HOST,
        port=MYSQL_PORT,
        database=MYSQL_DATABASE,
        user=MYSQL_USER,
        password=MYSQL_PASSWORD
    )


def recuperer_piece_et_seuils(mac_wifi: str) -> dict | None:
    """
    @brief Récupère la pièce et les seuils associés à un boîtier.

    @details
    La table piece fait le lien entre :
    - le boîtier ;
    - la campagne ;
    - la pièce mesurée.

    Les seuils CO2 sont récupérés depuis la table campagne_mesure.

    @param mac_wifi Adresse MAC Wi-Fi normalisée du boîtier.
    @return Dictionnaire contenant id_piece, seuil_bas_co2, seuil_haut_co2
            et active, ou None si aucun appairage n'est trouvé.
    """

    connexion = connecter_bdd()
    curseur = connexion.cursor(dictionary=True)

    try:
        requete = """
            SELECT
                p.id_piece,
                c.seuil_bas_co2,
                c.seuil_haut_co2,
                c.active
            FROM piece p
            INNER JOIN campagne_mesure c
                ON p.id_campagne = c.id_campagne
            WHERE p.mac_wifi_boitier = %s
            ORDER BY c.date_debut DESC
            LIMIT 1
        """

        curseur.execute(requete, (mac_wifi,))
        return curseur.fetchone()

    finally:
        curseur.close()
        connexion.close()


def calculer_qualite_air(co2: int, seuil_bas: int, seuil_haut: int) -> str:
    """
    @brief Calcule la qualité de l'air à partir du CO2.

    @param co2 Valeur CO2 mesurée en ppm.
    @param seuil_bas Seuil bas CO2 de la campagne.
    @param seuil_haut Seuil haut CO2 de la campagne.
    @return VERT, ORANGE ou ROUGE.
    """

    if co2 < seuil_bas:
        return "VERT"

    if co2 < seuil_haut:
        return "ORANGE"

    return "ROUGE"


def mettre_a_jour_date_derniere_mesure(
    curseur,
    mac_wifi: str,
    timestamp_mesure: str
) -> None:
    """
    @brief Met à jour la date de dernière mesure du boîtier.

    @details
    Cette fonction met à jour la colonne date_derniere_mesure dans la table
    boitier_qai. Cette information représente l'état courant du boîtier et
    permet à un service de supervision de détecter rapidement l'absence de
    nouvelles mesures.

    La table mesure reste l'historique complet, tandis que boitier_qai conserve
    la dernière information utile pour la supervision.

    @param curseur Curseur MariaDB déjà ouvert.
    @param mac_wifi Adresse MAC Wi-Fi normalisée du boîtier.
    @param timestamp_mesure Date et heure de la mesure insérée.
    """

    requete_update = """
        UPDATE boitier_qai
        SET
            date_derniere_mesure = %s,
            etat_connexion = 'connecte'
        WHERE mac_wifi = %s
    """

    curseur.execute(
        requete_update,
        (
            timestamp_mesure,
            mac_wifi
        )
    )


def inserer_mesure(donnees: dict) -> None:
    """
    @brief Insère une mesure reçue par MQTT dans MariaDB.

    @details
    Après l'insertion dans la table mesure, la table boitier_qai est également
    mise à jour avec la date de dernière mesure reçue. Les deux opérations sont
    réalisées dans la même transaction afin d'éviter un état incohérent.

    Payload attendu :

    {
        "mac": "AA:BB:CC:DD:EE:FF",
        "campagne_id": 1,
        "co2": 850,
        "tvoc": 12
    }

    @param donnees Dictionnaire issu du message JSON MQTT.
    """

    mac = donnees.get("mac")
    co2 = donnees.get("co2")
    tvoc = donnees.get("tvoc")

    if not mac:
        print("[ERREUR] Mesure sans adresse MAC")
        return

    if co2 is None:
        print("[ERREUR] Mesure sans valeur CO2")
        return

    if tvoc is None:
        print("[ERREUR] Mesure sans valeur TVOC")
        return

    mac = str(mac).strip().upper().replace("-", ":")

    contexte = recuperer_piece_et_seuils(mac)

    if contexte is None:
        print(f"[ERREUR] Aucun appairage trouvé pour le boîtier : {mac}")
        return

    if not contexte["active"]:
        print(f"[INFO] Campagne inactive pour le boîtier : {mac}")
        return

    id_piece = contexte["id_piece"]
    seuil_bas = contexte["seuil_bas_co2"]
    seuil_haut = contexte["seuil_haut_co2"]

    qualite_air = calculer_qualite_air(
        int(co2),
        int(seuil_bas),
        int(seuil_haut)
    )

    timestamp_mesure = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    connexion = connecter_bdd()
    curseur = connexion.cursor()

    try:
        requete_insert = """
            INSERT INTO mesure
            (
                id_piece,
                timestamp_mesure,
                co2,
                tvoc,
                qualite_air
            )
            VALUES (%s, %s, %s, %s, %s)
        """

        curseur.execute(
            requete_insert,
            (
                id_piece,
                timestamp_mesure,
                int(co2),
                int(tvoc),
                qualite_air
            )
        )

        mettre_a_jour_date_derniere_mesure(
            curseur,
            mac,
            timestamp_mesure
        )

        connexion.commit()

    except Exception:
        connexion.rollback()
        raise

    finally:
        curseur.close()
        connexion.close()

    print(
        f"[MESURE] mac={mac} | "
        f"id_piece={id_piece} | "
        f"CO2={co2} ppm | "
        f"TVOC={tvoc} ppb | "
        f"qualite={qualite_air} | "
        f"date_derniere_mesure={timestamp_mesure}"
    )


# ============================================================================
# MQTT
# ============================================================================

def on_connect(client, userdata, flags, reason_code, properties=None) -> None:
    """
    @brief Callback appelée lors de la connexion MQTT.

    @details
    Si la connexion réussit, le service s'abonne au topic des mesures.

    @param client Client MQTT.
    @param userdata Données utilisateur MQTT.
    @param flags Drapeaux de connexion MQTT.
    @param reason_code Code de retour de connexion.
    @param properties Propriétés MQTT optionnelles.
    """

    if reason_code == 0:
        print("[MQTT] Connexion réussie")
        client.subscribe(MQTT_TOPIC_MESURES)
        print(f"[MQTT] Abonnement au topic : {MQTT_TOPIC_MESURES}")
    else:
        print(f"[MQTT] Erreur de connexion : {reason_code}")


def on_message(client, userdata, msg) -> None:
    """
    @brief Callback appelée à la réception d'une mesure MQTT.

    @param client Client MQTT.
    @param userdata Données utilisateur MQTT.
    @param msg Message MQTT reçu.
    """

    try:
        payload = msg.payload.decode("utf-8")
        donnees = json.loads(payload)

        print(f"[MQTT] Mesure reçue sur {msg.topic}")
        print(json.dumps(donnees, indent=4, ensure_ascii=False))

        inserer_mesure(donnees)

    except json.JSONDecodeError:
        print("[ERREUR] Message MQTT non valide : JSON incorrect")

    except mysql.connector.Error as erreur:
        print(f"[ERREUR BDD] {erreur}")

    except Exception as erreur:
        print(f"[ERREUR] {erreur}")


# ============================================================================
# Programme principal
# ============================================================================

def main() -> None:
    """
    @brief Point d'entrée principal du service.

    @details
    Initialise la configuration, prépare le client MQTT TLS, puis démarre
    l'écoute permanente des messages de mesure.
    """

    verifier_configuration()

    client = mqtt.Client(
        callback_api_version=mqtt.CallbackAPIVersion.VERSION2,
        client_id="qaimonitor-reception-mesures",
        protocol=mqtt.MQTTv311
    )

    client.username_pw_set(MQTT_USER, MQTT_PASSWORD)
    client.tls_set(ca_certs=MQTT_CERT)

    client.on_connect = on_connect
    client.on_message = on_message

    print("[DEMARRAGE] Réception des mesures QAI")
    print(f"[CONFIG] Fichier .env : {FICHIER_ENV}")
    print(f"[CONFIG] Broker MQTT : {MQTT_BROKER}:{MQTT_PORT}")
    print(f"[CONFIG] Topic écouté : {MQTT_TOPIC_MESURES}")
    print(f"[CONFIG] Base MariaDB : {MYSQL_DATABASE}")

    client.connect(MQTT_BROKER, MQTT_PORT, 60)
    client.loop_forever()


if __name__ == "__main__":
    main()