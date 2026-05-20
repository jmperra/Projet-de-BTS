#!/bin/bash
set -e

NOM="$1"
SOURCE="/var/backups/qai/$NOM"
DEST="/opt/nodered/.node-red/public/backups"

case "$NOM" in
  backup_qai_*.sql.gz) ;;
  *) echo "Erreur : nom non autorisé."; exit 1 ;;
esac

[ -f "$SOURCE" ] || { echo "Erreur : fichier introuvable."; exit 1; }

mkdir -p "$DEST"
cp "$SOURCE" "$DEST/$NOM"
chmod 644 "$DEST/$NOM"

echo "$NOM"
