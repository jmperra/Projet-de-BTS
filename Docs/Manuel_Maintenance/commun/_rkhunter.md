# Fiche installation, configuration et paramétrage de RKHunter

## Objectif

RKHunter (*Rootkit Hunter*) est un outil de sécurité permettant de détecter :

* les rootkits connus ;
* les portes dérobées (*backdoors*) ;
* les modifications suspectes de fichiers système ;
* certaines anomalies de configuration pouvant indiquer une compromission.

Cette fiche est applicable à l'ensemble des machines virtuelles Debian du projet QAI.

---

# Installation

Mettre à jour les dépôts :

```bash
sudo apt update
```

Installer RKHunter :

```bash
sudo apt install rkhunter -y
```

Vérifier l'installation :

```bash
rkhunter --version
```

Résultat attendu :

```text
Rootkit Hunter 1.4.6
```

---

# Fichiers importants

| Fichier                             | Rôle                                |
| ----------------------------------- | ----------------------------------- |
| `/etc/rkhunter.conf`                | Configuration principale            |
| `/etc/default/rkhunter`             | Configuration des scripts Debian    |
| `/etc/cron.d/rkhunter`              | Analyse quotidienne personnalisée   |
| `/var/log/rkhunter.log`             | Journal principal                   |
| `/var/log/rkhunter-cron.log`        | Journal des exécutions automatiques |
| `/var/lib/rkhunter/db/rkhunter.dat` | Base d'empreintes système           |

---

# Configuration retenue

Afficher les paramètres actifs :

```bash
grep -Ev '^\s*(#|$)' /etc/rkhunter.conf
```

Configuration observée :

```text
UPDATE_MIRRORS=1
MIRRORS_MODE=0
WEB_CMD=""
TMPDIR=/var/lib/rkhunter/tmp
DBDIR=/var/lib/rkhunter/db
SCRIPTDIR=/usr/share/rkhunter/scripts
UPDATE_LANG="en"
LOGFILE=/var/log/rkhunter.log
USE_SYSLOG=authpriv.warning
AUTO_X_DETECT=1
ALLOW_SSH_PROT_V1=2
ENABLE_TESTS=ALL
DISABLE_TESTS=suspscan hidden_ports hidden_procs deleted_files packet_cap_apps apps
INSTALLDIR=/usr
```

---

# Contrôle de la configuration

Vérifier la cohérence :

```bash
sudo rkhunter --config-check
```

Résultat attendu :

```text
Configuration OK
```

---

# Initialisation de la base d'empreintes

Après l'installation :

```bash
sudo rkhunter --propupd
```

Cette commande enregistre l'état de référence des fichiers système.

---

# Mise à jour de la base de signatures

Mettre à jour les signatures :

```bash
sudo rkhunter --update
```

Mettre à jour les empreintes système après une mise à jour Debian :

```bash
sudo rkhunter --propupd
```

Cette opération doit être réalisée après :

* une mise à jour système importante ;
* une mise à jour OpenSSH ;
* une mise à jour systemd ;
* l'installation d'un nouveau service.

---

# Analyse manuelle

Analyse complète :

```bash
sudo rkhunter --check
```

Analyse sans interaction :

```bash
sudo rkhunter --check --skip-keypress
```

Afficher uniquement les alertes :

```bash
sudo rkhunter --check --rwo
```

---

# Automatisation quotidienne

Créer le fichier :

```bash
sudo nano /etc/cron.d/rkhunter
```

Contenu :

```cron
0 2 * * * root /usr/bin/rkhunter --update >> /var/log/rkhunter-cron.log 2>&1
15 2 * * * root /usr/bin/rkhunter --check --skip-keypress --report-warnings-only >> /var/log/rkhunter-cron.log 2>&1
```

Description :

| Heure | Action                      |
| ----- | --------------------------- |
| 02h00 | Mise à jour des signatures  |
| 02h15 | Analyse complète du système |

Vérifier le fichier :

```bash
cat /etc/cron.d/rkhunter
```

Vérifier les droits :

```bash
ls -l /etc/cron.d/rkhunter
```

Résultat attendu :

```text
-rw-r--r-- root root
```

---

# Vérification du service Cron

Contrôler le service :

```bash
systemctl status cron
```

Résultat attendu :

```text
Active: active (running)
```

---

# Consultation des journaux

Journal principal :

```bash
sudo tail -50 /var/log/rkhunter.log
```

Journal des exécutions automatiques :

```bash
sudo tail -50 /var/log/rkhunter-cron.log
```

Afficher les dernières analyses :

```bash
sudo grep "Start date" /var/log/rkhunter.log
```

---

# Alertes courantes

## Fichiers système modifiés

Après une mise à jour Debian, RKHunter peut signaler :

```text
/usr/bin/systemctl
/usr/sbin/init
/usr/sbin/sshd
/usr/lib/systemd/systemd
```

Mettre alors à jour la base :

```bash
sudo rkhunter --propupd
```

---

## Utilisateurs ajoutés

Exemples :

```text
User 'zabbix' has been added
User 'tcpdump' has been added
```

Ces alertes sont normales après l'installation des services concernés.

---

## Fichier caché détecté

Exemple :

```text
/etc/.updated
```

Vérifier son origine avant éventuel ajout à une liste blanche.

---

# Bonnes pratiques

* Exécuter `rkhunter --propupd` après chaque mise à jour système importante.
* Consulter régulièrement les journaux.
* Vérifier toute modification de fichiers critiques.
* Compléter la protection avec :

  * UFW ;
  * Fail2ban ;
  * mises à jour de sécurité automatiques ;
  * sauvegardes régulières.

---

# Récapitulatif des fichiers importants

```text
/etc/rkhunter.conf
/etc/default/rkhunter
/etc/cron.d/rkhunter
/var/log/rkhunter.log
/var/log/rkhunter-cron.log
/var/lib/rkhunter/db/rkhunter.dat
```

## Résultat attendu

Une fois configuré :

* les signatures sont mises à jour quotidiennement ;
* une analyse est exécutée chaque nuit ;
* les alertes sont consignées dans les journaux ;
* l'intégrité des fichiers système est surveillée en continu.
