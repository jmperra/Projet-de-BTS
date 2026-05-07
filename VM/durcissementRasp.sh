#!/bin/bash
set -e

echo "[+] Durcissement safe Raspberry Pi - Projet E6"

if [ "$EUID" -ne 0 ]; then
  echo "Lance ce script en root : sudo ./hardening-rpi-safe.sh"
  exit 1
fi

echo "[+] Mise à jour"
apt update
apt -y upgrade

echo "[+] Installation des paquets utiles"
apt install -y \
  ufw \
  fail2ban \
  unattended-upgrades \
  apt-listchanges \
  rsyslog \
  logrotate \
  sudo \
  curl \
  vim \
  lynis \
  libpam-pwquality \
  needrestart

echo "[+] Mises à jour automatiques"
cat > /etc/apt/apt.conf.d/20auto-upgrades <<EOF
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
APT::Periodic::AutocleanInterval "7";
EOF

echo "[+] Durcissement SSH prudent"

mkdir -p /etc/ssh/sshd_config.d
cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak.$(date +%F-%H%M%S)

cat > /etc/ssh/sshd_config.d/99-rpi-safe-hardening.conf <<EOF
#Durcissement SSH prudent Raspberry Pi
PermitRootLogin no
PubkeyAuthentication yes
PermitEmptyPasswords no
KbdInteractiveAuthentication no
X11Forwarding no
MaxAuthTries 4
ClientAliveInterval 300
ClientAliveCountMax 2
LoginGraceTime 30

PasswordAuthentication no

# On ne désactive pas TCP forwarding pour ne pas casser VSCode Remote / tunnels de maintenance.
AllowTcpForwarding yes

LogLevel VERBOSE
EOF

sshd -t
systemctl reload ssh || systemctl restart ssh

echo "[+] Configuration UFW compatible projet E6"

ufw default deny incoming
ufw default allow outgoing

# SSH
ufw allow 22/tcp comment "SSH"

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
EOF

systemctl enable fail2ban
systemctl restart fail2ban

echo "[+] Sysctl prudent compatible Raspberry/AP/Docker"

cat > /etc/sysctl.d/99-rpi-safe-hardening.conf <<EOF
# Anti-spoofing
net.ipv4.conf.all.rp_filter = 1
net.ipv4.conf.default.rp_filter = 1

# Désactivation redirects ICMP
net.ipv4.conf.all.accept_redirects = 0
net.ipv4.conf.default.accept_redirects = 0
net.ipv6.conf.all.accept_redirects = 0
net.ipv6.conf.default.accept_redirects = 0

net.ipv4.conf.all.send_redirects = 0
net.ipv4.conf.default.send_redirects = 0

# Source routing désactivé
net.ipv4.conf.all.accept_source_route = 0
net.ipv4.conf.default.accept_source_route = 0
net.ipv6.conf.all.accept_source_route = 0
net.ipv6.conf.default.accept_source_route = 0

# Paquets suspects
net.ipv4.conf.all.log_martians = 1
net.ipv4.conf.default.log_martians = 1

# Protection SYN flood
net.ipv4.tcp_syncookies = 1

# Durcissement mémoire raisonnable
kernel.randomize_va_space = 2
kernel.kptr_restrict = 2
kernel.dmesg_restrict = 1
kernel.yama.ptrace_scope = 1

# Liens symboliques / hardlinks
fs.protected_hardlinks = 1
fs.protected_symlinks = 1
fs.protected_fifos = 2
fs.protected_regular = 2

# Important :
# On ne force PAS net.ipv4.ip_forward ici.
# Si le Raspberry sert de point d'accès/NAT, il faudra l'activer séparément.
EOF

sysctl --system

echo "[+] Politique de mot de passe raisonnable"

cp /etc/security/pwquality.conf /etc/security/pwquality.conf.bak.$(date +%F-%H%M%S) 2>/dev/null || true

cat > /etc/security/pwquality.conf <<EOF
# Politique adaptée projet E6
minlen = 12
dcredit = -1
ucredit = -1
lcredit = -1
ocredit = -1
retry = 3
EOF

if grep -q "^UMASK" /etc/login.defs; then
  sed -i 's/^UMASK.*/UMASK           027/' /etc/login.defs
else
  echo "UMASK           027" >> /etc/login.defs
fi

if grep -q "^PASS_MAX_DAYS" /etc/login.defs; then
  sed -i 's/^PASS_MAX_DAYS.*/PASS_MAX_DAYS   365/' /etc/login.defs
else
  echo "PASS_MAX_DAYS   365" >> /etc/login.defs
fi

if grep -q "^PASS_WARN_AGE" /etc/login.defs; then
  sed -i 's/^PASS_WARN_AGE.*/PASS_WARN_AGE   14/' /etc/login.defs
else
  echo "PASS_WARN_AGE   14" >> /etc/login.defs
fi

echo "[+] Permissions sensibles"

chmod 700 /root
chmod 600 /etc/shadow
chmod 644 /etc/passwd
chmod 600 /etc/ssh/sshd_config

echo "[+] Services inutiles : désactivation prudente"

# On ne désactive PAS bluetooth ni usb-storage sur Raspberry.
# On désactive seulement les services clairement inutiles s'ils existent.
for service in cups avahi-daemon; do
  if systemctl list-unit-files | grep -q "^$service"; then
    systemctl disable --now "$service" || true
  fi
done

echo "[+] Bannière légale simple"

cat > /etc/issue <<EOF
Accès réservé aux utilisateurs autorisés.
Toute activité peut être journalisée.
EOF

cat > /etc/issue.net <<EOF
Accès réservé aux utilisateurs autorisés.
Toute activité peut être journalisée.
EOF

echo "[+] Activation logs"

systemctl enable rsyslog
systemctl restart rsyslog

echo "[+] Vérifications"

sshd -t && echo "SSH OK"
ufw status verbose
fail2ban-client status sshd || true

echo
echo "[+] Durcissement safe terminé."
echo
echo "IMPORTANT :"
echo "1. Teste une nouvelle connexion SSH avant de fermer ta session."
echo "2. Quand les clés SSH sont validées, tu peux passer PasswordAuthentication à no."
echo "3. Lance ensuite : sudo lynis audit system"