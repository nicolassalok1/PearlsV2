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

> **Build 4' (26/08) — rendu constaté.** (a) Les états et les frames ne sont pas des PNG alpha mais des **bandes
> webp sur le sable chrome exact** (`#f2e7dd`) : la bande EST le sable, un détourage n'ajouterait rien et
> retirerait l'ombre portée (signature « shadows redraw the net per frame ») ; le fond des frames vidéo est ramené
> au chrome exact par un modèle de fond lissé (`imagerie/MANIFEST.md`, chaîne du fil). Le luma key du secours
> devient donc la voie nominale, sans scintillement (états 97,6-99,5 % in-palette, void 0). (b) Frames décodées
> à l'avance par transition, en ordre binaire (première, dernière, milieux — comportement importé
> `@joyco/image-sequence`, `components/MANIFEST.md`) ; préchargement de la transition k→k+1 dès 40 % du
> chapitre k ; frame exacte absente → la frame chargée la plus proche de la même transition, jamais un vide ni
> une frame étrangère. (c) Franchissement : les cadres se fondent **séquentiellement** (k : 1→0 sur la première
> moitié, k+1 : 0→1 sur la seconde), pas en crossfade 50/50 — aucune frame ne superpose deux chapitres (A6).
> (d) `Fil.tsx` / `FilStatique.tsx` ne sont plus importés (alias dépréciés, retrait en V3). (e) Validation 5' :
> les cadres sont des calques composés (`will-change: opacity`, `inert` + `pointer-events` pour les cadres éteints —
> pas de `visibility`, qui re-peignait le cadre entrant au franchissement) ; les sources d'un cadre sont posées au
> **cœur** du chapitre voisin (50 %), là où le fil est au repos, jamais pendant le scrub d'une transition ; la
> première séquence n'est préchargée qu'au premier défilement (poids au-dessus du pli, E8).

## 2bis. Boucles vidéo des chapitres photo (E3 — déclenchées, ambiantes)

- **Où** : ch-1 (hero) et ch-4 (porté) seulement ; ch-2 (macro) reste un still. Une boucle par frame, jamais deux.
- **Quoi bouge** : la lumière et les ombres du filet sur la peau, une respiration ; **rien d'autre** —
  caméra verrouillée, aucun zoom, aucun pan, aucun élément nouveau (DNA : never_moves le fond, never a scale pop).
- **Comment** : `kling3_0` avec start_image = end_image = le still validé → boucle parfaite de 5 s ;
  `<video muted playsinline loop autoplay>` avec `poster` = le still validé ; lecture déclenchée à
  l'entrée du chapitre (IntersectionObserver, comme les révélations §2), mise en pause à la sortie.
- **Mobile** (≤ 768) : poster portrait (H1m / P4m) — pas de vidéo, sauf budget restant à l'étape 2
  (boucles 9:16 optionnelles, start = end = H1m / P4m).

> **Build 4' (26/08)** : `<video muted playsinline loop preload="none" poster>` ; lecture / pause pilotées par le
> chapitre actif du récit (`Recit` → `PhotoChapitre`), le seuil étant celui de la scène et non un
> IntersectionObserver ; sous 48 rem, aucune balise vidéo n'est rendue (`<picture>` H1m / P4m). Boucles 9:16 :
> non engagées (budget réservé à la validation). Validation 5' : lecture / pause pilotées impérativement par la
> boucle de `Recit` (aucun re-render au franchissement) ; rendition **VP9 webm 1440 px** en première source
> (hero 456 Ko, porté 174 Ko — décodable partout, Chromium headless compris), H.264 mp4 1928 px en repli ;
> poster = la source 1440 déjà choisie par `<picture>` (un seul fichier).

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

> Évolution 26/08 (E1, E3, E8) : le fil = l'image de l'état du chapitre, posée dans la bande réservée
> (Build 4' : la bande webp `F{k}.webp` en flux, `.fil-bande-statique`, dans chacun des six chapitres) ;
> les boucles vidéo ne se lancent jamais — la frame est tenue par le still validé (Build 4' : `<picture>` seul, aucune
> balise vidéo rendue) ; aucune séquence de frames n'est chargée, aucun canvas.

La page complète en statique, pas une version dégradée : chaque chapitre rend son état final
(objet-fil à l'état du chapitre, contenu révélé, photos posées). Le rail reste fonctionnel
(saut direct sans défilement animé). Aucun crossfade, aucun settle, aucun scrub.

## 6. Contrôles de validation (repris au Stage 5)

Arrêts à 25/50/75 % de chaque chapitre : jamais de texte sur photo à aucune frame ·
scrub 60 fps · scroll natif partout · reduced-motion = document complet statique.

Ajouts 26/08 (E8) : hit-test texte × tout calque graphique (`img`, `svg`, `canvas`, `video`, `picture`) ·
fil × photo = 0 chevauchement à toute frame · `check.py` sur les frames vidéo à 25/50/75 % · reduced-motion = aucune
lecture auto · budget de poids ≤ 2,5 Mo au-dessus du pli · captures 390/768 sur actifs portrait.
