# Fiche installation de GLPI sur VMHome

## Objectif

Déployer la solution de gestion de parc informatique **GLPI** sur le serveur **VMHome** à l'aide de Docker, puis publier l'application en HTTPS grâce à un reverse proxy Apache.

---

# Architecture

L'architecture retenue est la suivante :

```text
Utilisateur
      │
HTTPS 443
      │
Apache Reverse Proxy
      │
HTTP 8080
      │
Conteneur GLPI
      │
MySQL
```

Le serveur Apache assure :

* la redirection HTTP vers HTTPS ;
* la gestion du certificat TLS ;
* le reverse proxy vers le conteneur Docker.

---

# Prérequis

## Système

* Debian 12
* Docker Engine
* Docker Compose
* Apache2
* Certificat SSL installé

Vérification :

```bash
docker --version
docker compose version
apache2 -v
```

---

# Arborescence du projet

Répertoire d'installation :

```text
/opt/glpi
├── docker-compose.yml
└── .env
```

Vérification :

```bash
cd /opt/glpi
ls -la
```

---

# Configuration des variables d'environnement

Fichier :

```text
/opt/glpi/.env
```

Contenu :

```bash
GLPI_DB_NAME=glpidb
GLPI_DB_USER=glpiuser
GLPI_DB_PASSWORD=MotDePasseFort
```

Ces variables sont utilisées automatiquement par Docker Compose pour créer la base de données et le compte associé.

---

# Configuration Docker Compose

Fichier :

```text
/opt/glpi/docker-compose.yml
```

Contenu :

```yaml
name: glpi

services:
  glpi:
    image: "glpi/glpi:latest"
    restart: "unless-stopped"
    volumes:
      - glpi_data:/var/glpi
    env_file: .env
    depends_on:
      - db
    ports:
      - "8080:80"

  db:
    image: "mysql"
    restart: "unless-stopped"
    volumes:
      - db_data:/var/lib/mysql
    environment:
      MYSQL_RANDOM_ROOT_PASSWORD: "yes"
      MYSQL_DATABASE: ${GLPI_DB_NAME}
      MYSQL_USER: ${GLPI_DB_USER}
      MYSQL_PASSWORD: ${GLPI_DB_PASSWORD}

volumes:
  glpi_data:
  db_data:
```

---

# Démarrage des conteneurs

Depuis le répertoire du projet :

```bash
cd /opt/glpi
docker compose up -d
```

Vérifier l'état des services :

```bash
docker compose ps
```

Exemple :

```text
NAME         STATUS
glpi-glpi-1  Up
glpi-db-1    Up
```

---

# Vérification des volumes

Afficher les volumes créés :

```bash
docker volume ls
```

Résultat attendu :

```text
glpi_glpi_data
glpi_db_data
```

Ces volumes assurent la persistance des données.

---

# Configuration Apache Reverse Proxy

## Modules nécessaires

Activer les modules requis :

```bash
a2enmod ssl
a2enmod proxy
a2enmod proxy_http
a2enmod headers
```

Redémarrer Apache :

```bash
systemctl restart apache2
```

---

## Création du VirtualHost

Fichier :

```text
/etc/apache2/sites-available/glpi.conf
```

Contenu :

```apache
<VirtualHost *:80>
    ServerName vmhome.eryann.lan
    Redirect permanent / https://glpi.eryann.lan/
</VirtualHost>

<VirtualHost *:443>
    ServerName glpi.eryann.lan
    ServerAlias vmhome.eryann.lan

    SSLEngine on
    SSLCertificateFile /etc/ssl/certs/vmhome.eryann.lan.crt
    SSLCertificateKeyFile /etc/ssl/private/vmhome.eryann.lan.key

    ProxyPreserveHost On
    RequestHeader set X-Forwarded-Proto "https"
    RequestHeader set X-Forwarded-Port "443"

    ProxyPass / http://127.0.0.1:8080/
    ProxyPassReverse / http://127.0.0.1:8080/
</VirtualHost>
```

---

## Activation du site

Activer le VirtualHost :

```bash
a2ensite glpi.conf
```

Tester la configuration :

```bash
apachectl configtest
```

Résultat attendu :

```text
Syntax OK
```

Recharger Apache :

```bash
systemctl reload apache2
```

---

# Vérifications réseau

Vérifier qu'Apache écoute sur les ports HTTP et HTTPS :

```bash
ss -tlnp | grep apache
```

Vérifier le conteneur GLPI :

```bash
docker compose ps
```

Vérifier le proxy local :

```bash
curl http://127.0.0.1:8080
```

---

# Installation de GLPI

Ouvrir un navigateur :

```text
https://glpi.eryann.lan
```

L'assistant d'installation apparaît.

---

## Paramètres de connexion à la base

### Serveur MySQL

```text
db
```

### Utilisateur

```text
glpiuser
```

### Mot de passe

```text
MotDePasseFort
```

### Base de données

```text
glpidb
```

Valider puis lancer l'installation.

---

# Comptes par défaut

Après l'installation :

| Profil            | Identifiant | Mot de passe |
| ----------------- | ----------- | ------------ |
| Super-Admin       | glpi        | glpi         |
| Administrateur    | tech        | tech         |
| Utilisateur       | normal      | normal       |
| Ticket uniquement | post-only   | post-only    |

---

# Sécurisation

Après la première connexion :

* Modifier immédiatement les mots de passe par défaut ;
* Créer un compte administrateur nominatif ;
* Désactiver ou supprimer les comptes inutilisés ;
* Sauvegarder régulièrement les données ;
* Limiter l'accès au serveur depuis le réseau interne.

Exemple UFW :

```bash
ufw allow from 192.168.1.0/24 to any port 443
```

---

# Maintenance

## Consultation des journaux

GLPI :

```bash
docker compose logs -f glpi
```

MySQL :

```bash
docker compose logs -f db
```

Apache :

```bash
journalctl -u apache2 -f
```

---

## Mise à jour

Mettre à jour les images :

```bash
cd /opt/glpi
docker compose pull
docker compose up -d
```

Vérifier les conteneurs :

```bash
docker compose ps
```

---

## Arrêt du service

```bash
docker compose down
```

Les données restent stockées dans les volumes Docker.

---

# Sauvegarde

## Sauvegarde de la base MySQL

```bash
docker exec glpi-db-1 mysqldump \
-u glpiuser \
-p glpidb > sauvegarde_glpi.sql
```

---

## Sauvegarde des données GLPI

```bash
docker run --rm \
-v glpi_glpi_data:/source \
-v $(pwd):/backup \
alpine tar czf /backup/glpi_data.tar.gz -C /source .
```

---

# Fichiers importants

```text
/opt/glpi/docker-compose.yml
/opt/glpi/.env

/etc/apache2/sites-available/glpi.conf

/etc/ssl/certs/vmhome.eryann.lan.crt
/etc/ssl/private/vmhome.eryann.lan.key
```

---

# Résumé

| Élément           | Valeur                  |
| ----------------- | ----------------------- |
| Serveur           | VMHome                  |
| Application       | GLPI                    |
| Conteneur Web     | glpi/glpi               |
| Base de données   | MySQL                   |
| Répertoire        | /opt/glpi               |
| Port interne GLPI | 8080                    |
| Port externe      | 443                     |
| URL               | https://glpi.eryann.lan |
| Reverse Proxy     | Apache2                 |
| Stockage          | Volumes Docker          |
| Certificat        | vmhome.eryann.lan.crt   |
| Clé privée        | vmhome.eryann.lan.key   |
