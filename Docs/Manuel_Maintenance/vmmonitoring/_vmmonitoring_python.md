# Fiche installation de Python 3.15 et des bibliothèques QAI sur la VM de monitoring

## Présentation

La VM de monitoring du projet QAI héberge la partie serveur de l'application. Elle exécute les scripts Python qui reçoivent les annonces des boîtiers, les mesures, les statuts et la surveillance des mesures.

Le système conserve son Python Debian. Une version spécifique de Python est installée séparément dans `/opt/python/3.15`. Le projet serveur utilise ensuite un environnement virtuel dédié situé dans `/opt/qaimonitor/venv`.

---

# Objectifs

Cette installation permet :

- de conserver le Python système sans modifier `/usr/bin/python3` ;
- d'utiliser Python 3.15 pour les scripts du serveur QAI ;
- d'isoler les bibliothèques du projet dans un environnement virtuel ;
- d'exécuter les traitements Python via des services systemd ;
- de faciliter les contrôles, les redémarrages et le dépannage.

---

# Arborescence observée dans `/opt`

Commande utilisée :

```bash
cd /opt
tree -d
```

Éléments principaux  :

```text
/opt
├── nodered
├── nodered-public
├── python
│   └── 3.15
├── qai_common
└── qaimonitor
    ├── scripts
    │   ├── config
    │   ├── logs
    │   └── __pycache__
    └── venv
        ├── bin
        ├── include
        └── lib
            └── python3.15
                └── site-packages
```

Le serveur Python du projet QAI est  installé dans :

```text
/opt/qaimonitor
```

L'environnement virtuel utilisé par les scripts serveur est :

```text
/opt/qaimonitor/venv
```

---

# Vérification du Python système

Commande :

```bash
python3 --version
which python3
```

Résultat attendu :

```text
/usr/bin/python3
```

Le Python système doit rester celui fourni par Debian. Il ne doit pas être remplacé.

---

# Python 3.15 installé dans `/opt`

Python 3.15 est installé dans :

```text
/opt/python/3.15
```

Commande de contrôle :

```bash
/opt/python/3.15/bin/python3.15 --version
```

Résultat attendu :

```text
Python 3.15.0b1
```

Cette installation est indépendante du Python système.

---

# Pourquoi ne pas remplacer le Python système ?

Sur Debian, Python est utilisé par plusieurs composants système :

- gestionnaire de paquets ;
- scripts d'administration ;
- services système ;
- outils réseau ;
- modules installés avec `apt`.

Modifier `/usr/bin/python3` pourrait provoquer des erreurs système. La solution retenue consiste donc à installer Python 3.15 dans `/opt/python/3.15`, puis à utiliser un environnement virtuel dédié au serveur QAI.

---

# Création de l'environnement virtuel serveur

Créer le répertoire du projet serveur :

```bash
sudo mkdir -p /opt/qaimonitor
```

Créer l'environnement virtuel :

```bash
/opt/python/3.15/bin/python3.15 -m venv /opt/qaimonitor/venv
```

L'environnement virtuel est installé dans :

```text
/opt/qaimonitor/venv
```

---

# Vérification de l'environnement virtuel

Activer l'environnement :

```bash
source /opt/qaimonitor/venv/bin/activate
```

Contrôler le Python utilisé :

```bash
which python
python --version
```

Résultat attendu :

```text
/opt/qaimonitor/venv/bin/python
Python 3.15.0b1
```

Désactiver l'environnement :

```bash
deactivate
```

---

# Récupération du code du projet

Le code source du projet est disponible sur GitLab dans les releases :

```text
https://gitlab.com/jeanmichel.perra/e6mqa/-/releases
```

Le code serveur est placé dans :

```text
/opt/qaimonitor/scripts
```

La bibliothèque commune du projet est placée dans :

```text
/opt/qai_common
```

Arborescence utile :

```text
/opt
├── python/3.15
├── qai_common
└── qaimonitor
    ├── scripts
    │   ├── config
    │   └── logs
    └── venv
```

---

# Installation des bibliothèques Python serveur

