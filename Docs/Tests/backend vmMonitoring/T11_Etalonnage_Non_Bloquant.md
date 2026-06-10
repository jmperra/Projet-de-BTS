# T11 — Étalonnage non bloquant et reprise après interruption

## 1. Objectif du test

Vérifier le fonctionnement complet de l’étalonnage du boîtier QAI.

Le test doit confirmer que :

- l’étalonnage est lancé via MQTT ;
- le boîtier reste communicant pendant l’étalonnage ;
- le status MQTT continue d’être publié ;
- MariaDB et Node-RED continuent d’être mis à jour ;
- les baselines SGP30 sont sauvegardées ;
- une interruption brutale est détectée correctement ;
- le boîtier redémarre sans blocage après interruption.

---

## 2. Préconditions

## 2.1 Services serveur

Sur la VM :

```bash
systemctl status mosquitto
systemctl status mariadb
systemctl status qaimonitor-status.service
systemctl status qaimonitor-mesures.service
```

## 2.2 Service boîtier

Sur le Raspberry Pi :

```bash
systemctl status qai.service
```

Observer les logs :

```bash
journalctl -u qai.service -f
```

## 2.3 Variables MQTT

Sur la VM :

```bash
set -a
source /opt/qaimonitor/scripts/config/.env
set +a
```

Si nécessaire :

```bash
sudo sed -i 's/\r$//' /opt/qaimonitor/scripts/config/.env
```

---

## 3. Données du test

| Élément | Valeur |
|---|---|
| MAC Wi-Fi | `D8:3A:DD:DD:16:44` |
| MAC topic | `D8-3A-DD-DD-16-44` |
| Topic commande | `qai/boitiers/D8-3A-DD-DD-16-44/cmd` |
| Topic status | `qai/boitiers/D8-3A-DD-DD-16-44/status` |

---

# 4. Procédure de test

---

## Étape 1 — Lancer un étalonnage

### Action

