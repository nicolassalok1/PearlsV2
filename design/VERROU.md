# Pearls V3 — Verrou de références (refero-design)

Approuvé « GO » par Nicolas le 26 août 2026 (checkpoint : https://claude.ai/code/artifact/b3d12d6c-dbe9-4505-a3fc-1d181a28bf53).
Méthode : `refero-design` (recherche Refero obligatoire → verrou → decision ledger → build → QA).
Le look (palette, lumière, matière, typographie et ratios, interdits visuels, weird move) vient de la DNA
`resille/` v2 ; ce document gouverne tout le reste : structure, hiérarchie, densité, mise en page,
motion, composition, copy.

## Brief

```
Designing : site e-commerce éditorial Pearls (home, collection, 4 fiches, panier, commande, matières) — web 1440 · 768 · 390.
Goal      : comprendre la pièce, être rassuré, acheter — achat réfléchi entre 1 240 et 2 340 €.
Tone      : sensuel, précis, silencieux. Zéro superlatif. Français.
Objection : prix élevé + objet tactile acheté à distance → matières, calibres, retours, paiement à portée de main sur la fiche.
Must remember : la photographie est la page ; le nom de la pièce en serif de masthead ; une tresse par page.
Constraints : quatre colliers classiques, aucun visage ni métal, actifs Higgsfield existants, Next.js, Vercel, branche v3-refero.
Research  : styles (7 requêtes, 12 vus, 6 lus en entier) · screens (8 requêtes, 4 détaillés) · flows (3 requêtes, 1 détaillé).
Path      : direct build après verrou approuvé.
```

## Recherche

Styles lus en entier : Saint Laurent `6c29d508`, Cori Corinne `08b879e1`, Aesop `58407c0f`,
D.S. & Durga `92962483`, Ssense `3e8a7a86`, Laura Monin `cb9fd0db`.
Écrans détaillés : YSL fiche `80ca8ae5`, YSL mini-panier `22158623`, Aesop fiche `0e8e3926`,
Aesop catalogue `9fd17ee4`. Flow détaillé : YSL 508 « Cart to Purchase Checkout » (9 étapes) ;
survolés : YSL 504/507 (mini-panier), Aesop 5144 (18 étapes, message cadeau retenu, échantillons refusés).

## Le verrou

```
Primaire  : Saint Laurent (ysl.com) — « Black Tie Photography » : la photographie est la page, l'interface s'efface.
Preserve  : 1. hero au viewport entier, photo bord à bord, alternance blocs immersifs / zones d'information ;
            2. chrome invisible — une sans neutre, une graisse, 12–14 px, capitales espacées, wordmark centré en signature ;
            3. radius 0, aucune ombre, aucun dégradé, aucun accent ;
            4. boutons rectangles (filaire 1 px ou plein encre, 12 px) ;
            5. commerce — fiche à colonnes (image large + colonne d'achat), mini-panier en volet droit,
               panier deux colonnes, commande en 3 étapes avec récapitulatif persistant (flow 508).
Borrow 1  : Cori Corinne (Laura Monin, D.S. & Durga corroborent) — serif de masthead ≥ 8× le corps à 1440
            (≥ 6× à 768, ≥ 5× à 390), graisse 400, interlettrage négatif, un ou deux mots.
            Rôle : wordmark, nom des quatre pièces, un titre par page. Jamais corps, label, bouton, swap décoratif.
Borrow 2  : Aesop — barre sombre pleine = seule action primaire ; contrôles secondaires filaires 1 px ;
            sélection en radios texte ; détails repliables « + » sous le bouton ; triade de confiance ;
            « Les autres pièces » en rangée. Rôle : la barre sombre ne sert qu'à l'achat ; rien d'autre n'est plein.
Role rules: hairline sienna 25 % = bordure de champ, séparateur de liste, radio — jamais décor ;
            espresso plein = Ajouter au panier, Commander, Payer — uniquement ; display = noms et un titre par page.
Media     : réels (MANIFEST) — boucle hero-net (webm/mp4 + posters 16:9, 3:4, 9:16), boucle porte-festons,
            macro nacre, 4 satin-stills 3:4, 8 vues fiche, fil F1–F6 + seq-1…5. Aucune génération nécessaire.
Reject    : petite photo centrée sur sable ; texte fantôme centré ; « une phrase par écran » ; bande de perles
            > 14 % du viewport ou comme sujet ; pilules, cartes, ombres, dégradés, arrondis, icônes décoratives,
            hairlines en décor ; serif décoratif sur un mot, italique de chaleur, superlatifs, capitales en titre ;
            grille 4 colonnes de vignettes 300 px ; toute couleur hors axe ambre ; tout pixel #fff / #000.
Tokens    : sable #f2e7dd chrome · espresso #2b1408 encre · hairline sienna 25 % · CTA plein espresso/sable ·
            secondaire 1 px encre 35 % · radius 0 · ombre aucune · Bodoni Moda 400 (display, opsz) ·
            Hanken Grotesk 400/500 (texte) · masthead clamp(88 px, 12.5 vw, 168 px) · nom 64 (48/44) ·
            titre 96 (64/56) · corps 15 · UI 12 capitales +0.12 em · prix tabulaires.
```

Refusés (vus) : D.S. & Durga (théâtral, dense), Ssense (blanc froid, multi-marques), ddna (texte fantôme
centré = le piège V2), entire studios (micro-UI monospace), INO (cartes, socles), Emma Lewisham (objet couché :
le fil est un séparateur, jamais un sujet), Julia Krantz, Sequel, Zara, COS.

## Structure des pages

Navigation : gauche « Collection · Matières », centre wordmark (Bodoni 26 px), droite « Panier (n) » ; 12 px
capitales, texte seul. Sur la home elle se pose sur le haut clair du hero en encre (wordmark masqué tant que
le masthead est visible), puis reprend le sable. Ailleurs, collante sur sable.

- **Home** — hero 100 svh (boucle hero-net, poster par viewport ; masthead *Pearls* + légende + lien en bas à
  gauche ; sur téléphone la légende passe sous la photo) → la collection en 2 × 2 (tuile = still 3:4, fondu vers
  la vue portée au survol, nom Bodoni 40, longueur · calibre, prix) → **le fil, une fois** (bande ≤ 13,5 vh,
  scrubbée F2→F5, la tresse au repos ; reduced-motion : F5 statique) → Nacre (macro 1:1 | panneau typographique
  96 px, trois lignes à filets) → Porté (boucle porte-festons 80 vh, légende) → confiance (triade) → pied de page.
- **Collection** — titre 96 px + une ligne, 2 × 2 à grande échelle, triade, couture F5.
- **Fiche** — 50/50 : galerie empilée (still, portée, macro) | colonne d'achat collante (eyebrow, nom 64 px,
  ligne, prix 20 px, longueur en radios → fiche correspondante, barre sombre, « Livraison offerte · Retours 30
  jours », détails « + ») ; triade ; couture F5 ; « Les autres pièces ». Mobile : galerie en carrousel à accroche,
  barre d'achat collante qui s'efface quand le bouton principal est visible.
