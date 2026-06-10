# Fiche AIDE (Advanced Intrusion Detection Environment)

## Présentation

AIDE (Advanced Intrusion Detection Environment) est un outil de contrôle d'intégrité permettant de détecter les modifications non autorisées sur un système Linux.

AIDE crée une base de référence contenant les caractéristiques des fichiers :

* Taille
* Permissions
* Propriétaire
* Groupe
* Date de modification
* Attributs étendus
* Sommes de contrôle cryptographiques

Les contrôles ultérieurs permettent de détecter :

* Ajout de fichiers
* Suppression de fichiers
* Modification de fichiers
* Changement de permissions
* Altération potentielle suite à une compromission

---

## Installation

### Mise à jour du système

```bash
sudo apt update
```

### Installation

```bash
sudo apt install aide
```

### Vérification de l'installation

```bash
which aide
```

Résultat attendu :

```text
/usr/bin/aide
```

Version :

```bash
aide --version
```

---

## Initialisation de la base

### Création de la base d'intégrité

```bash
sudo aideinit
```

Une nouvelle base est générée :

```text
/var/lib/aide/aide.db.new
```

### Activation de la base

```bash
sudo cp /var/lib/aide/aide.db.new /var/lib/aide/aide.db
```

### Vérification

```bash
ls -lh /var/lib/aide/
```

Exemple :

```text
aide.db
aide.db.new
```

---

## Configuration

### Fichier principal

```text
/etc/aide/aide.conf
```

### Répertoire des règles

```text
/etc/aide/aide.conf.d/
```

### Paramètres supplémentaires

```text
/etc/aide/aide.settings.d/
```

---

## Vérification de l'intégrité

### Contrôle complet

```bash
sudo aide --config=/etc/aide/aide.conf --check
```

---

### Recherche d'un fichier particulier

```bash
sudo aide --config=/etc/aide/aide.conf --check | grep g_ether.conf
```

Exemple :

```text
Changed entries:
f > ... : /usr/lib/modprobe.d/g_ether.conf
```

---

### Vérifier plusieurs fichiers

```bash
sudo aide --config=/etc/aide/aide.conf --check | grep -E "g_ether.conf|mirrors.dat"
```

---

## Mise à jour de la base

Après une modification volontaire du système :

```bash
sudo aide --config=/etc/aide/aide.conf --update
```

Une nouvelle base est créée :

```text
/var/lib/aide/aide.db.new
```

Validation :

```bash
sudo cp /var/lib/aide/aide.db.new /var/lib/aide/aide.db
```

---

## Exécution automatique sur Raspberry

### Timer systemd

Vérification :

```bash
systemctl status dailyaidecheck.timer
```

Résultat attendu :

```text
Active: active (waiting)
```

---

### Afficher les timers

```bash
systemctl list-timers | grep aide
```

```bash
# /usr/lib/systemd/system/dailyaidecheck.timer
[Unit]
Description=Daily AIDE check

[Timer]
OnCalendar=*-*-* 01:50:00
RandomizedDelaySec=2h
Persistent=true

[Install]
WantedBy=timers.target
```



---

### Vérifier les exécutions précédentes

```bash
journalctl -u dailyaidecheck.service
```

---

### Exécuter immédiatement un contrôle

```bash
sudo /etc/cron.daily/dailyaidecheck
```

---

## Fichiers importants

### Configuration

```text
/etc/aide/aide.conf
```

### Règles

```text
/etc/aide/aide.conf.d/
```

### Base d'intégrité

```text
/var/lib/aide/aide.db
```

### Nouvelle base

```text
/var/lib/aide/aide.db.new
```

### Contrôle quotidien

```text
/etc/cron.daily/dailyaidecheck
```

### Timer systemd

```text
/usr/lib/systemd/system/dailyaidecheck.timer
```

---

## Utilisation en cybersécurité

AIDE permet :

* La détection d'altération de fichiers système.
* La détection de rootkits persistants.
* Le contrôle d'intégrité après un incident.
* Le suivi des modifications critiques.
* La vérification de conformité d'un serveur.

Il est souvent utilisé conjointement avec :

* `rkhunter`
* `debsums`
* `auditd`
* `Lynis`

pour renforcer la surveillance de l'intégrité d'un système Linux.

---

## Récapitulatif

```bash
# Installation
sudo apt install aide

# Initialisation
sudo aideinit
sudo cp /var/lib/aide/aide.db.new /var/lib/aide/aide.db

# Contrôle
sudo aide --config=/etc/aide/aide.conf --check

# Mise à jour de la base
sudo aide --config=/etc/aide/aide.conf --update
sudo cp /var/lib/aide/aide.db.new /var/lib/aide/aide.db

# Vérification du timer
systemctl status dailyaidecheck.timer

# Historique
journalctl -u dailyaidecheck.service
```
