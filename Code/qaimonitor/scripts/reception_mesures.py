#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file reception_mesures.py
@brief Réception MQTT des mesures QAI et insertion dans MariaDB.

@details
Ce service écoute les mesures publiées par les boîtiers QAI. Il contrôle le
payload JSON reçu, vérifie la cohérence entre la MAC présente dans le topic MQTT
et la MAC présente dans le JSON, valide les valeurs CO2/TVOC, récupère le
contexte de campagne, calcule la qualité de l'air, insère la mesure en base et
met à jour la date de dernière mesure du boîtier.

La configuration, la connexion MariaDB, le client MQTT TLS, la validation MAC et
le décodage JSON MQTT sont factorisés dans le module commun qai_common.
"""

from datetime import datetime, timezone

import mysql.connector

from qai_common.bdd import MYSQL_DATABASE, connecter_bdd
from qai_common.config import FICHIER_ENV, lire_env, lire_env_int
from qai_common.json_mqtt import decoder_payload_json
from qai_common.mqtt_client import MQTT_BROKER, MQTT_PORT, MQTT_QOS, connecter_client_mqtt, creer_client_mqtt
from qai_common.validation import convertir_entier_ou_none, mac_valide, normaliser_mac


MQTT_TOPIC_MESURES = lire_env("MQTT_TOPIC_MESURES")
MQTT_CLIENT_ID_MESURES = lire_env("MQTT_CLIENT_ID_MESURES")

TAILLE_MAX_PAYLOAD = lire_env_int("QAI_TAILLE_MAX_PAYLOAD_MESURE", 1)
CO2_MIN = lire_env_int("QAI_CO2_MIN", 0)
CO2_MAX = lire_env_int("QAI_CO2_MAX", CO2_MIN)
TVOC_MIN = lire_env_int("QAI_TVOC_MIN", 0)
TVOC_MAX = lire_env_int("QAI_TVOC_MAX", TVOC_MIN)


def convertir_timestamp_mqtt(valeur) -> str:
    """
    @brief Convertit le timestamp MQTT du boîtier en date MariaDB.

    @details
    Le boîtier publie un timestamp ISO 8601 UTC. La fonction accepte aussi la
    forme terminée par Z. Si le champ est absent ou invalide, l'heure de
    réception côté VM est utilisée afin de ne pas perdre le message.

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


def extraire_mac_topic_mesure(topic: str) -> str | None:
    """
    @brief Extrait la MAC présente dans un topic MQTT de mesure.

    @details
    Le format attendu est : qai/mesures/AA-BB-CC-DD-EE-FF.
    La MAC extraite est normalisée au format AA:BB:CC:DD:EE:FF.

    @param topic Topic MQTT reçu.
    @return MAC normalisée, ou None si le topic est invalide.
    """

    morceaux = str(topic).split("/")

    if len(morceaux) != 3 or morceaux[0] != "qai" or morceaux[1] != "mesures":
        print(f"[ERREUR] Topic mesure invalide : {topic}")
        return None

    mac_topic = normaliser_mac(morceaux[2])

    if not mac_valide(mac_topic):
        print(f"[ERREUR] MAC invalide dans le topic mesure : {morceaux[2]}")
        return None

    return mac_topic


def verifier_coherence_topic_payload(topic: str, donnees: dict) -> str | None:
    """
    @brief Vérifie que la MAC du topic MQTT correspond à la MAC du payload JSON.

    @param topic Topic MQTT reçu.
    @param donnees Payload JSON décodé.
    @return MAC validée et normalisée, ou None si la cohérence est invalide.
    """

    mac_topic = extraire_mac_topic_mesure(topic)
    mac_payload = donnees.get("mac")

    if mac_topic is None:
        return None

    if not mac_payload:
        print("[ERREUR] Mesure sans adresse MAC dans le payload")
        return None

    mac_payload = normaliser_mac(mac_payload)

    if not mac_valide(mac_payload):
        print(f"[ERREUR] Adresse MAC invalide dans le payload : {mac_payload}")
        return None

    if mac_topic != mac_payload:
        print(f"[ERREUR] Incohérence MAC topic/payload : topic={mac_topic}, payload={mac_payload}")
        return None

    return mac_payload


