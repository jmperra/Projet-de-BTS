#!/bin/bash
# durcissementRaspE6.sh
# Durcissement propre et prudent Raspberry Pi - Projet E6 QAI
#
# Objectifs :
# - securiser le Raspberry sans casser le service QAI, le Wi-Fi, l'I2C, le GPIO ou l'acces SSH ;
# - conserver une configuration lisible et justifiable pour le dossier E6 ;
# - eviter les durcissements risques pour un Raspberry de terrain.
#
# Commandes :
# chmod +x durcissementRaspE6.sh
# sudo ./durcissementRaspE6.sh | tee durcissementRaspE6_$(date +%Y%m%d_%H%M%S).log
#
# IMPORTANT :
# - lancer depuis une session SSH deja ouverte ou une console locale ;
# - tester une nouvelle connexion SSH AVANT de fermer la session courante ;
# - ce script ne desactive pas NetworkManager, wpa_supplicant, I2C, GPIO, USB, Bluetooth ni le service qai.service.

set -euo pipefail

# ============================================================================
# Parametres projet
# ============================================================================

UTILISATEUR_ADMIN="adminmonitor"
RESEAU_ADMIN="192.168.72.0/30"
RESEAU_IOT="192.168.70.0/24"

# Pour eviter de se bloquer pendant les tests :
# - no  : cle SSH obligatoire, plus securise ;
# - yes : mot de passe autorise, plus pratique temporairement.
SSH_PASSWORD_AUTH="no"

# Exim4 n'est generalement pas necessaire sur le boitier QAI.
PURGER_EXIM4="yes"

# AIDE est utile mais peut etre long et ecrire beaucoup sur carte SD.
INSTALLER_AIDE="no"

DATE="$(date +%F-%H%M%S)"
DOSSIER_BACKUP="/root/hardening-backups-rasp-$DATE"

# ============================================================================
# Fonctions utilitaires
# ============================================================================

info() { echo "[+] $1"; }
warn() { echo "[!] $1"; }

backup_fichier() {
    fichier="$1"
    if [ -f "$fichier" ]; then
        mkdir -p "$DOSSIER_BACKUP$(dirname "$fichier")"
        cp -a "$fichier" "$DOSSIER_BACKUP$fichier"
    fi
}

backup_dossier() {
    dossier="$1"
    if [ -d "$dossier" ]; then
        mkdir -p "$DOSSIER_BACKUP$(dirname "$dossier")"
        cp -a "$dossier" "$DOSSIER_BACKUP$dossier"
    fi
}

service_present() {
    systemctl list-unit-files "$1" --no-pager --no-legend 2>/dev/null | grep -q "$1"
}

# ============================================================================
# Verification root
# ============================================================================

if [ "$EUID" -ne 0 ]; then
    echo "Erreur : lance ce script en root avec sudo."
    exit 1
fi

info "Durcissement Raspberry Pi - Projet E6 QAI"
info "Sauvegardes dans : $DOSSIER_BACKUP"
mkdir -p "$DOSSIER_BACKUP"

# ============================================================================
# Sauvegardes prealables
# ============================================================================

info "Sauvegarde des fichiers sensibles avant modification"

backup_fichier /etc/ssh/sshd_config
backup_dossier /etc/ssh/sshd_config.d
backup_fichier /etc/fail2ban/jail.local
backup_dossier /etc/fail2ban/jail.d
backup_dossier /etc/fail2ban/filter.d
backup_fichier /etc/apt/apt.conf.d/20auto-upgrades
backup_fichier /etc/apt/apt.conf.d/50unattended-upgrades
backup_fichier /etc/security/pwquality.conf
backup_fichier /etc/login.defs
backup_fichier /etc/sysctl.conf
backup_dossier /etc/sysctl.d
backup_fichier /etc/ufw/user.rules
backup_fichier /etc/ufw/user6.rules
backup_fichier /etc/rsyslog.conf
backup_dossier /etc/audit/rules.d
backup_fichier /etc/issue
backup_fichier /etc/issue.net
backup_fichier /etc/default/sysstat
backup_fichier /etc/default/debsums
backup_dossier /etc/NetworkManager/system-connections
backup_fichier /etc/wpa_supplicant/wpa_supplicant.conf
backup_fichier /etc/systemd/system/qai.service

# ============================================================================
# Mise a jour systeme
# ============================================================================

info "Mise a jour du systeme"
apt update
apt -y upgrade

# ============================================================================
# Installation paquets utiles
# ============================================================================

info "Installation des paquets utiles"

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
    libpam-pwquality \
    libpam-tmpdir \
    auditd \
    audispd-plugins \
    sysstat \
    debsums \
    apt-show-versions \
    rkhunter \
    acct

