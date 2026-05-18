# Documentation exhaustive — Commandes MQTT, statuts et codes LED du boîtier QAI

## 1. Objectif du document

Ce document décrit de manière exhaustive la logique utilisée par le boîtier QAI pour :

- recevoir les commandes MQTT ;
- appliquer les changements d’état internes ;
- publier ses statuts ;
- afficher localement l’état courant avec les LEDs ;
- signaler les erreurs ;
- informer le serveur de monitoring.

Le document couvre les fichiers suivants :

| Partie | Fichier |
|---|---|
| Réception commandes MQTT côté boîtier | `Code/qai/scripts/services/mqtt_service.py` |
| Cycle de mesure côté boîtier | `Code/qai/scripts/services/mesure_service.py` |
| État global du boîtier | `Code/qai/scripts/services/etat.py` |
| Étalonnage et baseline | `Code/qai/scripts/services/etalonnage_service.py` |
| Pilotage LEDs | `Code/qai/scripts/modules/afficheurLED.py` |
| Réception status côté serveur | `Code/qaimonitor/scripts/reception_status_boitier.py` |
| Relance automatique serveur | `Code/qaimonitor/scripts/surveillance_mesures.py` |
| Configuration locale campagne | `Code/qai/scripts/config/config_boitier.json` |
| Configuration GPIO LEDs | `Code/qai/scripts/config/leds_config.json` |

---

## 2. Topics MQTT utilisés

## 2.1 Topic de commande

Le boîtier reçoit les commandes sur :

```text
qai/boitiers/<mac_topic>/cmd
```

Exemple :

```text
qai/boitiers/D8-3A-DD-DD-16-44/cmd
```

Dans le code, ce topic est traité dans `mqtt_service.py`.

Le boîtier vérifie la cohérence entre :

- la MAC présente dans le topic ;
- la MAC présente dans le payload JSON.

Si les deux valeurs ne correspondent pas, la commande est refusée et une erreur `CONFIG_ERR` est activée.

---

## 2.2 Topic de configuration

Le boîtier reçoit sa configuration sur :

```text
qai/boitiers/<mac_topic>/config
```

Ce topic sert notamment à transmettre :

- l’identifiant de campagne ;
- l’état actif/inactif de la campagne ;
- la fréquence d’échantillonnage ;
- les seuils CO2.

---

## 2.3 Topic de status publié par le boîtier

Le boîtier publie son état sur :

```text
qai/boitiers/<mac_topic>/status
```

Ce topic est lu côté serveur par :

```text
Code/qaimonitor/scripts/reception_status_boitier.py
```

---

## 2.4 Topic de mesure publié par le boîtier

Le boîtier publie ses mesures sur :

```text
qai/mesures/<mac_topic>
```

Ce topic est lu côté serveur par :

```text
Code/qaimonitor/scripts/reception_mesures.py
```

---

## 2.5 Topic d’annonce

Le boîtier publie une annonce sur :

```text
qai/boitiers/annonce
```

Cette annonce permet au serveur de découvrir ou de mettre à jour les informations générales du boîtier.

---

# 3. Format général d’une commande MQTT

Une commande MQTT est envoyée au format JSON.

Exemple minimal :

```json
{
  "commande": "START",
  "mac": "D8:3A:DD:DD:16:44"
}
```

Exemple avec durée d’étalonnage :

```json
{
  "commande": "ETALONNAGE",
  "mac": "D8:3A:DD:DD:16:44",
  "duree_s": 900
}
```

Champs principaux :

| Champ | Type attendu | Obligatoire | Rôle |
|---|---:|---:|---|
| `commande` | chaîne | oui | Nom de la commande à exécuter |
| `mac` | chaîne | oui | Adresse MAC du boîtier ciblé |
| `duree_s` | entier | non | Durée d’étalonnage, uniquement pour `ETALONNAGE` |

Le code convertit la commande en majuscules avec :

```python
commande = str(donnees.get("commande", "")).upper()
```

Ainsi, une commande reçue en minuscules peut être interprétée correctement.

---

