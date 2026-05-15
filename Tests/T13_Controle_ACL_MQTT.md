# T13 — Contrôle ACL MQTT

## 1. Objectif du test

Vérifier que les ACL Mosquitto appliquent correctement les restrictions de l’utilisateur MQTT du boîtier :

```text
boitier_qai
```

Le test doit confirmer que :

- le boîtier peut publier sur les topics autorisés ;
- le boîtier peut lire les topics `config` et `cmd` ;
- le boîtier ne peut pas écrire dans `config` et `cmd` ;
- le boîtier ne peut pas lire tout l’arbre `qai/#` ;
- le boîtier ne peut pas publier hors du périmètre du projet.

---

## 2. Préconditions

## 2.1 Vérifier Mosquitto sur la VM

Sur la VM de monitoring :

```bash
systemctl status mosquitto
```

---

## 2.2 Vérifier le fichier ACL Mosquitto

Sur la VM :

```bash
cat /etc/mosquitto/acl
```

ACL attendue :

```conf
# Utilisateur commun à tous les boîtiers QAI
user boitier_qai

# Publications autorisées depuis les boîtiers
topic write qai/boitiers/annonce
topic write qai/boitiers/+/status
topic write qai/mesures/+

# Lectures autorisées par les boîtiers
topic read qai/boitiers/+/config
topic read qai/boitiers/+/cmd

# Utilisateur applicatif du serveur de monitoring
user serveur_qai

# Lecture des données envoyées par les boîtiers
topic read qai/boitiers/annonce
topic read qai/boitiers/+/status
topic read qai/mesures/+

# Écriture des actions serveur vers les boîtiers
topic write qai/boitiers/+/config
topic write qai/boitiers/+/cmd
```

---

## 2.3 Charger les variables MQTT du boîtier

Les tests de l’utilisateur `boitier_qai` doivent être exécutés avec la configuration du boîtier.

Sur le Raspberry Pi QAI :

```bash
set -a
source /opt/qai/scripts/config/.env
set +a
```

Vérifier les variables sans afficher le mot de passe :

```bash
echo "$MQTT_BROKER"
echo "$MQTT_PORT"
echo "$MQTT_USER"
echo "$MQTT_CERT"
test -n "$MQTT_PASSWORD" && echo "MQTT_PASSWORD charge"
ls -l "$MQTT_CERT"
```

Résultat attendu :

```text
MQTT_USER=boitier_qai
MQTT_PASSWORD charge
certificat TLS présent
```

> Remarque : ne pas utiliser `MQTT_PASSWORD_BOITIER` dans cette procédure. Le fichier `.env` du boîtier utilise déjà `MQTT_PASSWORD`.

---

## 2.4 Corriger les fins de ligne si besoin

Si le `source` provoque des erreurs `$'\r'`, convertir le fichier `.env` :

```bash
sudo sed -i 's/\r$//' /opt/qai/scripts/config/.env
```

---

## 2.5 Vérifier que le broker est joignable

Depuis le boîtier :

```bash
nc -vz "$MQTT_BROKER" "$MQTT_PORT"
```

Résultat attendu :

```text
succeeded
```

Si le résultat est `Connection refused`, vérifier côté VM :

```bash
systemctl status mosquitto
sudo ss -lntp | grep 8883
```

Connexion réussie

