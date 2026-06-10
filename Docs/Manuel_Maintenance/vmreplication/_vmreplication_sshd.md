# Fiche configuration et durcissement du service SSH - vmreplication

## Introduction

Le protocole **SSH** (*Secure Shell*) permet l'administration distante sécurisée d'un système Linux. Sur le projet QAI, il est utilisé sur la machine **vmreplication** pour l'administration, la maintenance et la réception du tunnel SSH inverse utilisé par la réplication MariaDB.

Cette fiche présente la configuration SSH réellement mise en place sur **vmreplication**. La machine possède un rôle particulier : elle doit accepter les connexions de l'utilisateur technique `replicationtunnel`, utilisé pour établir le tunnel SSH inverse depuis **vmmonitoring**.

L'objectif est donc de renforcer l'accès SSH sans bloquer le fonctionnement du tunnel de réplication.

---

# 1. Contexte de la machine

| Paramètre   | Valeur                         |
| ----------- | ------------------------------ |
| Serveur     | vmreplication                  |
| FQDN        | vmreplication.eryann.lan       |
| Rôle        | Serveur de réplication MariaDB |
| Service SSH | OpenSSH server                 |
| Port SSH    | TCP 22                         |

La machine **vmreplication** reçoit le tunnel SSH inverse permettant à MariaDB de réplication d'accéder au serveur maître sans exposer directement MariaDB sur le réseau.

---

# 2. État du service SSH

Commande utilisée :

```bash
systemctl status ssh
```

Résultat observé :

```text
● ssh.service - OpenBSD Secure Shell server
     Loaded: loaded (/usr/lib/systemd/system/ssh.service; enabled; preset: enabled)
     Active: active (running) since Wed 2026-06-10 08:55:02 CEST
```

Le service SSH est actif et lancé automatiquement au démarrage.

---

# 3. Organisation de la configuration SSH

Fichier principal :

```text
/etc/ssh/sshd_config
```

Fichier de durcissement utilisé :

```text
/etc/ssh/sshd_config.d/99-e6-hardening.conf
```

Présence vérifiée avec :

```bash
ls /etc/ssh/sshd_config.d/
```

Résultat :

```text
99-e6-hardening.conf
```

---

# 4. Configuration appliquée sur vmreplication

Contenu du fichier :

```text
/etc/ssh/sshd_config.d/99-e6-hardening.conf
```

Configuration observée :

```sshconfig
# ============================================================================
# SSH HARDENING E6
# ============================================================================

PermitRootLogin no

# Authentification
PubkeyAuthentication yes
PasswordAuthentication no
PermitEmptyPasswords no
KbdInteractiveAuthentication no
ChallengeResponseAuthentication no

# Sessions
MaxAuthTries 3
MaxSessions 2
LoginGraceTime 30

# Timeouts
ClientAliveInterval 300
ClientAliveCountMax 2
TCPKeepAlive no

# Restrictions
X11Forwarding no
AllowAgentForwarding no

# Conserve VSCode Remote / tunnels SSH
AllowTcpForwarding yes

# Logs
LogLevel VERBOSE

# Utilisateur autorisé
AllowUsers adminmonitor replicationtunnel

# Bannière
Banner /etc/issue.net
```

Cette configuration interdit les accès faibles tout en conservant le forwarding TCP nécessaire au tunnel SSH inverse.

---

# 5. Interdiction de la connexion directe de root

Directive appliquée :

```sshconfig
PermitRootLogin no
```

Le compte `root` ne peut pas se connecter directement par SSH.

L'administration doit passer par l'utilisateur :

```text
adminmonitor
```

Cette mesure réduit les risques liés aux attaques ciblant directement le compte `root`.

---

# 6. Authentification par clé SSH uniquement

Directives appliquées :

```sshconfig
PubkeyAuthentication yes
PasswordAuthentication no
PermitEmptyPasswords no
KbdInteractiveAuthentication no
ChallengeResponseAuthentication no
```

L'authentification par clé publique est activée et l'authentification par mot de passe est désactivée.

Cela impose l'utilisation d'une clé SSH autorisée et réduit fortement les risques d'attaque par force brute.

---

# 7. Restriction des utilisateurs autorisés

Directive appliquée :

```sshconfig
AllowUsers adminmonitor replicationtunnel
```

Deux utilisateurs sont autorisés à se connecter en SSH :

| Utilisateur         | Rôle                                                        |
| ------------------- | ----------------------------------------------------------- |
| `adminmonitor`      | Administration de la machine                                |
| `replicationtunnel` | Compte technique utilisé pour le tunnel SSH inverse MariaDB |

Cette configuration est différente de **vmmonitoring**, car **vmreplication** doit accepter la connexion du compte technique `replicationtunnel`.

---

# 8. Limitation des tentatives et des sessions

Directives appliquées :

```sshconfig
MaxAuthTries 3
MaxSessions 2
LoginGraceTime 30
```

