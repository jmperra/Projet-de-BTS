# Fiche configuration de Fail2Ban

## 1. Présentation

Fail2Ban est un outil de sécurité permettant de protéger automatiquement la VMReplication contre les tentatives d'intrusion.

Son fonctionnement repose sur l'analyse des journaux système afin de détecter les échecs répétés d'authentification. Lorsqu'un comportement suspect est identifié, l'adresse IP concernée est temporairement bloquée via le pare-feu.

Dans le projet QAI, Fail2Ban protège plusieurs services exposés sur le réseau :

* SSH ;
* Mosquitto (MQTT) ;
* Node-RED ;
* MariaDB.

---

## 2. Architecture

### Service système

```text
fail2ban.service
```

### Processus principal

```text
fail2ban-server
```

### Services protégés

```text
sshd
mosquitto
nodered
mysqld-auth
```

### Pare-feu utilisé

```text
nftables
```

Le blocage des adresses IP est réalisé directement par l'ajout de règles dynamiques dans nftables.

---

## 3. Fonctionnement

Le mécanisme de protection suit les étapes suivantes :

1. Un client tente de se connecter à un service.
2. Les événements sont enregistrés dans les journaux.
3. Fail2Ban analyse les journaux.
4. Plusieurs échecs consécutifs sont détectés.
5. L'adresse IP est considérée comme suspecte.
6. Une règle de blocage est créée dans nftables.
7. Toute nouvelle connexion provenant de cette adresse est rejetée.

---

## 4. Configuration observée

### Version

```bash
fail2ban-client version
```

Résultat :

```text
1.1.0
```

### État du service

```bash
systemctl status fail2ban
```

Résultat attendu :

```text
Active: active (running)
```

### Jails actives

```bash
fail2ban-client status
```

Résultat :

