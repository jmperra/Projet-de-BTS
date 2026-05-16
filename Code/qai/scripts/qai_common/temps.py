#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file temps.py
@brief Fonctions communes de gestion du temps pour le projet QAI.

@details
Ce module centralise la règle d'horodatage du projet : les dates manipulées par
les scripts sont produites en UTC. Les valeurs destinées aux colonnes MariaDB de
type DATETIME sont volontairement naïves, car MariaDB DATETIME ne conserve pas
l'information de fuseau horaire.

Les conversions vers l'heure locale doivent être faites uniquement au niveau de
l'affichage, par exemple dans Node-RED ou dans le navigateur du technicien.
"""

from datetime import datetime, timezone


FORMAT_MARIADB = "%Y-%m-%d %H:%M:%S"


def maintenant_utc() -> datetime:
    """
    @brief Retourne la date et l'heure courantes en UTC avec fuseau.

    @details
    Cette fonction sert de point d'entrée unique pour obtenir l'heure courante
    du projet. Elle retourne un objet timezone-aware afin de conserver
    explicitement l'information UTC tant que la date reste manipulée en Python.

    @return Date et heure courantes en UTC avec tzinfo UTC.
    """

    return datetime.now(timezone.utc)


def maintenant_utc_naif() -> datetime:
    """
    @brief Retourne la date et l'heure courantes en UTC sans fuseau.

    @details
    Les champs MariaDB DATETIME ne stockent pas le fuseau horaire. Cette fonction
    fournit donc une date UTC naïve, cohérente avec les valeurs relues depuis la
    base et utilisable pour les comparaisons avec les dates issues de MariaDB.

    @return Date et heure courantes en UTC sans tzinfo.
    """

    return maintenant_utc().replace(tzinfo=None)


def horodatage_utc_iso() -> str:
    """
    @brief Génère un horodatage UTC ISO 8601.

    @details
    Le format ISO 8601 est utilisé pour les messages MQTT afin d'indiquer
    clairement que l'horodatage transporté est en UTC.

    @return Horodatage UTC ISO 8601 avec suffixe +00:00.
    """

    return maintenant_utc().isoformat()


def horodatage_utc_mariadb() -> str:
    """
    @brief Génère un horodatage UTC compatible MariaDB DATETIME.

    @details
    La valeur retournée ne contient pas de fuseau horaire, mais elle représente
    bien une date UTC selon la convention du projet.

    @return Horodatage au format YYYY-MM-DD HH:MM:SS.
    """

    return maintenant_utc().strftime(FORMAT_MARIADB)


def convertir_timestamp_mqtt_mariadb(valeur) -> str:
    """
    @brief Convertit un timestamp MQTT en date UTC compatible MariaDB.

    @details
    Les boîtiers publient normalement un timestamp ISO 8601 UTC. La fonction
    accepte aussi les valeurs terminées par Z. Si le timestamp est absent,
    naïf ou invalide, la fonction applique les règles suivantes :
    - une date naïve reçue est considérée comme déjà exprimée en UTC ;
    - une date avec fuseau est convertie en UTC ;
    - une valeur absente ou invalide est remplacée par l'heure UTC de réception.

    @param valeur Timestamp reçu dans un payload MQTT.
    @return Date UTC au format YYYY-MM-DD HH:MM:SS pour MariaDB DATETIME.
    """

    if valeur:
        try:
            texte = str(valeur).strip().replace("Z", "+00:00")
            date = datetime.fromisoformat(texte)
            if date.tzinfo is None:
                date = date.replace(tzinfo=timezone.utc)
            return date.astimezone(timezone.utc).strftime(FORMAT_MARIADB)
        except ValueError:
            print(f"[AVERTISSEMENT] Timestamp MQTT invalide ignoré : {valeur}")

    return horodatage_utc_mariadb()
