# Inventaire QAI/E6

- Date : lun. 18 mai 2026 16:02:55 CEST
- Machine : vmmonitoring.eryann.lan
- Utilisateur : root


# Système

```
PRETTY_NAME="Debian GNU/Linux 13 (trixie)"
VERSION="13 (trixie)"
Linux vmmonitoring.eryann.lan 6.12.88+deb13-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.12.88-1 (2026-05-15) x86_64 GNU/Linux
```


# Services actifs

```
  UNIT                                    LOAD   ACTIVE SUB     DESCRIPTION
  apache2.service                         loaded active running The Apache HTTP Server
  auditd.service                          loaded active running Security Audit Logging Service
  chrony.service                          loaded active running chrony, an NTP client/server
  cron.service                            loaded active running Regular background program processing daemon
  dbus.service                            loaded active running D-Bus System Message Bus
  dnsmasq.service                         loaded active running dnsmasq - A lightweight DHCP and caching DNS server
  exim4.service                           loaded active running exim Mail Transport Agent
  fail2ban.service                        loaded active running Fail2Ban Service
  getty@tty1.service                      loaded active running Getty on tty1
  mariadb-replication-tunnel.service      loaded active running Tunnel SSH inverse MariaDB replication
  mariadb.service                         loaded active running MariaDB 11.8.6 database server
  mosquitto.service                       loaded active running Mosquitto MQTT Broker
  nodered-public.service                  loaded active running Node-RED public QAI
  nodered.service                         loaded active running Node-RED
  qaimonitor-annonces.service             loaded active running Service reception annonces boitiers QAI
  qaimonitor-mesures.service              loaded active running Service reception mesures QAI
  qaimonitor-status.service               loaded active running Service réception status boîtiers QAI
  qaimonitor-surveillance-mesures.service loaded active running QAI - Surveillance automatique des mesures
  rsyslog.service                         loaded active running System Logging Service
  ssh.service                             loaded active running OpenBSD Secure Shell server
  systemd-journald.service                loaded active running Journal Service
  systemd-logind.service                  loaded active running User Login Management
  systemd-udevd.service                   loaded active running Rule-based Manager for Device Events and Files
  unattended-upgrades.service             loaded active running Unattended Upgrades Shutdown
  user@1000.service                       loaded active running User Manager for UID 1000

Legend: LOAD   → Reflects whether the unit definition was properly loaded.
        ACTIVE → The high-level unit activation state, i.e. generalization of SUB.
        SUB    → The low-level unit activation state, values depend on unit type.

25 loaded units listed.
```


# Services activés

```
UNIT FILE                               STATE   PRESET
acct.service                            enabled enabled
apache2.service                         enabled enabled
apparmor.service                        enabled enabled
audit-rules.service                     enabled enabled
auditd.service                          enabled enabled
chrony.service                          enabled enabled
console-setup.service                   enabled enabled
cron.service                            enabled enabled
dnsmasq.service                         enabled enabled
e2scrub_reap.service                    enabled enabled
exim4.service                           enabled enabled
fail2ban.service                        enabled enabled
getty@.service                          enabled enabled
grub-common.service                     enabled enabled
keyboard-setup.service                  enabled enabled
mariadb-replication-tunnel.service      enabled enabled
mariadb.service                         enabled enabled
mosquitto.service                       enabled enabled
networking.service                      enabled enabled
nodered-public.service                  enabled enabled
nodered.service                         enabled enabled
qaimonitor-annonces.service             enabled enabled
qaimonitor-mesures.service              enabled enabled
qaimonitor-status.service               enabled enabled
qaimonitor-surveillance-mesures.service enabled enabled
rsyslog.service                         enabled enabled
ssh.service                             enabled enabled
sshd-keygen.service                     enabled enabled
sysstat.service                         enabled enabled
systemd-pstore.service                  enabled enabled
ufw.service                             enabled enabled
unattended-upgrades.service             enabled enabled
wtmpdb-update-boot.service              enabled enabled

33 unit files listed.
```


# Versions principales


## python3 --version

```
Python 3.15.0b1
```


