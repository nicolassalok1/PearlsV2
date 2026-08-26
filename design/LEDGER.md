# Pearls V3 — Decision ledger

Chaque choix majeur tracé : source → règle conservée → pourquoi. Sans source, pas de décision (refero-design).

| Décision | Source | Règle / rôle conservé | Pourquoi |
|---|---|---|---|
| Hero au viewport entier, photo bord à bord | Saint Laurent (style) | la photo domine, l'UI recule | corrige « aucune pleine page » |
| Masthead *Pearls* ≥ 8× le corps sur le hero (12,5 vw) | Cori Corinne, Laura Monin | display réservé aux noms et à un titre par page | corrige « aucune présence typographique » |
| Alternance bloc immersif / zone d'information | Saint Laurent (layout) | sections pleine largeur puis panneaux sur sable | contraste d'échelle |
| Sans neutre, une graisse, 12–14 px pour l'UI | Saint Laurent (type) | Hanken Grotesk 400/500 ; capitales ≤ 12 px seulement | chrome invisible |
| Radius 0, aucune ombre, aucun dégradé, aucun accent | Saint Laurent + DNA | partout (lint qa/lint-css.mjs) | angles vifs, profondeur par la photo |
| Barre sombre = seule action primaire | Aesop (Dark Action Button) | achat uniquement | confiance par sobriété |
| Secondaire filaire 1 px | Saint Laurent / Aesop (Outline) | navigation, aide | hiérarchie sans couleur |
| Longueur en radios texte → fiche correspondante | Aesop (size radios) | un sélecteur, jamais de pilules | quatre pièces = quatre longueurs |
| Détails repliables « + » sous le bouton | Aesop (PDP) | matière, dimensions, livraison, paiement | objection prix/matière traitée sur place |
| Triade de confiance en 3 blocs | Aesop (PDP) | livraison / paiement / conseil | achat réfléchi |
| Fiche 50/50, galerie empilée, colonne collante | Aesop (50/50) + Saint Laurent (colonne fixe) | 3 vues 3:4 pleine colonne | les images restent grandes |
| Mini-panier en volet droit | Saint Laurent flow 504/507 | « n pièces », ±, retirer, total estimé, 2 boutons | continuité d'achat |
| Panier 2 colonnes, moyens de paiement visibles | Saint Laurent flow 508 étape 2 | récapitulatif à droite | réassurance avant la commande |
| Commande en 3 étapes, récapitulatif persistant | Saint Laurent flow 508 | e-mail → livraison (code postal d'abord) → paiement | friction minimale, contexte conservé |
| Message cadeau replié ; pas d'échantillons | Saint Laurent 508 étape 7 · Aesop 5144 | un champ, replié | joaillerie = cadeau fréquent |
| Tuiles 2 × 2 (still ≥ 600 px à 1440) | Saint Laurent card + brief (4 pièces) | image puis nom, sans carte | refus de la grille 300 px |
| Fondu still → portée au survol | Saint Laurent (vignettes de vues) | 320 ms | montre la pièce portée sans page |
| Fil = séparateur ≤ 13,5 vh, une fois, scrubbé F2→F5 | brief + DNA weird move | repos sur la tresse ; letterbox sur sable, collier jamais rogné | hiérarchie : les bijoux d'abord |
| Tresse une fois par page | DNA | home : fin du scrub ; autres pages : couture statique | le seul écart au système |
| Palette ambre, sable, espresso, hairline sienna 25 % | DNA (mesurée) | chrome et texte (tokens générés) | continuité avec l'imagerie validée |
| Bodoni Moda + Hanken Grotesk | DNA v2 (choix), rôles Cori Corinne / Aesop | display / texte, auto-hébergées | PP Neue Montreal abandonnée avec le squelette |
| Texte autorisé sur la photo (bas du hero) | Saint Laurent, Aesop (hero) | contraste mesuré sur le rendu (masthead ≥ 3:1, légende ≥ 4,5:1 moyen) | la loi V2 « jamais » sort |
| Nav en encre sur le haut du hero, wordmark masqué tant que le masthead est visible | mesure de contraste (haut clair / bas sombre de l'image) + Cori Corinne (C+C petit, nom géant) | encre en haut, sable en bas | lisibilité sans voile ni dégradé |
| Légende du hero sous la photo à ≤ 600 px | mesure de contraste sur hero-net-m | masthead seul sur la photo | lisibilité du 15 px sur téléphone |
| Non-breaking hyphen (U+2011) dans « Ras‑du‑cou » | test de rendu Bodoni Moda (trait d'union hairline invisible à opsz 40) | glyphe visible | typographie honnête |
| Prix « 1 380 € » avec espaces insécables | typography.md (tabular, non-breaking) | Intl fr-FR, U+00A0 | lisibilité des prix |
| Voix : noms + matières, ≤ 12 mots, zéro superlatif | DNA voix + copywriting.md | impératif sur boutons seulement | silence |
| Reduced-motion = page complète statique | DNA motion + craft-details | posters, F5 statique, aucune apparition | jamais une version dégradée |
| Contraste photo mesuré sur les pixels photographiques du viewport | design-dna (test look) | check.py `exclude_ground` ; chrome = contraste par token 14,3:1 | un test qui ne juge pas le sable vide |
| Spreads en deux colonnes dès 700 px | craft (images ≥ 600 px) + test de contraste à 768 | image entière visible au premier écran | look tenu sur tablette |