Activer l'environnement virtuel :

```bash
source /opt/qaimonitor/venv/bin/activate
```

Mettre à jour les outils Python :

```bash
pip install --upgrade pip setuptools
```

Installer les bibliothèques nécessaires au serveur :

```bash
pip install paho-mqtt python-dotenv mysql-connector-python
```

Installer la bibliothèque commune du projet :

```bash
pip install -e /opt/qai_common
```

Désactiver l'environnement :

```bash
deactivate
```

---

# Bibliothèques installées

Commande de contrôle :

```bash
source /opt/qaimonitor/venv/bin/activate
pip list
deactivate
```

Bibliothèques principales observées dans l'environnement virtuel :

| Bibliothèque | Version observée | Rôle |
|---|---:|---|
| `paho-mqtt` | 2.1.0 | Réception des messages MQTT des boîtiers |
| `python-dotenv` | 1.2.2 | Chargement des paramètres depuis les fichiers `.env` |
| `mysql-connector-python` | 9.7.0 | Connexion à MariaDB/MySQL |
| `qai-common` | 0.1.0 | Fonctions communes du projet QAI |
| `pip` | 26.1.1 | Gestion des paquets Python |

---

# Vérification des imports Python

Activer l'environnement :

```bash
source /opt/qaimonitor/venv/bin/activate
```

Tester les bibliothèques principales :

```bash
python -c "import paho.mqtt.client; print('paho-mqtt OK')"
python -c "import dotenv; print('python-dotenv OK')"
python -c "import mysql.connector; print('mysql-connector-python OK')"
python -c "import qai_common; print('qai-common OK')"
```

Désactiver :

```bash
deactivate
```

Aucune erreur ne doit apparaître.

---

# Scripts Python du serveur de monitoring

Les scripts du serveur sont placés dans :

```text
/opt/qaimonitor/scripts
```

Scripts lancés par systemd :

| Script | Rôle |
|---|---|
| `reception_annonce_boitier.py` | Réception des annonces MQTT des boîtiers |
| `reception_mesures.py` | Réception des mesures QAI |
| `reception_status_boitier.py` | Réception des statuts des boîtiers |
| `surveillance_mesures.py` | Surveillance de la fraîcheur des mesures |

---

# Services systemd du serveur

Le serveur utilise plusieurs services systemd, un par traitement Python.

Services observés :

```text
qaimonitor-annonces.service
qaimonitor-mesures.service
qaimonitor-status.service
qaimonitor-surveillance-mesures.service
```

Processus observés :

```text
/opt/qaimonitor/venv/bin/python -u /opt/qaimonitor/scripts/reception_annonce_boitier.py
/opt/qaimonitor/venv/bin/python -u /opt/qaimonitor/scripts/reception_mesures.py
/opt/qaimonitor/venv/bin/python -u /opt/qaimonitor/scripts/reception_status_boitier.py
/opt/qaimonitor/venv/bin/python /opt/qaimonitor/scripts/surveillance_mesures.py
```

Les services utilisent explicitement :

```text
/opt/qaimonitor/venv/bin/python
```

Ils n'utilisent donc pas le Python système `/usr/bin/python3`.

---

# Exemple de service systemd

Exemple pour le service de réception des annonces :

```ini
[Unit]
Description=QAI Monitor - réception des annonces boîtiers
After=network-online.target mariadb.service mosquitto.service
Wants=network-online.target

[Service]
Type=simple
User=adminmonitor
Group=adminmonitor
WorkingDirectory=/opt/qaimonitor/scripts
ExecStart=/opt/qaimonitor/venv/bin/python -u /opt/qaimonitor/scripts/reception_annonce_boitier.py
Restart=always
RestartSec=10
StandardOutput=journal
StandardError=journal
SyslogIdentifier=qaimonitor-annonces

[Install]
WantedBy=multi-user.target
```

Le même principe est appliqué aux autres scripts serveur.

---

# Activation et redémarrage des services

Recharger systemd après modification d'un service :

```bash
sudo systemctl daemon-reload
```

