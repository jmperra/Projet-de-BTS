#!/bin/bash
set -e

echo "[+] Durcissement Debian - VM lab"

# Vérification root
if [ "$EUID" -ne 0 ]; then
  echo "Lance ce script en root."
  exit 1
fi

echo "[+] Mise à jour du système"
apt update
apt -y upgrade

echo "[+] Installation des paquets utiles"
apt install -y \
  ufw \
  fail2ban \
  unattended-upgrades \
  apt-listchanges \
  auditd \
  audispd-plugins \
  rsyslog \
  logrotate \
  sudo \
  curl \
  vim \
  lynis

echo "[+] Configuration des mises à jour automatiques"
dpkg-reconfigure -f noninteractive unattended-upgrades

cat > /etc/apt/apt.conf.d/20auto-upgrades <<EOF
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
APT::Periodic::AutocleanInterval "7";
EOF

echo "[+] Sécurisation SSH"

cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak

cat > /etc/ssh/sshd_config.d/99-hardening.conf <<EOF
# Durcissement SSH
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
PermitEmptyPasswords no
ChallengeResponseAuthentication no
KbdInteractiveAuthentication no
X11Forwarding no
MaxAuthTries 3
ClientAliveInterval 300
ClientAliveCountMax 2
LoginGraceTime 30
AllowTcpForwarding no
EOF

sshd -t
systemctl reload ssh

echo "[+] Configuration UFW"

ufw default deny incoming
ufw default allow outgoing

# SSH autorisé
ufw allow OpenSSH

# Activation non interactive
ufw --force enable

echo "[+] Configuration Fail2ban"

cat > /etc/fail2ban/jail.local <<EOF
[DEFAULT]
bantime = 1h
findtime = 10m
maxretry = 5
backend = systemd

[sshd]
enabled = true
port = ssh
logpath = %(sshd_log)s
EOF

systemctl enable fail2ban
systemctl restart fail2ban

echo "[+] Durcissement noyau via sysctl"

cat > /etc/sysctl.d/99-hardening.conf <<EOF
# Protection réseau
net.ipv4.ip_forward = 1
net.ipv6.conf.all.forwarding = 0

# Protection spoofing
net.ipv4.conf.all.rp_filter = 1
net.ipv4.conf.default.rp_filter = 1

# ICMP / redirects
net.ipv4.conf.all.accept_redirects = 0
net.ipv4.conf.default.accept_redirects = 0
net.ipv6.conf.all.accept_redirects = 0
net.ipv6.conf.default.accept_redirects = 0

net.ipv4.conf.all.send_redirects = 0
net.ipv4.conf.default.send_redirects = 0

# Source routing
net.ipv4.conf.all.accept_source_route = 0
net.ipv4.conf.default.accept_source_route = 0
net.ipv6.conf.all.accept_source_route = 0
net.ipv6.conf.default.accept_source_route = 0

# Logs paquets suspects
net.ipv4.conf.all.log_martians = 1

# SYN cookies
net.ipv4.tcp_syncookies = 1

# Durcissement mémoire
kernel.randomize_va_space = 2
kernel.kptr_restrict = 2
kernel.dmesg_restrict = 1
kernel.yama.ptrace_scope = 1

# Liens symboliques / hardlinks
fs.protected_hardlinks = 1
fs.protected_symlinks = 1
fs.protected_fifos = 2
fs.protected_regular = 2
EOF

sysctl --system

echo "[+] Sécurisation des permissions sensibles"

chmod 700 /root
chmod 600 /etc/ssh/sshd_config
chmod 600 /etc/shadow
chmod 644 /etc/passwd

echo "[+] Désactivation des services inutiles si présents"

for service in avahi-daemon cups bluetooth; do
  if systemctl list-unit-files | grep -q "^$service"; then
    systemctl disable --now "$service" || true
  fi
done

echo "[+] Activation auditd et rsyslog"

systemctl enable auditd
systemctl restart auditd

systemctl enable rsyslog
systemctl restart rsyslog

echo "[+] Ajout de règles auditd simples"

