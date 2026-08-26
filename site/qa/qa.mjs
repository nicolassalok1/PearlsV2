// QA sur le rendu réel — Pearls V3.
// Prérequis : qa/serve.sh (build de production + serveur sur :3100), Playwright global, python3 + pillow + numpy.
// node qa/qa.mjs  → qa/rapport.json, qa/RAPPORT.md, captures dans qa/shots/
// Playwright : `npm i -D playwright` (ou PLAYWRIGHT_MODULE=<chemin du module>) — non listé dans package.json pour ne pas alourdir le build Vercel.
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BASE = process.env.QA_BASE || "http://localhost:3100";
const OUT = join(process.cwd(), "qa", "shots");
mkdirSync(OUT, { recursive: true });

const VIEWPORTS = [
  { w: 1440, h: 900, tag: "1440" },
  { w: 768, h: 1024, tag: "768" },
  { w: 390, h: 844, tag: "390" },
];
const ROUTES = [
  { path: "/", name: "home" },
  { path: "/collection", name: "collection" },
  { path: "/collection/princesse", name: "fiche" },
  { path: "/panier", name: "panier" },
  { path: "/commande", name: "commande" },
  { path: "/matieres", name: "matieres" },
];

const report = { date: new Date().toISOString(), base: BASE, pages: [], checks: [] };
const check = (id, ok, evidence, sev = "P1") => { report.checks.push({ id, ok, evidence, sev }); return ok; };

const browser = await chromium.launch({ args: ["--disable-lcd-text"] }); // anticrénelage gris : pas de franges colorées de sous-pixels dans les mesures de teinte

