# Fiche installation d'Apache en Reverse Proxy HTTPS sur VMHome

## Objectif

Cette procédure décrit la configuration du serveur **Apache2** installé sur **VMHome** afin de publier plusieurs applications internes en **HTTPS** grâce à un reverse proxy.

Apache est utilisé pour :

* écouter les ports HTTP et HTTPS ;
* rediriger les accès HTTP vers HTTPS ;
* présenter un certificat SSL auto-signé ;
* transmettre les requêtes vers les services Docker internes ;
* publier GLPI et Zabbix avec des noms DNS distincts.

Dans cette infrastructure, Apache publie :

| Application | URL                         | Port local redirigé |
| ----------- | --------------------------- | ------------------- |
| GLPI        | `https://glpi.eryann.lan`   | `127.0.0.1:8080`    |
| Zabbix      | `https://zabbix.eryann.lan` | `127.0.0.1:8081`    |

---

# Architecture

```text
Client
  |
  | HTTPS 443
  v
Apache2 sur VMHome
  |
  +--> GLPI   : http://127.0.0.1:8080
  |
  +--> Zabbix : http://127.0.0.1:8081
```

Apache joue le rôle de point d'entrée HTTPS.
Les applications restent accessibles localement sur VMHome par des ports Docker.

---

# Installation d'Apache et OpenSSL

Installer Apache2 et OpenSSL :

```bash
apt update
apt install apache2 openssl -y
```

Vérifier l'état du service :

```bash
systemctl status apache2 --no-pager
```

Sur VMHome, le service Apache est actif et démarré automatiquement :

```text
apache2.service - The Apache HTTP Server
Active: active (running)
```

---

# Modules Apache activés

Les modules nécessaires au reverse proxy HTTPS sont activés dans :

```text
/etc/apache2/mods-enabled/
```

Les modules importants observés sur VMHome sont :

| Module          | Rôle                                   |
| --------------- | -------------------------------------- |
| `ssl`           | Activation du HTTPS                    |
| `proxy`         | Fonction reverse proxy                 |
| `proxy_http`    | Proxy vers des services HTTP           |
| `headers`       | Ajout des en-têtes `X-Forwarded-*`     |
| `rewrite`       | Réécriture/redirection d'URL           |
| `socache_shmcb` | Cache SSL utilisé par Apache           |
| `mpm_event`     | Module de gestion des processus Apache |

Commandes d'activation utilisées ou équivalentes :

```bash
a2enmod ssl
a2enmod proxy
a2enmod proxy_http
a2enmod headers
a2enmod rewrite
```

Redémarrer Apache après activation :

```bash
systemctl restart apache2
```

Vérifier les modules chargés :

```bash
apache2ctl -M
```

---

# Certificat SSL utilisé sur VMHome

## Type de certificat

Le certificat utilisé sur VMHome est un **certificat auto-signé**.

Il n'y a pas de CA séparée utilisée pour Apache dans la configuration actuellement observée.

Le certificat a été généré directement avec OpenSSL.

Commande présente dans l'historique :

```bash
openssl req -x509 -nodes -days 3650 -newkey rsa:4096 \
-keyout /etc/ssl/private/vmhome.eryann.lan.key \
-out /etc/ssl/certs/vmhome.eryann.lan.crt \
-subj "/CN=vmhome.eryann.lan"
```

Cette commande crée directement :

* une clé privée RSA 4096 bits ;
* un certificat auto-signé ;
* une validité de 3650 jours ;
* un sujet `CN=vmhome.eryann.lan`.

---

## Emplacement des fichiers SSL

Certificat public :

```text
/etc/ssl/certs/vmhome.eryann.lan.crt
```

Clé privée :

```text
/etc/ssl/private/vmhome.eryann.lan.key
```

Permissions observées :

```text
-rw-r----- 1 root root 1830 /etc/ssl/certs/vmhome.eryann.lan.crt
-rw------- 1 root root 3272 /etc/ssl/private/vmhome.eryann.lan.key
```

La clé privée est uniquement lisible par `root`, ce qui limite les risques d'exposition.

---

## Vérification du certificat

Commande utilisée :

```bash
openssl x509 -in /etc/ssl/certs/vmhome.eryann.lan.crt -text -noout
```

