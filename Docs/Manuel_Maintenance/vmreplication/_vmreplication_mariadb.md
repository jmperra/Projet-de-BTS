# Fiche technique – Réplication MariaDB sécurisée par TLS

## 1. Présentation

Dans le cadre du projet QAI, une architecture de réplication MariaDB a été mise en place afin d'assurer la redondance des données de la base `qai_db`.

L'infrastructure est composée de trois serveurs :

| Serveur       | Rôle                             | Adresse IP      |
| ------------- | -------------------------------- | --------------- |
| vmmonitoring  | Maître MariaDB                   | 192.168.71.10   |
| vmreplication | Esclave MariaDB via tunnel SSH   | 127.0.0.1:13306 |
| vmHome        | Esclave MariaDB via tunnel IPsec | 192.168.20.22   |

L'ensemble des communications de réplication est protégé par TLS afin de garantir la confidentialité des échanges.

---

# 2. Architecture

```text
                    +------------------+
                    |  vmmonitoring    |
                    |  MariaDB Master  |
                    |  192.168.71.10   |
                    +---------+--------+
                              |
             +----------------+----------------+
             |                                 |
             | TLS                             | TLS
             |                                 |
             v                                 v

    +------------------+              +------------------+
    | vmreplication    |              | vmHome           |
    | Slave MariaDB    |              | Slave MariaDB    |
    | via tunnel SSH   |              | via tunnel IPsec |
    +------------------+              +------------------+
```

---

# 2.1 Installation de MariaDB

## Système d'exploitation

| Paramètre       | Valeur                       |
| --------------- | ---------------------------- |
| Distribution    | Debian GNU/Linux 13 (Trixie) |
| Architecture    | amd64                        |
| Version MariaDB | 11.8.6                       |

## Dépôts utilisés

MariaDB est installée depuis les dépôts officiels Debian.

```text
deb http://ftp.fr.debian.org/debian/ trixie main non-free-firmware
deb http://security.debian.org/debian-security trixie-security main non-free-firmware
deb http://ftp.fr.debian.org/debian/ trixie-updates main non-free-firmware
```

Vérification :

```bash
apt policy mariadb-server
```

Résultat :

```text
Installé : 1:11.8.6-0+deb13u1
Candidat : 1:11.8.6-0+deb13u1
```

Installation :

```bash
apt update
apt install mariadb-server mariadb-client
```

Vérification :

```bash
mariadb --version
systemctl status mariadb
```

---

# 3. Configuration du serveur maître

## Informations générales

| Paramètre     | Valeur                  |
| ------------- | ----------------------- |
| Version       | MariaDB 11.8.6          |
| Nom DNS       | vmmonitoring.eryann.lan |
| Adresse IP    | 192.168.71.10           |
| Interface     | ens18                   |
| server_id     | 1                       |
| log_bin       | ON                      |
| binlog_format | ROW                     |

## Configuration de réplication

Fichier :

```text
/etc/mysql/mariadb.conf.d/50-server.cnf
```

Paramètres :

```ini
server-id = 1

bind-address = 0.0.0.0

log_bin = /var/log/mysql/mariadb-bin
binlog_format = ROW

expire_logs_days = 60
max_binlog_size = 100M
```

## Configuration TLS

```ini
ssl-ca=/etc/mysql/ssl/ca-cert.pem
ssl-cert=/etc/mysql/ssl/server-cert.pem
ssl-key=/etc/mysql/ssl/server-key.pem
```

## Vérification de l'écoute réseau

```bash
ss -tlnp | grep 3306
```

Résultat :

```text
LISTEN 0 80 0.0.0.0:3306
```

---

# 3.1 Pare-feu du maître

Le pare-feu UFW est activé.

```bash
ufw status
```

Règle autorisant la réplication :

```text
3306/tcp ALLOW 192.168.20.22
```

Cette règle autorise uniquement vmHome à se connecter directement au serveur MariaDB.

---

# 3.2 Comptes MariaDB

Liste des comptes :

```sql
SELECT user, host
FROM mysql.user;
```

Résultat :

| Utilisateur        | Hôte              |
| ------------------ | ----------------- |
| root               | localhost         |
| mysql              | localhost         |
| mariadb.sys        | localhost         |
| qai_app            | localhost         |
| qai_public         | localhost         |
| replication        | localhost         |
| replication_vmhome | 192.168.20.22     |
| replication_vmhome | vmhome.eryann.lan |
| zabbix             | %                 |

Compte utilisé pour la réplication distante :

```text
replication_vmhome
```

Hôtes autorisés :

```text
192.168.20.22
vmhome.eryann.lan
```

---

# 3.3 État du maître

```sql
SHOW MASTER STATUS;
```

Exemple :

```text
File      : mariadb-bin.000056
Position  : 3512217
```

---

# 4. Configuration TLS du maître

## Autorité de certification

```text
CN=QAI-MariaDB-CA
```

## Certificat serveur

```text
CN=vmmonitoring
```

## Répertoire des certificats

```text
/etc/mysql/ssl/
```

Contenu :

```text
ca-cert.pem
ca-key.pem
server-cert.pem
server-key.pem
client-cert.pem
client-key.pem
```

## Validation TLS

```sql
SHOW VARIABLES LIKE '%ssl%';
```

Résultat :

```text
have_ssl = YES
have_openssl = YES

ssl_ca   = /etc/mysql/ssl/ca-cert.pem
ssl_cert = /etc/mysql/ssl/server-cert.pem
ssl_key  = /etc/mysql/ssl/server-key.pem
```

---

# 5. Création initiale de la réplication

## Création du compte de réplication

Exemple :

