# T08 — Perte MQTT côté boîtier
# T09 — Perte capteur SGP30

---

# T08 — Perte MQTT côté boîtier

## 1. Objectif du test

Vérifier la résilience réseau du boîtier QAI lors d’une perte de connexion MQTT.

Le test valide :

- la détection de la perte MQTT ;
- la signalisation locale via LEDs et status ;
- la reconnexion automatique ;
- la republication du status ;
- la reprise automatique des mesures.

---

## 2. Préconditions

Services actifs sur la VM :

```bash
systemctl status mosquitto
systemctl status mariadb
systemctl status qaimonitor-status.service
systemctl status qaimonitor-mesures.service
```

Service actif sur le boîtier :

```bash
systemctl status qai.service
```

Observer les logs du boîtier :

```bash
journalctl -u qai.service -f
```

Observer le status MQTT :

```bash
mosquitto_sub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/+/status" \
-v
```

---

## Étape 1 — Arrêt du broker Mosquitto

### Action

Sur la VM de monitoring :

```bash
sudo systemctl stop mosquitto
```

---

### Résultat attendu

Le boîtier détecte la perte MQTT.

Logs attendus :

```text
Déconnexion MQTT
```

Le status MQTT cesse d’être publié.

---

## Résultat observé

```text
sur VM : sudo systemctl stop mosquitto

May 15 21:10:00 qai python[8227]: [ERREUR] MQTT_ERR : Déconnexion MQTT : Unspecified error
May 15 21:10:00 qai python[8227]: [MQTT] Déconnexion anormale : Unspecified error
May 15 21:10:08 qai python[8227]: [ERREUR] MQTT_ERR : Client MQTT non connecté

led rouge clignotante 1 Hz


sur VM  sudo systemctl start mos

May 15 21:12:15 qai python[8227]: [INFO] Erreur résolue : MQTT_ERR
May 15 21:12:15 qai python[8227]: [MQTT] Connecté
May 15 21:12:15 qai python[8227]: [ANNONCE] {"timestamp": "2026-05-15T19:12:15.469662+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "etat": "stop", "status_mesure": "stop", "etat_etalonnage": "aucun", "etat_connexion": "connecte_mqtt", "qualite_signal_wifi": 100}
May 15 21:12:15 qai python[8227]: [STATUS] {"timestamp": "2026-05-15T19:12:15.472167+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": true, "mesure_active": false, "campagne_id": 7, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["CAMPAGNE_INACTIVE"]}

led orange clignotante 1 Hz


```

---

## Conclusion étape 1

```text
Etape 1 OK
```

---

## Étape 2 — Observation Wifi Ko

### Action

Observer physiquement les LEDs du boîtier et les logs locaux.

---

### Résultat attendu

Le boîtier signale une erreur réseau cohérente :

| Élément | Résultat attendu |
|---|---|
| LEDs | code erreur réseau |
|ERREUR| WIFI_ERR : Réseau Wi-Fi indisponible


---

## Résultat observé

```text

cligotement lent 1hz orange
sur proxmox : root@opti2:~# ifdown wlp2s0
May 15 21:22:56 qai python[8227]: [ERREUR] WIFI_ERR : Réseau Wi-Fi indisponible
May 15 21:22:56 qai python[8227]: [STATUS] {"timestamp": "2026-05-15T19:22:56.568863+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": null, "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": true, "mesure_active": false, "campagne_id": 7, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {"WIFI_ERR": "Réseau Wi-Fi indisponible"}, "codes_led_actifs": ["CAMPAGNE_INACTIVE", "WIFI_ERR"]}

cligotement rapide orange

root@opti2:~# ifup wlp2s0
May 15 21:22:56 qai python[8227]: [ERREUR] WIFI_ERR : Réseau Wi-Fi indisponible
cligotement lent 1hz orange


May 15 21:24:59 qai python[8227]: [STATUS] {"timestamp": "2026-05-15T19:24:59.827442+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": true, "mesure_active": false, "campagne_id": 7, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["CAMPAGNE_INACTIVE"]}

```

---

## Conclusion étape 2

```text
Etape 2 OK
```

---

## Étape 3 — Redémarrage Mosquitto

### Action

Relancer le broker MQTT :

```bash
sudo systemctl restart mosquitto
```

---

### Résultat attendu

Le boîtier se reconnecte automatiquement au broker MQTT.

---

## Résultat observé

```text
sur VM  sudo systemctl restart mosquitto


May 15 21:30:39 qai python[8227]: [STATUS] {"timestamp": "2026-05-15T19:30:39.103510+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": true, "mesure_active": false, "campagne_id": 7, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["CAMPAGNE_INACTIVE"]}
May 15 21:30:59 qai python[8227]: [ERREUR] MQTT_ERR : Déconnexion MQTT : Unspecified error
May 15 21:30:59 qai python[8227]: [MQTT] Déconnexion anormale : Unspecified error
May 15 21:31:04 qai python[8227]: [MQTT] Déconnexion anormale : Unspecified error
May 15 21:31:04 qai python[8227]: [MQTT] Déconnexion anormale : Unspecified error
May 15 21:31:09 qai python[8227]: [ERREUR] MQTT_ERR : Client MQTT non connecté
May 15 21:31:14 qai python[8227]: [INFO] Erreur résolue : MQTT_ERR
May 15 21:31:14 qai python[8227]: [MQTT] Connecté
May 15 21:31:14 qai python[8227]: [ANNONCE] {"timestamp": "2026-05-15T19:31:14.661291+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "etat": "stop", "status_mesure": "stop", "etat_etalonnage": "aucun", "etat_connexion": "connecte_mqtt", "qualite_signal_wifi": 100}

Dconnexion puis reconnexion automatique

```

---

## Conclusion étape 3

```text
Etape 3 OK
```

---

## Étape 4 — Vérification annonce et status MQTT

### Action

Observer les topics MQTT :

```bash
mosquitto_sub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/+/status" \
-v
```

---

### Résultat attendu

Le boîtier republie :

- son annonce ;
- son status ;
- son état de campagne ;
- son état de mesure.

Exemple attendu :

```json
{
  "mqtt_connecte": true,
  "status_mesure": "start",
  "campagne_active": true,
  "mesure_active": true
}
```

---

## Résultat observé

```text

root@vmmonitoring:/home/adminmonitor# mosquitto_sub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/+/status" \
> -v
qai/boitiers/D8-3A-DD-DD-16-44/status {"timestamp": "2026-05-15T19:50:44.887125+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "start", "campagne_active": true, "mesure_active": true, "campagne_id": 7, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["AIR_DEGRADE"]}

Json ok avec les status
```

---

## Conclusion étape 4

```text
Etape 4 OK

```

---


## Résultat global T08

| Élément | Valeur |
|---|---|
| Test réalisé par |JMP|
| Date |15/05/2026|
| Résultat global |OK |
| Observations | |

---
