#!/bin/bash
set -e

echo "[+] Durcissement Debian 13 VM Proxmox - Projet E6"

# ============================================================================
# Vérification root
# ============================================================================

if [ "$EUID" -ne 0 ]; then
  echo "Lance ce script en root."
  exit 1
fi

# ============================================================================
# Sauvegardes
# ============================================================================

DATE=$(date +%F-%H%M%S)

echo "[+] Création des sauvegardes"

mkdir -p /root/hardening-backups

# ============================================================================
# Mise à jour système
# ============================================================================

echo "[+] Mise à jour du système"

apt update
apt -y upgrade

# ============================================================================
# Installation paquets utiles
# ============================================================================

echo "[+] Installation des paquets"

apt install -y \
  sudo \
  curl \
  vim \
  ufw \
  fail2ban \
  unattended-upgrades \
  apt-listchanges \
  apt-listbugs \
  needrestart \
  rsyslog \
  logrotate \
  lynis \
  auditd \
  audispd-plugins \
  sysstat \
  debsums \
  apt-show-versions \
  libpam-pwquality \
  libpam-tmpdir \
  rkhunter \
  aide \
  acct

# ============================================================================
# Mises à jour automatiques
# ============================================================================

echo "[+] Configuration unattended-upgrades"

cat > /etc/apt/apt.conf.d/20auto-upgrades <<EOF
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
APT::Periodic::AutocleanInterval "7";
EOF

systemctl enable unattended-upgrades || true

# ============================================================================
# Configuration SSH
# ============================================================================

echo "[+] Durcissement SSH"

mkdir -p /etc/ssh/sshd_config.d

cp /etc/ssh/sshd_config \
   /root/hardening-backups/sshd_config.$DATE.bak

cat > /etc/ssh/sshd_config.d/99-e6-hardening.conf <<EOF
# ============================================================================
# SSH HARDENING E6
# ============================================================================

PermitRootLogin no

# Authentification
PubkeyAuthentication yes
PasswordAuthentication no
PermitEmptyPasswords no
KbdInteractiveAuthentication no
ChallengeResponseAuthentication no

# Sessions
MaxAuthTries 3
MaxSessions 2
LoginGraceTime 30

# Timeouts
ClientAliveInterval 300
ClientAliveCountMax 2
TCPKeepAlive no

# Restrictions
X11Forwarding no
AllowAgentForwarding no

# Conserve VSCode Remote / tunnels SSH
AllowTcpForwarding yes

# Logs
LogLevel VERBOSE

# Utilisateur autorisé
AllowUsers adminmonitor

# Bannière
Banner /etc/issue.net
EOF

echo "[+] Vérification configuration SSH"

sshd -t

systemctl reload ssh || systemctl restart ssh

# ============================================================================
# Bannière légale
# ============================================================================

echo "[+] Configuration bannière"

cat > /etc/issue <<EOF
###############################################
Accès réservé aux utilisateurs autorisés.
Toute activité peut être journalisée.
###############################################



EOF

cat > /etc/issue.net <<EOF
###############################################
Accès réservé aux utilisateurs autorisés.
Toute activité peut être journalisée.
###############################################



EOF

# ============================================================================
# Pare-feu UFW
# ============================================================================

echo "[+] Configuration UFW"

ufw default deny incoming
ufw default allow outgoing

# SSH
ufw allow 22/tcp comment "SSH"

# --------------------------------------------------------------------------
# Décommente si besoin projet E6
# --------------------------------------------------------------------------

# ufw allow 3000/tcp comment "Grafana"
# ufw allow 8086/tcp comment "InfluxDB"
# ufw allow 1883/tcp comment "MQTT"
# ufw allow 8883/tcp comment "MQTT TLS"
# ufw allow 5000/tcp comment "API Flask"
# ufw allow 1880/tcp comment "Node-RED"

ufw --force enable

# ============================================================================
# Fail2ban
# ============================================================================

echo "[+] Configuration Fail2ban"

cat > /etc/fail2ban/jail.local <<EOF
[DEFAULT]
bantime = 1h
findtime = 10m
maxretry = 5
backend = systemd

# ---------------------------------------------------------------------------
# SSH
# ---------------------------------------------------------------------------
[sshd]
enabled = true
port = ssh

# ---------------------------------------------------------------------------
# Mosquitto MQTT non chiffré : 1883
# Mosquitto MQTT TLS : 8883
# ---------------------------------------------------------------------------
[mosquitto]
enabled = true
port = 1883,8883
filter = mosquitto
logpath = /var/log/mosquitto/mosquitto.log
maxretry = 5