```sql
CREATE USER 'replication_vmhome'@'192.168.20.22'
IDENTIFIED BY 'mot_de_passe';

GRANT REPLICATION SLAVE ON *.*
TO 'replication_vmhome'@'192.168.20.22';

FLUSH PRIVILEGES;
```

## Sauvegarde du maître

```bash
mariadb-dump \
--all-databases \
--master-data=2 \
--single-transaction \
-u root -p > sauvegarde.sql
```

## Import sur l'esclave

```bash
mariadb -u root -p < sauvegarde.sql
```

## Configuration de l'esclave

```sql
CHANGE MASTER TO
MASTER_HOST='192.168.71.10',
MASTER_USER='replication_vmhome',
MASTER_PASSWORD='mot_de_passe',
MASTER_LOG_FILE='mariadb-bin.000056',
MASTER_LOG_POS=3512217;
```

Démarrage :

```sql
START SLAVE;
```

Vérification :

```sql
SHOW SLAVE STATUS\G
```

---

# 6. Configuration de vmreplication

## Informations générales

| Paramètre  | Valeur                   |
| ---------- | ------------------------ |
| Version    | MariaDB 11.8.6           |
| Nom DNS    | vmreplication.eryann.lan |
| Adresse IP | 192.168.40.179           |
| server_id  | 2                        |
| read_only  | ON                       |

Configuration :

```ini
server-id = 2
read_only = ON
```

## État de la réplication

```sql
SHOW SLAVE STATUS\G
```

Résultat :

```text
Slave_IO_Running  : Yes
Slave_SQL_Running : Yes
Seconds_Behind_Master : 0
```

Connexion :

```text
Master_Host : 127.0.0.1
Master_Port : 13306
```

---

# 7. Configuration de vmHome

## Informations générales

| Paramètre  | Valeur         |
| ---------- | -------------- |
| Version    | MariaDB 11.8.6 |
| Nom DNS    | vmHome         |
| Adresse IP | 192.168.20.22  |
| server_id  | 22             |
| read_only  | ON             |

Configuration :

```ini
server-id = 22
read_only = 1
```

## État de la réplication

```sql
SHOW SLAVE STATUS\G
```

Résultat :

```text
Slave_IO_Running  : Yes
Slave_SQL_Running : Yes
Seconds_Behind_Master : 0
```

Connexion :

```text
Master_Host : 192.168.71.10
Master_Port : 3306
```

---

# 8. Configuration TLS des esclaves

Certificats installés :

```text
/etc/mysql/ssl/
├── ca-cert.pem
├── client-cert.pem
└── client-key.pem
```

Certificat client :

```text
CN=qai-replication-client
```

Configuration :

```sql
CHANGE MASTER TO
MASTER_SSL=1,
MASTER_SSL_CA='/etc/mysql/ssl/ca-cert.pem',
MASTER_SSL_CERT='/etc/mysql/ssl/client-cert.pem',
MASTER_SSL_KEY='/etc/mysql/ssl/client-key.pem',
MASTER_SSL_VERIFY_SERVER_CERT=0;
```

---

# 9. Vérification du chiffrement TLS

```sql
SHOW SLAVE STATUS\G
```

Paramètres attendus :

```text
Master_SSL_Allowed : Yes
Master_SSL_CA_File : /etc/mysql/ssl/ca-cert.pem
Master_SSL_Cert : /etc/mysql/ssl/client-cert.pem
Master_SSL_Key : /etc/mysql/ssl/client-key.pem
```

Aucune erreur :

```text
Last_IO_Errno : 0
Last_IO_Error :
```

---

# 10. Vérification de la réplication

Vérification du binaire :

```sql
SHOW VARIABLES LIKE 'log_bin';
SHOW VARIABLES LIKE 'binlog_format';
```

Résultat :

```text
log_bin = ON
binlog_format = ROW
```

Test :

```sql
INSERT INTO test_replication(message)
VALUES ('Test TLS replication');
```

Sur les esclaves :

```sql
SELECT *
FROM test_replication
ORDER BY id DESC
LIMIT 5;
```

La présence de l'enregistrement confirme le bon fonctionnement de la réplication.

---

# 11. Procédure de contrôle

Après toute modification :

```bash
systemctl restart mariadb
systemctl status mariadb
```

Contrôles côté maître :

```sql
SHOW MASTER STATUS;
SHOW VARIABLES LIKE '%ssl%';
SHOW VARIABLES LIKE 'log_bin';
SHOW VARIABLES LIKE 'binlog_format';
```

Contrôles côté esclave :

```sql
SHOW SLAVE STATUS\G
```

Les indicateurs suivants doivent être validés :

```text
Slave_IO_Running      : Yes
Slave_SQL_Running     : Yes
Seconds_Behind_Master : 0

Master_SSL_Allowed    : Yes

Last_IO_Errno         : 0
Last_IO_Error         :
```

---

# 12. Fichiers importants

| Fichier                                 | Rôle                      |
| --------------------------------------- | ------------------------- |
| /etc/mysql/mariadb.conf.d/50-server.cnf | Configuration MariaDB     |
| /etc/mysql/ssl/ca-cert.pem              | Autorité de certification |
| /etc/mysql/ssl/server-cert.pem          | Certificat du maître      |
| /etc/mysql/ssl/server-key.pem           | Clé privée du maître      |
| /etc/mysql/ssl/client-cert.pem          | Certificat client         |
| /etc/mysql/ssl/client-key.pem           | Clé privée client         |
| /var/log/mysql/mariadb-bin.*            | Journaux binaires         |
| /var/lib/mysql/qai_db                   | Base de données QAI       |
