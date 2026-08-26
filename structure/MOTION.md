# Pearls V2 — Plan de motion (Stage 2)

Partage d'autorité : ce fichier décide **QUOI bouge et QUAND** (refero, ledger A2-A3-A7).
**Durées et easing appartiennent à la DNA** (`resille/dna.json` → motion) et ne sont jamais
redéfinis ici : hover 200 ms · reveal 700 ms · crossfade 900 ms · easing unique
cubic-bezier(0.16, 1, 0.3, 1) · zéro spring/bounce · scrub = position de scroll native, sans durée propre.

## 1. L'objet-fil (scrubbed — lié à la position de scroll)

- Un SVG unique persistant (calque entre le fond et le contenu), path du rang de perles
  morphé entre 6 états : croisement → ligne → feston → festons → tresse → dénoué.
- Pilotage : progression native du scroll (scrub). Jamais de wheel hijack, jamais de snap,
  jamais de durée propre — relâcher le scroll fige le fil où il est (A7).
- Interpolation limitée à `transform`, `opacity`, `stroke-dashoffset` et morph de path
  pré-échantillonné — budget 60 fps du Stage 5.
- La tresse (état 5) n'existe qu'au chapitre 5 : une seule occurrence par page (D3, ban DNA).

## 2. Révélations de contenu (déclenchées — à l'entrée de chapitre)

- Déclencheur : franchissement de seuil de section (IntersectionObserver), une fois par entrée.
- Mouvement : opacity + settle ≤4 % de la hauteur de l'élément, décélération DNA, 700 ms.
- Photographies plein viewport : crossfade 900 ms entre états photographiques d'un chapitre
  à l'autre (ORYZO change d'état par section, A2).
- Ordre dans un chapitre : photo d'abord, bandeau de voix ensuite (+120 ms), labels enfin (+240 ms) —
  l'échelonnement est structurel (refero), le rythme reste dans les durées DNA.

## 3. Micro-interactions (200 ms partout)

- Rail : la perle active grandit d'une échelle Bead scales ; les autres reviennent à la minimale.
- `satin-still` hover : l'image glisse d'un settle ≤2 % ; le prix ne bouge jamais (never_moves : type).
- Pilules (squelette chrome UI) : état par ton de surface, jamais d'ombre ni de scale-pop.
- Drawer panier : translation latérale 700 ms à l'ouverture (reveal), fond assombri par ton de surface.

## 4. Ce qui ne bouge jamais (DNA never_moves + A5)

Le fond sable · la typographie (ni tracking ni graisse animés) · le chrome fixe (header, rail) ·
tout, sous `prefers-reduced-motion`.

## 5. `prefers-reduced-motion` (loi Stage 5)

La page complète en statique, pas une version dégradée : chaque chapitre rend son état final
(objet-fil à l'état du chapitre, contenu révélé, photos posées). Le rail reste fonctionnel
(saut direct sans défilement animé). Aucun crossfade, aucun settle, aucun scrub.

## 6. Contrôles de validation (repris au Stage 5)

Arrêts à 25/50/75 % de chaque chapitre : jamais de texte sur photo à aucune frame ·
scrub 60 fps · scroll natif partout · reduced-motion = document complet statique.
