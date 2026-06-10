# Fiche – Installation et configuration du serveur DNS local DNSMasq sur VMMonitoring

## 1. Objectif

Le serveur **VMMonitoring** héberge un service DNS local basé sur **DNSMasq**.

Ce service permet :

* la résolution des noms internes du domaine `eryann.lan` ;
* la mise en cache des requêtes DNS ;
* la résolution des services de l'infrastructure QAI ;
* la transmission des requêtes Internet vers des serveurs DNS publics.

Le serveur DNS constitue un élément central de l'infrastructure en permettant aux équipements de communiquer à l'aide de noms plutôt que d'adresses IP.

---

# 2. Présentation de DNSMasq

DNSMasq est un serveur DNS léger permettant :

* la résolution DNS locale ;
* le cache DNS ;
* le transfert vers des serveurs DNS externes ;
* la création d'enregistrements DNS statiques.

Version installée :

```text
2.91-1+deb13u1
```

Paquets installés :

```text
dnsmasq
dnsmasq-base
```

---

# 3. Installation

## Installation du paquet

```bash
apt update
apt install dnsmasq -y
```

## Vérification de l'installation

```bash
dpkg -l | grep dnsmasq
```

Résultat observé :

```text
ii dnsmasq      2.91-1+deb13u1
ii dnsmasq-base 2.91-1+deb13u1
```

---

# 4. Activation du service

## Vérification du service

```bash
systemctl status dnsmasq
```

Résultat :

```text
Active: active (running)
```

## Vérification du démarrage automatique

```bash
systemctl is-enabled dnsmasq
```

Résultat :

```text
enabled
```

---

# 5. Configuration du serveur DNS

## Fichier principal

```text
/etc/dnsmasq.conf
```

Ce fichier conserve la configuration par défaut du service.

La configuration spécifique du projet QAI est stockée dans :

```text
/etc/dnsmasq.d/qai.conf
```

Contenu observé :

```conf
listen-address=192.168.71.10,127.0.0.1

domain=eryann.lan
local=/eryann.lan/

host-record=vmmonitoring.eryann.lan,192.168.71.10
host-record=mqtt.eryann.lan,192.168.71.10
host-record=ntp.eryann.lan,192.168.71.10

host-record=vmhome.eryann.lan,192.168.20.22

host-record=glpi.eryann.lan,192.168.40.1
host-record=zabbix.eryann.lan,192.168.40.1
host-record=ipsec.eryann.lan,192.168.40.1
```

---

# 6. Explication de la configuration

## Interfaces d'écoute

```conf
listen-address=192.168.71.10,127.0.0.1
```

Le serveur DNS écoute :

* sur son adresse réseau ;
* sur l'interface locale.

---

## Domaine interne

```conf
domain=eryann.lan
```

Déclaration du domaine local utilisé dans l'infrastructure.

---

## Zone locale

```conf
local=/eryann.lan/
```

Les requêtes concernant ce domaine sont traitées localement par DNSMasq.

Elles ne sont jamais transmises vers Internet.

---

## Enregistrements DNS statiques

### Serveur principal

```conf
host-record=vmmonitoring.eryann.lan,192.168.71.10
```

### Broker MQTT

```conf
host-record=mqtt.eryann.lan,192.168.71.10
```

### Serveur NTP

```conf
host-record=ntp.eryann.lan,192.168.71.10
```

### Site distant

```conf
host-record=vmhome.eryann.lan,192.168.20.22
```

### Services d'administration

```conf
host-record=glpi.eryann.lan,192.168.40.1
host-record=zabbix.eryann.lan,192.168.40.1
host-record=ipsec.eryann.lan,192.168.40.1
```

---

# 7. DNS amont

DNSMasq utilise les serveurs DNS définis dans :

```text
/etc/resolv.conf
```

Configuration observée :

```text
nameserver 127.0.0.1
search eryann.lan
nameserver 1.1.1.1
nameserver 8.8.8.8
```

Serveurs DNS utilisés :

| Fournisseur | Adresse |
| ----------- | ------- |
| Cloudflare  | 1.1.1.1 |
| Google DNS  | 8.8.8.8 |

---

