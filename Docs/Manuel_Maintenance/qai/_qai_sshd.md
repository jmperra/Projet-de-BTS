# Fiche configuration et durcissement du service SSH

## Introduction

Le protocole **SSH** (Secure Shell) permet l'administration distante sécurisée d'un système Linux. Il est utilisé sur le serveur QAI pour réaliser les opérations de maintenance, de supervision et d'administration sans nécessiter d'accès physique à la machine.

Par défaut, certaines options du serveur SSH peuvent représenter un risque de sécurité. Une configuration de durcissement a donc été mise en place afin de limiter les possibilités d'attaque et de renforcer la protection des accès distants.

---

# 1. Installation du service SSH

## Installation du paquet OpenSSH

```bash
apt update
apt install openssh-server -y
```

## Vérification du service

```bash
systemctl status ssh
```

Résultat observé :

```text
● ssh.service - OpenBSD Secure Shell server
     Loaded: loaded
     Active: active (running)
```

Le service SSH est activé au démarrage du système et écoute sur le port TCP 22.

---

# 2. Mise en place de l'authentification par clé SSH

Afin de renforcer la sécurité des accès distants, le serveur QAI utilise une authentification par clé publique SSH. Cette méthode remplace l'utilisation des mots de passe et réduit fortement les risques d'attaque par force brute.

## Génération de la paire de clés

Depuis le poste d'administration, une paire de clés ED25519 est générée :

```bash
ssh-keygen -t ed25519 -a 100
```

Cette commande crée les fichiers :

```text
~/.ssh/id_ed25519
~/.ssh/id_ed25519.pub
```

- `id_ed25519` : clé privée conservée sur le poste d'administration ;
- `id_ed25519.pub` : clé publique à transmettre au serveur.

---

## Copie de la clé publique sur le serveur

La clé publique est installée sur le compte d'administration à l'aide de la commande :

```bash
ssh-copy-id adminmonitor@192.168.70.13
```

La clé est automatiquement ajoutée dans :

```text
/home/adminmonitor/.ssh/authorized_keys
```

Une fois la copie effectuée, l'utilisateur peut se connecter au serveur :

```bash
ssh adminmonitor@192.168.70.13
```

---

## Vérification de l'authentification

Les journaux SSH indiquent :

```text
Accepted publickey for adminmonitor
```

Cette entrée confirme que l'utilisateur a été authentifié à l'aide de sa clé publique.

---

# 3. Organisation de la configuration

## Fichier principal

```text
/etc/ssh/sshd_config
```

## Fichiers complémentaires

```text
/etc/ssh/sshd_config.d/50-cloud-init.conf
/etc/ssh/sshd_config.d/98-banner.conf
/etc/ssh/sshd_config.d/99-rpi-e6-hardening.conf
```

### Rôle des fichiers

| Fichier | Fonction |
|----------|----------|
| 50-cloud-init.conf | Paramètres générés automatiquement par Cloud-Init |
| 98-banner.conf | Affichage de la bannière légale |
| 99-rpi-e6-hardening.conf | Paramètres de durcissement SSH du projet QAI |

Le durcissement du service SSH est centralisé dans le fichier :

```text
/etc/ssh/sshd_config.d/99-rpi-e6-hardening.conf
```

---

# 4. Configuration de sécurité appliquée

## Interdiction de la connexion directe de root

```text
PermitRootLogin no
```

### Explication

Le compte root ne peut pas se connecter directement via SSH.

L'administrateur doit d'abord ouvrir une session avec son compte personnel puis utiliser :

```bash
sudo
```

Cette mesure réduit les risques liés aux attaques ciblant directement le compte administrateur.

---

## Authentification par clé publique obligatoire

```text
PubkeyAuthentication yes
PasswordAuthentication no
```

### Explication

L'authentification par mot de passe est désactivée.

Seules les clés SSH autorisées permettent d'accéder au serveur.

