#!/bin/bash
# archive_config_services_qai.sh
# Archive les fichiers de configuration utiles du projet QAI/E6.
#
# Fonctionnement :
# - crée un dossier d'archive horodaté ;
# - détecte les services présents sur la machine ;
# - crée un sous-dossier par service ;
# - copie les fichiers de configuration utiles dans le sous-dossier du service ;
# - crée un rapport Markdown par service avec :
#   - rôle du service ;
#   - état systemd ;
#   - chemins des fichiers ;
#   - contenu lisible des fichiers ;
#   - résumé de la configuration ;
# - masque les secrets courants dans le Markdown ;
# - ne copie pas les clés privées, certificats, bases, logs ou archives binaires.
#
# Commandes :
# chmod +x archive_config_services_qai.sh
# sudo ./archive_config_services_qai.sh
#
# Résultat :
# archive_config_qai_<machine>_<date>/
# ├── index.md
# ├── apache2/
# │   ├── apache2.md
# │   └── fichiers/...
# ├── mosquitto/
# │   ├── mosquitto.md
# │   └── fichiers/...
# └── ...

set +e

MACHINE="$(hostname -f 2>/dev/null || hostname)"
DATE_ARCHIVE="$(date +%Y%m%d_%H%M%S)"
RACINE="archive_config_qai_${MACHINE}_${DATE_ARCHIVE}"

mkdir -p "$RACINE"

log() {
    echo "[+] $1"
}

section_md() {
    echo
    echo "# $1"
    echo
}

sous_section_md() {
    echo
    echo "## $1"
    echo
}

bloc_code_debut() {
    echo
    echo '```'
}

bloc_code_fin() {
    echo '```'
    echo
}

commande_existe() {
    command -v "$1" >/dev/null 2>&1
}

service_existe() {
    systemctl list-unit-files "$1" --no-pager --no-legend 2>/dev/null | grep -q "$1"
}

service_actif() {
    systemctl is-active --quiet "$1" 2>/dev/null
}

masquer_secrets() {
    sed -E \
        -e 's/(password[[:space:]]*=[[:space:]]*).*/\1********/Ig' \
        -e 's/(passwd[[:space:]]*=[[:space:]]*).*/\1********/Ig' \
        -e 's/(pass[[:space:]]*=[[:space:]]*).*/\1********/Ig' \
        -e 's/(secret[[:space:]]*=[[:space:]]*).*/\1********/Ig' \
        -e 's/(token[[:space:]]*=[[:space:]]*).*/\1********/Ig' \
        -e 's/(api[_-]?key[[:space:]]*=[[:space:]]*).*/\1********/Ig' \
        -e 's/(key[[:space:]]*=[[:space:]]*).*/\1********/Ig' \
        -e 's/(wpa_passphrase[[:space:]]*=[[:space:]]*).*/\1********/Ig' \
        -e 's/(psk[[:space:]]*=[[:space:]]*).*/\1********/Ig' \
        -e 's/(MYSQL_PWD[[:space:]]*=[[:space:]]*).*/\1********/Ig' \
        -e 's/(MQTT_PASSWORD[[:space:]]*=[[:space:]]*).*/\1********/Ig'
}

