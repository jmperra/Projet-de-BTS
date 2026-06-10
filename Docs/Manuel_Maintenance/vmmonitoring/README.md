# VMMonitoring

## Présentation

VMMonitoring est le serveur de collecte, de traitement et de supervision du projet **QAI (Qualité de l'Air Intérieur)**.

Cette machine assure plusieurs fonctions essentielles :

* collecte des mesures des boîtiers QAI ;
* serveur MQTT Mosquitto ;
* traitement des données via Node-RED ;
* stockage des données dans MariaDB ;
* supervision des équipements ;
* tunnel SSH de réplication ;
* services réseau associés ;
* sécurisation des communications.

Cette documentation regroupe l'ensemble des procédures permettant de déployer, configurer, maintenir ou reconstruire complètement le serveur.

---

# Documentation

## Infrastructure réseau

### Configuration réseau

Configuration des interfaces réseau, adressage IP et connectivité.

➡️ [Configuration réseau](./_vmmonitoring_reseau.md)

### Synchronisation horaire

Configuration du service NTP.

➡️ [Configuration NTP](./_vmmonoitoring_ntp.md)

### DNS et DHCP

Configuration du service DNSMasq.

➡️ [DNSMasq](./_vmmonitoring_dnsmasq.md)

---

## Sécurisation du système

### Serveur SSH

Configuration et durcissement du serveur SSH.

➡️ [SSH](./_vmmonitoring_sshd.md)

### Pare-feu UFW

Configuration du pare-feu local.

➡️ [UFW](./_vmmonitoring_ufw.md)

### Fail2Ban

Protection contre les attaques par force brute.

➡️ [Fail2Ban](./_vmmonitoring_fail2ban.md)

### Durcissement du noyau Linux

Configuration des paramètres de sécurité sysctl.

➡️ [Sysctl](./_vmmonitoring_sysctl.md)

---

## Communication sécurisée

### Tunnel VPN IPsec

Configuration du tunnel VPN reliant VMMonitoring à VMHome.

➡️ [VPN IPsec](./_vmmonitoring_ipsec.md)

### Tunnel SSH de réplication

Configuration du tunnel SSH utilisé pour la réplication MariaDB.

➡️ [Tunnel SSH](./_vmmonitoring_tunnelSSH.md)

---

## Services applicatifs

### Serveur MQTT Mosquitto

Configuration du broker MQTT.

➡️ [Mosquitto](./_vmmonitoring_mosquitto.md)

### Traitement des données Node-RED

Configuration des flux et traitements Node-RED.

➡️ [Node-RED](./_vmmonitoring_nodered.md)

### Environnement Python

Installation des dépendances Python nécessaires aux scripts du projet.

➡️ [Python](./_vmmonitoring_python.md)

### Base de données MariaDB

Configuration de la base de données du projet.

➡️ [MariaDB](./_vmmonitoring_mariadb.md)

---

# Reconstruction complète du serveur

Ordre recommandé de déploiement :

1. [Configuration réseau](./_vmmonitoring_reseau.md)
2. [Configuration NTP](./_vmmonoitoring_ntp.md)
3. [DNSMasq](./_vmmonitoring_dnsmasq.md)
4. [VPN IPsec](./_vmmonitoring_ipsec.md)
5. [SSH](./_vmmonitoring_sshd.md)
6. [UFW](./_vmmonitoring_ufw.md)
7. [Fail2Ban](./_vmmonitoring_fail2ban.md)
8. [Sysctl](./_vmmonitoring_sysctl.md)
9. [Mosquitto](./_vmmonitoring_mosquitto.md)
10. [MariaDB](./_vmmonitoring_mariadb.md)
11. [Tunnel SSH](./_vmmonitoring_tunnelSSH.md)
12. [Python](./_vmmonitoring_python.md)
13. [Node-RED](./_vmmonitoring_nodered.md)

---

# Architecture fonctionnelle

```text
Boîtiers QAI
      │
      │ MQTT TLS
      ▼
 Mosquitto
      │
      ▼
  Node-RED
      │
      ▼
  MariaDB
      │
      ├────────► Réplication MariaDB (vmReplication)
      │
      ▼
 Supervision et exploitation

      │
      ▼
     VPN IPSEC
      │
      ▼
    VMHome
```

---

# Services hébergés

## Services système

* SSH
* DNSMasq
* UFW
* Fail2Ban
* NTP
* StrongSwan

## Services applicatifs

* Mosquitto
* Node-RED
* MariaDB
* Scripts Python
* Tunnel SSH de réplication

---

# Arborescence

```text
vmmonitoring/
├── README.md
├── _vmmonitoring_ipsec.md
├── _vmmonitoring_dnsmasq.md
├── _vmmonitoring_fail2ban.md
├── _vmmonitoring_mariadb.md
├── _vmmonitoring_mosquitto.md
├── _vmmonitoring_nodered.md
├── _vmmonitoring_python.md
├── _vmmonitoring_reseau.md
├── _vmmonitoring_sshd.md
├── _vmmonitoring_sysctl.md
├── _vmmonitoring_tunnelSSH.md
├── _vmmonitoring_ufw.md
└── _vmmonoitoring_ntp.md
```

---

# Accès rapide

| Domaine    | Documentation                                                 |
| ---------- | ------------------------------------------------------------- |
| Réseau     | [📄 _vmmonitoring_reseau.md](./_vmmonitoring_reseau.md)       |
| NTP        | [📄 _vmmonoitoring_ntp.md](./_vmmonoitoring_ntp.md)           |
| DNSMasq    | [📄 _vmmonitoring_dnsmasq.md](./_vmmonitoring_dnsmasq.md)     |
| SSH        | [📄 _vmmonitoring_sshd.md](./_vmmonitoring_sshd.md)           |
| UFW        | [📄 _vmmonitoring_ufw.md](./_vmmonitoring_ufw.md)             |
| Fail2Ban   | [📄 _vmmonitoring_fail2ban.md](./_vmmonitoring_fail2ban.md)   |
| Sysctl     | [📄 _vmmonitoring_sysctl.md](./_vmmonitoring_sysctl.md)       |
| IPsec      | [📄 vmmonitoring_ipsec.md](./_vmmonitoring_ipsec.md)           |
| Tunnel SSH | [📄 _vmmonitoring_tunnelSSH.md](./_vmmonitoring_tunnelSSH.md) |
| Mosquitto  | [📄 _vmmonitoring_mosquitto.md](./_vmmonitoring_mosquitto.md) |
| MariaDB    | [📄 _vmmonitoring_mariadb.md](./_vmmonitoring_mariadb.md)     |
| Python     | [📄 _vmmonitoring_python.md](./_vmmonitoring_python.md)       |
| Node-RED   | [📄 _vmmonitoring_nodered.md](./_vmmonitoring_nodered.md)     |

---

# Remarque

Les certificats, mots de passe, clés privées, secrets MQTT, secrets MariaDB et identifiants de réplication ne doivent pas être stockés dans la documentation.

Les exemples présents dans les fiches doivent être anonymisés avant diffusion ou publication.
