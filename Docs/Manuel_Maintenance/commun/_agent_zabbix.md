# Installation et configuration de Zabbix Agent 2 sous Debian 13 (Trixie)

## Objectif

Cette procédure permet d'installer et de configurer Zabbix Agent 2 afin qu'un équipement Debian soit supervisé par le serveur Zabbix.

Le serveur Zabbix utilisé est :

```text
192.168.20.22
```

Le boîtier supervisé est :

```text
Hostname : qai-dd1644
```

---

# Installation de l'agent

Mettre à jour les dépôts :

```bash
apt update
```

Installer l'agent :

```bash
apt install -y zabbix-agent2
```

Vérifier l'installation :

```bash
which zabbix_agent2
```

Résultat attendu :

```text
/usr/sbin/zabbix_agent2
```

Afficher la version :

```bash
zabbix_agent2 --version
```

---

# Configuration de l'agent

Éditer le fichier de configuration :

```bash
nano /etc/zabbix/zabbix_agent2.conf
```

Configurer les paramètres suivants :

```ini
Server=192.168.20.22
ServerActive=192.168.20.22
Hostname=xxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

## Description des paramètres

| Paramètre    | Description                                       |
| ------------ | ------------------------------------------------- |
| Server       | Adresse du serveur autorisé à interroger l'agent  |
| ServerActive | Adresse du serveur recevant les métriques actives |
| Hostname     | Nom de l'équipement déclaré dans Zabbix           |

---

# Activation du service

Activer le démarrage automatique :

```bash
systemctl enable zabbix-agent2
```

Démarrer le service :

```bash
systemctl restart zabbix-agent2
```

---

# Vérification du service

Contrôler son état :

```bash
systemctl status zabbix-agent2 --no-pager
```

Résultat attendu :

```text
Active: active (running)
```

Vérifier le démarrage automatique :

```bash
systemctl is-enabled zabbix-agent2
```

Résultat attendu :

```text
enabled
```

Vérifier qu'il est actif :

```bash
systemctl is-active zabbix-agent2
```

Résultat attendu :

```text
active
```

---

# Vérification de la configuration

Afficher les paramètres essentiels :

```bash
grep -E "^(Server|ServerActive|Hostname)" /etc/zabbix/zabbix_agent2.conf
```

Résultat attendu :

```text
Server=192.168.20.22
ServerActive=192.168.20.22
Hostname=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

# Vérification de l'écoute réseau

L'agent doit écouter sur le port TCP 10050.

Contrôle :

```bash
ss -tlnp | grep zabbix
```

Résultat attendu :

```text
LISTEN *:10050
```

Test local :

```bash
nc -zv localhost 10050
```

Résultat attendu :

```text
Connection to localhost 10050 port [tcp/zabbix-agent] succeeded!
```

---

# Configuration du pare-feu

Autoriser uniquement le serveur Zabbix à interroger l'agent :

```bash
ufw allow from 192.168.20.22 to any port 10050 proto tcp
```

Vérification :

```bash
ufw status
```

Résultat attendu :

```text
10050/tcp ALLOW 192.168.20.22
```

---

# Vérification des métriques

Tester les clés principales de l'agent :

Version :

```bash
zabbix_agent2 -t agent.version
```

Nom d'hôte :

```bash
zabbix_agent2 -t system.hostname
```

Temps de fonctionnement :

```bash
zabbix_agent2 -t system.uptime
```

Exemple :

```text
agent.version [s|7.0.22]
system.hostname [s|xxxxxxxxxxxxxxxxxxxx]
system.uptime [s|16331]
```

---

# Vérification des journaux

Afficher les derniers événements :

```bash
journalctl -u zabbix-agent2 -n 50 --no-pager
```

Rechercher les erreurs :

```bash
journalctl -u zabbix-agent2 --since today
```

Le démarrage correct doit afficher :

```text
Starting Zabbix Agent 2
Zabbix Agent2 hostname: [qai-dd1644]
```

---

# Vérification de la communication avec le serveur

Tester l'accès au serveur Zabbix :

```bash
ping 192.168.20.22
```

Tester le port du serveur Zabbix :

```bash
nc -zv 192.168.20.22 10051
```

Résultat attendu :

```text
Connection to 192.168.20.22 10051 port [tcp/zabbix-trapper] succeeded!
```

Si le test échoue :

* vérifier le pare-feu du serveur ;
* vérifier que le service Zabbix Server est démarré ;
* vérifier le routage réseau.

---

# Vérification dans l'interface Zabbix

Se connecter à l'interface Web.

Accéder à :

```text
Monitoring → Hosts
```

Vérifier que l'hôte :

```text
qai-dd1644
```

est présent et affiche :

```text
Availability : ZBX (vert)
```

---

# Contrôle complet

Pour effectuer un diagnostic rapide :

```bash
echo "===== VERSION ====="
zabbix_agent2 --version

echo "===== SERVICE ====="
systemctl status zabbix-agent2 --no-pager

echo "===== CONFIGURATION ====="
grep -E "^(Server|ServerActive|Hostname)" /etc/zabbix/zabbix_agent2.conf

echo "===== PORT ====="
ss -tlnp | grep 10050

echo "===== TEST AGENT ====="
zabbix_agent2 -t agent.version

echo "===== LOGS ====="
journalctl -u zabbix-agent2 -n 20 --no-pager
```

Si tous les contrôles sont corrects, le boîtier est correctement supervisé par le serveur Zabbix.