est_fichier_sensible_ou_binaire() {
    fichier="$1"

    case "$fichier" in
        *.key|*.pem|*.crt|*.csr|*.p12|*.pfx|*.jks|*.sqlite|*.db|*.log|*.pid|*.sock|*.pyc|*.png|*.jpg|*.jpeg|*.gif|*.zip|*.gz|*.tgz|*.tar|*.xz|*.7z|*.keepass|*.kdbx|*.bak|*.old|*credentials*|*flows_cred.json|*.service.wants/*)
            return 0
            ;;
        *)
            return 1
            ;;
    esac
}

copier_fichier() {
    service="$1"
    fichier="$2"
    dossier_service="$RACINE/$service"
    dossier_fichiers="$dossier_service/fichiers"

    [ -f "$fichier" ] || return

    if est_fichier_sensible_ou_binaire "$fichier"; then
        echo "- Non copié : \`$fichier\` fichier sensible, binaire, log, certificat, clé, sauvegarde ou archive."
        return
    fi

    destination="$dossier_fichiers${fichier}"
    mkdir -p "$(dirname "$destination")"
    cp -a "$fichier" "$destination" 2>/dev/null

    if [ $? -eq 0 ]; then
        echo "- Copié : \`$fichier\` vers \`fichiers$fichier\`"
    else
        echo "- Erreur copie : \`$fichier\`"
    fi
}

ajouter_contenu_fichier_md() {
    fichier="$1"

    echo
    echo "### $fichier"
    echo

    if [ ! -f "$fichier" ]; then
        echo "Fichier absent."
        return
    fi

    if est_fichier_sensible_ou_binaire "$fichier"; then
        echo "Contenu non affiché : fichier sensible, binaire, log, certificat, clé, sauvegarde ou archive."
        return
    fi

    bloc_code_debut
    masquer_secrets < "$fichier" 2>/dev/null
    bloc_code_fin
}

ajouter_dossier() {
    service="$1"
    dossier="$2"
    profondeur="${3:-3}"

    if [ ! -d "$dossier" ]; then
        echo "- Absent : \`$dossier\`"
        return
    fi

    echo "- Dossier présent : \`$dossier\`"

    find "$dossier" -maxdepth "$profondeur" -type f 2>/dev/null | sort | while read -r fichier; do
        copier_fichier "$service" "$fichier"
    done
}

ajouter_contenu_dossier_md() {
    dossier="$1"
    profondeur="${2:-3}"

    echo
    echo "### Dossier $dossier"
    echo

    if [ ! -d "$dossier" ]; then
        echo "Dossier absent."
        return
    fi

    echo "Fichiers détectés :"
    echo
    find "$dossier" -maxdepth "$profondeur" -type f 2>/dev/null | sort | sed 's/^/- `/' | sed 's/$/`/'
    echo

    find "$dossier" -maxdepth "$profondeur" -type f 2>/dev/null | sort | while read -r fichier; do
        ajouter_contenu_fichier_md "$fichier"
    done
}

lister_elements_service() {
    service="$1"

    case "$service" in
        systeme)
            echo "F:/etc/os-release"
            echo "F:/etc/hostname"
            echo "F:/etc/hosts"
            echo "F:/etc/fstab"
            ;;

        ssh)
            echo "F:/etc/ssh/sshd_config"
            echo "D:/etc/ssh/sshd_config.d:2"
            ;;

        ufw)
            echo "F:/etc/default/ufw"
            echo "F:/etc/ufw/user.rules"
            echo "F:/etc/ufw/user6.rules"
            echo "D:/etc/ufw/applications.d:2"
            ;;

        nftables)
            echo "F:/etc/nftables.conf"
            echo "D:/etc/nftables.d:3"
            echo "F:/etc/systemd/system/qai-ipforward.service"
            ;;

        fail2ban)
            echo "F:/etc/fail2ban/jail.local"
            echo "D:/etc/fail2ban/jail.d:2"
            echo "F:/etc/fail2ban/filter.d/mosquitto.conf"
            echo "F:/etc/fail2ban/filter.d/nodered.conf"
            echo "F:/etc/fail2ban/filter.d/sshd.conf"
            echo "F:/etc/fail2ban/filter.d/mysqld-auth.conf"
            ;;

        mosquitto)
            echo "F:/etc/mosquitto/mosquitto.conf"
            echo "D:/etc/mosquitto/conf.d:3"
            echo "F:/etc/mosquitto/acl"
            echo "F:/etc/systemd/system/mosquitto.service"
            ;;

        mariadb)
            echo "F:/etc/mysql/my.cnf"
            echo "D:/etc/mysql/mariadb.conf.d:3"
            echo "D:/etc/mysql/conf.d:3"
            echo "F:/etc/systemd/system/mariadb.service"
            echo "F:/etc/systemd/system/mariadb-replication-tunnel.service"
            ;;

        apache2)
            echo "F:/etc/apache2/apache2.conf"
            echo "F:/etc/apache2/ports.conf"
            echo "D:/etc/apache2/sites-available:3"
            echo "D:/etc/apache2/sites-enabled:3"
            echo "D:/etc/apache2/conf-available:2"
            echo "D:/etc/apache2/conf-enabled:2"
            echo "D:/etc/apache2/mods-enabled:2"
            ;;

        dnsmasq)
            echo "F:/etc/dnsmasq.conf"
            echo "F:/etc/default/dnsmasq"
            echo "D:/etc/dnsmasq.d:3"
            ;;

        chrony)
            echo "F:/etc/chrony/chrony.conf"
            echo "D:/etc/chrony/conf.d:2"
            ;;

        systemd-timesyncd)
            echo "F:/etc/systemd/timesyncd.conf"
            echo "D:/etc/systemd/timesyncd.conf.d:2"
            ;;

        rsyslog)
            echo "F:/etc/rsyslog.conf"
            echo "D:/etc/rsyslog.d:3"
            ;;

        auditd)
            echo "F:/etc/audit/auditd.conf"
            echo "D:/etc/audit/rules.d:3"
            ;;

        unattended-upgrades)
            echo "F:/etc/apt/apt.conf.d/20auto-upgrades"
            echo "F:/etc/apt/apt.conf.d/50unattended-upgrades"
            ;;

        hostapd)
            echo "D:/etc/hostapd:3"
            echo "F:/etc/default/hostapd"
            echo "F:/etc/systemd/system/hostapd-iot.service"
            echo "F:/etc/systemd/system/hostapd-clients.service"
            ;;

        proxmox)
            echo "F:/etc/network/interfaces"
            echo "D:/etc/network/interfaces.d:2"
            echo "D:/etc/pve/firewall:3"
            echo "D:/etc/pve/qemu-server:2"
            echo "D:/etc/pve/lxc:2"
            echo "D:/etc/pve/sdn:3"
            ;;

        nodered)
            echo "F:/etc/systemd/system/nodered.service"
            echo "D:/opt/nodered/.node-red:2"
            ;;

        nodered-public)
            echo "F:/etc/systemd/system/nodered-public.service"
            echo "D:/opt/nodered-public:2"
            ;;

        qaimonitor)
            echo "F:/etc/systemd/system/qaimonitor-annonces.service"
            echo "F:/etc/systemd/system/qaimonitor-mesures.service"
            echo "F:/etc/systemd/system/qaimonitor-status.service"
            echo "F:/etc/systemd/system/qaimonitor-surveillance-mesures.service"
            echo "D:/opt/qaimonitor/scripts:4"
            echo "D:/opt/qaimonitor/scripts/config:3"
            ;;

        qai-boitier)
            echo "F:/etc/systemd/system/qai.service"
            echo "D:/opt/qai/scripts:4"
            echo "D:/opt/qai/scripts/config:3"
            echo "D:/etc/NetworkManager/system-connections:2"
            echo "F:/etc/wpa_supplicant/wpa_supplicant.conf"
            ;;

        network)
            echo "F:/etc/network/interfaces"
            echo "D:/etc/network/interfaces.d:2"
            echo "D:/etc/NetworkManager/system-connections:2"
            echo "F:/etc/sysctl.conf"
            echo "D:/etc/sysctl.d:2"
            ;;
    esac
}

synthese_service() {
    service="$1"

    case "$service" in
        systeme) echo "Fichiers système de base utiles pour identifier l'OS, le nom machine, les hôtes locaux et les montages." ;;
        ssh) echo "Configuration du service d'administration distante SSH." ;;
        ufw) echo "Règles persistantes du pare-feu UFW." ;;
        nftables) echo "Configuration nftables persistante et services associés au routage/filtrage." ;;
        fail2ban) echo "Configuration anti-bruteforce et filtres personnalisés." ;;
        mosquitto) echo "Configuration du broker MQTT, des listeners TLS et des ACL." ;;
        mariadb) echo "Configuration MariaDB, écoute réseau locale et tunnel éventuel de réplication." ;;
        apache2) echo "Configuration Apache, sites actifs, reverse proxy et ports HTTP/HTTPS." ;;
        dnsmasq) echo "Configuration DNS/DHCP locale et baux si présents." ;;
        chrony) echo "Configuration NTP par chrony." ;;
        systemd-timesyncd) echo "Configuration de synchronisation horaire systemd-timesyncd." ;;
        rsyslog) echo "Configuration de journalisation système." ;;
        auditd) echo "Configuration d'audit système." ;;
        unattended-upgrades) echo "Configuration des mises à jour automatiques." ;;
        hostapd) echo "Configuration des points d'accès Wi-Fi et SSID." ;;
        proxmox) echo "Configuration Proxmox : interfaces, VM, firewall, SDN." ;;
        nodered) echo "Configuration Node-RED technicien." ;;
        nodered-public) echo "Configuration Node-RED public." ;;
        qaimonitor) echo "Services Python de monitoring QAI et configuration applicative." ;;
        qai-boitier) echo "Service embarqué QAI, scripts capteur, MQTT et réseau Wi-Fi du Raspberry." ;;
        network) echo "Configuration réseau générique, interfaces, NetworkManager et sysctl." ;;
        *) echo "Service ou composant technique du projet QAI." ;;
    esac
}

service_pertinent() {
    service="$1"

    case "$service" in
        systeme|network|ssh)
            return 0
            ;;
        ufw)
            command -v ufw >/dev/null 2>&1 || [ -d /etc/ufw ]
            ;;
        nftables)
            command -v nft >/dev/null 2>&1 || [ -f /etc/nftables.conf ]
            ;;
        fail2ban)
            service_existe fail2ban.service || [ -d /etc/fail2ban ]
            ;;
        mosquitto)
            service_existe mosquitto.service || [ -d /etc/mosquitto ]
            ;;
        mariadb)
            service_existe mariadb.service || [ -d /etc/mysql ]
            ;;
        apache2)
            service_existe apache2.service || [ -d /etc/apache2 ]
            ;;
        dnsmasq)
            service_existe dnsmasq.service || [ -f /etc/dnsmasq.conf ] || [ -d /etc/dnsmasq.d ]
            ;;
        chrony)
            service_existe chrony.service || [ -f /etc/chrony/chrony.conf ]
            ;;
        systemd-timesyncd)
            service_existe systemd-timesyncd.service || [ -f /etc/systemd/timesyncd.conf ]
            ;;
        rsyslog)
            service_existe rsyslog.service || [ -f /etc/rsyslog.conf ]
            ;;
        auditd)
            service_existe auditd.service || [ -d /etc/audit ]
            ;;
        unattended-upgrades)
            service_existe unattended-upgrades.service || [ -f /etc/apt/apt.conf.d/50unattended-upgrades ]
            ;;
        hostapd)
            service_existe hostapd.service || service_existe hostapd-iot.service || service_existe hostapd-clients.service || [ -d /etc/hostapd ]
            ;;
        proxmox)
            service_existe pveproxy.service || [ -d /etc/pve ]
            ;;
        nodered)
            service_existe nodered.service || [ -d /opt/nodered ]
            ;;
        nodered-public)
            service_existe nodered-public.service || [ -d /opt/nodered-public ]
            ;;
        qaimonitor)
            systemctl list-unit-files "qaimonitor-*.service" --no-pager --no-legend 2>/dev/null | grep -q qaimonitor || [ -d /opt/qaimonitor ]
            ;;
        qai-boitier)
            service_existe qai.service || [ -d /opt/qai ]
            ;;
        *)
            return 1
            ;;
    esac
}

generer_service() {
    service="$1"
    dossier_service="$RACINE/$service"
    dossier_fichiers="$dossier_service/fichiers"
    rapport="$dossier_service/${service}.md"

    mkdir -p "$dossier_fichiers"

    log "Service : $service"

    {
        echo "# Archive configuration - $service"
        echo
        echo "- Machine : $MACHINE"
        echo "- Date : $(date)"
        echo "- Dossier fichiers : \`fichiers/\`"
        echo
        echo "## Synthèse"
        echo
        synthese_service "$service"
        echo

        echo "## Etat systemd"
        echo
        bloc_code_debut
        case "$service" in
            qaimonitor)
                for unit in qaimonitor-annonces.service qaimonitor-mesures.service qaimonitor-status.service qaimonitor-surveillance-mesures.service; do
                    systemctl status "$unit" --no-pager -l 2>/dev/null || true
                    echo
                done
                ;;
            hostapd)
                for unit in hostapd.service hostapd-iot.service hostapd-clients.service; do
                    systemctl status "$unit" --no-pager -l 2>/dev/null || true
                    echo
                done
                ;;
            proxmox)
                for unit in pveproxy.service pvedaemon.service pve-firewall.service proxmox-firewall.service; do
                    systemctl status "$unit" --no-pager -l 2>/dev/null || true
                    echo
                done
                ;;
            nftables)
                systemctl status nftables.service --no-pager -l 2>/dev/null || true
                systemctl status qai-ipforward.service --no-pager -l 2>/dev/null || true
                ;;
            *)
                systemctl status "$service" --no-pager -l 2>/dev/null || true
                systemctl status "${service}.service" --no-pager -l 2>/dev/null || true
                ;;
        esac
        bloc_code_fin

        echo "## Fichiers copiés"
        echo

        lister_elements_service "$service" | while IFS= read -r entree; do
            type_entree="${entree%%:*}"
            reste="${entree#*:}"

            if [ "$type_entree" = "F" ]; then
                copier_fichier "$service" "$reste"
            elif [ "$type_entree" = "D" ]; then
                dossier="${reste%%:*}"
                profondeur="${reste##*:}"
                ajouter_dossier "$service" "$dossier" "$profondeur"
            fi
        done

        echo
        echo "## Contenu des configurations"
        echo

        lister_elements_service "$service" | while IFS= read -r entree; do
            type_entree="${entree%%:*}"
            reste="${entree#*:}"

            if [ "$type_entree" = "F" ]; then
                ajouter_contenu_fichier_md "$reste"
            elif [ "$type_entree" = "D" ]; then
                dossier="${reste%%:*}"
                profondeur="${reste##*:}"
                ajouter_contenu_dossier_md "$dossier" "$profondeur"
            fi
        done

        echo
        echo "## Etat dynamique utile"
        echo
        bloc_code_debut
        case "$service" in
            dnsmasq)
                echo "--- Baux DHCP ---"
                cat /var/lib/misc/dnsmasq.leases 2>/dev/null || echo "Aucun bail DHCP trouvé"
                ;;
            nftables)
                echo "--- Tables nftables ---"
                nft list tables 2>/dev/null || true
                echo
                echo "--- Ruleset nftables ---"
                nft list ruleset 2>/dev/null || true
                ;;
            ufw)
                ufw status verbose 2>/dev/null || true
                ;;
            fail2ban)
                fail2ban-client status 2>/dev/null || true
                ;;
            proxmox)
                echo "--- VM ---"
                qm list 2>/dev/null || true
                echo
                echo "--- LXC ---"
                pct list 2>/dev/null || true
                ;;
            mariadb)
                echo "--- Ports MariaDB / tunnel ---"
                ss -tulpen 2>/dev/null | grep -E ':3306 |:13306 ' || true
                ;;
            mosquitto)
                echo "--- Ports MQTT ---"
                ss -tulpen 2>/dev/null | grep -E ':1883 |:8883 ' || true
                ;;
            apache2|nodered|nodered-public)
                echo "--- Ports web ---"
                ss -tulpen 2>/dev/null | grep -E ':80 |:443 |:1880 |:1881 ' || true
                ;;
            network)
                ip -brief address 2>/dev/null
                echo
                ip route 2>/dev/null
                echo
                sysctl net.ipv4.ip_forward net.ipv6.conf.all.forwarding 2>/dev/null
                ;;
            *)
                echo "Aucun état dynamique spécifique."
                ;;
        esac
        bloc_code_fin

        echo
        echo "## Fin"
        echo
        echo "Rapport généré automatiquement par \`archive_config_services_qai.sh\`."

    } > "$rapport"
}

SERVICES="
systeme
network
ssh
ufw
nftables
fail2ban
mosquitto
mariadb
apache2
dnsmasq
chrony
systemd-timesyncd
rsyslog
auditd
unattended-upgrades
hostapd
proxmox
nodered
nodered-public
qaimonitor
qai-boitier
"

log "Création de l'archive : $RACINE"

{
    echo "# Archive des configurations QAI/E6"
    echo
    echo "- Machine : $MACHINE"
    echo "- Date : $(date)"
    echo "- Racine : \`$RACINE\`"
    echo
    echo "## Objectif"
    echo
    echo "Cette archive conserve les fichiers de configuration utiles, classés par service, avec un rapport Markdown par service."
    echo
    echo "Les secrets courants sont masqués dans les rapports Markdown. Les clés privées, certificats, logs, bases et archives ne sont pas copiés."
    echo
    echo "## Services archivés"
    echo
} > "$RACINE/index.md"

for service in $SERVICES; do
    if service_pertinent "$service"; then
        generer_service "$service"
        echo "- [$service]($service/${service}.md)" >> "$RACINE/index.md"
    fi
done

{
    echo
    echo "## Arborescence"
    echo
    bloc_code_debut
    find "$RACINE" -maxdepth 3 -type f | sort
    bloc_code_fin
} >> "$RACINE/index.md"

log "Archive terminée : $RACINE"
log "Index : $RACINE/index.md"

if command -v tar >/dev/null 2>&1; then
    tar -czf "${RACINE}.tar.gz" "$RACINE" 2>/dev/null
    log "Archive compressée : ${RACINE}.tar.gz"
fi
