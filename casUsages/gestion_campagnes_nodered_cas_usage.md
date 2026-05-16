# Gestion des campagnes Node-RED — Cas d’usage et règles de fonctionnement

## 1. Objectif

Ce document décrit l’évolution souhaitée des flux Node-RED liés à la gestion des campagnes de mesure QAI.

L’objectif est de rendre les flux plus cohérents, plus simples à maintenir et mieux alignés avec le fonctionnement actuel du code Python, de MQTT et de la base MariaDB.

Les principes retenus sont les suivants :

- une seule campagne peut être active à la fois ;
- l’activation d’une campagne est gérée uniquement par Node-RED ;
- chaque action réalisée par le technicien génère une entrée dans `journal_technicien` ;
- la structure générale de la base de données reste inchangée ;
- le champ `campagne_mesure.active` reste un booléen, stocké en `TINYINT` ;
- un champ booléen `terminee` est ajouté à `campagne_mesure` ;
- une campagne terminée bloque les modifications ;
- une campagne terminée peut être réouverte en repassant `terminee` à `0` ;
- les mesures restent attachées à la pièce, conformément au modèle actuel.

---

## 2. Évolution minimale de la base de données

### 2.1 Ajout du champ `terminee`

```sql
ALTER TABLE campagne_mesure
ADD COLUMN terminee TINYINT(1) NOT NULL DEFAULT 0;
```

### 2.2 Sens des champs

| Champ | Type | Rôle |
|---|---:|---|
| `active` | `TINYINT(1)` | indique si la campagne est actuellement active |
| `terminee` | `TINYINT(1)` | indique si la campagne est clôturée et verrouillée |

### 2.3 États possibles d’une campagne

| active | terminee | Signification |
|---:|---:|---|
| 0 | 0 | campagne préparée ou inactive |
| 1 | 0 | campagne active |
| 0 | 1 | campagne terminée / verrouillée |
| 1 | 1 | état interdit |

L’état `active = 1` et `terminee = 1` doit être empêché par Node-RED.

---

## 3. Règles générales

## 3.1 Une seule campagne active

Node-RED doit garantir qu’une seule campagne est active à la fois.

Lorsqu’un technicien active une campagne :

```sql
UPDATE campagne_mesure
SET active = 0
WHERE active = 1;

UPDATE campagne_mesure
SET active = 1
WHERE id_campagne = ?
AND terminee = 0;
```

La campagne sélectionnée ne doit pas être activable si `terminee = 1`.

---

## 3.2 Toute action est journalisée

Chaque action métier déclenchée depuis Node-RED doit créer une entrée dans `journal_technicien`.

Exemples d’actions à journaliser :

- création d’une campagne ;
- modification d’une campagne ;
- activation d’une campagne ;
- désactivation d’une campagne ;
- clôture d’une campagne ;
- réouverture d’une campagne ;
- création d’une pièce ;
- modification d’une pièce ;
- appairage d’un boîtier ;
- déplacement d’un boîtier ;
- désappairage d’un boîtier ;
- envoi d’une configuration MQTT ;
- envoi d’une commande `START` ;
- envoi d’une commande `STOP` ;
- export de données.

Les dates du journal doivent rester en UTC, conformément au choix retenu pour l’ensemble du projet.

---

## 3.3 Campagne terminée

Une campagne terminée est verrouillée.

Actions interdites si `terminee = 1` :

- modifier les informations de la campagne ;
- modifier les seuils ;
- modifier la fréquence d’échantillonnage ;
- créer une nouvelle pièce dans cette campagne ;
- modifier une pièce de cette campagne ;
- appairer ou déplacer un boîtier sur cette campagne ;
- lancer les mesures.

Actions autorisées si `terminee = 1` :

- consulter la campagne ;
- consulter les mesures ;
- exporter les mesures ;
- réouvrir la campagne en repassant `terminee` à `0`.

---

## 3.4 Mesures attachées à la pièce

Le modèle actuel est conservé.

Les mesures sont liées à la table `mesure` par :

```text
mesure.id_piece -> piece.id_piece
```

Il n’est donc pas nécessaire d’ajouter une référence directe au boîtier dans `mesure`.

Conséquence importante : l’historique de mesure suit la pièce. Il faut éviter de modifier brutalement l’association pièce / boîtier pendant une campagne active sans journalisation claire.

---

# 4. Cas d’usage actualisés

## UC1 — Créer une campagne

### Acteur

Technicien.

### Objectif

Créer une nouvelle campagne de mesure inactive.

### Données saisies

