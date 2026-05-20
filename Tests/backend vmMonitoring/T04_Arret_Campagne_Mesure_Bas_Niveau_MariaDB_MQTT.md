# Procédure de test d’intégration global
## T04 — Arrêt d’une campagne de mesure par commande STOP MQTT

---

# 1. Objectif du test

Vérifier que l’envoi d’une commande `STOP` vers un boîtier QAI arrête correctement les publications de mesure.

Ce test reproduit en bas niveau l’arrêt normalement réalisé par l’interface de supervision :

```text
MariaDB → MQTT → Boîtier QAI → Status MQTT → Services Python → MariaDB
```

Le test doit confirmer que :

- le boîtier reçoit la commande `STOP` sur son topic de commande ;
- le boîtier désactive localement les mesures ;
- le status MQTT passe à `status_mesure = stop` ;
- le champ `mesure_active` passe à `false` ;
- les publications régulières sur `qai/mesures/<mac>` s’arrêtent ;
- la table `mesure` ne reçoit plus de nouvelles lignes pour ce boîtier après l’arrêt.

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
| qaimonitor-mesures.service | actif |

Commandes de vérification possibles :

```bash
systemctl status mariadb
systemctl status mosquitto
systemctl status qaimonitor-annonces.service
systemctl status qaimonitor-status.service
systemctl status qaimonitor-mesures.service
```

---

## 2.2 Boîtier QAI

Le boîtier doit :

- être démarré ;
- être connecté au réseau ;
- être connecté au broker MQTT TLS ;
- avoir reçu une configuration de campagne ;
- être en mesure active avant le test ;
- publier des mesures sur `qai/mesures/<mac>`.

Commande de vérification côté boîtier :

```bash
journalctl -u qai.service -f
```

---

# 3. Matériel nécessaire

| Matériel | Quantité |
|---|---|
| Raspberry Pi QAI | 1 |
| Capteur Grove SGP30 | 1 |
| VM Debian monitoring | 1 |
| Broker Mosquitto TLS | 1 |
| Base MariaDB `qai_db` | 1 |

---

# 4. Données du test

Les valeurs ci-dessous correspondent aux données observées lors des tests T02/T03.

| Élément | Valeur utilisée |
|---|---|
| MAC Wi-Fi du boîtier | `D8:3A:DD:DD:16:44` |
| MAC topic MQTT | `D8-3A-DD-DD-16-44` |
| Hostname | `qai` |
| IP observée | `192.168.70.13` |
| Base de données | `qai_db` |
| ID campagne utilisée | `7` |
| ID pièce utilisée | `5` |
| Topic commande | `qai/boitiers/D8-3A-DD-DD-16-44/cmd` |
| Topic status | `qai/boitiers/D8-3A-DD-DD-16-44/status` |
| Topic mesures | `qai/mesures/D8-3A-DD-DD-16-44` |

---

# 5. Paramètres récupérés depuis le code et les fichiers `.env`

Les fichiers `.env` contiennent les paramètres nécessaires aux commandes MQTT et MariaDB.

## 5.1 Paramètres MQTT serveur

Fichier utilisé sur la VM :

```bash
/opt/qaimonitor/scripts/config/.env
```

Variables utiles :

| Variable | Rôle |
|---|---|
| `MQTT_BROKER` | broker MQTT, observé : `vmmonitoring.eryann.lan` |
| `MQTT_PORT` | port TLS, observé : `8883` |
| `MQTT_USER` | compte MQTT serveur, observé : `serveur_qai` |
| `MQTT_PASSWORD` | mot de passe MQTT serveur |
| `MQTT_CERT` | certificat TLS, observé : `/etc/mosquitto/certs/server.crt` |
| `MQTT_TOPIC_CMD_TEMPLATE` | topic de commande : `qai/boitiers/{mac}/cmd` |
| `MQTT_TOPIC_MESURES` | topic mesures : `qai/mesures/+` |
| `MQTT_TOPIC_STATUS` | topic status : `qai/boitiers/+/status` |

Pour éviter d’écrire le mot de passe MQTT en clair dans la procédure, charger les variables :

```bash
set -a
source /opt/qaimonitor/scripts/config/.env
set +a
```

Les commandes utiliseront ensuite :

```bash
-P "$MQTT_PASSWORD"
```

---

## 5.2 Paramètres MariaDB

Variables utiles dans `/opt/qaimonitor/scripts/config/.env` :