# ---------------------------------------------------------------------------
# Node-RED HTTP non chiffré : 1880
# Node-RED HTTPS chiffré : 1881 
# ---------------------------------------------------------------------------
[nodered]
enabled = true
port = 1880,1881
filter = nodered
logpath = /var/log/nodered/nodered.log
maxretry = 5

# ---------------------------------------------------------------------------
# MySQL / MariaDB
# Port classique : 3306
# Le TLS MySQL utilise généralement le même port 3306
# ---------------------------------------------------------------------------
[mysqld-auth]
enabled = true
port = 3306
filter = mysqld-auth
logpath = /var/log/mysql/error.log
maxretry = 5
EOF

# ============================================================================
# Filtres Fail2ban personnalisés
# ============================================================================

echo "[+] Création filtres Fail2ban Mosquitto / Node-RED"

cat > /etc/fail2ban/filter.d/mosquitto.conf <<EOF
[Definition]
failregex = ^.*New connection from <HOST>:.*$
            ^.*Client .* disconnected, not authorised.*$
            ^.*Client .* disconnected: Not authorized.*$
            ^.*Bad username or password from <HOST>.*$
            ^.*Socket error on client .* <HOST>.*$
ignoreregex =
EOF

cat > /etc/fail2ban/filter.d/nodered.conf <<EOF
[Definition]
failregex = ^.*<HOST>.*401.*$
            ^.*<HOST>.*403.*$
            ^.*Unauthorized.*<HOST>.*$
            ^.*Forbidden.*<HOST>.*$
ignoreregex =
EOF
systemctl enable fail2ban
systemctl restart fail2ban

# ============================================================================
# Sysctl
# ============================================================================

echo "[+] Durcissement noyau"

cat > /etc/sysctl.d/99-e6-hardening.conf <<EOF
# ============================================================================
# Réseau
# ============================================================================

# Anti-spoofing
net.ipv4.conf.all.rp_filter = 1
net.ipv4.conf.default.rp_filter = 1

# ICMP redirects
net.ipv4.conf.all.accept_redirects = 0
net.ipv4.conf.default.accept_redirects = 0
net.ipv6.conf.all.accept_redirects = 0
net.ipv6.conf.default.accept_redirects = 0

# Source routing
net.ipv4.conf.all.accept_source_route = 0
net.ipv4.conf.default.accept_source_route = 0
net.ipv6.conf.all.accept_source_route = 0
net.ipv6.conf.default.accept_source_route = 0

# Redirections envoyées
net.ipv4.conf.all.send_redirects = 0
net.ipv4.conf.default.send_redirects = 0

# Logs paquets suspects
net.ipv4.conf.all.log_martians = 1
net.ipv4.conf.default.log_martians = 1

# SYN flood
net.ipv4.tcp_syncookies = 1

# ============================================================================
# Mémoire / noyau
# ============================================================================

kernel.randomize_va_space = 2
kernel.kptr_restrict = 2
kernel.dmesg_restrict = 1
kernel.yama.ptrace_scope = 1
kernel.sysrq = 0

# BPF
kernel.unprivileged_bpf_disabled = 1
net.core.bpf_jit_harden = 2

# ============================================================================
# Liens protégés
# ============================================================================

fs.protected_hardlinks = 1
fs.protected_symlinks = 1
fs.protected_fifos = 2
fs.protected_regular = 2

# ============================================================================
# IMPORTANT
# ============================================================================
# On NE force PAS :
#
# net.ipv4.ip_forward
#
# Pour éviter de casser :
# - Docker
# - NAT
# - Routage
# - VM routeur
#
EOF

sysctl --system

# ============================================================================
# Politique mot de passe
# ============================================================================

echo "[+] Politique mots de passe"

cp /etc/security/pwquality.conf \
   /root/hardening-backups/pwquality.conf.$DATE.bak \
   2>/dev/null || true

cat > /etc/security/pwquality.conf <<EOF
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

# ============================================================================
# Permissions sensibles
# ============================================================================

echo "[+] Permissions sensibles"

chmod 700 /root
chmod 600 /etc/shadow
chmod 644 /etc/passwd