- nom ;
- adresse ;
- code postal ;
- ville ;
- date de début ;
- date de fin prévisionnelle ;
- fréquence d’échantillonnage ;
- seuil bas CO2 ;
- seuil haut CO2.

### Règles

- le nom est obligatoire ;
- le code postal doit être cohérent ;
- la fréquence doit être strictement positive ;
- le seuil bas CO2 doit être inférieur au seuil haut CO2 ;
- la campagne est créée avec `active = 0` ;
- la campagne est créée avec `terminee = 0`.

### Journalisation

Créer une entrée indiquant la création de la campagne.

---

## UC2 — Modifier une campagne

### Acteur

Technicien.

### Objectif

Corriger les informations d’une campagne existante.

### Règles

La modification est autorisée uniquement si :

```text
terminee = 0
```

Les champs modifiables sont :

- nom ;
- adresse ;
- code postal ;
- ville ;
- date de début ;
- date de fin ;
- fréquence ;
- seuil bas CO2 ;
- seuil haut CO2.

### Règle recommandée

Si la campagne est active, éviter de modifier la fréquence et les seuils pendant les mesures, sauf action volontaire du technicien.

Pour rester simple dans le cadre E6 :

```text
campagne active : modification possible mais journalisée
campagne terminée : modification bloquée
```

### Journalisation

Créer une entrée indiquant la modification de la campagne.

---

## UC3 — Activer une campagne

### Acteur

Technicien.

### Objectif

Définir une campagne comme campagne active unique.

### Préconditions

- la campagne existe ;
- `terminee = 0` ;
- au moins une pièce existe ;
- au moins une pièce possède un boîtier appairé.

### Traitement Node-RED

1. Vérifier que la campagne n’est pas terminée.
2. Désactiver toutes les autres campagnes.
3. Activer la campagne sélectionnée.
4. Journaliser l’action.
5. Rafraîchir les listes du dashboard.

### SQL logique

```sql
UPDATE campagne_mesure
SET active = 0
WHERE active = 1;

UPDATE campagne_mesure
SET active = 1
WHERE id_campagne = ?
AND terminee = 0;
```

### Journalisation

Créer une entrée indiquant l’activation de la campagne.

---

## UC4 — Désactiver une campagne

### Acteur

Technicien.

### Objectif

Arrêter l’état actif d’une campagne sans la clôturer.

### Règles

- `active` passe à `0` ;
- `terminee` reste inchangé ;
- les mesures restent consultables ;
- les appairages restent conservés ;
- l’envoi d’un `STOP` aux boîtiers associés est recommandé.

### Journalisation

Créer une entrée indiquant la désactivation de la campagne.

---

## UC5 — Clôturer une campagne

### Acteur

Technicien.

### Objectif

Verrouiller une campagne dont les mesures sont terminées.

### Traitement

1. Passer `active` à `0`.
2. Passer `terminee` à `1`.
3. Envoyer `STOP` aux boîtiers associés si nécessaire.
4. Journaliser la clôture.

### SQL logique

```sql
UPDATE campagne_mesure
SET active = 0,
    terminee = 1
WHERE id_campagne = ?;
```

### Effet

La campagne devient consultable et exportable, mais non modifiable.

---

## UC6 — Réouvrir une campagne terminée

### Acteur

Technicien.

### Objectif

Permettre une correction ou une réintervention sur une campagne clôturée.

### Traitement

```sql
UPDATE campagne_mesure
SET terminee = 0
WHERE id_campagne = ?;
```

### Règles

La campagne réouverte n’est pas activée automatiquement.

Elle revient à l’état :

```text
active = 0
terminee = 0
```

### Journalisation

Créer une entrée indiquant la réouverture de la campagne.

---

## UC7 — Créer une pièce dans une campagne

### Acteur

Technicien.

### Objectif

Ajouter une pièce à une campagne.

### Règles

- une campagne doit être sélectionnée ;
- la campagne ne doit pas être terminée ;
- le nom de pièce est obligatoire ;
- les mesures futures seront attachées à cette pièce.

### Journalisation

Créer une entrée indiquant la création de la pièce.

---

## UC8 — Modifier une pièce

### Acteur

Technicien.

### Objectif

Corriger les informations descriptives d’une pièce.

### Champs modifiables

- nom ;
- bâtiment ;
- étage ;
- description.

### Règles

- la campagne associée ne doit pas être terminée ;
- la modification ne doit pas supprimer les mesures existantes.

### Journalisation

Créer une entrée indiquant la modification de la pièce.

