# Fiche – Configuration réseau et pare-feu UFW du serveur vmmonitoring

## 1. Objectif

Le serveur **vmmonitoring** constitue le serveur central du projet QAI.

Il héberge plusieurs services critiques :

* Broker MQTT sécurisé ;
* Base de données MariaDB ;
* Services DNS ;
* Services Web ;
* Agent Zabbix ;
* Scripts de supervision QAI.

Afin de limiter la surface d'attaque et de contrôler précisément les communications réseau, le serveur utilise le pare-feu **UFW (Uncomplicated Firewall)**.

Cette configuration permet :

* de bloquer les connexions non autorisées ;
* de limiter les accès aux seuls réseaux légitimes ;
* de protéger les services d'administration ;
* de sécuriser les flux de supervision ;
* de renforcer le durcissement du serveur.

---

# 2. Informations réseau

## Configuration IP

Commande :

```bash
ip route
```

Résultat observé :

```text
default via 192.168.71.1 dev ens18 onlink
192.168.71.0/24 dev ens18 proto kernel scope link src 192.168.71.10
```

## Paramètres réseau

| Paramètre             | Valeur          |
| --------------------- | --------------- |
| Nom du serveur        | vmmonitoring    |
| Adresse IP            | 192.168.71.10   |
| Interface réseau      | ens18           |
| Passerelle par défaut | 192.168.71.1    |
| Réseau local          | 192.168.71.0/24 |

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

Commande :

```bash
ufw status verbose
```

Résultat observé :

```text
Status: active
Logging: on (low)
Default: deny (incoming), allow (outgoing), deny (routed)
New profiles: skip
```

## Interprétation

### Flux entrants

```text
deny (incoming)
```

Toutes les connexions entrantes sont bloquées par défaut.

### Flux sortants

```text
allow (outgoing)
```

Le serveur peut initier librement des connexions vers l'extérieur.

### Flux routés

```text
deny (routed)
```

Les flux routés sont interdits sauf lorsqu'une règle explicite les autorise.

---

# 5. Réseaux autorisés

| Réseau          | Rôle                   |
| --------------- | ---------------------- |
| 192.168.70.0/24 | Réseau QAI             |
| 192.168.71.0/24 | Réseau serveurs        |
| 192.168.72.0/30 | Réseau administration  |
| 192.168.73.0/24 | Réseau utilisateurs    |
| 192.168.20.22   | Serveur de supervision |
| 192.168.40.179  | Serveur de réplication |

---

# 6. Services autorisés

## DNS

Ports :

```text
53/tcp
53/udp
```

Réseaux autorisés :

```text
192.168.70.0/24
192.168.71.0/24
192.168.72.0/30
192.168.73.0/24
```

---

## HTTP

Port :

```text
80/tcp
```

Réseaux autorisés :

```text
192.168.70.0/24
192.168.72.0/30
192.168.73.0/24
```

---

## HTTPS

Port :

```text
443/tcp
```

Réseaux autorisés :

```text
192.168.70.0/24
192.168.72.0/30
192.168.73.0/24
```

---

## MQTT TLS

Port :

```text
8883/tcp
```

Réseau autorisé :

```text
192.168.70.0/24
```

---

## SSH

Port :

```text
22/tcp
```

Réseau autorisé :

```text
192.168.72.0/30
```

L'administration est limitée au réseau dédié.

---

## NTP

Port :

```text
123/udp
```

Réseaux autorisés :

```text
192.168.70.0/24
192.168.72.0/30
```

---

## MariaDB

Port :

```text
3306/tcp
```

Adresse autorisée :

```text
192.168.20.22
```

L'accès à la base de données est limité au serveur de supervision.

---

## Agent Zabbix

Port :

```text
10050/tcp
```

Adresses autorisées :

```text
192.168.20.22
192.168.70.0/24
```

---

# 7. Résultat observé

Commande :

```bash
ufw status verbose
```

Résultat :

