## Fichiers de configuration du serveur opti2

Le serveur **opti2** assure les rôles de routeur, passerelle Internet, point d’accès Wi-Fi, serveur DHCP/DNS et pare-feu principal du projet QAI.

---

### Configuration réseau

Fichier :

```text
/etc/network/interfaces
```

```ini
auto lo
iface lo inet loopback

iface nic0 inet manual
iface nic1 inet manual

auto wlp2s0
iface wlp2s0 inet static
    address 192.168.70.1/24

auto vmbr0
iface vmbr0 inet static
    address 192.168.40.178/24
    gateway 192.168.40.1
    bridge-ports nic0
    bridge-stp off
    bridge-fd 0

auto vmbr1
iface vmbr1 inet static
    address 192.168.71.1/24
    bridge-ports none
    bridge-stp off
    bridge-fd 0
    up ip route add 192.168.20.22/32 via 192.168.71.10
    down ip route del 192.168.20.22/32 via 192.168.71.10

auto wlp2s0_admin
iface wlp2s0_admin inet static
    address 192.168.72.1/30

auto wlx40ed00ef7c57
iface wlx40ed00ef7c57 inet static
    address 192.168.73.1/24

source /etc/network/interfaces.d/*
```

Cette configuration définit les interfaces réseau utilisées par opti2 : réseau infrastructure, réseau IoT, réseau de monitoring, réseau administration et réseau public.

---

### Pare-feu et NAT nftables

Fichier :

```text
/etc/nftables.conf
```

```nft
#!/usr/sbin/nft -f

flush ruleset

define LAN = 192.168.40.0/24
define IOT = 192.168.70.0/24
define ADMIN = 192.168.72.0/30
define CLIENTS = 192.168.73.0/24

define PROXMOX = 192.168.40.178
define VM_MONITORING = 192.168.71.10
define VM_REPLICATION = 192.168.40.179
define VM_HOME = 192.168.20.22

table inet filter {
    chain input {
        type filter hook input priority 0;
        policy drop;

        iif "lo" accept
        ct state established,related accept
        ip protocol icmp accept

        udp dport { 67, 68 } accept
        udp dport 53 accept
        tcp dport 53 accept

        ip saddr $ADMIN ip daddr $PROXMOX tcp dport { 22, 8006 } accept
        ip saddr $LAN ip daddr $PROXMOX tcp dport { 22, 8006 } accept
    }

    chain forward {
        type filter hook forward priority 0;
        policy drop;

        ct state established,related accept
        ip protocol icmp accept

        ip saddr $IOT ip daddr $VM_MONITORING tcp dport { 53, 8883, 10050 } accept
        ip saddr $IOT ip daddr $VM_MONITORING udp dport { 53, 123 } accept

        ip saddr $IOT oifname "vmbr0" tcp dport { 53, 80, 443 } accept
        ip saddr $IOT oifname "vmbr0" udp dport { 53, 123 } accept

        ip saddr $VM_MONITORING ip daddr $IOT tcp dport 8883 accept
        ip saddr $VM_MONITORING ip daddr $VM_REPLICATION tcp dport 22 accept

        ip saddr $VM_MONITORING oifname "vmbr0" tcp dport { 53, 80, 443 } accept
        ip saddr $VM_MONITORING oifname "vmbr0" udp dport { 53, 123 } accept

        ip saddr $ADMIN ip daddr $IOT tcp dport { 22, 8883 } accept

        ip saddr $ADMIN ip daddr $VM_MONITORING tcp dport { 22, 53, 80, 443, 8883 } accept
        ip saddr $ADMIN ip daddr $VM_MONITORING udp dport { 53, 123 } accept

        ip saddr $ADMIN ip daddr $PROXMOX tcp dport { 22, 8006 } accept
        ip saddr $ADMIN ip daddr $VM_REPLICATION tcp dport 22 accept

        ip saddr $ADMIN oifname "vmbr0" tcp dport { 53, 80, 443 } accept
        ip saddr $ADMIN oifname "vmbr0" udp dport { 53, 123 } accept

        ip saddr $CLIENTS ip daddr $VM_MONITORING tcp dport { 53, 80, 443 } accept
        ip saddr $CLIENTS ip daddr $VM_MONITORING udp dport 53 accept

        ip saddr $VM_MONITORING oifname "vmbr0" udp dport { 500, 4500 } accept
        ip saddr $VM_MONITORING oifname "vmbr0" tcp dport 22 accept

        ip saddr $VM_REPLICATION ip daddr $VM_HOME tcp dport { 6514, 10051 } accept
        ip saddr $VM_HOME ip daddr $VM_REPLICATION tcp dport 10050 accept

        ip saddr $VM_HOME ip daddr $IOT tcp dport 10050 accept
        ip saddr $IOT ip daddr $VM_HOME tcp dport 10051 accept

        ip saddr $VM_REPLICATION ip daddr $VM_HOME tcp dport 10051 accept
        ip saddr $VM_HOME ip daddr $VM_REPLICATION tcp dport 10050 accept

        ip saddr $VM_HOME ip daddr $VM_REPLICATION ip protocol icmp accept

        ip saddr $IOT ip daddr $VM_HOME accept
        ip saddr $ADMIN ip daddr $VM_HOME accept
        ip saddr $VM_MONITORING ip daddr $VM_HOME accept

        ip saddr $CLIENTS ip daddr $IOT drop
        ip saddr $CLIENTS ip daddr $ADMIN drop
        ip saddr $CLIENTS ip daddr $LAN drop
        ip saddr $CLIENTS oifname "vmbr0" drop
    }
}

table ip nat {
    chain postrouting {
        type nat hook postrouting priority 100;

        ip saddr $IOT oifname "vmbr0" masquerade
        ip saddr $VM_MONITORING oifname "vmbr0" masquerade
        ip saddr $ADMIN oifname "vmbr0" masquerade
    }
}
```

