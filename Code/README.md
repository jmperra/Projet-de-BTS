Windows PowerShell
Copyright (C) Microsoft Corporation. Tous droits réservés.

Installez la dernière version de PowerShell pour de nouvelles fonctionnalités et améliorations ! https://aka.ms/PSWindows

Le chargement des profils personnels et système a duré 1657 ms.
╭─   jeanm  ~  …  Projet E6  e6mqa  Code   main    ?2 ~1 -21                         0ms   19:49:14 
╰─ $ tree /F
Structure du dossier pour le volume OS
Le numéro de série du volume est 00000054 FAC1:7454
C:.
│   code.zip
│   envoi.bat
│
├───qai
│   └───scripts
│       │   main.py
│       │
│       ├───config
│       │       .env
│       │       .env.txt
│       │       config_boitier.json
│       │       etat_etalonnage.json
│       │       leds_config.json
│       │       sgp30_baseline.json
│       │
│       ├───modules
│       │       afficheurLED.py
│       │       capteurSGP30.py
│       │       carteReseau.py
│       │
│       ├───services
│       │       configuration.py
│       │       etalonnage_service.py
│       │       etat.py
│       │       mesure_service.py
│       │       mqtt_service.py
│       │       __init__.py
│       │
│       └───testsunitaires
│               run_all_tests_materiel.py
│               tests.md
│               test_afficheurLED_materiel.py
│               test_capteurSGP30_materiel.py
│               test_carteReseau_materiel.py
│               test_configuration_materiel.py
│               test_etalonnage_service_materiel.py
│               test_etat_materiel.py
│               test_main_integration_materiel.py
│               test_mesure_service_materiel.py
│               test_mqtt_service_materiel.py
│
├───qaimonitor
│   └───scripts
│       │   reception_annonce_boitier.py
│       │   reception_mesures.py
│       │   reception_status_boitier.py
│       │   surveillance_mesures.py
│       │
│       └───config
│               .env
│               .env.txt
│
└───qai_common
    │   pyproject.toml
    │
    └───qai_common
            bdd.py
            config.py
            json_mqtt.py
            mqtt_client.py
            temps.py
            validation.py
            __init__.py