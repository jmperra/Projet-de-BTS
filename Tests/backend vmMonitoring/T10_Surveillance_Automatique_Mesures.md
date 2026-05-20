# T10 — Surveillance automatique des mesures

## 1. Objectif du test

Vérifier le fonctionnement du service de surveillance automatique des mesures :

```text
qaimonitor-surveillance-mesures.service
```

Ce test valide le comportement de `surveillance_mesures.py` lorsqu’un boîtier associé à une campagne active ne publie plus de mesures.

Le test doit confirmer que le service :

- détecte une absence de mesures ;
- calcule un délai maximal à partir de la fréquence d’échantillonnage ;
- republie la configuration du boîtier ;
- republie une commande `START` ;
- met à jour `date_derniere_relance` ;
- journalise l’action dans `journal_technicien`.

---

## 2. Préconditions

## 2.1 Services serveur

Sur la VM de monitoring, vérifier les services :

```bash
systemctl status mariadb
systemctl status mosquitto
systemctl status qaimonitor-mesures.service
systemctl status qaimonitor-status.service
systemctl status qaimonitor-surveillance-mesures.service
```

Le service de surveillance doit être actif :

```bash
sudo systemctl restart qaimonitor-surveillance-mesures.service
journalctl -u qaimonitor-surveillance-mesures.service -f
```

---

## 2.2 Données du test

| Élément | Valeur |
|---|---|
| MAC Wi-Fi | `D8:3A:DD:DD:16:44` |
| MAC topic | `D8-3A-DD-DD-16-44` |
| Pièce | `5` |
| Campagne | `7` |
| Topic config | `qai/boitiers/D8-3A-DD-DD-16-44/config` |
| Topic commande | `qai/boitiers/D8-3A-DD-DD-16-44/cmd` |
| Topic mesures | `qai/mesures/D8-3A-DD-DD-16-44` |

---

# 3. Procédure de test

---

## Étape 1 — Vérifier la campagne active et le boîtier associé

### Action

Dans MariaDB :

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
    b.date_derniere_relance,
    c.id_campagne,
    c.nom AS campagne,
    c.frequence_echantillonnage,
    c.seuil_bas_co2,
    c.seuil_haut_co2,
    c.active
FROM piece p
INNER JOIN boitier_qai b ON b.mac_wifi = p.mac_wifi_boitier
INNER JOIN campagne_mesure c ON c.id_campagne = p.id_campagne
WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
```

### Résultat attendu

Le boîtier doit être associé à une pièce d’une campagne active.

| Champ | Résultat attendu |
|---|---|
| `mac_wifi_boitier` | `D8:3A:DD:DD:16:44` |
| `active` | `1` |
| `frequence_echantillonnage` | valeur positive |
| `date_derniere_mesure` | date existante ou `NULL` |
| `date_derniere_relance` | date existante ou `NULL` |

## Résultat observé

```text

MariaDB [qai_db]> SELECT
n,
    b.status_mesure,
    b.date_derniere_mesure,
    b.date_derniere_relance,
    c.id_campag    ->     p.id_piece,
    ->     p.nom AS piece,
    ->     p.mac_wifi_boitier,
    ->     b.hostname,
    ->     b.ip,
    ->     b.etat_connexion,

    c.seuil_hau    ->     b.status_mesure,
    ->     b.date_derniere_mesure,
wifi_boitier
INN    ->     b.date_derniere_relance,
    ->     c.id_campagne,
    ->     c.nom AS campagne,
    ->     c.frequence_echantillonnage,
    ->     c.seuil_bas_co2,
    ->     c.seuil_haut_co2,
    ->     c.active
    -> FROM piece p
    -> INNER JOIN boitier_qai b ON b.mac_wifi = p.mac_wifi_boitier
    -> INNER JOIN campagne_mesure c ON c.id_campagne = p.id_campagne
    -> WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
