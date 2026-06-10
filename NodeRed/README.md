# Node-RED - Projet e6mqa

## Présentation

Ce répertoire contient les sauvegardes des flux Node-RED ainsi que les modèles de fichiers d'environnement utilisés par les interfaces de supervision du projet QAI.

Les flux sont destinés à être déployés sur la machine virtuelle **vmmonitoring**.

---

# Contenu du répertoire

```text
NodeRed
│
├── flows_metier.json
├── flows_public.json
├── qai.env
└── qai_public.env
```

---

# Description des fichiers

## flows_metier.json

Flux Node-RED principal destiné aux techniciens.

Fonctionnalités :

* gestion des campagnes de mesure ;
* gestion des boîtiers QAI ;
* visualisation des mesures ;
* consultation des historiques ;
* gestion des étalonnages ;
* supervision des équipements ;
* administration de la plateforme.

---

## flows_public.json

Flux Node-RED destiné à l'affichage public.

Fonctionnalités :

* affichage simplifié des mesures ;
* visualisation de la qualité de l'air ;
* consultation en lecture seule ;
* accès sans fonctions d'administration.

---

## qai.env

Fichier d'environnement du dashboard métier.

Il contient les paramètres :

* MariaDB ;
* Mosquitto MQTT ;
* TLS ;
* identifiants applicatifs.

Fichier cible :

```text
/etc/nodered/qai.env
```

---

## qai_public.env

Fichier d'environnement du dashboard public.

Il contient les paramètres :

* MariaDB ;
* accès lecture seule ;
* configuration du dashboard public.

Fichier cible :

```text
/etc/nodered/qai_public.env
```

---

# Déploiement sur vmmonitoring

## Copie des fichiers d'environnement

```bash
sudo cp qai.env /etc/nodered/
sudo cp qai_public.env /etc/nodered/
```

## Permissions recommandées

```bash
sudo chown root:node-red /etc/nodered/qai.env
sudo chown root:node-red /etc/nodered/qai_public.env

sudo chmod 640 /etc/nodered/qai.env
sudo chmod 640 /etc/nodered/qai_public.env
```

---

# Restauration des flux

## Import du dashboard métier

Dans l'interface Node-RED :

```text
Menu
 └── Import
      └── flows_metier.json
```

---

## Import du dashboard public

Dans l'interface Node-RED :

```text
Menu
 └── Import
      └── flows_public.json
```

---

# Variables d'environnement

Les flux utilisent des variables d'environnement afin de :

* éviter le stockage des identifiants dans les flux ;
* simplifier les changements de configuration ;
* faciliter les sauvegardes ;
* améliorer la sécurité.

Exemples :

```text
${QAI_MYSQL_HOST}
${QAI_MYSQL_DATABASE}
${QAI_MQTT_HOST}
${QAI_MQTT_PORT}
```

---

# Redémarrage de Node-RED

Après modification des fichiers d'environnement :

```bash
sudo systemctl restart nodered
```

Vérification :

```bash
sudo systemctl status nodered
```

Consultation des journaux :

```bash
journalctl -u nodered -f
```

---

# Sauvegarde

Avant toute modification importante :

```bash
cp flows_metier.json flows_metier.json.bak
cp flows_public.json flows_public.json.bak
```

Les exports Node-RED doivent être conservés dans ce répertoire afin de pouvoir reconstruire rapidement l'interface de supervision.

---

# Sécurité

Les fichiers :

```text
qai.env
qai_public.env
```

sont fournis comme exemples de configuration.

Les mots de passe de production ne doivent jamais être publiés dans un dépôt Git public.

Pour une diffusion externe du projet, utiliser uniquement des valeurs fictives ou des fichiers modèles ne contenant aucun secret réel.

---

# Documentation associée

* `../Docs/Manuel_Maintenance/vmmonitoring/README.md`
* `../Docs/Manuel_Maintenance/vmmonitoring/_vmmonitoring_nodered.md`
* `../SQL/structure_complete_qai_db.sql`

Ces documents décrivent l'installation complète de Node-RED, MariaDB, Mosquitto et du système de supervision QAI.

---

# Auteur

Jean-Michel Perra

BTS CIEL option IR — Session 2026
