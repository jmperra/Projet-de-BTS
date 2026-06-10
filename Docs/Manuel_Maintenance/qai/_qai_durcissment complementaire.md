# Fiche durcissement complémentaire du système

## Présentation

Cette fiche présente plusieurs mécanismes de sécurité complémentaires mis en œuvre sur le serveur QAI afin de réduire la surface d'attaque du système et renforcer la détection d'incidents.

Ces éléments ne sont pas couverts dans les autres fiches de durcissement du projet.

---

# Suppression des services inutiles

## Objectif

Réduire le nombre de services actifs et supprimer les composants non utilisés.

---

## Suppression d'Exim4

Exim4 est un serveur de messagerie installé par défaut sur certaines distributions Debian.

Le projet QAI n'utilisant aucun serveur SMTP local, ce composant est supprimé.

### Désinstallation

```bash
sudo apt purge -y 'exim4*'
sudo apt autoremove --purge -y
```

### Vérification

```bash
dpkg -l | grep exim4
```

Aucun paquet Exim4 ne doit être présent.

---

## Suppression d'Avahi

Avahi implémente le protocole mDNS permettant la découverte automatique des équipements sur le réseau local.

Cette fonctionnalité n'est pas utilisée dans le projet QAI.

### Désactivation

```bash
sudo systemctl disable --now avahi-daemon
```

### Désinstallation

```bash
sudo apt purge -y avahi-daemon
sudo apt autoremove --purge -y
```

### Vérification

```bash
systemctl status avahi-daemon
```

---

# Désactivation de protocoles réseau rarement utilisés

## Objectif

Empêcher le chargement de protocoles réseau inutilisés afin de réduire la surface d'attaque du noyau Linux.

---

## Configuration

Créer le fichier :

```bash
sudo nano /etc/modprobe.d/disable-rare-net-protocols.conf
```

Ajouter :

```text
install dccp /bin/false
install sctp /bin/false
install rds /bin/false
install tipc /bin/false
```

---

## Vérification

```bash
modprobe dccp
```

Le chargement doit être refusé.

---

## Fichier important

```text
/etc/modprobe.d/disable-rare-net-protocols.conf
```

---

# Mise en place d'AppArmor

## Objectif

Limiter les actions autorisées des applications grâce à un mécanisme de contrôle d'accès obligatoire.

---

## Installation

```bash
sudo apt install -y apparmor apparmor-utils
```

---

## Activation

```bash
sudo systemctl enable apparmor
sudo systemctl start apparmor
```

---

## Vérification

```bash
sudo aa-status
```

---

## Fichiers importants

```text
/etc/apparmor/
/etc/apparmor.d/
```

---

# Mise en place d'AIDE

## Objectif

Détecter les modifications non autorisées des fichiers du système.

---

## Installation

```bash
sudo apt install -y aide
```

---

## Initialisation

```bash
sudo aideinit
sudo cp /var/lib/aide/aide.db.new /var/lib/aide/aide.db
```

---

## Contrôle d'intégrité

```bash
sudo aide --check
```

---

## Fichiers importants

```text
/etc/aide/
/var/lib/aide/
```

---

# Outils complémentaires de surveillance

## Objectif

Ajouter des mécanismes de détection et de contrôle supplémentaires.

---

## Installation

```bash
sudo apt install -y \
rkhunter \
debsums \
needrestart \
apt-listchanges \
apt-listbugs \
sysstat
```

---

## RKHunter

Permet la détection de rootkits connus.

### Initialisation

```bash
sudo rkhunter --update
sudo rkhunter --propupd
```

### Analyse

```bash
sudo rkhunter --check
```

---

## Debsums

Permet de vérifier l'intégrité des fichiers installés par les paquets Debian.

### Vérification

```bash
sudo debsums -s
```

---

## Needrestart

Identifie les services nécessitant un redémarrage après une mise à jour.

### Exécution

```bash
sudo needrestart
```

---

## Apt-listchanges

Affiche les changements importants avant l'installation des mises à jour.

---

## Apt-listbugs

Signale les bogues critiques connus avant installation.

---

## Sysstat

Collecte des statistiques système permettant le suivi des performances.

### Activation

```bash
sudo systemctl enable sysstat
sudo systemctl start sysstat
```

---

# Fichiers importants

```text
/etc/modprobe.d/disable-rare-net-protocols.conf
/etc/apparmor/
/etc/apparmor.d/
/etc/aide/
/var/lib/aide/
```

---

# À retenir

* Exim4 et Avahi sont supprimés car inutiles dans l'architecture QAI.
* Les protocoles réseau rarement utilisés sont désactivés.
* AppArmor ajoute une couche de confinement des applications.
* AIDE permet la surveillance de l'intégrité du système.
* RKHunter détecte les rootkits connus.
* Debsums vérifie l'intégrité des paquets Debian.
* Needrestart identifie les services nécessitant un redémarrage.
* Sysstat permet la collecte de statistiques système.