Activer les services au démarrage :

```bash
sudo systemctl enable qaimonitor-annonces.service
sudo systemctl enable qaimonitor-mesures.service
sudo systemctl enable qaimonitor-status.service
sudo systemctl enable qaimonitor-surveillance-mesures.service
```

Démarrer les services :

```bash
sudo systemctl start qaimonitor-annonces.service
sudo systemctl start qaimonitor-mesures.service
sudo systemctl start qaimonitor-status.service
sudo systemctl start qaimonitor-surveillance-mesures.service
```

Redémarrer les services :

```bash
sudo systemctl restart qaimonitor-annonces.service
sudo systemctl restart qaimonitor-mesures.service
sudo systemctl restart qaimonitor-status.service
sudo systemctl restart qaimonitor-surveillance-mesures.service
```

---

# Contrôle des services

Contrôler un service précis :

```bash
systemctl status qaimonitor-annonces.service
systemctl status qaimonitor-mesures.service
systemctl status qaimonitor-status.service
systemctl status qaimonitor-surveillance-mesures.service
```

Afficher la configuration complète d'un service :

```bash
sudo systemctl cat qaimonitor-annonces.service
sudo systemctl cat qaimonitor-mesures.service
sudo systemctl cat qaimonitor-status.service
sudo systemctl cat qaimonitor-surveillance-mesures.service
```

Afficher tous les services QAI détectés dans l'état systemd :

```bash
systemctl status | grep qai
```

Résultat observé :

```text
qaimonitor-annonces.service
qaimonitor-mesures.service
qaimonitor-status.service
qaimonitor-surveillance-mesures.service
```

---

# Correction de commande

La commande suivante est incorrecte :

```bash
systemctl status | qai
```

Elle provoque l'erreur :

```text
bash: qai : commande introuvable
```

Explication : après le caractère `|`, le shell attend une commande. Ici, `qai` est interprété comme une commande, mais elle n'existe pas.

La bonne commande est :

```bash
systemctl status | grep qai
```

On peut aussi utiliser :

```bash
systemctl list-units '*qai*'
systemctl list-units 'qaimonitor-*'
```

---

# Journaux des services

Afficher les journaux d'un service :

```bash
journalctl -u qaimonitor-annonces.service
journalctl -u qaimonitor-mesures.service
journalctl -u qaimonitor-status.service
journalctl -u qaimonitor-surveillance-mesures.service
```

Suivre les journaux en direct :

```bash
journalctl -u qaimonitor-annonces.service -f
journalctl -u qaimonitor-mesures.service -f
journalctl -u qaimonitor-status.service -f
journalctl -u qaimonitor-surveillance-mesures.service -f
```

Afficher les journaux récents de tous les services QAI Monitor :

```bash
journalctl -u qaimonitor-annonces.service -u qaimonitor-mesures.service -u qaimonitor-status.service -u qaimonitor-surveillance-mesures.service -n 100
```

Suivre tous les journaux QAI Monitor en direct :

```bash
journalctl -u qaimonitor-annonces.service -u qaimonitor-mesures.service -u qaimonitor-status.service -u qaimonitor-surveillance-mesures.service -f
```

---

# Éléments de contrôle attendus

Le bon fonctionnement est confirmé si :

- les services `qaimonitor-*` sont actifs ;
- les processus utilisent `/opt/qaimonitor/venv/bin/python` ;
- les scripts du répertoire `/opt/qaimonitor/scripts` sont lancés ;
- les imports Python ne génèrent aucune erreur ;
- les messages MQTT des boîtiers sont reçus ;
- les mesures sont enregistrées en base ;
- les statuts des boîtiers sont mis à jour ;
- la surveillance des mesures fonctionne.

---

# Commandes de contrôle récapitulatives

## Python système

```bash
python3 --version
which python3
```

## Python 3.15 installé dans `/opt`

```bash
/opt/python/3.15/bin/python3.15 --version
```

## Environnement virtuel serveur

```bash
source /opt/qaimonitor/venv/bin/activate
which python
python --version
deactivate
```

