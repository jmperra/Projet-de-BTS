#!/bin/bash
set -e

SERVICES_QAI=(
  "qaimonitor-annonces.service"
  "qaimonitor-mesures.service"
  "qaimonitor-status.service"
  "qaimonitor-surveillance-mesures.service"
)

ERREUR=0

for SERVICE in "${SERVICES_QAI[@]}"; do
  if ! systemctl list-unit-files "$SERVICE" | grep -q "$SERVICE"; then
    echo "ABSENT $SERVICE"
    ERREUR=1
    continue
  fi

  if systemctl is-active --quiet "$SERVICE"; then
    echo "OK $SERVICE"
  else
    echo "KO $SERVICE"
    ERREUR=1
  fi
done

exit "$ERREUR"
