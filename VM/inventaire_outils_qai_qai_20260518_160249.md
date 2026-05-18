# Inventaire QAI/E6

- Date : Mon 18 May 16:02:49 CEST 2026
- Machine : qai.eryann.lan
- Utilisateur : root


# Système

```
PRETTY_NAME="Debian GNU/Linux 13 (trixie)"
VERSION="13 (trixie)"
Linux qai 6.12.75+rpt-rpi-v8 #1 SMP PREEMPT Debian 1:6.12.75-1+rpt1 (2026-03-11) aarch64 GNU/Linux
```


# Services actifs

```
  UNIT                        LOAD   ACTIVE SUB     DESCRIPTION
  auditd.service              loaded active running Security Audit Logging Service
  bluetooth.service           loaded active running Bluetooth service
  cron.service                loaded active running Regular background program processing daemon
  dbus.service                loaded active running D-Bus System Message Bus
  exim4.service               loaded active running exim Mail Transport Agent
  fail2ban.service            loaded active running Fail2Ban Service
  getty@tty1.service          loaded active running Getty on tty1
  NetworkManager.service      loaded active running Network Manager
  qai.service                 loaded active running Service boîtier QAI - mesures capteur et MQTT
  rsyslog.service             loaded active running System Logging Service
  serial-getty@ttyS0.service  loaded active running Serial Getty on ttyS0
  ssh.service                 loaded active running OpenBSD Secure Shell server
  systemd-journald.service    loaded active running Journal Service
  systemd-logind.service      loaded active running User Login Management
  systemd-timesyncd.service   loaded active running Network Time Synchronization
  systemd-udevd.service       loaded active running Rule-based Manager for Device Events and Files
  unattended-upgrades.service loaded active running Unattended Upgrades Shutdown
  user@1000.service           loaded active running User Manager for UID 1000
  wpa_supplicant.service      loaded active running WPA supplicant

Legend: LOAD   → Reflects whether the unit definition was properly loaded.
        ACTIVE → The high-level unit activation state, i.e. generalization of SUB.
        SUB    → The low-level unit activation state, values depend on unit type.

19 loaded units listed.
```


# Services activés

```
UNIT FILE                          STATE   PRESET
apparmor.service                   enabled enabled
audit-rules.service                enabled enabled
auditd.service                     enabled enabled
bluetooth.service                  enabled enabled
cloud-config.service               enabled enabled
cloud-final.service                enabled enabled
cloud-init-local.service           enabled enabled
cloud-init-main.service            enabled enabled
cloud-init-network.service         enabled enabled
console-setup.service              enabled enabled
cron.service                       enabled enabled
e2scrub_reap.service               enabled enabled
exim4.service                      enabled enabled
fail2ban.service                   enabled enabled
getty@.service                     enabled enabled
keyboard-setup.service             enabled enabled
NetworkManager-dispatcher.service  enabled enabled
NetworkManager-wait-online.service enabled enabled
NetworkManager.service             enabled enabled
qai.service                        enabled enabled
regenerate_ssh_host_keys.service   enabled enabled
rpi-eeprom-update.service          enabled enabled
rsyslog.service                    enabled enabled
ssh.service                        enabled enabled
sshd-keygen.service                enabled enabled
sshswitch.service                  enabled enabled
sysstat.service                    enabled enabled
systemd-pstore.service             enabled enabled
systemd-timesyncd.service          enabled enabled
udisks2.service                    enabled enabled
ufw.service                        enabled enabled
unattended-upgrades.service        enabled enabled
wpa_supplicant.service             enabled enabled

33 unit files listed.
```


# Versions principales


## python3 --version

```
Python 3.13.5
```


## pip3 --version

```
pip 25.1.1 from /usr/lib/python3/dist-packages/pip (python 3.13)
```


## mosquitto -h | head -n 3

```
mosquitto version 2.0.21

mosquitto is an MQTT v5.0/v3.1.1/v3.1 broker.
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

```
Python 3.15.0b1
Package                                  Version
---------------------------------------- --------
Adafruit-Blinka                          9.1.0
Adafruit-Blinka-Raspberry-Pi5-Neopixel   1.0.0rc2
adafruit-circuitpython-busdevice         5.2.17
adafruit-circuitpython-connectionmanager 3.1.8
adafruit-circuitpython-requests          4.1.17
adafruit-circuitpython-sgp30             3.0.16
adafruit-circuitpython-typing            1.12.3
Adafruit-PlatformDetect                  3.88.0
Adafruit-PureIO                          1.1.11
binho-host-adapter                       0.1.6
colorzero                                2.0
gpiozero                                 2.0.1
lgpio                                    0.2.2.0
paho-mqtt                                2.1.0
pip                                      26.1.1
pyftdi                                   0.57.1
pyserial                                 3.5
python-dotenv                            1.2.2
pyusb                                    1.3.1
RPi.GPIO                                 0.7.1
rpi_ws281x                               5.0.0
setuptools                               82.0.1
sysv_ipc                                 1.2.0
typing_extensions                        4.15.0
```


## /opt/qaimonitor/venv

Non trouvé


# Réseau

```
lo               UNKNOWN        127.0.0.1/8 ::1/128
eth0             DOWN
wlan0            UP             192.168.70.13/24 fe80::9431:66f7:9cd3:f14f/64

