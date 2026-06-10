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
  [ "My Project", "index.html", [
    [ "e6mqa", "md__r_e_a_d_m_e.html", [
      [ "Système de mesure de la qualité de l’air intérieur (QAI)", "md__r_e_a_d_m_e.html#autotoc_md1", null ],
      [ "Présentation du projet", "md__r_e_a_d_m_e.html#autotoc_md3", null ],
      [ "Documentation technique", "md__r_e_a_d_m_e.html#autotoc_md5", null ],
      [ "Fonctionnalités principales", "md__r_e_a_d_m_e.html#autotoc_md6", [
        [ "Boîtier de mesure Raspberry Pi", "md__r_e_a_d_m_e.html#autotoc_md7", null ],
        [ "Serveur de supervision", "md__r_e_a_d_m_e.html#autotoc_md8", null ]
      ] ],
      [ "Architecture du projet", "md__r_e_a_d_m_e.html#autotoc_md10", null ],
      [ "Technologies utilisées", "md__r_e_a_d_m_e.html#autotoc_md12", [
        [ "Matériel", "md__r_e_a_d_m_e.html#autotoc_md13", null ],
        [ "Logiciels", "md__r_e_a_d_m_e.html#autotoc_md14", null ]
      ] ],
      [ "Structure du projet", "md__r_e_a_d_m_e.html#autotoc_md16", null ],
      [ "Topics MQTT utilisés", "md__r_e_a_d_m_e.html#autotoc_md18", [
        [ "Annonce des boîtiers", "md__r_e_a_d_m_e.html#autotoc_md19", null ],
        [ "Statut des boîtiers", "md__r_e_a_d_m_e.html#autotoc_md20", null ],
        [ "Configuration des boîtiers", "md__r_e_a_d_m_e.html#autotoc_md21", null ],
        [ "Commandes envoyées aux boîtiers", "md__r_e_a_d_m_e.html#autotoc_md22", null ],
        [ "Publication des mesures", "md__r_e_a_d_m_e.html#autotoc_md23", null ]
      ] ],
      [ "Base de données", "md__r_e_a_d_m_e.html#autotoc_md25", [
        [ "Tables principales", "md__r_e_a_d_m_e.html#autotoc_md26", null ]
      ] ],
      [ "Installation du projet", "md__r_e_a_d_m_e.html#autotoc_md28", [
        [ "Clonage du dépôt", "md__r_e_a_d_m_e.html#autotoc_md29", null ]
      ] ],
      [ "Installation des dépendances Python", "md__r_e_a_d_m_e.html#autotoc_md31", [
        [ "Création d’un environnement virtuel", "md__r_e_a_d_m_e.html#autotoc_md32", null ],
        [ "Activation", "md__r_e_a_d_m_e.html#autotoc_md33", null ],
        [ "Installation des dépendances", "md__r_e_a_d_m_e.html#autotoc_md34", null ]
      ] ],
      [ "Services systemd", "md__r_e_a_d_m_e.html#autotoc_md36", [
        [ "Services du Raspberry Pi", "md__r_e_a_d_m_e.html#autotoc_md37", null ],
        [ "Commandes utiles", "md__r_e_a_d_m_e.html#autotoc_md38", [
          [ "Démarrer le service", "md__r_e_a_d_m_e.html#autotoc_md39", null ],
          [ "Vérifier le statut", "md__r_e_a_d_m_e.html#autotoc_md40", null ],
          [ "Lire les logs", "md__r_e_a_d_m_e.html#autotoc_md41", null ]
        ] ],
        [ "Services du serveur de monitoring", "md__r_e_a_d_m_e.html#autotoc_md43", null ],
        [ "Commandes utiles", "md__r_e_a_d_m_e.html#autotoc_md44", [
          [ "Vérifier un service", "md__r_e_a_d_m_e.html#autotoc_md45", null ],
          [ "Lire les logs", "md__r_e_a_d_m_e.html#autotoc_md46", null ],
          [ "Redémarrer un service", "md__r_e_a_d_m_e.html#autotoc_md47", null ]
        ] ]
      ] ],
      [ "Tests MQTT", "md__r_e_a_d_m_e.html#autotoc_md49", [
        [ "Écoute des mesures", "md__r_e_a_d_m_e.html#autotoc_md50", null ],
        [ "Écoute des annonces", "md__r_e_a_d_m_e.html#autotoc_md51", null ],
        [ "Écoute des statuts", "md__r_e_a_d_m_e.html#autotoc_md52", null ],
        [ "Envoi d’une commande START", "md__r_e_a_d_m_e.html#autotoc_md53", null ],
        [ "Envoi d’une commande STOP", "md__r_e_a_d_m_e.html#autotoc_md54", null ]
      ] ],
      [ "Sécurité", "md__r_e_a_d_m_e.html#autotoc_md56", null ],
      [ "Documentation technique", "md__r_e_a_d_m_e.html#autotoc_md58", [
        [ "Documentation Doxygen", "md__r_e_a_d_m_e.html#autotoc_md59", null ],
        [ "Guides de maintenance", "md__r_e_a_d_m_e.html#autotoc_md60", null ],
        [ "Documentation utilisateur", "md__r_e_a_d_m_e.html#autotoc_md61", null ],
        [ "Documentation SysML", "md__r_e_a_d_m_e.html#autotoc_md62", null ]
      ] ],
      [ "Auteur", "md__r_e_a_d_m_e.html#autotoc_md64", null ],
      [ "Licence", "md__r_e_a_d_m_e.html#autotoc_md66", null ]
    ] ]
  ] ]
];

var NAVTREEINDEX =
[
"index.html"
];

const SYNCONMSG = 'click to disable panel synchronization';
const SYNCOFFMSG = 'click to enable panel synchronization';
const LISTOFALLMEMBERS = 'List of all members';