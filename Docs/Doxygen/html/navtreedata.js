/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "e6mqa", "index.html", [
    [ "Système de mesure de la qualité de l’air intérieur (QAI)", "index.html#autotoc_md2923", null ],
    [ "Présentation du projet", "index.html#autotoc_md2925", null ],
    [ "Documentation technique", "index.html#autotoc_md2927", null ],
    [ "Fonctionnalités principales", "index.html#autotoc_md2928", [
      [ "Boîtier de mesure Raspberry Pi", "index.html#autotoc_md2929", null ],
      [ "Serveur de supervision", "index.html#autotoc_md2930", null ]
    ] ],
    [ "Architecture du projet", "index.html#autotoc_md2932", null ],
    [ "Technologies utilisées", "index.html#autotoc_md2934", [
      [ "Matériel", "index.html#autotoc_md2935", null ],
      [ "Logiciels", "index.html#autotoc_md2936", null ]
    ] ],
    [ "Structure du projet", "index.html#autotoc_md2938", null ],
    [ "Topics MQTT utilisés", "index.html#autotoc_md2940", [
      [ "Annonce des boîtiers", "index.html#autotoc_md2941", null ],
      [ "Statut des boîtiers", "index.html#autotoc_md2942", null ],
      [ "Configuration des boîtiers", "index.html#autotoc_md2943", null ],
      [ "Commandes envoyées aux boîtiers", "index.html#autotoc_md2944", null ],
      [ "Publication des mesures", "index.html#autotoc_md2945", null ]
    ] ],
    [ "Base de données", "index.html#autotoc_md2947", [
      [ "Tables principales", "index.html#autotoc_md2948", null ]
    ] ],
    [ "Installation du projet", "index.html#autotoc_md2950", [
      [ "Clonage du dépôt", "index.html#autotoc_md2951", null ]
    ] ],
    [ "Installation des dépendances Python", "index.html#autotoc_md2953", [
      [ "Création d’un environnement virtuel", "index.html#autotoc_md2954", null ],
      [ "Activation", "index.html#autotoc_md2955", null ],
      [ "Installation des dépendances", "index.html#autotoc_md2956", null ]
    ] ],
    [ "Services systemd", "index.html#autotoc_md2958", [
      [ "Services du Raspberry Pi", "index.html#autotoc_md2959", null ],
      [ "Commandes utiles", "index.html#autotoc_md2960", [
        [ "Démarrer le service", "index.html#autotoc_md2961", null ],
        [ "Vérifier le statut", "index.html#autotoc_md2962", null ],
        [ "Lire les logs", "index.html#autotoc_md2963", null ]
      ] ],
      [ "Services du serveur de monitoring", "index.html#autotoc_md2965", null ],
      [ "Commandes utiles", "index.html#autotoc_md2966", [
        [ "Vérifier un service", "index.html#autotoc_md2967", null ],
        [ "Lire les logs", "index.html#autotoc_md2968", null ],
        [ "Redémarrer un service", "index.html#autotoc_md2969", null ]
      ] ]
    ] ],
    [ "Tests MQTT", "index.html#autotoc_md2971", [
      [ "Écoute des mesures", "index.html#autotoc_md2972", null ],
      [ "Écoute des annonces", "index.html#autotoc_md2973", null ],
      [ "Écoute des statuts", "index.html#autotoc_md2974", null ],
      [ "Envoi d’une commande START", "index.html#autotoc_md2975", null ],
      [ "Envoi d’une commande STOP", "index.html#autotoc_md2976", null ]
    ] ],
    [ "Sécurité", "index.html#autotoc_md2978", null ],
    [ "Documentation", "index.html#autotoc_md2980", [
      [ "Documentation Doxygen", "index.html#autotoc_md2981", null ],
      [ "Documentation SysML", "index.html#autotoc_md2982", null ]
    ] ],
    [ "Auteur", "index.html#autotoc_md2984", null ],
    [ "Licence", "index.html#autotoc_md2986", null ],
    [ "============================================================", "md__8gitlab-ci.html", [
      [ "Pipeline CI/CD - Projet e6mqa", "md__8gitlab-ci.html#autotoc_md1", null ],
      [ "============================================================", "md__8gitlab-ci.html#autotoc_md2", null ],
      [ "Objectifs :", "md__8gitlab-ci.html#autotoc_md3", null ],
      [ "- vérifier la qualité du code Python ;", "md__8gitlab-ci.html#autotoc_md4", null ],
      [ "- contrôler la syntaxe des fichiers Python ;", "md__8gitlab-ci.html#autotoc_md5", null ],
      [ "- exécuter les tests logiciels compatibles avec GitLab CI ;", "md__8gitlab-ci.html#autotoc_md6", null ],
      [ "- détecter les fichiers sensibles ;", "md__8gitlab-ci.html#autotoc_md7", null ],
      [ "- lancer les analyses de sécurité GitLab ;", "md__8gitlab-ci.html#autotoc_md8", null ],
      [ "- générer et publier la documentation Doxygen avec GitLab Pages.", "md__8gitlab-ci.html#autotoc_md9", null ],
      [ "============================================================", "md__8gitlab-ci.html#autotoc_md10", null ],
      [ "Cache pip utilisé pour accélérer les installations Python.", "md__8gitlab-ci.html#autotoc_md11", null ],
      [ "Chemins Python nécessaires pour retrouver les modules du projet pendant les tests.", "md__8gitlab-ci.html#autotoc_md12", null ],
      [ "Profondeur maximale utilisée par certains analyseurs de sécurité GitLab.", "md__8gitlab-ci.html#autotoc_md13", null ],
      [ "Analyse statique de sécurité du code source.", "md__8gitlab-ci.html#autotoc_md14", null ],
      [ "Détection de secrets : mots de passe, clés privées, tokens ou certificats oubliés.", "md__8gitlab-ci.html#autotoc_md15", null ],
      [ "============================================================", "md__8gitlab-ci.html#autotoc_md16", null ],
      [ "Qualité du code Python", "md__8gitlab-ci.html#autotoc_md17", null ],
      [ "============================================================", "md__8gitlab-ci.html#autotoc_md18", null ],
      [ "Vérifie les règles définies dans pyproject.toml.", "md__8gitlab-ci.html#autotoc_md19", null ],
      [ "Vérifie que les fichiers Python sont syntaxiquement valides.", "md__8gitlab-ci.html#autotoc_md20", null ],
      [ "============================================================", "md__8gitlab-ci.html#autotoc_md21", null ],
      [ "Tests logiciels", "md__8gitlab-ci.html#autotoc_md22", null ],
      [ "============================================================", "md__8gitlab-ci.html#autotoc_md23", null ],
      [ "Installe les dépendances du projet si requirements.txt existe.", "md__8gitlab-ci.html#autotoc_md24", null ],
      [ "Installe les dépendances nécessaires aux tests logiciels en CI.", "md__8gitlab-ci.html#autotoc_md25", null ],
      [ "Les tests matériels *_materiel.py sont ignorés en CI.", "md__8gitlab-ci.html#autotoc_md26", null ],
      [ "Ils nécessitent le Raspberry Pi, les GPIO ou le capteur SGP30.", "md__8gitlab-ci.html#autotoc_md27", null ],
      [ "============================================================", "md__8gitlab-ci.html#autotoc_md28", null ],
      [ "Contrôle des fichiers sensibles", "md__8gitlab-ci.html#autotoc_md29", null ],
      [ "============================================================", "md__8gitlab-ci.html#autotoc_md30", null ],
      [ "============================================================", "md__8gitlab-ci.html#autotoc_md31", null ],
      [ "Documentation Doxygen publiée avec GitLab Pages", "md__8gitlab-ci.html#autotoc_md32", null ],
      [ "============================================================", "md__8gitlab-ci.html#autotoc_md33", null ],
      [ "============================================================", "md__8gitlab-ci.html#autotoc_md34", null ],
      [ "Aide au déploiement manuel", "md__8gitlab-ci.html#autotoc_md35", null ],
      [ "============================================================", "md__8gitlab-ci.html#autotoc_md36", null ]
    ] ],
    [ "tests", "md__code_2qai_2scripts_2testsunitaires_2tests.html", null ],
    [ "Guide d’installation du système de mesure de la qualité de l’air intérieur", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html", [
      [ "Projet BTS CIEL – Option IR", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md307", [
        [ "Jean‑Michel Perra – Session 2026", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md308", null ]
      ] ],
      [ "1. Présentation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md310", [
        [ "1.1 Objectif du document", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md311", null ]
      ] ],
      [ "2. Architecture générale", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md313", null ],
      [ "3. Installation de Proxmox VE", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md315", [
        [ "3.1 Préparation du serveur", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md316", null ],
        [ "3.2 Installation de Proxmox", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md318", [
          [ "Téléchargement de l’ISO", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md319", null ],
          [ "Installation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md320", null ]
        ] ],
        [ "3.3 Configuration réseau Proxmox", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md322", null ],
        [ "3.4 Installation des points d’accès Wi‑Fi", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md324", [
          [ "Installation des paquets", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md325", null ],
          [ "Activation des services", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md327", null ]
        ] ],
        [ "3.5 Configuration NAT et routage", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md329", null ]
      ] ],
      [ "4. Installation de la machine virtuelle vmMonitoring", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md331", [
        [ "4.1 Présentation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md332", null ]
      ] ],
      [ "5. Installation Debian vmMonitoring", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md334", [
        [ "5.1 Installation système", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md335", null ],
        [ "5.2 Installation Python", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md337", [
          [ "Installation des dépendances", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md339", null ]
        ] ],
        [ "5.3 Création de l’environnement virtuel", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md341", null ]
      ] ],
      [ "6. Installation Mosquitto MQTT", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md343", [
        [ "6.1 Installation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md344", null ],
        [ "6.2 Configuration TLS", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md346", null ],
        [ "6.3 Configuration ACL", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md348", null ],
        [ "6.4 Activation du service", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md350", null ],
        [ "6.5 Vérification MQTT", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md352", null ]
      ] ],
      [ "7. Installation MariaDB", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md354", [
        [ "7.1 Installation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md355", null ],
        [ "7.2 Sécurisation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md357", null ],
        [ "7.3 Création de la base", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md359", null ],
        [ "7.4 Import de la structure", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md361", null ]
      ] ],
      [ "8. Installation Node‑RED", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md363", [
        [ "8.1 Installation Node.js", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md364", null ],
        [ "8.2 Installation Node‑RED", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md366", null ],
        [ "8.3 Instances Node‑RED", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md368", null ],
        [ "8.4 Services systemd", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md370", null ]
      ] ],
      [ "9. Installation Apache2", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md372", [
        [ "9.1 Installation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md373", null ],
        [ "9.2 Activation HTTPS", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md375", null ],
        [ "9.3 Ports utilisés", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md377", null ]
      ] ],
      [ "10. Installation des services Python QAI", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md379", [
        [ "10.1 Services utilisés", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md380", null ],
        [ "10.2 Exemple de service systemd", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md382", null ],
        [ "10.3 Activation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md384", null ]
      ] ],
      [ "11. Installation du serveur de réplication", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md386", [
        [ "11.1 Présentation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md387", null ],
        [ "11.2 Installation MariaDB", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md389", null ],
        [ "11.3 Configuration réplication", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md391", null ]
      ] ],
      [ "12. Installation du Raspberry Pi QAI", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md393", [
        [ "12.1 Présentation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md394", null ],
        [ "12.2 Installation système", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md396", null ],
        [ "12.3 Installation des paquets", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md398", null ],
        [ "12.4 Installation des dépendances Python", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md400", null ]
      ] ],
      [ "13. Installation matérielle Raspberry Pi", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md402", [
        [ "13.1 Raccordement du capteur SGP30", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md403", null ],
        [ "13.2 Activation I2C", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md405", null ],
        [ "13.3 Vérification du capteur", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md407", null ]
      ] ],
      [ "14. Installation du service QAI", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md409", [
        [ "14.1 Service systemd", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md410", null ],
        [ "14.2 Exemple de configuration", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md412", null ],
        [ "14.3 Activation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md414", null ]
      ] ],
      [ "15. Configuration réseau Raspberry Pi", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md416", null ],
      [ "16. Sécurisation des systèmes", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md418", [
        [ "16.1 Pare‑feu UFW", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md419", null ],
        [ "16.2 Fail2Ban", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md421", null ],
        [ "16.3 MQTT TLS", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md423", null ],
        [ "16.4 Séparation réseau", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md425", null ]
      ] ],
      [ "17. Vérifications finales", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md427", [
        [ "17.1 Vérification des services", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md428", null ],
        [ "17.2 Vérification MQTT", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md430", null ],
        [ "17.3 Vérification Node‑RED", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md432", null ],
        [ "17.4 Vérification MariaDB", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md434", null ]
      ] ],
      [ "18. Sauvegarde et maintenance", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md436", [
        [ "18.1 Sauvegardes Proxmox", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md437", null ],
        [ "18.2 Journaux systemd", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md439", null ],
        [ "18.3 Mises à jour système", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md441", null ]
      ] ],
      [ "19. Conclusion", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md443", null ]
    ] ],
    [ "Installation et configuration de Zabbix Agent 2 sous Debian 13 (Trixie)", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md126", null ],
      [ "Installation de l'agent", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md128", null ],
      [ "Configuration de l'agent", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md130", [
        [ "Description des paramètres", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md131", null ]
      ] ],
      [ "Activation du service", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md133", null ],
      [ "Vérification du service", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md135", null ],
      [ "Vérification de la configuration", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md137", null ],
      [ "Vérification de l'écoute réseau", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md139", null ],
      [ "Configuration du pare-feu", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md141", null ],
      [ "Vérification des métriques", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md143", null ],
      [ "Vérification des journaux", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md145", null ],
      [ "Vérification de la communication avec le serveur", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md147", null ],
      [ "Vérification dans l'interface Zabbix", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md149", null ],
      [ "Contrôle complet", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md151", null ]
    ] ],
    [ "Fiche AIDE (Advanced Intrusion Detection Environment)", "md__docs_2_manuel___maintenance_2commun_2__aide.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md38", null ],
      [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md40", [
        [ "Mise à jour du système", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md41", null ],
        [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md42", null ],
        [ "Vérification de l'installation", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md43", null ]
      ] ],
      [ "Initialisation de la base", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md45", [
        [ "Création de la base d'intégrité", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md46", null ],
        [ "Activation de la base", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md47", null ],
        [ "Vérification", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md48", null ]
      ] ],
      [ "Configuration", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md50", [
        [ "Fichier principal", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md51", null ],
        [ "Répertoire des règles", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md52", null ],
        [ "Paramètres supplémentaires", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md53", null ]
      ] ],
      [ "Vérification de l'intégrité", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md55", [
        [ "Contrôle complet", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md56", null ],
        [ "Recherche d'un fichier particulier", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md58", null ],
        [ "Vérifier plusieurs fichiers", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md60", null ]
      ] ],
      [ "Mise à jour de la base", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md62", null ],
      [ "Exécution automatique sur Raspberry", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md64", [
        [ "Timer systemd", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md65", null ],
        [ "Afficher les timers", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md67", null ],
        [ "Vérifier les exécutions précédentes", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md69", null ],
        [ "Exécuter immédiatement un contrôle", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md71", null ]
      ] ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md73", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md74", null ],
        [ "Règles", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md75", null ],
        [ "Base d'intégrité", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md76", null ],
        [ "Nouvelle base", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md77", null ],
        [ "Contrôle quotidien", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md78", null ],
        [ "Timer systemd", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md79", null ]
      ] ],
      [ "Utilisation en cybersécurité", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md81", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md83", null ]
    ] ],
    [ "Fiche configuration et explication du service auditd", "md__docs_2_manuel___maintenance_2commun_2__auditd.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md152", null ],
      [ "1. Installation du service auditd", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md154", [
        [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md155", null ],
        [ "Vérification du service", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md156", null ]
      ] ],
      [ "2. Vérification de l'état d'audit", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md158", [
        [ "Commande", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md159", null ],
        [ "Résultat observé", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md160", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md161", null ]
      ] ],
      [ "3. Configuration principale du service", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md163", [
        [ "Paramètres importants observés", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md164", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md165", null ]
      ] ],
      [ "4. Fichier de règles du projet QAI", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md167", [
        [ "Contenu du fichier", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md168", null ]
      ] ],
      [ "5. Explication des règles d'audit", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md170", [
        [ "Surveillance des comptes utilisateurs", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md171", null ],
        [ "Surveillance des droits sudo", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md173", null ],
        [ "Surveillance de la configuration SSH", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md175", null ],
        [ "Surveillance du pare-feu UFW", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md177", null ],
        [ "Surveillance de Fail2ban", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md179", null ],
        [ "Surveillance des services systemd", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md181", null ],
        [ "Surveillance des journaux d'authentification", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md183", null ]
      ] ],
      [ "6. Chargement des règles", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md185", [
        [ "Commande", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md186", null ],
        [ "Redémarrage du service", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md187", null ],
        [ "Résultat observé", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md188", null ]
      ] ],
      [ "7. Vérification des règles actives", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md190", [
        [ "Commande", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md191", null ]
      ] ],
      [ "8. Recherche dans les événements d'audit", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md193", [
        [ "Rechercher les événements liés à SSH", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md194", null ],
        [ "Rechercher les événements liés au pare-feu", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md196", null ],
        [ "Rechercher les événements liés aux comptes utilisateurs", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md198", null ],
        [ "Rechercher les événements liés aux droits sudo", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md200", null ]
      ] ],
      [ "9. Analyse des résultats observés", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md202", null ],
      [ "10. Intérêt pour la sécurité", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md204", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md224", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md226", null ],
        [ "Commandes utiles", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md229", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md242", null ]
    ] ],
    [ "Fiche debsums", "md__docs_2_manuel___maintenance_2commun_2__debsum.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md86", null ],
      [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md88", [
        [ "Mise à jour du système", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md89", null ],
        [ "Installation de debsums", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md90", null ],
        [ "Vérification de l'installation", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md91", null ]
      ] ],
      [ "Vérification de l'intégrité du système", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md93", [
        [ "Vérifier tous les paquets", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md94", null ],
        [ "Afficher uniquement les erreurs", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md96", null ],
        [ "Vérifier un paquet spécifique", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md98", null ],
        [ "Rechercher les fichiers manquants", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md100", null ],
        [ "Vérifier uniquement les fichiers de configuration", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md102", null ]
      ] ],
      [ "Analyse des résultats", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md104", [
        [ "Aucun résultat", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md105", null ],
        [ "Fichier modifié", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md107", null ],
        [ "Fichier manquant", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md109", null ]
      ] ],
      [ "Réinstallation d'un paquet compromis", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md111", null ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md113", [
        [ "Exécutable", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md114", null ],
        [ "Documentation", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md115", null ],
        [ "Base de données des paquets", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md116", null ],
        [ "Page de manuel", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md117", null ]
      ] ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md120", [
        [ "Commandes essentielles", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md121", null ],
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md122", null ]
      ] ],
      [ "Utilisation en cybersécurité", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md124", null ]
    ] ],
    [ "Fiche durcissement complémentaire du système", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md205", null ],
      [ "Suppression des services inutiles", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md207", [
        [ "Objectif", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md208", null ],
        [ "Suppression d'Exim4", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md210", [
          [ "Désinstallation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md211", null ],
          [ "Vérification", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md212", null ]
        ] ],
        [ "Suppression d'Avahi", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md214", [
          [ "Désactivation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md215", null ],
          [ "Désinstallation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md216", null ],
          [ "Vérification", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md217", null ]
        ] ]
      ] ],
      [ "Désactivation de protocoles réseau rarement utilisés", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md219", [
        [ "Objectif", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md220", null ],
        [ "Configuration", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md222", null ],
        [ "Vérification", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md227", null ],
        [ "Fichier important", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md230", null ]
      ] ],
      [ "Mise en place d'AppArmor", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md232", [
        [ "Objectif", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md233", null ],
        [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md235", null ],
        [ "Activation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md237", null ],
        [ "Vérification", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md239", null ],
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md243", null ]
      ] ],
      [ "Mise en place d'AIDE", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md245", [
        [ "Objectif", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md246", null ],
        [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md248", null ],
        [ "Initialisation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md250", null ],
        [ "Contrôle d'intégrité", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md252", null ],
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md254", null ]
      ] ],
      [ "Outils complémentaires de surveillance", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md256", [
        [ "Objectif", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md257", null ],
        [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md259", null ],
        [ "RKHunter", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md261", [
          [ "Initialisation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md262", null ],
          [ "Analyse", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md263", null ]
        ] ],
        [ "Debsums", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md265", [
          [ "Vérification", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md266", null ]
        ] ],
        [ "Needrestart", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md268", [
          [ "Exécution", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md269", null ]
        ] ],
        [ "Apt-listchanges", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md271", null ],
        [ "Apt-listbugs", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md273", null ],
        [ "Sysstat", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md275", [
          [ "Activation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md276", null ]
        ] ]
      ] ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md278", null ],
      [ "À retenir", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md280", null ]
    ] ],
    [ "Installation et configuration de GLPI Agent sous Debian 13", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md282", null ],
      [ "Vérification de l'installation", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md284", null ],
      [ "Vérification du service", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md286", null ],
      [ "Configuration du serveur GLPI", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md288", [
        [ "Description des paramètres", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md289", null ]
      ] ],
      [ "Vérifier la configuration appliquée", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md291", null ],
      [ "Récupération de l'empreinte SSL (Fingerprint)", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md293", null ],
      [ "Conversion au format GLPI Agent", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md295", null ],
      [ "Modification de la configuration", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md297", null ],
      [ "Redémarrage du service", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md299", null ],
      [ "Forcer un inventaire", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md301", null ],
      [ "Vérification dans GLPI", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md303", null ],
      [ "Vérification finale", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md305", null ]
    ] ],
    [ "Fiche politique de mots de passe", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md446", null ],
      [ "1. Installation du module de contrôle des mots de passe", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md452", [
        [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md453", null ],
        [ "Vérification", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md454", null ]
      ] ],
      [ "2. Configuration de la complexité des mots de passe", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md458", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md460", null ],
        [ "Longueur minimale", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md462", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md463", null ]
        ] ],
        [ "Présence obligatoire d'un chiffre", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md467", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md468", null ]
        ] ],
        [ "Présence obligatoire d'une lettre majuscule", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md470", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md471", null ]
        ] ],
        [ "Présence obligatoire d'une lettre minuscule", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md475", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md477", null ]
        ] ],
        [ "Présence obligatoire d'un caractère spécial", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md480", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md481", null ]
        ] ],
        [ "Nombre de tentatives autorisées", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md484", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md486", null ]
        ] ]
      ] ],
      [ "3. Configuration PAM", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md489", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md492", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md494", null ]
        ] ]
      ] ],
      [ "4. Sécurisation du stockage des mots de passe", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md497", [
        [ "Utilisation de Yescrypt", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md499", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md500", null ]
        ] ]
      ] ],
      [ "5. Politique d'expiration des mots de passe", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md502", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md503", null ],
        [ "Durée maximale de validité", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md505", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md506", null ]
        ] ],
        [ "Délai minimum entre deux changements", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md508", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md509", null ]
        ] ],
        [ "Avertissement avant expiration", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md511", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md512", null ]
        ] ]
      ] ],
      [ "6. Permissions par défaut", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md515", [
        [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md518", null ]
      ] ],
      [ "7. Application de la politique à un compte", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md520", null ],
      [ "8. Vérification de la configuration", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md523", [
        [ "Vérification de pwquality", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md525", null ],
        [ "Vérification de PAM", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md528", null ],
        [ "Vérification de l'algorithme de hachage", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md530", null ],
        [ "Vérification de la politique globale", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md532", null ],
        [ "Vérification d'un compte", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md534", null ]
      ] ],
      [ "Intérêt pour la sécurité", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md539", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md545", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md547", null ],
        [ "Commandes utiles", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md549", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md553", null ]
    ] ],
    [ "Fiche installation, configuration et paramétrage de RKHunter", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1456", null ],
      [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1460", null ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1466", null ],
      [ "Configuration retenue", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1495", null ],
      [ "Contrôle de la configuration", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1502", null ],
      [ "Initialisation de la base d'empreintes", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1505", null ],
      [ "Mise à jour de la base de signatures", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1507", null ],
      [ "Analyse manuelle", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1509", null ],
      [ "Automatisation quotidienne", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1512", null ],
      [ "Vérification du service Cron", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1515", null ],
      [ "Consultation des journaux", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1519", null ],
      [ "Alertes courantes", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1524", [
        [ "Fichiers système modifiés", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1526", null ],
        [ "Utilisateurs ajoutés", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1533", null ],
        [ "Fichier caché détecté", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1540", null ]
      ] ],
      [ "Bonnes pratiques", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1542", null ],
      [ "Récapitulatif des fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1544", [
        [ "Résultat attendu", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md1545", null ]
      ] ]
    ] ],
    [ "Fiche configuration de la centralisation et de l'archivage des journaux", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md447", null ],
      [ "1. Architecture", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md451", null ],
      [ "2. Installation des services", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md457", [
        [ "Installation de Rsyslog", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md459", null ],
        [ "Installation de Logrotate", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md465", null ]
      ] ],
      [ "3. Fichiers de configuration", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md474", [
        [ "Configuration principale Rsyslog", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md476", null ],
        [ "Configuration de centralisation", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md478", null ],
        [ "Journal dédié UFW", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md482", null ],
        [ "Autorité de certification", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md485", null ],
        [ "Configuration générale Logrotate", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md488", null ],
        [ "Configurations spécifiques", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md490", null ]
      ] ],
      [ "4. Journaux enregistrés localement", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md493", [
        [ "Journaux système", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md495", null ],
        [ "Journaux de sécurité", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md516", null ],
        [ "Journaux applicatifs", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md526", null ]
      ] ],
      [ "5. Mise en place de la centralisation TLS", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md536", [
        [ "Création du répertoire des certificats", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md537", null ],
        [ "Création du fichier de configuration", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md541", null ],
        [ "Explication de la configuration", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md544", [
          [ "Chiffrement TLS", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md546", null ],
          [ "Autorité de certification", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md548", null ],
          [ "Serveur distant", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md550", null ],
          [ "Port TLS", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md551", null ],
          [ "Authentification", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md554", null ],
          [ "File d'attente locale", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md555", null ],
          [ "Sauvegarde à l'arrêt", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md556", null ],
          [ "Reconnexion automatique", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md557", null ]
        ] ],
        [ "Vérification de la configuration", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md559", null ],
        [ "Redémarrage du service", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md561", null ],
        [ "Vérification de la connexion TLS", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md563", null ],
        [ "Test de transmission", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md565", null ]
      ] ],
      [ "6. Journal dédié au pare-feu", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md567", null ],
      [ "7. Rotation des journaux avec Logrotate", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md570", [
        [ "Configuration générale", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md571", null ]
      ] ],
      [ "8. Rotation des journaux système", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md574", null ],
      [ "9. Rotation des journaux de sécurité", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md578", [
        [ "Fail2Ban", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md579", null ],
        [ "UFW", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md581", null ],
        [ "RKHunter", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md583", null ]
      ] ],
      [ "10. Rotation des journaux applicatifs", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md585", [
        [ "Mosquitto", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md586", null ],
        [ "Zabbix", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md588", null ],
        [ "Exemple personnalisé", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md591", null ]
      ] ],
      [ "11. Vérifications", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md594", [
        [ "Vérifier la configuration Rsyslog", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md595", null ],
        [ "Vérifier le service", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md597", null ],
        [ "Vérifier la connexion TLS", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md599", null ],
        [ "Vérifier les rotations", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md601", null ],
        [ "Vérifier les archives", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md603", null ],
        [ "Générer un événement de test", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md606", null ]
      ] ],
      [ "12. Dépannage", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md609", null ],
      [ "Intérêt pour la sécurité", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md612", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md614", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md615", null ],
        [ "Commandes utiles", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md616", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md617", null ]
    ] ],
    [ "Fiche sysstat", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md692", null ],
      [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md694", [
        [ "Mise à jour du système", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md695", null ],
        [ "Installation de sysstat", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md696", null ],
        [ "Vérification de l'installation", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md697", null ]
      ] ],
      [ "Activation de la collecte", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md699", null ],
      [ "Consultation des statistiques", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md701", [
        [ "Charge CPU en temps réel", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md702", null ],
        [ "Utilisation mémoire", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md704", null ],
        [ "Activité des disques", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md706", null ],
        [ "Activité réseau", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md709", null ],
        [ "Charge système", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md712", null ]
      ] ],
      [ "Utilisation de iostat", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md714", [
        [ "Statistiques CPU et disque", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md716", null ],
        [ "Actualisation toutes les 2 secondes", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md719", null ],
        [ "Affichage détaillé", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md721", null ]
      ] ],
      [ "Utilisation de mpstat", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md723", [
        [ "Statistiques globales CPU", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md724", null ],
        [ "Statistiques par cœur", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md726", null ],
        [ "Actualisation toutes les secondes", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md730", null ]
      ] ],
      [ "Utilisation de pidstat", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md732", [
        [ "Surveillance des processus", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md734", null ],
        [ "Utilisation CPU par processus", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md737", null ],
        [ "Utilisation mémoire", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md739", null ],
        [ "Entrées/sorties disque", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md741", null ]
      ] ],
      [ "Consultation des données historiques", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md743", [
        [ "Afficher les statistiques d'hier", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md745", null ],
        [ "Afficher les statistiques d'un jour précis", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md747", null ]
      ] ],
      [ "Export des données", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md749", [
        [ "Format CSV", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md750", null ],
        [ "Format JSON", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md752", null ],
        [ "Format XML", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md754", null ]
      ] ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md756", [
        [ "Configuration principale", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md757", null ],
        [ "Service systemd", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md759", null ],
        [ "Données collectées", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md761", null ],
        [ "Documentation", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md763", null ]
      ] ],
      [ "Analyse des performances", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md765", [
        [ "Utilisation CPU élevée", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md766", null ],
        [ "Saturation mémoire", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md768", null ],
        [ "Saturation disque", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md770", null ]
      ] ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md772", [
        [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md773", null ],
        [ "Commandes essentielles", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md774", null ],
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md775", null ]
      ] ],
      [ "Utilisation en cybersécurité", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md777", null ]
    ] ],
    [ "Fiche Mise à jour automatique de sécurité avec unattended-upgrades", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md661", null ],
      [ "1. Installation du service", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md663", [
        [ "Installation du paquet", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md664", null ],
        [ "Activation des mises à jour automatiques", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md665", null ]
      ] ],
      [ "2. Configuration", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md667", [
        [ "Configuration principale", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md668", null ],
        [ "Planification automatique", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md670", [
          [ "Signification des paramètres", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md671", null ]
        ] ]
      ] ],
      [ "3. Fonctionnement", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md673", null ],
      [ "4. Vérification du fonctionnement", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md675", [
        [ "Vérification du service", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md676", [
          [ "Analyse", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md677", null ]
        ] ],
        [ "Vérification des journaux", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md679", [
          [ "Analyse", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md680", null ]
        ] ],
        [ "Test en mode simulation", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md682", [
          [ "Analyse", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md683", null ]
        ] ]
      ] ],
      [ "5. Intérêt pour la sécurité", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md685", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md687", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md688", null ],
        [ "Commandes utiles", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md689", null ],
        [ "Conclusion", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md690", null ]
      ] ]
    ] ],
    [ "Fichiers de configuration du serveur opti2", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__fichiers__configuration__reseaux.html", null ],
    [ "Fiche installation et configuration du serveur opti2 pour le réseau et le routage", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html", [
      [ "1. Architecture retenue", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md790", null ],
      [ "2. Schéma de routage", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md793", null ],
      [ "3. Politique de filtrage", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md795", [
        [ "Objectif", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md788", null ],
        [ "Matrice des flux", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md796", null ]
      ] ],
      [ "4. Dépendances logicielles", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md798", null ],
      [ "5. Configuration réseau", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md800", [
        [ "Fichier", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md801", null ],
        [ "Configuration", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md802", null ]
      ] ],
      [ "6. Activation du routage", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md804", null ],
      [ "7. Configuration Wi-Fi", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md806", [
        [ "SSID", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md807", null ],
        [ "Fichiers", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md808", null ]
      ] ],
      [ "8. Services hostapd", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md810", null ],
      [ "9. Configuration DHCP et DNS", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md812", [
        [ "Fichier", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md813", null ],
        [ "Plages DHCP", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md814", null ]
      ] ],
      [ "10. Configuration nftables", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md816", [
        [ "Fichier", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md817", null ]
      ] ],
      [ "11. NAT", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md819", null ],
      [ "12. Vérifications", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md821", null ],
      [ "13. Fichiers de configuration", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md823", null ],
      [ "14. Sauvegarde", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md825", null ]
    ] ],
    [ "Fiche configuration de Fail2Ban", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1296", null ],
      [ "2. Architecture", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1298", [
        [ "Service système", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1299", null ],
        [ "Processus principal", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1300", null ],
        [ "Service protégé", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1301", null ],
        [ "Pare-feu utilisé", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1302", null ]
      ] ],
      [ "3. Fonctionnement", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1305", null ],
      [ "4. Configuration observée", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1308", [
        [ "État du service", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1309", null ],
        [ "Jails actives", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1311", null ],
        [ "Jail configurée", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1313", null ]
      ] ],
      [ "5. Fichiers de configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1316", [
        [ "Configuration principale", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1318", null ],
        [ "Configuration locale", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1320", null ]
      ] ],
      [ "6. Vérification du fonctionnement", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1324", [
        [ "État général", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1325", null ],
        [ "Détails de la jail SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1326", null ]
      ] ],
      [ "7. Consultation des journaux", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1331", [
        [ "Journal du service", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1332", null ],
        [ "Journal SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1334", null ],
        [ "Journal d'authentification", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1335", null ]
      ] ],
      [ "8. Administration", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1340", [
        [ "Redémarrer le service", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1341", null ],
        [ "Recharger la configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1343", null ],
        [ "Vérifier l'activation au démarrage", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1344", null ]
      ] ],
      [ "9. Gestion des bannissements", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1346", [
        [ "Afficher les adresses bannies", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1347", null ],
        [ "Débannir une adresse IP", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1348", null ],
        [ "Bannir manuellement une adresse IP", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1349", null ],
        [ "Débannir une adresse IP", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1350", null ],
        [ "Réinitialiser tous les bannissements", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1351", null ]
      ] ],
      [ "10. Test de fonctionnement", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1353", [
        [ "Depuis une autre machine", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1354", null ]
      ] ],
      [ "11. Interaction avec les autres mécanismes de sécurité", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1360", [
        [ "SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1362", null ],
        [ "UFW", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1363", null ],
        [ "Auditd", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1366", null ],
        [ "Journald et Rsyslog", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1367", null ]
      ] ],
      [ "12. Procédure de contrôle", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1371", [
        [ "Vérifier que le service est actif", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1373", null ],
        [ "Vérifier les jails", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1375", null ],
        [ "Vérifier la jail SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1376", null ],
        [ "Consulter les journaux", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1377", null ],
        [ "Vérifier les règles UFW", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1379", null ]
      ] ],
      [ "13. Intérêt dans le projet QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1381", null ]
    ] ],
    [ "Fiche installation de Raspberry Pi OS (Debian 13)", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1563", null ],
      [ "Matériel nécessaire", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1565", [
        [ "Équipements", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1566", null ]
      ] ],
      [ "Téléchargement de Raspberry Pi Imager", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1568", [
        [ "Téléchargement", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1569", null ]
      ] ],
      [ "Préparation de la carte microSD", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1571", [
        [ "Sélection du système", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1572", null ],
        [ "Sélection du stockage", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1574", null ],
        [ "Paramètres avancés", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1576", [
          [ "Nom d'hôte", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1577", null ],
          [ "Utilisateur", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1578", null ],
          [ "Configuration SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1579", null ],
          [ "Fuseau horaire", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1580", null ],
          [ "Clavier", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1581", null ],
          [ "Réseau Wi-Fi", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1582", null ]
        ] ],
        [ "Écriture de la carte", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1584", null ]
      ] ],
      [ "Premier démarrage", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1586", [
        [ "Insertion de la carte", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1587", null ],
        [ "Vérification de l'adresse IP", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1589", null ]
      ] ],
      [ "Première connexion SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1591", [
        [ "Connexion", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1592", null ],
        [ "Vérification de la version du système", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1594", null ]
      ] ],
      [ "Mise à jour du système", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1596", [
        [ "Actualisation des dépôts", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1597", null ],
        [ "Mise à niveau", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1599", null ],
        [ "Nettoyage", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1601", null ]
      ] ],
      [ "Vérification du matériel", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1603", [
        [ "Version du noyau", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1604", null ],
        [ "Informations processeur", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1606", null ],
        [ "Mémoire", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1608", null ],
        [ "Stockage", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1610", null ]
      ] ],
      [ "Installation des outils de base", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1612", [
        [ "Paquets recommandés", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1613", null ]
      ] ],
      [ "Vérification réseau", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1615", [
        [ "Interfaces réseau", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1616", null ],
        [ "Passerelle", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1618", null ],
        [ "Résolution DNS", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1620", null ]
      ] ],
      [ "Vérification SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1622", [
        [ "État du service", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1623", null ],
        [ "Activation automatique", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1625", null ]
      ] ],
      [ "Vérifications finales", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1627", null ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1629", null ],
      [ "Étapes suivantes", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1631", null ]
    ] ],
    [ "Configuration et vérification MQTT du boîtier QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md861", null ],
      [ "Installation des outils MQTT", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md863", [
        [ "Mise à jour du système", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md864", null ],
        [ "Installation des clients MQTT", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md865", null ]
      ] ],
      [ "Installation du certificat TLS", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md867", [
        [ "Création du répertoire", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md868", null ],
        [ "Copie du certificat depuis vmmonitoring", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md869", null ]
      ] ],
      [ "Configuration MQTT", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md871", null ],
      [ "Vérification du certificat", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md873", [
        [ "Présence du certificat", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md874", null ],
        [ "Vérification du certificat", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md875", null ],
        [ "Vérification de la date d'expiration", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md876", null ]
      ] ],
      [ "Vérification réseau", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md878", [
        [ "Résolution DNS", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md879", null ],
        [ "Test de connectivité", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md880", null ],
        [ "Vérification du port MQTT", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md881", null ]
      ] ],
      [ "Vérification TLS", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md883", null ],
      [ "Vérification MQTT", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md885", [
        [ "Publication d'un message de test", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md886", null ],
        [ "Vérification depuis le serveur", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md888", null ]
      ] ],
      [ "Topics MQTT utilisés", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md890", null ],
      [ "Vérification des paquets installés", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md892", null ],
      [ "Vérification du service QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md894", null ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md896", null ]
    ] ],
    [ "Fiche configuration de la synchronisation horaire NTP", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1792", null ],
      [ "2. Service utilisé", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1794", [
        [ "Vérifier l'état du service", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1796", null ],
        [ "Vérifier son activation au démarrage", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1797", null ]
      ] ],
      [ "3. Fichier de configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1799", null ],
      [ "4. Configuration du serveur NTP", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1803", [
        [ "Explications", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1805", null ],
        [ "Serveur principal", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1824", null ],
        [ "Serveur de secours", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1825", null ]
      ] ],
      [ "5. Application de la configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1827", null ],
      [ "6. Vérification de la synchronisation", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1831", [
        [ "Vérification générale", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1832", null ],
        [ "Vérification détaillée", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1838", null ]
      ] ],
      [ "7. Vérification de la configuration active", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1841", null ],
      [ "8. Vérification de la résolution DNS", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1843", [
        [ "Vérification DNS", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1847", null ],
        [ "Test réseau", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1849", null ]
      ] ],
      [ "9. Consultation des journaux", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1854", null ],
      [ "10. Procédure de dépannage", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1860", [
        [ "Vérifier la connectivité réseau", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1862", null ],
        [ "Vérifier la résolution DNS", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1864", null ],
        [ "Vérifier le service", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1865", null ],
        [ "Redémarrer le service", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1866", null ],
        [ "Vérifier la synchronisation", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1868", null ]
      ] ],
      [ "11. Procédure de contrôle périodique", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1884", [
        [ "Vérifier que l'horloge est synchronisée", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1887", null ],
        [ "Vérifier le serveur utilisé", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1889", null ],
        [ "Vérifier les journaux", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1892", null ]
      ] ],
      [ "12. Intérêt dans le projet QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1899", null ]
    ] ],
    [ "Fiche installation de Python 3.15 et des bibliothèques du projet QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md970", null ],
      [ "Objectifs", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md972", null ],
      [ "Vérification du Python système", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md974", null ],
      [ "Installation de Python 3.15 dans /opt", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md976", null ],
      [ "Pourquoi ne pas remplacer le Python système ?", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md978", null ],
      [ "Dépendances de compilation", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md980", null ],
      [ "Téléchargement et compilation de Python", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md982", null ],
      [ "Création de l'environnement virtuel QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md984", null ],
      [ "Vérification de l'environnement virtuel", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md986", null ],
      [ "Récupération du code du projet", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md988", null ],
      [ "Installation des bibliothèques Python", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md991", null ],
      [ "Bibliothèques installées", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md994", null ],
      [ "Vérification des imports Python", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1007", null ],
      [ "Configuration du service QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1011", null ],
      [ "Configuration des journaux du service", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1015", null ],
      [ "Activation du service", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1019", null ],
      [ "Contrôle du service", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1023", null ],
      [ "Éléments de contrôle attendus", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1157", null ],
      [ "Commandes de contrôle récapitulatives", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1162", [
        [ "Python système", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1163", null ],
        [ "Python QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1164", null ],
        [ "Environnement virtuel", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1165", null ],
        [ "Bibliothèques", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1166", null ],
        [ "Service QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1167", null ]
      ] ],
      [ "Procédure de dépannage", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1169", null ],
      [ "Fichiers et répertoires importants", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1204", null ],
      [ "Synthèse", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1208", null ]
    ] ],
    [ "Fiche configuration du service <span class=\"tt\">qai-hostname.service</span>", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1053", null ],
      [ "2. Architecture du service", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1060", [
        [ "Fichier de service systemd", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1061", null ],
        [ "Script exécuté", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1062", null ]
      ] ],
      [ "3. Fonctionnement", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1064", null ],
      [ "4. Configuration du service", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1066", [
        [ "Contenu du fichier systemd", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1067", null ],
        [ "Explications", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1068", null ]
      ] ],
      [ "5. Script de génération du hostname", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1074", null ],
      [ "6. Fichiers modifiés", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1076", [
        [ "Hostname système", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1077", null ],
        [ "Fichier hosts", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1078", null ],
        [ "Sauvegarde automatique", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1079", null ]
      ] ],
      [ "7. Journalisation", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1081", null ],
      [ "8. Vérification du fonctionnement", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1087", [
        [ "Vérifier l'état du service", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1089", null ],
        [ "Vérifier le hostname actif", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1090", null ],
        [ "Vérifier le FQDN", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1091", null ],
        [ "Vérifier les journaux", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1093", null ]
      ] ],
      [ "9. Administration", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1095", [
        [ "Redémarrer le service", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1096", null ],
        [ "Réactiver après modification", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1097", null ],
        [ "Vérifier l'activation au démarrage", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1098", null ]
      ] ],
      [ "10. Sécurité et robustesse", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1100", null ],
      [ "11. Intérêt dans le projet QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1102", null ]
    ] ],
    [ "Fiche configuration réseau du boîtier QAI Raspberry Pi", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1070", null ],
      [ "Configuration actuelle", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1072", null ],
      [ "Architecture réseau", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1083", null ],
      [ "Fichiers de configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1086", [
        [ "Configuration Wi-Fi", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1088", [
          [ "Description des paramètres", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1092", null ]
        ] ],
        [ "Résolution DNS", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1104", null ],
        [ "Nom d'hôte", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1106", null ],
        [ "Résolution locale", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1108", null ]
      ] ],
      [ "Paramètres DHCP reçus", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1110", null ],
      [ "Commandes de contrôle", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1112", [
        [ "Vérifier l'état des interfaces", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1113", null ],
        [ "Vérifier l'adresse IP", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1115", null ],
        [ "Vérifier la table de routage", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1117", null ],
        [ "Vérifier le réseau Wi-Fi utilisé", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1119", null ],
        [ "Vérifier la configuration NetworkManager", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1121", null ],
        [ "Vérifier la résolution DNS", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1123", null ],
        [ "Tester la connectivité vers la passerelle", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1125", null ],
        [ "Tester l'accès Internet", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1127", null ],
        [ "Tester la résolution DNS", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1129", null ]
      ] ],
      [ "Éléments de contrôle lors de la maintenance", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1131", [
        [ "Contrôle physique", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1132", null ],
        [ "Contrôle réseau", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1133", null ],
        [ "Contrôle des services", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1134", null ]
      ] ],
      [ "Fichiers importants à retenir", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1136", null ],
      [ "Synthèse", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1138", null ]
    ] ],
    [ "Fiche configuration et durcissement du service SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1209", null ],
      [ "1. Installation du service SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1211", [
        [ "Installation du paquet OpenSSH", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1212", null ],
        [ "Vérification du service", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1213", null ]
      ] ],
      [ "2. Mise en place de l'authentification par clé SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1215", [
        [ "Génération de la paire de clés", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1216", null ],
        [ "Copie de la clé publique sur le serveur", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1218", null ],
        [ "Vérification de l'authentification", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1220", null ]
      ] ],
      [ "3. Organisation de la configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1222", [
        [ "Fichier principal", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1223", null ],
        [ "Fichiers complémentaires", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1224", [
          [ "Rôle des fichiers", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1225", null ]
        ] ]
      ] ],
      [ "4. Configuration de sécurité appliquée", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1229", [
        [ "Interdiction de la connexion directe de root", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1230", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1231", null ]
        ] ],
        [ "Authentification par clé publique obligatoire", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1233", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1234", null ]
        ] ],
        [ "Interdiction des mots de passe vides", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1236", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1237", null ]
        ] ],
        [ "Désactivation de l'authentification interactive", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1239", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1240", null ]
        ] ],
        [ "Restriction des utilisateurs autorisés", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1242", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1243", null ]
        ] ],
        [ "Limitation des tentatives d'authentification", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1245", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1246", null ]
        ] ],
        [ "Limitation des sessions simultanées", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1248", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1249", null ]
        ] ],
        [ "Limitation des connexions simultanées non authentifiées", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1251", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1252", null ]
        ] ],
        [ "Réduction du délai d'authentification", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1254", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1255", null ]
        ] ],
        [ "Fermeture automatique des sessions inactives", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1257", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1258", null ]
        ] ],
        [ "Désactivation du TCP KeepAlive", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1260", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1261", null ]
        ] ],
        [ "Désactivation des mécanismes de redirection", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1263", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1264", null ]
        ] ],
        [ "Journalisation renforcée", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1266", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1267", null ]
        ] ]
      ] ],
      [ "5. Bannière légale", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1269", null ],
      [ "6. Vérification de la configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1271", [
        [ "Vérification de la syntaxe", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1272", null ],
        [ "Rechargement du service", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1274", null ],
        [ "Vérification du service", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1276", null ],
        [ "Vérification de la configuration effective", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1278", null ],
        [ "Vérification des connexions", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1280", null ]
      ] ],
      [ "7. Protections complémentaires", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1282", [
        [ "Protection contre les attaques par force brute", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1283", null ],
        [ "Filtrage réseau", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1285", null ]
      ] ],
      [ "Intérêt pour la sécurité", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1287", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1289", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1290", null ],
        [ "Commandes utiles", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1291", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1293", null ]
    ] ],
    [ "Fiche configuration et durcissement du noyau Linux avec Sysctl", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md897", null ],
      [ "1. Principe de fonctionnement", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md899", null ],
      [ "2. Fichier de configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md901", null ],
      [ "3. Protection contre l'usurpation d'adresse IP", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md903", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md904", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md905", null ]
      ] ],
      [ "4. Désactivation des redirections ICMP", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md907", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md908", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md909", null ]
      ] ],
      [ "5. Désactivation du source routing", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md911", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md912", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md913", null ]
      ] ],
      [ "6. Détection des paquets suspects", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md915", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md916", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md917", null ]
      ] ],
      [ "7. Protection contre les attaques SYN Flood", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md919", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md920", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md921", null ]
      ] ],
      [ "8. Durcissement mémoire", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md923", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md924", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md925", [
          [ "ASLR", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md926", null ],
          [ "Protection des adresses du noyau", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md928", null ],
          [ "Restriction de dmesg", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md930", null ],
          [ "Restriction ptrace", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md932", null ],
          [ "Désactivation des fonctions SysRq", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md934", null ]
        ] ]
      ] ],
      [ "9. Durcissement BPF", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md936", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md937", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md938", [
          [ "Désactivation du BPF non privilégié", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md939", null ],
          [ "Durcissement du compilateur JIT BPF", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md941", null ]
        ] ]
      ] ],
      [ "10. Protection des liens symboliques et hardlinks", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md943", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md944", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md945", null ]
      ] ],
      [ "11. Paramètres volontairement non activés", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md947", [
        [ "Désactivation définitive du chargement de modules", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md948", null ],
        [ "Désactivation du chargement automatique des line disciplines", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md950", null ],
        [ "Activation du routage IPv4", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md952", null ]
      ] ],
      [ "12. Vérification de la configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md954", [
        [ "Affichage des paramètres actifs", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md955", null ],
        [ "Vérification d'un paramètre", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md957", null ],
        [ "Vérification complète", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md959", null ]
      ] ],
      [ "Intérêt pour la sécurité", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md961", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md963", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md964", null ],
        [ "Commandes utiles", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md965", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md967", null ]
    ] ],
    [ "Fiche configuration du pare-feu UFW", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1990", null ],
      [ "2. Service utilisé", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2004", null ],
      [ "3. Politique de sécurité", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2009", [
        [ "Interprétation", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2012", [
          [ "Flux entrants", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2015", null ],
          [ "Flux sortants", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2019", null ]
        ] ]
      ] ],
      [ "4. Règles configurées", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2027", [
        [ "Accès SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2032", null ],
        [ "Supervision Zabbix", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2042", null ]
      ] ],
      [ "5. Vérification de la configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2047", [
        [ "État général", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2107", null ],
        [ "Liste des règles", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2113", null ],
        [ "Vérifier le service", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2116", null ],
        [ "Vérifier les ports ouverts", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2118", null ]
      ] ],
      [ "6. Administration du pare-feu", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2121", [
        [ "Activer UFW", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2123", null ],
        [ "Désactiver UFW", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2125", null ],
        [ "Recharger la configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2128", null ],
        [ "Afficher les règles", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2129", null ],
        [ "Supprimer une règle", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2131", null ]
      ] ],
      [ "7. Ajouter une nouvelle règle", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2134", [
        [ "Autoriser un port TCP", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2135", null ],
        [ "Autoriser un port UDP", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2136", null ],
        [ "Autoriser une adresse IP spécifique", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2137", null ],
        [ "Autoriser une adresse IP vers un port précis", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2138", null ]
      ] ],
      [ "8. Journalisation", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2140", null ],
      [ "9. Intégration avec la sécurité du projet", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2142", [
        [ "SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2143", null ],
        [ "Fail2Ban", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2144", null ],
        [ "Auditd", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2145", null ]
      ] ],
      [ "10. Procédure de contrôle", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2147", [
        [ "Vérifier que le pare-feu est actif", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2148", null ],
        [ "Vérifier les règles", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2149", null ],
        [ "Vérifier le service", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2150", null ],
        [ "Vérifier le port SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2151", null ],
        [ "Vérifier le port Zabbix", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2152", null ]
      ] ],
      [ "11. Intérêt dans le projet QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md2154", null ]
    ] ],
    [ "Fiche installation de GLPI sur VMHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md992", null ],
      [ "Architecture", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md996", null ],
      [ "Prérequis", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md998", [
        [ "Système", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md999", null ]
      ] ],
      [ "Arborescence du projet", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1001", null ],
      [ "Configuration des variables d'environnement", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1003", null ],
      [ "Configuration Docker Compose", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1005", null ],
      [ "Démarrage des conteneurs", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1010", null ],
      [ "Vérification des volumes", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1014", null ],
      [ "Configuration Apache Reverse Proxy", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1018", [
        [ "Modules nécessaires", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1020", null ],
        [ "Création du VirtualHost", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1024", null ],
        [ "Activation du site", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1026", null ]
      ] ],
      [ "Vérifications réseau", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1028", null ],
      [ "Installation de GLPI", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1030", [
        [ "Paramètres de connexion à la base", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1032", [
          [ "Serveur MySQL", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1033", null ],
          [ "Utilisateur", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1034", null ],
          [ "Mot de passe", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1035", null ],
          [ "Base de données", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1036", null ]
        ] ]
      ] ],
      [ "Comptes par défaut", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1038", null ],
      [ "Sécurisation", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1041", null ],
      [ "Maintenance", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1043", [
        [ "Consultation des journaux", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1044", null ],
        [ "Mise à jour", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1046", null ],
        [ "Arrêt du service", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1048", null ]
      ] ],
      [ "Sauvegarde", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1050", [
        [ "Sauvegarde de la base MySQL", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1051", null ],
        [ "Sauvegarde des données GLPI", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1054", null ]
      ] ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1056", null ],
      [ "Résumé", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1058", null ]
    ] ],
    [ "Fiche vmmonitoring - Mise en œuvre du tunnel VPN IPsec", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1469", null ],
      [ "Architecture", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1475", null ],
      [ "Configuration réseau vmmonitoring", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1487", [
        [ "Adresse IP", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1489", null ]
      ] ],
      [ "Installation de StrongSwan", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1494", [
        [ "Installation", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1496", null ],
        [ "Vérification", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1497", null ]
      ] ],
      [ "Configuration du tunnel sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1499", [
        [ "Fichier", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1501", null ],
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1503", null ]
      ] ],
      [ "Configuration du tunnel sur vmHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1518", [
        [ "Fichier", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1520", null ],
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1521", null ]
      ] ],
      [ "Paramètres cryptographiques", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1525", [
        [ "IKE", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1527", null ],
        [ "ESP", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1528", null ]
      ] ],
      [ "Authentification", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1531", null ],
      [ "Configuration UFW sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1535", [
        [ "Politique générale", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1537", null ],
        [ "Services autorisés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1539", null ],
        [ "Règles de transfert vers vmHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1546", [
          [ "Syslog TLS", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1547", null ],
          [ "HTTPS", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1548", null ],
          [ "Administration", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1549", null ],
          [ "Zabbix", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1550", null ]
        ] ]
      ] ],
      [ "Vérification du tunnel", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1552", [
        [ "Affichage des connexions", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1553", null ],
        [ "Affichage des associations de sécurité", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1554", null ],
        [ "Vérification du service", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1555", null ],
        [ "Vérification des politiques IPsec", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1556", null ],
        [ "Vérification des ports IKE", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1557", null ]
      ] ],
      [ "Fichiers de configuration importants", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1559", null ],
      [ "Bilan", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1561", null ]
    ] ],
    [ "Fiche configuration réseau et pare-feu - vmHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1139", null ],
      [ "2. Informations générales", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1141", null ],
      [ "3. Configuration réseau statique", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1144", [
        [ "Fichier de configuration", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1145", null ],
        [ "Paramètres réseau", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1146", null ]
      ] ],
      [ "4. Vérification de la configuration IP", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1148", [
        [ "Afficher les interfaces", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1149", null ],
        [ "Vérifier l'adresse IP", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1150", null ],
        [ "Vérifier la passerelle", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1151", null ]
      ] ],
      [ "5. Services réseau hébergés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1153", [
        [ "Services système", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1154", null ],
        [ "Services Docker", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1155", null ]
      ] ],
      [ "6. Architecture Docker", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1159", [
        [ "Réseaux observés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1160", null ]
      ] ],
      [ "7. Conteneurs déployés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1171", [
        [ "GLPI", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1172", null ],
        [ "Base de données GLPI", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1173", null ],
        [ "Zabbix Server", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1174", null ],
        [ "Interface Web Zabbix", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1175", null ],
        [ "Base de données Zabbix", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1176", null ]
      ] ],
      [ "8. Configuration du pare-feu UFW", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1178", [
        [ "État du pare-feu", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1179", null ]
      ] ],
      [ "9. Règles UFW configurées", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1181", [
        [ "Administration", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1182", null ],
        [ "VPN IPsec", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1183", null ],
        [ "Syslog TLS", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1184", null ],
        [ "Services Web", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1185", null ],
        [ "Supervision", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1186", null ]
      ] ],
      [ "10. Vérification des services à l'écoute", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1188", null ],
      [ "11. Vérification du pare-feu", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1190", [
        [ "Afficher les règles UFW", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1191", null ],
        [ "Afficher les règles créées", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1192", null ],
        [ "Afficher les règles nftables", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1193", null ]
      ] ],
      [ "12. Vérification de la connectivité", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1195", [
        [ "Test de la passerelle", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1196", null ],
        [ "Test DNS", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1197", null ],
        [ "Test Internet", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1198", null ]
      ] ],
      [ "13. Analyse de sécurité", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1200", null ],
      [ "14. Points d'amélioration", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1203", null ],
      [ "15. Fichiers importants", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1206", null ],
      [ "16. Synthèse", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1227", null ]
    ] ],
    [ "Fiche installation d'Apache en Reverse Proxy HTTPS sur VMHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1633", null ],
      [ "Architecture", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1636", null ],
      [ "Installation d'Apache et OpenSSL", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1638", null ],
      [ "Modules Apache activés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1640", null ],
      [ "Certificat SSL utilisé sur VMHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1642", [
        [ "Type de certificat", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1643", null ],
        [ "Emplacement des fichiers SSL", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1645", null ],
        [ "Vérification du certificat", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1647", null ],
        [ "Remarque sur les noms DNS", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1650", null ]
      ] ],
      [ "Configuration des ports Apache", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1652", null ],
      [ "Sites Apache disponibles", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1654", null ],
      [ "Sites Apache activés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1656", null ],
      [ "Configuration Reverse Proxy GLPI", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1658", [
        [ "Explication", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1659", null ]
      ] ],
      [ "Configuration Reverse Proxy Zabbix", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1661", [
        [ "Explication", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1662", null ]
      ] ],
      [ "En-têtes transmis aux applications", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1664", null ],
      [ "Activation des sites", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1666", null ],
      [ "Vérification des VirtualHosts", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1668", null ],
      [ "Vérification des ports ouverts", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1670", null ],
      [ "Vérification des conteneurs Docker publiés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1672", null ],
      [ "Vérification de la configuration Apache", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1674", null ],
      [ "Incident rencontré : mauvais chemin de certificat", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1676", null ],
      [ "Maintenance", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1678", [
        [ "Recharger Apache", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1679", null ],
        [ "Redémarrer Apache", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1680", null ],
        [ "Consulter les journaux système", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1681", null ],
        [ "Consulter le journal d'erreurs Apache", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1682", null ],
        [ "Consulter les journaux Zabbix dédiés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1683", null ]
      ] ],
      [ "Sauvegarde", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1685", null ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1687", null ],
      [ "Résumé", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1689", null ]
    ] ],
    [ "Procédure d'installation et de configuration de rsyslog", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1690", null ],
      [ "1. Installation de rsyslog", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1692", null ],
      [ "2. Vérification de la résolution DNS", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1694", null ],
      [ "3. Installation des certificats TLS", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1696", null ],
      [ "4. Configuration du client rsyslog", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1698", null ],
      [ "5. Vérification de la configuration", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1700", null ],
      [ "6. Redémarrage du service", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1702", null ],
      [ "7. Test d'émission", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1704", null ],
      [ "8. Vérification sur vmHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1706", null ],
      [ "9. Vérifications réseau", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1708", null ],
      [ "10. Vérifications du routage", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1710", null ],
      [ "11. Vérifications du tunnel IPsec", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1712", null ],
      [ "12. Emplacement des journaux centralisés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1714", null ],
      [ "13. Maintenance", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1716", null ]
    ] ],
    [ "Fiche installation de Zabbix 7.4 sous Docker sur VMHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1739", null ],
      [ "Présentation de l'architecture", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1752", null ],
      [ "Prérequis", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1756", null ],
      [ "Récupération du dépôt officiel", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1760", null ],
      [ "Configuration de l'environnement", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1762", null ],
      [ "Configuration réseau", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1764", null ],
      [ "Gestion des secrets", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1766", null ],
      [ "Déploiement de la base de données", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1768", null ],
      [ "Conteneurs déployés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1770", null ],
      [ "Vérification des conteneurs", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1772", null ],
      [ "Vérification locale", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1774", null ],
      [ "Publication HTTPS via Apache", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1776", null ],
      [ "Première connexion", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1778", null ],
      [ "Installation de l'agent sur VMHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1780", null ],
      [ "Sauvegarde", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1782", null ],
      [ "Maintenance", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1784", null ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1786", null ],
      [ "Résumé", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1788", null ]
    ] ],
    [ "Fiche – Installation et configuration du serveur DNS local DNSMasq sur VMMonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html", [
      [ "1. Objectif", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2029", null ],
      [ "2. Présentation de DNSMasq", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2039", null ],
      [ "3. Installation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2043", [
        [ "Installation du paquet", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2048", null ],
        [ "Vérification de l'installation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2049", null ]
      ] ],
      [ "4. Activation du service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2051", [
        [ "Vérification du service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2052", null ],
        [ "Vérification du démarrage automatique", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2053", null ]
      ] ],
      [ "5. Configuration du serveur DNS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2055", [
        [ "Fichier principal", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2056", null ]
      ] ],
      [ "6. Explication de la configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2058", [
        [ "Interfaces d'écoute", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2059", null ],
        [ "Domaine interne", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2061", null ],
        [ "Zone locale", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2063", null ],
        [ "Enregistrements DNS statiques", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2065", [
          [ "Serveur principal", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2066", null ],
          [ "Broker MQTT", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2067", null ],
          [ "Serveur NTP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2068", null ],
          [ "Site distant", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2069", null ],
          [ "Services d'administration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2070", null ]
        ] ]
      ] ],
      [ "7. DNS amont", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2072", null ],
      [ "8. Écoute réseau", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2074", null ],
      [ "9. Configuration du pare-feu", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2076", null ],
      [ "10. Validation de la configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2078", [
        [ "Vérification syntaxique", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2079", null ]
      ] ],
      [ "11. Tests de résolution", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2081", [
        [ "Résolution du serveur principal", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2082", null ],
        [ "Résolution du broker MQTT", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2084", null ],
        [ "Résolution du serveur NTP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2086", null ],
        [ "Résolution du site distant", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2088", null ],
        [ "Résolution Internet", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2090", null ]
      ] ],
      [ "12. Journalisation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2092", null ],
      [ "13. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2094", null ],
      [ "14. Fichiers importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2096", null ],
      [ "15. Validation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md2098", null ]
    ] ],
    [ "Fiche configuration de Fail2Ban", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1304", null ],
      [ "2. Architecture", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1310", [
        [ "Service système", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1312", null ],
        [ "Processus principal", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1314", null ],
        [ "Services protégés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1317", null ],
        [ "Pare-feu utilisé", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1319", null ]
      ] ],
      [ "3. Fonctionnement", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1322", null ],
      [ "4. Configuration observée", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1328", [
        [ "Version", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1330", null ],
        [ "État du service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1333", null ],
        [ "Jails actives", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1336", null ]
      ] ],
      [ "5. Configuration globale", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1339", [
        [ "Signification", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1342", null ]
      ] ],
      [ "6. Services protégés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1356", [
        [ "SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1357", null ],
        [ "Mosquitto", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1361", null ],
        [ "Node-RED", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1365", null ],
        [ "MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1369", null ]
      ] ],
      [ "7. Configuration nftables", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1374", null ],
      [ "8. Vérification du fonctionnement", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1382", [
        [ "État général", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1383", null ],
        [ "Détail de la jail SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1384", null ],
        [ "Détail de la jail Mosquitto", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1385", null ],
        [ "Détail de la jail Node-RED", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1386", null ],
        [ "Détail de la jail MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1387", null ]
      ] ],
      [ "9. Consultation des journaux", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1389", [
        [ "Journal Fail2Ban", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1390", null ],
        [ "Journal SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1391", null ],
        [ "Journal Mosquitto", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1392", null ],
        [ "Journal Node-RED", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1393", null ],
        [ "Journal MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1394", null ]
      ] ],
      [ "10. Administration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1396", [
        [ "Redémarrer le service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1397", null ],
        [ "Recharger la configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1398", null ],
        [ "Vérifier l'activation au démarrage", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1399", null ]
      ] ],
      [ "11. Gestion des bannissements", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1401", [
        [ "Afficher les adresses bannies", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1402", null ],
        [ "Bannir manuellement une adresse IP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1403", null ],
        [ "Débannir une adresse IP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1404", null ],
        [ "Réinitialiser tous les bannissements", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1405", null ]
      ] ],
      [ "12. Vérification des règles nftables", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1407", null ],
      [ "13. Test de fonctionnement", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1409", [
        [ "SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1410", null ]
      ] ],
      [ "14. Interaction avec les autres mécanismes de sécurité", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1412", [
        [ "SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1413", null ],
        [ "Mosquitto", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1414", null ],
        [ "Node-RED", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1415", null ],
        [ "MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1416", null ],
        [ "nftables", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1417", null ],
        [ "Journald", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1418", null ]
      ] ],
      [ "15. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1420", [
        [ "Vérifier que le service est actif", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1421", null ],
        [ "Vérifier les jails", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1422", null ],
        [ "Vérifier les statistiques d'une jail", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1423", null ],
        [ "Consulter les journaux", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1424", null ],
        [ "Vérifier les règles nftables", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1425", null ]
      ] ],
      [ "16. Intérêt dans le projet QAI", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1427", null ]
    ] ],
    [ "Fiche vmmonitoring - Mise en œuvre du tunnel VPN IPsec", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2507", null ],
      [ "Architecture", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2509", null ],
      [ "Configuration réseau vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2511", [
        [ "Adresse IP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2512", null ]
      ] ],
      [ "Installation de StrongSwan", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2514", [
        [ "Installation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2515", null ],
        [ "Vérification", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2516", null ]
      ] ],
      [ "Configuration du tunnel sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2518", [
        [ "Fichier", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2519", null ],
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2520", null ]
      ] ],
      [ "Configuration du tunnel sur vmHome", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2522", [
        [ "Fichier", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2523", null ],
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2524", null ]
      ] ],
      [ "Paramètres cryptographiques", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2526", [
        [ "IKE", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2527", null ],
        [ "ESP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2528", null ]
      ] ],
      [ "Authentification", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2530", null ],
      [ "Configuration UFW sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2532", [
        [ "Politique générale", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2533", null ],
        [ "Services autorisés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2534", null ],
        [ "Règles de transfert vers vmHome", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2536", [
          [ "Syslog TLS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2537", null ],
          [ "HTTPS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2538", null ],
          [ "Administration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2539", null ],
          [ "Zabbix", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2540", null ]
        ] ]
      ] ],
      [ "Vérification du tunnel", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2542", [
        [ "Affichage des connexions", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2543", null ],
        [ "Affichage des associations de sécurité", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2544", null ],
        [ "Vérification du service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2545", null ],
        [ "Vérification des politiques IPsec", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2546", null ],
        [ "Vérification des ports IKE", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2547", null ]
      ] ],
      [ "Fichiers de configuration importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2549", null ],
      [ "Bilan", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2552", null ]
    ] ],
    [ "Fiche technique – Réplication MariaDB sécurisée par TLS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1804", null ],
      [ "2. Architecture", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1817", null ],
      [ "2.1 Installation de MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1822", [
        [ "Système d'exploitation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1823", null ],
        [ "Dépôts utilisés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1828", null ]
      ] ],
      [ "3. Configuration du serveur maître", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1835", [
        [ "Informations générales", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1837", null ],
        [ "Configuration de réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1844", null ],
        [ "Configuration TLS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1846", null ],
        [ "Vérification de l'écoute réseau", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1848", null ]
      ] ],
      [ "3.1 Pare-feu du maître", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1852", null ],
      [ "3.2 Comptes MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1857", null ],
      [ "3.3 État du maître", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1879", null ],
      [ "4. Configuration TLS du maître", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1883", [
        [ "Autorité de certification", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1888", null ],
        [ "Certificat serveur", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1890", null ],
        [ "Répertoire des certificats", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1891", null ],
        [ "Validation TLS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1893", null ]
      ] ],
      [ "5. Création initiale de la réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1898", [
        [ "Création du compte de réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1900", null ],
        [ "Sauvegarde du maître", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1902", null ],
        [ "Import sur l'esclave", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1904", null ],
        [ "Configuration de l'esclave", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1906", null ]
      ] ],
      [ "6. Configuration de vmreplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1911", [
        [ "Informations générales", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1913", null ],
        [ "État de la réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1922", null ]
      ] ],
      [ "7. Configuration de vmHome", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1927", [
        [ "Informations générales", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1929", null ],
        [ "État de la réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1936", null ]
      ] ],
      [ "8. Configuration TLS des esclaves", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1940", null ],
      [ "9. Vérification du chiffrement TLS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1945", null ],
      [ "10. Vérification de la réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1953", null ],
      [ "11. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1957", null ],
      [ "12. Fichiers importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1963", null ]
    ] ],
    [ "Configuration des ACL", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mosquitto.html", [
      [ "Vérification", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mosquitto.html#autotoc_md2504", null ]
    ] ],
    [ "Installation et configuration de Node-RED et du revers proxy HTTPS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md1845", null ],
      [ "Installation des prérequis", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md1873", [
        [ "Mise à jour du système", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md1875", null ],
        [ "Installation de Node.js", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md1877", null ]
      ] ],
      [ "Création du compte de service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md1949", null ],
      [ "Installation de Node-RED", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md1960", null ],
      [ "Création des répertoires", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md1966", [
        [ "Instance technicien", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md1968", null ],
        [ "Instance publique", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md1970", null ]
      ] ],
      [ "Installation des modules Node-RED", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md1974", [
        [ "Instance technicien", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md1976", null ],
        [ "Instance publique", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md1978", null ]
      ] ],
      [ "Configuration MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md1981", [
        [ "Compte technicien", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md1984", null ],
        [ "Compte public", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md1987", null ]
      ] ],
      [ "Configuration MQTT", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md1994", null ],
      [ "Configuration des variables d'environnement", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2000", [
        [ "Configuration Node-RED Technicien", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2007", null ],
        [ "Configuration Node-RED Public", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2016", null ],
        [ "Sécurisation des fichiers", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2022", null ]
      ] ],
      [ "Configuration Apache HTTPS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2026", [
        [ "Modules requis", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2028", null ]
      ] ],
      [ "Génération du certificat TLS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2040", null ],
      [ "Configuration Apache Reverse Proxy", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2099", null ],
      [ "Configuration systemd", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2101", [
        [ "Service Node-RED Technicien", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2102", null ],
        [ "Service Node-RED Public", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2104", null ]
      ] ],
      [ "Sauvegarde", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2106", null ],
      [ "Vérifications", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2109", [
        [ "Services", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2110", null ],
        [ "Vérification des ports", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2112", null ],
        [ "Vérification HTTP locale", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2115", null ],
        [ "Vérification Apache", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2119", null ],
        [ "Vérification HTTPS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2124", null ],
        [ "Vérification MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2127", null ]
      ] ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2132", null ]
    ] ],
    [ "Fiche installation de Python 3.15 et des bibliothèques QAI sur la VM de monitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1431", null ],
      [ "Objectifs", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1433", null ],
      [ "Arborescence observée dans <span class=\"tt\">/opt</span>", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1435", null ],
      [ "Vérification du Python système", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1437", null ],
      [ "Python 3.15 installé dans <span class=\"tt\">/opt</span>", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1439", null ],
      [ "Pourquoi ne pas remplacer le Python système ?", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1441", null ],
      [ "Création de l'environnement virtuel serveur", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1443", null ],
      [ "Vérification de l'environnement virtuel", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1445", null ],
      [ "Récupération du code du projet", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1447", null ],
      [ "Installation des bibliothèques Python serveur", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1449", null ],
      [ "Bibliothèques installées", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1451", null ],
      [ "Vérification des imports Python", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1453", null ],
      [ "Scripts Python du serveur de monitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1455", null ],
      [ "Services systemd du serveur", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1458", null ],
      [ "Exemple de service systemd", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1462", null ],
      [ "Activation et redémarrage des services", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1464", null ],
      [ "Contrôle des services", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1468", null ],
      [ "Correction de commande", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1471", null ],
      [ "Journaux des services", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1473", null ],
      [ "Éléments de contrôle attendus", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1477", null ],
      [ "Commandes de contrôle récapitulatives", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1479", [
        [ "Python système", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1480", null ],
        [ "Python 3.15 installé dans <span class=\"tt\">/opt</span>", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1481", null ],
        [ "Environnement virtuel serveur", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1482", null ],
        [ "Bibliothèques serveur", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1483", null ],
        [ "Imports Python", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1484", null ],
        [ "Services QAI Monitor", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1486", null ],
        [ "Journaux", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1488", null ]
      ] ],
      [ "Procédure de dépannage", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1491", null ],
      [ "Fichiers et répertoires importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1513", null ],
      [ "Synthèse", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md1538", null ]
    ] ],
    [ "Fiche – Configuration réseau du serveur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2225", null ],
      [ "2. Informations système", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2227", null ],
      [ "3. Configuration des interfaces réseau", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2229", null ],
      [ "4. Table de routage", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2231", [
        [ "Interprétation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2232", [
          [ "Route par défaut", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2233", null ],
          [ "Route locale", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2234", null ]
        ] ]
      ] ],
      [ "5. Résolution locale des noms", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2236", null ],
      [ "6. Configuration DNS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2238", [
        [ "Serveurs DNS utilisés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2239", [
          [ "DNS local", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2240", null ],
          [ "DNS Cloudflare", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2241", null ],
          [ "DNS Google", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2242", null ],
          [ "Domaine de recherche", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2243", null ]
        ] ]
      ] ],
      [ "7. Services réseau hébergés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2245", [
        [ "DNS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2246", null ],
        [ "NTP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2248", null ],
        [ "Broker MQTT", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2250", null ],
        [ "Base de données", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2252", null ],
        [ "Services Web", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2254", null ],
        [ "Supervision", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2256", null ]
      ] ],
      [ "8. Tunnel VPN IPsec", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2258", null ],
      [ "9. Tunnel SSH inverse de réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2260", null ],
      [ "10. Intégration avec le projet QAI", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2262", null ],
      [ "11. Fichiers importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2264", null ],
      [ "12. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2266", null ],
      [ "13. Validation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2268", null ]
    ] ],
    [ "Fiche configuration et durcissement du service SSH - vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2720", null ],
      [ "1. Contexte de la machine", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2722", [
        [ "Serveur concerné", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2723", null ],
        [ "Rôle de vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2724", null ]
      ] ],
      [ "2. État du service SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2726", [
        [ "Vérification du service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2727", null ]
      ] ],
      [ "3. Organisation de la configuration SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2729", [
        [ "Fichier principal", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2730", null ],
        [ "Fichier de durcissement utilisé", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2731", null ]
      ] ],
      [ "4. Configuration appliquée sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2733", null ],
      [ "5. Interdiction de la connexion directe de root", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2735", [
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2736", null ]
      ] ],
      [ "6. Authentification par clé SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2738", [
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2739", null ]
      ] ],
      [ "7. Restriction des utilisateurs autorisés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2741", [
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2742", null ]
      ] ],
      [ "8. Limitation des tentatives et des sessions", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2744", [
        [ "Limitation des essais d'authentification", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2745", null ],
        [ "Limitation des sessions simultanées", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2746", null ],
        [ "Réduction du délai d'authentification", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2747", null ]
      ] ],
      [ "9. Gestion des sessions inactives", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2749", [
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2750", null ]
      ] ],
      [ "10. Restrictions des fonctionnalités SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2752", [
        [ "Désactivation du transfert graphique X11", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2753", null ],
        [ "Désactivation du transfert d'agent SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2754", null ],
        [ "Maintien du forwarding TCP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2755", null ]
      ] ],
      [ "11. Cas particulier du tunnel SSH de réplication MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2757", [
        [ "Attention sur le durcissement", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2758", null ]
      ] ],
      [ "12. Journalisation SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2760", [
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2761", null ]
      ] ],
      [ "13. Bannière légale", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2763", null ],
      [ "14. Vérification de la configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2765", [
        [ "Vérification de la syntaxe", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2766", null ],
        [ "Vérification de la configuration effective", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2767", null ]
      ] ],
      [ "15. Protection complémentaire avec Fail2ban", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2769", null ],
      [ "16. Filtrage réseau avec UFW", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2771", [
        [ "État observé", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2772", null ],
        [ "Règle SSH observée", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2773", null ]
      ] ],
      [ "17. Synthèse de sécurité", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2775", null ],
      [ "18. Points à ne pas modifier sans test", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2777", null ],
      [ "19. Commandes de contrôle récapitulatives", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2779", [
        [ "Vérifier le service SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2780", null ],
        [ "Vérifier la syntaxe SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2781", null ],
        [ "Afficher la configuration effective", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2782", null ],
        [ "Afficher uniquement les paramètres de forwarding", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2783", null ],
        [ "Consulter la configuration de durcissement", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2784", null ],
        [ "Consulter les journaux SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2785", null ],
        [ "Vérifier Fail2ban", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2786", null ],
        [ "Vérifier UFW", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2787", null ]
      ] ],
      [ "20. Récapitulatif", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2789", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2790", null ],
        [ "Paramètres SSH importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2791", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2793", null ]
    ] ],
    [ "Fiche configuration et durcissement du noyau Linux avec Sysctl sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2795", null ],
      [ "1. Principe de fonctionnement", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2797", null ],
      [ "2. Fichiers de configuration présents sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2799", null ],
      [ "3. Protection contre l'usurpation d'adresse IP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2801", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2802", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2803", null ]
      ] ],
      [ "4. Désactivation des redirections ICMP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2805", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2806", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2807", null ]
      ] ],
      [ "5. Désactivation de l'envoi de redirections ICMP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2809", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2810", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2811", null ]
      ] ],
      [ "6. Désactivation du source routing", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2813", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2814", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2815", null ]
      ] ],
      [ "7. Détection des paquets suspects", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2817", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2818", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2819", null ]
      ] ],
      [ "8. Protection contre les attaques SYN Flood", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2821", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2822", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2823", null ]
      ] ],
      [ "9. Durcissement mémoire et noyau", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2825", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2826", null ],
        [ "ASLR", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2828", null ],
        [ "Protection des adresses du noyau", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2830", null ],
        [ "Restriction de dmesg", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2832", null ],
        [ "Restriction ptrace", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2834", null ],
        [ "Désactivation des fonctions SysRq", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2836", null ]
      ] ],
      [ "10. Durcissement BPF", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2838", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2839", null ],
        [ "Désactivation du BPF non privilégié", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2841", null ],
        [ "Durcissement du compilateur JIT BPF", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2843", null ]
      ] ],
      [ "11. Protection des liens symboliques, hardlinks et fichiers spéciaux", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2845", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2846", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2847", null ]
      ] ],
      [ "12. Désactivation du chargement automatique des line disciplines", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2849", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2850", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2851", null ]
      ] ],
      [ "13. Routage IPv4 conservé sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2853", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2854", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2855", null ]
      ] ],
      [ "14. Paramètres volontairement non activés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2857", [
        [ "Désactivation définitive du chargement de modules", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2858", null ]
      ] ],
      [ "15. Vérification de la configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2860", [
        [ "Rechargement complet", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2861", null ],
        [ "Vérification des principaux paramètres", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2863", null ],
        [ "Paramètres confirmés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2865", null ]
      ] ],
      [ "16. Remarque sur l'ordre d'application", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2867", null ],
      [ "Intérêt pour la sécurité", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2869", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2871", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2872", null ],
        [ "Commandes utiles", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2873", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2875", null ]
    ] ],
    [ "Fiche – Mise en œuvre d'un tunnel SSH inverse pour la réplication MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2418", null ],
      [ "Objectifs", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2420", null ],
      [ "Architecture", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2422", [
        [ "Schéma de fonctionnement", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2423", null ]
      ] ],
      [ "Informations système", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2425", [
        [ "Serveur maître", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2426", null ],
        [ "Serveur de réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2429", null ]
      ] ],
      [ "Clé SSH utilisée", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2444", null ],
      [ "Service systemd", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2453", null ],
      [ "Explication du tunnel", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2459", null ],
      [ "Sécurisation SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2471", [
        [ "Compte dédié", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2472", null ],
        [ "Clé autorisée", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2474", null ]
      ] ],
      [ "Vérification du service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2476", null ],
      [ "Vérification SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2478", null ],
      [ "Vérification de la configuration SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2480", null ],
      [ "Vérification du tunnel", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2482", [
        [ "Test de connectivité", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2484", null ]
      ] ],
      [ "Réplication MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2486", null ],
      [ "Validation finale", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2490", null ],
      [ "Commandes de contrôle récapitulatives", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2492", [
        [ "Contrôle du tunnel", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2493", [
          [ "Sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2494", null ],
          [ "Sur vmreplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2495", null ]
        ] ],
        [ "Contrôle de la réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2497", null ]
      ] ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2499", null ],
      [ "Synthèse", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2501", null ]
    ] ],
    [ "Fiche – Configuration réseau et pare-feu UFW du serveur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html", [
      [ "1. Objectif", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2370", null ],
      [ "2. Informations réseau", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2372", [
        [ "Configuration IP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2373", null ],
        [ "Paramètres réseau", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2374", null ]
      ] ],
      [ "3. Service utilisé", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2378", null ],
      [ "4. Politique de sécurité", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2380", [
        [ "Interprétation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2381", [
          [ "Flux entrants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2382", null ],
          [ "Flux sortants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2383", null ],
          [ "Flux routés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2384", null ]
        ] ]
      ] ],
      [ "5. Réseaux autorisés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2386", null ],
      [ "6. Services autorisés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2388", [
        [ "DNS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2389", null ],
        [ "HTTP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2391", null ],
        [ "HTTPS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2393", null ],
        [ "MQTT TLS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2395", null ],
        [ "SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2397", null ],
        [ "NTP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2399", null ],
        [ "MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2401", null ],
        [ "Agent Zabbix", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2403", null ]
      ] ],
      [ "7. Résultat observé", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2405", null ],
      [ "8. Règles de routage", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2407", [
        [ "Supervision", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2408", null ],
        [ "Collecte des journaux", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2409", null ],
        [ "Services Web", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2410", null ],
        [ "Réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2411", null ]
      ] ],
      [ "9. Intégration avec la sécurité du projet", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2413", null ],
      [ "10. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2415", null ],
      [ "11. Validation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2417", null ]
    ] ],
    [ "Fiche – Installation et configuration du serveur NTP Chrony sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html", [
      [ "1. Objectif", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2677", null ],
      [ "2. Présentation de Chrony", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2679", null ],
      [ "3. Installation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2681", null ],
      [ "4. Configuration du serveur", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2683", null ],
      [ "5. Explication des paramètres", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2685", [
        [ "Sources de temps", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2686", null ],
        [ "Réseau autorisé", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2688", null ],
        [ "Fonctionnement hors ligne", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2690", null ],
        [ "Compensation de dérive", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2692", null ],
        [ "Synchronisation RTC", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2694", null ],
        [ "Correction rapide au démarrage", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2696", null ]
      ] ],
      [ "6. État du service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2698", null ],
      [ "7. Sources NTP utilisées", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2700", null ],
      [ "8. État de la synchronisation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2702", null ],
      [ "9. Fonctionnement comme serveur NTP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2704", null ],
      [ "10. Configuration du pare-feu", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2706", null ],
      [ "11. Architecture de synchronisation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2708", [
        [ "Client NTP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2709", null ],
        [ "Serveur NTP interne", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2711", null ]
      ] ],
      [ "12. Journaux", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2713", null ],
      [ "13. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2715", null ],
      [ "14. Fichiers importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2717", null ],
      [ "15. Validation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2719", null ]
    ] ],
    [ "Fiche configuration et durcissement du noyau Linux avec Sysctl sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md1947", null ],
      [ "1. Principe de fonctionnement", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md1951", null ],
      [ "2. Fichiers de configuration présents sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md1958", null ],
      [ "3. Protection contre l'usurpation d'adresse IP", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md1965", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md1967", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md1969", null ]
      ] ],
      [ "4. Désactivation des redirections ICMP", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md1973", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md1975", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md1977", null ]
      ] ],
      [ "5. Désactivation de l'envoi de redirections ICMP", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md1982", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md1983", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md1985", null ]
      ] ],
      [ "6. Désactivation du source routing", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md1991", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md1993", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md1995", null ]
      ] ],
      [ "7. Détection des paquets suspects", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2001", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2003", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2005", null ]
      ] ],
      [ "8. Protection contre les attaques SYN Flood", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2011", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2017", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2021", null ]
      ] ],
      [ "9. Durcissement mémoire et noyau", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2038", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2168", null ],
        [ "ASLR", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2173", null ],
        [ "Protection des adresses du noyau", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2176", null ],
        [ "Restriction de dmesg", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2178", null ],
        [ "Restriction ptrace", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2180", null ],
        [ "Désactivation des fonctions SysRq", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2182", null ]
      ] ],
      [ "10. Durcissement BPF", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2184", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2185", null ],
        [ "Désactivation du BPF non privilégié", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2187", null ],
        [ "Durcissement du compilateur JIT BPF", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2189", null ]
      ] ],
      [ "11. Protection des liens symboliques, hardlinks et fichiers spéciaux", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2191", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2192", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2193", null ]
      ] ],
      [ "12. Désactivation du chargement automatique des line disciplines", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2195", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2196", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2197", null ]
      ] ],
      [ "13. Routage IPv4 conservé sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2199", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2200", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2201", null ]
      ] ],
      [ "14. Paramètres volontairement non activés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2203", [
        [ "Désactivation définitive du chargement de modules", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2204", null ]
      ] ],
      [ "15. Vérification de la configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2206", [
        [ "Rechargement complet", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2207", null ],
        [ "Vérification des principaux paramètres", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2209", null ],
        [ "Paramètres confirmés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2211", null ]
      ] ],
      [ "16. Remarque sur l'ordre d'application", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2213", null ],
      [ "Intérêt pour la sécurité", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2215", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2217", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2218", null ],
        [ "Commandes utiles", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2219", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2221", null ]
    ] ],
    [ "Fiche installation et configuration de Fail2Ban - vmreplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1795", null ],
      [ "2. Objectifs de sécurité", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1802", null ],
      [ "3. Installation de Fail2Ban", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1807", [
        [ "Mise à jour du système", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1808", null ],
        [ "Installation du paquet", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1809", null ],
        [ "Vérification de l'installation", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1810", null ]
      ] ],
      [ "4. Activation du service", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1812", [
        [ "Démarrage", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1813", null ],
        [ "Activation au démarrage", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1814", null ],
        [ "Vérification", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1816", null ]
      ] ],
      [ "5. Architecture de protection", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1819", [
        [ "Services protégés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1821", null ],
        [ "Pare-feu utilisé", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1830", null ]
      ] ],
      [ "6. Configuration globale", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1836", [
        [ "Signification des paramètres", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1839", null ]
      ] ],
      [ "7. Protection SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1855", [
        [ "Service protégé", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1859", null ],
        [ "Port surveillé", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1861", null ],
        [ "Journaux surveillés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1863", null ]
      ] ],
      [ "8. Protection MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1869", [
        [ "Service protégé", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1872", null ],
        [ "Port surveillé", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1874", null ],
        [ "Événements surveillés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1876", null ]
      ] ],
      [ "9. Configuration nftables", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1882", null ],
      [ "10. Vérification du fonctionnement", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1894", [
        [ "État général", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1897", null ],
        [ "État de la protection SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1901", null ],
        [ "État de la protection MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1903", null ]
      ] ],
      [ "11. Consultation des journaux", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1907", [
        [ "Journal Fail2Ban", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1908", null ],
        [ "Journal SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1910", null ],
        [ "Journal MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1912", null ]
      ] ],
      [ "12. Administration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1915", [
        [ "Redémarrer le service", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1916", null ],
        [ "Recharger la configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1917", null ],
        [ "Vérifier l'activation au démarrage", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1918", null ]
      ] ],
      [ "13. Gestion des bannissements", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1921", [
        [ "Afficher les IP bannies SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1923", null ],
        [ "Afficher les IP bannies MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1924", null ],
        [ "Bannir manuellement une adresse", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1926", null ],
        [ "Débannir une adresse", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1928", null ]
      ] ],
      [ "14. Vérification des règles nftables", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1931", null ],
      [ "15. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1933", [
        [ "Vérifier le service", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1934", null ],
        [ "Vérifier la version", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1935", null ],
        [ "Vérifier les jails", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1937", null ],
        [ "Vérifier SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1939", null ],
        [ "Vérifier MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1941", null ],
        [ "Vérifier la configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1942", null ],
        [ "Vérifier les règles nftables", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1944", null ],
        [ "Vérifier les journaux", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1946", null ]
      ] ],
      [ "16. Fichiers importants", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1954", null ],
      [ "17. Synthèse de sécurité", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1988", null ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md1997", null ]
    ] ],
    [ "Fiche technique – Réplication MariaDB sécurisée par TLS", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2591", null ],
      [ "2. Architecture", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2608", null ],
      [ "2.1 Installation de MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2612", [
        [ "Système d'exploitation", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2614", null ],
        [ "Dépôts utilisés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2620", null ]
      ] ],
      [ "3. Configuration du serveur maître", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2622", [
        [ "Informations générales", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2623", null ],
        [ "Configuration de réplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2625", null ],
        [ "Configuration TLS", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2627", null ],
        [ "Vérification de l'écoute réseau", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2628", null ]
      ] ],
      [ "3.1 Pare-feu du maître", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2630", null ],
      [ "3.2 Comptes MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2633", null ],
      [ "3.3 État du maître", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2640", null ],
      [ "4. Configuration TLS du maître", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2642", [
        [ "Autorité de certification", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2643", null ],
        [ "Certificat serveur", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2644", null ],
        [ "Répertoire des certificats", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2645", null ],
        [ "Validation TLS", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2646", null ]
      ] ],
      [ "5. Création initiale de la réplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2648", [
        [ "Création du compte de réplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2649", null ],
        [ "Sauvegarde du maître", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2650", null ],
        [ "Import sur l'esclave", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2651", null ],
        [ "Configuration de l'esclave", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2652", null ]
      ] ],
      [ "6. Configuration de vmreplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2654", [
        [ "Informations générales", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2655", null ],
        [ "État de la réplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2657", null ]
      ] ],
      [ "7. Configuration de vmHome", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2659", [
        [ "Informations générales", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2660", null ],
        [ "État de la réplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2662", null ]
      ] ],
      [ "8. Configuration TLS des esclaves", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2664", null ],
      [ "9. Vérification du chiffrement TLS", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2666", null ],
      [ "10. Vérification de la réplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2668", null ],
      [ "11. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2670", null ],
      [ "12. Fichiers importants", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2672", null ]
    ] ],
    [ "Fiche – Configuration réseau et pare-feu UFW du serveur vmReplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html", [
      [ "1. Objectif", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2550", null ],
      [ "2. Informations réseau", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2554", [
        [ "Configuration IP", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2555", null ],
        [ "Paramètres réseau", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2556", null ]
      ] ],
      [ "3. Service utilisé", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2558", null ],
      [ "4. Politique de sécurité", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2560", [
        [ "Interprétation", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2561", [
          [ "Flux entrants", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2562", null ],
          [ "Flux sortants", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2563", null ],
          [ "Flux routés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2564", null ]
        ] ]
      ] ],
      [ "5. Réseaux autorisés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2566", null ],
      [ "6. Services autorisés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2568", [
        [ "SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2569", null ],
        [ "Agent Zabbix", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2571", null ]
      ] ],
      [ "7. Résultat observé", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2573", null ],
      [ "8. Règles de routage", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2575", [
        [ "Supervision Zabbix", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2576", [
          [ "Agent Zabbix", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2577", null ],
          [ "Serveur Zabbix", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2579", null ]
        ] ],
        [ "Route statique vers le site distant", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2581", null ]
      ] ],
      [ "9. Journalisation distante", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2583", null ],
      [ "10. Intégration avec la sécurité du projet", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2585", null ],
      [ "11. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2587", null ],
      [ "12. Validation", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2589", null ]
    ] ],
    [ "Fiche configuration et durcissement du service SSH - vmreplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2276", null ],
      [ "1. Contexte de la machine", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2281", null ],
      [ "2. État du service SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2283", null ],
      [ "3. Organisation de la configuration SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2287", null ],
      [ "4. Configuration appliquée sur vmreplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2289", null ],
      [ "5. Interdiction de la connexion directe de root", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2291", null ],
      [ "6. Authentification par clé SSH uniquement", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2293", null ],
      [ "7. Restriction des utilisateurs autorisés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2296", null ],
      [ "8. Limitation des tentatives et des sessions", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2303", null ],
      [ "9. Gestion des sessions inactives", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2310", null ],
      [ "10. Restrictions des fonctionnalités SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2313", null ],
      [ "11. Cas particulier du tunnel SSH inverse MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2318", null ],
      [ "12. Journalisation SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2324", null ],
      [ "13. Bannière légale", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2328", null ],
      [ "14. Vérification de la configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2332", [
        [ "Vérification de la syntaxe", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2333", null ],
        [ "Vérification de la configuration effective", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2336", null ]
      ] ],
      [ "15. Filtrage réseau avec UFW", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2347", null ],
      [ "16. Synthèse de sécurité", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2349", null ],
      [ "17. Points à ne pas modifier sans test", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2353", null ],
      [ "18. Commandes de contrôle récapitulatives", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2355", [
        [ "Vérifier le service SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2356", null ],
        [ "Vérifier la syntaxe SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2357", null ],
        [ "Afficher la configuration effective", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2358", null ],
        [ "Afficher uniquement les paramètres de forwarding", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2359", null ],
        [ "Consulter la configuration de durcissement", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2360", null ],
        [ "Consulter la bannière SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2361", null ],
        [ "Consulter les journaux SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2362", null ],
        [ "Vérifier UFW", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2363", null ]
      ] ],
      [ "19. Récapitulatif", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2365", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2366", null ],
        [ "Paramètres SSH importants", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2368", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2375", null ]
    ] ],
    [ "Fiche – Mise en œuvre d'un tunnel SSH inverse pour la réplication MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2270", null ],
      [ "Objectifs", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2272", null ],
      [ "Architecture", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2274", [
        [ "Schéma de fonctionnement", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2275", null ]
      ] ],
      [ "Informations système", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2278", [
        [ "Serveur maître", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2279", null ],
        [ "Serveur de réplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2285", null ]
      ] ],
      [ "Clé SSH utilisée", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2297", null ],
      [ "Service systemd", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2299", null ],
      [ "Explication du tunnel", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2301", null ],
      [ "Sécurisation SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2305", [
        [ "Compte dédié", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2306", null ],
        [ "Clé autorisée", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2308", null ]
      ] ],
      [ "Vérification du service", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2314", null ],
      [ "Vérification SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2316", null ],
      [ "Vérification de la configuration SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2320", null ],
      [ "Vérification du tunnel", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2322", [
        [ "Test de connectivité", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2326", null ]
      ] ],
      [ "Réplication MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2330", null ],
      [ "Validation finale", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2335", null ],
      [ "Commandes de contrôle récapitulatives", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2338", [
        [ "Contrôle du tunnel", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2339", [
          [ "Sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2340", null ],
          [ "Sur vmreplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2341", null ]
        ] ],
        [ "Contrôle de la réplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2343", null ]
      ] ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2345", null ],
      [ "Synthèse", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2351", null ]
    ] ],
    [ "Procédure de test d’intégration global", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html", [
      [ "T01 — Démarrage complet du boîtier QAI", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3058", null ],
      [ "1. Objectif du test", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3061", null ],
      [ "2. Préconditions", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3078", [
        [ "2.1 Infrastructure serveur", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3079", null ],
        [ "2.2 Boîtier QAI", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3085", null ]
      ] ],
      [ "3. Matériel nécessaire", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3089", null ],
      [ "4. Procédure de test", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3093", [
        [ "Étape 1 — Démarrage du service du boîtier", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3095", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3096", null ],
          [ "Commande", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3097", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3099", null ]
        ] ],
        [ "Étape 2 — Vérification des logs locaux", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3101", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3102", null ],
          [ "Commande", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3103", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3105", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3107", null ],
        [ "Conclusion", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3108", null ],
        [ "Étape 3 — Vérification de l’annonce MQTT", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3109", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3110", null ],
          [ "Commande", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3111", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3113", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3115", null ],
        [ "Étape 4 — Vérification du status MQTT", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3116", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3117", null ],
          [ "Commande", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3118", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3120", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3121", null ],
        [ "Étape 5 — Vérification MariaDB", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3128", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3129", null ],
          [ "Commande SQL", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3130", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3132", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3139", null ],
        [ "Étape 6 — Vérification LEDs", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3146", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3147", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3149", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3156", null ]
      ] ],
      [ "5. Critères de réussite", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3157", null ],
      [ "6. Critères d’échec", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3160", null ],
      [ "7. Résultat du test", "md__tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3162", null ]
    ] ],
    [ "Procédure de test d’intégration global", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html", [
      [ "T02 — Appairage d’un boîtier par test bas niveau MariaDB / MQTT", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3732", null ],
      [ "1. Objectif du test", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3734", null ],
      [ "2. Préconditions", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3736", [
        [ "2.1 Infrastructure serveur", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3737", null ],
        [ "Vérification des préconditions serveur", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3739", [
          [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3740", null ],
          [ "Conclusion", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3741", null ]
        ] ],
        [ "2.2 Boîtier QAI", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3742", null ]
      ] ],
      [ "3. Matériel nécessaire", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3744", null ],
      [ "4. Données du test", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3746", null ],
      [ "5. Procédure de test", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3748", [
        [ "Étape 1 — Vérification de l’état initial en base", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3750", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3751", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3753", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3755", null ],
        [ "Conclusion étape 1", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3756", null ],
        [ "Étape 2 — Appairage bas niveau côté serveur", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3758", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3759", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3761", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3763", null ],
        [ "Conclusion étape 2", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3765", null ],
        [ "Étape 3 — Observation du status MQTT après appairage", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3767", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3768", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3770", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3772", null ],
        [ "Conclusion étape 3", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3774", null ],
        [ "Étape 4 — Vérification que le status MQTT ne modifie pas l’appairage", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3776", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3777", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3779", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3781", null ],
        [ "Conclusion étape 4", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3783", null ],
        [ "Étape 5 — Redémarrage du boîtier", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3785", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3786", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3788", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3790", null ],
        [ "Conclusion étape 5", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3792", null ],
        [ "Correction appliquée au service systemd", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3793", null ],
        [ "Conclusion", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3794", null ],
        [ "Étape 6 — Vérification de conservation de l’appairage après redémarrage", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3796", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3797", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3799", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3801", null ],
        [ "Conclusion étape 6", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3803", null ],
        [ "Étape 7 — Vérification du code LED après appairage", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3805", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3806", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3808", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3810", null ],
        [ "Conclusion étape 7", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3812", null ]
      ] ],
      [ "6. Validation importante", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3814", null ],
      [ "7. Critères de réussite", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3816", null ],
      [ "8. Critères d’échec", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3818", null ],
      [ "9. Résultat du test", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3820", [
        [ "Conclusion générale du test T02", "md__tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3821", null ]
      ] ]
    ] ],
    [ "Procédure de test d’intégration global", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html", [
      [ "T03 — Lancement d’une campagne de mesure par test bas niveau MariaDB / MQTT", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3540", null ],
      [ "1. Objectif du test", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3542", null ],
      [ "2. Préconditions", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3544", [
        [ "2.1 Infrastructure serveur", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3546", null ],
        [ "2.2 Boîtier QAI", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3552", null ]
      ] ],
      [ "3. Matériel nécessaire", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3559", null ],
      [ "4. Données du test", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3568", null ],
      [ "5. Procédure de test", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3587", [
        [ "Étape 1 — Vérification ou création d’une campagne active", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3589", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3590", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3592", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3594", null ],
        [ "Conclusion étape 1", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3600", null ],
        [ "Étape 2 — Association d’une pièce au boîtier", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3603", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3605", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3608", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3612", null ],
        [ "Conclusion étape 2", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3621", null ],
        [ "Étape 3 — Écoute du topic de configuration MQTT", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3623", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3624", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3626", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3629", null ],
        [ "Conclusion étape 3", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3632", null ],
        [ "Étape 4 — Envoi de la configuration MQTT au boîtier", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3635", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3636", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3638", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3641", null ],
        [ "Conclusion étape 4", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3643", null ],
        [ "Étape 5 — Écoute du topic de commande MQTT", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3646", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3648", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3652", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3656", null ],
        [ "Conclusion étape 5", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3664", null ],
        [ "Étape 6 — Envoi de la commande START", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3668", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3669", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3672", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3674", null ],
        [ "Conclusion étape 6", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3676", null ],
        [ "Étape 7 — Observation du status MQTT du boîtier", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3678", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3679", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3681", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3683", null ],
        [ "Conclusion étape 7", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3685", null ],
        [ "Étape 8 — Observation des mesures MQTT", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3687", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3688", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3690", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3696", null ],
        [ "Conclusion étape 8", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3700", null ],
        [ "Étape 9 — Vérification de l’enregistrement des mesures dans MariaDB", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3703", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3704", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3706", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3708", null ],
        [ "Conclusion étape 9", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3710", null ],
        [ "Étape 10 — Vérification des LEDs pendant la mesure", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3712", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3713", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3715", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3717", null ],
        [ "Conclusion étape 10", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3719", null ]
      ] ],
      [ "6. Validation importante", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3721", [
        [ "6.1 Campagne active et boîtier associé", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3722", null ],
        [ "6.2 Status du boîtier", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3723", null ],
        [ "6.3 Mesures enregistrées", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3724", null ]
      ] ],
      [ "7. Critères de réussite", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3726", null ],
      [ "8. Critères d’échec", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3728", null ],
      [ "9. Résultat du test", "md__tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3730", null ]
    ] ],
    [ "Procédure de test d’intégration global", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html", [
      [ "T04 — Arrêt d’une campagne de mesure par commande STOP MQTT", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3229", null ],
      [ "1. Objectif du test", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3231", null ],
      [ "2. Préconditions", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3237", [
        [ "2.1 Infrastructure serveur", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3239", null ],
        [ "2.2 Boîtier QAI", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3252", null ]
      ] ],
      [ "3. Matériel nécessaire", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3256", null ],
      [ "4. Données du test", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3265", null ],
      [ "5. Paramètres récupérés depuis le code et les fichiers <span class=\"tt\">.env</span>", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3280", [
        [ "5.1 Paramètres MQTT serveur", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3283", null ],
        [ "5.2 Paramètres MariaDB", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3286", null ]
      ] ],
      [ "6. Procédure de test", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3288", [
        [ "Étape 1 — Vérification de l’état initial en mesure active", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3290", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3291", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3293", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3295", null ],
        [ "Conclusion étape 1", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3297", null ],
        [ "Étape 2 — Relever le nombre de mesures avant STOP", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3299", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3300", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3302", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3304", null ],
        [ "Conclusion étape 2", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3307", null ],
        [ "Étape 3 — Observation MQTT avant arrêt", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3309", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3310", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3313", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3317", null ],
        [ "Conclusion étape 3", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3323", null ],
        [ "Étape 4 — Envoi de la commande STOP", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3325", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3326", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3328", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3330", null ],
        [ "Conclusion étape 4", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3332", null ],
        [ "Étape 5 — Vérification du status MQTT après STOP", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3334", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3335", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3337", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3341", null ],
        [ "Conclusion étape 5", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3344", null ],
        [ "Étape 6 — Vérification de l’arrêt des publications MQTT de mesure", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3347", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3348", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3351", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3353", null ],
        [ "Conclusion étape 6", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3355", null ],
        [ "Étape 7 — Vérification MariaDB après STOP", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3357", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3358", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3362", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3368", null ],
        [ "Conclusion étape 7", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3370", null ],
        [ "Étape 8 — Vérification des LEDs après STOP", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3372", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3373", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3375", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3413", null ],
        [ "Conclusion étape 8", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3416", null ]
      ] ],
      [ "7. Validation importante", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3420", [
        [ "7.1 Commande STOP envoyée", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3422", null ],
        [ "7.2 Status du boîtier", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3424", null ],
        [ "7.3 Absence de nouvelles mesures", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3427", null ],
        [ "7.4 Cohérence MQTT", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3428", null ]
      ] ],
      [ "8. Critères de réussite", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3430", null ],
      [ "9. Critères d’échec", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3432", null ],
      [ "10. Résultat du test", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3434", null ],
      [ "11. Synthèse attendue après exécution", "md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3436", null ]
    ] ],
    [ "Procédure de test d’intégration sécurité", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html", [
      [ "T05 — Cohérence MAC topic / payload", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3928", null ],
      [ "1. Objectif du test", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3930", null ],
      [ "2. Préconditions", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3932", [
        [ "2.1 Infrastructure serveur", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3933", null ],
        [ "2.2 Variables MQTT", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3935", null ]
      ] ],
      [ "3. Données du test", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3937", null ],
      [ "4. Principe de validation", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3939", null ],
      [ "5. Procédure de test", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3941", [
        [ "Étape 1 — Relever l’état initial MariaDB", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3943", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3944", null ],
          [ "Commande SQL", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3945", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3946", null ],
          [ "Relevé", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3947", null ]
        ] ],
        [ "Étape 2 — Test mesure falsifiée : topic MAC_A avec payload MAC_B", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3949", [
          [ "Objectif", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3950", null ],
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3951", null ],
          [ "Commande", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3952", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3953", null ],
          [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3954", null ],
          [ "Conclusion étape 2", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3955", null ]
        ] ],
        [ "Étape 3 — Test status falsifié : topic MAC_A avec payload MAC_B", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3957", [
          [ "Objectif", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3958", null ],
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3959", null ],
          [ "Commande", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3960", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3961", null ],
          [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3962", null ],
          [ "Conclusion étape 3", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3963", null ]
        ] ],
        [ "Étape 4 — Test topic mesure mal formé", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3965", [
          [ "Objectif", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3966", null ],
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3967", null ],
          [ "Commande", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3968", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3969", null ],
          [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3970", null ],
          [ "Conclusion étape 4", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3971", null ]
        ] ],
        [ "Étape 5 — Test status avec topic mal formé", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3973", [
          [ "Objectif", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3974", null ],
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3975", null ],
          [ "Commande", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3976", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3977", null ],
          [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3978", null ],
          [ "Conclusion étape 5", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3979", null ]
        ] ],
        [ "Étape 6 — Test MAC invalide dans une mesure", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3981", [
          [ "Objectif", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3982", null ],
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3983", null ],
          [ "Commande", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3984", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3985", null ],
          [ "Vérification SQL", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3986", null ],
          [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3987", null ],
          [ "Conclusion étape 6", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3988", null ]
        ] ],
        [ "Étape 7 — Vérification finale globale", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3990", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3991", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3992", null ],
          [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3993", null ],
          [ "Conclusion étape 7", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3994", null ]
        ] ]
      ] ],
      [ "6. Critères de réussite", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3996", null ],
      [ "7. Critères d’échec", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3998", null ],
      [ "8. Résultat du test", "md__tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md4000", null ]
    ] ],
    [ "T06 — Validation des mesures CO2 / TVOC", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html", [
      [ "1. Objectif", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3166", null ],
      [ "2. Prérequis", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3168", null ],
      [ "3. Point de référence avant tests", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3170", null ],
      [ "4. Tests", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3172", null ],
      [ "4.1 Mesure valide", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3173", [
        [ "Action", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3174", null ],
        [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3176", null ],
        [ "Réalisation", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3177", null ],
        [ "Conclusion", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3182", null ]
      ] ],
      [ "4.2 CO2 trop bas", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3184", [
        [ "Action", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3185", null ],
        [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3186", null ],
        [ "Réalisation", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3188", null ],
        [ "Conclusion", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3189", null ]
      ] ],
      [ "4.3 CO2 trop haut", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3190", [
        [ "Action", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3191", null ],
        [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3192", null ],
        [ "Réalisation", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3194", null ],
        [ "Conclusion", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3195", null ]
      ] ],
      [ "4.4 TVOC invalide", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3196", [
        [ "Action", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3197", null ],
        [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3198", null ],
        [ "Réalisation", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3200", null ],
        [ "Conclusion", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3201", null ]
      ] ],
      [ "4.5 Champ manquant", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3202", [
        [ "Action", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3203", null ],
        [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3204", null ],
        [ "Réalisation", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3206", null ],
        [ "Conclusion", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3207", null ]
      ] ],
      [ "4.6 JSON invalide", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3208", [
        [ "Action", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3209", null ],
        [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3210", null ],
        [ "Réalisation", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3212", null ],
        [ "Conclusion", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3213", null ]
      ] ],
      [ "4.7 Payload trop gros", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3214", [
        [ "Action", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3215", null ],
        [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3216", null ],
        [ "Réalisation", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3218", null ],
        [ "Conclusion", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3219", null ]
      ] ],
      [ "6. Critères de réussite", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3220", null ],
      [ "7. Résultat global", "md__tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3222", null ]
    ] ],
    [ "T07 — Calcul qualité d’air", "md__tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html", [
      [ "1. Objectif", "md__tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3122", null ],
      [ "2. Prérequis", "md__tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3124", null ],
      [ "3. Données du test", "md__tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3126", null ],
      [ "4. Point de référence avant injection", "md__tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3134", null ],
      [ "5. Injection des trois mesures de test", "md__tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3136", [
        [ "5.1 Mesure attendue VERT", "md__tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3137", null ],
        [ "5.2 Mesure attendue ORANGE", "md__tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3140", null ],
        [ "5.3 Mesure attendue ROUGE", "md__tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3141", null ]
      ] ],
      [ "6. Vérification MariaDB", "md__tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3143", null ],
      [ "7. Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3145", null ],
      [ "8. Critères de réussite", "md__tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3151", null ],
      [ "9. Critères d’échec", "md__tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3153", null ],
      [ "Réalisation", "md__tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3155", null ],
      [ "10. Résultat du test", "md__tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3158", null ]
    ] ],
    [ "T08 — Perte MQTT côté boîtier", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html", [
      [ "T09 — Perte capteur SGP30", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2877", null ],
      [ "T08 — Perte MQTT côté boîtier", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2879", [
        [ "1. Objectif du test", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2880", null ],
        [ "2. Préconditions", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2882", null ],
        [ "Étape 1 — Arrêt du broker Mosquitto", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2884", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2885", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2887", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2889", null ],
        [ "Conclusion étape 1", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2891", null ],
        [ "Étape 2 — Observation Wifi Ko", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2893", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2894", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2896", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2898", null ],
        [ "Conclusion étape 2", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2900", null ],
        [ "Étape 3 — Redémarrage Mosquitto", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2902", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2903", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2905", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2907", null ],
        [ "Conclusion étape 3", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2909", null ],
        [ "Étape 4 — Vérification annonce et status MQTT", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2911", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2912", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2914", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2916", null ],
        [ "Conclusion étape 4", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2918", null ],
        [ "Résultat global T08", "md__tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md2920", null ]
      ] ]
    ] ],
    [ "T09 — Perte capteur SGP30", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html", [
      [ "1. Objectif du test", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3226", null ],
      [ "2. Préconditions", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3228", null ],
      [ "Étape 1 — Arrêt du service boîtier", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3233", [
        [ "Action", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3234", null ],
        [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3238", null ]
      ] ],
      [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3241", null ],
      [ "Conclusion étape 1", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3243", null ],
      [ "Étape 2 — Déconnexion du capteur SGP30", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3245", [
        [ "Action", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3246", null ],
        [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3248", null ]
      ] ],
      [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3251", null ],
      [ "Conclusion étape 2", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3255", null ],
      [ "Étape 3 — Redémarrage du service boîtier", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3258", [
        [ "Action", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3259", null ],
        [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3261", null ]
      ] ],
      [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3263", null ],
      [ "Conclusion étape 3", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3267", null ],
      [ "Conclusion étape 4", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3269", null ],
      [ "Étape 5 — Vérification MariaDB", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3271", [
        [ "Action", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3272", null ],
        [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3274", null ]
      ] ],
      [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3276", null ],
      [ "Conclusion étape 5", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3279", null ],
      [ "Résultat global T09", "md__tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3282", null ]
    ] ],
    [ "T10 — Surveillance automatique des mesures", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html", [
      [ "1. Objectif du test", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4033", null ],
      [ "2. Préconditions", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4035", null ],
      [ "2.1 Services serveur", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4036", null ],
      [ "2.2 Données du test", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4038", null ],
      [ "3. Procédure de test", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4040", [
        [ "Étape 1 — Vérifier la campagne active et le boîtier associé", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4042", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4043", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4044", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4045", null ],
        [ "Conclusion étape 1", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4046", null ],
        [ "Étape 2 — Créer une absence de mesures", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4048", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4049", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4050", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4051", null ],
        [ "Conclusion étape 2", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4052", null ],
        [ "Étape 3 — Attendre le délai de surveillance", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4054", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4055", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4056", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4057", null ],
        [ "Conclusion étape 3", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4058", null ],
        [ "Étape 4 — Observer le service de surveillance", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4060", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4061", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4062", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4063", null ],
        [ "Conclusion étape 4", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4064", null ],
        [ "Étape 5 — Vérifier la publication CONFIG + START", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4066", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4067", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4068", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4069", null ],
        [ "Conclusion étape 5", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4070", null ],
        [ "Étape 6 — Vérifier <span class=\"tt\">date_derniere_relance</span>", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4072", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4073", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4074", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4075", null ],
        [ "Conclusion étape 6", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4077", null ],
        [ "Étape 7 — Vérifier <span class=\"tt\">journal_technicien</span>", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4079", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4080", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4081", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4082", null ],
        [ "Conclusion étape 7", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4083", null ]
      ] ],
      [ "4. Validation finale", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4085", null ],
      [ "5. Critères d’échec", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4087", null ],
      [ "6. Résultat du test", "md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4089", null ]
    ] ],
    [ "T11 — Étalonnage non bloquant et reprise après interruption", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html", [
      [ "1. Objectif du test", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3440", null ],
      [ "2. Préconditions", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3442", null ],
      [ "2.1 Services serveur", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3443", null ],
      [ "2.2 Service boîtier", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3444", null ],
      [ "2.3 Variables MQTT", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3445", null ],
      [ "3. Données du test", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3447", null ],
      [ "4. Procédure de test", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3450", [
        [ "Étape 1 — Lancer un étalonnage", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3452", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3453", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3455", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3457", null ],
        [ "Conclusion étape 1", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3459", null ],
        [ "Étape 2 — Vérifier que l’étalonnage est non bloquant", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3461", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3462", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3464", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3466", null ],
        [ "Conclusion étape 2", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3468", null ],
        [ "Étape 3 — Vérifier la mise à jour MariaDB", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3470", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3471", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3473", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3475", null ],
        [ "Conclusion étape 3", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3477", null ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3479", null ],
        [ "Conclusion étape 4", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3481", null ],
        [ "Étape 5 — Vérifier la fin normale de l’étalonnage", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3483", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3484", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3486", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3488", null ],
        [ "Conclusion étape 5", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3490", null ]
      ] ],
      [ "5. Test interruption pendant étalonnage", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3492", [
        [ "Étape 6 — Relancer un étalonnage", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3494", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3495", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3497", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3499", null ],
        [ "Conclusion étape 6", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3501", null ],
        [ "Étape 7 — Redémarrage brutal du boîtier", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3503", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3504", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3506", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3508", null ],
        [ "Conclusion étape 7", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3510", null ],
        [ "Étape 8 — Vérifier <span class=\"tt\">etat_etalonnage.json</span>", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3514", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3515", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3517", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3520", null ],
        [ "Conclusion étape 9", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3522", null ],
        [ "Étape 10 — Vérifier le status MQTT après reboot", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3524", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3525", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3527", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3529", null ],
        [ "Conclusion étape 10", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3531", null ]
      ] ],
      [ "6. Validation finale", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3533", null ],
      [ "7. Critères d’échec", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3535", null ],
      [ "8. Résultat du test", "md__tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3537", null ]
    ] ],
    [ "T12 — Redémarrage VM monitoring", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html", [
      [ "1. Objectif du test", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3547", null ],
      [ "2. Préconditions", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3549", null ],
      [ "2.1 Campagne active", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3550", null ],
      [ "2.2 Mesures en cours", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3554", null ],
      [ "3. Procédure de test", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3556", [
        [ "Étape 1 — Vérifier les mesures avant redémarrage", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3560", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3561", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3563", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3565", null ],
        [ "Conclusion étape 1", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3569", null ],
        [ "Étape 2 — Redémarrer la VM", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3571", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3572", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3574", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3576", null ],
        [ "Conclusion étape 2", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3578", null ],
        [ "Étape 3 — Vérifier les services serveur", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3580", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3581", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3583", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3585", null ],
        [ "Conclusion étape 3", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3596", null ],
        [ "Étape 4 — Vérifier la cohérence base", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3599", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3601", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3606", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3610", null ],
        [ "Conclusion étape 6", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3614", null ]
      ] ],
      [ "4. Validation finale", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3616", null ],
      [ "5. Critères d’échec", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3618", null ],
      [ "6. Résultat du test", "md__tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3619", null ]
    ] ],
    [ "T13 — Contrôle ACL MQTT", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html", [
      [ "1. Objectif du test", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md2989", null ],
      [ "2. Préconditions", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md2991", null ],
      [ "2.1 Vérifier Mosquitto sur la VM", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md2992", null ],
      [ "2.2 Vérifier le fichier ACL Mosquitto", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md2994", null ],
      [ "2.3 Charger les variables MQTT du boîtier", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md2996", null ],
      [ "2.4 Corriger les fins de ligne si besoin", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md2998", null ],
      [ "2.5 Vérifier que le broker est joignable", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3000", null ],
      [ "3. Procédure de test", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3002", [
        [ "Étape 1 — Publication annonce boîtier", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3004", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3005", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3007", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3009", null ],
        [ "Conclusion étape 1", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3011", null ],
        [ "Étape 2 — Publication status boîtier", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3013", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3014", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3016", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3018", null ],
        [ "Conclusion étape 2", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3020", null ],
        [ "Étape 3 — Publication mesures", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3022", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3023", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3025", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3027", null ],
        [ "Conclusion étape 3", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3029", null ],
        [ "Étape 4 — Lecture autorisée des topics <span class=\"tt\">config</span> et <span class=\"tt\">cmd</span>", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3031", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3032", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3034", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3036", null ],
        [ "Conclusion étape 4", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3038", null ],
        [ "Étape 5 — Écriture interdite sur <span class=\"tt\">config</span>", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3040", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3041", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3043", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3045", null ],
        [ "Conclusion étape 5", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3047", null ],
        [ "Étape 6 — Écriture interdite sur <span class=\"tt\">cmd</span>", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3049", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3050", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3053", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3055", null ],
        [ "Conclusion étape 6", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3057", null ],
        [ "Étape 7 — Lecture interdite de <span class=\"tt\">qai/#</span>", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3062", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3063", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3065", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3067", null ],
        [ "Conclusion étape 7", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3069", null ],
        [ "Étape 8 — Publication hors projet interdite", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3071", [
          [ "Action", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3072", null ],
          [ "Résultat attendu", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3074", null ]
        ] ],
        [ "Résultat observé", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3076", null ],
        [ "Conclusion étape 8", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3081", null ]
      ] ],
      [ "4. Validation finale", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3083", null ],
      [ "5. Critères d’échec", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3087", null ],
      [ "6. Résultat du test", "md__tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3091", null ]
    ] ],
    [ "T14 — Tests fonctionnels de l’interface Node-RED", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html", [
      [ "1. Objectif du test", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3305", null ],
      [ "2. Préconditions", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3314", [
        [ "2.1 Services serveur", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3316", null ],
        [ "2.2 Boîtier QAI", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3318", null ],
        [ "2.3 Accès interface", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3319", null ]
      ] ],
      [ "3. Données du test", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3321", null ],
      [ "4. Procédure de test", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3340", [
        [ "Étape 1 — Connexion technicien", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3342", [
          [ "Action", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3346", null ],
          [ "Résultat attendu", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3349", null ],
          [ "Résultat observé", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3359", null ],
          [ "Conclusion étape 1", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3360", null ]
        ] ],
        [ "Étape 2 — Vérification des boîtiers", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3364", [
          [ "Action", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3365", null ],
          [ "Résultat attendu", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3366", null ],
          [ "Vérification SQL", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3376", null ],
          [ "Résultat observé", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3377", null ],
          [ "Conclusion étape 2", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3378", null ]
        ] ],
        [ "Étape 3 — Création campagne", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3380", [
          [ "Action", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3381", null ],
          [ "Résultat attendu", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3382", null ],
          [ "Vérification SQL", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3383", null ],
          [ "Résultat observé", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3384", null ],
          [ "Conclusion étape 3", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3385", null ]
        ] ],
        [ "Étape 4 — Appairage du boîtier", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3387", [
          [ "Action", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3388", null ],
          [ "Résultat attendu", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3389", null ],
          [ "Vérification SQL", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3390", null ],
          [ "Résultat observé", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3391", null ],
          [ "Conclusion étape 4", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3392", null ]
        ] ],
        [ "Étape 5 — Lancement des mesures", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3394", [
          [ "Action", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3395", null ],
          [ "Résultat attendu", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3396", null ],
          [ "Observation MQTT", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3397", null ],
          [ "Résultat observé", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3398", null ],
          [ "Conclusion étape 4", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3399", null ]
        ] ],
        [ "Étape 6 — Vérification des mesures", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3401", [
          [ "Action", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3402", null ],
          [ "Résultat attendu", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3403", null ],
          [ "Vérification SQL", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3404", null ],
          [ "Résultat observé", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3405", null ],
          [ "Conclusion étape 6", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3406", null ]
        ] ],
        [ "Étape 7 — Arrêt des mesures", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3408", [
          [ "Action", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3409", null ],
          [ "Résultat attendu", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3410", null ],
          [ "Résultat observé", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3412", null ],
          [ "Conclusion étape 7", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3414", null ]
        ] ],
        [ "Étape 8 — Vérification du journal technicien", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3421", [
          [ "Action", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3423", null ],
          [ "Vérification SQL", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3425", null ],
          [ "Résultat observé", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3437", null ]
        ] ]
      ] ],
      [ "5. Résultat global", "md__tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3439", null ]
    ] ],
    [ "archive_config_services_qai", "md__v_m_2archive__config__services__qai.html", [
      [ "archive_config_services_qai.sh", "md__v_m_2archive__config__services__qai.html#autotoc_md4002", null ],
      [ "Archive les fichiers de configuration utiles du projet QAI/E6.", "md__v_m_2archive__config__services__qai.html#autotoc_md4003", null ],
      [ "Fonctionnement :", "md__v_m_2archive__config__services__qai.html#autotoc_md4004", null ],
      [ "- crée un dossier d'archive horodaté ;", "md__v_m_2archive__config__services__qai.html#autotoc_md4005", null ],
      [ "- détecte les services présents sur la machine ;", "md__v_m_2archive__config__services__qai.html#autotoc_md4006", null ],
      [ "- crée un sous-dossier par service ;", "md__v_m_2archive__config__services__qai.html#autotoc_md4007", null ],
      [ "- copie les fichiers de configuration utiles dans le sous-dossier du service ;", "md__v_m_2archive__config__services__qai.html#autotoc_md4008", null ],
      [ "- crée un rapport Markdown par service avec :", "md__v_m_2archive__config__services__qai.html#autotoc_md4009", null ],
      [ "- rôle du service ;", "md__v_m_2archive__config__services__qai.html#autotoc_md4010", null ],
      [ "- état systemd ;", "md__v_m_2archive__config__services__qai.html#autotoc_md4011", null ],
      [ "- chemins des fichiers ;", "md__v_m_2archive__config__services__qai.html#autotoc_md4012", null ],
      [ "- contenu lisible des fichiers ;", "md__v_m_2archive__config__services__qai.html#autotoc_md4013", null ],
      [ "- résumé de la configuration ;", "md__v_m_2archive__config__services__qai.html#autotoc_md4014", null ],
      [ "- masque les secrets courants dans le Markdown ;", "md__v_m_2archive__config__services__qai.html#autotoc_md4015", null ],
      [ "- ne copie pas les clés privées, certificats, bases, logs ou archives binaires.", "md__v_m_2archive__config__services__qai.html#autotoc_md4016", null ],
      [ "Commandes :", "md__v_m_2archive__config__services__qai.html#autotoc_md4017", null ],
      [ "chmod +x archive_config_services_qai.sh", "md__v_m_2archive__config__services__qai.html#autotoc_md4018", null ],
      [ "sudo ./archive_config_services_qai.sh", "md__v_m_2archive__config__services__qai.html#autotoc_md4019", null ],
      [ "Résultat :", "md__v_m_2archive__config__services__qai.html#autotoc_md4020", null ],
      [ "archive_config_qai_&lt;machine&gt;_&lt;date&gt;/", "md__v_m_2archive__config__services__qai.html#autotoc_md4021", null ],
      [ "├── index.md", "md__v_m_2archive__config__services__qai.html#autotoc_md4022", null ],
      [ "├── apache2/", "md__v_m_2archive__config__services__qai.html#autotoc_md4023", null ],
      [ "│ ├── apache2.md", "md__v_m_2archive__config__services__qai.html#autotoc_md4024", null ],
      [ "│ └── fichiers/...", "md__v_m_2archive__config__services__qai.html#autotoc_md4025", null ],
      [ "├── mosquitto/", "md__v_m_2archive__config__services__qai.html#autotoc_md4026", null ],
      [ "│ ├── mosquitto.md", "md__v_m_2archive__config__services__qai.html#autotoc_md4027", null ],
      [ "│ └── fichiers/...", "md__v_m_2archive__config__services__qai.html#autotoc_md4028", null ],
      [ "└── ...", "md__v_m_2archive__config__services__qai.html#autotoc_md4029", null ]
    ] ],
    [ "inventaire_outils_qai", "md__v_m_2inventaire__outils__qai.html", [
      [ "inventaire_outils_qai_v3_md.sh", "md__v_m_2inventaire__outils__qai.html#autotoc_md3175", null ],
      [ "Génère un rapport Markdown.", "md__v_m_2inventaire__outils__qai.html#autotoc_md3178", null ],
      [ "Utilisation :", "md__v_m_2inventaire__outils__qai.html#autotoc_md3179", null ],
      [ "chmod +x inventaire_outils_qai_v3_md.sh", "md__v_m_2inventaire__outils__qai.html#autotoc_md3180", null ],
      [ "sudo ./inventaire_outils_qai_v3_md.sh", "md__v_m_2inventaire__outils__qai.html#autotoc_md3181", null ]
    ] ],
    [ "Inventaire QAI/E6", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html", [
      [ "Système", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3630", null ],
      [ "Services actifs", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3633", null ],
      [ "Services activés", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3639", null ],
      [ "Versions principales", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3645", [
        [ "python3 &ndash;version", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3647", null ],
        [ "pip3 &ndash;version", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3649", null ],
        [ "mosquitto -h | head -n 3", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3650", null ],
        [ "mariadb &ndash;version", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3653", null ],
        [ "node-red &ndash;version", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3655", null ],
        [ "openssl version", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3657", null ],
        [ "ssh -V", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3658", null ],
        [ "ufw version", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3659", null ],
        [ "fail2ban-client version", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3660", null ]
      ] ],
      [ "Environnements virtuels", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3661", [
        [ "/opt/qai/venv315", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3663", null ],
        [ "/opt/qaimonitor/venv", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3665", null ]
      ] ],
      [ "Réseau", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3667", null ],
      [ "Ports en écoute", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3671", null ],
      [ "NFTABLES", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3691", null ],
      [ "Fail2Ban", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3692", null ],
      [ "UFW", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3693", null ],
      [ "Mosquitto", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3695", [
        [ "/etc/mosquitto/mosquitto.conf", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3697", null ],
        [ "/etc/mosquitto/acl", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3699", null ]
      ] ],
      [ "Résumé", "md__v_m_2inventaire__outils__qai__opti2__20260518__160235.html#autotoc_md3701", null ]
    ] ],
    [ "Inventaire QAI/E6", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html", [
      [ "Système", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4141", null ],
      [ "Services actifs", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4142", null ],
      [ "Services activés", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4143", null ],
      [ "Versions principales", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4144", [
        [ "python3 &ndash;version", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4145", null ],
        [ "pip3 &ndash;version", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4146", null ],
        [ "mosquitto -h | head -n 3", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4147", null ],
        [ "mariadb &ndash;version", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4148", null ],
        [ "node-red &ndash;version", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4149", null ],
        [ "openssl version", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4150", null ],
        [ "ssh -V", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4151", null ],
        [ "ufw version", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4152", null ],
        [ "fail2ban-client version", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4153", null ]
      ] ],
      [ "Environnements virtuels", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4154", [
        [ "/opt/qai/venv315", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4155", null ],
        [ "/opt/qaimonitor/venv", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4156", null ]
      ] ],
      [ "Réseau", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4157", null ],
      [ "Ports en écoute", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4158", null ],
      [ "NFTABLES", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4159", null ],
      [ "Fail2Ban", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4160", null ],
      [ "UFW", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4161", null ],
      [ "Mosquitto", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4162", [
        [ "/etc/mosquitto/mosquitto.conf", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4163", null ],
        [ "/etc/mosquitto/acl", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4164", null ]
      ] ],
      [ "Résumé", "md__v_m_2inventaire__outils__qai__qai__20260518__160249.html#autotoc_md4165", null ]
    ] ],
    [ "Inventaire QAI/E6", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html", [
      [ "Système", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4091", null ],
      [ "Services actifs", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4092", null ],
      [ "Services activés", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4093", null ],
      [ "Versions principales", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4094", [
        [ "python3 &ndash;version", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4095", null ],
        [ "pip3 &ndash;version", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4096", null ],
        [ "mosquitto -h | head -n 3", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4097", null ],
        [ "mariadb &ndash;version", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4098", null ],
        [ "node-red &ndash;version", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4099", null ],
        [ "openssl version", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4100", null ],
        [ "ssh -V", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4101", null ],
        [ "ufw version", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4102", null ],
        [ "fail2ban-client version", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4103", null ]
      ] ],
      [ "Environnements virtuels", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4104", [
        [ "/opt/qai/venv315", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4105", null ],
        [ "/opt/qaimonitor/venv", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4108", null ]
      ] ],
      [ "Réseau", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4110", null ],
      [ "Ports en écoute", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4112", null ],
      [ "NFTABLES", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4123", null ],
      [ "Fail2Ban", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4129", null ],
      [ "UFW", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4130", null ],
      [ "Mosquitto", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4131", [
        [ "/etc/mosquitto/mosquitto.conf", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4133", null ],
        [ "/etc/mosquitto/acl", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4135", null ]
      ] ],
      [ "Résumé", "md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4139", null ]
    ] ],
    [ "Inventaire QAI/E6", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html", [
      [ "Système", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4106", null ],
      [ "Services actifs", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4107", null ],
      [ "Services activés", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4109", null ],
      [ "Versions principales", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4111", [
        [ "python3 &ndash;version", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4113", null ],
        [ "pip3 &ndash;version", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4114", null ],
        [ "mosquitto -h | head -n 3", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4115", null ],
        [ "mariadb &ndash;version", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4116", null ],
        [ "node-red &ndash;version", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4117", null ],
        [ "openssl version", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4118", null ],
        [ "ssh -V", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4119", null ],
        [ "ufw version", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4120", null ],
        [ "fail2ban-client version", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4121", null ]
      ] ],
      [ "Environnements virtuels", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4122", [
        [ "/opt/qai/venv315", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4124", null ],
        [ "/opt/qaimonitor/venv", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4125", null ]
      ] ],
      [ "Réseau", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4126", null ],
      [ "Ports en écoute", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4127", null ],
      [ "NFTABLES", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4128", null ],
      [ "Fail2Ban", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4132", null ],
      [ "UFW", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4134", null ],
      [ "Mosquitto", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4136", [
        [ "/etc/mosquitto/mosquitto.conf", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4137", null ],
        [ "/etc/mosquitto/acl", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4138", null ]
      ] ],
      [ "Résumé", "md__v_m_2inventaire__outils__qai__vmreplication_8eryann_8lan__20260518__160242.html#autotoc_md4140", null ]
    ] ],
    [ "durcissementDebian", "md__v_m_2script_01durcissement_2durcissement_debian.html", [
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4166", null ],
      [ "Vérification root", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4167", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4168", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4169", null ],
      [ "Sauvegardes", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4170", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4171", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4172", null ],
      [ "Mise à jour système", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4173", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4174", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4175", null ],
      [ "Installation paquets utiles", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4176", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4177", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4178", null ],
      [ "Mises à jour automatiques dans la page horaire de 3 à 6h", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4179", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4180", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4181", null ],
      [ "Configuration SSH", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4182", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4183", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4184", null ],
      [ "SSH HARDENING E6", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4185", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4186", null ],
      [ "Authentification", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4187", null ],
      [ "Sessions", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4188", null ],
      [ "Timeouts", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4189", null ],
      [ "Restrictions", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4190", null ],
      [ "Conserve VSCode Remote / tunnels SSH", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4191", null ],
      [ "Logs", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4192", null ],
      [ "Utilisateur autorisé", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4193", null ],
      [ "Bannière", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4194", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4195", null ],
      [ "Bannière légale", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4196", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4197", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4198", null ],
      [ "Pare-feu UFW", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4199", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4200", null ],
      [ "SSH", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4201", null ],
      [ "-----------------------------------------------------------------------&mdash;", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4202", null ],
      [ "Décommente si besoin projet E6", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4203", null ],
      [ "-----------------------------------------------------------------------&mdash;", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4204", null ],
      [ "ufw allow 3000/tcp comment \"Grafana\"", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4205", null ],
      [ "ufw allow 8086/tcp comment \"InfluxDB\"", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4206", null ],
      [ "ufw allow 1883/tcp comment \"MQTT\"", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4207", null ],
      [ "ufw allow 8883/tcp comment \"MQTT TLS\"", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4208", null ],
      [ "ufw allow 5000/tcp comment \"API Flask\"", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4209", null ],
      [ "ufw allow 1880/tcp comment \"Node-RED\"", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4210", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4211", null ],
      [ "Fail2ban", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4212", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4213", null ],
      [ "------------------------------------------------------------------------&mdash;", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4214", null ],
      [ "SSH", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4215", null ],
      [ "------------------------------------------------------------------------&mdash;", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4216", null ],
      [ "------------------------------------------------------------------------&mdash;", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4217", null ],
      [ "Mosquitto MQTT non chiffré : 1883", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4218", null ],
      [ "Mosquitto MQTT TLS : 8883", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4219", null ],
      [ "------------------------------------------------------------------------&mdash;", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4220", null ],
      [ "------------------------------------------------------------------------&mdash;", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4221", null ],
      [ "Node-RED HTTP non chiffré : 1880", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4222", null ],
      [ "Node-RED public / HTTPS selon configuration : 1881", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4223", null ],
      [ "------------------------------------------------------------------------&mdash;", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4224", null ],
      [ "------------------------------------------------------------------------&mdash;", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4225", null ],
      [ "MySQL / MariaDB", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4226", null ],
      [ "Port classique : 3306", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4227", null ],
      [ "------------------------------------------------------------------------&mdash;", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4228", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4229", null ],
      [ "Filtres Fail2ban personnalisés", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4230", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4231", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4232", null ],
      [ "Sysctl", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4233", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4234", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4235", null ],
      [ "Réseau", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4236", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4237", null ],
      [ "Anti-spoofing", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4238", null ],
      [ "ICMP redirects", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4239", null ],
      [ "Source routing", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4240", null ],
      [ "Redirections envoyées", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4241", null ],
      [ "Logs paquets suspects", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4242", null ],
      [ "SYN flood", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4243", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4244", null ],
      [ "Mémoire / noyau", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4245", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4246", null ],
      [ "BPF", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4247", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4248", null ],
      [ "Liens protégés", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4249", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4250", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4251", null ],
      [ "IMPORTANT", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4252", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4253", null ],
      [ "On NE force PAS :", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4254", null ],
      [ "net.ipv4.ip_forward", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4255", null ],
      [ "Pour éviter de casser :", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4256", null ],
      [ "- Docker", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4257", null ],
      [ "- NAT", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4258", null ],
      [ "- Routage", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4259", null ],
      [ "- VM routeur", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4260", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4261", null ],
      [ "Politique mot de passe", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4262", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4263", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4264", null ],
      [ "Permissions sensibles", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4265", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4266", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4267", null ],
      [ "Services inutiles", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4268", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4269", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4270", null ],
      [ "Protocoles réseau inutiles", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4271", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4272", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4273", null ],
      [ "Journalisation", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4274", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4275", null ],
      [ "charge les rêgle auditd", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4276", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4277", null ],
      [ "Sysstat", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4278", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4279", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4280", null ],
      [ "Debsums", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4281", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4282", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4283", null ],
      [ "AIDE", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4284", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4285", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4286", null ],
      [ "RKHUNTER", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4287", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4288", null ],
      [ "controle hebdomadaire à 00h", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4289", null ],
      [ "1. Corriger quelques sysctl restants", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4290", null ],
      [ "2. Désactiver USB storage et FireWire en VM", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4291", null ],
      [ "3. Compléter login.defs", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4292", null ],
      [ "4. Activer la journalisation des échecs de connexion", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4293", null ],
      [ "5. Durcir les permissions SSH signalées par Lynis", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4294", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4295", null ],
      [ "Vérifications finales", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4296", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_debian.html#autotoc_md4297", null ]
    ] ],
    [ "durcissementRasp", "md__v_m_2script_01durcissement_2durcissement_rasp.html", [
      [ "durcissementRaspE6.sh", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3829", null ],
      [ "Durcissement propre et prudent Raspberry Pi - Projet E6 QAI", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3830", null ],
      [ "Objectifs :", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3831", null ],
      [ "- securiser le Raspberry sans casser le service QAI, le Wi-Fi, l'I2C, le GPIO ou l'acces SSH ;", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3832", null ],
      [ "- conserver une configuration lisible et justifiable pour le dossier E6 ;", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3833", null ],
      [ "- eviter les durcissements risques pour un Raspberry de terrain.", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3834", null ],
      [ "Commandes :", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3835", null ],
      [ "chmod +x durcissementRaspE6.sh", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3836", null ],
      [ "sudo ./durcissementRaspE6.sh | tee durcissementRaspE6_$(date +Ymd_HMS).log", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3837", null ],
      [ "IMPORTANT :", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3838", null ],
      [ "- lancer depuis une session SSH deja ouverte ou une console locale ;", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3839", null ],
      [ "- tester une nouvelle connexion SSH AVANT de fermer la session courante ;", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3840", null ],
      [ "- ce script ne desactive pas NetworkManager, wpa_supplicant, I2C, GPIO, USB, Bluetooth ni le service qai.service.", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3841", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3842", null ],
      [ "Parametres projet", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3843", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3844", null ],
      [ "Pour eviter de se bloquer pendant les tests :", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3845", null ],
      [ "- no : cle SSH obligatoire, plus securise ;", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3846", null ],
      [ "- yes : mot de passe autorise, plus pratique temporairement.", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3847", null ],
      [ "Exim4 n'est generalement pas necessaire sur le boitier QAI.", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3848", null ],
      [ "AIDE est utile mais peut etre long et ecrire beaucoup sur carte SD.", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3849", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3850", null ],
      [ "Fonctions utilitaires", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3851", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3852", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3853", null ],
      [ "Verification root", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3854", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3855", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3856", null ],
      [ "Sauvegardes prealables", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3857", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3858", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3859", null ],
      [ "Mise a jour systeme", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3860", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3861", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3862", null ],
      [ "Installation paquets utiles", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3863", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3864", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3865", null ],
      [ "Mises a jour automatiques", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3866", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3867", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3868", null ],
      [ "SSH", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3869", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3870", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3871", null ],
      [ "SSH HARDENING RASPBERRY PI - PROJET E6 QAI", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3872", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3873", null ],
      [ "Authentification", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3874", null ],
      [ "Sessions", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3875", null ],
      [ "Timeouts", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3876", null ],
      [ "Restrictions", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3877", null ],
      [ "Conserve pour VSCode Remote, scp et tunnels de maintenance si besoin.", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3878", null ],
      [ "Logs detailles pour Fail2Ban et audit.", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3879", null ],
      [ "Utilisateur autorise", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3880", null ],
      [ "Banniere", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3881", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3882", null ],
      [ "UFW", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3883", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3884", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3885", null ],
      [ "Fail2Ban", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3886", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3887", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3888", null ],
      [ "Sysctl prudent Raspberry", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3889", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3890", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3891", null ],
      [ "Durcissement reseau prudent - Raspberry Pi QAI", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3892", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3893", null ],
      [ "Non force volontairement :", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3894", null ],
      [ "net.ipv4.ip_forward : le boitier QAI n'est pas routeur.", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3895", null ],
      [ "kernel.modules_disabled : trop risque sur Raspberry en phase projet.", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3896", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3897", null ],
      [ "Politique de mots de passe et login.defs", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3898", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3899", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3900", null ],
      [ "Permissions sensibles", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3901", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3902", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3903", null ],
      [ "Services inutiles : prudence Raspberry", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3904", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3905", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3906", null ],
      [ "Protocoles reseau rarement necessaires", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3907", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3908", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3909", null ],
      [ "Journalisation", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3910", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3911", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3912", null ],
      [ "Sysstat", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3913", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3914", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3915", null ],
      [ "Debsums", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3916", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3917", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3918", null ],
      [ "RKHunter", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3919", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3920", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3921", null ],
      [ "AIDE optionnel", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3922", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3923", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3924", null ],
      [ "Verifications finales", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3925", null ],
      [ "============================================================================", "md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3926", null ]
    ] ],
    [ "backup_qai", "md__v_m_2scripts_01pour_01nodered_2backup__qai.html", [
      [ "==========================================================", "md__v_m_2scripts_01pour_01nodered_2backup__qai.html#autotoc_md3823", null ],
      [ "Sauvegarde + purge MariaDB - Projet QAI", "md__v_m_2scripts_01pour_01nodered_2backup__qai.html#autotoc_md3824", null ],
      [ "==========================================================", "md__v_m_2scripts_01pour_01nodered_2backup__qai.html#autotoc_md3825", null ],
      [ "1. Sauvegarde compressée", "md__v_m_2scripts_01pour_01nodered_2backup__qai.html#autotoc_md3826", null ],
      [ "2. Si sauvegarde OK, purge des anciennes données", "md__v_m_2scripts_01pour_01nodered_2backup__qai.html#autotoc_md3827", null ],
      [ "3. Suppression des sauvegardes de plus de 60 jours", "md__v_m_2scripts_01pour_01nodered_2backup__qai.html#autotoc_md3828", null ]
    ] ],
    [ "qai_check_services", "md__v_m_2scripts_01pour_01nodered_2qai__check__services.html", null ],
    [ "qai_create_backup", "md__v_m_2scripts_01pour_01nodered_2qai__create__backup.html", null ],
    [ "qai_list_backups", "md__v_m_2scripts_01pour_01nodered_2qai__list__backups.html", null ],
    [ "qai_prepare_backup_download", "md__v_m_2scripts_01pour_01nodered_2qai__prepare__backup__download.html", null ],
    [ "qai_restart_services", "md__v_m_2scripts_01pour_01nodered_2qai__restart__services.html", null ],
    [ "qai_restore_backup", "md__v_m_2scripts_01pour_01nodered_2qai__restore__backup.html", null ],
    [ "Espaces de nommage", "namespaces.html", [
      [ "Liste des espaces de nommage", "namespaces.html", "namespaces_dup" ],
      [ "Membres de l'espace de nommage", "namespacemembers.html", [
        [ "Tout", "namespacemembers.html", "namespacemembers_dup" ],
        [ "Fonctions", "namespacemembers_func.html", "namespacemembers_func" ],
        [ "Variables", "namespacemembers_vars.html", null ]
      ] ]
    ] ],
    [ "Classes", "annotated.html", [
      [ "Liste des classes", "annotated.html", "annotated_dup" ],
      [ "Index des classes", "classes.html", null ],
      [ "Membres de classe", "functions.html", [
        [ "Tout", "functions.html", null ],
        [ "Fonctions", "functions_func.html", null ],
        [ "Variables", "functions_vars.html", null ]
      ] ]
    ] ],
    [ "Fichiers", "files.html", [
      [ "Liste des fichiers", "files.html", "files_dup" ],
      [ "Membres de fichier", "globals.html", [
        [ "Tout", "globals.html", null ],
        [ "Variables", "globals_vars.html", null ]
      ] ]
    ] ]
  ] ]
];

var NAVTREEINDEX =
[
"afficheur_l_e_d_8py.html",
"index.html#autotoc_md2932",
"md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md242",
"md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md770",
"md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1100",
"md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1160",
"md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md1927",
"md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2381",
"md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html",
"md__tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3283",
"md__tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md4073",
"md__v_m_2inventaire__outils__qai__vmmonitoring_8eryann_8lan__20260518__160255.html#autotoc_md4108",
"md__v_m_2script_01durcissement_2durcissement_rasp.html#autotoc_md3909",
"namespaceservices_1_1etat.html#a6abfa7d0ffa39ade9f6cb9b96c93e509",
"namespacetest__mqtt__service__materiel.html#a7ef7e0ba4dbb24a9678021d2cf41cfc6"
];

const SYNCONMSG = 'cliquez pour désactiver la synchronisation du panel';
const SYNCOFFMSG = 'cliquez pour activer la synchronisation du panel';
const LISTOFALLMEMBERS = 'Liste de tous les membres';