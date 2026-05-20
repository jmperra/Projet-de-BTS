#!/bin/bash
set -e

DOSSIER="/var/backups/qai"
DATE="$(date '+%Y-%m-%d_%H-%M')"
FICHIER="${DOSSIER}/backup_qai_${DATE}.sql.gz"

mkdir -p "$DOSSIER"

mariadb-dump qai_db | gzip > "$FICHIER"

chmod 640 "$FICHIER"
chown root:root "$FICHIER"

echo "$FICHIER"
