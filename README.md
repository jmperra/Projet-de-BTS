# e6mqa

# Système de mesure de la qualité de l’air intérieur (QAI)

Projet BTS CIEL option IR — Session 2026

---

# Présentation du projet

Ce projet a pour objectif de développer un système complet de mesure de la qualité de l’air intérieur permettant :

- la mesure des concentrations de CO₂ et TVOC ;
- la supervision centralisée des mesures ;
- la gestion de campagnes de mesure ;
- la visualisation temps réel des données ;
- le pilotage distant des boîtiers ;
- l’archivage des mesures dans une base de données.

L’architecture repose sur un boîtier Raspberry Pi équipé d’un capteur Grove SGP30 communiquant avec un serveur central via MQTT sécurisé (TLS).

---
# Documentation technique

La documentation Doxygen du projet est publiée avec GitLab Pages :

https://e6mqa-e0e3d3.gitlab.io/


# Fonctionnalités principales

## Boîtier de mesure Raspberry Pi

Le boîtier permet :

- la lecture des mesures du capteur SGP30 ;
- l’envoi périodique des mesures ;
- l’affichage de l’état via LEDs ;
- la réception de commandes distantes ;
- le démarrage et l’arrêt de campagnes ;
- la calibration du capteur ;
- la communication sécurisée MQTT.

## Serveur de supervision

Le serveur assure :

- la réception des mesures ;
- l’enregistrement en base de données ;
- la gestion des boîtiers ;
- la gestion des campagnes ;
- l’interface technicien ;
- le dashboard de supervision ;
- l’export des données ;
- la surveillance des mesures.

---

# Architecture du projet

```text
Raspberry Pi QAI
│
├── Capteur Grove SGP30
├── LEDs d’état
├── Python
├── MQTT TLS
│
▼
Serveur MQTT Mosquitto
│
├── Services Python
├── MariaDB / MySQL
├── Node-RED
│
▼
Dashboard de supervision
```

---

# Technologies utilisées

## Matériel

- Raspberry Pi
- Capteur Grove SGP30
- LEDs de signalisation

## Logiciels

- Python 3.15
- Mosquitto MQTT
- Node-RED
- MariaDB / MySQL
- Debian Linux
- systemd
- Git
- Doxygen

---

# Structure du projet

```text
e6mqa/
│
├── Code/
│   ├── qai/
│   │   ├── scripts/
│   │   ├── modules/
│   │   ├── services/
│   │   └── tests/
│   │
│   ├── qaimonitor/
│   │   ├── scripts/
│   │   ├── services/
│   │   └── surveillance/
│   │
│   └── nodered/
│
├── docs/
│   ├── SysML/
│   ├── Doxygen/
│   └── journaux/
│
├── Trello/
│
└── README.md
```

---

# Topics MQTT utilisés

## Annonce des boîtiers

```text
qai/boitiers/annonce
```

## Statut des boîtiers

```text
qai/boitiers/<mac>/status
```

## Configuration des boîtiers

```text
qai/boitiers/<mac>/config
```

## Commandes envoyées aux boîtiers

```text
qai/boitiers/<mac>/cmd
```

## Publication des mesures

```text
qai/mesures/<mac>
```

---

# Base de données

Base utilisée :

```text
qai_db
```

## Tables principales

- technicien
- campagne_mesure
- boitier_qai
- piece
- mesure
- journal_technicien

---

# Installation du projet

## Clonage du dépôt

```bash
git clone https://gitlab.com/jeanmichel.perra/e6mqa.git
cd e6mqa
```

---

# Installation des dépendances Python

## Création d’un environnement virtuel

```bash
python3 -m venv /opt/venv
```

## Activation

```bash
source /opt/venv/bin/activate
```

## Installation des dépendances

```bash
pip install -r requirements.txt
```

---

# Services systemd

## Services du Raspberry Pi

Commande utilisée :

```bash
systemctl list-units --type=service --all | grep -i qai
```

Service détecté :

```text
qai.service
```

Description :

```text
Service boîtier QAI - mesures capteur et MQTT
```

## Commandes utiles

### Démarrer le service