def recuperer_piece_et_seuils(mac_wifi: str, campagne_id: int) -> dict | None:
    """
    @brief Récupère la pièce et les seuils CO2 associés à un boîtier.

    @param mac_wifi Adresse MAC Wi-Fi normalisée du boîtier.
    @param campagne_id Identifiant de campagne envoyé par le boîtier.
    @return Dictionnaire contenant id_piece, seuil_bas_co2 et seuil_haut_co2,
            ou None si aucun appairage actif n'est trouvé.
    """

    requete = """
        SELECT
            p.id_piece,
            c.seuil_bas_co2,
            c.seuil_haut_co2
        FROM piece p
        INNER JOIN campagne_mesure c ON p.id_campagne = c.id_campagne
        WHERE p.mac_wifi_boitier = %s
          AND c.id_campagne = %s
          AND c.active = 1
        LIMIT 1
    """

    connexion = connecter_bdd()
    curseur = connexion.cursor(dictionary=True)

    try:
        curseur.execute(requete, (mac_wifi, campagne_id))
        return curseur.fetchone()
    finally:
        curseur.close()
        connexion.close()


def calculer_qualite_air(co2: int, seuil_bas: int, seuil_haut: int) -> str:
    """
    @brief Calcule la qualité de l'air à partir de la valeur CO2.

    @param co2 Valeur CO2 mesurée en ppm.
    @param seuil_bas Seuil bas CO2 de la campagne.
    @param seuil_haut Seuil haut CO2 de la campagne.
    @return Qualité calculée : VERT, ORANGE ou ROUGE.
    """

    if co2 < seuil_bas:
        return "VERT"

    if co2 < seuil_haut:
        return "ORANGE"

    return "ROUGE"


def convertir_entier_mesure(valeur, nom_champ: str) -> int | None:
    """
    @brief Convertit une valeur de mesure en entier.

    @details
    La conversion réelle est déléguée au module commun de validation. Cette
    fonction conserve seulement le message d'erreur spécifique au service de
    réception des mesures.

    @param valeur Valeur reçue dans le payload MQTT.
    @param nom_champ Nom du champ contrôlé.
    @return Valeur entière, ou None si la conversion échoue.
    """

    entier = convertir_entier_ou_none(valeur)
    if entier is None:
        print(f"[ERREUR] Valeur numérique invalide pour {nom_champ}")
    return entier


def valeur_dans_plage(valeur: int, minimum: int, maximum: int, nom_champ: str) -> bool:
    """
    @brief Vérifie qu'une valeur numérique respecte une plage autorisée.

    @param valeur Valeur à contrôler.
    @param minimum Valeur minimale autorisée.
    @param maximum Valeur maximale autorisée.
    @param nom_champ Nom du champ contrôlé pour le message d'erreur.
    @return True si la valeur est dans la plage, False sinon.
    """

    if valeur < minimum or valeur > maximum:
        print(f"[ERREUR] Valeur {nom_champ} hors plage ignorée : {valeur}")
        return False

    return True


def mettre_a_jour_date_derniere_mesure(curseur, mac_wifi: str, timestamp_mesure: str) -> None:
    """
    @brief Met à jour la date de dernière mesure du boîtier.

    @param curseur Curseur MariaDB déjà ouvert.
    @param mac_wifi Adresse MAC Wi-Fi normalisée du boîtier.
    @param timestamp_mesure Date et heure de la mesure insérée.
    """

    requete = """
        UPDATE boitier_qai
        SET
            date_derniere_mesure = %s,
            etat_connexion = 'connecte_mqtt'
        WHERE mac_wifi = %s
    """

    curseur.execute(requete, (timestamp_mesure, mac_wifi))


