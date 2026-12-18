# Recette de Cloud Kick

Sur 2 000 parcours par profil, les colonnes donnent les centiles de points et la durée médiane en secondes. Les entrées sont synthétiques.

| Profil | P5 | P50 | P95 | Durée |
|---|---:|---:|---:|---:|
| Passif |133|142|151|5,59|
| Aléatoire |136|276|706|7,78|
| Débutant |200|635|1844|13,81|
| Expert |4570|6671|9760|41,82|
| Parfait |15180|15285|15382|42,00|

Meilleur score observé 15 503. La borne supérieure théorique grossière est de 12 900 points de primes plus 24 × 2,5 × 62 mètres, soit 16 620. La première vitesse et les durées décroissantes empêchent de l'atteindre. La variabilité du parcours justifie une graine quotidienne commune. La simulation ne mesure pas le plaisir humain.

## Trois passes
1. Jeu — le palier de sécurité à 400 ms permet de conserver un cœur. Clarification des primes après la première descente.
2. Image — inspection des captures sur les dix formats, ajout du cercle de frappe et de la traînée après cinq parfaits. Captures dans screens.
3. Technique — validation avec Chromium Linux sous le chemin du dépôt. Correction du libellé accessible des équipements après le parcours parfait. L’horloge accélérée sert aux scénarios longs, seule la fenêtre mesurée en temps réel sert pour les performances. Sur 79 intervalles en 1280 × 720, médiane 16,7 ms. Un passage avec deux navigateurs concurrents atteint 33,3 ms au 95e centile.

L'édition autonome a été servie localement puis testée avec le réseau coupé après le chargement. La politique du Chromium distant interdit la navigation file://. Safari, Firefox, appareils physiques et écoute humaine restent à vérifier.
La dernière exécution complète atteint 66,7 ms au 95e centile. La fluidité varie donc selon la charge.

## Bubu et Dudu
Chromium, 10 formats. Contrôle du changement de pose à 250 ms après le record sur 24 rebonds, contrôle de l'absence de danse à score quotidien égal, inspection du bilan sur 360 × 800 et 844 × 390. Médiane et P95 locaux de 16,7 ms sur la fenêtre mesurée.
