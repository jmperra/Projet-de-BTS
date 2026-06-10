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

https://e6mqa-e0e3d3.gitlab.io/index.html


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
Structure du dossier pour le volume OS

C:.
├───Capteur  : Datasheet du capteur
├───Code	 :Scripts du syteme de mesure
│   ├───qai	: Script du boitier QAI
│   │   └───scripts
│   │       ├───config	: .env a mettre à jour avec les credentials de MMosquitto pour les boitiers
│   │       ├───modules
│   │       ├───services
│   │       └───testsunitaires
│   ├───qaimonitor	: Script de la vm Monitoring
│   │   └───scripts
│   │       ├───config   : .env a mettre à jour avec les credentials de MMosquitto pour les boitiers + Mariadb
│   │      
│   └───qai_common 	: bibliothèque commune a déployer sur les deux systèmes
│       └───qai_common
├───Docs
│   ├───Doxygen		: documentation du code générée automatiquement
│   │   └───html
│   │  
│   ├───Manuel d'installation	: Manuel d'installation macro
│   ├───Manuels d utilisation	: Manuel d'utilisation pour admin et technnicien
│   │   
│   └───SysML	: archive Modelio + draw io
├───NodeRed		: json node red des dexu instances
├───Réseau		: fichier de configuration NFTABLE de proxmox
├───SQL			: dump de la structure de la base de données
├───Tests		: Résultats des tests unitaires
│   ├───backend vmMonitoring
│   ├───boitierQAI
│   └───NodeRed
├───Trello		: export Trello
└───VM			: J'ai essayé de vous mettre les différents fichiers de configurations. Ils comporte
    ├───script durcissement	: 
    ├───scripts pour nodered
    └───_Archive_ configuration des VM avec credentials.7z   Mot de passe dans le mail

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
# Documentation technique

## Documentation Doxygen

Documentation générée automatiquement :

* Documentation GitLab Pages : https://e6mqa-e0e3d3.gitlab.io/
* Documentation locale : `Docs/Doxygen/html/index.html`

Génération manuelle :

```bash
doxygen Doxyfile
```

## Guides de maintenance

La documentation de maintenance est organisée par système :

| Documentation                                                     | Description                                  |
| ----------------------------------------------------------------- | -------------------------------------------- |
| [Maintenance générale](Docs/Manuel_Maintenance/README.md)         | Vue d'ensemble des procédures de maintenance |
| [Composants communs](Docs/Manuel_Maintenance/commun/README.md)    | Outils et configurations communes            |
| [Boîtier QAI](Docs/Manuel_Maintenance/qai/README.md)              | Maintenance du Raspberry Pi QAI              |
| [VM Monitoring](Docs/Manuel_Maintenance/vmmonitoring/README.md)   | Mosquitto, MariaDB, Node-RED et supervision  |
| [VM Réplication](Docs/Manuel_Maintenance/vmreplication/README.md) | Réplication et PRA                           |
| [VM Home](Docs/Manuel_Maintenance/vmhome/README.md)               | Services d'infrastructure                    |
| [Proxmox](Docs/Manuel_Maintenance/opti2_proxmox/README.md)        | Configuration réseau et virtualisation       |

## Documentation utilisateur

* Guide d'installation et d'utilisation :
  `Docs/Manuels d utilisation/JM PERRA - Guide d installation et d utilisation.pdf`

## Documentation SysML

* Diagrammes Draw.io :
  `Docs/SysML/SyMl.drawio`
* Projet Modelio :
  `Docs/SysML/ModelioSysML.zip`


---


# Auteur

Jean-Michel Perra  
BTS CIEL option IR — 2026

---

# Licence

Projet pédagogique réalisé dans le cadre du BTS CIEL.
