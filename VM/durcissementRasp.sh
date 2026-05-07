#!/bin/bash
set -e

echo "[+] Durcissement safe Raspberry Pi - Projet E6"

if [ "$EUID" -ne 0 ]; then
  echo "Lance ce script en root : sudo ./durcissement-rpi-e6.sh"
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
  apt-listbugs \
  needrestart \
  rsyslog \
  logrotate \
  sudo \
  curl \
  vim \
  lynis \
  libpam-pwquality \
  libpam-tmpdir \
  auditd \
  audispd-plugins \
  sysstat \
  debsums \
  apt-show-versions \
  rkhunter

echo "[+] Mises à jour automatiques"
cat > /etc/apt/apt.conf.d/20auto-upgrades <<EOF
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
APT::Periodic::AutocleanInterval "7";
EOF

systemctl enable unattended-upgrades || true

echo "[+] Durcissement SSH prudent"

mkdir -p /etc/ssh/sshd_config.d
cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak.$(date +%F-%H%M%S)

cat > /etc/ssh/sshd_config.d/99-rpi-e6-hardening.conf <<EOF
# Durcissement SSH prudent Raspberry Pi E6
PermitRootLogin no
PubkeyAuthentication yes
PermitEmptyPasswords no
KbdInteractiveAuthentication no
X11Forwarding no
MaxAuthTries 3
MaxSessions 2
ClientAliveInterval 300
ClientAliveCountMax 2
LoginGraceTime 30
TCPKeepAlive no
AllowAgentForwarding no
LogLevel VERBOSE

PasswordAuthentication no

# Conservé pour éviter de casser VSCode Remote / tunnels de maintenance.
AllowTcpForwarding yes
EOF

sshd -t
systemctl reload ssh || systemctl restart ssh

echo "[+] Configuration UFW compatible Raspberry / projet E6"

ufw default deny incoming
ufw default allow outgoing

ufw allow 22/tcp comment "SSH"



# Optionnel si installés sur le Raspberry
# ufw allow 3000/tcp comment "Grafana"
# ufw allow 8086/tcp comment "InfluxDB"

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

cat > /etc/sysctl.d/99-rpi-e6-hardening.conf <<EOF
# Anti-spoofing
net.ipv4.conf.all.rp_filter = 1
net.ipv4.conf.default.rp_filter = 1

# Redirections ICMP désactivées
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

# Durcissement mémoire
kernel.randomize_va_space = 2
kernel.kptr_restrict = 2
kernel.dmesg_restrict = 1
kernel.yama.ptrace_scope = 1
kernel.sysrq = 0

# BPF
kernel.unprivileged_bpf_disabled = 1
net.core.bpf_jit_harden = 2

# Liens symboliques / hardlinks
fs.protected_hardlinks = 1
fs.protected_symlinks = 1
fs.protected_fifos = 2
fs.protected_regular = 2

# Non activé volontairement :
# kernel.modules_disabled = 1
# dev.tty.ldisc_autoload = 0
# net.ipv4.ip_forward = 1
EOF

sysctl --system

echo "[+] Politique de mot de passe"

cp /etc/security/pwquality.conf /etc/security/pwquality.conf.bak.$(date +%F-%H%M%S) 2>/dev/null || true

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

if grep -q "^PASS_MIN_DAYS" /etc/login.defs; then
  sed -i 's/^PASS_MIN_DAYS.*/PASS_MIN_DAYS   1/' /etc/login.defs
else
  echo "PASS_MIN_DAYS   1" >> /etc/login.defs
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
chmod 750 /etc/sudoers.d
chmod 440 /etc/sudoers.d/* 2>/dev/null || true

chmod 600 /etc/crontab 2>/dev/null || true
chmod 700 /etc/cron.d 2>/dev/null || true
chmod 700 /etc/cron.daily 2>/dev/null || true
chmod 700 /etc/cron.hourly 2>/dev/null || true
chmod 700 /etc/cron.weekly 2>/dev/null || true
chmod 700 /etc/cron.monthly 2>/dev/null || true

echo "[+] Désactivation prudente des services inutiles"

# On ne désactive PAS bluetooth ni usb-storage sur Raspberry.
for service in cups avahi-daemon; do
  if systemctl list-unit-files | grep -q "^$service"; then
    systemctl disable --now "$service" || true
  fi
done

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

echo "[+] Activation sysstat"

if [ -f /etc/default/sysstat ]; then
  sed -i 's/^ENABLED="false"/ENABLED="true"/' /etc/default/sysstat || true
  sed -i 's/^ENABLED=false/ENABLED=true/' /etc/default/sysstat || true
fi

systemctl enable sysstat
systemctl restart sysstat || true

echo "[+] Activation debsums hebdomadaire"

if [ -f /etc/default/debsums ]; then
  if grep -q "^CRON_CHECK=" /etc/default/debsums; then
    sed -i 's/^CRON_CHECK=.*/CRON_CHECK=weekly/' /etc/default/debsums
  else
    echo "CRON_CHECK=weekly" >> /etc/default/debsums
  fi
