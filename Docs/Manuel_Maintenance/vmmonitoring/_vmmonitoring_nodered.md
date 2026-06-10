# Installation et configuration de Node-RED et du revers proxy HTTPS

## Objectif

Node-RED est utilisé dans le projet QAI pour assurer :

* l'interface technicien ;
* le dashboard public ;
* l'accès aux données MariaDB ;
* la communication MQTT avec le broker Mosquitto ;
* la visualisation des mesures de qualité de l'air.

L'architecture repose sur deux instances Node-RED indépendantes :

| Instance            | Port local | Répertoire               |
| ------------------- | ---------- | ------------------------ |
| Node-RED Technicien | 1880       | `/opt/nodered/.node-red` |
| Node-RED Public     | 1881       | `/opt/nodered-public`    |

Les instances Node-RED ne sont jamais exposées directement sur le réseau.

L'accès utilisateur est assuré par Apache2 qui agit comme reverse proxy HTTPS.

Architecture :

```text
Utilisateur
      │
      ▼
Apache2 HTTPS (443)
      │
      ├── /            → Node-RED Technicien (127.0.0.1:1880)
      │
      └── /qai-public/ → Node-RED Public (127.0.0.1:1881)
```

Apache assure :

* le chiffrement TLS ;
* le filtrage IP ;
* le reverse proxy HTTP ;
* le reverse proxy WebSocket ;
* les en-têtes de sécurité HTTP.

---

# Installation des prérequis

## Mise à jour du système

```bash
sudo apt update
sudo apt upgrade -y
```

## Installation de Node.js

```bash
sudo apt install nodejs npm -y
```

Vérification :

```bash
node -v
npm -v
```

---

# Création du compte de service

Création du compte Node-RED :

```bash
sudo useradd \
-r \
-m \
-d /opt/nodered \
-s /usr/sbin/nologin \
nodered
```

Vérification :

```bash
id nodered
```

Résultat attendu :

```text
uid=104(nodered)
gid=106(nodered)
```

---

# Installation de Node-RED

Installation globale :

```bash
sudo npm install -g --unsafe-perm node-red
```

Vérification :

```bash
node-red --version
```

---

# Création des répertoires

## Instance technicien

```bash
sudo mkdir -p /opt/nodered/.node-red
sudo chown -R nodered:nodered /opt/nodered
```

## Instance publique

```bash
sudo mkdir -p /opt/nodered-public
sudo chown -R nodered:nodered /opt/nodered-public
```

Vérification :

```bash
ls -ld /opt/nodered /opt/nodered-public
```

Résultat attendu :

```text
drwxr-xr-x nodered nodered /opt/nodered
drwxr-x--- nodered nodered /opt/nodered-public
```

---

# Installation des modules Node-RED

## Instance technicien

```bash
cd /opt/nodered/.node-red

sudo -u nodered npm install \
@flowfuse/node-red-dashboard \
node-red-node-mysql \
bcrypt \
bcryptjs
```

## Instance publique

```bash
cd /opt/nodered-public

sudo -u nodered npm install \
@flowfuse/node-red-dashboard \
node-red-node-mysql
```

Vérification :

```bash
npm list --depth=0
```

Modules attendus :

```text
@flowfuse/node-red-dashboard
node-red-node-mysql
```

---

# Configuration MariaDB

Connexion :

```bash
sudo mariadb
```

## Compte technicien

```sql
CREATE USER 'qai_app'@'localhost'
IDENTIFIED BY '<mot_de_passe>';

GRANT SELECT,INSERT,UPDATE,DELETE
ON qai_db.*
TO 'qai_app'@'localhost';
```

## Compte public

```sql
CREATE USER 'qai_public'@'localhost'
IDENTIFIED BY '<mot_de_passe>';

GRANT SELECT
ON qai_db.*
TO 'qai_public'@'localhost';
```

Application :

```sql
FLUSH PRIVILEGES;
```

Vérification :

```sql
SELECT User,Host FROM mysql.user;
```