## pip3 --version

```
pip 26.1.1 from /opt/qaimonitor/venv/lib/python3.15/site-packages/pip (python 3.15)
```


## mosquitto -h | head -n 3

```
mosquitto version 2.0.21

mosquitto is an MQTT v5.0/v3.1.1/v3.1 broker.
```


## mariadb --version

```
mariadb from 11.8.6-MariaDB, client 15.2 for debian-linux-gnu (x86_64) using  EditLine wrapper
```


## node-red --version

```
Node-RED v4.1.10
Node.js v20.20.2
Linux 6.12.88+deb13-amd64 x64 LE
```


## openssl version

```
OpenSSL 3.5.6 7 Apr 2026 (Library: OpenSSL 3.5.6 7 Apr 2026)
```


## ssh -V

```
OpenSSH_10.0p2 Debian-7+deb13u4, OpenSSL 3.5.6 7 Apr 2026
```


## ufw version

```
ufw 0.36.2
Copyright 2008-2023 Canonical Ltd.
```


## fail2ban-client version

```
1.1.0
```


# Environnements virtuels


## /opt/qai/venv315

Non trouvé


## /opt/qaimonitor/venv

```
Python 3.15.0b1
Package                Version
---------------------- -------
mysql-connector-python 9.7.0
paho-mqtt              2.1.0
pip                    26.1.1
python-dotenv          1.2.2
```


# Réseau

```
lo               UNKNOWN        127.0.0.1/8 ::1/128
ens18            UP             192.168.71.10/24 fe80::be24:11ff:fef5:c99e/64

default via 192.168.71.1 dev ens18 onlink
192.168.71.0/24 dev ens18 proto kernel scope link src 192.168.71.10
```


# Ports en écoute

```
Netid State  Recv-Q Send-Q Local Address:Port Peer Address:PortProcess                                                                                                                                    
udp   UNCONN 0      0            0.0.0.0:53        0.0.0.0:*    users:(("dnsmasq",pid=822,fd=4))                                                      ino:9243 sk:1 cgroup:/system.slice/dnsmasq.service <->
udp   UNCONN 0      0            0.0.0.0:123       0.0.0.0:*    users:(("chronyd",pid=850,fd=7))                                                      ino:9328 sk:2 cgroup:/system.slice/chrony.service <->
udp   UNCONN 0      0          127.0.0.1:323       0.0.0.0:*    users:(("chronyd",pid=850,fd=5))                                                      ino:9326 sk:3 cgroup:/system.slice/chrony.service <->
udp   UNCONN 0      0               [::]:53           [::]:*    users:(("dnsmasq",pid=822,fd=6))                                                      ino:9245 sk:4 cgroup:/system.slice/dnsmasq.service v6only:1 <->
udp   UNCONN 0      0              [::1]:323          [::]:*    users:(("chronyd",pid=850,fd=6))                                                      ino:9327 sk:5 cgroup:/system.slice/chrony.service v6only:1 <->
tcp   LISTEN 0      100          0.0.0.0:8883      0.0.0.0:*    users:(("mosquitto",pid=835,fd=5))                                                    uid:102 ino:7319 sk:6 cgroup:/system.slice/mosquitto.service <->
tcp   LISTEN 0      80         127.0.0.1:3306      0.0.0.0:*    users:(("mariadbd",pid=974,fd=36))                                                    uid:103 ino:9449 sk:7 cgroup:/system.slice/mariadb.service <->
tcp   LISTEN 0      128          0.0.0.0:22        0.0.0.0:*    users:(("sshd",pid=801,fd=6))                                                         ino:8253 sk:8 cgroup:/system.slice/ssh.service <->  
tcp   LISTEN 0      32           0.0.0.0:53        0.0.0.0:*    users:(("dnsmasq",pid=822,fd=5))                                                      ino:9244 sk:9 cgroup:/system.slice/dnsmasq.service <->
tcp   LISTEN 0      20         127.0.0.1:25        0.0.0.0:*    users:(("exim4",pid=1252,fd=5))                                                       ino:6790 sk:a cgroup:/system.slice/exim4.service <->
tcp   LISTEN 0      511        127.0.0.1:1881      0.0.0.0:*    users:(("node-red",pid=1288,fd=19))                                                   uid:104 ino:6929 sk:b cgroup:/system.slice/nodered-public.service <->
tcp   LISTEN 0      511        127.0.0.1:1880      0.0.0.0:*    users:(("node-red",pid=777,fd=18))                                                    uid:104 ino:6904 sk:c cgroup:/system.slice/nodered.service <->
tcp   LISTEN 0      100             [::]:8883         [::]:*    users:(("mosquitto",pid=835,fd=6))                                                    uid:102 ino:7320 sk:d cgroup:/system.slice/mosquitto.service v6only:1 <->
tcp   LISTEN 0      20             [::1]:25           [::]:*    users:(("exim4",pid=1252,fd=6))                                                       ino:6791 sk:e cgroup:/system.slice/exim4.service v6only:1 <->
tcp   LISTEN 0      511                *:80              *:*    users:(("apache2",pid=1110,fd=4),("apache2",pid=1109,fd=4),("apache2",pid=1073,fd=4)) ino:9384 sk:f cgroup:/system.slice/apache2.service v6only:0 <->
tcp   LISTEN 0      128             [::]:22           [::]:*    users:(("sshd",pid=801,fd=7))                                                         ino:8264 sk:10 cgroup:/system.slice/ssh.service v6only:1 <->
tcp   LISTEN 0      32              [::]:53           [::]:*    users:(("dnsmasq",pid=822,fd=7))                                                      ino:9246 sk:11 cgroup:/system.slice/dnsmasq.service v6only:1 <->
tcp   LISTEN 0      511                *:443             *:*    users:(("apache2",pid=1110,fd=6),("apache2",pid=1109,fd=6),("apache2",pid=1073,fd=6)) ino:9388 sk:12 cgroup:/system.slice/apache2.service v6only:0 <->
```


