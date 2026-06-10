# Fiche configuration et durcissement du noyau Linux avec Sysctl sur vmmonitoring

## Introduction

Le noyau Linux propose de nombreux paramètres de sécurité configurables à l'aide du mécanisme **Sysctl**. Ces paramètres permettent de renforcer la sécurité réseau, de limiter certaines attaques locales et d'améliorer le durcissement général du système.

Dans le cadre du projet QAI, le serveur **vmmonitoring** dispose d'une configuration Sysctl spécifique afin d'appliquer automatiquement plusieurs mesures de sécurité au démarrage.

Le serveur utilise principalement deux fichiers de configuration :

```text
/etc/sysctl.d/99-e6-hardening.conf
/etc/sysctl.d/99-ipsec.conf
```

Le fichier `99-e6-hardening.conf` contient les paramètres de durcissement principaux.

Le fichier `99-ipsec.conf` contient des paramètres complémentaires liés au fonctionnement réseau, notamment pour conserver le routage IPv4 nécessaire à certains usages de la VM.

---

# 1. Principe de fonctionnement

Sysctl permet de modifier des paramètres du noyau Linux sans recompiler le système.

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

Les fichiers présents dans `/etc/sysctl.d/` sont appliqués automatiquement au démarrage du système.

Ils peuvent aussi être rechargés manuellement avec :

```bash
sysctl --system
```

---

# 2. Fichiers de configuration présents sur vmmonitoring

La commande suivante permet de lister les fichiers Sysctl :

```bash
ls -l /etc/sysctl.d/
```

Résultat observé sur vmmonitoring :

```text
99-e6-hardening.conf
99-ipsec.conf
README.sysctl
```

Le fichier principal de durcissement est :

```text
/etc/sysctl.d/99-e6-hardening.conf
```

Le fichier complémentaire est :

```text
/etc/sysctl.d/99-ipsec.conf
```

---

# 3. Protection contre l'usurpation d'adresse IP

## Configuration

```text
net.ipv4.conf.all.rp_filter = 1
net.ipv4.conf.default.rp_filter = 1
```

## Explication

Le filtrage inverse des routes, appelé **Reverse Path Filtering**, permet de détecter les paquets dont l'adresse source est incohérente avec la table de routage.

Cette mesure limite certaines attaques de type :

* IP spoofing ;
* usurpation d'identité réseau ;
* trafic réseau incohérent.

---

# 4. Désactivation des redirections ICMP

## Configuration

```text
net.ipv4.conf.all.accept_redirects = 0
net.ipv4.conf.default.accept_redirects = 0
net.ipv6.conf.all.accept_redirects = 0
net.ipv6.conf.default.accept_redirects = 0
```

## Explication

Les redirections ICMP permettent à un routeur de modifier dynamiquement les routes utilisées par une machine.

Sur un serveur, cette fonctionnalité n'est généralement pas nécessaire.

Sa désactivation réduit les risques :

* de détournement de trafic ;
* de modification malveillante des routes ;
* d'attaque de type man-in-the-middle.

---

# 5. Désactivation de l'envoi de redirections ICMP

## Configuration

```text
net.ipv4.conf.all.send_redirects = 0
net.ipv4.conf.default.send_redirects = 0
```

## Explication

Cette configuration empêche le serveur d'envoyer des redirections ICMP à d'autres machines.

Sur vmmonitoring, cette désactivation renforce la sécurité réseau tout en conservant les fonctions nécessaires au routage configurées séparément.

---

# 6. Désactivation du source routing

## Configuration

```text
net.ipv4.conf.all.accept_source_route = 0
net.ipv4.conf.default.accept_source_route = 0
net.ipv6.conf.all.accept_source_route = 0
net.ipv6.conf.default.accept_source_route = 0
```

## Explication

Le **source routing** permet à l'émetteur d'un paquet de spécifier le chemin réseau à emprunter.

Cette fonctionnalité est rarement utile sur un serveur et peut faciliter certaines attaques réseau.

Elle est donc désactivée sur vmmonitoring.

---

# 7. Détection des paquets suspects

## Configuration

```text
net.ipv4.conf.all.log_martians = 1
net.ipv4.conf.default.log_martians = 1
```

## Explication

Les paquets dits **Martians** possèdent des adresses IP invalides, incohérentes ou suspectes.

Leur journalisation permet de faciliter la détection :

* d'erreurs de configuration réseau ;
* d'activités suspectes ;
* de tentatives d'attaque ;
* de paquets provenant d'adresses incohérentes.

---

# 8. Protection contre les attaques SYN Flood

## Configuration

```text
net.ipv4.tcp_syncookies = 1
```

## Explication

Les **SYN Cookies** permettent de limiter l'impact des attaques de type :

```text
SYN Flood
```

Cette protection réduit le risque de saturation des connexions TCP entrantes.

---

# 9. Durcissement mémoire et noyau

## Configuration

