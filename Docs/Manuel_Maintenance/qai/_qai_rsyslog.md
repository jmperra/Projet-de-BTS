# Fiche configuration de la centralisation et de l'archivage des journaux

## 1. Présentation

Le boîtier QAI utilise le service **Rsyslog** pour collecter et centraliser les journaux système.

Les journaux sont :

* enregistrés localement sur le Raspberry Pi ;
* archivés automatiquement grâce à Logrotate ;
* transmis vers un serveur de centralisation distant ;
* protégés par une connexion TLS.

Cette architecture permet :

* la supervision des équipements ;
* la détection d'incidents ;
* la traçabilité des actions d'administration ;
* la conservation des traces de sécurité ;
* la préservation des journaux en cas de panne du boîtier.

---

## 2. Architecture

```text
                    +----------------------+
                    | Serveur Syslog TLS   |
                    | 192.168.20.22:6514   |
                    +----------+-----------+
                               ^
                               |
                         TLS / TCP
                               |
                               v
+------------------------------------------------+
|                Raspberry Pi QAI                |
|                                                |
|  Applications                                  |
|      |                                         |
|      v                                         |
|  Journald / Rsyslog                            |
|      |                                         |
|      +----> Stockage local                     |
|      |         (/var/log)                      |
|      |                                         |
|      +----> Centralisation TLS                 |
|                                                |
|  Logrotate                                     |
|      |                                         |
|      +----> Archivage et compression           |
+------------------------------------------------+
```

---

## 3. Services utilisés

### Rsyslog

Service de journalisation :

```bash
systemctl status rsyslog
```

Activation au démarrage :

```bash
systemctl is-enabled rsyslog
```

Résultat attendu :

```text
enabled
```

---

### Logrotate

Outil d'archivage automatique des journaux :

```bash
which logrotate
```

Résultat attendu :

```text
/usr/sbin/logrotate
```

---

## 4. Fichiers de configuration

### Configuration principale Rsyslog

```text
/etc/rsyslog.conf
```

### Configuration de centralisation

```text
/etc/rsyslog.d/90-vmhome.conf
```

### Journal dédié UFW

```text
/etc/rsyslog.d/20-ufw.conf
```

### Autorité de certification

```text
/etc/rsyslog/certs/ca.crt
```

### Configuration générale Logrotate

```text
/etc/logrotate.conf
```

### Configurations spécifiques

```text
/etc/logrotate.d/
```

---

## 5. Journaux enregistrés localement

### Journaux système

| Fichier             | Description                |
| ------------------- | -------------------------- |
| `/var/log/syslog`   | Journal général du système |
| `/var/log/auth.log` | Authentification SSH       |
| `/var/log/cron.log` | Tâches planifiées          |
| `/var/log/kern.log` | Messages du noyau Linux    |
| `/var/log/user.log` | Applications utilisateur   |

### Journaux de sécurité

| Fichier                 | Description          |
| ----------------------- | -------------------- |
| `/var/log/fail2ban.log` | Activité Fail2Ban    |
| `/var/log/ufw.log`      | Activité du pare-feu |
| `/var/log/audit/`       | Journaux Auditd      |
| `/var/log/rkhunter.log` | Contrôle d'intégrité |
| `/var/log/lynis.log`    | Audits de sécurité   |

### Journaux applicatifs

| Répertoire            | Description  |
| --------------------- | ------------ |
| `/var/log/mosquitto/` | Broker MQTT  |
| `/var/log/zabbix/`    | Agent Zabbix |
| `/var/log/exim4/`     | Service mail |

---

## 6. Configuration de la centralisation TLS

Le fichier :

```text
/etc/rsyslog.d/90-vmhome.conf
```

