# Fiche configuration de la centralisation et de l'archivage des journaux

## Introduction

Les serveurs du projet QAI utilisent le service **Rsyslog** pour collecter, stocker, centraliser et transmettre les journaux système.

Les journaux sont :

* enregistrés localement sur chaque serveur ;
* archivés automatiquement grâce à Logrotate ;
* transmis vers un serveur de centralisation distant ;
* protégés par une connexion TLS.

Dans l'architecture du projet, la centralisation des journaux est assurée par le serveur :

```text
vmhome
192.168.20.22
```

L'ensemble des machines du projet (vmmonitoring, vmreplication et futures VM) transmettent leurs journaux vers ce serveur à l'aide du protocole Syslog sécurisé par TLS.

Cette architecture permet :

* la supervision des infrastructures ;
* la détection d'incidents ;
* la traçabilité des actions d'administration ;
* la conservation des traces de sécurité ;
* la préservation des journaux en cas de panne d'une machine ;
* la centralisation des événements sur une plateforme unique.

---

# 1. Architecture

```text
                    +----------------------+
                    |       vmhome         |
                    | Serveur Syslog TLS   |
                    | 192.168.20.22:6514   |
                    +----------+-----------+
                               ^
                               |
                         TLS / TCP
                               |
                               v
+------------------------------------------------+
|               Serveur Debian                    |
| (vmmonitoring, vmreplication, etc.)             |
|                                                 |
|  Applications                                   |
|      |                                          |
|      v                                          |
|  Journald / Rsyslog                             |
|      |                                          |
|      +----> Stockage local                      |
|      |         (/var/log)                       |
|      |                                          |
|      +----> Centralisation TLS                  |
|                                                 |
|  Logrotate                                      |
|      |                                          |
|      +----> Archivage et compression            |
+------------------------------------------------+
```

---

# 2. Installation des services

## Installation de Rsyslog

Rsyslog est utilisé pour la collecte, le traitement et la transmission des journaux système.

Installation :

```bash
apt update
apt install rsyslog -y
```

Activation du service :

```bash
systemctl enable rsyslog
systemctl start rsyslog
```

Vérification :

```bash
systemctl status rsyslog
```

Résultat attendu :

```text
Active: active (running)
```

---

## Installation de Logrotate

Logrotate permet l'archivage automatique des journaux afin d'éviter leur croissance excessive.

Installation :

```bash
apt update
apt install logrotate -y
```

Vérification :

```bash
which logrotate
```

Résultat attendu :

```text
/usr/sbin/logrotate
```

Vérification du déclenchement automatique :

```bash
systemctl status logrotate.timer
```

Résultat attendu :

```text
Active: active (waiting)
```

---

# 3. Fichiers de configuration

## Configuration principale Rsyslog

```text
/etc/rsyslog.conf
```

## Configuration de centralisation

Selon la machine :

```text
/etc/rsyslog.d/90-centralisation.conf
```

ou

```text
/etc/rsyslog.d/90-vmmonitoring.conf
/etc/rsyslog.d/90-vmreplication.conf
/etc/rsyslog.d/90-vmhome.conf
```

## Journal dédié UFW

```text
/etc/rsyslog.d/20-ufw.conf
```

## Autorité de certification

```text
/etc/rsyslog/certs/ca.crt
```

## Configuration générale Logrotate

```text
/etc/logrotate.conf
```

## Configurations spécifiques

```text
/etc/logrotate.d/
```

---

# 4. Journaux enregistrés localement

## Journaux système

| Fichier           | Description                |
| ----------------- | -------------------------- |
| /var/log/syslog   | Journal général du système |
| /var/log/auth.log | Authentification           |
| /var/log/cron.log | Tâches planifiées          |
| /var/log/kern.log | Messages du noyau Linux    |
| /var/log/user.log | Applications utilisateur   |

---

## Journaux de sécurité

| Fichier               | Description          |
| --------------------- | -------------------- |
| /var/log/fail2ban.log | Activité Fail2Ban    |
| /var/log/ufw.log      | Activité du pare-feu |
| /var/log/audit/       | Journaux Auditd      |
| /var/log/rkhunter.log | Contrôle d'intégrité |
| /var/log/lynis.log    | Audits de sécurité   |