if [ "$INSTALLER_AIDE" = "yes" ]; then
    info "Installation AIDE demandee"
    apt install -y aide
else
    warn "AIDE non installe par defaut pour limiter les ecritures et le temps de traitement sur carte SD"
fi

# ============================================================================
# Mises a jour automatiques
# ============================================================================

info "Configuration unattended-upgrades"

cat > /etc/apt/apt.conf.d/20auto-upgrades <<'EOC'
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
APT::Periodic::AutocleanInterval "7";
EOC

mkdir -p /etc/systemd/system/apt-daily.timer.d
mkdir -p /etc/systemd/system/apt-daily-upgrade.timer.d

cat > /etc/systemd/system/apt-daily.timer.d/override.conf <<'EOC'
[Timer]
OnCalendar=
OnCalendar=03:00
RandomizedDelaySec=2h
Persistent=true
EOC

cat > /etc/systemd/system/apt-daily-upgrade.timer.d/override.conf <<'EOC'
[Timer]
OnCalendar=
OnCalendar=03:30
RandomizedDelaySec=2h
Persistent=true
EOC

if [ -f /etc/apt/apt.conf.d/50unattended-upgrades ]; then
    cp -a /etc/apt/apt.conf.d/50unattended-upgrades "/etc/apt/apt.conf.d/50unattended-upgrades.bak.$DATE"

    python3 <<'PY'
from pathlib import Path
path = Path('/etc/apt/apt.conf.d/50unattended-upgrades')
txt = path.read_text()
debut = txt.find('Unattended-Upgrade::Origins-Pattern {')
if debut != -1:
    fin = txt.find('};', debut)
    if fin != -1:
        fin += 2
        bloc = '''Unattended-Upgrade::Origins-Pattern {
        "origin=Debian,codename=${distro_codename},label=Debian-Security";
        "origin=Debian,codename=${distro_codename}-security,label=Debian-Security";
        "origin=Raspberry Pi Foundation,codename=${distro_codename},label=Raspberry Pi Foundation";
        "origin=Raspberry Pi Foundation,codename=stable,label=Raspberry Pi Foundation";
};'''
        txt = txt[:debut] + bloc + txt[fin:]
        path.write_text(txt)
PY
fi

systemctl daemon-reload
systemctl enable unattended-upgrades || true
systemctl restart apt-daily.timer apt-daily-upgrade.timer || true
unattended-upgrade --dry-run --debug >/root/unattended-upgrade-dry-run-$DATE.log 2>&1 || true

# ============================================================================
# SSH
# ============================================================================

info "Durcissement SSH prudent"

mkdir -p /etc/ssh/sshd_config.d

cat > /etc/ssh/sshd_config.d/99-e6-rasp-hardening.conf <<EOC
# ============================================================================
# SSH HARDENING RASPBERRY PI - PROJET E6 QAI
# ============================================================================

PermitRootLogin no

# Authentification
PubkeyAuthentication yes
PasswordAuthentication $SSH_PASSWORD_AUTH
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

# Conserve pour VSCode Remote, scp et tunnels de maintenance si besoin.
AllowTcpForwarding yes

# Logs detailles pour Fail2Ban et audit.
LogLevel VERBOSE

# Utilisateur autorise
AllowUsers $UTILISATEUR_ADMIN

# Banniere
Banner /etc/issue.net
EOC

cat > /etc/issue <<'EOC'
###############################################
Acces reserve aux utilisateurs autorises.
Toute activite peut etre journalisee.
###############################################
EOC

cat > /etc/issue.net <<'EOC'
###############################################
Acces reserve aux utilisateurs autorises.
Toute activite peut etre journalisee.
###############################################
EOC

sshd -t
systemctl reload ssh || systemctl restart ssh

# ============================================================================
# UFW
# ============================================================================

info "Configuration UFW compatible boitier QAI"

ufw default deny incoming
ufw default allow outgoing
ufw allow from "$RESEAU_ADMIN" to any port 22 proto tcp comment "SSH admin E6"
ufw allow from "$RESEAU_IOT" to any port 22 proto tcp comment "SSH reseau IoT E6"
ufw --force enable

# ============================================================================
# Fail2Ban
# ============================================================================

info "Configuration Fail2Ban SSH uniquement sur Raspberry"

cat > /etc/fail2ban/jail.local <<EOC
[DEFAULT]
bantime = 10m
findtime = 10m
maxretry = 5
backend = systemd
ignoreip = 127.0.0.1/8 ::1 $RESEAU_ADMIN

[sshd]
enabled = true
port = ssh
maxretry = 5
EOC

fail2ban-server -t
systemctl enable fail2ban
systemctl restart fail2ban