function lum(r, g, b) {
  const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

async function contrastBehind(page, selector, textLum) {
  // Cache le texte, capture le viewport, mesure la luminance moyenne / p90 sous la boîte du texte.
  const box = await page.evaluate((sel) => { const el = document.querySelector(sel); if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; }, selector);
  if (!box || box.w < 2 || box.h < 2) return null;
  await page.evaluate((sel) => { document.querySelector(sel).style.visibility = "hidden"; }, selector);
  const png = await page.screenshot({ clip: { x: Math.max(0, box.x), y: Math.max(0, box.y), width: Math.max(2, Math.min(box.w, 1400)), height: Math.max(2, box.h) } });
  await page.evaluate((sel) => { document.querySelector(sel).style.visibility = ""; }, selector);
  const tmp = join(OUT, "_contrast.png"); writeFileSync(tmp, png);
  const out = execFileSync("python3", ["-c", `
from PIL import Image; import numpy as np, sys
im=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float)/255
c=np.where(im<=0.03928, im/12.92, ((im+0.055)/1.055)**2.4)
L=0.2126*c[...,0]+0.7152*c[...,1]+0.0722*c[...,2]
print(L.mean(), np.percentile(L,90), np.percentile(L,75))
`, tmp]).toString().trim().split(" ").map(Number);
  const [mean, p90, p75] = out;
  const cr = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  return { mean: cr(textLum, mean), p75: cr(textLum, p75), p90: cr(textLum, p90) };
}

for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 1 });
  for (const r of ROUTES) {
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    const responses = [];
    page.on("response", async (res) => { try { const h = res.headers(); const len = Number(h["content-length"] || 0); responses.push({ url: res.url(), type: h["content-type"] || "", bytes: len }); } catch {} });

    await page.goto(BASE + r.path, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);

    // Poids au-dessus du pli (tout ce qui est chargé avant le premier défilement), vidéo à part
    const isVideo = (x) => /video|\.mp4|\.webm/.test(x.type + x.url);
    const isFil = (x) => /\/fil\//.test(x.url);
    const staticBytes = responses.filter((x) => !isVideo(x) && !isFil(x)).reduce((n, x) => n + x.bytes, 0);
    const videoBytes = responses.filter(isVideo).reduce((n, x) => n + x.bytes, 0);
    // critique = ce qu'il faut pour peindre le premier écran : document, css, js, fontes, image(s) fetchpriority=high
    const criticalUrls = await page.evaluate(() => [...document.querySelectorAll("img[fetchpriority=high]")].map((i) => i.currentSrc));
    const criticalBytes = responses.filter((x) => /text\/html|text\/css|javascript|font/.test(x.type) || criticalUrls.includes(x.url)).reduce((n, x) => n + x.bytes, 0);
    const heaviest = [...responses].sort((a, b) => b.bytes - a.bytes).slice(0, 8).map((x) => `${x.url.replace(BASE, "")} ${(x.bytes / 1024).toFixed(0)} Ko`);

    // Captures : viewport (PNG pour check.py) puis pleine page (JPEG)
    const topPng = join(OUT, `${r.name}-${vp.tag}-top.png`);
    await page.screenshot({ path: topPng });

    // Métriques DOM
    const dom = await page.evaluate(() => {
      const fs = (el) => parseFloat(getComputedStyle(el).fontSize);
      const body = fs(document.body);
      const mast = document.querySelector("[data-mast]");
      const imgsNoDims = [...document.images].filter((i) => !i.getAttribute("width") || !i.getAttribute("height")).length;
      const capsAbove12 = [...document.querySelectorAll("body *")].filter((el) => { const cs = getComputedStyle(el); return cs.textTransform === "uppercase" && parseFloat(cs.fontSize) > 12.5 && el.textContent.trim().length > 0 && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()); }).map((el) => el.className).slice(0, 5);
      const fonts = [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family);
      const braids = document.querySelectorAll("[data-braid]").length;
      const h1 = document.querySelectorAll("h1").length;
      const headings = [...document.querySelectorAll("h1,h2,h3")].map((h) => h.tagName);
      return { body, mast: mast ? fs(mast) : null, imgsNoDims, capsAbove12, fonts: [...new Set(fonts)], braids, h1, headings, height: document.documentElement.scrollHeight, title: document.title };
    });

    // Contraste du texte posé sur la photo (home)
    let contrast = null;
    if (r.path === "/") {
      const sandL = lum(242, 231, 221);
      contrast = { mast: await contrastBehind(page, "[data-mast]", sandL), caption: await contrastBehind(page, "[data-hero-caption]", sandL) };
      // nav en encre sur le haut de la photo
      const inkL = lum(43, 20, 8);
      contrast.nav = await contrastBehind(page, ".nav__group", inkL);
    }

    // Défilement instantané complet (déclenche reveals, lazy, fil) puis pleine page
    await page.evaluate(async () => {
      document.documentElement.style.scrollBehavior = "auto";
      const H = document.documentElement.scrollHeight;
      for (let y = 0; y <= H; y += 250) { window.scrollTo(0, y); await new Promise((res) => setTimeout(res, 40)); }
      window.scrollTo(0, 0); await new Promise((res) => setTimeout(res, 250));
    });
    await page.screenshot({ path: join(OUT, `${r.name}-${vp.tag}.jpg`), fullPage: true, quality: 82 });

    // Le fil : cadence pendant un défilement piloté (home seulement)
    let fil = null;
    if (r.path === "/") {
      fil = await page.evaluate(async () => {
        const el = document.querySelector("[data-fil]");
        if (!el) return null;
        const top = el.getBoundingClientRect().top + window.scrollY;
        const vh = window.innerHeight;
        const start = top - vh, end = top - vh * 0.3 + 60;
        const scrub = async (from, to) => {
          window.scrollTo(0, from);
          await new Promise((res) => setTimeout(res, 700));
          const deltas = []; let last = performance.now(); let y = from; const step = (to - from) / 90;
          await new Promise((res) => {
            const loop = () => {
              const now = performance.now(); deltas.push(now - last); last = now;
              y += step; window.scrollTo(0, y);
              if (y < to) requestAnimationFrame(loop); else res();
            };
            requestAnimationFrame(loop);
          });
          await new Promise((res) => setTimeout(res, 120));
          const sorted = [...deltas].sort((a, b) => a - b);
          return { frames: deltas.length, p95: Math.round(sorted[Math.floor(sorted.length * 0.95)] * 10) / 10, mean: Math.round(deltas.reduce((a, b) => a + b, 0) / deltas.length * 10) / 10 };
        };
        // Référence : même défilement piloté sur la grille des pièces (aucun scrub), puis la bande du fil.
        const base = await scrub(vh * 0.9, vh * 1.6);
        const band = await scrub(start, end);
        const frame = el.dataset.frame, state = el.dataset.state, drawP95 = Number(el.dataset.drawP95 || 0);
        const heightPct = 100 * el.getBoundingClientRect().height / vh;
        return { frames: band.frames, p95: band.p95, mean: band.mean, basP95: base.p95, baseMean: base.mean, drawP95, endFrame: frame, state, heightPct: Math.round(heightPct * 10) / 10 };
      });
    }

    report.pages.push({ route: r.path, name: r.name, viewport: vp.tag, errors, staticBytes, videoBytes, criticalBytes, heaviest, dom, contrast, fil });
    await page.close();
  }
  await ctx.close();
}