# 8. Écoute réseau

Commande :

```bash
ss -tulpn | grep dnsmasq
```

Résultat observé :

```text
udp 0.0.0.0:53
udp [::]:53

tcp 0.0.0.0:53
tcp [::]:53
```

Ports utilisés :

| Service | Port |
| ------- | ---- |
| DNS UDP | 53   |
| DNS TCP | 53   |

---

# 9. Configuration du pare-feu

Les requêtes DNS sont autorisées depuis les réseaux de l'infrastructure.

Règles observées :

```text
53/udp ALLOW 192.168.70.0/24
53/tcp ALLOW 192.168.70.0/24

53/udp ALLOW 192.168.71.0/24
53/tcp ALLOW 192.168.71.0/24

53/udp ALLOW 192.168.72.0/30
53/tcp ALLOW 192.168.72.0/30

53/udp ALLOW 192.168.73.0/24
53/tcp ALLOW 192.168.73.0/24
```

---

# 10. Validation de la configuration

## Vérification syntaxique

Commande :

```bash
dnsmasq --test
```

Résultat :

```text
dnsmasq: vérification de syntaxe OK.
```

---

# 11. Tests de résolution

## Résolution du serveur principal

```bash
dig @127.0.0.1 vmmonitoring.eryann.lan
```

Résultat :

```text
192.168.71.10
```

---

## Résolution du broker MQTT

```bash
dig @127.0.0.1 mqtt.eryann.lan
```

Résultat :

```text
192.168.71.10
```

---

## Résolution du serveur NTP

```bash
dig @127.0.0.1 ntp.eryann.lan
```

Résultat :

```text
192.168.71.10
```

---

## Résolution du site distant

```bash
dig @127.0.0.1 vmhome.eryann.lan
```

Résultat :

```text
192.168.20.22
```

---

## Résolution Internet

```bash
dig @127.0.0.1 google.com
```

Résultat :

```text
google.com -> 142.251.39.206
```

La résolution externe fonctionne correctement.

---

# 12. Journalisation

Consultation des journaux :

```bash
journalctl -u dnsmasq
```

Exemples observés :

```text
using only locally-known addresses for eryann.lan
utilise le serveur de nom 1.1.1.1#53
utilise le serveur de nom 8.8.8.8#53
read /etc/hosts
```

Ces événements confirment :

* le chargement de la configuration ;
* l'utilisation des DNS publics ;
* la prise en compte du domaine local.

---

# 13. Procédure de contrôle

Vérifier le service :

```bash
systemctl status dnsmasq
```

Vérifier le démarrage automatique :

```bash
systemctl is-enabled dnsmasq
```

Tester la configuration :

```bash
dnsmasq --test
```

Afficher les ports ouverts :

```bash
ss -tulpn | grep dnsmasq
```

Tester la résolution locale :

```bash
dig @127.0.0.1 vmmonitoring.eryann.lan
```

Tester la résolution Internet :

```bash
dig @127.0.0.1 google.com
```

Afficher les journaux :

```bash
journalctl -u dnsmasq -n 50
```

---

# 14. Fichiers importants

| Fichier                   | Rôle                        |
| ------------------------- | --------------------------- |
| `/etc/dnsmasq.conf`       | Configuration principale    |
| `/etc/dnsmasq.d/qai.conf` | Configuration du projet QAI |
| `/etc/hosts`              | Résolution locale           |
| `/etc/resolv.conf`        | DNS amont                   |
| `/var/log/syslog`         | Journaux système            |
| `journalctl -u dnsmasq`   | Journaux DNSMasq            |

---

# 15. Validation

Les vérifications réalisées montrent que :

* DNSMasq est installé ;
* le service est actif ;
* le démarrage automatique est activé ;
* le domaine `eryann.lan` est opérationnel ;
* les enregistrements DNS internes sont correctement résolus ;
* les requêtes Internet sont transférées vers Cloudflare et Google DNS ;
* les règles UFW protègent l'accès au service ;
* la syntaxe de configuration est valide.

Le serveur DNS DNSMasq de VMMonitoring assure correctement la résolution des noms internes et externes nécessaires au fonctionnement de l'infrastructure QAI.