# NFTABLES

```
# Warning: table ip filter is managed by iptables-nft, do not touch!
table ip filter {
        chain ufw-before-logging-input {
        }

        chain ufw-before-logging-output {
        }

        chain ufw-before-logging-forward {
        }

        chain ufw-before-input {
                iifname "lo" counter packets 323894 bytes 407688624 accept
                ct state related,established counter packets 114958 bytes 7825975 accept
                ct state invalid counter packets 0 bytes 0 jump ufw-logging-deny
                ct state invalid counter packets 0 bytes 0 drop
                ip protocol icmp icmp type destination-unreachable counter packets 0 bytes 0 accept
                ip protocol icmp icmp type time-exceeded counter packets 0 bytes 0 accept
                ip protocol icmp icmp type parameter-problem counter packets 0 bytes 0 accept
                ip protocol icmp icmp type echo-request counter packets 0 bytes 0 accept
                udp sport 67 udp dport 68 counter packets 0 bytes 0 accept
                counter packets 561 bytes 36123 jump ufw-not-local
                ip daddr 224.0.0.251 udp dport 5353 counter packets 0 bytes 0 accept
                ip daddr 239.255.255.250 udp dport 1900 counter packets 0 bytes 0 accept
                counter packets 561 bytes 36123 jump ufw-user-input
        }

        chain ufw-before-output {
                oifname "lo" counter packets 323731 bytes 407680148 accept
                ct state related,established counter packets 85405 bytes 225389047 accept
                counter packets 3439 bytes 269270 jump ufw-user-output
        }

        chain ufw-before-forward {
                ct state related,established counter packets 0 bytes 0 accept
                ip protocol icmp icmp type destination-unreachable counter packets 0 bytes 0 accept
                ip protocol icmp icmp type time-exceeded counter packets 0 bytes 0 accept
                ip protocol icmp icmp type parameter-problem counter packets 0 bytes 0 accept
                ip protocol icmp icmp type echo-request counter packets 0 bytes 0 accept
                counter packets 0 bytes 0 jump ufw-user-forward
        }

        chain ufw-after-input {
                udp dport 137 counter packets 0 bytes 0 jump ufw-skip-to-policy-input
                udp dport 138 counter packets 0 bytes 0 jump ufw-skip-to-policy-input
                tcp dport 139 counter packets 0 bytes 0 jump ufw-skip-to-policy-input
                tcp dport 445 counter packets 0 bytes 0 jump ufw-skip-to-policy-input
                udp dport 67 counter packets 0 bytes 0 jump ufw-skip-to-policy-input
                udp dport 68 counter packets 0 bytes 0 jump ufw-skip-to-policy-input
                fib daddr type broadcast counter packets 0 bytes 0 jump ufw-skip-to-policy-input
        }

        chain ufw-after-output {
        }

        chain ufw-after-forward {
        }

        chain ufw-after-logging-input {
                limit rate 3/minute burst 10 packets counter packets 0 bytes 0 log prefix "[UFW BLOCK] "
        }

        chain ufw-after-logging-output {
        }

        chain ufw-after-logging-forward {
                limit rate 3/minute burst 10 packets counter packets 0 bytes 0 log prefix "[UFW BLOCK] "
        }

        chain ufw-reject-input {
        }

        chain ufw-reject-output {
        }

        chain ufw-reject-forward {
        }

        chain ufw-track-input {
        }

        chain ufw-track-output {
                ip protocol tcp ct state new counter packets 15 bytes 900 accept
                ip protocol udp ct state new counter packets 3423 bytes 268286 accept
        }

        chain ufw-track-forward {
        }

        chain INPUT {
                type filter hook input priority filter; policy drop;
                counter packets 439413 bytes 415550722 jump ufw-before-logging-input
                counter packets 439413 bytes 415550722 jump ufw-before-input
                counter packets 0 bytes 0 jump ufw-after-input
                counter packets 0 bytes 0 jump ufw-after-logging-input
                counter packets 0 bytes 0 jump ufw-reject-input
                counter packets 0 bytes 0 jump ufw-track-input
        }

        chain OUTPUT {
                type filter hook output priority filter; policy accept;
                counter packets 412575 bytes 633338465 jump ufw-before-logging-output
                counter packets 412575 bytes 633338465 jump ufw-before-output
                counter packets 3439 bytes 269270 jump ufw-after-output
                counter packets 3439 bytes 269270 jump ufw-after-logging-output
                counter packets 3439 bytes 269270 jump ufw-reject-output
                counter packets 3439 bytes 269270 jump ufw-track-output
        }

        chain FORWARD {
                type filter hook forward priority filter; policy drop;
                counter packets 0 bytes 0 jump ufw-before-logging-forward
                counter packets 0 bytes 0 jump ufw-before-forward
                counter packets 0 bytes 0 jump ufw-after-forward
                counter packets 0 bytes 0 jump ufw-after-logging-forward
                counter packets 0 bytes 0 jump ufw-reject-forward
                counter packets 0 bytes 0 jump ufw-track-forward
        }

        chain ufw-logging-deny {
                ct state invalid limit rate 3/minute burst 10 packets counter packets 0 bytes 0 return
                limit rate 3/minute burst 10 packets counter packets 0 bytes 0 log prefix "[UFW BLOCK] "
        }

        chain ufw-logging-allow {
                limit rate 3/minute burst 10 packets counter packets 0 bytes 0 log prefix "[UFW ALLOW] "
        }

        chain ufw-skip-to-policy-input {
                counter packets 0 bytes 0 drop
        }

        chain ufw-skip-to-policy-output {
                counter packets 0 bytes 0 accept
        }

        chain ufw-skip-to-policy-forward {
                counter packets 0 bytes 0 drop
        }

        chain ufw-not-local {
                fib daddr type local counter packets 561 bytes 36123 return
                fib daddr type multicast counter packets 0 bytes 0 return
                fib daddr type broadcast counter packets 0 bytes 0 return
                limit rate 3/minute burst 10 packets counter packets 0 bytes 0 jump ufw-logging-deny
                counter packets 0 bytes 0 drop
        }

        chain ufw-user-input {
                ip saddr 192.168.70.0/24 tcp dport 443 counter packets 0 bytes 0 accept
                ip saddr 192.168.70.0/24 udp dport 53 counter packets 107 bytes 6717 accept
                ip saddr 192.168.70.0/24 tcp dport 53 counter packets 0 bytes 0 accept
                ip saddr 192.168.70.0/24 tcp dport 80 counter packets 0 bytes 0 accept
                ip saddr 192.168.72.0/30 tcp dport 80 counter packets 0 bytes 0 accept
                ip saddr 192.168.72.0/30 tcp dport 443 counter packets 77 bytes 4004 accept
                ip saddr 192.168.72.0/30 udp dport 53 counter packets 339 bytes 22750 accept
                ip saddr 192.168.72.0/30 tcp dport 53 counter packets 0 bytes 0 accept
                ip saddr 192.168.73.0/24 tcp dport 80 counter packets 0 bytes 0 accept
                ip saddr 192.168.73.0/24 tcp dport 443 counter packets 0 bytes 0 accept
                ip saddr 192.168.73.0/24 udp dport 53 counter packets 6 bytes 436 accept
                ip saddr 192.168.73.0/24 tcp dport 53 counter packets 0 bytes 0 accept
                ip saddr 192.168.70.0/24 tcp dport 8883 counter packets 9 bytes 540 accept
                ip saddr 192.168.72.0/30 tcp dport 22 counter packets 3 bytes 156 accept
                ip saddr 192.168.70.0/24 udp dport 123 counter packets 20 bytes 1520 accept
                ip saddr 192.168.72.0/30 udp dport 123 counter packets 0 bytes 0 accept
        }

        chain ufw-user-output {
        }

        chain ufw-user-forward {
        }

        chain ufw-user-logging-input {
        }

        chain ufw-user-logging-output {
        }

        chain ufw-user-logging-forward {
        }

        chain ufw-user-limit {
                limit rate 3/minute burst 5 packets counter packets 0 bytes 0 log prefix "[UFW LIMIT BLOCK] "
                counter packets 0 bytes 0 # Warning: table ip6 filter is managed by iptables-nft, do not touch!
reject
        }

        chain ufw-user-limit-accept {
                counter packets 0 bytes 0 accept
        }
}
table ip6 filter {
        chain ufw6-before-logging-input {
        }

        chain ufw6-before-logging-output {
        }

        chain ufw6-before-logging-forward {
        }

        chain ufw6-before-input {
                iifname "lo" counter packets 0 bytes 0 accept
                rt type 0 counter packets 0 bytes 0 drop
                ct state related,established counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type echo-reply counter packets 0 bytes 0 accept
                ct state invalid counter packets 0 bytes 0 jump ufw6-logging-deny
                ct state invalid counter packets 0 bytes 0 drop
                meta l4proto ipv6-icmp icmpv6 type destination-unreachable counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type packet-too-big counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type time-exceeded counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type parameter-problem counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type echo-request counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type nd-router-solicit ip6 hoplimit 255 counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type nd-router-advert ip6 hoplimit 255 counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type nd-neighbor-solicit ip6 hoplimit 255 counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type nd-neighbor-advert ip6 hoplimit 255 counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp xt match "icmp6" ip6 hoplimit 255 counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp xt match "icmp6" ip6 hoplimit 255 counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp icmpv6 type mld-listener-query counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp icmpv6 type mld-listener-report counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp icmpv6 type mld-listener-done counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp xt match "icmp6" counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp xt match "icmp6" ip6 hoplimit 255 counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp xt match "icmp6" ip6 hoplimit 255 counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp xt match "icmp6" ip6 hoplimit 1 counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp xt match "icmp6" ip6 hoplimit 1 counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp xt match "icmp6" ip6 hoplimit 1 counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp xt match "icmp6" counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp xt match "icmp6" counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp xt match "icmp6" counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp xt match "icmp6" counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 ip6 daddr fe80::/10 udp sport 547 udp dport 546 counter packets 0 bytes 0 accept
                ip6 daddr ff02::fb udp dport 5353 counter packets 0 bytes 0 accept
                ip6 daddr ff02::f udp dport 1900 counter packets 0 bytes 0 accept
                counter packets 0 bytes 0 jump ufw6-user-input
        }

        chain ufw6-before-output {
                oifname "lo" counter packets 0 bytes 0 accept
                rt type 0 counter packets 0 bytes 0 drop
                ct state related,established counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type destination-unreachable counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type packet-too-big counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type time-exceeded counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type parameter-problem counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type echo-request counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type echo-reply counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type nd-router-solicit ip6 hoplimit 255 counter packets 17 bytes 952 accept
                meta l4proto ipv6-icmp icmpv6 type nd-neighbor-advert ip6 hoplimit 255 counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type nd-neighbor-solicit ip6 hoplimit 255 counter packets 1 bytes 72 accept
                meta l4proto ipv6-icmp icmpv6 type nd-router-advert ip6 hoplimit 255 counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp xt match "icmp6" ip6 hoplimit 255 counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp xt match "icmp6" ip6 hoplimit 255 counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp icmpv6 type mld-listener-query counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp icmpv6 type mld-listener-report counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp icmpv6 type mld-listener-done counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp xt match "icmp6" counter packets 2 bytes 152 accept
                meta l4proto ipv6-icmp xt match "icmp6" ip6 hoplimit 255 counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp xt match "icmp6" ip6 hoplimit 255 counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp xt match "icmp6" ip6 hoplimit 1 counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp xt match "icmp6" ip6 hoplimit 1 counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp xt match "icmp6" ip6 hoplimit 1 counter packets 0 bytes 0 accept
                counter packets 2 bytes 152 jump ufw6-user-output
        }

        chain ufw6-before-forward {
                rt type 0 counter packets 0 bytes 0 drop
                ct state related,established counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type destination-unreachable counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type packet-too-big counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type time-exceeded counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type parameter-problem counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type echo-request counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type echo-reply counter packets 0 bytes 0 accept
                counter packets 0 bytes 0 jump ufw6-user-forward
        }

        chain ufw6-after-input {
                udp dport 137 counter packets 0 bytes 0 jump ufw6-skip-to-policy-input
                udp dport 138 counter packets 0 bytes 0 jump ufw6-skip-to-policy-input
                tcp dport 139 counter packets 0 bytes 0 jump ufw6-skip-to-policy-input
                tcp dport 445 counter packets 0 bytes 0 jump ufw6-skip-to-policy-input
                udp dport 546 counter packets 0 bytes 0 jump ufw6-skip-to-policy-input
                udp dport 547 counter packets 0 bytes 0 jump ufw6-skip-to-policy-input
        }

        chain ufw6-after-output {
        }

        chain ufw6-after-forward {
        }

        chain ufw6-after-logging-input {
                limit rate 3/minute burst 10 packets counter packets 0 bytes 0 log prefix "[UFW BLOCK] "
        }

        chain ufw6-after-logging-output {
        }

        chain ufw6-after-logging-forward {
                limit rate 3/minute burst 10 packets counter packets 0 bytes 0 log prefix "[UFW BLOCK] "
        }

        chain ufw6-reject-input {
        }

        chain ufw6-reject-output {
        }

        chain ufw6-reject-forward {
        }

        chain ufw6-track-input {
        }

        chain ufw6-track-output {
                meta l4proto tcp ct state new counter packets 0 bytes 0 accept
                meta l4proto udp ct state new counter packets 0 bytes 0 accept
        }

        chain ufw6-track-forward {
        }

        chain INPUT {
                type filter hook input priority filter; policy drop;
                counter packets 0 bytes 0 jump ufw6-before-logging-input
                counter packets 0 bytes 0 jump ufw6-before-input
                counter packets 0 bytes 0 jump ufw6-after-input
                counter packets 0 bytes 0 jump ufw6-after-logging-input
                counter packets 0 bytes 0 jump ufw6-reject-input
                counter packets 0 bytes 0 jump ufw6-track-input
        }

        chain OUTPUT {
                type filter hook output priority filter; policy accept;
                counter packets 22 bytes 1328 jump ufw6-before-logging-output
                counter packets 22 bytes 1328 jump ufw6-before-output
                counter packets 2 bytes 152 jump ufw6-after-output
                counter packets 2 bytes 152 jump ufw6-after-logging-output
                counter packets 2 bytes 152 jump ufw6-reject-output
                counter packets 2 bytes 152 jump ufw6-track-output
        }

        chain FORWARD {
                type filter hook forward priority filter; policy drop;
                counter packets 0 bytes 0 jump ufw6-before-logging-forward
                counter packets 0 bytes 0 jump ufw6-before-forward
                counter packets 0 bytes 0 jump ufw6-after-forward
                counter packets 0 bytes 0 jump ufw6-after-logging-forward
                counter packets 0 bytes 0 jump ufw6-reject-forward
                counter packets 0 bytes 0 jump ufw6-track-forward
        }

        chain ufw6-logging-deny {
                ct state invalid limit rate 3/minute burst 10 packets counter packets 0 bytes 0 return
                limit rate 3/minute burst 10 packets counter packets 0 bytes 0 log prefix "[UFW BLOCK] "
        }

        chain ufw6-logging-allow {
                limit rate 3/minute burst 10 packets counter packets 0 bytes 0 log prefix "[UFW ALLOW] "
        }

        chain ufw6-skip-to-policy-input {
                counter packets 0 bytes 0 drop
        }

        chain ufw6-skip-to-policy-output {
                counter packets 0 bytes 0 accept
        }

        chain ufw6-skip-to-policy-forward {
                counter packets 0 bytes 0 drop
        }

        chain ufw6-user-input {
        }

        chain ufw6-user-output {
        }

        chain ufw6-user-forward {
        }

        chain ufw6-user-logging-input {
        }

        chain ufw6-user-logging-output {
        }

        chain ufw6-user-logging-forward {
        }

        chain ufw6-user-limit {
                limit rate 3/minute burst 5 packets counter packets 0 bytes 0 log prefix "[UFW LIMIT BLOCK] "
                counter packets 0 bytes 0 reject
        }

        chain ufw6-user-limit-accept {
                counter packets 0 bytes 0 accept
        }
}
```


