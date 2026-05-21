# Guide d’installation du système de mesure de la qualité de l’air intérieur

## Projet BTS CIEL – Option IR

### Jean‑Michel Perra – Session 2026

---

# 1. Présentation

## 1.1 Objectif du document

Ce document décrit l’installation complète de l’infrastructure du projet E6 « Système de mesure de la qualité de l’air intérieur ».

Il détaille :

- l’installation de l’hyperviseur Proxmox ;
- la configuration réseau ;
- l’installation des machines virtuelles ;
- l’installation du serveur de monitoring ;
- l’installation du serveur de réplication ;
- l’installation du boîtier Raspberry Pi QAI ;
- l’installation des services MQTT, MariaDB et Node‑RED ;
- la configuration des services systemd ;
- les règles de sécurité et de filtrage réseau.

---

# 2. Architecture générale

Le projet repose sur quatre systèmes principaux :

| Système | Fonction |
|---|---|
| Proxmox VE | Hyperviseur et routage réseau |
| vmMonitoring | Supervision, MQTT, Node‑RED, MariaDB |
| vmReplication | Réplication MariaDB |
| Raspberry Pi QAI | Mesure CO₂ / TVOC |

L’architecture repose sur plusieurs réseaux segmentés :

| Réseau | Usage |
|---|---|
| 192.168.40.0/24 | Réseau infrastructure |
| 192.168.70.0/24 | Réseau IoT principal |
| 192.168.71.0/24 | Réseau interne monitoring |
| 192.168.72.0/30 | Réseau administration |
| 192.168.73.0/24 | Réseau public isolé |

---

# 3. Installation de Proxmox VE

## 3.1 Préparation du serveur

Configuration matérielle utilisée :

| Élément | Valeur |
|---|---|
| Hyperviseur | Proxmox VE 9 |
| Nom | opti2.eryann.lan |
| OS | Debian 13 / Proxmox |
| Adresse IP | 192.168.40.178 |

Services principaux détectés :

- pveproxy ;
- pvedaemon ;
- pve-firewall ;
- dnsmasq ;
- hostapd ;
- chrony ;
- nftables.

fileciteturn0file2

---

## 3.2 Installation de Proxmox

### Téléchargement de l’ISO

Télécharger l’image ISO depuis :

```text
https://www.proxmox.com
```

### Installation

1. Démarrer sur l’ISO ;
2. Choisir « Install Proxmox VE » ;
3. Configurer le disque ;
4. Définir le mot de passe root ;
5. Configurer le réseau principal.

---

## 3.3 Configuration réseau Proxmox

Interfaces utilisées :

| Interface | Fonction |
|---|---|
| vmbr0 | Réseau infrastructure |
| vmbr1 | Réseau monitoring |
| wlp2s0 | Point d’accès IoT |
| wlp2s0_admin | Réseau administration |
| wlx40ed00ef7c57 | Réseau public |

fileciteturn0file2

---

## 3.4 Installation des points d’accès Wi‑Fi

### Installation des paquets

```bash
apt update
apt install hostapd dnsmasq
```

---

### Activation des services

```bash
systemctl enable hostapd-iot.service
systemctl enable hostapd-clients.service
```

---

## 3.5 Configuration NAT et routage

Le routage est réalisé via nftables.

Exemple de règle NAT :

```nft
ip saddr 192.168.70.0/24 oifname "vmbr0" masquerade
```

Réseaux autorisés :

- accès MQTT vers vmMonitoring ;
- accès HTTPS vers le dashboard ;
- accès SSH depuis le réseau administration.

fileciteturn0file2

---

# 4. Installation de la machine virtuelle vmMonitoring

## 4.1 Présentation

Caractéristiques de la VM :

| Élément | Valeur |
|---|---|
| Nom | vmmonitoring.eryann.lan |
| Adresse IP | 192.168.71.10 |
| OS | Debian 13 |

Services principaux :

- Mosquitto ;
- MariaDB ;
- Node‑RED ;
- Apache2 ;
- Fail2Ban ;
- UFW ;
- Services Python QAI.

fileciteturn0file0

---

# 5. Installation Debian vmMonitoring

## 5.1 Installation système

Installation minimale Debian 13.

Paquets de base :

```bash
apt update
apt install sudo vim git curl wget htop
```

---

## 5.2 Installation Python

Version utilisée :

```text
Python 3.15
```

fileciteturn0file0

---

### Installation des dépendances

```bash
apt install python3 python3-venv python3-pip
```

---

## 5.3 Création de l’environnement virtuel

```bash
python3 -m venv /opt/qaimonitor/venv
```