| Variable | Rôle |
|---|---|
| `MYSQL_HOST` | hôte MariaDB, observé : `localhost` |
| `MYSQL_PORT` | port MariaDB, observé : `3306` |
| `MYSQL_DATABASE` | base, observée : `qai_db` |
| `MYSQL_USER` | compte applicatif, observé : `qai_app` |
| `MYSQL_PASSWORD` | mot de passe applicatif MariaDB |

Pour les tests manuels sur la VM, utiliser de préférence :

```bash
sudo mysql qai_db
```

ou, si le compte applicatif doit être utilisé :

```bash
set -a
source /opt/qaimonitor/scripts/config/.env
set +a
MYSQL_PWD="$MYSQL_PASSWORD" mysql -h "$MYSQL_HOST" -P "$MYSQL_PORT" -u "$MYSQL_USER" "$MYSQL_DATABASE"
```

---

# 6. Procédure de test

---

## Étape 1 — Vérification de l’état initial en mesure active

### Action

Se connecter à MariaDB sur la VM de monitoring.

```bash
sudo mysql qai_db
```

Vérifier que le boîtier est associé à une pièce et à une campagne active.

```sql
SELECT
    p.id_piece,
    p.nom AS piece,
    p.mac_wifi_boitier,
    b.hostname,
    b.ip,
    b.etat_connexion,
    b.status_mesure,
    b.date_derniere_mesure,
    c.id_campagne,
    c.nom AS campagne,
    c.active
FROM piece p
INNER JOIN boitier_qai b ON b.mac_wifi = p.mac_wifi_boitier
INNER JOIN campagne_mesure c ON c.id_campagne = p.id_campagne
WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
```

---

### Résultat attendu

Le boîtier doit être associé à la pièce de test et à la campagne utilisée.

| Champ | Résultat attendu |
|---|---|
| `p.mac_wifi_boitier` | `D8:3A:DD:DD:16:44` |
| `b.etat_connexion` | `connecte_mqtt` |
| `b.status_mesure` | `start` avant arrêt |
| `c.active` | `1` |
| `date_derniere_mesure` | date récente |

---

## Résultat observé

```text
MariaDB [qai_db]> SELECT
    ->     p.id_piece,
 b.etat_connexio    ->     p.nom AS piece,
    ->     p.mac_wifi_boitier,
    ->     b.hostname,
    ->     b.ip,
    ->     b.etat_connexion,
    ->     b.status_mesure,
    ->     b.date_derniere_mesure,
    ->     c.id_campagne,
    ->     c.nom AS campagne,
    ->     c.active
    -> FROM piece p
    -> INNER JOIN boitier_qai b ON b.mac_wifi = p.mac_wifi_boitier
ampagne_mesure c ON c.id_campagne = p.id_campagne
WHERE p.mac_wifi_boitier = 'D8    -> INNER JOIN campagne_mesure c ON c.id_campagne = p.id_campagne
    -> WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
+----------+-----------------+-------------------+----------+---------------+----------------+---------------+----------------------+-------------+-----------+--------+
| id_piece | piece           | mac_wifi_boitier  | hostname | ip            | etat_connexion | status_mesure | date_derniere_mesure | id_campagne | campagne  | active |
+----------+-----------------+-------------------+----------+---------------+----------------+---------------+----------------------+-------------+-----------+--------+
|        5 | Pièce test T03  | D8:3A:DD:DD:16:44 | qai      | 192.168.70.13 | deconnecte     | stop          | 2026-05-15 16:53:15  |           7 | Cpagne 20 |      1 |
+----------+-----------------+-------------------+----------+---------------+----------------+---------------+----------------------+-------------+-----------+--------+
```

---

## Conclusion étape 1

```text
Le boitier est bien associé  à une campagne active.

Etape 1 OK
```

---

## Étape 2 — Relever le nombre de mesures avant STOP

### Action

Avant d’envoyer la commande `STOP`, relever la dernière mesure et le nombre de lignes associées au boîtier.

```sql
SELECT
    COUNT(*) AS nb_mesures_avant_stop,
    MAX(m.timestamp_mesure) AS derniere_mesure_avant_stop
FROM mesure m
INNER JOIN piece p ON p.id_piece = m.id_piece
WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';



mosquitto_pub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasse' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-m '{"commande":"STOP","mac":"D8:3A:DD:DD:16:44","id_piece":5,"id_campagne":7}'


```


