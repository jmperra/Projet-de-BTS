# VMHome

## Présentation

VMHome est le serveur central de l'infrastructure du projet QAI.

Il héberge les principaux services d'administration, de supervision et de centralisation :

* GLPI ;
* Zabbix ;
* Apache Reverse Proxy ;
* VPN IPsec ;
* Rsyslog ;
* Services Docker.

---

# Documentation

## Infrastructure réseau

### Réseau et pare-feu

Configuration réseau, adressage IP, services exposés et filtrage UFW.

➡️ [Configuration réseau et pare-feu](./_vmhome_reseau_ufw.md)

---

## Communications sécurisées

### Tunnel VPN IPsec

Configuration du tunnel VPN entre vmMonitoring et VMHome.

➡️ [Configuration VPN IPsec](./_vmhome_ipsec.md)

---

## Publication HTTPS

### Apache Reverse Proxy

Configuration d'Apache2 pour publier les services Docker en HTTPS.

➡️ [Apache Reverse Proxy](./_vmhome_reverseProxyApache2.md)

---

## Gestion de parc

### GLPI

Déploiement et configuration de GLPI.

➡️ [Serveur GLPI](./_vmhome_glpiServeur.md)

---

## Supervision

### Zabbix

Installation et configuration de Zabbix 7.4 sous Docker.

➡️ [Plateforme Zabbix](./_vmhome_zabbix.md)

---

## Centralisation des journaux

### Rsyslog

Configuration du serveur de collecte des journaux système.

➡️ [Centralisation Syslog](./_vmhome_rsyslogVM.md)

---

# Reconstruction complète du serveur

Ordre recommandé :

1. [Configuration réseau et pare-feu](./_vmhome_reseau_ufw.md)
2. [Configuration VPN IPsec](./_vmhome_ipsec.md)
3. [Apache Reverse Proxy](./_vmhome_reverseProxyApache2.md)
4. [Serveur GLPI](./_vmhome_glpiServeur.md)
5. [Plateforme Zabbix](./_vmhome_zabbix.md)
6. [Centralisation Syslog](./_vmhome_rsyslogVM.md)

---

# Services hébergés

## Services système

* SSH
* Apache2
* StrongSwan
* Rsyslog
* UFW

## Services Docker

* GLPI
* MariaDB GLPI
* Zabbix Server
* Zabbix Web
* MariaDB Zabbix

---

# Arborescence

```text
vmhome/
├── README.md
├── _vmhome_reseau_ufw.md
├── _vmhome_ipsec.md
├── _vmhome_reverseProxyApache2.md
├── _vmhome_glpiServeur.md
├── _vmhome_zabbix.md
└── _vmhome_rsyslogVM.md
```

---

# Accès rapide

| Domaine              | Documentation                                                         |
| -------------------- | --------------------------------------------------------------------- |
| Réseau et pare-feu   | [📄 _vmhome_reseau_ufw.md](./_vmhome_reseau_ufw.md)                   |
| VPN IPsec            | [📄 _vmhome_ipsec.md](./_vmhome_ipsec.md)                             |
| Reverse Proxy Apache | [📄 _vmhome_reverseProxyApache2.md](./_vmhome_reverseProxyApache2.md) |
| GLPI                 | [📄 _vmhome_glpiServeur.md](./_vmhome_glpiServeur.md)                 |
| Zabbix               | [📄 _vmhome_zabbix.md](./_vmhome_zabbix.md)                           |
| Rsyslog              | [📄 _vmhome_rsyslogVM.md](./_vmhome_rsyslogVM.md)                     |

---

# Remarque

Les mots de passe, certificats privés, secrets VPN, identifiants Docker et informations sensibles ne doivent pas être intégrés dans la documentation.

Les exemples présents dans les fiches doivent être anonymisés avant publication de la documentation Doxygen.
