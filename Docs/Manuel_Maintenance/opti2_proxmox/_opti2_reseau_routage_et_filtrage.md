# Fiche installation et configuration du serveur opti2 pour le réseau et le routage


### Objectif

Cette fiche décrit la procédure complète permettant de reconstruire le serveur **opti2** après une réinstallation de Proxmox VE.

Le serveur assure les fonctions suivantes :

* Hyperviseur Proxmox VE
* Routeur inter-réseaux
* Point d'accès Wi-Fi
* Serveur DHCP
* Relais DNS
* Pare-feu nftables
* Passerelle NAT
* Point de transit vers le serveur distant vmHome

---

# 1. Architecture retenue

L'architecture est basée sur une segmentation des usages afin de limiter les déplacements latéraux et d'appliquer des politiques de sécurité adaptées.

| Réseau         | Adresse          | Rôle               |
| -------------- | ---------------- | ------------------ |
| Infrastructure | 192.168.40.0/24  | Proxmox et VM      |
| IoT            | 192.168.70.0/24  | Boîtiers QAI       |
| Monitoring     | 192.168.71.0/24  | vmmonitoring       |
| Administration | 192.168.72.0/30  | Poste technicien   |
| Public         | 192.168.73.0/24  | Accès utilisateurs |
| Site distant   | 192.168.20.22/32 | vmHome             |

---

# 2. Schéma de routage

```text
                                    INTERNET
                                        |
                               Passerelle LAN
                                192.168.40.1
                                        |
                         vmbr0 - 192.168.40.178/24
                         Réseau Infrastructure
                                        |
         +------------------------------+-----------------------------+
         |                              |                             |
     vmbr1                         wlp2s0                    wlx40ed00ef7c57
  192.168.71.1                  192.168.70.1                 192.168.73.1
   Monitoring                        IoT                         Public
         |                              |                             |
         |                       Boîtiers QAI                 Clients publics
         |
         +------------------+
                            |
                     vmmonitoring
                     192.168.71.10
                  DNS / NTP / MQTT
                            |
                  Route statique
                            |
                     192.168.20.22
                        vmHome


                    wlp2s0_admin
                     192.168.72.1
                   Administration
                            |
                    Poste technicien
```

---

# 3. Politique de filtrage

Le pare-feu nftables applique une politique restrictive :

```text
INPUT   : DROP
FORWARD : DROP
```

Tout flux non explicitement autorisé est refusé.

## Matrice des flux

| Source         | Destination    | Services autorisés                   | Action   |
| -------------- | -------------- | ------------------------------------ | -------- |
| IoT            | vmmonitoring   | DNS, NTP, MQTT TLS, Zabbix           | Autorisé |
| IoT            | Internet       | HTTP, HTTPS, DNS, NTP                | NAT      |
| Administration | Proxmox        | SSH, HTTPS 8006                      | Autorisé |
| Administration | vmmonitoring   | SSH, DNS, HTTP, HTTPS, MQTT TLS, NTP | Autorisé |
| Administration | Internet       | HTTP, HTTPS, DNS, NTP                | NAT      |
| Public         | vmmonitoring   | HTTP, HTTPS, DNS                     | Autorisé |
| Public         | IoT            | Aucun                                | Refusé   |
| Public         | Administration | Aucun                                | Refusé   |
| Public         | Infrastructure | Aucun                                | Refusé   |
| Public         | Internet       | Aucun                                | Refusé   |
| vmmonitoring   | vmHome         | Flux IPsec                           | Autorisé |

---

# 4. Dépendances logicielles

Mettre à jour le système :

```bash
apt update
apt upgrade -y
```

Installer les composants :

```bash
apt install -y nftables dnsmasq hostapd iw wireless-tools
```

| Logiciel | Fonction             |
| -------- | -------------------- |
| hostapd  | Points d'accès Wi-Fi |
| dnsmasq  | DHCP et DNS          |
| nftables | Pare-feu et NAT      |
| iproute2 | Routage              |
| systemd  | Gestion des services |

---

# 5. Configuration réseau

## Fichier

```text
/etc/network/interfaces
```

## Configuration

Copier le contenu validé du fichier de production.

Cette configuration doit créer :

