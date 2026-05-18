#!/bin/bash
# inventaire_outils_qai_v3_md.sh
# Génère un rapport Markdown.
#
# Utilisation :
# chmod +x inventaire_outils_qai_v3_md.sh
# sudo ./inventaire_outils_qai_v3_md.sh

RAPPORT="inventaire_outils_qai_$(hostname)_$(date +%Y%m%d_%H%M%S).md"

exec > "$RAPPORT" 2>&1

section() {
    echo
    echo "# $1"
    echo
}

sous_section() {
    echo
    echo "## $1"
    echo
}

bloc() {
    echo '```'
    cat
    echo '```'
    echo
}

echo "# Inventaire QAI/E6"
echo
echo "- Date : $(date)"
echo "- Machine : $(hostname -f 2>/dev/null || hostname)"
echo "- Utilisateur : $(id -un)"
echo

section "Système"

{
    grep -E "PRETTY_NAME|VERSION=" /etc/os-release 2>/dev/null
    uname -a
} | bloc

section "Services actifs"

systemctl list-units --type=service --state=running --no-pager | bloc

section "Services activés"

systemctl list-unit-files --type=service --state=enabled --no-pager | bloc

section "Versions principales"

for cmd in \
    "python3 --version" \
    "pip3 --version" \
    "mosquitto -h | head -n 3" \
    "mariadb --version" \
    "node-red --version" \
    "openssl version" \
    "ssh -V" \
    "ufw version" \
    "fail2ban-client version"
do
    sous_section "$cmd"
    bash -c "$cmd" 2>&1 | bloc
done

section "Environnements virtuels"

for venv in /opt/qai/venv315 /opt/qaimonitor/venv; do
    sous_section "$venv"

    if [ -x "$venv/bin/python" ]; then
        {
            "$venv/bin/python" --version
            "$venv/bin/python" -m pip list
        } | bloc
    else
        echo "Non trouvé"
        echo
    fi
done

section "Réseau"

{
    ip -brief address
    echo
    ip route
} | bloc

section "Ports en écoute"

ss -tulpen | bloc

section "NFTABLES"

if command -v nft >/dev/null 2>&1; then
    nft list ruleset | bloc
else
    echo "nft non trouvé"
fi

section "Fail2Ban"

if command -v fail2ban-client >/dev/null 2>&1; then
    fail2ban-client status | bloc
fi

section "UFW"

if command -v ufw >/dev/null 2>&1; then
    ufw status verbose | bloc
fi

section "Mosquitto"

for fichier in \
    /etc/mosquitto/mosquitto.conf \
    /etc/mosquitto/acl
do
    sous_section "$fichier"

    if [ -f "$fichier" ]; then
        sed -E \
            -e 's/(password[[:space:]]*=[[:space:]]*).*/\1********/Ig' \
            -e 's/(pass[[:space:]]*=[[:space:]]*).*/\1********/Ig' \
            -e 's/(key[[:space:]]*=[[:space:]]*).*/\1********/Ig' \
            "$fichier" | bloc
    else
        echo "Absent"
        echo
    fi
done

section "Résumé"

echo "- Rapport généré automatiquement"
echo "- Format : Markdown"
echo "- Compatible GitLab / VSCode / Obsidian"

echo
echo "Rapport généré : $RAPPORT"
