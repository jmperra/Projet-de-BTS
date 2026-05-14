#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file run_all_tests_materiel.py
@brief Lance tous les tests matériels du boîtier QAI.

@details
Chaque test est exécuté séparément. La sortie standard et les erreurs sont
enregistrées dans un fichier individuel dans le dossier resultats_tests.

Attention : ce script lance de vrais tests matériels. Il faut arrêter le service
principal QAI avant exécution.
"""

import subprocess
from datetime import datetime
from pathlib import Path


REPERTOIRE_TESTS = Path(__file__).resolve().parent
REPERTOIRE_RESULTATS = REPERTOIRE_TESTS / "resultats_tests"

TESTS = [
    "test_afficheurLED_materiel.py",
    "test_capteurSGP30_materiel.py",
    "test_carteReseau_materiel.py",
    "test_configuration_materiel.py",
    "test_etat_materiel.py",
    "test_etalonnage_service_materiel.py",
    "test_mesure_service_materiel.py",
    "test_mqtt_service_materiel.py",
    "test_main_integration_materiel.py"
]


def horodatage() -> str:
    """
    @brief Retourne un horodatage compatible avec un nom de fichier.

    @return Horodatage au format AAAAMMJJ_HHMMSS.
    """

    return datetime.now().strftime("%Y%m%d_%H%M%S")


def lancer_test(nom_test: str) -> dict:
    """
    @brief Lance un test matériel et enregistre son résultat.

    @param nom_test Nom du fichier Python de test.
    @return Dictionnaire contenant le nom du test, le code retour et le fichier résultat.
    """

    chemin_test = REPERTOIRE_TESTS / nom_test
    fichier_resultat = REPERTOIRE_RESULTATS / f"{chemin_test.stem}_{horodatage()}.log"

    print("=" * 80)
    print(f"[TEST] {nom_test}")
    print(f"[RESULTAT] {fichier_resultat}")
    print("=" * 80)

    if not chemin_test.exists():
        message = f"[ERREUR] Fichier de test introuvable : {chemin_test}\n"
        fichier_resultat.write_text(message, encoding="utf-8")
        print(message)
        return {"test": nom_test, "code": 127, "fichier": fichier_resultat}

    debut = datetime.now()

    processus = subprocess.run(
        ["python", str(chemin_test)],
        cwd=REPERTOIRE_TESTS.parent,
        capture_output=True,
        text=True,
        check=False
    )

    fin = datetime.now()

    contenu = []
    contenu.append(f"TEST={nom_test}\n")
    contenu.append(f"DEBUT={debut.isoformat(timespec='seconds')}\n")
    contenu.append(f"FIN={fin.isoformat(timespec='seconds')}\n")
    contenu.append(f"CODE_RETOUR={processus.returncode}\n")
    contenu.append("\n===== STDOUT =====\n")
    contenu.append(processus.stdout)
    contenu.append("\n===== STDERR =====\n")
    contenu.append(processus.stderr)

    fichier_resultat.write_text("".join(contenu), encoding="utf-8")

    if processus.returncode == 0:
        print(f"[OK] {nom_test}")
    else:
        print(f"[ECHEC] {nom_test} | code={processus.returncode}")

    return {"test": nom_test, "code": processus.returncode, "fichier": fichier_resultat}


def main() -> None:
    """
    @brief Lance tous les tests et écrit un résumé global.
    """

    REPERTOIRE_RESULTATS.mkdir(parents=True, exist_ok=True)

    print("[DEMARRAGE] Lancement de tous les tests matériels QAI")
    print(f"[DOSSIER TESTS] {REPERTOIRE_TESTS}")
    print(f"[DOSSIER RESULTATS] {REPERTOIRE_RESULTATS}")
    print("[INFO] Arrêter le service principal QAI avant de lancer ces tests.")

    resultats = []

    for nom_test in TESTS:
        resultat = lancer_test(nom_test)
        resultats.append(resultat)

    fichier_resume = REPERTOIRE_RESULTATS / f"resume_tests_{horodatage()}.txt"

    lignes = []
    lignes.append("RESUME TESTS MATERIELS QAI\n")
    lignes.append("=" * 80 + "\n")

    for resultat in resultats:
        statut = "OK" if resultat["code"] == 0 else "ECHEC"
        lignes.append(f"{statut} | code={resultat['code']} | {resultat['test']} | {resultat['fichier']}\n")

    fichier_resume.write_text("".join(lignes), encoding="utf-8")

    print()
    print("=" * 80)
    print("[RESUME]")
    print(fichier_resume.read_text(encoding="utf-8"))
    print("=" * 80)

    nb_echecs = sum(1 for resultat in resultats if resultat["code"] != 0)

    if nb_echecs > 0:
        raise SystemExit(1)


if __name__ == "__main__":
    main()