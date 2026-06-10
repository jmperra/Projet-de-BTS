# Fiche – Configuration réseau et pare-feu UFW du serveur vmReplication

## 1. Objectif

Le serveur **vmReplication** assure la réplication et la conservation des journaux de supervision du projet QAI.

Ses principales fonctions sont :

* centralisation intermédiaire des journaux ;
* transmission sécurisée vers le serveur distant vmHome ;
* supervision via Zabbix ;
* stockage temporaire en cas d'indisponibilité du site distant.

Afin de limiter la surface d'attaque, le serveur utilise le pare-feu **UFW (Uncomplicated Firewall)** avec une politique restrictive.

Cette configuration permet :

* de limiter les accès aux seuls services nécessaires ;
* de contrôler les flux de supervision ;
* de sécuriser la transmission des journaux ;
* de réduire les risques d'accès non autorisés.

---

# 2. Informations réseau

## Configuration IP

Commande :

```bash
ip route
```

Résultat observé :

```text
default via 192.168.40.1 dev ens18 onlink
192.168.20.0/24 via 192.168.40.178 dev ens18
192.168.40.0/24 dev ens18 proto kernel scope link src 192.168.40.179
```

## Paramètres réseau

| Paramètre             | Valeur          |
| --------------------- | --------------- |
| Nom du serveur        | vmReplication   |
| Adresse IP            | 192.168.40.179  |
| Interface réseau      | ens18           |
| Passerelle par défaut | 192.168.40.1    |
| Réseau local          | 192.168.40.0/24 |

---

# 3. Service utilisé

Le pare-feu est géré par :

```text
ufw.service
```

Vérification :

```bash
systemctl status ufw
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

# 4. Politique de sécurité

Le fichier de configuration principal est :

```text
/etc/default/ufw
```

Politique observée :

```text
DEFAULT_INPUT_POLICY="DROP"
DEFAULT_OUTPUT_POLICY="ACCEPT"
DEFAULT_FORWARD_POLICY="DROP"
```

## Interprétation

### Flux entrants

```text
DROP
```

Toutes les connexions entrantes sont interdites sauf celles explicitement autorisées.

### Flux sortants

```text
ACCEPT
```

Le serveur peut initier des connexions vers les services nécessaires.

### Flux routés

```text
DROP
```

Le routage est interdit sauf lorsqu'une règle UFW spécifique l'autorise.

---

# 5. Réseaux autorisés

| Réseau / Hôte   | Rôle                  |
| --------------- | --------------------- |
| 192.168.20.22   | Serveur vmHome        |
| 192.168.40.0/24 | Réseau infrastructure |

---

# 6. Services autorisés

## SSH

Port :

```text
22/tcp
```

Origine autorisée :

```text
Anywhere
```

Cette règle permet l'administration du serveur.

---

## Agent Zabbix

Port :

```text
10050/tcp
```

Origine autorisée :

```text
192.168.20.22
```

Le serveur vmHome peut superviser vmReplication via l'agent Zabbix.

---

# 7. Résultat observé

Commande :

```bash
ufw status numbered
```

Résultat :

```text
Status: active

To                         Action      From
--                         ------      ----

22/tcp                     ALLOW IN    Anywhere
192.168.20.22 10051/tcp    ALLOW FWD   192.168.40.179
10050/tcp                  ALLOW IN    192.168.20.22

22/tcp (v6)               ALLOW IN    Anywhere (v6)
```

---

# 8. Règles de routage

## Supervision Zabbix

### Agent Zabbix

```text
vmHome (192.168.20.22)
        │
        ▼
vmReplication (192.168.40.179)
TCP 10050
```

Le serveur vmHome interroge l'agent Zabbix installé sur vmReplication.

---

### Serveur Zabbix

```text
vmReplication (192.168.40.179)
        │
        ▼
vmHome (192.168.20.22)
TCP 10051
```

Les données de supervision sont transmises au serveur Zabbix distant.

---

## Route statique vers le site distant

Fichier :

```text
/etc/network/interfaces
```

Configuration :

```text
up ip route add 192.168.20.0/24 via 192.168.40.178
down ip route del 192.168.20.0/24 via 192.168.40.178
```

Cette route permet d'atteindre le serveur vmHome via le routeur opti2.

---

# 9. Journalisation distante

Le serveur transmet ses journaux vers vmHome via rsyslog TLS.

Fichier :

```text
/etc/rsyslog.d/90-vmhome.conf
```

Configuration :

```text
target="192.168.20.22"
port="6514"
protocol="tcp"
StreamDriver="gtls"
```

Les journaux sont mis en file d'attente localement en cas de perte temporaire de connectivité.

---

# 10. Intégration avec la sécurité du projet

Le serveur fonctionne conjointement avec :

* UFW ;
* SSH ;
* Zabbix ;
* rsyslog TLS ;
* VPN IPsec porté par vmmonitoring.

Architecture :

```text
Filtrage réseau      → UFW
Administration       → SSH
Supervision          → Zabbix
Journalisation       → Rsyslog TLS
Routage distant      → opti2
Tunnel inter-sites   → IPsec (vmmonitoring)
```

---

# 11. Procédure de contrôle

Vérifier le pare-feu :

```bash
ufw status numbered
```

Vérifier le service :

```bash
systemctl status ufw
```

Vérifier les ports ouverts :

```bash
ss -tuln
```

Vérifier les routes :

```bash
ip route
```

Vérifier la transmission des journaux :

```bash
systemctl status rsyslog
```

---

# 12. Validation

Les contrôles réalisés montrent :

* UFW actif ;
* politique restrictive appliquée ;
* supervision Zabbix opérationnelle ;
* communication avec vmHome autorisée ;
* transmission sécurisée des journaux configurée ;
* route statique vers le site distant fonctionnelle ;
* absence de services réseau inutiles exposés.

Le serveur vmReplication participe ainsi à la supervision et à la journalisation sécurisée du projet QAI tout en conservant une surface d'exposition minimale.
