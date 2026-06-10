# Fiche configuration et durcissement du service SSH - vmmonitoring

## Introduction

Le protocole **SSH** (*Secure Shell*) permet l'administration distante sécurisée d'un système Linux. Sur le projet QAI, il est utilisé sur la machine **vmmonitoring** pour les opérations d'administration, de maintenance, de supervision et de contrôle du serveur.

Cette fiche présente la configuration SSH réellement mise en place sur **vmmonitoring**. Elle tient compte d'un point important de l'architecture actuelle : la machine dispose également d'usages liés aux tunnels SSH, notamment dans le cadre de l'administration distante et de l'environnement de supervision. Pour cette raison, le durcissement ne désactive pas totalement les mécanismes de redirection SSH.

L'objectif est donc de renforcer l'accès SSH sans casser les usages nécessaires au fonctionnement et à l'administration de la machine.

---

# 1. Contexte de la machine

## Serveur concerné

| Paramètre | Valeur |
|----------|--------|
| Serveur | vmmonitoring |
| FQDN | vmmonitoring.eryann.lan |
| Rôle | Serveur principal de monitoring QAI |
| Service SSH | OpenSSH server |
| Port SSH | TCP 22 |

## Rôle de vmmonitoring

La machine **vmmonitoring** héberge les services principaux du projet QAI, notamment les services de supervision et la base de données MariaDB principale. Elle est donc une machine sensible du système.

L'accès SSH doit être strictement contrôlé afin de limiter les risques liés :

- aux connexions non autorisées ;
- aux attaques par force brute ;
- à l'utilisation directe du compte root ;
- aux comptes utilisateurs non prévus pour l'administration ;
- à l'exposition excessive du service SSH sur le réseau.

---

# 2. État du service SSH

## Vérification du service

Commande utilisée :

```bash
systemctl status ssh
```

Résultat observé :

```text
● ssh.service - OpenBSD Secure Shell server
     Loaded: loaded (/usr/lib/systemd/system/ssh.service; enabled; preset: enabled)
     Active: active (running)
```

Le service SSH est actif et lancé automatiquement au démarrage du système.

Le serveur écoute sur le port TCP 22 :

```text
Server listening on 0.0.0.0 port 22.
Server listening on :: port 22.
```

L'écoute réseau est ensuite restreinte par le pare-feu UFW, qui limite l'accès au port SSH depuis le réseau d'administration.

---

# 3. Organisation de la configuration SSH

## Fichier principal

```text
/etc/ssh/sshd_config
```

Ce fichier contient la configuration générale du service OpenSSH.

## Fichier de durcissement utilisé

Sur **vmmonitoring**, le durcissement est centralisé dans le fichier suivant :

```text
/etc/ssh/sshd_config.d/99-e6-hardening.conf
```

La présence de ce fichier a été vérifiée avec la commande :

```bash
ls /etc/ssh/sshd_config.d
```

Résultat observé :

```text
99-e6-hardening.conf
```

L'utilisation d'un fichier dédié dans `/etc/ssh/sshd_config.d/` permet de séparer la configuration de durcissement du fichier principal fourni par le paquet OpenSSH.

---

# 4. Configuration appliquée sur vmmonitoring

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
AllowUsers adminmonitor

