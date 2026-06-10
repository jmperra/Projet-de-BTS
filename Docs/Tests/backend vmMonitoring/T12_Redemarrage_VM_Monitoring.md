# T12 — Redémarrage VM monitoring

## 1. Objectif du test

Vérifier qu’un redémarrage complet de la VM de monitoring permet :

- la reprise automatique des services ;
- la reconnexion des boîtiers QAI ;
- la reprise des publications MQTT ;
- la reprise des insertions MariaDB ;
- la cohérence des données après redémarrage.

---

## 2. Préconditions

## 2.1 Campagne active

Vérifier qu’une campagne active existe :

```sql
SELECT
    id_campagne,
    nom,
    active
FROM campagne_mesure
WHERE active = 1;
```

---

## 2.2 Mesures en cours

Vérifier que les mesures arrivent avant redémarrage :

```bash
mosquitto_sub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/#" \
-v
```

---

# 3. Procédure de test

---

## Étape 1 — Vérifier les mesures avant redémarrage

### Action

Contrôler les mesures MQTT et la base MariaDB avant reboot.

```sql
SELECT
    COUNT(*) AS nb_mesures,
    MAX(timestamp_mesure) AS derniere_mesure
FROM mesure;
```

---

### Résultat attendu

Des mesures récentes doivent être présentes.

---

## Résultat observé

```text
root@vmmonitoring:/home/adminmonitor# mosquitto_sub -h "$MQTT_BROKER" -p "$MQTT_PORT" -u "$MQTT_USER" -P "
$MQTT_PASSWORD" --cafile "$MQTT_CERT" -t "qai/boitiers/D8-3A-DD-DD-16-44/status" -v
qai/boitiers/D8-3A-DD-DD-16-44/status {"timestamp": "2026-05-15T21:24:09.437294+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "start", "campagne_active": true, "mesure_active": true, "campagne_id": 7, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 100, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["AIR_DEGRADE"]}


MariaDB [qai_db]> SELECT
    ->     COUNT(*) AS nb_mesures,
    ->     MAX(timestamp_mesure) AS derniere_mesure
    -> FROM mesure;
+------------+---------------------+
| nb_mesures | derniere_mesure     |
+------------+---------------------+
|       4540 | 2026-05-15 21:24:30 |
+------------+---------------------+
1 row in set (0,002 sec)
```

---

## Conclusion étape 1

```text

```

---

## Étape 2 — Redémarrer la VM

### Action

Sur la VM monitoring :

```bash
sudo reboot
```

---

### Résultat attendu

La VM redémarre correctement.

---

## Résultat observé

```text
Sur la VM 
sudo reboot


Le boitier avec led rouge cligotante rapide

apres quelques secondes, reprises du rouge fixe

MariaDB [qai_db]> SELECT
    ->     COUNT(*) AS nb_mesures,
    ->     MAX(timestamp_mesure) AS derniere_mesure
    -> FROM mesure;
+------------+---------------------+
| nb_mesures | derniere_mesure     |
+------------+---------------------+
|       4553 | 2026-05-15 21:27:13 |
+------------+---------------------+
1 row in set (0,001 sec)





```

---

## Conclusion étape 2

```text
La transmission des mesure a repris normalement apres redémmarage de la VM
```

---

## Étape 3 — Vérifier les services serveur

### Action

Après redémarrage :

```bash
systemctl status mariadb
systemctl status mosquitto
systemctl status nodered
systemctl status qaimonitor-status.service
systemctl status qaimonitor-mesures.service
systemctl status qaimonitor-surveillance-mesures.service
```

---

### Résultat attendu

Tous les services doivent être actifs.

---

## Résultat observé

```text
root@vmmonitoring:/home/adminmonitor# systemctl status mariadb
systemctl status mosquitto
systemctl status nodered
systemctl status qaimonitor-status.service
systemctl status qaimonitor-mesures.service
systemctl status qaimonitor-surveillance-mesures.service
● mariadb.service - MariaDB 11.8.6 database server
     Loaded: loaded (/usr/lib/systemd/system/mariadb.service; enabled; preset: enabled)
     Active: active (running) since Fri 2026-05-15 23:25:27 CEST; 3min 7s ago
 Invocation: 615ec0e9c37d404495395cec00b4592f
       Docs: man:mariadbd(8)
             https://mariadb.com/kb/en/library/systemd/
    Process: 774 ExecStartPre=/bin/sh -c [ ! -e /usr/bin/galera_recovery ] && VAR= ||   VAR=`/usr/bin/gal>
    Process: 1273 ExecStartPost=/bin/rm -f /run/mysqld/wsrep-start-position /run/mysqld/wsrep-new-cluster>
    Process: 1281 ExecStartPost=/etc/mysql/debian-start (code=exited, status=0/SUCCESS)
   Main PID: 1015 (mariadbd)
     Status: "Taking your SQL requests now..."
      Tasks: 22 (limit: 61737)
     Memory: 161.3M (peak: 164M)
        CPU: 2.049s
     CGroup: /system.slice/mariadb.service
             └─1015 /usr/sbin/mariadbd