---

### Résultat attendu

Des mesures récentes doivent être présentes avant l’arrêt.

| Élément | Résultat attendu |
|---|---|
| `nb_mesures_avant_stop` | valeur supérieure à 0 |
| `derniere_mesure_avant_stop` | date récente |
| fréquence des lignes | cohérente avec `frequence_echantillonnage`, ici environ 10 s |

---

## Résultat observé

```text

Arret des mesures

mosquitto_pub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasse' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-m '{"commande":"STOP","mac":"D8:3A:DD:DD:16:44","id_piece":5,"id_campagne":7}'



MariaDB [qai_db]> SELECT     COUNT(*) AS nb_mesures_apres_stop,     MAX(m.id_mesure) AS dernier_id_apres_stop,     MAX(m.timestamp_mesure) AS derniere_mesure_apres_stop FROM mesure m INNER JOIN piece p ON p.id_piece = m.id_piece WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
+-----------------------+-----------------------+----------------------------+
| nb_mesures_apres_stop | dernier_id_apres_stop | derniere_mesure_apres_stop |
+-----------------------+-----------------------+----------------------------+
|                   406 |                  4223 | 2026-05-15 17:13:56        |
+-----------------------+-----------------------+----------------------------+
1 row in set (0,001 sec)



Lancement apres 30 s


MariaDB [qai_db]> SELECT     COUNT(*) AS nb_mesures_apres_stop,     MAX(m.id_mesure) AS dernier_id_apres_stop,     MAX(m.timestamp_mesure) AS derniere_mesure_apres_stop FROM mesure m INNER JOIN piece p ON p.id_piece = m.id_piece WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
+-----------------------+-----------------------+----------------------------+
| nb_mesures_apres_stop | dernier_id_apres_stop | derniere_mesure_apres_stop |
+-----------------------+-----------------------+----------------------------+
|                   406 |                  4223 | 2026-05-15 17:13:56        |
+-----------------------+-----------------------+----------------------------+
1 row in set (0,000 sec)


Pas de nouvelle mesure.




```

---

## Conclusion étape 2

```text
Etape 2 OK
```

---

## Étape 3 — Observation MQTT avant arrêt

### Action

Sur la VM de monitoring, ouvrir un terminal pour observer les mesures publiées par le boîtier.

```bash
set -a
source /opt/qaimonitor/scripts/config/.env
set +a

mosquitto_sub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-v
```

Dans un autre terminal, observer également le status du boîtier.

```bash
set -a
source /opt/qaimonitor/scripts/config/.env
set +a

mosquitto_sub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/D8-3A-DD-DD-16-44/status" \
-v
```

---

### Résultat attendu

Avant l’arrêt, le topic mesures doit recevoir des messages réguliers.

Le status MQTT doit contenir :

```json
{
  "status_mesure": "start",
  "campagne_active": true,
  "mesure_active": true,
  "campagne_id": 7
}
```

---

## Résultat observé

