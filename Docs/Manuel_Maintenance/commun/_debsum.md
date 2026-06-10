# Fiche debsums

## Présentation

`debsums` est un outil permettant de vérifier l'intégrité des fichiers installés par les paquets Debian. Il compare les sommes de contrôle (MD5) des fichiers présents sur le système avec celles enregistrées dans les paquets installés.

Cette vérification permet de détecter :

- Les fichiers modifiés.
- Les fichiers corrompus.
- Les fichiers supprimés.
- D'éventuelles altérations suite à une compromission.

---

## Installation

### Mise à jour du système

```bash
sudo apt update
```

### Installation de debsums

```bash
sudo apt install debsums
```

### Vérification de l'installation

```bash
debsums --version
```

Exemple de résultat :

```text
debsums version 3.0.2
```

---

## Vérification de l'intégrité du système

### Vérifier tous les paquets

```bash
sudo debsums
```

Cette commande contrôle l'ensemble des fichiers des paquets installés.

---

### Afficher uniquement les erreurs

```bash
sudo debsums -s
```

| Option | Description |
|----------|-------------|
| `-s` | Affiche uniquement les fichiers modifiés ou manquants |

Exemple :

```text
debsums: changed file /usr/bin/exemple
```

---

### Vérifier un paquet spécifique

```bash
debsums openssh-server
```

ou

```bash
sudo debsums apache2
```

---

### Rechercher les fichiers manquants

```bash
sudo debsums -m
```

Exemple :

```text
missing file /usr/bin/exemple
```

---

### Vérifier uniquement les fichiers de configuration

```bash
sudo debsums -ec
```

| Option | Description |
|----------|-------------|
| `-e` | Affiche les fichiers modifiés |
| `-c` | Limite la vérification aux fichiers de configuration |

---

## Analyse des résultats

### Aucun résultat

```bash
sudo debsums -s
```

Si aucune ligne n'est affichée :

```text
[aucune sortie]
```

Tous les fichiers vérifiés sont conformes aux sommes de contrôle enregistrées.

---

### Fichier modifié

```text
debsums: changed file /usr/bin/ssh
```

Le fichier a été modifié depuis son installation.

Causes possibles :

- Mise à jour incomplète.
- Modification manuelle.
- Corruption.
- Compromission du système.

---

### Fichier manquant

```text
debsums: missing file /usr/bin/programme
```

Le fichier n'existe plus alors qu'il devrait être présent.

---

## Réinstallation d'un paquet compromis

Identifier le paquet concerné :

```bash
dpkg -S /usr/bin/ssh
```

Réinstaller le paquet :

```bash
sudo apt install --reinstall openssh-client
```

Vérifier à nouveau :

```bash
sudo debsums openssh-client
```

---

## Fichiers importants

### Exécutable

```text
/usr/bin/debsums
```

### Documentation

```text
/usr/share/doc/debsums/
```

### Base de données des paquets

```text
/var/lib/dpkg/
```

### Page de manuel

```bash
man debsums
```

---

## Récapitulatif

### Commandes essentielles

```bash
# Installation
sudo apt install debsums

# Vérification complète
sudo debsums

# Afficher uniquement les erreurs
sudo debsums -s

# Vérifier un paquet
debsums openssh-server

# Rechercher les fichiers manquants
sudo debsums -m

# Vérifier les fichiers de configuration
sudo debsums -ec
```

### Fichiers importants

```text
y/usr/share/doc/debsums//usr/share/doc/debsums/
/var/lib/dpkg/
```

---

## Utilisation en cybersécurité

`debsums` est couramment utilisé lors :

- d'audits de sécurité ;
- d'analyses post-compromission ;
- de contrôles d'intégrité système ;
- de vérifications après mise à jour ou incident.

Il constitue un outil simple et efficace pour détecter des modifications non autorisées sur les fichiers installés par les paquets Debian.