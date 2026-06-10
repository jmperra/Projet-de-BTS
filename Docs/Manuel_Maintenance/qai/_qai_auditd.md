# Fiche configuration et explication du service auditd

## Introduction

Le service **auditd** permet de mettre en place une journalisation de sécurité avancée sur un système Linux. Il sert à surveiller certaines actions sensibles, comme la modification des comptes utilisateurs, des fichiers de configuration SSH, des règles de pare-feu ou des services système.

Dans le cadre du projet QAI, `auditd` permet d'améliorer la traçabilité des actions d'administration et de faciliter l'analyse en cas d'incident de sécurité.

---

# 1. Installation du service auditd

## Installation

```bash
apt update
apt install auditd -y
```

## Vérification du service

```bash
systemctl status auditd
```

Résultat observé :

```text
● auditd.service - Security Audit Logging Service
     Loaded: loaded
     Active: active (running)
```

Le service `auditd` est actif et démarré automatiquement avec le système.

---

# 2. Vérification de l'état d'audit

## Commande

```bash
auditctl -s
```

## Résultat observé

```text
enabled 1
failure 1
pid 49091
rate_limit 0
backlog_limit 8192
lost 0
backlog 0
backlog_wait_time 60000
```

## Explication

| Paramètre | Rôle |
|----------|------|
| enabled 1 | Le système d'audit est activé |
| failure 1 | En cas d'erreur, un message est envoyé dans les journaux système |
| pid | Identifiant du processus auditd |
| backlog_limit 8192 | Taille de la file d'attente des événements |
| lost 0 | Aucun événement d'audit n'a été perdu |
| backlog 0 | Aucun événement n'est en attente de traitement |

La valeur importante est :

```text
lost 0
```

Elle indique qu'aucun événement d'audit n'a été perdu.

---

# 3. Configuration principale du service

Le fichier principal de configuration est :

```text
/etc/audit/auditd.conf
```

## Paramètres importants observés

```text
write_logs = yes
log_file = /var/log/audit/audit.log
log_format = ENRICHED
max_log_file = 8
num_logs = 5
max_log_file_action = ROTATE
space_left_action = SYSLOG
admin_space_left_action = SUSPEND
disk_full_action = SUSPEND
```

## Explication

| Paramètre | Explication |
|----------|-------------|
| write_logs = yes | Les événements sont écrits dans un fichier de log |
| log_file | Emplacement du journal principal |
| log_format = ENRICHED | Les logs contiennent des informations enrichies |
| max_log_file = 8 | Taille maximale d'un fichier de log |
| num_logs = 5 | Nombre de fichiers conservés lors de la rotation |
| max_log_file_action = ROTATE | Les anciens logs sont conservés par rotation |
| space_left_action = SYSLOG | Alerte système si l'espace disque devient faible |
| disk_full_action = SUSPEND | Suspension de l'audit si le disque est plein |

Cette configuration permet de conserver les événements d'audit tout en évitant que les fichiers de log remplissent complètement le disque.

---

# 4. Fichier de règles du projet QAI

Les règles spécifiques au projet sont stockées dans :

```text
/etc/audit/rules.d/e6-hardening.rules
```

## Contenu du fichier

```text
-w /etc/passwd -p wa -k identity
-w /etc/shadow -p wa -k identity
-w /etc/group -p wa -k identity

-w /etc/sudoers -p wa -k sudoers

-w /etc/ssh/sshd_config -p wa -k sshd
-w /etc/ssh/sshd_config.d/ -p wa -k sshd

-w /etc/ufw/ -p wa -k firewall

-w /etc/fail2ban/ -p wa -k fail2ban

-w /etc/systemd/system/ -p wa -k services

-w /var/log/auth.log -p wa -k authlog
```

---

# 5. Explication des règles d'audit

## Surveillance des comptes utilisateurs

```text
-w /etc/passwd -p wa -k identity
-w /etc/shadow -p wa -k identity
-w /etc/group -p wa -k identity
```

Ces règles surveillent les fichiers liés aux utilisateurs et aux groupes.

Elles permettent de détecter :

- la création d'un utilisateur ;
- la suppression d'un utilisateur ;
- la modification d'un mot de passe ;
- la modification d'un groupe.

Le mot-clé utilisé pour rechercher ces événements est :

```text
identity
```

---

## Surveillance des droits sudo

```text
-w /etc/sudoers -p wa -k sudoers
```

Cette règle surveille le fichier principal de configuration `sudo`.

Elle permet de détecter une modification des droits d'administration.

Le mot-clé de recherche est :

```text
sudoers
```

---

## Surveillance de la configuration SSH

```text
-w /etc/ssh/sshd_config -p wa -k sshd
-w /etc/ssh/sshd_config.d/ -p wa -k sshd
```

Ces règles surveillent la configuration du serveur SSH.

Elles permettent de détecter une modification :

- du fichier principal `/etc/ssh/sshd_config` ;
- des fichiers complémentaires dans `/etc/ssh/sshd_config.d/`.

Le mot-clé de recherche est :

```text
sshd
```

Cette surveillance est importante car SSH est le service utilisé pour l'administration distante du serveur QAI.

---

## Surveillance du pare-feu UFW

```text
-w /etc/ufw/ -p wa -k firewall
```

Cette règle surveille les fichiers de configuration du pare-feu UFW.

