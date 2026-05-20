#!/bin/bash

# ==========================================================
# Sauvegarde + purge MariaDB - Projet QAI
# ==========================================================

DATE=$(date +"%Y-%m-%d_%H-%M")
DOSSIER_BACKUP="/var/backups/qai"
FICHIER="backup_qai_${DATE}.sql.gz"
BDD="qai_db"

mkdir -p "${DOSSIER_BACKUP}"
chmod 700 "${DOSSIER_BACKUP}"

# 1. Sauvegarde compressée
mysqldump "${BDD}" | gzip > "${DOSSIER_BACKUP}/${FICHIER}"

# 2. Si sauvegarde OK, purge des anciennes données
if [ $? -eq 0 ]; then
    echo "[OK] Sauvegarde créée : ${FICHIER}"

    mariadb "${BDD}" -e "
    DELETE FROM campagne_mesure
    WHERE date_fin IS NOT NULL
      AND date_fin < DATE_SUB(NOW(), INTERVAL 2 MONTH);

    DELETE FROM journal_technicien
    WHERE timestamp_action < DATE_SUB(NOW(), INTERVAL 2 MONTH);
    "

    if [ $? -eq 0 ]; then
        echo "[OK] Purge des données de plus de 2 mois effectuée"
    else
        echo "[ERREUR] Échec de la purge des anciennes données"
        exit 1
    fi
else
    echo "[ERREUR] Échec sauvegarde - purge annulée"
    exit 1
fi

# 3. Suppression des sauvegardes de plus de 60 jours
find "${DOSSIER_BACKUP}" -name "*.sql.gz" -mtime +60 -delete

echo "[OK] Rotation des sauvegardes terminée"
