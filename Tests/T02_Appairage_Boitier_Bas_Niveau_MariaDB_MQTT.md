# Procédure de test d’intégration global
## T02 — Appairage d’un boîtier par test bas niveau MariaDB / MQTT

---

# 1. Objectif du test

Vérifier que l’état d’appairage d’un boîtier QAI est piloté côté serveur et qu’il n’est pas modifié par le boîtier lui-même.

Ce test ne passe pas par Node-RED. Il vérifie directement le comportement bas niveau avec :

- MariaDB ;
- MQTT TLS ;
- les services Python du serveur ;
- le service `qai.service` du boîtier.

Le test doit confirmer que :

- l’état `etat_appairage` peut être fixé côté serveur ;
- les messages MQTT publiés par le boîtier ne modifient pas `etat_appairage` ;
- un redémarrage du boîtier ne réinitialise pas l’appairage ;
- le status MQTT et l’état LED restent cohérents.

Ce test valide la règle métier suivante :

```text
Le boîtier annonce son état, mais il ne pilote jamais son propre appairage.
```

---

# 2. Préconditions

## 2.1 Infrastructure serveur

La VM de monitoring doit être démarrée avec :

| Service | État attendu |
|---|---|
| MariaDB | actif |
| Mosquitto | actif |
| qaimonitor-annonces.service | actif |
| qaimonitor-status.service | actif |

Commandes de vérification possibles :

```bash
systemctl status mariadb
systemctl status mosquitto
systemctl status qaimonitor-annonces.service
systemctl status qaimonitor-status.service
```

---
## Vérification des préconditions serveur

### Résultat observé

