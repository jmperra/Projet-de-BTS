

DOSSIER="/var/backups/qai"
find "$DOSSIER" -maxdepth 1 -type f -name "backup_qai_*.sql.gz" \
  -printf '%T@|{"nom":"%f","chemin":"%p","taille_octets":%s,"date_modification":"%TY-%Tm-%Td %TH:%TM:%TS"}\n' \
  | sort -r -n \
  | cut -d'|' -f2- \
  | jq -s '.'
