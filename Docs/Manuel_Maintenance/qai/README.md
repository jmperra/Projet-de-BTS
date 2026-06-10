# Boîtier QAI - Documentation de configuration

## Présentation

Ce dossier regroupe l'ensemble des procédures d'installation, de configuration, de sécurisation et de maintenance appliquées aux boîtiers **QAI (Qualité de l'Air Intérieur)** basés sur Raspberry Pi.

Les boîtiers QAI assurent la mesure de la qualité de l'air intérieur et transmettent les données vers l'infrastructure de supervision du projet à l'aide du protocole MQTT sécurisé.

Cette documentation constitue la référence technique utilisée pour le déploiement, la reconstruction et la maintenance des boîtiers.

---

# Architecture fonctionnelle

Chaque boîtier QAI assure les fonctions suivantes :

* acquisition des mesures de qualité de l'air ;
* connexion au réseau Wi-Fi de l'infrastructure ;
* synchronisation de l'heure système ;
* communication MQTT sécurisée ;
* supervision distante ;
* journalisation des événements ;
* protection contre les attaques courantes ;
* démarrage automatique des services métier.

---
## Déploiement d'un nouveau boîtier

### Méthode recommandée

Pour déployer un nouveau boîtier QAI, il est recommandé de cloner une carte SD de référence déjà validée.

Le clonage permet de conserver :

* le système d'exploitation ;
* les services QAI ;
* les dépendances Python ;
* les certificats TLS ;
* les paramètres MQTT ;
* les outils de supervision ;
* les paramètres de sécurité.

Après clonage, seules les opérations suivantes sont nécessaires :

1. Vérifier la configuration réseau.
2. Vérifier la configuration MQTT.
3. Vérifier la remontée des mesures.
4. Vérifier l'enregistrement dans les outils de supervision.

Une réinstallation complète n'est généralement utilisée que pour la création de l'image maître ou lors d'une reconstruction complète du système.

# Documentation disponible

## Installation du système

### Installation de Raspberry Pi OS

Documentation décrivant l'installation du système d'exploitation utilisé sur les boîtiers QAI.

➡️ [_qai_installation_raspberry_pi_os.md](_qai_installation_raspberry_pi_os.md)

---

## Configuration réseau

### Configuration réseau

Paramétrage des interfaces réseau, du Wi-Fi et de la connectivité vers l'infrastructure.

➡️ [_qai_reseau.md](_qai_reseau.md)

### Synchronisation horaire

Configuration du service NTP utilisé pour maintenir une heure système fiable.

➡️ [_qai_ntp.md](_qai_ntp.md)

---

## Sécurisation du système

### Serveur SSH

Installation, configuration et durcissement du serveur SSH.

➡️ [_qai_sshd.md](_qai_sshd.md)

### Protection Fail2Ban

Mise en place de la détection et du blocage des tentatives d'intrusion.

➡️ [_qai_fail2ban.md](_qai_fail2ban.md)

### Pare-feu UFW

Configuration du filtrage réseau local.

➡️ [_qai_ufw.md](_qai_ufw.md)

### Durcissement du noyau Linux

Configuration des paramètres de sécurité du noyau via sysctl.

➡️ [_qai_sysctl.md](_qai_sysctl.md)

---

## Services applicatifs

### Configuration MQTT

Installation et paramétrage du client MQTT utilisé par le boîtier.

➡️ [_qai_mosquito.md](_qai_mosquito.md)

### Environnement Python

Installation des dépendances Python nécessaires au fonctionnement du logiciel QAI.

➡️ [_qai_python.md](_qai_python.md)

### Service de gestion du nom d'hôte

Configuration du service systemd permettant la gestion automatique du hostname.

➡️ [_qai_qai-hostname.service.md](_qai_qai-hostname.service.md)

---

# Ordre recommandé de déploiement

Pour reconstruire complètement un boîtier QAI, les fiches doivent être appliquées dans l'ordre suivant :

1. [_qai_installation_raspberry_pi_os.md](_qai_installation_raspberry_pi_os.md)
2. [_qai_reseau.md](_qai_reseau.md)
3. [_qai_ntp.md](_qai_ntp.md)
4. [_qai_python.md](_qai_python.md)
5. [_qai_mosquito.md](_qai_mosquito.md)
6. [_qai_qai-hostname.service.md](_qai_qai-hostname.service.md)
7. [_qai_sshd.md](_qai_sshd.md)
8. [_qai_ufw.md](_qai_ufw.md)
9. [_qai_fail2ban.md](_qai_fail2ban.md)
10. [_qai_sysctl.md](_qai_sysctl.md)

---



# Objectifs de sécurité

Les configurations décrites dans ce dossier permettent :

* le durcissement du système Linux ;
* la sécurisation des accès distants ;
* le filtrage des communications réseau ;
* la limitation des attaques par force brute ;
* la protection des services applicatifs ;
* la supervision continue du boîtier ;
* la fiabilité des communications MQTT ;
* le maintien d'une heure système cohérente.

---

# Organisation du dossier

```text
qai/
├── README.md
├── _qai_installation_raspberry_pi_os.md
├── _qai_reseau.md
├── _qai_ntp.md
├── _qai_python.md
├── _qai_mosquito.md
├── _qai_qai-hostname.service.md
├── _qai_sshd.md
├── _qai_ufw.md
├── _qai_fail2ban.md
└── _qai_sysctl.md
```

---

# Fiches de référence rapide

| Domaine      | Documentation                                                                |
| ------------ | ---------------------------------------------------------------------------- |
| Installation | [_qai_installation_raspberry_pi_os.md](_qai_installation_raspberry_pi_os.md) |
| Réseau       | [_qai_reseau.md](_qai_reseau.md)                                             |
| NTP          | [_qai_ntp.md](_qai_ntp.md)                                                   |
| Python       | [_qai_python.md](_qai_python.md)                                             |
| MQTT         | [_qai_mosquito.md](_qai_mosquito.md)                                         |
| Hostname     | [_qai_qai-hostname.service.md](_qai_qai-hostname.service.md)                 |
| SSH          | [_qai_sshd.md](_qai_sshd.md)                                                 |
| UFW          | [_qai_ufw.md](_qai_ufw.md)                                                   |
| Fail2Ban     | [_qai_fail2ban.md](_qai_fail2ban.md)                                         |
| Sysctl       | [_qai_sysctl.md](_qai_sysctl.md)                                             |

---

# Remarque

Les mots de passe, certificats, clés privées, identifiants MQTT et autres informations sensibles ne doivent jamais être intégrés dans la documentation générée par Doxygen.

Les exemples de configuration présents dans les fiches doivent être anonymisés avant diffusion afin de préserver la sécurité de l'infrastructure du projet QAI.
