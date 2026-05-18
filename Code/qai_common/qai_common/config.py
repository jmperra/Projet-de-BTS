#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file config.py
@brief Lecture centralisée de la configuration du projet QAI.

@details
Ce module charge le fichier .env utilisé par les services Python du projet QAI.
Le chemin du fichier .env n'est pas imposé par la bibliothèque, car la même
bibliothèque est utilisée par le boîtier Raspberry Pi et par le serveur de
monitoring.

Le chemin attendu est fourni par la variable d'environnement QAI_ENV_FILE.
Si cette variable n'est pas définie, le module tente une recherche de secours
dans les emplacements historiques du projet :
- /opt/qai/scripts/config/.env pour le boîtier ;
- /opt/qaimonitor/scripts/config/.env pour le serveur.

L'objectif est d'éviter de dupliquer la logique de lecture de configuration dans
les différents scripts applicatifs tout en gardant une bibliothèque commune
indépendante de l'arborescence de chaque application.
"""

import os
from pathlib import Path
from dotenv import load_dotenv


VARIABLE_ENV_CHEMIN = "QAI_ENV_FILE"
CHEMINS_ENV_DEFAUT = [
    Path("/opt/qai/scripts/config/.env"),
    Path("/opt/qaimonitor/scripts/config/.env"),
]


def trouver_fichier_env() -> Path:
    """
    @brief Détermine le fichier .env à charger.

    @details
    La fonction utilise en priorité la variable d'environnement QAI_ENV_FILE.
    Si elle n'est pas définie, elle cherche le premier fichier existant parmi les
    chemins historiques connus du projet.

    @return Chemin du fichier .env retenu.
    @throws RuntimeError Si aucun fichier .env valide n'est trouvé.
    """

    chemin_configure = os.getenv(VARIABLE_ENV_CHEMIN)
    if chemin_configure and chemin_configure.strip():
        fichier_env = Path(chemin_configure.strip()).expanduser()
        if fichier_env.exists():
            return fichier_env
        raise RuntimeError(f"Fichier .env introuvable : {fichier_env}")

    for fichier_env in CHEMINS_ENV_DEFAUT:
        if fichier_env.exists():
            return fichier_env

    chemins = ", ".join(str(chemin) for chemin in CHEMINS_ENV_DEFAUT)
    raise RuntimeError(f"Fichier .env introuvable. Définir {VARIABLE_ENV_CHEMIN} ou créer un fichier parmi : {chemins}")


FICHIER_ENV = trouver_fichier_env()
load_dotenv(FICHIER_ENV)


def lire_env(nom: str) -> str:
    """
    @brief Lit une variable d'environnement obligatoire.

    @param nom Nom de la variable attendue dans le fichier .env ou dans
    l'environnement du service.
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