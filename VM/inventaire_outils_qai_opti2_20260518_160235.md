# Inventaire QAI/E6

- Date : Mon May 18 04:02:35 PM CEST 2026
- Machine : opti2.eryann.lan
- Utilisateur : root


# Système

```
PRETTY_NAME="Debian GNU/Linux 13 (trixie)"
VERSION="13 (trixie)"
Linux opti2 7.0.2-2-pve #1 SMP PREEMPT_DYNAMIC PMX 7.0.2-2 (2026-05-08T06:08Z) x86_64 GNU/Linux
```


# Services actifs

```
  UNIT                     LOAD   ACTIVE SUB     DESCRIPTION
  chrony.service           loaded active running chrony, an NTP client/server
  cron.service             loaded active running Regular background program processing daemon
  dbus.service             loaded active running D-Bus System Message Bus
  dm-event.service         loaded active running Device-mapper event daemon
  dnsmasq.service          loaded active running dnsmasq - A lightweight DHCP and caching DNS server
  getty@tty1.service       loaded active running Getty on tty1
  hostapd-clients.service  loaded active running Hostapd Clients
  hostapd-iot.service      loaded active running Hostapd IoT
  ksmtuned.service         loaded active running Kernel Samepage Merging (KSM) Tuning Daemon
  lxc-monitord.service     loaded active running LXC Container Monitoring Daemon
  lxcfs.service            loaded active running FUSE filesystem for LXC
  nfs-blkmap.service       loaded active running pNFS block layout mapping daemon
  postfix.service          loaded active running Postfix Mail Transport Agent (main/default instance)
  proxmox-firewall.service loaded active running Proxmox nftables firewall
  pve-cluster.service      loaded active running The Proxmox VE cluster filesystem
  pve-firewall.service     loaded active running Proxmox VE firewall
  pve-ha-crm.service       loaded active running PVE Cluster HA Resource Manager Daemon
  pve-ha-lrm.service       loaded active running PVE Local HA Resource Manager Daemon
  pve-lxc-syscalld.service loaded active running Proxmox VE LXC Syscall Daemon
  pvedaemon.service        loaded active running PVE API Daemon
  pvefw-logger.service     loaded active running Proxmox VE firewall logger
  pveproxy.service         loaded active running PVE API Proxy Server
  pvescheduler.service     loaded active running Proxmox VE scheduler
  pvestatd.service         loaded active running PVE Status Daemon
  qmeventd.service         loaded active running PVE Qemu Event Daemon
  rpcbind.service          loaded active running RPC bind portmap service
  rrdcached.service        loaded active running Data caching daemon for rrdtool
  smartmontools.service    loaded active running Self Monitoring and Reporting Technology (SMART) Daemon
  spiceproxy.service       loaded active running PVE SPICE Proxy Server
  ssh.service              loaded active running OpenBSD Secure Shell server
  systemd-journald.service loaded active running Journal Service
  systemd-logind.service   loaded active running User Login Management
  systemd-udevd.service    loaded active running Rule-based Manager for Device Events and Files
  user@0.service           loaded active running User Manager for UID 0
  watchdog-mux.service     loaded active running Proxmox VE watchdog multiplexer
  zfs-zed.service          loaded active running ZFS Event Daemon (zed)

Legend: LOAD   → Reflects whether the unit definition was properly loaded.
        ACTIVE → The high-level unit activation state, i.e. generalization of SUB.
        SUB    → The low-level unit activation state, values depend on unit type.

36 loaded units listed.
```


# Services activés