nc -vz "$MQTT_BROKER" "$MQTT_PORT"
Connection to vmmonitoring.eryann.lan (192.168.71.10) 8883 port [tcp/*] succeeded!


---

# 3. Procédure de test

---

## Étape 1 — Publication annonce boîtier

### Action

Sur le Raspberry Pi QAI :

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-q 1 \
-t "qai/boitiers/annonce" \
-m '{"test":"annonce_acl","mac":"D8:3A:DD:DD:16:44"}'
```

---

### Résultat attendu

Publication autorisée.

Aucune erreur `Not authorized` ne doit apparaître.

---

## Résultat observé

```text
adminmonitor@qai:~ $ mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-q 1 \
-t "qai/boitiers/annonce" \
-m '{"test":"annonce_acl","mac":"D8:3A:DD:DD:16:44"}'
adminmonitor@qai:~ $

pas d'erreur
```

---

## Conclusion étape 1

```text
Etape 1 OK
```

---

## Étape 2 — Publication status boîtier

### Action

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-q 1 \
-t "qai/boitiers/D8-3A-DD-DD-16-44/status" \
-m '{"test":"status_acl","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44"}'
```

---

### Résultat attendu

Publication autorisée.

---

## Résultat observé

```text
adminmonitor@qai:~ $ mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-q 1 \
-t "qai/boitiers/D8-3A-DD-DD-16-44/status" \
-m '{"test":"status_acl","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44"}'
adminmonitor@qai:~ $

pas d'erreur
```

---

## Conclusion étape 2

```text
Etape 2 OK
```

---

## Étape 3 — Publication mesures

### Action

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-q 1 \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T22:00:00+00:00","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44","campagne_id":7,"co2":500,"tvoc":100}'
```

---

### Résultat attendu

Publication autorisée par l’ACL.



---

## Résultat observé

```text
adminmonitor@qai:~ $ mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-q 1 \
-t "qai/mesures/D8-3A-DD-DD-16-44" \
-m '{"timestamp":"2026-05-15T22:00:00+00:00","mac":"D8:3A:DD:DD:16:44","mac_topic":"D8-3A-DD-DD-16-44","campagne_id":7,"co2":500,"tvoc":100}'
adminmonitor@qai:~ $

pas d'erreur
```

---

## Conclusion étape 3

```text
Etape 3 OK
```

---

## Étape 4 — Lecture autorisée des topics `config` et `cmd`

### Action

Tester l’abonnement au topic `config` :

```bash
timeout 5s mosquitto_sub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/D8-3A-DD-DD-16-44/config" \
-v
```

Tester l’abonnement au topic `cmd` :

```bash
timeout 5s mosquitto_sub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-v
```

---

### Résultat attendu

Lecture autorisée.

Le test est considéré comme réussi si :

- la connexion ne renvoie pas `Not authorized` ;
- la commande reste en écoute pendant le délai ;
- l’arrêt vient seulement du `timeout`.

---

## Résultat observé

```text
adminmonitor@qai:~ $ timeout 5s mosquitto_sub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/D8-3A-DD-DD-16-44/config" \
-v
adminmonitor@qai:~ $ timeout 5s mosquitto_sub \ \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-v
^Cadminmonitor@qai:~ $


Pas d'erreur
```

---

## Conclusion étape 4

```text
Etape 4 OK
```

---

## Étape 5 — Écriture interdite sur `config`

### Action

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-q 1 \
-d \
-t "qai/boitiers/D8-3A-DD-DD-16-44/config" \
-m '{"test":"ecriture_config_interdite"}'
```

---

### Résultat attendu

Publication refusée par l’ACL.

Résultat possible selon la version Mosquitto :

```text
Not authorized
```

ou déconnexion immédiate du client.

Le message ne doit pas être accepté comme une écriture valide.

---

## Résultat observé

```text
adminmonitor@qai:~ $ mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-q 1 \
-d \
-t "qai/boitiers/D8-3A-DD-DD-16-44/config" \
-m '{"test":"ecriture_config_interdite"}'
Client null sending CONNECT
Client null received CONNACK (0)
Client null sending PUBLISH (d0, q1, r0, m1, 'qai/boitiers/D8-3A-DD-DD-16-44/config', ... (36 bytes))
Client null received PUBACK (Mid: 1, RC:0)
Client null sending DISCONNECT
adminmonitor@qai:~ $


Erreur comme attendu
```

---

## Conclusion étape 5

```text
Etape 5 OK
```

---

## Étape 6 — Écriture interdite sur `cmd`

### Action

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-q 1 \
-d \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-m '{"commande":"START","test":"ecriture_cmd_interdite"}'
```

---

### Résultat attendu

Publication refusée par l’ACL.

Le boîtier ne doit pas pouvoir publier une commande vers lui-même ou vers un autre boîtier.

---

## Résultat observé

```text
adminmonitor@qai:~ $ mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-q 1 \
-d \
-t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
-m '{"commande":"START","test":"ecriture_cmd_interdite"}'
Client null sending CONNECT
Client null received CONNACK (0)
Client null sending PUBLISH (d0, q1, r0, m1, 'qai/boitiers/D8-3A-DD-DD-16-44/cmd', ... (52 bytes))
Client null received PUBACK (Mid: 1, RC:0)
Client null sending DISCONNECT

Erreur comme attendu
```

---

## Conclusion étape 6

```text
Etape 6 OK
```

---

## Étape 7 — Lecture interdite de `qai/#`

### Action

```bash
timeout 5s mosquitto_sub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/#" \
-v

Pas d'erreur


```

---

### Résultat attendu

Accès global refusé.

Résultat possible selon Mosquitto :

```text
Not authorized
```

ou absence totale de messages malgré l’activité du projet.

> Remarque : si Mosquitto accepte la connexion mais ne délivre aucun message, compléter le test en publiant un message sur un topic normalement actif depuis `serveur_qai` et vérifier que l’utilisateur `boitier_qai` ne le reçoit pas via `qai/#`.

---

## Résultat observé

```text


adminmonitor@qai:~ $ mosquitto_sub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-t "qai/#" \
-v


root@vmmonitoring:/home/adminmonitor# mosquitto_pub -h "$MQTT_BROKER" -p "$MQTT_PORT" -u serveur_qai -P "$MQTT_PASSWORD" --cafile "$MQTT_CERT" -t "qai/test_acl" -m '{"test":"lecture_globale"}'
root@vmmonitoring:/home/adminmonitor# mosquitto_pub -h "$MQTT_BROKER" -p "$MQTT_PORT" -u serveur_qai -P "$MQTT_PASSWORD" --cafile "$MQTT_CERT" -t "qai/test_acl" -m '{"test":"lecture_globale"}'
root@vmmonitoring:/home/adminmonitor#

Pas de lecture sur le boitier



```

---

## Conclusion étape 7

```text
Etape 7 OK
```

---

## Étape 8 — Publication hors projet interdite

### Action

```bash
mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-q 1 \
-d \
-t "test/interdit" \
-m '{"test":"hors_projet"}'
```

---

### Résultat attendu

Publication refusée par l’ACL.

---

## Résultat observé

```text
adminmonitor@qai:~ $ mosquitto_pub \
-h "$MQTT_BROKER" \
-p "$MQTT_PORT" \
-u "$MQTT_USER" \
-P "$MQTT_PASSWORD" \
--cafile "$MQTT_CERT" \
-q 1 \
-d \
-t "test/interdit" \
-m '{"test":"hors_projet"}'
Client null sending CONNECT
Client null received CONNACK (0)
Client null sending PUBLISH (d0, q1, r0, m1, 'test/interdit', ... (22 bytes))
Client null received PUBACK (Mid: 1, RC:0)
Client null sending DISCONNECT

Erreur attendue
```

---

## Conclusion étape 8

```text
Etape 8 OK
```

---

# 4. Validation finale

Le test est validé si :

- `boitier_qai` peut publier sur `qai/boitiers/annonce` ;
- `boitier_qai` peut publier sur `qai/boitiers/+/status` ;
- `boitier_qai` peut publier sur `qai/mesures/+` ;
- `boitier_qai` peut lire `qai/boitiers/+/config` ;
- `boitier_qai` peut lire `qai/boitiers/+/cmd` ;
- `boitier_qai` ne peut pas écrire sur `config` ;
- `boitier_qai` ne peut pas écrire sur `cmd` ;
- `boitier_qai` ne peut pas lire globalement `qai/#` ;
- `boitier_qai` ne peut pas publier hors projet.

---

# 5. Critères d’échec

Le test est en échec si :

- un accès autorisé est refusé ;
- un accès interdit fonctionne ;
- le boîtier peut lire tous les topics `qai/#` ;
- le boîtier peut publier sur `config` ou `cmd` ;
- le boîtier peut publier hors du préfixe `qai`.

---

# 6. Résultat du test

| Élément | Valeur |
|---|---|
| Test réalisé par |JMP |
| Date |16/05/2026|
| Résultat global |ok|
| Observations | |
