# Configuration et vérification MQTT du boîtier QAI

## Objectif

Cette procédure décrit l'installation, la configuration et la vérification du client MQTT utilisé par le boîtier QAI pour communiquer avec le serveur de supervision **vmmonitoring**.

Le boîtier utilise :

* MQTT sur TLS (port 8883)
* Authentification par identifiant et mot de passe
* Vérification du certificat du serveur MQTT

Serveur MQTT :

```text
vmmonitoring.eryann.lan
```

Port :

```text
8883
```

Utilisateur MQTT :

```text
boitier_qai
```

---

# Installation des outils MQTT

## Mise à jour du système

```bash
sudo apt update
sudo apt upgrade -y
```

## Installation des clients MQTT

```bash
sudo apt install mosquitto-clients -y
```

Vérification :

```bash
mosquitto_pub --help
mosquitto_sub --help
```

---

# Installation du certificat TLS

## Création du répertoire

```bash
sudo mkdir -p /etc/mosquitto/certs
```

## Copie du certificat depuis vmmonitoring

Depuis le serveur (attention à la configuration de SSH qui a pu être vérouillée) :

```bash
scp /etc/mosquitto/certs/server.crt adminmonitor@IP_BOITIER:/tmp/
```

Sur le Raspberry :

```bash
sudo cp /tmp/server.crt /etc/mosquitto/certs/server.crt
sudo chmod 660 /etc/mosquitto/certs/server.crt
```

---

# Configuration MQTT

Le fichier de configuration est situé dans :

```text
/opt/qai/scripts/config/.env
```

Vérification :

```bash
cat /opt/qai/scripts/config/.env
```

Configuration attendue :

```env
MQTT_BROKER=vmmonitoring.eryann.lan
MQTT_PORT=8883
MQTT_USER=boitier_qai
MQTT_PASSWORD=xxxxxxxx
MQTT_CERT=/etc/mosquitto/certs/server.crt

MQTT_KEEPALIVE=60
MQTT_RECONNECT_MIN_DELAY=5
MQTT_RECONNECT_MAX_DELAY=60
MQTT_QOS=1
MQTT_PUBLISH_TIMEOUT=5

MQTT_TOPIC_ANNONCE=qai/boitiers/annonce
```

---

# Vérification du certificat

## Présence du certificat

```bash
ls -l /etc/mosquitto/certs/server.crt
```

Résultat attendu :

```text
-rw-rw---- adminmonitor adminmonitor server.crt
```

## Vérification du certificat

```bash
openssl x509 -in /etc/mosquitto/certs/server.crt -text -noout
```

## Vérification de la date d'expiration

```bash
openssl x509 -enddate -noout -in /etc/mosquitto/certs/server.crt
```

Résultat attendu :

```text
notAfter=May 6 09:19:09 2036 GMT
```

---

# Vérification réseau

## Résolution DNS

```bash
getent hosts vmmonitoring.eryann.lan
```

Résultat attendu :

```text
192.168.71.10 vmmonitoring.eryann.lan
```

## Test de connectivité

```bash
ping -c 4 vmmonitoring.eryann.lan
```

## Vérification du port MQTT

```bash
nc -vz vmmonitoring.eryann.lan 8883
```

Résultat attendu :

```text
Connection to vmmonitoring.eryann.lan 8883 port [tcp/*] succeeded!
```

---

# Vérification TLS

```bash
openssl s_client \
-connect vmmonitoring.eryann.lan:8883 \
-CAfile /etc/mosquitto/certs/server.crt
```

Résultat attendu :

```text
Verification: OK
Verify return code: 0 (ok)
```

Le certificat présenté par le broker est alors reconnu comme valide.

---

# Vérification MQTT

## Publication d'un message de test

```bash
mosquitto_pub \
-h vmmonitoring.eryann.lan \
-p 8883 \
-u boitier_qai \
-P 'MOT_DE_PASSE' \
--cafile /etc/mosquitto/certs/server.crt \
-t qai/boitiers/annonce \
-m '{"test":"ok"}' \
-d
```

Résultat attendu :

```text
Client xxxx sending CONNECT
Client xxxx received CONNACK (0)
Client xxxx sending PUBLISH
```

---

## Vérification depuis le serveur

Sur vmmonitoring :

```bash
mosquitto_sub \
-h localhost \
-p 8883 \
-u serveur_qai \
-P 'MOT_DE_PASSE' \
--cafile /etc/mosquitto/certs/server.crt \
-t '#'
```

Le message de test doit apparaître.

---

# Topics MQTT utilisés

| Topic                       | Direction         | Description                   |
| --------------------------- | ----------------- | ----------------------------- |
| `qai/boitiers/annonce`      | Boîtier → Serveur | Annonce du boîtier            |
| `qai/boitiers/<mac>/status` | Boîtier → Serveur | État du boîtier               |
| `qai/mesures/<mac>`         | Boîtier → Serveur | Mesures de qualité d'air      |
| `qai/boitiers/<mac>/config` | Serveur → Boîtier | Configuration du boîtier      |
| `qai/boitiers/<mac>/cmd`    | Serveur → Boîtier | Commandes envoyées au boîtier |

---

# Vérification des paquets installés

```bash
dpkg -l | grep mosquitto
```

Résultat attendu :

```text
libmosquitto1
mosquitto-clients
```

La présence du paquet `mosquitto` n'est pas nécessaire au fonctionnement du boîtier car celui-ci agit uniquement comme client MQTT.

---

# Vérification du service QAI

Contrôle du service :

```bash
sudo systemctl status qai
```

Suivi des journaux :

```bash
sudo journalctl -u qai -f
```

Au démarrage du service, les publications suivantes doivent être observées sur le broker :

```text
qai/boitiers/annonce
qai/boitiers/<mac>/status
qai/mesures/<mac>
```

---

# Fichiers importants

| Fichier                                                                                                      | Rôle                      |
| ------------------------------------------------------------------------------------------------------------ | ------------------------- |
| `/opt/qai/scripts/config/.env`                                                                               | Configuration MQTT        |
| `/etc/mosquitto/certs/server.crt`                                                                            | Certificat TLS du serveur |
| `/opt/qai/scripts/main.py`                                                                                   | Programme principal       |
| `/opt/qai/scripts/modules/`                                                                                  | Modules du projet         |
| `/var/log/syslog`                                                                                            | Journaux système          |
|                                                                                                              |                           |
| Cette procédure permet de valider la configuration réseau, TLS et MQTT du boîtier QAI avant son déploiement. |                           |