| Directive           | Rôle                                                         |
| ------------------- | ------------------------------------------------------------ |
| `MaxAuthTries 3`    | Limite à trois essais d'authentification                     |
| `MaxSessions 2`     | Limite le nombre de sessions simultanées                     |
| `LoginGraceTime 30` | Ferme la connexion si l'authentification dépasse 30 secondes |

Ces paramètres limitent les abus et réduisent l'efficacité des connexions automatisées.

---

# 9. Gestion des sessions inactives

Directives appliquées :

```sshconfig
ClientAliveInterval 300
ClientAliveCountMax 2
TCPKeepAlive no
```

Le serveur contrôle l'activité toutes les 300 secondes. Après deux absences de réponse, la session est fermée.

La fermeture intervient donc après environ dix minutes sans réponse du client.

---

# 10. Restrictions des fonctionnalités SSH

Directives appliquées :

```sshconfig
X11Forwarding no
AllowAgentForwarding no
AllowTcpForwarding yes
```

Le transfert graphique X11 est désactivé :

```sshconfig
X11Forwarding no
```

Le transfert d'agent SSH est désactivé :

```sshconfig
AllowAgentForwarding no
```

Le forwarding TCP reste autorisé :

```sshconfig
AllowTcpForwarding yes
```

Ce choix est indispensable sur **vmreplication**, car cette machine reçoit le tunnel SSH inverse de réplication MariaDB.

Il ne faut donc pas ajouter :

```sshconfig
DisableForwarding yes
```

car cette directive pourrait bloquer le tunnel SSH inverse.

---

# 11. Cas particulier du tunnel SSH inverse MariaDB

Le tunnel SSH inverse est établi depuis **vmmonitoring** vers **vmreplication** avec l'utilisateur technique :

```text
replicationtunnel
```

Les journaux SSH confirment une connexion par clé publique :

```text
Accepted publickey for replicationtunnel from 192.168.40.178
```

Le principe du tunnel est le suivant :

```text
vmreplication:127.0.0.1:13306
        │
        ▼
Tunnel SSH inverse
        │
        ▼
vmmonitoring:127.0.0.1:3306
```

Le port distant utilisé par le tunnel est :

```text
127.0.0.1:13306
```

Cette architecture permet à **vmreplication** d'accéder au serveur MariaDB maître sans exposer directement le port MariaDB sur le réseau.

---

# 12. Journalisation SSH

Directive appliquée :

```sshconfig
LogLevel VERBOSE
```

Ce niveau de journalisation permet d'obtenir davantage d'informations sur les connexions SSH, notamment les clés utilisées et les utilisateurs concernés.

Consultation des journaux :

```bash
journalctl -u ssh
```

Exemple observé :

```text
Accepted publickey for adminmonitor from 192.168.40.178
Accepted publickey for replicationtunnel from 192.168.40.178
```

---

# 13. Bannière légale

Directive appliquée :

```sshconfig
Banner /etc/issue.net
```

Fichier utilisé :

```text
/etc/issue.net
```

Contenu observé :

```text
###############################################
Accès réservé aux utilisateurs autorisés.
Toute activité peut être journalisée.
###############################################
```

Cette bannière rappelle que l'accès est réservé aux utilisateurs autorisés et que les activités peuvent être journalisées.

---

# 14. Vérification de la configuration

## Vérification de la syntaxe

Commande utilisée :

```bash
sshd -t
```

Résultat observé : aucune erreur affichée.

La configuration SSH est donc syntaxiquement valide.

## Vérification de la configuration effective

Commande utilisée :

```bash
sshd -T
```

Extraits importants observés :

```text
permitrootlogin no
pubkeyauthentication yes
passwordauthentication no
kbdinteractiveauthentication no
permitemptypasswords no
x11forwarding no
allowagentforwarding no
allowtcpforwarding yes
disableforwarding no
loglevel VERBOSE
banner /etc/issue.net
allowusers adminmonitor
allowusers replicationtunnel
```

Ces valeurs confirment que le durcissement SSH est appliqué et que le forwarding TCP reste disponible.

---

# 15. Filtrage réseau avec UFW

Le pare-feu UFW est actif sur **vmreplication**.

Commande utilisée :

```bash
ufw status verbose
```

État observé :

```text
Status: active
Logging: on (low)
Default: deny (incoming), allow (outgoing), disabled (routed)
```

Règles observées :

```text
22/tcp        ALLOW IN    Anywhere        # SSH
10050/tcp     ALLOW IN    192.168.20.22
22/tcp (v6)   ALLOW IN    Anywhere (v6)   # SSH
```

Une règle de forwarding est également présente :

```text
192.168.20.22 10051/tcp ALLOW FWD 192.168.40.179
```

Le port SSH est donc actuellement autorisé depuis toutes les adresses IPv4 et IPv6. La sécurité de l'accès repose alors principalement sur le durcissement SSH, l'authentification par clé et la restriction des utilisateurs.

---

# 16. Synthèse de sécurité

La configuration actuelle de **vmreplication** permet :

