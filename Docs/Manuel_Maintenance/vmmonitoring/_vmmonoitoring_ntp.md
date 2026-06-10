# Fiche – Installation et configuration du serveur NTP Chrony sur vmmonitoring

## 1. Objectif

Le serveur **vmmonitoring** assure la synchronisation horaire de l'infrastructure du projet QAI.

La cohérence temporelle est indispensable pour :

* l'horodatage des mesures de qualité de l'air ;
* les journaux système ;
* les journaux de sécurité ;
* la supervision Zabbix ;
* les communications MQTT ;
* la réplication MariaDB.

Le serveur vmmonitoring agit à la fois comme :

* client NTP synchronisé sur Internet ;
* serveur NTP interne pour les équipements du projet.

---

# 2. Présentation de Chrony

Chrony est une implémentation moderne du protocole NTP (*Network Time Protocol*).

Service utilisé :

```text
chrony.service
```

Processus principal :

```text
chronyd
```

Version observée :

```text
4.6.1
```

Chrony a été retenu pour :

* sa précision ;
* sa rapidité de synchronisation ;
* sa faible consommation de ressources ;
* son bon fonctionnement dans les environnements virtualisés.

---

# 3. Installation

Mise à jour du système :

```bash
apt update
apt upgrade -y
```

Installation :

```bash
apt install chrony -y
```

Activation au démarrage :

```bash
systemctl enable chrony
```

Démarrage du service :

```bash
systemctl start chrony
```

---

# 4. Configuration du serveur

Fichier principal :

```text
/etc/chrony/chrony.conf
```

Configuration observée :

```conf
# Sources NTP externes
pool pool.ntp.org iburst

# Autoriser le réseau local des boîtiers
allow 192.168.70.0/24

# Servir l'heure même sans Internet
local stratum 10

# Source Debian
pool 2.debian.pool.ntp.org iburst

sourcedir /run/chrony-dhcp
sourcedir /etc/chrony/sources.d

keyfile /etc/chrony/chrony.keys

driftfile /var/lib/chrony/chrony.drift

ntsdumpdir /var/lib/chrony

logdir /var/log/chrony

maxupdateskew 100.0

rtcsync

makestep 1 3

leapseclist /usr/share/zoneinfo/leap-seconds.list

confdir /etc/chrony/conf.d
```

---

# 5. Explication des paramètres

## Sources de temps

```conf
pool pool.ntp.org iburst
pool 2.debian.pool.ntp.org iburst
```

Ces pools fournissent plusieurs serveurs NTP publics assurant la synchronisation du serveur.

---

## Réseau autorisé

```conf
allow 192.168.70.0/24
```

Autorise les boîtiers QAI du réseau :

```text
192.168.70.0/24
```

à interroger le serveur NTP.

---

## Fonctionnement hors ligne

```conf
local stratum 10
```

Le serveur continue à fournir l'heure aux clients même en cas de perte temporaire d'accès Internet.

---

## Compensation de dérive

```conf
driftfile /var/lib/chrony/chrony.drift
```

Chrony mémorise la dérive de l'horloge système afin d'améliorer la précision.

---

## Synchronisation RTC

```conf
rtcsync
```

Synchronise périodiquement l'horloge matérielle avec l'horloge système.

---

## Correction rapide au démarrage

```conf
makestep 1 3
```

Permet de corriger immédiatement un décalage important lors du démarrage.

---

# 6. État du service

Commande :

```bash
systemctl status chrony
```

Résultat observé :

```text
chrony.service - chrony, an NTP client/server
Loaded: loaded
Active: active (running)
Enabled: yes
Main PID: 872 (chronyd)
Version: 4.6.1
```

Le service est actif et démarré automatiquement au lancement du système.

---

# 7. Sources NTP utilisées

Commande :

```bash
chronyc sources
```

Résultat observé :

```text
pool.ntp.org
2.debian.pool.ntp.org
time.cloudflare.com
meshflow.net
neel.ch
```

Source actuellement sélectionnée :

```text
^* neel.ch
```

Le symbole :

```text
*
```