# 4. Liste exhaustive des commandes MQTT supportées

| Commande | Supportée | Fonction appelée | Effet principal | Code LED direct ou indirect |
|---|---:|---|---|---|
| `START` | oui | `activer_mesure()` | Active les mesures si une campagne active est configurée | `MESURE_OK`, `AIR_MOYEN` ou `AIR_DEGRADE` après lecture capteur |
| `STOP` | oui | `desactiver_mesure()` | Désactive les mesures | `CAMPAGNE_INACTIVE` |
| `ETALONNAGE` | oui | `lancer_etalonnage(duree_s)` | Lance un étalonnage SGP30 dans un thread dédié | `ETALONNAGE`, puis éventuellement `ETALONNAGE_ERR` |
| `RESET_BASELINE` | oui | `reset_baseline()` | Supprime/réinitialise la baseline SGP30 locale | Pas de LED succès spécifique ; `ETALONNAGE_ERR` en cas d’erreur |
| commande inconnue | non | aucune | Refus de la commande | `CONFIG_ERR` |
| payload JSON invalide | non | aucune | Refus du message | `CONFIG_ERR` |
| MAC topic/payload incohérente | non | aucune | Refus du message | `CONFIG_ERR` |
| erreur interne de traitement | non | aucune | Signalement erreur système | `SYSTEM_ERR` |

---

# 5. Commande `START`

## 5.1 Rôle

La commande `START` demande au boîtier de commencer les mesures.

Payload type :

```json
{
  "commande": "START",
  "mac": "D8:3A:DD:DD:16:44"
}
```

## 5.2 Conditions de réussite

La commande est acceptée uniquement si :

- une configuration locale est chargée ;
- la campagne est active ;
- `campagne_id` n’est pas nul.

Dans `mqtt_service.py`, le test logique est :

```python
if CONFIG is None or not CONFIG.get("active") or CONFIG.get("campagne_id") is None:
    signaler_erreur("CONFIG_ERR", "Commande START refusée : aucune campagne active configurée")
else:
    activer_mesure()
    resoudre_erreur("CONFIG_ERR")
```

## 5.3 Effets internes

En cas de réussite :

- `MESURE_ACTIVE` passe à `True` ;
- `ETAT_ETALONNAGE_DETAIL` repasse à `aucun` ;
- `CAMPAGNE_INACTIVE` est retiré des codes LED actifs ;
- `NON_APPAIRE` est retiré des codes LED actifs ;
- un status MQTT est publié.

## 5.4 LED associée

La commande `START` ne force pas directement `MESURE_OK`.

Le code LED est déterminé au cycle de mesure suivant, selon la valeur CO2 :

| Condition CO2 | Code LED |
|---|---|
| `co2 < seuil_bas_co2` | `MESURE_OK` |
| `seuil_bas_co2 <= co2 < seuil_haut_co2` | `AIR_MOYEN` |
| `co2 >= seuil_haut_co2` | `AIR_DEGRADE` |

## 5.5 Cas d’échec

| Situation | Conséquence | Code LED |
|---|---|---|
| Aucune campagne active | Mesure non activée | `CONFIG_ERR` |
| Configuration absente | Mesure non activée | `CONFIG_ERR` |
| Erreur interne | Erreur signalée | `SYSTEM_ERR` |

---

# 6. Commande `STOP`

## 6.1 Rôle

La commande `STOP` demande au boîtier d’arrêter les mesures.

Payload type :

```json
{
  "commande": "STOP",
  "mac": "D8:3A:DD:DD:16:44"
}
```

## 6.2 Effets internes

La fonction appelée est :

```python
desactiver_mesure()
```

Elle réalise les actions suivantes :

- `MESURE_ACTIVE` passe à `False` ;
- le code LED `CAMPAGNE_INACTIVE` est ajouté ;
- l’erreur `CONFIG_ERR` est résolue si elle était active ;
- un status MQTT est publié.

## 6.3 LED associée

| Situation | Code LED |
|---|---|
| STOP traité correctement | `CAMPAGNE_INACTIVE` |
| Une erreur plus prioritaire est déjà active | l’erreur prioritaire reste affichée |

