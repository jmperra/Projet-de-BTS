# Procédure de test d’intégration global
## T03 — Lancement d’une campagne de mesure par test bas niveau MariaDB / MQTT

---

# 1. Objectif du test

Vérifier le parcours complet de lancement d’une campagne de mesure QAI, sans utiliser directement l’interface Node-RED.

Ce test reproduit en bas niveau les actions normalement réalisées par l’interface de supervision :

```text
MariaDB → MQTT → Boîtier QAI → Mesures MQTT → Services Python → MariaDB
```

Le test doit confirmer que :

- une campagne active existe en base ;
- une pièce est associée à cette campagne ;
- le boîtier est associé à cette pièce ;
- la configuration MQTT est envoyée au boîtier ;
- la commande `START` est envoyée au boîtier ;
- le boîtier passe en mesure active ;
- le boîtier publie des mesures ;
- les mesures sont reçues et enregistrées dans MariaDB.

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
- publier son annonce ;
- publier son status ;
- être présent dans la table `boitier_qai` ;
- disposer d’un capteur SGP30 fonctionnel ;
- être associé à une pièce ou prêt à l’être.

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

| Élément | Valeur utilisée |
|---|---|
| MAC Wi-Fi du boîtier | `D8:3A:DD:DD:16:44` |
| MAC topic MQTT | `D8-3A-DD-DD-16-44` |
| Hostname | `qai` |
| IP observée | `192.168.70.13` |
| Base de données | `qai_db` |
| Topic configuration | `qai/boitiers/D8-3A-DD-DD-16-44/config` |
| Topic commande | `qai/boitiers/D8-3A-DD-DD-16-44/cmd` |
| Topic status | `qai/boitiers/D8-3A-DD-DD-16-44/status` |
| Topic mesures | `qai/mesures/D8-3A-DD-DD-16-44` |

---

# 5. Procédure de test

---

## Étape 1 — Vérification ou création d’une campagne active

### Action

Se connecter à MariaDB sur la VM de monitoring.

```bash
sudo mysql qai_db
```

Lister les campagnes existantes :

```sql
SELECT
    id_campagne,
    nom,
    ville,
    date_debut,
    date_fin,
    frequence_echantillonnage,
    seuil_bas_co2,
    seuil_haut_co2,
    active
FROM campagne_mesure
ORDER BY id_campagne DESC;
```

Si aucune campagne adaptée n’est active, activer une campagne existante :

```sql
UPDATE campagne_mesure
SET active = 1
WHERE id_campagne = <ID_CAMPAGNE>;
```

Ou création d'une campagne de test :

```sql
INSERT INTO campagne_mesure
(
    nom,
    adresse,
    code_postal,
    ville,
    date_debut,
    date_fin,
    frequence_echantillonnage,
    seuil_bas_co2,
    seuil_haut_co2,
    active
)
VALUES
(
    'Campagne test intégration T03',
    'Adresse de test',
    '00000',
    'Ville test',
    NOW(),
    DATE_ADD(NOW(), INTERVAL 1 DAY),
    10,
    600,
    800,
    1
);
```

Récupérer l’identifiant de campagne à utiliser :

```sql
SELECT
    id_campagne,
    nom,
    frequence_echantillonnage,
    seuil_bas_co2,
    seuil_haut_co2,
    active
FROM campagne_mesure
WHERE active = 1
ORDER BY id_campagne DESC
LIMIT 1;
```

---

### Résultat attendu

Une campagne active existe dans `campagne_mesure`.

| Champ | Résultat attendu |
|---|---|
| `id_campagne` | valeur non nulle |
| `active` | `1` |
| `frequence_echantillonnage` | valeur positive |
| `seuil_bas_co2` | valeur positive |
| `seuil_haut_co2` | supérieur au seuil bas |

---

## Résultat observé