fi

echo "[+] Initialisation rkhunter"

rkhunter --update || true
rkhunter --propupd || true

echo "[+] Bannière légale simple"

cat > /etc/issue <<EOF
Accès réservé aux utilisateurs autorisés.
Toute activité peut être journalisée.
EOF

cat > /etc/issue.net <<EOF
Accès réservé aux utilisateurs autorisés.
Toute activité peut être journalisée.
EOF

echo "[+] Vérifications finales"

sshd -t && echo "SSH OK"
ufw status verbose
fail2ban-client status sshd || true
systemctl status auditd --no-pager || true
systemctl status sysstat --no-pager || true

echo
echo "[+] Durcissement Raspberry Pi E6 terminé."
echo
echo "IMPORTANT :"
echo "1. Teste une nouvelle connexion SSH avant de fermer cette session."
echo "2. Quand ta clé SSH fonctionne, passe PasswordAuthentication à no."
echo "3. Si tu actives le mode point d'accès avec NAT, il faudra activer ip_forward séparément."
echo "4. Relance : lynis audit system"


#!/bin/bash
set -e

echo "[+] Durcissement complémentaire Raspberry E6"

if [ "$EUID" -ne 0 ]; then
  echo "Lance ce script en root : sudo ./complement-hardening-rpi.sh"
  exit 1
fi

echo "[+] Suppression Exim4 si inutile"
apt purge -y 'exim4*' || true
apt autoremove --purge -y || true

echo "[+] Suppression Avahi si inutile"
systemctl disable --now avahi-daemon 2>/dev/null || true
apt purge -y avahi-daemon || true
apt autoremove --purge -y || true

echo "[+] Désactivation des protocoles réseau rarement nécessaires"
cat > /etc/modprobe.d/disable-rare-net-protocols.conf <<EOF
install dccp /bin/false
install sctp /bin/false
install rds /bin/false
install tipc /bin/false
EOF

echo "[+] Activation AppArmor si présent"
if command -v aa-status >/dev/null 2>&1; then
  systemctl enable --now apparmor || true
  aa-status || true
fi

echo "[+] Installation AIDE"
apt install -y aide

echo "[+] Initialisation AIDE"
aideinit || true

if [ -f /var/lib/aide/aide.db.new ]; then
  cp /var/lib/aide/aide.db.new /var/lib/aide/aide.db
fi

echo "[+] Bannière SSH"
cat > /etc/issue.net <<EOF
Accès réservé aux utilisateurs autorisés.
Toutes les connexions sont journalisées.
EOF

cat > /etc/issue <<EOF
Accès réservé aux utilisateurs autorisés.
Toutes les connexions sont journalisées.
EOF

echo "[+] Activation de la bannière dans SSH"
cat > /etc/ssh/sshd_config.d/98-banner.conf <<EOF
Banner /etc/issue.net
EOF

sshd -t
systemctl reload ssh || systemctl restart ssh

echo "[+] Vérifications"
systemctl status ssh --no-pager || true
systemctl status apparmor --no-pager || true
aa-status 2>/dev/null || true


set -e

echo "[+] Ajout du dépôt Raspberry Pi aux unattended-upgrades"

if [ "$EUID" -ne 0 ]; then
  echo "Lance ce script en root : sudo ./add-rpi-unattended.sh"
  exit 1
fi

FILE="/etc/apt/apt.conf.d/50unattended-upgrades"

if [ ! -f "$FILE" ]; then
  echo "Erreur : $FILE introuvable."
  exit 1
fi

cp "$FILE" "$FILE.bak.$(date +%F-%H%M%S)"

if grep -q 'Raspberry Pi Foundation:stable' "$FILE"; then
  echo "[=] Dépôt Raspberry Pi déjà présent."
else
  sed -i '/Allowed-Origins\s*{/a\        "Raspberry Pi Foundation:stable";' "$FILE"
  echo "[+] Dépôt Raspberry Pi ajouté."
fi

echo "[+] Test dry-run unattended-upgrades"
unattended-upgrade --dry-run --debug | grep -E "Allowed origins|Raspberry|No packages|Packages" || true

echo
echo "[+] Terminé."
echo "Vérifie avec : sudo unattended-upgrade --dry-run --debug"



echo
echo "[+] Complément terminé."
echo "Redémarrage conseillé : sudo reboot"
echo "Puis relance : sudo lynis audit system"