```text
kernel.randomize_va_space = 2
kernel.kptr_restrict = 2
kernel.dmesg_restrict = 1
kernel.yama.ptrace_scope = 1
kernel.sysrq = 0
```

---

## ASLR

```text
kernel.randomize_va_space = 2
```

Active l'**Address Space Layout Randomization**.

Les zones mémoire des programmes sont placées de manière aléatoire afin de compliquer certaines attaques mémoire.

---

## Protection des adresses du noyau

```text
kernel.kptr_restrict = 2
```

Masque les adresses mémoire du noyau dans les journaux système.

Cette mesure limite les informations exploitables par un attaquant.

---

## Restriction de dmesg

```text
kernel.dmesg_restrict = 1
```

Empêche les utilisateurs non privilégiés de consulter les messages du noyau.

---

## Restriction ptrace

```text
kernel.yama.ptrace_scope = 1
```

Limite la possibilité pour un processus d'observer ou de manipuler un autre processus.

Cette mesure réduit les risques liés à certaines attaques locales.

---

## Désactivation des fonctions SysRq

```text
kernel.sysrq = 0
```

Désactive les commandes d'administration d'urgence du noyau.

Ces commandes peuvent être utiles en dépannage, mais elles sont désactivées ici afin de réduire la surface d'action disponible.

---

# 10. Durcissement BPF

## Configuration

```text
kernel.unprivileged_bpf_disabled = 1
net.core.bpf_jit_harden = 2
```

---

## Désactivation du BPF non privilégié

```text
kernel.unprivileged_bpf_disabled = 1
```

Empêche les utilisateurs non administrateurs d'utiliser eBPF.

---

## Durcissement du compilateur JIT BPF

```text
net.core.bpf_jit_harden = 2
```

Active le niveau maximal de protection du compilateur JIT BPF.

Cette mesure limite certaines techniques d'exploitation du noyau.

---

# 11. Protection des liens symboliques, hardlinks et fichiers spéciaux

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
* les fichiers réguliers placés dans des répertoires partagés.

Elles renforcent l'isolation entre les utilisateurs du système.

---

# 12. Désactivation du chargement automatique des line disciplines

## Configuration

```text
dev.tty.ldisc_autoload = 0
```

## Explication

Cette directive désactive le chargement automatique de certaines **line disciplines** du sous-système TTY.

Elle réduit la surface d'attaque locale du noyau.

Sur vmmonitoring, ce paramètre est appliqué et ne bloque pas le fonctionnement constaté de la machine.

---

# 13. Routage IPv4 conservé sur vmmonitoring

## Configuration

```text
net.ipv4.ip_forward = 1
```

## Explication

Le routage IPv4 est activé sur vmmonitoring.

Contrairement à une configuration de durcissement stricte qui désactiverait systématiquement le routage, ce paramètre est conservé car la VM peut avoir besoin de fonctions réseau avancées.

Le commentaire présent dans la configuration indique explicitement que `net.ipv4.ip_forward` n'est pas forcé dans le fichier principal de durcissement afin d'éviter de casser :

* Docker ;
* le NAT ;
* le routage ;
* un rôle éventuel de VM routeur.

Dans la configuration effective de vmmonitoring, le fichier complémentaire `99-ipsec.conf` active cependant :

```text
net.ipv4.ip_forward = 1
```

Ce choix est donc documenté comme un paramètre volontairement conservé pour compatibilité réseau.

---

# 14. Paramètres volontairement non activés

Certaines protections ne sont pas activées afin de conserver la compatibilité du système.

## Désactivation définitive du chargement de modules

```text
kernel.modules_disabled = 1
```

Non activé.

Cette option empêcherait définitivement le chargement de nouveaux modules du noyau après le démarrage.

Elle peut compliquer l'administration, les mises à jour et certains services système.

---

# 15. Vérification de la configuration

## Rechargement complet

```bash
sysctl --system
```

Résultat observé sur vmmonitoring :

```text
* Applique /etc/sysctl.d/99-e6-hardening.conf …
* Applique /etc/sysctl.d/99-ipsec.conf …
```

---

## Vérification des principaux paramètres

```bash
sysctl \
net.ipv4.conf.all.rp_filter \
net.ipv4.conf.default.rp_filter \
net.ipv4.conf.all.accept_redirects \
net.ipv4.conf.default.accept_redirects \
net.ipv6.conf.all.accept_redirects \
net.ipv6.conf.default.accept_redirects \
net.ipv4.conf.all.accept_source_route \
net.ipv4.conf.default.accept_source_route \
net.ipv6.conf.all.accept_source_route \
net.ipv6.conf.default.accept_source_route \
net.ipv4.conf.all.send_redirects \
net.ipv4.conf.default.send_redirects \
net.ipv4.conf.all.log_martians \
net.ipv4.conf.default.log_martians \
net.ipv4.tcp_syncookies \
kernel.randomize_va_space \
kernel.kptr_restrict \
kernel.dmesg_restrict \
kernel.yama.ptrace_scope \
kernel.sysrq \
kernel.unprivileged_bpf_disabled \
net.core.bpf_jit_harden \
fs.protected_hardlinks \
fs.protected_symlinks \
fs.protected_fifos \
fs.protected_regular \
dev.tty.ldisc_autoload \
net.ipv4.ip_forward
```

