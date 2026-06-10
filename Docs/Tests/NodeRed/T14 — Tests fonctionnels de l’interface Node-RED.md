# T14 — Tests fonctionnels de l’interface Node-RED

Nota : le présent document est accompagné du fichier T14 — Tests fonctionnels de l’interface Node-RED - capture ecran.docx


## 1. Objectif du test

Vérifier que l’interface Node-RED permet de piloter correctement le système QAI depuis le tableau de bord technicien.

Le test doit confirmer que Node-RED permet :

- l’authentification du technicien ;
- la consultation des boîtiers QAI ;
- la création ou sélection d’une campagne ;
- l’association d’un boîtier à une pièce ;
- l’envoi de la configuration MQTT ;
- le lancement d’une campagne de mesure ;
- l’arrêt d’une campagne ;
- la visualisation des mesures ;
- l’affichage de l’état du boîtier ;
- l’export des données.

---

## 2. Préconditions

### 2.1 Services serveur

Sur la VM monitoring, vérifier :

```bash
systemctl status mariadb
systemctl status mosquitto
systemctl status nodered
systemctl status qaimonitor-annonces.service
systemctl status qaimonitor-status.service
systemctl status qaimonitor-mesures.service
```

### 2.2 Boîtier QAI

Le boîtier doit être démarré et connecté :

```bash
systemctl status qai.service
journalctl -u qai.service -f
```

### 2.3 Accès interface

Depuis un navigateur :

```text
https://vmmonitoring.eryann.lan/dashboard/login
```

---

## 3. Données du test

| Élément | Valeur |
|---|---|
| MAC boîtier | `D8:3A:DD:DD:16:44` |
| MAC topic | `D8-3A-DD-DD-16-44` |
| IP boîtier | `192.168.70.13` |
| Base | `qai_db` |
| Campagne de test | `Campagne test Node-RED` |
| Pièce de test | `Pièce test Node-RED` |

---

# 4. Procédure de test

## Étape 1 — Connexion technicien

### Action

Ouvrir l’interface Node-RED et se connecter avec un compte technicien.

### Résultat attendu

L’utilisateur accède au tableau de bord technicien.

| Point vérifié | Résultat attendu |
|---|---|
| Authentification | OK |
| faire une sauvegarde| OK|


### Résultat observé

```text
La connexion fonctionne.
J'ai réussi a faire une sauvegarde
```

### Conclusion étape 1

```text
Étape 1 : OK
```

---

## Étape 2 — Vérification des boîtiers

### Action

Afficher la liste des boîtiers dans Node-RED.

### Résultat attendu

Le boîtier QAI apparaît dans la liste.

| Champ | Résultat attendu |
|---|---|
| MAC | `D8:3A:DD:DD:16:44` |
| Hostname | `qai` |
| IP | `192.168.70.13` |
| État connexion | `connecte_mqtt` |
| Status mesure | `stop`, `start` ou `etalonnage` |

### Vérification SQL

```sql
SELECT mac_wifi, hostname, ip, etat_connexion, status_mesure
FROM boitier_qai
WHERE mac_wifi = 'D8:3A:DD:DD:16:44';
```

### Résultat observé

```text
La liste des boitiers s'affiche dans nodered. l'affichageest cohérent entre NodeRed et MariaDB
```
### Conclusion étape 2

```text
Étape 2 : OK
```
---

## Étape 3 — Création campagne

### Action

Créer une campagne dans Node-RED.

### Résultat attendu

La campagne est insérée dans MariaDB.

### Vérification SQL

```sql
SELECT id_campagne, nom, frequence_echantillonnage, active
FROM campagne_mesure
ORDER BY id_campagne DESC
LIMIT 5;
```

### Résultat observé

```text
Campagne créée et conforme dans Maridb
```
### Conclusion étape 3

```text
Étape 3 : OK
```
---

## Étape 4 — Appairage du boîtier

### Action

Créer une pièce
et associer le boîtier à une pièce.

### Résultat attendu

Le boîtier est associé à la pièce dans MariaDB.

### Vérification SQL

```sql
SELECT
    p.id_piece,
    p.nom,
    p.mac_wifi_boitier,
    b.hostname,
    b.status_mesure
FROM piece p
INNER JOIN boitier_qai b ON b.mac_wifi = p.mac_wifi_boitier
WHERE p.mac_wifi_boitier = 'D8:3A:DD:DD:16:44';
```

### Résultat observé

```text
Pièce crée et boitier appairé à la pièce.
```
### Conclusion étape 4

```text
Étape 4 : OK
```
---

## Étape 5 — Lancement des mesures

### Action

Lancer les mesures depuis Node-RED.

### Résultat attendu

Node-RED publie les topics MQTT `config` et `cmd`.

### Observation MQTT

```bash
sur boitier QAI :  journalctl -u qai -f
```

### Résultat observé

```text
Config et start envoyés.
```
### Conclusion étape 4

```text
Étape 4 : OK
```
---

## Étape 6 — Vérification des mesures

### Action

Consulter les mesures dans Node-RED.

### Résultat attendu

Les valeurs CO₂ et TVOC apparaissent et se mettent à jour.

### Vérification SQL

```sql
SELECT
    id_mesure,
    timestamp_mesure,
    co2,
    tvoc,
    qualite_air
FROM mesure
ORDER BY id_mesure DESC
LIMIT 10;
```

### Résultat observé

```text
Des mesures sont présentes dans la BDD
```
### Conclusion étape 6

```text
Étape 6 : OK
```
---
---

## Étape 7 — Arrêt des mesures

### Action

Cliquer sur le bouton STOP.

### Résultat attendu

Les publications MQTT cessent.

### Résultat observé

```text
Les mesures se sont arretées
```

### Conclusion étape 7

```text
Étape 7 : OK
```
---

---

## Étape 8 — Vérification du journal technicien

### Action

Contrôler les actions historisées.

### Vérification SQL

```sql
SELECT
    id_journal,
    timestamp_action,
    action,
    detail
FROM journal_technicien
ORDER BY id_journal DESC
LIMIT 20;
```

### Résultat observé

```text
Les commande start et stop apparaissent dans le journal technicien
```

---

# 5. Résultat global

| Élément | Valeur |
|---|---|
| Test réalisé par | JMP |
| Date | 22/05/2026 |
| Résultat global | OK  |
| Observations | À compléter |

