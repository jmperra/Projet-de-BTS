# T07 — Calcul qualité d’air

## 1. Objectif

Vérifier que le service de réception des mesures calcule correctement la qualité d’air à partir du CO2 et des seuils de la campagne.

Règle métier testée :

| CO2 | Seuil bas | Seuil haut | Qualité attendue |
|---:|---:|---:|---|
| `800` | `1000` | `1700` | `VERT` |
| `1200` | `1000` | `1700` | `ORANGE` |
| `1800` | `1000` | `1700` | `ROUGE` |

Le test consiste à publier trois mesures MQTT contrôlées, puis à vérifier la valeur `qualite_air` insérée dans MariaDB.

---

## 2. Prérequis

Les services suivants doivent être actifs sur la VM de monitoring :

```bash
systemctl status mosquitto
systemctl status mariadb
systemctl status qaimonitor-mesures.service
```

Les variables MQTT doivent être chargées :

```bash
set -a
source /opt/qaimonitor/scripts/config/.env
set +a
```

Si le fichier `.env` provoque des erreurs `$'\r'`, convertir le fichier au format Linux :

```bash
sudo sed -i 's/\r$//' /opt/qaimonitor/scripts/config/.env
```

---

## 3. Données du test

| Élément | Valeur |
|---|---|
| MAC Wi-Fi | `D8:3A:DD:DD:16:44` |
| MAC topic | `D8-3A-DD-DD-16-44` |
| Topic mesures | `qai/mesures/D8-3A-DD-DD-16-44` |
| Campagne | `7` |
| Pièce | `5` |
| Seuil bas CO2 | `1000` |
| Seuil haut CO2 | `1700` |

Vérifier que la campagne utilisée possède bien les seuils attendus :

```sql
SELECT
    id_campagne,
    nom,
    seuil_bas_co2,
    seuil_haut_co2,
    active
FROM campagne_mesure
WHERE id_campagne = 7;
```

Résultat attendu :

```text
seuil_bas_co2 = 600
seuil_haut_co2 = 800
```

Si nécessaire, adapter temporairement les seuils pour le test :

```sql
UPDATE campagne_mesure
SET seuil_bas_co2 = 1000,
    seuil_haut_co2 = 1700
WHERE id_campagne = 7;
```

---

## 4. Point de référence avant injection

Relever le dernier identifiant de mesure avant les tests :

```sql
SELECT
    MAX(id_mesure) AS dernier_id_avant_test
FROM mesure;
```

Conserver la valeur obtenue pour comparer après injection.

---
valeur relevée

MariaDB [qai_db]> SELECT
    ->     MAX(id_mesure) AS dernier_id_avant_test
    -> FROM mesure;
+-----------------------+
| dernier_id_avant_test |
+-----------------------+
|                  4319 |
+-----------------------+
1 row in set (0,000 sec)



## 5. Injection des trois mesures de test

### 5.1 Mesure attendue VERT

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T18:10:00+00:00","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44","campagne_id":7,"co2":200,"tvoc":200}'
```

Résultat attendu :

```text
qualite_air = ROUGE
```

### 5.2 Mesure attendue ORANGE

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T18:11:00+00:00","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44","campagne_id":7,"co2":650,"tvoc":200}'
```

Résultat attendu :

```text
qualite_air = ORANGE
```

### 5.3 Mesure attendue ROUGE

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T18:12:00+00:00","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44","campagne_id":7,"co2":800,"tvoc":200}'
```

Résultat attendu :

```text
qualite_air = ROUGE
```

---

## 6. Vérification MariaDB

Afficher les dernières mesures insérées pour le boîtier :

```sql
SELECT
    m.id_mesure,
    m.timestamp_mesure,
    m.co2 AS valeur_co2,
    m.tvoc,
    m.qualite_air,
    p.id_piece,
    p.nom AS piece,
    c.id_campagne,
    c.nom AS campagne,
    c.seuil_bas_co2,
    c.seuil_haut_co2
FROM mesure m
INNER JOIN piece p ON p.id_piece = m.id_piece
INNER JOIN campagne_mesure c ON c.id_campagne = p.id_campagne
WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44'
ORDER BY m.id_mesure DESC
LIMIT 20;
```

Version simplifiée demandée pour la validation :

```sql
SELECT
    co2 AS valeur_co2,
    qualite_air
FROM mesure
ORDER BY timestamp_mesure DESC
LIMIT 20;
```

---

## 7. Résultat attendu

Les trois mesures injectées doivent apparaître avec les classifications suivantes :

| valeur_co2 | qualite_air attendue |
|---:|---|
| `150` | `VERT` |
| `650` | `ORANGE` |
| `800` | `ROUGE` |

Le test est validé si les valeurs insérées correspondent exactement à cette classification.

---


## 8. Critères de réussite

Le test est validé si :

- la mesure `co2 = 800` est enregistrée avec `qualite_air = VERT` ;
- la mesure `co2 = 1200` est enregistrée avec `qualite_air = ORANGE` ;
- la mesure `co2 = 1800` est enregistrée avec `qualite_air = ROUGE` ;
- les seuils utilisés sont bien ceux de la campagne ;
- le service `qaimonitor-mesures.service` ne génère pas d’erreur critique.

---

## 9. Critères d’échec

Le test est en échec si :

- une mesure valide n’est pas insérée ;
- une qualité d’air ne correspond pas aux seuils ;
- les seuils utilisés ne sont pas ceux de la campagne ;
- le service de réception des mesures plante ;
- MariaDB contient une classification incohérente.

---

## Réalisation



MariaDB [qai_db]> SELECT     id_mesure,     timestamp_mesure,     co2,     tvoc,     qualite_air FROM mesure ORDER BY
id_mesure DESC LIMIT 20;
+-----------+---------------------+-----+------+-------------+
| id_mesure | timestamp_mesure    | co2 | tvoc | qualite_air |
+-----------+---------------------+-----+------+-------------+
|      4322 | 2026-05-15 18:10:00 | 150 |  200 | VERT        |
|      4321 | 2026-05-15 18:10:00 | 650 |  200 | ORANGE      |
|      4320 | 2026-05-15 18:10:00 | 800 |  200 | ROUGE 







## 10. Résultat du test

| Élément | Valeur |
|---|---|
| Test réalisé par |JMP |
| Date |15/05/2026|
| Résultat global |OK|
| Observations | |

---