# Bannière
Banner /etc/issue.net
```

Cette configuration correspond à l'état actuellement implémenté sur la machine. Elle ne doit pas être modifiée sans test préalable, car le forwarding TCP est conservé volontairement pour ne pas casser certains usages de tunnel SSH.

---

# 5. Interdiction de la connexion directe de root

Directive appliquée :

```sshconfig
PermitRootLogin no
```

## Explication

Le compte `root` ne peut pas se connecter directement au serveur par SSH.

L'administration doit passer par le compte autorisé :

```text
adminmonitor
```

L'administrateur peut ensuite utiliser `sudo` si une action nécessite des droits élevés.

Cette mesure réduit les risques liés aux attaques ciblant directement le compte `root`, qui est un identifiant connu sur les systèmes Linux.

---

# 6. Authentification par clé SSH

Directives appliquées :

```sshconfig
PubkeyAuthentication yes
PasswordAuthentication no
PermitEmptyPasswords no
KbdInteractiveAuthentication no
ChallengeResponseAuthentication no
```

## Explication

L'authentification par clé publique est activée :

```sshconfig
PubkeyAuthentication yes
```

L'authentification par mot de passe est désactivée :

```sshconfig
PasswordAuthentication no
```

Les mots de passe vides sont interdits :

```sshconfig
PermitEmptyPasswords no
```

Les mécanismes d'authentification interactive sont également désactivés :

```sshconfig
KbdInteractiveAuthentication no
ChallengeResponseAuthentication no
```

Cette configuration impose l'utilisation d'une clé SSH autorisée. Elle protège efficacement contre les attaques par force brute sur mot de passe et limite les possibilités d'accès non prévu.

---

# 7. Restriction des utilisateurs autorisés

Directive appliquée :

```sshconfig
AllowUsers adminmonitor
```

## Explication

Seul l'utilisateur suivant est autorisé à ouvrir une session SSH sur **vmmonitoring** :

```text
adminmonitor
```

Même si d'autres comptes existent sur le système, ils ne peuvent pas se connecter en SSH tant qu'ils ne sont pas explicitement autorisés par cette directive.

Cette règle applique le principe du moindre privilège.

---

# 8. Limitation des tentatives et des sessions

Directives appliquées :

```sshconfig
MaxAuthTries 3
MaxSessions 2
LoginGraceTime 30
```

## Limitation des essais d'authentification

```sshconfig
MaxAuthTries 3
```

La connexion est interrompue après trois tentatives d'authentification échouées.

## Limitation des sessions simultanées

```sshconfig
MaxSessions 2
```

Une connexion SSH ne peut pas ouvrir plus de deux sessions simultanées.

## Réduction du délai d'authentification

```sshconfig
LoginGraceTime 30
```

L'utilisateur dispose de 30 secondes pour s'authentifier. Passé ce délai, la connexion est fermée.

Ces paramètres réduisent l'efficacité des attaques automatisées et limitent les abus liés aux connexions ouvertes trop longtemps.

---

# 9. Gestion des sessions inactives

Directives appliquées :

```sshconfig
ClientAliveInterval 300
ClientAliveCountMax 2
TCPKeepAlive no
```

## Explication

Le serveur SSH envoie un contrôle d'activité toutes les 300 secondes :

```sshconfig
ClientAliveInterval 300
```

Après deux absences de réponse, la session est fermée :

```sshconfig
ClientAliveCountMax 2
```

La fermeture intervient donc après environ dix minutes sans réponse du client.

La directive suivante désactive les paquets TCP KeepAlive :

```sshconfig
TCPKeepAlive no
```

Cette configuration évite de conserver inutilement des sessions inactives.

---

# 10. Restrictions des fonctionnalités SSH

Directives appliquées :

```sshconfig
X11Forwarding no
AllowAgentForwarding no
AllowTcpForwarding yes
```

## Désactivation du transfert graphique X11

```sshconfig
X11Forwarding no
```

Le serveur n'autorise pas le transfert d'applications graphiques X11 via SSH.

Cette fonctionnalité n'est pas nécessaire pour l'administration de **vmmonitoring**.

## Désactivation du transfert d'agent SSH

```sshconfig
AllowAgentForwarding no
```

Le serveur interdit le transfert de l'agent SSH du client.

Cette mesure évite qu'une clé chargée dans l'agent SSH du poste d'administration puisse être réutilisée depuis la machine distante.

## Maintien du forwarding TCP

```sshconfig
AllowTcpForwarding yes
```

Le forwarding TCP reste autorisé volontairement.

Ce choix est important car la machine utilise ou peut utiliser des mécanismes de tunnel SSH pour certains usages d'administration, notamment les connexions distantes ou les tunnels nécessaires à l'environnement de supervision.

Il ne faut donc pas appliquer la directive suivante sur **vmmonitoring** :

```sshconfig
DisableForwarding yes
```

Cette directive désactiverait globalement les mécanismes de redirection SSH et pourrait casser les tunnels SSH ou certains usages d'administration distante.

Le durcissement retenu consiste donc à désactiver les fonctionnalités non nécessaires, comme X11 et l'agent SSH, tout en conservant le forwarding TCP justifié par le contexte de la machine.

---

# 11. Cas particulier du tunnel SSH de réplication MariaDB

Le projet QAI utilise également un tunnel SSH inverse pour la réplication MariaDB entre **vmmonitoring** et **vmreplication**.

Ce tunnel est lancé depuis **vmmonitoring** à l'aide d'un service `autossh` :

```text
/etc/systemd/system/mariadb-replication-tunnel.service
```

Principe du tunnel :

```text
vmreplication:127.0.0.1:13306
        │
        ▼
