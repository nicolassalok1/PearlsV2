# Pearls V2 — Rapport de validation (Stage 5)

Rendu réel testé : build de production Next.js servi localement, Playwright/Chromium 1440×900.
Boucle fermée : chaque écart trouvé a été corrigé puis re-testé — aucun écart restant.

## check.py (skill resille) sur le RENDU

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

## Imagerie de production (avant intégration)

7 stills générés (Soul 2.0 ×5, Nano Banana Pro ×2 après boucle), tous verts sur les
3 tests auto de `resille/tools/check.py`. Boucle qualité : 3 rounds — rejets pour
fermoir métallique, cadre pellicule, rangs verticaux interdits, tresse absente ;
retouches documentées : recolorisation de 733 px d'embouts dorés (porte-festons),
recadrage des liserés film (baroque, feston), étalonnage d'ombres (macro, rang, tresse).
Aucune photo du moodboard shippée ; aucun visage dans les générations.

## Contrôles scroll (loi projet)

- **Texte sur photo : zéro chevauchement** à 0/25/50/75/100 % de chacun des 6 chapitres
  + PDP + collections + checkout (hit-test DOM texte × images, fonds opaques exclus).
- **Scroll natif partout** : zéro listener `wheel`/`touchmove` non-passif (audit runtime
  instrumenté) ; aucun snap, aucun hijack ; le fil est scrubbed sur la position native.
- **60 fps au scrub** : 239 frames mesurées pendant un scrub continu de la page —
  p50 16,7 ms · p95 16,9 ms · 1 frame > 20 ms.
- **prefers-reduced-motion = page complète statique** : fil scrubbed démonté, 6 fils
  statiques rendus (un par chapitre, tresse du chapitre 5 incluse), toutes les
  révélations visibles (opacité 1), défilement du rail en `auto`.

## Typographie & chrome

3 tailles par frame [15 / 18 / 30 px], display = 1,67× body (borne 1,6–1,8), une seule
graisse 350, zéro box-shadow/text-shadow (grep + styles calculés), pilule = seul radius.
Header opaque sable : les caractères ne chevauchent jamais la photographie, à aucune frame
(l'emprunt ORYZO « header transparent sur hero » est rejeté au profit de la loi projet).

## Weird move

Une tresse par page : le fil invité ne s'entrelace qu'aux abords du chapitre 5
(opacité en cloche, scrubbed) ; en reduced-motion, l'état tresse est rendu statiquement
au chapitre 5 seulement. La pièce « La Tresse » porte le move côté produit.

## Responsive (passe 2 — 390×844 tactile et 768×1024)

- **Texte sur photo : zéro chevauchement** aux mêmes arrêts 0/25/50/75/100 % de chaque
  chapitre, sur les deux viewports (hit-test corrigé — voir écart 8).
- **Débordement horizontal : 0 px** sur home, PDP et checkout aux deux largeurs.
- **3 tailles par frame** conservées (12/15/26 à 390, 13/16/27 à 768 — le clamp fluide
  garde le ratio display ≈ 1,7).
- **Zéro erreur JS** aux deux viewports ; hero plein viewport confirmé au DOM
  (section 844 = photo 683 + voix 107 à 390 px).

## Écarts trouvés puis corrigés (traçabilité de boucle)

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