```text
MariaDB [qai_db]> SELECT
    ->     id_campagne,
    ->     nom,
    ->     ville,
    ->     date_debut,
    ->     date_fin,
    ->     frequence_echantillonnage,
    ->     seuil_bas_co2,
    ->     seuil_haut_co2,
    ->     active
    -> FROM campagne_mesure
    -> ORDER BY id_campagne DESC;
+-------------+---------------+----------------+---------------------+---------------------+---------------------------+---------------+----------------+--------+
| id_campagne | nom           | ville          | date_debut          | date_fin            | frequence_echantillonnage | seuil_bas_co2 | seuil_haut_co2 | active |
+-------------+---------------+----------------+---------------------+---------------------+---------------------------+---------------+----------------+--------+
|           7 | Cpagne 20     | Vinght         | 2026-05-15 00:00:00 | 2026-05-15 00:00:00 |                        10 |           600 |            800 |      0 |
|           6 | campagnbe 10  | qsdfg          | 2026-04-30 00:00:00 | 2026-05-15 00:00:00 |                        10 |           600 |            800 |      1 |
|           5 | Campagne test | Ville test     | 2026-05-10 14:47:25 | NULL                |                        10 |          1000 |           1700 |      1 |
|           4 | campagne 4    | Lyon           | 2026-05-08 00:00:00 | 2026-05-24 00:00:00 |                        30 |           600 |            800 |      0 |
|           3 | campagne 3    | Chazay         | 2026-05-21 00:00:00 | 2026-05-07 00:00:00 |                        30 |           600 |            800 |      0 |
|           2 | campagne 2    | surzur         | 2026-05-10 00:00:00 | 2026-05-10 00:00:00 |                        30 |           600 |            800 |      0 |
|           1 | Campagne 1    | Le Port en Mer | 2026-05-12 00:00:00 | 2026-05-22 00:00:00 |                        30 |           600 |            800 |      1 |
+-------------+---------------+----------------+---------------------+---------------------+---------------------------+---------------+----------------+--------+
7 rows in set (0,001 sec)

```

---

## Conclusion étape 1

```text
Des campagnes sont disponibles., sélactionons la n°7
```

---

## Étape 2 — Association d’une pièce au boîtier

### Action

Lister les pièces de la campagne retenue :

```sql
SELECT
    id_piece,
    nom,
    batiment,
    etage,
    mac_wifi_boitier
FROM piece
WHERE id_campagne = <ID_CAMPAGNE>
ORDER BY id_piece;
```

Si aucune pièce n’existe, créer une pièce de test :

```sql
INSERT INTO piece
(
    id_campagne,
    nom,
    batiment,
    etage,
    description
)
VALUES
(
    <ID_CAMPAGNE>,
    'Pièce test T03',
    'Bâtiment test',
    'RDC',
    'Pièce utilisée pour le test T03'
);
```

Récupérer l’identifiant de pièce :

```sql
SELECT
    id_piece,
    nom,
    mac_wifi_boitier
FROM piece
WHERE id_campagne = <ID_CAMPAGNE>
ORDER BY id_piece DESC
LIMIT 1;
```

Désappairer d’abord le boîtier d’une éventuelle ancienne pièce :

```sql
UPDATE piece
SET mac_wifi_boitier = NULL
WHERE mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
```

Associer ensuite le boîtier à la pièce choisie :

```sql
UPDATE piece
SET mac_wifi_boitier = 'D8:3A:DD:DD:16:44'
WHERE id_piece = <ID_PIECE>;
```

Vérifier l’association :

```sql
SELECT
    p.id_piece,
    p.nom AS piece,
    p.mac_wifi_boitier,
    b.hostname,
    b.ip,
    b.etat_connexion,
    b.status_mesure,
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

Le boîtier est associé à une pièce appartenant à une campagne active.

| Champ | Résultat attendu |
|---|---|
| `p.mac_wifi_boitier` | `D8:3A:DD:DD:16:44` |
| `c.active` | `1` |
| `b.etat_connexion` | `connecte_mqtt` |
| `b.status_mesure` | `stop` ou état courant cohérent |

---

## Résultat observé

```text
MariaDB [qai_db]> SELECT
    ->     id_piece,
    ->     nom,
    ->     batiment,
    ->     etage,
    ->     mac_wifi_boitier
    -> FROM piece
    -> WHERE id_campagne = <ID_CAMPAGNE>
    -> ORDER BY id_piece;
