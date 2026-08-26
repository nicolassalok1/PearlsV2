# Pearls V2 — Briefs de génération (stage 3b · Imagerie Higgsfield)

Livrable de l'étape 0 du rework (`REWORK-HIGGSFIELD.md`, ledger §E). Un brief par actif, au format
« asset lock » de refero-design (rôle · slot · direction · à éviter) + la loi projet : **la première
phrase de chaque prompt = composition + échelle des objets**. Sujet partout : **colliers de perles
classiques** (E0). Aucune photo du moodboard n'entre dans une génération ; aucune référence avec
visage. Les prompts sont en anglais (langue des modèles) ; tout le reste en français.

Chaîne par actif (ne rien sauter) : brief → génération → `python resille/tools/check.py <png>` (3 tests
auto) + tests manuels DNA → retouche documentée → détourage / variantes / vidéo → `imagerie/MANIFEST.md`.

## 0. Bloc DNA commun (collé en fin de chaque prompt image)

```
Warm single key light from the upper right; the light dies downward — the top band of the frame is the
brightest zone, the bottom quarter the darkest. One amber world: warm amber skin or warm sand as the only
ground, whites blushed five percent off pure (#fce1cc), no chromatic accent, no cold grey, no red, blue
or green. Pearls are round, calibrated, matte-silk nacre with one soft specular each; the lower third of
every bead reflects amber; beads sit tangent along the strand with no gaps; one bead size per strand.
No metal parts exist in the scene: no clasp, no spacer, no chain, no ring, no jewel other than pearls.
No face, no hair, no studio backdrop, no horizon, no fabric other than crushed ivory silk where stated.
Fine skin grain kept. No text, no watermark, no film frame, no border, no vignette.
```

Négations à répéter telles quelles (leçon du run 1) : *no clasp*, *no metal parts exist in the scene*,
*no film frame, no border*. Recadrer 4-9 % si Soul 2.0 pose un liseré ; basculer sur `nano_banana_pro`
si une composition stricte n'est pas obéie après deux essais.

Échelles de perles (DNA Bead scales, Ø en % de la largeur du cadre) : **S 1,7 % · M 2,6 % · L 4,2 %** —
une échelle par rang ; le prompt nomme l'échelle en clair (« each pearl about 2.6 % of the frame width »).

---

## 1. L'objet-fil — F1 à F6 (E1, E2)

**Asset lock commun**
- Rôle : objet-fil, six états au repos (A3), détourés (PNG alpha) ; F5 = le weird move.
- Slot : bande réservée pleine largeur, calque fixe ; générés en 16:9 2K, recadrés à la bande (tiers horizontal central).
- Direction : UN collier — la Princesse 45 cm, perles rondes Ø 8 mm (M = 2,6 % du cadre), soie nouée, boucle continue **sans fermoir** — à plat sur un sable mat uni `#f2e7dd`, vue du dessus, caméra verrouillée, clé haut-droite, ombre portée douce et courte. Le collier reste **dans le tiers horizontal central** du cadre à tout moment (le recadrage en bande en dépend).
- À éviter : fermoir, métal, deux colliers, perles dispersées, perspective, main, tissu, vignette, ombre longue.
- Modèle : `nano_banana_pro`, 16:9, résolution 2k · F1 seul, puis **F1 en `image_references` de F2→F6** (même collier, même lumière).
- Tests : `check.py` (les 3 auto) · bead-scales (une seule échelle) · braid-once (F5 seul tressé) · no-metal · « inside the central third » (mesure : bbox du collier dans [33 %, 67 %] de la hauteur).
- Après validation : `remove_background` (image) → PNG alpha → `imagerie/fil/F1..F6.png`.

