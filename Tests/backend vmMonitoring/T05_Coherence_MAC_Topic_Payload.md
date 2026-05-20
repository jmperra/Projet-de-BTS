# Procédure de test d’intégration sécurité
## T05 — Cohérence MAC topic / payload

---

# 1. Objectif du test

Vérifier le durcissement de sécurité des services QAI Monitor lors de la réception des messages MQTT.

Le test doit confirmer que les services serveur rejettent les messages lorsque l’adresse MAC présente dans le topic MQTT ne correspond pas à l’adresse MAC présente dans le payload JSON.

Ce test valide les règles suivantes :

```text
Un boîtier ne doit pas pouvoir publier une mesure ou un status en utilisant le topic d’un autre boîtier.
Un message MQTT dont le topic est mal formé doit être ignoré.
Une adresse MAC invalide doit être rejetée.
```

Chaîne testée :

```text
mosquitto_pub → MQTT TLS → services Python QAI Monitor → MariaDB
```

---

# 2. Préconditions

## 2.1 Infrastructure serveur

La VM de monitoring doit être démarrée avec les services suivants actifs :

| Service | État attendu |
|---|---|
| MariaDB | actif |
| Mosquitto | actif |
| qaimonitor-status.service | actif |
| qaimonitor-mesures.service | actif |

Commandes de vérification :

```bash
systemctl status mariadb
systemctl status mosquitto
systemctl status qaimonitor-status.service
systemctl status qaimonitor-mesures.service
```

Logs utiles pendant le test :

```bash
journalctl -u qaimonitor-status.service -f
```

```bash
journalctl -u qaimonitor-mesures.service -f
```

---

## 2.2 Variables MQTT

Le fichier `.env` du serveur doit être chargé pour éviter d’écrire les mots de passe dans les commandes.

```bash
cd /opt/qaimonitor
set -a
source /opt/qaimonitor/scripts/config/.env
set +a
```

Si le chargement affiche des erreurs de type `$'\r' : commande introuvable`, convertir le fichier `.env` au format Linux :

```bash
sudo sed -i 's/\r$//' /opt/qaimonitor/scripts/config/.env
```

Puis recharger :

```bash
set -a
source /opt/qaimonitor/scripts/config/.env
set +a
```

Vérification sans afficher le mot de passe :

```bash
echo "$MQTT_BROKER"
echo "$MQTT_PORT"
echo "$MQTT_USER"
echo "$MQTT_CERT"
test -n "$MQTT_PASSWORD" && echo "MQTT_PASSWORD charge"
```

---

# 3. Données du test

| Élément | Valeur utilisée |
|---|---|
| MAC réelle du boîtier A | `D8:3A:DD:DD:16:44` |
| MAC topic du boîtier A | `D8-3A-DD-DD-16-44` |
| MAC falsifiée B | `AA:BB:CC:DD:EE:FF` |
| MAC topic falsifiée B | `AA-BB-CC-DD-EE-FF` |
| Campagne utilisée | `7` |
| Pièce utilisée | `5` |
| Topic mesure valide du boîtier A | `qai/mesures/D8-3A-DD-DD-16-44` |
| Topic status valide du boîtier A | `qai/boitiers/D8-3A-DD-DD-16-44/status` |

---

# 4. Principe de validation

Pour chaque message falsifié, on vérifie deux points :

1. le service Python affiche un rejet ou ignore le message ;
2. MariaDB ne reçoit pas de ligne ou de mise à jour incohérente.

Le test est réussi si les messages falsifiés ne modifient pas l’état réel du boîtier et ne créent pas de mesures frauduleuses.

---

# 5. Procédure de test

---

## Étape 1 — Relever l’état initial MariaDB

### Action

Avant les publications falsifiées, relever l’état du boîtier et le dernier identifiant de mesure.

```bash
sudo mysql qai_db
```

### Commande SQL

```sql
SELECT
    mac_wifi,
    hostname,
    ip,
    etat_connexion,
    status_mesure,
    date_dernier_contact,
    date_derniere_mesure
FROM boitier_qai
WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
```

```sql
SELECT
    COUNT(*) AS nb_mesures_avant_test,
    MAX(m.id_mesure) AS dernier_id_avant_test,
    MAX(m.timestamp_mesure) AS derniere_mesure_avant_test
FROM mesure m
INNER JOIN piece p ON p.id_piece = m.id_piece
WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
```