// Reduced motion : home à 1440
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const rm = await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    const H = document.documentElement.scrollHeight;
    for (let y = 0; y <= H; y += 300) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
    const videos = [...document.querySelectorAll("video")].map((v) => ({ ready: v.classList.contains("is-ready"), paused: v.paused, src: v.currentSrc }));
    const reveals = [...document.querySelectorAll(".reveal")].map((e) => getComputedStyle(e).opacity);
    const fil = document.querySelector("[data-fil]")?.dataset.state;
    return { videos, reveals, fil };
  });
  await page.screenshot({ path: join(OUT, "home-1440-reduced.jpg"), fullPage: true, quality: 82 });
  report.reducedMotion = rm;
  await page.close(); await ctx.close();
}

// Flux d'achat : ajouter → volet → panier → commande → confirmation (1440)
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(BASE + "/collection/princesse", { waitUntil: "networkidle" });
  await page.click(".pdp__buy .btn--fill");
  await page.waitForSelector(".drawer-root.is-open", { timeout: 3000 });
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(OUT, "flux-1-volet-1440.jpg"), quality: 82 });
  const drawerText = await page.textContent(".drawer");
  await page.click(".drawer__actions a.btn--fill");
  await page.waitForURL("**/commande");
  await page.waitForTimeout(400);
  await page.fill("#email", "nicolas@example.fr"); await page.click("text=Continuer");
  await page.fill("#postal", "75008"); await page.waitForSelector("input[name=shipping]");
  await page.check("input[name=shipping][value=colissimo]");
  await page.fill("#name", "Nicolas Pelletier"); await page.fill("#street", "12 rue de la Paix"); await page.fill("#city", "Paris"); await page.fill("#phone", "06 12 34 56 78");
  await page.screenshot({ path: join(OUT, "flux-2-livraison-1440.jpg"), fullPage: true, quality: 82 });
  await page.click("text=Continuer vers le paiement");
  await page.fill("#card", "4242 4242 4242 4242"); await page.fill("#exp", "12 / 28"); await page.fill("#cvc", "123");
  await page.screenshot({ path: join(OUT, "flux-3-paiement-1440.jpg"), fullPage: true, quality: 82 });
  await page.click("button[type=submit]:has-text('Payer')");
  await page.waitForURL("**/commande/confirmation", { timeout: 5000 });
  await page.waitForTimeout(500);
  await page.screenshot({ path: join(OUT, "flux-4-confirmation-1440.jpg"), fullPage: true, quality: 82 });
  const confText = await page.textContent("main");
  const cartAfter = await page.evaluate(() => localStorage.getItem("pearls-cart-v3"));
  report.flow = { errors, drawerHasPiece: /1 pièce/.test(drawerText || ""), confirmed: /Merci\./.test(confText || ""), cartCleared: cartAfter === "[]" };
  await page.close(); await ctx.close();
}

await browser.close();

// ---- check.py v2 sur chaque viewport rendu ----
const dna = join(process.cwd(), "..", "resille", "dna.json");
const ref = join(process.cwd(), "..", "resille", "reference", "resille.png");
const checkpy = join(process.cwd(), "..", "resille", "tools", "check.py");
report.checkpy = [];
for (const p of report.pages) {
  const png = join(OUT, `${p.name}-${p.viewport}-top.png`);
  let out = "", ok = true;
  try { out = execFileSync("python3", [checkpy, png, "--dna", dna, "--reference", ref]).toString(); }
  catch (e) { ok = false; out = (e.stdout || "").toString(); }
  const auto = [...out.matchAll(/^\s+(ok|X)\s+(\S+)\s+(.*)$/gm)].map((m) => ({ id: m[2], ok: m[1] === "ok", evidence: m[3] }));
  report.checkpy.push({ page: `${p.name}-${p.viewport}`, ok, auto });
}