extrait de fonction pour nodered :
```code
let idCampagne = Number(flow.get("campagne_selectionnee"));
let idTechnicien = Number(flow.get("id_technicien")) || 1;

msg.topic = `
INSERT INTO journal_technicien
(id_technicien, id_campagne, action, detail, timestamp_action)
VALUES (
    ${idTechnicien},
    ${idCampagne},
    'ACTIVATION_CAMPAGNE',
    'Activation de la campagne ID ${idCampagne}',
    UTC_TIMESTAMP()
);
`;

msg.payload = [];
return msg;
```


---

## UC9 — Appairer un boîtier à une pièce

### Acteur

Technicien.

### Objectif

Associer un boîtier QAI à une pièce.

### Règles

- une campagne doit être sélectionnée ;
- une pièce doit être sélectionnée ;
- un boîtier doit être sélectionné ;
- la campagne ne doit pas être terminée ;
- un boîtier ne doit être associé qu’à une seule pièce ;
- une pièce ne doit recevoir qu’un seul boîtier.

### Traitement recommandé

Séparer clairement les actions :

```text
Appairer un boîtier disponible
Déplacer un boîtier déjà appairé
Désappairer un boîtier
```

Cela évite qu’un déplacement soit fait implicitement sans que le technicien s’en rende compte.

### Journalisation

Créer une entrée indiquant l’appairage ou le déplacement du boîtier.

---

## UC10 — Désappairer un boîtier

### Acteur

Technicien.

### Objectif

Retirer l’association entre une pièce et un boîtier.

### Règles

- la campagne ne doit pas être terminée ;
- les mesures déjà reçues restent attachées à la pièce ;
- le boîtier redevient disponible pour une autre pièce.

### SQL logique

```sql
UPDATE piece
SET mac_wifi_boitier = NULL
WHERE id_piece = ?;
```

### Journalisation

Créer une entrée indiquant le désappairage.

---

## UC11 — Lancer les mesures

### Acteur

Technicien.

### Objectif

Envoyer la configuration puis la commande `START` au boîtier associé à la pièce.

### Préconditions

- campagne sélectionnée ;
- pièce sélectionnée ;
- boîtier appairé à la pièce ;
- campagne active ;
- campagne non terminée.

### Traitement

1. Lire la campagne.
2. Vérifier `active = 1`.
3. Vérifier `terminee = 0`.
4. Lire le boîtier associé à la pièce.
5. Envoyer la configuration MQTT.
6. Attendre un court délai.
7. Envoyer la commande `START`.
8. Journaliser l’action.

### Point important

Le `START` doit être bloqué si la campagne n’est pas active.

---

## UC12 — Arrêter les mesures

### Acteur

Technicien.

### Objectif

Envoyer une commande `STOP` à un boîtier.

### Règles

- ne pas supprimer les mesures ;
- ne pas supprimer l’appairage ;
- ne pas modifier directement `status_mesure` depuis Node-RED ;
- laisser le service Python mettre à jour l’état via les messages MQTT de status.

### Journalisation

Créer une entrée indiquant l’envoi du `STOP`.

---

## UC13 — Superviser une campagne

### Acteur

Technicien ou utilisateur autorisé.

### Objectif

Consulter l’état courant d’une campagne et de ses pièces.

### Informations utiles

- campagne active ou inactive ;
- campagne terminée ou non ;
- liste des pièces ;
- boîtier associé à chaque pièce ;
- dernier contact du boîtier ;
- dernière mesure ;
- qualité d’air courante ;
- nombre de mesures reçues ;
- état de mesure `start` ou `stop`.

### Règle

La supervision ne modifie pas les données métier.

---

## UC14 — Exporter les mesures

### Acteur

Technicien.

### Objectif

Exporter les mesures d’une campagne ou d’une pièce.

### Formats

- CSV ;
- JSON ;
- XLS ;
- PDF.

### Règles

- l’export est autorisé même si la campagne est terminée ;
- l’export ne modifie aucune donnée ;
- l’action d’export est journalisée ;
- les mesures exportées restent celles attachées à la pièce.

### Amélioration recommandée

Éviter de dépendre uniquement d’une sélection stockée en mémoire `flow`.

Préférer une URL avec paramètres :

```text
/qai/export/csv?id_campagne=7&id_piece=5
/qai/export/json?id_campagne=7&id_piece=5
/qai/export/xls?id_campagne=7&id_piece=5
/qai/export/pdf?id_campagne=7&id_piece=5
```

---

# 5. Organisation recommandée des flux Node-RED

## 5.1 Page Campagnes

Fonctions :