```
UNIT FILE                              STATE   PRESET
apparmor.service                       enabled enabled
blk-availability.service               enabled enabled
chrony.service                         enabled enabled
console-setup.service                  enabled enabled
corosync.service                       enabled enabled
cron.service                           enabled enabled
dnsmasq.service                        enabled enabled
e2scrub_reap.service                   enabled enabled
getty@.service                         enabled enabled
grub-common.service                    enabled enabled
hostapd-clients.service                enabled enabled
hostapd-iot.service                    enabled enabled
keyboard-setup.service                 enabled enabled
ksmtuned.service                       enabled enabled
lvm2-monitor.service                   enabled enabled
lxc-monitord.service                   enabled enabled
lxc-net.service                        enabled enabled
lxc.service                            enabled enabled
lxcfs.service                          enabled enabled
netavark-dhcp-proxy.service            enabled enabled
netavark-firewalld-reload.service      enabled enabled
netfilter-persistent.service           enabled enabled
networking.service                     enabled enabled
nfs-blkmap.service                     enabled enabled
nftables.service                       enabled enabled
open-iscsi.service                     enabled enabled
postfix.service                        enabled enabled
proxmox-boot-cleanup.service           enabled enabled
proxmox-firewall.service               enabled enabled
pve-cluster.service                    enabled enabled
pve-firewall-commit.service            enabled enabled
pve-firewall.service                   enabled enabled
pve-guests.service                     enabled enabled
pve-ha-crm.service                     enabled enabled
pve-ha-lrm.service                     enabled enabled
pve-lxc-syscalld.service               enabled enabled
pve-query-machine-capabilities.service enabled enabled
pve-sdn-commit.service                 enabled enabled
pvebanner.service                      enabled enabled
pvedaemon.service                      enabled enabled
pvefw-logger.service                   enabled enabled
pvenetcommit.service                   enabled enabled
pveproxy.service                       enabled enabled
pvescheduler.service                   enabled enabled
pvestatd.service                       enabled enabled
qai-ipforward.service                  enabled enabled
qmeventd.service                       enabled enabled
rbdmap.service                         enabled enabled
rpcbind.service                        enabled enabled
rrdcached.service                      enabled enabled
smartmontools.service                  enabled enabled
spiceproxy.service                     enabled enabled
ssh.service                            enabled enabled
sshd-keygen.service                    enabled enabled
systemd-pstore.service                 enabled enabled
wtmpdb-update-boot.service             enabled enabled
zfs-import-cache.service               enabled enabled
zfs-mount.service                      enabled enabled
zfs-share.service                      enabled enabled
zfs-volume-wait.service                enabled enabled
zfs-zed.service                        enabled enabled

61 unit files listed.
```


# Versions principales


## python3 --version

```
Python 3.13.5
```


## pip3 --version

```
bash: line 1: pip3: command not found
```


## mosquitto -h | head -n 3

```
bash: line 1: mosquitto: command not found
```


## mariadb --version

```
bash: line 1: mariadb: command not found
```


## node-red --version

```
bash: line 1: node-red: command not found
```


## openssl version

```
OpenSSL 3.5.5 27 Jan 2026 (Library: OpenSSL 3.5.5 27 Jan 2026)
```


## ssh -V

```
OpenSSH_10.0p2 Debian-7+deb13u2, OpenSSL 3.5.5 27 Jan 2026
```


## ufw version

```
bash: line 1: ufw: command not found
```


## fail2ban-client version

```
bash: line 1: fail2ban-client: command not found
```


# Environnements virtuels


## /opt/qai/venv315

Non trouvé


## /opt/qaimonitor/venv

Non trouvé


# Réseau

```
lo               UNKNOWN        127.0.0.1/8 ::1/128 
nic0             UP             
wlx40ed00ef7c57  UP             192.168.73.1/24 fe80::42ed:ff:feef:7c57/64 
wlp2s0           UP             192.168.70.1/24 fe80::ea6f:38ff:fe93:1a12/64 
vmbr0            UP             192.168.40.178/24 fe80::8e04:baff:fe9c:8dfe/64 
vmbr1            UP             192.168.71.1/24 fe80::20e9:2cff:fe84:5b74/64 
tap101i0         UNKNOWN        
fwbr101i0        UP             
fwpr101p0@fwln101i0 UP             
fwln101i0@fwpr101p0 UP             
tap102i0         UNKNOWN        
fwbr102i0        UP             
fwpr102p0@fwln102i0 UP             
fwln102i0@fwpr102p0 UP             
wlp2s0_admin     UP             192.168.72.1/30 fe80::ea6f:38ff:fe93:1a13/64 

default via 192.168.40.1 dev vmbr0 proto kernel onlink 
192.168.40.0/24 dev vmbr0 proto kernel scope link src 192.168.40.178 
192.168.70.0/24 dev wlp2s0 proto kernel scope link src 192.168.70.1 
192.168.71.0/24 dev vmbr1 proto kernel scope link src 192.168.71.1 
192.168.72.0/30 dev wlp2s0_admin proto kernel scope link src 192.168.72.1 
192.168.73.0/24 dev wlx40ed00ef7c57 proto kernel scope link src 192.168.73.1 
```


