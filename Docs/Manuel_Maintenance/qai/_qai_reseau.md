# Fiche configuration réseau du boîtier QAI Raspberry Pi

## Présentation

Le boîtier QAI utilise une connexion Wi-Fi pour communiquer avec le serveur de supervision via MQTT sécurisé. La configuration réseau est gérée par **NetworkManager** et l'adresse IP est attribuée dynamiquement par un serveur DHCP.

Cette configuration permet au boîtier de s'intégrer automatiquement au réseau sans nécessiter de paramétrage manuel de l'adresse IP.

---

# Configuration actuelle

| Paramètre               | Valeur              |
| ----------------------- | ------------------- |
| Nom d'hôte              | `qai-dd1644`        |
| Interface réseau active | `wlan0`             |
| Type de connexion       | Wi-Fi               |
| SSID                    | `mesureQAI`         |
| Adresse MAC             | `d8:3a:dd:dd:16:44` |
| Adresse IPv4            | `192.168.70.13`     |
| Masque réseau           | `255.255.255.0`     |
| Passerelle par défaut   | `192.168.70.1`      |
| DNS                     | `192.168.71.10`     |
| Domaine DNS             | `eryann.lan`        |
| Attribution IP          | DHCP                |

---

# Architecture réseau

```text
+-------------------+
|  Boîtier QAI      |
|  qai-dd1644       |
|  192.168.70.13    |
+---------+---------+
          |
          | Wi-Fi
          |
+---------+---------+
| Point d'accès     |
| mesureQAI         |
| 192.168.70.1      |
+---------+---------+
          |
          |
+---------+---------+
| Serveur DNS       |
| 192.168.71.10     |
+-------------------+
```

---

# Fichiers de configuration

## Configuration Wi-Fi
Création de la connexion au départ avec : 

```bash
 nmcli dev wifi connect "mesureQAI" password "xxxxxxxx"
```


Le fichier suiviant est créé par la commande précédente :

```bash
/etc/NetworkManager/system-connections/mesureQAI.nmconnection
```

configuration :

```ini
[connection]
id=mesureQAI
uuid=xxxxxxxxxxxxxxxxxx
type=wifi
interface-name=wlan0

[wifi]
mode=infrastructure
ssid=mesureQAI

[wifi-security]
auth-alg=open
key-mgmt=wpa-psk
psk=xxxxxxxxxxxxxxxxxxxxxxxxxxxx

[ipv4]
method=auto

[ipv6]
addr-gen-mode=default
method=auto
```

### Description des paramètres

| Paramètre      | Rôle                               |
| -------------- | ---------------------------------- |
| id             | Nom de la connexion                |
| type           | Type de connexion réseau           |
| interface-name | Interface utilisée                 |
| ssid           | Nom du réseau Wi-Fi                |
| key-mgmt       | Méthode d'authentification         |
| method=auto    | Obtention de l'adresse IP par DHCP |

---

## Résolution DNS

Fichier :

```bash
/etc/resolv.conf
```

Contenu observé :

```text
search eryann.lan
nameserver 192.168.71.10
```

---

## Nom d'hôte

Fichier :

```bash
/etc/hostname
```

Contenu :

```text
qai-dd1644
```

---

## Résolution locale

Fichier :

```bash
/etc/hosts
```

Permet l'association entre les noms d'hôtes et les adresses IP locales.

---

# Paramètres DHCP reçus

Le serveur DHCP fournit automatiquement :

```text
Adresse IP : 192.168.70.13
Masque : 255.255.255.0
Passerelle : 192.168.70.1
DNS : 192.168.71.10
Nom de domaine : eryann.lan
Durée du bail : 86400 secondes
```

---

# Commandes de contrôle

## Vérifier l'état des interfaces

```bash
ip link
```

Résultat attendu :

```text
wlan0 UP
```

---

## Vérifier l'adresse IP

```bash
ip addr show wlan0
```

Résultat attendu :

```text
inet 192.168.70.13/24
```

---

## Vérifier la table de routage

```bash
ip route
```

Résultat attendu :

```text
default via 192.168.70.1 dev wlan0
```

---

## Vérifier le réseau Wi-Fi utilisé

```bash
iwgetid
```

Résultat attendu :

```text
ESSID:"mesureQAI"
```

---

## Vérifier la configuration NetworkManager

```bash
nmcli connection show "mesureQAI"
```

Points à contrôler :

```text
GENERAL.STATE : activated
ipv4.method : auto
IP4.ADDRESS : 192.168.70.13/24
IP4.GATEWAY : 192.168.70.1
IP4.DNS : 192.168.71.10
```

---

## Vérifier la résolution DNS

```bash
cat /etc/resolv.conf
```

Résultat attendu :

```text
nameserver 192.168.71.10
```

---

## Tester la connectivité vers la passerelle

```bash
ping -c 4 192.168.70.1
```

Critère de validation :

```text
0 % packet loss
```

---

## Tester l'accès Internet

```bash
ping -c 4 8.8.8.8
```

Critère de validation :

```text
0 % packet loss
```

---

## Tester la résolution DNS

```bash
ping -c 4 google.fr
```

Critère de validation :

```text
Résolution du nom réussie
```

---

# Éléments de contrôle lors de la maintenance

## Contrôle physique

* Raspberry Pi alimenté.
* Interface Wi-Fi active.
* Aucun câble Ethernet requis.

## Contrôle réseau

Vérifier :

* connexion au SSID `mesureQAI` ;
* obtention d'une adresse IP ;
* présence de la passerelle ;
* présence du serveur DNS ;
* accès au réseau local.

## Contrôle des services

Vérifier que NetworkManager est actif :

```bash
systemctl status NetworkManager
```

Vérifier les journaux réseau :

```bash
journalctl -u NetworkManager
```

---

# Fichiers importants à retenir

| Fichier                                                 | Rôle                           |
| ------------------------------------------------------- | ------------------------------ |
| `/etc/NetworkManager/system-connections/*.nmconnection` | Configuration Wi-Fi            |
| `/etc/resolv.conf`                                      | Configuration DNS              |
| `/etc/hostname`                                         | Nom d'hôte du système          |
| `/etc/hosts`                                            | Résolution locale              |
| `/var/lib/NetworkManager/`                              | Base de données NetworkManager |

---

# Synthèse

Le boîtier QAI utilise l'interface **wlan0** pour se connecter au réseau Wi-Fi **mesureQAI**. La configuration IP est obtenue automatiquement par DHCP via **NetworkManager**. Le boîtier reçoit l'adresse **192.168.70.13**, utilise la passerelle **192.168.70.1** et le serveur DNS **192.168.71.10**. Cette configuration assure la communication avec le serveur de supervision et l'infrastructure MQTT du projet QAI.
