# Fiche installation de Python 3.15 et des bibliothèques du projet QAI

## Présentation

Le Raspberry Pi du projet QAI est installé avec **Raspberry Pi OS basé sur Debian 13**.

Le système possède déjà une version de Python utilisée par Debian. Pour ne pas modifier le fonctionnement du système, une version spécifique de Python a été installée séparément dans `/opt/python/3.15`.

Le projet QAI utilise ensuite un environnement virtuel dédié situé dans `/opt/qai/venv315`.

---

# Objectifs

Cette installation permet :

- de conserver le Python système ;
- d'installer Python 3.15 sans remplacer `/usr/bin/python3` ;
- d'isoler les bibliothèques du projet QAI ;
- d'utiliser un environnement Python stable pour le service du boîtier ;
- de faciliter la maintenance et les contrôles.

---

# Vérification du Python système

Commande :

```bash
python3 --version
which python3
```

Résultat observé :

```text
Python 3.13.5
/usr/bin/python3
```

Le Python système est donc toujours celui fourni par Debian.

Il ne doit pas être remplacé.

---

# Installation de Python 3.15 dans /opt

Python 3.15 est installé dans :

```text
/opt/python/3.15
```

La compilation a été réalisée avec le préfixe suivant :

```text
--prefix=/opt/python/3.15
```

et avec l'option :

```text
--enable-optimizations
```

Cela permet d'installer Python dans un répertoire indépendant du système.

Commande de contrôle :

```bash
/opt/python/3.15/bin/python3.15 --version
```

Résultat observé :

```text
Python 3.15.0b1
```

---

# Pourquoi ne pas remplacer le Python système ?

Sur Debian, Python est utilisé par de nombreux outils système :

- gestionnaire de paquets ;
- scripts d'administration ;
- services système ;
- outils réseau ;
- modules installés avec `apt`.

Remplacer `/usr/bin/python3` pourrait rendre certains outils inutilisables.

La solution retenue est donc d'installer Python 3.15 dans `/opt`, puis d'utiliser un environnement virtuel pour le projet QAI.

---

# Dépendances de compilation

Sur un Raspberry Pi OS fraîchement installé, les paquets suivants sont nécessaires pour compiler Python :

```bash
sudo apt update
sudo apt upgrade -y
```

```bash
sudo apt install -y build-essential libssl-dev zlib1g-dev libncurses5-dev libncursesw5-dev libreadline-dev libsqlite3-dev libgdbm-dev libdb5.3-dev libbz2-dev libexpat1-dev liblzma-dev tk-dev libffi-dev wget
```

---

# Téléchargement et compilation de Python

Se placer dans `/tmp` :

```bash
cd /tmp
```

Télécharger les sources :

```bash
wget https://www.python.org/ftp/python/3.15.0/Python-3.15.0b1.tgz
```

Décompresser :

```bash
tar -xzf Python-3.15.0b1.tgz
cd Python-3.15.0b1
```

Configurer la compilation :

```bash
./configure --prefix=/opt/python/3.15 --enable-optimizations
```

Compiler :

```bash
make -j$(nproc)
```

Installer :

```bash
sudo make install
```

---

# Création de l'environnement virtuel QAI

Créer le répertoire du projet :

```bash
sudo mkdir -p /opt/qai
```

Créer l'environnement virtuel :

```bash
/opt/python/3.15/bin/python3.15 -m venv /opt/qai/venv315
```

L'environnement virtuel est installé dans :

```text
/opt/qai/venv315
```

---

# Vérification de l'environnement virtuel

Activer l'environnement :

```bash
source /opt/qai/venv315/bin/activate
```

Contrôler le Python utilisé :

```bash
which python
python --version
```

Résultat observé :

```text
/opt/qai/venv315/bin/python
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

Le code du boîtier QAI est placé dans :

```text
/opt/qai/scripts
```

La bibliothèque commune du projet est placée dans :

```text
/opt/qai_common
```

Arborescence utile :

```text
/opt
├── python/3.15
├── qai
│   ├── scripts
│   └── venv315
└── qai_common
```

---

# Installation des bibliothèques Python

Activer l'environnement virtuel :

```bash
source /opt/qai/venv315/bin/activate
```

Mettre à jour les outils Python :

```bash
pip install --upgrade pip setuptools
```

Installer les bibliothèques nécessaires :

```bash
pip install paho-mqtt python-dotenv adafruit-circuitpython-sgp30 gpiozero RPi.GPIO sysv_ipc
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
source /opt/qai/venv315/bin/activate
pip list
deactivate
```

Bibliothèques principales observées :

| Bibliothèque | Version | Rôle |
|---|---:|---|
| `paho-mqtt` | 2.1.0 | Communication MQTT |
| `python-dotenv` | 1.2.2 | Chargement des fichiers `.env` |
| `adafruit-circuitpython-sgp30` | 3.0.16 | Pilotage du capteur SGP30 |
| `gpiozero` | 2.0.1 | Pilotage des 3 LEDs d'état raccordées directement aux GPIO |
| `RPi.GPIO` | 0.7.1 |  Accès bas niveau aux broches GPIO du Raspberry Pi|
| `sysv_ipc` | 1.2.0 | Communication inter-processus |
| `qai-common` | 0.1.0 | Fonctions communes du projet |

---

# Vérification des imports Python

Activer l'environnement :

```bash
source /opt/qai/venv315/bin/activate
```

Tester les bibliothèques :

```bash
python -c "import paho.mqtt.client; print('paho-mqtt OK')"
python -c "import dotenv; print('python-dotenv OK')"
python -c "import adafruit_sgp30; print('SGP30 OK')"
python -c "import gpiozero; print('gpiozero OK')"
python -c "import RPi.GPIO; print('RPi.GPIO OK')"
```

Désactiver :

```bash
deactivate
```

Aucune erreur ne doit apparaître.

---

# Configuration du service QAI

Le programme du boîtier QAI est lancé automatiquement par le service systemd :

```text
/etc/systemd/system/qai.service
```

Contenu du service :

```ini
[Unit]
Description=Service boîtier QAI - mesures capteur et MQTT
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=adminmonitor
Group=adminmonitor
WorkingDirectory=/opt/qai/scripts
ExecStart=/opt/qai/venv315/bin/python -u /opt/qai/scripts/main.py
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Le service utilise explicitement :

