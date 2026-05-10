#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file reception_mesures.py
@brief Réception MQTT des mesures QAI et insertion dans MariaDB.

@details
Ce service écoute les mesures publiées par les boîtiers QAI sur le topic :

qai/mesures/+

À chaque mesure reçue :
- le message JSON est décodé ;
- l'adresse MAC du boîtier est récupérée ;
- la pièce associée au boîtier est recherchée ;
- les seuils CO2 de la campagne sont récupérés ;
- la qualité de l'air est calculée ;
- la mesure est insérée dans la table mesure.

Le fichier de configuration utilisé est :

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
"""Répertoire contenant le script courant."""

FICHIER_ENV = REPERTOIRE_SCRIPT / "config" / ".env"
"""Fichier contenant les paramètres MQTT et MariaDB."""


# ============================================================================
# Chargement de la configuration
# ============================================================================

load_dotenv(FICHIER_ENV)

MQTT_BROKER = os.getenv("MQTT_BROKER", "vmmonitoring.eryann.lan")
"""Adresse DNS ou IP du broker MQTT."""

MQTT_PORT = int(os.getenv("MQTT_PORT", "8883"))
"""Port MQTT sécurisé TLS."""

MQTT_USER = os.getenv("MQTT_USER")
"""Nom d'utilisateur MQTT du serveur de monitoring."""

MQTT_PASSWORD = os.getenv("MQTT_PASSWORD")
"""Mot de passe MQTT du serveur de monitoring."""

MQTT_CERT = os.getenv("MQTT_CERT", "/etc/mosquitto/certs/server.crt")
"""Certificat CA utilisé pour vérifier le broker MQTT."""

MQTT_TOPIC_MESURES = os.getenv("MQTT_TOPIC_MESURES", "qai/mesures/+")
"""Topic MQTT utilisé pour recevoir les mesures des boîtiers."""

MYSQL_HOST = os.getenv("MYSQL_HOST", "localhost")
"""Adresse du serveur MariaDB."""

MYSQL_PORT = int(os.getenv("MYSQL_PORT", "3306"))
"""Port MariaDB."""

MYSQL_DATABASE = os.getenv("MYSQL_DATABASE", "qai_db")
"""Nom de la base MariaDB."""

MYSQL_USER = os.getenv("MYSQL_USER")
"""Utilisateur MariaDB applicatif."""

MYSQL_PASSWORD = os.getenv("MYSQL_PASSWORD")
"""Mot de passe MariaDB applicatif."""


# ============================================================================
# Vérification de la configuration
# ============================================================================

def verifier_configuration() -> None:
    """
    @brief Vérifie les paramètres obligatoires du service.

    @details
    Le service nécessite :
    - les identifiants MQTT ;
    - le certificat TLS ;
    - les identifiants MariaDB.

    @return Aucun retour.
    @exception RuntimeError Si une variable obligatoire est absente.
    """

    variables_obligatoires = {
        "MQTT_USER": MQTT_USER,
        "MQTT_PASSWORD": MQTT_PASSWORD,
        "MQTT_CERT": MQTT_CERT,
        "MYSQL_USER": MYSQL_USER,
        "MYSQL_PASSWORD": MYSQL_PASSWORD,
    }

    for nom, valeur in variables_obligatoires.items():
        if not valeur:
            raise RuntimeError(f"Variable absente dans le .env : {nom}")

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

    @param mac_wifi Adresse MAC Wi-Fi du boîtier.
    @return Dictionnaire contenant id_piece, seuil_bas_co2 et seuil_haut_co2,
            ou None si aucun appairage actif n'est trouvé.
    """

    connexion = connecter_bdd()
    curseur = connexion.cursor(dictionary=True)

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
    resultat = curseur.fetchone()

    curseur.close()
    connexion.close()

    return resultat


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


def inserer_mesure(donnees: dict) -> None:
    """
    @brief Insère une mesure reçue par MQTT dans MariaDB.

    @details
    Le message attendu contient au minimum :
    - mac ;
    - co2 ;
    - tvoc.

    Exemple de payload :

    {
        "mac": "AA:BB:CC:DD:EE:FF",
        "campagne_id": 1,
        "co2": 850,
        "tvoc": 12
    }

    @param donnees Dictionnaire issu du message JSON MQTT.
    @return Aucun retour.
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

    mac = mac.upper()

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

    connexion.commit()

    curseur.close()
    connexion.close()

    print(
        f"[MESURE] mac={mac} | "
        f"id_piece={id_piece} | "
        f"CO2={co2} ppm | "
        f"TVOC={tvoc} ppb | "
        f"qualite={qualite_air}"
    )


# ============================================================================
# Fonctions MQTT
# ============================================================================

def on_connect(client, userdata, flags, reason_code, properties=None) -> None:
    """
    @brief Callback appelée lors de la connexion MQTT.

    @details
    Si la connexion réussit, le service s'abonne au topic des mesures.

    @param client Client MQTT.
    @param userdata Données utilisateur.
    @param flags Drapeaux MQTT.
    @param reason_code Code de retour de connexion.
    @param properties Propriétés MQTT.
    @return Aucun retour.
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

    @details
    Le payload MQTT est :
    - décodé en UTF-8 ;
    - converti depuis JSON ;
    - transmis à la fonction d'insertion MariaDB.

    @param client Client MQTT.
    @param userdata Données utilisateur.
    @param msg Message MQTT reçu.
    @return Aucun retour.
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
    Cette fonction :
    - vérifie la configuration ;
    - crée un client MQTT ;
    - force MQTT v3.1.1 ;
    - active TLS ;
    - configure les callbacks ;
    - se connecte au broker ;
    - lance l'écoute continue des mesures.

    @return Aucun retour.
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
    print(f"[CONFIG] Broker MQTT : {MQTT_BROKER}:{MQTT_PORT}")
    print(f"[CONFIG] Topic écouté : {MQTT_TOPIC_MESURES}")
    print(f"[CONFIG] Base MariaDB : {MYSQL_DATABASE}")

    client.connect(MQTT_BROKER, MQTT_PORT, 60)
    client.loop_forever()


if __name__ == "__main__":
    main()