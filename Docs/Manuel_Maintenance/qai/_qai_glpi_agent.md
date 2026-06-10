# Installation et configuration de GLPI Agent sous Debian 13 

## Objectif

Cette procédure permet d'installer et de configurer GLPI Agent afin qu'un équipement Debian soit automatiquement inventorié dans GLPI via HTTPS.

---

# Vérification de l'installation

Vérifier que l'agent est installé :

```bash
which glpi-agent
```

Résultat attendu :

```text
/usr/bin/glpi-agent
```

Afficher la version :

```bash
glpi-agent --version
```

Exemple :

```text
GLPI Agent (1.17-1)
Built by Debian
```

---

# Vérification du service

Contrôler l'état du service :

```bash
systemctl status glpi-agent --no-pager
```

Résultat attendu :

```text
Active: active (running)
```

---

# Configuration du serveur GLPI

Le fichier de configuration principal est :

```text
/etc/glpi-agent/conf.d/00-install.cfg
```

Exemple de configuration :

```ini
server = https://vmhome.eryann.lan/front/inventory.php

no-category = cpu

ssl-fingerprint = sha256$aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
```

## Description des paramètres

| Paramètre         | Description                                     |
| ----------------- | ----------------------------------------------- |
| `server`          | URL d'inventaire GLPI                           |
| `no-category`     | Exclut certaines informations de l'inventaire   |
| `ssl-fingerprint` | Empreinte SHA256 du certificat HTTPS du serveur |

---

# Vérifier la configuration appliquée

Afficher le serveur configuré :

```bash
grep -R "^server" /etc/glpi-agent/
```

Afficher l'empreinte SSL configurée :

```bash
grep -R "ssl-fingerprint" /etc/glpi-agent/
```

Exemple :

```text
/etc/glpi-agent/conf.d/00-install.cfg:server = https://vmhome.eryann.lan/front/inventory.php

/etc/glpi-agent/conf.d/00-install.cfg:ssl-fingerprint = sha256$aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
```

---

# Récupération de l'empreinte SSL (Fingerprint)

Depuis le poste client, récupérer le certificat présenté par le serveur :

```bash
openssl s_client -connect vmhome.eryann.lan:443 \
-servername vmhome.eryann.lan </dev/null 2>/dev/null \
| openssl x509 -noout -fingerprint -sha256
```

Exemple de résultat :

```text
sha256 Fingerprint=AA:BB:CC:DD:EE:FF:11:22:33:44:55:66:77:88:99:AA:BB:CC:DD:EE:FF:11:22:33:44:55:66:77:88:99:AA
```

---

# Conversion au format GLPI Agent

L'empreinte retournée par OpenSSL doit être :

* convertie en minuscules ;
* les caractères `:` supprimés ;
* précédée de `sha256$`.

Exemple :

Résultat OpenSSL :

```text
sha256 Fingerprint=AA:BB:CC:DD:EE:FF
```

Configuration GLPI Agent :

```ini
ssl-fingerprint = sha256$aabbccddeeff
```

---

# Modification de la configuration

Éditer le fichier :

```bash
nano /etc/glpi-agent/conf.d/00-install.cfg
```

Ajouter ou modifier :

```ini
ssl-fingerprint = sha256$VOTRE_EMPREINTE_SSL_ICI
```

Remplacer `VOTRE_EMPREINTE_SSL_ICI` par l'empreinte réellement obtenue depuis votre serveur GLPI.

---

# Redémarrage du service

Après modification :

```bash
systemctl restart glpi-agent
```

Vérifier le démarrage :

```bash
systemctl status glpi-agent --no-pager
```

---

# Forcer un inventaire

Inventaire simple :

```bash
glpi-agent --force
```

Inventaire complet avec débogage :

```bash
glpi-agent --force --full --debug
```

Les messages suivants indiquent généralement un fonctionnement correct :

```text
server0 answer shows it supports GLPI Agent protocol
running task Inventory
```

---

# Vérification dans GLPI

Se connecter à l'interface GLPI puis accéder à :

```text
Parc → Ordinateurs
```

Vérifier que l'équipement apparaît dans l'inventaire.

---

# Vérification finale

Contrôler l'ensemble de la configuration :

```bash
which glpi-agent

glpi-agent --version

systemctl status glpi-agent --no-pager

grep -R "^server" /etc/glpi-agent/

grep -R "ssl-fingerprint" /etc/glpi-agent/
```

L'agent doit être actif et l'URL configurée doit correspondre au serveur d'inventaire GLPI :

```text
https://vmhome.eryann.lan/front/inventory.php
```

Cette méthode permet de sécuriser la connexion HTTPS même avec un certificat autosigné, sans désactiver la vérification TLS.
