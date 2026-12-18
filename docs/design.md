# Cloud Kick — carnet de conception

**Décision à privilégier** — « Est-ce que je frappe maintenant ou est-ce que j’attends encore un peu ? » Le poussin est sur le point de toucher l’herbe. La réponse tient dans un seul geste. La trajectoire suivante permet d’en lire immédiatement les conséquences.

## Ce que révèle une partie d’arcade

Analyse qualitative de mécaniques connues. Les notes ci-dessous expriment des hypothèses de conception. Les mesures de simulation et les essais auprès de joueurs répondent à des questions différentes.

| Référence | Ce qu’on apprend en jouant | Application au lancer |
|---|---|---|
| Crossy Road | Un geste produit un déplacement visible. Le dilemme entre attendre et avancer apparaît dès le premier danger. | Faire partir le poussin dès la première action. Introduire le risque pendant la descente. |
| Peggle | L’anticipation de la trajectoire fait partie du plaisir. Les impacts successifs donnent un rythme au score. | Laisser lire la parabole. Synchroniser son, déformation et changement de vitesse. Rendre la main à chaque descente. |
| Alto’s Adventure | Le même geste peut être prudent ou audacieux selon la distance au sol. Une silhouette détachée du décor indique quand agir. | Garder le sol toujours visible, vérifier sa séparation avec le poussin sur petit écran. |
| Tetris | Une élimination simple soulage. Préparer une combinaison plus rentable expose à perdre la position. La pression croît avec les erreurs accumulées. | Offrir une fenêtre confortable pour sauver le vol et un créneau plus étroit pour préserver une série. Une erreur laisse moins d’élan pour récupérer. |
| Super Hexagon et Geometry Dash | La répétition rapide transforme une erreur identifiable en apprentissage du rythme. Une longue transition détruirait cette mémoire. | Permettre de relancer directement au bilan. Garder la même physique d’une tentative à l’autre. |
| Balatro (2024) | La progression d’une combinaison devient intelligible quand on distingue les points de base du gain lié aux synergies. | Distinguer distance et primes dans les calculs. Lier la série à une précision répétée, garder les équipements cosmétiques pour comparer les performances. |

## Cinq propositions

### A — Cloud Kick

**Promesse.** Propulse un poussin de prairie en prairie en frappant juste avant chaque contact avec le sol.

- **Rôle et geste.** La renarde donne le coup d’envoi. Un appui, clic ou toucher par descente pour prolonger le vol.
- **But et défaite.** Aller le plus loin possible avant épuisement de l’élan. Les relances sont limitées.
- **Score et maîtrise.** Distance et primes de précision. Attendre la dernière fraction de seconde pour enchaîner les frappes parfaites expose à rater le contact. Un rebond franc et une note ascendante récompensent le risque.
- **Progression et variation.** Débloquer batte, marteau et baguette à performances égales. Rejouer le parcours quotidien commun fondé sur la date UTC.
- **Image et son.** Foulard rouge, pelage orange, nuages crème, bruit élastique puis tintement clair.
- **Mobile et production.** Excellent à un pouce. Difficulté modérée, concentrée sur la synchronisation. Une cadence trop régulière encouragerait le métronome. Comparer les séries obtenues à intervalles fixes et celles obtenues à vue.

### B — Courants porteurs

**Promesse.** Trace un vent sur lequel le poussin peut surfer entre les îles.

- **Rôle et geste.** Le joueur dirige le vent en dessinant des courbes au doigt ou à la souris.
- **But et défaite.** Rejoindre des phares de plus en plus distants. Tomber dans la mer termine la traversée.
- **Score et maîtrise.** Milles parcourus et réserve de souffle à chaque phare. Un crochet coûte du souffle mais peut rejoindre un courant gratuit. La satisfaction vient d’un long plané sans correction.
- **Progression et variation.** Maîtriser les ascendances puis les vents contraires. Varier les archipels et les réserves.
- **Image et son.** Carte marine à l’aquarelle, rubans de vent et flûtes suivant la pente.
- **Mobile et production.** Geste naturel mais le doigt masque la cible. Difficulté élevée pour lisser les tracés équitablement. Les grands arcs risquent de devenir une solution universelle.

### C — Fanfare aérienne

**Promesse.** Fais traverser le ciel au poussin sur une ligne de tambours en rythme.