ERROR 1064 (42000): You have an error in your SQL syntax; check the manual that corresponds to your MariaDB server version for the right syntax to use near '<ID_CAMPAGNE>
ORDER BY id_piece' at line 8
MariaDB [qai_db]> SELECT
    ->     id_piece,
    ->     nom,
    ->     batiment,
    ->     etage,
    ->     mac_wifi_boitier
    -> FROM piece
    -> WHERE id_campagne =7
    -> ORDER BY id_piece;
Empty set (0,001 sec)


création d'une pièce

INSERT INTO piece
(
    id_campagne,
    nom,
    batiment,
    etage,
    description
)
VALUES
(
    7,
    'Pièce test T03',
    'Bâtiment test',
    'RDC',
    'Pièce utilisée pour le test T03'
);


MariaDB [qai_db]>
MariaDB [qai_db]> SELECT
    ->     id_piece,
    ->     nom,
    ->     mac_wifi_boitier
    -> FROM piece
    -> WHERE id_campagne = 7
    -> ORDER BY id_piece DESC
    -> LIMIT 1;
+----------+-----------------+------------------+
| id_piece | nom             | mac_wifi_boitier |
+----------+-----------------+------------------+
|        5 | Pièce test T03  | NULL             |
+----------+-----------------+------------------+
1 row in set (0,001 sec)



MariaDB [qai_db]> UPDATE piece
    -> SET mac_wifi_boitier = NULL
    -> WHERE mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
Query OK, 1 row affected (0,010 sec)
Rows matched: 1  Changed: 1  Warnings: 0


MariaDB [qai_db]> UPDATE piece
    -> SET mac_wifi_boitier = 'D8:3A:DD:DD:16:44'
    -> WHERE id_piece = 5;
Query OK, 1 row affected (0,012 sec)
Rows matched: 1  Changed: 1  Warnings: 0

MariaDB [qai_db]> SELECT
    ->     p.id_piece,
    ->     p.nom AS piece,
    ->     p.mac_wifi_boitier,
    ->     b.hostname,
    ->     b.ip,
    ->     b.etat_connexion,
    ->     b.status_mesure,
    ->     c.id_campagne,
    ->     c.nom AS campagne,
    ->     c.active
R JOIN boitier_qai b ON b.mac_wifi = p.mac_wifi_boitier
INNER JOIN campagne_mesu    -> FROM piece p
    -> INNER JOIN boitier_qai b ON b.mac_wifi = p.mac_wifi_boitier
    -> INNER JOIN campagne_mesure c ON c.id_campagne = p.id_campagne
    -> WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
+----------+-----------------+-------------------+----------+---------------+----------------+---------------+-------------+-----------+--------+
| id_piece | piece           | mac_wifi_boitier  | hostname | ip            | etat_connexion | status_mesure | id_campagne | campagne  | active |
+----------+-----------------+-------------------+----------+---------------+----------------+---------------+-------------+-----------+--------+
|        5 | Pièce test T03  | D8:3A:DD:DD:16:44 | qai      | 192.168.70.13 | connecte_mqtt  | stop          |           7 | Cpagne 20 |      0 |
+----------+-----------------+-------------------+----------+---------------+----------------+---------------+-------------+-----------+--------+
1 row in set (0,001 sec)



La campagne n'est pas activé, je l'active manuellement

MariaDB [qai_db]> UPDATE campagne_mesure
    -> SET active = 1
    -> WHERE id_campagne = 7;
Query OK, 1 row affected (0,012 sec)
Rows matched: 1  Changed: 1  Warnings: 0

MariaDB [qai_db]> SELECT id_campagne, nom, frequence_echantillonnage, seuil_bas_co2, seuil_haut_co2, active
    -> FROM campagne_mesure
    -> WHERE id_campagne = 7;
+-------------+-----------+---------------------------+---------------+----------------+--------+
| id_campagne | nom       | frequence_echantillonnage | seuil_bas_co2 | seuil_haut_co2 | active |
+-------------+-----------+---------------------------+---------------+----------------+--------+
|           7 | Cpagne 20 |                        10 |           600 |            800 |      1 |
+-------------+-----------+---------------------------+---------------+----------------+--------+
1 row in set (0,001 sec)