# Fail2Ban

```
Status
|- Number of jail:      4
`- Jail list:   mosquitto, mysqld-auth, nodered, sshd
```


# UFW

```
Status: active
Logging: on (low)
Default: deny (incoming), allow (outgoing), disabled (routed)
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

```


# Mosquitto


## /etc/mosquitto/mosquitto.conf

```
# Place your local configuration in /etc/mosquitto/conf.d/
#
# A full description of the configuration file is at
# /usr/share/doc/mosquitto/examples/mosquitto.conf

#pid_file /run/mosquitto/mosquitto.pid

persistence true
persistence_location /var/lib/mosquitto/

log_dest file /var/log/mosquitto/mosquitto.log

include_dir /etc/mosquitto/conf.d
```


## /etc/mosquitto/acl

```
# ==========================================================
# ACL MQTT - Projet QAI
# ==========================================================

# Utilisateur commun à tous les boîtiers QAI
user boitier_qai

# Publications autorisées depuis les boîtiers
topic write qai/boitiers/annonce
topic write qai/boitiers/+/status
topic write qai/mesures/+

# Lectures autorisées par les boîtiers
topic read qai/boitiers/+/config
topic read qai/boitiers/+/cmd


# Utilisateur applicatif du serveur de monitoring
user serveur_qai

# Lecture des données envoyées par les boîtiers
topic read qai/boitiers/annonce
topic read qai/boitiers/+/status
topic read qai/mesures/+

# Écriture des actions serveur vers les boîtiers
topic write qai/boitiers/+/config
topic write qai/boitiers/+/cmd
```


# Résumé

- Rapport généré automatiquement
- Format : Markdown
- Compatible GitLab / VSCode / Obsidian

Rapport généré : inventaire_outils_qai_vmmonitoring.eryann.lan_20260518_160255.md