Activation :

```bash
source /opt/qaimonitor/venv/bin/activate
```

Installation des bibliothèques :

```bash
pip install paho-mqtt
pip install mysql-connector-python
pip install python-dotenv
```

fileciteturn0file0

---

# 6. Installation Mosquitto MQTT

## 6.1 Installation

```bash
apt install mosquitto mosquitto-clients
```

Version utilisée :

```text
Mosquitto 2.0.21
```

fileciteturn0file0

---

## 6.2 Configuration TLS

Configuration placée dans :

```text
/etc/mosquitto/conf.d/
```

Configuration principale :

```text
/etc/mosquitto/mosquitto.conf
```

fileciteturn0file0

---

## 6.3 Configuration ACL

Fichier :

```text
/etc/mosquitto/acl
```

Exemple :

```text
user boitier_qai

topic write qai/boitiers/annonce
topic write qai/boitiers/+/status
topic write qai/mesures/+
```

fileciteturn0file0

---

## 6.4 Activation du service

```bash
systemctl enable mosquitto
systemctl start mosquitto
```

---

## 6.5 Vérification MQTT

Écoute des mesures :

```bash
mosquitto_sub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-t "qai/mesures/#"
```

---

# 7. Installation MariaDB

## 7.1 Installation

```bash
apt install mariadb-server mariadb-client
```

Version utilisée :

```text
MariaDB 11.8.6
```

fileciteturn0file0

---

## 7.2 Sécurisation

```bash
mysql_secure_installation
```

---

## 7.3 Création de la base

```sql
CREATE DATABASE qai_db;
```

---

## 7.4 Import de la structure

```bash
mariadb -u root -p qai_db < structure_complete_qai_db.sql
```

---

# 8. Installation Node‑RED

## 8.1 Installation Node.js

```bash
apt install nodejs npm
```

---

## 8.2 Installation Node‑RED

```bash
npm install -g --unsafe-perm node-red
```

Version utilisée :

```text
Node‑RED v4.1.10
Node.js v20.20.2
```

fileciteturn0file0

---

## 8.3 Instances Node‑RED

Deux instances sont utilisées :

| Instance | Port |
|---|---|
| Node‑RED privé | 1880 |
| Node‑RED public | 1881 |

fileciteturn0file0

---

## 8.4 Services systemd

Services utilisés :

```text
nodered.service
nodered-public.service
```

Activation :

```bash
systemctl enable nodered
systemctl enable nodered-public
```

---

# 9. Installation Apache2

## 9.1 Installation

```bash
apt install apache2
```

---

## 9.2 Activation HTTPS

```bash
a2enmod ssl
systemctl restart apache2
```

---

## 9.3 Ports utilisés

| Port | Usage |
|---|---|
| 80 | HTTP |
| 443 | HTTPS |

fileciteturn0file0

---

# 10. Installation des services Python QAI

## 10.1 Services utilisés

| Service | Fonction |
|---|---|
| qaimonitor-annonces.service | Réception des annonces |
| qaimonitor-mesures.service | Réception des mesures |
| qaimonitor-status.service | Réception des statuts |
| qaimonitor-surveillance-mesures.service | Surveillance automatique |

fileciteturn0file0

---

## 10.2 Exemple de service systemd

