#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file etat.py
@brief Gestion centralisée de l'état global du boîtier QAI.

@details
Ce module centralise les états partagés entre les services du boîtier :
- état des mesures ;
- état de la connexion MQTT ;
- état de l'étalonnage ;
- erreurs actives ;
- codes LED actifs.

Les erreurs actives représentent uniquement les défauts présents au moment du
snapshot. Aucun historique n'est conservé dans ce module. L'historique reste
dans les logs Python.


Gestion des erreurs : 
| Code                | Couleur / vitesse                      | Signification métier                                      |
| ------------------- | -------------------------------------- | --------------------------------------------------------- |
| `INIT`              | Vert clignotant moyen, 2 Hz            | Démarrage du boîtier                                      |
| `MESURE_OK`         | Vert fixe                              | Mesure active, air correct                                |
| `AIR_MOYEN`         | Orange fixe                            | Mesure active, CO2 entre seuil bas et seuil haut          |
| `AIR_DEGRADE`       | Rouge fixe                             | Mesure active, CO2 au-dessus du seuil haut                |
| `NON_APPAIRE`       | Orange clignotant lent, 1 Hz           | Boîtier fonctionnel mais non associé à une pièce/campagne |
| `CAMPAGNE_INACTIVE` | Orange clignotant moyen, 2 Hz          | Boîtier appairé mais campagne arrêtée                     |
| `ETALONNAGE`        | Vert + orange alternés lentement       | Étalonnage en cours                                       |
| `ETALONNAGE_ERR`    | Rouge + orange alternés rapidement     | Étalonnage échoué ou interrompu                           |
| `WIFI_ERR`          | Orange clignotant rapide, 4 Hz         | Réseau Wi-Fi indisponible                                 |
| `MQTT_ERR`          | Rouge clignotant lent, 1 Hz            | Serveur MQTT inaccessible                                 |
| `TLS_ERR`           | Rouge clignotant moyen, 2 Hz           | Certificat TLS absent ou invalide                         |
| `CONFIG_ERR`        | Rouge clignotant moyen, 2 Hz           | Configuration locale ou distante invalide                 |
| `CAPTEUR_ERR`       | Rouge clignotant rapide, 4 Hz          | Capteur SGP30 absent ou lecture impossible                |
| `SYSTEM_ERR`        | Rouge fixe + extinction courte répétée | Erreur interne non classée                                |



| Priorité | État affiché                           |
| -------- | -------------------------------------- |
| 1        | Erreur critique : capteur, config, TLS |
| 2        | Erreur communication : Wi-Fi, MQTT     |
| 3        | Étalonnage                             |
| 4        | Non appairé / campagne inactive        |
| 5        | Qualité d’air CO2                      |

Couleur = domaine métier
Vert = fonctionnement normal
Orange = attente / intervention technicien
Rouge = défaut

Vitesse = gravité
Fixe = état stable
Lent = attente
Moyen = action nécessaire
Rapide = critique



