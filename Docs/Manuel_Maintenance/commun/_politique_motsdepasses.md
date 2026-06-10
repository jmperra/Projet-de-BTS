# Fiche politique de mots de passe

## Introduction

La politique de mots de passe permet de définir les règles de sécurité appliquées aux comptes utilisateurs d'un système Linux.

Son objectif est de limiter les risques liés :

* aux mots de passe faibles ;
* aux attaques par dictionnaire ;
* aux attaques par force brute ;
* à la compromission des comptes utilisateurs.

Dans le cadre du projet QAI, une politique de mots de passe renforcée a été mise en place afin d'améliorer la sécurité des accès locaux au système.

---

# 1. Installation du module de contrôle des mots de passe

Le contrôle de la complexité des mots de passe est assuré par le module PAM :

```text
pam_pwquality
```

## Installation

```bash
apt update
apt install libpam-pwquality -y
```

## Vérification

```bash
dpkg -l | grep libpam-pwquality
```

Résultat attendu :

```text
ii  libpam-pwquality
```

---

# 2. Configuration de la complexité des mots de passe

Le fichier de configuration utilisé est :

```text
/etc/security/pwquality.conf
```

## Configuration

```text
minlen = 12
dcredit = -1
ucredit = -1
lcredit = -1
ocredit = -1
retry = 3
```

---

## Longueur minimale

```text
minlen = 12
```

### Explication

Le mot de passe doit contenir au minimum :

```text
12 caractères
```

Une longueur importante augmente considérablement le nombre de combinaisons possibles.

---

## Présence obligatoire d'un chiffre

```text
dcredit = -1
```

### Explication

Le mot de passe doit contenir au moins :

```text
1 chiffre
```

---

## Présence obligatoire d'une lettre majuscule

```text
ucredit = -1
```

### Explication

Le mot de passe doit contenir au moins :

```text
1 lettre majuscule
```

---

## Présence obligatoire d'une lettre minuscule

```text
lcredit = -1
```

### Explication

Le mot de passe doit contenir au moins :

```text
1 lettre minuscule
```

---

## Présence obligatoire d'un caractère spécial

```text
ocredit = -1
```

### Explication

Le mot de passe doit contenir au moins :

```text
1 caractère spécial
```

Exemple :

```text
Qai2026!
```

---

## Nombre de tentatives autorisées

```text
retry = 3
```

### Explication

L'utilisateur dispose de trois tentatives pour saisir un mot de passe conforme aux règles de sécurité.

---

# 3. Configuration PAM

Le contrôle des mots de passe est intégré au système PAM.

Fichier :

```text
/etc/pam.d/common-password
```

## Configuration

```text
password requisite pam_pwquality.so retry=3
```

### Explication

Lors d'un changement de mot de passe, PAM vérifie automatiquement que celui-ci respecte les règles définies dans :

```text
/etc/security/pwquality.conf
```

Si les critères ne sont pas respectés, le changement est refusé.

---

# 4. Sécurisation du stockage des mots de passe

Le même fichier PAM contient :

```text
password [success=1 default=ignore] pam_unix.so obscure use_authtok try_first_pass yescrypt
```

---

## Utilisation de Yescrypt

```text
yescrypt
```

### Explication

Les mots de passe ne sont jamais enregistrés en clair.

Ils sont transformés en empreintes cryptographiques à l'aide de l'algorithme :

```text
YESCRYPT
```

Cet algorithme moderne offre :

* une meilleure résistance aux attaques par dictionnaire ;
* une meilleure résistance aux attaques GPU ;
* une sécurité supérieure aux anciens algorithmes SHA-512.

Les mots de passe sont stockés dans :

```text
/etc/shadow
```

---

# 5. Politique d'expiration des mots de passe

Les paramètres globaux sont définis dans :

```text
/etc/login.defs
```

## Configuration

```text
PASS_MAX_DAYS   365
PASS_MIN_DAYS   1
PASS_WARN_AGE   14
ENCRYPT_METHOD  YESCRYPT
UMASK           027
```

---

## Durée maximale de validité

```text
PASS_MAX_DAYS 365
```

### Explication

Un mot de passe reste valide pendant :

```text
365 jours
```

Au-delà de cette période, il doit être renouvelé.

---

## Délai minimum entre deux changements

```text
PASS_MIN_DAYS 1
```

### Explication

Un utilisateur doit attendre au minimum :