def inserer_mesure(donnees: dict, topic: str) -> None:
    """
    @brief Insère une mesure reçue par MQTT dans MariaDB.

    @details
    La MAC utilisée est validée par comparaison entre le topic MQTT et le payload
    JSON. Cela évite qu'un client publie sur le topic d'un boîtier tout en
    déclarant une autre MAC dans le JSON.

    @param donnees Dictionnaire issu du payload JSON MQTT.
    @param topic Topic MQTT sur lequel le message a été reçu.
    """

    mac = verifier_coherence_topic_payload(topic, donnees)
    campagne_id = donnees.get("campagne_id")
    co2 = donnees.get("co2")
    tvoc = donnees.get("tvoc")

    if mac is None:
        return

    if co2 is None or tvoc is None:
        print("[INFO] Message sans mesure ignoré par reception_mesures")
        return

    if campagne_id is None:
        print("[INFO] Message avec mesure sans campagne_id ignoré")
        return

    campagne_id = convertir_entier_mesure(campagne_id, "campagne_id")
    co2 = convertir_entier_mesure(co2, "co2")
    tvoc = convertir_entier_mesure(tvoc, "tvoc")

    if campagne_id is None or co2 is None or tvoc is None:
        return

    if not valeur_dans_plage(co2, CO2_MIN, CO2_MAX, "CO2"):
        return

    if not valeur_dans_plage(tvoc, TVOC_MIN, TVOC_MAX, "TVOC"):
        return

    contexte = recuperer_piece_et_seuils(mac, campagne_id)

    if contexte is None:
        print(f"[ERREUR] Aucun appairage actif trouvé pour mac={mac}, campagne_id={campagne_id}")
        return

    id_piece = contexte["id_piece"]
    seuil_bas = int(contexte["seuil_bas_co2"])
    seuil_haut = int(contexte["seuil_haut_co2"])

    if seuil_bas >= seuil_haut:
        print(f"[ERREUR] Classification QAI impossible : seuils métier incohérents pour la campagne {campagne_id}")
        return

    qualite_air = calculer_qualite_air(co2, seuil_bas, seuil_haut)
    timestamp_mesure = convertir_timestamp_mqtt(donnees.get("timestamp"))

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

    connexion = connecter_bdd()
    curseur = connexion.cursor()

    try:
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
    @brief Callback appelée lors de la connexion au broker MQTT.

    @param client Client MQTT.
    @param userdata Données utilisateur MQTT.
    @param flags Drapeaux de connexion MQTT.
    @param reason_code Code de retour de connexion.
    @param properties Propriétés MQTT optionnelles.
    """

    if reason_code == 0:
        print("[MQTT] Connexion réussie")
        client.subscribe(MQTT_TOPIC_MESURES, qos=MQTT_QOS)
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
        donnees = decoder_payload_json(msg.payload, TAILLE_MAX_PAYLOAD)

        if donnees is None:
            return

        print(f"[MQTT] Message reçu sur {msg.topic}")
        print(f"[MQTT] Payload mesure reçu pour mac={donnees.get('mac')}")

        inserer_mesure(donnees, msg.topic)

    except mysql.connector.Error as erreur:
        print(f"[ERREUR BDD] {erreur}")

    except Exception as erreur:
        print(f"[ERREUR] {erreur}")


def main() -> None:
    """
    @brief Point d'entrée principal du service.

    @details
    Crée le client MQTT TLS avec la configuration commune, associe les callbacks,
    se connecte au broker puis démarre l'écoute permanente des messages de
    mesures QAI.
    """

    client = creer_client_mqtt(MQTT_CLIENT_ID_MESURES)

    client.on_connect = on_connect
    client.on_message = on_message

    print("[DEMARRAGE] Réception des mesures QAI")
    print(f"[CONFIG] Fichier .env : {FICHIER_ENV}")
    print(f"[CONFIG] Broker MQTT : {MQTT_BROKER}:{MQTT_PORT}")
    print(f"[CONFIG] Topic écouté : {MQTT_TOPIC_MESURES}")
    print(f"[CONFIG] Base MariaDB : {MYSQL_DATABASE}")

    connecter_client_mqtt(client)
    client.loop_forever()


if __name__ == "__main__":
    main()