---
domain: code
register: README d'un projet open source, clair et pratique
request: Le README de notre dépôt souffle part dans tous les sens et laisse croire que le projet est prêt pour la production. Reprends-le pour des enseignants et des bricoleurs, en gardant les commandes, les chiffres et les limites.
writer: assistant-authored fixture (not a native human draft; pending native review)
facts:
- outil libre nommé souffle :: souffle
- code en Python 3.11 :: Python 3.11
- capteur SCD41 :: SCD41
- testé sur Raspberry Pi Zero 2 W :: Raspberry Pi Zero 2 W
- stockage dans SQLite :: SQLite
- tableau de bord sur le port 8080 :: port 8080
- relevé toutes les 60 secondes :: 60 secondes
- voyant vert sous 800 ppm :: 800 ppm
- voyant orange entre 800 et 1 200 ppm :: entre 800 et 1 200 ppm
- voyant rouge au-dessus de 1 200 ppm :: au-dessus de 1 200 ppm
- mesures conservées 90 jours :: 90 jours
- export CSV :: export CSV
- fonctionnement sans connexion à Internet :: sans connexion à Internet
- version 0.4.2 du 9 janvier 2027 :: 0.4.2 | 9 janvier 2027
- licence MIT :: MIT
- service systemd souffle.service :: souffle.service
- une seule carte SCD41 par boîtier :: une seule carte SCD41
- écran et boîtier non fournis :: l'écran et le boîtier ne sont pas fournis
avoid:
- ajouter une application mobile ou une synchronisation cloud
- promettre une certification médicale ou sanitaire
- annoncer un support Windows ou macOS
- inventer un prix pour le boîtier ou un abonnement
---
# souffle

**souffle** est une solution open source pensée pour mesurer simplement le taux de CO2 dans une salle de classe. Écrit en Python 3.11, l'outil lit un capteur SCD41 relié en I2C, enregistre les mesures dans une base SQLite et affiche l'état de l'air sur un petit écran. Le projet est testé sur Raspberry Pi Zero 2 W.

L'objectif est simple : donner aux enseignants un repère visuel pour savoir quand aérer. souffle ne remplace pas un instrument certifié et ne produit pas de diagnostic sanitaire.

## Fonctionnalités clés

- relève le CO2, la température et l'humidité toutes les 60 secondes ;
- affiche un voyant vert sous 800 ppm, orange entre 800 et 1 200 ppm et rouge au-dessus de 1 200 ppm ;
- ouvre un tableau de bord sur le port 8080 ;
- conserve les mesures 90 jours ;
- permet un export CSV depuis le tableau de bord ;
- fonctionne sans connexion à Internet.

## Installation

Prérequis : Raspberry Pi OS à jour, Python 3.11 et un capteur SCD41.

```bash
git clone https://github.com/atelier-souffle/souffle.git
cd souffle
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp config.example.toml config.toml
```

Modifiez ensuite `config.toml` si nécessaire, puis lancez :

```bash
python -m souffle
```

Pour démarrer le service au démarrage du boîtier :

```bash
sudo systemctl enable --now souffle.service
```

## Utilisation

Ouvrez `http://adresse-du-boitier:8080` depuis un autre appareil du réseau local. Les données restent sur la carte SD. Pour installer une nouvelle version, mettez à jour le dépôt et redémarrez souffle.service.

## Limites connues

- une seule carte SCD41 par boîtier ;
- pas de synchronisation entre plusieurs boîtiers ;
- l'écran et le boîtier ne sont pas fournis ;
- le projet suppose des notions de ligne de commande.

## Version et licence

La version 0.4.2 est sortie le 9 janvier 2027. Le code est publié sous licence MIT. Les retours et correctifs sont bienvenus dans l'espace de tickets.
