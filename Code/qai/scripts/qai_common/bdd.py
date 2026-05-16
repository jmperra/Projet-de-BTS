#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file bdd.py
@brief Connexion MariaDB commune aux services QAI Monitor.

@details
Ce module centralise la création de connexion MariaDB/MySQL à partir des
variables du fichier .env. Les services gardent ainsi uniquement leur logique
métier et ne répètent plus les paramètres host, port, database, user et password.
"""

import mysql.connector

from Code.qai.scripts.qai_common.config import lire_env, lire_env_int


MYSQL_HOST = lire_env("MYSQL_HOST")
MYSQL_PORT = lire_env_int("MYSQL_PORT", 1)
MYSQL_DATABASE = lire_env("MYSQL_DATABASE")
MYSQL_USER = lire_env("MYSQL_USER")
MYSQL_PASSWORD = lire_env("MYSQL_PASSWORD")


def connecter_bdd():
    """
    @brief Ouvre une connexion à la base MariaDB QAI.

    @return Objet connexion MariaDB utilisable avec mysql.connector.
    @throws mysql.connector.Error Si la connexion échoue.
    """

    return mysql.connector.connect(host=MYSQL_HOST, port=MYSQL_PORT, database=MYSQL_DATABASE, user=MYSQL_USER, password=MYSQL_PASSWORD)