```text
Status
|- Number of jail: 4
`- Jail list: mosquitto, mysqld-auth, nodered, sshd
```

---

## 5. Configuration globale

Fichier :

```text
/etc/fail2ban/jail.local
```

Configuration :

```ini
[DEFAULT]
bantime = 1h
findtime = 10m
maxretry = 5
backend = systemd
```

### Signification

| Paramètre | Valeur  | Description                       |
| --------- | ------- | --------------------------------- |
| bantime   | 1h      | Durée du bannissement             |
| findtime  | 10m     | Fenêtre d'observation             |
| maxretry  | 5       | Nombre d'échecs autorisés         |
| backend   | systemd | Lecture des journaux via journald |

Une adresse IP effectuant plus de 5 échecs en moins de 10 minutes est bannie pendant 1 heure.

---

## 6. Services protégés

### SSH

```ini
[sshd]
enabled = true
port = ssh
```

Protection contre les attaques par force brute SSH.

Port surveillé :

```text
22/TCP
```

---

### Mosquitto

```ini
[mosquitto]
enabled = true
port = 1883,8883
filter = mosquitto
logpath = /var/log/mosquitto/mosquitto.log
maxretry = 5
```

Protection du broker MQTT.

Ports surveillés :

```text
1883/TCP
8883/TCP
```

---

### Node-RED

```ini
[nodered]
enabled = true
port = 1880,1881
filter = nodered
logpath = /var/log/nodered/nodered.log
maxretry = 5
```

Protection de l'interface d'administration Node-RED.

Ports surveillés :

```text
1880/TCP
1881/TCP
```

---

### MariaDB

```ini
[mysqld-auth]
enabled = true
port = 3306
filter = mysqld-auth
logpath = /var/log/mysql/error.log
maxretry = 5
```

Protection de la base de données MariaDB.

Port surveillé :

```text
3306/TCP
```

---

## 7. Configuration nftables

Configuration Debian :

```text
/etc/fail2ban/jail.d/defaults-debian.conf
```

Paramètres :

```ini
[DEFAULT]
banaction = nftables
banaction_allports = nftables[type=allports]
```

Fail2Ban crée automatiquement une table dédiée :

```text
inet f2b-table
```

contenant les adresses IP bannies.

---

## 8. Vérification du fonctionnement

### État général

```bash
fail2ban-client status
```

### Détail de la jail SSH

```bash
fail2ban-client status sshd
```

### Détail de la jail Mosquitto

```bash
fail2ban-client status mosquitto
```

### Détail de la jail Node-RED

```bash
fail2ban-client status nodered
```

### Détail de la jail MariaDB

```bash
fail2ban-client status mysqld-auth
```

---

## 9. Consultation des journaux

### Journal Fail2Ban

```bash
journalctl -u fail2ban
```

### Journal SSH

```bash
journalctl -u ssh
```

### Journal Mosquitto

```bash
tail -f /var/log/mosquitto/mosquitto.log
```

### Journal Node-RED

```bash
tail -f /var/log/nodered/nodered.log
```

### Journal MariaDB

```bash
tail -f /var/log/mysql/error.log
```

---

## 10. Administration

### Redémarrer le service

```bash
systemctl restart fail2ban
```

### Recharger la configuration

```bash
fail2ban-client reload
```

### Vérifier l'activation au démarrage

```bash
systemctl is-enabled fail2ban
```

Résultat attendu :

```text
enabled
```

---

## 11. Gestion des bannissements

### Afficher les adresses bannies

```bash
fail2ban-client status sshd
```

ou

```bash
fail2ban-client status mosquitto
```

ou

```bash
fail2ban-client status nodered
```

ou

```bash
fail2ban-client status mysqld-auth
```

### Bannir manuellement une adresse IP

```bash
fail2ban-client set sshd banip 192.168.1.10
```

### Débannir une adresse IP

```bash
fail2ban-client set sshd unbanip 192.168.1.10
```

### Réinitialiser tous les bannissements

```bash
systemctl restart fail2ban
```

---

## 12. Vérification des règles nftables

Afficher les règles créées par Fail2Ban :

```bash
nft list table inet f2b-table
```

Afficher les adresses bannies SSH :

```bash
nft list set inet f2b-table addr-set-sshd
```

Afficher les adresses bannies Mosquitto :

```bash
nft list set inet f2b-table addr-set-mosquitto
```

Afficher les adresses bannies Node-RED :

```bash
nft list set inet f2b-table addr-set-nodered
```

Afficher les adresses bannies MariaDB :

```bash
nft list set inet f2b-table addr-set-mysqld-auth
```

---

## 13. Test de fonctionnement

### SSH

Depuis une autre machine :

```bash
ssh utilisateur@adresse_ip
```

Effectuer plusieurs tentatives avec un mot de passe erroné.

Contrôler ensuite :

```bash
fail2ban-client status sshd
```

L'adresse IP doit apparaître dans :

```text
Banned IP list
```

---

## 14. Interaction avec les autres mécanismes de sécurité

### SSH

Protection contre les attaques par force brute.

### Mosquitto

Protection contre les tentatives répétées d'authentification MQTT.

### Node-RED

Protection de l'interface d'administration.

### MariaDB

Protection contre les tentatives d'accès à la base de données.

### nftables

Application des règles de blocage.

### Journald

Source des événements analysés.

Architecture :

```text
Services réseau
 │
 ▼
Journald
 │
 ▼
Fail2Ban
 │
 ▼
nftables
 │
 ▼
Blocage de l'adresse IP
```

---

## 15. Procédure de contrôle

### Vérifier que le service est actif

```bash
systemctl status fail2ban
```

### Vérifier les jails

```bash
fail2ban-client status
```

### Vérifier les statistiques d'une jail

```bash
fail2ban-client status sshd
```

### Consulter les journaux

```bash
journalctl -u fail2ban
```

### Vérifier les règles nftables

```bash
nft list table inet f2b-table
```

---

## 16. Intérêt dans le projet QAI

Fail2Ban participe au durcissement de la VMReplication en :

* protégeant SSH ;
* protégeant le broker MQTT ;
* protégeant l'interface Node-RED ;
* protégeant MariaDB ;
* bloquant automatiquement les attaques par force brute ;
* réduisant les risques de compromission ;
* complétant les mécanismes de sécurité assurés par nftables, Auditd et RKHunter.

Cette solution permet d'améliorer significativement la sécurité de l'infrastructure tout en nécessitant peu de ressources système.