Résultat attendu :

```text
qai_app
qai_public
```

---

# Configuration MQTT

Le broker MQTT utilisé est :

```text
vmmonitoring.eryann.lan
```

Port :

```text
8883
```

Utilisateur MQTT :

```text
serveur_qai
```

Certificat TLS :

```text
/etc/mosquitto/certs/server.crt
```

---

# Configuration des variables d'environnement

Les paramètres applicatifs sont stockés dans des fichiers `.env` chargés automatiquement par systemd.

Création du répertoire :

```bash
sudo mkdir -p /etc/nodered
```

Permissions :

```bash
sudo chown root:nodered /etc/nodered
sudo chmod 750 /etc/nodered
```

---

## Configuration Node-RED Technicien

Fichier :

```text
/etc/nodered/qai.env
```

Création :

```bash
sudo nano /etc/nodered/qai.env
```

Contenu :

```env
# ==========================================================
# MariaDB
# ==========================================================

QAI_MYSQL_HOST=127.0.0.1
QAI_MYSQL_PORT=3306
QAI_MYSQL_DATABASE=qai_db
QAI_MYSQL_CHARSET=UTF8

QAI_MYSQL_USER=qai_app
QAI_MYSQL_PASSWORD=<mot_de_passe>

# ==========================================================
# MQTT
# ==========================================================

QAI_MQTT_HOST=vmmonitoring.eryann.lan
QAI_MQTT_PORT=8883

QAI_MQTT_CLIENT_ID=nodered-qai-etalonnage-dashboard
QAI_MQTT_CLIENT_ID_LEGACY=nodered-qai-dashboard

QAI_MQTT_USER=serveur_qai
QAI_MQTT_PASSWORD=<mot_de_passe>

QAI_MQTT_CA_FILE=/etc/mosquitto/certs/server.crt
QAI_MQTT_TLS_SERVERNAME=vmmonitoring.eryann.lan
```

---

## Configuration Node-RED Public

Fichier :

```text
/etc/nodered/qai_public.env
```

Création :

```bash
sudo nano /etc/nodered/qai_public.env
```

Contenu :

```env
# ==========================================================
# MariaDB
# ==========================================================

QAI_MYSQL_HOST=127.0.0.1
QAI_MYSQL_PORT=3306
QAI_MYSQL_DATABASE=qai_db
QAI_MYSQL_CHARSET=UTF8

QAI_MYSQL_USER=qai_public
QAI_MYSQL_PASSWORD=<mot_de_passe>
```

---

## Sécurisation des fichiers

```bash
sudo chown root:nodered /etc/nodered/qai.env
sudo chmod 640 /etc/nodered/qai.env

sudo chown root:nodered /etc/nodered/qai_public.env
sudo chmod 640 /etc/nodered/qai_public.env
```

---

# Configuration Apache HTTPS

## Modules requis

```bash
sudo a2enmod ssl
sudo a2enmod proxy
sudo a2enmod proxy_http
sudo a2enmod proxy_wstunnel
sudo a2enmod rewrite
sudo a2enmod headers
```

Vérification :

```bash
apache2ctl -M | grep -E "proxy|ssl|rewrite|headers"
```

Résultat attendu :

```text
headers_module
proxy_module
proxy_http_module
proxy_wstunnel_module
rewrite_module
ssl_module
```

---

# Génération du certificat TLS

Création :

```bash
sudo openssl req \
-x509 \
-nodes \
-days 3650 \
-newkey rsa:4096 \
-keyout /etc/ssl/private/vmmonitoring-nodered.key \
-out /etc/ssl/certs/vmmonitoring-nodered.crt
```

Vérification :

```bash
openssl x509 \
-in /etc/ssl/certs/vmmonitoring-nodered.crt \
-text \
-noout
```

Date d'expiration :

```bash
openssl x509 \
-enddate \
-noout \
-in /etc/ssl/certs/vmmonitoring-nodered.crt
```

---

# Configuration Apache Reverse Proxy

