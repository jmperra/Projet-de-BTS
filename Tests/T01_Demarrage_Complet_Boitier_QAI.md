# Procédure de test d’intégration global
## T01 — Démarrage complet du boîtier QAI

---

# 1. Objectif du test

Vérifier qu’un boîtier QAI démarre correctement et réalise l’ensemble des opérations suivantes :

- initialisation matérielle ;
- connexion réseau ;
- connexion MQTT TLS ;
- annonce automatique vers le serveur ;
- publication du status ;
- mise à jour de la base MariaDB ;
- affichage cohérent des LEDs.

Ce test valide le bon fonctionnement global de la chaîne :

```text
Boîtier QAI → MQTT → Services Python → MariaDB
```

---

# 2. Préconditions

## 2.1 Infrastructure serveur

La VM de monitoring doit être démarrée avec :

| Service | État attendu |
|---|---|
| MariaDB | actif |
| Mosquitto | actif |
| Node-RED | actif |
| reception_annonce_boitier.py | actif |
| reception_status_boitier.py | actif |

---

## 2.2 Boîtier QAI

Le Raspberry Pi doit disposer :

- du capteur Grove SGP30 connecté ;
- des LEDs connectées ;
- d’un accès réseau Wi-Fi ;
- des certificats MQTT TLS installés ;
- du fichier `.env` correctement configuré.

---

# 3. Matériel nécessaire

| Matériel | Quantité |
|---|---|
| Raspberry Pi QAI | 1 |
| Capteur SGP30 | 1 |
| LEDs d’état | 1 ensemble |
| VM Debian monitoring | 1 |
| Réseau Wi-Fi | 1 |

---

# 4. Procédure de test

---

## Étape 1 — Démarrage du service du boîtier

### Action

Démarrer le service principal du boîtier QAI.

### Commande

```bash
sudo systemctl restart qai.service
```

ou manuellement :

```bash
cd /opt/qai/scripts
python3 main.py
```

---

### Résultat attendu

Le programme :

- charge la configuration ;
- initialise le réseau ;
- initialise le capteur SGP30 ;
- initialise les LEDs ;
- initialise MQTT TLS ;
- démarre les threads/services internes.

---

## Étape 2 — Vérification des logs locaux

### Action

Observer les logs du boîtier.

### Commande

```bash
journalctl -u qai.service -f
```

ou :

```bash
python3 main.py
```

---

### Résultat attendu

Présence de messages similaires :

```text
Initialisation MQTT OK
Connexion réseau OK
Capteur SGP30 détecté
Annonce du boîtier envoyée
Publication status MQTT
```

Aucune exception critique ne doit apparaître.

---

Résultats obtenus :

Le T01 est globalement réussi côté boîtier.

À reporter dans le fichier de test :

## Résultat observé

Le service `qai.service` démarre correctement.

Le capteur SGP30 est initialisé et une baseline est appliquée :

```text
Initialisation capteur...
[SGP30] Baseline appliquée au capteur
```
Le client MQTT rencontre une déconnexion initiale temporaire :

[ERREUR] MQTT_ERR : Déconnexion MQTT : Unspecified error
[ERREUR] MQTT_ERR : Client MQTT non connecté

Cette erreur est ensuite résolue automatiquement après environ 5 secondes :

[INFO] Erreur résolue : MQTT_ERR
[MQTT] Connecté

Le boîtier publie ensuite correctement son annonce :

[ANNONCE] mac=D8:3A:DD:DD:16:44 hostname=qai ip=192.168.70.13 etat_connexion=connecte_mqtt

Le boîtier publie également son status :

[STATUS] mqtt_connecte=true status_mesure=stop campagne_active=false mesure_active=false

Le code LED actif est :

codes_led_actifs=["NON_APPAIRE"]

Ce comportement est cohérent : le boîtier est bien démarré, connecté au MQTT, mais il n’est pas encore appairé à une campagne.


## Conclusion

| Point vérifié | Résultat |
|---|---|
| Initialisation capteur | OK |
| Application baseline | OK |
| Initialisation MQTT | OK |
| Reconnexion MQTT automatique | OK |
| Publication annonce | OK |
| Publication status | OK |
| État mesure initial | OK — `stop` |
| Campagne active | OK — `false` |
| LED active | OK — `NON_APPAIRE` |


Remarque à noter : une erreur MQTT temporaire apparaît au démarrage, mais elle est automatiquement résolue. Ce n’es

Etape 2 OK






## Étape 3 — Vérification de l’annonce MQTT

### Action

Observer les publications MQTT sur la VM.

### Commande

```bash
mosquitto_sub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasseServeur' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/annonce" \
-v
```

---

### Résultat attendu

Réception d’un message JSON similaire :

```json
{
    "mac_wifi": "AA:BB:CC:DD:EE:FF",
    "hostname": "qai-bureau",
    "ip": "192.168.1.25",
    "version": "1.0",
    "timestamp": "2026-05-15T14:00:00Z"
}
```

---

## Résultat observé

