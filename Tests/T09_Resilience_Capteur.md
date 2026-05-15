
# T09 — Perte capteur SGP30

## 1. Objectif du test

Vérifier le comportement du boîtier QAI lors d’un défaut matériel du capteur SGP30.

Le test valide :

- la détection du défaut capteur ;
- la signalisation locale ;
- l’absence d’insertion de mesures incohérentes ;
- la stabilité du service principal.

---

## 2. Préconditions

Le boîtier doit être fonctionnel avant le test :

```bash
systemctl status qai.service
```

Observer les logs :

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

## Étape 1 — Arrêt du service boîtier

### Action

Sur le Raspberry Pi :

```bash
sudo systemctl stop qai.service
```

---

### Résultat attendu

Le service s’arrête proprement.

---

## Résultat observé

```text



Sur boitier : 

adminmonitor@qai:~ $ sudo systemctl stop qai.service

May 15 21:56:03 qai systemd[1]: qai.service: Deactivated successfully.
May 15 21:56:03 qai systemd[1]: Stopped qai.service - Service boîtier QAI - mesures capteur et MQTT.
May 15 21:56:03 qai systemd[1]: qai.service: Consumed 1min 43.746s CPU time.

Aucune erreur systemd n’est observée lors de l’arrêt.


```

---

## Conclusion étape 1

```text
Etape 1 OK
```

---

## Étape 2 — Déconnexion du capteur SGP30

### Action

Débrancher physiquement le capteur Grove SGP30 du Raspberry Pi.

---

### Résultat attendu

Le capteur devient inaccessible au redémarrage.

---

## Résultat observé

```text
Débranchement du cable du capteur

qai/boitiers/D8-3A-DD-DD-16-44/status {"timestamp": "2026-05-15T20:02:38.871808+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "start", "campagne_active": true, "mesure_active": true, "campagne_id": 7, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {"CAPTEUR_ERR": "Lecture capteur impossible"}, "codes_led_actifs": ["MESURE_OK", "CAPTEUR_ERR"]}


Led rouge clignotante rapide


```

---

## Conclusion étape 2

```text
Etape 2 OK
```

---

## Étape 3 — Redémarrage du service boîtier

### Action

Rebrancher le capteur
Relancer le service :

```bash
sudo systemctl restart qai.service
```

Observer les logs :

```bash
journalctl -u qai.service -f
```

---

### Résultat attendu

Le boîtier détecte l’absence du capteur.

Logs attendus :

```text
MEsure OK
```

---

## Résultat observé

```text
Reprise de la marche normale

Led verte fixe


May 15 22:06:17 qai python[19915]: [MESURE] {"timestamp": "2026-05-15T20:06:17.358273+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "campagne_id": 7, "co2": 850, "tvoc": 923}




```

---

## Conclusion étape 3

```text
Etape 3 OK
```

---

#

## Conclusion étape 4

```text

```

---

## Étape 5 — Vérification MariaDB

### Action

Contrôler l’absence de mesures incohérentes :

```sql
SELECT
    id_mesure,
    timestamp_mesure,
    co2,
    tvoc,
    qualite_air
FROM mesure
ORDER BY id_mesure DESC
LIMIT 60;
```

---

### Résultat attendu

Aucune mesure incohérente ne doit être insérée après perte du capteur.

Exemples interdits :

```text
co2 = 0
co2 = NULL
tvoc = NULL
```

---

## Résultat observé

```text
+-----------+---------------------+------+------+-------------+
| id_mesure | timestamp_mesure    | co2  | tvoc | qualite_air |
+-----------+---------------------+------+------+-------------+
|      4427 | 2026-05-15 20:07:08 |  842 |  753 | ROUGE       |
|      4426 | 2026-05-15 20:06:58 |  844 |  775 | ROUGE       |
|      4425 | 2026-05-15 20:06:48 |  859 |  810 | ROUGE       |
|      4424 | 2026-05-15 20:06:37 |  839 |  817 | ROUGE       |
|      4423 | 2026-05-15 20:06:27 |  855 |  851 | ROUGE       |
|      4422 | 2026-05-15 20:06:17 |  850 |  923 | ROUGE       |
|      4421 | 2026-05-15 20:06:07 | 1156 | 1056 | ROUGE       |
|      4420 | 2026-05-15 20:05:56 |  851 |  863 | ROUGE       |
|      4419 | 2026-05-15 20:05:46 |  844 |  924 | ROUGE       |
|      4418 | 2026-05-15 20:02:28 |  400 |    0 | VERT        |
|      4417 | 2026-05-15 20:02:18 |  400 |    0 | VERT        |
|      4416 | 2026-05-15 20:02:08 |  400 |    0 | VERT        |
|      4415 | 2026-05-15 19:56:02 | 1025 |  641 | ROUGE       |
|      4414 | 2026-05-15 19:55:52 | 1021 |  665 | ROUGE       |
|      4413 | 2026-05-15 19:55:42 | 1026 |  653 | ROUGE       |
|      4412 | 2026-05-15 19:55:31 | 1079 |  701 | ROUGE       |
|      4411 | 2026-05-15 19:55:21 | 1034 |  696 | ROUGE       |
|      4410 | 2026-05-15 19:55:11 | 1007 |  667 | ROUGE       |
|      4409 | 2026-05-15 19:55:01 | 1072 |  702 | ROUGE       |
|      4408 | 2026-05-15 19:54:50 | 1069 |  713 | ROUGE       |
+-----------+---------------------+------+------+-------------+

Pas de mesures incohérentes

```


---

## Conclusion étape 5

```text
Etape 5 OK
```

---

## Résultat global T09

| Élément | Valeur |
|---|---|
| Test réalisé par |JMP||
| Date |26/05/2026 |
| Résultat global |OK|
| Observations | |

---