---

## Journaux applicatifs

Les journaux applicatifs dépendent du rôle du serveur.

| Répertoire          | Service      |
| ------------------- | ------------ |
| /var/log/mosquitto/ | Broker MQTT  |
| /var/log/zabbix/    | Agent Zabbix |
| /var/log/exim4/     | Service mail |
| /var/log/mysql/     | MariaDB      |
| /var/log/nginx/     | Nginx        |
| /var/log/nodered/   | Node-RED     |

---

# 5. Mise en place de la centralisation TLS

## Création du répertoire des certificats

```bash
mkdir -p /etc/rsyslog/certs
```

Copie du certificat de l'autorité de certification :

```bash
cp ca.crt /etc/rsyslog/certs/
```

Vérification :

```bash
ls -l /etc/rsyslog/certs/
```

---

## Création du fichier de configuration

Créer le fichier :

```text
/etc/rsyslog.d/90-centralisation.conf
```

Configuration :

```conf
global(
  DefaultNetstreamDriver="gtls"
  DefaultNetstreamDriverCAFile="/etc/rsyslog/certs/ca.crt"
)

*.* action(
  type="omfwd"
  target="192.168.20.22"
  port="6514"
  protocol="tcp"

  StreamDriver="gtls"
  StreamDriverMode="1"
  StreamDriverAuthMode="anon"

  queue.type="linkedList"
  queue.size="10000"
  queue.filename="syslog-forward"
  queue.saveonshutdown="on"

  action.resumeRetryCount="-1"
)
```

---

## Explication de la configuration

### Chiffrement TLS

```conf
DefaultNetstreamDriver="gtls"
```

Active le chiffrement TLS des journaux.

### Autorité de certification

```conf
DefaultNetstreamDriverCAFile="/etc/rsyslog/certs/ca.crt"
```

Permet de faire confiance à l'autorité de certification utilisée par vmhome.

### Serveur distant

```conf
target="192.168.20.22"
```

Adresse IP du serveur de centralisation.

### Port TLS

```conf
port="6514"
```

Port Syslog sécurisé.

### Authentification

```conf
StreamDriverAuthMode="anon"
```

Les journaux sont chiffrés mais le nom du serveur n'est pas vérifié.

### File d'attente locale

```conf
queue.type="linkedList"
queue.size="10000"
```

Les journaux sont conservés localement si vmhome devient temporairement indisponible.

### Sauvegarde à l'arrêt

```conf
queue.saveonshutdown="on"
```

Préserve les journaux non transmis lors de l'arrêt du serveur.

### Reconnexion automatique

```conf
action.resumeRetryCount="-1"
```

Tentatives illimitées de reconnexion.

---

## Vérification de la configuration

Contrôle de la syntaxe :

```bash
rsyslogd -N1
```

Résultat attendu :

```text
rsyslogd: End of config validation run. Bye.
```

---

## Redémarrage du service

```bash
systemctl restart rsyslog
```

Vérification :

```bash
systemctl status rsyslog
```

---

## Vérification de la connexion TLS

```bash
ss -tanp | grep 6514
```

Résultat attendu :

```text
ESTAB <IP_VM>:xxxxx 192.168.20.22:6514
```

---

## Test de transmission

```bash
logger "Test centralisation vers vmhome"
```

Le message doit apparaître sur le serveur vmhome.

---

# 6. Journal dédié au pare-feu

Le fichier :

```text
/etc/rsyslog.d/20-ufw.conf
```

contient :

```conf
:msg,contains,"[UFW " /var/log/ufw.log
```

Cette règle enregistre les événements du pare-feu dans un journal dédié.

---

# 7. Rotation des journaux avec Logrotate

## Configuration générale

Le fichier principal est :

```text
/etc/logrotate.conf
```

Configuration :

```conf
weekly
rotate 4
create
include /etc/logrotate.d
```

Cette configuration réalise :

* une rotation hebdomadaire ;
* la conservation de quatre archives ;
* la création automatique du nouveau fichier ;
* le chargement des configurations spécifiques.

---

# 8. Rotation des journaux système