Cette configuration protège efficacement contre :

- les attaques par force brute ;
- les attaques par dictionnaire ;
- le vol de mots de passe.

---

## Interdiction des mots de passe vides

```text
PermitEmptyPasswords no
```

### Explication

Les comptes possédant un mot de passe vide ne peuvent pas être utilisés pour ouvrir une session SSH.

---

## Désactivation de l'authentification interactive

```text
KbdInteractiveAuthentication no
```

### Explication

L'authentification interactive PAM est désactivée.

Le serveur n'accepte que l'authentification par clé publique.

---

## Restriction des utilisateurs autorisés

```text
AllowUsers adminmonitor
```

### Explication

L'accès SSH est limité au seul compte d'administration du projet QAI.

Même si un nouvel utilisateur est créé sur le système, il ne pourra pas ouvrir de session SSH tant qu'il n'est pas explicitement autorisé.

Cette mesure applique le principe du moindre privilège.

---

## Limitation des tentatives d'authentification

```text
MaxAuthTries 3
```

### Explication

Après trois tentatives échouées, la connexion est automatiquement fermée.

Cette mesure ralentit les attaques automatisées.

---

## Limitation des sessions simultanées

```text
MaxSessions 2
```

### Explication

Chaque connexion SSH est limitée à deux sessions simultanées.

Cette restriction réduit certains abus liés au multiplexage des connexions.

---

## Limitation des connexions simultanées non authentifiées

```text
MaxStartups 3:50:6
```

### Explication

Cette directive limite le nombre de connexions SSH en attente d'authentification.

Elle réduit l'impact des attaques automatisées visant à saturer le service SSH.

---

## Réduction du délai d'authentification

```text
LoginGraceTime 30
```

### Explication

L'utilisateur dispose de 30 secondes pour s'authentifier.

Passé ce délai, la connexion est automatiquement fermée.

---

## Fermeture automatique des sessions inactives

```text
ClientAliveInterval 300
ClientAliveCountMax 2
```

### Explication

Le serveur vérifie toutes les cinq minutes que le client est toujours actif.

Après deux absences de réponse, la session est fermée.

La déconnexion intervient après environ dix minutes d'inactivité.

---

## Désactivation du TCP KeepAlive

```text
TCPKeepAlive no
```

### Explication

Les paquets TCP KeepAlive sont désactivés afin d'éviter certaines sessions persistantes inutiles.

---

## Désactivation des mécanismes de redirection

```text
DisableForwarding yes
```

### Explication

Cette directive désactive l'ensemble des mécanismes de redirection proposés par SSH :

- transfert TCP ;
- transfert X11 ;
- transfert d'agent SSH ;
- transfert de sockets Unix.

Ces fonctionnalités n'étant pas nécessaires au fonctionnement du projet QAI, leur désactivation réduit la surface d'attaque du serveur.

---

## Journalisation renforcée

```text
LogLevel VERBOSE
```

### Explication

Le serveur enregistre davantage d'informations concernant les connexions :

- adresse IP source ;
- utilisateur connecté ;
- clé publique utilisée ;
- tentatives d'authentification.

Cette journalisation facilite les audits de sécurité.

---

# 5. Bannière légale

Le fichier :

```text
/etc/issue.net
```

est affiché avant l'authentification grâce à la directive :

```text
Banner /etc/issue.net
```

Message affiché :

```text
Accès réservé aux utilisateurs autorisés.
Toutes les connexions sont journalisées.
```

Cette bannière informe les utilisateurs du caractère contrôlé et surveillé du système.

---

# 6. Vérification de la configuration

## Vérification de la syntaxe

```bash
sshd -t
```

Si aucune erreur n'est affichée, la configuration est valide.

---

## Rechargement du service

```bash
systemctl reload ssh
```

---

## Vérification du service

```bash
systemctl status ssh
```

Résultat observé :