cat > /etc/audit/rules.d/hardening.rules <<EOF
-w /etc/passwd -p wa -k identity
-w /etc/shadow -p wa -k identity
-w /etc/group -p wa -k identity
-w /etc/sudoers -p wa -k sudoers
-w /etc/ssh/sshd_config -p wa -k sshd
-w /var/log/auth.log -p wa -k authlog
EOF

augenrules --load || true

echo "[+] Vérification rapide"

echo
echo "Pare-feu :"
ufw status verbose

echo
echo "Fail2ban :"
fail2ban-client status sshd || true

echo
echo "SSH :"
sshd -t && echo "Configuration SSH OK"

echo
echo "[+] Durcissement terminé."
echo "IMPORTANT : teste une nouvelle connexion SSH avant de fermer ta session actuelle."
echo "Tu peux lancer ensuite : lynis audit system"




#!/bin/bash
set -e

echo "[+] Durcissement complémentaire Debian E6"

if [ "$EUID" -ne 0 ]; then
  echo "Lance ce script en root."
  exit 1
fi

echo "[+] Installation paquets complémentaires"
apt update
apt install -y \
  libpam-tmpdir \
  apt-listbugs \
  needrestart \
  debsums \
  apt-show-versions \
  acct \
  sysstat \
  aide \
  rkhunter

echo "[+] Activation accounting et sysstat"
systemctl enable --now acct || true
systemctl enable --now sysstat || true

echo "[+] DNS secondaire si resolv.conf classique"
if grep -q "nameserver 192.168.50.27" /etc/resolv.conf && ! grep -q "nameserver 1.1.1.1" /etc/resolv.conf; then
  echo "nameserver 1.1.1.1" >> /etc/resolv.conf
fi

echo "[+] Durcissement SSH complémentaire"
cat > /etc/ssh/sshd_config.d/98-e6-hardening-extra.conf <<EOF
LogLevel VERBOSE
MaxSessions 2
TCPKeepAlive no
AllowAgentForwarding no
AllowUsers adminmonitor
EOF

sshd -t
systemctl reload ssh

echo "[+] Umask plus restrictive"
if grep -q "^UMASK" /etc/login.defs; then
  sed -i 's/^UMASK.*/UMASK           027/' /etc/login.defs
else
  echo "UMASK           027" >> /etc/login.defs
fi

echo "[+] Journalisation des échecs de connexion"
if grep -q "^FAILLOG_ENAB" /etc/login.defs; then
  sed -i 's/^FAILLOG_ENAB.*/FAILLOG_ENAB yes/' /etc/login.defs
else
  echo "FAILLOG_ENAB yes" >> /etc/login.defs
fi

echo "[+] Bannière légale simple"
cat > /etc/issue <<EOF
Accès réservé aux utilisateurs autorisés.
Toute activité peut être journalisée.
EOF

cat > /etc/issue.net <<EOF
Accès réservé aux utilisateurs autorisés.
Toute activité peut être journalisée.
EOF

echo "[+] Désactivation protocoles réseau rarement nécessaires"
cat > /etc/modprobe.d/disable-rare-net-protocols.conf <<EOF
install dccp /bin/false
install sctp /bin/false
install rds /bin/false
install tipc /bin/false
EOF

echo "[+] Désactivation firewire et usb-storage pour VM"
cat > /etc/modprobe.d/disable-storage-drivers.conf <<EOF
install firewire-core /bin/false
install firewire-ohci /bin/false
install usb-storage /bin/false
EOF

echo "[+] Sysctl complémentaire compatible VM E6"
cat > /etc/sysctl.d/98-e6-hardening-extra.conf <<EOF
dev.tty.ldisc_autoload = 0
kernel.sysrq = 0
kernel.unprivileged_bpf_disabled = 1
net.core.bpf_jit_harden = 2
net.ipv4.conf.default.log_martians = 1

# Important : on ne force pas ip_forward à 0 pour ne pas casser Docker
EOF

sysctl --system

