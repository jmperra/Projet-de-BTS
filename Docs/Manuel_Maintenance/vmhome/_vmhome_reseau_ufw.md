# Fiche configuration réseau et pare-feu - vmHome

# 1. Présentation

La machine **vmHome** constitue le serveur central de l'infrastructure d'administration et de supervision du projet.

Elle héberge plusieurs services critiques :

* serveur GLPI ;
* serveur Zabbix ;
* serveur VPN IPsec ;
* collecteur Syslog TLS ;
* serveur Web Apache ;
* conteneurs Docker associés aux applications.

L'objectif de cette configuration est de fournir une connectivité réseau fiable tout en limitant l'exposition des services au strict nécessaire.

---

# 2. Informations générales

| Paramètre            | Valeur                       |
| -------------------- | ---------------------------- |
| Nom de la machine    | vmHome                       |
| Système              | Debian GNU/Linux 13 (Trixie) |
| Architecture         | x86_64                       |
| Virtualisation       | KVM                          |
| Interface principale | ens18                        |

---

# 3. Configuration réseau statique

La machine utilise une adresse IPv4 fixe afin de garantir l'accessibilité permanente des services.

## Fichier de configuration

```text
/etc/network/interfaces
```

Configuration appliquée :

```ini
allow-hotplug ens18
iface ens18 inet static
    address 192.168.20.22/24
    gateway 192.168.20.1
    dns-nameservers 1.1.1.1 8.8.8.8
```

## Paramètres réseau

| Paramètre      | Valeur          |
| -------------- | --------------- |
| Adresse IP     | 192.168.20.22   |
| Masque         | /24             |
| Réseau         | 192.168.20.0/24 |
| Passerelle     | 192.168.20.1    |
| DNS primaire   | 1.1.1.1         |
| DNS secondaire | 8.8.8.8         |

---

# 4. Vérification de la configuration IP

## Afficher les interfaces

```bash
ip addr
```

## Vérifier l'adresse IP

```bash
ip addr show ens18
```

## Vérifier la passerelle

```bash
ip route
```

Résultat attendu :

```text
default via 192.168.20.1 dev ens18
```

---

# 5. Services réseau hébergés

La machine héberge plusieurs services accessibles depuis le réseau.

## Services système

| Service         | Port      |
| --------------- | --------- |
| SSH             | 22/TCP    |
| Apache HTTP     | 80/TCP    |
| Apache HTTPS    | 443/TCP   |
| Syslog TLS      | 6514/TCP  |
| Agent Zabbix    | 10050/TCP |
| VPN IPsec IKE   | 500/UDP   |
| VPN IPsec NAT-T | 4500/UDP  |

## Services Docker

| Service       | Port exposé |
| ------------- | ----------- |
| GLPI          | 8080/TCP    |
| Zabbix Web    | 8081/TCP    |
| Zabbix HTTPS  | 8443/TCP    |
| Zabbix Server | 10051/TCP   |

---

# 6. Architecture Docker

La machine utilise plusieurs réseaux Docker isolés.

## Réseaux observés

| Réseau Docker  | Adresse         |
| -------------- | --------------- |
| docker0        | 172.17.0.0/16   |
| Réseau Zabbix  | 172.16.238.0/24 |
| Réseau Docker  | 172.16.239.0/24 |
| Réseau Docker  | 172.16.240.0/24 |
| Réseau GLPI    | 172.20.0.0/16   |
| Réseau interne | 172.24.0.0/16   |

Ces réseaux permettent d'isoler les conteneurs tout en limitant les communications directes.

---

# 7. Conteneurs déployés

## GLPI

```text
glpi-glpi-1
```

Port publié :

```text
8080 -> 80
```

## Base de données GLPI

```text
glpi-db-1
```

Base MySQL interne uniquement.

## Zabbix Server

```text
zabbix-zabbix-server-1
```

Port publié :

```text
10051
```

## Interface Web Zabbix

```text
zabbix-zabbix-web-nginx-mysql-1
```

Ports publiés :

