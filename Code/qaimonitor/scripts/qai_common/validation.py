#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file validation.py
@brief Fonctions de validation communes aux services QAI Monitor.

@details
Ce module contient les contrôles simples utilisés par plusieurs services :
normalisation d'adresse MAC, validation du format MAC, conversion d'entiers,
nettoyage de texte, validation réseau et bornage de valeurs numériques.
"""

import ipaddress
import re


def normaliser_mac(mac: str) -> str:
    """
    @brief Normalise une adresse MAC au format AA:BB:CC:DD:EE:FF.

    @param mac Adresse MAC reçue depuis MQTT ou depuis la base.
    @return Adresse MAC en majuscules avec séparateurs deux-points.
    """

    return str(mac).strip().upper().replace("-", ":")


def mac_valide(mac: str) -> bool:
    """
    @brief Vérifie qu'une adresse MAC respecte le format AA:BB:CC:DD:EE:FF.

    @param mac Adresse MAC normalisée.
    @return True si la MAC est valide, False sinon.
    """

    return re.match(r"^[0-9A-F]{2}(:[0-9A-F]{2}){5}$", mac) is not None


def normaliser_mac_topic(mac: str) -> str:
    """
    @brief Normalise une adresse MAC pour l'utiliser dans un topic MQTT.

    @param mac Adresse MAC au format classique ou avec séparateurs tirets.
    @return Adresse MAC en majuscules avec séparateurs tirets.
    @throws ValueError Si l'adresse MAC est invalide.
    """

    mac_normalisee = normaliser_mac(mac)
    if not mac_valide(mac_normalisee):
        raise ValueError(f"Adresse MAC invalide : {mac}")
    return mac_normalisee.replace(":", "-")


def convertir_entier_ou_none(valeur) -> int | None:
    """
    @brief Convertit une valeur en entier ou retourne None.

    @param valeur Valeur à convertir.
    @return Entier converti, ou None si la valeur est absente ou invalide.
    """

    if valeur is None:
        return None
    try:
        return int(valeur)
    except (TypeError, ValueError):
        return None


def borner_entier(valeur, minimum: int, maximum: int, defaut: int) -> int:
    """
    @brief Convertit une valeur en entier borné.

    @param valeur Valeur à convertir.
    @param minimum Valeur minimale autorisée.
    @param maximum Valeur maximale autorisée.
    @param defaut Valeur utilisée si la conversion échoue.
    @return Entier converti et limité entre minimum et maximum.
    """

    try:
        entier = int(valeur)
    except (TypeError, ValueError):
        return defaut
    return max(minimum, min(entier, maximum))


def nettoyer_texte(valeur, defaut: str | None, longueur_max: int = 64) -> str | None:
    """
    @brief Nettoie un champ texte reçu depuis MQTT.

    @param valeur Valeur à nettoyer.
    @param defaut Valeur utilisée si le champ est absent ou vide.
    @param longueur_max Longueur maximale conservée.
    @return Texte nettoyé, tronqué ou valeur par défaut.
    """

    if valeur is None:
        return defaut
    texte = str(valeur).strip()
    if texte == "":
        return defaut
    return texte[:longueur_max]


def nettoyer_hostname(valeur) -> str | None:
    """
    @brief Nettoie et valide un nom d'hôte réseau.

    @param valeur Nom d'hôte reçu depuis MQTT.
    @return Nom d'hôte nettoyé, ou None si la valeur est absente ou invalide.
    """

    hostname = nettoyer_texte(valeur, None, 64)
    if hostname is None:
        return None

    if not re.match(r"^[A-Za-z0-9.-]{1,64}$", hostname):
        print(f"[ERREUR] Hostname invalide ignoré : {hostname}")
        return None

    if hostname.startswith("-") or hostname.endswith("-") or ".." in hostname:
        print(f"[ERREUR] Hostname mal formé ignoré : {hostname}")
        return None

    return hostname


def nettoyer_ip(valeur) -> str | None:
    """
    @brief Nettoie et valide une adresse IP.

    @param valeur Adresse IPv4 ou IPv6 reçue depuis MQTT.
    @return Adresse IP normalisée, ou None si la valeur est absente ou invalide.
    """

    ip = nettoyer_texte(valeur, None, 45)
    if ip is None:
        return None

    try:
        return str(ipaddress.ip_address(ip))
    except ValueError:
        print(f"[ERREUR] Adresse IP invalide ignorée : {ip}")
        return None


def verifier_valeur_autorisee(valeur, valeurs_autorisees: list[str], defaut: str, nom_champ: str) -> str:
    """
    @brief Vérifie qu'une valeur appartient à une liste de valeurs autorisées.

    @param valeur Valeur à contrôler.
    @param valeurs_autorisees Liste des valeurs acceptées.
    @param defaut Valeur retournée si la valeur est absente ou invalide.
    @param nom_champ Nom du champ utilisé dans le message d'erreur.
    @return Valeur validée, ou valeur par défaut.
    """

    if valeur is None:
        return defaut

    if valeur not in valeurs_autorisees:
        print(f"[ERREUR] {nom_champ} invalide ignoré : {valeur}")
        return defaut

    return valeur