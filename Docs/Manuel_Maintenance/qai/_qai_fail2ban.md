# Fiche configuration de Fail2Ban

## 1. Présentation

Fail2Ban est un outil de sécurité permettant de protéger automatiquement le boîtier QAI contre les tentatives d'intrusion.

Son fonctionnement repose sur l'analyse des journaux système afin de détecter les échecs répétés d'authentification. Lorsqu'un comportement suspect est identifié, l'adresse IP concernée est temporairement bloquée via le pare-feu.

Dans le projet QAI, Fail2Ban est principalement utilisé pour protéger le service SSH exposé sur le réseau.

---

## 2. Architecture

### Service système

```text
fail2ban.service
```

### Processus principal

```text
fail2ban-server
```

### Service protégé

```text
ssh.service
```

### Pare-feu utilisé

```text
UFW
```

Le blocage des adresses IP est réalisé directement par l'ajout de règles dans le pare-feu UFW.

---

## 3. Fonctionnement

Le mécanisme de protection suit les étapes suivantes :

1. Un utilisateur tente de se connecter en SSH.
2. Les événements sont enregistrés dans les journaux système.
3. Fail2Ban analyse les journaux.
4. Plusieurs échecs consécutifs sont détectés.
5. L'adresse IP est considérée comme suspecte.
6. Une règle de blocage est ajoutée dans UFW.
7. Toute nouvelle connexion provenant de cette adresse est rejetée.

---

## 4. Configuration observée

### État du service

```bash
systemctl status fail2ban
```

Résultat :

```text
Active: active (running)
```

### Jails actives

```bash
fail2ban-client status
```

Résultat :

```text
Number of jail: 1
Jail list: sshd
```

### Jail configurée

```text
sshd
```

Cette jail protège exclusivement le serveur SSH du boîtier.

---

## 5. Fichiers de configuration

### Configuration principale

```text
/etc/fail2ban/jail.conf
```

### Configuration locale

```text
/etc/fail2ban/jail.local
```

La configuration personnalisée du projet est réalisée dans :

```text
/etc/fail2ban/jail.local
```

Cette méthode évite l'écrasement de la configuration lors des mises à jour du système.

---

## 6. Vérification du fonctionnement

### État général

```bash
fail2ban-client status
```

Exemple :

```text
Status
|- Number of jail: 1
`- Jail list: sshd
```

### Détails de la jail SSH

```bash
fail2ban-client status sshd
```

Exemple :

```text
Status for the jail: sshd
|- Currently failed: 0
|- Total failed: 0
|- Currently banned: 0
|- Total banned: 0
`- Banned IP list:
```

---

## 7. Consultation des journaux

### Journal du service

```bash
journalctl -u fail2ban
```

### Journal SSH

```bash
journalctl -u ssh
```

### Journal d'authentification

```bash
tail -f /var/log/auth.log
```

Ces journaux permettent d'analyser :

* les tentatives de connexion ;
* les blocages effectués ;
* les adresses IP bannies ;
* les éventuelles erreurs de configuration.

---

## 8. Administration

### Redémarrer le service

```bash
systemctl restart fail2ban
```

### Recharger la configuration

```bash
fail2ban-client reload
```

### Vérifier l'activation au démarrage

```bash
systemctl is-enabled fail2ban
```

Résultat attendu :

```text
enabled
```

---

## 9. Gestion des bannissements

### Afficher les adresses bannies

```bash
fail2ban-client status sshd
```

### Débannir une adresse IP

```bash
fail2ban-client set sshd unbanip 192.168.1.10
```

### Bannir manuellement une adresse IP

```bash
fail2ban-client set sshd banip 192.168.1.10
```

### Débannir une adresse IP

Pour retirer manuellement une adresse IP de la liste des adresses bannies :

```bash
fail2ban-client set sshd unbanip 192.168.1.10
```

### Réinitialiser tous les bannissements


```bash
fail2ban-client stop sshd
fail2ban-client start sshd

ou

systemctl restart fail2ban
```



---

## 10. Test de fonctionnement

Une procédure de validation peut être réalisée :

### Depuis une autre machine

Effectuer plusieurs connexions SSH avec un mot de passe incorrect.

Exemple :

```bash
ssh utilisateur@adresse_ip
```

Après plusieurs échecs :

```bash
fail2ban-client status sshd
```

L'adresse IP doit apparaître dans :

```text
Banned IP list
```

Le pare-feu bloque alors toute nouvelle tentative de connexion.

---

## 11. Interaction avec les autres mécanismes de sécurité

### SSH

Service protégé par Fail2Ban.

### UFW

Application des règles de blocage.

### Auditd

Traçabilité des modifications de configuration.

### Journald et Rsyslog

Fourniture des journaux analysés par Fail2Ban.

L'architecture de sécurité est la suivante :

```text
SSH
 │
 ▼
Journaux système
 │
 ▼
Fail2Ban
 │
 ▼
UFW
 │
 ▼
Blocage de l'adresse IP
```

---

## 12. Procédure de contrôle

### Vérifier que le service est actif

```bash
systemctl status fail2ban
```

### Vérifier les jails

```bash
fail2ban-client status
```

### Vérifier la jail SSH

```bash
fail2ban-client status sshd
```

### Consulter les journaux

```bash
journalctl -u fail2ban
```

### Vérifier les règles UFW

```bash
ufw status numbered
```

---

## 13. Intérêt dans le projet QAI

Fail2Ban participe au durcissement du boîtier QAI en :

* protégeant l'accès SSH ;
* bloquant automatiquement les attaques par force brute ;
* réduisant les risques de compromission ;
* limitant les tentatives d'accès non autorisées ;
* complétant les mécanismes de sécurité assurés par UFW et Auditd.

Cette solution permet d'améliorer significativement la sécurité du Raspberry Pi tout en nécessitant peu de ressources système.