- **Mini-panier** — volet droit : « n pièces », vignette, ±, retirer, total estimé, « Voir le panier » / « Commander » ;
  état vide avec lien.
- **Panier** — deux colonnes : pièces | récapitulatif (livraison offerte, total, Commander, moyens de paiement).
- **Commande** — 3 étapes linéaires, récapitulatif persistant : e-mail → livraison (code postal → options →
  adresse, téléphone, message cadeau replié) → paiement (interface complète, aucun prestataire) → confirmation
  « Merci. » (numéro, récapitulatif, délai). Panier vidé.
- **Matières** — titre 96 px, trois spreads image | texte (Perles, Soie, Entretien), livraison / paiement /
  conseil, CGV, mentions, couture F5.
- **404** — « Page introuvable. », lien, couture F5.

Motion (refero motion.md) : hover 120 ms, états 200 ms, volet 320 ms, ease-out cubic-bezier(.2,0,0,1) ;
apparitions opacité + 8 px 480 ms une fois ; fondu des tuiles 320 ms ; le fil lié au scroll par rAF, frames
préchargées, coût de dessin p95 0,1 ms. `prefers-reduced-motion` : posters, aucune apparition, F5 statique.

Voix : français, bas-de-casse, noms + matières, ≤ 12 mots, aucun superlatif, l'impératif sur les boutons seulement.