Chaque erreur active alimente trois éléments :
- le journal Python avec print() ;
- la liste des erreurs actives publiée en MQTT ;
- la liste des codes LED actifs utilisée par AfficheurLED.
"""

import threading


# ============================================================================
# État global
# ============================================================================

MESURE_ACTIVE = False
ETALONNAGE_EN_COURS = False
MQTT_CONNECTE = False

ETAT_ETALONNAGE_DETAIL = "aucun"

PROGRESSION_ETALONNAGE = 0
TEMPS_RESTANT_ETALONNAGE_S = 0

ERREURS_ACTIVES = {}
CODES_LED_ACTIFS = []

LOCK_ETAT = threading.Lock()


# ============================================================================
# Fonctions utilitaires
# ============================================================================

def normaliser_code(code: str) -> str | None:
    """
    @brief Normalise un code métier.

    @details
    La fonction transforme le code en chaîne majuscule sans espaces inutiles.
    Les valeurs None ou vides sont rejetées afin d'éviter l'ajout de codes
    invalides dans l'état global.

    @param code Code erreur ou code LED à normaliser.
    @return Code normalisé, ou None si le code est invalide.
    """

    if code is None:
        return None

    code = str(code).strip().upper()
    return code if code else None


# ============================================================================
# Fonctions erreurs actives
# ============================================================================

def signaler_erreur(code: str, message: str) -> bool:
    """
    @brief Signale une erreur active.

    @details
    Cette fonction ajoute ou met à jour une erreur active. Le code erreur est
    aussi ajouté dans les codes LED actifs afin que l'afficheur puisse appliquer
    sa logique de priorité.

    Si la même erreur est déjà active avec le même message, aucun changement
    n'est effectué. Cela évite de répéter inutilement les logs et les
    publications MQTT.

    @param code Code erreur métier : CAPTEUR_ERR, MQTT_ERR, TLS_ERR...
    @param message Message décrivant l'erreur active.
    @return True si l'état a changé, False sinon.
    """

    code = normaliser_code(code)

    if code is None:
        return False

    message = str(message)

    with LOCK_ETAT:
        if ERREURS_ACTIVES.get(code) == message:
            return False

        ERREURS_ACTIVES[code] = message

        if code not in CODES_LED_ACTIFS:
            CODES_LED_ACTIFS.append(code)

    print(f"[ERREUR] {code} : {message}")
    return True


def resoudre_erreur(code: str) -> bool:
    """
    @brief Résout une erreur active.

    @details
    Cette fonction retire une erreur active et retire également le code LED
    associé. Elle doit être appelée quand le défaut correspondant n'est plus
    présent.

    @param code Code erreur métier à résoudre.
    @return True si une erreur active a été retirée, False sinon.
    """

    code = normaliser_code(code)

    if code is None:
        return False

    with LOCK_ETAT:
        if code not in ERREURS_ACTIVES:
            return False

        del ERREURS_ACTIVES[code]

        if code in CODES_LED_ACTIFS:
            CODES_LED_ACTIFS.remove(code)

    print(f"[INFO] Erreur résolue : {code}")
    return True


# ============================================================================
# Fonctions codes LED
# ============================================================================

def ajouter_code_led(code: str) -> bool:
    """
    @brief Ajoute un code LED actif.

    @details
    Cette fonction ajoute un code LED non lié directement à une erreur active,
    par exemple ETALONNAGE, CAMPAGNE_INACTIVE, MESURE_OK, AIR_MOYEN ou
    AIR_DEGRADE.

    @param code Code LED métier à ajouter.
    @return True si le code a été ajouté, False sinon.
    """

    code = normaliser_code(code)

    if code is None:
        return False

    with LOCK_ETAT:
        if code in CODES_LED_ACTIFS:
            return False

        CODES_LED_ACTIFS.append(code)

    return True


def retirer_code_led(code: str) -> bool:
    """
    @brief Retire un code LED actif.

    @details
    Cette fonction retire un code LED non lié directement à une erreur active.
    Pour retirer une erreur active, utiliser resoudre_erreur() afin de garder
    la cohérence entre erreurs actives et codes LED.

    @param code Code LED métier à retirer.
    @return True si le code a été retiré, False sinon.
    """

    code = normaliser_code(code)

    if code is None:
        return False

    with LOCK_ETAT:
        if code not in CODES_LED_ACTIFS:
            return False

        CODES_LED_ACTIFS.remove(code)

    return True


def definir_codes_led(codes: list) -> None:
    """
    @brief Remplace les codes LED actifs non liés aux erreurs.

    @details
    Cette fonction reconstruit la liste des codes LED actifs à partir :
    - des erreurs actives déjà connues ;
    - des codes métier passés en paramètre.

    Les erreurs actives sont conservées automatiquement pour éviter qu'un cycle
    de mesure efface une erreur encore présente.

    @param codes Liste des codes LED métier à appliquer.
    @return Aucun retour.
    """

    with LOCK_ETAT:
        nouveaux_codes = list(ERREURS_ACTIVES.keys())

        for code in codes:
            code = normaliser_code(code)

            if code is not None and code not in nouveaux_codes:
                nouveaux_codes.append(code)

        CODES_LED_ACTIFS.clear()
        CODES_LED_ACTIFS.extend(nouveaux_codes)


def effacer_codes_led() -> None:
    """
    @brief Efface les codes LED non liés aux erreurs actives.

    @details
    Les codes correspondant aux erreurs actives sont conservés. Pour supprimer
    un code erreur, utiliser resoudre_erreur().

    @return Aucun retour.
    """

    with LOCK_ETAT:
        CODES_LED_ACTIFS.clear()
        CODES_LED_ACTIFS.extend(ERREURS_ACTIVES.keys())


# ============================================================================
# Fonctions état
# ============================================================================

def get_status_mesure_sans_lock() -> str:
    """
    @brief Retourne le statut métier courant de la mesure.

    @return etalonnage si un étalonnage est en cours, start si les mesures sont
    actives, stop sinon.
    """

    if ETALONNAGE_EN_COURS:
        return "etalonnage"

    if MESURE_ACTIVE:
        return "start"

    return "stop"


def snapshot_etat() -> dict:
    """
    @brief Retourne une copie thread-safe de l'état global.

    @details
    Le snapshot contient uniquement l'état courant du boîtier. Les erreurs
    retournées sont des erreurs actives, pas un historique.

    @return Dictionnaire contenant l'état courant du boîtier.
    """

    with LOCK_ETAT:
        return {
            "mesure_active": MESURE_ACTIVE,
            "etalonnage_en_cours": ETALONNAGE_EN_COURS,
            "mqtt_connecte": MQTT_CONNECTE,
            "etat_etalonnage_detail": ETAT_ETALONNAGE_DETAIL,
            "progression_etalonnage": PROGRESSION_ETALONNAGE,
            "temps_restant_etalonnage_s": TEMPS_RESTANT_ETALONNAGE_S,
            "status_mesure": get_status_mesure_sans_lock(),
            "erreurs_actives": dict(ERREURS_ACTIVES),
            "codes_led_actifs": list(CODES_LED_ACTIFS)
        }