chmod 750 /etc/sudoers.d
chmod 440 /etc/sudoers.d/* 2>/dev/null || true

chmod 600 /etc/crontab 2>/dev/null || true

chmod 700 /etc/cron.d 2>/dev/null || true
chmod 700 /etc/cron.daily 2>/dev/null || true
chmod 700 /etc/cron.hourly 2>/dev/null || true
chmod 700 /etc/cron.weekly 2>/dev/null || true
chmod 700 /etc/cron.monthly 2>/dev/null || true

# ============================================================================
# Services inutiles
# ============================================================================

echo "[+] Désactivation services inutiles"

for service in \
  avahi-daemon \
  cups \
  bluetooth
do
  if systemctl list-unit-files | grep -q "^$service"; then
    systemctl disable --now "$service" || true
  fi
done

# ============================================================================
# Protocoles réseau inutiles
# ============================================================================

echo "[+] Désactivation protocoles réseau inutiles"

cat > /etc/modprobe.d/disable-rare-net-protocols.conf <<EOF
install dccp /bin/false
install sctp /bin/false
install rds /bin/false
install tipc /bin/false
EOF

# ============================================================================
# Journalisation
# ============================================================================

echo "[+] Activation rsyslog"

systemctl enable rsyslog
systemctl restart rsyslog

echo "[+] Activation auditd"

systemctl enable auditd
systemctl restart auditd

cat > /etc/audit/rules.d/e6-hardening.rules <<EOF
-w /etc/passwd -p wa -k identity
-w /etc/shadow -p wa -k identity
-w /etc/group -p wa -k identity
-w /etc/sudoers -p wa -k sudoers
-w /etc/ssh/sshd_config -p wa -k sshd
-w /var/log/auth.log -p wa -k authlog
EOF

augenrules --load || true

# ============================================================================
# Sysstat
# ============================================================================

echo "[+] Activation sysstat"

if [ -f /etc/default/sysstat ]; then
  sed -i 's/^ENABLED="false"/ENABLED="true"/' \
    /etc/default/sysstat || true

  sed -i 's/^ENABLED=false/ENABLED=true/' \
    /etc/default/sysstat || true
fi

systemctl enable sysstat
systemctl restart sysstat || true

# ============================================================================
# Debsums
# ============================================================================

echo "[+] Activation debsums hebdomadaire"

if [ -f /etc/default/debsums ]; then
  if grep -q "^CRON_CHECK=" /etc/default/debsums; then
    sed -i 's/^CRON_CHECK=.*/CRON_CHECK=weekly/' \
      /etc/default/debsums
  else
    echo "CRON_CHECK=weekly" >> /etc/default/debsums
  fi
fi

# ============================================================================
# AIDE
# ============================================================================

echo "[+] Initialisation AIDE"

aideinit || true

if [ -f /var/lib/aide/aide.db.new ]; then
  cp /var/lib/aide/aide.db.new \
     /var/lib/aide/aide.db
fi

# ============================================================================
# RKHUNTER
# ============================================================================

echo "[+] Initialisation RKHunter"

rkhunter --update || true
rkhunter --propupd || true





# 1. Corriger quelques sysctl restants
cat >> /etc/sysctl.d/99-e6-hardening.conf <<EOF
dev.tty.ldisc_autoload = 0
net.ipv4.conf.all.log_martians = 1
net.ipv4.conf.default.log_martians = 1
EOF

sysctl --system

# 2. Désactiver USB storage et FireWire en VM
cat > /etc/modprobe.d/disable-storage-drivers.conf <<EOF
install usb-storage /bin/false
install firewire-core /bin/false
install firewire-ohci /bin/false
EOF


# 3. Compléter login.defs
sed -i 's/^#*PASS_MIN_DAYS.*/PASS_MIN_DAYS   1/' /etc/login.defs
sed -i 's/^#*SHA_CRYPT_MIN_ROUNDS.*/SHA_CRYPT_MIN_ROUNDS 5000/' /etc/login.defs
sed -i 's/^#*SHA_CRYPT_MAX_ROUNDS.*/SHA_CRYPT_MAX_ROUNDS 10000/' /etc/login.defs

# 4. Activer la journalisation des échecs de connexion
sed -i 's/^#*FAILLOG_ENAB.*/FAILLOG_ENAB yes/' /etc/login.defs


# 5. Durcir les permissions SSH signalées par Lynis
chmod 600 /etc/ssh/sshd_config
chmod 600 /etc/ssh/sshd_config.d/*.conf






# ============================================================================
# Vérifications finales
# ============================================================================

echo
echo "[+] Vérifications"

echo
echo "[SSH]"
sshd -t && echo "Configuration SSH OK"

echo
echo "[UFW]"
ufw status verbose

echo
echo "[FAIL2BAN]"
fail2ban-client status sshd || true

echo
echo "[AUDITD]"
systemctl status auditd --no-pager || true

echo
echo "[SYSSTAT]"
systemctl status sysstat --no-pager || true

echo
echo "[+] Durcissement terminé"

echo
echo "IMPORTANT :"
echo "1. Teste immédiatement une nouvelle connexion SSH."
echo "2. Ne ferme PAS cette session tant que le test SSH n'est pas validé."
echo "3. Relance ensuite : lynis audit system"
echo "4. Redémarrage conseillé : reboot"