Tunnel SSH inverse
        │
        ▼
vmmonitoring:127.0.0.1:3306
```

Option utilisée par le service :

```bash
-R 13306:127.0.0.1:3306
```

Cela permet au serveur de réplication MariaDB de joindre le serveur maître via :

```text
127.0.0.1:13306
```

sans exposer directement MariaDB sur le réseau.

## Attention sur le durcissement

Dans ce contexte, il faut distinguer deux choses :

- le service SSH de **vmmonitoring**, qui sert à administrer la machine ;
- le service SSH de **vmreplication**, qui reçoit le tunnel inverse.

Le reverse tunnel MariaDB est établi depuis **vmmonitoring** vers **vmreplication**. Le serveur SSH qui doit accepter le port `-R` est donc principalement celui de **vmreplication**.

Sur **vmmonitoring**, il ne faut cependant pas durcir à l'aveugle en désactivant tout le forwarding, car cela pourrait casser d'autres tunnels SSH ou usages d'administration distante.

---

# 12. Journalisation SSH

Directive appliquée :

```sshconfig
LogLevel VERBOSE
```

## Explication

Le niveau de journalisation SSH est renforcé.

Cette configuration permet d'obtenir davantage d'informations dans les journaux, notamment sur :

- les connexions réussies ;
- les tentatives d'authentification ;
- les utilisateurs concernés ;
- les clés publiques utilisées.

Les journaux peuvent être consultés avec :

```bash
journalctl -u ssh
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

Cette bannière informe l'utilisateur que l'accès est réservé et que l'activité peut être journalisée.

---

# 14. Vérification de la configuration

## Vérification de la syntaxe

Commande utilisée :

```bash
sshd -t
```

Résultat observé : aucune erreur affichée.

Cela confirme que la syntaxe de la configuration SSH est valide.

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
allowusers adminmonitor
banner /etc/issue.net
```

Ces valeurs confirment que le durcissement SSH est bien appliqué, tout en conservant le forwarding TCP.

---

# 15. Protection complémentaire avec Fail2ban

Le service Fail2ban est actif sur **vmmonitoring**.

Commande utilisée :

```bash
systemctl status fail2ban
```

Résultat observé :

```text
● fail2ban.service - Fail2Ban Service
     Loaded: loaded (/usr/lib/systemd/system/fail2ban.service; enabled; preset: enabled)
     Active: active (running)