* d'interdire la connexion directe de `root` ;
* d'imposer l'authentification par clé SSH ;
* de désactiver l'authentification par mot de passe ;
* d'interdire les mots de passe vides ;
* de limiter les utilisateurs autorisés à `adminmonitor` et `replicationtunnel` ;
* de limiter les tentatives d'authentification ;
* de limiter les sessions simultanées ;
* de fermer les sessions inactives ;
* de désactiver le transfert X11 ;
* de désactiver le transfert d'agent SSH ;
* de conserver le forwarding TCP nécessaire au tunnel MariaDB ;
* de journaliser plus précisément les connexions ;
* d'afficher une bannière légale ;
* d'activer le filtrage réseau avec UFW.

---

# 17. Points à ne pas modifier sans test

Les directives suivantes ne doivent pas être modifiées sans vérifier les impacts :

```sshconfig
AllowTcpForwarding yes
```

et :

```text
disableforwarding no
```

Il ne faut pas ajouter :

```sshconfig
DisableForwarding yes
```

sur **vmreplication**, car cela pourrait empêcher le fonctionnement du tunnel SSH inverse MariaDB.

Il ne faut pas non plus retirer l'utilisateur suivant sans test :

```text
replicationtunnel
```

car il est utilisé pour la connexion technique du tunnel de réplication.

---

# 18. Commandes de contrôle récapitulatives

## Vérifier le service SSH

```bash
systemctl status ssh
```

## Vérifier la syntaxe SSH

```bash
sshd -t
```

## Afficher la configuration effective

```bash
sshd -T
```

## Afficher uniquement les paramètres de forwarding

```bash
sshd -T | grep forwarding
```

## Consulter la configuration de durcissement

```bash
cat /etc/ssh/sshd_config.d/99-e6-hardening.conf
```

## Consulter la bannière SSH

```bash
cat /etc/issue.net
```

## Consulter les journaux SSH

```bash
journalctl -u ssh
```

## Vérifier UFW

```bash
ufw status verbose
```

---

# 19. Récapitulatif

## Fichiers importants

| Fichier                                        | Rôle                                                      |
| ---------------------------------------------- | --------------------------------------------------------- |
| `/etc/ssh/sshd_config`                         | Configuration principale du serveur SSH                   |
| `/etc/ssh/sshd_config.d/99-e6-hardening.conf`  | Fichier de durcissement SSH E6                            |
| `/etc/issue.net`                               | Bannière légale SSH                                       |
| `/home/adminmonitor/.ssh/authorized_keys`      | Clés publiques autorisées pour l'utilisateur adminmonitor |
| `/home/replicationtunnel/.ssh/authorized_keys` | Clé publique autorisée pour le compte technique du tunnel |
| `/var/log/auth.log`                            | Journaux d'authentification, selon configuration système  |
| `/var/log/syslog`                              | Journaux système, selon configuration système             |

## Paramètres SSH importants

| Directive                      | Valeur                           | Rôle                                     |
| ------------------------------ | -------------------------------- | ---------------------------------------- |
| `PermitRootLogin`              | `no`                             | Interdit la connexion directe de root    |
| `PubkeyAuthentication`         | `yes`                            | Autorise l'authentification par clé      |
| `PasswordAuthentication`       | `no`                             | Désactive les mots de passe SSH          |
| `KbdInteractiveAuthentication` | `no`                             | Désactive l'authentification interactive |
| `AllowUsers`                   | `adminmonitor replicationtunnel` | Limite les utilisateurs autorisés        |
| `MaxAuthTries`                 | `3`                              | Limite les essais d'authentification     |
| `MaxSessions`                  | `2`                              | Limite les sessions simultanées          |
| `ClientAliveInterval`          | `300`                            | Contrôle l'activité toutes les 5 minutes |
| `ClientAliveCountMax`          | `2`                              | Ferme après deux absences de réponse     |
| `X11Forwarding`                | `no`                             | Désactive le transfert X11               |
| `AllowAgentForwarding`         | `no`                             | Désactive le transfert d'agent SSH       |
| `AllowTcpForwarding`           | `yes`                            | Conserve les tunnels TCP nécessaires     |
| `LogLevel`                     | `VERBOSE`                        | Renforce la journalisation               |
| `Banner`                       | `/etc/issue.net`                 | Affiche la bannière légale               |

---

# Conclusion

Le service SSH de **vmreplication** est durci tout en restant compatible avec le fonctionnement de la réplication MariaDB.

L'accès direct au compte `root` est interdit, l'authentification par mot de passe est désactivée, les connexions sont limitées aux utilisateurs `adminmonitor` et `replicationtunnel`, et la journalisation SSH est renforcée.

La conservation du forwarding TCP avec :

```sshconfig
AllowTcpForwarding yes
```

est volontaire et nécessaire, car **vmreplication** reçoit le tunnel SSH inverse utilisé pour la réplication MariaDB.

La configuration actuelle représente donc un compromis adapté entre sécurité, administration et continuité du service de réplication.
