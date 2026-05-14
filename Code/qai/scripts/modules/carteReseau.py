#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
@file carteReseau.py
@brief Gestion simple de la carte réseau du boîtier QAI.

@details
Cette classe permet de :
- détecter une interface Wi-Fi présente ;
- conserver la MAC Wi-Fi comme identifiant stable du capteur ;
- détecter si le boîtier possède au moins une adresse IP ;
- récupérer l'adresse IP active ;
- récupérer la qualité du signal Wi-Fi si le Wi-Fi est connecté.

Le projet QAI repose sur l'adresse MAC Wi-Fi comme identifiant stable du boîtier.
L'absence d'interface Wi-Fi est donc considérée comme une erreur critique.
"""

import re
import subprocess


class CarteReseau:
    """
    @class CarteReseau
    @brief Représente la connectivité réseau du boîtier QAI.
    """

    def __init__(self):
        """
        @brief Constructeur de la classe CarteReseau.

        @raise RuntimeError Si aucune interface Wi-Fi ou aucune MAC Wi-Fi valide
        n'est détectée.
        """

        self.interface = ""
        self.interface_wifi = ""
        self.ip = ""
        self.mac = ""
        self.qaiID = ""
        self.wifi = False
        self.qualiteSignal = 0

        self.rafraichir()
        self.verifier_wifi_obligatoire()

    def rafraichir(self) -> None:
        """
        @brief Met à jour les informations réseau.

        @details
        La méthode détecte l'interface Wi-Fi, récupère sa MAC, détecte
        l'interface possédant une adresse IPv4 et calcule la qualité du signal
        Wi-Fi lorsque l'information est disponible.
        """

        self.interface_wifi = self.__detecter_interface_wifi()
        self.wifi = self.interface_wifi != ""

        if self.wifi:
            self.mac = self.__recuperer_mac(self.interface_wifi)
        else:
            self.mac = ""

        self.interface = self.__detecter_interface_active()
        self.ip = self.__recuperer_ip(self.interface)
        self.qualiteSignal = self.__recuperer_qualite_signal_wifi()

    def verifier_wifi_obligatoire(self) -> None:
        """
        @brief Vérifie que l'interface Wi-Fi obligatoire est disponible.

        @details
        Le boîtier QAI utilise l'adresse MAC Wi-Fi pour l'appairage, les topics
        MQTT et l'identification en base. Le programme ne doit donc pas continuer
        avec une MAC vide.

        @raise RuntimeError Si aucune interface Wi-Fi ou aucune MAC Wi-Fi valide
        n'est détectée.
        """

        if not self.interface_wifi:
            raise RuntimeError("Aucune interface Wi-Fi détectée : démarrage du boîtier QAI impossible.")

        if not self.mac:
            raise RuntimeError(f"Adresse MAC introuvable pour l'interface Wi-Fi {self.interface_wifi}.")

    def getMac(self) -> str:
        """
        @brief Retourne l'adresse MAC identifiant le boîtier.
        @return Adresse MAC de l'interface Wi-Fi.
        """

        return self.mac

    def getIP(self) -> str:
        """
        @brief Retourne l'adresse IP active.
        @return Adresse IP IPv4 de l'interface active.
        """

        return self.ip

    def getInterface(self) -> str:
        """
        @brief Retourne l'interface actuellement utilisée pour l'adresse IP.
        @return Nom de l'interface active.
        """

        return self.interface

    def getInterfaceWifi(self) -> str:
        """
        @brief Retourne le nom de l'interface Wi-Fi détectée.
        @return Nom de l'interface Wi-Fi.
        """

        return self.interface_wifi

    def estConnecte(self) -> bool:
        """
        @brief Indique si le boîtier possède au moins une adresse IP.
        @return True si une adresse IP est présente, False sinon.
        """

        return self.ip != ""

    def estWifi(self) -> bool:
        """
        @brief Indique si une interface Wi-Fi est présente.
        @return True si une interface Wi-Fi existe.
        """

        return self.wifi

    def qualiteSignalWifi(self) -> int:
        """
        @brief Retourne la qualité du signal Wi-Fi.
        @return Qualité du signal Wi-Fi entre 0 et 100.
        """

        return self.qualiteSignal

    def __executer_commande(self, commande: list) -> str:
        """
        @brief Exécute une commande système.

        @param commande Commande à exécuter sous forme de liste.
        @return Sortie standard de la commande, ou chaîne vide en cas d'erreur.
        """

        try:
            resultat = subprocess.run(commande, capture_output=True, text=True, check=False)
            return resultat.stdout.strip()
        except Exception:
            return ""

    def __detecter_interface_wifi(self) -> str:
        """
        @brief Détecte la première interface Wi-Fi présente.

        @return Nom de l'interface Wi-Fi détectée, ou chaîne vide.
        """

        sortie = self.__executer_commande(["iw", "dev"])

        for ligne in sortie.splitlines():
            ligne = ligne.strip()

            if ligne.startswith("Interface "):
                return ligne.replace("Interface ", "").strip()

        return ""

    def __detecter_interface_active(self) -> str:
        """
        @brief Détecte l'interface réseau active possédant une adresse IP.

        @return Nom de l'interface réseau active.
        """

        sortie = self.__executer_commande(["ip", "-o", "-4", "addr", "show"])
        interfaces_avec_ip = []

        for ligne in sortie.splitlines():
            elements = ligne.split()

            if len(elements) >= 4:
                interface = elements[1]

                if interface != "lo":
                    interfaces_avec_ip.append(interface)

        if self.interface_wifi in interfaces_avec_ip:
            return self.interface_wifi

        if interfaces_avec_ip:
            return interfaces_avec_ip[0]

        return ""

    def __recuperer_ip(self, interface: str) -> str:
        """
        @brief Récupère l'adresse IPv4 de l'interface.

        @param interface Nom de l'interface réseau.
        @return Adresse IPv4 sans le masque CIDR.
        """

        if interface == "":
            return ""

        sortie = self.__executer_commande(["ip", "-o", "-4", "addr", "show", "dev", interface])
        recherche = re.search(r"inet\s+(\d+\.\d+\.\d+\.\d+)", sortie)

        if recherche:
            return recherche.group(1)

        return ""

    def __recuperer_mac(self, interface: str) -> str:
        """
        @brief Récupère l'adresse MAC de l'interface.

        @param interface Nom de l'interface réseau.
        @return Adresse MAC de l'interface.
        """

        if interface == "":
            return ""

        sortie = self.__executer_commande(["cat", f"/sys/class/net/{interface}/address"])
        mac = sortie.lower().strip()

        if re.match(r"^[0-9a-f]{2}(:[0-9a-f]{2}){5}$", mac):
            return mac

        return ""

    def __recuperer_qualite_signal_wifi(self) -> int:
        """
        @brief Récupère la qualité du signal Wi-Fi.

        @return Qualité approximative du signal entre 0 et 100.
        """

        if not self.wifi or self.interface_wifi == "":
            return 0

        sortie = self.__executer_commande(["iw", "dev", self.interface_wifi, "link"])
        recherche = re.search(r"signal:\s*(-?\d+)\s*dBm", sortie)

        if not recherche:
            return 0

        signal_dbm = int(recherche.group(1))
        qualite = int(2 * (signal_dbm + 100))

        if qualite < 0:
            return 0

        if qualite > 100:
            return 100

        return qualite