# Pearls V2 — Decision Ledger (Stage 2 · Structure)

Autorité : refero-design. Source visuelle verrouillée : `resille/PROMPT.md` + `resille/reference/resille.png`
(contrainte, pas suggestion — tout choix visuel appartient à la DNA Résille).
Emprunt ORYZO : chorégraphie SEULEMENT. Recherche : dump MCP `a50a4f59` + page publique
styles.refero.design/1f204e95 + 10 écrans + 4 flows (refero.design, ids cités).
`refero_search_styles` : non utilisé (interdit post-verrou Stage 1).

## A. Chorégraphie (empruntée à ORYZO)

| # | Décision | Source | Règle préservée | Pourquoi |
|---|----------|--------|-----------------|----------|
| A1 | Accueil = récit en 6 chapitres plein viewport, scroll linéaire natif, sans snap ni hijack de molette | ORYZO (page publique : « sections 100vh autonomes, paradigme séquentiel strict ») | Un chapitre = une fenêtre ; transitions par le fond, jamais de hard divider | Achat réfléchi : le récit installe le désir avant le commerce |
| A2 | Objet-fil continu : UN rang de perles persistant qui change d'état à chaque chapitre | ORYZO (« l'objet central se déshabille progressivement entre sections ») | Un seul objet, états discrets par chapitre, transformation au franchissement + scrub natif entre eux | Traduction directe du coaster ORYZO → le rang, seul objet légitime de la marque |
| A3 | États du fil : croisement → ligne → feston → festons → tresse → dénoué | ORYZO (isolation progressive) × DNA Résille (Net-to-festoon : « openings triple, light halves ») | La séquence suit la loi DNA du filet qui se relâche vers le bas — appliquée au scroll entier | Le site EST la référence : dense/lumineux en tête, ouvert/sombre vers la fin |
| A4 | Rail vertical de chapitres fixé au bord droit : 6 perles empilées, l'active à l'échelle supérieure | ORYZO (« sidebar verticale rotée 90°, fixe, micro-scale ») × DNA (Bead scales, « dots only threaded ») | Rail = position fixe bord droit, micro ; DNA = le rail est un mini-rang, perles tangentes | Navigation de chapitres sans chrome bavard ; le rail est déjà de la marque |
| A5 | Chrome fixe silencieux : header ≤4 items, transparent sur le hero ; aucun footer concurrent du récit | ORYZO (« header 4 items max, transparent sur hero ; rien en footer ») | Le chrome ne rivalise jamais avec les révélations de l'objet | Silence visuel du brief |
| A6 | Une seule voix conversationnelle par chapitre : 1 phrase française ≤12 mots, sur bandeau adjacent, jamais sur photo | ORYZO (« le body est la seule voix conversationnelle ») × DNA voice × loi projet | Labels économes partout ailleurs ; la phrase vit sur `chrome`, pas sur l'image | Zéro texte sur photo à toute frame — loi non négociable |
| A7 | Déclencheurs : révélations à l'entrée de section (IntersectionObserver) ; morph du fil scrubbed sur progression native | ORYZO (changements « sur déclencheur de scroll, pas sur scrub continu ») + verrou launch prompt (« scrub natif, jamais hijack ») | Contenu : déclenché ; objet-fil : scrubbed = position de scroll ; molette jamais interceptée | 60 fps exigé au Stage 5 ; le scroll reste au visiteur |

## B. Tokens ORYZO — rejet en bloc (aucune exception)

