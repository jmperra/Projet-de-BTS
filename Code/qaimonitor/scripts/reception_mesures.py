#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file reception_mesures.py
@brief Réception MQTT des mesures QAI et insertion dans MariaDB.

@details
Ce service écoute les messages publiés par les boîtiers QAI sur le topic défini
dans le fichier config/.env.

Le service peut écouter le même topic que reception_status_boitier.py. Dans ce
cas, il ne traite que les messages contenant réellement une mesure, c'est-à-dire
les champs co2, tvoc et campagne_id.

À chaque mesure exploitable reçue :
- le message JSON est décodé ;
- l'adresse MAC du boîtier est normalisée ;
- la campagne demandée par le boîtier est vérifiée ;
- la pièce associée au boîtier et à la campagne est recherchée ;
- les seuils CO2 de la campagne active sont récupérés ;
- la qualité de l'air est calculée ;
- la mesure est insérée dans la table mesure ;
- la date de dernière mesure du boîtier est mise à jour.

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


REPERTOIRE_SCRIPT = Path(__file__).resolve().parent
FICHIER_ENV = REPERTOIRE_SCRIPT / "config" / ".env"


if not FICHIER_ENV.exists():
    raise RuntimeError(f"Fichier .env introuvable : {FICHIER_ENV}")

load_dotenv(FICHIER_ENV)


