#!/bin/bash
set -e

SERVICES_QAI=(
  "qaimonitor-annonces.service"
  "qaimonitor-mesures.service"
  "qaimonitor-status.service"
  "qaimonitor-surveillance-mesures.service"
)

for SERVICE in "${SERVICES_QAI[@]}"; do
  if ! systemctl list-unit-files "$SERVICE" | grep -q "$SERVICE"; then
    echo "Service absent ignoré : $SERVICE"
    continue
  fi

  if systemctl is-active --quiet "$SERVICE"; then
    echo "Déjà actif : $SERVICE"
  else
    echo "Redémarrage : $SERVICE"
    systemctl restart "$SERVICE"
  fi
done

echo "Contrôle final :"
/usr/local/bin/qai_check_services.sh
