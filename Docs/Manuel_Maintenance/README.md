# Manuel de maintenance - Projet E6 QAI

## Présentation

Ce manuel décrit les procédures d'installation, de configuration, de maintenance et de sécurisation de l'infrastructure du projet **QAI (Qualité de l'Air Intérieur)**.

L'architecture est composée :

* d'un ou plusieurs boîtiers de mesure QAI basés sur Raspberry Pi ;
* d'un serveur principal de supervision et de collecte des données (**VM Monitoring**) ;
* d'un serveur de réplication de la base de données (**VM Replication**) ;
* d'un serveur de services utilisateurs (**VM Home**) ;
* d'une infrastructure réseau virtualisée sous **Proxmox**.

Les mesures sont transmises via MQTT sécurisé, stockées dans MariaDB puis exploitées par les interfaces de supervision et d'administration.

---

# Architecture générale

```text
                           ┌────────────────────┐
                           │      VM Home       │
                           │--------------------│
                           │ GLPI              │
                           │ Zabbix            │
                           │ Apache Reverse    │
                           │ Proxy HTTPS       │
                           └─────────┬──────────┘
                                     │
                                     │ IPsec
                                     │
┌────────────────────┐      ┌────────▼─────────┐
│   Boîtier QAI      │      │  VM Monitoring   │
│--------------------│ MQTT │------------------│
│ Raspberry Pi OS    ├─────►│ Mosquitto TLS    │
│ Python             │      │ MariaDB          │
│ SGP30              │      │ Node-RED         │
│ UFW                │      │ DNSMasq          │
│ Fail2Ban           │      │ Scripts Python   │
└────────────────────┘      └────────┬─────────┘
                                     │
                                     │ Réplication
                                     │ MariaDB TLS
                                     │
                           ┌─────────▼──────────┐
                           │  VM Replication    │
                           │--------------------│
                           │ MariaDB Replica    │
                           │ Tunnel SSH         │
                           │ Sauvegarde         │
                           └────────────────────┘


                    Hébergé sur infrastructure
                          Proxmox VE
```

---

# Organisation de la documentation

## Documentation commune

Les procédures du dossier **commun** doivent être appliquées sur les différentes machines de l'infrastructure ainsi que sur les boîtiers QAI lorsque cela est pertinent.

### Contenu

* Agent Zabbix
* AIDE
* Auditd
* Debsums
* GLPI Agent
* Politique de mots de passe
* RKHunter
* Rsyslog
* Sysstat
* Unattended-Upgrades
* Durcissement complémentaire

➡ Voir : [Documentation commune](commun/README.md)

---

## Boîtier QAI

Le boîtier QAI réalise l'acquisition des mesures environnementales et leur transmission vers le serveur de supervision.

### Contenu

* Installation Raspberry Pi OS
* Configuration réseau
* SSH
* UFW
* Fail2Ban
* Sysctl
* NTP
* Mosquitto
* Python
* Service qai-hostname

➡ Voir : [Documentation QAI](qai/README.md)

---

## VM Monitoring

Serveur principal de supervision, de collecte et de stockage des données.

### Contenu

* DNSMasq
* MariaDB
* Mosquitto
* Node-RED
* Python
* SSH
* UFW
* Fail2Ban
* Sysctl
* NTP
* IPsec
* Tunnel SSH

➡ Voir : [Documentation VM Monitoring](vmmonitoring/README.md)

---

## VM Replication

Serveur assurant la réplication des données et la continuité de service.

### Contenu

* MariaDB Replica
* SSH
* Tunnel SSH
* UFW
* Fail2Ban
* Sysctl

➡ Voir : [Documentation VM Replication](vmreplication/README.md)

---

## VM Home

Serveur hébergeant les services utilisateurs.

### Contenu

* GLPI
* Zabbix
* Apache Reverse Proxy HTTPS
* IPsec
* Rsyslog
* Réseau et UFW

➡ Voir : [Documentation VM Home](vmhome/README.md)

---

## Infrastructure Proxmox

Documentation relative à l'hyperviseur et aux mécanismes de routage.

### Contenu

* Configuration réseau
* Routage
* Filtrage

➡ Voir : [Documentation Proxmox](opti2_proxmox/README.md)

---



# Objectifs de maintenance

Cette documentation permet :

* l'installation complète de l'infrastructure ;
* la maintenance préventive et corrective ;
* la supervision des équipements ;
* le maintien en condition de sécurité ;
* la sauvegarde et la continuité de service ;
* la reprise d'exploitation en cas d'incident.

---

Auteur : Jean-Michel Perra
Projet BTS CIEL IR 2026 - Système de mesure de la qualité de l'air intérieur (QAI)