```text
1 jour
```

avant de pouvoir modifier à nouveau son mot de passe.

Cette mesure évite certains contournements des politiques de renouvellement.

---

## Avertissement avant expiration

```text
PASS_WARN_AGE 14
```

### Explication

L'utilisateur reçoit un avertissement :

```text
14 jours
```

avant l'expiration de son mot de passe.

---

# 6. Permissions par défaut

La configuration suivante est appliquée :

```text
UMASK 027
```

---

## Explication

Lors de la création d'un nouveau fichier :

```text
666 - 027 = 640
```

Permissions obtenues :

```text
rw-r-----
```

Lors de la création d'un nouveau répertoire :

```text
777 - 027 = 750
```

Permissions obtenues :

```text
rwxr-x---
```

Cette configuration limite l'accès aux nouveaux fichiers créés sur le système.

---

# 7. Application de la politique à un compte

Après la création d'un utilisateur, la politique peut être appliquée avec :

```bash
chage -M 365 -m 1 -W 14 utilisateur
```

### Signification

| Option | Rôle                                    |
| ------ | --------------------------------------- |
| -M 365 | Expiration après 365 jours              |
| -m 1   | Délai minimum d'un jour                 |
| -W 14  | Avertissement 14 jours avant expiration |

---

# 8. Vérification de la configuration

## Vérification de pwquality

```bash
cat /etc/security/pwquality.conf
```

---

## Vérification de PAM

```bash
grep pam_pwquality /etc/pam.d/common-password
```

Résultat attendu :

```text
password requisite pam_pwquality.so retry=3
```

---

## Vérification de l'algorithme de hachage

```bash
grep pam_unix /etc/pam.d/common-password
```

Résultat attendu :

```text
password [success=1 default=ignore] pam_unix.so obscure use_authtok try_first_pass yescrypt
```

---

## Vérification de la politique globale

```bash
grep -E 'PASS_MAX_DAYS|PASS_MIN_DAYS|PASS_WARN_AGE|ENCRYPT_METHOD|UMASK' /etc/login.defs
```

Résultat attendu :

```text
PASS_MAX_DAYS   365
PASS_MIN_DAYS   1
PASS_WARN_AGE   14
ENCRYPT_METHOD  YESCRYPT
UMASK           027
```

---

## Vérification d'un compte

```bash
chage -l utilisateur
```

Exemple de résultat :

```text
Password expires : May 07, 2027
Minimum number of days between password change : 1
Maximum number of days between password change : 365
Number of days of warning before password expires : 14
```

---

# Intérêt pour la sécurité

La politique mise en œuvre permet :

* d'imposer des mots de passe robustes ;
* de limiter les mots de passe trop courts ;
* d'obliger l'utilisation de plusieurs catégories de caractères ;
* de protéger le stockage des mots de passe grâce à Yescrypt ;
* de limiter les attaques par dictionnaire ;
* de réduire l'efficacité des attaques par force brute ;
* d'améliorer la confidentialité des fichiers créés par les utilisateurs.

Cette politique complète les autres mesures de sécurité du projet QAI :

* SSH durci ;
* UFW ;
* Fail2ban ;
* Auditd ;
* Sysctl ;
* Unattended-Upgrades.

---

# Récapitulatif

## Fichiers importants

```text
/etc/security/pwquality.conf
/etc/pam.d/common-password
/etc/login.defs
/etc/shadow
```

## Commandes utiles

Vérifier la configuration pwquality :

```bash
cat /etc/security/pwquality.conf
```

Vérifier PAM :

```bash
grep pam_pwquality /etc/pam.d/common-password
```

Vérifier l'algorithme de hachage :

```bash
grep pam_unix /etc/pam.d/common-password
```

Vérifier la politique globale :

```bash
grep -E 'PASS_MAX_DAYS|PASS_MIN_DAYS|PASS_WARN_AGE|ENCRYPT_METHOD|UMASK' /etc/login.defs
```

Afficher les informations d'un compte :

```bash
chage -l utilisateur
```

---

# Conclusion

La politique de mots de passe mise en œuvre sur le serveur QAI impose une longueur minimale de douze caractères, l'utilisation de caractères variés et un stockage sécurisé à l'aide de l'algorithme YESCRYPT. Associée aux autres mécanismes de durcissement du système, elle contribue à renforcer la sécurité des comptes utilisateurs et à limiter les risques de compromission.
