# Fiche configuration et durcissement du noyau Linux avec Sysctl

## Introduction

Le noyau Linux propose de nombreux paramètres de sécurité configurables à l'aide du mécanisme **Sysctl**. Ces paramètres permettent notamment de renforcer la protection réseau, de limiter certaines attaques locales et d'améliorer le durcissement général du système.

Dans le cadre du projet QAI, un fichier de configuration spécifique a été mis en place afin d'appliquer automatiquement plusieurs mesures de sécurité au démarrage du Raspberry Pi.

---

# 1. Principe de fonctionnement

Sysctl permet de modifier des paramètres du noyau Linux sans avoir à recompiler le système.

Les paramètres sont accessibles dans :

```text
/proc/sys/
```

Ils peuvent être consultés avec :

```bash
sysctl <paramètre>
```

Exemple :

```bash
sysctl net.ipv4.tcp_syncookies
```

---

# 2. Fichier de configuration

La configuration de durcissement est stockée dans :

```text
/etc/sysctl.d/99-rpi-e6-hardening.conf
```

Les paramètres sont automatiquement chargés lors du démarrage du système.

---

# 3. Protection contre l'usurpation d'adresse IP

## Configuration

```text
net.ipv4.conf.all.rp_filter = 1
net.ipv4.conf.default.rp_filter = 1
```

## Explication

Le filtrage inverse des routes (*Reverse Path Filtering*) permet de détecter les paquets dont l'adresse source est incohérente avec la table de routage.

Cette mesure limite certaines attaques de type :

* IP Spoofing ;
* usurpation d'identité réseau.

---

# 4. Désactivation des redirections ICMP

## Configuration

```text
net.ipv4.conf.all.accept_redirects = 0
net.ipv4.conf.default.accept_redirects = 0
net.ipv6.conf.all.accept_redirects = 0
net.ipv6.conf.default.accept_redirects = 0

net.ipv4.conf.all.send_redirects = 0
net.ipv4.conf.default.send_redirects = 0
```

## Explication

Les redirections ICMP permettent à un routeur de modifier dynamiquement les routes d'un hôte.

Sur un serveur, cette fonctionnalité n'est pas nécessaire.

Sa désactivation réduit les risques :

* de détournement de trafic ;
* de manipulation des routes réseau.

---

# 5. Désactivation du source routing

## Configuration

```text
net.ipv4.conf.all.accept_source_route = 0
net.ipv4.conf.default.accept_source_route = 0
net.ipv6.conf.all.accept_source_route = 0
net.ipv6.conf.default.accept_source_route = 0
```

## Explication

Le source routing permet à l'émetteur d'un paquet de spécifier le chemin réseau à emprunter.

Cette fonctionnalité est rarement utilisée et peut faciliter certaines attaques réseau.

Elle est donc désactivée.

---

# 6. Détection des paquets suspects

## Configuration

```text
net.ipv4.conf.all.log_martians = 1
net.ipv4.conf.default.log_martians = 1
```

## Explication

Les paquets dits *Martians* possèdent des adresses IP invalides ou incohérentes.

Le système journalise leur réception afin de faciliter la détection :

* d'erreurs réseau ;
* d'activités suspectes ;
* de tentatives d'attaque.

---

# 7. Protection contre les attaques SYN Flood

## Configuration

```text
net.ipv4.tcp_syncookies = 1
```

## Explication

Les SYN Cookies permettent de limiter les attaques de type :

```text
SYN Flood
```

Cette protection réduit le risque de saturation des connexions TCP.

---

# 8. Durcissement mémoire

## Configuration

```text
kernel.randomize_va_space = 2
kernel.kptr_restrict = 2
kernel.dmesg_restrict = 1
kernel.yama.ptrace_scope = 1
kernel.sysrq = 0
```

## Explication

### ASLR

```text
kernel.randomize_va_space = 2
```

Active l'Address Space Layout Randomization.

Les zones mémoire des programmes sont placées aléatoirement afin de compliquer certaines attaques mémoire.

---

### Protection des adresses du noyau

```text
kernel.kptr_restrict = 2
```

Masque les adresses mémoire du noyau dans les journaux système.

---

### Restriction de dmesg

```text
kernel.dmesg_restrict = 1
```

Empêche les utilisateurs non privilégiés de consulter les messages du noyau.

---