root@vmmonitoring:/home/adminmonitor# mosquitto_sub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasseServeur' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/annonce" \
-v
qai/boitiers/annonce {"timestamp": "2026-05-15T14:12:50.070139+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "etat": "stop", "status_mesure": "stop", "etat_etalonnage": "aucun", "etat_connexion": "connecte_mqtt", "qualite_signal_wifi": 100}

L'annonce est bien reçue sur le topic qai/boitiers/annonce et le message contien les informations attendues.


Etape 3 OK







## Étape 4 — Vérification du status MQTT

### Action

Observer les messages status du boîtier.

### Commande

```bash
mosquitto_sub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotdePasse' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/+/status" \
-v
```

---

### Résultat attendu

Réception d’un status similaire :

```json
{
    "mac_wifi": "AA:BB:CC:DD:EE:FF",
    "etat_connexion": "connecte",
    "status_mesure": "stop",
    "erreurs": [],
    "timestamp": "2026-05-15T14:00:05Z"
}
```

## Résultat observé

root@vmmonitoring:/home/adminmonitor# mosquitto_sub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u serveur_qai \
-P 'MotDePasseServeur' \
--cafile /etc/mosquitto/certs/server.crt \
-t "qai/boitiers/+/status" \
-v
qai/boitiers/D8-3A-DD-DD-16-44/status {"timestamp": "2026-05-15T14:16:55.351492+00:00", "mac": "D8:3A:DD:DD:16:44", "mac_topic": "D8-3A-DD-DD-16-44", "hostname": "qai", "ip": "192.168.70.13", "mqtt_connecte": true, "status_mesure": "stop", "campagne_active": false, "mesure_active": false, "campagne_id": null, "baseline_eco2": 40097, "baseline_tvoc": 40076, "etat_etalonnage_detail": "aucun", "progression_etalonnage": 0, "temps_restant_etalonnage_s": 0, "temps_restant_etalonnage_hms": "00:00:00", "erreurs_actives": {}, "codes_led_actifs": ["NON_APPAIRE"]}


Le boîtier publie bien son status sur le topic : qai/boitiers/D8-3A-DD-DD-16-44/status

Le status MQTT est cohérent :
| Champ                  | Résultat      |
| ---------------------- | ------------- |
| Topic avec MAC         | OK            |
| MQTT connecté          | OK            |
| Boîtier identifié      | OK            |
| Mesure arrêtée         | OK            |
| Aucune campagne active | OK            |
| Aucune erreur active   | OK            |
| Code LED               | `NON_APPAIRE` |



Résultat étape 4 : OK






---

## Étape 5 — Vérification MariaDB

### Action

Vérifier l’enregistrement du boîtier dans la base.

### Commande SQL

```sql
SELECT
    mac_wifi,
    hostname,
    ip,
    etat_connexion,
    status_mesure,
    date_dernier_contact
FROM boitier_qai;
```

---

### Résultat attendu

Le boîtier apparaît dans la table avec :

| Champ | Résultat attendu |
|---|---|
| mac_wifi | MAC correcte |
| hostname | hostname valide |
| ip | adresse IP correcte |
| etat_connexion | `connecte` |
| status_mesure | `stop` ou `idle` |
| date_dernier_contact | date récente |

---

## Résultat observé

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
| D8:3A:DD:DD:16:44 | qai      | 192.168.70.13 | connecte_mqtt  | stop          | 2026-05-15 14:18:58  |
+-------------------+----------+---------------+----------------+---------------+----------------------+
1 row in set (0,001 sec)


La table boitier_qai est correctement mise à jour par les services serveur.

Champ	Résultat
MAC Wi-Fi	OK
Hostname	OK
IP	OK
État connexion	OK — connecte_mqtt
Status mesure	OK — stop
Dernier contact	OK — date récente

Remarque : la date `date_dernier_contact` est stockée en UTC dans MariaDB. L’écart de 2 heures avec l’heure affichée par `journalctl` est normal car la machine est en heure locale Europe/Paris, soit UTC+2 au mois de mai.


Résultat étape 5 : OK







## Étape 6 — Vérification LEDs

### Action

Observer les LEDs du boîtier.

---

### Résultat attendu

Les LEDs affichent un état cohérent :
Le status MQTT indique :

```json
"mqtt_connecte": true,
"status_mesure": "stop",
"campagne_active": false,
"mesure_active": false,
"erreurs_actives": {},
"codes_led_actifs": ["NON_APPAIRE"]
```

| Élément        | Valeur attendue                                      |
| -------------- | ---------------------------------------------------- |
| Erreur active  | aucune                                               |
| Code LED actif | `NON_APPAIRE`                                        |
| LED verte      | éteinte                                              |
| LED rouge      | éteinte                                              |
| LED orange     | clignotement lent, environ 1 Hz                      |
| Signification  | boîtier fonctionnel, connecté MQTT, mais non appairé |

Le test est validé si la LED orange clignote à 1Hz (lentement) et si aucune LED rouge n’indique une erreur.

## Résultat observé

La led orange cligonotte à 1Hz, les deux autres sont éteintes.


Résultat étape 6 : OK





# 5. Critères de réussite

Le test est validé si :

- le boîtier démarre sans erreur critique ;
- l’annonce MQTT est reçue ;
- le status MQTT est reçu ;
- MariaDB est mise à jour ;
- les LEDs correspondent à l’état réel ;
- aucune exception bloquante n’apparaît dans les logs.

---

# 6. Critères d’échec

Le test est considéré en échec si :

- le capteur n’est pas détecté ;
- MQTT ne se connecte pas ;
- aucun message n’est publié ;
- la base n’est pas mise à jour ;
- les LEDs affichent un état incohérent ;
- le programme quitte brutalement.

---

# 7. Résultat du test

| Élément | Résultat |
|---|---|
| Test réalisé par |JMP |
| Date |15/05/2026|

| Résultat global | SUCCÈS  |
| Observations | |

---
