# VMReplication

## Présentation

VMReplication est le serveur de réplication et de secours du projet **QAI (Qualité de l'Air Intérieur)**.

Son rôle principal est d'assurer la conservation des données issues du serveur principal **vmMonitoring** grâce à une réplication MariaDB sécurisée.

La machine participe également à la supervision et à la centralisation des journaux du projet.

Ses principales fonctions sont :

* réplication MariaDB ;
* réception du tunnel SSH inverse ;
* supervision via Zabbix ;
* transmission des journaux vers vmHome ;
* stockage temporaire des données ;
* sécurisation des accès administrateur.

Les documentations de ce dossier décrivent les configurations réellement déployées sur le serveur.

---

# Documentation

## Infrastructure réseau

### Réseau et pare-feu

Configuration réseau du serveur, routage, UFW et filtrage des flux.

➡️ [Configuration réseau et UFW](./_vmreplication_reseau_et_ufw.md)

---

## Sécurisation du système

### Serveur SSH

Configuration et durcissement du service SSH utilisé pour l'administration et la réception du tunnel de réplication.

➡️ [Configuration SSH](./_vmreplication_sshd.md)

### Fail2Ban

Protection contre les attaques par force brute sur SSH et MariaDB.

➡️ [Configuration Fail2Ban](./_vmreplication_fail2ban.md)

### Durcissement Sysctl

Configuration des paramètres de sécurité du noyau Linux.

➡️ [Configuration Sysctl](./_vmreplication_sysctl.md)

---

## Réplication des données

### Tunnel SSH inverse

Mise en œuvre du tunnel SSH inverse permettant à MariaDB de joindre le serveur maître sans exposer le port 3306 sur le réseau.

➡️ [Tunnel SSH inverse](./_vmreplication_tunnelSSH.md)

### Réplication MariaDB

Configuration du serveur MariaDB esclave, utilisation du tunnel SSH et sécurisation TLS des échanges.

➡️ [Réplication MariaDB](./_vmreplication_mariadb.md)

---

# Reconstruction complète du serveur

Ordre recommandé de déploiement :

1. [Configuration réseau et UFW](./_vmreplication_reseau_et_ufw.md)
2. [Configuration SSH](./_vmreplication_sshd.md)
3. [Configuration Fail2Ban](./_vmreplication_fail2ban.md)
4. [Configuration Sysctl](./_vmreplication_sysctl.md)
5. [Tunnel SSH inverse](./_vmreplication_tunnelSSH.md)
6. [Réplication MariaDB](./_vmreplication_mariadb.md)

---

# Architecture fonctionnelle

```text
                  vmMonitoring
                MariaDB Master
               192.168.71.10
                       │
                       │ TLS
                       │
                       ▼

              Tunnel SSH inverse
                       │
                       ▼

                 vmReplication
                192.168.40.179
                 MariaDB Slave

                       │
                       ▼

                    vmHome
             Supervision Zabbix
          Centralisation Syslog TLS
```

Cette architecture permet de conserver une copie synchronisée des données tout en évitant l'exposition directe du service MariaDB.

---

# Services hébergés

## Services système

* SSH
* UFW
* Fail2Ban
* MariaDB
* Rsyslog
* Agent Zabbix

## Services de réplication

* Tunnel SSH inverse (autossh)
* MariaDB Replica
* Réplication TLS

---

# Architecture de sécurité

La sécurité du serveur repose sur plusieurs mécanismes complémentaires :

| Fonction                       | Solution           |
| ------------------------------ | ------------------ |
| Administration distante        | SSH durci          |
| Protection contre les attaques | Fail2Ban           |
| Filtrage réseau                | UFW                |
| Réplication sécurisée          | TLS                |
| Transport sécurisé             | Tunnel SSH inverse |
| Supervision                    | Zabbix             |
| Journalisation                 | Rsyslog TLS        |

Cette approche réduit fortement la surface d'exposition du serveur.

---

# Services réseau autorisés

| Service              | Port                             |
| -------------------- | -------------------------------- |
| SSH                  | 22/TCP                           |
| Agent Zabbix         | 10050/TCP                        |
| Tunnel MariaDB local | 13306/TCP (localhost uniquement) |

Le serveur applique une politique restrictive :

```text
INPUT   : DROP
FORWARD : DROP
OUTPUT  : ACCEPT
```

avec ouverture explicite uniquement des flux nécessaires.

---

# Arborescence

```text
vmreplication/
├── README.md
├── _vmreplication_reseau_et_ufw.md
├── _vmreplication_sshd.md
├── _vmreplication_fail2ban.md
├── _vmreplication_sysctl.md
├── _vmreplication_tunnelSSH.md
└── _vmreplication_mariadb.md
```

---

# Accès rapide

| Domaine       | Documentation                                                           |
| ------------- | ----------------------------------------------------------------------- |
| Réseau et UFW | [📄 _vmreplication_reseau_et_ufw.md](./_vmreplication_reseau_et_ufw.md) |
| SSH           | [📄 _vmreplication_sshd.md](./_vmreplication_sshd.md)                   |
| Fail2Ban      | [📄 _vmreplication_fail2ban.md](./_vmreplication_fail2ban.md)           |
| Sysctl        | [📄 _vmreplication_sysctl.md](./_vmreplication_sysctl.md)               |
| Tunnel SSH    | [📄 _vmreplication_tunnelSSH.md](./_vmreplication_tunnelSSH.md)         |
| MariaDB       | [📄 _vmreplication_mariadb.md](./_vmreplication_mariadb.md)             |

---

# Fichiers importants

| Fichier                                                  | Fonction                |
| -------------------------------------------------------- | ----------------------- |
| `/etc/network/interfaces`                                | Configuration réseau    |
| `/etc/ssh/sshd_config.d/99-e6-hardening.conf`            | Durcissement SSH        |
| `/etc/fail2ban/jail.local`                               | Configuration Fail2Ban  |
| `/etc/systemd/system/mariadb-replication-tunnel.service` | Tunnel autossh          |
| `/etc/mysql/mariadb.conf.d/50-server.cnf`                | Configuration MariaDB   |
| `/etc/mysql/ssl/`                                        | Certificats TLS         |
| `/etc/rsyslog.d/90-vmhome.conf`                          | Journalisation distante |

---

# Objectifs de sécurité

Les configurations décrites dans ce dossier permettent :

* d'interdire l'accès direct au serveur MariaDB ;
* de sécuriser la réplication par TLS ;
* de protéger les accès administrateur ;
* de bloquer automatiquement les tentatives d'intrusion ;
* de limiter les services exposés ;
* de maintenir une copie synchronisée des données ;
* de conserver la supervision du serveur ;
* de garantir la continuité des services du projet.

---

# Remarque

Les mots de passe MariaDB, certificats privés, clés SSH, secrets de réplication et autres informations sensibles ne doivent jamais être stockés dans la documentation.

Les exemples présents dans les fiches doivent être anonymisés avant diffusion ou publication de la documentation Doxygen.
