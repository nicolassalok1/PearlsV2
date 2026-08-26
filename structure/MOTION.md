# Pearls V2 — Plan de motion (Stage 2)

Partage d'autorité : ce fichier décide **QUOI bouge et QUAND** (refero, ledger A2-A3-A7).
**Durées et easing appartiennent à la DNA** (`resille/dna.json` → motion) et ne sont jamais
redéfinis ici : hover 200 ms · reveal 700 ms · crossfade 900 ms · easing unique
cubic-bezier(0.16, 1, 0.3, 1) · zéro spring/bounce · scrub = position de scroll native, sans durée propre.

## 1. L'objet-fil (scrubbed — lié à la position de scroll)

> **Déprécié le 2026-08-26 (ledger E1-E2)** : le SVG morphé ci-dessous est remplacé par la séquence
> photographique du §1bis. Conservé pour traçabilité ; `Fil.tsx` / `FilStatique.tsx` restent en alias
> dépréciés jusqu'en V3. Le pilotage natif (scrub, aucun hijack, aucune durée) reste la loi.

- Un SVG unique persistant (calque entre le fond et le contenu), path du rang de perles
  morphé entre 6 états : croisement → ligne → feston → festons → tresse → dénoué.
- Pilotage : progression native du scroll (scrub). Jamais de wheel hijack, jamais de snap,
  jamais de durée propre — relâcher le scroll fige le fil où il est (A7).
- Interpolation limitée à `transform`, `opacity`, `stroke-dashoffset` et morph de path
  pré-échantillonné — budget 60 fps du Stage 5.
- La tresse (état 5) n'existe qu'au chapitre 5 : une seule occurrence par page (D3, ban DNA).

## 1bis. L'objet-fil photographique (E1-E2 — remplace §1, scrubbed)

- **Six états = six stills détourés** (PNG alpha, Higgsfield → `remove_background`) d'un seul collier,
  la Princesse ; **cinq transitions = cinq séquences de frames** extraites de vidéos `kling3_0`
  start_image F(k) → end_image F(k+1), 30 frames par transition, recadrées à la bande.
- **Bande réservée** : calque fixe pleine largeur, hauteur constante du viewport (fixée au Build par
  viewport), que chaque chapitre laisse vide — jamais sur une photo, jamais sur un texte (E2).
- **Pilotage** (A2 : « transformation au franchissement + scrub natif entre eux ») : dans le cœur d'un
  chapitre (25 % → 75 % de sa hauteur) le fil est **au repos** sur l'état k (frame 0) ; la transition
  k→k+1 est **scrubbée sur le franchissement**, de 75 % du chapitre k à 25 % du chapitre k+1 : la
  progression native du scroll dans cette zone donne l'index de frame. Relâcher le scroll fige le fil
  où il est. Aucune durée propre, aucun wheel hijack, aucun snap (A7).
- Rendu : `<canvas>` (ou `<img>` dont la source change), `transform`/`opacity` seuls animés ; frames
  décodées à l'avance par paire de chapitres, chargement paresseux — budget 60 fps du Stage 5.
- La tresse (F5) n'existe qu'au repos du chapitre 5 ; les transitions F4→F5 et F5→F6 la construisent
  et la défont — une seule occurrence par page (D3, ban DNA).
- Secours documenté (jamais silencieux) : si le détourage vidéo scintille → luma key sur sable uni ;
  en dernier recours, 6 PNG alpha avec crossfade 900 ms (DNA) au franchissement et translation scrubbée.

## 2bis. Boucles vidéo des chapitres photo (E3 — déclenchées, ambiantes)

- **Où** : ch-1 (hero) et ch-4 (porté) seulement ; ch-2 (macro) reste un still. Une boucle par frame, jamais deux.
- **Quoi bouge** : la lumière et les ombres du filet sur la peau, une respiration ; **rien d'autre** —
  caméra verrouillée, aucun zoom, aucun pan, aucun élément nouveau (DNA : never_moves le fond, never a scale pop).
- **Comment** : `kling3_0` avec start_image = end_image = le still validé → boucle parfaite de 5 s ;
  `<video muted playsinline loop autoplay>` avec `poster` = le still validé ; lecture déclenchée à
  l'entrée du chapitre (IntersectionObserver, comme les révélations §2), mise en pause à la sortie.
- **Mobile** (≤ 768) : poster portrait (H1m / P4m) — pas de vidéo, sauf budget restant à l'étape 2
  (boucles 9:16 optionnelles, start = end = H1m / P4m).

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

> Évolution 26/08 (E1, E3, E8) : le fil = le PNG alpha de l'état du chapitre, posé dans la bande réservée ;
> les boucles vidéo ne se lancent jamais — le `poster` (still validé) tient la frame ; aucune séquence de frames n'est chargée.

La page complète en statique, pas une version dégradée : chaque chapitre rend son état final
(objet-fil à l'état du chapitre, contenu révélé, photos posées). Le rail reste fonctionnel
(saut direct sans défilement animé). Aucun crossfade, aucun settle, aucun scrub.

## 6. Contrôles de validation (repris au Stage 5)

Arrêts à 25/50/75 % de chaque chapitre : jamais de texte sur photo à aucune frame ·
scrub 60 fps · scroll natif partout · reduced-motion = document complet statique.

Ajouts 26/08 (E8) : hit-test texte × tout calque graphique (`img`, `svg`, `canvas`, `video`, `picture`) ·
fil × photo = 0 chevauchement à toute frame · `check.py` sur les frames vidéo à 25/50/75 % · reduced-motion = aucune
lecture auto · budget de poids ≤ 2,5 Mo au-dessus du pli · captures 390/768 sur actifs portrait.
