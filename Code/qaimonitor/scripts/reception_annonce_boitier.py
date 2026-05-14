#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file reception_annonce_boitier.py
@brief Réception MQTT des annonces de boîtiers QAI et enregistrement MariaDB.

@details
Ce service écoute le topic MQTT d'annonce des boîtiers QAI. À chaque annonce
reçue, le payload JSON est contrôlé, l'adresse MAC est normalisée, les champs
réseau sont validés, puis le boîtier est créé ou mis à jour dans la table
boitier_qai.

Le boîtier ne peut pas modifier librement son etat_appairage. Cet état est fixé
à en_attente_appairage uniquement lors de la première création, puis reste piloté
par le serveur ou par l'interface technicien.

La configuration, la connexion MariaDB, le client MQTT TLS, la validation MAC et
le décodage JSON MQTT sont factorisés dans le module commun qai_common.
"""

from datetime import datetime, timezone

import mysql.connector

from qai_common.bdd import MYSQL_DATABASE, connecter_bdd
from qai_common.config import FICHIER_ENV, lire_env, lire_env_int
from qai_common.json_mqtt import decoder_payload_json
from qai_common.mqtt_client import MQTT_BROKER, MQTT_PORT, MQTT_QOS, connecter_client_mqtt, creer_client_mqtt
from qai_common.validation import borner_entier, mac_valide, nettoyer_hostname, nettoyer_ip, nettoyer_texte, normaliser_mac, verifier_valeur_autorisee


MQTT_TOPIC_ANNONCE = lire_env("MQTT_TOPIC_ANNONCE")
MQTT_CLIENT_ID_ANNONCE = lire_env("MQTT_CLIENT_ID_ANNONCE")
TAILLE_MAX_PAYLOAD = lire_env_int("QAI_TAILLE_MAX_PAYLOAD_ANNONCE", 1)

ETATS_CONNEXION_AUTORISES = ["connecte_mqtt", "deconnecte", "inconnu"]
ETATS_ETALONNAGE_AUTORISES = ["non_verifie", "aucun", "demande", "etalonnage_en_cours", "etalonnage_termine", "etalonnage_erreur"]


def convertir_timestamp_mqtt(valeur) -> str:
    """
    @brief Convertit le timestamp MQTT du boîtier en date MariaDB.

    @details
    Le timestamp reçu permet de dater le dernier contact avec l'heure d'émission
    du boîtier. Si le champ est absent ou invalide, l'heure de réception côté VM
    est utilisée comme valeur de secours.

    @param valeur Timestamp reçu dans le payload MQTT.
    @return Date au format YYYY-MM-DD HH:MM:SS pour MariaDB.
    """

    if valeur:
        try:
            texte = str(valeur).strip().replace("Z", "+00:00")
            date = datetime.fromisoformat(texte)
            if date.tzinfo is None:
                date = date.replace(tzinfo=timezone.utc)
            return date.astimezone(timezone.utc).strftime("%Y-%m-%d %H:%M:%S")
        except ValueError:
            print(f"[AVERTISSEMENT] Timestamp MQTT invalide ignoré : {valeur}")

    return datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S")


def convertir_qualite_signal_wifi(valeur) -> int | None:
    """
    @brief Convertit et valide la qualité du signal Wi-Fi.

    @details
    La qualité du signal Wi-Fi doit être comprise entre 0 et 100. Si la valeur
    est absente, vide ou impossible à convertir, la fonction retourne None afin
    d'éviter d'enregistrer une donnée invalide en base.

    @param valeur Valeur reçue dans le payload MQTT.
    @return Qualité Wi-Fi entre 0 et 100, ou None si la valeur est invalide.
    """

    if valeur is None:
        return None

    qualite = borner_entier(valeur, 0, 100, -1)

    if qualite == -1:
        return None

    return qualite


def enregistrer_ou_mettre_a_jour_boitier(donnees: dict) -> None:
    """
    @brief Crée ou met à jour un boîtier QAI dans MariaDB.

    @details
    La fonction utilise une requête UPSERT MariaDB avec ON DUPLICATE KEY UPDATE.
    Lors de la première création, etat_appairage est fixé à
    en_attente_appairage. Lors des mises à jour suivantes, etat_appairage n'est
    pas modifié afin d'empêcher un boîtier de changer lui-même son état
    d'appairage.

    @param donnees Dictionnaire issu du payload JSON MQTT.
    """

    mac = donnees.get("mac")

    if not mac:
        print("[ERREUR] Message sans adresse MAC")
        return

    mac = normaliser_mac(mac)

    if not mac_valide(mac):
        print(f"[ERREUR] Adresse MAC invalide ignorée : {mac}")
        return

    hostname = nettoyer_hostname(donnees.get("hostname"))
    ip = nettoyer_ip(donnees.get("ip"))
    etat_etalonnage = nettoyer_texte(donnees.get("etat_etalonnage"), "non_verifie", 64)
    etat_connexion = nettoyer_texte(donnees.get("etat_connexion"), "connecte_mqtt", 64)

    etat_etalonnage = verifier_valeur_autorisee(etat_etalonnage, ETATS_ETALONNAGE_AUTORISES, "non_verifie", "etat_etalonnage")
    etat_connexion = verifier_valeur_autorisee(etat_connexion, ETATS_CONNEXION_AUTORISES, "connecte_mqtt", "etat_connexion")
    qualite_signal_wifi = convertir_qualite_signal_wifi(donnees.get("qualite_signal_wifi"))
    timestamp_contact = convertir_timestamp_mqtt(donnees.get("timestamp"))

    requete = """
        INSERT INTO boitier_qai
        (
            mac_wifi,
            hostname,
            date_dernier_contact,
            etat_appairage,
            etat_etalonnage,
            etat_connexion,
            ip,
            qualite_signal_wifi
        )
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
        ON DUPLICATE KEY UPDATE
            hostname = COALESCE(VALUES(hostname), hostname),
            date_dernier_contact = VALUES(date_dernier_contact),
            etat_etalonnage = VALUES(etat_etalonnage),
            etat_connexion = VALUES(etat_connexion),
            ip = COALESCE(VALUES(ip), ip),
            qualite_signal_wifi = COALESCE(VALUES(qualite_signal_wifi), qualite_signal_wifi)
    """

    connexion = connecter_bdd()
    curseur = connexion.cursor()

    try:
        curseur.execute(
            requete,
            (
                mac,
                hostname,
                timestamp_contact,
                "en_attente_appairage",
                etat_etalonnage,
                etat_connexion,
                ip,
                qualite_signal_wifi
            )
        )
        connexion.commit()

        if curseur.rowcount == 1:
            print(f"[NOUVEAU] Boîtier ajouté : {mac} - {ip} - contact={timestamp_contact}")
        else:
            print(f"[MAJ] Boîtier mis à jour : {mac} - {ip} - contact={timestamp_contact}")

    finally:
        curseur.close()
        connexion.close()


def on_connect(client, userdata, flags, reason_code, properties=None) -> None:
    """
    @brief Callback appelée lors de la connexion au broker MQTT.

    @param client Client MQTT.
    @param userdata Données utilisateur MQTT.
    @param flags Drapeaux MQTT.
    @param reason_code Code de retour de connexion.
    @param properties Propriétés MQTT optionnelles.
    """

    if reason_code == 0:
        print("[MQTT] Connexion réussie")
        client.subscribe(MQTT_TOPIC_ANNONCE, qos=MQTT_QOS)
        print(f"[MQTT] Abonnement au topic : {MQTT_TOPIC_ANNONCE}")
    else:
        print(f"[MQTT] Erreur de connexion : {reason_code}")


def on_message(client, userdata, msg) -> None:
    """
    @brief Callback appelée à la réception d'une annonce MQTT.

    @param client Client MQTT.
    @param userdata Données utilisateur MQTT.
    @param msg Message MQTT reçu.
    """

    try:
        donnees = decoder_payload_json(msg.payload, TAILLE_MAX_PAYLOAD)

        if donnees is None:
            return

        print(f"[MQTT] Message reçu sur {msg.topic}")
        print(f"[MQTT] Payload annonce reçu pour mac={donnees.get('mac')}")

        enregistrer_ou_mettre_a_jour_boitier(donnees)

    except mysql.connector.Error as erreur:
        print(f"[ERREUR BDD] {erreur}")

    except Exception as erreur:
        print(f"[ERREUR] {erreur}")


def main() -> None:
    """
    @brief Point d'entrée principal du service.

    @details
    Crée le client MQTT TLS avec la configuration commune, associe les callbacks,
    se connecte au broker puis lance l'écoute permanente des annonces de boîtiers.
    """

    client = creer_client_mqtt(MQTT_CLIENT_ID_ANNONCE)

    client.on_connect = on_connect
    client.on_message = on_message

    print("[DEMARRAGE] Réception des annonces de boîtiers QAI")
    print(f"[CONFIG] Fichier .env : {FICHIER_ENV}")
    print(f"[CONFIG] Broker MQTT : {MQTT_BROKER}:{MQTT_PORT}")
    print(f"[CONFIG] Topic écouté : {MQTT_TOPIC_ANNONCE}")
    print(f"[CONFIG] Base MariaDB : {MYSQL_DATABASE}")

    connecter_client_mqtt(client)
    client.loop_forever()


if __name__ == "__main__":
    main()