```bash
sudo systemctl start qai.service
```

### Vérifier le statut

```bash
systemctl status qai.service
```

### Lire les logs

```bash
journalctl -u qai.service -f
```

---

## Services du serveur de monitoring

Commande utilisée :

```bash
systemctl list-units --type=service --all | grep -i qai
```

Services détectés :

```text
qaimonitor-annonces.service
qaimonitor-mesures.service
qaimonitor-status.service
qaimonitor-surveillance-mesures.service
```

Descriptions :

```text
Service reception annonces boitiers QAI
Service reception mesures QAI
Service réception status boîtiers QAI
QAI - Surveillance automatique des mesures
```

## Commandes utiles

### Vérifier un service

```bash
systemctl status qaimonitor-mesures.service
```

### Lire les logs

```bash
journalctl -u qaimonitor-mesures.service -f
```

### Redémarrer un service

```bash
sudo systemctl restart qaimonitor-mesures.service
```

---

# Tests MQTT

## Écoute des mesures

```bash
mosquitto_sub -h <serveur_mqtt> -p 8883 -t "qai/mesures/#"
```

## Écoute des annonces

```bash
mosquitto_sub -h <serveur_mqtt> -p 8883 -t "qai/boitiers/annonce"
```

## Écoute des statuts

```bash
mosquitto_sub -h <serveur_mqtt> -p 8883 -t "qai/boitiers/+/status"
```

## Envoi d’une commande START

```bash
mosquitto_pub -h <serveur_mqtt> -p 8883 \
-t "qai/boitiers/<mac>/cmd" \
-m '{"cmd":"START"}'
```

## Envoi d’une commande STOP

```bash
mosquitto_pub -h <serveur_mqtt> -p 8883 \
-t "qai/boitiers/<mac>/cmd" \
-m '{"cmd":"STOP"}'
```

---

# Sécurité

Le projet intègre plusieurs mécanismes de sécurité :

- communication MQTT chiffrée TLS ;
- durcissement Debian ;
- durcissement Raspberry Pi ;
- validation des données MQTT ;
- vérification de cohérence entre topic MQTT et MAC ;
- validation des types JSON reçus ;
- filtrage des données réseau ;
- authentification des techniciens ;
- séparation des rôles ;
- détection de secrets GitLab ;
- analyse SAST GitLab.

---

# Documentation

## Documentation Doxygen

La documentation technique est générée avec :

```bash
doxygen Doxyfile
```

## Documentation SysML

Les diagrammes SysML sont disponibles dans :

```text
docs/SysML
```

## Journaux de projet

Les journaux quotidiens sont disponibles dans :

```text
docs/journaux
```

---

# Développement

## Bonnes pratiques utilisées

- architecture modulaire ;
- séparation des responsabilités ;
- supervision systemd ;
- traitements non bloquants ;
- gestion des erreurs ;
- commentaires compatibles Doxygen ;
- factorisation du code ;
- validation des données MQTT ;
- tests unitaires matériels.

---

# État actuel du projet

## Fonctionnalités opérationnelles

- communication Raspberry ↔ serveur ;
- publication MQTT ;
- réception des mesures ;
- dashboard Node-RED ;
- gestion START / STOP ;
- calibration non bloquante ;
- enregistrement des mesures ;
- supervision systemd ;
- gestion multi-fichiers du code ;
- sécurisation des échanges MQTT ;
- surveillance automatique des mesures.

## Fonctionnalités en cours

- amélioration du dashboard ;
- gestion avancée multi-boîtiers ;
- export avancé des données ;
- amélioration de la calibration ;
- finalisation de la documentation.

---

# GitLab CI/CD

Le projet utilise les fonctionnalités GitLab :

- détection de secrets ;
- analyse SAST ;
- gestion Git ;
- historique des commits ;
- CI/CD GitLab.

---

# Auteur

Jean-Michel Perra  
BTS CIEL option IR — 2026

---

# Licence

Projet pédagogique réalisé dans le cadre du BTS CIEL.




ecout sur vmmonitor :
mosquitto_sub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u NomUtilisateur \
-P 'MotdePasse' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/annonce" \
-v