```text
/opt/qai/venv315/bin/python
```

Il n'utilise donc pas le Python système `/usr/bin/python3`.

---

# Configuration des journaux du service

Un fichier de surcharge systemd est présent :

```text
/etc/systemd/system/qai.service.d/override.conf
```

Contenu :

```ini
[Service]
StandardOutput=journal
StandardError=journal
SyslogIdentifier=qai-boitier-d83adddd1644
```

Ce fichier permet d'envoyer les sorties du programme dans le journal systemd avec l'identifiant :

```text
qai-boitier-d83adddd1644
```

---

# Activation du service

Recharger systemd après modification du service :

```bash
sudo systemctl daemon-reload
```

Activer le service au démarrage :

```bash
sudo systemctl enable qai
```

Démarrer le service :

```bash
sudo systemctl start qai
```

Redémarrer le service :

```bash
sudo systemctl restart qai
```

---

# Contrôle du service

Afficher la configuration complète du service :

```bash
sudo systemctl cat qai
```

Contrôler son état :

```bash
systemctl status qai
```

État observé :

```text
Active: active (running)
Loaded: loaded (/etc/systemd/system/qai.service; enabled)
Main PID: python
```

Afficher les journaux :

```bash
journalctl -u qai
```

Suivre les journaux en direct :

```bash
journalctl -u qai -f
```

---

# Éléments de contrôle attendus

Dans les journaux, on doit observer :

```text
CO2=... ppm | TVOC=... ppb
[MESURE] {...}
[STATUS] {...}
```

Cela confirme que :

- le service est lancé ;
- Python 3.15 fonctionne ;
- les bibliothèques sont disponibles ;
- le capteur est lu correctement ;
- les mesures sont produites ;
- l'application QAI tourne en continu.

---

# Commandes de contrôle récapitulatives

## Python système

```bash
python3 --version
which python3
```

Résultat attendu :

```text
Python 3.13.5
/usr/bin/python3
```

## Python QAI

```bash
/opt/python/3.15/bin/python3.15 --version
```

Résultat attendu :

```text
Python 3.15.0b1
```

## Environnement virtuel

```bash
source /opt/qai/venv315/bin/activate
which python
python --version
deactivate
```

Résultat attendu :

```text
/opt/qai/venv315/bin/python
Python 3.15.0b1
```

## Bibliothèques

```bash
source /opt/qai/venv315/bin/activate
pip list
deactivate
```

## Service QAI

```bash
sudo systemctl cat qai
systemctl status qai
journalctl -u qai -f
```

---

# Procédure de dépannage

| Problème | Vérification | Correction possible |
|---|---|---|
| Mauvais Python utilisé | `which python` | Activer `/opt/qai/venv315` |
| Python système modifié | `which python3` | Ne pas modifier `/usr/bin/python3` |
| Bibliothèque absente | `pip list` | Réinstaller dans le venv |
| Erreur d'import | `python -c "import module"` | Installer le module manquant |
| Service arrêté | `systemctl status qai` | `sudo systemctl restart qai` |
| Erreur au démarrage | `journalctl -u qai` | Lire les logs |
| Service non activé | `systemctl is-enabled qai` | `sudo systemctl enable qai` |
| Réseau non prêt | `network-online.target` | Vérifier NetworkManager |

---

# Fichiers et répertoires importants

| Chemin | Rôle |
|---|---|
| `/usr/bin/python3` | Python système Debian |
| `/opt/python/3.15` | Installation indépendante de Python 3.15 |
| `/opt/python/3.15/bin/python3.15` | Exécutable Python 3.15 |
| `/opt/qai/venv315` | Environnement virtuel du projet |
| `/opt/qai/venv315/bin/python` | Python utilisé par le service QAI |
| `/opt/qai/scripts` | Scripts du boîtier QAI |
| `/opt/qai/scripts/main.py` | Programme principal du boîtier |
| `/opt/qai_common` | Bibliothèque commune du projet |
| `/etc/systemd/system/qai.service` | Service systemd du boîtier |
| `/etc/systemd/system/qai.service.d/override.conf` | Configuration des journaux |
| `/var/log/journal` | Journaux systemd |

---

# Synthèse

Le Raspberry Pi conserve le Python fourni par Debian :

```text
/usr/bin/python3 → Python 3.13.5
```

Une version spécifique est installée séparément :

```text
/opt/python/3.15 → Python 3.15.0b1
```

Le projet QAI utilise un environnement virtuel dédié :

```text
/opt/qai/venv315
```

Le service systemd lance le programme avec :

```text
/opt/qai/venv315/bin/python -u /opt/qai/scripts/main.py
```

Cette organisation permet d'isoler l'application QAI du système Debian tout en garantissant un démarrage automatique et surveillé du programme de mesure.