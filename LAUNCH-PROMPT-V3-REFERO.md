# Pearls V3 — repartir de zéro avec `refero-design` + `design-dna` (prompt de lancement de session)

À coller tel quel comme premier message d'une session neuve (projet Cowork « Pearls V2 », dossier connecté `C:\Users\Nathalie Asus\Dev\PearlsV2`).

---

Repars **de zéro** sur le site **Pearls** avec **deux skills, et seulement deux** : **`refero-design`** — la méthode et tout ce qui est structure, UX, motion, composition, copy — et **`design-dna`**, en parallèle, pour **l'ambiance** (l'identité visuelle codifiée : palette, lumière, matière, typographie, interdits visuels). Le skill `site-conductor` est **banni** : ne le charge pas, n'applique aucune de ses lois (pas de « conducteur », pas de trois autorités, pas de bande réservée, pas de scène à six chapitres). Le squelette design system Claude Design de l'ancien brief (PP Neue Montreal 350, pilules, hairlines, zéro ombre) est **abandonné** : aucun système hérité, la typo et le chrome sortent de la DNA et des références. Si le contexte du projet parle encore du pipeline site-conductor ou de ce design system, **ce message prévaut**.

**Prérequis** — vérifie avant de commencer : modèle **Claude Fable 5** (`claude-fable-5`, sinon signale-le et attends `/model claude-fable-5`) ; skills `refero-design` et `design-dna` disponibles ; MCP `refero` actif (styles, screens, flows) ; MCP `Higgsfield` actif (solde ≈ 139 crédits) ; MCP `Vercel` et `GH` (lecture) actifs. Lis d'abord la mémoire du projet (`pipeline-lecons.md`, `brief-et-feedback.md`) et `imagerie/MANIFEST.md`.

## Pourquoi on repart

Deux runs site-conductor ont été jugés « très mauvais » puis « horrible » (https://pearls-v2.vercel.app, branche `main`, commit `fcd9dcb`). Constats sur ce rendu — à ne pas reproduire, sous aucune forme :

- chaque écran = une petite photo centrée sur un fond sable, une énorme bande de perles (un quart de la largeur en hauteur) et une ligne de texte de 18 px ; aucune pleine page, aucun contraste d'échelle, aucune présence typographique, chrome générique (pilules, hairlines) ;
- l'objet-fil (perles scrubbées au scroll) est plus grand que les bijoux qu'il est censé servir ; la hiérarchie est inversée ;
- des lois mécaniques (jamais de texte sur photo à aucune frame, trois tailles de police maximum, photo jamais recadrée, bande à hauteur constante, une phrase par chapitre) ont produit un gabarit, pas un site de joaillerie.

Rien du code `site/` actuel n'est à reprendre (ni composants, ni CSS, ni structure de pages). Seul le matériel photographique et vidéo est conservé.

## Ce que je veux

Un site e-commerce éditorial de joaillerie haut de gamme contemporaine — pas le luxe à logo. Achat réfléchi, panier élevé : le site doit construire le désir ET la confiance (matières, retours, paiement) dans un silence visuel maîtrisé. Ton : sensuel, précis, silencieux ; zéro superlatif. Français. [Corrige si faux : nom public, gamme de prix, FR/EN.]

Méthode = celle de `refero-design`, sans raccourci : **recherche de références obligatoire d'abord** (Refero : styles, écrans et flows de joaillerie, de luxe contemporain, d'e-commerce éditorial — home, PDP, collections, panier, checkout ; aucune référence n'est imposée d'avance, ORYZO compris), **verrou de références** explicite, **decision ledger** (chaque emprunt tracé source → règle), gates anti-averaging, puis build et QA. En parallèle, `design-dna` fixe l'ambiance (voir plus bas) : les références disent *comment le site est construit*, la DNA dit *de quoi il a l'air*. Un seul checkpoint : **montre-moi le verrou (3-5 références avec captures et ce que tu prends de chacune), la DNA retenue (palette, typo, weird move) et la structure de pages proposée AVANT de coder** ; après mon accord, exécute jusqu'au bout sans t'arrêter — build, QA, preview Vercel — et rends-moi l'URL.

## Gamme (brief non négociable)

Colliers de perles **classiques et intemporels uniquement**, partout (catalogue, éditorial, hero) : perles rondes calibrées, nacre blanche blushée, soie nouée ; aucun harnais, bracelet, torque, perle baroque, perle sur lèvres, aucun fermoir ni métal à l'image, **aucun visage**. Quatre pièces : Ras-du-cou 40 cm · Princesse 45 cm · Double rang 42/45 cm · Opéra 80 cm — noms, longueurs, calibres et prix sont des gabarits à confirmer par moi (1 240 / 1 380 / 2 340 / 1 890 €).

## Matériel Higgsfield à utiliser (tout est généré, validé `check.py`, déjà dans le dépôt sur `main`)

Inventaire complet, job ids, retouches et rejets : `imagerie/MANIFEST.md` ; prompts : `imagerie/BRIEFS.md` ; sources 2K (PNG) récupérables sur Higgsfield par job id (`show_generation_by_ids`).

