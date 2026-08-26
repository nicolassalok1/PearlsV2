# Pearls — V3 (refero-design + design-dna)

Site e-commerce éditorial de colliers de perles. Branche de travail `v3-refero` ; `main` = production Vercel
(projet `pearls-v2`, preview publique par branche à chaque push).

| Dossier | Rôle |
|---|---|
| `site/` | Next.js 15 (App Router). `npm install && npm run build` ; `qa/serve.sh` puis `npm run qa` pour la QA sur le rendu réel. |
| `design/` | **VERROU.md** (verrou de références, structure des pages — refero-design), **LEDGER.md** (decision ledger). |
| `resille/` | La DNA Résille v2 (design-dna) : `PROMPT.md` (≤ 2 Ko, à joindre à toute génération avec `reference/resille.png`), `dna.json` (record), `tools/check.py` (tests look). Gouverne le look seulement. |
| `imagerie/` | `MANIFEST.md` (inventaire des actifs Higgsfield, job ids, retouches, rejets), `BRIEFS.md` (prompts). |
| `archive/v2/` | Pipeline site-conductor V2 (structure, validation, composants, skill) — archive, ne pas réutiliser. |

Règles permanentes : Nicolas pousse lui-même ; aucun secret versionné ; imagerie générée ou licenciée seulement,
jamais une photo du `moodboard/` (gitignoré) ; un still validé par `check.py` avant toute vidéo ; QA sur le rendu
réel jusqu'au vert, jamais d'écart « expliqué ».
