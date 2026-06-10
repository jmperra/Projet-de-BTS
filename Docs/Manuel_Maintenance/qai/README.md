# Documentation d'installation du projet QAI {#mainpage}

## Présentation

Cette documentation regroupe les fiches Markdown utilisées pour installer, configurer et sécuriser l'environnement QAI.

Le projet QAI repose sur un Raspberry Pi, des scripts Python, des services système, une base MariaDB, des outils de supervision et plusieurs mécanismes de durcissement Linux.

---

## 1. Installation de base

- [Installation de Raspberry Pi OS](_qai_installation_raspberry_pi_os.md)
- [Configuration du nom d'hôte QAI](_qai_qai-hostname.service.md)
- [Configuration réseau](_qai_reseau.md)
- [Configuration NTP](_qai_ntp.md)
- [Installation et environnement Python](_qai_python.md)

---

## 2. Services applicatifs QAI

- [Configuration MariaDB](_mariadb.md)
- [Agent QAI avec Zabbix](_qai_agent_zabbix.md)
- [Agent GLPI pour QAI](_qai_glpi_agent.md)
- [Agent GLPI générique](_glpi_agent.md)
- [Serveur GLPI](_glpiServeur.md)

---

## 3. Sécurisation des accès et du réseau

- [Configuration SSH](_qai_sshd.md)
- [Configuration UFW](_qai_ufw.md)
- [Configuration Fail2Ban](_qai_fail2ban.md)
- [Configuration Sysctl](_qai_sysctl.md)
- [Politique de mots de passe](_qai_politique_motsdepasses.md)

---

## 4. Journalisation, audit et intégrité

- [Configuration Rsyslog](_qai_rsyslog.md)
- [Configuration Auditd](_qai_auditd.md)
- [Configuration AIDE](_qai_aide.md)
- [Configuration Debsums](_qai_debsum.md)
- [Configuration Sysstat](_qai_sysstat.md)

---

## 5. Maintenance et mises à jour

- [Mises à jour automatiques avec Unattended-Upgrades](_qai_unattended-upgrades.md)
- [Durcissement complémentaire du système](_qai_durcissment%20complementaire.md)

---

## 6. Ordre conseillé d'installation

### Étape 1 : préparation du système

1. Installer Raspberry Pi OS.
2. Configurer le nom d'hôte.
3. Configurer le réseau.
4. Configurer la synchronisation horaire.

Fiches associées :

- [Installation de Raspberry Pi OS](_qai_installation_raspberry_pi_os.md)
- [Configuration du nom d'hôte QAI](_qai_qai-hostname.service.md)
- [Configuration réseau](_qai_reseau.md)
- [Configuration NTP](_qai_ntp.md)

### Étape 2 : installation des composants QAI

1. Installer Python et les dépendances.
2. Configurer les agents de supervision.

Fiches associées :

- [Installation et environnement Python](_qai_python.md)
- [Agent QAI avec Zabbix](_qai_agent_zabbix.md)
- [Agent GLPI pour QAI](_qai_glpi_agent.md)

### Étape 3 : sécurisation du système

1. Sécuriser SSH.
2. Activer le pare-feu.
3. Configurer Fail2Ban.
4. Appliquer le durcissement noyau.
5. Définir la politique de mots de passe.

Fiches associées :

- [Configuration SSH](_qai_sshd.md)
- [Configuration UFW](_qai_ufw.md)
- [Configuration Fail2Ban](_qai_fail2ban.md)
- [Configuration Sysctl](_qai_sysctl.md)
- [Politique de mots de passe](_qai_politique_motsdepasses.md)

### Étape 4 : supervision et contrôle d'intégrité

1. Activer la journalisation.
2. Activer l'audit système.
3. Mettre en place les contrôles d'intégrité.
4. Activer les statistiques système.

Fiches associées :

- [Configuration Rsyslog](_qai_rsyslog.md)
- [Configuration Auditd](_qai_auditd.md)
- [Configuration AIDE](_qai_aide.md)
- [Configuration Debsums](_qai_debsum.md)
- [Configuration Sysstat](_qai_sysstat.md)

### Étape 5 : maintenance et durcissement complémentaire

1. Configurer les mises à jour automatiques.
2. Appliquer les mesures complémentaires de durcissement.
3. Vérifier l'état global du système.

Fiches associées :

- [Mises à jour automatiques avec Unattended-Upgrades](_qai_unattended-upgrades.md)
- [Durcissement complémentaire du système](_qai_durcissment%20complementaire.md)

---

## 7. Vérifications finales

Après installation, vérifier les services principaux :

```bash
systemctl status ssh
systemctl status ufw
systemctl status fail2ban
systemctl status mariadb
systemctl status rsyslog
systemctl status auditd
systemctl status sysstat
```

Vérifier les ports en écoute :

```bash
ss -tulpen
```

Vérifier l'état du pare-feu :

```bash
sudo ufw status verbose
```

Lancer un audit système :

```bash
sudo lynis audit system
```

---

## 8. Fichiers importants

```text
/etc/hostname
/etc/hosts
/etc/network/
/etc/ssh/sshd_config
/etc/ssh/sshd_config.d/
/etc/ufw/
/etc/fail2ban/
/etc/sysctl.d/
/etc/security/pwquality.conf
/etc/apt/apt.conf.d/
/etc/mysql/
/etc/rsyslog.conf
/etc/rsyslog.d/
/etc/audit/
/etc/aide/
/var/lib/aide/
/opt/qai/
/opt/qaimonitor/
```

---

## 9. Configuration Doxygen

Dans le fichier `Doxyfile`, utiliser au minimum :

```ini
MARKDOWN_SUPPORT       = YES
USE_MDFILE_AS_MAINPAGE = index.md
INPUT                  = .
FILE_PATTERNS          = *.md *.py *.sh
RECURSIVE              = YES
```

Générer ensuite la documentation :

```bash
doxygen Doxyfile
```