# ============================================================================
# Sysctl prudent Raspberry
# ============================================================================

info "Durcissement noyau prudent"

cat > /etc/sysctl.d/99-e6-rasp-hardening.conf <<'EOC'
# ============================================================================
# Durcissement reseau prudent - Raspberry Pi QAI
# ============================================================================

net.ipv4.conf.all.rp_filter = 1
net.ipv4.conf.default.rp_filter = 1
net.ipv4.conf.all.accept_redirects = 0
net.ipv4.conf.default.accept_redirects = 0
net.ipv6.conf.all.accept_redirects = 0
net.ipv6.conf.default.accept_redirects = 0
net.ipv4.conf.all.send_redirects = 0
net.ipv4.conf.default.send_redirects = 0
net.ipv4.conf.all.accept_source_route = 0
net.ipv4.conf.default.accept_source_route = 0
net.ipv6.conf.all.accept_source_route = 0
net.ipv6.conf.default.accept_source_route = 0
net.ipv4.conf.all.log_martians = 1
net.ipv4.conf.default.log_martians = 1
net.ipv4.tcp_syncookies = 1
kernel.randomize_va_space = 2
kernel.kptr_restrict = 2
kernel.dmesg_restrict = 1
kernel.yama.ptrace_scope = 1
kernel.sysrq = 0
kernel.unprivileged_bpf_disabled = 1
net.core.bpf_jit_harden = 2
fs.protected_hardlinks = 1
fs.protected_symlinks = 1
fs.protected_fifos = 2
fs.protected_regular = 2
dev.tty.ldisc_autoload = 0

# Non force volontairement :
# net.ipv4.ip_forward : le boitier QAI n'est pas routeur.
# kernel.modules_disabled : trop risque sur Raspberry en phase projet.
EOC

sysctl --system

# ============================================================================
# Politique de mots de passe et login.defs
# ============================================================================

info "Politique de mots de passe"

cat > /etc/security/pwquality.conf <<'EOC'
minlen = 12
dcredit = -1
ucredit = -1
lcredit = -1
ocredit = -1
retry = 3
EOC

if grep -q "^UMASK" /etc/login.defs; then sed -i 's/^UMASK.*/UMASK           027/' /etc/login.defs; else echo "UMASK           027" >> /etc/login.defs; fi
if grep -q "^PASS_MAX_DAYS" /etc/login.defs; then sed -i 's/^PASS_MAX_DAYS.*/PASS_MAX_DAYS   365/' /etc/login.defs; else echo "PASS_MAX_DAYS   365" >> /etc/login.defs; fi
if grep -q "^PASS_MIN_DAYS" /etc/login.defs; then sed -i 's/^PASS_MIN_DAYS.*/PASS_MIN_DAYS   1/' /etc/login.defs; else echo "PASS_MIN_DAYS   1" >> /etc/login.defs; fi
if grep -q "^PASS_WARN_AGE" /etc/login.defs; then sed -i 's/^PASS_WARN_AGE.*/PASS_WARN_AGE   14/' /etc/login.defs; else echo "PASS_WARN_AGE   14" >> /etc/login.defs; fi
sed -i 's/^#*FAILLOG_ENAB.*/FAILLOG_ENAB yes/' /etc/login.defs || true
sed -i 's/^#*SHA_CRYPT_MIN_ROUNDS.*/SHA_CRYPT_MIN_ROUNDS 5000/' /etc/login.defs || true
sed -i 's/^#*SHA_CRYPT_MAX_ROUNDS.*/SHA_CRYPT_MAX_ROUNDS 10000/' /etc/login.defs || true

# ============================================================================
# Permissions sensibles
# ============================================================================

info "Permissions sensibles"

