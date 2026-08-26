# Pearls V2 — Plan de rework imagerie (Higgsfield)

**Statut (2026-08-26) : clos — étapes 0 → 5' livrées, validation v2 entièrement verte sur les actifs réels
(`site/qa/VALIDATION.md`, `validation/v2/`), branche `rework-higgsfield` fusionnée dans `main` (`fcd9dcb`) et en
production sur Vercel (projet `pearls-v2`, https://pearls-v2.vercel.app — déploiement automatique de `main`) ; pont
`fetch-assets` retiré.** Modèle : claude-fable-5. Solde Higgsfield après 3b : **138,95 cr**.
Livré — étape 0 : `structure/LEDGER.md` §E (E0–E8) · `CHAPTERS.md` · `MOTION.md` §1bis, §2bis · `resille/dna.json` amendé
(`PROMPT.md` intact) · `imagerie/BRIEFS.md`. Étapes 1-3 (`imagerie/MANIFEST.md`) : fil F1-F6 + V1-V5 → 6 états et 150 frames
webp en bande sur sable chrome (pas de PNG alpha : la bande est le sable, l'ombre est gardée) · H1 (+p, +m) et VH1 · M2p ·
P4 (+p, +m) et VP4 · S1-S4 · Q1-Q8 — tous verts à `check.py` ; zips + manifestes publiés sur les 4 emplacements du pont.
Build 4' (`site/`) : `Recit` / `FilBande` / `ChapitreCadre` / `PhotoChapitre`, `pieces.ts` 4 colliers × 3 vues
(**prix et calibres = gabarits à confirmer**), `qa.py` v2 ; `structure/CHAPTERS.md` « Build 4' » consigne les placements
constatés (grille ch-3 et blocs ch-5 au-dessus de la bande). Validation 5' : `qa.py` v2 sur le rendu réel — 188 mesures
`check.py` (frames, crops photo, crops bande, frames vidéo rendues) toutes vertes, zéro texte sur graphique à tous les
arrêts et franchissements, fil × photo 0, scroll natif, p95 18,7 ms, reduced-motion statique, 1,2-1,7 Mo au-dessus du
pli, sources portrait servies à 390/768 ; 9 écarts trouvés et corrigés (`VALIDATION.md` v2 § Écarts). Les actifs
validés ont été livrés dans `site/public/` (fil, img/rework, video, img/pdp) — le CDN Higgsfield est finalement
devenu joignable depuis l'espace de travail, le pont Actions n'a servi qu'une fois (commit `38ac11c`) et est retiré.
Ce fichier porte l'état du rework : son en-tête passe à « validé », puis « étape N en cours », puis « clos » —
une session qui lit le dossier reprend ici.

Position dans le pipeline site-conductor : les sorties validées des Stages 1-3 (DNA Résille, ledger,
manifeste) sont **conservées et évoluent par amendements** — rien n'est écrasé. Un stage **3b — Imagerie
(Higgsfield)** est inséré avant le Build ; Build (4') et Validation (5') sont ensuite rejoués sur les
nouveaux actifs. Higgsfield y tient le rôle qu'il aurait dû tenir dès le premier run : **fournisseur
d'imagerie à part entière** — stills, détourages, vidéos, séquences, variantes par viewport — jamais
une source de fonds d'écran.

Brief amendé (Nicolas, 26/08) : « colliers de perles uniquement, classiques et intemporels, rien d'autre
pour l'instant » — portée confirmée : **partout, éditorial compris**.

---

## 1. Diagnostic — pourquoi le site est tombé

Chaque défaut est tracé à la loi qu'il viole ; aucun jugement de goût.

| # | Constat (preuve dans le dossier) | Loi violée |
|---|---|---|
| D1 | **L'objet-fil est un SVG de ronds plats** (`site/components/Fil.tsx`, `stroke-dasharray`), en `position: fixed; z-index: 10` par-dessus les photos ET le texte (`validation/ch-1.png`, `ch-5.png` : la tresse traverse les blocs de confiance, illisibles). | DNA signature « Pearl mirrors skin : specular above, amber below ; shadows redraw the net per frame » — un disque plat n'a ni spéculaire, ni reflet ambré, ni ombre. Deux identités dans une même frame (perle dessinée / perle photographiée) = l'averaging que le pipeline interdit. ORYZO : l'objet-fil est un objet **réel**. |
| D2 | **Zéro vidéo, zéro détourage, zéro séquence.** Higgsfield a produit 7 stills de fond (15 générations : 13 Soul 2.0 + 2 Nano Banana) et rien d'autre. | Launch prompt : « 1 still validé par check.py AVANT toute vidéo » — lu comme « pas de vidéo ». La DNA porte elle-même un motif de mouvement (« shadows redraw the net per frame »). |
| D3 | **PDP : les 3 vues de chaque pièce sont les 3 mêmes images** (`fiche.tsx` : satin + `macro-nacre` + `porte-festons`, quelle que soit la pièce). | Ledger C1 (rail de vignettes = vues DE la pièce) ; brief « construire la confiance » — une PDP qui montre une autre pièce la détruit. |
| D4 | **Mobile = recadrage CSS d'un still paysage** (`validation/mobile-390-home.png` : liseré noir du vêtement, fil vectoriel dans le coin, sable vide sous le hero). | DNA test `mesh-gradient` (« openings grow top to bottom ») est une loi verticale : un portrait doit être composé, pas découpé. |
| D5 | **Stills inégaux** : `porte-festons.jpg` (moiré sur les perles, bandes noires de bord pellicule, embouts métalliques recolorés), `piece-tresse.jpg` (torque ouvert, pas deux rangs entrelacés), `piece-feston.jpg` (lisible comme chaîne dorée). Verts sur les 3 tests auto, faux sur les tests manuels. | DNA bans « No metallics anywhere », test `braid-once`, signature Net-to-festoon. Leçon mémoire : Soul 2.0 colle un look pellicule, ignore « no clasp ». |
| D6 | **Chapitres 5 et 6 : sable vide + fil vectoriel.** Le weird move (tresse) n'existe que comme dessin. | DNA weird move « one per page : a seam, a divider, the scroll-object's turn » — il doit être visible et photographique. |
| D7 | **Harnais QA aveugle** : `qa.py` ne teste le texte que contre `<img>` ; le calque SVG n'est jamais hit-testé → rapport vert sur un chapitre 5 illisible. | Loi Stage 5 « jamais de texte sur photo à aucune frame » + « ne rends jamais un écart avec une excuse ». |
| D8 | **Sujets hors brief** depuis le 26/08 : filet-vêtement cousu au hero, torque, baroque, sautoir de semence. | Brief amendé : colliers classiques et intemporels, partout. |

---

## 2. Higgsfield — rôle, chaîne, outils, coûts

**Chaîne obligatoire par actif** (aucune étape sautée, chaque maillon consigné dans `imagerie/MANIFEST.md`) :

1. **Brief de composition** — première phrase = composition + échelle des objets (loi projet) ; sujet = collier(s) classique(s) ; contraintes DNA en clair (clé unique haut-droite, whites 5 % off pure, « no metal parts exist in the scene », rangs tangents, une échelle par rang).
2. **Still** — `nano_banana_pro` pour toute composition stricte (états du fil, produits, vues PDP : il obéit aux négations, accepte plusieurs `image_references` → cohérence d'un même collier d'un état à l'autre) ; `soul_2` pour les frames peau/éditoriales (hero, porté, macro), avec recadrage 4-9 % des bords si liseré pellicule.
3. **Tests** — `resille/tools/check.py` (in-palette ≥78 %, contraste ≥150, void ≤10 %) + tests manuels de la DNA (nacre 20-30 %, braid-once, mesh-gradient, no-metal). Retouche documentée (masque hue ciblé, étalonnage depuis la source — jamais deux étalonnages cumulés).
4. **Détourage** — `remove_background` (image **et vidéo**) pour l'objet-fil.
5. **Vidéo** — seulement depuis des stills verts : `kling3_0` avec `start_image` + `end_image` (transitions d'état du fil) ou `start_image` seul (boucles ambiantes), 5 s, `sound: off`, caméra verrouillée dans le prompt. `seedance_2_5` en secours uniquement (5× le prix).
6. **Frames** — extraction ffmpeg dans `sandbox_exec`, arrêts 25/50/75 % repassés à `check.py`, export webp par viewport.
7. **Variantes portrait** — génération native 3:4 / 9:16 avec le still validé en `image_references` ; `outpaint_image` en secours. Jamais de recadrage CSS d'un paysage.
8. **Upscale** — `upscale_image` 2K si un still validé est livré sous 1536 px de large.

**Coûts vérifiés par préflight (`get_cost`, 26/08) — solde : 375,94 crédits (plan Max, unlim indisponible)** :

| Outil / modèle | Réglage | Crédits |
|---|---|---|
| `soul_2` still | 2k, 3:4 | 0,12 (affiché 1) |
| `nano_banana_pro` still | 2K / 4K | 2 / 4 |
| `kling3_0` vidéo | 5 s, silencieux, start+end, std / pro | 7,5 / 8,75 |
| `seedance_2_5` vidéo (secours) | 5 s, 1080p, sans audio | 45 |
| `outpaint_image` | par image | 2 |
| `upscale_image` | 2K, par image | 2 |
| `remove_background`, `sandbox_exec` | — | à préflighter à l'étape 1 (pas de `get_cost` exposé) |

---

## 3. Amendements à valider (checkpoint — ton mot avant toute génération)

Chaque amendement cite son autorité ; les décisions structurelles restent à refero-design, les visuelles à la DNA. Rien ici n'est mon opinion.

| # | Amendement | Autorité / source | Effet sur le dossier |
|---|---|---|---|
| E1 | **L'objet-fil est photographique** : UN collier classique, le même qu'un produit du catalogue (lequel : ton brief ; ledger A2 : « le rang, seul objet légitime de la marque »), en 6 états (A3), fourni par Higgsfield — 6 stills détourés + 5 transitions vidéo scrubbées. Le SVG est déprécié. | Conflit visuel → DNA gagne (signature 4) ; ORYZO (objet réel). | `MOTION.md` §1 évolue (ancien texte conservé, marqué déprécié) ; `Fil.tsx`/`FilStatique.tsx` conservés en alias dépréciés, retirés en V3. |
| E2 | **Le fil ne recouvre jamais une photo ni un texte** : il vit sur le sable seul, dans une bande qui lui appartient. Sur les chapitres photo, la bande est entre la photo et la voix ; sur les chapitres chrome (3, 5, 6), une bande pleine largeur entre les blocs. Le placement exact est tranché par refero-design à la reprise du Stage 2. | DNA signature 3, never : « a figure floating on studio ground » (un détourage flottant sur une photo de peau = deux plans) ; loi texte-sur-photo ; structurel → refero. | `CHAPTERS.md` évolue (colonne « bande du fil ») ; `LEDGER.md` section E. |
| E3 | **Vidéo dans les chapitres photo** : hero (ch-1) et porté (ch-4) reçoivent une boucle de 5 s, caméra verrouillée, dont le seul mouvement est la lumière et les ombres du filet ; ch-2 (macro) reste un still (crossfade seul, MOTION §2). Reduced-motion = le poster (still validé). | Quoi bouge → refero (à confirmer) ; comment → DNA (« shadows redraw the net per frame » ; never_moves : le fond ; « never a scale pop » → aucun zoom). | `MOTION.md` §2 évolue. |
| E4 | **PDP : 3 vues propres par pièce** — satin-still, porté (cou/décolleté ou dos, jamais de visage), macro. | Ledger C1 ; brief confiance. | `pieces.ts` : 3 `vues` par pièce ; 8 nouveaux stills. |
| E5 | **Variantes portrait générées** (3:4 tablette, 9:16 mobile) pour chaque frame plein viewport, servies via `<picture>`. | DNA test `mesh-gradient` (loi verticale) ; loi Stage 5 (390/768 réels). | `Chapitre.tsx` : sources par viewport. |
| E6 | **Gamme : 4 colliers classiques** — longueurs canoniques de la joaillerie (fait, pas un goût) : ras-du-cou 40 cm · princesse 45 cm · double rang 42/45 cm · opéra 80 cm. « Baroque », « La Tresse » (torque) et « Feston » (sautoir de semence) sortent du catalogue ; la tresse reste le weird move du fil (DNA), pas un produit. **Noms, longueurs, prix et calibres : ton brief.** | Brief amendé 26/08 ; DNA weird move. | `pieces.ts` réécrit ; 4 satin-stills. |
| E7 | **DNA : note de migration, pas de re-run.** `dna.json` reçoit `meta.amendments[]` (sujet : « classic pearl necklaces worn in number, crossed into a net » remplace « net as sole garment » ; ancienne valeur conservée) et `surface.imagery` évolue. Deux options pour `PROMPT.md` : (a) recompiler la ligne « soul » depuis dna.json (≤2048 octets à re-vérifier, Stage 1 re-validé par toi sur cette ligne seule) ; (b) ne pas toucher `PROMPT.md`, la règle de sujet vit dans `imagerie/BRIEFS.md`. | Loi projet : jamais relancer design-dna sur un moodboard codifié ; faire évoluer, jamais écraser. | `resille/dna.json` ; éventuellement `resille/PROMPT.md`. |
| E8 | **Harnais QA étendu** : hit-test texte × tout calque graphique (`img`, `svg`, `canvas`, `video`, `picture`) ; fil × photo = 0 chevauchement ; `check.py` sur les frames vidéo à 25/50/75 % ; reduced-motion = aucune lecture auto, posters ; budget de poids par chapitre ; captures 390/768 sur actifs portrait. | Loi Stage 5 ; D7. | `site/qa/qa.py`, `VALIDATION.md` v2. |

---

## 4. Inventaire des actifs (shot list)

Sujet partout : colliers de perles classiques — perles rondes calibrées, nacre blanche blushée, soie nouée ; aucun fermoir ni métal dans le cadre (la boucle est tournée pour cacher l'attache) ; aucun visage ; aucune photo du moodboard.

| ID | Emplacement | Archétype DNA | Composition (1re phrase du prompt) | Modèle | Sortie | Tests |
|---|---|---|---|---|---|---|
| F1–F6 | Fil, 6 états (A3) | — (objet) | UN collier classique (le produit choisi en E1) à plat sur sable `#f2e7dd`, vue du dessus, clé haut-droite ; F1 croisement (les deux brins se croisent en X) · F2 ligne tendue · F3 un feston · F4 quatre festons parallèles · F5 les deux brins tressés (le weird move, unique) · F6 dénoué, sortant du cadre à droite. F1 en `image_references` de F2–F6 (même collier). | `nano_banana_pro` 2K, 16:9 | 6 PNG alpha (`remove_background`) | check.py + braid-once + bead-scales (une échelle) |
| V1–V5 | Transitions F1→F2 … F5→F6 | — (objet) | « Locked camera, the same necklace slides from state A to state B on the same ground, nothing else moves. » | `kling3_0` pro 5 s, start+end, silencieux | 5 clips → `remove_background` vidéo (secours : luma key sable) → 30 frames/transition, webp | check.py à 25/50/75 % de chaque clip |
| H1 (+H1p, H1m) | Ch-1 hero | `net` | Plusieurs sautoirs classiques (autant de rangs que la référence `resille.png`) portés croisés sur un dos nu, formant un filet : losanges serrés en haut, festons en bas ; ouvertures qui triplent vers le bas ; lumière qui meurt vers le pied. | `soul_2` (peau) ; portraits `nano_banana_pro` avec H1 en référence | 16:9 · 3:4 · 9:16 | check.py + mesh-gradient + nacre-band + no-metal |
| VH1 | Ch-1 boucle | `net` | H1 en `start_image` ; « locked camera, a breath, the light drifts a few degrees and the strand shadows redraw ». | `kling3_0` 5 s | mp4 + poster = H1 | check.py sur 3 frames |
| M2 (+M2p) | Ch-2 matière | `net` macro | Rang de perles à plat sur la peau, macro, grain visible — `macro-nacre.jpg` validé conservé ; variante portrait générée. | existant + `nano_banana_pro` | 16:9 · 9:16 | déjà vert ; portrait à tester |
| P4 (+P4p, P4m) | Ch-4 porté | `festoon` | Quatre à six rangs classiques de longueurs croissantes portés en festons parallèles (DNA : « festoons stack in 4-6 parallel rows »), dos ou épaule vus de trois-quarts arrière, registre blush ; remplace `porte-festons.jpg` (D5). | `soul_2` | 16:9 · 3:4 · 9:16 | check.py + no-metal + nacre-band |
| VP4 | Ch-4 boucle | `festoon` | P4 en `start_image` ; même consigne que VH1. | `kling3_0` 5 s | mp4 + poster | check.py |
| B5 | Ch-5 confiance | `chrome` + fil | = F5 (tresse) posé dans sa bande, jamais sur le texte. | — | réutilise F5 | text-off-graphic |
| D6 | Ch-6 boutique | `chrome` + fil | = F6 (dénoué). | — | réutilise F6 | idem |
| S1–S4 | Ch-3 + /collections | `satin-still` | Chaque collier en boucle ouverte sur soie ivoire froissée, clé chaude, à l'échelle des satin-stills verts du run 1 ; attache hors champ. | `nano_banana_pro` 2K, 3:4 | 4 jpg | check.py + no-metal |
| Q1–Q8 | PDP (2 vues × 4 pièces) | `festoon` / `net` macro | Porté sans visage (cou/décolleté ou dos) + macro du rang, avec S-n en `image_references` (même collier). | `nano_banana_pro` | 8 jpg 3:4 | check.py |

Total : **25 stills finaux** (6 fil + 3 hero + 1 macro portrait + 3 porté + 4 satin + 8 PDP), **7 clips**, 6 détourages image + 5 vidéo. **Réalisé (voir `imagerie/MANIFEST.md`)** : les états et frames du fil sont livrés en bandes webp sur le sable chrome exact, pas en PNG alpha — le détourage était sans objet (la bande est le sable) et aurait retiré l'ombre portée. Taux de rejet prévu ×2,5 sur les stills (leçons du run 1), ×2 sur les clips.

**Budget estimé** : stills ≈ 25 × `soul_2` (3 cr) + 40 × `nano_banana_pro` 2K (80 cr) = **~83 cr** ; clips 14 × 8,75 = **~123 cr** ; outpaint/upscale ~15 × 2 = **~30 cr** ; détourages à préflighter. **Total ≈ 240 cr sur 375,94** — marge ~135 cr, soit 3 clips `seedance_2_5` de secours au maximum. Tout dépassement est annoncé avant d'être engagé.

**Poids livré** : 150 frames de fil (bande 1440 px, webp ≈ 30 Ko) ≈ 4,5 Mo, chargées paresseusement par paire de chapitres ; 2 boucles mp4 ≤ 1,5 Mo chacune ; posters = stills validés. Au-dessus du pli : ≤ 2,5 Mo.

---

## 5. Séquencement et checkpoints (réels — je m'arrête)

| Étape | Travail | Sortie dans le dossier | Checkpoint |
|---|---|---|---|
| **0 — Amendements** | E1–E8 arbitrés : reprise refero-design pour E2/E3 (placement de la bande, quoi bouge), pièces E6 avec ton brief, note de migration DNA E7. | `structure/LEDGER.md` §E · `CHAPTERS.md` · `MOTION.md` évolués · `resille/dna.json` amendé · `imagerie/BRIEFS.md` (tous les prompts, 1re phrase = composition) | **Toi** : ledger amendé + briefs. |
| **1 — Le fil** | F1–F6 → check.py → détourage. Puis seulement V1–V5 → frames → check.py 25/50/75 %. | `imagerie/fil/` (PNG alpha, séquences) · `imagerie/MANIFEST.md` | **Toi** : les 6 stills verts, montrés AVANT toute vidéo (loi). |
| **2 — Frames éditoriales** | H1 + portraits, P4 + portraits, M2p → check.py → VH1, VP4 → frames → posters. | `imagerie/frames/` · MANIFEST | Rapport check.py (pas de checkpoint bloquant sauf écart). |
| **3 — Produits** | S1–S4, Q1–Q8 → check.py. | `imagerie/produits/` · MANIFEST | **Toi** : toutes les images vertes avant le build. |
| **4' — Build** | Nouveaux composants : `FilSequence` (canvas, scrub sur position native, frames par paire de chapitres, poster = PNG alpha, reduced-motion = poster de l'état du chapitre) · `ChapitreVideo` (`muted playsinline loop`, poster, reduced-motion = poster) · `<picture>` par viewport · `pieces.ts` 4 colliers × 3 vues. 21st.dev : recherche d'un composant « scroll image sequence » — structure/comportement importés, visuel strippé, sinon custom au manifeste. Tokens inchangés. | `site/` · `components/MANIFEST.md` évolué | — |
| **5' — Validation** | `qa.py` v2 (E8) + check.py sur le rendu aux arrêts 25/50/75 % de chaque chapitre (frames vidéo comprises) + reduced-motion statique complet + 60 fps au scrub canvas + budget de poids + 390/768 sur actifs portrait. Boucle jusqu'au vert. | `validation/` (captures v2) · `site/qa/VALIDATION.md` v2 | Rendu final. |

---

## 6. Ce qui ne change pas

Le système DNA (palette, ratios, espace, easing/durées, bans, weird move) ; les décisions A–D du ledger ; les trois imports 21st.dev (Accordéon, Tiroir, Galerie) ; `tokens.css` / `motion-tokens.ts` ; les routes ; le squelette chrome (pilules, hairlines, zéro ombre).

## 7. Risques connus et parades (leçons du run 1 + préflights)

- Soul 2.0 : liseré pellicule → recadrage 4-9 % ; fermoirs → « no metal parts exist in the scene » + composition à attache hors champ ; sinon `nano_banana_pro`.
- Vidéo : mouvement de caméra ou zoom parasite → « locked camera, no zoom, no dolly » ; le modèle change le nombre de perles/rangs entre start et end → un seul collier, F(k) et F(k+1) générés depuis la même référence ; clip rejeté = 8,75 cr perdus, budget prévu ×2.
- Détourage vidéo : scintillement des bords → secours luma key sur sable uni ; en dernier recours, fil = 6 PNG alpha avec crossfade 900 ms (DNA) et translation scrubbée — dégradé documenté, jamais silencieux.
- `kling3_0` n'offre que 16:9 / 9:16 / 1:1 : les frames du fil sont générées en 16:9 puis recadrées à la bande.
- Poids : si le budget est dépassé, on réduit le nombre de frames (30 → 20 par transition) avant de réduire la définition.

## 8. Où vivent les livrables

`imagerie/BRIEFS.md` (prompts) · `imagerie/MANIFEST.md` (actif → modèle, job id, tests, retouches) · `imagerie/fil/`, `frames/`, `produits/` (sources validées) · `site/public/img/` (exports par viewport) · `structure/LEDGER.md` §E · `resille/dna.json` (amendements) · `components/MANIFEST.md` · `site/qa/` · `validation/`.