Exemple : si `CAPTEUR_ERR` est actif, il est prioritaire sur `CAMPAGNE_INACTIVE`.

---

# 7. Commande `ETALONNAGE`

## 7.1 Rôle

La commande `ETALONNAGE` lance l’étalonnage du capteur SGP30.

Payload type :

```json
{
  "commande": "ETALONNAGE",
  "mac": "D8:3A:DD:DD:16:44",
  "duree_s": 900
}
```

Le champ `duree_s` est optionnel.

S’il est absent, le code utilise la valeur :

```text
QAI_ETALONNAGE_DUREE_DEFAUT_S
```

## 7.2 Validation de la durée

Le champ `duree_s` doit être convertible en entier.

La durée est ensuite contrôlée avec :

- `QAI_ETALONNAGE_DUREE_MIN_S` ;
- `QAI_ETALONNAGE_DUREE_MAX_S`.

Cas d’erreur :

| Erreur | Conséquence |
|---|---|
| `duree_s` non entier | commande refusée |
| durée trop courte | commande refusée |
| durée trop longue | commande refusée |

Ces erreurs déclenchent `SYSTEM_ERR` dans le bloc `except` de `traiter_commande()`.

## 7.3 Effets internes

Lors du lancement :

- `ETALONNAGE_EN_COURS` passe à `True` ;
- `ETAT_ETALONNAGE_DETAIL` passe à `demande`, puis `etalonnage_en_cours` ;
- `PROGRESSION_ETALONNAGE` est initialisée à `0` ;
- `TEMPS_RESTANT_ETALONNAGE_S` est initialisé avec la durée demandée ;
- le code LED `ETALONNAGE` est ajouté ;
- l’erreur `ETALONNAGE_ERR` est résolue si elle existait ;
- l’état persistant est écrit dans `etat_etalonnage.json`.

## 7.4 Pendant l’étalonnage

Pendant l’étalonnage :

- le cycle normal de mesure ne publie pas de mesure ;
- le boîtier publie des status ;
- la progression est mise à jour ;
- le temps restant est mis à jour ;
- les LEDs affichent `ETALONNAGE`.

## 7.5 Fin d’étalonnage

En cas de réussite :

- `ETALONNAGE_EN_COURS` passe à `False` ;
- `ETAT_ETALONNAGE_DETAIL` passe à `etalonnage_termine` ;
- `PROGRESSION_ETALONNAGE` passe à `100` ;
- `TEMPS_RESTANT_ETALONNAGE_S` passe à `0` ;
- `ETALONNAGE` est retiré ;
- `ETALONNAGE_ERR` est résolu ;
- la baseline est sauvegardée.

En cas d’échec :

- `ETALONNAGE_EN_COURS` passe à `False` ;
- `ETAT_ETALONNAGE_DETAIL` passe à `etalonnage_erreur` ;
- `ETALONNAGE` est retiré ;
- `ETALONNAGE_ERR` est signalé.

## 7.6 LED associée

| Phase | Code LED |
|---|---|
| Demande reçue | `ETALONNAGE` |
| Étalonnage en cours | `ETALONNAGE` |
| Étalonnage terminé avec succès | retour au code métier courant |
| Étalonnage échoué | `ETALONNAGE_ERR` |
| Étalonnage interrompu au redémarrage | `ETALONNAGE_ERR` |

---

# 8. Commande `RESET_BASELINE`

## 8.1 Rôle

La commande `RESET_BASELINE` réinitialise la baseline locale du SGP30.

Payload type :

```json
{
  "commande": "RESET_BASELINE",
  "mac": "D8:3A:DD:DD:16:44"
}
```

## 8.2 Effets internes

La fonction appelée est :

```python
reset_baseline()
```

Effets attendus :

- suppression ou réinitialisation de la baseline locale ;
- mise à jour de l’état d’étalonnage ;
- publication d’un status MQTT ;
- journalisation côté serveur via le status.

## 8.3 LED associée