+----------+-----------------+-------------------+----------+---------------+----------------+---------------+----------------------+-----------------------+-------------+-----------+---------------------------+---------------+----------------+--------+
| id_piece | piece           | mac_wifi_boitier  | hostname | ip            | etat_connexion | status_mesure | date_derniere_mesure | date_derniere_relance | id_campagne | campagne  | frequence_echantillonnage | seuil_bas_co2 | seuil_haut_co2 | active |
+----------+-----------------+-------------------+----------+---------------+----------------+---------------+----------------------+-----------------------+-------------+-----------+---------------------------+---------------+----------------+--------+
|        5 | Pièce test T03  | D8:3A:DD:DD:16:44 | qai      | 192.168.70.13 | connecte_mqtt  | stop          | 2026-05-15 20:13:48  | 2026-05-15 19:39:03   |           7 | Cpagne 20 |                        10 |           600 |            800 |      1 |
+----------+-----------------+-------------------+----------+---------------+----------------+---------------+----------------------+-----------------------+-------------+-----------+---------------------------+---------------+----------------+--------+
1 row in set (0,001 sec)


Boitier associé à une piece et campagne active


```

## Conclusion étape 1

```text
Etape 1 OK
```

---

## Étape 2 — Créer une absence de mesures

### Action

Arrêter volontairement les mesures du boîtier avec une commande `STOP`.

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

Observer le status :

```bash
mosquitto_sub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/D8-3A-DD-DD-16-44/status" \
-v
```

### Résultat attendu

Le boîtier passe en arrêt de mesure :

```json
{
  "status_mesure": "stop",
  "campagne_active": true,
  "mesure_active": false,
  "campagne_id": 7
}
```

Remarque : si le service a été durci pour ignorer les boîtiers en `status_mesure = stop`, le test doit être réalisé en simulant une absence de mesure pendant que le boîtier reste considéré comme `start`.

## Résultat observé

```text
May 15 22:16:06 qai python[19915]: [MESURE] Mesures arrêtées
May 15 22:16:06 qai python[19915]: [STATUS] {"timestamp": "2026-05-15T20:16:06.557891+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": true, "mesure_active": false, "campagne_id": 7, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["AIR_MOYEN", "CAMPAGNE_INACTIVE"]}
```

## Conclusion étape 2

```text
Etape 2 OK
```

---

## Étape 3 — Attendre le délai de surveillance

### Action

Lire la fréquence de la campagne :

```sql
SELECT
    id_campagne,
    frequence_echantillonnage
FROM campagne_mesure
WHERE id_campagne = 7;
```

Lire les paramètres de relance dans le `.env` :

```bash
grep -E "QAI_RELANCE|SURVEILLANCE|ECHANTILLONNAGE" /opt/qaimonitor/scripts/config/.env
```

Attendre le délai calculé par le service.

Principe attendu :

```text
délai maximal = frequence_echantillonnage × multiplicateur de relance
```

Exemple :

```text
10 s × 3 = 30 s
```

### Résultat attendu

Après expiration du délai, le service de surveillance détecte que la dernière mesure est trop ancienne.

## Résultat observé

```text
MariaDB [qai_db]> SELECT
    ->     id_campagne,
    ->     frequence_echantillonnage
    -> FROM campagne_mesure
    -> WHERE id_campagne = 7;
+-------------+---------------------------+
| id_campagne | frequence_echantillonnage |
+-------------+---------------------------+
|           7 |                        10 |
+-------------+---------------------------+
1 row in set (0,000 sec)


root@vmmonitoring:/home/adminmonitor# grep -E "QAI_RELANCE|SURVEILLANCE|ECHANTILLONNAGE" /opt/qaimonitor/scripts/config/.env
MQTT_CLIENT_ID_SURVEILLANCE=qaimonitor-surveillance-mesures
QAI_FREQUENCE_ECHANTILLONNAGE_MIN=1
QAI_FREQUENCE_ECHANTILLONNAGE_MAX=86400
# SURVEILLANCE AUTOMATIQUE DES MESURES
QAI_RELANCE_MULTIPLICATEUR_ECHANTILLONNAGE=3
QAI_INTERVALLE_SURVEILLANCE_RELANCE=30


May 15 22:16:06 qai python[19915]: [MESURE] Mesures arrêtées
May 15 22:16:06 qai python[19915]: [STATUS] {"timestamp": "2026-05-15T20:16:06.557891+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": true, "mesure_active": false, "campagne_id": 7, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["AIR_MOYEN", "CAMPAGNE_INACTIVE"]}

MariaDB [qai_db]> SELECT
    ->     id_journal,
'%relance%'
   O    ->     id_technicien,
    ->     id_campagne,
    ->     timestamp_action,
    ->     action,
    ->     detail
    -> FROM journal_technicien
    -> WHERE action LIKE '%relance%'
    ->    OR detail LIKE '%relance%'
    ->    OR detail LIKE '%D8:3A:DD:DD:16:44%'
    -> ORDER BY timestamp_action DESC
    -> LIMIT 10;
