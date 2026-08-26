# Pearls V2 — site (Stage 4)

Next.js 15 · App Router · zéro literal visuel dans les composants : tout vient de
`app/tokens.css` + `lib/motion-tokens.ts`, générés depuis `resille/dna.json` (source unique).

```bash
npm install
npm run build     # régénère les tokens depuis ../resille/dna.json puis build
npm start
```

- `npm run tokens` — régénère seulement les tokens (à relancer si `dna.json` évolue).
- QA Stage 5 : `python qa/qa.py` (serveur sur :3100 requis) — texte-sur-photo aux arrêts
  0/25/50/75/100 % de chaque chapitre, audit wheel, cadence de frames, reduced-motion.
- Typo : PP Neue Montreal (licence à poser) ; substitut de rendu temporaire InterVariable 350
  (voir `components/MANIFEST.md`, notes de migration).
- Imagerie : générée (Higgsfield Soul 2.0 / Nano Banana Pro), validée par `resille/tools/check.py` ;
  les photos du moodboard ne sont jamais shippées.
