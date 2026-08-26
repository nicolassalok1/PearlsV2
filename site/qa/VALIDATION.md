# Pearls V2 — Rapport de validation v2 (Stage 5' — rework imagerie Higgsfield, 2026-08-26)

Rendu réel testé : build de production Next.js 15 servi localement, Playwright / Chromium headless 141
(rendu logiciel, 2 vCPU), viewports 1440×900, 768×1024, 390×844 + contexte `prefers-reduced-motion: reduce`.
Harnais : `site/qa/qa.py` v2 (ledger E8) — rapport brut `site/qa/rapport.json`, captures `validation/v2/`.
Boucle fermée : chaque écart trouvé a été corrigé puis re-testé (§ Écarts) — **aucun écart restant**, verdict
entièrement vert : texte × graphique 0 · fil × photo 0 · check.py 0 rouge sur 188 mesures · wheel non passif 0 ·
fps · reduced-motion · poids · vidéo · sources portrait · débordement.

## Domaine des tests check.py sur le rendu (doctrine v1, précisée pour le Build 4')

Au Build 4', chaque arrêt est une **scène chrome** (sable `#f2e7dd`) qui porte la photographie **entière** (E5) et la
bande du fil. Le plancher de contraste p95−p05 ≥ 150 mesure « l'axe ambre » d'une photographie — sur une scène
chrome il mesure le sable (doctrine v1 : frames chrome jugées sur les tests de leur famille). Règle appliquée, encodée
dans `qa.py` (rien n'est masqué : les trois valeurs sont rapportées pour chaque capture) :

- **frame entière** (arrêts 25/50/75 % de chaque chapitre, franchissements, PDP) : in-palette ≥ 78 %, void ≤ 10 % ;
- **crop photo** (le plus grand média visible à 50 %, la satin-still de la PDP, les frames des boucles vidéo) :
  in-palette ≥ 78 %, **contraste ≥ 150**, void ≤ 10 % ;
- **crop bande** (le fil sur son sable, famille chrome) : in-palette ≥ 78 %, void ≤ 10 %.

## check.py — photographies rendues (crop photo : in-palette · contraste · void)

| Viewport | Frame | in-palette (≥ 78 %) · contraste (≥ 150) · void (≤ 10 %) |
|----------|-------|-----------------------------------------------------------|
| 1440×900 | ch-1 hero (H1 / H1p / H1m) | 88,8 % · 182 · 8,0 % |
| 1440×900 | ch-2 macro (M2 / M2p) | 93,7 % · 187 · 8,1 % |
| 1440×900 | ch-3 satin-still la plus grande | 95,4 % · 153 · 0,0 % |
| 1440×900 | ch-4 porté (P4 / P4p / P4m) | 80,0 % · 173 · 4,6 % |
| 768×1024 | ch-1 hero (H1 / H1p / H1m) | 90,0 % · 173 · 1,6 % |
| 768×1024 | ch-2 macro (M2 / M2p) | 96,5 % · 162 · 8,5 % |
| 768×1024 | ch-3 satin-still la plus grande | 95,4 % · 153 · 0,0 % |
| 768×1024 | ch-4 porté (P4 / P4p / P4m) | 92,6 % · 152 · 0,7 % |
| 390×844 | ch-1 hero (H1 / H1p / H1m) | 92,2 % · 178 · 6,0 % |
| 390×844 | ch-2 macro (M2 / M2p) | 97,0 % · 159 · 7,2 % |
| 390×844 | ch-3 satin-still la plus grande | 95,4 % · 153 · 0,0 % |
| 390×844 | ch-4 porté (P4 / P4p / P4m) | 90,2 % · 163 · 2,9 % |
| 1440×900 | PDP — satin-still Princesse (S2) | 99,5 % · 154 · 0,0 % |

Boucles vidéo (E3, E8) — frame rendue du `<video>` (VP9 1440 px) à 25 / 50 / 75 % de sa durée :

| Boucle | 25 % | 50 % | 75 % |
|--------|------|------|------|
| ch-1 boucle VH1 | 84,5 % · 174 · 2,0 % | 84,8 % · 174 · 2,0 % | 84,1 % · 174 · 2,0 % |
| ch-4 boucle VP4 | 80,4 % · 172 · 4,6 % | 79,8 % · 173 · 4,5 % | 80,0 % · 173 · 4,6 % |

## check.py — le fil rendu (crop bande)

- **États au repos**, 54 crops (6 chapitres × 3 arrêts × 3 viewports) : in-palette 97,6–99,5 % · void ≤ 0,0 % · contraste 76–155.
- **Transitions scrubbées**, 45 crops (5 transitions × t = 0,25 / 0,5 / 0,75 × 3 viewports) : in-palette 85,9–99,3 % · void ≤ 0,0 % · contraste 69–155.

| Transition (1440×900) | t = 0,25 | t = 0,5 | t = 0,75 |
|------------------------|----------|---------|----------|
| F1→F2 | 98,5 % · 130 · 0,0 % | 98,2 % · 128 · 0,0 % | 99,3 % · 134 · 0,0 % |
| F2→F3 | 99,3 % · 134 · 0,0 % | 99,1 % · 133 · 0,0 % | 99,2 % · 126 · 0,0 % |
| F3→F4 | 98,7 % · 122 · 0,0 % | 97,7 % · 143 · 0,0 % | 96,7 % · 141 · 0,0 % |
| F4→F5 | 93,7 % · 138 · 0,0 % | 92,2 % · 151 · 0,0 % | 97,9 % · 148 · 0,0 % |
| F5→F6 | 97,9 % · 155 · 0,0 % | 98,9 % · 138 · 0,0 % | 99,1 % · 130 · 0,0 % |

- **Frames entières**, 70 captures (arrêts + franchissements + PDP, 3 viewports) : in-palette 94,4–99,6 % · void ≤ 3,6 % · contraste 21–190 — le contraste
  d'une scène chrome mesure son sable (domaine ci-dessus) ; in-palette et void sont verts partout.

## Contrôles scroll (loi projet, E8)

- **Texte × tout calque graphique (`img`, `picture`, `video`, `canvas`, `svg`) : zéro chevauchement** à 0/25/50/75/100 %
  de chacun des 6 chapitres, aux 3 franchissements de chaque transition (t = 0,25 / 0,5 / 0,75 — au milieu des fondus
  séquentiels), sur PDP, collections et checkout, aux 3 viewports (hit-test DOM avec rects visibles — clips
  `overflow` — et fonds opaques exclus).
- **Fil × photo : zéro pixel partagé** (`[data-fil-bande]` × `img`/`video`) à tous ces arrêts (E2).
- **Scroll natif partout** : 12 listeners `wheel`/`touchmove`, tous passifs ; aucun snap, aucun hijack ;
  le fil est scrubbé sur `scrollY` (rAF, zéro re-render React par frame).
- **60 fps au scrub** (3 passes de 600 pas sur toute la page, boucles vidéo en lecture, verdict sur la médiane des p95) :
  **p50 16,7 · p95 18,7 · max 57 ms, 8 frames > 20 ms** sur 599 — passes :
  p50 16,7 / p95 18,7 / max 54,1 ms, 8 frames > 20 ms · p50 16,7 / p95 18,7 / max 57 ms, 8 frames > 20 ms · p50 16,7 / p95 19 / max 50,4 ms, 10 frames > 20 ms. Plancher de l'environnement (page vide) : p95 16,9 ms ; les frames > 20 ms se concentrent aux
  franchissements (premier composite du cadre entrant, lecture logicielle des boucles) — rendu logiciel sans GPU.
- **Lecture vidéo** : ch-1 joue au chargement (True), tout est en pause au chapitre 3 (True),
  ch-4 joue une fois actif (True) ; `preload="none"` tant que le chapitre est loin.
- **prefers-reduced-motion = page complète statique** : scène absente (True), 0 balise vidéo,
  6 bandes statiques (une par chapitre, tresse du chapitre 5 incluse), 0 canvas,
  0 frame de séquence chargée (`validation/v2/reduced-full.webp`).

## Poids (E8)

- **Au-dessus du pli** (chargement, avant tout défilement, boucle du hero comprise) : **1,22 Mo**, 28 requêtes
  (budget ≤ 2,5 Mo) ; 4 images de cadres lointains sans source ; 0 frame de séquence avant le premier défilement.
- **Après un parcours complet** (6 chapitres, 5 transitions, boucles) : 6,28 Mo dont séquences du fil 3,90 Mo
  (150 frames webp 1920×454) et vidéo 0,50 Mo (VP9 webm 1440 px : hero 456 Ko, porté 174 Ko ; H.264 en repli).

## Responsive (390×844 tactile, 768×1024)

- **Sources portrait générées** (E5) : `-m.webp` (9:16) à 390 → hero-net-m.webp, macro-nacre-m.webp, porte-festons-m.webp ;
  `-p.webp` (3:4) à 768 → hero-net-p.webp, macro-nacre-p.webp, porte-festons-p.webp ; 0 balise vidéo aux deux largeurs (poster = still validé).
- **Débordement horizontal : 0 px** sur home, PDP et checkout aux deux largeurs.
- **3 tailles par frame** : [15, 18, 30] (home/PDP/collections 1440), [12, 15, 26] à 390, [13, 16, 27] à 768 — display ≈ 1,7× body.
- Bande du fil à 390 : `min(37,8 vw, 30 svh)`, zoom ×1,6 (échelle des perles DNA conservée).

## Écarts trouvés puis corrigés (traçabilité de boucle v2)

1. **Voix de tête du chapitre 3 sous le header** : `--header-h` valait 3,4 rem alors que le header mesurait 79 px →
   header à hauteur exacte `calc(2·s2 + 1,7 rem)`, zones de la scène calées dessous.
2. **Rail sur la bande du fil** (le dernier point du rail chevauchait le haut de la bande) → rail centré dans la
   zone haute (`header + haut-h / 2`), jamais sur la bande (E2).
3. **Poids au-dessus du pli 3,29 Mo** : tous les cadres chargeaient leurs sources dès le chargement, poster 2560 +
   picture 1440 en double → sources posées seulement à ≤ 1 chapitre du chapitre de charge (`data-differe` sinon),
   poster = source 1440, séquence 1 préchargée au premier défilement → 1,2–1,7 Mo.
4. **Séquence chargée sous reduced-motion** (30 requêtes) : la scène (HTML servi) démarrait sa boucle avant d'être
   remplacée → boucle et préchargements gardés par `matchMedia` ; 0 requête.
5. **Sources portrait lues à vide** : relevé après le parcours (cadres lointains sans source) → relevé chapitre par
   chapitre, au cœur de chacun.
6. **Arrêts pris pendant un défilement lisse** (`scroll-behavior: smooth` du rail) → défilement instantané dans le
   harnais : chaque capture est prise exactement à l'arrêt annoncé (leçon v1 appliquée pour de bon).
7. **Vidéo non décodée par Chromium headless** (pas de H.264) : `ch1_joue` valait vrai sans lecture réelle → test
   durci (`currentTime > 0`) + rendition **VP9 webm** (source première, mp4 en repli) ; frames rendues vérifiées.
8. **p95 à 20,2 ms** (frames > 20 ms aux franchissements) : re-paint du cadre entrant (`visibility`) et recalcul de
   style par frame (`getComputedStyle` dans la boucle de dessin, `style.opacity` réécrite même inchangée) →
   cadres en calques (`will-change: opacity`, `inert` + `pointer-events` au lieu de `visibility`), zoom lu au
   dimensionnement, mutations DOM seulement au changement, sources posées au cœur du chapitre (pas au
   franchissement), décodage anticipé (`img.decode()`) → p95 18,5–19,0 ms.
9. **Crop photo absent du rapport** après une évolution du harnais (bloc déplacé dans la boucle des franchissements)
   → replacé ; 13 crops photo présents.

## Weird move

Une tresse par page : F5 n'existe qu'au repos du chapitre 5 ; F4→F5 la construit, F5→F6 la défait (frames scrubbées) ;
en reduced-motion, la bande statique du chapitre 5 seule la porte. Aucun produit ne s'appelle « tresse » (E6).

## Ce que ce rapport ne couvre pas

Mesures prises sur un rendu logiciel (pas de GPU) : les p95 réels sur machine cliente sont attendus meilleurs, pas
pires. Les vues 9:16 des boucles vidéo ne sont pas engagées (mobile = poster, MOTION.md §2bis). Prix et calibres
de `pieces.ts` : gabarits à confirmer par Nicolas (E6).

## Annexe — rapport v1 (run 1, 26/08 matin, avant le rework — conservé, déprécié)

Rendu réel testé : build de production Next.js servi localement, Playwright/Chromium 1440×900.
Boucle fermée : chaque écart trouvé a été corrigé puis re-testé — aucun écart restant.

### check.py (skill resille) sur le RENDU

| Frame | in-palette (≥78 %) | contraste (≥150) | void (≤10 %) |
|-------|--------------------|-------------------|---------------|
| ch-1 hero net | 95,7 % | 215 | 9,5 % |
| ch-2 macro | 92,4 % | 194 | 3,9 % |
| ch-4 porté | 97,9 % | 171 | 1,3 % |
| PDP | 96,7 % | 193 | 3,8 % |

Frames chrome (ch-5, checkout) : jugées sur les tests de leur famille — pôles purs
#fff/#000 = 0,00 % / 0,00 %, in-palette tokens 99,3 %. Le test de contraste p95−p05
est calibré pour les frames photographiques (une frame chrome à encre clairsemée mesure
son fond, pas sa lisibilité) — domaine documenté, pas un écart.

### Imagerie de production (avant intégration)

7 stills générés (Soul 2.0 ×5, Nano Banana Pro ×2 après boucle), tous verts sur les
3 tests auto de `resille/tools/check.py`. Boucle qualité : 3 rounds — rejets pour
fermoir métallique, cadre pellicule, rangs verticaux interdits, tresse absente ;
retouches documentées : recolorisation de 733 px d'embouts dorés (porte-festons),
recadrage des liserés film (baroque, feston), étalonnage d'ombres (macro, rang, tresse).
Aucune photo du moodboard shippée ; aucun visage dans les générations.

### Contrôles scroll (loi projet)

- **Texte sur photo : zéro chevauchement** à 0/25/50/75/100 % de chacun des 6 chapitres
  + PDP + collections + checkout (hit-test DOM texte × images, fonds opaques exclus).
- **Scroll natif partout** : zéro listener `wheel`/`touchmove` non-passif (audit runtime
  instrumenté) ; aucun snap, aucun hijack ; le fil est scrubbed sur la position native.
- **60 fps au scrub** : 239 frames mesurées pendant un scrub continu de la page —
  p50 16,7 ms · p95 16,9 ms · 1 frame > 20 ms.
- **prefers-reduced-motion = page complète statique** : fil scrubbed démonté, 6 fils
  statiques rendus (un par chapitre, tresse du chapitre 5 incluse), toutes les
  révélations visibles (opacité 1), défilement du rail en `auto`.

### Typographie & chrome

3 tailles par frame [15 / 18 / 30 px], display = 1,67× body (borne 1,6–1,8), une seule
graisse 350, zéro box-shadow/text-shadow (grep + styles calculés), pilule = seul radius.
Header opaque sable : les caractères ne chevauchent jamais la photographie, à aucune frame
(l'emprunt ORYZO « header transparent sur hero » est rejeté au profit de la loi projet).

### Weird move

Une tresse par page : le fil invité ne s'entrelace qu'aux abords du chapitre 5
(opacité en cloche, scrubbed) ; en reduced-motion, l'état tresse est rendu statiquement
au chapitre 5 seulement. La pièce « La Tresse » porte le move côté produit.

### Responsive (passe 2 — 390×844 tactile et 768×1024)

- **Texte sur photo : zéro chevauchement** aux mêmes arrêts 0/25/50/75/100 % de chaque
  chapitre, sur les deux viewports (hit-test corrigé — voir écart 8).
- **Débordement horizontal : 0 px** sur home, PDP et checkout aux deux largeurs.
- **3 tailles par frame** conservées (12/15/26 à 390, 13/16/27 à 768 — le clamp fluide
  garde le ratio display ≈ 1,7).
- **Zéro erreur JS** aux deux viewports ; hero plein viewport confirmé au DOM
  (section 844 = photo 683 + voix 107 à 390 px).

### Écarts trouvés puis corrigés (traçabilité de boucle)

1. Tailles UA de h1/h2 créaient une 4ᵉ taille par frame → reset `font-size: inherit`.
2. L'état tresse du fil n'existait pas en reduced-motion sur les chapitres chrome →
   fil statique rendu dans les deux familles de chapitres.
3. `macro-nacre` void 11,9 % → étalonnage +2 lifts → 7,9 %.
4. `piece-rang` contraste 136 → vignette anisotrope chaude depuis la source → 162.
5. `piece-tresse` void 12,2 % → lift sienna → 5,1 %.
6. Retouche or trop large sur `porte-festons` (46 % des pixels touchés) → restauration
   depuis la source, masque restreint au bandeau haut (733 px).
7. Galerie PDP : le viewport Embla sans hauteur contrainte empilait les 3 vues (1039 px
   en mobile, 4284 en desktop) → `aspect-ratio: 3/4` sur le viewport, slides à 100 % ;
   vérifié : une vue à la fois, bascule par vignette, aux deux largeurs.
8. Faux positif du harnais mobile : le hit-test relu comme texte brut double-échappait
   le regex d'opacité (le header opaque comptait comme chevauchement) → import du module ;
   leçon annexe : capturer après la fin du smooth-scroll, sinon un chapitre non révélé
   se lit comme un vide.