Informations observées :

| Élément                 | Valeur                    |
| ----------------------- | ------------------------- |
| Version                 | X.509 v3                  |
| Algorithme de signature | `sha256WithRSAEncryption` |
| Sujet                   | `CN=vmhome.eryann.lan`    |
| Émetteur                | `CN=vmhome.eryann.lan`    |
| Type                    | Auto-signé                |
| Clé publique            | RSA 4096 bits             |
| Début de validité       | 04/06/2026                |
| Fin de validité         | 01/06/2036                |
| Basic Constraints       | `CA:TRUE`                 |

Le sujet et l'émetteur sont identiques :

```text
Issuer: CN=vmhome.eryann.lan
Subject: CN=vmhome.eryann.lan
```

Cela confirme que le certificat est auto-signé.

---

## Remarque sur les noms DNS

Le certificat contient uniquement le nom commun :

```text
CN=vmhome.eryann.lan
```

Aucun champ `Subject Alternative Name` n'a été observé dans le certificat.

Apache utilise cependant ce même certificat pour :

```text
glpi.eryann.lan
zabbix.eryann.lan
vmhome.eryann.lan
```

Dans un navigateur moderne, cela peut provoquer un avertissement de certificat, car le certificat n'inclut pas explicitement `glpi.eryann.lan` et `zabbix.eryann.lan` dans des SAN.

Pour le projet, cette configuration est acceptable en environnement de laboratoire, mais elle n'est pas équivalente à un certificat public valide.

---

# Configuration des ports Apache

Fichier :

```text
/etc/apache2/ports.conf
```

Contenu observé :

```apache
Listen 80

<IfModule ssl_module>
        Listen 443
</IfModule>

<IfModule mod_gnutls.c>
        Listen 443
</IfModule>
```

Apache écoute donc sur :

| Port | Usage |
| ---- | ----- |
| 80   | HTTP  |
| 443  | HTTPS |

---

# Sites Apache disponibles

Répertoire :

```text
/etc/apache2/sites-available/
```

Fichiers observés :

```text
000-default.conf
default-ssl.conf
glpi.conf
zabbix.conf
```

Les fichiers importants pour le reverse proxy sont :

```text
/etc/apache2/sites-available/glpi.conf
/etc/apache2/sites-available/zabbix.conf
```

---

# Sites Apache activés

Répertoire :

```text
/etc/apache2/sites-enabled/
```

Sites activés observés :

```text
glpi.conf -> ../sites-available/glpi.conf
zabbix.conf -> ../sites-available/zabbix.conf
```

Cela signifie que seuls les VirtualHosts GLPI et Zabbix sont actifs pour cette configuration.

---

# Configuration Reverse Proxy GLPI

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

## Explication

Le VirtualHost HTTP écoute sur le port 80 :

```apache
<VirtualHost *:80>
```

Il redirige vers l'adresse HTTPS de GLPI :

```apache
Redirect permanent / https://glpi.eryann.lan/
```

Le VirtualHost HTTPS écoute sur le port 443 :

```apache
<VirtualHost *:443>
```

Il utilise le certificat auto-signé installé sur VMHome :

```apache
SSLCertificateFile /etc/ssl/certs/vmhome.eryann.lan.crt
SSLCertificateKeyFile /etc/ssl/private/vmhome.eryann.lan.key
```

Il transmet ensuite les requêtes vers le conteneur GLPI :

```apache
ProxyPass / http://127.0.0.1:8080/
ProxyPassReverse / http://127.0.0.1:8080/
```

---

# Configuration Reverse Proxy Zabbix

Fichier :

```text
/etc/apache2/sites-available/zabbix.conf
```

Contenu :

```apache
<VirtualHost *:80>
    ServerName zabbix.eryann.lan

    Redirect permanent / https://zabbix.eryann.lan/
</VirtualHost>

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

    ErrorLog ${APACHE_LOG_DIR}/zabbix-error.log
    CustomLog ${APACHE_LOG_DIR}/zabbix-access.log combined
</VirtualHost>
```

## Explication

Le VirtualHost HTTP redirige vers HTTPS :

```apache
Redirect permanent / https://zabbix.eryann.lan/
```