Configuration :

```text
/etc/logrotate.d/rsyslog
```

Paramètres :

```conf
rotate 4
weekly
compress
delaycompress
```

Les archives sont conservées sous la forme :

```text
syslog
syslog.1
syslog.2.gz
syslog.3.gz
syslog.4.gz
```

---

# 9. Rotation des journaux de sécurité

## Fail2Ban

Configuration :

```text
/etc/logrotate.d/fail2ban
```

Paramètres :

```conf
weekly
rotate 4
compress
delaycompress
```

Après rotation :

```conf
postrotate
    fail2ban-client flushlogs
endscript
```

---

## UFW

Configuration :

```text
/etc/logrotate.d/ufw
```

Rotation hebdomadaire avec compression.

---

## RKHunter

Configuration :

```text
/etc/logrotate.d/rkhunter
```

Rotation hebdomadaire avec conservation de quatre archives.

---

# 10. Rotation des journaux applicatifs

## Mosquitto

Configuration :

```text
/etc/logrotate.d/mosquitto
```

Paramètres :

```conf
daily
rotate 7
compress
size 100k
```

---

## Zabbix

Configuration :

```text
/etc/logrotate.d/zabbix-agent2
```

Paramètres :

```conf
weekly
rotate 12
compress
```

---

## Exemple personnalisé

```text
/etc/logrotate.d/mon-application
```

```conf
/var/log/mon-application.log {
    weekly
    rotate 4
    compress
    delaycompress
    missingok
    notifempty
}
```

---

# 11. Vérifications

## Vérifier la configuration Rsyslog

```bash
rsyslogd -N1
```

---

## Vérifier le service

```bash
systemctl status rsyslog
```

---

## Vérifier la connexion TLS

```bash
ss -tanp | grep 6514
```

---

## Vérifier les rotations

```bash
cat /var/lib/logrotate/status
```

---

## Vérifier les archives

```bash
ls -lh /var/log
```

---

## Générer un événement de test

```bash
logger "Test centralisation"
```

---

# 12. Dépannage

Vérifier la présence du certificat :

```bash
ls -l /etc/rsyslog/certs/
```

Vérifier la connectivité du serveur :

```bash
ping 192.168.20.22
```

Vérifier la connexion TLS :

```bash
ss -tan | grep 6514
```

Redémarrer Rsyslog :

```bash
systemctl restart rsyslog
```

Simulation Logrotate :

```bash
logrotate -d /etc/logrotate.conf
```

Forcer une rotation :

```bash
logrotate -f /etc/logrotate.conf
```

---

# Intérêt pour la sécurité

Cette architecture permet :

* la conservation locale des journaux ;
* leur archivage automatique ;
* leur transmission sécurisée vers vmhome ;
* la centralisation des événements de l'ensemble des VM ;
* la traçabilité des opérations d'administration ;
* l'analyse des incidents ;
* la supervision de l'infrastructure ;
* la conservation des preuves en cas d'incident de sécurité.

L'association de **Rsyslog TLS**, **Logrotate** et du serveur central **vmhome** garantit la disponibilité, la confidentialité et la pérennité des journaux du système.

---

# Récapitulatif

## Fichiers importants

```text
/etc/rsyslog.conf
/etc/rsyslog.d/90-centralisation.conf
/etc/rsyslog.d/20-ufw.conf
/etc/rsyslog/certs/ca.crt
/etc/logrotate.conf
/etc/logrotate.d/
/var/lib/logrotate/status
```

## Commandes utiles

```bash
systemctl status rsyslog
systemctl is-enabled rsyslog
rsyslogd -N1
systemctl restart rsyslog
ss -tan | grep 6514
logger "Test centralisation"
logrotate -d /etc/logrotate.conf
logrotate -f /etc/logrotate.conf
```

# Conclusion

Les serveurs du projet QAI utilisent Rsyslog pour transmettre leurs journaux vers le serveur de centralisation vmhome. Les communications sont protégées par TLS et les journaux sont archivés automatiquement grâce à Logrotate. Cette architecture assure la disponibilité, la traçabilité et la conservation des événements nécessaires à l'exploitation et à la sécurité de l'infrastructure.