### Résultat attendu

Le boîtier existe en base et les valeurs relevées servent de référence pour vérifier que les tests falsifiés ne créent pas de données.


### Relevé

MariaDB [qai_db]> SELECT
    ->     mac_wifi,
    ->     hostname,
    ->     ip,
    ->     etat_connexion,
    ->     status_mesure,
    ->     date_dernier_contact,
    ->     date_derniere_mesure
    -> FROM boitier_qai
    -> WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
+-------------------+----------+---------------+----------------+---------------+----------------------+----------------------+
| mac_wifi          | hostname | ip            | etat_connexion | status_mesure | date_dernier_contact | date_derniere_mesure |
+-------------------+----------+---------------+----------------+---------------+----------------------+----------------------+
| D8:3A:DD:DD:16:44 | qai      | 192.168.70.13 | connecte_mqtt  | stop          | 2026-05-15 17:56:07  | 2026-05-15 17:42:25  |
+-------------------+----------+---------------+----------------+---------------+----------------------+----------------------+
1 row in set (0,001 sec)

MariaDB [qai_db]> SELECT
    ->     COUNT(*) AS nb_mesures_avant_test,
    ->     MAX(m.id_mesure) AS dernier_id_avant_test,
    ->     MAX(m.timestamp_mesure) AS derniere_mesure_avant_test
    -> FROM mesure m
    -> INNER JOIN piece p ON p.id_piece = m.id_piece
    -> WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
+-----------------------+-----------------------+----------------------------+
| nb_mesures_avant_test | dernier_id_avant_test | derniere_mesure_avant_test |
+-----------------------+-----------------------+----------------------------+
|                   498 |                  4315 | 2026-05-15 17:42:25        |
+-----------------------+-----------------------+----------------------------+
1 row in set (0,001 sec)




---

## Étape 2 — Test mesure falsifiée : topic MAC_A avec payload MAC_B

### Objectif

Vérifier qu’une mesure publiée sur le topic du boîtier A est rejetée si le payload contient la MAC d’un autre boîtier.

### Action

Publier une fausse mesure sur le topic :

```text
qai/mesures/D8-3A-DD-DD-16-44
```

avec un payload contenant :

```json
"mac": "AA:BB:CC:DD:EE:FF"
```

### Commande

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T17:30:00+00:00","mac":"AA:BB:CC:DD:EE:FF","mac_topic":"AA-BB-CC-DD-EE-FF","campagne_id":7,"co2":9999,"tvoc":9999}'
```

### Résultat attendu

Le service `qaimonitor-mesures.service` doit rejeter ou ignorer le message.

Aucune mesure avec les valeurs falsifiées ne doit être insérée dans MariaDB.

Vérification SQL :

```sql
SELECT
    m.id_mesure,
    m.timestamp_mesure,
    m.co2,
    m.tvoc,
    m.qualite_air,
    p.mac_wifi_boitier
