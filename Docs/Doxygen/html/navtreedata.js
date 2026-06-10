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
    [ "Documentation technique e6mqa", "index.html", "index" ],
    [ "e6mqa", "md__r_e_a_d_m_e.html", [
      [ "Système de mesure de la qualité de l’air intérieur (QAI)", "md__r_e_a_d_m_e.html#autotoc_md11", null ],
      [ "Présentation du projet", "md__r_e_a_d_m_e.html#autotoc_md13", null ],
      [ "Documentation technique", "md__r_e_a_d_m_e.html#autotoc_md15", null ],
      [ "Fonctionnalités principales", "md__r_e_a_d_m_e.html#autotoc_md16", [
        [ "Boîtier de mesure Raspberry Pi", "md__r_e_a_d_m_e.html#autotoc_md17", null ],
        [ "Serveur de supervision", "md__r_e_a_d_m_e.html#autotoc_md18", null ]
      ] ],
      [ "Architecture du projet", "md__r_e_a_d_m_e.html#autotoc_md20", null ],
      [ "Technologies utilisées", "md__r_e_a_d_m_e.html#autotoc_md22", [
        [ "Matériel", "md__r_e_a_d_m_e.html#autotoc_md23", null ],
        [ "Logiciels", "md__r_e_a_d_m_e.html#autotoc_md24", null ]
      ] ],
      [ "Structure du projet", "md__r_e_a_d_m_e.html#autotoc_md26", null ],
      [ "Topics MQTT utilisés", "md__r_e_a_d_m_e.html#autotoc_md28", [
        [ "Annonce des boîtiers", "md__r_e_a_d_m_e.html#autotoc_md29", null ],
        [ "Statut des boîtiers", "md__r_e_a_d_m_e.html#autotoc_md30", null ],
        [ "Configuration des boîtiers", "md__r_e_a_d_m_e.html#autotoc_md31", null ],
        [ "Commandes envoyées aux boîtiers", "md__r_e_a_d_m_e.html#autotoc_md32", null ],
        [ "Publication des mesures", "md__r_e_a_d_m_e.html#autotoc_md33", null ]
      ] ],
      [ "Base de données", "md__r_e_a_d_m_e.html#autotoc_md35", [
        [ "Tables principales", "md__r_e_a_d_m_e.html#autotoc_md36", null ]
      ] ],
      [ "Installation du projet", "md__r_e_a_d_m_e.html#autotoc_md38", [
        [ "Clonage du dépôt", "md__r_e_a_d_m_e.html#autotoc_md39", null ]
      ] ],
      [ "Installation des dépendances Python", "md__r_e_a_d_m_e.html#autotoc_md41", [
        [ "Création d’un environnement virtuel", "md__r_e_a_d_m_e.html#autotoc_md42", null ],
        [ "Activation", "md__r_e_a_d_m_e.html#autotoc_md43", null ],
        [ "Installation des dépendances", "md__r_e_a_d_m_e.html#autotoc_md44", null ]
      ] ],
      [ "Services systemd", "md__r_e_a_d_m_e.html#autotoc_md46", [
        [ "Services du Raspberry Pi", "md__r_e_a_d_m_e.html#autotoc_md47", null ],
        [ "Commandes utiles", "md__r_e_a_d_m_e.html#autotoc_md48", [
          [ "Démarrer le service", "md__r_e_a_d_m_e.html#autotoc_md49", null ],
          [ "Vérifier le statut", "md__r_e_a_d_m_e.html#autotoc_md50", null ],
          [ "Lire les logs", "md__r_e_a_d_m_e.html#autotoc_md51", null ]
        ] ],
        [ "Services du serveur de monitoring", "md__r_e_a_d_m_e.html#autotoc_md53", null ],
        [ "Commandes utiles", "md__r_e_a_d_m_e.html#autotoc_md54", [
          [ "Vérifier un service", "md__r_e_a_d_m_e.html#autotoc_md55", null ],
          [ "Lire les logs", "md__r_e_a_d_m_e.html#autotoc_md56", null ],
          [ "Redémarrer un service", "md__r_e_a_d_m_e.html#autotoc_md57", null ]
        ] ]
      ] ],
      [ "Tests MQTT", "md__r_e_a_d_m_e.html#autotoc_md59", [
        [ "Écoute des mesures", "md__r_e_a_d_m_e.html#autotoc_md60", null ],
        [ "Écoute des annonces", "md__r_e_a_d_m_e.html#autotoc_md61", null ],
        [ "Écoute des statuts", "md__r_e_a_d_m_e.html#autotoc_md62", null ],
        [ "Envoi d’une commande START", "md__r_e_a_d_m_e.html#autotoc_md63", null ],
        [ "Envoi d’une commande STOP", "md__r_e_a_d_m_e.html#autotoc_md64", null ]
      ] ],
      [ "Sécurité", "md__r_e_a_d_m_e.html#autotoc_md66", null ],
      [ "Documentation technique", "md__r_e_a_d_m_e.html#autotoc_md68", [
        [ "Documentation Doxygen", "md__r_e_a_d_m_e.html#autotoc_md69", null ],
        [ "Guides de maintenance", "md__r_e_a_d_m_e.html#autotoc_md70", null ],
        [ "Documentation utilisateur", "md__r_e_a_d_m_e.html#autotoc_md71", null ],
        [ "Documentation SysML", "md__r_e_a_d_m_e.html#autotoc_md72", null ]
      ] ],
      [ "Auteur", "md__r_e_a_d_m_e.html#autotoc_md74", null ],
      [ "Licence", "md__r_e_a_d_m_e.html#autotoc_md76", null ]
    ] ],
    [ "tests", "md__code_2qai_2scripts_2testsunitaires_2tests.html", null ],
    [ "Guide d’installation du système de mesure de la qualité de l’air intérieur", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html", [
      [ "Projet BTS CIEL – Option IR", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md152", [
        [ "Jean‑Michel Perra – Session 2026", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md153", null ]
      ] ],
      [ "1. Présentation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md155", [
        [ "1.1 Objectif du document", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md156", null ]
      ] ],
      [ "2. Architecture générale", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md158", null ],
      [ "3. Installation de Proxmox VE", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md160", [
        [ "3.1 Préparation du serveur", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md161", null ],
        [ "3.2 Installation de Proxmox", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md163", [
          [ "Téléchargement de l’ISO", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md164", null ],
          [ "Installation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md165", null ]
        ] ],
        [ "3.3 Configuration réseau Proxmox", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md167", null ],
        [ "3.4 Installation des points d’accès Wi‑Fi", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md169", [
          [ "Installation des paquets", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md170", null ],
          [ "Activation des services", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md172", null ]
        ] ],
        [ "3.5 Configuration NAT et routage", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md174", null ]
      ] ],
      [ "4. Installation de la machine virtuelle vmMonitoring", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md176", [
        [ "4.1 Présentation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md177", null ]
      ] ],
      [ "5. Installation Debian vmMonitoring", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md179", [
        [ "5.1 Installation système", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md180", null ],
        [ "5.2 Installation Python", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md182", [
          [ "Installation des dépendances", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md184", null ]
        ] ],
        [ "5.3 Création de l’environnement virtuel", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md186", null ]
      ] ],
      [ "6. Installation Mosquitto MQTT", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md188", [
        [ "6.1 Installation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md189", null ],
        [ "6.2 Configuration TLS", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md191", null ],
        [ "6.3 Configuration ACL", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md193", null ],
        [ "6.4 Activation du service", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md195", null ],
        [ "6.5 Vérification MQTT", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md197", null ]
      ] ],
      [ "7. Installation MariaDB", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md199", [
        [ "7.1 Installation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md200", null ],
        [ "7.2 Sécurisation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md202", null ],
        [ "7.3 Création de la base", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md204", null ],
        [ "7.4 Import de la structure", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md206", null ]
      ] ],
      [ "8. Installation Node‑RED", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md208", [
        [ "8.1 Installation Node.js", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md209", null ],
        [ "8.2 Installation Node‑RED", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md211", null ],
        [ "8.3 Instances Node‑RED", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md213", null ],
        [ "8.4 Services systemd", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md215", null ]
      ] ],
      [ "9. Installation Apache2", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md217", [
        [ "9.1 Installation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md218", null ],
        [ "9.2 Activation HTTPS", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md220", null ],
        [ "9.3 Ports utilisés", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md222", null ]
      ] ],
      [ "10. Installation des services Python QAI", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md224", [
        [ "10.1 Services utilisés", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md225", null ],
        [ "10.2 Exemple de service systemd", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md227", null ],
        [ "10.3 Activation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md229", null ]
      ] ],
      [ "11. Installation du serveur de réplication", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md231", [
        [ "11.1 Présentation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md232", null ],
        [ "11.2 Installation MariaDB", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md234", null ],
        [ "11.3 Configuration réplication", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md236", null ]
      ] ],
      [ "12. Installation du Raspberry Pi QAI", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md238", [
        [ "12.1 Présentation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md239", null ],
        [ "12.2 Installation système", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md241", null ],
        [ "12.3 Installation des paquets", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md243", null ],
        [ "12.4 Installation des dépendances Python", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md245", null ]
      ] ],
      [ "13. Installation matérielle Raspberry Pi", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md247", [
        [ "13.1 Raccordement du capteur SGP30", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md248", null ],
        [ "13.2 Activation I2C", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md250", null ],
        [ "13.3 Vérification du capteur", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md252", null ]
      ] ],
      [ "14. Installation du service QAI", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md254", [
        [ "14.1 Service systemd", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md255", null ],
        [ "14.2 Exemple de configuration", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md257", null ],
        [ "14.3 Activation", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md259", null ]
      ] ],
      [ "15. Configuration réseau Raspberry Pi", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md261", null ],
      [ "16. Sécurisation des systèmes", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md263", [
        [ "16.1 Pare‑feu UFW", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md264", null ],
        [ "16.2 Fail2Ban", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md266", null ],
        [ "16.3 MQTT TLS", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md268", null ],
        [ "16.4 Séparation réseau", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md270", null ]
      ] ],
      [ "17. Vérifications finales", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md272", [
        [ "17.1 Vérification des services", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md273", null ],
        [ "17.2 Vérification MQTT", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md275", null ],
        [ "17.3 Vérification Node‑RED", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md277", null ],
        [ "17.4 Vérification MariaDB", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md279", null ]
      ] ],
      [ "18. Sauvegarde et maintenance", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md281", [
        [ "18.1 Sauvegardes Proxmox", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md282", null ],
        [ "18.2 Journaux systemd", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md284", null ],
        [ "18.3 Mises à jour système", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md286", null ]
      ] ],
      [ "19. Conclusion", "md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md288", null ]
    ] ],
    [ "Installation et configuration de Zabbix Agent 2 sous Debian 13 (Trixie)", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md290", null ],
      [ "Installation de l'agent", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md292", null ],
      [ "Configuration de l'agent", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md294", [
        [ "Description des paramètres", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md295", null ]
      ] ],
      [ "Activation du service", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md297", null ],
      [ "Vérification du service", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md299", null ],
      [ "Vérification de la configuration", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md301", null ],
      [ "Vérification de l'écoute réseau", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md303", null ],
      [ "Configuration du pare-feu", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md305", null ],
      [ "Vérification des métriques", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md307", null ],
      [ "Vérification des journaux", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md309", null ],
      [ "Vérification de la communication avec le serveur", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md311", null ],
      [ "Vérification dans l'interface Zabbix", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md313", null ],
      [ "Contrôle complet", "md__docs_2_manuel___maintenance_2commun_2__agent__zabbix.html#autotoc_md315", null ]
    ] ],
    [ "Fiche AIDE (Advanced Intrusion Detection Environment)", "md__docs_2_manuel___maintenance_2commun_2__aide.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md317", null ],
      [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md319", [
        [ "Mise à jour du système", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md320", null ],
        [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md321", null ],
        [ "Vérification de l'installation", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md322", null ]
      ] ],
      [ "Initialisation de la base", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md324", [
        [ "Création de la base d'intégrité", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md325", null ],
        [ "Activation de la base", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md326", null ],
        [ "Vérification", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md327", null ]
      ] ],
      [ "Configuration", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md329", [
        [ "Fichier principal", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md330", null ],
        [ "Répertoire des règles", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md331", null ],
        [ "Paramètres supplémentaires", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md332", null ]
      ] ],
      [ "Vérification de l'intégrité", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md334", [
        [ "Contrôle complet", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md335", null ],
        [ "Recherche d'un fichier particulier", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md337", null ],
        [ "Vérifier plusieurs fichiers", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md339", null ]
      ] ],
      [ "Mise à jour de la base", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md341", null ],
      [ "Exécution automatique sur Raspberry", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md343", [
        [ "Timer systemd", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md344", null ],
        [ "Afficher les timers", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md346", null ],
        [ "Vérifier les exécutions précédentes", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md348", null ],
        [ "Exécuter immédiatement un contrôle", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md350", null ]
      ] ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md352", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md353", null ],
        [ "Règles", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md354", null ],
        [ "Base d'intégrité", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md355", null ],
        [ "Nouvelle base", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md356", null ],
        [ "Contrôle quotidien", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md357", null ],
        [ "Timer systemd", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md358", null ]
      ] ],
      [ "Utilisation en cybersécurité", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md360", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2commun_2__aide.html#autotoc_md362", null ]
    ] ],
    [ "Fiche configuration et explication du service auditd", "md__docs_2_manuel___maintenance_2commun_2__auditd.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md364", null ],
      [ "1. Installation du service auditd", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md366", [
        [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md367", null ],
        [ "Vérification du service", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md368", null ]
      ] ],
      [ "2. Vérification de l'état d'audit", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md370", [
        [ "Commande", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md371", null ],
        [ "Résultat observé", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md372", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md373", null ]
      ] ],
      [ "3. Configuration principale du service", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md375", [
        [ "Paramètres importants observés", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md376", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md377", null ]
      ] ],
      [ "4. Fichier de règles du projet QAI", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md379", [
        [ "Contenu du fichier", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md380", null ]
      ] ],
      [ "5. Explication des règles d'audit", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md382", [
        [ "Surveillance des comptes utilisateurs", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md383", null ],
        [ "Surveillance des droits sudo", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md385", null ],
        [ "Surveillance de la configuration SSH", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md387", null ],
        [ "Surveillance du pare-feu UFW", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md389", null ],
        [ "Surveillance de Fail2ban", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md391", null ],
        [ "Surveillance des services systemd", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md393", null ],
        [ "Surveillance des journaux d'authentification", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md395", null ]
      ] ],
      [ "6. Chargement des règles", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md397", [
        [ "Commande", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md398", null ],
        [ "Redémarrage du service", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md399", null ],
        [ "Résultat observé", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md400", null ]
      ] ],
      [ "7. Vérification des règles actives", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md402", [
        [ "Commande", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md403", null ]
      ] ],
      [ "8. Recherche dans les événements d'audit", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md405", [
        [ "Rechercher les événements liés à SSH", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md406", null ],
        [ "Rechercher les événements liés au pare-feu", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md408", null ],
        [ "Rechercher les événements liés aux comptes utilisateurs", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md410", null ],
        [ "Rechercher les événements liés aux droits sudo", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md412", null ]
      ] ],
      [ "9. Analyse des résultats observés", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md414", null ],
      [ "10. Intérêt pour la sécurité", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md416", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md418", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md419", null ],
        [ "Commandes utiles", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md420", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2commun_2__auditd.html#autotoc_md422", null ]
    ] ],
    [ "Fiche debsums", "md__docs_2_manuel___maintenance_2commun_2__debsum.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md424", null ],
      [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md426", [
        [ "Mise à jour du système", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md427", null ],
        [ "Installation de debsums", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md428", null ],
        [ "Vérification de l'installation", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md429", null ]
      ] ],
      [ "Vérification de l'intégrité du système", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md431", [
        [ "Vérifier tous les paquets", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md432", null ],
        [ "Afficher uniquement les erreurs", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md434", null ],
        [ "Vérifier un paquet spécifique", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md436", null ],
        [ "Rechercher les fichiers manquants", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md438", null ],
        [ "Vérifier uniquement les fichiers de configuration", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md440", null ]
      ] ],
      [ "Analyse des résultats", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md442", [
        [ "Aucun résultat", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md443", null ],
        [ "Fichier modifié", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md445", null ],
        [ "Fichier manquant", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md447", null ]
      ] ],
      [ "Réinstallation d'un paquet compromis", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md449", null ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md451", [
        [ "Exécutable", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md452", null ],
        [ "Documentation", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md453", null ],
        [ "Base de données des paquets", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md454", null ],
        [ "Page de manuel", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md455", null ]
      ] ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md457", [
        [ "Commandes essentielles", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md458", null ],
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md459", null ]
      ] ],
      [ "Utilisation en cybersécurité", "md__docs_2_manuel___maintenance_2commun_2__debsum.html#autotoc_md461", null ]
    ] ],
    [ "Fiche durcissement complémentaire du système", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md463", null ],
      [ "Suppression des services inutiles", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md465", [
        [ "Objectif", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md466", null ],
        [ "Suppression d'Exim4", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md468", [
          [ "Désinstallation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md469", null ],
          [ "Vérification", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md470", null ]
        ] ],
        [ "Suppression d'Avahi", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md472", [
          [ "Désactivation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md473", null ],
          [ "Désinstallation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md474", null ],
          [ "Vérification", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md475", null ]
        ] ]
      ] ],
      [ "Désactivation de protocoles réseau rarement utilisés", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md477", [
        [ "Objectif", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md478", null ],
        [ "Configuration", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md480", null ],
        [ "Vérification", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md482", null ],
        [ "Fichier important", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md484", null ]
      ] ],
      [ "Mise en place d'AppArmor", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md486", [
        [ "Objectif", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md487", null ],
        [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md489", null ],
        [ "Activation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md491", null ],
        [ "Vérification", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md493", null ],
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md495", null ]
      ] ],
      [ "Mise en place d'AIDE", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md497", [
        [ "Objectif", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md498", null ],
        [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md500", null ],
        [ "Initialisation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md502", null ],
        [ "Contrôle d'intégrité", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md504", null ],
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md506", null ]
      ] ],
      [ "Outils complémentaires de surveillance", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md508", [
        [ "Objectif", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md509", null ],
        [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md511", null ],
        [ "RKHunter", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md513", [
          [ "Initialisation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md514", null ],
          [ "Analyse", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md515", null ]
        ] ],
        [ "Debsums", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md517", [
          [ "Vérification", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md518", null ]
        ] ],
        [ "Needrestart", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md520", [
          [ "Exécution", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md521", null ]
        ] ],
        [ "Apt-listchanges", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md523", null ],
        [ "Apt-listbugs", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md525", null ],
        [ "Sysstat", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md527", [
          [ "Activation", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md528", null ]
        ] ]
      ] ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md530", null ],
      [ "À retenir", "md__docs_2_manuel___maintenance_2commun_2__durcissment_01complementaire.html#autotoc_md532", null ]
    ] ],
    [ "Installation et configuration de GLPI Agent sous Debian 13", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md534", null ],
      [ "Vérification de l'installation", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md536", null ],
      [ "Vérification du service", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md538", null ],
      [ "Configuration du serveur GLPI", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md540", [
        [ "Description des paramètres", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md541", null ]
      ] ],
      [ "Vérifier la configuration appliquée", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md543", null ],
      [ "Récupération de l'empreinte SSL (Fingerprint)", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md545", null ],
      [ "Conversion au format GLPI Agent", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md547", null ],
      [ "Modification de la configuration", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md549", null ],
      [ "Redémarrage du service", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md551", null ],
      [ "Forcer un inventaire", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md553", null ],
      [ "Vérification dans GLPI", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md555", null ],
      [ "Vérification finale", "md__docs_2_manuel___maintenance_2commun_2__glpi__agent.html#autotoc_md557", null ]
    ] ],
    [ "Fiche politique de mots de passe", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md559", null ],
      [ "1. Installation du module de contrôle des mots de passe", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md561", [
        [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md562", null ],
        [ "Vérification", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md563", null ]
      ] ],
      [ "2. Configuration de la complexité des mots de passe", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md565", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md566", null ],
        [ "Longueur minimale", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md568", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md569", null ]
        ] ],
        [ "Présence obligatoire d'un chiffre", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md571", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md572", null ]
        ] ],
        [ "Présence obligatoire d'une lettre majuscule", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md574", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md575", null ]
        ] ],
        [ "Présence obligatoire d'une lettre minuscule", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md577", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md578", null ]
        ] ],
        [ "Présence obligatoire d'un caractère spécial", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md580", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md581", null ]
        ] ],
        [ "Nombre de tentatives autorisées", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md583", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md584", null ]
        ] ]
      ] ],
      [ "3. Configuration PAM", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md586", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md587", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md588", null ]
        ] ]
      ] ],
      [ "4. Sécurisation du stockage des mots de passe", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md590", [
        [ "Utilisation de Yescrypt", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md592", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md593", null ]
        ] ]
      ] ],
      [ "5. Politique d'expiration des mots de passe", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md595", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md596", null ],
        [ "Durée maximale de validité", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md598", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md599", null ]
        ] ],
        [ "Délai minimum entre deux changements", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md601", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md602", null ]
        ] ],
        [ "Avertissement avant expiration", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md604", [
          [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md605", null ]
        ] ]
      ] ],
      [ "6. Permissions par défaut", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md607", [
        [ "Explication", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md609", null ]
      ] ],
      [ "7. Application de la politique à un compte", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md611", null ],
      [ "8. Vérification de la configuration", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md614", [
        [ "Vérification de pwquality", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md615", null ],
        [ "Vérification de PAM", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md617", null ],
        [ "Vérification de l'algorithme de hachage", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md619", null ],
        [ "Vérification de la politique globale", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md621", null ],
        [ "Vérification d'un compte", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md623", null ]
      ] ],
      [ "Intérêt pour la sécurité", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md625", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md627", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md628", null ],
        [ "Commandes utiles", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md629", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md631", null ]
    ] ],
    [ "Fiche installation, configuration et paramétrage de RKHunter", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md633", null ],
      [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md635", null ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md637", null ],
      [ "Configuration retenue", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md639", null ],
      [ "Contrôle de la configuration", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md641", null ],
      [ "Initialisation de la base d'empreintes", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md643", null ],
      [ "Mise à jour de la base de signatures", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md645", null ],
      [ "Analyse manuelle", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md647", null ],
      [ "Automatisation quotidienne", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md649", null ],
      [ "Vérification du service Cron", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md651", null ],
      [ "Consultation des journaux", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md653", null ],
      [ "Alertes courantes", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md655", [
        [ "Fichiers système modifiés", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md656", null ],
        [ "Utilisateurs ajoutés", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md658", null ],
        [ "Fichier caché détecté", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md660", null ]
      ] ],
      [ "Bonnes pratiques", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md662", null ],
      [ "Récapitulatif des fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md664", [
        [ "Résultat attendu", "md__docs_2_manuel___maintenance_2commun_2__rkhunter.html#autotoc_md665", null ]
      ] ]
    ] ],
    [ "Fiche configuration de la centralisation et de l'archivage des journaux", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md667", null ],
      [ "1. Architecture", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md669", null ],
      [ "2. Installation des services", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md671", [
        [ "Installation de Rsyslog", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md672", null ],
        [ "Installation de Logrotate", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md674", null ]
      ] ],
      [ "3. Fichiers de configuration", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md676", [
        [ "Configuration principale Rsyslog", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md677", null ],
        [ "Configuration de centralisation", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md678", null ],
        [ "Journal dédié UFW", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md679", null ],
        [ "Autorité de certification", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md680", null ],
        [ "Configuration générale Logrotate", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md681", null ],
        [ "Configurations spécifiques", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md682", null ]
      ] ],
      [ "4. Journaux enregistrés localement", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md684", [
        [ "Journaux système", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md685", null ],
        [ "Journaux de sécurité", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md687", null ],
        [ "Journaux applicatifs", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md689", null ]
      ] ],
      [ "5. Mise en place de la centralisation TLS", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md691", [
        [ "Création du répertoire des certificats", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md692", null ],
        [ "Création du fichier de configuration", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md694", null ],
        [ "Explication de la configuration", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md696", [
          [ "Chiffrement TLS", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md697", null ],
          [ "Autorité de certification", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md698", null ],
          [ "Serveur distant", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md699", null ],
          [ "Port TLS", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md700", null ],
          [ "Authentification", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md701", null ],
          [ "File d'attente locale", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md702", null ],
          [ "Sauvegarde à l'arrêt", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md703", null ],
          [ "Reconnexion automatique", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md704", null ]
        ] ],
        [ "Vérification de la configuration", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md706", null ],
        [ "Redémarrage du service", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md708", null ],
        [ "Vérification de la connexion TLS", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md710", null ],
        [ "Test de transmission", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md712", null ]
      ] ],
      [ "6. Journal dédié au pare-feu", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md714", null ],
      [ "7. Rotation des journaux avec Logrotate", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md716", [
        [ "Configuration générale", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md717", null ]
      ] ],
      [ "8. Rotation des journaux système", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md719", null ],
      [ "9. Rotation des journaux de sécurité", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md721", [
        [ "Fail2Ban", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md722", null ],
        [ "UFW", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md724", null ],
        [ "RKHunter", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md726", null ]
      ] ],
      [ "10. Rotation des journaux applicatifs", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md728", [
        [ "Mosquitto", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md729", null ],
        [ "Zabbix", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md731", null ],
        [ "Exemple personnalisé", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md733", null ]
      ] ],
      [ "11. Vérifications", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md735", [
        [ "Vérifier la configuration Rsyslog", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md736", null ],
        [ "Vérifier le service", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md738", null ],
        [ "Vérifier la connexion TLS", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md740", null ],
        [ "Vérifier les rotations", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md742", null ],
        [ "Vérifier les archives", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md744", null ],
        [ "Générer un événement de test", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md746", null ]
      ] ],
      [ "12. Dépannage", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md748", null ],
      [ "Intérêt pour la sécurité", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md750", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md752", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md753", null ],
        [ "Commandes utiles", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md754", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2commun_2__rsyslog.html#autotoc_md755", null ]
    ] ],
    [ "Fiche sysstat", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md757", null ],
      [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md759", [
        [ "Mise à jour du système", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md760", null ],
        [ "Installation de sysstat", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md761", null ],
        [ "Vérification de l'installation", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md762", null ]
      ] ],
      [ "Activation de la collecte", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md764", null ],
      [ "Consultation des statistiques", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md766", [
        [ "Charge CPU en temps réel", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md767", null ],
        [ "Utilisation mémoire", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md769", null ],
        [ "Activité des disques", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md771", null ],
        [ "Activité réseau", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md773", null ],
        [ "Charge système", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md775", null ]
      ] ],
      [ "Utilisation de iostat", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md777", [
        [ "Statistiques CPU et disque", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md778", null ],
        [ "Actualisation toutes les 2 secondes", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md780", null ],
        [ "Affichage détaillé", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md782", null ]
      ] ],
      [ "Utilisation de mpstat", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md784", [
        [ "Statistiques globales CPU", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md785", null ],
        [ "Statistiques par cœur", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md787", null ],
        [ "Actualisation toutes les secondes", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md789", null ]
      ] ],
      [ "Utilisation de pidstat", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md791", [
        [ "Surveillance des processus", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md792", null ],
        [ "Utilisation CPU par processus", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md794", null ],
        [ "Utilisation mémoire", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md796", null ],
        [ "Entrées/sorties disque", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md798", null ]
      ] ],
      [ "Consultation des données historiques", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md800", [
        [ "Afficher les statistiques d'hier", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md802", null ],
        [ "Afficher les statistiques d'un jour précis", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md804", null ]
      ] ],
      [ "Export des données", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md806", [
        [ "Format CSV", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md807", null ],
        [ "Format JSON", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md809", null ],
        [ "Format XML", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md811", null ]
      ] ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md813", [
        [ "Configuration principale", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md814", null ],
        [ "Service systemd", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md816", null ],
        [ "Données collectées", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md818", null ],
        [ "Documentation", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md820", null ]
      ] ],
      [ "Analyse des performances", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md822", [
        [ "Utilisation CPU élevée", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md823", null ],
        [ "Saturation mémoire", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md825", null ],
        [ "Saturation disque", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md827", null ]
      ] ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md829", [
        [ "Installation", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md830", null ],
        [ "Commandes essentielles", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md831", null ],
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md832", null ]
      ] ],
      [ "Utilisation en cybersécurité", "md__docs_2_manuel___maintenance_2commun_2__sysstat.html#autotoc_md834", null ]
    ] ],
    [ "Fiche Mise à jour automatique de sécurité avec unattended-upgrades", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md836", null ],
      [ "1. Installation du service", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md838", [
        [ "Installation du paquet", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md839", null ],
        [ "Activation des mises à jour automatiques", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md840", null ]
      ] ],
      [ "2. Configuration", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md842", [
        [ "Configuration principale", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md843", null ],
        [ "Planification automatique", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md845", [
          [ "Signification des paramètres", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md846", null ]
        ] ]
      ] ],
      [ "3. Fonctionnement", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md848", null ],
      [ "4. Vérification du fonctionnement", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md850", [
        [ "Vérification du service", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md851", [
          [ "Analyse", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md852", null ]
        ] ],
        [ "Vérification des journaux", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md854", [
          [ "Analyse", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md855", null ]
        ] ],
        [ "Test en mode simulation", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md857", [
          [ "Analyse", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md858", null ]
        ] ]
      ] ],
      [ "5. Intérêt pour la sécurité", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md860", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md862", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md863", null ],
        [ "Commandes utiles", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md864", null ],
        [ "Conclusion", "md__docs_2_manuel___maintenance_2commun_2__unattended-upgrades.html#autotoc_md865", null ]
      ] ]
    ] ],
    [ "Fichiers de configuration du serveur opti2", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__fichiers__configuration__reseaux.html", null ],
    [ "Fiche installation et configuration du serveur opti2 pour le réseau et le routage", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html", [
      [ "1. Architecture retenue", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md909", null ],
      [ "2. Schéma de routage", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md911", null ],
      [ "3. Politique de filtrage", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md913", [
        [ "Objectif", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md907", null ],
        [ "Matrice des flux", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md914", null ]
      ] ],
      [ "4. Dépendances logicielles", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md916", null ],
      [ "5. Configuration réseau", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md918", [
        [ "Fichier", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md919", null ],
        [ "Configuration", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md920", null ]
      ] ],
      [ "6. Activation du routage", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md922", null ],
      [ "7. Configuration Wi-Fi", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md924", [
        [ "SSID", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md925", null ],
        [ "Fichiers", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md926", null ]
      ] ],
      [ "8. Services hostapd", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md928", null ],
      [ "9. Configuration DHCP et DNS", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md930", [
        [ "Fichier", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md931", null ],
        [ "Plages DHCP", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md932", null ]
      ] ],
      [ "10. Configuration nftables", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md934", [
        [ "Fichier", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md935", null ]
      ] ],
      [ "11. NAT", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md937", null ],
      [ "12. Vérifications", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md939", null ],
      [ "13. Fichiers de configuration", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md941", null ],
      [ "14. Sauvegarde", "md__docs_2_manuel___maintenance_2opti2__proxmox_2__opti2__reseau__routage__et__filtrage.html#autotoc_md943", null ]
    ] ],
    [ "Fiche configuration de Fail2Ban", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md973", null ],
      [ "2. Architecture", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md975", [
        [ "Service système", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md976", null ],
        [ "Processus principal", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md977", null ],
        [ "Service protégé", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md978", null ],
        [ "Pare-feu utilisé", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md979", null ]
      ] ],
      [ "3. Fonctionnement", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md981", null ],
      [ "4. Configuration observée", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md983", [
        [ "État du service", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md984", null ],
        [ "Jails actives", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md985", null ],
        [ "Jail configurée", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md986", null ]
      ] ],
      [ "5. Fichiers de configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md988", [
        [ "Configuration principale", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md989", null ],
        [ "Configuration locale", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md990", null ]
      ] ],
      [ "6. Vérification du fonctionnement", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md992", [
        [ "État général", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md993", null ],
        [ "Détails de la jail SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md994", null ]
      ] ],
      [ "7. Consultation des journaux", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md996", [
        [ "Journal du service", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md997", null ],
        [ "Journal SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md998", null ],
        [ "Journal d'authentification", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md999", null ]
      ] ],
      [ "8. Administration", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1001", [
        [ "Redémarrer le service", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1002", null ],
        [ "Recharger la configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1003", null ],
        [ "Vérifier l'activation au démarrage", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1004", null ]
      ] ],
      [ "9. Gestion des bannissements", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1006", [
        [ "Afficher les adresses bannies", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1007", null ],
        [ "Débannir une adresse IP", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1008", null ],
        [ "Bannir manuellement une adresse IP", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1009", null ],
        [ "Débannir une adresse IP", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1010", null ],
        [ "Réinitialiser tous les bannissements", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1011", null ]
      ] ],
      [ "10. Test de fonctionnement", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1013", [
        [ "Depuis une autre machine", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1014", null ]
      ] ],
      [ "11. Interaction avec les autres mécanismes de sécurité", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1016", [
        [ "SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1017", null ],
        [ "UFW", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1018", null ],
        [ "Auditd", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1019", null ],
        [ "Journald et Rsyslog", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1020", null ]
      ] ],
      [ "12. Procédure de contrôle", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1022", [
        [ "Vérifier que le service est actif", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1023", null ],
        [ "Vérifier les jails", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1024", null ],
        [ "Vérifier la jail SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1025", null ],
        [ "Consulter les journaux", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1026", null ],
        [ "Vérifier les règles UFW", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1027", null ]
      ] ],
      [ "13. Intérêt dans le projet QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md1029", null ]
    ] ],
    [ "Fiche installation de Raspberry Pi OS (Debian 13)", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1031", null ],
      [ "Matériel nécessaire", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1033", [
        [ "Équipements", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1034", null ]
      ] ],
      [ "Téléchargement de Raspberry Pi Imager", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1036", [
        [ "Téléchargement", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1037", null ]
      ] ],
      [ "Préparation de la carte microSD", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1039", [
        [ "Sélection du système", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1040", null ],
        [ "Sélection du stockage", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1042", null ],
        [ "Paramètres avancés", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1044", [
          [ "Nom d'hôte", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1045", null ],
          [ "Utilisateur", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1046", null ],
          [ "Configuration SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1047", null ],
          [ "Fuseau horaire", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1048", null ],
          [ "Clavier", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1049", null ],
          [ "Réseau Wi-Fi", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1050", null ]
        ] ],
        [ "Écriture de la carte", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1052", null ]
      ] ],
      [ "Premier démarrage", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1054", [
        [ "Insertion de la carte", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1055", null ],
        [ "Vérification de l'adresse IP", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1057", null ]
      ] ],
      [ "Première connexion SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1059", [
        [ "Connexion", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1060", null ],
        [ "Vérification de la version du système", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1062", null ]
      ] ],
      [ "Mise à jour du système", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1064", [
        [ "Actualisation des dépôts", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1065", null ],
        [ "Mise à niveau", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1067", null ],
        [ "Nettoyage", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1069", null ]
      ] ],
      [ "Vérification du matériel", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1071", [
        [ "Version du noyau", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1072", null ],
        [ "Informations processeur", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1074", null ],
        [ "Mémoire", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1076", null ],
        [ "Stockage", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1078", null ]
      ] ],
      [ "Installation des outils de base", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1080", [
        [ "Paquets recommandés", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1081", null ]
      ] ],
      [ "Vérification réseau", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1083", [
        [ "Interfaces réseau", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1084", null ],
        [ "Passerelle", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1086", null ],
        [ "Résolution DNS", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1088", null ]
      ] ],
      [ "Vérification SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1090", [
        [ "État du service", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1091", null ],
        [ "Activation automatique", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1093", null ]
      ] ],
      [ "Vérifications finales", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1095", null ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1097", null ],
      [ "Étapes suivantes", "md__docs_2_manuel___maintenance_2qai_2__qai__installation__raspberry__pi__os.html#autotoc_md1099", null ]
    ] ],
    [ "Configuration et vérification MQTT du boîtier QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1101", null ],
      [ "Installation des outils MQTT", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1103", [
        [ "Mise à jour du système", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1104", null ],
        [ "Installation des clients MQTT", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1105", null ]
      ] ],
      [ "Installation du certificat TLS", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1107", [
        [ "Création du répertoire", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1108", null ],
        [ "Copie du certificat depuis vmmonitoring", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1109", null ]
      ] ],
      [ "Configuration MQTT", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1111", null ],
      [ "Vérification du certificat", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1113", [
        [ "Présence du certificat", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1114", null ],
        [ "Vérification du certificat", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1115", null ],
        [ "Vérification de la date d'expiration", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1116", null ]
      ] ],
      [ "Vérification réseau", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1118", [
        [ "Résolution DNS", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1119", null ],
        [ "Test de connectivité", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1120", null ],
        [ "Vérification du port MQTT", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1121", null ]
      ] ],
      [ "Vérification TLS", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1123", null ],
      [ "Vérification MQTT", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1125", [
        [ "Publication d'un message de test", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1126", null ],
        [ "Vérification depuis le serveur", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1128", null ]
      ] ],
      [ "Topics MQTT utilisés", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1130", null ],
      [ "Vérification des paquets installés", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1132", null ],
      [ "Vérification du service QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1134", null ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2qai_2__qai__mosquito.html#autotoc_md1136", null ]
    ] ],
    [ "Fiche configuration de la synchronisation horaire NTP", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1138", null ],
      [ "2. Service utilisé", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1140", [
        [ "Vérifier l'état du service", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1141", null ],
        [ "Vérifier son activation au démarrage", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1142", null ]
      ] ],
      [ "3. Fichier de configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1144", null ],
      [ "4. Configuration du serveur NTP", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1146", [
        [ "Explications", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1147", null ],
        [ "Serveur principal", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1148", null ],
        [ "Serveur de secours", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1149", null ]
      ] ],
      [ "5. Application de la configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1151", null ],
      [ "6. Vérification de la synchronisation", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1153", [
        [ "Vérification générale", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1154", null ],
        [ "Vérification détaillée", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1155", null ]
      ] ],
      [ "7. Vérification de la configuration active", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1157", null ],
      [ "8. Vérification de la résolution DNS", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1159", [
        [ "Vérification DNS", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1160", null ],
        [ "Test réseau", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1161", null ]
      ] ],
      [ "9. Consultation des journaux", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1163", null ],
      [ "10. Procédure de dépannage", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1165", [
        [ "Vérifier la connectivité réseau", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1166", null ],
        [ "Vérifier la résolution DNS", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1167", null ],
        [ "Vérifier le service", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1168", null ],
        [ "Redémarrer le service", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1169", null ],
        [ "Vérifier la synchronisation", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1170", null ]
      ] ],
      [ "11. Procédure de contrôle périodique", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1172", [
        [ "Vérifier que l'horloge est synchronisée", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1173", null ],
        [ "Vérifier le serveur utilisé", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1174", null ],
        [ "Vérifier les journaux", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1175", null ]
      ] ],
      [ "12. Intérêt dans le projet QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__ntp.html#autotoc_md1177", null ]
    ] ],
    [ "Fiche installation de Python 3.15 et des bibliothèques du projet QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1179", null ],
      [ "Objectifs", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1181", null ],
      [ "Vérification du Python système", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1183", null ],
      [ "Installation de Python 3.15 dans /opt", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1185", null ],
      [ "Pourquoi ne pas remplacer le Python système ?", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1187", null ],
      [ "Dépendances de compilation", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1189", null ],
      [ "Téléchargement et compilation de Python", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1191", null ],
      [ "Création de l'environnement virtuel QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1193", null ],
      [ "Vérification de l'environnement virtuel", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1195", null ],
      [ "Récupération du code du projet", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1197", null ],
      [ "Installation des bibliothèques Python", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1199", null ],
      [ "Bibliothèques installées", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1201", null ],
      [ "Vérification des imports Python", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1203", null ],
      [ "Configuration du service QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1205", null ],
      [ "Configuration des journaux du service", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1207", null ],
      [ "Activation du service", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1209", null ],
      [ "Contrôle du service", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1211", null ],
      [ "Éléments de contrôle attendus", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1213", null ],
      [ "Commandes de contrôle récapitulatives", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1215", [
        [ "Python système", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1216", null ],
        [ "Python QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1217", null ],
        [ "Environnement virtuel", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1218", null ],
        [ "Bibliothèques", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1219", null ],
        [ "Service QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1220", null ]
      ] ],
      [ "Procédure de dépannage", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1222", null ],
      [ "Fichiers et répertoires importants", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1224", null ],
      [ "Synthèse", "md__docs_2_manuel___maintenance_2qai_2__qai__python.html#autotoc_md1226", null ]
    ] ],
    [ "Fiche configuration du service <span class=\"tt\">qai-hostname.service</span>", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1228", null ],
      [ "2. Architecture du service", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1230", [
        [ "Fichier de service systemd", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1231", null ],
        [ "Script exécuté", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1232", null ]
      ] ],
      [ "3. Fonctionnement", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1234", null ],
      [ "4. Configuration du service", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1236", [
        [ "Contenu du fichier systemd", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1237", null ],
        [ "Explications", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1238", null ]
      ] ],
      [ "5. Script de génération du hostname", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1240", null ],
      [ "6. Fichiers modifiés", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1242", [
        [ "Hostname système", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1243", null ],
        [ "Fichier hosts", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1244", null ],
        [ "Sauvegarde automatique", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1245", null ]
      ] ],
      [ "7. Journalisation", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1247", null ],
      [ "8. Vérification du fonctionnement", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1249", [
        [ "Vérifier l'état du service", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1250", null ],
        [ "Vérifier le hostname actif", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1251", null ],
        [ "Vérifier le FQDN", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1252", null ],
        [ "Vérifier les journaux", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1253", null ]
      ] ],
      [ "9. Administration", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1255", [
        [ "Redémarrer le service", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1256", null ],
        [ "Réactiver après modification", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1257", null ],
        [ "Vérifier l'activation au démarrage", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1258", null ]
      ] ],
      [ "10. Sécurité et robustesse", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1260", null ],
      [ "11. Intérêt dans le projet QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__qai-hostname_8service.html#autotoc_md1262", null ]
    ] ],
    [ "Fiche configuration réseau du boîtier QAI Raspberry Pi", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1264", null ],
      [ "Configuration actuelle", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1266", null ],
      [ "Architecture réseau", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1268", null ],
      [ "Fichiers de configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1270", [
        [ "Configuration Wi-Fi", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1271", [
          [ "Description des paramètres", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1272", null ]
        ] ],
        [ "Résolution DNS", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1274", null ],
        [ "Nom d'hôte", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1276", null ],
        [ "Résolution locale", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1278", null ]
      ] ],
      [ "Paramètres DHCP reçus", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1280", null ],
      [ "Commandes de contrôle", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1282", [
        [ "Vérifier l'état des interfaces", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1283", null ],
        [ "Vérifier l'adresse IP", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1285", null ],
        [ "Vérifier la table de routage", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1287", null ],
        [ "Vérifier le réseau Wi-Fi utilisé", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1289", null ],
        [ "Vérifier la configuration NetworkManager", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1291", null ],
        [ "Vérifier la résolution DNS", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1293", null ],
        [ "Tester la connectivité vers la passerelle", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1295", null ],
        [ "Tester l'accès Internet", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1297", null ],
        [ "Tester la résolution DNS", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1299", null ]
      ] ],
      [ "Éléments de contrôle lors de la maintenance", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1301", [
        [ "Contrôle physique", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1302", null ],
        [ "Contrôle réseau", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1303", null ],
        [ "Contrôle des services", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1304", null ]
      ] ],
      [ "Fichiers importants à retenir", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1306", null ],
      [ "Synthèse", "md__docs_2_manuel___maintenance_2qai_2__qai__reseau.html#autotoc_md1308", null ]
    ] ],
    [ "Fiche configuration et durcissement du service SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1310", null ],
      [ "1. Installation du service SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1312", [
        [ "Installation du paquet OpenSSH", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1313", null ],
        [ "Vérification du service", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1314", null ]
      ] ],
      [ "2. Mise en place de l'authentification par clé SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1316", [
        [ "Génération de la paire de clés", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1317", null ],
        [ "Copie de la clé publique sur le serveur", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1319", null ],
        [ "Vérification de l'authentification", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1321", null ]
      ] ],
      [ "3. Organisation de la configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1323", [
        [ "Fichier principal", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1324", null ],
        [ "Fichiers complémentaires", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1325", [
          [ "Rôle des fichiers", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1326", null ]
        ] ]
      ] ],
      [ "4. Configuration de sécurité appliquée", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1328", [
        [ "Interdiction de la connexion directe de root", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1329", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1330", null ]
        ] ],
        [ "Authentification par clé publique obligatoire", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1332", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1333", null ]
        ] ],
        [ "Interdiction des mots de passe vides", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1335", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1336", null ]
        ] ],
        [ "Désactivation de l'authentification interactive", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1338", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1339", null ]
        ] ],
        [ "Restriction des utilisateurs autorisés", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1341", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1342", null ]
        ] ],
        [ "Limitation des tentatives d'authentification", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1344", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1345", null ]
        ] ],
        [ "Limitation des sessions simultanées", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1347", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1348", null ]
        ] ],
        [ "Limitation des connexions simultanées non authentifiées", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1350", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1351", null ]
        ] ],
        [ "Réduction du délai d'authentification", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1353", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1354", null ]
        ] ],
        [ "Fermeture automatique des sessions inactives", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1356", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1357", null ]
        ] ],
        [ "Désactivation du TCP KeepAlive", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1359", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1360", null ]
        ] ],
        [ "Désactivation des mécanismes de redirection", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1362", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1363", null ]
        ] ],
        [ "Journalisation renforcée", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1365", [
          [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1366", null ]
        ] ]
      ] ],
      [ "5. Bannière légale", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1368", null ],
      [ "6. Vérification de la configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1370", [
        [ "Vérification de la syntaxe", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1371", null ],
        [ "Rechargement du service", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1373", null ],
        [ "Vérification du service", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1375", null ],
        [ "Vérification de la configuration effective", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1377", null ],
        [ "Vérification des connexions", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1379", null ]
      ] ],
      [ "7. Protections complémentaires", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1381", [
        [ "Protection contre les attaques par force brute", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1382", null ],
        [ "Filtrage réseau", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1384", null ]
      ] ],
      [ "Intérêt pour la sécurité", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1386", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1388", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1389", null ],
        [ "Commandes utiles", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1390", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2qai_2__qai__sshd.html#autotoc_md1392", null ]
    ] ],
    [ "Fiche configuration et durcissement du noyau Linux avec Sysctl", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1394", null ],
      [ "1. Principe de fonctionnement", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1396", null ],
      [ "2. Fichier de configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1398", null ],
      [ "3. Protection contre l'usurpation d'adresse IP", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1400", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1401", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1402", null ]
      ] ],
      [ "4. Désactivation des redirections ICMP", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1404", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1405", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1406", null ]
      ] ],
      [ "5. Désactivation du source routing", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1408", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1409", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1410", null ]
      ] ],
      [ "6. Détection des paquets suspects", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1412", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1413", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1414", null ]
      ] ],
      [ "7. Protection contre les attaques SYN Flood", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1416", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1417", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1418", null ]
      ] ],
      [ "8. Durcissement mémoire", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1420", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1421", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1422", [
          [ "ASLR", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1423", null ],
          [ "Protection des adresses du noyau", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1425", null ],
          [ "Restriction de dmesg", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1427", null ],
          [ "Restriction ptrace", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1429", null ],
          [ "Désactivation des fonctions SysRq", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1431", null ]
        ] ]
      ] ],
      [ "9. Durcissement BPF", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1433", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1434", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1435", [
          [ "Désactivation du BPF non privilégié", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1436", null ],
          [ "Durcissement du compilateur JIT BPF", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1438", null ]
        ] ]
      ] ],
      [ "10. Protection des liens symboliques et hardlinks", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1440", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1441", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1442", null ]
      ] ],
      [ "11. Paramètres volontairement non activés", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1444", [
        [ "Désactivation définitive du chargement de modules", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1445", null ],
        [ "Désactivation du chargement automatique des line disciplines", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1447", null ],
        [ "Activation du routage IPv4", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1449", null ]
      ] ],
      [ "12. Vérification de la configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1451", [
        [ "Affichage des paramètres actifs", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1452", null ],
        [ "Vérification d'un paramètre", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1454", null ],
        [ "Vérification complète", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1456", null ]
      ] ],
      [ "Intérêt pour la sécurité", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1458", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1460", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1461", null ],
        [ "Commandes utiles", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1462", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1464", null ]
    ] ],
    [ "Fiche configuration du pare-feu UFW", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1466", null ],
      [ "2. Service utilisé", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1468", null ],
      [ "3. Politique de sécurité", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1470", [
        [ "Interprétation", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1471", [
          [ "Flux entrants", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1472", null ],
          [ "Flux sortants", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1473", null ]
        ] ]
      ] ],
      [ "4. Règles configurées", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1475", [
        [ "Accès SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1476", null ],
        [ "Supervision Zabbix", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1477", null ]
      ] ],
      [ "5. Vérification de la configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1479", [
        [ "État général", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1480", null ],
        [ "Liste des règles", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1481", null ],
        [ "Vérifier le service", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1482", null ],
        [ "Vérifier les ports ouverts", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1483", null ]
      ] ],
      [ "6. Administration du pare-feu", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1485", [
        [ "Activer UFW", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1486", null ],
        [ "Désactiver UFW", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1487", null ],
        [ "Recharger la configuration", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1488", null ],
        [ "Afficher les règles", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1489", null ],
        [ "Supprimer une règle", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1490", null ]
      ] ],
      [ "7. Ajouter une nouvelle règle", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1492", [
        [ "Autoriser un port TCP", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1493", null ],
        [ "Autoriser un port UDP", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1494", null ],
        [ "Autoriser une adresse IP spécifique", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1495", null ],
        [ "Autoriser une adresse IP vers un port précis", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1496", null ]
      ] ],
      [ "8. Journalisation", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1498", null ],
      [ "9. Intégration avec la sécurité du projet", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1500", [
        [ "SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1501", null ],
        [ "Fail2Ban", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1502", null ],
        [ "Auditd", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1503", null ]
      ] ],
      [ "10. Procédure de contrôle", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1505", [
        [ "Vérifier que le pare-feu est actif", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1506", null ],
        [ "Vérifier les règles", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1507", null ],
        [ "Vérifier le service", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1508", null ],
        [ "Vérifier le port SSH", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1509", null ],
        [ "Vérifier le port Zabbix", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1510", null ]
      ] ],
      [ "11. Intérêt dans le projet QAI", "md__docs_2_manuel___maintenance_2qai_2__qai__ufw.html#autotoc_md1512", null ]
    ] ],
    [ "Fiche installation de GLPI sur VMHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1575", null ],
      [ "Architecture", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1577", null ],
      [ "Prérequis", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1579", [
        [ "Système", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1580", null ]
      ] ],
      [ "Arborescence du projet", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1582", null ],
      [ "Configuration des variables d'environnement", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1584", null ],
      [ "Configuration Docker Compose", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1586", null ],
      [ "Démarrage des conteneurs", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1588", null ],
      [ "Vérification des volumes", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1590", null ],
      [ "Configuration Apache Reverse Proxy", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1592", [
        [ "Modules nécessaires", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1593", null ],
        [ "Création du VirtualHost", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1595", null ],
        [ "Activation du site", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1597", null ]
      ] ],
      [ "Vérifications réseau", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1599", null ],
      [ "Installation de GLPI", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1601", [
        [ "Paramètres de connexion à la base", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1603", [
          [ "Serveur MySQL", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1604", null ],
          [ "Utilisateur", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1605", null ],
          [ "Mot de passe", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1606", null ],
          [ "Base de données", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1607", null ]
        ] ]
      ] ],
      [ "Comptes par défaut", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1609", null ],
      [ "Sécurisation", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1611", null ],
      [ "Maintenance", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1613", [
        [ "Consultation des journaux", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1614", null ],
        [ "Mise à jour", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1616", null ],
        [ "Arrêt du service", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1618", null ]
      ] ],
      [ "Sauvegarde", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1620", [
        [ "Sauvegarde de la base MySQL", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1621", null ],
        [ "Sauvegarde des données GLPI", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1623", null ]
      ] ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1625", null ],
      [ "Résumé", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__glpi_serveur.html#autotoc_md1627", null ]
    ] ],
    [ "Fiche vmmonitoring - Mise en œuvre du tunnel VPN IPsec", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1629", null ],
      [ "Architecture", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1631", null ],
      [ "Configuration réseau vmmonitoring", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1633", [
        [ "Adresse IP", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1634", null ]
      ] ],
      [ "Installation de StrongSwan", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1636", [
        [ "Installation", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1637", null ],
        [ "Vérification", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1638", null ]
      ] ],
      [ "Configuration du tunnel sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1640", [
        [ "Fichier", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1641", null ],
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1642", null ]
      ] ],
      [ "Configuration du tunnel sur vmHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1644", [
        [ "Fichier", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1645", null ],
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1646", null ]
      ] ],
      [ "Paramètres cryptographiques", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1648", [
        [ "IKE", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1649", null ],
        [ "ESP", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1650", null ]
      ] ],
      [ "Authentification", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1652", null ],
      [ "Configuration UFW sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1654", [
        [ "Politique générale", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1655", null ],
        [ "Services autorisés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1656", null ],
        [ "Règles de transfert vers vmHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1657", [
          [ "Syslog TLS", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1658", null ],
          [ "HTTPS", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1659", null ],
          [ "Administration", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1660", null ],
          [ "Zabbix", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1661", null ]
        ] ]
      ] ],
      [ "Vérification du tunnel", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1663", [
        [ "Affichage des connexions", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1664", null ],
        [ "Affichage des associations de sécurité", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1665", null ],
        [ "Vérification du service", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1666", null ],
        [ "Vérification des politiques IPsec", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1667", null ],
        [ "Vérification des ports IKE", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1668", null ]
      ] ],
      [ "Fichiers de configuration importants", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1670", null ],
      [ "Bilan", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__ipsec.html#autotoc_md1672", null ]
    ] ],
    [ "Fiche configuration réseau et pare-feu - vmHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1674", null ],
      [ "2. Informations générales", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1676", null ],
      [ "3. Configuration réseau statique", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1678", [
        [ "Fichier de configuration", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1679", null ],
        [ "Paramètres réseau", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1680", null ]
      ] ],
      [ "4. Vérification de la configuration IP", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1682", [
        [ "Afficher les interfaces", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1683", null ],
        [ "Vérifier l'adresse IP", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1684", null ],
        [ "Vérifier la passerelle", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1685", null ]
      ] ],
      [ "5. Services réseau hébergés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1687", [
        [ "Services système", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1688", null ],
        [ "Services Docker", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1689", null ]
      ] ],
      [ "6. Architecture Docker", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1691", [
        [ "Réseaux observés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1692", null ]
      ] ],
      [ "7. Conteneurs déployés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1694", [
        [ "GLPI", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1695", null ],
        [ "Base de données GLPI", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1696", null ],
        [ "Zabbix Server", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1697", null ],
        [ "Interface Web Zabbix", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1698", null ],
        [ "Base de données Zabbix", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1699", null ]
      ] ],
      [ "8. Configuration du pare-feu UFW", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1701", [
        [ "État du pare-feu", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1702", null ]
      ] ],
      [ "9. Règles UFW configurées", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1704", [
        [ "Administration", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1705", null ],
        [ "VPN IPsec", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1706", null ],
        [ "Syslog TLS", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1707", null ],
        [ "Services Web", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1708", null ],
        [ "Supervision", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1709", null ]
      ] ],
      [ "10. Vérification des services à l'écoute", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1711", null ],
      [ "11. Vérification du pare-feu", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1713", [
        [ "Afficher les règles UFW", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1714", null ],
        [ "Afficher les règles créées", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1715", null ],
        [ "Afficher les règles nftables", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1716", null ]
      ] ],
      [ "12. Vérification de la connectivité", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1718", [
        [ "Test de la passerelle", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1719", null ],
        [ "Test DNS", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1720", null ],
        [ "Test Internet", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1721", null ]
      ] ],
      [ "13. Analyse de sécurité", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1723", null ],
      [ "14. Points d'amélioration", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1725", null ],
      [ "15. Fichiers importants", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1727", null ],
      [ "16. Synthèse", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reseau__ufw.html#autotoc_md1729", null ]
    ] ],
    [ "Fiche installation d'Apache en Reverse Proxy HTTPS sur VMHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1731", null ],
      [ "Architecture", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1733", null ],
      [ "Installation d'Apache et OpenSSL", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1735", null ],
      [ "Modules Apache activés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1737", null ],
      [ "Certificat SSL utilisé sur VMHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1739", [
        [ "Type de certificat", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1740", null ],
        [ "Emplacement des fichiers SSL", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1742", null ],
        [ "Vérification du certificat", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1744", null ],
        [ "Remarque sur les noms DNS", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1746", null ]
      ] ],
      [ "Configuration des ports Apache", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1748", null ],
      [ "Sites Apache disponibles", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1750", null ],
      [ "Sites Apache activés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1752", null ],
      [ "Configuration Reverse Proxy GLPI", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1754", [
        [ "Explication", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1755", null ]
      ] ],
      [ "Configuration Reverse Proxy Zabbix", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1757", [
        [ "Explication", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1758", null ]
      ] ],
      [ "En-têtes transmis aux applications", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1760", null ],
      [ "Activation des sites", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1762", null ],
      [ "Vérification des VirtualHosts", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1764", null ],
      [ "Vérification des ports ouverts", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1766", null ],
      [ "Vérification des conteneurs Docker publiés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1768", null ],
      [ "Vérification de la configuration Apache", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1770", null ],
      [ "Incident rencontré : mauvais chemin de certificat", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1772", null ],
      [ "Maintenance", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1774", [
        [ "Recharger Apache", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1775", null ],
        [ "Redémarrer Apache", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1776", null ],
        [ "Consulter les journaux système", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1777", null ],
        [ "Consulter le journal d'erreurs Apache", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1778", null ],
        [ "Consulter les journaux Zabbix dédiés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1779", null ]
      ] ],
      [ "Sauvegarde", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1781", null ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1783", null ],
      [ "Résumé", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__reverse_proxy_apache2.html#autotoc_md1785", null ]
    ] ],
    [ "Procédure d'installation et de configuration de rsyslog", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1787", null ],
      [ "1. Installation de rsyslog", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1789", null ],
      [ "2. Vérification de la résolution DNS", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1791", null ],
      [ "3. Installation des certificats TLS", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1793", null ],
      [ "4. Configuration du client rsyslog", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1795", null ],
      [ "5. Vérification de la configuration", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1797", null ],
      [ "6. Redémarrage du service", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1799", null ],
      [ "7. Test d'émission", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1801", null ],
      [ "8. Vérification sur vmHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1803", null ],
      [ "9. Vérifications réseau", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1805", null ],
      [ "10. Vérifications du routage", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1807", null ],
      [ "11. Vérifications du tunnel IPsec", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1809", null ],
      [ "12. Emplacement des journaux centralisés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1811", null ],
      [ "13. Maintenance", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__rsyslog_v_m.html#autotoc_md1813", null ]
    ] ],
    [ "Fiche installation de Zabbix 7.4 sous Docker sur VMHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1815", null ],
      [ "Présentation de l'architecture", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1817", null ],
      [ "Prérequis", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1819", null ],
      [ "Récupération du dépôt officiel", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1821", null ],
      [ "Configuration de l'environnement", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1823", null ],
      [ "Configuration réseau", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1825", null ],
      [ "Gestion des secrets", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1827", null ],
      [ "Déploiement de la base de données", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1829", null ],
      [ "Conteneurs déployés", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1831", null ],
      [ "Vérification des conteneurs", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1833", null ],
      [ "Vérification locale", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1835", null ],
      [ "Publication HTTPS via Apache", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1837", null ],
      [ "Première connexion", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1839", null ],
      [ "Installation de l'agent sur VMHome", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1841", null ],
      [ "Sauvegarde", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1843", null ],
      [ "Maintenance", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1845", null ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1847", null ],
      [ "Résumé", "md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1849", null ]
    ] ],
    [ "Fiche – Installation et configuration du serveur DNS local DNSMasq sur VMMonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html", [
      [ "1. Objectif", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1884", null ],
      [ "2. Présentation de DNSMasq", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1886", null ],
      [ "3. Installation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1888", [
        [ "Installation du paquet", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1889", null ],
        [ "Vérification de l'installation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1890", null ]
      ] ],
      [ "4. Activation du service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1892", [
        [ "Vérification du service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1893", null ],
        [ "Vérification du démarrage automatique", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1894", null ]
      ] ],
      [ "5. Configuration du serveur DNS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1896", [
        [ "Fichier principal", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1897", null ]
      ] ],
      [ "6. Explication de la configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1899", [
        [ "Interfaces d'écoute", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1900", null ],
        [ "Domaine interne", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1902", null ],
        [ "Zone locale", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1904", null ],
        [ "Enregistrements DNS statiques", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1906", [
          [ "Serveur principal", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1907", null ],
          [ "Broker MQTT", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1908", null ],
          [ "Serveur NTP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1909", null ],
          [ "Site distant", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1910", null ],
          [ "Services d'administration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1911", null ]
        ] ]
      ] ],
      [ "7. DNS amont", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1913", null ],
      [ "8. Écoute réseau", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1915", null ],
      [ "9. Configuration du pare-feu", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1917", null ],
      [ "10. Validation de la configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1919", [
        [ "Vérification syntaxique", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1920", null ]
      ] ],
      [ "11. Tests de résolution", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1922", [
        [ "Résolution du serveur principal", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1923", null ],
        [ "Résolution du broker MQTT", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1925", null ],
        [ "Résolution du serveur NTP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1927", null ],
        [ "Résolution du site distant", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1929", null ],
        [ "Résolution Internet", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1931", null ]
      ] ],
      [ "12. Journalisation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1933", null ],
      [ "13. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1935", null ],
      [ "14. Fichiers importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1937", null ],
      [ "15. Validation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__dnsmasq.html#autotoc_md1939", null ]
    ] ],
    [ "Fiche configuration de Fail2Ban", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1941", null ],
      [ "2. Architecture", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1943", [
        [ "Service système", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1944", null ],
        [ "Processus principal", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1945", null ],
        [ "Services protégés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1946", null ],
        [ "Pare-feu utilisé", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1947", null ]
      ] ],
      [ "3. Fonctionnement", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1949", null ],
      [ "4. Configuration observée", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1951", [
        [ "Version", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1952", null ],
        [ "État du service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1953", null ],
        [ "Jails actives", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1954", null ]
      ] ],
      [ "5. Configuration globale", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1956", [
        [ "Signification", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1957", null ]
      ] ],
      [ "6. Services protégés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1959", [
        [ "SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1960", null ],
        [ "Mosquitto", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1962", null ],
        [ "Node-RED", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1964", null ],
        [ "MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1966", null ]
      ] ],
      [ "7. Configuration nftables", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1968", null ],
      [ "8. Vérification du fonctionnement", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1970", [
        [ "État général", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1971", null ],
        [ "Détail de la jail SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1972", null ],
        [ "Détail de la jail Mosquitto", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1973", null ],
        [ "Détail de la jail Node-RED", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1974", null ],
        [ "Détail de la jail MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1975", null ]
      ] ],
      [ "9. Consultation des journaux", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1977", [
        [ "Journal Fail2Ban", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1978", null ],
        [ "Journal SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1979", null ],
        [ "Journal Mosquitto", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1980", null ],
        [ "Journal Node-RED", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1981", null ],
        [ "Journal MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1982", null ]
      ] ],
      [ "10. Administration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1984", [
        [ "Redémarrer le service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1985", null ],
        [ "Recharger la configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1986", null ],
        [ "Vérifier l'activation au démarrage", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1987", null ]
      ] ],
      [ "11. Gestion des bannissements", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1989", [
        [ "Afficher les adresses bannies", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1990", null ],
        [ "Bannir manuellement une adresse IP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1991", null ],
        [ "Débannir une adresse IP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1992", null ],
        [ "Réinitialiser tous les bannissements", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1993", null ]
      ] ],
      [ "12. Vérification des règles nftables", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1995", null ],
      [ "13. Test de fonctionnement", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1997", [
        [ "SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md1998", null ]
      ] ],
      [ "14. Interaction avec les autres mécanismes de sécurité", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md2000", [
        [ "SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md2001", null ],
        [ "Mosquitto", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md2002", null ],
        [ "Node-RED", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md2003", null ],
        [ "MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md2004", null ],
        [ "nftables", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md2005", null ],
        [ "Journald", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md2006", null ]
      ] ],
      [ "15. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md2008", [
        [ "Vérifier que le service est actif", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md2009", null ],
        [ "Vérifier les jails", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md2010", null ],
        [ "Vérifier les statistiques d'une jail", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md2011", null ],
        [ "Consulter les journaux", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md2012", null ],
        [ "Vérifier les règles nftables", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md2013", null ]
      ] ],
      [ "16. Intérêt dans le projet QAI", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__fail2ban.html#autotoc_md2015", null ]
    ] ],
    [ "Fiche vmmonitoring - Mise en œuvre du tunnel VPN IPsec", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2017", null ],
      [ "Architecture", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2019", null ],
      [ "Configuration réseau vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2021", [
        [ "Adresse IP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2022", null ]
      ] ],
      [ "Installation de StrongSwan", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2024", [
        [ "Installation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2025", null ],
        [ "Vérification", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2026", null ]
      ] ],
      [ "Configuration du tunnel sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2028", [
        [ "Fichier", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2029", null ],
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2030", null ]
      ] ],
      [ "Configuration du tunnel sur vmHome", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2032", [
        [ "Fichier", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2033", null ],
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2034", null ]
      ] ],
      [ "Paramètres cryptographiques", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2036", [
        [ "IKE", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2037", null ],
        [ "ESP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2038", null ]
      ] ],
      [ "Authentification", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2040", null ],
      [ "Configuration UFW sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2042", [
        [ "Politique générale", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2043", null ],
        [ "Services autorisés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2044", null ],
        [ "Règles de transfert vers vmHome", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2045", [
          [ "Syslog TLS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2046", null ],
          [ "HTTPS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2047", null ],
          [ "Administration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2048", null ],
          [ "Zabbix", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2049", null ]
        ] ]
      ] ],
      [ "Vérification du tunnel", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2051", [
        [ "Affichage des connexions", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2052", null ],
        [ "Affichage des associations de sécurité", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2053", null ],
        [ "Vérification du service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2054", null ],
        [ "Vérification des politiques IPsec", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2055", null ],
        [ "Vérification des ports IKE", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2056", null ]
      ] ],
      [ "Fichiers de configuration importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2058", null ],
      [ "Bilan", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ipsec.html#autotoc_md2060", null ]
    ] ],
    [ "Fiche technique – Réplication MariaDB sécurisée par TLS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2062", null ],
      [ "2. Architecture", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2064", null ],
      [ "2.1 Installation de MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2066", [
        [ "Système d'exploitation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2067", null ],
        [ "Dépôts utilisés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2068", null ]
      ] ],
      [ "3. Configuration du serveur maître", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2070", [
        [ "Informations générales", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2071", null ],
        [ "Configuration de réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2072", null ],
        [ "Configuration TLS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2073", null ],
        [ "Vérification de l'écoute réseau", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2074", null ]
      ] ],
      [ "3.1 Pare-feu du maître", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2076", null ],
      [ "3.2 Comptes MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2078", null ],
      [ "3.3 État du maître", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2080", null ],
      [ "4. Configuration TLS du maître", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2082", [
        [ "Autorité de certification", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2083", null ],
        [ "Certificat serveur", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2084", null ],
        [ "Répertoire des certificats", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2085", null ],
        [ "Validation TLS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2086", null ]
      ] ],
      [ "5. Création initiale de la réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2088", [
        [ "Création du compte de réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2089", null ],
        [ "Sauvegarde du maître", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2090", null ],
        [ "Import sur l'esclave", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2091", null ],
        [ "Configuration de l'esclave", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2092", null ]
      ] ],
      [ "6. Configuration de vmreplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2094", [
        [ "Informations générales", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2095", null ],
        [ "État de la réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2096", null ]
      ] ],
      [ "7. Configuration de vmHome", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2098", [
        [ "Informations générales", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2099", null ],
        [ "État de la réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2100", null ]
      ] ],
      [ "8. Configuration TLS des esclaves", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2102", null ],
      [ "9. Vérification du chiffrement TLS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2104", null ],
      [ "10. Vérification de la réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2106", null ],
      [ "11. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2108", null ],
      [ "12. Fichiers importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mariadb.html#autotoc_md2110", null ]
    ] ],
    [ "Configuration des ACL", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mosquitto.html", [
      [ "Vérification", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__mosquitto.html#autotoc_md2112", null ]
    ] ],
    [ "Installation et configuration de Node-RED et du revers proxy HTTPS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html", [
      [ "Objectif", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2114", null ],
      [ "Installation des prérequis", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2116", [
        [ "Mise à jour du système", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2117", null ],
        [ "Installation de Node.js", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2118", null ]
      ] ],
      [ "Création du compte de service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2120", null ],
      [ "Installation de Node-RED", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2122", null ],
      [ "Création des répertoires", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2124", [
        [ "Instance technicien", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2125", null ],
        [ "Instance publique", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2126", null ]
      ] ],
      [ "Installation des modules Node-RED", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2128", [
        [ "Instance technicien", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2129", null ],
        [ "Instance publique", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2130", null ]
      ] ],
      [ "Configuration MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2132", [
        [ "Compte technicien", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2133", null ],
        [ "Compte public", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2134", null ]
      ] ],
      [ "Configuration MQTT", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2136", null ],
      [ "Configuration des variables d'environnement", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2138", [
        [ "Configuration Node-RED Technicien", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2140", null ],
        [ "Configuration Node-RED Public", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2142", null ],
        [ "Sécurisation des fichiers", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2144", null ]
      ] ],
      [ "Configuration Apache HTTPS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2146", [
        [ "Modules requis", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2147", null ]
      ] ],
      [ "Génération du certificat TLS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2149", null ],
      [ "Configuration Apache Reverse Proxy", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2151", null ],
      [ "Configuration systemd", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2153", [
        [ "Service Node-RED Technicien", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2154", null ],
        [ "Service Node-RED Public", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2156", null ]
      ] ],
      [ "Sauvegarde", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2158", null ],
      [ "Vérifications", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2160", [
        [ "Services", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2161", null ],
        [ "Vérification des ports", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2163", null ],
        [ "Vérification HTTP locale", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2165", null ],
        [ "Vérification Apache", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2167", null ],
        [ "Vérification HTTPS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2169", null ],
        [ "Vérification MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2171", null ]
      ] ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__nodered.html#autotoc_md2173", null ]
    ] ],
    [ "Fiche installation de Python 3.15 et des bibliothèques QAI sur la VM de monitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2175", null ],
      [ "Objectifs", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2177", null ],
      [ "Arborescence observée dans <span class=\"tt\">/opt</span>", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2179", null ],
      [ "Vérification du Python système", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2181", null ],
      [ "Python 3.15 installé dans <span class=\"tt\">/opt</span>", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2183", null ],
      [ "Pourquoi ne pas remplacer le Python système ?", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2185", null ],
      [ "Création de l'environnement virtuel serveur", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2187", null ],
      [ "Vérification de l'environnement virtuel", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2189", null ],
      [ "Récupération du code du projet", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2191", null ],
      [ "Installation des bibliothèques Python serveur", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2193", null ],
      [ "Bibliothèques installées", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2195", null ],
      [ "Vérification des imports Python", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2197", null ],
      [ "Scripts Python du serveur de monitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2199", null ],
      [ "Services systemd du serveur", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2201", null ],
      [ "Exemple de service systemd", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2203", null ],
      [ "Activation et redémarrage des services", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2205", null ],
      [ "Contrôle des services", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2207", null ],
      [ "Correction de commande", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2209", null ],
      [ "Journaux des services", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2211", null ],
      [ "Éléments de contrôle attendus", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2213", null ],
      [ "Commandes de contrôle récapitulatives", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2215", [
        [ "Python système", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2216", null ],
        [ "Python 3.15 installé dans <span class=\"tt\">/opt</span>", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2217", null ],
        [ "Environnement virtuel serveur", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2218", null ],
        [ "Bibliothèques serveur", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2219", null ],
        [ "Imports Python", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2220", null ],
        [ "Services QAI Monitor", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2221", null ],
        [ "Journaux", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2222", null ]
      ] ],
      [ "Procédure de dépannage", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2224", null ],
      [ "Fichiers et répertoires importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2226", null ],
      [ "Synthèse", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__python.html#autotoc_md2228", null ]
    ] ],
    [ "Fiche – Configuration réseau du serveur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2230", null ],
      [ "2. Informations système", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2232", null ],
      [ "3. Configuration des interfaces réseau", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2234", null ],
      [ "4. Table de routage", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2236", [
        [ "Interprétation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2237", [
          [ "Route par défaut", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2238", null ],
          [ "Route locale", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2239", null ]
        ] ]
      ] ],
      [ "5. Résolution locale des noms", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2241", null ],
      [ "6. Configuration DNS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2243", [
        [ "Serveurs DNS utilisés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2244", [
          [ "DNS local", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2245", null ],
          [ "DNS Cloudflare", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2246", null ],
          [ "DNS Google", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2247", null ],
          [ "Domaine de recherche", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2248", null ]
        ] ]
      ] ],
      [ "7. Services réseau hébergés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2250", [
        [ "DNS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2251", null ],
        [ "NTP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2253", null ],
        [ "Broker MQTT", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2255", null ],
        [ "Base de données", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2257", null ],
        [ "Services Web", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2259", null ],
        [ "Supervision", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2261", null ]
      ] ],
      [ "8. Tunnel VPN IPsec", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2263", null ],
      [ "9. Tunnel SSH inverse de réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2265", null ],
      [ "10. Intégration avec le projet QAI", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2267", null ],
      [ "11. Fichiers importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2269", null ],
      [ "12. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2271", null ],
      [ "13. Validation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2273", null ]
    ] ],
    [ "Fiche configuration et durcissement du service SSH - vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2275", null ],
      [ "1. Contexte de la machine", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2277", [
        [ "Serveur concerné", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2278", null ],
        [ "Rôle de vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2279", null ]
      ] ],
      [ "2. État du service SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2281", [
        [ "Vérification du service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2282", null ]
      ] ],
      [ "3. Organisation de la configuration SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2284", [
        [ "Fichier principal", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2285", null ],
        [ "Fichier de durcissement utilisé", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2286", null ]
      ] ],
      [ "4. Configuration appliquée sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2288", null ],
      [ "5. Interdiction de la connexion directe de root", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2290", [
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2291", null ]
      ] ],
      [ "6. Authentification par clé SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2293", [
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2294", null ]
      ] ],
      [ "7. Restriction des utilisateurs autorisés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2296", [
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2297", null ]
      ] ],
      [ "8. Limitation des tentatives et des sessions", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2299", [
        [ "Limitation des essais d'authentification", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2300", null ],
        [ "Limitation des sessions simultanées", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2301", null ],
        [ "Réduction du délai d'authentification", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2302", null ]
      ] ],
      [ "9. Gestion des sessions inactives", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2304", [
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2305", null ]
      ] ],
      [ "10. Restrictions des fonctionnalités SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2307", [
        [ "Désactivation du transfert graphique X11", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2308", null ],
        [ "Désactivation du transfert d'agent SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2309", null ],
        [ "Maintien du forwarding TCP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2310", null ]
      ] ],
      [ "11. Cas particulier du tunnel SSH de réplication MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2312", [
        [ "Attention sur le durcissement", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2313", null ]
      ] ],
      [ "12. Journalisation SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2315", [
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2316", null ]
      ] ],
      [ "13. Bannière légale", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2318", null ],
      [ "14. Vérification de la configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2320", [
        [ "Vérification de la syntaxe", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2321", null ],
        [ "Vérification de la configuration effective", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2322", null ]
      ] ],
      [ "15. Protection complémentaire avec Fail2ban", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2324", null ],
      [ "16. Filtrage réseau avec UFW", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2326", [
        [ "État observé", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2327", null ],
        [ "Règle SSH observée", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2328", null ]
      ] ],
      [ "17. Synthèse de sécurité", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2330", null ],
      [ "18. Points à ne pas modifier sans test", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2332", null ],
      [ "19. Commandes de contrôle récapitulatives", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2334", [
        [ "Vérifier le service SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2335", null ],
        [ "Vérifier la syntaxe SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2336", null ],
        [ "Afficher la configuration effective", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2337", null ],
        [ "Afficher uniquement les paramètres de forwarding", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2338", null ],
        [ "Consulter la configuration de durcissement", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2339", null ],
        [ "Consulter les journaux SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2340", null ],
        [ "Vérifier Fail2ban", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2341", null ],
        [ "Vérifier UFW", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2342", null ]
      ] ],
      [ "20. Récapitulatif", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2344", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2345", null ],
        [ "Paramètres SSH importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2346", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sshd.html#autotoc_md2348", null ]
    ] ],
    [ "Fiche configuration et durcissement du noyau Linux avec Sysctl sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2350", null ],
      [ "1. Principe de fonctionnement", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2352", null ],
      [ "2. Fichiers de configuration présents sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2354", null ],
      [ "3. Protection contre l'usurpation d'adresse IP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2356", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2357", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2358", null ]
      ] ],
      [ "4. Désactivation des redirections ICMP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2360", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2361", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2362", null ]
      ] ],
      [ "5. Désactivation de l'envoi de redirections ICMP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2364", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2365", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2366", null ]
      ] ],
      [ "6. Désactivation du source routing", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2368", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2369", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2370", null ]
      ] ],
      [ "7. Détection des paquets suspects", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2372", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2373", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2374", null ]
      ] ],
      [ "8. Protection contre les attaques SYN Flood", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2376", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2377", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2378", null ]
      ] ],
      [ "9. Durcissement mémoire et noyau", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2380", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2381", null ],
        [ "ASLR", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2383", null ],
        [ "Protection des adresses du noyau", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2385", null ],
        [ "Restriction de dmesg", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2387", null ],
        [ "Restriction ptrace", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2389", null ],
        [ "Désactivation des fonctions SysRq", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2391", null ]
      ] ],
      [ "10. Durcissement BPF", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2393", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2394", null ],
        [ "Désactivation du BPF non privilégié", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2396", null ],
        [ "Durcissement du compilateur JIT BPF", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2398", null ]
      ] ],
      [ "11. Protection des liens symboliques, hardlinks et fichiers spéciaux", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2400", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2401", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2402", null ]
      ] ],
      [ "12. Désactivation du chargement automatique des line disciplines", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2404", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2405", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2406", null ]
      ] ],
      [ "13. Routage IPv4 conservé sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2408", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2409", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2410", null ]
      ] ],
      [ "14. Paramètres volontairement non activés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2412", [
        [ "Désactivation définitive du chargement de modules", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2413", null ]
      ] ],
      [ "15. Vérification de la configuration", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2415", [
        [ "Rechargement complet", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2416", null ],
        [ "Vérification des principaux paramètres", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2418", null ],
        [ "Paramètres confirmés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2420", null ]
      ] ],
      [ "16. Remarque sur l'ordre d'application", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2422", null ],
      [ "Intérêt pour la sécurité", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2424", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2426", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2427", null ],
        [ "Commandes utiles", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2428", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__sysctl.html#autotoc_md2430", null ]
    ] ],
    [ "Fiche – Mise en œuvre d'un tunnel SSH inverse pour la réplication MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2432", null ],
      [ "Objectifs", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2434", null ],
      [ "Architecture", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2436", [
        [ "Schéma de fonctionnement", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2437", null ]
      ] ],
      [ "Informations système", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2439", [
        [ "Serveur maître", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2440", null ],
        [ "Serveur de réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2442", null ]
      ] ],
      [ "Clé SSH utilisée", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2444", null ],
      [ "Service systemd", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2446", null ],
      [ "Explication du tunnel", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2448", null ],
      [ "Sécurisation SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2450", [
        [ "Compte dédié", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2451", null ],
        [ "Clé autorisée", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2453", null ]
      ] ],
      [ "Vérification du service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2455", null ],
      [ "Vérification SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2457", null ],
      [ "Vérification de la configuration SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2459", null ],
      [ "Vérification du tunnel", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2461", [
        [ "Test de connectivité", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2463", null ]
      ] ],
      [ "Réplication MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2465", null ],
      [ "Validation finale", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2467", null ],
      [ "Commandes de contrôle récapitulatives", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2469", [
        [ "Contrôle du tunnel", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2470", [
          [ "Sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2471", null ],
          [ "Sur vmreplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2472", null ]
        ] ],
        [ "Contrôle de la réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2474", null ]
      ] ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2476", null ],
      [ "Synthèse", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__tunnel_s_s_h.html#autotoc_md2478", null ]
    ] ],
    [ "Fiche – Configuration réseau et pare-feu UFW du serveur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html", [
      [ "1. Objectif", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2480", null ],
      [ "2. Informations réseau", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2482", [
        [ "Configuration IP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2483", null ],
        [ "Paramètres réseau", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2484", null ]
      ] ],
      [ "3. Service utilisé", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2486", null ],
      [ "4. Politique de sécurité", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2488", [
        [ "Interprétation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2489", [
          [ "Flux entrants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2490", null ],
          [ "Flux sortants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2491", null ],
          [ "Flux routés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2492", null ]
        ] ]
      ] ],
      [ "5. Réseaux autorisés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2494", null ],
      [ "6. Services autorisés", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2496", [
        [ "DNS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2497", null ],
        [ "HTTP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2499", null ],
        [ "HTTPS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2501", null ],
        [ "MQTT TLS", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2503", null ],
        [ "SSH", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2505", null ],
        [ "NTP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2507", null ],
        [ "MariaDB", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2509", null ],
        [ "Agent Zabbix", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2511", null ]
      ] ],
      [ "7. Résultat observé", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2513", null ],
      [ "8. Règles de routage", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2515", [
        [ "Supervision", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2516", null ],
        [ "Collecte des journaux", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2517", null ],
        [ "Services Web", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2518", null ],
        [ "Réplication", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2519", null ]
      ] ],
      [ "9. Intégration avec la sécurité du projet", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2521", null ],
      [ "10. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2523", null ],
      [ "11. Validation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__ufw.html#autotoc_md2525", null ]
    ] ],
    [ "Fiche – Installation et configuration du serveur NTP Chrony sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html", [
      [ "1. Objectif", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2527", null ],
      [ "2. Présentation de Chrony", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2529", null ],
      [ "3. Installation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2531", null ],
      [ "4. Configuration du serveur", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2533", null ],
      [ "5. Explication des paramètres", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2535", [
        [ "Sources de temps", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2536", null ],
        [ "Réseau autorisé", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2538", null ],
        [ "Fonctionnement hors ligne", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2540", null ],
        [ "Compensation de dérive", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2542", null ],
        [ "Synchronisation RTC", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2544", null ],
        [ "Correction rapide au démarrage", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2546", null ]
      ] ],
      [ "6. État du service", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2548", null ],
      [ "7. Sources NTP utilisées", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2550", null ],
      [ "8. État de la synchronisation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2552", null ],
      [ "9. Fonctionnement comme serveur NTP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2554", null ],
      [ "10. Configuration du pare-feu", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2556", null ],
      [ "11. Architecture de synchronisation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2558", [
        [ "Client NTP", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2559", null ],
        [ "Serveur NTP interne", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2561", null ]
      ] ],
      [ "12. Journaux", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2563", null ],
      [ "13. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2565", null ],
      [ "14. Fichiers importants", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2567", null ],
      [ "15. Validation", "md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonoitoring__ntp.html#autotoc_md2569", null ]
    ] ],
    [ "Fiche configuration et durcissement du noyau Linux avec Sysctl sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2609", null ],
      [ "1. Principe de fonctionnement", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2611", null ],
      [ "2. Fichiers de configuration présents sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2613", null ],
      [ "3. Protection contre l'usurpation d'adresse IP", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2615", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2616", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2617", null ]
      ] ],
      [ "4. Désactivation des redirections ICMP", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2619", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2620", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2621", null ]
      ] ],
      [ "5. Désactivation de l'envoi de redirections ICMP", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2623", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2624", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2625", null ]
      ] ],
      [ "6. Désactivation du source routing", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2627", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2628", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2629", null ]
      ] ],
      [ "7. Détection des paquets suspects", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2631", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2632", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2633", null ]
      ] ],
      [ "8. Protection contre les attaques SYN Flood", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2635", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2636", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2637", null ]
      ] ],
      [ "9. Durcissement mémoire et noyau", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2639", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2640", null ],
        [ "ASLR", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2642", null ],
        [ "Protection des adresses du noyau", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2644", null ],
        [ "Restriction de dmesg", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2646", null ],
        [ "Restriction ptrace", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2648", null ],
        [ "Désactivation des fonctions SysRq", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2650", null ]
      ] ],
      [ "10. Durcissement BPF", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2652", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2653", null ],
        [ "Désactivation du BPF non privilégié", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2655", null ],
        [ "Durcissement du compilateur JIT BPF", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2657", null ]
      ] ],
      [ "11. Protection des liens symboliques, hardlinks et fichiers spéciaux", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2659", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2660", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2661", null ]
      ] ],
      [ "12. Désactivation du chargement automatique des line disciplines", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2663", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2664", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2665", null ]
      ] ],
      [ "13. Routage IPv4 conservé sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2667", [
        [ "Configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2668", null ],
        [ "Explication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2669", null ]
      ] ],
      [ "14. Paramètres volontairement non activés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2671", [
        [ "Désactivation définitive du chargement de modules", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2672", null ]
      ] ],
      [ "15. Vérification de la configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2674", [
        [ "Rechargement complet", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2675", null ],
        [ "Vérification des principaux paramètres", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2677", null ],
        [ "Paramètres confirmés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2679", null ]
      ] ],
      [ "16. Remarque sur l'ordre d'application", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2681", null ],
      [ "Intérêt pour la sécurité", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2683", null ],
      [ "Récapitulatif", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2685", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2686", null ],
        [ "Commandes utiles", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2687", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2689", null ]
    ] ],
    [ "Fiche installation et configuration de Fail2Ban - vmreplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2691", null ],
      [ "2. Objectifs de sécurité", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2693", null ],
      [ "3. Installation de Fail2Ban", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2695", [
        [ "Mise à jour du système", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2696", null ],
        [ "Installation du paquet", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2697", null ],
        [ "Vérification de l'installation", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2698", null ]
      ] ],
      [ "4. Activation du service", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2700", [
        [ "Démarrage", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2701", null ],
        [ "Activation au démarrage", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2702", null ],
        [ "Vérification", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2703", null ]
      ] ],
      [ "5. Architecture de protection", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2705", [
        [ "Services protégés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2706", null ],
        [ "Pare-feu utilisé", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2707", null ]
      ] ],
      [ "6. Configuration globale", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2709", [
        [ "Signification des paramètres", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2710", null ]
      ] ],
      [ "7. Protection SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2712", [
        [ "Service protégé", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2713", null ],
        [ "Port surveillé", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2714", null ],
        [ "Journaux surveillés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2715", null ]
      ] ],
      [ "8. Protection MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2717", [
        [ "Service protégé", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2718", null ],
        [ "Port surveillé", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2719", null ],
        [ "Événements surveillés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2720", null ]
      ] ],
      [ "9. Configuration nftables", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2722", null ],
      [ "10. Vérification du fonctionnement", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2724", [
        [ "État général", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2725", null ],
        [ "État de la protection SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2726", null ],
        [ "État de la protection MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2727", null ]
      ] ],
      [ "11. Consultation des journaux", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2729", [
        [ "Journal Fail2Ban", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2730", null ],
        [ "Journal SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2731", null ],
        [ "Journal MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2732", null ]
      ] ],
      [ "12. Administration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2734", [
        [ "Redémarrer le service", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2735", null ],
        [ "Recharger la configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2736", null ],
        [ "Vérifier l'activation au démarrage", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2737", null ]
      ] ],
      [ "13. Gestion des bannissements", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2739", [
        [ "Afficher les IP bannies SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2740", null ],
        [ "Afficher les IP bannies MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2741", null ],
        [ "Bannir manuellement une adresse", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2742", null ],
        [ "Débannir une adresse", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2743", null ]
      ] ],
      [ "14. Vérification des règles nftables", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2745", null ],
      [ "15. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2747", [
        [ "Vérifier le service", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2748", null ],
        [ "Vérifier la version", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2749", null ],
        [ "Vérifier les jails", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2750", null ],
        [ "Vérifier SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2751", null ],
        [ "Vérifier MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2752", null ],
        [ "Vérifier la configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2753", null ],
        [ "Vérifier les règles nftables", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2754", null ],
        [ "Vérifier les journaux", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2755", null ]
      ] ],
      [ "16. Fichiers importants", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2757", null ],
      [ "17. Synthèse de sécurité", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2759", null ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__fail2ban.html#autotoc_md2761", null ]
    ] ],
    [ "Fiche technique – Réplication MariaDB sécurisée par TLS", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html", [
      [ "1. Présentation", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2763", null ],
      [ "2. Architecture", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2765", null ],
      [ "2.1 Installation de MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2767", [
        [ "Système d'exploitation", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2768", null ],
        [ "Dépôts utilisés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2769", null ]
      ] ],
      [ "3. Configuration du serveur maître", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2771", [
        [ "Informations générales", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2772", null ],
        [ "Configuration de réplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2773", null ],
        [ "Configuration TLS", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2774", null ],
        [ "Vérification de l'écoute réseau", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2775", null ]
      ] ],
      [ "3.1 Pare-feu du maître", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2777", null ],
      [ "3.2 Comptes MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2779", null ],
      [ "3.3 État du maître", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2781", null ],
      [ "4. Configuration TLS du maître", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2783", [
        [ "Autorité de certification", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2784", null ],
        [ "Certificat serveur", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2785", null ],
        [ "Répertoire des certificats", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2786", null ],
        [ "Validation TLS", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2787", null ]
      ] ],
      [ "5. Création initiale de la réplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2789", [
        [ "Création du compte de réplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2790", null ],
        [ "Sauvegarde du maître", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2791", null ],
        [ "Import sur l'esclave", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2792", null ],
        [ "Configuration de l'esclave", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2793", null ]
      ] ],
      [ "6. Configuration de vmreplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2795", [
        [ "Informations générales", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2796", null ],
        [ "État de la réplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2797", null ]
      ] ],
      [ "7. Configuration de vmHome", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2799", [
        [ "Informations générales", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2800", null ],
        [ "État de la réplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2801", null ]
      ] ],
      [ "8. Configuration TLS des esclaves", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2803", null ],
      [ "9. Vérification du chiffrement TLS", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2805", null ],
      [ "10. Vérification de la réplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2807", null ],
      [ "11. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2809", null ],
      [ "12. Fichiers importants", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__mariadb.html#autotoc_md2811", null ]
    ] ],
    [ "Fiche – Configuration réseau et pare-feu UFW du serveur vmReplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html", [
      [ "1. Objectif", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2813", null ],
      [ "2. Informations réseau", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2815", [
        [ "Configuration IP", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2816", null ],
        [ "Paramètres réseau", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2817", null ]
      ] ],
      [ "3. Service utilisé", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2819", null ],
      [ "4. Politique de sécurité", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2821", [
        [ "Interprétation", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2822", [
          [ "Flux entrants", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2823", null ],
          [ "Flux sortants", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2824", null ],
          [ "Flux routés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2825", null ]
        ] ]
      ] ],
      [ "5. Réseaux autorisés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2827", null ],
      [ "6. Services autorisés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2829", [
        [ "SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2830", null ],
        [ "Agent Zabbix", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2832", null ]
      ] ],
      [ "7. Résultat observé", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2834", null ],
      [ "8. Règles de routage", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2836", [
        [ "Supervision Zabbix", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2837", [
          [ "Agent Zabbix", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2838", null ],
          [ "Serveur Zabbix", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2840", null ]
        ] ],
        [ "Route statique vers le site distant", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2842", null ]
      ] ],
      [ "9. Journalisation distante", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2844", null ],
      [ "10. Intégration avec la sécurité du projet", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2846", null ],
      [ "11. Procédure de contrôle", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2848", null ],
      [ "12. Validation", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__reseau__et__ufw.html#autotoc_md2850", null ]
    ] ],
    [ "Fiche configuration et durcissement du service SSH - vmreplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html", [
      [ "Introduction", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2852", null ],
      [ "1. Contexte de la machine", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2854", null ],
      [ "2. État du service SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2856", null ],
      [ "3. Organisation de la configuration SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2858", null ],
      [ "4. Configuration appliquée sur vmreplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2860", null ],
      [ "5. Interdiction de la connexion directe de root", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2862", null ],
      [ "6. Authentification par clé SSH uniquement", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2864", null ],
      [ "7. Restriction des utilisateurs autorisés", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2866", null ],
      [ "8. Limitation des tentatives et des sessions", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2868", null ],
      [ "9. Gestion des sessions inactives", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2870", null ],
      [ "10. Restrictions des fonctionnalités SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2872", null ],
      [ "11. Cas particulier du tunnel SSH inverse MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2874", null ],
      [ "12. Journalisation SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2876", null ],
      [ "13. Bannière légale", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2878", null ],
      [ "14. Vérification de la configuration", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2880", [
        [ "Vérification de la syntaxe", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2881", null ],
        [ "Vérification de la configuration effective", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2882", null ]
      ] ],
      [ "15. Filtrage réseau avec UFW", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2884", null ],
      [ "16. Synthèse de sécurité", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2886", null ],
      [ "17. Points à ne pas modifier sans test", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2888", null ],
      [ "18. Commandes de contrôle récapitulatives", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2890", [
        [ "Vérifier le service SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2891", null ],
        [ "Vérifier la syntaxe SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2892", null ],
        [ "Afficher la configuration effective", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2893", null ],
        [ "Afficher uniquement les paramètres de forwarding", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2894", null ],
        [ "Consulter la configuration de durcissement", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2895", null ],
        [ "Consulter la bannière SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2896", null ],
        [ "Consulter les journaux SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2897", null ],
        [ "Vérifier UFW", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2898", null ]
      ] ],
      [ "19. Récapitulatif", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2900", [
        [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2901", null ],
        [ "Paramètres SSH importants", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2902", null ]
      ] ],
      [ "Conclusion", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__sshd.html#autotoc_md2904", null ]
    ] ],
    [ "Fiche – Mise en œuvre d'un tunnel SSH inverse pour la réplication MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html", [
      [ "Présentation", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2906", null ],
      [ "Objectifs", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2908", null ],
      [ "Architecture", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2910", [
        [ "Schéma de fonctionnement", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2911", null ]
      ] ],
      [ "Informations système", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2913", [
        [ "Serveur maître", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2914", null ],
        [ "Serveur de réplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2916", null ]
      ] ],
      [ "Clé SSH utilisée", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2918", null ],
      [ "Service systemd", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2920", null ],
      [ "Explication du tunnel", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2922", null ],
      [ "Sécurisation SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2924", [
        [ "Compte dédié", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2925", null ],
        [ "Clé autorisée", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2927", null ]
      ] ],
      [ "Vérification du service", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2929", null ],
      [ "Vérification SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2931", null ],
      [ "Vérification de la configuration SSH", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2933", null ],
      [ "Vérification du tunnel", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2935", [
        [ "Test de connectivité", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2937", null ]
      ] ],
      [ "Réplication MariaDB", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2939", null ],
      [ "Validation finale", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2941", null ],
      [ "Commandes de contrôle récapitulatives", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2943", [
        [ "Contrôle du tunnel", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2944", [
          [ "Sur vmmonitoring", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2945", null ],
          [ "Sur vmreplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2946", null ]
        ] ],
        [ "Contrôle de la réplication", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2948", null ]
      ] ],
      [ "Fichiers importants", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2950", null ],
      [ "Synthèse", "md__docs_2_manuel___maintenance_2vmreplication_2__vmreplication__tunnel_s_s_h.html#autotoc_md2952", null ]
    ] ],
    [ "Procédure de test d’intégration global", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html", [
      [ "T01 — Démarrage complet du boîtier QAI", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md2991", null ],
      [ "1. Objectif du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md2993", null ],
      [ "2. Préconditions", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md2995", [
        [ "2.1 Infrastructure serveur", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md2996", null ],
        [ "2.2 Boîtier QAI", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md2998", null ]
      ] ],
      [ "3. Matériel nécessaire", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3000", null ],
      [ "4. Procédure de test", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3002", [
        [ "Étape 1 — Démarrage du service du boîtier", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3004", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3005", null ],
          [ "Commande", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3006", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3008", null ]
        ] ],
        [ "Étape 2 — Vérification des logs locaux", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3010", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3011", null ],
          [ "Commande", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3012", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3014", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3016", null ],
        [ "Conclusion", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3017", null ],
        [ "Étape 3 — Vérification de l’annonce MQTT", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3018", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3019", null ],
          [ "Commande", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3020", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3022", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3024", null ],
        [ "Étape 4 — Vérification du status MQTT", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3025", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3026", null ],
          [ "Commande", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3027", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3029", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3030", null ],
        [ "Étape 5 — Vérification MariaDB", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3032", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3033", null ],
          [ "Commande SQL", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3034", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3036", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3038", null ],
        [ "Étape 6 — Vérification LEDs", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3039", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3040", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3042", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3043", null ]
      ] ],
      [ "5. Critères de réussite", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3044", null ],
      [ "6. Critères d’échec", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3046", null ],
      [ "7. Résultat du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md3048", null ]
    ] ],
    [ "Procédure de test d’intégration global", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html", [
      [ "T02 — Appairage d’un boîtier par test bas niveau MariaDB / MQTT", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3051", null ],
      [ "1. Objectif du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3053", null ],
      [ "2. Préconditions", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3055", [
        [ "2.1 Infrastructure serveur", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3056", null ],
        [ "Vérification des préconditions serveur", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3058", [
          [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3059", null ],
          [ "Conclusion", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3060", null ]
        ] ],
        [ "2.2 Boîtier QAI", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3061", null ]
      ] ],
      [ "3. Matériel nécessaire", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3063", null ],
      [ "4. Données du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3065", null ],
      [ "5. Procédure de test", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3067", [
        [ "Étape 1 — Vérification de l’état initial en base", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3069", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3070", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3072", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3074", null ],
        [ "Conclusion étape 1", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3075", null ],
        [ "Étape 2 — Appairage bas niveau côté serveur", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3077", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3078", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3080", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3082", null ],
        [ "Conclusion étape 2", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3084", null ],
        [ "Étape 3 — Observation du status MQTT après appairage", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3086", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3087", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3089", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3091", null ],
        [ "Conclusion étape 3", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3093", null ],
        [ "Étape 4 — Vérification que le status MQTT ne modifie pas l’appairage", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3095", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3096", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3098", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3100", null ],
        [ "Conclusion étape 4", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3102", null ],
        [ "Étape 5 — Redémarrage du boîtier", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3104", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3105", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3107", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3109", null ],
        [ "Conclusion étape 5", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3111", null ],
        [ "Correction appliquée au service systemd", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3112", null ],
        [ "Conclusion", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3113", null ],
        [ "Étape 6 — Vérification de conservation de l’appairage après redémarrage", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3115", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3116", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3118", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3120", null ],
        [ "Conclusion étape 6", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3122", null ],
        [ "Étape 7 — Vérification du code LED après appairage", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3124", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3125", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3127", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3129", null ],
        [ "Conclusion étape 7", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3131", null ]
      ] ],
      [ "6. Validation importante", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3133", null ],
      [ "7. Critères de réussite", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3135", null ],
      [ "8. Critères d’échec", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3137", null ],
      [ "9. Résultat du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3139", [
        [ "Conclusion générale du test T02", "md__docs_2_tests_2backend_01vm_monitoring_2_t02___appairage___boitier___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3140", null ]
      ] ]
    ] ],
    [ "Procédure de test d’intégration global", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html", [
      [ "T03 — Lancement d’une campagne de mesure par test bas niveau MariaDB / MQTT", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3143", null ],
      [ "1. Objectif du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3145", null ],
      [ "2. Préconditions", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3147", [
        [ "2.1 Infrastructure serveur", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3148", null ],
        [ "2.2 Boîtier QAI", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3150", null ]
      ] ],
      [ "3. Matériel nécessaire", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3152", null ],
      [ "4. Données du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3154", null ],
      [ "5. Procédure de test", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3156", [
        [ "Étape 1 — Vérification ou création d’une campagne active", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3158", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3159", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3161", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3163", null ],
        [ "Conclusion étape 1", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3165", null ],
        [ "Étape 2 — Association d’une pièce au boîtier", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3167", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3168", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3170", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3172", null ],
        [ "Conclusion étape 2", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3174", null ],
        [ "Étape 3 — Écoute du topic de configuration MQTT", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3176", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3177", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3179", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3181", null ],
        [ "Conclusion étape 3", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3183", null ],
        [ "Étape 4 — Envoi de la configuration MQTT au boîtier", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3185", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3186", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3188", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3190", null ],
        [ "Conclusion étape 4", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3192", null ],
        [ "Étape 5 — Écoute du topic de commande MQTT", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3194", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3195", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3197", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3199", null ],
        [ "Conclusion étape 5", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3201", null ],
        [ "Étape 6 — Envoi de la commande START", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3203", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3204", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3206", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3208", null ],
        [ "Conclusion étape 6", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3210", null ],
        [ "Étape 7 — Observation du status MQTT du boîtier", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3212", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3213", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3215", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3217", null ],
        [ "Conclusion étape 7", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3219", null ],
        [ "Étape 8 — Observation des mesures MQTT", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3221", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3222", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3224", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3226", null ],
        [ "Conclusion étape 8", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3228", null ],
        [ "Étape 9 — Vérification de l’enregistrement des mesures dans MariaDB", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3230", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3231", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3233", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3235", null ],
        [ "Conclusion étape 9", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3237", null ],
        [ "Étape 10 — Vérification des LEDs pendant la mesure", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3239", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3240", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3242", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3244", null ],
        [ "Conclusion étape 10", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3246", null ]
      ] ],
      [ "6. Validation importante", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3248", [
        [ "6.1 Campagne active et boîtier associé", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3249", null ],
        [ "6.2 Status du boîtier", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3250", null ],
        [ "6.3 Mesures enregistrées", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3251", null ]
      ] ],
      [ "7. Critères de réussite", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3253", null ],
      [ "8. Critères d’échec", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3255", null ],
      [ "9. Résultat du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t03___lancement___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3257", null ]
    ] ],
    [ "Procédure de test d’intégration global", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html", [
      [ "T04 — Arrêt d’une campagne de mesure par commande STOP MQTT", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3260", null ],
      [ "1. Objectif du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3262", null ],
      [ "2. Préconditions", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3264", [
        [ "2.1 Infrastructure serveur", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3265", null ],
        [ "2.2 Boîtier QAI", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3267", null ]
      ] ],
      [ "3. Matériel nécessaire", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3269", null ],
      [ "4. Données du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3271", null ],
      [ "5. Paramètres récupérés depuis le code et les fichiers <span class=\"tt\">.env</span>", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3273", [
        [ "5.1 Paramètres MQTT serveur", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3274", null ],
        [ "5.2 Paramètres MariaDB", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3276", null ]
      ] ],
      [ "6. Procédure de test", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3278", [
        [ "Étape 1 — Vérification de l’état initial en mesure active", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3280", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3281", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3283", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3285", null ],
        [ "Conclusion étape 1", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3287", null ],
        [ "Étape 2 — Relever le nombre de mesures avant STOP", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3289", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3290", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3292", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3294", null ],
        [ "Conclusion étape 2", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3296", null ],
        [ "Étape 3 — Observation MQTT avant arrêt", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3298", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3299", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3301", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3303", null ],
        [ "Conclusion étape 3", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3305", null ],
        [ "Étape 4 — Envoi de la commande STOP", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3307", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3308", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3310", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3312", null ],
        [ "Conclusion étape 4", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3314", null ],
        [ "Étape 5 — Vérification du status MQTT après STOP", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3316", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3317", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3319", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3321", null ],
        [ "Conclusion étape 5", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3323", null ],
        [ "Étape 6 — Vérification de l’arrêt des publications MQTT de mesure", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3325", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3326", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3328", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3330", null ],
        [ "Conclusion étape 6", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3332", null ],
        [ "Étape 7 — Vérification MariaDB après STOP", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3334", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3335", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3337", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3339", null ],
        [ "Conclusion étape 7", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3341", null ],
        [ "Étape 8 — Vérification des LEDs après STOP", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3343", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3344", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3346", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3348", null ],
        [ "Conclusion étape 8", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3350", null ]
      ] ],
      [ "7. Validation importante", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3352", [
        [ "7.1 Commande STOP envoyée", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3353", null ],
        [ "7.2 Status du boîtier", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3354", null ],
        [ "7.3 Absence de nouvelles mesures", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3355", null ],
        [ "7.4 Cohérence MQTT", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3356", null ]
      ] ],
      [ "8. Critères de réussite", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3358", null ],
      [ "9. Critères d’échec", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3360", null ],
      [ "10. Résultat du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3362", null ],
      [ "11. Synthèse attendue après exécution", "md__docs_2_tests_2backend_01vm_monitoring_2_t04___arret___campagne___mesure___bas___niveau___maria_d_b___m_q_t_t.html#autotoc_md3364", null ]
    ] ],
    [ "Procédure de test d’intégration sécurité", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html", [
      [ "T05 — Cohérence MAC topic / payload", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3366", null ],
      [ "1. Objectif du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3368", null ],
      [ "2. Préconditions", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3370", [
        [ "2.1 Infrastructure serveur", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3371", null ],
        [ "2.2 Variables MQTT", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3373", null ]
      ] ],
      [ "3. Données du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3375", null ],
      [ "4. Principe de validation", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3377", null ],
      [ "5. Procédure de test", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3379", [
        [ "Étape 1 — Relever l’état initial MariaDB", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3381", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3382", null ],
          [ "Commande SQL", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3383", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3384", null ],
          [ "Relevé", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3385", null ]
        ] ],
        [ "Étape 2 — Test mesure falsifiée : topic MAC_A avec payload MAC_B", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3387", [
          [ "Objectif", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3388", null ],
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3389", null ],
          [ "Commande", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3390", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3391", null ],
          [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3392", null ],
          [ "Conclusion étape 2", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3393", null ]
        ] ],
        [ "Étape 3 — Test status falsifié : topic MAC_A avec payload MAC_B", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3395", [
          [ "Objectif", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3396", null ],
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3397", null ],
          [ "Commande", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3398", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3399", null ],
          [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3400", null ],
          [ "Conclusion étape 3", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3401", null ]
        ] ],
        [ "Étape 4 — Test topic mesure mal formé", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3403", [
          [ "Objectif", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3404", null ],
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3405", null ],
          [ "Commande", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3406", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3407", null ],
          [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3408", null ],
          [ "Conclusion étape 4", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3409", null ]
        ] ],
        [ "Étape 5 — Test status avec topic mal formé", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3411", [
          [ "Objectif", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3412", null ],
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3413", null ],
          [ "Commande", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3414", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3415", null ],
          [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3416", null ],
          [ "Conclusion étape 5", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3417", null ]
        ] ],
        [ "Étape 6 — Test MAC invalide dans une mesure", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3419", [
          [ "Objectif", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3420", null ],
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3421", null ],
          [ "Commande", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3422", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3423", null ],
          [ "Vérification SQL", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3424", null ],
          [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3425", null ],
          [ "Conclusion étape 6", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3426", null ]
        ] ],
        [ "Étape 7 — Vérification finale globale", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3428", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3429", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3430", null ],
          [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3431", null ],
          [ "Conclusion étape 7", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3432", null ]
        ] ]
      ] ],
      [ "6. Critères de réussite", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3434", null ],
      [ "7. Critères d’échec", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3436", null ],
      [ "8. Résultat du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3438", null ]
    ] ],
    [ "T06 — Validation des mesures CO2 / TVOC", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html", [
      [ "1. Objectif", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3441", null ],
      [ "2. Prérequis", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3443", null ],
      [ "3. Point de référence avant tests", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3445", null ],
      [ "4. Tests", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3447", null ],
      [ "4.1 Mesure valide", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3448", [
        [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3449", null ],
        [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3450", null ],
        [ "Réalisation", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3451", null ],
        [ "Conclusion", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3452", null ]
      ] ],
      [ "4.2 CO2 trop bas", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3454", [
        [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3455", null ],
        [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3456", null ],
        [ "Réalisation", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3458", null ],
        [ "Conclusion", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3459", null ]
      ] ],
      [ "4.3 CO2 trop haut", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3460", [
        [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3461", null ],
        [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3462", null ],
        [ "Réalisation", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3464", null ],
        [ "Conclusion", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3465", null ]
      ] ],
      [ "4.4 TVOC invalide", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3466", [
        [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3467", null ],
        [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3468", null ],
        [ "Réalisation", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3470", null ],
        [ "Conclusion", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3471", null ]
      ] ],
      [ "4.5 Champ manquant", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3472", [
        [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3473", null ],
        [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3474", null ],
        [ "Réalisation", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3476", null ],
        [ "Conclusion", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3477", null ]
      ] ],
      [ "4.6 JSON invalide", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3478", [
        [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3479", null ],
        [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3480", null ],
        [ "Réalisation", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3482", null ],
        [ "Conclusion", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3483", null ]
      ] ],
      [ "4.7 Payload trop gros", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3484", [
        [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3485", null ],
        [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3486", null ],
        [ "Réalisation", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3488", null ],
        [ "Conclusion", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3489", null ]
      ] ],
      [ "6. Critères de réussite", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3490", null ],
      [ "7. Résultat global", "md__docs_2_tests_2backend_01vm_monitoring_2_t06___validation___mesures___c_o2___t_v_o_c.html#autotoc_md3492", null ]
    ] ],
    [ "T07 — Calcul qualité d’air", "md__docs_2_tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html", [
      [ "1. Objectif", "md__docs_2_tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3494", null ],
      [ "2. Prérequis", "md__docs_2_tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3496", null ],
      [ "3. Données du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3498", null ],
      [ "4. Point de référence avant injection", "md__docs_2_tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3500", null ],
      [ "5. Injection des trois mesures de test", "md__docs_2_tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3502", [
        [ "5.1 Mesure attendue VERT", "md__docs_2_tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3503", null ],
        [ "5.2 Mesure attendue ORANGE", "md__docs_2_tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3504", null ],
        [ "5.3 Mesure attendue ROUGE", "md__docs_2_tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3505", null ]
      ] ],
      [ "6. Vérification MariaDB", "md__docs_2_tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3507", null ],
      [ "7. Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3509", null ],
      [ "8. Critères de réussite", "md__docs_2_tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3511", null ],
      [ "9. Critères d’échec", "md__docs_2_tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3513", null ],
      [ "Réalisation", "md__docs_2_tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3515", null ],
      [ "10. Résultat du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t07___calcul___qualite___air.html#autotoc_md3516", null ]
    ] ],
    [ "T08 — Perte MQTT côté boîtier", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html", [
      [ "T09 — Perte capteur SGP30", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3519", null ],
      [ "T08 — Perte MQTT côté boîtier", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3521", [
        [ "1. Objectif du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3522", null ],
        [ "2. Préconditions", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3524", null ],
        [ "Étape 1 — Arrêt du broker Mosquitto", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3526", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3527", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3529", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3531", null ],
        [ "Conclusion étape 1", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3533", null ],
        [ "Étape 2 — Observation Wifi Ko", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3535", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3536", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3538", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3540", null ],
        [ "Conclusion étape 2", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3542", null ],
        [ "Étape 3 — Redémarrage Mosquitto", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3544", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3545", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3547", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3549", null ],
        [ "Conclusion étape 3", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3551", null ],
        [ "Étape 4 — Vérification annonce et status MQTT", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3553", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3554", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3556", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3558", null ],
        [ "Conclusion étape 4", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3560", null ],
        [ "Résultat global T08", "md__docs_2_tests_2backend_01vm_monitoring_2_t08___t09___resilience___m_q_t_t.html#autotoc_md3562", null ]
      ] ]
    ] ],
    [ "T09 — Perte capteur SGP30", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html", [
      [ "1. Objectif du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3565", null ],
      [ "2. Préconditions", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3567", null ],
      [ "Étape 1 — Arrêt du service boîtier", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3569", [
        [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3570", null ],
        [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3572", null ]
      ] ],
      [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3574", null ],
      [ "Conclusion étape 1", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3576", null ],
      [ "Étape 2 — Déconnexion du capteur SGP30", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3578", [
        [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3579", null ],
        [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3581", null ]
      ] ],
      [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3583", null ],
      [ "Conclusion étape 2", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3585", null ],
      [ "Étape 3 — Redémarrage du service boîtier", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3587", [
        [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3588", null ],
        [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3590", null ]
      ] ],
      [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3592", null ],
      [ "Conclusion étape 3", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3594", null ],
      [ "Conclusion étape 4", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3596", null ],
      [ "Étape 5 — Vérification MariaDB", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3598", [
        [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3599", null ],
        [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3601", null ]
      ] ],
      [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3603", null ],
      [ "Conclusion étape 5", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3605", null ],
      [ "Résultat global T09", "md__docs_2_tests_2backend_01vm_monitoring_2_t09___resilience___capteur.html#autotoc_md3607", null ]
    ] ],
    [ "T10 — Surveillance automatique des mesures", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html", [
      [ "1. Objectif du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3610", null ],
      [ "2. Préconditions", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3612", null ],
      [ "2.1 Services serveur", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3613", null ],
      [ "2.2 Données du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3615", null ],
      [ "3. Procédure de test", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3617", [
        [ "Étape 1 — Vérifier la campagne active et le boîtier associé", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3619", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3620", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3621", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3622", null ],
        [ "Conclusion étape 1", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3623", null ],
        [ "Étape 2 — Créer une absence de mesures", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3625", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3626", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3627", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3628", null ],
        [ "Conclusion étape 2", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3629", null ],
        [ "Étape 3 — Attendre le délai de surveillance", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3631", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3632", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3633", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3634", null ],
        [ "Conclusion étape 3", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3635", null ],
        [ "Étape 4 — Observer le service de surveillance", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3637", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3638", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3639", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3640", null ],
        [ "Conclusion étape 4", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3641", null ],
        [ "Étape 5 — Vérifier la publication CONFIG + START", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3643", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3644", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3645", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3646", null ],
        [ "Conclusion étape 5", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3647", null ],
        [ "Étape 6 — Vérifier <span class=\"tt\">date_derniere_relance</span>", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3649", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3650", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3651", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3652", null ],
        [ "Conclusion étape 6", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3653", null ],
        [ "Étape 7 — Vérifier <span class=\"tt\">journal_technicien</span>", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3655", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3656", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3657", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3658", null ],
        [ "Conclusion étape 7", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3659", null ]
      ] ],
      [ "4. Validation finale", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3661", null ],
      [ "5. Critères d’échec", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3663", null ],
      [ "6. Résultat du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t10___surveillance___automatique___mesures.html#autotoc_md3665", null ]
    ] ],
    [ "T11 — Étalonnage non bloquant et reprise après interruption", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html", [
      [ "1. Objectif du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3668", null ],
      [ "2. Préconditions", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3670", null ],
      [ "2.1 Services serveur", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3671", null ],
      [ "2.2 Service boîtier", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3672", null ],
      [ "2.3 Variables MQTT", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3673", null ],
      [ "3. Données du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3675", null ],
      [ "4. Procédure de test", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3677", [
        [ "Étape 1 — Lancer un étalonnage", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3679", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3680", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3682", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3684", null ],
        [ "Conclusion étape 1", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3686", null ],
        [ "Étape 2 — Vérifier que l’étalonnage est non bloquant", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3688", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3689", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3691", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3693", null ],
        [ "Conclusion étape 2", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3695", null ],
        [ "Étape 3 — Vérifier la mise à jour MariaDB", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3697", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3698", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3700", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3702", null ],
        [ "Conclusion étape 3", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3704", null ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3706", null ],
        [ "Conclusion étape 4", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3708", null ],
        [ "Étape 5 — Vérifier la fin normale de l’étalonnage", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3710", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3711", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3713", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3715", null ],
        [ "Conclusion étape 5", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3717", null ]
      ] ],
      [ "5. Test interruption pendant étalonnage", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3719", [
        [ "Étape 6 — Relancer un étalonnage", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3721", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3722", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3724", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3726", null ],
        [ "Conclusion étape 6", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3728", null ],
        [ "Étape 7 — Redémarrage brutal du boîtier", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3730", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3731", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3733", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3735", null ],
        [ "Conclusion étape 7", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3737", null ],
        [ "Étape 8 — Vérifier <span class=\"tt\">etat_etalonnage.json</span>", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3741", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3742", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3744", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3746", null ],
        [ "Conclusion étape 9", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3748", null ],
        [ "Étape 10 — Vérifier le status MQTT après reboot", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3750", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3751", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3753", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3755", null ],
        [ "Conclusion étape 10", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3757", null ]
      ] ],
      [ "6. Validation finale", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3759", null ],
      [ "7. Critères d’échec", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3761", null ],
      [ "8. Résultat du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t11___etalonnage___non___bloquant.html#autotoc_md3763", null ]
    ] ],
    [ "T12 — Redémarrage VM monitoring", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html", [
      [ "1. Objectif du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3766", null ],
      [ "2. Préconditions", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3768", null ],
      [ "2.1 Campagne active", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3769", null ],
      [ "2.2 Mesures en cours", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3771", null ],
      [ "3. Procédure de test", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3773", [
        [ "Étape 1 — Vérifier les mesures avant redémarrage", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3775", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3776", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3778", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3780", null ],
        [ "Conclusion étape 1", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3782", null ],
        [ "Étape 2 — Redémarrer la VM", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3784", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3785", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3787", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3789", null ],
        [ "Conclusion étape 2", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3791", null ],
        [ "Étape 3 — Vérifier les services serveur", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3793", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3794", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3796", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3798", null ],
        [ "Conclusion étape 3", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3800", null ],
        [ "Étape 4 — Vérifier la cohérence base", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3802", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3803", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3805", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3807", null ],
        [ "Conclusion étape 6", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3809", null ]
      ] ],
      [ "4. Validation finale", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3811", null ],
      [ "5. Critères d’échec", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3813", null ],
      [ "6. Résultat du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3814", null ]
    ] ],
    [ "T13 — Contrôle ACL MQTT", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html", [
      [ "1. Objectif du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3817", null ],
      [ "2. Préconditions", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3819", null ],
      [ "2.1 Vérifier Mosquitto sur la VM", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3820", null ],
      [ "2.2 Vérifier le fichier ACL Mosquitto", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3822", null ],
      [ "2.3 Charger les variables MQTT du boîtier", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3824", null ],
      [ "2.4 Corriger les fins de ligne si besoin", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3826", null ],
      [ "2.5 Vérifier que le broker est joignable", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3828", null ],
      [ "3. Procédure de test", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3830", [
        [ "Étape 1 — Publication annonce boîtier", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3832", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3833", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3835", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3837", null ],
        [ "Conclusion étape 1", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3839", null ],
        [ "Étape 2 — Publication status boîtier", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3841", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3842", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3844", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3846", null ],
        [ "Conclusion étape 2", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3848", null ],
        [ "Étape 3 — Publication mesures", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3850", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3851", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3853", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3855", null ],
        [ "Conclusion étape 3", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3857", null ],
        [ "Étape 4 — Lecture autorisée des topics <span class=\"tt\">config</span> et <span class=\"tt\">cmd</span>", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3859", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3860", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3862", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3864", null ],
        [ "Conclusion étape 4", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3866", null ],
        [ "Étape 5 — Écriture interdite sur <span class=\"tt\">config</span>", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3868", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3869", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3871", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3873", null ],
        [ "Conclusion étape 5", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3875", null ],
        [ "Étape 6 — Écriture interdite sur <span class=\"tt\">cmd</span>", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3877", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3878", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3880", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3882", null ],
        [ "Conclusion étape 6", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3884", null ],
        [ "Étape 7 — Lecture interdite de <span class=\"tt\">qai/#</span>", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3886", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3887", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3889", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3891", null ],
        [ "Conclusion étape 7", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3893", null ],
        [ "Étape 8 — Publication hors projet interdite", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3895", [
          [ "Action", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3896", null ],
          [ "Résultat attendu", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3898", null ]
        ] ],
        [ "Résultat observé", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3900", null ],
        [ "Conclusion étape 8", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3902", null ]
      ] ],
      [ "4. Validation finale", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3904", null ],
      [ "5. Critères d’échec", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3906", null ],
      [ "6. Résultat du test", "md__docs_2_tests_2backend_01vm_monitoring_2_t13___controle___a_c_l___m_q_t_t.html#autotoc_md3908", null ]
    ] ],
    [ "T14 — Tests fonctionnels de l’interface Node-RED", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html", [
      [ "1. Objectif du test", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3910", null ],
      [ "2. Préconditions", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3912", [
        [ "2.1 Services serveur", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3913", null ],
        [ "2.2 Boîtier QAI", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3914", null ],
        [ "2.3 Accès interface", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3915", null ]
      ] ],
      [ "3. Données du test", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3917", null ],
      [ "4. Procédure de test", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3919", [
        [ "Étape 1 — Connexion technicien", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3920", [
          [ "Action", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3921", null ],
          [ "Résultat attendu", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3922", null ],
          [ "Résultat observé", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3923", null ],
          [ "Conclusion étape 1", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3924", null ]
        ] ],
        [ "Étape 2 — Vérification des boîtiers", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3926", [
          [ "Action", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3927", null ],
          [ "Résultat attendu", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3928", null ],
          [ "Vérification SQL", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3929", null ],
          [ "Résultat observé", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3930", null ],
          [ "Conclusion étape 2", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3931", null ]
        ] ],
        [ "Étape 3 — Création campagne", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3933", [
          [ "Action", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3934", null ],
          [ "Résultat attendu", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3935", null ],
          [ "Vérification SQL", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3936", null ],
          [ "Résultat observé", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3937", null ],
          [ "Conclusion étape 3", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3938", null ]
        ] ],
        [ "Étape 4 — Appairage du boîtier", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3940", [
          [ "Action", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3941", null ],
          [ "Résultat attendu", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3942", null ],
          [ "Vérification SQL", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3943", null ],
          [ "Résultat observé", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3944", null ],
          [ "Conclusion étape 4", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3945", null ]
        ] ],
        [ "Étape 5 — Lancement des mesures", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3947", [
          [ "Action", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3948", null ],
          [ "Résultat attendu", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3949", null ],
          [ "Observation MQTT", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3950", null ],
          [ "Résultat observé", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3951", null ],
          [ "Conclusion étape 4", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3952", null ]
        ] ],
        [ "Étape 6 — Vérification des mesures", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3954", [
          [ "Action", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3955", null ],
          [ "Résultat attendu", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3956", null ],
          [ "Vérification SQL", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3957", null ],
          [ "Résultat observé", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3958", null ],
          [ "Conclusion étape 6", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3959", null ]
        ] ],
        [ "Étape 7 — Arrêt des mesures", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3961", [
          [ "Action", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3962", null ],
          [ "Résultat attendu", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3963", null ],
          [ "Résultat observé", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3964", null ],
          [ "Conclusion étape 7", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3965", null ]
        ] ],
        [ "Étape 8 — Vérification du journal technicien", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3968", [
          [ "Action", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3969", null ],
          [ "Vérification SQL", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3970", null ],
          [ "Résultat observé", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3971", null ]
        ] ]
      ] ],
      [ "5. Résultat global", "md__docs_2_tests_2_node_red_2_t14_01—tests_01fonctionnels_01de_01l’terface_01_node-_r_e_d.html#autotoc_md3973", null ]
    ] ],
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
      [ "Liste des fichiers", "files.html", "files_dup" ]
    ] ]
  ] ]
];

var NAVTREEINDEX =
[
"afficheur_l_e_d_8py.html",
"md__docs_2_manuel_01d_0jinstallation_2documentation__installation__complete__systeme__qai.html#autotoc_md153",
"md__docs_2_manuel___maintenance_2commun_2__politique__motsdepasses.html#autotoc_md559",
"md__docs_2_manuel___maintenance_2qai_2__qai__fail2ban.html#autotoc_md984",
"md__docs_2_manuel___maintenance_2qai_2__qai__sysctl.html#autotoc_md1396",
"md__docs_2_manuel___maintenance_2vmhome_2__vmhome__zabbix.html#autotoc_md1833",
"md__docs_2_manuel___maintenance_2vmmonitoring_2__vmmonitoring__reseau.html#autotoc_md2239",
"md__docs_2_manuel___maintenance_2vmreplication_2__vmmonitoring__sysctl.html#autotoc_md2667",
"md__docs_2_tests_2backend_01vm_monitoring_2_t01___demarrage___complet___boitier___q_a_i.html#autotoc_md2998",
"md__docs_2_tests_2backend_01vm_monitoring_2_t05___coherence___m_a_c___topic___payload.html#autotoc_md3409",
"md__docs_2_tests_2backend_01vm_monitoring_2_t12___redemarrage___v_m___monitoring.html#autotoc_md3800",
"namespacereception__mesures.html#ab3ccd09b1e0def460e97024ec3a42f1b",
"namespacetest__etat__materiel.html"
];

const SYNCONMSG = 'cliquez pour désactiver la synchronisation du panel';
const SYNCOFFMSG = 'cliquez pour activer la synchronisation du panel';
const LISTOFALLMEMBERS = 'Liste de tous les membres';