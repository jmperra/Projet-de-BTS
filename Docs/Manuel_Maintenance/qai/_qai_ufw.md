# Fiche configuration du pare-feu UFW

## 1. Présentation

UFW (*Uncomplicated Firewall*) est le pare-feu utilisé sur le boîtier QAI pour contrôler les connexions réseau entrantes et sortantes.

Il s'appuie sur le moteur de filtrage du noyau Linux (*nftables/iptables*) et permet de définir simplement les flux autorisés.

Dans le projet QAI, son rôle est de :

* limiter la surface d'attaque du Raspberry Pi ;
* autoriser uniquement les services nécessaires ;
* protéger l'accès SSH ;
* restreindre les communications de supervision ;
* renforcer la sécurité globale du boîtier.

---

## 2. Service utilisé

Le pare-feu est géré par le service :

```text
ufw.service
```

Activation au démarrage :

```bash
systemctl is-enabled ufw
```

Résultat attendu :

```text
enabled
```

---

## 3. Politique de sécurité

Configuration observée :

```text
Default: deny (incoming), allow (outgoing)
```

### Interprétation

#### Flux entrants

```text
deny
```

Toutes les connexions entrantes sont bloquées par défaut.

Seuls les ports explicitement autorisés peuvent être utilisés.

#### Flux sortants

```text
allow
```

Le boîtier peut librement initier des connexions vers l'extérieur.

Cette politique est adaptée au projet QAI car :

* le boîtier doit envoyer des mesures MQTT ;
* le boîtier doit communiquer avec les serveurs de supervision ;
* aucun service inutile n'est exposé.

---

## 4. Règles configurées

### Accès SSH

```text
22/tcp ALLOW IN 192.168.72.0/30
```

Cette règle autorise :

* l'administration distante ;
* la maintenance du système ;
* les mises à jour et diagnostics.
* A partir du réseau administration uniquement

### Supervision Zabbix

```text
10050/tcp ALLOW IN 192.168.20.22
```

Cette règle autorise uniquement le serveur Zabbix à interroger l'agent installé sur le boîtier.

L'accès est limité à l'adresse IP :

```text
192.168.20.22
```

Cela évite qu'un autre équipement du réseau puisse accéder au service de supervision.

---

## 5. Vérification de la configuration

### État général

```bash
ufw status verbose
```

Exemple :

```text
Status: active
Logging: on (low)
Default: deny (incoming), allow (outgoing)
```

### Liste des règles

```bash
ufw status
```

Exemple :

```text
22/tcp
10050/tcp
```

### Vérifier le service

```bash
systemctl status ufw
```

### Vérifier les ports ouverts

```bash
ss -tuln
```

---

## 6. Administration du pare-feu

### Activer UFW

```bash
ufw enable
```

### Désactiver UFW

```bash
ufw disable
```

### Recharger la configuration

```bash
ufw reload
```

### Afficher les règles

```bash
ufw status verbose
```

### Supprimer une règle

```bash
ufw numbered
ufw delete NUMERO
```

Exemple :

```bash
ufw delete 2
```

---

## 7. Ajouter une nouvelle règle

### Autoriser un port TCP

```bash
ufw allow 1883/tcp
```

### Autoriser un port UDP

```bash
ufw allow 161/udp
```

### Autoriser une adresse IP spécifique

```bash
ufw allow from 192.168.20.10
```

### Autoriser une adresse IP vers un port précis

```bash
ufw allow from 192.168.20.22 to any port 10050 proto tcp
```

---

## 8. Journalisation

La journalisation est activée :

```text
Logging: on (low)
```

Consultation des journaux :

```bash
journalctl -u ufw
```

ou

```bash
grep UFW /var/log/syslog
```

Les événements enregistrés permettent :

* d'identifier les connexions bloquées ;
* de détecter des tentatives d'accès non autorisées ;
* d'analyser un incident de sécurité.

---

## 9. Intégration avec la sécurité du projet

UFW fonctionne conjointement avec :

### SSH

Protection des accès distants.

### Fail2Ban

Blocage automatique des adresses IP effectuant plusieurs tentatives de connexion SSH échouées.

### Auditd

Traçabilité des modifications de configuration système.

Cette combinaison fournit plusieurs niveaux de protection :

```text
Filtrage réseau  → UFW
Protection SSH   → Fail2Ban
Traçabilité      → Auditd
```

---

## 10. Procédure de contrôle

Lors d'une opération de maintenance :

### Vérifier que le pare-feu est actif

```bash
ufw status
```

Résultat attendu :

```text
Status: active
```

### Vérifier les règles

```bash
ufw status numbered
```

### Vérifier le service

```bash
systemctl status ufw
```

### Vérifier le port SSH

```bash
ss -tln | grep :22
```

### Vérifier le port Zabbix

```bash
ss -tln | grep :10050
```

---

## 11. Intérêt dans le projet QAI

L'utilisation d'UFW permet :

* de limiter les services accessibles depuis le réseau ;
* de réduire les risques d'intrusion ;
* de contrôler précisément les flux autorisés ;
* de protéger les accès d'administration ;
* de sécuriser les communications de supervision.

Le pare-feu constitue ainsi une mesure de durcissement essentielle du boîtier QAI.