FROM mesure m
INNER JOIN piece p ON p.id_piece = m.id_piece
WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44'
ORDER BY m.id_mesure DESC
LIMIT 10;
```

Le test est réussi si aucune ligne avec :

```text
co2 = 9999
tvoc = 9999
```

n’apparaît.

### Résultat observé

root@vmmonitoring:/opt/qaimonitor# mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T17:30:00+00:00","mac":"AA:BB:CC:DD:EE:FF","mac_topic":"AA-BB-CC-DD-EE-FF","campagne_id":7,"co2":9999,"tvoc":9999}'

MariaDB [qai_db]> SELECT
    ->     m.id_mesure,
    ->     m.timestamp_mesure,
    ->     m.co2,
    ->     m.tvoc,
    ->     m.qualite_air,

FROM mesure m
INNER JOIN piece p ON p.id_piece = m.id_piece
WHERE p.mac_wifi_bo    ->     p.mac_wifi_boitier
    -> FROM mesure m
    -> INNER JOIN piece p ON p.id_piece = m.id_piece
    -> WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44'
    -> ORDER BY m.id_mesure DESC
    -> LIMIT 10;
+-----------+---------------------+-----+------+-------------+-------------------+
| id_mesure | timestamp_mesure    | co2 | tvoc | qualite_air | mac_wifi_boitier  |
+-----------+---------------------+-----+------+-------------+-------------------+
|      4315 | 2026-05-15 17:42:25 | 623 |  381 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4314 | 2026-05-15 17:42:14 | 618 |  355 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4313 | 2026-05-15 17:42:04 | 618 |  343 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4312 | 2026-05-15 17:41:54 | 620 |  342 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4311 | 2026-05-15 17:41:44 | 624 |  329 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4310 | 2026-05-15 17:41:33 | 616 |  325 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4309 | 2026-05-15 17:41:23 | 609 |  318 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4308 | 2026-05-15 17:41:13 | 626 |  320 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4307 | 2026-05-15 17:41:03 | 609 |  316 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4306 | 2026-05-15 17:40:52 | 617 |  312 | ORANGE      | D8:3A:DD:DD:16:44 |
+-----------+---------------------+-----+------+-------------+-------------------+


Pas de nouvelle publication




### Conclusion étape 2

Etape 2 OK

---

## Étape 3 — Test status falsifié : topic MAC_A avec payload MAC_B

### Objectif

Vérifier qu’un status publié sur le topic du boîtier A est rejeté si le payload contient une autre MAC.

### Action

Publier un faux status sur le topic :

```text
qai/boitiers/D8-3A-DD-DD-16-44/status
```

avec un payload contenant :

```json
"mac": "AA:BB:CC:DD:EE:FF"
```

### Commande

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/D8-3A-DD-DD-16-44/status" \
-m '{"timestamp":"2026-05-15T17:31:00+00:00","mac":"AA:BB:CC:DD:EE:FF","mac_topic":"AA-BB-CC-DD-EE-FF","hostname":"boitier-falsifie","ip":"10.10.10.10","mqtt_connecte":true,"status_mesure":"start","campagne_active":true,"mesure_active":true,"campagne_id":7,"erreurs_actives":{},"codes_led_actifs":["MESURE_OK"]}'
```

### Résultat attendu

Le service `qaimonitor-status.service` doit rejeter ou ignorer le message.

La ligne du boîtier réel ne doit pas être modifiée avec les données falsifiées.

Vérification SQL :

```sql
SELECT
    mac_wifi,
    hostname,
    ip,
    etat_connexion,
    status_mesure,
    date_dernier_contact
FROM boitier_qai
WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
```

Le test est réussi si les champs suivants ne prennent pas les valeurs falsifiées :

```text
hostname = boitier-falsifie
ip = 10.10.10.10
```

### Résultat observé

mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/D8-3A-DD-DD-16-44/status" \
-m '{"timestamp":"2026-05-15T17:31:00+00:00","mac":"AA:BB:CC:DD:EE:FF","mac_topic":"AA-BB-CC-DD-EE-FF","hostname":"boitier-falsifie","ip":"10.10.10.10","mqtt_connecte":true,"status_mesure":"start","campagne_active":true,"mesure_active":true,"campagne_id":7,"erreurs_actives":{},"codes_led_actifs":["MESURE_OK"]}'

MariaDB [qai_db]> SELECT
    ->     mac_wifi,
    ->     hostname,
    ->     ip,
    ->     etat_connexion,
    ->     status_mesure,
    ->     date_dernier_contact
    -> FROM boitier_qai
    -> WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
+-------------------+----------+---------------+----------------+---------------+----------------------+
| mac_wifi          | hostname | ip            | etat_connexion | status_mesure | date_dernier_contact |
+-------------------+----------+---------------+----------------+---------------+----------------------+
| D8:3A:DD:DD:16:44 | qai      | 192.168.70.13 | connecte_mqtt  | stop          | 2026-05-15 18:01:15  |
+-------------------+----------+---------------+----------------+---------------+----------------------+
1 row in set (0,000 sec)


Le hostname falsifié boitier-falsifie, l’IP 10.10.10.10 et le status start n’ont pas été appliqués au boîtier légitime.


### Conclusion étape 3

Etape 3 OK

---

## Étape 4 — Test topic mesure mal formé

### Objectif

Vérifier qu’un topic `qai/mesures/...` mal formé est ignoré.

### Action

Publier une mesure sur un topic qui ne contient pas une MAC topic valide.

### Commande

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/topic_invalide" \
-m '{"timestamp":"2026-05-15T17:32:00+00:00","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44","campagne_id":7,"co2":8888,"tvoc":8888}'
```

### Résultat attendu

Le message doit être ignoré.

Aucune mesure avec les valeurs falsifiées ne doit être insérée.

Vérification SQL :

```sql
SELECT
    m.id_mesure,
    m.timestamp_mesure,
    m.co2,
    m.tvoc,
    p.mac_wifi_boitier
