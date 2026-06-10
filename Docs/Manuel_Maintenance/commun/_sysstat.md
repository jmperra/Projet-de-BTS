# Fiche sysstat

## Présentation

`sysstat` est une suite d'outils permettant de surveiller et d'analyser les performances d'un système Linux. Elle collecte des statistiques sur l'utilisation du processeur, de la mémoire, des disques, du réseau et des processus.

Les données sont enregistrées périodiquement et peuvent être consultées en temps réel ou analysées a posteriori.

Principaux outils inclus :

| Outil | Fonction |
|---------|----------|
| `sar` | Consultation des statistiques système |
| `iostat` | Surveillance des entrées/sorties disque |
| `mpstat` | Statistiques des processeurs |
| `pidstat` | Statistiques des processus |
| `sadf` | Export des données collectées |
| `sadc` | Collecte des données |

---

## Installation

### Mise à jour du système

```bash
sudo apt update
```

### Installation de sysstat

```bash
sudo apt install sysstat
```

### Vérification de l'installation

```bash
sar -V
```

Exemple :

```text
sysstat version 12.6.1
(C) Sebastien Godard
```

---

## Activation de la collecte

Vérifier l'état du service :

```bash
systemctl status sysstat
```

Activer le service :

```bash
sudo systemctl enable --now sysstat
```

Vérifier qu'il est actif :

```bash
systemctl is-active sysstat
```

Résultat attendu :

```text
active
```

---

## Consultation des statistiques

### Charge CPU en temps réel

```bash
sar 1 10
```

Affiche les statistiques CPU toutes les secondes pendant 10 secondes.

---

### Utilisation mémoire

```bash
sar -r
```

---

### Activité des disques

```bash
sar -d
```

---

### Activité réseau

```bash
sar -n DEV
```

---

### Charge système

```bash
sar -q
```

Affiche :

- Load Average.
- Nombre de processus.
- Files d'attente CPU.

---

## Utilisation de iostat

### Statistiques CPU et disque

```bash
iostat
```

---

### Actualisation toutes les 2 secondes

```bash
iostat 2
```

---

### Affichage détaillé

```bash
iostat -x
```

Informations supplémentaires :

- Temps d'attente.
- Débit disque.
- Saturation des périphériques.

---

## Utilisation de mpstat

### Statistiques globales CPU

```bash
mpstat
```

---

### Statistiques par cœur

```bash
mpstat -P ALL
```

---

### Actualisation toutes les secondes

```bash
mpstat 1
```

---

## Utilisation de pidstat

### Surveillance des processus

```bash
pidstat
```

---

### Utilisation CPU par processus

```bash
pidstat -u
```

---

### Utilisation mémoire

```bash
pidstat -r
```

---

### Entrées/sorties disque

```bash
pidstat -d
```

---

## Consultation des données historiques

Les données sont stockées dans :

```text
/var/log/sysstat/
```

Exemple :

```text
/var/log/sysstat/sa01
/var/log/sysstat/sa02
/var/log/sysstat/sa03
```

Chaque fichier correspond à une journée.

---

### Afficher les statistiques d'hier

```bash
sar -f /var/log/sysstat/sa$(date -d yesterday +%d)
```

---

### Afficher les statistiques d'un jour précis

```bash
sar -f /var/log/sysstat/sa15
```

---

## Export des données

### Format CSV

```bash
sadf -d /var/log/sysstat/sa15 -- -A
```

---

### Format JSON

```bash
sadf -j /var/log/sysstat/sa15 -- -A
```

---

### Format XML

```bash
sadf -x /var/log/sysstat/sa15 -- -A
```

---

## Fichiers importants

### Configuration principale

```text
/etc/default/sysstat
```

---

### Service systemd

```text
/lib/systemd/system/sysstat.service
```

---

### Données collectées

```text
/var/log/sysstat/
```

---

### Documentation

```text
/usr/share/doc/sysstat/
```

---

## Analyse des performances

### Utilisation CPU élevée

```bash
sar -u
```

Surveiller :

```text
%user
%system
%iowait
```

Un taux élevé de `%iowait` peut indiquer un problème disque.

---

### Saturation mémoire

```bash
sar -r
```

Surveiller :

```text
kbmemfree
kbmemused
%memused
```

---

### Saturation disque

```bash
iostat -x
```

Surveiller :

```text
%util
await
svctm
```

Un `%util` proche de 100 % indique un disque fortement sollicité.

---

## Récapitulatif

### Installation

```bash
sudo apt update
sudo apt install sysstat
sudo systemctl enable --now sysstat
```

### Commandes essentielles

```bash
# CPU
sar -u

# Mémoire
sar -r

# Disques
sar -d

# Réseau
sar -n DEV

# Charge système
sar -q

# Disques détaillés
iostat -x

# CPU par cœur
mpstat -P ALL

# Processus
pidstat

# Données historiques
sar -f /var/log/sysstat/sa15
```

### Fichiers importants

```text
/etc/default/sysstat
/var/log/sysstat/
/usr/share/doc/sysstat/
/lib/systemd/system/sysstat.service
```

---

## Utilisation en cybersécurité

`sysstat` est particulièrement utile pour :

- Détecter des activités anormales.
- Identifier des pics de charge suspects.
- Surveiller les ressources lors d'une attaque.
- Analyser un incident de sécurité.
- Réaliser des audits de performance et de disponibilité.

C'est un outil indispensable pour la supervision, le diagnostic et l'analyse forensique des systèmes Linux.