Rejetés : dark par défaut #100904 · crème #ffedd7 · rust #dc5000 · olive/moss · gradient « Rainbow » ·
Halyard · Literata · DM Mono · capitales systématiques weight 500 · dashed dividers · radius cards 12px ·
pills 36px (les pilules de Pearls viennent du squelette chrome UI du projet, PAS d'ORYZO) · densité « comfortable ».
Le visuel appartient à la DNA Résille, à elle seule. Conflit visuel → DNA gagne.

## C. Structure commerce (écrans & flows Refero)

| # | Décision | Source | Règle préservée | Pourquoi |
|---|----------|--------|-----------------|----------|
| C1 | PDP 3 colonnes : rail de vignettes / image majeure / panneau achat | AVNIER PDP `b6bc401f` (refero.design/pages/…) | Rail gauche, image centre, panneau droite ; récit éditorial APRÈS le bloc achat | PDP éditorial FR le plus proche de la cible |
| C2 | Accordéons PDP : Matière & perles · Dimensions · Livraison & retours · Paiement sécurisé | Farfetch PDP `9bc45ee6` + On `289083f8` + Lulu&Georgia `4ffd3843` | Réassurance en accordéons sous le CTA, dépliables sans quitter la page | Panier élevé : la confiance au point de décision |
| C3 | Catalogue : grille 2 colonnes large + interstitiel éditorial typographique entre les rangées | AVNIER catalogue `330e610d` | L'éditorial coupe la grille, la grille reste dominante | Désir et commerce dans la même page, sans casser le silence |
| C4 | Panier = drawer latéral, jamais de page dédiée avant checkout | Flow AVNIER 12003 (cart drawer) + MSCHF `ff2baa51` (overlay) | Le récit n'est jamais quitté pour vérifier le panier | Continuité du scroll — la chorégraphie ne s'interrompt pas |
| C5 | Checkout : adresse → livraison → paiement → review → confirmation numérotée (happy path 5 pas) | Flow New Balance 11860 (8 pas, réduit) | Review obligatoire avant paiement ; confirmation avec n° de commande | Panier élevé = jamais de paiement sans relecture |
| C6 | Erreurs checkout inline, l'utilisateur reste sur page ; jamais de modal d'erreur | Flow SSENSE 7122 (« actionable error, keeps them on the checkout page ») + On 13825 | Validation d'adresse inline ; refus de paiement affiché en contexte | Standard luxe : l'erreur n'humilie pas, elle corrige |
| C7 | Code promo : champ discret replié dans le récapitulatif, validation inline | Flow On 13827 + AVNIER 12003 | Jamais de bannière promo ; le champ existe mais se tait | Zéro superlatif, zéro bruit promotionnel |
| C8 | Chapitre 5 « La confiance » : matières / retours / paiement en 3 blocs `chrome` AVANT l'accès boutique | Brief de sens (désir ET confiance) + pattern C2 généralisé | Réassurance montée au niveau du récit, pas reléguée au footer | Le brief l'exige : construire la confiance sans casser le silence |
| C9 | Newsletter : une ligne silencieuse au chapitre 6, champ hairline, sans incentive | New Balance signup `b8dfd3b7` (structure), ton inversé | Le pattern existe, sa voix est réduite au silence Pearls | Capture sans bruit ; « -10% » interdit par la voix DNA |

## D. Arbitrages d'autorité (conflits résolus)

| # | Conflit | Arbitrage | Règle |
|---|---------|-----------|-------|
| D1 | ORYZO est dark-par-défaut ; la DNA Résille est un monde ambré sur trame claire | DNA gagne (conflit visuel) | Les chapitres photo portent le sombre chaud DE la photographie ; le chrome reste sable |
| D2 | ORYZO n'a « pas de footer » ; le commerce exige mentions/CGV | Footer minimal APRÈS le chapitre 6 uniquement, hors récit, archétype `chrome` | Refero gagne (structurel) : le commerce a ses obligations |
| D3 | Weird move DNA (tresse) doit apparaître UNE fois — où ? | Chapitre 5 « La confiance » : les deux fils se tressent au moment où marque et client se lient | DNA fixe le move, refero fixe le QUAND ; une seule occurrence par page |
| D4 | Rail horizontal de produits (chapitre 3) tenté ; risque de hijack de molette | Rejeté — grille verticale `satin-still` 2 colonnes (C3) | Scroll natif partout prime sur tout pattern |

## E. Amendements du 2026-08-26 — rework imagerie (validés par Nicolas : « go » sur `REWORK-HIGGSFIELD.md`)

Un stage **3b — Imagerie (Higgsfield)** est inséré avant le Build ; Build (4') et Validation (5') sont rejoués.
Les sections A–D restent en vigueur ; ce qui suit les fait évoluer, ne les remplace pas. Reprise refero-design
scopée (dump MCP ORYZO `a50a4f59` relu ; craft `motion.md`, `visual-workflow.md`) — `refero_search_styles` non utilisé.

| # | Décision | Source | Règle préservée | Pourquoi |
|---|----------|--------|-----------------|----------|
| E0 | Brief : **colliers de perles classiques et intemporels uniquement** — catalogue ET frames éditoriales. Le filet Résille est rendu par des colliers portés en nombre (sautoirs croisés, rangs superposés). | Nicolas, 26/08 (portée confirmée : « partout, éditorial compris ») | Le sujet de toute image est un collier classique ; aucun harnais cousu, bracelet, torque, perle baroque, perle sur lèvres | Brief de sens amendé |
| E1 | **L'objet-fil est photographique** : UN collier classique — la Princesse 45 cm, le « rang » du catalogue — en 6 états (A3) fournis par Higgsfield : 6 stills détourés + 5 transitions vidéo start/end scrubbées. Le SVG (MOTION §1 v1, `Fil.tsx`) est déprécié. | DNA signature « Pearl mirrors skin » (conflit visuel → DNA gagne) · refero-design `visual-workflow.md` : « Do not use CSS drawings, inline SVG, or placeholder shapes as a substitute for generated bitmap assets when the reference lock calls for real imagery » · ORYZO (l'objet est un rendu réel) | A2, A3, A7 inchangés : un objet, six états, scrub natif, jamais de hijack | Le fil dessiné violait la loi de son propre matériau (ni spéculaire, ni reflet, ni ombre) |
| E2 | **Le fil vit sur le sable, jamais sur une photo ni un texte.** Calque persistant (`position: fixed`, comme v1) mais confiné à une **bande réservée pleine largeur, à hauteur constante du viewport**, que chaque chapitre laisse vide : chapitres photo → la bande sépare la photo (au-dessus) de la voix (au-dessous) ; chapitres chrome (3, 5, 6) → le contenu est composé au-dessus et au-dessous de la bande. Hauteur de bande fixée au Build par viewport (la séquence de frames est rendue à cette hauteur). | ORYZO (dump MCP : « product renders floating against minimal backgrounds » ; « photography … plays a supportive role » ; objet persistant en viewport sticky, A2) · DNA signature 3, never « a figure floating on studio ground » · loi texte-sur-photo à toute frame | L'objet et la photographie ne partagent jamais un pixel ; le texte reste sur chrome | ch-5 v1 illisible ; deux plans dans une même frame |
| E3 | **Une boucle vidéo par chapitre photo** (ch-1, ch-4) : 5 s, silencieuse, caméra verrouillée, seul mouvement = la lumière et les ombres du filet ; boucle parfaite (start = end = le still validé) ; ch-2 macro reste un still. `prefers-reduced-motion` et mobile = poster (le still validé) ; jamais plus d'une boucle par frame. | refero `motion.md` : niveau 4 « expressif », surfaces marketing seulement, justifié par la hiérarchie (« look here ») ; reduced-motion : « auto-playing loops → pause or remove » · DNA signature 4 (« shadows redraw the net per frame »), never_moves (le fond), « never a scale pop » → aucun zoom, aucun pan | Quoi bouge et où : refero ; comment : DNA ; le fond (sable) ne bouge jamais | Le désir se construit sur la matière ; le mouvement ne doit montrer qu'elle |
| E4 | **PDP : 3 vues propres par pièce** — satin-still, porté sans visage (cou / décolleté ou dos), macro. | C1 (rail de vignettes = vues DE la pièce) · brief confiance | Le rail montre la pièce et rien d'autre | D3 du diagnostic |
| E5 | **Variantes portrait générées** (3:4 tablette, 9:16 mobile) pour chaque frame plein viewport, servies via `<picture>` ; jamais de recadrage CSS d'un paysage. | DNA test `mesh-gradient` (loi verticale) · loi Stage 5 (390/768 réels) | La composition est refaite par viewport, pas découpée | D4 du diagnostic |
| E6 | **Gamme : 4 colliers classiques** — Ras-du-cou 40 cm · Princesse 45 cm · Double rang 42/45 cm · Opéra 80 cm ; perles rondes calibrées, soie nouée, attache hors champ. « Baroque », « La Tresse », « Feston » retirés ; la tresse reste le weird move du fil (ch-5), pas un produit. Calibres et prix : gabarits à confirmer par Nicolas. | Brief 26/08 · longueurs canoniques de la joaillerie · DNA weird move | Un catalogue = une seule matière, une seule famille | Classique et intemporel |
| E7 | **DNA : note de migration, pas de re-run** — `dna.json` reçoit `meta.amendments[]`, `surface.imagery_subject`, et les sources secondaires devenues hors brief sont marquées dépréciées. `PROMPT.md` inchangé (2047 octets) ; la règle de sujet vit dans `imagerie/BRIEFS.md`. | Loi projet : jamais relancer design-dna sur un moodboard codifié ; faire évoluer, jamais écraser | Palette, ratios, bans, signatures, tresse : intacts | — |
| E8 | **QA v2** : hit-test texte × tout calque graphique (`img`, `svg`, `canvas`, `video`, `picture`) ; fil × photo = 0 chevauchement ; `check.py` sur les frames vidéo à 25/50/75 % ; reduced-motion = aucune lecture auto ; budget de poids (≤ 2,5 Mo au-dessus du pli) ; captures 390/768 sur actifs portrait. | Loi Stage 5 · refero `visual-workflow.md` (P0 = overlapping UI ; pas de handoff avec P0/P1/P2 ouverts) | Le vert doit valoir | D7 du diagnostic |

Handoff du stage 3b : reçoit les archétypes + signatures DNA, CHAPTERS (états par chapitre), MOTION (quoi bouge),
`imagerie/BRIEFS.md` ; émet des actifs verts (`check.py`) + `imagerie/MANIFEST.md` (actif → modèle, job id, tests, retouches).

Rien n'est décidé sans source. Toute décision absente de ce ledger n'existe pas encore.