// ---- lint CSS ----
let lint = null;
try { lint = JSON.parse(execFileSync("node", ["qa/lint-css.mjs"]).toString()); } catch (e) { lint = JSON.parse((e.stdout || "{}").toString() || "{}"); }
report.lint = lint;

// ---- verdicts ----
for (const p of report.pages) {
  const tag = `${p.name}-${p.viewport}`;
  check(`${tag}:erreurs-js`, p.errors.length === 0, p.errors.join(" | ") || "0 erreur", "P0");
  check(`${tag}:tresse-unique`, p.dom.braids === 1, `${p.dom.braids} [data-braid]`, "P1");
  check(`${tag}:images-dimensionnees`, p.dom.imgsNoDims === 0, `${p.dom.imgsNoDims} <img> sans width/height`, "P2");
  check(`${tag}:capitales-≤12px`, p.dom.capsAbove12.length === 0, p.dom.capsAbove12.join(", ") || "aucune capitale au-dessus de 12 px", "P1");
  check(`${tag}:fonts`, p.dom.fonts.some((f) => /Bodoni/.test(f)) && p.dom.fonts.some((f) => /Hanken/.test(f)), p.dom.fonts.join(", "), "P1");
  check(`${tag}:h1-unique`, p.dom.h1 === 1, `${p.dom.h1} h1`, "P2");
  check(`${tag}:poids-critique`, p.criticalBytes <= 1.5 * 1024 * 1024, `${(p.criticalBytes / 1024).toFixed(0)} Ko pour le premier écran (document, css, js, fontes, poster) — plafond 1 536 Ko · chargé avant défilement hors vidéo/fil : ${(p.staticBytes / 1024).toFixed(0)} Ko · vidéo ${(p.videoBytes / 1024).toFixed(0)} Ko`, "P1");
  if (p.dom.mast) {
    const ratio = p.dom.mast / p.dom.body;
    const floor = p.viewport === "390" ? 5 : p.viewport === "768" ? 6 : 8;
    check(`${tag}:ratio-display`, ratio >= floor, `masthead ${p.dom.mast.toFixed(0)} px / corps ${p.dom.body} px = ${ratio.toFixed(1)}× (plancher ${floor}×)`, "P1");
  }
  if (p.contrast) {
    if (p.contrast.mast) check(`${tag}:contraste-masthead`, p.contrast.mast.mean >= 3, `sable sur photo : moyen ${p.contrast.mast.mean.toFixed(1)}:1 · p75 ${p.contrast.mast.p75.toFixed(1)} · p90 ${p.contrast.mast.p90.toFixed(1)} (grand texte, plancher 3:1)`, "P1");
    if (p.contrast.caption) check(`${tag}:contraste-legende`, p.contrast.caption.mean >= 4.5 && p.contrast.caption.p75 >= 3, `sable sur photo : moyen ${p.contrast.caption.mean.toFixed(1)}:1 · p75 ${p.contrast.caption.p75.toFixed(1)} · p90 ${p.contrast.caption.p90.toFixed(1)} (plancher 4,5 moyen · 3 p75)`, "P1");
    if (p.contrast.nav) check(`${tag}:contraste-nav`, p.contrast.nav.mean >= 4.5, `encre sur photo : moyen ${p.contrast.nav.mean.toFixed(1)}:1 · p75 ${p.contrast.nav.p75.toFixed(1)}`, "P1");
  }
  if (p.fil) {
    // 60 fps : le travail du scrub par frame (dessin canvas, mesuré dans le composant) doit rester ≤ 4 ms, soit moins d'un quart du budget de 16,7 ms.
    // Les cadences de défilement du conteneur (rendu logiciel, sans GPU) sont données à titre de témoin, avec le même défilement sans scrub.
    check(`${tag}:fil-60fps`, p.fil.drawP95 > 0 && p.fil.drawP95 <= 4, `dessin p95 ${p.fil.drawP95} ms par frame (plafond 4 ms) · témoin conteneur : scrub p95 ${p.fil.p95} ms / sans scrub p95 ${p.fil.basP95} ms (moyennes ${p.fil.mean} / ${p.fil.baseMean}) · ${p.fil.frames} frames`, "P1");
    check(`${tag}:fil-tresse-arrivee`, p.fil.endFrame === "90" || p.fil.endFrame === "89", `frame d'arrivée ${p.fil.endFrame} (état ${p.fil.state})`, "P1");
    check(`${tag}:fil-hauteur`, p.fil.heightPct <= 14, `${p.fil.heightPct}% du viewport (plafond 14 %)`, "P1");
  }
}
check("reduced-motion:videos", report.reducedMotion.videos.every((v) => !v.ready && v.paused), JSON.stringify(report.reducedMotion.videos), "P1");
check("reduced-motion:reveals", report.reducedMotion.reveals.every((o) => o === "1"), `opacités ${[...new Set(report.reducedMotion.reveals)].join(",")}`, "P1");
check("reduced-motion:fil", report.reducedMotion.fil === "static", `état ${report.reducedMotion.fil}`, "P1");
check("flux:volet", report.flow.drawerHasPiece, "volet ouvert avec 1 pièce", "P0");
check("flux:confirmation", report.flow.confirmed && report.flow.cartCleared, `confirmation ${report.flow.confirmed} · panier vidé ${report.flow.cartCleared}`, "P0");
check("flux:erreurs-js", report.flow.errors.length === 0, report.flow.errors.join(" | ") || "0 erreur", "P0");
for (const c of report.checkpy) for (const a of c.auto) check(`checkpy:${c.page}:${a.id}`, a.ok, a.evidence, "P1");
check("lint:no-chrome-effects", lint && lint.ok, lint ? (lint.findings.join(" | ") || "0 ombre, 0 dégradé, 0 radius") : "lint non exécuté", "P1");