oot@vmmonitoring:/home/adminmonitorsystemctl status mariadbdb
systemctl status mosquitto
systemctl status qaimonitor-annonces.service
systemctl status qaimonitor-status.service
● mariadb.service - MariaDB 11.8.6 database server
     Loaded: loaded (/usr/lib/systemd/system/mariadb.servi>
     Active: active (running) since Fri 2026-05-15 15:54:3>
 Invocation: 4c6b1bb99ee242dbb16f5ed4bc363c46
       Docs: man:mariadbd(8)
             https://mariadb.com/kb/en/library/systemd/
    Process: 772 ExecStartPre=/bin/sh -c [ ! -e /usr/bin/g>
    Process: 1281 ExecStartPost=/bin/rm -f /run/mysqld/wsr>
    Process: 1283 ExecStartPost=/etc/mysql/debian-start (c>
   Main PID: 992 (mariadbd)
     Status: "Taking your SQL requests now..."
      Tasks: 21 (limit: 61737)
     Memory: 163.4M (peak: 165.7M)
        CPU: 4.121s
     CGroup: /system.slice/mariadb.service
             └─992 /usr/sbin/mariadbd

mai 15 15:54:34 vmmonitoring.eryann.lan mariadbd[992]: Ver>
mai 15 15:54:34 vmmonitoring.eryann.lan systemd[1]: Starte>
mai 15 15:54:34 vmmonitoring.eryann.lan /etc/mysql/debian->
mai 15 15:54:34 vmmonitoring.eryann.lan /etc/mysql/debian->
mai 15 15:55:16 vmmonitoring.eryann.lan mariadbd[992]: 202>
● mosquitto.service - Mosquitto MQTT Broker
     Loaded: loaded (/usr/lib/systemd/system/mosquitto.ser>
     Active: active (running) since Fri 2026-05-15 15:54:3>
 Invocation: c5fc0fc88aff404c83eb846b636e18c7
       Docs: man:mosquitto.conf(5)
             man:mosquitto(8)
    Process: 773 ExecStartPre=/bin/mkdir -m 740 -p /var/lo>
    Process: 798 ExecStartPre=/bin/chown mosquitto:mosquit>
    Process: 826 ExecStartPre=/bin/mkdir -m 740 -p /run/mo>
    Process: 837 ExecStartPre=/bin/chown mosquitto:mosquit>
   Main PID: 862 (mosquitto)
      Tasks: 1 (limit: 9354)
     Memory: 3.7M (peak: 4.5M)
        CPU: 1.276s
     CGroup: /system.slice/mosquitto.service
             └─862 /usr/sbin/mosquitto -c /etc/mosquitto/m>

mai 15 15:54:33 vmmonitoring.eryann.lan systemd[1]: Starti>
mai 15 15:54:33 vmmonitoring.eryann.lan mosquitto[862]: 17>
mai 15 15:54:33 vmmonitoring.eryann.lan systemd[1]: Starte>
● qaimonitor-annonces.service - Service reception annonces>
     Loaded: loaded (/etc/systemd/system/qaimonitor-annonc>
     Active: active (running) since Fri 2026-05-15 15:54:3>
 Invocation: 02217b1b2e46423d87bbf8885d4ee0fc
   Main PID: 1286 (python)
      Tasks: 1 (limit: 9354)
     Memory: 23.9M (peak: 25.9M)
        CPU: 939ms
     CGroup: /system.slice/qaimonitor-annonces.service
             └─1286 /opt/qaimonitor/venv/bin/python -u /op>

mai 15 15:54:46 vmmonitoring.eryann.lan python[1286]: [MAJ>

mai 15 16:16:55 vmmonitoring.eryann.lan python[1286]: MAJ>
● qaimonitor-status.service - Service réception status boî>
     Loaded: loaded (/etc/systemd/system/qaimonitor-status>
     Active: active (running) since Fri 2026-05-15 15:54:3>
 Invocation: ac954f58c6e14c1a885cbf6998327230
   Main PID: 1291 (python)
      Tasks: 1 (limit: 9354)
     Memory: 26.4M (peak: 28.4M)
        CPU: 2.629s
     CGroup: /system.slice/qaimonitor-status.service
             └─1291 /opt/qaimonitor/venv/bin/python -u /op>


Les services nécessaires sont actifs :

| Service | État observé |
|---|---|
| `mariadb.service` | actif |
| `mosquitto.service` | actif |
| `qaimonitor-annonces.service` | actif |
| `qaimonitor-status.service` | actif |

Les logs montrent aussi que les services `qaimonitor-annonces` et `qaimonitor-status` reçoivent déjà des messages MQTT du boîtier.

### Conclusion

Préconditions serveur : OK





## 2.2 Boîtier QAI

Le boîtier doit :

- être démarré ;
- être connecté au réseau ;
- être connecté au broker MQTT TLS ;
- publier son annonce ;
- publier son status ;
- être déjà présent dans la table `boitier_qai`.

Commande de vérification côté boîtier :

```bash
journalctl -u qai.service -f
```

---

# 3. Matériel nécessaire

| Matériel | Quantité |
|---|---|
| Raspberry Pi QAI | 1 |
| VM Debian monitoring | 1 |
| Broker Mosquitto TLS | 1 |
| Base MariaDB `qai_db` | 1 |

---

# 4. Données du test

| Élément | Valeur utilisée |
|---|---|
| MAC Wi-Fi du boîtier | `D8:3A:DD:DD:16:44` |
| MAC topic MQTT | `D8-3A-DD-DD-16-44` |
| Hostname | `qai` |
| IP observée | `192.168.70.13` |
| Base de données | `qai_db` |
| Table principale | `boitier_qai` |
| Topic status | `qai/boitiers/D8-3A-DD-DD-16-44/status` |

---

# 5. Procédure de test

---

## Étape 1 — Vérification de l’état initial en base

### Action

Se connecter à MariaDB sur la VM de monitoring.

```bash
sudo mysql qai_db
```

Exécuter la requête suivante :

```sql
SELECT
    mac_wifi,
    hostname,
    ip,
    etat_appairage,
    etat_connexion,
    status_mesure,
    date_dernier_contact
FROM boitier_qai
WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
```

---

### Résultat attendu

Le boîtier doit être présent dans la table `boitier_qai`.

L’état d’appairage peut être `non_appaire` avant le test.

| Champ | Résultat attendu |
|---|---|
| `mac_wifi` | `D8:3A:DD:DD:16:44` |
| `hostname` | `qai` |
| `ip` | adresse IP connue du boîtier |
| `etat_connexion` | `connecte_mqtt` |
| `status_mesure` | `stop` |
| `date_dernier_contact` | date récente |

---

## Résultat observé

```text
MariaDB [qai_db]> SELECT
    ->     mac_wifi,
    ->     hostname,
    ->     ip,
    ->     etat_appairage,
    ->     etat_connexion,
    ->     status_mesure,
    ->     date_dernier_contact
    -> FROM boitier_qai
    -> WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
+-------------------+----------+---------------+----------------+----------------+---------------+----------------------+
| mac_wifi          | hostname | ip            | etat_appairage | etat_connexion | status_mesure | date_dernier_contact |
+-------------------+----------+---------------+----------------+----------------+---------------+----------------------+
| D8:3A:DD:DD:16:44 | qai      | 192.168.70.13 | stop           | connecte_mqtt  | stop          | 2026-05-15 14:37:28  |
+-------------------+----------+---------------+----------------+----------------+---------------+----------------------+
1 row in set (0,000 sec)

MariaDB [qai_db]>
```
Le boîtier est bien présent dans la table boitier_qai.

Les champs réseau et status sont cohérents :

Champ	Résultat
MAC Wi-Fi	OK
Hostname	OK
IP	OK
Connexion MQTT	OK — connecte_mqtt
Status mesure	OK — stop
Dernier contact	OK — date récente

En revanche, le champ etat_appairage contient : stop
Cette valeur est incohérente pour un état d’appairage. On attend normalement une valeur métier du type :
non_appaire ou  appaire

## Conclusion étape 1
Résultat étape 1 : OK avec anomalie détectée
Le boîtier est bien enregistré, mais etat_appairage = stop semble incorrect.

Après vérification, il est utilisé seulement dans surveillance_mesures.py dans la fonction  recuperer_boitiers_a_surveiller()

proposition de supprimer la lause were sur l'appairage et de se contenter de tester la présence de l'adresse mac comme c'est prévu dans le flux nodered.

Pour tester l'appairage d'un boitier donné, uitiliser : 

SELECT
    p.id_piece,
    p.nom AS piece,
    p.mac_wifi_boitier,
    b.hostname,
    b.status_mesure,
    c.nom AS campagne,
    c.active
FROM piece p
INNER JOIN boitier_qai b ON p.mac_wifi_boitier = b.mac_wifi
INNER JOIN campagne_mesure c ON p.id_campagne = c.id_campagne
WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';




---

## Étape 2 — Appairage bas niveau côté serveur

### Action

Modifier l’état d’appairage directement en base MariaDB pour simuler l’action serveur normalement réalisée par l’interface de supervision.

```sql
UPDATE boitier_qai
SET etat_appairage = 'appaire'
WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
```

Vérifier immédiatement la mise à jour :

```sql
SELECT
    mac_wifi,
    etat_appairage,
    status_mesure,
    date_dernier_contact
FROM boitier_qai
WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
```

---

### Résultat attendu

Le champ `etat_appairage` doit passer à :

```text
appaire
```

Le champ `status_mesure` ne doit pas être modifié par cette opération.

---

## Résultat observé

```text
MariaDB [qai_db]> UPDATE boitier_qai
    -> SET etat_appairage = 'appaire'
    -> WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
Query OK, 1 row affected (0,012 sec)
Rows matched: 1  Changed: 1  Warnings: 0

MariaDB [qai_db]> SELECT
r_qai
WHERE mac_    ->     mac_wifi,
    ->     etat_appairage,
    ->     status_mesure,
    ->     date_dernier_contact
    -> FROM boitier_qai
    -> WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
+-------------------+----------------+---------------+----------------------+
| mac_wifi          | etat_appairage | status_mesure | date_dernier_contact |
+-------------------+----------------+---------------+----------------------+
| D8:3A:DD:DD:16:44 | appaire        | stop          | 2026-05-15 15:03:10  |
+-------------------+----------------+---------------+----------------------+
1 row in set (0,001 sec)



en complément les mesures ont commencées sur le boitier et la led orange est passée au fixe:

May 15 17:04:12 qai python[2724]: CO2=599 ppm | TVOC=430 ppb May 15 17:04:12 qai python[2724]: [MESURE] {"timestamp": "2026-05-15T15:04:12.426350+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "campagne_id": 6, "co2": 599, "tvoc": 430} May 15 17:04:22 qai python[2724]: CO2=601 ppm | TVOC=424 ppb May 15 17:04:22 qai python[2724]: [MESURE] {"timestamp": "2026-05-15T15:04:22.676478+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "campagne_id": 6, "co2": 601, "tvoc": 424} May 15 17:04:32 qai python[2724]: CO2=598 ppm | TVOC=432 ppb



```

---

## Conclusion étape 2

```text
Test Etape 2 OK
```

---

## Étape 3 — Observation du status MQTT après appairage

### Action

Écouter le status MQTT du boîtier depuis la VM.

```bash
mosquitto_sub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasseServeur' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/+/status" \
-v
```

Attendre la prochaine publication de status du boîtier.

---

### Résultat attendu

Le boîtier doit continuer à publier son status normalement.

Exemple de topic attendu :

```text
qai/boitiers/D8-3A-DD-DD-16-44/status
```

Le payload doit contenir les informations techniques du boîtier :

- `mac` ;
- `mac_topic` ;
- `hostname` ;
- `ip` ;
- `mqtt_connecte` ;
- `status_mesure` ;
- `erreurs_actives` ;
- `codes_led_actifs`.

Le status MQTT ne doit pas contenir d’ordre de modification de `etat_appairage`.

---

## Résultat observé

```text
qai/boitiers/D8-3A-DD-DD-16-44/status {"timestamp": "2026-05-15T15:07:49.052649+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "start", "campagne_active": true, "mesure_active": true, "campagne_id": 6, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["AIR_MOYEN"]}
qai/boitiers/D8-3A-DD-DD-16-44/status {"timestamp": "2026-05-15T15:07:50.053163+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "start", "campagne_active": true, "mesure_active": true, "campagne_id": 6, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["AIR_MOYEN"]}
```

---

## Conclusion étape 3

```text
Le boîtier publie bien son status sur le topic :
qai/boitiers/D8-3A-DD-DD-16-44/status

Etape 3 validée


```

---

## Étape 4 — Vérification que le status MQTT ne modifie pas l’appairage

### Action

Après réception d’un ou plusieurs status MQTT, vérifier de nouveau la base.

```sql
SELECT
    mac_wifi,
    etat_appairage,
    status_mesure,
    date_dernier_contact
FROM boitier_qai
WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
```

---

### Résultat attendu

Le champ `etat_appairage` doit rester :


```text
appaire

```

Même si le boîtier publie son status, il ne doit pas réécrire l’état d’appairage.

---

## Résultat observé


```text
MariaDB [qai_db]> SELECT
    ->     mac_wifi,
    ->     etat_appairage,
    ->     status_mesure,
    ->     date_dernier_contact
    -> FROM boitier_qai
    -> WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
+-------------------+----------------+---------------+----------------------+
| mac_wifi          | etat_appairage | status_mesure | date_dernier_contact |
+-------------------+----------------+---------------+----------------------+
| D8:3A:DD:DD:16:44 | appaire        | stop          | 2026-05-15 15:09:50  |
+-------------------+----------------+---------------+----------------------+
1 row in set (0,001 sec)

le champ etat appairage est au statut appaire





```

---

## Conclusion étape 4

```text
Résultat étape 4 : OK
```

---

## Étape 5 — Redémarrage du boîtier

### Action

Depuis le Raspberry Pi QAI, redémarrer le service principal.

```bash
sudo systemctl restart qai.service
```

Observer les logs du boîtier :

```bash
journalctl -u qai.service -f
```

---

### Résultat attendu

Le boîtier doit :

- redémarrer sans erreur critique ;
- reconnecter le client MQTT ;
- republier une annonce ;
- republier un status ;
- ne pas provoquer de remise à zéro de `etat_appairage`.

Une erreur MQTT transitoire au démarrage est acceptable si elle est automatiquement résolue.

---

## Résultat observé

```text
May 15 17:12:17 qai systemd[1]: qai.service: Deactivated successfully.
May 15 17:12:17 qai systemd[1]: Stopped qai.service - Service boîtier QAI - mesures capteur et MQTT.
May 15 17:12:17 qai systemd[1]: qai.service: Consumed 28.902s CPU time.
May 15 17:12:17 qai systemd[1]: Started qai.service - Service boîtier QAI - mesures capteur et MQTT.
May 15 17:12:19 qai python[5829]: Initialisation réseau...
May 15 17:12:19 qai python[5829]: MAC : D8:3A:DD:DD:16:44
May 15 17:12:19 qai python[5829]: IP : 192.168.70.13
May 15 17:12:19 qai python[5829]: Initialisation LEDs...
May 15 17:12:19 qai python[5829]: Initialisation capteur...
May 15 17:12:19 qai python[5829]: [SGP30] Baseline appliquée au capteur
May 15 17:12:19 qai python[5829]: [MQTT] Initialisé
May 15 17:12:19 qai systemd[1]: qai.service: Main process exited, code=killed, status=11/SEGV
May 15 17:12:19 qai systemd[1]: qai.service: Failed with result 'signal'.
May 15 17:12:19 qai systemd[1]: qai.service: Consumed 2.108s CPU time.
May 15 17:12:29 qai systemd[1]: qai.service: Scheduled restart job, restart counter is at 1.
May 15 17:12:29 qai systemd[1]: Started qai.service - Service boîtier QAI - mesures capteur et MQTT.
May 15 17:12:31 qai python[5847]: Initialisation réseau...
May 15 17:12:31 qai python[5847]: MAC : D8:3A:DD:DD:16:44
May 15 17:12:31 qai python[5847]: IP : 192.168.70.13
May 15 17:12:31 qai python[5847]: Initialisation LEDs...
May 15 17:12:31 qai python[5847]: Initialisation capteur...
May 15 17:12:31 qai python[5847]: [SGP30] Baseline appliquée au capteur
May 15 17:12:31 qai python[5847]: [MQTT] Initialisé
May 15 17:12:31 qai systemd[1]: qai.service: Main process exited, code=killed, status=11/SEGV
May 15 17:12:31 qai systemd[1]: qai.service: Failed with result 'signal'.
May 15 17:12:31 qai systemd[1]: qai.service: Consumed 2.034s CPU time.
May 15 17:12:41 qai systemd[1]: qai.service: Scheduled restart job, restart counter is at 2.
May 15 17:12:42 qai systemd[1]: Started qai.service - Service boîtier QAI - mesures capteur et MQTT.
May 15 17:12:43 qai python[5864]: Initialisation réseau...
May 15 17:12:43 qai python[5864]: MAC : D8:3A:DD:DD:16:44
May 15 17:12:43 qai python[5864]: IP : 192.168.70.13
May 15 17:12:43 qai python[5864]: Initialisation LEDs...
May 15 17:12:43 qai python[5864]: Initialisation capteur...
May 15 17:12:44 qai python[5864]: [SGP30] Baseline appliquée au capteur
May 15 17:12:44 qai python[5864]: [MQTT] Initialisé
May 15 17:12:44 qai systemd[1]: qai.service: Main process exited, code=killed, status=11/SEGV
May 15 17:12:44 qai systemd[1]: qai.service: Failed with result 'signal'.
May 15 17:12:44 qai systemd[1]: qai.service: Consumed 2.027s CPU time.
May 15 17:12:54 qai systemd[1]: qai.service: Scheduled restart job, restart counter is at 3.
May 15 17:12:54 qai systemd[1]: Started qai.service - Service boîtier QAI - mesures capteur et MQTT.
May 15 17:12:56 qai python[5882]: Initialisation réseau...
May 15 17:12:56 qai python[5882]: MAC : D8:3A:DD:DD:16:44
May 15 17:12:56 qai python[5882]: IP : 192.168.70.13
May 15 17:12:56 qai python[5882]: Initialisation LEDs...
May 15 17:12:56 qai python[5882]: Initialisation capteur...
May 15 17:12:56 qai python[5882]: [SGP30] Baseline appliquée au capteur
May 15 17:12:56 qai python[5882]: [MQTT] Initialisé
May 15 17:12:56 qai python[5882]: [ERREUR] MQTT_ERR : Déconnexion MQTT : Unspecified error
May 15 17:12:56 qai python[5882]: [MQTT] Déconnexion anormale : Unspecified error
May 15 17:12:56 qai python[5882]: [ERREUR] MQTT_ERR : Client MQTT non connecté
May 15 17:13:01 qai python[5882]: [INFO] Erreur résolue : MQTT_ERR
May 15 17:13:01 qai python[5882]: [MQTT] Connecté
May 15 17:13:01 qai python[5882]: [ANNONCE] {"timestamp": "2026-05-15T15:13:01.454595+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "etat": "stop", "status_mesure": "stop", "etat_etalonnage": "aucun", "etat_connexion": "connecte_mqtt", "qualite_signal_wifi": 100}
May 15 17:13:01 qai python[5882]: [STATUS] {"timestamp": "2026-05-15T15:13:01.458121+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": true, "mesure_active": false, "campagne_id": 6, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["CAMPAGNE_INACTIVE"]}
May 15 17:13:27 qai python[5882]: [STATUS] {"timestamp": "2026-05-15T15:13:27.137474+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": true, "mesure_active": false, "campagne_id": 6, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["CAMPAGNE_INACTIVE"]}
May 15 17:13:57 qai python[5882]: [STATUS] {"timestamp": "2026-05-15T15:13:57.978751+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": true, "mesure_active": false, "campagne_id": 6, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["CAMPAGNE_INACTIVE"]}
```

---

## Conclusion étape 5

```text
Le service `qai.service` est bien arrêté puis relancé :
Stopped qai.service - Service boîtier QAI - mesures capteur et MQTT.
Started qai.service - Service boîtier QAI - mesures capteur et MQTT.

Plusieurs redémarrages échouent d’abord avec une erreur système :

Main process exited, code=killed, status=11/SEGV
Failed with result 'signal'

Après trois tentatives, le service redémarre correctement :

[MQTT] Connecté
[ANNONCE] {...}
[STATUS] {...}

Le boîtier republie ensuite son annonce et son status.

Status final observé :

{
  "mqtt_connecte": true,
  "status_mesure": "stop",
  "campagne_active": true,
  "mesure_active": false,
  "campagne_id": 6,
  "erreurs_actives": {},
  "codes_led_actifs": ["CAMPAGNE_INACTIVE"]
}

| Point                             | Résultat                    |
| --------------------------------- | --------------------------- |
| Service relancé par systemd       | OK                          |
| Reconnexion MQTT                  | OK                          |
| Publication annonce               | OK                          |
| Publication status                | OK                          |
| Campagne conservée                | OK — `campagne_id = 6`      |
| Mesure inactive après redémarrage | OK — `status_mesure = stop` |
| Code LED cohérent                 | OK — `CAMPAGNE_INACTIVE`    |

Cependant, l’erreur suivante est anormale : status=11/SEGV
Il s’agit d’un crash par segmentation fault.

### Vérification complémentaire après redémarrage temporisé

Après arrêt puis redémarrage du service, le boîtier démarre correctement :

```text
Initialisation réseau...
Initialisation LEDs...
Initialisation capteur...
[SGP30] Baseline appliquée au capteur
[MQTT] Initialisé
[MQTT] Connecté
[ANNONCE] {...}
[STATUS] {...}

Une erreur MQTT transitoire apparaît :

[ERREUR] MQTT_ERR : Client MQTT non connecté

Elle est immédiatement résolue :

[INFO] Erreur résolue : MQTT_ERR
[MQTT] Connecté

Aucun crash status=11/SEGV n’est observé sur ce redémarrage.



Le redémarrage temporisé semble supprimer le problème de segmentation fault.
L’hypothèse la plus probable est un redémarrage trop rapide, avec une ressource native encore mal libérée : capteur SGP30/I2C, LEDs/GPIO ou client MQTT TLS.

## Correction appliquée au service systemd

Le service `qai.service` a été modifié pour éviter les redémarrages trop rapides après échec.

Configuration observée :


Restart=always
RestartSec=10
Après redémarrage, le service est actif :

Active: active (running)

Le boîtier initialise correctement :

Initialisation réseau...
Initialisation LEDs...
Initialisation capteur...
[SGP30] Baseline appliquée au capteur
[MQTT] Initialisé

Une erreur MQTT transitoire reste observée au démarrage :

[ERREUR] MQTT_ERR : Client MQTT non connecté

Elle est automatiquement résolue :

[INFO] Erreur résolue : MQTT_ERR
[MQTT] Connecté

Aucun nouveau status=11/SEGV n’est observé après correction.

## Conclusion
```ini
Résultat étape 5 : OK avec anomalie critique corrigé avec modification du service.



```

---

## Étape 6 — Vérification de conservation de l’appairage après redémarrage

### Action

Après redémarrage et publication d’un nouveau status, vérifier MariaDB.

```sql
SELECT
    mac_wifi,
    hostname,
    ip,
    etat_appairage,
    etat_connexion,
    status_mesure,
    date_dernier_contact
FROM boitier_qai
WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
```

---

### Résultat attendu

L’appairage doit être conservé.

| Champ | Résultat attendu |
|---|---|
| `mac_wifi` | `D8:3A:DD:DD:16:44` |
| `etat_appairage` | `appaire` |
| `etat_connexion` | `connecte_mqtt` |
| `status_mesure` | `stop` ou état courant cohérent |
| `date_dernier_contact` | date récente |

---

## Résultat observé

```text
MariaDB [qai_db]> SELECT
    ->     mac_wifi,
sure,
    date_d    ->     hostname,
    ->     ip,
    ->     etat_appairage,
    ->     etat_connexion,
    ->     status_mesure,
    ->     date_dernier_contact
    -> FROM boitier_qai
    -> WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
+-------------------+----------+---------------+----------------+----------------+---------------+----------------------+
| mac_wifi          | hostname | ip            | etat_appairage | etat_connexion | status_mesure | date_dernier_contact |
+-------------------+----------+---------------+----------------+----------------+---------------+----------------------+
| D8:3A:DD:DD:16:44 | qai      | 192.168.70.13 | appaire        | connecte_mqtt  | stop          | 2026-05-15 15:17:33  |
+-------------------+----------+---------------+----------------+----------------+---------------+----------------------+
1 row in set (0,001 sec)
```

---

## Conclusion étape 6

```text
Résultat étape 6 : **OK**
```

---

## Étape 7 — Vérification du code LED après appairage

### Action

Observer physiquement les LEDs du boîtier et comparer avec le status MQTT.

Écoute MQTT possible :

```bash
mosquitto_sub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasseServeur' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/+/status" \
-v
```

---

### Résultat attendu

Le code `NON_APPAIRE` ne doit plus être actif si le boîtier prend bien en compte son état d’appairage côté serveur.

Si aucune campagne n’est active, le boîtier doit rester en état `stop`, sans erreur critique.

| Élément | Résultat attendu |
|---|---|
| Erreur active | aucune |
| MQTT | connecté |
| Appairage en base | `appaire` |
| Status mesure | `stop` |
| Code LED `NON_APPAIRE` | absent, si la configuration d’appairage est bien transmise au boîtier |
| LED rouge erreur | éteinte |

> Remarque : si le boîtier ne reçoit pas explicitement l’état d’appairage depuis le serveur, il peut continuer à afficher `NON_APPAIRE` localement. Dans ce cas, ce n’est pas forcément un échec de la base, mais cela signale une incohérence fonctionnelle à traiter entre l’état serveur et l’état local du boîtier.

---

## Résultat observé

```text
après redémmarage, led orange clignotante.
Apres un certain temps les mesures ont repris.


May 15 17:16:01 qai python[5882]: [STATUS] {"timestamp": "2026-05-15T15:16:01.349688+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": true, "mesure_active": false, "campagne_id": 6, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["CAMPAGNE_INACTIVE"]}
May 15 17:16:32 qai python[5882]: [STATUS] {"timestamp": "2026-05-15T15:16:32.192387+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": true, "mesure_active": false, "campagne_id": 6, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["CAMPAGNE_INACTIVE"]}
May 15 17:17:03 qai python[5882]: [STATUS] {"timestamp": "2026-05-15T15:17:03.035642+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": true, "mesure_active": false, "campagne_id": 6, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["CAMPAGNE_INACTIVE"]}
May 15 17:17:33 qai python[5882]: [STATUS] {"timestamp": "2026-05-15T15:17:33.880779+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": true, "mesure_active": false, "campagne_id": 6, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["CAMPAGNE_INACTIVE"]}
May 15 17:17:52 qai python[5882]: [MQTT] Message : qai/boitiers/D8-3A-DD-DD-16-44/config
May 15 17:17:52 qai python[5882]: [CONFIG] Configuration appliquée
May 15 17:17:52 qai python[5882]: [STATUS] {"timestamp": "2026-05-15T15:17:52.191670+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": true, "mesure_active": false, "campagne_id": 6, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["CAMPAGNE_INACTIVE"]}
May 15 17:17:53 qai python[5882]: [MQTT] Message : qai/boitiers/D8-3A-DD-DD-16-44/cmd
May 15 17:17:53 qai python[5882]: [MESURE] Mesures activées
May 15 17:17:53 qai python[5882]: [STATUS] {"timestamp": "2026-05-15T15:17:53.012369+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "start", "campagne_active": true, "mesure_active": true, "campagne_id": 6, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": []}
May 15 17:17:54 qai python[5882]: CO2=607 ppm | TVOC=419 ppb
May 15 17:17:54 qai python[5882]: [MESURE] {"timestamp": "2026-05-15T15:17:54.544920+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "campagne_id": 6, "co2": 607, "tvoc": 419}


Cela confirme que le boîtier a conservé sa configuration de campagne après redémarrage, mais que les mesures ne sont pas automatiquement relancées.

À 17:17:52, une configuration est reçue :

[MQTT] Message : qai/boitiers/D8-3A-DD-DD-16-44/config
[CONFIG] Configuration appliquée

À 17:17:53, une commande est reçue :

[MQTT] Message : qai/boitiers/D8-3A-DD-DD-16-44/cmd
[MESURE] Mesures activées

Le status passe ensuite à :

{
  "status_mesure": "start",
  "campagne_active": true,
  "mesure_active": true,
  "campagne_id": 6,
  "erreurs_actives": {},
  "codes_led_actifs": []
}

Puis une mesure est publiée :

CO2=607 ppm | TVOC=419 ppb
```

---

## Conclusion étape 7

```text
Le redémarrage conserve l’appairage et la campagne associée.

Après redémarrage, le boîtier revient en état stop avec le code LED CAMPAGNE_INACTIVE. Les mesures ne redémarrent qu’après réception d’une nouvelle configuration et d’une commande START.

Ce comportement est cohérent avec une logique de sécurité : le boîtier ne reprend pas automatiquement les mesures après redémarrage sans ordre explicite du serveur.

Etape 7 : OK
```

---

# 6. Validation importante

La validation principale du test repose sur la requête suivante :

```sql
SELECT
    mac_wifi,
    etat_appairage,
    status_mesure
FROM boitier_qai
WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
```

Résultat attendu final :

| Champ | Valeur attendue |
|---|---|
| `mac_wifi` | `D8:3A:DD:DD:16:44` |
| `etat_appairage` | `appaire` |
| `status_mesure` | `stop` ou état courant cohérent |

Le point essentiel est :

```text
Le boîtier ne doit jamais pouvoir écraser etat_appairage.
```

---

# 7. Critères de réussite

Le test est validé si :

- le boîtier est présent dans MariaDB ;
- `etat_appairage` peut être positionné à `appaire` côté serveur ;
- les publications MQTT du boîtier ne modifient pas `etat_appairage` ;
- le redémarrage du service `qai.service` ne modifie pas `etat_appairage`;
- l’appairage reste conservé en base après redémarrage ;
- le boîtier continue de publier son annonce et son status ;
- aucune erreur critique persistante n’apparaît dans les logs ;
- aucune incohérence bloquante n’apparaît entre MQTT et MariaDB.

---

# 8. Critères d’échec

Le test est considéré en échec si :

- le boîtier n’est pas présent dans `boitier_qai` ;
- la mise à jour SQL de `etat_appairage` échoue ;
- `etat_appairage` repasse à `non_appaire` après publication d’un status ;
- `etat_appairage` repasse à `non_appaire` après redémarrage du boîtier ;
- le boîtier cesse de publier son status ;
- une erreur critique persistante apparaît dans les logs ;
- la base MariaDB n’est plus mise à jour.

---

# 9. Résultat du test
## Conclusion générale du test T02

Le test T02 est validé.

L’état d’appairage du boîtier a bien été positionné côté serveur à :

```text
etat_appairage = appaire

Les publications MQTT du boîtier n’ont pas écrasé cette valeur. Après réception de plusieurs status MQTT, puis après redémarrage du service qai.service, la base conserve bien :

etat_appairage = appaire

Le boîtier continue également à publier correctement son annonce, son status et ses mesures après réception d’une configuration et d’une commande START.

Le test met cependant en évidence deux remarques importantes :

le champ etat_appairage contenait initialement la valeur incohérente stop ;
plusieurs redémarrages du service qai.service ont provoqué un SEGV avant stabilisation automatique par systemd.

L’anomalie etat_appairage = stop indique que la base peut contenir un état incohérent si le champ n’est pas strictement contrôlé.

L’analyse du flux Node-RED montre que l’appairage fonctionnel repose surtout sur :

piece.mac_wifi_boitier

Il serait donc plus robuste de considérer l’association entre une pièce et une adresse MAC comme source principale d’appairage, plutôt que de dépendre uniquement du champ boitier_qai.etat_appairage.

Résultat global
Élément	Résultat
Appairage côté serveur	OK
Non-écrasement par status MQTT	OK
Conservation après redémarrage	OK
Publication MQTT après redémarrage	OK
Cohérence LED/status	OK
Anomalie base détectée	etat_appairage = stop initial
Anomalie système détectée	status=11/SEGV au redémarrage
Résultat global	SUCCÈS avec anomalies à corriger
Observations finales

Le test confirme que le boîtier ne pilote pas directement son état d’appairage en base. Le serveur reste maître de cette information.

Actions correctives recommandées :

supprimer ou revoir l’usage de boitier_qai.etat_appairage ;
utiliser prioritairement piece.mac_wifi_boitier pour déterminer si un boîtier est appairé ;
corriger la requête de surveillance_mesures.py pour ne pas dépendre uniquement de etat_appairage = 'appaire' ;
investiguer les crashs SEGV au démarrage du service boîtier.
````


| Élément | Résultat |
|---|---|
| Test réalisé par | JMP |
| Date |15/05/2026|
| Résultat global | |
| Observations | |

---