Il n’existe pas de code LED spécifique de succès pour `RESET_BASELINE`.

| Situation | Code LED |
|---|---|
| Reset baseline réussi | Pas de code succès dédié |
| Erreur reset baseline | `ETALONNAGE_ERR` |

## 8.4 État serveur associé

Le serveur reconnaît notamment :

```text
baseline_reset
erreur_reset_baseline
```

Ces états peuvent générer des entrées dans `journal_technicien`.

---

# 9. Commande inconnue ou invalide

## 9.1 Commande inconnue

Si la commande ne correspond pas à `START`, `STOP`, `ETALONNAGE` ou `RESET_BASELINE`, le code active :

```text
CONFIG_ERR
```

Exemple :

```json
{
  "commande": "REBOOT",
  "mac": "D8:3A:DD:DD:16:44"
}
```

Résultat :

- la commande n’est pas exécutée ;
- `CONFIG_ERR` est ajouté aux erreurs actives ;
- le status MQTT indique l’erreur ;
- la LED affiche `CONFIG_ERR`.

## 9.2 Payload JSON invalide

Si le payload n’est pas un JSON valide ou dépasse la taille maximale, le message est refusé.

Résultat :

```text
CONFIG_ERR
```

## 9.3 Incohérence MAC topic/payload

Si le topic cible une MAC différente de celle présente dans le JSON, le message est refusé.

Résultat :

```text
CONFIG_ERR
```

Cette protection évite qu’un message MQTT mal adressé configure ou commande un autre boîtier.

---

# 10. Statuts de mesure

Côté serveur, les valeurs acceptées pour `status_mesure` sont :

```text
stop
start
mesure
etalonnage
```

La valeur est calculée côté boîtier par l’état global.

| Statut | Signification |
|---|---|
| `stop` | Le boîtier ne mesure pas |
| `start` | La mesure est activée |
| `mesure` | Le boîtier est dans un état de mesure effective ou assimilé selon l’état interne |
| `etalonnage` | Un étalonnage est en cours |

Remarque : dans le code actuel, le serveur accepte bien les quatre valeurs. Cela évite de rejeter un status publié pendant l’étalonnage.

---

# 11. États d’étalonnage

Côté serveur, les valeurs acceptées pour `etat_etalonnage_detail` sont :

```text
aucun
demande
etalonnage_en_cours
etalonnage_termine
etalonnage_erreur
etalonnage_interrompu
baseline_reset
erreur_reset_baseline
```

| État | Signification | Journalisation serveur |
|---|---|---|
| `aucun` | Aucun étalonnage particulier | non |
| `demande` | Demande reçue côté boîtier | non |
| `etalonnage_en_cours` | Étalonnage en cours | non |
| `etalonnage_termine` | Étalonnage terminé | oui |
| `etalonnage_erreur` | Échec d’étalonnage | oui |
| `etalonnage_interrompu` | Étalonnage interrompu par arrêt/redémarrage | oui |
| `baseline_reset` | Baseline réinitialisée | oui |
| `erreur_reset_baseline` | Erreur lors du reset baseline | oui |

---

# 12. Journalisation serveur des événements d’étalonnage

Le serveur journalise les événements suivants dans `journal_technicien` :

| État reçu | Action journalisée |
|---|---|
| `etalonnage_termine` | `ETALONNAGE_TERMINE` |
| `etalonnage_erreur` | `ETALONNAGE_ERREUR` |
| `etalonnage_interrompu` | `ETALONNAGE_INTERROMPU` |
| `erreur_reset_baseline` | `ERREUR_RESET_BASELINE` |
| `baseline_reset` | `BASELINE_RESET` |

Un anti-rebond de 30 secondes est appliqué pour éviter de créer plusieurs lignes de journal à cause des publications périodiques de status.

---

# 13. Payload de status publié par le boîtier

Le status MQTT contient notamment :