contient :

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
  queue.filename="vmhome"
  queue.saveonshutdown="on"

  action.resumeRetryCount="-1"
)
```

---

## 7. Explication de la configuration

### Chiffrement TLS

```conf
DefaultNetstreamDriver="gtls"
```

Active le protocole TLS.

---

### Autorité de certification

```conf
DefaultNetstreamDriverCAFile="/etc/rsyslog/certs/ca.crt"
```

Permet de faire confiance à l'autorité de certification utilisée par le serveur Syslog.

---

### Serveur distant

```conf
target="192.168.20.22"
```

Adresse IP du serveur de centralisation.

---

### Port TLS

```conf
port="6514"
```

Port Syslog sécurisé.

---

### Authentification

```conf
StreamDriverAuthMode="anon"
```

Les journaux sont chiffrés mais le nom du serveur n'est pas vérifié.

---

### File d'attente locale

```conf
queue.type="linkedList"
queue.size="10000"
```

Les journaux sont conservés temporairement si le serveur est indisponible.

---

### Sauvegarde à l'arrêt

```conf
queue.saveonshutdown="on"
```

Préserve les messages non transmis lors d'un arrêt système.

---

### Reconnexion automatique

```conf
action.resumeRetryCount="-1"
```

Tentatives illimitées de reconnexion.

---

## 8. Journal dédié au pare-feu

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

## 9. Rotation des journaux avec Logrotate

### Configuration générale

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
* la conservation de 4 archives ;
* la création automatique du nouveau fichier ;
* le chargement des configurations spécifiques.

---

## 10. Rotation des journaux système

Configuration :

```text
/etc/logrotate.d/rsyslog
```

Journaux concernés :

```text
/var/log/syslog
/var/log/auth.log
/var/log/cron.log
/var/log/kern.log
/var/log/user.log
/var/log/mail.log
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

## 11. Rotation des journaux de sécurité

### Fail2Ban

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

### UFW

Configuration :

```text
/etc/logrotate.d/ufw
```

Rotation hebdomadaire avec compression.

---

### RKHunter

Configuration :

```text
/etc/logrotate.d/rkhunter
```

Rotation hebdomadaire avec conservation de 4 archives.

---

## 12. Rotation des journaux applicatifs

### Mosquitto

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

Rotation quotidienne.

---

### Zabbix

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

## 13. Vérifications

### Vérifier la configuration Rsyslog

```bash
rsyslogd -N1
```

Résultat attendu :

```text
rsyslogd: End of config validation run. Bye.
```

---

### Vérifier le service

```bash
systemctl status rsyslog
```

---

### Vérifier la connexion TLS

```bash
ss -tanp | grep rsyslog
```

Résultat attendu :

```text
ESTAB 192.168.70.13:xxxxx 192.168.20.22:6514
```

---

### Vérifier les rotations

```bash
cat /var/lib/logrotate/status
```

---

### Vérifier les archives

```bash
ls -lh /var/log
```

---

### Générer un événement de test

```bash
logger "Test centralisation QAI"
```

---

## 14. Dépannage

### Vérifier la présence du certificat

```bash
ls -l /etc/rsyslog/certs/
```

### Vérifier la connectivité du serveur

```bash
ping 192.168.20.22
```

### Vérifier la connexion TLS

```bash
ss -tan | grep 6514
```

### Redémarrer Rsyslog

```bash
systemctl restart rsyslog
```

### Tester Logrotate

Simulation :

```bash
logrotate -d /etc/logrotate.conf
```

Forcer une rotation :

```bash
logrotate -f /etc/logrotate.conf
```

---

## 15. Intérêt dans le projet QAI

Cette architecture permet :

* la conservation locale des journaux ;
* leur archivage automatique ;
* leur transmission sécurisée vers un serveur central ;
* la traçabilité des opérations d'administration ;
* l'analyse des incidents ;
* la supervision des boîtiers QAI ;
* la conservation des preuves en cas d'incident de sécurité.

L'association de **Rsyslog TLS** et **Logrotate** garantit ainsi la disponibilité, la confidentialité et la pérennité des journaux du système.
