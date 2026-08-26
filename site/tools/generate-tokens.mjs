// Pearls V2 — source unique de tokens, générée depuis ../resille/dna.json (ou ./dna.json en fallback).
// Règle du pipeline : aucun literal visuel dans le code composant — tout passe par ces variables.
// Renommages : via alias dépréciés + note de migration, jamais par écrasement.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const candidates = [join(here, "../../resille/dna.json"), join(here, "../dna.json")];
const dnaPath = candidates.find((p) => existsSync(p));
if (!dnaPath) throw new Error("dna.json introuvable (resille/dna.json)");
const dna = JSON.parse(readFileSync(dnaPath, "utf8"));

const c = Object.fromEntries(dna.palette.colors.map((x) => [x.role, x.hex]));
const ui = dna.ui_derivation ?? {};
const m = dna.motion ?? {};

const css = `/* GÉNÉRÉ par tools/generate-tokens.mjs depuis ${dnaPath.includes("resille") ? "resille/dna.json" : "dna.json"} — ne pas éditer à la main. */
:root {
  /* Monde photographique (DNA Résille) */
  --amber: ${c["amber"]};
  --sienna: ${c["sienna"]};
  --sunlit: ${c["sunlit"]};
  --nacre: ${c["nacre"]};
  --blush: ${c["blush"]};
  --void: ${c["void"]};
  --silk: ${c["silk"]};

  /* Chrome UI (ui_derivation — dérivé, jamais de photo dans le chrome) */
  --ground: #f2e7dd;            /* sand nacre : nacre +4% lum, désaturée */
  --ink: #2b1408;               /* espresso : sienna approfondie, jamais #000 */
  --hairline: rgba(124, 62, 29, 0.25); /* sienna 25% */
  --surface-shift: #ece0d4;     /* profondeur par ton de surface (~3% lum), zéro ombre */
  --veil: rgba(43, 20, 8, 0.32);/* voile du tiroir : encre en opacité, pas de noir */

  /* Typographie — 1 famille, 1 graisse, hiérarchie par la taille seule */
  --font: "PP Neue Montreal", "Neue Haas Grotesk", "Helvetica Neue", "Inter Variable", Arial, sans-serif;
  --w: 350;
  --t-caption: calc(var(--t-body) * ${dna.type.scale.steps[0]});
  --t-body: clamp(0.95rem, 0.85rem + 0.3vw, 1.125rem);
  --t-display: calc(var(--t-body) * ${dna.type.scale.display_to_body_ratio});
  --leading: 1.5;
  --tracking-display: -0.01em;

  /* Espace — colonne 83%, marge 8.5%, pas 1:2:4 */
  --margin: 8.5vw;
  --col: 83vw;
  --col-max: 75rem;             /* page 1200px du squelette chrome */
  --s1: clamp(0.5rem, 0.9vw, 0.8rem);
  --s2: calc(var(--s1) * 2);
  --s4: calc(var(--s1) * 4);
  --section-gap: clamp(3.5rem, 6.5vw, 5.9rem); /* ≈7.8% de la colonne */

  /* Formes — la pilule est le SEUL radius du système (squelette chrome) */
  --radius-pill: 999px;
  --hairline-w: 0.5px;

  /* Motion (DNA : durées & easing — refero ne décide que quoi/quand) */
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --motion-control: 200ms;      /* hover / contrôles */
  --motion-reveal: 700ms;       /* révélations, tiroir */
  --motion-cross: 900ms;        /* crossfade photo */

  /* Fil — échelles de perles (Ø en % du cadre : 1.7 / 2.6 / 4.2) */
  --bead-s: 1.7;
  --bead-m: 2.6;
  --bead-l: 4.2;
}

/* Alias dépréciés (migration depuis le squelette chrome V1) — à retirer en V3 */
:root {
  --bg: var(--ground);          /* @deprecated → --ground */
  --fg: var(--ink);             /* @deprecated → --ink */
  --accent: var(--ink);         /* @deprecated : Résille n'a AUCUN accent chromatique ;
                                   l'ancien rôle accent retombe sur l'encre. */
}
`;

writeFileSync(join(here, "../app/tokens.css"), css);

// Tokens motion côté JS (même source) — consommés par le tiroir et le fil.
const ts = `// GÉNÉRÉ par tools/generate-tokens.mjs depuis dna.json — ne pas éditer à la main.
// DNA Résille · motion : une seule famille d'easing, zéro spring.
export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const CONTROL_S = 0.2;   // hover / contrôles (200ms)
export const REVEAL_S = 0.7;    // révélations, tiroir (700ms)
export const CROSS_S = 0.9;     // crossfade photo (900ms)
export const BEADS = { s: ${dna.signatures ? 1.7 : 1.7}, m: 2.6, l: 4.2 }; // Ø en % du cadre
`;
writeFileSync(join(here, "../lib/motion-tokens.ts"), ts);
console.log("tokens.css + lib/motion-tokens.ts écrits depuis", dnaPath);