def lire_variable_env(nom: str) -> str:
    """
    @brief Lit une variable d'environnement obligatoire.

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


def verifier_configuration() -> None:
    """
    @brief Vérifie les éléments de configuration externes au fichier .env.

    @throw RuntimeError Si le certificat MQTT est introuvable.
    """

    if not Path(MQTT_CERT).exists():
        raise RuntimeError(f"Certificat MQTT introuvable : {MQTT_CERT}")


def normaliser_mac(mac: str) -> str:
    """
    @brief Normalise une adresse MAC au format AA:BB:CC:DD:EE:FF.

    @details
    Les topics MQTT utilisent mac_topic avec des tirets, tandis que la base
    stocke l'adresse MAC Wi-Fi sous forme classique avec deux-points.

    @param mac Adresse MAC reçue depuis le payload MQTT.
    @return Adresse MAC normalisée.
    """

    return str(mac).strip().upper().replace("-", ":")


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


def recuperer_piece_et_seuils(mac_wifi: str, campagne_id: int) -> dict | None:
    """
    @brief Récupère la pièce et les seuils associés à un boîtier.

    @details
    La recherche est volontairement filtrée sur :
    - l'adresse MAC Wi-Fi du boîtier ;
    - l'identifiant de campagne reçu dans la mesure ;
    - une campagne active.

    Cela évite d'enregistrer une mesure dans une ancienne campagne ou dans une
    campagne inactive.

    @param mac_wifi Adresse MAC Wi-Fi normalisée du boîtier.
    @param campagne_id Identifiant de campagne envoyé par le boîtier.
    @return Dictionnaire contenant id_piece, seuil_bas_co2 et seuil_haut_co2,
            ou None si aucun appairage actif n'est trouvé.
    """

    connexion = connecter_bdd()
    curseur = connexion.cursor(dictionary=True)

    try:
        requete = """
            SELECT
                p.id_piece,
                c.seuil_bas_co2,
                c.seuil_haut_co2
            FROM piece p
            INNER JOIN campagne_mesure c
                ON p.id_campagne = c.id_campagne
            WHERE p.mac_wifi_boitier = %s
              AND c.id_campagne = %s
              AND c.active = 1
            LIMIT 1
        """

        curseur.execute(requete, (mac_wifi, campagne_id))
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


def mettre_a_jour_date_derniere_mesure(curseur, mac_wifi: str, timestamp_mesure: str) -> None:
    """
    @brief Met à jour la date de dernière mesure du boîtier.

    @param curseur Curseur MariaDB déjà ouvert.
    @param mac_wifi Adresse MAC Wi-Fi normalisée du boîtier.
    @param timestamp_mesure Date et heure de la mesure insérée.
    """

    requete_update = """
        UPDATE boitier_qai
        SET
            date_derniere_mesure = %s,
            etat_connexion = 'connecte_mqtt'
        WHERE mac_wifi = %s
    """

    curseur.execute(requete_update, (timestamp_mesure, mac_wifi))


def inserer_mesure(donnees: dict) -> None:
    """
    @brief Insère une mesure reçue par MQTT dans MariaDB.

    @details
    Si le service écoute un topic commun avec le status, les messages sans co2
    ou sans tvoc sont ignorés. Ils correspondent à des messages d'état et ne
    doivent pas être considérés comme des erreurs de mesure.

    Payload exploitable :

    {
        "mac": "AA:BB:CC:DD:EE:FF",
        "mac_topic": "aa-bb-cc-dd-ee-ff",
        "campagne_id": 1,
        "co2": 850,
        "tvoc": 12
    }

    @param donnees Dictionnaire issu du message JSON MQTT.
    """

    mac = donnees.get("mac")
    campagne_id = donnees.get("campagne_id")
    co2 = donnees.get("co2")
    tvoc = donnees.get("tvoc")

    if co2 is None or tvoc is None:
        print("[INFO] Message status sans mesure ignoré par reception_mesures")
        return

    if campagne_id is None:
        print("[INFO] Message avec mesure sans campagne_id ignoré")
        return

    if not mac:
        print("[ERREUR] Mesure sans adresse MAC")
        return

    mac = normaliser_mac(mac)

    try:
        campagne_id = int(campagne_id)
        co2 = int(co2)
        tvoc = int(tvoc)
    except (TypeError, ValueError):
        print("[ERREUR] Valeur numérique invalide dans la mesure")
        return

    contexte = recuperer_piece_et_seuils(mac, campagne_id)

    if contexte is None:
        print(f"[ERREUR] Aucun appairage actif trouvé pour mac={mac}, campagne_id={campagne_id}")
        return

    id_piece = contexte["id_piece"]
    seuil_bas = int(contexte["seuil_bas_co2"])
    seuil_haut = int(contexte["seuil_haut_co2"])

    qualite_air = calculer_qualite_air(co2, seuil_bas, seuil_haut)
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

        curseur.execute(requete_insert, (id_piece, timestamp_mesure, co2, tvoc, qualite_air))
        mettre_a_jour_date_derniere_mesure(curseur, mac, timestamp_mesure)
        connexion.commit()

    except Exception:
        connexion.rollback()
        raise

    finally:
        curseur.close()
        connexion.close()

    print(
        f"[MESURE] mac={mac} | "
        f"campagne_id={campagne_id} | "
        f"id_piece={id_piece} | "
        f"CO2={co2} ppm | "
        f"TVOC={tvoc} ppb | "
        f"qualite={qualite_air} | "
        f"date_derniere_mesure={timestamp_mesure}"
    )


def on_connect(client, userdata, flags, reason_code, properties=None) -> None:
    """
    @brief Callback appelée lors de la connexion MQTT.

    @param client Client MQTT.
    @param userdata Données utilisateur MQTT.
    @param flags Drapeaux de connexion MQTT.
    @param reason_code Code de retour de connexion.
    @param properties Propriétés MQTT optionnelles.
    """

    if reason_code == 0:
        print("[MQTT] Connexion réussie")
        client.subscribe(MQTT_TOPIC_MESURES, qos=1)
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

        print(f"[MQTT] Message reçu sur {msg.topic}")
        print(json.dumps(donnees, indent=4, ensure_ascii=False))

        inserer_mesure(donnees)

    except json.JSONDecodeError:
        print("[ERREUR] Message MQTT non valide : JSON incorrect")

    except mysql.connector.Error as erreur:
        print(f"[ERREUR BDD] {erreur}")

    except Exception as erreur:
        print(f"[ERREUR] {erreur}")


def main() -> None:
    """
    @brief Point d'entrée principal du service.

    @details
    Initialise la configuration, prépare le client MQTT TLS, puis démarre
    l'écoute permanente des messages MQTT contenant éventuellement des mesures.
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