- **Rôle et geste.** Comme chef d’orchestre, alterner deux zones tactiles ou les flèches gauche et droite pour commander les frappes.
- **But et défaite.** Finir le morceau avant de vider la jauge de cadence.
- **Score et maîtrise.** Précision sur le temps et mesures complètes. Les contretemps menacent la série. Réussir une phrase ajoute un instrument au refrain.
- **Progression et variation.** Débloquer de nouvelles partitions et apprendre les syncopes. Faire alterner solo et réponse.
- **Image et son.** Portées de nuages, fanions colorés, caisse claire et cuivres.
- **Mobile et production.** Deux pouces suffisent. Difficulté moyenne à élevée pour compenser la latence audio. Un petit répertoire s’épuise vite.

### D — Les ateliers du ciel

**Promesse.** Assemble en quelques secondes une machine de lancement capable de franchir tout un vallon.

- **Rôle et geste.** L’ingénieur dépose puis tourne des ressorts sur une grille par glissement et clic avant de déclencher le tir.
- **But et défaite.** Atteindre la sortie avec trois pièces. Un poussin immobilisé avant la porte met fin à la série.
- **Score et maîtrise.** Vallons franchis et pièces économisées. On hésite entre poser un filet de sécurité et économiser la pièce. Voir trois ricochets préparés fonctionner procure la récompense.
- **Progression et variation.** Introduire aimants et soufflets, changer les obstacles et l’inventaire par graine.
- **Image et son.** Théâtre en bois, rouages en laiton et cliquetis de boîte à musique.
- **Mobile et production.** Placement délicat sur petit écran. Difficulté élevée pour garantir des vallons solvables. La préparation peut ralentir les relances.

### E — Poste express

**Promesse.** Attrape le poussin en pleine course et livre son courrier de toit en toit.

- **Rôle et geste.** Piloter la renarde sous la trajectoire par glissement horizontal ou flèches. Le bord du panier modifie l’angle de renvoi.
- **But et défaite.** Desservir le plus de maisons possible avant de manquer une réception.
- **Score et maîtrise.** Lettres livrées et primes de détour. Viser une cheminée éloignée oblige à sprinter vers la réception suivante. Une boîte aux lettres qui s’ouvre en plein vol confirme le tir.
- **Progression et variation.** Débloquer des quartiers, varier les hauteurs de toit et l’ordre des destinataires.
- **Image et son.** Ville miniature au couchant, enveloppes à ailes et clochettes de vélo.
- **Mobile et production.** Bon en paysage, peu d’espace latéral en portrait. Difficulté élevée pour maintenir des réceptions accessibles. Les allers-retours peuvent devenir répétitifs.

## Choix pondéré

Notes sur dix. Une forte faisabilité traduit un risque technique faible. Le total est la somme des produits de chaque note par son poids.

| Concept | Plaisir 25 % | Rejouabilité 20 % | Maîtrise 15 % | Sensations 15 % | Art 10 % | Originalité 10 % | Faisabilité 5 % | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Cloud Kick | 10 | 9 | 8 | 10 | 9 | 7 | 9 | **9,05** |
| Courants porteurs | 7 | 8 | 9 | 7 | 9 | 8 | 6 | 7,75 |
| Fanfare aérienne | 9 | 7 | 6 | 9 | 7 | 6 | 8 | 7,60 |
| Les ateliers du ciel | 6 | 9 | 10 | 6 | 8 | 9 | 5 | 7,65 |
| Poste express | 8 | 7 | 8 | 8 | 8 | 8 | 6 | 7,70 |

Cloud Kick gagne 1,30 point sur le second. Son avantage tient à la rapidité du premier geste, au retour immédiat de chaque frappe et à la facilité de rejouer en portrait. Le principal risque reste la répétition du geste. L’écart justifie de concentrer le prototype sur la variété des descentes.

## Comment mettre cette décision à l’épreuve

1. Sur une même graine, comparer le vol passif, les frappes au début de la fenêtre et les frappes au contact. Relever durée, distance, primes et meilleure série. Vérifier qu’un premier raté permet de récupérer et que la partie parfaite se termine.
2. Rejouer une séquence parfaite, manquée puis parfaite. La dernière prime doit repartir en début de série. Répéter à plusieurs fréquences d’affichage avec les mêmes entrées horodatées.
3. Couper le son et réduire les mouvements. Vérifier que le contact et la qualité du rebond restent lisibles. Comparer en portrait et paysage.
4. Lors d’un essai humain, laisser le joueur découvrir seul le premier lancer. Chronométrer son premier geste, lui demander pourquoi la partie s’est arrêtée, observer s’il rejoue spontanément. Si le signal de frappe passe inaperçu, le rapprocher du poussin avant d’ajouter des consignes.
