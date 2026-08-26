# Pearls — site (V3)

Next.js 15 · App Router · TypeScript · CSS natif. Aucune bibliothèque UI, pas de Tailwind.

```bash
npm install
npm run build      # régénère app/tokens.css depuis ../resille/dna.json puis next build
npm start          # ou : qa/serve.sh (build + serveur :3100)
PLAYWRIGHT_MODULE=<chemin> npm run qa   # QA sur le rendu réel (Playwright installé globalement ou npm i -D playwright) → qa/RAPPORT.md, qa/shots/
npm run lint:css   # 0 box-shadow, 0 gradient, 0 border-radius > 0 dans le CSS livré
```

- **Look** : `app/tokens.css` est généré depuis la DNA (`resille/dna.json`, look seulement). Les composants
  consomment les tokens ; `app/globals.css` est la feuille unique.
- **Structure** : `../design/VERROU.md` (refero-design). Chaque composant cite sa source en tête de fichier.
- **Contenu** : `content/pieces.ts` (quatre pièces — noms, longueurs, calibres, prix = gabarits à confirmer),
  `content/site.ts` (textes de confiance, coordonnées).
- **Fontes** : Bodoni Moda (display) et Hanken Grotesk (texte) via `next/font/google`, auto-hébergées au build.
- **Images** : servies telles quelles (`images.unoptimized`), déjà exportées aux tailles validées par `check.py`.
- **Panier / commande** : état côté client (`localStorage` / `sessionStorage`), aucun prestataire de paiement
  (périmètre V3-preview).
- **QA** (`qa/qa.mjs`) : 3 viewports × 6 routes — erreurs JS, tresse unique, images dimensionnées, capitales
  ≤ 12 px, fontes, poids critique, ratio display/corps, contraste du texte sur photo, fil (coût de dessin par
  frame, tresse à l'arrivée, hauteur ≤ 14 %), reduced-motion, flux d'achat complet, `check.py` v2 sur chaque
  premier écran, lint CSS.