Elle permet de tracer les modifications des règles réseau, par exemple l'ouverture ou la suppression d'un port.

Le mot-clé de recherche est :

```text
firewall
```

---

## Surveillance de Fail2ban

```text
-w /etc/fail2ban/ -p wa -k fail2ban
```

Cette règle surveille la configuration de Fail2ban.

Elle permet de détecter une modification des règles de bannissement ou des paramètres de protection contre les attaques par force brute.

Le mot-clé de recherche est :

```text
fail2ban
```

---

## Surveillance des services systemd

```text
-w /etc/systemd/system/ -p wa -k services
```

Cette règle surveille les services personnalisés du système.

Elle permet de détecter une modification, une création ou une suppression de service.

Le mot-clé de recherche est :

```text
services
```

---

## Surveillance des journaux d'authentification

```text
-w /var/log/auth.log -p wa -k authlog
```

Cette règle surveille le journal des authentifications.

Elle permet de tracer les modifications du fichier contenant les événements liés à SSH, sudo et aux ouvertures de session.

Le mot-clé de recherche est :

```text
authlog
```

---

# 6. Chargement des règles

Après modification des fichiers dans `/etc/audit/rules.d/`, les règles doivent être rechargées.

## Commande

```bash
augenrules --load
```

## Redémarrage du service

```bash
systemctl restart auditd
```

## Résultat observé

```text
enabled 1
failure 1
backlog_limit 8192
lost 0
```

Les règles sont chargées et le service continue de fonctionner normalement.

---

# 7. Vérification des règles actives

## Commande

```bash
auditctl -l
```

Cette commande permet d'afficher les règles actuellement chargées par le noyau.

Exemple de règles attendues :

```text
-w /etc/passwd -p wa -k identity
-w /etc/shadow -p wa -k identity
-w /etc/group -p wa -k identity
-w /etc/sudoers -p wa -k sudoers
-w /etc/ssh/sshd_config -p wa -k sshd
-w /etc/ssh/sshd_config.d/ -p wa -k sshd
-w /etc/ufw/ -p wa -k firewall
-w /etc/fail2ban/ -p wa -k fail2ban
-w /etc/systemd/system/ -p wa -k services
-w /var/log/auth.log -p wa -k authlog
```

---

# 8. Recherche dans les événements d'audit

## Rechercher les événements liés à SSH

```bash
ausearch -k sshd
```

Cette commande affiche les événements correspondant aux modifications ou chargements de règles liés à SSH.

---

## Rechercher les événements liés au pare-feu

```bash
ausearch -k firewall
```

Cette commande affiche les événements liés aux règles UFW.

---

## Rechercher les événements liés aux comptes utilisateurs

```bash
ausearch -k identity
```

Cette commande permet d'identifier les modifications liées aux utilisateurs, aux groupes et aux mots de passe.

---

## Rechercher les événements liés aux droits sudo

```bash
ausearch -k sudoers
```

Cette commande permet de retrouver les modifications du fichier `/etc/sudoers`.

---

# 9. Analyse des résultats observés

Des recherches ont été effectuées avec :

```bash
ausearch -k sshd
```

et :

```bash
ausearch -k firewall
```

Les résultats montrent des événements de type :

```text
CONFIG_CHANGE
```

Cela indique que des règles d'audit ont bien été ajoutées ou retirées lors du rechargement de la configuration.

Exemple :

```text
op=add_rule key="sshd"
op=add_rule key="firewall"
```

Ces événements confirment que `auditd` trace correctement les changements de configuration liés aux règles surveillées.

---

# 10. Intérêt pour la sécurité

La mise en place d'`auditd` permet :

- de tracer les modifications sensibles ;
- d'identifier les changements sur les fichiers critiques ;
- de surveiller les comptes utilisateurs ;
- de contrôler les modifications SSH ;
- de détecter les modifications du pare-feu ;
- de conserver des preuves en cas d'incident ;
- d'améliorer la traçabilité des actions d'administration.

Dans le projet QAI, `auditd` complète les autres mesures de sécurité comme :

- SSH durci ;
- UFW ;
- Fail2ban ;
- mises à jour automatiques ;
- journalisation système.

---

# Récapitulatif

## Fichiers importants

```text
/etc/audit/auditd.conf
/etc/audit/rules.d/audit.rules
/etc/audit/rules.d/e6-hardening.rules
/var/log/audit/audit.log
```

## Commandes utiles

Vérifier le service :

```bash
systemctl status auditd
```

Vérifier l'état de l'audit :

```bash
auditctl -s
```

Afficher les règles actives :

```bash
auditctl -l
```

Recharger les règles :

```bash
augenrules --load
```

Redémarrer le service :

```bash
systemctl restart auditd
```

Rechercher les événements SSH :

```bash
ausearch -k sshd
```

Rechercher les événements pare-feu :

```bash
ausearch -k firewall
```

Rechercher les événements utilisateurs :

```bash
ausearch -k identity
```

Afficher un rapport général :

```bash
aureport
```

---

# Conclusion

Le service `auditd` est actif sur le serveur QAI et permet de surveiller plusieurs éléments sensibles du système. Les règles mises en place assurent la traçabilité des modifications liées aux comptes utilisateurs, à SSH, au pare-feu, à Fail2ban, aux services systemd et aux journaux d'authentification.

Cette configuration améliore la capacité d'audit du serveur et permet de disposer d'éléments exploitables en cas d'incident de sécurité.