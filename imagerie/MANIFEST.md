# Pearls V2 — Manifeste des actifs Higgsfield (stage 3b · Imagerie)

Livrable de l'étape 1-2 du rework (`REWORK-HIGGSFIELD.md`, ledger §E). Chaque ligne = un actif, sa
génération, son verdict `resille/tools/check.py` (**in-palette % / contraste p95−p05 / void %** ; seuils
≥ 78 / ≥ 150 / ≤ 10), ses tests manuels, sa retouche documentée et le fichier livré. Tout ce qui a été
rejeté est consigné en fin de document. Sujet partout : colliers de perles classiques (E0).
Aucune photo du moodboard n'est entrée dans une génération ; aucune référence avec visage.

Convention `check.py` sur les frames chrome (fil sur sable) : le test de contraste ne s'applique pas
(la frame est un objet sur le fond chrome `#f2e7dd`, le contraste se mesure au viewport rendu, Stage 5) ;
les frames chrome sont jugées sur in-palette, void et pôles purs.

## 1. L'objet-fil — six états plats (E1-E2)

Décision d'exécution (26/08, après essais) : les états sont générés **sur un sable plat uniforme** et non
détourés en PNG alpha — le détourage `remove_background` était inutilisable (F3 49 %, F4 23 % de pixels
opaques ; vidéo = fond noir sans alpha). Chaîne retenue : fond plat → modèle de fond lissé (médiane des bords,
objet rebouché, flou large) → distance couleur → **recalage du fond sur le chrome exact `#f2e7dd`** (gain par
canal sur les ombres, perles à leur couleur native, sable pur = chrome exact) → bande = lignes 29 %–71 %
de la frame 16:9 → 1920×454 (+ 960×227) webp q82. La bande vaut donc **23,6 % de la largeur** du viewport
(hauteur fixée au Build, `MOTION.md` §1bis). Modèle `nano_banana_pro` 16:9 2k, référence image = état
précédent validé ; prompt = `imagerie/BRIEFS.md` §1 + « fond plat uniforme, collier dans le tiers central ».

| État | Job | Extension verticale (perles) | check.py (source) | check.py (bande webp) | Livré |
|---|---|---|---|---|---|
| F1 croisement (X très plat) | `8cf86b93-a4a9-4ca6-9924-4ff249b49f9c` | 36,6–66,0 % | 99,6 / — / 0 | 99,0 / — / 0 | `site/public/fil/F1.webp` |
| F2 ligne | `bfdbb4dc-37f7-42e0-9277-19dbeb8a576f` | 47,3–56,3 % | 99,8 / — / 0 | 99,4 / — / 0 | `site/public/fil/F2.webp` |
| F3 feston plat | `6b24ff26-f8fd-464d-ba3a-7f560e53c37d` | 30,5–69,0 % | 99,6 / — / 0 | 99,1 / — / 0 | `site/public/fil/F3.webp` |
| F4 festons (4 rangs serrés) | `f4fc7f32-b935-42ba-832d-1e4396a7fe1f` | 32,8–68,8 % | 99,0 / — / 0 | 97,6 / — / 0 | `site/public/fil/F4.webp` |
| F5 tresse (weird move, unique) | `43168e53-8125-462d-81be-45cfe772e271` | 43,8–66,3 % | 99,4 / — / 0 | 98,5 / — / 0 | `site/public/fil/F5.webp` |
| F6 dénoué | `90932898-cb83-49dd-9130-1ddef0b67800` | 37,6–64,4 % | 99,8 / — / 0 | 99,5 / — / 0 | `site/public/fil/F6.webp` |

Tests manuels : bead-scales (une seule échelle M ≈ 2,6 % du cadre, constante sur les 6 états) ✔ ·
braid-once (seul F5 entrelace) ✔ · no-metal (aucun fermoir) ✔ · tiers central : tous les états dans
29–71 % ✔. Versions 960 px : `site/public/fil/960/`.

## 2. Transitions du fil — cinq séquences (E1)

`kling3_0` mode pro, 5 s, 16:9, `start_image` = F(k), `end_image` = F(k+1), prompt `BRIEFS.md` §2
(caméra verrouillée, glissement continu, tiers central). Sortie 1928×1076 @ 24 fps, 121 frames ; la
dernière frame = image de fin exacte. Extraction : 30 frames réparties (0 = état k depuis le still,
29 = état k+1 depuis le still, 1–28 depuis la vidéo ; frames 1–3 fondues à 60/45/30 % avec le still pour
gommer le saut de re-rendu de kling), même chaîne de recalage chrome, même bande.

