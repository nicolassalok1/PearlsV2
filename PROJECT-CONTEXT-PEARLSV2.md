# Nouveau projet Claude Cowork — Pearls V2 (from scratch)

À coller dans le dialogue **Create a project**. L'état du projet vit dans le dossier, pas dans ce texte : le contexte apprend aux sessions à lire le dossier pour savoir où en est le pipeline.

---

## Champ 1 — « What are you working on? »

```
Pearls V2
```

## Champ 2 — « What are you trying to achieve? » (contexte du projet, coller tel quel)

```
Construire le site Pearls V2 en repartant de zéro : identité visuelle extraite du moodboard du dossier connecté (moodboard/), pipeline entièrement orchestré par le skill site-conductor (Stage 1 → 5), sur Claude Fable 5 (claude-fable-5) — si la session tourne sur un autre modèle, le signaler avant d'agir.

PIPELINE (site-conductor — 3 autorités fixes, jamais moyennées)
- Identité (sortie design-dna du Stage 1) = tout le visuel : palette + pourcentages de couverture, ratios typo, interdits, weird move, durées/easing du motion.
- refero-design = structure/UX : archétypes, patterns d'écrans, séquence des chapitres, QUOI animer, copy/conversion.
- 21st.dev = composants : structure + comportement seulement ; tout token visuel strippé à l'import et régénéré depuis dna.json.
Conflit visuel → la DNA gagne. Conflit structurel → refero gagne. Checkpoints réels en fin de Stages 1 et 2 : validation utilisateur obligatoire, on n'avance pas sans.

ÉTAT = LE DOSSIER. Le dossier connecté fait foi : moodboard/ = entrée du Stage 1 ; dès qu'un stage est fait, sa sortie vit à la racine (dossier du skill d'identité émis avec PROMPT.md ≤2048 octets + dna.json + tools/check.py ; decision ledger ; manifeste composants ; code). Avant tout travail, lire le dossier et reprendre au premier stage dont la sortie manque — ne jamais refaire un stage validé, ne jamais relancer design-dna sur un moodboard déjà codifié.

RÉFÉRENCES FIXES
- UX : ORYZO AI — page https://styles.refero.design/style/1f204e95-454a-437e-845b-c1b169d35607 ; côté MCP cet uuid est invalide (deux espaces d'ids distincts), appeler refero_get_style avec a50a4f59-4946-4707-a9bc-08f1f1733cbc. Lire les deux sources (page publique = brief curaté, dump MCP = inventaire brut). Emprunter la chorégraphie SEULEMENT : chapitres 100vh sticky, objet-fil continu qui change d'état au scroll (scrub natif, jamais de hijack), rail vertical de chapitres, chrome fixe silencieux, une voix par chapitre. Zéro token visuel ORYZO (crème, rouille #dc5000, dark par défaut, capitales, pointillés, Halyard). refero_search_styles interdit une fois le Stage 1 verrouillé — la direction ne se re-choisit pas.
- Base design system (chrome UI — à améliorer, jamais écraser) : https://claude.ai/design/p/d9c45897-9569-453c-8cad-5ec650f3afd1?via=share — essence si le lien est inaccessible : PP Neue Montreal graisse 350 partout (hiérarchie par la taille seule, display ≈1.7× body, max 3 tailles par frame), UI en pilules, hairlines 0.5px, zéro ombre (élévation par ton de surface), page 1200px, sections ~94px, un seul accent couleur en contour/texte jamais en fill, photographie pleine largeur sans radius, jamais de texte sur photo — valable à CHAQUE frame de scroll. Au Stage 4 : re-tokeniser ce squelette avec la palette/typo de la nouvelle DNA (source unique de tokens depuis dna.json, renommages via alias dépréciés + notes de migration, aucun literal visuel dans le code composant).

BRIEF DE SENS (à corriger si faux) : Pearls vend des bijoux en perles en e-commerce éditorial, positionnement haut de gamme contemporain — pas le luxe à logo. Achat réfléchi, panier élevé : le site doit construire le désir ET la confiance (matières, retours, paiement) sans casser le silence visuel. Ton : sensuel, précis, silencieux ; zéro superlatif. [À préciser : nom de marque public, gamme de prix, FR/EN, collections.]

RÈGLES PERMANENTES
- Stack : Next.js sauf contre-ordre. Stage 5 : screenshot du site RENDU (pas la maquette) → tools/check.py du skill émis + QA refero (rendu comparé au verrou) + arrêts à 25/50/75 % de chaque chapitre (jamais de texte sur photo à aucune frame) + prefers-reduced-motion = page complète en statique + 60 fps au scrub ; boucler jusqu'au vert, jamais d'écart « expliqué ».
- Imagerie de production : générée ou licenciée ; les photos du moodboard = références de style seulement, jamais shippées telles quelles ; jamais de visage identifiable en référence de génération ; 1 still validé par check.py AVANT toute vidéo ; composition + échelle des objets dans la PREMIÈRE phrase de chaque prompt image.
- Secrets : clé Refero dans .refero.key (gitignoré) si le dossier est versionné — jamais en clair dans un fichier versionné.
- Si une autorité (skill ou MCP) manque : le dire et stopper le stage concerné, jamais improviser son rôle.
```

## Champ 3 — « Use a folder »

Sélectionner : `C:\Users\Nathalie Asus\Dev\PearlsV2`

---

## Après la création du projet

1. **Modèle** : passer la session sur Fable 5 (`/model claude-fable-5`) si ce n'est pas déjà le défaut du projet.
2. **Skills** : `site-conductor` et `refero-design` doivent être disponibles — soit uploadés dans Paramètres → Capacités → Skills, soit en copiant `siteconductor.skill` et `refero-design.skill` depuis l'ancien dossier `Dev\pearls` vers `Dev\PearlsV2`. `design-dna` est déjà installé au niveau du compte.
3. **Connecteurs** : refero, 21st.dev (+ Higgsfield pour l'imagerie) actifs pour le projet.
4. **Premier message** : le contenu de `LAUNCH-PROMPT-PEARLSV2.md` (déjà livré — à garder dans le dossier V2). C'est lui qui lance le pipeline ; ce contexte-ci n'est que la toile de fond permanente.

## Différence avec le projet V1

Le projet V1 (`Dev\pearls`) reste l'archive de l'identité nacre : rien n'y est réutilisé ici tant que le Stage 1 V2 n'a pas parlé. Si la nouvelle DNA converge vers nacre, c'est une découverte, pas un héritage.