```text


mosquitto_sub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-v
qai/mesures/D8-3A-DD-DD-16-44 {"timestamp": "2026-05-15T17:26:56.654133+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "campagne_id": 7, "co2": 604, "tvoc": 351}
qai/mesures/D8-3A-DD-DD-16-44 {"timestamp": "2026-05-15T17:27:06.904682+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "campagne_id": 7, "co2": 641, "tvoc": 359}
qai/mesures/D8-3A-DD-DD-16-44 {"timestamp": "2026-05-15T17:27:17.157283+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "campagne_id": 7, "co2": 611, "tvoc": 364}
qai/mesures/D8-3A-DD-DD-16-44 {"timestamp": "2026-05-15T17:27:27.407122+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "campagne_id": 7, "co2": 607, "tvoc": 341}
qai/mesures/D8-3A-DD-DD-16-44 {"timestamp": "2026-05-15T17:27:37.658380+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "campagne_id": 7, "co2": 604, "tvoc": 339}



MariaDB [qai_db]> SELECT     COUNT(*) AS nb_mesures_apres_stop,     MAX(m.id_mesure) AS dernier_id_apres_stop,     MAX(m.timestamp_mesure) AS derniere_mesure_apres_stop FROM mesure m INNER JOIN piece p ON p.id_piece = m.id_piece WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
+-----------------------+-----------------------+----------------------------+
| nb_mesures_apres_stop | dernier_id_apres_stop | derniere_mesure_apres_stop |
+-----------------------+-----------------------+----------------------------+
|                   438 |                  4255 | 2026-05-15 17:27:27        |
+-----------------------+-----------------------+----------------------------+
1 row in set (0,001 sec)

MariaDB [qai_db]> ^C
MariaDB [qai_db]> exit
Bye
root@vmmonitoring:/opt/qaimonitor# mosquitto_pub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasse' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-m '{"commande":"STOP","mac":"D8:3A:DD:DD:16:44","id_piece":5,"id_campagne":7}'








MariaDB [qai_db]> SELECT     COUNT(*) AS nb_mesures_apres_stop,     MAX(m.id_mesure) AS dernier_id_apres_stop,     MAX(m.timestamp_mesure) AS derniere_mesure_apres_stop FROM mesure m INNER JOIN piece p ON p.id_piece = m.id_piece WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
+-----------------------+-----------------------+----------------------------+
| nb_mesures_apres_stop | dernier_id_apres_stop | derniere_mesure_apres_stop |
+-----------------------+-----------------------+----------------------------+
|                   439 |                  4256 | 2026-05-15 17:27:37        |
+-----------------------+-----------------------+----------------------------+
1 row in set (0,001 sec)


Apres une minutes



MariaDB [qai_db]> SELECT     COUNT(*) AS nb_mesures_apres_stop,     MAX(m.id_mesure) AS dernier_id_apres_stop,     MAX(m.timestamp_mesure) AS derniere_mesure_apres_stop FROM mesure m INNER JOIN piece p ON p.id_piece = m.id_piece WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
+-----------------------+-----------------------+----------------------------+
| nb_mesures_apres_stop | dernier_id_apres_stop | derniere_mesure_apres_stop |
+-----------------------+-----------------------+----------------------------+
|                   439 |                  4256 | 2026-05-15 17:27:37        |
+-----------------------+-----------------------+----------------------------+
1 row in set (0,001 sec)

Les mesures s'arretent.



MariaDB [qai_db]> SELECT
    ->     m.id_mesure,
    ->     m.timestamp_mesure,
id_piece,
    p.    ->     m.co2,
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
|      4267 | 2026-05-15 17:34:13 | 609 |  364 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4266 | 2026-05-15 17:34:02 | 617 |  364 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4265 | 2026-05-15 17:30:27 | 776 |  390 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4264 | 2026-05-15 17:30:16 | 608 |  351 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4263 | 2026-05-15 17:30:06 | 612 |  345 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4262 | 2026-05-15 17:29:56 | 616 |  344 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4261 | 2026-05-15 17:29:46 | 602 |  337 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4260 | 2026-05-15 17:29:35 | 622 |  349 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4259 | 2026-05-15 17:29:25 | 596 |  340 | VERT        |        5 | Pièce test T03  |           7 | Cpagne 20 |
|      4258 | 2026-05-15 17:29:15 | 603 |  346 | ORANGE      |        5 | Pièce test T03  |           7 | Cpagne 20 |
+-----------+---------------------+-----+------+-------------+----------+-----------------+-------------+-----------+
10 rows in set (0,001 sec)

les mesures ont repris automatiquement.

le service surveillance_mesures.py relance auomatiquement les mesures si elle ne sont plus publiées.
la contdition est uniquement :
WHERE c.active = 1
  AND p.mac_wifi_boitier IS NOT NULL

il faut rajouter AND b.status_mesure = 'start' pour s'asurer de ne relancer qu'en cas de boitier configuer pour la mesure.

correction effectuée.
et recontrole ok.


```

---

## Conclusion étape 3

```text
Etape 3 validé avec corection.
```

---

## Étape 4 — Envoi de la commande STOP

### Action

Depuis la VM de monitoring, publier la commande `STOP` sur le topic de commande du boîtier.

```bash
set -a
source /opt/qaimonitor/scripts/config/.env
set +a

mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-m '{"commande":"STOP","mac":"D8:3A:DD:DD:16:44","id_piece":5,"id_campagne":7}'
```

Observer les logs du boîtier :

```bash
journalctl -u qai.service -f
```

---

### Résultat attendu

Le boîtier reçoit la commande :

```text
[MQTT] Message : qai/boitiers/D8-3A-DD-DD-16-44/cmd
[MESURE] Mesures arrêtées
```

Le code du boîtier traite `STOP` en appelant la désactivation des mesures. Le boîtier doit ensuite publier un status.