Le VirtualHost HTTPS utilise le même certificat que GLPI :

```apache
SSLCertificateFile /etc/ssl/certs/vmhome.eryann.lan.crt
SSLCertificateKeyFile /etc/ssl/private/vmhome.eryann.lan.key
```

Les requêtes sont transmises vers le service Zabbix exposé localement sur le port 8081 :

```apache
ProxyPass / http://127.0.0.1:8081/
ProxyPassReverse / http://127.0.0.1:8081/
```

Des journaux spécifiques sont configurés pour Zabbix :

```apache
ErrorLog ${APACHE_LOG_DIR}/zabbix-error.log
CustomLog ${APACHE_LOG_DIR}/zabbix-access.log combined
```

---

# En-têtes transmis aux applications

Les deux configurations utilisent :

```apache
RequestHeader set X-Forwarded-Proto "https"
RequestHeader set X-Forwarded-Port "443"
```

Ces en-têtes indiquent aux applications que la connexion initiale du client est faite en HTTPS, même si Apache transmet ensuite la requête en HTTP local vers le conteneur.

Cela évite certains problèmes de redirection ou de génération d'URL dans les applications web.

---

# Activation des sites

Activer les sites :

```bash
a2ensite glpi.conf
a2ensite zabbix.conf
```

Recharger Apache :

```bash
systemctl reload apache2
```

Sur VMHome, les liens symboliques suivants sont présents :

```text
/etc/apache2/sites-enabled/glpi.conf -> ../sites-available/glpi.conf
/etc/apache2/sites-enabled/zabbix.conf -> ../sites-available/zabbix.conf
```

---

# Vérification des VirtualHosts

Commande :

```bash
apachectl -S
```

Résultat observé :

```text
VirtualHost configuration:
*:80                   is a NameVirtualHost
         default server vmhome.eryann.lan (/etc/apache2/sites-enabled/glpi.conf:1)
         port 80 namevhost vmhome.eryann.lan (/etc/apache2/sites-enabled/glpi.conf:1)
         port 80 namevhost zabbix.eryann.lan (/etc/apache2/sites-enabled/zabbix.conf:1)
*:443                  is a NameVirtualHost
         default server glpi.eryann.lan (/etc/apache2/sites-enabled/glpi.conf:6)
         port 443 namevhost glpi.eryann.lan (/etc/apache2/sites-enabled/glpi.conf:6)
                 alias vmhome.eryann.lan
         port 443 namevhost zabbix.eryann.lan (/etc/apache2/sites-enabled/zabbix.conf:7)
```

Cette sortie confirme que :

* GLPI est le VirtualHost par défaut en HTTPS ;
* Zabbix possède son propre VirtualHost HTTPS ;
* `vmhome.eryann.lan` est un alias du VirtualHost GLPI ;
* les ports 80 et 443 sont bien configurés en NameVirtualHost.

---

# Vérification des ports ouverts

Commande :

```bash
ss -tlnp | grep apache
```

Résultat observé :

```text
LISTEN 0 511 *:443 *:* users:(("apache2",...))
LISTEN 0 511 *:80  *:* users:(("apache2",...))
```

Apache écoute donc correctement sur les ports 80 et 443.

---

# Vérification des conteneurs Docker publiés

Commande :

```bash
docker ps
```

Conteneurs observés :

```text
glpi/glpi:latest                                0.0.0.0:8080->80/tcp
zabbix/zabbix-web-nginx-mysql:alpine-7.4-latest 0.0.0.0:8081->8080/tcp
```

Les ports utilisés par Apache correspondent donc bien aux ports exposés par Docker.

| Application | Conteneur                         | Port Docker        |
| ----------- | --------------------------------- | ------------------ |
| GLPI        | `glpi-glpi-1`                     | `8080 -> 80/tcp`   |
| Zabbix Web  | `zabbix-zabbix-web-nginx-mysql-1` | `8081 -> 8080/tcp` |

---

# Vérification de la configuration Apache

Tester la syntaxe :

```bash
apachectl configtest
```

Résultat attendu :

```text
Syntax OK
```

Recharger la configuration :

```bash
systemctl reload apache2
```

Vérifier le service :

```bash
systemctl status apache2 --no-pager
```

---

# Incident rencontré : mauvais chemin de certificat