chmod 700 /root
chmod 600 /etc/shadow
chmod 644 /etc/passwd
chmod 600 /etc/ssh/sshd_config
chmod 600 /etc/ssh/sshd_config.d/*.conf 2>/dev/null || true
chmod 750 /etc/sudoers.d
chmod 440 /etc/sudoers.d/* 2>/dev/null || true
chmod 600 /etc/crontab 2>/dev/null || true
chmod 700 /etc/cron.d 2>/dev/null || true
chmod 700 /etc/cron.daily 2>/dev/null || true
chmod 700 /etc/cron.hourly 2>/dev/null || true
chmod 700 /etc/cron.weekly 2>/dev/null || true
chmod 700 /etc/cron.monthly 2>/dev/null || true

# ============================================================================
# Services inutiles : prudence Raspberry
# ============================================================================

info "Desactivation prudente des services inutiles"

for service in cups avahi-daemon; do
    if service_present "$service.service"; then
        systemctl disable --now "$service" || true
    fi
done

if [ "$PURGER_EXIM4" = "yes" ]; then
    info "Suppression Exim4 si present et inutile"
    systemctl disable --now exim4 2>/dev/null || true
    apt purge -y 'exim4*' || true
    apt autoremove --purge -y || true
else
    warn "Exim4 conserve"
fi

# ============================================================================
# Protocoles reseau rarement necessaires
# ============================================================================

info "Desactivation des protocoles reseau rarement necessaires"

cat > /etc/modprobe.d/disable-rare-net-protocols.conf <<'EOC'
install dccp /bin/false
install sctp /bin/false
install rds /bin/false
install tipc /bin/false
EOC

# ============================================================================
# Journalisation
# ============================================================================

info "Activation rsyslog"
systemctl enable rsyslog
systemctl restart rsyslog

info "Activation auditd"
systemctl enable auditd
systemctl restart auditd

cat > /etc/audit/rules.d/e6-rasp-hardening.rules <<'EOC'
-w /etc/passwd -p wa -k identity
-w /etc/shadow -p wa -k identity
-w /etc/group -p wa -k identity
-w /etc/sudoers -p wa -k sudoers
-w /etc/ssh/sshd_config -p wa -k sshd
-w /etc/ssh/sshd_config.d -p wa -k sshd
-w /etc/fail2ban/jail.local -p wa -k fail2ban
-w /etc/systemd/system/qai.service -p wa -k qai-service
-w /opt/qai -p wa -k qai-code
-w /var/log/auth.log -p wa -k authlog
EOC

augenrules --load || true

# ============================================================================
# Sysstat
# ============================================================================

info "Activation sysstat"

if [ -f /etc/default/sysstat ]; then
    sed -i 's/^ENABLED="false"/ENABLED="true"/' /etc/default/sysstat || true
    sed -i 's/^ENABLED=false/ENABLED=true/' /etc/default/sysstat || true
fi

systemctl enable sysstat
systemctl restart sysstat || true

# ============================================================================
# Debsums
# ============================================================================

info "Activation debsums hebdomadaire"

if [ -f /etc/default/debsums ]; then
    if grep -q "^CRON_CHECK=" /etc/default/debsums; then
        sed -i 's/^CRON_CHECK=.*/CRON_CHECK=weekly/' /etc/default/debsums
    else
        echo "CRON_CHECK=weekly" >> /etc/default/debsums
    fi
fi

# ============================================================================
# RKHunter
# ============================================================================

info "Initialisation RKHunter"

rkhunter --update || true
rkhunter --propupd || true

cat > /etc/cron.d/rkhunter-e6 <<'EOC'
0 0 * * * root /usr/bin/rkhunter --check --sk --rwo >> /var/log/rkhunter-cron.log 2>&1
EOC

chmod 644 /etc/cron.d/rkhunter-e6

# ============================================================================
# AIDE optionnel
# ============================================================================

if [ "$INSTALLER_AIDE" = "yes" ]; then
    info "Initialisation AIDE"
    aideinit || true
    if [ -f /var/lib/aide/aide.db.new ]; then
        cp /var/lib/aide/aide.db.new /var/lib/aide/aide.db
    fi
fi

# ============================================================================
# Verifications finales
# ============================================================================

info "Verifications finales"

echo
echo "[SSH]"
sshd -t && echo "Configuration SSH OK"
systemctl status ssh --no-pager -l || true

echo
echo "[UFW]"
ufw status verbose || true

echo
echo "[FAIL2BAN]"
fail2ban-client status || true
fail2ban-client status sshd || true

echo
echo "[QAI SERVICE]"
systemctl status qai.service --no-pager -l || true

echo
echo "[RESEAU]"
ip -brief address || true
ip route || true

echo
echo "[I2C / GPIO]"
if [ -e /dev/i2c-1 ]; then
    echo "I2C OK : /dev/i2c-1 detecte"
else
    echo "I2C : /dev/i2c-1 non detecte"
fi
ls -l /dev/gpiochip* 2>/dev/null || true

echo
echo "[AUDITD]"
systemctl status auditd --no-pager -l || true

echo
echo "[SYSSTAT]"
systemctl status sysstat --no-pager -l || true

echo
echo "[SAUVEGARDES]"
echo "$DOSSIER_BACKUP"

echo
info "Durcissement Raspberry Pi E6 termine"

echo
echo "IMPORTANT :"
echo "1. Teste immediatement une nouvelle connexion SSH."
echo "2. Ne ferme PAS cette session tant que le test SSH n'est pas valide."
echo "3. Verifie le service QAI : sudo systemctl status qai.service"
echo "4. Relance ensuite : sudo lynis audit system"
echo "5. Redemarrage conseille : sudo reboot"
