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
    [ "Système de mesure de la qualité de l’air intérieur (QAI)", "index.html#autotoc_md112", null ],
    [ "Présentation du projet", "index.html#autotoc_md114", null ],
    [ "Fonctionnalités principales", "index.html#autotoc_md116", [
      [ "Boîtier de mesure Raspberry Pi", "index.html#autotoc_md117", null ],
      [ "Serveur de supervision", "index.html#autotoc_md118", null ]
    ] ],
    [ "Architecture du projet", "index.html#autotoc_md120", null ],
    [ "Technologies utilisées", "index.html#autotoc_md122", [
      [ "Matériel", "index.html#autotoc_md123", null ],
      [ "Logiciels", "index.html#autotoc_md124", null ]
    ] ],
    [ "Structure du projet", "index.html#autotoc_md126", null ],
    [ "Topics MQTT utilisés", "index.html#autotoc_md128", [
      [ "Annonce des boîtiers", "index.html#autotoc_md129", null ],
      [ "Statut des boîtiers", "index.html#autotoc_md130", null ],
      [ "Configuration des boîtiers", "index.html#autotoc_md131", null ],
      [ "Commandes envoyées aux boîtiers", "index.html#autotoc_md132", null ],
      [ "Publication des mesures", "index.html#autotoc_md133", null ]
    ] ],
    [ "Base de données", "index.html#autotoc_md135", [
      [ "Tables principales", "index.html#autotoc_md136", null ]
    ] ],
    [ "Installation du projet", "index.html#autotoc_md138", [
      [ "Clonage du dépôt", "index.html#autotoc_md139", null ]
    ] ],
    [ "Installation des dépendances Python", "index.html#autotoc_md141", [
      [ "Création d’un environnement virtuel", "index.html#autotoc_md142", null ],
      [ "Activation", "index.html#autotoc_md143", null ],
      [ "Installation des dépendances", "index.html#autotoc_md144", null ]
    ] ],
    [ "Services systemd", "index.html#autotoc_md146", [
      [ "Services du Raspberry Pi", "index.html#autotoc_md147", null ],
      [ "Commandes utiles", "index.html#autotoc_md148", [
        [ "Démarrer le service", "index.html#autotoc_md149", null ],
        [ "Vérifier le statut", "index.html#autotoc_md150", null ],
        [ "Lire les logs", "index.html#autotoc_md151", null ]
      ] ],
      [ "Services du serveur de monitoring", "index.html#autotoc_md153", null ],
      [ "Commandes utiles", "index.html#autotoc_md154", [
        [ "Vérifier un service", "index.html#autotoc_md155", null ],
        [ "Lire les logs", "index.html#autotoc_md156", null ],
        [ "Redémarrer un service", "index.html#autotoc_md157", null ]
      ] ]
    ] ],
    [ "Tests MQTT", "index.html#autotoc_md159", [
      [ "Écoute des mesures", "index.html#autotoc_md160", null ],
      [ "Écoute des annonces", "index.html#autotoc_md161", null ],
      [ "Écoute des statuts", "index.html#autotoc_md162", null ],
      [ "Envoi d’une commande START", "index.html#autotoc_md163", null ],
      [ "Envoi d’une commande STOP", "index.html#autotoc_md164", null ]
    ] ],
    [ "Sécurité", "index.html#autotoc_md166", null ],
    [ "Documentation", "index.html#autotoc_md168", [
      [ "Documentation Doxygen", "index.html#autotoc_md169", null ],
      [ "Documentation SysML", "index.html#autotoc_md170", null ],
      [ "Journaux de projet", "index.html#autotoc_md171", null ]
    ] ],
    [ "Développement", "index.html#autotoc_md173", [
      [ "Bonnes pratiques utilisées", "index.html#autotoc_md174", null ]
    ] ],
    [ "État actuel du projet", "index.html#autotoc_md176", [
      [ "Fonctionnalités opérationnelles", "index.html#autotoc_md177", null ],
      [ "Fonctionnalités en cours", "index.html#autotoc_md178", null ]
    ] ],
    [ "GitLab CI/CD", "index.html#autotoc_md180", null ],
    [ "Auteur", "index.html#autotoc_md182", null ],
    [ "Licence", "index.html#autotoc_md184", null ],
    [ "=============================================================================", "md_qai_2scripts_2config_2.html", [
      [ "Configuration MQTT - connexion au broker", "md_qai_2scripts_2config_2.html#autotoc_md1", null ],
      [ "=============================================================================", "md_qai_2scripts_2config_2.html#autotoc_md2", null ],
      [ "Nom DNS ou adresse IP du serveur MQTT Mosquitto.", "md_qai_2scripts_2config_2.html#autotoc_md3", null ],
      [ "Port MQTT sécurisé utilisé par le broker.", "md_qai_2scripts_2config_2.html#autotoc_md4", null ],
      [ "Nom d'utilisateur MQTT utilisé par le boîtier QAI.", "md_qai_2scripts_2config_2.html#autotoc_md5", null ],
      [ "Mot de passe MQTT associé à l'utilisateur du boîtier QAI.", "md_qai_2scripts_2config_2.html#autotoc_md6", null ],
      [ "Chemin du certificat TLS utilisé pour vérifier le broker MQTT.", "md_qai_2scripts_2config_2.html#autotoc_md7", null ],
      [ "Durée maximale, en secondes, entre deux échanges MQTT avant contrôle de connexion.", "md_qai_2scripts_2config_2.html#autotoc_md8", null ],
      [ "=============================================================================", "md_qai_2scripts_2config_2.html#autotoc_md9", null ],
      [ "Configuration MQTT - reconnexion", "md_qai_2scripts_2config_2.html#autotoc_md10", null ],
      [ "=============================================================================", "md_qai_2scripts_2config_2.html#autotoc_md11", null ],
      [ "Délai minimal, en secondes, avant une tentative de reconnexion MQTT.", "md_qai_2scripts_2config_2.html#autotoc_md12", null ],
      [ "Délai maximal, en secondes, entre deux tentatives de reconnexion MQTT.", "md_qai_2scripts_2config_2.html#autotoc_md13", null ],
      [ "=============================================================================", "md_qai_2scripts_2config_2.html#autotoc_md14", null ],
      [ "Configuration MQTT - topics", "md_qai_2scripts_2config_2.html#autotoc_md15", null ],
      [ "=============================================================================", "md_qai_2scripts_2config_2.html#autotoc_md16", null ],
      [ "Topic utilisé par le boîtier pour s'annoncer au serveur de supervision.", "md_qai_2scripts_2config_2.html#autotoc_md17", null ],
      [ "Préfixe commun des topics MQTT du projet QAI.", "md_qai_2scripts_2config_2.html#autotoc_md18", null ],
      [ "=============================================================================", "md_qai_2scripts_2config_2.html#autotoc_md19", null ],
      [ "Temporisations générales du boîtier", "md_qai_2scripts_2config_2.html#autotoc_md20", null ],
      [ "=============================================================================", "md_qai_2scripts_2config_2.html#autotoc_md21", null ],
      [ "Temps d'attente, en secondes, utilisé dans les états d'attente ou d'erreur.", "md_qai_2scripts_2config_2.html#autotoc_md22", null ],
      [ "Intervalle, en secondes, entre deux publications du status MQTT du boîtier.", "md_qai_2scripts_2config_2.html#autotoc_md23", null ],
      [ "Intervalle, en secondes, entre deux sauvegardes automatiques de la baseline SGP30.", "md_qai_2scripts_2config_2.html#autotoc_md24", null ],
      [ "=============================================================================", "md_qai_2scripts_2config_2.html#autotoc_md25", null ],
      [ "Étalonnage du capteur SGP30", "md_qai_2scripts_2config_2.html#autotoc_md26", null ],
      [ "=============================================================================", "md_qai_2scripts_2config_2.html#autotoc_md27", null ],
      [ "Durée par défaut, en secondes, d'un étalonnage complet du capteur.", "md_qai_2scripts_2config_2.html#autotoc_md28", null ],
      [ "Intervalle, en secondes, entre deux lectures pendant l'étalonnage.", "md_qai_2scripts_2config_2.html#autotoc_md29", null ],
      [ "Intervalle, en secondes, entre deux sauvegardes de baseline pendant l'étalonnage.", "md_qai_2scripts_2config_2.html#autotoc_md30", null ],
      [ "Durée minimale autorisée, en secondes, pour un étalonnage demandé par MQTT.", "md_qai_2scripts_2config_2.html#autotoc_md31", null ],
      [ "Durée maximale autorisée, en secondes, pour un étalonnage demandé par MQTT.", "md_qai_2scripts_2config_2.html#autotoc_md32", null ],
      [ "=============================================================================", "md_qai_2scripts_2config_2.html#autotoc_md33", null ],
      [ "Bornes de configuration des campagnes", "md_qai_2scripts_2config_2.html#autotoc_md34", null ],
      [ "=============================================================================", "md_qai_2scripts_2config_2.html#autotoc_md35", null ],
      [ "Fréquence minimale autorisée, en secondes, pour l'échantillonnage des mesures.", "md_qai_2scripts_2config_2.html#autotoc_md36", null ],
      [ "Fréquence maximale autorisée, en secondes, pour l'échantillonnage des mesures.", "md_qai_2scripts_2config_2.html#autotoc_md37", null ],
      [ "Seuil CO2 minimal autorisé, en ppm, pour une campagne de mesure.", "md_qai_2scripts_2config_2.html#autotoc_md38", null ],
      [ "Seuil CO2 maximal autorisé, en ppm, pour une campagne de mesure.", "md_qai_2scripts_2config_2.html#autotoc_md39", null ]
    ] ],
    [ "tests", "md_qai_2scripts_2testsunitaires_2tests.html", null ],
    [ "=============================================================================", "md_qaimonitor_2scripts_2config_2.html", [
      [ "CONFIGURATION MQTT", "md_qaimonitor_2scripts_2config_2.html#autotoc_md41", null ],
      [ "=============================================================================", "md_qaimonitor_2scripts_2config_2.html#autotoc_md42", null ],
      [ "Adresse DNS ou IP du broker Mosquitto utilisé par les services serveur.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md43", null ],
      [ "Port MQTT sécurisé TLS.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md44", null ],
      [ "Compte MQTT utilisé par les services Python du serveur QAI Monitor.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md45", null ],
      [ "Mot de passe du compte MQTT.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md46", null ],
      [ "À remplacer si le fichier a été partagé ou exposé.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md47", null ],
      [ "Certificat CA ou certificat serveur utilisé pour vérifier le broker MQTT TLS.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md48", null ],
      [ "Durée maximale sans échange MQTT avant envoi d'un keepalive.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md49", null ],
      [ "Délai minimal avant tentative de reconnexion MQTT.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md50", null ],
      [ "Délai maximal entre deux tentatives de reconnexion MQTT.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md51", null ],
      [ "Niveau QoS utilisé pour les abonnements et publications MQTT.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md52", null ],
      [ "0 = au plus une fois, 1 = au moins une fois, 2 = exactement une fois.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md53", null ],
      [ "Temps maximal d'attente de confirmation d'une publication MQTT.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md54", null ],
      [ "=============================================================================", "md_qaimonitor_2scripts_2config_2.html#autotoc_md55", null ],
      [ "TOPICS MQTT", "md_qaimonitor_2scripts_2config_2.html#autotoc_md56", null ],
      [ "=============================================================================", "md_qaimonitor_2scripts_2config_2.html#autotoc_md57", null ],
      [ "Topic unique sur lequel les boîtiers annoncent leur présence.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md58", null ],
      [ "Topic de réception des statuts boîtiers.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md59", null ],
      [ "Le + représente la MAC du boîtier au format AA-BB-CC-DD-EE-FF.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md60", null ],
      [ "Topic de réception des mesures QAI.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md61", null ],
      [ "Le + représente la MAC du boîtier au format AA-BB-CC-DD-EE-FF.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md62", null ],
      [ "Template du topic de commande envoyé vers un boîtier.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md63", null ],
      [ "{mac} est remplacé par la MAC au format AA-BB-CC-DD-EE-FF.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md64", null ],
      [ "Template du topic de configuration envoyé vers un boîtier.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md65", null ],
      [ "{mac} est remplacé par la MAC au format AA-BB-CC-DD-EE-FF.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md66", null ],
      [ "=============================================================================", "md_qaimonitor_2scripts_2config_2.html#autotoc_md67", null ],
      [ "IDENTIFIANTS MQTT DES SERVICES", "md_qaimonitor_2scripts_2config_2.html#autotoc_md68", null ],
      [ "=============================================================================", "md_qaimonitor_2scripts_2config_2.html#autotoc_md69", null ],
      [ "Client ID du service de réception des annonces.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md70", null ],
      [ "Client ID du service de réception des statuts.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md71", null ],
      [ "Client ID du service de réception des mesures.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md72", null ],
      [ "Client ID du service de surveillance et relance automatique.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md73", null ],
      [ "=============================================================================", "md_qaimonitor_2scripts_2config_2.html#autotoc_md74", null ],
      [ "CONFIGURATION MARIADB / MYSQL", "md_qaimonitor_2scripts_2config_2.html#autotoc_md75", null ],
      [ "=============================================================================", "md_qaimonitor_2scripts_2config_2.html#autotoc_md76", null ],
      [ "Adresse du serveur MariaDB.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md77", null ],
      [ "Port TCP MariaDB.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md78", null ],
      [ "Nom de la base de données du projet QAI.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md79", null ],
      [ "Compte applicatif utilisé par les scripts Python.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md80", null ],
      [ "Mot de passe du compte applicatif MariaDB.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md81", null ],
      [ "À remplacer si le fichier a été partagé ou exposé.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md82", null ],
      [ "=============================================================================", "md_qaimonitor_2scripts_2config_2.html#autotoc_md83", null ],
      [ "VALIDATION DES PAYLOADS MQTT", "md_qaimonitor_2scripts_2config_2.html#autotoc_md84", null ],
      [ "=============================================================================", "md_qaimonitor_2scripts_2config_2.html#autotoc_md85", null ],
      [ "Taille maximale d'un payload d'annonce reçu depuis un boîtier.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md86", null ],
      [ "Taille maximale d'un payload de mesure reçu depuis un boîtier.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md87", null ],
      [ "Taille maximale d'un payload de statut reçu depuis un boîtier.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md88", null ],
      [ "Taille maximale d'un payload publié par le serveur vers un boîtier.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md89", null ],
      [ "=============================================================================", "md_qaimonitor_2scripts_2config_2.html#autotoc_md90", null ],
      [ "BORNES DES VALEURS QAI", "md_qaimonitor_2scripts_2config_2.html#autotoc_md91", null ],
      [ "=============================================================================", "md_qaimonitor_2scripts_2config_2.html#autotoc_md92", null ],
      [ "Valeur minimale acceptée pour une mesure ou un seuil CO2, en ppm.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md93", null ],
      [ "Valeur maximale acceptée pour une mesure ou un seuil CO2, en ppm.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md94", null ],
      [ "Valeur minimale acceptée pour une mesure TVOC, en ppb.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md95", null ],
      [ "Valeur maximale acceptée pour une mesure TVOC, en ppb.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md96", null ],
      [ "Fréquence minimale d'échantillonnage autorisée pour une campagne, en secondes.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md97", null ],
      [ "Fréquence maximale d'échantillonnage autorisée pour une campagne, en secondes.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md98", null ],
      [ "=============================================================================", "md_qaimonitor_2scripts_2config_2.html#autotoc_md99", null ],
      [ "SURVEILLANCE AUTOMATIQUE DES MESURES", "md_qaimonitor_2scripts_2config_2.html#autotoc_md100", null ],
      [ "=============================================================================", "md_qaimonitor_2scripts_2config_2.html#autotoc_md101", null ],
      [ "Multiplicateur appliqué à la fréquence d'échantillonnage pour calculer", "md_qaimonitor_2scripts_2config_2.html#autotoc_md102", null ],
      [ "le délai maximal sans mesure avant relance.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md103", null ],
      [ "Exemple : fréquence 10 s et multiplicateur 3 =&gt; relance après 30 s sans mesure.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md104", null ],
      [ "Intervalle entre deux cycles de surveillance automatique, en secondes.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md105", null ],
      [ "Identifiant du technicien système utilisé dans journal_technicien.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md106", null ],
      [ "Délai réel entre l'envoi d'une configuration et l'envoi de START, en secondes.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md107", null ],
      [ "Valeur par défaut utilisée si le délai précédent n'est pas défini.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md108", null ],
      [ "Valeur maximale autorisée pour le délai entre CONFIG et START.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md109", null ],
      [ "Délai minimal entre deux relances automatiques d'un même boîtier.", "md_qaimonitor_2scripts_2config_2.html#autotoc_md110", null ]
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
"index.html#autotoc_md160",
"namespacereception__mesures.html#a544661319453d14c25dc7882dc8e3182",
"namespacetest__etalonnage__service__materiel.html#aa1bcc51dc0968154fe0d183100c559ac"
];

const SYNCONMSG = 'cliquez pour désactiver la synchronisation du panel';
const SYNCOFFMSG = 'cliquez pour activer la synchronisation du panel';
const LISTOFALLMEMBERS = 'Liste de tous les membres';