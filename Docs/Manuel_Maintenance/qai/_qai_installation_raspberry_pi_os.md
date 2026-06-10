# Fiche installation de Raspberry Pi OS (Debian 13)

## Présentation

Cette fiche décrit l'installation du système d'exploitation Raspberry Pi OS basé sur Debian 13 sur un Raspberry Pi utilisé dans le projet QAI.

L'objectif est d'obtenir un système minimal, stable et prêt à recevoir les services de mesure et de supervision.

---

# Matériel nécessaire

## Équipements

* Raspberry Pi 4 ou Raspberry Pi 5 ;
* alimentation officielle Raspberry Pi ;
* carte microSD de 32 Go minimum ;
* ordinateur de préparation ;
* connexion réseau Ethernet ou Wi-Fi.

---

# Téléchargement de Raspberry Pi Imager

## Téléchargement

Télécharger Raspberry Pi Imager :

https://www.raspberrypi.com/software/

Installer l'application sur le poste de préparation.

---

# Préparation de la carte microSD

## Sélection du système

Lancer Raspberry Pi Imager.

Sélectionner :

```text
Raspberry Pi OS Lite (64-bit)
Debian GNU/Linux 13 (Trixie)
```

La version Lite est privilégiée car le projet QAI ne nécessite pas d'interface graphique.

---

## Sélection du stockage

Choisir la carte microSD destinée au Raspberry Pi.

---

## Paramètres avancés

Avant l'écriture, ouvrir les options avancées :

```text
CTRL + SHIFT + X
```

Configurer :

### Nom d'hôte

```text
qai
```

### Utilisateur

```text
Utilisateur : adminqai
Mot de passe : ********
```

### Configuration SSH

Cocher :

```text
Enable SSH
```

Choisir :

```text
Allow public-key authentication only
```

ou

```text
Use password authentication
```

selon la phase de déploiement.

### Fuseau horaire

```text
Europe/Paris
```

### Clavier

```text
fr
```

### Réseau Wi-Fi

Si nécessaire :

```text
SSID : reseau_wifi
Mot de passe : ********
Pays : FR
```

---

## Écriture de la carte

Cliquer sur :

```text
WRITE
```

Attendre la fin de l'écriture.

---

# Premier démarrage

## Insertion de la carte

Insérer la carte microSD dans le Raspberry Pi.

Brancher :

* alimentation ;
* réseau Ethernet si disponible.

Attendre le démarrage complet.

---

## Vérification de l'adresse IP

Depuis un autre poste :

```bash
ping qai.local
```

ou

```bash
ping qai
```

Selon la configuration réseau.

---

# Première connexion SSH

## Connexion

```bash
ssh adminqai@qai
```

ou

```bash
ssh adminqai@adresse_ip
```

---

## Vérification de la version du système

```bash
cat /etc/os-release
```

Résultat attendu :

```text
PRETTY_NAME="Debian GNU/Linux 13 (trixie)"
```

---

# Mise à jour du système

## Actualisation des dépôts

```bash
sudo apt update
```

---

## Mise à niveau

```bash
sudo apt full-upgrade -y
```

---

## Nettoyage

```bash
sudo apt autoremove -y
sudo apt autoclean
```

---

# Vérification du matériel

## Version du noyau

```bash
uname -a
```

---

## Informations processeur

```bash
lscpu
```

---

## Mémoire

```bash
free -h
```

---

## Stockage

```bash
lsblk
```

---

# Installation des outils de base

## Paquets recommandés

```bash
sudo apt install -y \
sudo \
curl \
wget \
vim \
git \
net-tools \
dnsutils \
openssh-server \
htop \
python3 \
python3-pip \
python3-venv
```

---

# Vérification réseau

## Interfaces réseau

```bash
ip address
```

---

## Passerelle

```bash
ip route
```

---

## Résolution DNS

```bash
nslookup debian.org
```

---

# Vérification SSH

## État du service

```bash
sudo systemctl status ssh
```

---

## Activation automatique

```bash
sudo systemctl enable ssh
```

---

# Vérifications finales

Contrôler :

```bash
hostnamectl
```

```bash
ip address
```

```bash
systemctl status ssh
```

```bash
df -h
```

```bash
free -h
```

---

# Fichiers importants

```text
/etc/os-release
/etc/hostname
/etc/hosts
/etc/ssh/sshd_config
/etc/ssh/
/etc/network/
/etc/resolv.conf
```

---

# Étapes suivantes

Une fois Raspberry Pi OS installé :

1. Configurer le nom d'hôte du boîtier QAI ;
2. Configurer le réseau ;
3. Configurer NTP ;
4. Mettre en place le durcissement du système ;
5. Installer Python et les dépendances du projet ;
6. Déployer les scripts QAI ;
7. Configurer les services systemd.

Voir les fiches :

* Configuration du nom d'hôte QAI ;
* Configuration réseau ;
* Configuration NTP ;
* Configuration SSH ;
* Configuration UFW ;
* Configuration Fail2Ban ;
* Configuration Python ;
* Durcissement complémentaire.
