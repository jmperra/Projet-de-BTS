# Fiche installation de Zabbix 7.4 sous Docker sur VMHome

## Objectif

Cette procédure décrit l'installation de la plateforme de supervision **Zabbix 7.4** sur le serveur **VMHome** à l'aide de Docker Compose.

L'objectif est de disposer d'une solution centralisée permettant de superviser les serveurs, équipements réseau et applications de l'infrastructure.

L'interface web est publiée en HTTPS via Apache grâce à un reverse proxy.

---

# Présentation de l'architecture

```text
Client
  |
  | HTTPS 443
  v
Apache2 (VMHome)
  |
  +--> Zabbix Web : http://127.0.0.1:8081
                    |
                    +--> Conteneur zabbix-web-nginx-mysql

Docker
  |
  +--> mysql-server
  |
  +--> zabbix-server
  |
  +--> zabbix-web-nginx-mysql
```

---

# Prérequis

Système utilisé :

```text
Debian 13 (Trixie)
```

Logiciels nécessaires :

```text
Docker
Docker Compose
Apache2
OpenSSL
```

Vérification :

```bash
docker --version
docker compose version
systemctl status apache2
```

---

# Récupération du dépôt officiel

Le projet officiel Zabbix Docker est récupéré depuis GitHub :

```bash
git clone https://github.com/zabbix/zabbix-docker.git /opt/zabbix
cd /opt/zabbix
```

Le dépôt contient les fichiers Docker Compose officiels ainsi que les modèles de configuration nécessaires au déploiement.

---

# Configuration de l'environnement

Fichier utilisé :

```text
/opt/zabbix/.env
```

Version installée :

```env
OS=alpine
ZBX_VERSION=7.4
ZBX_IMAGE_TAG=alpine-7.4-latest
```

Images utilisées :

```env
ZABBIX_SERVER_MYSQL_IMAGE=zabbix/zabbix-server-mysql
ZABBIX_WEB_NGINX_MYSQL_IMAGE=zabbix/zabbix-web-nginx-mysql
MYSQL_IMAGE=mysql
MYSQL_IMAGE_TAG=8.4-oracle
```

---

# Configuration réseau

Ports utilisés :

| Service             | Port  |
| ------------------- | ----- |
| Zabbix Server       | 10051 |
| Interface Web HTTP  | 8081  |
| Interface Web HTTPS | 8443  |

Configuration :

```env
ZABBIX_SERVER_PORT=10051
ZABBIX_WEB_NGINX_HTTP_PORT=8081
ZABBIX_WEB_NGINX_HTTPS_PORT=8443
```

Réseaux Docker :

```env
FRONTEND_SUBNET=172.16.238.0/24
BACKEND_SUBNET=172.16.239.0/24
ADD_TOOLS_SUBNET=172.16.240.0/24
```

---

# Gestion des secrets

Les identifiants MySQL ne sont pas stockés dans le fichier `.env`.

Le répertoire utilisé est :

```text
/opt/zabbix/env_vars/
```

Fichiers utilisés :

```text
.MYSQL_USER
.MYSQL_PASSWORD
.MYSQL_ROOT_USER
.MYSQL_ROOT_PASSWORD
```

Cette méthode permet de séparer les secrets de la configuration générale.

---

# Déploiement de la base de données

Initialisation :

```bash
docker compose up server-db-init
```

Une fois le schéma créé :

```bash
docker compose up -d \
mysql-server \
zabbix-server \
zabbix-web-nginx-mysql
```

Le conteneur d'initialisation crée automatiquement la base de données Zabbix.

---

# Conteneurs déployés

Services réellement utilisés :

```text
mysql-server
server-db-init
zabbix-server
zabbix-web-nginx-mysql
```

État observé :

```text
mysql-server                    Up (healthy)
zabbix-server                   Up
zabbix-web-nginx-mysql          Up (healthy)
```

---

# Vérification des conteneurs

Commande :

```bash
docker compose ps
```