```text
Status: active
Logging: on (low)
Default: deny (incoming), allow (outgoing), deny (routed)
New profiles: skip

To                         Action      From
--                         ------      ----
443/tcp                    ALLOW IN    192.168.70.0/24
53/udp                     ALLOW IN    192.168.70.0/24
53/tcp                     ALLOW IN    192.168.70.0/24
80/tcp                     ALLOW IN    192.168.70.0/24
80/tcp                     ALLOW IN    192.168.72.0/30
443/tcp                    ALLOW IN    192.168.72.0/30
53/udp                     ALLOW IN    192.168.72.0/30
53/tcp                     ALLOW IN    192.168.72.0/30
80/tcp                     ALLOW IN    192.168.73.0/24
443/tcp                    ALLOW IN    192.168.73.0/24
53/udp                     ALLOW IN    192.168.73.0/24
53/tcp                     ALLOW IN    192.168.73.0/24
8883/tcp                   ALLOW IN    192.168.70.0/24
22/tcp                     ALLOW IN    192.168.72.0/30
123/udp                    ALLOW IN    192.168.70.0/24
123/udp                    ALLOW IN    192.168.72.0/30
53/udp                     ALLOW IN    192.168.71.0/24
53/tcp                     ALLOW IN    192.168.71.0/24
3306/tcp                   ALLOW IN    192.168.20.22
10050/tcp                  ALLOW IN    192.168.20.22
10050/tcp                  ALLOW IN    192.168.70.0/24

192.168.20.22 6514/tcp     ALLOW FWD   192.168.70.0/24
192.168.20.22 443/tcp      ALLOW FWD   192.168.70.0/24
192.168.20.22 6514/tcp     ALLOW FWD   192.168.71.1
192.168.20.22 443/tcp      ALLOW FWD   192.168.71.1
192.168.20.22 22/tcp       ALLOW FWD   192.168.72.0/30
192.168.20.22 443/tcp      ALLOW FWD   192.168.72.0/30
192.168.20.22 6514/tcp     ALLOW FWD   192.168.40.179
192.168.70.0/24 10050/tcp  ALLOW FWD   192.168.20.22
192.168.20.22 10051/tcp    ALLOW FWD   192.168.70.0/24
192.168.20.22 10051/tcp    ALLOW FWD   192.168.40.179
192.168.40.179 10050/tcp   ALLOW FWD   192.168.20.22
```

---

# 8. Règles de routage

Les règles ALLOW FWD permettent :

## Supervision

```text
192.168.20.22:10051
192.168.20.22:10050
```

Services Zabbix.

## Collecte des journaux

```text
192.168.20.22:6514
```

Syslog TLS.

## Services Web

```text
192.168.20.22:443
```

Accès sécurisé aux interfaces de supervision.

## Réplication

```text
192.168.40.179
```

Communication avec le serveur de réplication.

---

# 9. Intégration avec la sécurité du projet

Le pare-feu fonctionne conjointement avec :

* SSH ;
* TLS ;
* Tunnel SSH inverse de réplication MariaDB ;
* Zabbix ;
* Journalisation centralisée.

Architecture :

```text
Filtrage réseau      → UFW
Administration       → SSH
Chiffrement          → TLS
Réplication          → Tunnel SSH inverse
Supervision          → Zabbix
Journalisation       → Syslog TLS
```

---

# 10. Procédure de contrôle

Vérifier le pare-feu :

```bash
ufw status verbose
```

Vérifier le service :

```bash
systemctl status ufw
```

Vérifier les ports :

```bash
ss -tuln
```

Vérifier les règles nftables :

```bash
nft list ruleset
```

---

# 11. Validation

Les contrôles réalisés montrent :

* UFW actif ;
* journalisation active ;
* politique restrictive ;
* SSH limité au réseau d'administration ;
* MQTT limité au réseau QAI ;
* MariaDB protégée ;
* supervision Zabbix fonctionnelle ;
* routage explicitement contrôlé.