Fichier :

```text
/etc/apache2/sites-available/nodered-ssl.conf
```

Fonctionnement :

| URL            | Destination             |
| -------------- | ----------------------- |
| `/`            | `http://127.0.0.1:1880` |
| `/qai-public/` | `http://127.0.0.1:1881` |

Le dashboard public est accessible uniquement sur :

```text
/qai-public/ui/
```

Réseaux autorisés :

```text
127.0.0.1
192.168.72.0/30
192.168.73.0/24
```

L'interface technicien est limitée à :

```text
127.0.0.1
192.168.72.0/30
```

Activation :

```bash
sudo a2ensite nodered-ssl.conf
sudo systemctl reload apache2
```

---

# Configuration systemd

## Service Node-RED Technicien

```text
/etc/systemd/system/nodered.service
```

Commande :

```bash
/usr/bin/node-red --userDir /opt/nodered/.node-red
```

Chargement des variables :

```ini
EnvironmentFile=/etc/nodered/qai.env
```

---

## Service Node-RED Public

```text
/etc/systemd/system/nodered-public.service
```

Commande :

```bash
/usr/bin/env node-red --userDir /opt/nodered-public --port 1881
```

Chargement des variables :

```ini
EnvironmentFile=/etc/nodered/qai_public.env
```

---

# Sauvegarde

Répertoires à sauvegarder :

```text
/opt/nodered/.node-red/
/opt/nodered-public/
/etc/nodered/
/etc/apache2/sites-available/nodered-ssl.conf
/etc/systemd/system/nodered.service
/etc/systemd/system/nodered-public.service
```

Création d'une archive :

```bash
sudo tar czf \
/root/backup_nodered.tar.gz \
/opt/nodered \
/opt/nodered-public \
/etc/nodered \
/etc/apache2/sites-available/nodered-ssl.conf
```

---

# Vérifications

## Services

```bash
systemctl status nodered
systemctl status nodered-public
```

Résultat attendu :

```text
Active: active (running)
```

---

## Vérification des ports

```bash
ss -tulpn | grep node-red
```

Résultat attendu :

```text
127.0.0.1:1880
127.0.0.1:1881
```

---

## Vérification HTTP locale

```bash
curl -I http://127.0.0.1:1880
curl -I http://127.0.0.1:1881
```

Résultat attendu :

```text
HTTP/1.1 200 OK
```

---

## Vérification Apache

```bash
apachectl configtest
```

Résultat attendu :

```text
Syntax OK
```

---

## Vérification HTTPS

```bash
curl -k https://vmmonitoring.eryann.lan
```

---

## Vérification MariaDB

```bash
mariadb
```

```sql
SELECT User,Host FROM mysql.user;
```

Résultat attendu :

```text
qai_app
qai_public
```

---

# Fichiers importants

| Fichier                                         | Rôle                        |
| ----------------------------------------------- | --------------------------- |
| `/opt/nodered/.node-red/flows.json`             | Flows technicien            |
| `/opt/nodered/.node-red/flows_cred.json`        | Identifiants technicien     |
| `/opt/nodered-public/flows_publi.json`          | Flows publics               |
| `/opt/nodered-public/flows_publi_cred.json`     | Identifiants publics        |
| `/etc/nodered/qai.env`                          | Variables technicien        |
| `/etc/nodered/qai_public.env`                   | Variables public            |
| `/etc/apache2/sites-available/nodered-ssl.conf` | Reverse proxy HTTPS         |
| `/etc/systemd/system/nodered.service`           | Service Node-RED technicien |
| `/etc/systemd/system/nodered-public.service`    | Service Node-RED public     |
| `/etc/ssl/certs/vmmonitoring-nodered.crt`       | Certificat HTTPS            |
| `/etc/ssl/private/vmmonitoring-nodered.key`     | Clé privée HTTPS            |
| `/etc/mosquitto/certs/server.crt`               | Certificat MQTT TLS         |
|                                                 |                             |