```text
Active: active (running)
```

Le service SSH fonctionne correctement.

---

## Vérification de la configuration effective

```bash
sshd -T
```

Résultat observé :

```text
logingracetime 30
maxauthtries 3
maxsessions 2
clientaliveinterval 300
clientalivecountmax 2
permitrootlogin no
pubkeyauthentication yes
passwordauthentication no
kbdinteractiveauthentication no
tcpkeepalive no
permitemptypasswords no
disableforwarding yes
loglevel VERBOSE
allowusers adminmonitor
maxstartups 3:50:6
```

Ces résultats confirment que les paramètres de durcissement sont correctement appliqués.

---

## Vérification des connexions

Consultation des journaux :

```bash
journalctl -u ssh
```

Exemple observé :

```text
Accepted publickey for adminmonitor
```

Cette entrée confirme :

- l'utilisation d'une clé SSH ;
- l'authentification réussie ;
- l'identification de l'utilisateur connecté.

---

# 7. Protections complémentaires

## Protection contre les attaques par force brute

Le service Fail2ban est actif :

```bash
systemctl status fail2ban
```

Résultat observé :

```text
Active: active (running)
```

Fail2ban surveille les journaux SSH et bloque automatiquement les adresses IP réalisant plusieurs tentatives d'authentification échouées.

---

## Filtrage réseau

Le pare-feu UFW est activé :

```bash
ufw status
```

Résultat observé :

```text
22/tcp     ALLOW    192.168.72.0/30
10050/tcp  ALLOW    192.168.20.22
```

L'accès SSH est limité au réseau d'administration :

```text
192.168.72.0/30
```

Les équipements situés en dehors de ce sous-réseau ne peuvent pas établir de connexion SSH vers le serveur QAI.

Cette restriction constitue une mesure de sécurité particulièrement efficace puisqu'elle empêche l'accès au service avant même la phase d'authentification.

---

# Intérêt pour la sécurité

Les mesures mises en œuvre permettent :

- d'interdire la connexion directe du compte root ;
- d'imposer l'utilisation de clés SSH ;
- de supprimer l'authentification par mot de passe ;
- de limiter les utilisateurs autorisés ;
- de limiter les tentatives de connexion ;
- de fermer automatiquement les sessions inactives ;
- de désactiver les mécanismes de redirection SSH ;
- d'améliorer la traçabilité des accès ;
- de réduire la surface d'attaque du serveur.

Cette configuration contribue au maintien en condition de sécurité du système QAI.

---

# Récapitulatif

## Fichiers importants

```text
/etc/ssh/sshd_config
/etc/ssh/sshd_config.d/50-cloud-init.conf
/etc/ssh/sshd_config.d/98-banner.conf
/etc/ssh/sshd_config.d/99-rpi-e6-hardening.conf
/etc/issue.net
/home/adminmonitor/.ssh/authorized_keys
```

## Commandes utiles

Vérification de la syntaxe :

```bash
sshd -t
```

Afficher la configuration appliquée :

```bash
sshd -T
```

Recharger le service :

```bash
systemctl reload ssh
```

Vérifier le service :

```bash
systemctl status ssh
```

Copie de la clé publique :

```bash
ssh-copy-id adminmonitor@192.168.70.13
```

Consulter les journaux :

```bash
journalctl -u ssh
```

Vérifier Fail2ban :

```bash
systemctl status fail2ban
```

Vérifier le pare-feu :

```bash
ufw status
```

---

# Conclusion

Le serveur SSH du système QAI a été durci selon le principe du moindre privilège. L'accès est limité au compte d'administration autorisé, l'authentification par mot de passe est désactivée au profit des clés publiques, les mécanismes de redirection SSH ont été supprimés et l'accès réseau est restreint au sous-réseau d'administration. Associées à Fail2ban et au pare-feu UFW, ces mesures permettent de sécuriser efficacement l'administration distante du serveur.