| Transition | Job | Bornes verticales sur 31 frames | check.py frames 25/50/75 % (bande) | Livré |
|---|---|---|---|---|
| V1 F1→F2 | `023b3004-a82e-453b-ba3c-27135298980e` | 36–66 % | 98,6 · 98,3 · 99,3 / void 0 | `site/public/fil/seq-1/00..29.webp` |
| V2 F2→F3 | `099fc272-019b-42fa-91b1-093c0175300a` | 31–69 % | 99,3 · 99,2 · 99,2 / void 0 | `seq-2/` |
| V3 F3→F4 | `a223b516-0cdc-4222-9a0f-91e8dda4e7dd` | 31–69 % | 98,8 · 97,8 · 96,8 / void 0 | `seq-3/` |
| V4 F4→F5 | `5bb7a9ff-06bc-4c23-97c6-7fc3a254dc30` | 33–69 % | 93,9 · 92,6 · 98,0 / void 0 | `seq-4/` |
| V5 F5→F6 | `66321a51-636c-4353-a369-4ab38d6b3db3` | 38–67 % | 98,1 · 99,0 · 99,1 / void 0 | `seq-5/` |

Tests manuels (film-strips 6 frames) : nombre de rangs = 1 collier ✔ · braid-once (V4 construit la tresse,
V5 la défait) ✔ · le collier ne quitte pas la bande ✔ · artefacts : V3 « multiplie » la ligne en rangs
plutôt que de serpenter (lisible en scrub), V4/V5 saut de rendu entre le still et la frame 1 (fondu appliqué).
Erreur de coût consignée : le paramètre `sound` attendait `"off"` (chaîne) — envoyé `false`, les 5 clips ont
été générés avec piste son (≈ 13,7 cr au lieu de 8,75 ; piste retirée à l'extraction).

## 3. Chapitre 1 — hero `net` (E0, E3, E5)

| Actif | Modèle · job | check.py (source → livré) | Retouche | Livré |
|---|---|---|---|---|
| H1 16:9 | `nano_banana_pro` 2k · `62cc3665-0f0b-477c-8da3-34581e9d345f` | 88,6 / 183 / 7,8 | aucune | `site/public/img/rework/hero-net.webp` 2560×1440 (348 Ko) · `-1440` (144 Ko) |
| H1p 3:4 | `nano_banana_pro`, ref H1 · `7f24448c-e72f-4284-b9c8-5f2723271462` | 89,7 / 173 / 1,5 | aucune | `hero-net-p.webp` 1536×2048 |
| H1m 9:16 | `nano_banana_pro`, ref H1 · `4f7b3eb9-291a-40d4-9e78-c23a7fb9fdb6` | 91,9 / 178 / 5,8 | aucune | `hero-net-m.webp` 1080×1920 |
| VH1 boucle | `kling3_0` pro 5 s silencieux, start = end = H1 · `a517aa6e-1dc3-4016-bae3-f8106a9356a0` | frames 30/60/90 : 89,8 / 183 / **10,4–10,9** → 84,0 / 175 / 2,3 | courbes ffmpeg (lift des ombres, r 0→0,078 · g 0→0,043 · b 0→0,020, pivot 0,43) | `site/public/video/hero-net.mp4` 1920×1080 h264 crf 22, 1,47 Mo, sans audio |

Tests manuels : mesh-gradient (losanges serrés en haut, festons ouverts en bas) ✔ · nacre-band ✔ ·
no-metal ✔ · pas de visage ✔ · sujet = sautoirs classiques portés croisés ✔.

## 4. Chapitre 2 — macro (E5)

M2 16:9 = `site/public/img/macro-nacre.jpg` (run 1, vert, conservé).

| Actif | Modèle · job | check.py | Retouche | Livré |
|---|---|---|---|---|
| M2p 9:16 | `nano_banana_pro`, ref M2 (`972db203`) · `abcc7850-3b34-4b1a-90dd-892bfd977703` (v2) | 98,2 / **115** / 1,5 → 97,6 / 160 / 7,3 | poche d'ombre sienna bas-gauche (masque radial r0 0,25 → r1 0,45 ; pixel × 0,12 + sienna × 0,024) — v3a/v3b régénérées avec ombre demandée : void 23–32 %, rejetées | `macro-nacre-m.webp` 1080×1920 (upload retouche `cb9e48e2`) |
| M2 3:4 | recadrage 3:4 calé en bas du M2p retouché (aucune génération) | 96,4 / 163 / 8,4 | — | `macro-nacre-p.webp` 1536×2048 |

## 5. Chapitre 4 — porté `festoon` (E0, E3, E5)

| Actif | Modèle · job | check.py | Retouche | Livré |
|---|---|---|---|---|
| P4 16:9 | `nano_banana_pro` 2k · `b73c287c-81a4-4d74-b5ba-336265dca9d2` | void 10,3 → 4,6 ; livré 81,0 / 171 / 4,5 | lift des ombres +20/11/5 sous lum 110 (upload `5e502657`) | `porte-festons.webp` 2560×1440 (498 Ko) · `-1440` |
| P4p 3:4 | `nano_banana_pro`, ref P4 retouché · `ffab8bd0-3ce9-45b6-b552-509e80cdb498` | 92,6 / 152 / 0,7 | aucune | `porte-festons-p.webp` |
| P4m 9:16 | `nano_banana_pro`, ref P4 retouché · `8a6b0922-64f9-4754-83f7-014464a90bc7` | 90,1 / 164 / 2,8 | aucune | `porte-festons-m.webp` |
| VP4 boucle | `kling3_0` pro 5 s silencieux, start = end = P4 retouché · `c849bb20-823b-44f2-b0c9-0d2590eb633b` | frames 30/60/90 : 80,2 / 173 / 4,8 | aucune | `site/public/video/porte-festons.mp4` 1,15 Mo |

Tests manuels : rangs classiques superposés en festons ✔ · nacre-band ✔ · no-metal ✔ · pas de visage ✔.
Note : la composition obtenue est un décolleté / épaules de face (sous le menton), pas le trois-quarts dos
du brief — acceptée (sujet et loi texte-sur-photo respectés), les variantes portrait suivent la même vue.

## 6. Produits — satin-stills (E6)

`nano_banana_pro` 3:4 2k, prompts `BRIEFS.md` §6. Livrés en 1536×2048 (PDP vue 1) et 768×1024 (grilles).

| Pièce | Job | check.py | Retouche | Livré |
|---|---|---|---|---|
| Ras-du-cou 40 | `fb4fa21b-2fa9-4b1f-9cbd-4a7065d5c6ee` | 95,5 / 153 / 0 | aucune | `img/rework/piece-ras-du-cou.webp` (+ `-768`) |
| Princesse 45 | `52fc835e-e52c-41d7-988d-25eb2248c916` | 99,5 / 154 / 0 | aucune | `piece-princesse.webp` |
| Double rang 42/45 | `cda0a6fd-fb1e-410e-8b9b-8c8d26b3bb57` (v2) | 95,2 / 197 / **17,7** → 92,8 / 177 / 2,3 | lift unique +32/18/8 sous lum 118 (upload `10e58d04`) ; v1 `53af43b2` rejetée (contraste 136) | `piece-double-rang.webp` |
| Opéra 80 | `89763926-f843-4d6a-ada8-93b02078de5d` | 99,3 / **137** / 0 → 97,6 / 172 / 0 | vignette anisotrope sienna s = 0,75 (upload `6823c10b`) | `piece-opera.webp` |

## 7. PDP — vues portées et macros (E4)

`nano_banana_pro` 3:4 2k, `image_references` = satin-still de la pièce ; v2 = high-key (peau plein cadre,
cadre commençant sous la mâchoire). Toute la v1 (void 15–34 % : fonds sombres, menton visible) rejetée.
Livrés en 1536×2048 et 768×1024 sous `site/public/img/pdp/`.

| Vue | Job (v2) | check.py brut → livré | Retouche |
|---|---|---|---|
| Ras-du-cou porté | `5b649c58-bd0e-4526-b8b3-cf4825858f00` | 93,8 / 162 / 10,5 → 93,5 / 154 / 8,4 | lift +12/7/3 sous lum 95 |
| Ras-du-cou macro | `4ee250ed-bf87-435c-8c77-b2ecea3bc38b` | 94,5 / 143 / 0,8 → 94,0 / 152 / 6,1 | poche sienna bas-gauche r0 0,20 |
| Princesse porté | `b2cc91a0-4832-49d4-8bc4-2762f8ef28f6` | 94,5 / 136 / 0,3 → 94,1 / 159 / 5,9 | poche r0 0,24 |
| Princesse macro | `72b72421-9f6d-4ca1-9d3a-1538bb62008f` | 96,8 / 152 / 2,0 | aucune |
| Double rang porté | `d21f4acf-3a6c-4449-9a55-9a74db07a17e` | 95,7 / 150 / 7,8 → 94,3 / 154 / 7,8 | gain hautes lumières × 1,05 au-dessus de lum 160 |
| Double rang macro | `ff0c7e68-94c1-4f14-97e3-3119483c3d10` | 97,8 / 128 / 0,4 → 97,3 / 157 / 4,7 | poche r0 0,20 |
| Opéra porté | `89487976-550d-49ee-97f7-0d47b4fbb2b6` | 93,4 / 147 / 5,2 → 92,6 / 154 / 9,5 | poche r0 0,20 |
| Opéra macro | `80967057-b99d-4fb6-acb4-2fa82460f25a` | 98,5 / 140 / 0 → 97,4 / 165 / 5,9 | poche r0 0,24 |

Tests manuels : no-face (cadres sous la mâchoire, lèvres absentes) ✔ · no-metal ✔ · nacre-band ✔ ·
une seule pièce par vue ✔.

## 8. Rejets (tous consignés)

| Actif | Job | Motif |
|---|---|---|
| F1–F6 v0 (fond dégradé, run 1) | `2c448654`, `55db5789`, `e566c6cb`, `7a75f741`, `1444ce94`, `02c79852` | verts en check.py mais détourage impossible et étendue verticale hors bande → remplacés par les états plats |
| V1–V5 v0 | `761fe73d`, `9e4158f6`, `eb7829fa`, `471b88ee`, `03d339a7` | dérivés des états v0 |
| F4 v0 essai 1 · F5 v0 essai 1 | `b62224ba` · `d04dba1f` | élément métallique suspect · contraste 98, fond hors référence |
| G1/G3/G4/G6 plats v1 | `60c32c9c`, `3b092943`, `ca30889d`, `e04f3719` | étendue verticale 25–77 / 25–88 / 7–92 / 27–77 % (hors bande) |
| F1/F3/F4 plats v2 · F4 v3 « 3 rangs » | `35149148`, `ca1fbe2e`, `32c6bbfd` · `aae870e0` | 33–71 (remplacé par plus plat) / 25–75 / 31–72 / 26–77 % |
| H1 soul_2 · P4 soul_2 | `dcefa745` · `94f4e4d0` | void 20,4 %, festons pendants · in-palette 54,8 %, fond lilas |
| M2p v1 · v3a · v3b | `d6545666` · `41da969b` · `7c0a63d4` | void 14,8 (lift → contraste 142) · void 23,3 · void 32,0 |
| S3 v1 | `53af43b2` | contraste 136 |
| Q1a–Q4b v1 | `be523678`, `a8e4763b`, `99ee6c8d`, `50de4caf`, `ad5d4ed6`, `d0f4cb5a`, `8c9c93b0`, `1ef8732a` | void 14,8–33,8 % (fonds sombres), Q2a contraste 109, mentons visibles |

## 9. Transport (pont jetable) et emplacements

Archives publiées sur le stockage Higgsfield et tirées par `.github/workflows/fetch-assets.yml`
(manifestes `1a34393f` fil · `e447a7b3` img + vidéo · `2bc45c49` PDP ; `66063217` libre) :

| Archive | Contenu | Extraction |
|---|---|---|
| `fil.zip` (`9f5c1bc3`, 5,85 Mo) | F1–F6, seq-1…5 (30 frames), `960/` | `site/public/fil/` |
| `img.zip` (`8568df59`, 5,0 Mo) | hero, porté, macros portrait, satin-stills + `log.json` | `site/public/img/rework/` |
| `video.zip` (`3ef7b223`, 2,6 Mo) | `hero-net.mp4`, `porte-festons.mp4` | `site/public/video/` |
| `pdp.zip` (`f267eded`, 2,5 Mo) | 8 vues PDP × 2 tailles + `log.json` | `site/public/img/pdp/` |

Les sources 2K (PNG) restent sur le stockage Higgsfield (job ids ci-dessus) ; le dépôt ne porte que les
dérivés web. Solde crédits après l'imagerie : voir `REWORK-HIGGSFIELD.md` (en-tête).

Livraison effective (26/08, 11 h 48 UTC) : le pont a tourné une fois (`workflow_dispatch`, commit `38ac11c` sur
`rework-higgsfield`) ; les mêmes archives, téléchargées en parallèle depuis l'espace de travail (le CDN était devenu
joignable), donnent des arbres identiques (`site/public/fil` `7b576e27`, `img/rework` `3bfc1037`, `video` `b991fe40`,
`img/pdp` `de6f230f`). Le workflow est retiré à la clôture.

## 10. Dérivés produits à la validation 5' (sans nouvelle génération)

| Dérivé | Source | Chaîne | Contrôle |
|---|---|---|---|
| `site/public/video/hero-net.webm` (456 Ko) · `porte-festons.webm` (174 Ko) | VH1 / VP4 (`hero-net.mp4`, `porte-festons.mp4`, H.264 1928 px) | ffmpeg libvpx-vp9, CRF 28, 1440×804, 24 fps, sans audio — première `<source>`, mp4 en repli | SSIM 0,986 / 0,983 vs mp4 ; frames rendues à 25/50/75 % : 84,1–84,8 / 174 / 2,0 et 79,8–80,4 / 172–173 / 4,5–4,6 (`VALIDATION.md` v2) |
| `site/public/img/rework/macro-nacre.webp` (222 Ko) | `site/public/img/macro-nacre.jpg` (M2, 1536², validé au run 1, conservé) | Pillow webp q86 | 92,9 % / 188 / 7,8 % (jpg : 92,9 / 187 / 7,9) |