indique la source actuellement utilisée pour la synchronisation.

---

# 8. État de la synchronisation

Commande :

```bash
chronyc tracking
```

Résultat observé :

```text
Reference ID    : 4F8FFA21 (neel.ch)
Stratum         : 2
System time     : 0.000325614 seconds fast of NTP time
Last offset     : +0.000076187 seconds
RMS offset      : 0.000283534 seconds
Frequency       : 2.673 ppm slow
Residual freq   : +0.003 ppm
Skew            : 0.027 ppm
Root delay      : 0.026418392 seconds
Root dispersion : 0.001093297 seconds
Update interval : 1043.3 seconds
Leap status     : Normal
```

Cette sortie montre que l'horloge du serveur est synchronisée avec une précision de l'ordre de quelques microsecondes.

---

# 9. Fonctionnement comme serveur NTP

Chrony écoute sur le port :

```text
123/udp
```

Commande :

```bash
ss -lun | grep 123
```

Résultat observé :

```text
UNCONN 0 0 0.0.0.0:123 0.0.0.0:*
```

Le service écoute sur toutes les interfaces IPv4 du serveur.

---

# 10. Configuration du pare-feu

Règles observées :

```bash
ufw status | grep 123
```

Résultat :

```text
123/udp ALLOW 192.168.70.0/24
123/udp ALLOW 192.168.72.0/30
```

Les requêtes NTP sont autorisées depuis :

* le réseau des boîtiers QAI ;
* le réseau d'administration.

---

# 11. Architecture de synchronisation

Le serveur joue deux rôles.

## Client NTP

```text
vmmonitoring
    │
    ├── pool.ntp.org
    ├── 2.debian.pool.ntp.org
    ├── time.cloudflare.com
    └── autres serveurs du pool
```

Le serveur récupère l'heure de référence sur Internet.

---

## Serveur NTP interne

```text
vmmonitoring
      │
      ├── Boîtiers QAI
      ├── vmreplication
      ├── vmhome
      └── Réseau administration
```

Le serveur redistribue ensuite cette heure à l'infrastructure interne.

---

# 12. Journaux

Afficher les événements Chrony :

```bash
journalctl -u chrony
```

Afficher les derniers événements :

```bash
journalctl -u chrony -n 50
```

Exemples observés :

```text
Selected source 162.159.200.1 (pool.ntp.org)
Selected source 79.143.250.33 (2.debian.pool.ntp.org)
Selected source neel.ch
System clock TAI offset set to 37 seconds
```

Ces événements permettent de suivre les changements de source de temps.

---

# 13. Procédure de contrôle

Vérifier le service :

```bash
systemctl status chrony
```

Vérifier les sources :

```bash
chronyc sources
```

Vérifier la synchronisation :

```bash
chronyc tracking
```

Vérifier l'écoute réseau :

```bash
ss -lun | grep 123
```

Vérifier les règles UFW :

```bash
ufw status | grep 123
```

Consulter les journaux :

```bash
journalctl -u chrony -n 50
```

---

# 14. Fichiers importants

| Fichier                        | Rôle                     |
| ------------------------------ | ------------------------ |
| `/etc/chrony/chrony.conf`      | Configuration principale |
| `/etc/chrony/chrony.keys`      | Clés d'authentification  |
| `/var/lib/chrony/chrony.drift` | Compensation de dérive   |
| `/var/log/chrony/`             | Journaux Chrony          |
| `/etc/systemd/system/`         | Services systemd         |
| `/etc/hosts`                   | Résolution locale        |
| `/etc/resolv.conf`             | Configuration DNS        |

---

# 15. Validation

Les contrôles réalisés montrent :

* Chrony installé ;
* service actif ;
* démarrage automatique activé ;
* synchronisation NTP opérationnelle ;
* serveur NTP accessible sur le port UDP 123 ;
* pare-feu correctement configuré ;
* source de temps sélectionnée ;
* précision inférieure à la milliseconde.

Le serveur **vmmonitoring** assure correctement la synchronisation horaire de l'infrastructure QAI et constitue la référence temporelle interne du projet.