```

Fail2ban surveille les journaux d'authentification et bloque automatiquement les adresses IP réalisant plusieurs tentatives d'accès échouées.

Cette protection complète les restrictions déjà appliquées dans la configuration SSH.

---

# 16. Filtrage réseau avec UFW

Le pare-feu UFW est actif sur **vmmonitoring**.

Commande correcte :

```bash
ufw status verbose
```

La commande suivante est incorrecte et retourne une erreur de syntaxe :

```bash
ufw status -verbose
```

## État observé

```text
Status: active
Logging: on (low)
Default: deny (incoming), allow (outgoing), deny (routed)
```

## Règle SSH observée

```text
22/tcp ALLOW IN 192.168.72.0/30
```

L'accès SSH est donc limité au réseau d'administration :

```text
192.168.72.0/30
```

Cette restriction est très importante, car elle filtre les connexions avant même la phase d'authentification SSH.

---

# 17. Synthèse de sécurité

La configuration actuelle de **vmmonitoring** permet :

- d'interdire la connexion directe de `root` ;
- d'imposer l'authentification par clé SSH ;
- de désactiver l'authentification par mot de passe ;
- d'interdire les mots de passe vides ;
- de limiter l'accès au seul utilisateur `adminmonitor` ;
- de limiter les tentatives d'authentification ;
- de limiter le nombre de sessions ;
- de fermer les sessions inactives ;
- de désactiver le transfert X11 ;
- de désactiver le transfert d'agent SSH ;
- de conserver le forwarding TCP pour les usages nécessaires ;
- de journaliser plus précisément les connexions ;
- d'afficher une bannière légale ;
- de bénéficier de Fail2ban ;
- de limiter l'accès réseau au port SSH avec UFW.

Le choix de conserver :

```sshconfig
AllowTcpForwarding yes
```

est volontaire. Il évite de casser les tunnels SSH et certains usages d'administration distante.

---

# 18. Points à ne pas modifier sans test

Les directives suivantes ne doivent pas être changées sans vérifier les impacts :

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

sur **vmmonitoring**, car cette directive désactive tous les mécanismes de forwarding SSH.

Dans le contexte de cette machine, cela pourrait bloquer des tunnels SSH ou certains usages d'administration distante.

---

# 19. Commandes de contrôle récapitulatives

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

## Consulter les journaux SSH

```bash
journalctl -u ssh
```

## Vérifier Fail2ban

```bash
systemctl status fail2ban
```

## Vérifier UFW

```bash
ufw status verbose
```

---

# 20. Récapitulatif

## Fichiers importants

| Fichier | Rôle |
|--------|------|
| `/etc/ssh/sshd_config` | Configuration principale du serveur SSH |
| `/etc/ssh/sshd_config.d/99-e6-hardening.conf` | Fichier de durcissement SSH E6 |
| `/etc/issue.net` | Bannière légale SSH |
| `/home/adminmonitor/.ssh/authorized_keys` | Clés publiques autorisées pour l'utilisateur adminmonitor |
| `/etc/systemd/system/mariadb-replication-tunnel.service` | Service autossh du tunnel MariaDB inverse |
| `/root/.ssh/replication_tunnel` | Clé privée utilisée par le tunnel MariaDB depuis vmmonitoring |
| `/root/.ssh/replication_tunnel.pub` | Clé publique associée au tunnel MariaDB |
| `/var/log/auth.log` | Journaux d'authentification, selon configuration système |
| `/var/log/syslog` | Journaux système, selon configuration système |

## Paramètres SSH importants

| Directive | Valeur | Rôle |
|----------|--------|------|
| `PermitRootLogin` | `no` | Interdit la connexion directe de root |
| `PubkeyAuthentication` | `yes` | Autorise l'authentification par clé |
| `PasswordAuthentication` | `no` | Désactive les mots de passe SSH |
| `KbdInteractiveAuthentication` | `no` | Désactive l'authentification interactive |
| `AllowUsers` | `adminmonitor` | Limite les utilisateurs autorisés |
| `MaxAuthTries` | `3` | Limite les essais d'authentification |
| `MaxSessions` | `2` | Limite les sessions simultanées |
| `ClientAliveInterval` | `300` | Contrôle l'activité toutes les 5 minutes |
| `ClientAliveCountMax` | `2` | Ferme après deux absences de réponse |
| `X11Forwarding` | `no` | Désactive le transfert X11 |
| `AllowAgentForwarding` | `no` | Désactive le transfert d'agent SSH |
| `AllowTcpForwarding` | `yes` | Conserve les tunnels TCP nécessaires |
| `LogLevel` | `VERBOSE` | Renforce la journalisation |
| `Banner` | `/etc/issue.net` | Affiche la bannière légale |

---

# Conclusion

Le service SSH de **vmmonitoring** est correctement durci pour le contexte du projet QAI. L'accès direct au compte `root` est interdit, l'authentification par mot de passe est désactivée, l'accès est limité à l'utilisateur `adminmonitor`, et le port SSH est filtré par UFW depuis le réseau d'administration.

La configuration conserve volontairement le forwarding TCP avec :

```sshconfig
AllowTcpForwarding yes
```

Ce choix est nécessaire pour ne pas casser les tunnels SSH ou certains usages d'administration distante. Le durcissement ne doit donc pas être basé sur une désactivation globale du forwarding avec `DisableForwarding yes`.

La configuration actuelle représente un compromis adapté entre sécurité et continuité de fonctionnement.