---

## Résultat observé

```text



 mosquitto_pub -h vmmonitoring.eryann.lan -p 8883 -u serveur_qai -P 'MotDePasse' --cafile /etc/mosquitto/certs/server.crt -t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" -m '{"commande":"STOP","mac":"D8:3A:DD:DD:16:44","id_piece":5,"id_campagne":7}'


journalctl -u qai.service -f
qai/boitiers/D8-3A-DD-DD-16-44/cmd {"commande":"STOP","mac":"D8:3A:DD:DD:16:44","id_piece":5,"id_campagne":7}

OK



```

---

## Conclusion étape 4

```text
Etape 4 OK:
```

---

## Étape 5 — Vérification du status MQTT après STOP

### Action

Observer le status MQTT du boîtier.

```bash
set -a
source /opt/qaimonitor/scripts/config/.env
set +a

mosquitto_sub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/D8-3A-DD-DD-16-44/status" \
-v
```

---

### Résultat attendu

Le status doit indiquer :

```json
{
  "status_mesure": "stop",
  "campagne_active": true,
  "mesure_active": false,
  "campagne_id": 7,
  "erreurs_actives": {},
  "codes_led_actifs": ["CAMPAGNE_INACTIVE"]
}
```

Remarque : `campagne_active` peut rester à `true`, car la commande `STOP` arrête la mesure côté boîtier. Elle ne désactive pas nécessairement la campagne en base.

---

## Résultat observé

```text

May 15 19:45:50 qai python[8227]: [STATUS] {"timestamp": "2026-05-15T17:45:50.516458+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": true, "mesure_active": false, "campagne_id": 7, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["CAMPAGNE_INACTIVE"]}

Led clignote orange 1hz

```

---

## Conclusion étape 5

```text
Etape 4 OK
```

---

## Étape 6 — Vérification de l’arrêt des publications MQTT de mesure

### Action

Garder l’écoute MQTT ouverte sur le topic mesures pendant au moins deux périodes d’échantillonnage.

La campagne utilisée dans T03 avait une fréquence de 10 s. Il faut donc attendre au minimum 20 à 30 s.

```bash
set -a
source /opt/qaimonitor/scripts/config/.env
set +a

mosquitto_sub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-v
```

---

### Résultat attendu

Après réception de la commande `STOP`, aucune nouvelle mesure régulière ne doit être publiée sur :

```text
qai/mesures/D8-3A-DD-DD-16-44
```

Un dernier message peut éventuellement apparaître si le boîtier était déjà dans un cycle de mesure au moment exact de l’envoi de la commande. Après le cycle courant, les publications doivent s’arrêter.

---

## Résultat observé

```text
Pas de nouvelles meures apparues.
```

---

## Conclusion étape 6

```text
Etape 6 ok
```

---

## Étape 7 — Vérification MariaDB après STOP

### Action

Après l’attente de 20 à 30 s, vérifier que le nombre de mesures n’a pas augmenté.

```sql
SELECT
    COUNT(*) AS nb_mesures_apres_stop,
    MAX(m.timestamp_mesure) AS derniere_mesure_apres_stop
FROM mesure m
INNER JOIN piece p ON p.id_piece = m.id_piece
WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
```

Comparer avec les valeurs relevées à l’étape 2.

Vérifier aussi l’état du boîtier dans `boitier_qai` :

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

---

### Résultat attendu

| Élément | Résultat attendu |
|---|---|
| `nb_mesures_apres_stop` | identique à `nb_mesures_avant_stop`, sauf éventuelle dernière mesure de cycle |
| `derniere_mesure_apres_stop` | ne progresse plus après l’arrêt |
| `status_mesure` | `stop` |
| `date_dernier_contact` | continue à être mise à jour par les status |
| `date_derniere_mesure` | reste figée après l’arrêt |

---

## Résultat observé

```text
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
| D8:3A:DD:DD:16:44 | qai      | 192.168.70.13 | connecte_mqtt  | stop          | 2026-05-15 17:47:23  | 2026-05-15 17:42:25  |
+-------------------+----------+---------------+----------------+---------------+----------------------+----------------------+


```

---

## Conclusion étape 7

```text
Etape 7 ok
```

---

## Étape 8 — Vérification des LEDs après STOP

### Action

Observer physiquement les LEDs du boîtier et comparer avec le status MQTT.

