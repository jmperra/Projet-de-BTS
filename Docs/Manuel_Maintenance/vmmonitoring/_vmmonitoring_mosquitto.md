# Configuration des ACL

Création du fichier :

```bash
sudo nano /etc/mosquitto/acl
```

Contenu :

```text
# ==========================================================
# ACL MQTT - Projet QAI
# ==========================================================

# Utilisateur commun à tous les boîtiers QAI
user boitier_qai

# Publications autorisées depuis les boîtiers
topic write qai/boitiers/annonce
topic write qai/boitiers/+/status
topic write qai/mesures/+

# Lectures autorisées par les boîtiers
topic read qai/boitiers/+/config
topic read qai/boitiers/+/cmd


# Utilisateur applicatif du serveur de monitoring
user serveur_qai

# Lecture des données envoyées par les boîtiers
topic read qai/boitiers/annonce
topic read qai/boitiers/+/status
topic read qai/mesures/+

# Écriture des actions serveur vers les boîtiers
topic write qai/boitiers/+/config
topic write qai/boitiers/+/cmd
```

## Vérification

Afficher la configuration :

```bash
cat /etc/mosquitto/acl
```

Vérifier les permissions :

```bash
ls -l /etc/mosquitto/acl
```

Résultat attendu :

```text
-rw-r----- mosquitto mosquitto /etc/mosquitto/acl
```

Après toute modification :

```bash
sudo systemctl restart mosquitto
sudo systemctl status mosquitto
```
