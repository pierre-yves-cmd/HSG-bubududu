# Cloud Kick

[![Cloud Kick](docs/screens/1280.png)](https://pierre-yves-cmd.github.io/HSG-bubududu/)

Bubu, Dudu et 24 rebonds pour battre votre record. [Adresse GitHub Pages prévue](https://pierre-yves-cmd.github.io/HSG-bubududu/).

## Prendre son envol

Choisissez Jouer ou Défi du jour. À la descente, touchez l’écran, cliquez ou pressez Espace. Le premier geste de chaque descente est définitif. P ou Échap met en pause et reprend. Espace relance depuis le bilan. Les réglages permettent de changer de langue, de réduire les mouvements et de régler la musique et les effets séparément.

Chaque mètre entier vaut un point. Le vert rapporte 25 points et interrompt la série. L’or rapporte 100 fois la longueur de la série parfaite, jusqu’à 600 par rebond. Une frappe trop tôt ou absente coûte un cœur et ralentit le vol. Trois erreurs terminent la partie. Le dernier rebond parfait compte lui aussi.

Pour progresser, attendez que le curseur approche du bord droit. La fenêtre parfaite passe de 155 à 83 ms. Si le rythme vous surprend, prenez les 25 points. Les séries de 2, 5 et 10 débloquent la batte, le marteau et la baguette. Touchez la coupe pour les équiper. Leurs effets sont visuels.

Le défi utilise la date UTC et un classement séparé. Comparez les résultats avec Partager. Les cinq meilleurs scores classiques, le record quotidien en cours, les statistiques et préférences restent dans localStorage sous cloudKick. Sans accès au stockage, les données restent en mémoire jusqu’au rechargement.

![Vol](docs/screens/advanced.png)
[Portrait](docs/screens/390.png) · [Bilan](docs/screens/win.png) · [Réglages](docs/screens/settings.png)

## Développement

Depuis le dossier parent du clone, lancer `python -m http.server 8080` puis ouvrir http://localhost:8080/HSG-bubududu/. Aucun build. Depuis le dépôt, exécuter `node tests/sim.mjs` (Node 24) et `python tests/browser.py` (Python avec Playwright et Chromium sous /usr/bin/chromium). Le second accepte une URL en argument et régénère les captures.

- physics.js contient les règles déterministes à 120 Hz et le générateur congruentiel.
- game.js orchestre les entrées, la persistance, les écrans et le rendu Canvas 2D.
- scenery.js et duo.js dessinent le monde et les personnages. audio.js synthétise musique et bruitages via Web Audio.
- i18n.js regroupe les traductions. Voir le [carnet de conception](docs/design.md) et AGENTS.md.

Pour publier, sélectionner Settings → Pages → Deploy from a branch → gh-pages → / (root). Vérifier le déploiement puis exécuter le test navigateur avec l’adresse Pages. Tous les chemins du jeu sont relatifs.

Bubu et Dudu sont des personnages de Huang Xiao B. Adaptation vectorielle à partir de la capture fournie. Danse interprétée à partir des poses de « Dudi Dudi Dam Dam », accompagnement instrumental original. Police Titan One de Rodrigo Fuenzalida, [SIL Open Font License](OFL.txt). Aucun service externe en jeu.

## Édition autonome
[Télécharger Cloud-Kick.html](https://raw.githubusercontent.com/pierre-yves-cmd/HSG-bubududu/main/Cloud-Kick.html) puis ouvrir le fichier avec un navigateur moderne. Pour le régénérer, lancer `python tests/portable.py`. Le stockage local des fichiers ouverts sur disque dépend du navigateur.