| Champ | Rôle |
|---|---|
| `timestamp` | Date UTC ISO de publication |
| `mac` | MAC normalisée du boîtier |
| `mac_topic` | MAC au format topic MQTT |
| `hostname` | Nom réseau du boîtier |
| `ip` | Adresse IP du boîtier |
| `mqtt_connecte` | État de connexion MQTT |
| `status_mesure` | État de mesure |
| `campagne_active` | Indique si une campagne est active |
| `mesure_active` | Indique si les mesures sont activées localement |
| `campagne_id` | Identifiant de campagne |
| `baseline_eco2` | Baseline eCO2 du SGP30 |
| `baseline_tvoc` | Baseline TVOC du SGP30 |
| `etat_etalonnage_detail` | État détaillé d’étalonnage |
| `progression_etalonnage` | Progression en pourcentage |
| `temps_restant_etalonnage_s` | Temps restant en secondes |
| `temps_restant_etalonnage_hms` | Temps restant au format HH:MM:SS |
| `erreurs_actives` | Dictionnaire des erreurs actives |
| `codes_led_actifs` | Liste des codes LED actifs |

---

# 14. Codes LED pris en charge

## 14.1 Tableau complet

| Code LED | Catégorie | Priorité | Affichage | Signification |
|---|---|---:|---|---|
| `CAPTEUR_ERR` | erreur critique | 1 | rouge clignotant rapide, 4 Hz | Capteur SGP30 absent ou lecture impossible |
| `CONFIG_ERR` | erreur critique | 1 | rouge clignotant moyen, 2 Hz | Configuration invalide, commande refusée ou payload incohérent |
| `TLS_ERR` | erreur critique | 1 | rouge clignotant moyen, 2 Hz | Certificat TLS absent, invalide ou erreur TLS |
| `SYSTEM_ERR` | erreur critique | 1 | rouge presque fixe avec extinction courte | Erreur système non classée |
| `WIFI_ERR` | erreur réseau | 2 | orange clignotant rapide, 4 Hz | Réseau Wi-Fi indisponible |
| `MQTT_ERR` | erreur réseau | 2 | rouge clignotant lent, 1 Hz | Connexion MQTT indisponible ou déconnexion anormale |
| `ETALONNAGE` | état métier prioritaire | 3 | vert + orange alternés lentement, 1 Hz | Étalonnage en cours |
| `ETALONNAGE_ERR` | état métier prioritaire | 3 | rouge + orange alternés rapidement, 4 Hz | Étalonnage échoué ou interrompu |
| `NON_APPAIRE` | état métier | 4 | orange clignotant lent, 1 Hz | Boîtier non associé à une campagne/pièce |
| `APPAIRAGE` | alias | 4 | orange clignotant lent, 1 Hz | Alias de `NON_APPAIRE` |
| `CAMPAGNE_INACTIVE` | état métier | 4 | orange clignotant moyen, 2 Hz | Campagne absente, inactive ou mesure arrêtée |
| `MESURE_OK` | qualité d’air | 5 | vert fixe | Qualité d’air correcte |
| `AIR_MOYEN` | qualité d’air | 5 | orange fixe | Qualité d’air moyenne |
| `AIR_DEGRADE` | qualité d’air | 5 | rouge fixe | Qualité d’air dégradée |

## 14.2 Règle de priorité

Le module `afficheurLED.py` utilise une table de priorité.

Une priorité plus faible signifie un état plus important.

Ordre global :

```text
1. CAPTEUR_ERR / CONFIG_ERR / TLS_ERR / SYSTEM_ERR
2. WIFI_ERR / MQTT_ERR
3. ETALONNAGE / ETALONNAGE_ERR
4. NON_APPAIRE / APPAIRAGE / CAMPAGNE_INACTIVE
5. MESURE_OK / AIR_MOYEN / AIR_DEGRADE
```

Conséquence : si `MESURE_OK` et `CAPTEUR_ERR` sont actifs en même temps, la LED affiche `CAPTEUR_ERR`.

---

# 15. Fonctionnement de la qualité de l’air

La qualité de l’air est calculée dans `mesure_service.py` à partir du CO2.

Fonction utilisée :

```python
determiner_code_qualite_air(valeurCO2, seuilBasCO2, seuilHautCO2)
```

