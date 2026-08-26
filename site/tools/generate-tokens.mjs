// Génère app/tokens.css depuis ../resille/dna.json (source unique du look).
// La mise en page (grille, espaces, tailles de sections) n'est PAS ici : elle vit
// dans les composants, gouvernée par design/VERROU.md (refero-design).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const dnaPath = join(here, "..", "..", "resille", "dna.json");
if (!existsSync(dnaPath)) {
  // Build hors dépôt complet (ex. Vercel sans les fichiers hors root) : on garde le tokens.css versionné.
  console.log("resille/dna.json absent — tokens.css versionné conservé");
  process.exit(0);
}
const dna = JSON.parse(readFileSync(dnaPath, "utf8"));

const hex = (role) => dna.palette.colors.find((c) => c.role === role)?.hex;
const rgb = (h) => {
  const n = parseInt(h.slice(1), 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

const sand = "#f2e7dd"; // ui_derivation.chrome_ground
const ink = "#2b1408"; // ui_derivation.ink
const sienna = hex("sienna");

const css = `/* Généré par tools/generate-tokens.mjs depuis resille/dna.json — ne pas éditer à la main.
   Version DNA : ${dna.meta.version} */
:root {
  /* palette mesurée (imagerie) */
  --amber: ${hex("amber")};
  --sienna: ${sienna};
  --sunlit: ${hex("sunlit")};
  --nacre: ${hex("nacre")};
  --blush: ${hex("blush")};
  --void: ${hex("void")};
  --silk: ${hex("silk")};

  /* chrome dérivé (ui_derivation) */
  --sand: ${sand};
  --ink: ${ink};
  --ink-rgb: ${rgb(ink)};
  --ink-2: rgba(${rgb(ink)}, 0.62);
  --hair: rgba(${rgb(sienna)}, 0.25);
  --line: rgba(${rgb(ink)}, 0.35);
  --focus: ${sienna};

  /* type — rôles fixés par la DNA v2 */
  --font-display: var(--font-bodoni), "Bodoni 72", Didot, Georgia, serif;
  --font-text: var(--font-hanken), "Helvetica Neue", Arial, sans-serif;
  --fs-label: 12px;
  --fs-body: 15px;
  --fs-price: 20px;
  --fs-name-tile: 40px;
  --fs-name: 64px;
  --fs-title: 96px;
  --fs-mast: clamp(88px, 12.5vw, 168px);
  --lh-body: 1.55;
  --track-caps: 0.12em;
  --track-display: -0.012em;

  /* motion — feel DNA, timings refero motion.md */
  --dur-fast: 120ms;
  --dur: 200ms;
  --dur-slow: 320ms;
  --ease-out: cubic-bezier(0.2, 0, 0, 1);
  --ease-in: cubic-bezier(0.4, 0, 1, 1);

  /* interdits rendus mécaniques : radius 0, aucune ombre */
  --radius: 0;
}
@media (max-width: 900px) {
  :root { --fs-name: 48px; --fs-title: 64px; --fs-name-tile: 32px; }
}
@media (max-width: 600px) {
  :root { --fs-name: 44px; --fs-title: 56px; --fs-name-tile: 30px; --fs-price: 18px; }
}
@media (prefers-reduced-motion: reduce) {
  :root { --dur-fast: 0ms; --dur: 0ms; --dur-slow: 0ms; }
}
`;

writeFileSync(join(here, "..", "app", "tokens.css"), css);
console.log("tokens.css écrit depuis resille/dna.json v" + dna.meta.version);