| ID | Prompt (première phrase = composition + échelle) |
|---|---|
| F1 croisement | `A single classic pearl necklace — a seamless continuous loop of calibrated round pearls, each pearl about 2.6 % of the frame width, knotted on silk, no clasp — lies flat on a plain matte sand-coloured ground (#f2e7dd), seen straight from above, laid out across the full width of the frame inside its central horizontal third: the two runs of the loop cross each other exactly once at the centre of the frame, forming a flat shallow X, and both runs leave the frame at the left and right edges.` + bloc DNA |
| F2 ligne | `The same single classic pearl necklace (calibrated round pearls, each about 2.6 % of the frame width, knotted silk, no clasp) lies flat on the same plain matte sand-coloured ground, seen straight from above, as one taut straight horizontal line of pearls running edge to edge across the exact vertical centre of the frame — a single run, the rest of the loop out of frame, no crossing, no curve.` + bloc DNA |
| F3 feston | `The same single classic pearl necklace lies flat on the same plain matte sand-coloured ground, seen straight from above, as one shallow festoon: a single U-shaped swag entering at the left edge, dipping to its lowest point at the centre of the frame and leaving at the right edge, the whole swag inside the central horizontal third of the frame; pearls about 2.6 % of the frame width, no clasp.` + bloc DNA |
| F4 festons | `The same single classic pearl necklace lies flat on the same plain matte sand-coloured ground, seen straight from above, snaking into four parallel shallow festoon swags stacked vertically and joined at the frame edges, evenly spaced, all four inside the central horizontal third of the frame; pearls about 2.6 % of the frame width, no clasp, one strand only.` + bloc DNA |
| F5 tresse | `The same single classic pearl necklace lies flat on the same plain matte sand-coloured ground, seen straight from above, its two runs twisted around each other into one two-ply braided rope of pearls — a double helix, five or six twists across the full width of the frame, inside the central horizontal third; pearls about 2.6 % of the frame width, no clasp; this is the only place the strands entwine.` + bloc DNA |
| F6 dénoué | `The same single classic pearl necklace lies flat on the same plain matte sand-coloured ground, seen straight from above, as one relaxed open strand entering at the left edge at the vertical centre and running out of the frame at the right edge a little lower, a loose gentle curve, no crossing, no braid, the rest of the loop out of frame; pearls about 2.6 % of the frame width, no clasp.` + bloc DNA |

## 2. Transitions du fil — V1 à V5 (E1)