+------------+---------------+-------------+---------------------+-----------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
| id_journal | id_technicien | id_campagne | timestamp_action    | action                      | detail                                                                                                                                                                                                                                                                                                                                                                                                    |
+------------+---------------+-------------+---------------------+-----------------------------+-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------+
|       1890 |             1 |           7 | 2026-05-15 19:39:03 | RELANCE_AUTOMATIQUE_MESURES | Relance automatique du boîtier D8:3A:DD:DD:16:44 pour la campagne 7 (Cpagne 20). Pièce : Pièce test T03. Raison : dernière mesure trop ancienne : 2:00:02.054278. Anti-relance : dernière relance ancienne : 0:05:01.054719. Fréquence échantillonnage : 10 s. Seuil bas CO2 : 600 ppm. Seuil haut CO2 : 800 ppm. Multiplicateur : 3. Délai maximal : 30 s. Résultat publication MQTT : succès.           |

Le relance ne se fait pas


Je passe en start le boitier qui était à l'état stop dans la base de Données

UPDATE boitier_qai
SET status_mesure = 'start',
    etat_connexion = 'connecte_mqtt',
    date_derniere_mesure = DATE_SUB(UTC_TIMESTAMP(), INTERVAL 3 MINUTE),
    date_derniere_relance = DATE_SUB(UTC_TIMESTAMP(), INTERVAL 10 MINUTE)
WHERE mac_wifi = 'D8:3A:DD:DD:16:44';

UPDATE campagne_mesure
SET active = 1
WHERE id_campagne = 7;

UPDATE piece
SET mac_wifi_boitier = 'D8:3A:DD:DD:16:44'
WHERE id_piece = 5;


pour que la relance se fasse, il a fallu arreter le service qaimonitor-status
sudo systemctl stop qaimonitor-status.service car il réécrit rapidement status_mesure = stop dès que le boîtier publie son vrai status.

May 15 22:34:11 qai python[19915]: [MQTT] Message : qai/boitiers/D8-3A-DD-DD-16-44/config
May 15 22:34:11 qai python[19915]: [CONFIG] Configuration appliquée
May 15 22:34:11 qai python[19915]: [STATUS] {"timestamp": "2026-05-15T20:34:11.181189+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": true, "mesure_active": false, "campagne_id": 7, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["CAMPAGNE_INACTIVE"]}
May 15 22:34:11 qai python[19915]: [MQTT] Message : qai/boitiers/D8-3A-DD-DD-16-44/cmd
May 15 22:34:11 qai python[19915]: [MESURE] Mesures activées
May 15 22:34:11 qai python[19915]: [STATUS] {"timestamp": "2026-05-15T20:34:11.988937+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "start", "campagne_active": true, "mesure_active": true, "campagne_id": 7, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": []}


select * from journal_technicien;

|       1892 |             1 |           7 | 2026-05-15 22:34:11 | RELANCE_AUTOMATIQUE_MESURES | Relance automatique du boîtier D8:3A:DD:DD:16:44 pour la campagne 7 (Cpagne 20). Pièce : Pièce test T03. Raison : dernière mesure trop ancienne : 2:03:45.979169. Anti-relance : dernière relance ancienne : 2:10:45.979181. Fréquence échantillonnage : 10 s. Seuil bas CO2 : 600 ppm. Seuil haut CO2 : 800 ppm. Multiplicateur : 3. Délai maximal : 30 s. Résultat publication MQTT : succès.     

et la ligne apparait dans le journal technicien de BDD.



```

## Conclusion étape 3

```text
Etape 3 OK
```

---

## Étape 4 — Observer le service de surveillance

### Action

Observer les logs du service :

```bash
journalctl -u qaimonitor-surveillance-mesures.service -f
```

### Résultat attendu

Les logs doivent indiquer une détection d’absence de mesure et une relance.

Exemple attendu :

```text
Relance automatique du boîtier D8:3A:DD:DD:16:44
Configuration publiée
Commande START publiée
```

## Résultat observé

```text
Cf étape 3.OK
```

## Conclusion étape 4

```text

