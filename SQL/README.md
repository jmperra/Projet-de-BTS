# Structure de la base de données QAI

## Présentation

Ce répertoire contient le script SQL permettant de reconstruire la structure complète de la base de données du projet **QAI (Qualité de l'Air Intérieur)**.

La base de données est utilisée par :

* les services Python de supervision ;
* les flux Node-RED ;
* les interfaces technicien ;
* les tableaux de bord publics ;
* les procédures de suivi des campagnes de mesure.

---

# Contenu du répertoire

```text
SQL
│
└── structure_complete_qai_db.sql
```

---

# Description du fichier

## structure_complete_qai_db.sql

Ce script contient :

* la création de la base de données ;
* la création des tables ;
* les clés primaires ;
* les clés étrangères ;
* les index ;
* les contraintes d'intégrité.

Il permet de reconstruire une base vierge compatible avec l'ensemble du système QAI.

---

# Base de données utilisée

Nom de la base :

```text
qai_db
```

---

# Tables principales

## technicien

Gestion des utilisateurs techniciens.

Contient notamment :

* identité ;
* authentification ;
* habilitations.

---

## campagne_mesure

Gestion des campagnes de mesure.

Contient notamment :

* dates de début et de fin ;
* seuils CO₂ ;
* paramètres de campagne.

---

## boitier_qai

Inventaire des boîtiers déployés.

Contient notamment :

* adresse MAC ;
* nom ;
* version ;
* état d'appairage.

---

## piece

Référentiel des pièces surveillées.

Contient notamment :

* nom de la pièce ;
* localisation ;
* rattachement à une campagne.

---

## mesure

Historique des mesures réalisées.

Contient notamment :

* date et heure ;
* CO₂ ;
* TVOC ;
* qualité de l'air calculée.

---

## journal_technicien

Journalisation des actions réalisées par les techniciens.

Permet :

* la traçabilité ;
* l'audit ;
* le suivi des opérations.

---

# Création de la base

## MariaDB / MySQL

Création à partir du script :

```bash
mysql -u root -p < structure_complete_qai_db.sql
```

Ou :

```bash
mysql -u root -p
```

Puis :

```sql
source structure_complete_qai_db.sql;
```

---

# Vérification

Liste des tables :

```sql
USE qai_db;
SHOW TABLES;
```

Structure d'une table :

```sql
DESCRIBE mesure;
```

Relations :

```sql
SHOW CREATE TABLE mesure;
```

---

# Sauvegarde

Export de la structure uniquement :

```bash
mysqldump \
--no-data \
-u root \
-p \
qai_db \
> structure_complete_qai_db.sql
```

---

# Utilisation dans le projet

La base de données est utilisée par :

## Services Python

```text
Code/qaimonitor/scripts/
Code/qai_common/
```

---

## Interfaces Node-RED

```text
NodeRed/flows_metier.json
NodeRed/flows_public.json
```

---

## Documentation technique

Documentation Doxygen :

https://e6mqa-e0e3d3.gitlab.io/

Documentation de maintenance :

```text
Docs/Manuel_Maintenance/vmmonitoring/
```

Documentation Node-RED :

```text
NodeRed/README.md
```

---

# Précautions

Le fichier présent dans ce répertoire contient uniquement la structure de la base.

Aucune donnée métier, mesure, campagne ou information utilisateur ne doit être versionnée dans le dépôt Git.

Les sauvegardes contenant des données réelles doivent être stockées séparément et protégées conformément aux règles de sécurité du projet.

---

# Auteur

Jean-Michel Perra

BTS CIEL option IR — Session 2026
