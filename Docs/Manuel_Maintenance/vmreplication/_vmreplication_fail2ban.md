# Fiche installation et configuration de Fail2Ban - vmreplication

## 1. Présentation

Fail2Ban est un mécanisme de protection permettant de détecter et bloquer automatiquement les tentatives d'intrusion sur les services exposés d'un serveur Linux.

Sur **vmreplication**, il est utilisé pour protéger :

* le service SSH utilisé pour l'administration distante ;
* le service MariaDB utilisé pour la réplication des données.

Fail2Ban analyse les journaux système et ajoute automatiquement des règles de blocage dans **nftables** lorsqu'un comportement suspect est détecté.

---

# 2. Objectifs de sécurité

Les objectifs du déploiement de Fail2Ban sont :

* limiter les attaques par force brute ;
* bloquer automatiquement les adresses IP malveillantes ;
* renforcer la sécurité de SSH ;
* renforcer la sécurité de MariaDB ;
* compléter la protection assurée par UFW et le durcissement des services.

---

# 3. Installation de Fail2Ban

## Mise à jour du système

```bash
apt update
apt upgrade -y
```

## Installation du paquet

```bash
apt install fail2ban -y
```

## Vérification de l'installation

```bash
fail2ban-client version
```

Résultat observé :

```text
1.1.0
```

---

# 4. Activation du service

## Démarrage

```bash
systemctl start fail2ban
```

## Activation au démarrage

```bash
systemctl enable fail2ban
```

## Vérification

```bash
systemctl status fail2ban
```

Résultat observé :

```text
Loaded: loaded (/usr/lib/systemd/system/fail2ban.service; enabled)
Active: active (running)
```

Le service démarre automatiquement au démarrage de la machine.

---

# 5. Architecture de protection

## Services protégés

| Jail        | Service protégé |
| ----------- | --------------- |
| sshd        | Serveur SSH     |
| mysqld-auth | MariaDB         |

## Pare-feu utilisé

```text
nftables
```

Fail2Ban crée dynamiquement des règles de blocage dans nftables lorsqu'une adresse IP dépasse les seuils définis.

---

# 6. Configuration globale

Fichier utilisé :

```text
/etc/fail2ban/jail.local
```

Configuration observée :

```ini
[DEFAULT]
bantime = 1h
findtime = 10m
maxretry = 5
backend = systemd
```

## Signification des paramètres

| Paramètre | Valeur  | Description                       |
| --------- | ------- | --------------------------------- |
| bantime   | 1h      | Durée du bannissement             |
| findtime  | 10m     | Fenêtre d'observation             |
| maxretry  | 5       | Nombre d'échecs autorisés         |
| backend   | systemd | Lecture des journaux via Journald |

Une adresse IP effectuant plus de cinq tentatives échouées en moins de dix minutes est bannie pendant une heure.

---

# 7. Protection SSH

Configuration :

```ini
[sshd]
enabled = true
port = ssh
```

## Service protégé

```text
SSH
```

## Port surveillé

```text
22/TCP
```

## Journaux surveillés

Le backend systemd utilise :

```text
_SYSTEMD_UNIT=ssh.service
_COMM=sshd
```

Fail2Ban détecte notamment :

* les mots de passe incorrects ;
* les utilisateurs inexistants ;
* les utilisateurs interdits par AllowUsers ;
* les tentatives excessives d'authentification.

---

# 8. Protection MariaDB

Configuration :

```ini
[mysqld-auth]
enabled = true
port = 3306
filter = mysqld-auth
logpath = /var/log/mysql/error.log
maxretry = 5
```

## Service protégé

```text
MariaDB
```

## Port surveillé

```text
3306/TCP
```

## Événements surveillés

Le filtre détecte les messages :

```text
Access denied for user ...
```

Une adresse IP effectuant plusieurs tentatives d'authentification invalides est automatiquement bloquée.

---

# 9. Configuration nftables