Le fichier nftables applique une politique de filtrage restrictive avec `policy drop`. Les flux autorisés sont déclarés explicitement. La table NAT permet aux réseaux internes IoT, administration et monitoring d’accéder à Internet via l’interface `vmbr0`.

---

### Configuration DHCP et DNS

Fichier :

```text
/etc/dnsmasq.conf
```

```ini
bind-dynamic
domain-needed
bogus-priv

server=/eryann.lan/192.168.71.10

server=1.1.1.1
server=9.9.9.9

interface=wlp2s0
dhcp-range=interface:wlp2s0,192.168.70.10,192.168.70.100,255.255.255.0,24h
dhcp-option=interface:wlp2s0,6,192.168.71.10
dhcp-option=interface:wlp2s0,42,192.168.71.10
dhcp-option=interface:wlp2s0,15,eryann.lan

interface=wlp2s0_admin
dhcp-range=interface:wlp2s0_admin,192.168.72.2,192.168.72.2,255.255.255.252,1h
dhcp-option=interface:wlp2s0_admin,6,192.168.71.10
dhcp-option=interface:wlp2s0_admin,42,192.168.71.10
dhcp-option=interface:wlp2s0_admin,15,eryann.lan

interface=wlx40ed00ef7c57
dhcp-range=interface:wlx40ed00ef7c57,192.168.73.10,192.168.73.100,255.255.255.0,24h
dhcp-option=interface:wlx40ed00ef7c57,6,192.168.71.10
dhcp-option=interface:wlx40ed00ef7c57,15,eryann.lan
```

Le service `dnsmasq` fournit les adresses IP aux clients Wi-Fi. Il transmet aussi les paramètres DNS, NTP et domaine local aux équipements des réseaux IoT, administration et public.

---

### Point d’accès Wi-Fi IoT et administration

Fichier :

```text
/etc/hostapd/hostapd-iot.conf
```

```ini
interface=wlp2s0
driver=nl80211
bssid=e8:6f:38:93:1a:12

ssid=mesureQAI

hw_mode=g
channel=6

wpa=2
wpa_passphrase=<SECRET>
wpa_key_mgmt=WPA-PSK
rsn_pairwise=CCMP
ignore_broadcast_ssid=0
ap_isolate=1

bss=wlp2s0_admin
bssid=e8:6f:38:93:1a:13
ssid=mesureQAIAdmin

wpa=2
wpa_key_mgmt=SAE
rsn_pairwise=CCMP
ieee80211w=2

wpa_passphrase=<SECRET>

ignore_broadcast_ssid=0
ap_isolate=1
```

Ce fichier crée deux SSID sur la même carte Wi-Fi : `mesureQAI` pour les boîtiers IoT et `mesureQAIAdmin` pour les accès techniciens. L’option `ap_isolate=1` empêche les clients connectés au même réseau Wi-Fi de communiquer directement entre eux.

---

### Point d’accès Wi-Fi public

Fichier :

```text
/etc/hostapd/hostapd-clients.conf
```

```ini
interface=wlx40ed00ef7c57
driver=nl80211
ssid=mesureQAIClients
hw_mode=g
channel=11
wpa=2
wpa_passphrase=<SECRET>
wpa_key_mgmt=WPA-PSK
rsn_pairwise=CCMP
ap_isolate=1
```

Ce point d’accès est destiné aux utilisateurs publics. Il donne accès uniquement aux services autorisés, notamment l’interface publique de consultation.

---

### Service systemd du point d’accès IoT

Fichier :

```text
/etc/systemd/system/hostapd-iot.service
```

```ini
[Unit]
Description=Hostapd IoT
After=network.target

[Service]
Type=forking
ExecStart=/usr/sbin/hostapd -B -P /run/hostapd-iot.pid /etc/hostapd/hostapd-iot.conf
ExecStartPost=/usr/sbin/ip addr replace 192.168.72.1/30 dev wlp2s0_admin
PIDFile=/run/hostapd-iot.pid
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Ce service démarre le point d’accès IoT et administration. L’instruction `ExecStartPost` applique l’adresse IP de l’interface virtuelle d’administration après le lancement de `hostapd`.

---

### Service systemd du point d’accès public

Fichier :

```text
/etc/systemd/system/hostapd-clients.service
```

```ini
[Unit]
Description=Hostapd Clients
After=network.target

[Service]
Type=forking
ExecStart=/usr/sbin/hostapd -B -P /run/hostapd-clients.pid /etc/hostapd/hostapd-clients.conf
PIDFile=/run/hostapd-clients.pid
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Ce service démarre le point d’accès public `mesureQAIClients`.

---

### Synthèse des fichiers opti2

| Fichier                                       | Rôle                                                    |
| --------------------------------------------- | ------------------------------------------------------- |
| `/etc/network/interfaces`                     | Configuration des interfaces réseau et routes statiques |
| `/etc/nftables.conf`                          | Filtrage réseau et NAT                                  |
| `/etc/dnsmasq.conf`                           | DHCP, DNS et options réseau                             |
| `/etc/hostapd/hostapd-iot.conf`               | SSID IoT et administration                              |
| `/etc/hostapd/hostapd-clients.conf`           | SSID public                                             |
| `/etc/systemd/system/hostapd-iot.service`     | Service du point d’accès IoT/admin                      |
| `/etc/systemd/system/hostapd-clients.service` | Service du point d’accès public                         |