- créer une campagne ;
- sélectionner une campagne ;
- modifier une campagne ;
- activer la campagne ;
- désactiver la campagne ;
- clôturer la campagne ;
- réouvrir la campagne.

## 5.2 Page Pièces

Fonctions :

- sélectionner une campagne ;
- créer une pièce ;
- modifier une pièce ;
- consulter les pièces d’une campagne.

## 5.3 Page Appairage

Fonctions :

- sélectionner campagne ;
- sélectionner pièce ;
- sélectionner boîtier ;
- appairer ;
- déplacer ;
- désappairer.

## 5.4 Page Commandes boîtiers

Fonctions :

- envoyer config ;
- envoyer `START` ;
- envoyer `STOP`.

## 5.5 Page Supervision

Fonctions :

- afficher campagne ;
- afficher pièce ;
- afficher mesures courantes ;
- afficher historique ;
- afficher boîtier associé ;
- exporter les données.

---

# 6. Priorités de correction des flux

## Priorité 1 — Ajouter `terminee`

- Ajouter le champ SQL.
- Afficher l’état `terminée` dans les listes.
- Bloquer les modifications si `terminee = 1`.

## Priorité 2 — Sécuriser l’activation

- Ajouter un bouton Activer.
- Vérifier que la campagne n’est pas terminée.
- Désactiver toutes les autres campagnes.
- Activer uniquement la campagne sélectionnée.
- Journaliser.

## Priorité 3 — Bloquer START si campagne inactive

- Vérifier `active = 1`.
- Vérifier `terminee = 0`.
- Vérifier que la pièce a un boîtier.
- Envoyer config puis `START`.

## Priorité 4 — Journaliser toutes les actions

Créer une fonction Node-RED réutilisable ou une séquence commune pour insérer dans `journal_technicien`.

Exemple de logique :

```sql
INSERT INTO journal_technicien
(login, action, details, timestamp_action)
VALUES (?, ?, ?, UTC_TIMESTAMP());
```

## Priorité 5 — Clarifier l’appairage

Séparer :

- appairage simple ;
- déplacement ;
- désappairage.

## Priorité 6 — Fiabiliser les exports

Utiliser `id_campagne` et `id_piece` dans l’URL plutôt que seulement les variables `flow`.

---

# 7. Incohérences actuelles à corriger

## 7.1 START possible sans campagne active

Le flux actuel prépare la configuration puis le `START` après lecture de la campagne, mais il doit aussi vérifier explicitement que :

```text
active = 1
terminee = 0
```

## 7.2 Déplacement de boîtier implicite

Le flux actuel supprime l’ancien appairage puis affecte le boîtier à la nouvelle pièce.

C’est fonctionnel, mais il faut rendre l’action explicite côté interface :

```text
Appairer
Déplacer
Désappairer
```

## 7.3 Export dépendant de la sélection en mémoire

Les exports actuels utilisent la sélection mémorisée dans le flow.

Cela fonctionne sur une session simple, mais peut devenir ambigu si plusieurs utilisateurs utilisent le dashboard.

## 7.4 Journalisation incomplète

Toutes les actions métier doivent écrire dans `journal_technicien`.

## 7.5 États de campagne insuffisamment visibles

Les listes doivent afficher clairement :

```text
active
inactive
terminée
```

Exemple de libellé :

```text
Campagne salle 101 - Rennes (active)
Campagne bureau A - Brest (terminée)
Campagne test - Lorient (inactive)
```

---

# 8. Décision de conception retenue

La conception retenue reste simple et cohérente avec le projet BTS :

```text
campagne_mesure.active   = campagne actuellement active
campagne_mesure.terminee = campagne clôturée et verrouillée
mesure.id_piece          = rattachement historique des mesures
Node-RED                 = seul responsable de l’activation des campagnes
Python                   = réception, contrôle, insertion et supervision technique
MQTT                     = transport des commandes, status et mesures
MariaDB                  = stockage UTC et historique
```

Cette solution limite les changements de base de données tout en rendant les flux plus robustes et plus défendables à l’oral.


## Mise en conformité initiale de la BDD
-- Garder uniquement la campagne 7 active
UPDATE campagne_mesure
SET active = 0
WHERE id_campagne <> 7;

-- Interdire qu'une campagne terminée reste active
UPDATE campagne_mesure
SET active = 0
WHERE terminee = 1;

-- Vérification
SELECT id_campagne, nom, active, terminee
FROM campagne_mesure
WHERE active = 1;

Après correction initiale, seule la campagne 7 reste active.
Les prochaines activations seront gérées uniquement par Node-RED.