### Restriction ptrace

```text
kernel.yama.ptrace_scope = 1
```

Empêche un processus d'observer ou de manipuler arbitrairement un autre processus.

---

### Désactivation des fonctions SysRq

```text
kernel.sysrq = 0
```

Désactive les commandes d'administration d'urgence du noyau accessibles par combinaison de touches.

---

# 9. Durcissement BPF

## Configuration

```text
kernel.unprivileged_bpf_disabled = 1
net.core.bpf_jit_harden = 2
```

## Explication

### Désactivation du BPF non privilégié

```text
kernel.unprivileged_bpf_disabled = 1
```

Empêche les utilisateurs non administrateurs d'utiliser eBPF.

---

### Durcissement du compilateur JIT BPF

```text
net.core.bpf_jit_harden = 2
```

Active le niveau maximal de protection du compilateur JIT BPF.

Cette mesure limite certaines techniques d'exploitation du noyau.

---

# 10. Protection des liens symboliques et hardlinks

## Configuration

```text
fs.protected_hardlinks = 1
fs.protected_symlinks = 1
fs.protected_fifos = 2
fs.protected_regular = 2
```

## Explication

Ces protections limitent les attaques utilisant :

* les liens symboliques ;
* les hardlinks ;
* les fichiers FIFO ;
* les fichiers spéciaux.

Elles renforcent l'isolation entre les utilisateurs du système.

---

# 11. Paramètres volontairement non activés

Certaines protections ont été étudiées mais non appliquées afin de conserver la compatibilité du système.

## Désactivation définitive du chargement de modules

```text
kernel.modules_disabled = 1
```

Non activé.

Cette option empêcherait définitivement le chargement de nouveaux modules du noyau après le démarrage.

---

## Désactivation du chargement automatique des line disciplines

```text
dev.tty.ldisc_autoload = 0
```

Non activé afin d'éviter certains problèmes de compatibilité.

---

## Activation du routage IPv4

```text
net.ipv4.ip_forward = 1
```

Non configuré dans le fichier Sysctl.

Cette option pourrait être activée ultérieurement si le Raspberry Pi devait servir de routeur ou de passerelle NAT.

---

# 12. Vérification de la configuration

## Affichage des paramètres actifs

```bash
sysctl --system
```

---

## Vérification d'un paramètre

Exemple :

```bash
sysctl kernel.randomize_va_space
```

Résultat observé :

```text
kernel.randomize_va_space = 2
```

---

## Vérification complète

```bash
sysctl \
net.ipv4.conf.all.rp_filter \
net.ipv4.tcp_syncookies \
kernel.randomize_va_space \
kernel.kptr_restrict \
kernel.dmesg_restrict \
kernel.yama.ptrace_scope
```

Cette commande permet de confirmer l'application des paramètres de durcissement.

---

# Intérêt pour la sécurité

Les paramètres Sysctl appliqués permettent :

* de limiter les attaques réseau ;
* de réduire les risques d'usurpation IP ;
* de renforcer la protection mémoire ;
* de protéger les informations du noyau ;
* de limiter certaines attaques locales ;
* de renforcer l'isolation entre utilisateurs ;
* de durcir le comportement général du système Linux.

Ces mesures complètent les autres mécanismes de sécurité du projet QAI :

* SSH durci ;
* UFW ;
* Fail2ban ;
* Auditd ;
* Unattended-Upgrades.

---

# Récapitulatif

## Fichiers importants

```text
/etc/sysctl.d/98-rpi.conf
/etc/sysctl.d/99-rpi-e6-hardening.conf
/proc/sys/
```

## Commandes utiles

Afficher un paramètre :

```bash
sysctl <paramètre>
```

Afficher tous les paramètres :

```bash
sysctl -a
```

Recharger la configuration :

```bash
sysctl --system
```

Vérifier les paramètres appliqués :

```bash
sysctl kernel.randomize_va_space
sysctl kernel.kptr_restrict
sysctl net.ipv4.tcp_syncookies
```

---

# Conclusion

Le durcissement Sysctl mis en œuvre sur le Raspberry Pi QAI permet de renforcer la sécurité du noyau Linux et du réseau sans impacter le fonctionnement normal du système. Les protections appliquées réduisent la surface d'attaque et complètent les autres mécanismes de sécurité déployés sur le serveur.