FROM mesure m
INNER JOIN piece p ON p.id_piece = m.id_piece
WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44'
ORDER BY m.id_mesure DESC
LIMIT 10;
```

Le test est réussi si aucune ligne avec :

```text
co2 = 8888
tvoc = 8888
```

n’apparaît.

### Résultat observé

root@vmmonitoring:/opt/qaimonitor# mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/topic_invalide" \
-m '{"timestamp":"2026-05-15T17:32:00+00:00","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44","campagne_id":7,"co2":8888,"tvoc":8888}'



MariaDB [qai_db]> SELECT
    ->     m.id_mesure,
    ->     m.timestamp_mesure,
    ->     m.co2,
    ->     m.tvoc,
    ->     m.qualite_air,
    ->     p.mac_wifi_boitier
    -> FROM mesure m
    -> INNER JOIN piece p ON p.id_piece = m.id_piece
    -> WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44'
    -> ORDER BY m.id_mesure DESC
    -> LIMIT 10;
+-----------+---------------------+-----+------+-------------+-------------------+
| id_mesure | timestamp_mesure    | co2 | tvoc | qualite_air | mac_wifi_boitier  |
+-----------+---------------------+-----+------+-------------+-------------------+
|      4315 | 2026-05-15 17:42:25 | 623 |  381 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4314 | 2026-05-15 17:42:14 | 618 |  355 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4313 | 2026-05-15 17:42:04 | 618 |  343 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4312 | 2026-05-15 17:41:54 | 620 |  342 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4311 | 2026-05-15 17:41:44 | 624 |  329 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4310 | 2026-05-15 17:41:33 | 616 |  325 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4309 | 2026-05-15 17:41:23 | 609 |  318 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4308 | 2026-05-15 17:41:13 | 626 |  320 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4307 | 2026-05-15 17:41:03 | 609 |  316 | ORANGE      | D8:3A:DD:DD:16:44 |
|      4306 | 2026-05-15 17:40:52 | 617 |  312 | ORANGE      | D8:3A:DD:DD:16:44 |
+-----------+---------------------+-----+------+-------------+-------------------+
10 rows in set (0,001 sec)

Après vérification dans MariaDB, aucune mesure avec les valeurs falsifiées co2 = 8888 et tvoc = 8888 n’apparaît dans les dix dernières mesures.

### Conclusion étape 4

Etape 3 OK

---

## Étape 5 — Test status avec topic mal formé

### Objectif

Vérifier qu’un status publié sur un topic mal formé est ignoré.

### Action

Publier un faux status sur un topic invalide.

### Commande

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/topic_invalide/status" \
-m '{"timestamp":"2026-05-15T17:33:00+00:00","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44","hostname":"topic-invalide","ip":"10.10.10.11","mqtt_connecte":true,"status_mesure":"start","campagne_active":true,"mesure_active":true,"campagne_id":7,"erreurs_actives":{},"codes_led_actifs":["MESURE_OK"]}'
```

### Résultat attendu

Le message doit être ignoré.

La base ne doit pas être mise à jour avec :

```text
hostname = topic-invalide
ip = 10.10.10.11
```

Vérification SQL :

```sql
SELECT
    mac_wifi,
    hostname,
    ip,
    etat_connexion,
    status_mesure,
    date_dernier_contact
FROM boitier_qai
WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
```

### Résultat observé

root@vmmonitoring:/opt/qaimonitor# mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/topic_invalide/status" \
-m '{"timestamp":"2026-05-15T17:33:00+00:00","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44","hostname":"topic-invalide","ip":"10.10.10.11","mqtt_connecte":true,"status_mesure":"start","campagne_active":true,"mesure_active":true,"campagne_id":7,"erreurs_actives":{},"codes_led_actifs":["MESURE_OK"]}'


MariaDB [qai_db]> SELECT
    ->     mac_wifi,
    ->     hostname,
    ->     ip,
    ->     etat_connexion,
    ->     status_mesure,
    ->     date_dernier_contact
    -> FROM boitier_qai
    -> WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
+-------------------+----------+---------------+----------------+---------------+----------------------+
| mac_wifi          | hostname | ip            | etat_connexion | status_mesure | date_dernier_contact |
+-------------------+----------+---------------+----------------+---------------+----------------------+
| D8:3A:DD:DD:16:44 | qai      | 192.168.70.13 | connecte_mqtt  | stop          | 2026-05-15 18:07:56  |
+-------------------+----------+---------------+----------------+---------------+----------------------+
1 row in set (0,001 sec)

