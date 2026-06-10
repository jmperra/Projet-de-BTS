# Mesures de cybersécurité mises en œuvre dans l'infrastructure QAI

## 1. Objectif

Le système de mesure de la qualité de l'air intérieur (QAI) repose sur plusieurs équipements interconnectés :

* Boîtiers QAI Raspberry Pi
* Serveur de supervision (VMMonitoring)
* Serveur de réplication (VMReplication)
* Serveur de services (VMHome)
* Infrastructure réseau Proxmox (opti2)

Afin de garantir la confidentialité, l'intégrité et la disponibilité des données, plusieurs mécanismes de cybersécurité ont été mis en place à tous les niveaux de l'infrastructure.

---

# 2. Sécurisation des systèmes d'exploitation

## 2.1 Mise à jour automatique

Les systèmes Debian et Raspberry Pi OS sont configurés pour :

* installer automatiquement les mises à jour de sécurité ;
* corriger rapidement les vulnérabilités connues ;
* limiter les risques d'exploitation de failles logicielles.

### Composants utilisés

* unattended-upgrades
* apt
* dépôts officiels Debian

---

## 2.2 Politique de mots de passe

Une politique de sécurité des mots de passe est appliquée afin de :

* imposer une longueur minimale ;
* renforcer la complexité ;
* limiter l'utilisation de mots de passe faibles ;
* réduire les risques d'attaques par force brute.

### Composants utilisés

* PAM
* libpam-pwquality

---

## 2.3 Réduction de la surface d'attaque

Les services inutiles sont désactivés afin de :

* limiter les ports ouverts ;
* réduire les vecteurs d'attaque ;
* diminuer les privilèges accordés aux utilisateurs.

---

# 3. Sécurisation des accès distants

## 3.1 Protection SSH

Les accès d'administration sont réalisés via SSH sécurisé.

### Mesures appliquées

* désactivation de l'accès direct root ;
* authentification par clé publique ;
* restriction des utilisateurs autorisés ;
* limitation des tentatives de connexion.

### Bénéfices

* protection contre les attaques par dictionnaire ;
* meilleure traçabilité des connexions ;
* réduction des risques de compromission.

---

## 3.2 Tunnel SSH inverse

Des tunnels SSH inverses sont utilisés entre certains serveurs afin de :

* permettre l'administration à distance ;
* éviter l'ouverture de ports supplémentaires ;
* limiter l'exposition directe des équipements.

---

# 4. Protection réseau

## 4.1 Pare-feu UFW

Chaque machine dispose d'un pare-feu configuré selon le principe du moindre privilège.

### Fonctionnement

* blocage par défaut des connexions non autorisées ;
* ouverture uniquement des ports nécessaires ;
* filtrage des flux entrants et sortants.

### Avantages

* réduction de la surface d'attaque ;
* limitation des mouvements latéraux ;
* contrôle des communications réseau.

---

## 4.2 Segmentation logique

Les différents rôles de l'infrastructure sont répartis sur plusieurs machines :

* QAI
* VMMonitoring
* VMReplication
* VMHome
* opti2

Cette séparation permet :

* d'isoler les services ;
* de limiter l'impact d'une compromission ;
* de simplifier l'administration de la sécurité.

---

## 4.3 Durcissement réseau

Des paramètres noyau sont appliqués via sysctl afin de :

* bloquer certaines attaques réseau ;
* limiter les risques d'usurpation IP ;
* améliorer la résistance aux scans et aux attaques de déni de service.

---

# 5. Sécurisation des communications

## 5.1 Chiffrement MQTT

Les communications entre les boîtiers QAI et le serveur utilisent :

* MQTT ;
* TLS.

### Objectifs

* assurer la confidentialité des données ;
* garantir l'intégrité des messages ;
* authentifier les équipements.

---

## 5.2 Réplication MariaDB sécurisée

La réplication des bases de données est protégée par :

* TLS ;
* authentification dédiée ;
* comptes à privilèges limités.

### Bénéfices