# Ports en écoute

```
Netid State  Recv-Q Send-Q                             Local Address:Port Peer Address:PortProcess                                                                                                                                                                                                                                                     
udp   UNCONN 0      0                                   192.168.72.1:53        0.0.0.0:*    users:(("dnsmasq",pid=969,fd=18))                                                                                                                                             uid:999 ino:74767 sk:4001 cgroup:/system.slice/dnsmasq.service <->           
udp   UNCONN 0      0                                      127.0.0.1:53        0.0.0.0:*    users:(("dnsmasq",pid=969,fd=10))                                                                                                                                             ino:15368 sk:10b6 cgroup:/system.slice/dnsmasq.service <->                   
udp   UNCONN 0      0                                   192.168.73.1:53        0.0.0.0:*    users:(("dnsmasq",pid=969,fd=8))                                                                                                                                              ino:15366 sk:10b7 cgroup:/system.slice/dnsmasq.service <->                   
udp   UNCONN 0      0                                   192.168.70.1:53        0.0.0.0:*    users:(("dnsmasq",pid=969,fd=6))                                                                                                                                              ino:15364 sk:10b8 cgroup:/system.slice/dnsmasq.service <->                   
udp   UNCONN 0      0                                        0.0.0.0:67        0.0.0.0:*    users:(("dnsmasq",pid=969,fd=4))                                                                                                                                              ino:15361 sk:10b9 cgroup:/system.slice/dnsmasq.service <->                   
udp   UNCONN 0      0                                        0.0.0.0:111       0.0.0.0:*    users:(("rpcbind",pid=632,fd=5),("systemd",pid=1,fd=44))                                                                                                                      ino:7302 sk:10ba cgroup:/system.slice/rpcbind.socket <->                     
udp   UNCONN 0      0                                      127.0.0.1:323       0.0.0.0:*    users:(("chronyd",pid=823,fd=5))                                                                                                                                              ino:8065 sk:10bb cgroup:/system.slice/chrony.service <->                     
udp   UNCONN 0      0             [fe80::ea6f:38ff:fe93:1a12]%wlp2s0:53           [::]:*    users:(("dnsmasq",pid=969,fd=22))                                                                                                                                             uid:999 ino:74780 sk:4002 cgroup:/system.slice/dnsmasq.service v6only:1 <->  
udp   UNCONN 0      0       [fe80::ea6f:38ff:fe93:1a13]%wlp2s0_admin:53           [::]:*    users:(("dnsmasq",pid=969,fd=20))                                                                                                                                             uid:999 ino:74770 sk:4003 cgroup:/system.slice/dnsmasq.service v6only:1 <->  
udp   UNCONN 0      0      [fe80::42ed:ff:feef:7c57]%wlx40ed00ef7c57:53           [::]:*    users:(("dnsmasq",pid=969,fd=24))                                                                                                                                             uid:999 ino:11763 sk:10bc cgroup:/system.slice/dnsmasq.service v6only:1 <->  
udp   UNCONN 0      0                                          [::1]:53           [::]:*    users:(("dnsmasq",pid=969,fd=12))                                                                                                                                             ino:15370 sk:10bf cgroup:/system.slice/dnsmasq.service v6only:1 <->          
udp   UNCONN 0      0                                           [::]:111          [::]:*    users:(("rpcbind",pid=632,fd=7),("systemd",pid=1,fd=46))                                                                                                                      ino:3204 sk:10c0 cgroup:/system.slice/rpcbind.socket v6only:1 <->            
udp   UNCONN 0      0                                          [::1]:323          [::]:*    users:(("chronyd",pid=823,fd=6))                                                                                                                                              ino:8066 sk:10c1 cgroup:/system.slice/chrony.service v6only:1 <->            
tcp   LISTEN 0      32                                     127.0.0.1:53        0.0.0.0:*    users:(("dnsmasq",pid=969,fd=11))                                                                                                                                             ino:15369 sk:4004 cgroup:/system.slice/dnsmasq.service <->                   
tcp   LISTEN 0      100                                    127.0.0.1:25        0.0.0.0:*    users:(("master",pid=1117,fd=13))                                                                                                                                             ino:15416 sk:4005 cgroup:/system.slice/postfix.service <->                   
tcp   LISTEN 0      4096                                   127.0.0.1:85        0.0.0.0:*    users:(("pvedaemon worke",pid=63529,fd=6),("pvedaemon worke",pid=62303,fd=6),("pvedaemon worke",pid=58281,fd=6),("pvedaemon",pid=1191,fd=6))                                  ino:14497 sk:4006 cgroup:/system.slice/pvedaemon.service <->                 
tcp   LISTEN 0      32                                  192.168.73.1:53        0.0.0.0:*    users:(("dnsmasq",pid=969,fd=9))                                                                                                                                              ino:15367 sk:4007 cgroup:/system.slice/dnsmasq.service <->                   
tcp   LISTEN 0      32                                  192.168.72.1:53        0.0.0.0:*    users:(("dnsmasq",pid=969,fd=19))                                                                                                                                             uid:999 ino:74768 sk:4008 cgroup:/system.slice/dnsmasq.service <->           
tcp   LISTEN 0      4096                                     0.0.0.0:111       0.0.0.0:*    users:(("rpcbind",pid=632,fd=4),("systemd",pid=1,fd=43))                                                                                                                      ino:8288 sk:4009 cgroup:/system.slice/rpcbind.socket <->                     
tcp   LISTEN 0      128                                      0.0.0.0:22        0.0.0.0:*    users:(("sshd",pid=1003,fd=6))                                                                                                                                                ino:13411 sk:400a cgroup:/system.slice/ssh.service <->                       
tcp   LISTEN 0      32                                  192.168.70.1:53        0.0.0.0:*    users:(("dnsmasq",pid=969,fd=7))                                                                                                                                              ino:15365 sk:400b cgroup:/system.slice/dnsmasq.service <->                   
tcp   LISTEN 0      32      [fe80::ea6f:38ff:fe93:1a13]%wlp2s0_admin:53           [::]:*    users:(("dnsmasq",pid=969,fd=21))                                                                                                                                             uid:999 ino:74771 sk:400c cgroup:/system.slice/dnsmasq.service v6only:1 <->  
tcp   LISTEN 0      32     [fe80::42ed:ff:feef:7c57]%wlx40ed00ef7c57:53           [::]:*    users:(("dnsmasq",pid=969,fd=25))                                                                                                                                             uid:999 ino:11764 sk:400d cgroup:/system.slice/dnsmasq.service v6only:1 <->  
tcp   LISTEN 0      100                                        [::1]:25           [::]:*    users:(("master",pid=1117,fd=14))                                                                                                                                             ino:15417 sk:400e cgroup:/system.slice/postfix.service v6only:1 <->          
tcp   LISTEN 0      32                                         [::1]:53           [::]:*    users:(("dnsmasq",pid=969,fd=13))                                                                                                                                             ino:15371 sk:400f cgroup:/system.slice/dnsmasq.service v6only:1 <->          
tcp   LISTEN 0      4096                                        [::]:111          [::]:*    users:(("rpcbind",pid=632,fd=6),("systemd",pid=1,fd=45))                                                                                                                      ino:2171 sk:4010 cgroup:/system.slice/rpcbind.socket v6only:1 <->            
tcp   LISTEN 0      128                                         [::]:22           [::]:*    users:(("sshd",pid=1003,fd=7))                                                                                                                                                ino:13413 sk:4011 cgroup:/system.slice/ssh.service v6only:1 <->              
tcp   LISTEN 0      32            [fe80::ea6f:38ff:fe93:1a12]%wlp2s0:53           [::]:*    users:(("dnsmasq",pid=969,fd=23))                                                                                                                                             uid:999 ino:74781 sk:4012 cgroup:/system.slice/dnsmasq.service v6only:1 <->  
tcp   LISTEN 0      4096                                           *:3128            *:*    users:(("spiceproxy work",pid=1213,fd=6),("spiceproxy",pid=1212,fd=6))                                                                                                        uid:33 ino:13510 sk:4013 cgroup:/system.slice/spiceproxy.service v6only:0 <->
tcp   LISTEN 0      4096                                           *:8006            *:*    users:(("pveproxy worker",pid=71036,fd=6),("pveproxy worker",pid=69230,fd=6),("pveproxy worker",pid=65859,fd=6),("pveproxy worker",pid=9524,fd=6),("pveproxy",pid=1203,fd=6)) uid:33 ino:10707 sk:4014 cgroup:/system.slice/pveproxy.service v6only:0 <->  
```