mai 15 23:25:26 vmmonitoring.eryann.lan mariadbd[1015]: 2026-05-15 23:25:26 0 [Note] InnoDB: Loading buff>
mai 15 23:25:26 vmmonitoring.eryann.lan mariadbd[1015]: 2026-05-15 23:25:26 0 [Note] Plugin 'FEEDBACK' is>
mai 15 23:25:26 vmmonitoring.eryann.lan mariadbd[1015]: 2026-05-15 23:25:26 0 [Note] Plugin 'wsrep-provid>
mai 15 23:25:26 vmmonitoring.eryann.lan mariadbd[1015]: 2026-05-15 23:25:26 0 [Note] InnoDB: Buffer pool(>
mai 15 23:25:27 vmmonitoring.eryann.lan mariadbd[1015]: 2026-05-15 23:25:27 0 [Note] Server socket create>
mai 15 23:25:27 vmmonitoring.eryann.lan mariadbd[1015]: 2026-05-15 23:25:27 0 [Note] mariadbd: Event Sche>
mai 15 23:25:27 vmmonitoring.eryann.lan mariadbd[1015]: 2026-05-15 23:25:27 0 [Note] /usr/sbin/mariadbd: >
mai 15 23:25:27 vmmonitoring.eryann.lan mariadbd[1015]: Version: '11.8.6-MariaDB-0+deb13u1 from Debian-lo>
mai 15 23:25:27 vmmonitoring.eryann.lan systemd[1]: Started mariadb.service - MariaDB 11.8.6 database ser>
mai 15 23:26:09 vmmonitoring.eryann.lan mariadbd[1015]: 2026-05-15 23:26:09 48 [Note] Start binlog_dump t>
● mosquitto.service - Mosquitto MQTT Broker
     Loaded: loaded (/usr/lib/systemd/system/mosquitto.service; enabled; preset: enabled)
     Active: active (running) since Fri 2026-05-15 23:25:26 CEST; 3min 9s ago
 Invocation: a25257bcce05489fa2f09bc63b90d94f
       Docs: man:mosquitto.conf(5)
             man:mosquitto(8)
    Process: 777 ExecStartPre=/bin/mkdir -m 740 -p /var/log/mosquitto (code=exited, status=0/SUCCESS)
    Process: 800 ExecStartPre=/bin/chown mosquitto:mosquitto /var/log/mosquitto (code=exited, status=0/SU>
    Process: 811 ExecStartPre=/bin/mkdir -m 740 -p /run/mosquitto (code=exited, status=0/SUCCESS)
    Process: 815 ExecStartPre=/bin/chown mosquitto:mosquitto /run/mosquitto (code=exited, status=0/SUCCES>
   Main PID: 827 (mosquitto)
      Tasks: 1 (limit: 9354)
     Memory: 3.6M (peak: 4.1M)
        CPU: 159ms
     CGroup: /system.slice/mosquitto.service
             └─827 /usr/sbin/mosquitto -c /etc/mosquitto/mosquitto.conf

mai 15 23:25:26 vmmonitoring.eryann.lan systemd[1]: Starting mosquitto.service - Mosquitto MQTT Broker...
mai 15 23:25:26 vmmonitoring.eryann.lan mosquitto[827]: 1778880326: Loading config file /etc/mosquitto/co>
mai 15 23:25:26 vmmonitoring.eryann.lan systemd[1]: Started mosquitto.service - Mosquitto MQTT Broker.
● nodered.service - Node-RED
     Loaded: loaded (/etc/systemd/system/nodered.service; enabled; preset: enabled)
     Active: active (running) since Fri 2026-05-15 23:25:26 CEST; 3min 10s ago
 Invocation: 82760536bb4b4ccfbe80efb647f9326e
   Main PID: 779 (node-red)
      Tasks: 11 (limit: 9354)
     Memory: 157M (peak: 183.3M)
        CPU: 2.289s
     CGroup: /system.slice/nodered.service
             └─779 node-red

mai 15 23:26:14 vmmonitoring.eryann.lan node-red[779]: 15 May 23:26:14 - [info] [mqtt-broker:MQTT QAI TLS>
mai 15 23:26:29 vmmonitoring.eryann.lan node-red[779]: 15 May 23:26:29 - [info] [mqtt-broker:MQTT QAI TLS>
mai 15 23:26:44 vmmonitoring.eryann.lan node-red[779]: 15 May 23:26:44 - [info] [mqtt-broker:MQTT QAI TLS>
mai 15 23:26:59 vmmonitoring.eryann.lan node-red[779]: 15 May 23:26:59 - [info] [mqtt-broker:MQTT QAI TLS>
mai 15 23:27:14 vmmonitoring.eryann.lan node-red[779]: 15 May 23:27:14 - [info] [mqtt-broker:MQTT QAI TLS>
mai 15 23:27:29 vmmonitoring.eryann.lan node-red[779]: 15 May 23:27:29 - [info] [mqtt-broker:MQTT QAI TLS>
mai 15 23:27:44 vmmonitoring.eryann.lan node-red[779]: 15 May 23:27:44 - [info] [mqtt-broker:MQTT QAI TLS>
mai 15 23:27:59 vmmonitoring.eryann.lan node-red[779]: 15 May 23:27:59 - [info] [mqtt-broker:MQTT QAI TLS>
mai 15 23:28:14 vmmonitoring.eryann.lan node-red[779]: 15 May 23:28:14 - [info] [mqtt-broker:MQTT QAI TLS>
mai 15 23:28:29 vmmonitoring.eryann.lan node-red[779]: 15 May 23:28:29 - [info] [mqtt-broker:MQTT QAI TLS>
● qaimonitor-status.service - Service réception status boîtiers QAI
     Loaded: loaded (/etc/systemd/system/qaimonitor-status.service; enabled; preset: enabled)
     Active: active (running) since Fri 2026-05-15 23:25:27 CEST; 3min 10s ago
 Invocation: f72d0b0e315544149d92b309a85a1078
   Main PID: 1290 (python)
      Tasks: 1 (limit: 9354)
     Memory: 28.6M (peak: 30.6M)
        CPU: 840ms
     CGroup: /system.slice/qaimonitor-status.service
             └─1290 /opt/qaimonitor/venv/bin/python -u /opt/qaimonitor/scripts/reception_status_boitier.py

mai 15 23:27:13 vmmonitoring.eryann.lan python[1290]: [ERREUR] status_mesure invalide ignoré : start
mai 15 23:27:13 vmmonitoring.eryann.lan python[1290]: [STATUS] D8:3A:DD:DD:16:44 | hostname=qai | ip=192.>
mai 15 23:27:44 vmmonitoring.eryann.lan python[1290]: [MQTT] Status reçu sur qai/boitiers/D8-3A-DD-DD-16->
mai 15 23:27:44 vmmonitoring.eryann.lan python[1290]: [MQTT] Payload status reçu pour mac=D8:3A:DD:DD:16:>
mai 15 23:27:44 vmmonitoring.eryann.lan python[1290]: [ERREUR] status_mesure invalide ignoré : start
mai 15 23:27:44 vmmonitoring.eryann.lan python[1290]: [STATUS] D8:3A:DD:DD:16:44 | hostname=qai | ip=192.>
mai 15 23:28:15 vmmonitoring.eryann.lan python[1290]: [MQTT] Status reçu sur qai/boitiers/D8-3A-DD-DD-16->
mai 15 23:28:15 vmmonitoring.eryann.lan python[1290]: [MQTT] Payload status reçu pour mac=D8:3A:DD:DD:16:>
mai 15 23:28:15 vmmonitoring.eryann.lan python[1290]: [ERREUR] status_mesure invalide ignoré : start
mai 15 23:28:15 vmmonitoring.eryann.lan python[1290]: [STATUS] D8:3A:DD:DD:16:44 | hostname=qai | ip=192.>
● qaimonitor-mesures.service - Service reception mesures QAI
     Loaded: loaded (/etc/systemd/system/qaimonitor-mesures.service; enabled; preset: enabled)
     Active: active (running) since Fri 2026-05-15 23:25:27 CEST; 3min 10s ago
 Invocation: 7a227f27d9f245c4b00f49973129f776
   Main PID: 1289 (python)
      Tasks: 1 (limit: 9354)
     Memory: 25.3M (peak: 27.3M)
        CPU: 1.488s
     CGroup: /system.slice/qaimonitor-mesures.service
             └─1289 /opt/qaimonitor/venv/bin/python -u /opt/qaimonitor/scripts/reception_mesures.py

mai 15 23:28:05 vmmonitoring.eryann.lan python[1289]: [MESURE] mac=D8:3A:DD:DD:16:44 | campagne_id=7 | id>
mai 15 23:28:15 vmmonitoring.eryann.lan python[1289]: [MQTT] Message reçu sur qai/mesures/D8-3A-DD-DD-16->
mai 15 23:28:15 vmmonitoring.eryann.lan python[1289]: [MQTT] Payload mesure reçu pour mac=D8:3A:DD:DD:16:>
mai 15 23:28:15 vmmonitoring.eryann.lan python[1289]: [MESURE] mac=D8:3A:DD:DD:16:44 | campagne_id=7 | id>
mai 15 23:28:25 vmmonitoring.eryann.lan python[1289]: [MQTT] Message reçu sur qai/mesures/D8-3A-DD-DD-16->
mai 15 23:28:25 vmmonitoring.eryann.lan python[1289]: [MQTT] Payload mesure reçu pour mac=D8:3A:DD:DD:16:>
mai 15 23:28:25 vmmonitoring.eryann.lan python[1289]: [MESURE] mac=D8:3A:DD:DD:16:44 | campagne_id=7 | id>
mai 15 23:28:35 vmmonitoring.eryann.lan python[1289]: [MQTT] Message reçu sur qai/mesures/D8-3A-DD-DD-16->
mai 15 23:28:35 vmmonitoring.eryann.lan python[1289]: [MQTT] Payload mesure reçu pour mac=D8:3A:DD:DD:16:>
mai 15 23:28:35 vmmonitoring.eryann.lan python[1289]: [MESURE] mac=D8:3A:DD:DD:16:44 | campagne_id=7 | id>
● qaimonitor-surveillance-mesures.service - QAI - Surveillance automatique des mesures
     Loaded: loaded (/etc/systemd/system/qaimonitor-surveillance-mesures.service; enabled; preset: enable>
     Active: active (running) since Fri 2026-05-15 23:25:27 CEST; 3min 11s ago
 Invocation: be3c11f724c64afba401e8e46c776b1e
   Main PID: 1293 (python)
      Tasks: 2 (limit: 9354)
     Memory: 28.3M (peak: 30.3M)
        CPU: 834ms
     CGroup: /system.slice/qaimonitor-surveillance-mesures.service
             └─1293 /opt/qaimonitor/venv/bin/python /opt/qaimonitor/scripts/surveillance_mesures.py

mai 15 23:25:27 vmmonitoring.eryann.lan systemd[1]: Started qaimonitor-surveillance-mesures.service - QAI>
root@vmmonitoring:/home/adminmonitor#
```

---

## Conclusion étape 3

```text
Etape 3 OK
```



---

## Étape 4 — Vérifier la cohérence base

### Action

Contrôler l’état du boîtier :

```sql
SELECT
    mac_wifi,
    etat_connexion,
    status_mesure,
    date_dernier_contact,
    date_derniere_mesure
FROM boitier_qai;
```

---

### Résultat attendu

Le boîtier doit apparaître :

| Champ | Résultat attendu |
|---|---|
| `etat_connexion` | `connecte_mqtt` |
| `status_mesure` | `start` ou état cohérent |
| `date_dernier_contact` | date récente |
| `date_derniere_mesure` | date récente |

---

## Résultat observé

```text
+-------------------+----------------+---------------+----------------------+----------------------+
| mac_wifi          | etat_connexion | status_mesure | date_dernier_contact | date_derniere_mesure |
+-------------------+----------------+---------------+----------------------+----------------------+
| B8:27:EB:12:34:56 | connecte_mqtt  | stop          | 2026-05-10 14:47:17  | NULL                 |
| D8:3A:DD:DD:16:44 | connecte_mqtt  | stop          | 2026-05-15 21:29:47  | 2026-05-15 21:29:57  |
+-------------------+----------------+---------------+----------------------+----------------------+
2 rows in set (0,000 sec)

Date de dernière mesure OK
Mais status_mesure à stop. A regarder.

```

---

## Conclusion étape 6

```text
Etape 4 OK pouce la reprise des mesure mais status_mesure à stop à regarder.
```

---

# 4. Validation finale

Le test est validé si :

- la VM redémarre correctement ;
- MariaDB, Mosquitto, Node-RED et les services Python redémarrent ;
- le boîtier se reconnecte automatiquement ;
- les mesures reprennent ;
- la base reste cohérente ;
- aucune corruption n’est observée.

---

# 5. Critères d’échec

Le test est en échec si :

- un service ne redémarre pas ;
- MQTT reste inaccessible ;
- le boîtier ne se reconnecte pas ;
- les mesures ne reprennent pas ;
- MariaDB devient incohérente ;
- des erreurs critiques persistent.


# 6. Résultat du test

| Élément | Valeur |
|---|---|
| Test réalisé par |JM|
| Date |26/05/2025|
| Résultat global |OK|
| Observations |status_mesure à stop à la reprise - à regarder. |

---