Etape 4 OK
```

---

## Étape 5 — Vérifier la publication CONFIG + START

### Action

Observer le topic de configuration :

```bash
mosquitto_sub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/D8-3A-DD-DD-16-44/config" \
-v
```

Observer le topic de commande :

```bash
mosquitto_sub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-v
```

### Résultat attendu

Le service publie d’abord une configuration, puis une commande `START`.

Payload de configuration attendu :

```json
{
  "mac": "D8:3A:DD:DD:16:44",
  "campagne_id": 7,
  "active": true,
  "frequence_echantillonnage": 10,
  "seuil_bas_co2": 1000,
  "seuil_haut_co2": 1700
}
```

Payload de commande attendu :

```json
{
  "commande": "START",
  "mac": "D8:3A:DD:DD:16:44",
  "id_piece": 5,
  "id_campagne": 7
}
```

## Résultat observé

```text
Cf étape 3.OK
```

## Conclusion étape 5

```text

Etape 4 OK
```


---

## Étape 6 — Vérifier `date_derniere_relance`

### Action

Dans MariaDB :

```sql
SELECT
    mac_wifi,
    date_derniere_mesure,
    date_derniere_relance,
    etat_connexion,
    status_mesure
FROM boitier_qai
WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
```

### Résultat attendu

Le champ `date_derniere_relance` doit être renseigné ou mis à jour avec une date récente.

| Champ | Résultat attendu |
|---|---|
| `mac_wifi` | `D8:3A:DD:DD:16:44` |
| `date_derniere_mesure` | ancienne au moment de la relance, puis récente si les mesures reprennent |
| `date_derniere_relance` | date récente |
| `etat_connexion` | `connecte_mqtt` ou état cohérent |
| `status_mesure` | `start` si la relance a fonctionné |

## Résultat observé

```text
MariaDB [qai_db]> select * from journal_technicien;^C
MariaDB [qai_db]> SELECT
    ->     mac_wifi,
    ->     date_derniere_mesure,
    ->     date_derniere_relance,
    ->     etat_connexion,
    ->     status_mesure
    -> FROM boitier_qai
    -> WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
+-------------------+----------------------+-----------------------+----------------+---------------+
| mac_wifi          | date_derniere_mesure | date_derniere_relance | etat_connexion | status_mesure |
+-------------------+----------------------+-----------------------+----------------+---------------+
| D8:3A:DD:DD:16:44 | 2026-05-15 20:41:16  | 2026-05-15 22:34:11   | connecte_mqtt  | stop          |
+-------------------+----------------------+-----------------------+----------------+---------------+
1 row in set (0,000 sec)


Cohérente avec Etape 3
```

## Conclusion étape 6

```text
Etape 6 OK
```

---

## Étape 7 — Vérifier `journal_technicien`

### Action

Dans MariaDB :

```sql
SELECT *
FROM journal_technicien
ORDER BY date_action DESC
LIMIT 10;
```

Version ciblée :

```sql
SELECT
    id_journal,
    date_action,
    action,
    details,
    id_technicien
FROM journal_technicien
ORDER BY date_action DESC
LIMIT 10;
```

### Résultat attendu

Une entrée récente doit indiquer une relance automatique du boîtier.

Exemple attendu :

```text
Relance automatique boîtier D8:3A:DD:DD:16:44
```

## Résultat observé

```text
Cf etape 3
```

## Conclusion étape 7

```text
Etape 7 OK
```

---

# 4. Validation finale

Le test est validé si :

- une campagne active existe ;
- le boîtier est associé à une pièce ;
- l’absence de mesures est détectée ;
- le service publie une configuration MQTT ;
- le service publie une commande `START` ;
- `date_derniere_relance` est mise à jour ;
- `journal_technicien` contient une trace de relance ;
- les mesures reprennent si le boîtier est disponible ;
- aucune erreur critique persistante n’apparaît dans les logs.

---

# 5. Critères d’échec

Le test est en échec si :

- le service de surveillance ne détecte pas l’absence de mesures ;
- aucune configuration n’est publiée ;
- aucune commande `START` n’est publiée ;
- `date_derniere_relance` n’est pas mise à jour ;
- aucune trace n’apparaît dans `journal_technicien` ;
- le boîtier ne reprend pas les mesures alors qu’il est disponible ;
- le service `qaimonitor-surveillance-mesures.service` plante.

---

# 6. Résultat du test

| Élément | Valeur |
|---|---|
| Test réalisé par |JM|
| Date |26/05/2025|
| Résultat global |OK|
| Observations | |

---
