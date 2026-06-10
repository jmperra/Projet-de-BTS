# Fiche configuration du service `qai-hostname.service`

## 1. Présentation

Le service `qai-hostname.service` est un service système personnalisé développé pour le projet QAI.

Son objectif est d'attribuer automatiquement un nom d'hôte unique à chaque boîtier lors du démarrage en utilisant l'adresse MAC de l'interface Wi-Fi.

Cette approche permet :

* d'identifier facilement chaque boîtier sur le réseau ;
* d'éviter les conflits de noms d'hôtes ;
* de simplifier les opérations de supervision et de maintenance ;
* d'assurer une cohérence entre le nom du système et son adresse matérielle.

---

## 2. Architecture du service

### Fichier de service systemd

```text
/etc/systemd/system/qai-hostname.service
```

### Script exécuté

```text
/usr/local/sbin/qai_hostname_wifi.sh
```

---

## 3. Fonctionnement

Au démarrage du système :

1. Le service est exécuté avant l'initialisation complète du réseau.
2. Le script récupère l'adresse MAC de l'interface Wi-Fi `wlan0`.
3. Les séparateurs (`:`) sont supprimés.
4. Les six derniers caractères de l'adresse MAC sont extraits.
5. Le nom d'hôte est construit sous la forme :

```text
qai-XXXXXX
```

Exemple :

```text
MAC Wi-Fi : dc:a6:32:dd:16:44
Hostname : qai-dd1644
```

6. Le script met à jour :

   * `/etc/hostname`
   * le hostname système via `hostnamectl`
   * `/etc/hosts`

7. Une entrée est ajoutée dans les journaux système.

---

## 4. Configuration du service

### Contenu du fichier systemd

```ini
[Unit]
Description=Configuration automatique du hostname QAI avec MAC Wi-Fi
After=local-fs.target
Before=network-pre.target
Wants=network-pre.target

[Service]
Type=oneshot
ExecStart=/usr/local/sbin/qai_hostname_wifi.sh
RemainAfterExit=yes

[Install]
WantedBy=multi-user.target
```

### Explications

| Directive       | Rôle                                                |
| --------------- | --------------------------------------------------- |
| Description     | Description du service                              |
| After           | Exécution après le montage des systèmes de fichiers |
| Before          | Exécution avant l'initialisation réseau             |
| Type=oneshot    | Exécution unique puis arrêt                         |
| ExecStart       | Script lancé par systemd                            |
| RemainAfterExit | Conserve l'état « actif » après exécution           |
| WantedBy        | Activation au démarrage du système                  |

---

## 5. Script de génération du hostname

Le script utilise l'interface :

```bash
wlan0
```

Le domaine local utilisé est :

```bash
local
```

Le nom complet (FQDN) est généré sous la forme :

```text
qai-dd1644.local
```

---

## 6. Fichiers modifiés

### Hostname système

```text
/etc/hostname
```

Exemple :

```text
qai-dd1644
```

### Fichier hosts

```text
/etc/hosts
```

Exemple :

```text
127.0.0.1 localhost
127.0.1.1 qai-dd1644.local qai-dd1644

::1 localhost ip6-localhost ip6-loopback
ff02::1 ip6-allnodes
ff02::2 ip6-allrouters
```

### Sauvegarde automatique

Avant toute modification :

```text
/etc/hosts.qai.bak
```

---

## 7. Journalisation

Les événements sont enregistrés dans le journal système grâce à la commande :

```bash
logger
```

Exemple :

```text
QAI hostname: hostname défini sur qai-dd1644, FQDN qai-dd1644.local
```

Consultation :

```bash
journalctl | grep "QAI hostname"
```

---

## 8. Vérification du fonctionnement

### Vérifier l'état du service

```bash
systemctl status qai-hostname.service
```

### Vérifier le hostname actif

```bash
hostname
```

Résultat attendu :

```text
qai-dd1644
```

### Vérifier le FQDN

```bash
hostname -f
```

Résultat attendu :

```text
qai-dd1644.local
```

### Vérifier les journaux

```bash
journalctl -u qai-hostname.service
```

---

## 9. Administration

### Redémarrer le service

```bash
systemctl restart qai-hostname.service
```

### Réactiver après modification

```bash
systemctl daemon-reload
systemctl restart qai-hostname.service
```

### Vérifier l'activation au démarrage

```bash
systemctl is-enabled qai-hostname.service
```

Résultat attendu :

```text
enabled
```

---

## 10. Sécurité et robustesse

Le script vérifie l'existence de l'interface Wi-Fi avant toute modification :

```bash
if [ ! -f "/sys/class/net/wlan0/address" ]
```

Si l'interface est absente :

* aucune modification n'est réalisée ;
* une entrée d'erreur est enregistrée dans les journaux ;
* le script se termine avec un code d'erreur.

Cette vérification évite toute configuration incorrecte du hostname en cas de panne ou d'absence de l'interface réseau.

---

## 11. Intérêt dans le projet QAI

L'utilisation d'un hostname dérivé de l'adresse MAC permet :

* l'identification unique de chaque boîtier ;
* une supervision simplifiée dans Zabbix ;
* un inventaire cohérent dans GLPI ;
* une administration facilitée via SSH ;
* une correspondance directe entre le matériel physique et les équipements visibles sur le réseau.