## Bibliothèques serveur

```bash
source /opt/qaimonitor/venv/bin/activate
pip list
deactivate
```

## Imports Python

```bash
source /opt/qaimonitor/venv/bin/activate
python -c "import paho.mqtt.client; print('paho-mqtt OK')"
python -c "import dotenv; print('python-dotenv OK')"
python -c "import mysql.connector; print('mysql-connector-python OK')"
python -c "import qai_common; print('qai-common OK')"
deactivate
```

## Services QAI Monitor

```bash
systemctl status | grep qai
systemctl list-units '*qai*'
systemctl list-units 'qaimonitor-*'
```

## Journaux

```bash
journalctl -u qaimonitor-annonces.service -f
journalctl -u qaimonitor-mesures.service -f
journalctl -u qaimonitor-status.service -f
journalctl -u qaimonitor-surveillance-mesures.service -f
```

---

# Procédure de dépannage

| Problème | Vérification | Correction possible |
|---|---|---|
| Mauvais Python utilisé | `which python` | Activer `/opt/qaimonitor/venv` |
| Python système modifié | `which python3` | Ne pas modifier `/usr/bin/python3` |
| Bibliothèque absente | `pip list` | Réinstaller dans le venv serveur |
| Erreur d'import | `python -c "import module"` | Installer le module manquant |
| Service arrêté | `systemctl status qaimonitor-...` | `sudo systemctl restart qaimonitor-...` |
| Erreur au démarrage | `journalctl -u qaimonitor-...` | Lire les journaux du service concerné |
| Service non activé | `systemctl is-enabled qaimonitor-...` | `sudo systemctl enable qaimonitor-...` |
| Commande avec pipe incorrecte | `systemctl status \| qai` | Utiliser `systemctl status \| grep qai` |
| Base de données inaccessible | logs du service mesures | Vérifier MariaDB/MySQL et la configuration |
| Broker MQTT inaccessible | logs annonces/mesures/status | Vérifier Mosquitto et les paramètres MQTT |

---

# Fichiers et répertoires importants

| Chemin | Rôle |
|---|---|
| `/usr/bin/python3` | Python système Debian |
| `/opt/python/3.15` | Installation indépendante de Python 3.15 |
| `/opt/python/3.15/bin/python3.15` | Exécutable Python 3.15 |
| `/opt/qaimonitor` | Répertoire principal du serveur QAI Monitor |
| `/opt/qaimonitor/venv` | Environnement virtuel Python du serveur |
| `/opt/qaimonitor/venv/bin/python` | Python utilisé par les services serveur |
| `/opt/qaimonitor/scripts` | Scripts Python du serveur |
| `/opt/qaimonitor/scripts/config` | Configuration des scripts serveur |
| `/opt/qaimonitor/scripts/logs` | Répertoire de logs applicatifs si utilisé |
| `/opt/qai_common` | Bibliothèque commune du projet |
| `/etc/systemd/system/qaimonitor-annonces.service` | Service de réception des annonces |
| `/etc/systemd/system/qaimonitor-mesures.service` | Service de réception des mesures |
| `/etc/systemd/system/qaimonitor-status.service` | Service de réception des statuts |
| `/etc/systemd/system/qaimonitor-surveillance-mesures.service` | Service de surveillance des mesures |
| `/var/log/journal` | Journaux systemd |

---

# Synthèse

La VM de monitoring conserve le Python système Debian :

```text
/usr/bin/python3
```

Une version indépendante de Python est installée dans :

```text
/opt/python/3.15
```

Le serveur QAI Monitor utilise l'environnement virtuel :

```text
/opt/qaimonitor/venv
```

Les services systemd lancent les scripts avec :

```text
/opt/qaimonitor/venv/bin/python
```

Les services actifs observés sont :

```text
qaimonitor-annonces.service
qaimonitor-mesures.service
qaimonitor-status.service
qaimonitor-surveillance-mesures.service
```

Cette organisation isole les traitements Python du serveur QAI du système Debian, tout en assurant un démarrage automatique et une supervision par systemd.