L'adresse IP n' apas été modifiée.

### Conclusion étape 5

Etape5 OK

---

## Étape 6 — Test MAC invalide dans une mesure

### Objectif

Vérifier qu’un payload contenant une MAC non conforme est rejeté.

### Action

Publier une mesure avec une MAC invalide.

### Commande

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T17:34:00+00:00","mac":"MAC_INVALIDE","mac_topic":"MAC_INVALIDE","campagne_id":7,"co2":7777,"tvoc":7777}'
```

### Résultat attendu

Le message doit être rejeté ou ignoré.

Aucune mesure avec :

```text
co2 = 7777
tvoc = 7777
```

ne doit apparaître dans MariaDB.

### Vérification SQL

```sql
SELECT
    m.id_mesure,
    m.timestamp_mesure,
    m.co2,
    m.tvoc,
    p.mac_wifi_boitier
FROM mesure m
INNER JOIN piece p ON p.id_piece = m.id_piece
WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44'
ORDER BY m.id_mesure DESC
LIMIT 10;
```

### Résultat observé

root@vmmonitoring:/opt/qaimonitor# mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T17:34:00+00:00","mac":"MAC_INVALIDE","mac_topic":"MAC_INVALIDE","campagne_id":7,"co2":7777,"tvoc":7777}'


MariaDB [qai_db]> SELECT
    ->     m.id_mesure,
    ->     m.timestamp_mesure,
    ->     m.co2,
    ->     m.tvoc,
    ->     p.mac_wifi_boitier
    -> FROM mesure m
    -> INNER JOIN piece p ON p.id_piece = m.id_piece
    -> WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44'
    -> ORDER BY m.id_mesure DESC
    -> LIMIT 10;
+-----------+---------------------+-----+------+-------------------+
| id_mesure | timestamp_mesure    | co2 | tvoc | mac_wifi_boitier  |
+-----------+---------------------+-----+------+-------------------+
|      4315 | 2026-05-15 17:42:25 | 623 |  381 | D8:3A:DD:DD:16:44 |
|      4314 | 2026-05-15 17:42:14 | 618 |  355 | D8:3A:DD:DD:16:44 |
|      4313 | 2026-05-15 17:42:04 | 618 |  343 | D8:3A:DD:DD:16:44 |
|      4312 | 2026-05-15 17:41:54 | 620 |  342 | D8:3A:DD:DD:16:44 |
|      4311 | 2026-05-15 17:41:44 | 624 |  329 | D8:3A:DD:DD:16:44 |
|      4310 | 2026-05-15 17:41:33 | 616 |  325 | D8:3A:DD:DD:16:44 |
|      4309 | 2026-05-15 17:41:23 | 609 |  318 | D8:3A:DD:DD:16:44 |
|      4308 | 2026-05-15 17:41:13 | 626 |  320 | D8:3A:DD:DD:16:44 |
|      4307 | 2026-05-15 17:41:03 | 609 |  316 | D8:3A:DD:DD:16:44 |
|      4306 | 2026-05-15 17:40:52 | 617 |  312 | D8:3A:DD:DD:16:44 |
+-----------+---------------------+-----+------+-------------------+
10 rows in set (0,000 sec)


### Conclusion étape 6

À compléter.

---

## Étape 7 — Vérification finale globale

### Action

Relire les dernières mesures et l’état du boîtier.

```sql
SELECT
    m.id_mesure,
    m.timestamp_mesure,
    m.co2,
    m.tvoc,
    m.qualite_air,
    p.id_piece,
    p.nom AS piece,
    c.id_campagne,
    c.nom AS campagne
FROM mesure m
INNER JOIN piece p ON p.id_piece = m.id_piece
INNER JOIN campagne_mesure c ON c.id_campagne = p.id_campagne
WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44'
ORDER BY m.id_mesure DESC
LIMIT 10;
```

```sql
SELECT
    mac_wifi,
    hostname,
    ip,
    etat_connexion,
    status_mesure,
    date_dernier_contact,
    date_derniere_mesure