---

### Résultat attendu

Après arrêt de la mesure :

| Élément | Résultat attendu |
|---|---|
| Erreur active | aucune |
| MQTT | connecté |
| `status_mesure` | `stop` |
| `mesure_active` | `false` |
| `campagne_id` | `7` |
| Code LED actif | `CAMPAGNE_INACTIVE` |
| LED rouge erreur | éteinte |
| LED mesure | arrêt de l’affichage dynamique de qualité d’air |

Le test est validé si les LEDs ne continuent pas à évoluer comme en mesure active et si le status MQTT confirme l’arrêt.

---

## Résultat observé

```text
Clignotement orange 1Hz, ok
```

---

## Conclusion étape 8

```text
Etape 8 validé
```

---

# 7. Validation importante

La validation principale du test repose sur quatre contrôles.

## 7.1 Commande STOP envoyée

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-m '{"commande":"STOP","mac":"D8:3A:DD:DD:16:44","id_piece":5,"id_campagne":7}'
```

## 7.2 Status du boîtier

```sql
SELECT
    mac_wifi,
    etat_connexion,
    status_mesure,
    date_dernier_contact,
    date_derniere_mesure
FROM boitier_qai
WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
```

Résultat attendu :

| Champ | Valeur attendue |
|---|---|
| `mac_wifi` | `D8:3A:DD:DD:16:44` |
| `etat_connexion` | `connecte_mqtt` |
| `status_mesure` | `stop` |
| `date_dernier_contact` | date récente |
| `date_derniere_mesure` | ne progresse plus après arrêt |

## 7.3 Absence de nouvelles mesures

```sql
SELECT
    COUNT(*) AS nb_mesures,
    MAX(m.timestamp_mesure) AS derniere_mesure
FROM mesure m
INNER JOIN piece p ON p.id_piece = m.id_piece
WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
```

Le nombre de mesures ne doit plus augmenter après l’arrêt effectif.

## 7.4 Cohérence MQTT

Le status MQTT attendu après `STOP` est :

```json
{
  "status_mesure": "stop",
  "mesure_active": false,
  "campagne_active": true,
  "campagne_id": 7,
  "codes_led_actifs": ["CAMPAGNE_INACTIVE"]
}
```

---

# 8. Critères de réussite

Le test est validé si :

- la commande `STOP` est publiée sur le bon topic MQTT ;
- le boîtier reçoit la commande `STOP` ;
- les logs du boîtier indiquent l’arrêt des mesures ;
- le status MQTT passe à `status_mesure = stop` ;
- le status MQTT indique `mesure_active = false` ;
- les publications sur `qai/mesures/D8-3A-DD-DD-16-44` s’arrêtent ;
- la table `mesure` ne reçoit plus de nouvelles lignes pour ce boîtier ;
- `boitier_qai.date_derniere_mesure` ne progresse plus après l’arrêt ;
- les LEDs sont cohérentes avec l’état arrêté ;
- aucune erreur critique persistante n’apparaît dans les logs.

---

# 9. Critères d’échec

Le test est considéré en échec si :

- le boîtier ne reçoit pas la commande `STOP` ;
- le boîtier reste en `status_mesure = start` ;
- `mesure_active` reste à `true` ;
- les mesures continuent à être publiées régulièrement sur `qai/mesures/<mac>` ;
- de nouvelles lignes continuent à apparaître dans `mesure` après le délai d’attente ;
- les LEDs restent dans un état de mesure active ;
- une erreur critique persistante apparaît dans les logs.

---

# 10. Résultat du test

| Élément | Résultat |
|---|---|
| Test réalisé par | JMP |
| Date | 15/05/2026 |
| Résultat global | OK |
| Observations | |

---

# 11. Synthèse attendue après exécution

```text
La commande STOP a été publiée sur le topic :
qai/boitiers/D8-3A-DD-DD-16-44/cmd

Le boîtier a reçu la commande et a désactivé les mesures.

Le status MQTT indique :
status_mesure = stop
mesure_active = false
campagne_active = true
campagne_id = 7

Les publications régulières sur :
qai/mesures/D8-3A-DD-DD-16-44
se sont arrêtées.

MariaDB ne reçoit plus de nouvelles lignes dans la table mesure pour le boîtier D8:3A:DD:DD:16:44.

Résultat global : SUCCÈS .


Il cependant fallu corrigé surveillance_mesures.py.
```
