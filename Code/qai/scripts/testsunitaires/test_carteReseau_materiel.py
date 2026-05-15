#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file test_carteReseau_materiel.py
@brief Test matériel réel de la bibliothèque carteReseau.py.

@details
Ce script teste la classe CarteReseau sur le Raspberry Pi réel.

Il affiche :
- les méthodes appelées ;
- les valeurs de retour ;
- les attributs internes de CarteReseau ;
- les interfaces réseau détectées ;
- l'adresse MAC Wi-Fi ;
- l'adresse IP active ;
- la qualité du signal Wi-Fi ;
- les sorties des commandes système utilisées.

Le test doit être exécuté sur le Raspberry Pi du boîtier QAI.
"""

import subprocess
import sys
from pathlib import Path


REPERTOIRE_SCRIPT = Path(__file__).resolve().parent
REPERTOIRE_PROJET = REPERTOIRE_SCRIPT.parent
REPERTOIRE_MODULES = REPERTOIRE_PROJET / "modules"

for chemin in (REPERTOIRE_PROJET, REPERTOIRE_MODULES):
    if str(chemin) not in sys.path:
        sys.path.insert(0, str(chemin))

from carteReseau import CarteReseau

def afficher_titre(titre: str) -> None:
    """
    @brief Affiche un titre de section.

    @param titre Titre à afficher.
    """

    print()
    print("=" * 80)
    print(titre)
    print("=" * 80)


def afficher_appel(methode: str, attributs: dict | None = None) -> None:
    """
    @brief Affiche une méthode appelée et les attributs associés.

    @param methode Nom de la méthode appelée.
    @param attributs Dictionnaire des paramètres, retours ou attributs.
    """

    print()
    print(f"[APPEL] {methode}")

    if attributs:
        for nom, valeur in attributs.items():
            print(f"        {nom} = {valeur}")


def executer_commande_test(commande: list[str]) -> str:
    """
    @brief Exécute une commande système pour le diagnostic du test.

    @param commande Commande à exécuter sous forme de liste.
    @return Sortie standard ou message d'erreur.
    """

    afficher_appel("subprocess.run(...)", {"commande": " ".join(commande)})

    try:
        resultat = subprocess.run(commande, capture_output=True, text=True, check=False)
        sortie = resultat.stdout.strip()
        erreur = resultat.stderr.strip()

        print(f"[COMMANDE] code_retour = {resultat.returncode}")

        if sortie:
            print("[STDOUT]")
            print(sortie)
        else:
            print("[STDOUT] <vide>")

        if erreur:
            print("[STDERR]")
            print(erreur)

        return sortie

    except Exception as erreur:
        print(f"[ERREUR] Commande impossible : {erreur}")
        return ""


def afficher_diagnostic_systeme() -> None:
    """
    @brief Affiche les informations réseau obtenues directement par commandes.

    @details
    Ces commandes permettent de comparer les résultats de CarteReseau avec l'état
    réel du système Linux.
    """

    afficher_titre("Diagnostic système réseau")
    executer_commande_test(["iw", "dev"])
    executer_commande_test(["ip", "-o", "-4", "addr", "show"])
    executer_commande_test(["ip", "link", "show"])


def afficher_attributs_carte(carte: CarteReseau, contexte: str) -> None:
    """
    @brief Affiche les attributs internes importants de CarteReseau.

    @param carte Instance de CarteReseau.
    @param contexte Texte décrivant le moment de l'affichage.
    """

    afficher_appel(
        contexte,
        {
            "carte.interface": carte.interface,
            "carte.interface_wifi": carte.interface_wifi,
            "carte.ip": carte.ip,
            "carte.mac": carte.mac,
            "carte.qaiID": carte.qaiID,
            "carte.wifi": carte.wifi,
            "carte.qualiteSignal": carte.qualiteSignal
        }
    )


def tester_initialisation() -> CarteReseau:
    """
    @brief Teste l'instanciation de CarteReseau.

    @return Instance initialisée de CarteReseau.
    @raise RuntimeError Si CarteReseau lève une erreur critique.
    """

    afficher_titre("Initialisation CarteReseau")

    afficher_appel("CarteReseau()")

    carte = CarteReseau()

    afficher_attributs_carte(carte, "attributs après CarteReseau()")

    print("[OK] CarteReseau initialisée")
    return carte


def tester_getters(carte: CarteReseau) -> None:
    """
    @brief Teste les méthodes publiques de lecture de CarteReseau.

    @param carte Instance de CarteReseau.
    """

    afficher_titre("Tests des getters CarteReseau")

    afficher_appel("carte.getMac()", {"retour": carte.getMac()})
    afficher_appel("carte.getIP()", {"retour": carte.getIP()})
    afficher_appel("carte.getInterface()", {"retour": carte.getInterface()})
    afficher_appel("carte.getInterfaceWifi()", {"retour": carte.getInterfaceWifi()})
    afficher_appel("carte.estConnecte()", {"retour": carte.estConnecte()})
    afficher_appel("carte.estWifi()", {"retour": carte.estWifi()})
    afficher_appel("carte.qualiteSignalWifi()", {"retour": carte.qualiteSignalWifi()})


def tester_rafraichir(carte: CarteReseau) -> None:
    """
    @brief Teste la mise à jour des informations réseau.

    @param carte Instance de CarteReseau.
    """

    afficher_titre("Test rafraichir()")

    afficher_attributs_carte(carte, "attributs avant carte.rafraichir()")
    afficher_appel("carte.rafraichir()")

    retour = carte.rafraichir()

    afficher_appel("résultat carte.rafraichir()", {"retour": retour})
    afficher_attributs_carte(carte, "attributs après carte.rafraichir()")


def tester_wifi_obligatoire(carte: CarteReseau) -> None:
    """
    @brief Teste la méthode verifier_wifi_obligatoire().

    @param carte Instance de CarteReseau.
    """

    afficher_titre("Test verifier_wifi_obligatoire()")

    afficher_appel(
        "carte.verifier_wifi_obligatoire()",
        {
            "interface_wifi": carte.interface_wifi,
            "mac": carte.mac
        }
    )

    retour = carte.verifier_wifi_obligatoire()

    afficher_appel("résultat carte.verifier_wifi_obligatoire()", {"retour": retour})
    print("[OK] Interface Wi-Fi obligatoire présente")


def afficher_resume(carte: CarteReseau) -> None:
    """
    @brief Affiche un résumé lisible du résultat du test.

    @param carte Instance de CarteReseau.
    """

    afficher_titre("Résumé du test CarteReseau")

    print(f"Interface active      : {carte.getInterface()}")
    print(f"Interface Wi-Fi       : {carte.getInterfaceWifi()}")
    print(f"Adresse IP active     : {carte.getIP()}")
    print(f"Adresse MAC Wi-Fi     : {carte.getMac()}")
    print(f"Wi-Fi détecté         : {carte.estWifi()}")
    print(f"Connectivité IP       : {carte.estConnecte()}")
    print(f"Qualité signal Wi-Fi  : {carte.qualiteSignalWifi()} / 100")


def main() -> None:
    """
    @brief Lance tous les tests matériels de CarteReseau.
    """

    afficher_titre("Démarrage test matériel CarteReseau")

    print(f"[CONFIG] Répertoire projet : {REPERTOIRE_PROJET}")
    print(f"[CONFIG] Répertoire modules : {REPERTOIRE_MODULES}")

    afficher_diagnostic_systeme()

    try:
        carte = tester_initialisation()
        tester_getters(carte)
        tester_rafraichir(carte)
        tester_getters(carte)
        tester_wifi_obligatoire(carte)
        afficher_resume(carte)

    except RuntimeError as erreur:
        print()
        print(f"[ERREUR CRITIQUE] {erreur}")
        print("Le projet QAI nécessite une interface Wi-Fi avec une adresse MAC valide.")
        sys.exit(1)

    except Exception as erreur:
        print()
        print(f"[ERREUR] Test interrompu : {erreur}")
        sys.exit(1)

    print()
    print("[FIN] Test matériel CarteReseau terminé.")


if __name__ == "__main__":
    main()