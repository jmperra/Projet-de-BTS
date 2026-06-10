# Serveur opti2

## Présentation

Le serveur **opti2** est le point central de l'infrastructure réseau locale du projet **QAI (Qualité de l'Air Intérieur)**.

Il assure simultanément plusieurs fonctions critiques :

* hyperviseur Proxmox VE ;
* routeur inter-réseaux ;
* passerelle Internet ;
* pare-feu principal ;
* serveur DHCP ;
* relais DNS ;
* point d'accès Wi-Fi ;
* traduction d'adresses (NAT) ;
* accès au site distant hébergeant vmHome.

L'ensemble des réseaux du projet transitent par opti2, qui applique les règles de sécurité et de segmentation nécessaires au fonctionnement de l'infrastructure.

---

## Documentation disponible

### Déploiement et reconstruction

| Documentation                                                                | Description                                                                                        |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| [_opti2_reseau_routage_et_filtrage.md](_opti2_reseau_routage_et_filtrage.md) | Procédure complète permettant de reconstruire le serveur opti2 après réinstallation de Proxmox VE. |

---

### Configuration des services

| Documentation                                                                        | Description                                                                                                        |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| [_opti2_fichiers_configuration_reseaux.md](_opti2_fichiers_configuration_reseaux.md) | Référence complète des fichiers de configuration réseau, Wi-Fi, DHCP, DNS, routage et filtrage utilisés sur opti2. |

---

## Rôle dans l'architecture

Le serveur opti2 assure la séparation des différents réseaux du projet.

### Réseaux gérés

| Réseau         | Adresse          | Fonction                                   |
| -------------- | ---------------- | ------------------------------------------ |
| Infrastructure | 192.168.40.0/24  | Hyperviseur Proxmox et machines virtuelles |
| IoT            | 192.168.70.0/24  | Boîtiers Raspberry Pi QAI                  |
| Monitoring     | 192.168.71.0/24  | Serveur vmMonitoring                       |
| Administration | 192.168.72.0/30  | Accès technicien                           |
| Public         | 192.168.73.0/24  | Consultation utilisateur                   |
| Site distant   | 192.168.20.22/32 | Serveur vmHome                             |

---

## Services hébergés

### Réseau

* Routage IPv4
* Routage inter-réseaux
* Routes statiques
* NAT

### Sécurité

* nftables
* Filtrage réseau
* Isolation des segments
* Contrôle des flux inter-zones

### Infrastructure

* DHCP
* DNS
* Passerelle Internet

### Wi-Fi

* SSID IoT
* SSID Administration
* SSID Public

---

## Fichiers de configuration principaux

| Fichier                                       | Fonction                           |
| --------------------------------------------- | ---------------------------------- |
| `/etc/network/interfaces`                     | Configuration réseau et routage    |
| `/etc/nftables.conf`                          | Pare-feu et NAT                    |
| `/etc/dnsmasq.conf`                           | DHCP et DNS                        |
| `/etc/hostapd/hostapd-iot.conf`               | Réseau Wi-Fi IoT et administration |
| `/etc/hostapd/hostapd-clients.conf`           | Réseau Wi-Fi public                |
| `/etc/systemd/system/hostapd-iot.service`     | Service Wi-Fi IoT                  |
| `/etc/systemd/system/hostapd-clients.service` | Service Wi-Fi public               |
| `/etc/sysctl.d/99-qai-routing.conf`           | Activation du routage IPv4         |

---

## Fonctionnement général

Le serveur applique une politique de sécurité restrictive :

```text
INPUT   : DROP
FORWARD : DROP
```

Tous les flux sont interdits par défaut.

Les communications nécessaires au fonctionnement du projet sont explicitement autorisées dans la configuration nftables.

Cette approche permet :

* l'isolation du réseau public ;
* la protection des équipements IoT ;
* la sécurisation des accès d'administration ;
* la limitation des mouvements latéraux ;
* le contrôle des flux entre les différents segments réseau.

---

## Architecture Wi-Fi

Trois réseaux sans fil distincts sont déployés :

| SSID             | Utilisation              |
| ---------------- | ------------------------ |
| mesureQAI        | Boîtiers de mesure QAI   |
| mesureQAIAdmin   | Administration technique |
| mesureQAIClients | Consultation publique    |

Les réseaux sont isolés afin d'appliquer des politiques de sécurité adaptées aux différents utilisateurs.

---

## Objectifs de sécurité

Les configurations décrites dans ce dossier permettent :

* la segmentation du réseau ;
* le contrôle des flux ;
* l'accès Internet sécurisé ;
* la protection de l'infrastructure Proxmox ;
* la sécurisation des boîtiers QAI ;
* la séparation des usages techniques et publics ;
* la limitation de la surface d'attaque.

---

## Organisation du dossier

```text
opti2/
├── _opti2_reseau_routage_et_filtrage.md
├── _opti2_fichiers_configuration_reseaux.md
└── README.md
```

---

## Remarque

Les mots de passe Wi-Fi, secrets VPN, certificats et autres informations sensibles ne doivent pas être intégrés dans la documentation générée par Doxygen.

Les fichiers de configuration présentés dans les fiches doivent être expurgés de toute donnée confidentielle avant publication.