Lors de la configuration du reverse proxy Zabbix, Apache a échoué au rechargement à cause d'un mauvais chemin de certificat.

Erreur observée :

```text
AH00526: Syntax error on line 11 of /etc/apache2/sites-enabled/zabbix.conf:
SSLCertificateFile: file '/etc/ssl/certs/eryann.lan.crt' does not exist or is empty
```

Cette erreur indique que le fichier déclaré dans `SSLCertificateFile` n'existait pas ou était vide.

La configuration a été corrigée en utilisant le certificat réellement présent sur VMHome :

```apache
SSLCertificateFile /etc/ssl/certs/vmhome.eryann.lan.crt
SSLCertificateKeyFile /etc/ssl/private/vmhome.eryann.lan.key
```

Après correction, Apache a été rechargé correctement :

```text
Reloaded apache2.service - The Apache HTTP Server.
```

---

# Maintenance

## Recharger Apache

À utiliser après une modification de VirtualHost :

```bash
systemctl reload apache2
```

## Redémarrer Apache

À utiliser après activation de modules ou problème de service :

```bash
systemctl restart apache2
```

## Consulter les journaux système

```bash
journalctl -u apache2 -f
```

## Consulter le journal d'erreurs Apache

```bash
tail -f /var/log/apache2/error.log
```

## Consulter les journaux Zabbix dédiés

```bash
tail -f /var/log/apache2/zabbix-error.log
tail -f /var/log/apache2/zabbix-access.log
```

---

# Sauvegarde

Fichiers et répertoires à sauvegarder :

```text
/etc/apache2/
/etc/ssl/certs/vmhome.eryann.lan.crt
/etc/ssl/private/vmhome.eryann.lan.key
```

Exemple de sauvegarde :

```bash
tar czf sauvegarde-apache-vmhome.tar.gz \
/etc/apache2 \
/etc/ssl/certs/vmhome.eryann.lan.crt \
/etc/ssl/private/vmhome.eryann.lan.key
```

---

# Fichiers importants

```text
/etc/apache2/apache2.conf
/etc/apache2/ports.conf

/etc/apache2/sites-available/glpi.conf
/etc/apache2/sites-available/zabbix.conf

/etc/apache2/sites-enabled/glpi.conf
/etc/apache2/sites-enabled/zabbix.conf

/etc/apache2/mods-enabled/ssl.load
/etc/apache2/mods-enabled/ssl.conf
/etc/apache2/mods-enabled/proxy.load
/etc/apache2/mods-enabled/proxy.conf
/etc/apache2/mods-enabled/proxy_http.load
/etc/apache2/mods-enabled/headers.load
/etc/apache2/mods-enabled/rewrite.load

/etc/ssl/certs/vmhome.eryann.lan.crt
/etc/ssl/private/vmhome.eryann.lan.key

/var/log/apache2/error.log
/var/log/apache2/access.log
/var/log/apache2/zabbix-error.log
/var/log/apache2/zabbix-access.log
```

---

# Résumé

| Élément                  | Valeur                                   |
| ------------------------ | ---------------------------------------- |
| Serveur                  | VMHome                                   |
| Logiciel                 | Apache2                                  |
| Fonction                 | Reverse Proxy HTTPS                      |
| Applications publiées    | GLPI, Zabbix                             |
| URL GLPI                 | `https://glpi.eryann.lan`                |
| URL Zabbix               | `https://zabbix.eryann.lan`              |
| Port HTTP                | 80                                       |
| Port HTTPS               | 443                                      |
| Port local GLPI          | 8080                                     |
| Port local Zabbix        | 8081                                     |
| Certificat               | `/etc/ssl/certs/vmhome.eryann.lan.crt`   |
| Clé privée               | `/etc/ssl/private/vmhome.eryann.lan.key` |
| Type de certificat       | Auto-signé                               |
| Nom commun du certificat | `vmhome.eryann.lan`                      |
| Algorithme               | RSA 4096 bits                            |
| Validité                 | 04/06/2026 au 01/06/2036                 |
| Sites activés            | `glpi.conf`, `zabbix.conf`               |
| Utilisateur Apache       | `www-data`                               |
| Groupe Apache            | `www-data`                               |