Logique :

```text
si CO2 < seuil_bas_co2        -> MESURE_OK
si CO2 < seuil_haut_co2       -> AIR_MOYEN
sinon                         -> AIR_DEGRADE
```

Configuration locale actuelle par défaut :

```json
{
  "campagne_id": null,
  "active": false,
  "frequence_echantillonnage": 10,
  "seuil_bas_co2": 1000,
  "seuil_haut_co2": 1700
}
```

Avec ces seuils :

| CO2 mesuré | Code LED |
|---:|---|
| `< 1000 ppm` | `MESURE_OK` |
| `1000 à 1699 ppm` | `AIR_MOYEN` |
| `>= 1700 ppm` | `AIR_DEGRADE` |

---

# 16. Cycle normal d’un boîtier

## 16.1 Démarrage

Au démarrage, le boîtier initialise :

- la carte réseau ;
- l’adresse MAC ;
- l’afficheur LED ;
- le capteur SGP30 ;
- la configuration locale ;
- MQTT ;
- l’état d’étalonnage.

Code LED attendu :

```text
INIT
```

## 16.2 Boîtier sans campagne

Si aucune campagne n’est associée :

```text
NON_APPAIRE
```

## 16.3 Campagne inactive ou mesure arrêtée

Si une campagne existe mais n’est pas active, ou si les mesures sont désactivées :

```text
CAMPAGNE_INACTIVE
```

## 16.4 Mesure active

Quand `START` est accepté :

1. le boîtier lit le capteur SGP30 ;
2. il récupère CO2 et TVOC ;
3. il calcule la qualité d’air ;
4. il affiche le code LED correspondant ;
5. il publie la mesure MQTT si le réseau est disponible.

Codes possibles :

```text
MESURE_OK
AIR_MOYEN
AIR_DEGRADE
```

## 16.5 Étalonnage

Si un étalonnage est en cours, la mesure normale est suspendue visuellement et fonctionnellement :

```text
ETALONNAGE
```

---

# 17. Transitions principales commande → état → LED

| Situation initiale | Commande reçue | État interne | LED attendue |
|---|---|---|---|
| Boîtier non appairé | `START` | refus, pas de campagne active | `CONFIG_ERR` |
| Campagne inactive | `START` | refus ou absence d’activation selon config | `CONFIG_ERR` ou `CAMPAGNE_INACTIVE` |
| Campagne active | `START` | `MESURE_ACTIVE=True` | qualité d’air au cycle suivant |
| Mesure active | `STOP` | `MESURE_ACTIVE=False` | `CAMPAGNE_INACTIVE` |
| Mesure active | `ETALONNAGE` | `ETALONNAGE_EN_COURS=True` | `ETALONNAGE` |
| Étalonnage terminé | aucune | retour état normal | qualité d’air ou état attente |
| Étalonnage échoué | aucune | `ETALONNAGE_ERR` actif | `ETALONNAGE_ERR` |
| Baseline reset réussie | `RESET_BASELINE` | `baseline_reset` | pas de succès LED spécifique |
| Baseline reset échouée | `RESET_BASELINE` | `erreur_reset_baseline` | `ETALONNAGE_ERR` |
| Réseau perdu | n’importe laquelle | `WIFI_ERR` actif | `WIFI_ERR` |
| MQTT perdu | n’importe laquelle | `MQTT_ERR` actif | `MQTT_ERR` |
| Capteur absent | n’importe laquelle | `CAPTEUR_ERR` actif | `CAPTEUR_ERR` |

---

# 18. Erreurs actives et association LED

Les erreurs sont déclarées avec :

```python
signaler_erreur(code, detail)
```

Elles sont résolues avec :

```python
resoudre_erreur(code)
```

Lorsqu’une erreur est active, elle est automatiquement ajoutée aux codes LED actifs.

