# Procédure d'installation et de configuration de rsyslog

## Objectif

Mettre en place la centralisation des journaux système d'une machine Linux vers le serveur de collecte `vmHome` afin de disposer d'un historique unique des événements, des erreurs et des traces d'exploitation.

---

# 1. Installation de rsyslog

Vérifier la présence du service :

```bash
systemctl status rsyslog
```

Si nécessaire, installer le paquet :

```bash
apt update
apt install -y rsyslog
apt install -y rsyslog-gnutls
```

Activer le démarrage automatique :

```bash
systemctl enable rsyslog
systemctl start rsyslog
```

Vérifier le fonctionnement :

```bash
systemctl status rsyslog
```

---

# 2. Vérification de la résolution DNS

Vérifier que le serveur de collecte est joignable :

```bash
ping vmhome.eryann.lan
```

Ou :

```bash
ping 192.168.20.22
```

---

# 3. Installation des certificats TLS

Créer le répertoire :

```bash
mkdir -p /etc/rsyslog/certs
```

Copier le certificat de l'autorité de certification :

```bash
cp ca.crt /etc/rsyslog/certs/
```

Appliquer les droits :

```bash
chmod 644 /etc/rsyslog/certs/ca.crt
```

---

# 4. Configuration du client rsyslog

Créer le fichier :

```bash
nano /etc/rsyslog.d/90-vmhome.conf
```

Contenu :

```conf
global(
  DefaultNetstreamDriver="gtls"
  DefaultNetstreamDriverCAFile="/etc/rsyslog/certs/ca.crt"
)

*.* action(
  type="omfwd"
  target="192.168.20.22"
  port="6514"
  protocol="tcp"

  StreamDriver="gtls"
  StreamDriverMode="1"
  StreamDriverAuthMode="anon"

  queue.type="linkedList"
  queue.size="10000"
  queue.filename="vmhome"
  queue.saveonshutdown="on"

  action.resumeRetryCount="-1"
)
```

---

# 5. Vérification de la configuration

Contrôler la syntaxe :

```bash
rsyslogd -N1
```

Résultat attendu :

```text
rsyslogd: End of config validation run. Bye.
```

---

# 6. Redémarrage du service

```bash
systemctl restart rsyslog
```

Contrôler l'absence d'erreurs :

```bash
journalctl -u rsyslog -n 50 --no-pager
```

---

# 7. Test d'émission

Générer un message de test :

```bash
logger "TEST RSYSLOG TLS"
```

---

# 8. Vérification sur vmHome

Les journaux doivent apparaître dans :

```bash
/var/log/remote/<hostname>/
```

Exemple :

```bash
ls /var/log/remote/qai
```

ou

```bash
ls /var/log/remote/opti2
```

Recherche du message :

```bash
grep -R "TEST RSYSLOG TLS" /var/log/remote
```

---

# 9. Vérifications réseau

Tester la connectivité TCP :

```bash
timeout 5 bash -c "</dev/tcp/192.168.20.22/6514" && echo OK || echo KO
```

Résultat attendu :

```text
OK
```

---

# 10. Vérifications du routage

Afficher la table de routage :

```bash
ip route
```

Vérifier que le réseau du serveur de collecte est accessible.

Exemple :

```text
192.168.20.22 via 192.168.71.10
```

---

# 11. Vérifications du tunnel IPsec

Depuis le serveur VPN :

```bash
swanctl --list-sas
```

Vérifier la présence du tunnel :

```text
ESTABLISHED
```

et la présence des sous-réseaux concernés dans les Traffic Selectors.

---

# 12. Emplacement des journaux centralisés

Les journaux sont stockés sur vmHome dans :

```bash
/var/log/remote/
```

Exemples :

```text
/var/log/remote/qai/
/var/log/remote/opti2/
/var/log/remote/vmmonitoring/
```

---

# 13. Maintenance

Vérifier régulièrement :

```bash
systemctl status rsyslog
```

```bash
df -h
```

```bash
du -sh /var/log/remote/*
```

afin de contrôler l'espace disque consommé par les journaux centralisés.
