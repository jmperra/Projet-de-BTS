# Fiche configuration de la synchronisation horaire NTP

## 1. Présentation

La synchronisation horaire du boîtier QAI est assurée par le service **systemd-timesyncd** intégré à Debian.

Ce service permet de maintenir l'horloge système à l'heure en interrogeant périodiquement un serveur NTP (*Network Time Protocol*).

Dans le projet QAI, la synchronisation horaire est indispensable afin de garantir la cohérence :

* des mesures de qualité de l'air ;
* des journaux système ;
* des échanges MQTT ;
* de la supervision Zabbix ;
* des événements de sécurité enregistrés par Auditd et Fail2Ban.

---

## 2. Service utilisé

### Vérifier l'état du service

```bash
systemctl status systemd-timesyncd
```

### Vérifier son activation au démarrage

```bash
systemctl is-enabled systemd-timesyncd
```

Résultat attendu :

```text
enabled
```

---

## 3. Fichier de configuration

Le service est configuré dans le fichier :

```text
/etc/systemd/timesyncd.conf
```

---

## 4. Configuration du serveur NTP

Éditer le fichier :

```bash
nano /etc/systemd/timesyncd.conf
```

Configuration utilisée sur le boîtier QAI :

```ini
[Time]
NTP=ntp.eryann.lan
FallbackNTP=pool.ntp.org
```

### Explications

| Paramètre   | Description                                                              |
| ----------- | ------------------------------------------------------------------------ |
| NTP         | Serveur NTP principal                                                    |
| FallbackNTP | Serveur de secours utilisé en cas d'indisponibilité du serveur principal |

### Serveur principal

```text
ntp.eryann.lan
```

### Serveur de secours

```text
pool.ntp.org
```

---

## 5. Application de la configuration

Après modification :

```bash
systemctl restart systemd-timesyncd
```

Vérifier que le service est actif :

```bash
systemctl status systemd-timesyncd
```

---

## 6. Vérification de la synchronisation

### Vérification générale

```bash
timedatectl
```

Résultat attendu :

```text
System clock synchronized: yes
NTP service: active
```

### Vérification détaillée

```bash
timedatectl timesync-status
```

Exemple :

```text
Server: 192.168.71.10 (ntp.eryann.lan)
Poll interval: 34min 8s
Leap: normal
Stratum: 2
```

Cette commande permet de vérifier :

* le serveur NTP utilisé ;
* la qualité de la synchronisation ;
* le délai réseau ;
* l'offset de l'horloge.

---

## 7. Vérification de la configuration active

Afficher les paramètres chargés :

```bash
timedatectl show-timesync --all
```

Exemple :

```text
ServerName=ntp.eryann.lan
ServerAddress=192.168.71.10
FallbackNTPServers=pool.ntp.org
```

Cette sortie confirme le serveur réellement utilisé par le système.

---

## 8. Vérification de la résolution DNS

Le serveur NTP étant configuré par son nom DNS, il est nécessaire de vérifier sa résolution.

### Vérification DNS

```bash
getent hosts ntp.eryann.lan
```

Résultat attendu :

```text
192.168.71.10 ntp.eryann.lan
```

### Test réseau

```bash
ping -c 4 ntp.eryann.lan
```

---

## 9. Consultation des journaux

Afficher les événements liés à la synchronisation :

```bash
journalctl -u systemd-timesyncd
```

Afficher les derniers événements :

```bash
journalctl -u systemd-timesyncd -n 50
```

---

## 10. Procédure de dépannage

### Vérifier la connectivité réseau

```bash
ping -c 4 ntp.eryann.lan
```

### Vérifier la résolution DNS

```bash
getent hosts ntp.eryann.lan
```

### Vérifier le service

```bash
systemctl status systemd-timesyncd
```

### Redémarrer le service

```bash
systemctl restart systemd-timesyncd
```

### Vérifier la synchronisation

```bash
timedatectl timesync-status
```

---

## 11. Procédure de contrôle périodique

### Vérifier que l'horloge est synchronisée

```bash
timedatectl
```

Résultat attendu :

```text
System clock synchronized: yes
```

### Vérifier le serveur utilisé

```bash
timedatectl timesync-status
```

Résultat attendu :

```text
Server: 192.168.71.10 (ntp.eryann.lan)
```

### Vérifier les journaux

```bash
journalctl -u systemd-timesyncd -n 20
```

---

## 12. Intérêt dans le projet QAI

La synchronisation horaire garantit :

* l'horodatage exact des mesures de qualité de l'air ;
* la cohérence des journaux système ;
* la corrélation des événements de supervision ;
* la traçabilité des opérations d'administration ;
* le bon fonctionnement des mécanismes de sécurité.

L'utilisation du serveur interne **ntp.eryann.lan** permet également de conserver une source de temps commune à l'ensemble de l'infrastructure du projet.