| Erreur | Cause typique | Résolution |
|---|---|---|
| `WIFI_ERR` | Wi-Fi absent ou non connecté | réseau redevenu disponible |
| `MQTT_ERR` | client MQTT non connecté ou déconnexion anormale | reconnexion MQTT |
| `TLS_ERR` | problème certificat TLS | correction certificat/config |
| `CONFIG_ERR` | commande invalide, config absente, MAC incohérente | commande/config correcte |
| `CAPTEUR_ERR` | SGP30 absent ou lecture impossible | capteur opérationnel |
| `SYSTEM_ERR` | exception non prévue | correction logicielle ou redémarrage selon cas |
| `ETALONNAGE_ERR` | étalonnage échoué ou interrompu | nouvel étalonnage réussi ou résolution explicite |

---

# 19. Configuration GPIO des LEDs

Le fichier de configuration est :

```text
Code/qai/scripts/config/leds_config.json
```

Configuration actuelle :

```json
{
  "pinLedVerte": 17,
  "pinLedOrange": 27,
  "pinLedRouge": 22
}
```

| LED | GPIO |
|---|---:|
| Verte | 17 |
| Orange | 27 |
| Rouge | 22 |

Les broches doivent être :

- présentes ;
- entières ;
- comprises dans la plage autorisée ;
- différentes entre elles.

---

# 20. Validation côté serveur des status

Le serveur `reception_status_boitier.py` vérifie :

- le format du topic ;
- la MAC dans le topic ;
- la MAC dans le payload ;
- la cohérence topic/payload ;
- le hostname ;
- l’adresse IP ;
- le statut de mesure ;
- l’état d’étalonnage ;
- les baselines ;
- la progression ;
- le temps restant ;
- le timestamp.

Le serveur ne laisse pas le boîtier modifier :

```text
etat_appairage
```

C’est un bon choix de sécurité : le boîtier ne doit pas pouvoir s’auto-appairer ou changer son état d’association.

---

# 21. Relance automatique serveur

Le script :

```text
Code/qaimonitor/scripts/surveillance_mesures.py
```

peut publier automatiquement une commande :

```json
{
  "commande": "START",
  "mac": "<mac>"
}
```

La relance automatique est utilisée lorsqu’un boîtier associé à une campagne active ne publie plus de mesures depuis trop longtemps.

Le serveur publie d’abord la configuration, puis attend un délai configurable avant de publier `START`.

Variable concernée :

```text
QAI_DELAI_ENTRE_CONFIG_ET_START
```

Le script utilise aussi un mécanisme de délai anti-relance pour éviter les relances en boucle.

---

# 22. Points de vigilance relevés dans le code

## 22.1 `START` ne garantit pas immédiatement une LED verte

`START` active seulement la mesure.

La LED devient `MESURE_OK`, `AIR_MOYEN` ou `AIR_DEGRADE` uniquement après une lecture capteur réussie.

## 22.2 `RESET_BASELINE` n’a pas de LED de succès

Le succès est visible dans le status et côté journal serveur, mais pas par une LED dédiée.

Si tu veux une signalisation locale, il faudrait ajouter un code du type :

```text
BASELINE_RESET
```

Mais actuellement ce code n’est pas géré par `afficheurLED.py`.

## 22.3 Les erreurs sont prioritaires sur les états métier

Un boîtier peut être en mesure active mais afficher `WIFI_ERR`, `MQTT_ERR` ou `CAPTEUR_ERR`.

C’est normal : l’afficheur montre l’état le plus critique.

## 22.4 `APPAIRAGE` est un alias de `NON_APPAIRE`

Le code conserve `APPAIRAGE` pour compatibilité, mais l’affichage est identique à `NON_APPAIRE`.

## 22.5 Cohérence `etat_etalonnage_detail`

Le status boîtier publie :

```text
etat_etalonnage_detail
```

Le serveur lit ce champ et le valide.

Il faut conserver cette nomenclature de manière homogène dans la base de données, Node-RED et la documentation.

---

# 23. Récapitulatif synthétique

