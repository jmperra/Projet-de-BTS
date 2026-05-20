#!/bin/bash
set -e

NOM="$1"
DOSSIER="/var/backups/qai"

SERVICES_QAI=(
  "qaimonitor.service"
  "qaimonitor-annonces.service"
  "qaimonitor-mesures.service"
  "qaimonitor-status.service"
  "qaimonitor-surveillance-mesures.service"
)

case "$NOM" in
  backup_qai_*.sql.gz) ;;
  *)
    echo "Erreur : nom de sauvegarde non autorisé."
    exit 1
    ;;
esac

BACKUP="${DOSSIER}/${NOM}"

if [ ! -f "$BACKUP" ]; then
  echo "Erreur : sauvegarde introuvable : $BACKUP"
  exit 1
fi

DATE_UTC="$(date -u +%Y%m%d_%H%M%S)"
PRE_RESTORE="${DOSSIER}/pre_restore_qai_db_${DATE_UTC}.sql.gz"

echo "Sauvegarde de sécurité avant restauration : $PRE_RESTORE"
mariadb-dump qai_db | gzip > "$PRE_RESTORE"

echo "Arrêt des services QAI existants..."
for SERVICE in "${SERVICES_QAI[@]}"; do
  if systemctl list-unit-files "$SERVICE" | grep -q "$SERVICE"; then
    echo "Arrêt : $SERVICE"
    systemctl stop "$SERVICE" || true
  else
    echo "Service absent ignoré : $SERVICE"
  fi
done

echo "Réinitialisation de la base qai_db..."
mariadb -e "DROP DATABASE IF EXISTS qai_db; CREATE DATABASE qai_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

echo "Restauration depuis : $BACKUP"
gunzip -c "$BACKUP" | mariadb qai_db

echo "Redémarrage des services QAI existants..."
for SERVICE in "${SERVICES_QAI[@]}"; do
  if systemctl list-unit-files "$SERVICE" | grep -q "$SERVICE"; then
    echo "Démarrage : $SERVICE"
    systemctl start "$SERVICE" || true
  else
    echo "Service absent ignoré : $SERVICE"
  fi
done

echo "Restauration terminée depuis : $NOM"
