# Contexte projet Cowork — Pearls V3 (remplace le champ « What are you trying to achieve? »)

Le contexte actuel du projet impose le pipeline site-conductor ; il contredit le prompt V3. Remplace le champ 2 du projet par le bloc ci-dessous (ou crée un projet « Pearls V3 » avec, même dossier).

```
Construire le site Pearls (bijoux en perles, e-commerce éditorial haut de gamme contemporain) en repartant de zéro
avec deux skills et seulement deux : refero-design (la méthode — recherche de références Refero obligatoire, verrou,
decision ledger, gates anti-averaging — et tout ce qui est structure, UX, motion, composition, copy) et design-dna
(l'ambiance : identité visuelle codifiée depuis moodboard/ — palette, lumière, matière, typographie, interdits
visuels, weird move ; le skill resille/ déjà émis est un point de départ valable). La DNA gouverne le look, refero
gouverne tout le reste ; les tests de la DNA ne sont jamais des règles de mise en page. Modèle : Claude Fable 5
(claude-fable-5) — le signaler avant d'agir si la session tourne sur un autre modèle.

INTERDIT : le skill site-conductor et toutes ses lois (conducteur, trois autorités, bande réservée, scène à six
chapitres, « jamais de texte sur photo à aucune frame », trois tailles de police max, photo jamais recadrée) ; le
squelette design system Claude Design de l'ancien brief (PP Neue Montreal 350, pilules, hairlines, zéro ombre) ;
toute référence imposée d'avance (ORYZO compris). Deux runs avec ce pipeline ont été jugés « très mauvais » puis
« horrible » (main, commit fcd9dcb, https://pearls-v2.vercel.app).

ÉTAT = LE DOSSIER (dossier connecté C:\Users\Nathalie Asus\Dev\PearlsV2 = dépôt GitHub nicolassalok1/PearlsV2).
Branche de travail V3 : v3-refero (depuis main). site/ est refait de zéro en conservant uniquement les actifs
Higgsfield validés : site/public/fil, site/public/img/rework, site/public/img/pdp, site/public/video,
site/public/img/macro-nacre.jpg — inventaire, job ids et retouches dans imagerie/MANIFEST.md, prompts dans
imagerie/BRIEFS.md. Ne jamais refaire une recherche ou un verrou validé ; lire le dossier avant d'agir.

GAMME (non négociable) : colliers de perles classiques et intemporels uniquement, partout — perles rondes calibrées,
soie nouée, aucun fermoir ni métal à l'image, aucun visage. Quatre pièces : Ras-du-cou 40 cm, Princesse 45 cm,
Double rang 42/45 cm, Opéra 80 cm (prix et calibres = gabarits à confirmer par Nicolas). Français.

RÈGLES PERMANENTES : Nicolas pousse lui-même sur GitHub (jamais de credentials, le MCP GitHub est en lecture seule) ;
Vercel (projet pearls-v2) construit une preview par branche à chaque push, main = production ; aucun secret dans un
fichier versionné (.refero.key gitignoré) ; Dev\pearls (V1) est une archive interdite ; imagerie générée ou licenciée
seulement — jamais une photo de moodboard/ shippée telle quelle, jamais de visage identifiable en référence, un still
validé avant toute vidéo, kling3_0 avec sound:"off" ; QA sur le rendu réel (Playwright 1440/768/390, reduced-motion,
poids, performance) jusqu'au vert, jamais d'écart « expliqué ». Si le skill refero-design ou le MCP refero manque :
le dire et s'arrêter, jamais improviser.
```
