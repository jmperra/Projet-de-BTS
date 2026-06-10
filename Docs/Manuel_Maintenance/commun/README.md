# Configurations communes du projet QAI

## Présentation

Ce répertoire regroupe l'ensemble des procédures de configuration, de durcissement et de supervision déployées sur les équipements du projet **QAI (Qualité de l'Air Intérieur)**.

Ces configurations sont appliquées selon les besoins sur :

* les serveurs Debian de l'infrastructure ;
* les machines virtuelles du projet ;
* les équipements de supervision ;
* les boîtiers Raspberry Pi QAI déployés sur le terrain.

L'objectif est d'assurer :

* la supervision des équipements ;
* la centralisation des journaux ;
* le durcissement du système ;
* la détection d'incidents de sécurité ;
* la mise à jour automatique des composants ;
* le maintien en condition opérationnelle du parc.

---

## Documentation disponible

### Supervision

| Documentation                    | Description                                                                          |
| -------------------------------- | ------------------------------------------------------------------------------------ |
| [Agent Zabbix](_agent_zabbix.md) | Installation et configuration de Zabbix Agent 2 pour la supervision des équipements. |
| [GLPI Agent](_glpi_agent.md)     | Installation et configuration de GLPI Agent pour l'inventaire automatique du parc.   |
| [Sysstat](_sysstat.md)           | Collecte et analyse des performances système.                                        |

---

### Journalisation

| Documentation          | Description                                                                 |
| ---------------------- | --------------------------------------------------------------------------- |
| [Rsyslog](_rsyslog.md) | Centralisation et transmission sécurisée des journaux système.              |
| [Auditd](_auditd.md)   | Journalisation avancée des événements de sécurité et des actions sensibles. |

---

### Contrôle d'intégrité

| Documentation            | Description                                                        |
| ------------------------ | ------------------------------------------------------------------ |
| [AIDE](_aide.md)         | Contrôle d'intégrité des fichiers critiques du système.            |
| [Debsums](_debsum.md)    | Vérification de l'intégrité des fichiers issus des paquets Debian. |
| [Rkhunter](_rkhunter.md) | Détection de rootkits, portes dérobées et anomalies de sécurité.   |

---

### Durcissement système

| Documentation                                                 | Description                                                              |
| ------------------------------------------------------------- | ------------------------------------------------------------------------ |
| [Politique de mots de passe](_politique_motsdepasses.md)      | Renforcement des règles de sécurité des comptes utilisateurs.            |
| [Durcissement complémentaire](_durcissment complementaire.md) | Mesures supplémentaires de réduction de la surface d'attaque du système. |

---

### Maintenance et mises à jour

| Documentation                                  | Description                                                   |
| ---------------------------------------------- | ------------------------------------------------------------- |
| [Unattended Upgrades](_unattended-upgrades.md) | Installation automatique des mises à jour de sécurité Debian. |

---

## Architecture cible

Les éléments décrits dans ce répertoire sont utilisés sur plusieurs catégories d'équipements :

### Serveurs Debian

* vmHome
* vmMonitoring
* vmReplication
* autres serveurs du projet

### Boîtiers Raspberry Pi QAI

* boîtiers de mesure de qualité de l'air
* passerelles de collecte MQTT
* équipements de test et de validation

---

## Objectifs de sécurité

Les configurations documentées dans ce répertoire contribuent aux objectifs suivants :

* supervision centralisée des équipements ;
* détection précoce des incidents ;
* journalisation des événements de sécurité ;
* contrôle d'intégrité du système ;
* protection contre les compromissions ;
* maintien à jour des composants ;
* respect des recommandations de durcissement Linux.

---

## Organisation du dossier

```text
commun/
├── _agent_zabbix.md
├── _aide.md
├── _auditd.md
├── _debsum.md
├── _durcissment complementaire.md
├── _glpi_agent.md
├── _politique_motsdepasses.md
├── _rkhunter.md
├── _rsyslog.md
├── _sysstat.md
├── _unattended-upgrades.md
└── README.md
```

---

## Remarque

Certaines configurations peuvent être adaptées selon le rôle de l'équipement :

* serveur applicatif ;
* serveur de supervision ;
* serveur de réplication ;
* boîtier Raspberry Pi QAI.

Les procédures décrivent les configurations de référence utilisées dans le cadre du projet QAI.
