"""@package services
@brief Regroupe les services applicatifs du boitier QAI.

Ce paquet contient les modules de haut niveau utilises par le programme
principal du boitier QAI. Les services font le lien entre les composants
materiels, les parametres de configuration, la communication MQTT et la
logique metier du projet.

Modules principaux :
    - configuration : lecture des parametres du boitier depuis le fichier .env ;
    - etat : gestion centralisee de l'etat courant du boitier et des erreurs ;
    - mqtt_service : connexion MQTT, publication et reception des messages ;
    - mesure_service : lecture du capteur, qualification et publication des mesures ;
    - etalonnage_service : gestion de l'etalonnage du capteur SGP30.

Le fichier __init__.py permet a Python de reconnaitre le dossier services
comme un paquet importable. Il ne contient volontairement pas d'import global
afin d'eviter les effets de bord au demarrage, notamment l'initialisation trop
tot du MQTT, du capteur ou des parametres d'environnement.

Exemple :
    from services.configuration import Parametres
    from services.mqtt_service import demarrer_mqtt

@note Les imports doivent rester faits directement depuis les modules concernes.
@warning Ne pas initialiser ici les services materiels ou reseau.
"""