```ini
[Unit]
Description=Service reception mesures QAI
After=network-online.target mariadb.service mosquitto.service

[Service]
Type=simple
User=adminmonitor
WorkingDirectory=/opt/qaimonitor/scripts
ExecStart=/opt/qaimonitor/venv/bin/python -u /opt/qaimonitor/scripts/reception_mesures.py
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

---

## 10.3 Activation

```bash
systemctl daemon-reload
systemctl enable qaimonitor-mesures.service
systemctl start qaimonitor-mesures.service
```

---

# 11. Installation du serveur de réplication

## 11.1 Présentation

Caractéristiques :

| Élément | Valeur |
|---|---|
| Nom | vmreplication.eryann.lan |
| Adresse IP | 192.168.40.179 |
| OS | Debian 13 |

fileciteturn0file1

---

## 11.2 Installation MariaDB

```bash
apt install mariadb-server
```

---

## 11.3 Configuration réplication

Le serveur est utilisé pour :

- la réplication de sécurité ;
- les sauvegardes ;
- la continuité de service.

Le tunnel SSH inverse est utilisé depuis vmMonitoring.

Service détecté :

```text
mariadb-replication-tunnel.service
```

fileciteturn0file0

---

# 12. Installation du Raspberry Pi QAI

## 12.1 Présentation

Caractéristiques :

| Élément | Valeur |
|---|---|
| Nom | qai.eryann.lan |
| OS | Debian 13 Raspberry Pi |
| Adresse IP | 192.168.70.13 |

fileciteturn0file3

---

## 12.2 Installation système

Écriture de l’image Debian sur carte microSD.

Activation SSH avant premier démarrage.

---

## 12.3 Installation des paquets

```bash
apt update
apt install git python3 python3-venv python3-pip
```

---

## 12.4 Installation des dépendances Python

Création de l’environnement virtuel :

```bash
python3 -m venv /opt/qai/venv315
```

Activation :

```bash
source /opt/qai/venv315/bin/activate
```

Installation :

```bash
pip install adafruit-circuitpython-sgp30
pip install paho-mqtt
pip install gpiozero
pip install RPi.GPIO
pip install python-dotenv
```

Bibliothèques détectées :

- Adafruit-Blinka ;
- adafruit-circuitpython-sgp30 ;
- paho-mqtt ;
- gpiozero ;
- RPi.GPIO.

fileciteturn0file3

---

# 13. Installation matérielle Raspberry Pi

## 13.1 Raccordement du capteur SGP30

Bus utilisé :

```text
I2C
```

---

## 13.2 Activation I2C

```bash
raspi-config
```

Activer :

```text
Interface Options → I2C
```

---

## 13.3 Vérification du capteur

```bash
i2cdetect -y 1
```

---

# 14. Installation du service QAI

## 14.1 Service systemd

Service détecté :

```text
qai.service
```

Description :

```text
Service boîtier QAI - mesures capteur et MQTT
```

fileciteturn0file3

---

## 14.2 Exemple de configuration

```ini
[Unit]
Description=Service boîtier QAI - mesures capteur et MQTT
After=network-online.target

[Service]
Type=simple
User=pi
WorkingDirectory=/opt/qai/scripts
ExecStart=/opt/qai/venv315/bin/python /opt/qai/scripts/main.py
Restart=always

[Install]
WantedBy=multi-user.target
```

---

## 14.3 Activation

```bash
systemctl daemon-reload
systemctl enable qai.service
systemctl start qai.service
```

---

# 15. Configuration réseau Raspberry Pi

Connexion Wi‑Fi utilisée :

```text
192.168.70.0/24
```

Passerelle :

```text
192.168.70.1
```

fileciteturn0file3

---

# 16. Sécurisation des systèmes

## 16.1 Pare‑feu UFW

Politique utilisée :

```text
Default: deny incoming
```

fileciteturn0file0turn0file1turn0file3

---

## 16.2 Fail2Ban

Jails utilisées :

| Jail | Fonction |
|---|---|
| sshd | Protection SSH |
| mosquitto | Protection MQTT |
| mysqld-auth | Protection MariaDB |
| nodered | Protection Node‑RED |

fileciteturn0file0turn0file1

---

## 16.3 MQTT TLS

Les communications MQTT utilisent TLS.

Port utilisé :

```text
8883/tcp
```

fileciteturn0file0

---

## 16.4 Séparation réseau

Le projet applique une segmentation réseau :

| Réseau | Isolation |
|---|---|
| IoT | Isolé du réseau public |
| Public | Accès restreint |
| Administration | Accès SSH et Proxmox |

fileciteturn0file2

---

# 17. Vérifications finales

## 17.1 Vérification des services

```bash
systemctl --type=service --state=running
```

---

## 17.2 Vérification MQTT

```bash
mosquitto_sub -h vmmonitoring.eryann.lan -p 8883 -t "qai/#"
```

---

## 17.3 Vérification Node‑RED

Accès navigateur :

```text
https://vmmonitoring.eryann.lan
```

---

## 17.4 Vérification MariaDB

```bash
mariadb -u root -p
```

---

# 18. Sauvegarde et maintenance

## 18.1 Sauvegardes Proxmox

Les sauvegardes automatiques sont réalisées via Proxmox VE.

---

## 18.2 Journaux systemd

Consultation des logs :

```bash
journalctl -u qai.service -f
```

---

## 18.3 Mises à jour système

```bash
apt update
apt upgrade
```

---

# 19. Conclusion

L’architecture mise en place permet :

- une supervision centralisée ;
- une séparation des réseaux ;
- une communication sécurisée MQTT ;
- une supervision temps réel ;
- la gestion multi‑boîtiers ;
- une maintenance simplifiée via systemd ;
- une sécurisation des échanges et des accès.

Le système est conçu pour être modulaire, extensible et maintenable dans le cadre du projet BTS CIEL.