| Interface       | Adresse           |
| --------------- | ----------------- |
| vmbr0           | 192.168.40.178/24 |
| vmbr1           | 192.168.71.1/24   |
| wlp2s0          | 192.168.70.1/24   |
| wlp2s0_admin    | 192.168.72.1/30   |
| wlx40ed00ef7c57 | 192.168.73.1/24   |

Ajouter la route :

```bash
up ip route add 192.168.20.22/32 via 192.168.71.10
```

---

# 6. Activation du routage

Créer :

```text
/etc/sysctl.d/99-qai-routing.conf
```

Contenu :

```text
net.ipv4.ip_forward=1
```

Appliquer :

```bash
sysctl --system
```

Vérifier :

```bash
sysctl net.ipv4.ip_forward
```

---

# 7. Configuration Wi-Fi

## SSID

| SSID             | Réseau          | Usage          |
| ---------------- | --------------- | -------------- |
| mesureQAI        | 192.168.70.0/24 | Boîtiers       |
| mesureQAIAdmin   | 192.168.72.0/30 | Administration |
| mesureQAIClients | 192.168.73.0/24 | Public         |

## Fichiers

```text
/etc/hostapd/hostapd-iot.conf
/etc/hostapd/hostapd-clients.conf
```

Les mots de passe Wi-Fi ne doivent pas être stockés dans la documentation.

Les fichiers doivent être protégés :

```bash
chmod 600 /etc/hostapd/*.conf
```

---

# 8. Services hostapd

Le service générique est désactivé :

```bash
systemctl mask hostapd.service
```

Services utilisés :

```text
/etc/systemd/system/hostapd-iot.service
/etc/systemd/system/hostapd-clients.service
```

Activation :

```bash
systemctl daemon-reload
systemctl enable hostapd-iot.service
systemctl enable hostapd-clients.service
```

---

# 9. Configuration DHCP et DNS

## Fichier

```text
/etc/dnsmasq.conf
```

## Plages DHCP

| Réseau         | Plage                          |
| -------------- | ------------------------------ |
| IoT            | 192.168.70.10 → 192.168.70.100 |
| Administration | 192.168.72.2                   |
| Public         | 192.168.73.10 → 192.168.73.100 |

DNS distribué :

```text
192.168.71.10
```

Vérification :

```bash
dnsmasq --test
```

---

# 10. Configuration nftables

## Fichier

```text
/etc/nftables.conf
```

Le fichier complet est fourni en annexe.

Fonctions assurées :

* Filtrage inter-réseaux
* Protection de Proxmox
* Isolation du réseau public
* NAT des réseaux autorisés
* Autorisation des flux métier

Vérification :

```bash
nft -c -f /etc/nftables.conf
```

---

# 11. NAT

Réseaux traduits :

| Réseau          | NAT |
| --------------- | --- |
| 192.168.70.0/24 | Oui |
| 192.168.72.0/30 | Oui |
| 192.168.71.10   | Oui |
| 192.168.73.0/24 | Non |

Interface de sortie :

```text
vmbr0
```

---


# 12. Vérifications

```bash
ip a
ip route
sysctl net.ipv4.ip_forward
dnsmasq --test
nft list ruleset
systemctl status dnsmasq
systemctl status nftables
systemctl status hostapd-iot.service
systemctl status hostapd-clients.service
```

---

# 13. Fichiers de configuration

| Fichier                                     | Fonction                    |
| ------------------------------------------- | --------------------------- |
| /etc/network/interfaces                     | Interfaces réseau           |
| /etc/sysctl.d/99-qai-routing.conf           | Routage IPv4                |
| /etc/hostapd/hostapd-iot.conf               | Wi-Fi IoT et Administration |
| /etc/hostapd/hostapd-clients.conf           | Wi-Fi Public                |
| /etc/systemd/system/hostapd-iot.service     | Service Wi-Fi IoT           |
| /etc/systemd/system/hostapd-clients.service | Service Wi-Fi Public        |
| /etc/dnsmasq.conf                           | DHCP/DNS                    |
| /etc/nftables.conf                          | Filtrage et NAT             |

---

# 14. Sauvegarde

```bash
tar czf /root/sauvegarde-opti2.tar.gz \
/etc/network/interfaces \
/etc/sysctl.d/99-qai-routing.conf \
/etc/hostapd \
/etc/systemd/system/hostapd-iot.service \
/etc/systemd/system/hostapd-clients.service \
/etc/dnsmasq.conf \
/etc/nftables.conf
```
