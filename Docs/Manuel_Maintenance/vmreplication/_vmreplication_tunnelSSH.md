# Fiche – Mise en œuvre d'un tunnel SSH inverse pour la réplication MariaDB

## Présentation

Le projet QAI utilise un serveur principal nommé **vmmonitoring** hébergeant la base de données MariaDB de production.

Afin d'assurer la continuité de service et de disposer d'une copie des données sur un second serveur, une réplication MariaDB a été mise en place vers le serveur **vmreplication**.

Le réseau ne permettant pas au serveur de réplication de joindre directement le serveur maître sur le port MariaDB, un tunnel SSH inverse a été déployé.

La solution repose sur :

- un tunnel SSH inverse établi depuis vmmonitoring ;
- un service systemd utilisant autossh ;
- une authentification par clé publique ED25519 ;
- une réplication MariaDB sécurisée par TLS ;
- une reconnexion automatique en cas de coupure réseau.

---

# Objectifs

Cette architecture permet :

- d'éviter l'exposition du port MariaDB sur le réseau ;
- de sécuriser les échanges via SSH ;
- de maintenir une réplication MariaDB permanente ;
- d'assurer une reconnexion automatique ;
- de réduire la surface d'attaque ;
- de simplifier l'administration de la réplication.

---

# Architecture

## Schéma de fonctionnement

```text
                    vmmonitoring
                   192.168.71.10
                  MariaDB Master
                        |
                        |
                        | Tunnel SSH inverse
                        | autossh
                        |
                        v
                  vmreplication
                 192.168.40.179

               127.0.0.1:13306
                       |
                       |
                       v
                 MariaDB Replica
```

Le tunnel SSH inverse publie localement sur vmreplication le port MariaDB du serveur maître.

Ainsi, MariaDB du serveur de réplication se connecte à :

```text
127.0.0.1:13306
```

sans jamais accéder directement au serveur maître.

---

# Informations système

## Serveur maître

| Paramètre | Valeur |
|------------|---------|
| Serveur | vmmonitoring |
| FQDN | vmmonitoring.eryann.lan |
| Adresse IP | 192.168.71.10 |
| Système | Debian 13 |
| MariaDB | 11.8.6 |
| Service tunnel | autossh |

---

## Serveur de réplication

| Paramètre | Valeur |
|------------|---------|
| Serveur | vmreplication |
| FQDN | vmreplication.eryann.lan |
| Adresse IP | 192.168.40.179 |
| Système | Debian 13 |
| MariaDB | 11.8.6 |
| server_id | 2 |
| read_only | ON |

Configuration MariaDB :

```ini
server-id = 2
read_only = ON
```

---

# Clé SSH utilisée

Fichiers :

```text
/root/.ssh/replication_tunnel
/root/.ssh/replication_tunnel.pub
```

Type :

```text
ED25519
```

Empreinte :

```text
SHA256:LIcSNHY1lAMLvSpsi36LvtfEzbTUp4r8NHmKTd1LtB0
```

Contrôle :

```bash
ls -l /root/.ssh/replication_tunnel*
```

Résultat observé :

```text
-rw------- /root/.ssh/replication_tunnel
-rw-r----- /root/.ssh/replication_tunnel.pub
```

---

# Service systemd

Fichier :

```text
/etc/systemd/system/mariadb-replication-tunnel.service
```

Configuration :

```ini
[Unit]
Description=Tunnel SSH inverse MariaDB replication
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=root

ExecStart=/usr/bin/autossh \
-M 0 \
-N \
-o "ServerAliveInterval=30" \
-o "ServerAliveCountMax=3" \
-o "ExitOnForwardFailure=yes" \
-i /root/.ssh/replication_tunnel \
-R 13306:127.0.0.1:3306 \
replicationtunnel@192.168.40.179

Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

---

# Explication du tunnel

Option utilisée :

```bash
-R 13306:127.0.0.1:3306
```

Signification :

| Élément | Signification |
|----------|--------------|
| 13306 | Port ouvert sur vmreplication |
| 127.0.0.1 | Adresse du serveur maître |
| 3306 | Port MariaDB du maître |

Fonctionnement :

```text
vmreplication:127.0.0.1:13306
        │
        ▼
Tunnel SSH inverse
        │
        ▼
