# T06 — Validation des mesures CO2 / TVOC

## 1. Objectif

Vérifier que le service `qaimonitor-mesures.service` n’insère dans MariaDB que des mesures MQTT valides.

Les contrôles portent sur :

- les bornes CO2 ;
- les bornes TVOC ;
- les champs obligatoires ;
- le format JSON ;
- la taille du payload ;
- la cohérence générale du message MQTT.

---

## 2. Prérequis

Services actifs :

```bash
systemctl status mosquitto
systemctl status mariadb
systemctl status qaimonitor-mesures.service
```

Chargement des variables MQTT :

```bash
set -a
source /opt/qaimonitor/scripts/config/.env
set +a
```

---

## 3. Point de référence avant tests

Relever le dernier identifiant de mesure avant les injections :

```sql
SELECT
    MAX(id_mesure) AS dernier_id_avant_test
FROM mesure;
```

---

## 4. Tests

## 4.1 Mesure valide

### Action

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T18:00:00+00:00","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44","campagne_id":7,"co2":650,"tvoc":220}'
```

### Résultat attendu

Enregistrement ajouté

### Réalisation


MariaDB [qai_db]> SELECT     MAX(id_mesure) AS dernier_id_avant_test FROM mesure;
+-----------------------+
| dernier_id_avant_test |
+-----------------------+
|                  4317 |
+-----------------------+
1 row in set (0,000 sec)

root@qai:/opt/qai# mosquitto_pub -h "$MQTT_BROKER" -p "$MQTT_PORT" -u "$MQTT_USER" -P "$MQTT_PASSWORD" --cafile "$MQTT_CERT" -t "qai/mesures/D8-3A-DD-DD-16-44" -m '{"timestamp":"2026-05-15T18:00:00+00:00","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44","campagne_id":7,"co2":650,"tvoc":220}'



MariaDB [qai_db]> SELECT     MAX(id_mesure) AS dernier_id_avant_test FROM mesure;
+-----------------------+
| dernier_id_avant_test |
+-----------------------+
|                  4318 |
+-----------------------+
1 row in set (0,000 sec)

Enregistrement ajouté

### Conclusion

Etape 4.1 OK

---

## 4.2 CO2 trop bas

### Action

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T18:01:00+00:00","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44","campagne_id":7,"co2":-10,"tvoc":220}'
```

### Résultat attendu

Message rejeté, aucune insertion.

---

### Réalisation

root@qai:/opt/qai# mosquitto_pub -h "$MQTT_BROKER" -p "$MQTT_PORT" -u "$MQTT_USER" -P "$MQTT_PASSWORD" --cafile "$MQTT_CERT" -t "qai/mesures/D8-3A-DD-DD-16-44" -m '{"timestamp":"2026-05-15T18:01:00+00:00","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44","campagne_id":7,"co2":-10,"tvoc":220}'


MariaDB [qai_db]> SELECT     MAX(id_mesure) AS dernier_id_avant_test FROM mesure;
+-----------------------+
| dernier_id_avant_test |
+-----------------------+
|                  4318 |
+-----------------------+
1 row in set (0,000 sec)

pas d'enregistrement ajouté


### Conclusion

Etape 4.2 validé


## 4.3 CO2 trop haut

### Action

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T18:02:00+00:00","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44","campagne_id":7,"co2":999999,"tvoc":220}'
```

### Résultat attendu

Message rejeté, aucune insertion.

---



### Réalisation

root@qai:/opt/qai# mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T18:02:00+00:00","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44","campagne_id":7,"co2":999999,"tvoc":220}'
root@qai:/opt/qai#

MariaDB [qai_db]> SELECT     MAX(id_mesure) AS dernier_id_avant_test FROM mesure;
+-----------------------+
| dernier_id_avant_test |
+-----------------------+
|                  4318 |
+-----------------------+
1 row in set (0,000 sec)

pas d'enregistrement ajouté


### Conclusion

Etape 4.3 validé

## 4.4 TVOC invalide

### Action

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T18:03:00+00:00","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44","campagne_id":7,"co2":650,"tvoc":-500}'
```

### Résultat attendu

Message rejeté, aucune insertion.

---

### Réalisation


root@qai:/opt/qai# mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T18:03:00+00:00","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44","campagne_id":7,"co2":650,"tvoc":-500}'
root@qai:/opt/qai#

MariaDB [qai_db]> SELECT     MAX(id_mesure) AS dernier_id_avant_test FROM mesure;
+-----------------------+
| dernier_id_avant_test |
+-----------------------+
|                  4318 |
+-----------------------+
1 row in set (0,000 sec)

pas d'enregistrement ajouté


### Conclusion

Etape 4.4 validé


## 4.5 Champ manquant

### Action

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T18:04:00+00:00","mac":"D8:3A:DD:DD:16:44","campagne_id":7,"co2":650}'
```

### Résultat attendu

Message rejeté.

---

### Réalisation

root@qai:/opt/qai# mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T18:04:00+00:00","mac":"D8:3A:DD:DD:16:44","campagne_id":7,"co2":650}'
root@qai:/opt/qai#


MariaDB [qai_db]> SELECT     MAX(id_mesure) AS dernier_id_avant_test FROM mesure;
+-----------------------+
| dernier_id_avant_test |
+-----------------------+
|                  4318 |
+-----------------------+
1 row in set (0,000 sec)

pas d'enregistrement ajouté


### Conclusion

Etape 4.5 validé



## 4.6 JSON invalide

### Action

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T18:05:00+00:00","mac":"D8:3A:DD:DD:16:44",INVALID_JSON}'
```

### Résultat attendu

Message ignoré.

---

### Réalisation
root@qai:/opt/qai# mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T18:05:00+00:00","mac":"D8:3A:DD:DD:16:44",INVALID_JSON}'



MariaDB [qai_db]> SELECT     MAX(id_mesure) AS dernier_id_avant_test FROM mesure;
+-----------------------+
| dernier_id_avant_test |
+-----------------------+
|                  4318 |
+-----------------------+
1 row in set (0,000 sec)

pas d'enregistrement ajouté


### Conclusion

Etape 4.6 validé



## 4.7 Payload trop gros

### Action

```bash
python3 -c 'print("{\"data\":\"" + "A"*20000 + "\"}")' > payload.txt

mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-f payload.txt
```

### Résultat attendu

Payload rejeté ou ignoré.

---

### Réalisation
root@qai:/opt/qai# python3 -c 'print("{\"data\":\"" + "A"*20000 + "\"}")' > payload.txt

mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-f payload.txt
root@qai:/opt/qai#



MariaDB [qai_db]> SELECT     MAX(id_mesure) AS dernier_id_avant_test FROM mesure;
+-----------------------+
| dernier_id_avant_test |
+-----------------------+
|                  4318 |
+-----------------------+
1 row in set (0,000 sec)

pas d'enregistrement ajouté


### Conclusion

Etape 4.7 validé






## 6. Critères de réussite

Le test est validé si :

- seule la mesure valide est insérée ;
- les payloads invalides sont rejetés ;
- aucun crash n’apparaît dans les logs ;
- le service MQTT reste actif ;
- MariaDB ne contient aucune valeur aberrante injectée.

---

## 7. Résultat global

| Élément | Valeur |
|---|---|
| Test réalisé par |JMP |
| Date | |
| Résultat global |OK |
| Observations | |