Envoyer une commande d’étalonnage :

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-m '{"commande":"ETALONNAGE","mac":"D8:3A:DD:DD:16:44","duree_s":30}'
```

Adapter le nom réel de la commande si nécessaire :

```text
ETALONNAGE
CALIBRATION
START_ETALONNAGE
```

---

### Résultat attendu

Le boîtier reçoit la commande et démarre l’étalonnage.

Logs attendus :

```text
[MQTT] Message : qai/boitiers/D8-3A-DD-DD-16-44/cmd
[ETALONNAGE] Début 30 seconde(s)
```

---

## Résultat observé

```text
ay 15 22:58:32 qai python[2259]: [MQTT] Message : qai/boitiers/D8-3A-DD-DD-16-44/cmd
May 15 22:58:32 qai python[2259]: [STATUS] {"timestamp": "2026-05-15T20:58:32.643817+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "etalonnage", "campagne_active": false, "mesure_active": false, "campagne_id": null, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "demande", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 30, "temps_restant_etalonnage_hms": "00:00:30", "erreurs_actives": {}, "codes_led_actifs": ["NON_APPAIRE", "ETALONNAGE"]}
May 15 22:58:32 qai python[2259]: [STATUS] {"timestamp": "2026-05-15T20:58:32.645785+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "etalonnage", "campagne_active": false, "mesure_active": false, "campagne_id": null, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "etalonnage_en_cours", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 30, "temps_restant_etalonnage_hms": "00:00:30", "erreurs_actives": {}, "codes_led_actifs": ["NON_APPAIRE", "ETALONNAGE"]}
May 15 22:58:32 qai python[2259]: [ETALONNAGE] Début 30 seconde(s)
```

---

## Conclusion étape 1

```text
Etape 1 ok
```

---

## Étape 2 — Vérifier que l’étalonnage est non bloquant

### Action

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
-t "qai/boitiers/D8-3A-DD-DD-16-44/status" \
-v
```

---

### Résultat attendu

Le boîtier continue de fonctionner pendant l’étalonnage :

- MQTT reste connecté ;
- les status continuent ;
- la progression évolue ;
- le programme ne se bloque pas.

Exemple attendu :

```json
{
  "mqtt_connecte": true,
  "etat_etalonnage_detail": "en_cours",
  "progression_etalonnage": 25,
  "temps_restant_etalonnage_s": 180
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
-t "qai/boitiers/D8-3A-DD-DD-16-44/status" \
-v
qai/boitiers/D8-3A-DD-DD-16-44/status {"timestamp": "2026-05-15T21:00:14.587566+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "etalonnage", "campagne_active": false, "mesure_active": false, "campagne_id": null, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "etalonnage_en_cours", "progression_etalonnage": 30, "temps_restant_etalonnage_s": 21, "temps_restant_etalonnage_hms": "00:00:21", "erreurs_actives": {}, "codes_led_actifs": ["ETALONNAGE"]}
qai/boitiers/D8-3A-DD-DD-16-44/status {"timestamp": "2026-05-15T21:00:15.714225+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "etalonnage", "campagne_active": false, "mesure_active": false, "campagne_id": null, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "etalonnage_en_cours", "progression_etalonnage": 33, "temps_restant_etalonnage_s": 20, "temps_restant_etalonnage_hms": "00:00:20", "erreurs_actives": {}, "codes_led_actifs": ["ETALONNAGE"]}
qai/boitiers/D8-3A-DD-DD-16-44/status {"timestamp": "2026-05-15T21:00:16.840822+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "etalonnage", "campagne_active": false, "mesure_active": false, "campagne_id": null, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "etalonnage_en_cours", "progression_etalonnage": 36, "temps_restant_etalonnage_s": 19, "te

La commande étalonnage ne bloque pas les logs

```

---

## Conclusion étape 2

```text
Etape 2 OK
```

---

## Étape 3 — Vérifier la mise à jour MariaDB

### Action

Dans MariaDB :

```sql
SELECT
    mac_wifi,
    status_mesure,
    etat_etalonnage,
    progression_etalonnage,
    temps_restant_etalonnage_s,
    baseline_eco2,
    baseline_tvoc,
    date_dernier_contact
FROM boitier_qai
WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
```

---

### Résultat attendu

Les informations d’étalonnage sont mises à jour.

| Champ | Résultat attendu |
|---|---|
| `etat_etalonnage` | état actif |
| `progression_etalonnage` | progression évolutive |
| `temps_restant_etalonnage_s` | temps restant cohérent |
| `date_dernier_contact` | date récente |

---

## Résultat observé

```text
MariaDB [qai_db]> SELECT
    ->     mac_wifi,
ps_restant_etalo    ->     status_mesure,
    ->     etat_etalonnage,
    ->     progression_etalonnage,
    ->     temps_restant_etalonnage_s,
    ->     baseline_eco2,
    ->     baseline_tvoc,
    ->     date_dernier_contact
    -> FROM boitier_qai
    -> WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
+-------------------+---------------+--------------------+------------------------+----------------------------+---------------+---------------+----------------------+
| mac_wifi          | status_mesure | etat_etalonnage    | progression_etalonnage | temps_restant_etalonnage_s | baseline_eco2 | baseline_tvoc | date_dernier_contact |
+-------------------+---------------+--------------------+------------------------+----------------------------+---------------+---------------+----------------------+
| D8:3A:DD:DD:16:44 | stop          | etalonnage_termine |                    100 |                          0 |         40097 |         40076 | 2026-05-15 21:00:56  |
+-------------------+---------------+--------------------+------------------------+----------------------------+---------------+---------------+----------------------+
```

---

## Conclusion étape 3

```text
Etape 3 ok
```

---


## Résultat observé

```text

```

---

## Conclusion étape 4

```text

```

---

## Étape 5 — Vérifier la fin normale de l’étalonnage

### Action

Attendre la fin du cycle puis vérifier :

```bash
journalctl -u qai.service -f
```

Puis :

```sql
SELECT
    mac_wifi,
    etat_etalonnage,
    progression_etalonnage,
    temps_restant_etalonnage_s,
    baseline_eco2,
    baseline_tvoc
FROM boitier_qai
WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
```

---

### Résultat attendu

En fin d’étalonnage :

| Champ | Résultat attendu |
|---|---|
| `etat_etalonnage` | `aucun`, `termine` ou équivalent |
| `progression_etalonnage` | `100` ou `0` |
| `temps_restant_etalonnage_s` | `0` |
| `baseline_eco2` | baseline sauvegardée |
| `baseline_tvoc` | baseline sauvegardée |

Le boîtier doit rester fonctionnel.

---

## Résultat observé

```text
May 15 23:00:34 qai python[2259]: [STATUS] {"timestamp": "2026-05-15T21:00:34.866389+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "etalonnage", "campagne_active": false, "mesure_active": false, "campagne_id": null, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "etalonnage_en_cours", "progression_etalonnage": 96, "temps_restant_etalonnage_s": 1, "temps_restant_etalonnage_hms": "00:00:01", "erreurs_actives": {}, "codes_led_actifs": ["ETALONNAGE"]}
May 15 23:00:34 qai python[2259]: [2026-05-15 23:00:34] T+00:00:29 | progression=96% | reste=1s | lecture=True | CO2=859 ppm | TVOC=700 ppb | baseline_eCO2=40097 | baseline_TVOC=40076
May 15 23:00:35 qai python[2259]: ================================================================================
May 15 23:00:35 qai python[2259]: Sauvegarde finale de la baseline
May 15 23:00:35 qai python[2259]: ================================================================================


FROM boitier_qai
WHERE mac_wifi = 'D8    ->     mac_wifi,
:3A:DD:DD:16:44'    ->     etat_etalonnage,
    ->     progression_etalonnage,
    ->     temps_restant_etalonnage_s,
    ->     baseline_eco2,
    ->     baseline_tvoc
    -> FROM boitier_qai
    -> WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
+-------------------+--------------------+------------------------+----------------------------+---------------+---------------+
| mac_wifi          | etat_etalonnage    | progression_etalonnage | temps_restant_etalonnage_s | baseline_eco2 | baseline_tvoc |
+-------------------+--------------------+------------------------+----------------------------+---------------+---------------+
| D8:3A:DD:DD:16:44 | etalonnage_termine |                    100 |                          0 |         40097 |         40076 |
+-------------------+--------------------+------------------------+----------------------------+---------------+---------------+


```

---

## Conclusion étape 5

```text
Etape 5 ok
```

---

# 5. Test interruption pendant étalonnage

---

## Étape 6 — Relancer un étalonnage

### Action

Relancer une nouvelle procédure d’étalonnage.

---

### Résultat attendu

Le boîtier repasse en état d’étalonnage actif.

---

## Résultat observé

```text
une relance d'un deuxième étalonnage ne perturbe pas le premier étalonnage lancé.
```

---

## Conclusion étape 6

```text
Etape 6 OK
```

---

## Étape 7 — Redémarrage brutal du boîtier

### Action

Pendant l’étalonnage :

```bash
sudo reboot -f
```

ou coupure électrique contrôlée.

---

### Résultat attendu

Le Raspberry Pi redémarre brutalement avant la fin du cycle.

---

## Résultat observé

```text
[sudo] password for adminmonitor:
Sorry, try again.
[sudo] password for adminmonitor:
root@qai:/home/adminmonitor# journalctl -u qai.service -f
May 15 23:05:22 qai python[987]: [SGP30] Baseline appliquée au capteur
May 15 23:05:22 qai python[987]: [MQTT] Initialisé
May 15 23:05:22 qai python[987]: [ETALONNAGE] Interruption détectée
May 15 23:05:22 qai python[987]: [ERREUR] ETALONNAGE_ERR : Etalonnage interrompu
May 15 23:05:22 qai python[987]: [ERREUR] MQTT_ERR : Client MQTT non connecté
May 15 23:05:23 qai python[987]: [INFO] Erreur résolue : MQTT_ERR
May 15 23:05:23 qai python[987]: [MQTT] Connecté
May 15 23:05:23 qai python[987]: [ANNONCE] {"timestamp": "2026-05-15T21:05:23.036049+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "etat": "stop", "status_mesure": "stop", "etat_etalonnage": "etalonnage_interrompu", "etat_connexion": "connecte_mqtt", "qualite_signal_wifi": 100}
May 15 23:05:23 qai python[987]: [STATUS] {"timestamp": "2026-05-15T21:05:23.036942+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": false, "mesure_active": false, "campagne_id": null, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "etalonnage_interrompu", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {"ETALONNAGE_ERR": "Etalonnage interrompu"}, "codes_led_actifs": ["ETALONNAGE_ERR"]}
May 15 23:05:23 qai python[987]: [STATUS] {"timestamp": "2026-05-15T21:05:23.242476+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": false, "mesure_active": false, "campagne_id": null, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "etalonnage_interrompu", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {"ETALONNAGE_ERR": "Etalonnage interrompu"}, "codes_led_actifs": ["ETALONNAGE_ERR"]}
May 15 23:07:42 qai python[987]: [STATUS] {"timestamp": "2026-05-15T21:07:42.886

Le boîtier détecte bien qu’un étalonnage a été interrompu par un redémarrage.
Le programme ne reste pas bloqué, MQTT se reconnecte automatiquement, l’annonce et le status sont republiés.



```

---

## Conclusion étape 7

```text
Etape 7 OK
```

---


---

---

## Étape 8 — Vérifier `etat_etalonnage.json`

### Action

Afficher le fichier :

```bash
cat /opt/qai/scripts/config/etat_etalonnage.json
```

Adapter le chemin réel si nécessaire.

---

### Résultat attendu

Le fichier doit refléter une interruption ou un état réinitialisé cohérent.

Exemples acceptés :

```json
{
  "etat": "interrompu"
}
```

Le boîtier ne doit pas rester bloqué en faux étalonnage actif.

---

## Résultat observé

```text
adminmonitor@qai:~ $ cat /opt/qai/scripts/config/etat_etalonnage.json
{
    "en_cours": false,
    "date_debut": "2026-05-15T23:06:26",
    "date_fin": "2026-05-15T23:05:22",
    "duree_s": 30,
    "resultat": "interrompu"
}


si je relance l'étalonnage, ça repars.

adminmonitor@qai:~ $ cat /opt/qai/scripts/config/etat_etalonnage.json
{
    "en_cours": false,
    "date_debut": "2026-05-15T23:06:26",
    "date_fin": "2026-05-15T23:05:22",
    "duree_s": 30,
    "resultat": "interrompu"
}

}adminmonitor@qai:~ $ cat /opt/qai/scripts/config/etat_etalonnage.json
{
    "en_cours": false,
    "date_debut": "2026-05-15T23:10:14",
    "date_fin": "2026-05-15T23:10:44",
    "duree_s": 30,
    "resultat": "succes"


```

---

## Conclusion étape 9

```text
Etape 9 OK
```

---

## Étape 10 — Vérifier le status MQTT après reboot

### Action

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

---

### Résultat attendu

Le status MQTT reste cohérent après interruption.

Exemples acceptés :

```json
{
  "mqtt_connecte": true,
  "etat_etalonnage_detail": "interrompu"
}
```



---

## Résultat observé

```text
qai/boitiers/D8-3A-DD-DD-16-44/status {"timestamp": "2026-05-15T21:08:13.673275+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": false, "mesure_active": false, "campagne_id": null, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "etalonnage_interrompu", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {"ETALONNAGE_ERR": "Etalonnage interrompu"}, "codes_led_actifs": ["ETALONNAGE_ERR", "NON_APPAIRE"]}
```

---

## Conclusion étape 10

```text
Etape 10 OK
```

---

# 6. Validation finale

Le test est validé si :

- l’étalonnage démarre correctement ;
- le boîtier reste communicant pendant l’étalonnage ;
- MQTT continue ;
- MariaDB continue d’être mise à jour ;
- Node-RED affiche la progression ;
- les baselines sont sauvegardées ;
- une interruption brutale est détectée ;
- le redémarrage ne bloque pas le programme ;
- le status MQTT reste cohérent après reboot.

---

# 7. Critères d’échec

Le test est en échec si :

- le boîtier ne reçoit pas la commande ;
- MQTT cesse complètement ;
- le service reste bloqué ;
- l’étalonnage reste figé après reboot ;
- les baselines ne sont pas sauvegardées ;
- `etat_etalonnage.json` devient incohérent ;
- le status MQTT devient faux ou invalide.

---

# 8. Résultat du test

| Élément | Valeur |
|---|---|
| Test réalisé par |JMP |
| Date |15/05/2026|
| Résultat global |ok|
| Observations | |

---