```text
8081 -> 8080
8443 -> 8443
```

## Base de données Zabbix

```text
zabbix-mysql-server-1
```

Base MySQL interne uniquement.

---

# 8. Configuration du pare-feu UFW

## État du pare-feu

```bash
ufw status verbose
```

Configuration observée :

```text
Status: active
Default: deny (incoming), allow (outgoing), deny (routed)
```

Cette politique applique le principe du moindre privilège.

---

# 9. Règles UFW configurées

## Administration

```text
22/TCP
```

Accès SSH.

## VPN IPsec

```text
500/UDP
4500/UDP
```

Utilisés par StrongSwan.

## Syslog TLS

```text
6514/TCP
```

Autorisé uniquement depuis :

```text
192.168.70.0/24
192.168.71.1
192.168.71.10
192.168.40.179
```

## Services Web

```text
80/TCP
443/TCP
8081/TCP
```

## Supervision

Agent Zabbix :

```text
10050/TCP
```

Autorisé depuis :

```text
172.16.238.0/24
172.16.239.0/24
```

Serveur Zabbix :

```text
10051/TCP
```

Autorisé depuis :

```text
192.168.70.0/24
192.168.71.10
```

---

# 10. Vérification des services à l'écoute

Afficher les ports ouverts :

```bash
ss -tulpn
```

Cette commande permet de vérifier :

* les services actifs ;
* les ports exposés ;
* les processus associés.

---

# 11. Vérification du pare-feu

## Afficher les règles UFW

```bash
ufw status verbose
```

## Afficher les règles créées

```bash
ufw show added
```

## Afficher les règles nftables

```bash
nft list ruleset
```

---

# 12. Vérification de la connectivité

## Test de la passerelle

```bash
ping -c 4 192.168.20.1
```

## Test DNS

```bash
ping -c 4 google.fr
```

## Test Internet

```bash
ping -c 4 8.8.8.8
```

---

# 13. Analyse de sécurité

Plusieurs mesures renforcent la sécurité de la machine :

* adressage IP statique ;
* filtrage réseau UFW ;
* politique restrictive par défaut ;
* segmentation des réseaux Docker ;
* limitation des accès Syslog ;
* limitation des accès Zabbix ;
* séparation des bases de données dans des conteneurs dédiés ;
* utilisation d'HTTPS pour les interfaces Web ;
* utilisation d'IPsec pour les tunnels VPN.

---

# 14. Points d'amélioration

Une ancienne règle Fail2Ban relative à Node-RED est encore présente dans nftables :

```text
table inet f2b-table
set addr-set-nodered
```

Or aucun service Node-RED n'est installé sur vmHome.

Il est recommandé de :

* supprimer la jail Node-RED ;
* recharger Fail2Ban ;
* vérifier la suppression des règles nftables inutilisées.

---

# 15. Fichiers importants

| Fichier                       | Rôle                    |
| ----------------------------- | ----------------------- |
| `/etc/network/interfaces`     | Configuration réseau    |
| `/etc/ufw/user.rules`         | Règles UFW IPv4         |
| `/etc/ufw/user6.rules`        | Règles UFW IPv6         |
| `/etc/default/ufw`            | Paramètres UFW          |
| `/etc/docker/daemon.json`     | Configuration Docker    |
| `/etc/ipsec.conf`             | Configuration VPN IPsec |
| `/etc/ipsec.secrets`          | Secrets VPN             |
| `/etc/apache2/sites-enabled/` | Sites Web Apache        |

---

# 16. Synthèse

La machine **vmHome** constitue le point central des services d'administration du projet. Elle dispose d'une configuration réseau statique, d'un filtrage UFW restrictif et d'une segmentation réseau via Docker.

Les services exposés sont limités aux besoins fonctionnels du projet : administration SSH, supervision Zabbix, gestion de parc GLPI, collecte Syslog et accès VPN sécurisé.

L'ensemble de ces mesures contribue à renforcer la disponibilité, la sécurité et la maintenabilité de l'infrastructure.