default via 192.168.70.1 dev wlan0 proto dhcp src 192.168.70.13 metric 600
192.168.70.0/24 dev wlan0 proto kernel scope link src 192.168.70.13 metric 600
```


# Ports en écoute

```
Netid State  Recv-Q Send-Q Local Address:Port Peer Address:PortProcess                               
tcp   LISTEN 0      20         127.0.0.1:25        0.0.0.0:*    users:(("exim4",pid=1157,fd=5)) ino:6867 sk:1 cgroup:/system.slice/exim4.service <->
tcp   LISTEN 0      128          0.0.0.0:22        0.0.0.0:*    users:(("sshd",pid=895,fd=6))   ino:6713 sk:2 cgroup:/system.slice/ssh.service <->
tcp   LISTEN 0      20             [::1]:25           [::]:*    users:(("exim4",pid=1157,fd=6)) ino:6868 sk:3 cgroup:/system.slice/exim4.service v6only:1 <->
tcp   LISTEN 0      128             [::]:22           [::]:*    users:(("sshd",pid=895,fd=7))   ino:6715 sk:4 cgroup:/system.slice/ssh.service v6only:1 <->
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
                iifname "lo" counter packets 7086 bytes 374364 accept
                ct state related,established counter packets 17394 bytes 13054643 accept
                ct state invalid counter packets 0 bytes 0 jump ufw-logging-deny
                ct state invalid counter packets 0 bytes 0 drop
                ip protocol icmp icmp type destination-unreachable counter packets 0 bytes 0 accept
                ip protocol icmp icmp type time-exceeded counter packets 0 bytes 0 accept
                ip protocol icmp icmp type parameter-problem counter packets 0 bytes 0 accept
                ip protocol icmp icmp type echo-request counter packets 0 bytes 0 accept
                udp sport 67 udp dport 68 counter packets 2 bytes 686 accept
                counter packets 3 bytes 156 jump ufw-not-local
                ip daddr 224.0.0.251 udp dport 5353 counter packets 0 bytes 0 accept
                ip daddr 239.255.255.250 udp dport 1900 counter packets 0 bytes 0 accept
                counter packets 3 bytes 156 jump ufw-user-input
        }

        chain ufw-before-output {
                oifname "lo" counter packets 7086 bytes 374364 accept
                ct state related,established counter packets 16525 bytes 2115344 accept
                counter packets 91 bytes 5815 jump ufw-user-output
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
                ip protocol tcp ct state new counter packets 12 bytes 720 accept
                ip protocol udp ct state new counter packets 79 bytes 5095 accept
        }

        chain ufw-track-forward {
        }

        chain INPUT {
                type filter hook input priority filter; policy drop;
                counter packets 24485 bytes 13429849 jump ufw-before-logging-input
                counter packets 24485 bytes 13429849 jump ufw-before-input
                counter packets 0 bytes 0 jump ufw-after-input
                counter packets 0 bytes 0 jump ufw-after-logging-input
                counter packets 0 bytes 0 jump ufw-reject-input
                counter packets 0 bytes 0 jump ufw-track-input
        }

        chain OUTPUT {
                type filter hook output priority filter; policy accept;
                counter packets 23702 bytes 2495523 jump ufw-before-logging-output
                counter packets 23702 bytes 2495523 jump ufw-before-output
                counter packets 91 bytes 5815 jump ufw-after-output
                counter packets 91 bytes 5815 jump ufw-after-logging-output
                counter packets 91 bytes 5815 jump ufw-reject-output
                counter packets 91 bytes 5815 jump ufw-track-output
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
                fib daddr type local counter packets 3 bytes 156 return
                fib daddr type multicast counter packets 0 bytes 0 return
                fib daddr type broadcast counter packets 0 bytes 0 return
                limit rate 3/minute burst 10 packets counter packets 0 bytes 0 jump ufw-logging-deny
                counter packets 0 bytes 0 drop
        }

        chain ufw-user-input {
                tcp dport 22 counter packets 3 bytes 156 accept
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
                counter packets 0 bytes 0 reject
        }

        chain ufw-user-limit-accept {
                counter packets 0 bytes 0 accept
        }
}
# Warning: table ip6 filter is managed by iptables-nft, do not touch!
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
                meta l4proto ipv6-icmp icmpv6 type nd-router-solicit ip6 hoplimit 255 counter packets 16 bytes 768 accept
                meta l4proto ipv6-icmp icmpv6 type nd-neighbor-advert ip6 hoplimit 255 counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp icmpv6 type nd-neighbor-solicit ip6 hoplimit 255 counter packets 1 bytes 72 accept
                meta l4proto ipv6-icmp icmpv6 type nd-router-advert ip6 hoplimit 255 counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp xt match "icmp6" ip6 hoplimit 255 counter packets 0 bytes 0 accept
                meta l4proto ipv6-icmp xt match "icmp6" ip6 hoplimit 255 counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp icmpv6 type mld-listener-query counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp icmpv6 type mld-listener-report counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp icmpv6 type mld-listener-done counter packets 0 bytes 0 accept
                ip6 saddr fe80::/10 meta l4proto ipv6-icmp xt match "icmp6" counter packets 6 bytes 456 accept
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
                counter packets 25 bytes 1448 jump ufw6-before-logging-output
                counter packets 25 bytes 1448 jump ufw6-before-output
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
                tcp dport 22 counter packets 0 bytes 0 accept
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
|- Number of jail:      1
`- Jail list:   sshd
```


# UFW

```
Status: active
Logging: on (low)
Default: deny (incoming), allow (outgoing), disabled (routed)
New profiles: skip

To                         Action      From
--                         ------      ----
22/tcp                     ALLOW IN    Anywhere                   # SSH
22/tcp (v6)                ALLOW IN    Anywhere (v6)              # SSH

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

Absent


# Résumé

- Rapport généré automatiquement
- Format : Markdown
- Compatible GitLab / VSCode / Obsidian

