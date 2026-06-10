# Fiche vmmonitoring - Mise en œuvre du tunnel VPN IPsec

## Présentation

Afin de sécuriser les échanges entre le site principal hébergeant la supervision QAI et le site distant de sauvegarde, un tunnel VPN IPsec a été mis en place entre les serveurs **vmmonitoring** et **vmHome**.

La solution retenue repose sur **StrongSwan** utilisant le protocole **IKEv2** avec authentification par clé pré-partagée (PSK).

Le tunnel permet notamment :

* la réplication sécurisée des journaux système ;
* les échanges avec le serveur Zabbix distant ;
* les accès d'administration autorisés ;
* la protection des flux transitant entre les deux sites.

---

# Architecture

| Équipement                   | Adresse IP    |
| ---------------------------- | ------------- |
| vmmonitoring                 | 192.168.71.10 |
| Passerelle du site principal | 192.168.71.1  |
| vmHome                       | 192.168.20.22 |
| Adresse WAN du site distant  | 192.168.40.1  |

```text
                    Internet
                        |
                192.168.40.1
                    vmHome
                        |
                    IPsec
                        |
                192.168.71.10
                 vmmonitoring
                        |
       +----------------+----------------+
       |                |                |
192.168.70.0/24 192.168.72.0/30 192.168.40.179
     IoT        Administration  vmreplication
```

---

# Configuration réseau vmmonitoring

## Adresse IP

Interface :

```text
ens18
```

Adresse :

```text
192.168.71.10/24
```

Passerelle :

```text
192.168.71.1
```

Route par défaut :

```bash
default via 192.168.71.1 dev ens18
```

---

# Installation de StrongSwan

## Installation

```bash
apt update
apt install strongswan strongswan-swanctl
```

## Vérification

```bash
systemctl status strongswan
```

Résultat attendu :

```text
active (running)
```

---

# Configuration du tunnel sur vmmonitoring

## Fichier

```text
/etc/swanctl/conf.d/site-to-site.conf
```

## Configuration

```ini
connections {
    vmmonitoring-to-vmhome {
        version = 2
        local_addrs = 192.168.71.10
        remote_addrs = 192.168.40.1

        proposals = aes256-sha256-modp2048
        dpd_delay = 30s

        local {
            auth = psk
            id = vmmonitoring
        }

        remote {
            auth = psk
            id = vmhome
        }

        children {
            tunnel {
                local_ts = 192.168.71.10/32,\
                           192.168.70.0/24,\
                           192.168.72.0/30,\
                           192.168.71.1/32,\
                           192.168.40.179/32

                remote_ts = 192.168.20.22/32

                esp_proposals = aes256-sha256

                start_action = start
                close_action = start
                dpd_action = start
            }
        }
    }
}
```

---

# Configuration du tunnel sur vmHome

## Fichier

```text
/etc/swanctl/conf.d/site-to-site.conf
```

## Configuration

```ini
connections {
    vmhome-to-vmmonitoring {
        version = 2
        local_addrs = 192.168.40.1
        remote_addrs = 192.168.71.10

        proposals = aes256-sha256-modp2048
        dpd_delay = 30s

        local {
            auth = psk
            id = vmhome
        }

        remote {
            auth = psk
            id = vmmonitoring
        }

        children {
            tunnel {
                local_ts = 192.168.20.22/32

                remote_ts = 192.168.71.10/32,\
                            192.168.70.0/24,\
                            192.168.72.0/30,\
                            192.168.71.1/32,\
                            192.168.40.179/32

                esp_proposals = aes256-sha256

                start_action = start
                close_action = start
                dpd_action = start
            }
        }
    }
}
```

---

# Paramètres cryptographiques

## IKE

```text
IKEv2
AES256
SHA256
MODP2048
```

Configuration :

```ini
proposals = aes256-sha256-modp2048
```

## ESP

```text
AES256
SHA256
```

Configuration :

```ini
esp_proposals = aes256-sha256
```

---

# Authentification

Méthode :

```text
PSK (Pre Shared Key)
```

Les identifiants utilisés sont :

```text
vmmonitoring
vmhome
```

La clé partagée n'est pas documentée pour des raisons de sécurité.

---

# Configuration UFW sur vmmonitoring

## Politique générale

```text
deny incoming
allow outgoing
deny routed
```

## Services autorisés

| Port       | Service      | Origine                       |
| ---------- | ------------ | ----------------------------- |
| 22/TCP     | SSH          | 192.168.72.0/30               |
| 53/TCP UDP | DNS          | Réseaux internes              |
| 80/TCP     | HTTP         | Réseaux internes              |
| 443/TCP    | HTTPS        | Réseaux internes              |
| 123/UDP    | NTP          | Réseaux IoT et Administration |
| 8883/TCP   | MQTT TLS     | 192.168.70.0/24               |
| 3306/TCP   | MariaDB      | 192.168.20.22                 |
| 10050/TCP  | Agent Zabbix | vmHome et IoT                 |

## Règles de transfert vers vmHome

### Syslog TLS

```text
192.168.70.0/24 -> 192.168.20.22:6514
192.168.71.1 -> 192.168.20.22:6514
192.168.40.179 -> 192.168.20.22:6514
```

### HTTPS

```text
192.168.70.0/24 -> 192.168.20.22:443
192.168.72.0/30 -> 192.168.20.22:443
192.168.71.1 -> 192.168.20.22:443
```

### Administration

```text
192.168.72.0/30 -> 192.168.20.22:22
```

### Zabbix

```text
192.168.70.0/24 -> 192.168.20.22:10051
192.168.40.179 -> 192.168.20.22:10051
192.168.20.22 -> 192.168.70.0/24:10050
192.168.20.22 -> 192.168.40.179:10050
```

---

# Vérification du tunnel

## Affichage des connexions

```bash
sudo swanctl --list-conns
```

## Affichage des associations de sécurité

```bash
sudo swanctl --list-sas
```

Résultat attendu :

```text
ESTABLISHED
IKEv2
INSTALLED
```

## Vérification du service

```bash
systemctl status strongswan
```

Résultat attendu :

```text
active (running)
```

## Vérification des politiques IPsec

```bash
sudo ip xfrm state
```

Les algorithmes observés doivent être :

```text
AES_CBC_256
HMAC_SHA2_256_128
```

## Vérification des ports IKE

```bash
sudo ss -tulpen | grep -E '500|4500'
```

Résultat attendu :

```text
UDP 500
UDP 4500
```

---

# Fichiers de configuration importants

| Fichier                               | Fonction                          |
| ------------------------------------- | --------------------------------- |
| /etc/swanctl/conf.d/site-to-site.conf | Configuration du tunnel           |
| /etc/swanctl/swanctl.conf             | Configuration générale StrongSwan |
| /etc/ufw/*                            | Règles du pare-feu                |
| /etc/network/interfaces               | Configuration réseau              |
| /var/log/syslog                       | Journaux système                  |
| journalctl -u strongswan              | Journaux IPsec                    |

---

# Bilan

Le tunnel IPsec assure la protection des communications entre vmmonitoring et vmHome grâce à :

* l'utilisation d'IKEv2 ;
* le chiffrement AES-256 ;
* l'authentification par PSK ;
* le contrôle des flux par UFW ;
* le redémarrage automatique du tunnel en cas de coupure grâce au DPD ;
* la sécurisation des flux Syslog, HTTPS et Zabbix entre les deux sites.

Cette architecture garantit la confidentialité, l'intégrité et l'authenticité des échanges entre les infrastructures du projet QAI.