---

## Paramètres confirmés

Les paramètres suivants ont été appliqués correctement sur vmmonitoring :

```text
net.ipv4.conf.all.rp_filter = 1
net.ipv4.conf.default.rp_filter = 1
net.ipv4.conf.all.accept_redirects = 0
net.ipv4.conf.default.accept_redirects = 0
net.ipv6.conf.all.accept_redirects = 0
net.ipv6.conf.default.accept_redirects = 0
net.ipv4.conf.all.accept_source_route = 0
net.ipv4.conf.default.accept_source_route = 0
net.ipv6.conf.all.accept_source_route = 0
net.ipv6.conf.default.accept_source_route = 0
net.ipv4.conf.all.send_redirects = 0
net.ipv4.conf.default.send_redirects = 0
net.ipv4.conf.all.log_martians = 1
net.ipv4.conf.default.log_martians = 1
net.ipv4.tcp_syncookies = 1
kernel.randomize_va_space = 2
kernel.kptr_restrict = 2
kernel.dmesg_restrict = 1
kernel.yama.ptrace_scope = 1
kernel.sysrq = 0
kernel.unprivileged_bpf_disabled = 1
net.core.bpf_jit_harden = 2
fs.protected_hardlinks = 1
fs.protected_symlinks = 1
fs.protected_fifos = 2
fs.protected_regular = 2
dev.tty.ldisc_autoload = 0
net.ipv4.ip_forward = 1
```

---

# 16. Remarque sur l'ordre d'application

Les fichiers Sysctl sont appliqués dans l'ordre alphabétique.

Sur vmmonitoring, le fichier :

```text
/etc/sysctl.d/99-ipsec.conf
```

est appliqué après :

```text
/etc/sysctl.d/99-e6-hardening.conf
```

Il peut donc compléter ou modifier certains paramètres réseau.

Dans l'état observé, cela ne casse pas le durcissement principal. Le paramètre important à documenter est :

```text
net.ipv4.ip_forward = 1
```

car il est volontairement conservé pour compatibilité réseau.

---

# Intérêt pour la sécurité

Les paramètres Sysctl appliqués sur vmmonitoring permettent :

* de limiter les attaques réseau ;
* de réduire les risques d'usurpation IP ;
* de désactiver les redirections ICMP ;
* de désactiver le source routing ;
* de journaliser les paquets suspects ;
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
* Unattended-Upgrades ;
* supervision et journalisation centralisée.

---

# Récapitulatif

## Fichiers importants

```text
/etc/sysctl.d/99-e6-hardening.conf
/etc/sysctl.d/99-ipsec.conf
/etc/sysctl.d/README.sysctl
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

Lister les fichiers de configuration :

```bash
ls -l /etc/sysctl.d/
```

Afficher les fichiers de configuration :

```bash
cat /etc/sysctl.d/*.conf
```

Vérifier les paramètres principaux :

```bash
sysctl \
net.ipv4.conf.all.rp_filter \
net.ipv4.conf.default.rp_filter \
net.ipv4.conf.all.accept_redirects \
net.ipv4.conf.default.accept_redirects \
net.ipv6.conf.all.accept_redirects \
net.ipv6.conf.default.accept_redirects \
net.ipv4.conf.all.accept_source_route \
net.ipv4.conf.default.accept_source_route \
net.ipv6.conf.all.accept_source_route \
net.ipv6.conf.default.accept_source_route \
net.ipv4.conf.all.send_redirects \
net.ipv4.conf.default.send_redirects \
net.ipv4.conf.all.log_martians \
net.ipv4.conf.default.log_martians \
net.ipv4.tcp_syncookies \
kernel.randomize_va_space \
kernel.kptr_restrict \
kernel.dmesg_restrict \
kernel.yama.ptrace_scope \
kernel.sysrq \
kernel.unprivileged_bpf_disabled \
net.core.bpf_jit_harden \
fs.protected_hardlinks \
fs.protected_symlinks \
fs.protected_fifos \
fs.protected_regular \
dev.tty.ldisc_autoload \
net.ipv4.ip_forward
```

---

# Conclusion

Le durcissement Sysctl mis en œuvre sur **vmmonitoring** renforce la sécurité du noyau Linux et du réseau sans impacter le fonctionnement normal de la VM.

La configuration applique les protections principales contre l'usurpation IP, les redirections ICMP, le source routing, les attaques SYN Flood et plusieurs attaques locales.

Le routage IPv4 reste activé avec :

```text
net.ipv4.ip_forward = 1
```

Ce paramètre est volontairement documenté comme nécessaire à la compatibilité réseau de vmmonitoring, notamment pour les usages liés au routage, au NAT, à Docker ou à une configuration IPsec.
