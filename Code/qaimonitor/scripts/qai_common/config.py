#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file config.py
@brief Lecture centralisée de la configuration QAI Monitor.

@details
Ce module charge le fichier config/.env placé à côté des scripts du serveur
QAI Monitor. Il fournit des fonctions simples pour lire des variables
obligatoires ou optionnelles, sous forme de chaîne ou d'entier.

L'objectif est d'éviter de répéter la même logique de lecture du .env dans les
services reception_annonce_boitier.py, reception_status_boitier.py,
reception_mesures.py et surveillance_mesures.py.
"""

import os
from pathlib import Path
from dotenv import load_dotenv


REPERTOIRE_SCRIPT = Path(__file__).resolve().parents[1]
FICHIER_ENV = REPERTOIRE_SCRIPT / "config" / ".env"


if not FICHIER_ENV.exists():
    raise RuntimeError(f"Fichier .env introuvable : {FICHIER_ENV}")

load_dotenv(FICHIER_ENV)


def lire_env(nom: str) -> str:
    """
    @brief Lit une variable d'environnement obligatoire.

    @param nom Nom de la variable attendue dans le fichier .env.
    @return Valeur nettoyée de la variable.
    @throws RuntimeError Si la variable est absente ou vide.
    """

    valeur = os.getenv(nom)
    if valeur is None or valeur.strip() == "":
        raise RuntimeError(f"Variable absente dans le .env : {nom}")
    return valeur.strip()


def lire_env_optionnelle(nom: str, defaut: str) -> str:
    """
    @brief Lit une variable optionnelle avec une valeur par défaut.

    @param nom Nom de la variable recherchée.
    @param defaut Valeur utilisée si la variable est absente ou vide.
    @return Valeur lue ou valeur par défaut.
    """

    valeur = os.getenv(nom)
    if valeur is None or valeur.strip() == "":
        return defaut
    return valeur.strip()


def lire_env_int(nom: str, minimum: int | None = None) -> int:
    """
    @brief Lit une variable d'environnement entière obligatoire.

    @param nom Nom de la variable attendue.
    @param minimum Valeur minimale acceptée, ou None si aucun minimum n'est imposé.
    @return Valeur entière.
    @throws RuntimeError Si la variable est absente, vide, invalide ou trop petite.
    """

    valeur = lire_env(nom)
    try:
        entier = int(valeur)
    except ValueError as erreur:
        raise RuntimeError(f"Variable entière invalide dans le .env : {nom}={valeur}") from erreur

    if minimum is not None and entier < minimum:
        raise RuntimeError(f"Variable trop petite dans le .env : {nom}={entier}")
    return entier


def lire_env_int_optionnelle(nom: str, defaut: int, minimum: int | None = None) -> int:
    """
    @brief Lit une variable entière optionnelle avec valeur par défaut.

    @param nom Nom de la variable recherchée.
    @param defaut Valeur utilisée si la variable est absente ou vide.
    @param minimum Valeur minimale acceptée, ou None si aucun minimum n'est imposé.
    @return Entier lu ou valeur par défaut.
    @throws RuntimeError Si la valeur présente dans le .env n'est pas valide.
    """

    valeur = lire_env_optionnelle(nom, str(defaut))
    try:
        entier = int(valeur)
    except ValueError as erreur:
        raise RuntimeError(f"Variable entière invalide dans le .env : {nom}={valeur}") from erreur

    if minimum is not None and entier < minimum:
        raise RuntimeError(f"Variable trop petite dans le .env : {nom}={entier}")
    return entier