- Rôle : séquences scrubbées entre états (MOTION §1bis). Slot : bande, 30 frames par transition.
- Modèle : `kling3_0`, mode `pro`, 5 s, `sound: off`, 16:9, `start_image` = F(k) validé, `end_image` = F(k+1) validé (job ids). Coût 8,75 cr/clip.
- Prompt (identique pour les cinq) : `Locked top-down camera, no zoom, no pan, no cut. The same single pearl necklace slides on the same plain matte sand ground from its first arrangement into its final arrangement in one slow, continuous, even movement, the strand staying inside the central horizontal third of the frame the whole time; nothing else moves, appears or changes; no hands, no shadow other than the necklace's own soft shadow; the ground stays perfectly still and evenly lit.`
- Après génération : `remove_background` (vidéo) → PNG alpha par frame ; secours luma key sur sable ; extraction `sandbox_exec` (ffmpeg, 30 frames réparties, recadrage à la bande, webp q80) → `imagerie/fil/seq-k/`.
- Tests : `check.py` sur les frames 25/50/75 % · braid-once (V4 construit la tresse, V5 la défait — aucune autre transition n'entrelace) · le collier ne quitte pas le tiers central (bbox par frame) · nombre de rangs constant = 1.

## 3. Chapitre 1 — hero H1, portraits H1p / H1m, boucle VH1 (E0, E3, E5)

**Asset lock** — Rôle : hero `net` du chapitre 1. Slot : plein viewport 16:9 (desktop) · 3:4 (768) · 9:16 (390). Direction : le filet Résille fait de **sautoirs classiques portés croisés** sur un dos nu ; losanges serrés et lumineux en haut, festons ouverts et sombres en bas (Net-to-festoon) ; pas de visage ; aucune photo du moodboard. À éviter : harnais cousu, fermoirs, tissu, visage, cadre pellicule, fond studio.
- Modèle H1 : `soul_2`, 16:9, quality 2k (peau) — recadrage 4-9 % si liseré. H1p / H1m : `nano_banana_pro` 3:4 et 9:16, `image_references` = H1 validé.
- Tests : `check.py` · mesh-gradient (ouvertures qui triplent de haut en bas — mesure : hauteur médiane des losanges par tiers) · nacre-band 20-30 % · no-metal · void 4-8 % biaisé bas.

| ID | Prompt |
|---|---|
| H1 | `A bare upper back seen from directly behind fills the frame edge to edge, wearing five to seven classic long pearl necklaces of calibrated round pearls on knotted silk, crossed over one another so that together they form a net over the skin: small tight diamonds across the shoulders at the top of the frame, the openings roughly tripling in size toward the bottom where the strands hang as loose parallel festoons; strands cross at about sixty degrees and bunch into bright knots where they meet; two bead sizes only, about 1.7 % and 2.6 % of the frame width, one size per necklace; no clasps visible anywhere; no garment, no hair, no face.` + bloc DNA |
| H1p / H1m | `Recompose the reference scene for a vertical frame: the same bare back from behind, the same crossed classic pearl necklaces forming a net, the same light; the tight diamonds fill the upper half and the festoons open through the lower half so the openings grow from top to bottom across the whole vertical frame; no clasps, no face, no garment.` + bloc DNA (`image_references` = H1) |
| VH1 | `kling3_0`, 5 s, silencieux, 16:9, **start_image = end_image = H1** (boucle parfaite) : `Locked camera, no zoom, no pan, no cut. The back takes one slow breath and settles back; the single warm key light drifts a few degrees and returns, so the shadows of the pearl strands slowly redraw across the skin and the pearls catch and release their small speculars. No new element appears, nothing enters the frame, the ground does not move; the clip ends exactly on its first frame.` |

## 4. Chapitre 2 — macro M2 (validé) et portrait M2p (E5)

- M2 = `site/public/img/macro-nacre.jpg`, vert au run 1, conservé (un rang sur la peau : déjà un collier).
- M2p : `nano_banana_pro`, 9:16, `image_references` = M2 : `Recompose the reference macro for a vertical frame: one strand of calibrated round pearls, each pearl about 4.2 % of the frame width, lying diagonally across bare amber skin with visible skin grain, the strand entering top-left and leaving bottom-right, silk knots visible between the pearls, no clasp.` + bloc DNA. Tests : `check.py` · nacre-band.

## 5. Chapitre 4 — porté P4, portraits P4p / P4m, boucle VP4 (E0, E3, E5)

**Asset lock** — Rôle : frame `festoon` du chapitre 4 (remplace `porte-festons.jpg`, D5). Slot : 16:9 · 3:4 · 9:16. Direction : rangs classiques superposés en festons parallèles épousant une épaule / un dos ; registre blush vers le bas ; poche de vide < 8 % sur un bord. À éviter : embouts, fermoirs, moiré, bandes noires, visage, vêtement.
- Modèle : `soul_2` 16:9 (P4) ; `nano_banana_pro` 3:4 et 9:16 avec P4 en `image_references` (P4p, P4m).
- Tests : `check.py` · no-metal · nacre-band · void ≤ 8 % · rangs parallèles 4-6 (comptage).

| ID | Prompt |
|---|---|
| P4 | `A bare shoulder and upper back seen from a three-quarter rear angle fill the frame, wearing four to six classic pearl necklaces of increasing lengths, layered so they hang as parallel festoon swags curving around the shoulder blade, the lowest rows falling toward the bottom of the frame; calibrated round pearls about 2.6 % of the frame width, one size per necklace, knotted silk; the swags stack evenly, never crossing; a dark warm pocket of shadow under eight percent of the frame along one lower edge; no clasps visible, no garment, no hair, no face.` + bloc DNA |
| P4p / P4m | `Recompose the reference scene for a vertical frame: the same shoulder and back, the same layered classic pearl necklaces as parallel festoons, the rows spread through the full height so the lowest swag reaches the bottom quarter of the frame; no clasps, no face, no garment.` + bloc DNA (`image_references` = P4) |
| VP4 | `kling3_0`, 5 s, silencieux, **start = end = P4** : même prompt que VH1 (respiration, dérive de la clé, ombres qui se redessinent ; rien d'autre ne bouge ; fin sur la première frame). |

## 6. Produits — satin-stills S1 à S4 (E6)

**Asset lock** — Rôle : archétype `satin-still` (ch-3, /collections, PDP vue 1). Slot : 3:4. Direction : la pièce en boucle ouverte sur soie ivoire froissée, clé chaude haut-droite, ombre photographiée douce autorisée ; **la boucle tournée pour que l'attache soit hors champ** ; échelle reprise des satin-stills verts du run 1 (« occupying about fifteen percent of the frame »). À éviter : fermoir, métal, deux pièces, main, cadre pellicule.
- Modèle : `nano_banana_pro`, 3:4, 2k. Tests : `check.py` · no-metal · nacre-band · une seule pièce.

| ID | Pièce | Prompt |
|---|---|---|
| S1 | Ras-du-cou 40 cm | `A classic 40 cm pearl choker of calibrated round pearls (about 8 mm) on knotted silk rests in one relaxed open loop on smooth crushed ivory silk satin, the piece occupying about fifteen percent of the frame, the loop turned so that no clasp or metal is visible; warm key light from the upper right, one soft photographed shadow.` + bloc DNA |
| S2 | Princesse 45 cm | `A classic 45 cm princess-length pearl necklace of calibrated round pearls (about 8 mm) on knotted silk rests in one relaxed open loop on smooth crushed ivory silk satin, the piece occupying about fifteen percent of the frame, the loop turned so that no clasp or metal is visible; warm key light from the upper right, one soft photographed shadow.` + bloc DNA |
| S3 | Double rang 42/45 cm | `A classic double-strand pearl necklace — two rows of calibrated round pearls of slightly different lengths, each row one bead size — rests in one relaxed open double loop on smooth crushed ivory silk satin, the two rows lying parallel and tangent, the piece occupying about fifteen percent of the frame, turned so that no clasp or metal is visible; warm key light from the upper right, one soft photographed shadow.` + bloc DNA |
| S4 | Opéra 80 cm | `A classic 80 cm opera-length pearl necklace of calibrated round pearls (about 7.5 mm) on knotted silk rests in one long relaxed open loop folded once on smooth crushed ivory silk satin, the piece occupying about fifteen percent of the frame, the loop turned so that no clasp or metal is visible; warm key light from the upper right, one soft photographed shadow.` + bloc DNA |

## 7. PDP — vues portées et macros Q1 à Q8 (E4)

**Asset lock** — Rôle : vues 2 et 3 du rail PDP. Slot : 3:4. Direction : (a) le collier porté, cadré **sous le menton** — base du cou, clavicules, haut de la poitrine, épaules nues — aucun visage ; (b) macro du même collier sur la peau, nœuds de soie visibles. `image_references` = S-n validé (même collier). À éviter : visage, lèvres, vêtement, fermoir, autre bijou.
- Modèle : `nano_banana_pro`, 3:4, 2k. Tests : `check.py` · no-face (contrôle visuel) · no-metal · nacre-band.

| ID | Pièce | Prompt |
|---|---|---|
| Q1a / Q1b | Ras-du-cou | (a) `The reference pearl choker worn on a bare neck seen from the front, framed from just below the chin down to the top of the chest so that only the neck, collarbones and bare shoulders are in frame — no face — the choker sitting at the base of the neck, pearls about 2.6 % of the frame width, no clasp visible.` + bloc DNA · (b) `Extreme macro of the reference choker's pearls and silk knots resting on bare amber skin, each pearl about 4.2 % of the frame width, skin grain visible, no clasp.` + bloc DNA |
| Q2a / Q2b | Princesse | (a) même gabarit, `the necklace falling just below the collarbones` · (b) même macro |
| Q3a / Q3b | Double rang | (a) même gabarit, `the two rows lying parallel across the collarbones, the lower row a little longer` · (b) même macro, `the two rows tangent` |
| Q4a / Q4b | Opéra | (a) même gabarit cadré un peu plus bas, `the long strand falling to the sternum, framed above the bust, no face` · (b) même macro |

## 8. Réutilisations

- B5 (ch-5) = F5 · D6 (ch-6) = F6 — aucune génération.
- Posters vidéo = H1 / P4 (et H1m / P4m sur mobile).

## 9. Ordre d'exécution et arrêts

1. F1 → validation → F2…F6 (référence F1) → `check.py` → **checkpoint Nicolas : les 6 stills, avant toute vidéo** (loi).
2. Détourages → V1…V5 → frames → `check.py` 25/50/75 % → séquences.
3. H1, P4 → `check.py` → H1p/H1m, P4p/P4m → VH1, VP4 → frames → posters. M2p.
4. S1…S4 → Q1…Q8 → `check.py` → **checkpoint Nicolas : toutes les images vertes avant le Build**.

Chaque génération, rejet compris, est consignée dans `imagerie/MANIFEST.md` : actif · modèle · réglages ·
job id · verdict `check.py` (3 valeurs) · tests manuels · retouche · fichier livré.