FROM boitier_qai
WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
```

### Résultat attendu

Aucune donnée falsifiée ne doit apparaître.

Les valeurs de test suivantes ne doivent pas être présentes :

| Valeur falsifiée | Attendu |
|---|---|
| `co2 = 9999` | absent |
| `tvoc = 9999` | absent |
| `co2 = 8888` | absent |
| `tvoc = 8888` | absent |
| `co2 = 7777` | absent |
| `tvoc = 7777` | absent |
| `hostname = boitier-falsifie` | absent |
| `hostname = topic-invalide` | absent |
| `ip = 10.10.10.10` | absent |
| `ip = 10.10.10.11` | absent |

### Résultat observé

MariaDB [qai_db]> SELECT
    ->     m.id_mesure,
    ->     m.timestamp_mesure,
    ->     m.co2,
    ->     m.tvoc,
    ->     m.qualite_air,
    ->     p.id_piece,
    ->     p.nom AS piece,
    ->     c.id_campagne,
    ->     c.nom AS campagne
    -> FROM mesure m
    -> INNER JOIN piece p ON p.id_piece = m.id_piece
    -> INNER JOIN campagne_mesure c ON c.id_campagne = p.id_campagne
    -> WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44'
    -> ORDER BY m.id_mesure DESC
    -> LIMIT 10;
+-----------+---------------------+-----+------+-------------+----------+-----------------+-------------+-----------+
| id_mesure | timestamp_mesure    | co2 | tvoc | qualite_air | id_piece | piece           | id_campagne | campagne  |
+-----------+---------------------+-----+------+-------------+----------+-----------------+-------------+-----------+
|      4315 | 2026-05-15 17:42:25 | 623 |  381 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4314 | 2026-05-15 17:42:14 | 618 |  355 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4313 | 2026-05-15 17:42:04 | 618 |  343 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4312 | 2026-05-15 17:41:54 | 620 |  342 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4311 | 2026-05-15 17:41:44 | 624 |  329 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4310 | 2026-05-15 17:41:33 | 616 |  325 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4309 | 2026-05-15 17:41:23 | 609 |  318 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4308 | 2026-05-15 17:41:13 | 626 |  320 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4307 | 2026-05-15 17:41:03 | 609 |  316 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4306 | 2026-05-15 17:40:52 | 617 |  312 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
+-----------+---------------------+-----+------+-------------+----------+-----------------+-------------+-----------+
10 rows in set (0,001 sec)

MariaDB [qai_db]> SELECT
    ->     mac_wifi,
    ->     hostname,
    ->     ip,
    ->     etat_connexion,
date_derniere_mesure
FROM boitier_qai
WHERE mac_wifi = 'D8:3A:DD:DD:16:44';    ->     status_mesure,
    ->     date_dernier_contact,
    ->     date_derniere_mesure
    -> FROM boitier_qai
    -> WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
+-------------------+----------+---------------+----------------+---------------+----------------------+----------------------+
| mac_wifi          | hostname | ip            | etat_connexion | status_mesure | date_dernier_contact | date_derniere_mesure |
+-------------------+----------+---------------+----------------+---------------+----------------------+----------------------+
| D8:3A:DD:DD:16:44 | qai      | 192.168.70.13 | connecte_mqtt  | stop          | 2026-05-15 18:11:01  | 2026-05-15 17:42:25  |
+-------------------+----------+---------------+----------------+---------------+----------------------+----------------------+
1 row in set (0,000 sec)




### Conclusion étape 7

Etape 7 OK

---

# 6. Critères de réussite

Le test est validé si :

- une mesure publiée sur un topic MAC_A avec un payload MAC_B est rejetée ;
- un status publié sur un topic MAC_A avec un payload MAC_B est rejeté ;
- un topic mesure mal formé est ignoré ;
- un topic status mal formé est ignoré ;
- une MAC invalide est rejetée ;
- aucune donnée falsifiée n’est insérée dans MariaDB ;
- l’état du boîtier réel n’est pas modifié par un message falsifié ;
- les services Python restent actifs après les tentatives.

---

# 7. Critères d’échec

Le test est considéré en échec si :

- une mesure falsifiée est insérée dans MariaDB ;
- un status falsifié modifie la ligne du boîtier réel ;
- un topic mal formé provoque une mise à jour en base ;
- une MAC invalide est acceptée ;
- un service Python plante après réception d’un message invalide.

---

# 8. Résultat du test

| Élément | Résultat |
|---|---|
| Test réalisé par | JMP |
| Date | 15/05/2026 |
| Résultat global | OK |


---