- `site/public/img/rework/` — hero « filet » (sautoirs croisés sur un dos nu) `hero-net.webp` 2560×1440 + `-1440`, `-p` 1536×2048 (3:4), `-m` 1080×1920 (9:16) ; porté (rangs superposés en festons) `porte-festons.webp` + `-1440`, `-p`, `-m` ; macro `macro-nacre-p` / `-m` (portrait) et `macro-nacre.webp` (carré 1536, export du `site/public/img/macro-nacre.jpg` validé) ; 4 satin-stills `piece-{ras-du-cou,princesse,double-rang,opera}.webp` (1536, 3:4) + `-768`.
- `site/public/img/pdp/` — 8 vues PDP : `piece-{x}-porte.webp` (porté sans visage) et `piece-{x}-macro.webp` (macro du rang), 1536 + `-768`.
- `site/public/video/` — 2 boucles ambiantes 5 s caméra verrouillée (lumière et ombres seules) : `hero-net` et `porte-festons`, en `.webm` (VP9 1440 px) et `.mp4` (H.264 1928 px).
- `site/public/fil/` — l'objet-fil : la Princesse à plat sur sable `#f2e7dd`, six états `F1…F6.webp` (croisement, ligne, feston, festons, tresse, dénoué — bandes 1920×454) et cinq transitions `seq-1…5/00…29.webp` (30 frames chacune, scrubbables), doublées en `960/`. Ce matériel n'impose aucune structure : sers-t'en si tes références l'appellent (objet de scroll, séparateurs, détail), à l'échelle juste, jamais comme le sujet principal.
- Hors brief, à ne pas réutiliser : les jpg du run 1 dans `site/public/img/` (`hero-net.jpg`, `porte-festons.jpg`, `piece-baroque/feston/rang/tresse.jpg` — sujets retirés de la gamme).
- Génération complémentaire possible (≈ 139 crédits) : `nano_banana_pro` pour toute composition stricte, `kling3_0` avec `sound: "off"`, un still validé avant toute vidéo, composition et échelle des objets dans la première phrase du prompt, jamais de photo du `moodboard/` shippée telle quelle, jamais de visage identifiable en référence.

## Ambiance — `design-dna`

Source : le `moodboard/` du dossier (une tuile dominante, jamais une moyenne du moodboard). Le skill d'identité `resille/` déjà émis par `design-dna` (`PROMPT.md` ≤ 2 Ko, `dna.json`, `reference/resille.png`, `tools/check.py` : palette ambre/sienna/nacre/sable, lumière, tests in-palette / contraste / void) est un point de départ valable pour la palette et la lumière — reprends-le ou refais une DNA, à toi de juger, mais dis-moi laquelle au checkpoint. Partage des rôles, sans exception : la DNA gouverne le **look** (palette et couvertures, lumière, matière, typographie et ses ratios, interdits visuels, le weird move) ; `refero-design` gouverne **tout le reste** — structure des pages, hiérarchie, densité, mise en page, motion, composition des écrans, copy. Les tests de la DNA ne sont jamais des règles de mise en page : « pas de texte sur photo », « n chapitres », « bande réservée » ne reviennent pas par cette porte. `PROMPT.md` + l'image de référence sont joints en fin de prompt à chaque génération visuelle.

## Branche, stack, livraison

- Nouvelle branche **`v3-refero`** depuis `main`. `site/` est refait de zéro (Next.js sauf contre-ordre, à toi de proposer) en conservant **uniquement** `site/public/fil`, `site/public/img/rework`, `site/public/img/pdp`, `site/public/video` et `site/public/img/macro-nacre.jpg`.
- Vercel : projet `pearls-v2` lié au dépôt GitHub `nicolassalok1/PearlsV2` — chaque push construit une preview publique par branche ; `main` = production. Quand la V3 est validée, on fusionne dans `main`.
- Git : **je pousse moi-même** (jamais de credentials confiés, jamais d'écriture GitHub par MCP — il est en lecture seule). Tu prépares les commits et tu me donnes les commandes exactes.
- QA sur le rendu réel : build de production + Playwright (1440, 768, 390), `prefers-reduced-motion`, poids, performance (60 fps si quelque chose est piloté par le scroll), passe QA `refero-design` (rendu comparé au verrou, dérive corrigée) ; boucle jusqu'au vert, rapport et captures dans `site/qa/`. Jamais d'écart « expliqué ».

## Environnement (à connaître, pour ne pas perdre de temps)

Dossier connecté = le dépôt. Le VM local ne peut pas faire `npm install` (le shell meurt) et git n'y a pas le droit d'unlink : commits en plumbing (`GIT_INDEX_FILE` hors du dossier, `update-index` / `write-tree` / `commit-tree` / `update-ref`, locks à déplacer dans `_to_delete/`) — détail dans la mémoire projet `pipeline-lecons.md`. Le conteneur cloud clone le dépôt GitHub (lecture), a node 22 + Playwright/Chromium et joint le CDN Higgsfield ; le transfert vers le dossier passe par un zip. `Dev\pearls` (V1) est une archive : interdit d'y toucher. Aucun secret ni clé dans un fichier versionné (`.refero.key` gitignoré).

Commence par la recherche Refero (et la DNA en parallèle) et présente-moi le checkpoint.