| Commande | Condition principale | Effet | LED normale | LED erreur possible |
|---|---|---|---|---|
| `START` | campagne active + `campagne_id` présent | active les mesures | `MESURE_OK` / `AIR_MOYEN` / `AIR_DEGRADE` | `CONFIG_ERR`, `CAPTEUR_ERR`, `WIFI_ERR`, `MQTT_ERR` |
| `STOP` | aucune condition métier particulière | arrête les mesures | `CAMPAGNE_INACTIVE` | erreur prioritaire déjà active |
| `ETALONNAGE` | durée valide | lance l’étalonnage | `ETALONNAGE` | `ETALONNAGE_ERR`, `SYSTEM_ERR` |
| `RESET_BASELINE` | capteur accessible | reset baseline | aucun succès dédié | `ETALONNAGE_ERR`, `SYSTEM_ERR` |
| inconnue | jamais acceptée | refus | aucun | `CONFIG_ERR` |

---

# 24. Recommandations de documentation projet

Pour le dossier E6, cette documentation peut être placée dans un chemin du type :

```text
Documentation/Technique/commandes_mqtt_et_codes_led.md
```

ou :

```text
Docs/Boitier_QAI/commandes_mqtt_codes_led.md
```

Elle peut être référencée depuis :

- le dossier d’installation du boîtier ;
- le manuel technicien ;
- le dossier de tests d’intégration ;
- la documentation Doxygen générale ;
- la procédure de diagnostic.

---

# 25. Commandes de test MQTT utiles

## 25.1 Écouter les status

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

## 25.2 Écouter les mesures

```bash
mosquitto_sub \
  -h "$MQTT_BROKER" \
  -p "$MQTT_PORT" \
  -u "$MQTT_USER" \
  -P "$MQTT_PASSWORD" \
  --cafile "$MQTT_CERT" \
  -t "qai/mesures/+" \
  -v
```

## 25.3 Publier une commande START

```bash
mosquitto_pub \
  -h "$MQTT_BROKER" \
  -p "$MQTT_PORT" \
  -u "$MQTT_USER" \
  -P "$MQTT_PASSWORD" \
  --cafile "$MQTT_CERT" \
  -t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
  -m '{"commande":"START","mac":"D8:3A:DD:DD:16:44"}'
```

## 25.4 Publier une commande STOP

```bash
mosquitto_pub \
  -h "$MQTT_BROKER" \
  -p "$MQTT_PORT" \
  -u "$MQTT_USER" \
  -P "$MQTT_PASSWORD" \
  --cafile "$MQTT_CERT" \
  -t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
  -m '{"commande":"STOP","mac":"D8:3A:DD:DD:16:44"}'
```

## 25.5 Publier une commande ETALONNAGE

```bash
mosquitto_pub \
  -h "$MQTT_BROKER" \
  -p "$MQTT_PORT" \
  -u "$MQTT_USER" \
  -P "$MQTT_PASSWORD" \
  --cafile "$MQTT_CERT" \
  -t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
  -m '{"commande":"ETALONNAGE","mac":"D8:3A:DD:DD:16:44","duree_s":900}'
```

## 25.6 Publier une commande RESET_BASELINE

```bash
mosquitto_pub \
  -h "$MQTT_BROKER" \
  -p "$MQTT_PORT" \
  -u "$MQTT_USER" \
  -P "$MQTT_PASSWORD" \
  --cafile "$MQTT_CERT" \
  -t "qai/boitiers/D8-3A-DD-DD-16-44/cmd" \
  -m '{"commande":"RESET_BASELINE","mac":"D8:3A:DD:DD:16:44"}'
```

---

# 26. Conclusion

Le système actuel est cohérent : les commandes MQTT modifient l’état interne, l’état interne alimente les status MQTT, et les codes LED affichent localement l’état le plus prioritaire.

La logique principale à retenir est :

```text
commande MQTT -> état interne -> codes LED actifs -> priorité LED -> affichage final
```

Les commandes `START`, `STOP`, `ETALONNAGE` et `RESET_BASELINE` sont les seules commandes fonctionnelles actuellement prévues. Les erreurs, les incohérences de configuration et les problèmes matériels sont volontairement prioritaires sur l’affichage de la qualité d’air.