* protection contre l'interception ;
* prévention des modifications malveillantes ;
* sécurisation des échanges inter-serveurs.

---

## 5.3 Reverse Proxy HTTPS

Les interfaces web sont publiées via HTTPS.

### Protections apportées

* chiffrement des sessions ;
* protection des identifiants ;
* intégrité des données échangées.

---

## 5.4 VPN IPsec

Les échanges entre certains équipements sont protégés par un tunnel VPN IPsec.

### Avantages

* chiffrement des communications ;
* authentification des extrémités ;
* protection contre l'écoute réseau.

---

# 6. Contrôle des accès applicatifs

## 6.1 Gestion des comptes

Les applications utilisent :

* des comptes dédiés ;
* une séparation des rôles ;
* des privilèges limités.

Cette approche applique le principe du moindre privilège.

---

## 6.2 Contrôle d'accès MQTT

Le serveur Mosquitto utilise :

* des ACL ;
* des comptes spécifiques ;
* des droits limités par équipement.

Ainsi, un boîtier ne peut accéder qu'aux ressources qui lui sont attribuées.

---

## 6.3 Authentification des interfaces

Les interfaces de supervision imposent :

* une authentification préalable ;
* une gestion des rôles utilisateurs ;
* une traçabilité des actions réalisées.

---

# 7. Détection et surveillance

## 7.1 Fail2Ban

Fail2Ban protège les services exposés.

### Fonctionnement

* surveillance des journaux ;
* détection des échecs répétés ;
* bannissement automatique des adresses IP suspectes.

### Menaces couvertes

* brute force SSH ;
* tentatives d'accès automatisées ;
* scans agressifs.

---

## 7.2 Auditd

Auditd enregistre les événements sensibles du système.

### Utilisation

* suivi des actions administrateur ;
* surveillance des fichiers critiques ;
* aide aux investigations de sécurité.

---

## 7.3 Journalisation centralisée

Les systèmes utilisent rsyslog pour :

* conserver les traces d'activité ;
* faciliter les audits ;
* détecter les anomalies.

---

## 7.4 Supervision

La plateforme Zabbix surveille :

* la disponibilité des services ;
* les ressources système ;
* les incidents de fonctionnement.

Cette supervision améliore la détection précoce des problèmes de sécurité.

---

# 8. Contrôle de l'intégrité

## 8.1 AIDE

AIDE permet de détecter les modifications non autorisées des fichiers système.

### Vérifications

* permissions ;
* empreintes cryptographiques ;
* attributs des fichiers.

---

## 8.2 Debsums

Debsums vérifie l'intégrité des paquets installés.

### Objectif

Détecter les modifications inattendues sur les fichiers provenant des paquets Debian.

---

## 8.3 RKHunter

RKHunter recherche :

* rootkits ;
* portes dérobées ;
* modifications suspectes du système.

---

# 9. Sauvegarde et résilience

## 9.1 Réplication des données

Les données critiques sont répliquées entre plusieurs serveurs.

### Objectifs

* continuité de service ;
* reprise après incident ;
* limitation des pertes de données.

---

## 9.2 Sauvegarde des données

VM monitoring, vm replication et vm home sauvergarde la base mariadb par un dump journalié.

---

## 9.3 Sauvegarde des configurations

Les configurations importantes sont documentées et sauvegardées afin de :

* faciliter la reconstruction du système ;
* accélérer les opérations de maintenance ;
* réduire les temps d'indisponibilité.

---

# 10. Synthèse

L'infrastructure QAI applique une stratégie de défense en profondeur reposant sur plusieurs couches de sécurité :

* durcissement des systèmes ;
* contrôle des accès ;
* pare-feu et filtrage réseau ;
* chiffrement des communications ;
* surveillance et journalisation ;
* détection d'intrusion ;
* contrôle d'intégrité ;
* sauvegarde et réplication.

Cette approche permet de protéger les équipements, les données de mesure et les services de supervision contre les principales menaces informatiques tout en assurant la continuité de fonctionnement du système.