vmmonitoring:127.0.0.1:3306
```

---

# Sécurisation SSH

## Compte dédié

Le tunnel utilise un compte spécifique :

```text
replicationtunnel
```

Compte système :

```text
replicationtunnel:x:103:105::/home/replicationtunnel:/bin/bash
```

---

## Clé autorisée

Fichier :

```text
/home/replicationtunnel/.ssh/authorized_keys
```

Contenu observé :

```text
command="/bin/false",no-agent-forwarding,no-X11-forwarding,no-pty ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIBL8A3WhChCkD3gapiiTfhtu6kKivZkCvzzVOGt192xf root@vmmonitoring.eryann.lan
```

Restrictions appliquées :

- interdiction du shell interactif ;
- interdiction d'un terminal ;
- interdiction du transfert X11 ;
- interdiction de l'agent SSH.

Le port forwarding reste autorisé.

---

# Vérification du service

Commande :

```bash
systemctl status mariadb-replication-tunnel
```

Résultat observé :

```text
Active: active (running)
Main PID: 781 (autossh)
```

Processus observé :

```bash
ps -ef | grep autossh
```

Résultat :

```text
/usr/lib/autossh/autossh -M 0 -N \
-o ServerAliveInterval=30 \
-o ServerAliveCountMax=3 \
-o ExitOnForwardFailure=yes \
-i /root/.ssh/replication_tunnel \
-R 13306:127.0.0.1:3306 \
replicationtunnel@192.168.40.179
```

---

# Vérification SSH

Commande :

```bash
ssh -i /root/.ssh/replication_tunnel replicationtunnel@192.168.40.179
```

Résultat observé :

```text
PTY allocation request failed on channel 0
Connection to 192.168.40.179 closed.
```

Ce comportement est normal et confirme que :

- la clé publique est acceptée ;
- le compte est limité au tunnel ;
- aucun shell interactif n'est autorisé.

---

# Vérification de la configuration SSH

Commande :

```bash
sudo sshd -T | grep forwarding
```

Résultat observé :

```text
x11forwarding no
allowtcpforwarding yes
allowagentforwarding no
disableforwarding no
allowstreamlocalforwarding yes
```

La configuration SSH autorise donc le tunnel TCP inverse.

---

# Vérification du tunnel

Commande :

```bash
ss -tlnp | grep 13306
```

Résultat observé sur vmreplication :

```text
LISTEN 0      128        127.0.0.1:13306      0.0.0.0:*    users:(("sshd-session",pid=1255,fd=11))
LISTEN 0      128            [::1]:13306         [::]:*    users:(("sshd-session",pid=1255,fd=10))
```

Le port est ouvert par une session SSH.

---

## Test de connectivité

Commande :

```bash
nc -vz 127.0.0.1 13306
```

Résultat observé :

```text
localhost [127.0.0.1] 13306 (?) open
```

Le tunnel SSH est donc pleinement opérationnel.

---

# Réplication MariaDB

Commande :

```sql
SHOW REPLICA STATUS\G
```

Résultat observé :

```text
Master_Host: 127.0.0.1
Master_User: replication
Master_Port: 13306

Slave_IO_State: Waiting for master to send event

Slave_IO_Running: Yes
Slave_SQL_Running: Yes

Slave_SQL_Running_State:
Slave has read all relay log; waiting for more updates

Master_SSL_Allowed: Yes

Seconds_Behind_Master: 0

Last_IO_Errno: 0
Last_SQL_Errno: 0
```

Ces informations confirment que :

- MariaDB utilise le tunnel SSH ;
- la connexion est établie ;
- les threads IO et SQL sont actifs ;
- aucun retard de réplication n'est constaté ;
- la connexion MariaDB est chiffrée par TLS.

---

# Validation finale

Les vérifications réalisées après la mise en service confirment :

- service autossh actif ;
- tunnel SSH inverse opérationnel ;
- port 13306 ouvert sur vmreplication ;
- authentification SSH par clé publique fonctionnelle ;
- réplication MariaDB active ;
- chiffrement TLS actif ;
- aucun retard de réplication ;
- aucun message d'erreur MariaDB.

Résultats constatés :

```text
Slave_IO_Running: Yes
Slave_SQL_Running: Yes
Seconds_Behind_Master: 0
```

L'installation est pleinement opérationnelle.

---

# Commandes de contrôle récapitulatives

## Contrôle du tunnel

### Sur vmmonitoring

```bash
systemctl status mariadb-replication-tunnel
journalctl -u mariadb-replication-tunnel -n 50
ps -ef | grep autossh
systemctl cat mariadb-replication-tunnel
```

### Sur vmreplication

```bash
ss -tlnp | grep 13306
nc -vz 127.0.0.1 13306
sudo sshd -T | grep forwarding
```

---

## Contrôle de la réplication

Connexion MariaDB :

```bash
mariadb
```

Commande :

```sql
SHOW REPLICA STATUS\G
```

Points à vérifier :

```text
Slave_IO_Running: Yes
Slave_SQL_Running: Yes
Seconds_Behind_Master: 0
Master_Host: 127.0.0.1
Master_Port: 13306
```

---

# Fichiers importants

| Fichier | Rôle |
|----------|------|
| `/etc/systemd/system/mariadb-replication-tunnel.service` | Service autossh |
| `/root/.ssh/replication_tunnel` | Clé privée |
| `/root/.ssh/replication_tunnel.pub` | Clé publique |
| `/home/replicationtunnel/.ssh/authorized_keys` | Clés autorisées |
| `/etc/ssh/sshd_config` | Configuration SSH |
| `/etc/mysql/mariadb.conf.d/50-server.cnf` | Configuration MariaDB |
| `/var/log/auth.log` | Journaux SSH |
| `/var/log/syslog` | Journaux système |

---

# Synthèse

Le serveur vmmonitoring établit automatiquement un tunnel SSH inverse vers vmreplication à l'aide d'autossh.

Ce tunnel publie localement le port :

```text
127.0.0.1:13306
```

sur vmreplication et redirige les connexions vers :

```text
127.0.0.1:3306
```

sur vmmonitoring.

MariaDB utilise ensuite ce tunnel pour assurer la réplication de manière sécurisée sans exposer le port 3306 sur le réseau.

Les contrôles effectués montrent :

```text
Tunnel SSH : OK
Port 13306 : OK
Connexion TLS : OK
Réplication MariaDB : OK
Retard : 0 seconde
```

