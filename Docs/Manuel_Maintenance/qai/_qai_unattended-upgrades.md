# Fiche Mise à jour automatique de sécurité avec unattended-upgrades

## Introduction

Lorsqu'un serveur est connecté à un réseau ou à Internet, il est important d'appliquer rapidement les correctifs de sécurité publiés par les éditeurs de logiciels. Sous Debian, le paquet **unattended-upgrades** permet d'automatiser l'installation de ces mises à jour afin de réduire les risques liés aux vulnérabilités connues.

Cette solution effectue régulièrement une vérification des dépôts APT et installe automatiquement les mises à jour autorisées sans intervention de l'administrateur.

---

# 1. Installation du service

## Installation du paquet

La fonctionnalité est fournie par le paquet `unattended-upgrades`.

```bash
apt update
apt install unattended-upgrades -y
```

## Activation des mises à jour automatiques

L'assistant Debian permet d'activer automatiquement le service :

```bash
dpkg-reconfigure unattended-upgrades
```

Une fenêtre de configuration apparaît et propose d'activer les mises à jour automatiques.

---

# 2. Configuration

## Configuration principale

Le fichier principal est :

```text
/etc/apt/apt.conf.d/50unattended-upgrades
```

Dans notre configuration, seules les mises à jour de sécurité Debian sont autorisées :

```text
Unattended-Upgrade::Origins-Pattern {
    "origin=Debian,codename=${distro_codename},label=Debian-Security";
    "origin=Debian,codename=${distro_codename}-security,label=Debian-Security";
};
```

Cette configuration limite les mises à jour automatiques aux correctifs de sécurité afin de réduire les risques de dysfonctionnement liés à des mises à jour majeures.

---

## Planification automatique

Le fonctionnement automatique est défini dans :

```text
/etc/apt/apt.conf.d/20auto-upgrades
```

Configuration observée :

```text
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
APT::Periodic::AutocleanInterval "7";
```

### Signification des paramètres

| Paramètre | Description |
|------------|------------|
| Update-Package-Lists | Mise à jour quotidienne de la liste des paquets |
| Unattended-Upgrade | Installation automatique des mises à jour |
| AutocleanInterval | Nettoyage automatique du cache APT tous les 7 jours |

---

# 3. Fonctionnement

Le service est exécuté automatiquement par le système.

Son rôle est de :

1. Mettre à jour la liste des paquets disponibles.
2. Rechercher les correctifs de sécurité.
3. Télécharger les paquets concernés.
4. Installer les mises à jour sans intervention humaine.
5. Journaliser les opérations réalisées.

Ce mécanisme permet de maintenir le système à jour même en l'absence d'un administrateur.

---

# 4. Vérification du fonctionnement

## Vérification du service

```bash
systemctl status unattended-upgrades
```

Résultat obtenu :

```text
● unattended-upgrades.service - Unattended Upgrades Shutdown
     Loaded: loaded
     Active: active (running)
```

### Analyse

- Le service est chargé par systemd.
- Il est activé au démarrage.
- Son état est **active (running)**.
- Les mises à jour automatiques sont donc opérationnelles.

---

## Vérification des journaux

Les actions réalisées sont enregistrées dans :

```text
/var/log/unattended-upgrades/unattended-upgrades.log
```

Consultation :

```bash
tail -50 /var/log/unattended-upgrades/unattended-upgrades.log
```

Exemple observé :

```text
Packages that will be upgraded:
libssl-dev
libssl3t64
openssl
openssl-provider-legacy

All upgrades installed
```

### Analyse

Le service a détecté puis installé automatiquement plusieurs correctifs de sécurité concernant OpenSSL.

Le message :

```text
All upgrades installed
```

confirme que l'opération s'est déroulée correctement.

---

## Test en mode simulation

Il est possible de tester la configuration sans installer de paquets :

```bash
unattended-upgrade --dry-run --debug
```

Résultat observé :

```text
No packages found that can be upgraded unattended
```

### Analyse

Cette commande vérifie :

- la configuration du service ;
- les dépôts autorisés ;
- les mises à jour disponibles.

Aucune mise à jour de sécurité n'était disponible au moment du test car les correctifs avaient déjà été installés.

---

# 5. Intérêt pour la sécurité

L'utilisation d'**unattended-upgrades** permet :

- d'appliquer rapidement les correctifs de sécurité ;
- de réduire les risques d'exploitation de vulnérabilités connues ;
- de limiter les oublis de mise à jour ;
- d'améliorer le maintien en condition de sécurité du serveur.

Cette mesure constitue un élément important du durcissement d'un système Linux.

---

# Récapitulatif

## Fichiers importants

```text
/etc/apt/apt.conf.d/50unattended-upgrades
/etc/apt/apt.conf.d/20auto-upgrades
/var/log/unattended-upgrades/unattended-upgrades.log
```

## Commandes utiles

Installation :

```bash
apt install unattended-upgrades -y
```

Activation :

```bash
dpkg-reconfigure unattended-upgrades
```

Vérification du service :

```bash
systemctl status unattended-upgrades
```

Consultation des journaux :

```bash
tail -f /var/log/unattended-upgrades/unattended-upgrades.log
```

Test de fonctionnement :

```bash
unattended-upgrade --dry-run --debug
```

## Conclusion

Le service **unattended-upgrades** a été installé et configuré afin d'automatiser l'application des correctifs de sécurité Debian. Les vérifications réalisées montrent que le service est actif et que les mises à jour de sécurité sont correctement téléchargées et installées automatiquement. Cette configuration améliore la sécurité du serveur tout en réduisant les opérations de maintenance manuelles.