# NFTABLES

```
table inet filter {
        chain input {
                type filter hook input priority filter; policy drop;
                iif "lo" accept
                ct state established,related accept
                ip protocol icmp accept
                udp dport { 67, 68 } accept
                udp dport 53 accept
                tcp dport 53 accept
                ip saddr 192.168.72.0/30 ip daddr 192.168.40.178 tcp dport { 22, 8006 } accept
                ip saddr 192.168.40.0/24 ip daddr 192.168.40.178 tcp dport { 22, 8006 } accept
        }

        chain forward {
                type filter hook forward priority filter; policy drop;
                ct state established,related accept
                ip protocol icmp accept
                ip saddr 192.168.70.0/24 ip daddr 192.168.71.10 tcp dport 8883 accept
                ip saddr 192.168.70.0/24 ip daddr 192.168.71.10 tcp dport 53 accept
                ip saddr 192.168.70.0/24 ip daddr 192.168.71.10 udp dport { 53, 123 } accept
                ip saddr 192.168.70.0/24 oifname "vmbr0" tcp dport { 53, 80, 443 } accept
                ip saddr 192.168.70.0/24 oifname "vmbr0" udp dport { 53, 123 } accept
                ip saddr 192.168.71.10 ip daddr 192.168.70.0/24 tcp dport 8883 accept
                ip saddr 192.168.71.10 ip daddr 192.168.40.179 tcp dport 22 accept
                ip saddr 192.168.71.10 oifname "vmbr0" tcp dport { 53, 80, 443 } accept
                ip saddr 192.168.71.10 oifname "vmbr0" udp dport { 53, 123 } accept
                ip saddr 192.168.72.0/30 ip daddr 192.168.70.0/24 tcp dport { 22, 8883 } accept
                ip saddr 192.168.72.0/30 ip daddr 192.168.71.10 tcp dport { 22, 53, 80, 443, 8883 } accept
                ip saddr 192.168.72.0/30 ip daddr 192.168.71.10 udp dport { 53, 123 } accept
                ip saddr 192.168.72.0/30 ip daddr 192.168.40.178 tcp dport { 22, 8006 } accept
                ip saddr 192.168.72.0/30 ip daddr 192.168.40.179 tcp dport 22 accept
                ip saddr 192.168.72.0/30 oifname "vmbr0" tcp dport { 53, 80, 443 } accept
                ip saddr 192.168.72.0/30 oifname "vmbr0" udp dport { 53, 123 } accept
                ip saddr 192.168.73.0/24 ip daddr 192.168.71.10 tcp dport { 53, 80, 443 } accept
                ip saddr 192.168.73.0/24 ip daddr 192.168.71.10 udp dport 53 accept
                ip saddr 192.168.73.0/24 ip daddr 192.168.70.0/24 drop
                ip saddr 192.168.73.0/24 ip daddr 192.168.72.0/30 drop
                ip saddr 192.168.73.0/24 ip daddr 192.168.40.0/24 drop
                ip saddr 192.168.73.0/24 oifname "vmbr0" drop
        }
}
table ip nat {
        chain postrouting {
                type nat hook postrouting priority srcnat; policy accept;
                ip saddr 192.168.70.0/24 oifname "vmbr0" masquerade
                ip saddr 192.168.71.10 oifname "vmbr0" masquerade
                ip saddr 192.168.72.0/30 oifname "vmbr0" masquerade
        }
}
```


# Fail2Ban


# UFW


# Mosquitto


## /etc/mosquitto/mosquitto.conf

Absent


## /etc/mosquitto/acl

Absent


# Résumé

- Rapport généré automatiquement
- Format : Markdown
- Compatible GitLab / VSCode / Obsidian

Rapport généré : inventaire_outils_qai_opti2_20260518_160235.md