Fichier :

```text
/etc/fail2ban/jail.d/defaults-debian.conf
```

Configuration observée :

```ini
[DEFAULT]
banaction = nftables
banaction_allports = nftables[type=allports]
```

Fail2Ban utilise directement nftables pour appliquer les blocages.

---

# 10. Vérification du fonctionnement

## État général

```bash
fail2ban-client status
```

Résultat observé :

```text
Status
|- Number of jail: 2
`- Jail list: mysqld-auth, sshd
```

## État de la protection SSH

```bash
fail2ban-client status sshd
```

## État de la protection MariaDB

```bash
fail2ban-client status mysqld-auth
```

---

# 11. Consultation des journaux

## Journal Fail2Ban

```bash
journalctl -u fail2ban
```

## Journal SSH

```bash
journalctl -u ssh
```

## Journal MariaDB

```bash
tail -f /var/log/mysql/error.log
```

---

# 12. Administration

## Redémarrer le service

```bash
systemctl restart fail2ban
```

## Recharger la configuration

```bash
fail2ban-client reload
```

## Vérifier l'activation au démarrage

```bash
systemctl is-enabled fail2ban
```

Résultat attendu :

```text
enabled
```

---

# 13. Gestion des bannissements

## Afficher les IP bannies SSH

```bash
fail2ban-client status sshd
```

## Afficher les IP bannies MariaDB

```bash
fail2ban-client status mysqld-auth
```

## Bannir manuellement une adresse

```bash
fail2ban-client set sshd banip 192.168.1.10
```

## Débannir une adresse

```bash
fail2ban-client set sshd unbanip 192.168.1.10
```

---

# 14. Vérification des règles nftables

Afficher la table Fail2Ban :

```bash
nft list table inet f2b-table
```

Afficher toutes les tables :

```bash
nft list tables
```

---

# 15. Procédure de contrôle

## Vérifier le service

```bash
systemctl status fail2ban
```

## Vérifier la version

```bash
fail2ban-client version
```

## Vérifier les jails

```bash
fail2ban-client status
```

## Vérifier SSH

```bash
fail2ban-client status sshd
```

## Vérifier MariaDB

```bash
fail2ban-client status mysqld-auth
```

## Vérifier la configuration

```bash
cat /etc/fail2ban/jail.local
```

## Vérifier les règles nftables

```bash
nft list table inet f2b-table
```

## Vérifier les journaux

```bash
journalctl -u fail2ban -n 100
```

---

# 16. Fichiers importants

| Fichier                                     | Rôle                             |
| ------------------------------------------- | -------------------------------- |
| `/etc/fail2ban/jail.local`                  | Configuration principale         |
| `/etc/fail2ban/jail.d/defaults-debian.conf` | Configuration nftables           |
| `/etc/fail2ban/filter.d/sshd.conf`          | Filtre SSH                       |
| `/etc/fail2ban/filter.d/mysqld-auth.conf`   | Filtre MariaDB                   |
| `/var/log/mysql/error.log`                  | Journal MariaDB                  |
| `/var/lib/fail2ban/fail2ban.sqlite3`        | Base de données interne Fail2Ban |

---

# 17. Synthèse de sécurité

La configuration actuelle permet :

* de protéger SSH contre les attaques par force brute ;
* de protéger MariaDB contre les tentatives d'authentification répétées ;
* de bloquer automatiquement les adresses IP malveillantes ;
* d'utiliser nftables pour appliquer les blocages ;
* de conserver un historique des événements de sécurité ;
* de compléter les protections déjà assurées par UFW et le durcissement système.

---

# Conclusion

Fail2Ban constitue une couche de sécurité supplémentaire sur **vmreplication**. La solution surveille les journaux de SSH et MariaDB, détecte les comportements suspects et applique automatiquement des règles de blocage via nftables.

Cette protection réduit considérablement les risques liés aux attaques automatisées tout en nécessitant peu de ressources système.