```


---

## Conclusion étape 2

```text
Résultat étape 2 : OK; campagne active avec une piece et un boitié appairé
```

---

## Étape 3 — Écoute du topic de configuration MQTT

### Action

Sur la VM de monitoring, ouvrir un terminal pour observer la configuration envoyée au boîtier.

```bash
mosquitto_sub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasseServeur' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/D8-3A-DD-DD-16-44/config" \
-v
```

Garder ce terminal ouvert.

---

### Résultat attendu

Le terminal doit recevoir un message sur :

```text
qai/boitiers/D8-3A-DD-DD-16-44/config
```

avec un payload JSON contenant au minimum :

- `campagne_id` ;
- `active` ;
- `frequence_echantillonnage` ;
- `seuil_bas_co2` ;
- `seuil_haut_co2`.

---

## Résultat observé

```text
root@vmmonitoring:/home/adminmonitor# mosquitto_sub -h vmmonitoring.eryann.lan -p 8883 -u serveur_qai -P 'JuwLJ%;_4%UDr' --cafile /etc/mosquitto/certs/server.crt -t "qai/boitiers/D8-3A-DD-DD-16-44/status" -v
qai/boitiers/D8-3A-DD-DD-16-44/status {"timestamp": "2026-05-15T16:00:51.701689+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "start", "campagne_active": true, "mesure_active": true, "campagne_id": 7, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["AIR_MOYEN"]}



```

---

## Conclusion étape 3

```text
Le boîtier est en mesure active sur la campagne 7.
La LED orange fixe est cohérente avec AIR_MOYEN.

Etape 3 OK

```

---

## Étape 4 — Envoi de la configuration MQTT au boîtier

### Action

Dans un autre terminal sur la VM, publier la configuration MQTT.

Adapter `<ID_CAMPAGNE>`, `<FREQUENCE>`, `<SEUIL_BAS>` et `<SEUIL_HAUT>` avec les valeurs de la campagne retenue.

```bash
mosquitto_pub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasseServeur' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/D8-3A-DD-DD-16-44/config" \
-m '{"campagne_id":<ID_CAMPAGNE>,"active":true,"frequence_echantillonnage":<FREQUENCE>,"seuil_bas_co2":<SEUIL_BAS>,"seuil_haut_co2":<SEUIL_HAUT>}'
```

Exemple :

```bash
mosquitto_pub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasseServeur' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/D8-3A-DD-DD-16-44/config" \
-m '{"campagne_id":6,"active":true,"frequence_echantillonnage":10,"seuil_bas_co2":600,"seuil_haut_co2":800}'
```

Observer les logs du boîtier :

```bash
journalctl -u qai.service -f
```

---

### Résultat attendu

Côté MQTT, le message est visible sur le topic de configuration.

Côté boîtier, les logs affichent :

```text
[MQTT] Message : qai/boitiers/D8-3A-DD-DD-16-44/config
[CONFIG] Configuration appliquée
```

Le status suivant doit indiquer :

```json
"campagne_active": true,
"campagne_id": <ID_CAMPAGNE>
```

---

## Résultat observé

```text
mosquitto_pub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasse' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/D8-3A-DD-DD-16-44/config" \
-m '{"mac":"D8:3A:DD:DD:16:44","campagne_id":7,"active":true,"frequence_echantillonnage":10,"seuil_bas_co2":600,"seuil_haut_co2":800}'


mosquitto_pub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasee' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-m '{"commande":"START","mac":"D8:3A:DD:DD:16:44","id_piece":5,"id_campagne":7}'



May 15 18:13:26 qai python[8227]: [MQTT] Message : qai/boitiers/D8-3A-DD-DD-16-44/config
May 15 18:13:26 qai python[8227]: [CONFIG] Configuration appliquée
May 15 18:13:26 qai python[8227]: [STATUS] {"timestamp": "2026-05-15T16:13:26.960424+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": true, "mesure_active": false, "campagne_id": 7, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["CAMPAGNE_INACTIVE"]}
May 15 18:13:35 qai python[8227]: [MQTT] Message : qai/boitiers/D8-3A-DD-DD-16-44/cmd
May 15 18:13:35 qai python[8227]: [MESURE] Mesures activées
May 15 18:13:35 qai python[8227]: [STATUS] {"timestamp": "2026-05-15T16:13:35.151992+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "start", "campagne_active": true, "mesure_active": true, "campagne_id": 7, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": []}





```

---

## Conclusion étape 4

```text
La commande START est reçue et le boîtier passe bien en mesure active.
```

---

## Étape 5 — Écoute du topic de commande MQTT

### Action

Sur la VM de monitoring, ouvrir un terminal pour observer la commande envoyée au boîtier.

```bash
mosquitto_sub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u boitier_qai \
-P 'MotDePasseServeur' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-v



mosquitto_pub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'Mot de passe' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-m '{"commande":"START","mac":"D8:3A:DD:DD:16:44","id_piece":5,"id_campagne":7}'


```

Garder ce terminal ouvert.

---

### Résultat attendu

Le terminal doit recevoir un message sur :

```text
qai/boitiers/D8-3A-DD-DD-16-44/cmd
```

avec une commande `START`.

---

## Résultat observé

```text


root@qai:/home/adminmonitor# mosquitto_sub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u boitier_qai \
-P 'mV_HH7g&J;azA' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-v
qai/boitiers/D8-3A-DD-DD-16-44/cmd {"commande":"STOP","mac":"D8:3A:DD:DD:16:44","id_piece":5,"id_campagne":7}



root@vmmonitoring:/home/adminmonitor#
mosquitto_pub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'JuwLJ%;_4%UDr' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-m '{"commande":"STOP","mac":"D8:3A:DD:DD:16:44","id_piece":5,"id_campagne":7}'
root@vmmonitoring:/home/adminmonitor#



mosquitto_pub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'JuwLJ%;_4%UDr' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-m '{"commande":"START","mac":"D8:3A:DD:DD:16:44","id_piece":5,"id_campagne":7}'


root@qai:/home/adminmonitor# mosquitto_sub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u boitier_qai \
-P 'mV_HH7g&J;azA' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-v
qai/boitiers/D8-3A-DD-DD-16-44/cmd {"commande":"STOP","mac":"D8:3A:DD:DD:16:44","id_piece":5,"id_campagne":7}
qai/boitiers/D8-3A-DD-DD-16-44/cmd {"commande":"START","mac":"D8:3A:DD:DD:16:44","id_piece":5,"id_campagne":7}




```

---

## Conclusion étape 5

```text
Les commandes apparaissent bien dans le topic en réception avec le compte du boitier.

Etape 5 OK
```

---

## Étape 6 — Envoi de la commande START

### Action

Publier une commande `START` vers le boîtier.

```bash
mosquitto_pub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasseServeur' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-m '{"commande":"START","mac":"D8:3A:DD:DD:16:44","id_piece":<ID_PIECE>,"id_campagne":<ID_CAMPAGNE>}'
```

Exemple :

```bash
mosquitto_pub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasseServeur' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-m '{"commande":"START","mac":"D8:3A:DD:DD:16:44","id_piece":1,"id_campagne":6}'
```

---

### Résultat attendu

Le boîtier reçoit la commande et active les mesures.

Logs attendus côté boîtier :

```text
[MQTT] Message : qai/boitiers/D8-3A-DD-DD-16-44/cmd
[MESURE] Mesures activées
```

Le status MQTT doit ensuite contenir :

```json
"status_mesure": "start",
"campagne_active": true,
"mesure_active": true
```

---

## Résultat observé

```text

root@vmmonitoring:/home/adminmonitor# mosquitto_pub -h vmmonitoring.eryann.lan -p 8883 -u serveur_qai -P 'Mot de passe' --cafile /etc/mosquitto/certs/server.crt -t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" -m '{"commande":"START","mac":"D8:3A:DD:DD:16:44","id_piece":5,"id_campagne":7}'




May 15 18:27:49 qai python[8227]: [MQTT] Message : qai/boitiers/D8-3A-DD-DD-16-44/cmd
May 15 18:27:49 qai python[8227]: [MESURE] Mesures activées
```

---

## Conclusion étape 6

```text
Commandes START bien reçue et observé sur le log.
```

---

## Étape 7 — Observation du status MQTT du boîtier

### Action

Écouter le status MQTT du boîtier.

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

Recevoir un status similaire :

```json
{
  "mac": "D8:3A:DD:DD:16:44",
  "mac_topic": "D8-3A-DD-DD-16-44",
  "hostname": "qai",
  "mqtt_connecte": true,
  "status_mesure": "start",
  "campagne_active": true,
  "mesure_active": true,
  "campagne_id": 6,
  "erreurs_actives": {}
}
```

---

## Résultat observé

```text
^Croot@vmmonitoring:/home/adminmonitormosquitto_sub \ \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasse'
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/+/status" \
-v
qai/boitiers/D8-3A-DD-DD-16-44/status {"timestamp": "2026-05-15T16:33:36.776432+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "start", "campagne_active": true, "mesure_active": true, "campagne_id": 7, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["MESURE_OK"]}

```

---

## Conclusion étape 7

```text
Résultat étape 7 : OK
```

---

## Étape 8 — Observation des mesures MQTT

### Action

Écouter les mesures publiées par le boîtier.

```bash
mosquitto_sub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasseServeur' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-v
```

Il est aussi possible d’écouter toutes les mesures :

```bash
mosquitto_sub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasseServeur' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/mesures/+" \
-v
```

---

### Résultat attendu

Recevoir des messages JSON de mesure similaires :

```json
{
  "timestamp": "2026-05-15T15:17:54.544920+00:00",
  "mac": "D8:3A:DD:DD:16:44",
  "mac_topic": "D8-3A-DD-DD-16-44",
  "campagne_id": 6,
  "co2": 607,
  "tvoc": 419
}
```

Les valeurs attendues :

| Champ | Résultat attendu |
|---|---|
| `mac` | `D8:3A:DD:DD:16:44` |
| `mac_topic` | `D8-3A-DD-DD-16-44` |
| `campagne_id` | identifiant de campagne retenu |
| `co2` | valeur numérique |
| `tvoc` | valeur numérique |
| `timestamp` | date récente |

---

## Résultat observé

```text
idem étape 6
```

---

## Conclusion étape 8

```text
JSON reçu

Etape 8 OK

```

---

## Étape 9 — Vérification de l’enregistrement des mesures dans MariaDB

### Action

Vérifier que les mesures sont insérées dans la table `mesure`.

```sql
SELECT
    m.id_mesure,
    m.timestamp_mesure,
    m.co2,
    m.tvoc,
    m.qualite_air,
    m.id_piece,
    p.nom AS piece,
    p.mac_wifi_boitier,
    c.id_campagne,
    c.nom AS campagne
FROM mesure m
INNER JOIN piece p ON p.id_piece = m.id_piece
INNER JOIN campagne_mesure c ON c.id_campagne = p.id_campagne
WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44'
ORDER BY m.timestamp_mesure DESC
LIMIT 10;
```

---

### Résultat attendu

Des mesures récentes doivent apparaître en base.

| Champ | Résultat attendu |
|---|---|
| `co2` | valeur numérique récente |
| `tvoc` | valeur numérique récente |
| `qualite_air` | valeur calculée |
| `id_piece` | pièce associée au boîtier |
| `mac_wifi_boitier` | `D8:3A:DD:DD:16:44` |
| `id_campagne` | campagne retenue |

---

## Résultat observé

```text
ariaDB [qai_db]> SELECT
    ->     m.id_mesure,
    ->     m.timestamp_mesure,
    ->     m.co2,
    ->     m.tvoc,
    ->     m.qualite_air,
    ->     m.id_piece,
    ->     p.nom AS piece,
    ->     p.mac_wifi_boitier,
    ->     c.id_campagne,
    ->     c.nom AS campagne
    -> FROM mesure m
    -> INNER JOIN piece p ON p.id_piece = m.id_piece
    -> INNER JOIN campagne_mesure c ON c.id_campagne = p.id_campagne
    -> WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44'
    -> ORDER BY m.timestamp_mesure DESC
    -> LIMIT 10;
+-----------+---------------------+-----+------+-------------+----------+-----------------+-------------------+-------------+-----------+
| id_mesure | timestamp_mesure    | co2 | tvoc | qualite_air | id_piece | piece           | mac_wifi_boitier  | id_campagne | campagne  |
+-----------+---------------------+-----+------+-------------+----------+-----------------+-------------------+-------------+-----------+
|      4021 | 2026-05-15 16:36:10 | 531 |  180 | VERT        |        5 | Pièce test T03  | D8:3A:DD:DD:16:44 |           7 | Cpagne 20 |
|      4020 | 2026-05-15 16:36:00 | 531 |  183 | VERT        |        5 | Pièce test T03  | D8:3A:DD:DD:16:44 |           7 | Cpagne 20 |
|      4019 | 2026-05-15 16:35:50 | 546 |  182 | VERT        |        5 | Pièce test T03  | D8:3A:DD:DD:16:44 |           7 | Cpagne 20 |
|      4018 | 2026-05-15 16:35:39 | 533 |  185 | VERT        |        5 | Pièce test T03  | D8:3A:DD:DD:16:44 |           7 | Cpagne 20 |
|      4017 | 2026-05-15 16:35:29 | 528 |  174 | VERT        |        5 | Pièce test T03  | D8:3A:DD:DD:16:44 |           7 | Cpagne 20 |
|      4016 | 2026-05-15 16:35:19 | 539 |  176 | VERT        |        5 | Pièce test T03  | D8:3A:DD:DD:16:44 |           7 | Cpagne 20 |
|      4015 | 2026-05-15 16:35:09 | 532 |  184 | VERT        |        5 | Pièce test T03  | D8:3A:DD:DD:16:44 |           7 | Cpagne 20 |
|      4014 | 2026-05-15 16:34:58 | 541 |  182 | VERT        |        5 | Pièce test T03  | D8:3A:DD:DD:16:44 |           7 | Cpagne 20 |
|      4013 | 2026-05-15 16:34:48 | 535 |  189 | VERT        |        5 | Pièce test T03  | D8:3A:DD:DD:16:44 |           7 | Cpagne 20 |
|      4012 | 2026-05-15 16:34:38 | 532 |  184 | VERT        |        5 | Pièce test T03  | D8:3A:DD:DD:16:44 |           7 | Cpagne 20 |
+-----------+---------------------+-----+------+-------------+----------+-----------------+-------------------+-------------+-----------+
10 rows in set (0,001 sec)
```

---

## Conclusion étape 9

```text
Etape 9 OK
```

---

## Étape 10 — Vérification des LEDs pendant la mesure

### Action

Observer physiquement les LEDs du boîtier et comparer avec le status MQTT.

---

### Résultat attendu

Le code LED doit refléter la qualité d’air ou l’état de mesure.

Exemples attendus selon les mesures et seuils :

| Code LED actif | Signification attendue |
|---|---|
| `AIR_BON` | qualité d’air correcte |
| `AIR_MOYEN` | qualité d’air moyenne |
| `AIR_MAUVAIS` | qualité d’air mauvaise |
| `CAMPAGNE_INACTIVE` | campagne configurée mais mesure non active |
| `NON_APPAIRE` | boîtier non appairé, ne doit pas être actif pendant une campagne lancée |
| erreur active | LED rouge ou code erreur selon la logique du boîtier |

Le test est validé si :

- aucune LED erreur n’est active ;
- le code `NON_APPAIRE` est absent ;
- l’état LED est cohérent avec `codes_led_actifs` dans le status MQTT.

---

## Résultat observé

```text

Je Souffle sur le boitier, les leds évoluent en lien avec le status de MESURE.
Les leds verte, orange et rouge s'allume en fonction du niveau de CO2 mesurée et du seuil configuré.

ge_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["AIR_DEGRADE"]}
May 15 18:41:48 qai python[8227]: CO2=592 ppm | TVOC=1139 ppb
May 15 18:41:48 qai python[8227]: [MESURE] {"timestamp": "2026-05-15T16:41:48.819836+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "campagne_id": 7, "co2": 592, "tvoc": 1139}
May 15 18:41:59 qai python[8227]: CO2=551 ppm | TVOC=639 ppb
May 15 18:41:59 qai python[8227]: [MESURE] {"timestamp": "2026-05-15T16:41:59.069498+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "campagne_id": 7, "co2": 551, "tvoc": 639}
May 15 18:42:09 qai python[8227]: CO2=540 ppm | TVOC=468 ppb
May 15 18:42:09 qai python[8227]: [MESURE] {"timestamp": "2026-05-15T16:42:09.320341+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "campagne_id": 7, "co2": 540, "tvoc": 468}
May 15 18:42:19 qai python[8227]: [STATUS] {"timestamp": "2026-05-15T16:42:19.470721+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "start", "campagne_active": true, "mesure_active": true, "campagne_id": 7, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["MESURE_OK"]}
May 15 18:42:19 qai python[8227]: CO2=532 ppm | TVOC=397 ppb
May 15 18:42:19 qai python[8227]: [MESURE] {"timestamp": "2026-05-15T16:42:19.574685+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "campagne_id": 7, "co2": 532, "tvoc": 397}
May 15 18:42:29 qai python[8227]: CO2=549 ppm | TVOC=343 ppb
May 15 18:42:29 qai python[8227]: [MESURE] {"timestamp": "2026-05-15T16:42:29.824130+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "campagne_id": 7, "co2": 549, "tvoc": 343}
May 15 18:42:40 qai python[8227]: CO2=538 ppm | TVOC=324 ppb
May 15 18:42:40 qai python[8227]: [MESURE] {"timestamp": "2026-05-15T16:42:40.074245+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "campagne_id": 7, "co2": 538, "tvoc": 324}
May 15 18:42:50 qai python[8227]: [STATUS]

```

---

## Conclusion étape 10

```text
Etape 10 validée
```

---

# 6. Validation importante

La validation principale du test repose sur trois contrôles.

## 6.1 Campagne active et boîtier associé

```sql
SELECT
    p.id_piece,
    p.nom AS piece,
    p.mac_wifi_boitier,
    c.id_campagne,
    c.nom AS campagne,
    c.active
FROM piece p
INNER JOIN campagne_mesure c ON c.id_campagne = p.id_campagne
WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
```

## 6.2 Status du boîtier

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

## 6.3 Mesures enregistrées

```sql
SELECT
    m.timestamp_mesure,
    m.co2,
    m.tvoc,
    m.qualite_air,
    p.nom AS piece,
    c.nom AS campagne
FROM mesure m
INNER JOIN piece p ON p.id_piece = m.id_piece
INNER JOIN campagne_mesure c ON c.id_campagne = p.id_campagne
WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44'
ORDER BY m.timestamp_mesure DESC
LIMIT 10;
```

---

# 7. Critères de réussite

Le test est validé si :

- une campagne active existe dans `campagne_mesure` ;
- une pièce est associée à cette campagne ;
- le boîtier est associé à la pièce via `piece.mac_wifi_boitier` ;
- la configuration MQTT est publiée sur le topic `config` du boîtier ;
- la commande `START` est publiée sur le topic `cmd` du boîtier ;
- le boîtier applique la configuration ;
- le boîtier active les mesures ;
- le status MQTT indique `status_mesure = start` ;
- le status MQTT indique `mesure_active = true` ;
- les mesures MQTT sont publiées sur `qai/mesures/<mac>` ;
- les mesures sont enregistrées dans MariaDB ;
- les LEDs sont cohérentes avec l’état de mesure ;
- aucune erreur critique persistante n’apparaît dans les logs.

---

# 8. Critères d’échec

Le test est considéré en échec si :

- aucune campagne active n’existe ;
- aucune pièce n’est associée au boîtier ;
- le boîtier ne reçoit pas la configuration ;
- le boîtier ne reçoit pas la commande `START` ;
- le boîtier reste en `stop` après commande `START` ;
- aucune mesure MQTT n’est publiée ;
- aucune mesure n’est insérée dans MariaDB ;
- une erreur critique persistante apparaît dans les logs ;
- les LEDs indiquent un état incohérent avec le status MQTT.

---

# 9. Résultat du test

| Élément | Résultat |
|---|---|
| Test réalisé par | JMP |
| Date |15/05/2026|
| Résultat global |ok|
| Observations | |

---