echo "[+] Permissions sudoers.d"
chmod 750 /etc/sudoers.d
chmod 440 /etc/sudoers.d/* 2>/dev/null || true

echo "[+] Initialisation AIDE"
aideinit || true

if [ -f /var/lib/aide/aide.db.new ]; then
  cp /var/lib/aide/aide.db.new /var/lib/aide/aide.db
fi

# echo "[+] Ouverture des ports projet E6 si besoin"
# ufw allow 22/tcp comment 'SSH'
# ufw allow 3000/tcp comment 'Grafana'
# ufw allow 8086/tcp comment 'InfluxDB'
# ufw allow 1883/tcp comment 'MQTT'
# ufw allow 8883/tcp comment 'MQTT TLS'
# ufw allow 5000/tcp comment 'API Flask'
# ufw allow 8080/tcp comment 'Node-RED ou application web'

echo "[+] Vérifications"
sshd -t
ufw status numbered
systemctl status ssh --no-pager
systemctl status fail2ban --no-pager || true

echo "[+] Terminé."
echo "Relance ensuite : lynis audit system"



#!/bin/bash
set -e

echo "[+] Durcissement complémentaire safe - VM E6"

if [ "$EUID" -ne 0 ]; then
  echo "Lance ce script en root."
  exit 1
fi

echo "[+] Installation libpam-pwquality"
apt update
apt install -y libpam-pwquality

echo "[+] Activation sysstat"
if [ -f /etc/default/sysstat ]; then
  sed -i 's/^ENABLED="false"/ENABLED="true"/' /etc/default/sysstat
  sed -i 's/^ENABLED=false/ENABLED=true/' /etc/default/sysstat
fi

systemctl enable --now sysstat || true
systemctl restart sysstat || true

echo "[+] Activation contrôle régulier debsums"
if [ -f /etc/default/debsums ]; then
  if grep -q "^CRON_CHECK=" /etc/default/debsums; then
    sed -i 's/^CRON_CHECK=.*/CRON_CHECK=weekly/' /etc/default/debsums
  else
    echo "CRON_CHECK=weekly" >> /etc/default/debsums
  fi
fi

echo "[+] Durcissement permissions cron"
chmod 600 /etc/crontab 2>/dev/null || true
chmod 700 /etc/cron.d 2>/dev/null || true
chmod 700 /etc/cron.daily 2>/dev/null || true
chmod 700 /etc/cron.hourly 2>/dev/null || true
chmod 700 /etc/cron.weekly 2>/dev/null || true
chmod 700 /etc/cron.monthly 2>/dev/null || true

echo "[+] Politique vieillissement mots de passe"
if grep -q "^PASS_MAX_DAYS" /etc/login.defs; then
  sed -i 's/^PASS_MAX_DAYS.*/PASS_MAX_DAYS   365/' /etc/login.defs
else
  echo "PASS_MAX_DAYS   365" >> /etc/login.defs
fi

# if grep -q "^PASS_MIN_DAYS" /etc/login.defs; then
#   sed -i 's/^PASS_MIN_DAYS.*/PASS_MIN_DAYS   1/' /etc/login.defs
# else
#   echo "PASS_MIN_DAYS   1" >> /etc/login.defs
# fi

if grep -q "^PASS_WARN_AGE" /etc/login.defs; then
  sed -i 's/^PASS_WARN_AGE.*/PASS_WARN_AGE   14/' /etc/login.defs
else
  echo "PASS_WARN_AGE   14" >> /etc/login.defs
fi

echo "[+] Configuration qualité mots de passe"
cp /etc/security/pwquality.conf /etc/security/pwquality.conf.bak 2>/dev/null || true

cat > /etc/security/pwquality.conf <<EOF
# Politique de complexité des mots de passe - VM E6
minlen = 12
dcredit = -1
ucredit = -1
lcredit = -1
ocredit = -1
retry = 3
EOF

echo "[+] Vérifications rapides"
systemctl status sysstat --no-pager || true
grep -E "PASS_MAX_DAYS|PASS_MIN_DAYS|PASS_WARN_AGE|UMASK" /etc/login.defs
grep -E "minlen|dcredit|ucredit|lcredit|ocredit|retry" /etc/security/pwquality.conf

echo
echo "[+] Terminé."
echo "Relance maintenant : lynis audit system"