const failed = report.checks.filter((c) => !c.ok);
report.summary = { total: report.checks.length, failed: failed.length };
writeFileSync(join(process.cwd(), "qa", "rapport.json"), JSON.stringify(report, null, 1));

// ---- RAPPORT.md ----
const lines = [];
lines.push(`# QA Pearls V3 — rendu réel`, ``, `${report.date} · ${BASE}`, ``, `**${report.checks.length} contrôles · ${failed.length} échec${failed.length > 1 ? "s" : ""}**`, ``);
lines.push(`| Contrôle | Sév. | Résultat | Preuve |`, `|---|---|---|---|`);
for (const c of report.checks) lines.push(`| ${c.id} | ${c.sev} | ${c.ok ? "ok" : "**X**"} | ${String(c.evidence).replace(/\|/g, "/").slice(0, 160)} |`);
lines.push(``, `## Pages`, ``, `| Page | Viewport | Hauteur | Poids hors vidéo | Vidéo | Erreurs |`, `|---|---|---|---|---|---|`);
for (const p of report.pages) lines.push(`| ${p.route} | ${p.viewport} | ${p.dom.height} px | ${(p.staticBytes / 1024).toFixed(0)} Ko | ${(p.videoBytes / 1024).toFixed(0)} Ko | ${p.errors.length} |`);
lines.push(``, `## Ressources les plus lourdes (premier chargement)`, ``);
for (const p of report.pages) lines.push(`- ${p.route} @${p.viewport} : ${p.heaviest.slice(0, 5).join(" · ")}`);
lines.push(``, `Captures : \`qa/shots/<page>-<viewport>.jpg\` (pleine page), \`-top.png\` (premier écran, entrée de check.py), \`home-1440-reduced.jpg\`, \`flux-*.jpg\`.`);
writeFileSync(join(process.cwd(), "qa", "RAPPORT.md"), lines.join("\n") + "\n");
console.log(`${report.checks.length} contrôles · ${failed.length} échecs`);
for (const c of failed) console.log(`  X ${c.id} — ${c.evidence}`);
process.exit(failed.length ? 1 : 0);