Résultat :

```text
zabbix-mysql-server-1
zabbix-zabbix-server-1
zabbix-zabbix-web-nginx-mysql-1
```

Publication des ports :

```text
10051 -> 10051/tcp
8081  -> 8080/tcp
8443  -> 8443/tcp
```

---

# Vérification locale

Test HTTP local :

```bash
curl http://127.0.0.1:8081
```

Résultat attendu :

```html
<title>Composed installation: Zabbix</title>
```

---

# Publication HTTPS via Apache

L'accès utilisateur ne se fait pas directement sur le port Docker.

Apache publie l'interface Zabbix en HTTPS.

VirtualHost utilisé :

```apache
<VirtualHost *:443>
    ServerName zabbix.eryann.lan

    SSLEngine On

    SSLCertificateFile /etc/ssl/certs/vmhome.eryann.lan.crt
    SSLCertificateKeyFile /etc/ssl/private/vmhome.eryann.lan.key

    ProxyPreserveHost On

    ProxyPass / http://127.0.0.1:8081/
    ProxyPassReverse / http://127.0.0.1:8081/

    RequestHeader set X-Forwarded-Proto "https"
    RequestHeader set X-Forwarded-Port "443"
</VirtualHost>
```

L'application est accessible à l'adresse :

```text
https://zabbix.eryann.lan
```

---

# Première connexion

Identifiants par défaut :

```text
Utilisateur : Admin
Mot de passe : zabbix
```

Après la première connexion, le mot de passe administrateur doit être modifié.

---

# Installation de l'agent sur VMHome

Installation :

```bash
apt install zabbix-agent2
```

Configuration :

```ini
Server=127.0.0.1
ServerActive=127.0.0.1
Hostname=VMHome
```

Validation :

```bash
zabbix_agent2 -T -c /etc/zabbix/zabbix_agent2.conf
```

Test :

```bash
zabbix_agent2 -t agent.ping
```

Résultat attendu :

```text
agent.ping [s|1]
```

---

# Sauvegarde

Éléments à sauvegarder :

```text
/opt/zabbix/.env
/opt/zabbix/env_vars/
/opt/zabbix/zbx_env/
```

Sauvegarde de la base :

```bash
docker compose exec mysql-server \
mysqldump -u root -p zabbix > zabbix.sql
```

---

# Maintenance

Démarrage :

```bash
docker compose up -d
```

Arrêt :

```bash
docker compose down
```

Redémarrage :

```bash
docker compose restart
```

Consultation des journaux :

```bash
docker compose logs zabbix-server
docker compose logs zabbix-web-nginx-mysql
docker compose logs mysql-server
```

---

# Fichiers importants

```text
/opt/zabbix/.env

/opt/zabbix/compose.yaml
/opt/zabbix/compose_zabbix_components.yaml
/opt/zabbix/compose_databases.yaml

/opt/zabbix/env_vars/.MYSQL_USER
/opt/zabbix/env_vars/.MYSQL_PASSWORD
/opt/zabbix/env_vars/.MYSQL_ROOT_USER
/opt/zabbix/env_vars/.MYSQL_ROOT_PASSWORD

/etc/apache2/sites-available/zabbix.conf
/etc/apache2/sites-enabled/zabbix.conf

/etc/zabbix/zabbix_agent2.conf
```

---

# Résumé

| Élément                   | Valeur                    |
| ------------------------- | ------------------------- |
| Solution                  | Zabbix                    |
| Version                   | 7.4                       |
| Mode de déploiement       | Docker Compose            |
| Base de données           | MySQL 8.4                 |
| Frontend                  | Nginx                     |
| URL                       | https://zabbix.eryann.lan |
| Reverse proxy             | Apache2                   |
| Port serveur Zabbix       | 10051                     |
| Port web local            | 8081                      |
| Système                   | Debian 13                 |
| Répertoire d'installation | /opt/zabbix               |
| Gestion des secrets       | fichiers secrets Docker   |
