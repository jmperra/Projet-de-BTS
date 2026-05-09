# Architecture proposée du système QAI

## 1. Objectif de l’architecture

L’objectif est de concevoir une architecture de mesure de la qualité de l’air :

- simple à comprendre ;
- robuste ;
- sécurisée ;
- maintenable ;
- compatible avec plusieurs boîtiers de mesure ;
- adaptée au niveau BTS CIEL option IR.

Le système doit permettre la mesure, la remontée, le stockage, la consultation et l’administration des données de qualité de l’air.

Les contraintes retenues sont :

- échanges sécurisés par MQTT avec TLS ;
- base de données MySQL/MariaDB ;
- interface de supervision avec Node-RED ;
- identification des boîtiers par adresse MAC Wi-Fi ;
- prise en charge de 5 boîtiers maximum ;
- séparation entre acquisition, traitement, stockage et supervision ;
- sauvegarde régulière de la base ;
- réplication distante de la base principale.

---

## 2. Architecture générale

```text
[Boîtier QAI Raspberry Pi]
        |
        | MQTT TLS
        v
[Broker MQTT Mosquitto]
        |
        v
[Service applicatif Python]
        |
        +----------------------+
        |                      |
        v                      v
[Base MySQL principale]   [Node-RED]
        |                      |
        |                      v
        |              [Dashboard / Interface technicien]
        |
        +--> [Sauvegardes locales]
        |
        +--> [Réplication MySQL distante]
```

Accès utilisateur :

```text
[Technicien]
     |
     | HTTPS
     v
[Micro-DNS : vmmonitoring.eryann.lan]
     |
     v
[Reverse proxy Apache HTTPS]
     |
     v
[Node-RED]
```

---

## 3. Description des composants

### 3.1 Boîtier QAI

Le boîtier QAI est basé sur un Raspberry Pi.

Il embarque :

- un capteur SGP30 ;
- trois LED d’état ;
- une connexion Wi-Fi ;
- un programme Python modulaire ;
- un client MQTT sécurisé par TLS.

Le boîtier assure uniquement les fonctions locales :

- connexion au Wi-Fi ;
- identification par adresse MAC Wi-Fi ;
- connexion au broker MQTT ;
- annonce automatique au serveur ;
- réception de la configuration de campagne ;
- réception des commandes START / STOP ;
- acquisition des mesures ;
- pilotage des LED ;
- publication des mesures ;
- publication de son état.

Le boîtier ne se connecte jamais directement à la base MySQL.

Cette séparation limite les risques de compromission de la base depuis un boîtier terrain.

---

### 3.2 Broker MQTT sécurisé

Le broker MQTT assure les échanges entre les boîtiers QAI et le serveur de monitoring.

Le broker retenu est Mosquitto.

Fonctions principales :

- chiffrement TLS ;
- authentification des clients ;
- contrôle des droits par ACL ;
- réception des annonces des boîtiers ;
- réception des mesures ;
- diffusion des configurations ;
- diffusion des commandes START / STOP.

Topics MQTT proposés :

| Fonction | Topic |
|---|---|
| Annonce d’un boîtier | `qai/boitiers/annonce` |
| Configuration d’un boîtier | `qai/boitiers/<mac>/config` |
| Commandes START / STOP | `qai/boitiers/<mac>/cmd` |
| État d’un boîtier | `qai/boitiers/<mac>/status` |
| Mesures | `qai/mesures/<mac>` |
| Alertes | `qai/alertes/<mac>` |

---

### 3.3 Service applicatif Python

Le service Python constitue le cœur applicatif du système.

Il réalise :

- l’écoute des messages MQTT ;
- la détection des nouveaux boîtiers ;
- l’appairage des boîtiers ;
- le contrôle de cohérence des données reçues ;
- l’enregistrement des mesures dans MySQL ;
- la gestion des campagnes ;
- l’envoi des configurations aux boîtiers ;
- l’envoi des commandes START / STOP ;
- la supervision des états ;
- la génération d’alertes ;
- la journalisation des événements.

---

### 3.4 Base de données MySQL/MariaDB

La base de données constitue la source de vérité du système.

Elle stocke notamment :

- les boîtiers ;
- les sites ;
- les salles ;
- les campagnes ;
- les mesures ;
- les utilisateurs ;
- les appairages ;
- les alertes ;
- les journaux techniques.

---

### 3.5 Node-RED

Node-RED est utilisé comme interface de supervision et d’administration.

Il permet :

- la visualisation des mesures ;
- l’affichage des courbes ;
- l’état des boîtiers ;
- la création ou le lancement d’une campagne ;
- l’association d’un boîtier à une salle ;
- la consultation des alertes ;
- la supervision technique.

---

### 3.6 Reverse proxy Apache et accès HTTPS

Node-RED n’est pas exposé directement.

L’accès utilisateur passe par :

- un nom DNS local : `vmmonitoring.eryann.lan` ;
- un reverse proxy Apache ;
- une terminaison HTTPS ;
- une redirection vers le service Node-RED local.

---

## 4. Sauvegarde, purge et réplication

### 4.1 Sauvegarde locale

La base MySQL fait l’objet de sauvegardes régulières :

- dump SQL ;
- compression gzip ;
- stockage dans `/var/backups/qai` ;
- conservation tournante.

Exemple :

```text
backup_qai_2026-05-09_0200.sql.gz
```

### 4.2 Réplication distante

La base principale est répliquée vers un second serveur MySQL/MariaDB.

Objectifs :

- disponibilité des données ;
- reprise après incident ;
- redondance.

---

## 5. Sécurisation de l’architecture

Mesures retenues :

- MQTT TLS ;
- ACL Mosquitto ;
- aucun accès direct des boîtiers à MySQL ;
- reverse proxy HTTPS ;
- durcissement Debian ;
- durcissement Raspberry Pi OS ;
- pare-feu UFW ;
- sauvegardes régulières ;
- séparation des rôles applicatifs.

---

## 6. Conclusion

Architecture retenue :

```text
Boîtiers QAI Raspberry Pi
        ↓ MQTT TLS
Broker Mosquitto sécurisé
        ↓
Service Python de traitement
        ↓
Base MySQL principale
        ↓
Node-RED / Dashboard / Interface technicien
        ↓
Sauvegardes locales + réplication distante
```

Cette architecture est :

- cohérente ;
- sécurisée ;
- modulaire ;
- évolutive ;
- adaptée à un projet BTS CIEL ;
- compatible avec une supervision centralisée.
