// Lint DNA v2 « no-chrome-effects » : 0 box-shadow, 0 gradient, 0 border-radius > 0 dans le CSS livré.
// node qa/lint-css.mjs  (après `next build`)
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = join(process.cwd(), ".next", "static", "css");
let files = [];
try { files = readdirSync(dir).filter((f) => f.endsWith(".css")); } catch { console.error("pas de CSS construit — lancer next build"); process.exit(2); }

const findings = [];
for (const f of files) {
  const css = readFileSync(join(dir, f), "utf8");
  for (const m of css.matchAll(/box-shadow\s*:\s*([^;}]+)/g)) if (!/^\s*none\s*$/.test(m[1])) findings.push(`${f}: box-shadow ${m[1].trim()}`);
  for (const m of css.matchAll(/(linear|radial|conic)-gradient\(/g)) findings.push(`${f}: ${m[1]}-gradient`);
  for (const m of css.matchAll(/border-radius\s*:\s*([^;}]+)/g)) {
    const v = m[1].trim();
    if (!(v === "0" || v === "0px" || v === "var(--radius)")) findings.push(`${f}: border-radius ${v}`);
  }
  for (const m of css.matchAll(/text-shadow\s*:\s*([^;}]+)/g)) if (!/^\s*none\s*$/.test(m[1])) findings.push(`${f}: text-shadow ${m[1].trim()}`);
  for (const m of css.matchAll(/filter\s*:\s*(drop-shadow|blur)/g)) findings.push(`${f}: filter ${m[1]}`);
}
const result = { files, findings, ok: findings.length === 0 };
console.log(JSON.stringify(result, null, 1));
process.exit(result.ok ? 0 : 1);
