#!/usr/bin/env python3
"""@deprecated (26/08, E8) — QA v1 du site validé, conservée jusqu'en V3 ; la QA courante est qa.py (v2).
Stage 5 — QA du rendu réel (site-conductor).
Contrôles : texte-sur-photo à 0/25/50/75/100% de chaque chapitre, reduced-motion complet,
scroll natif (aucun wheel preventDefault), cadence de frames au scrub, screenshots pour check.py.
"""
import json, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

import os
BASE = os.environ.get("QA_BASE", "http://localhost:3000")
OUT = Path(__file__).parent / "shots"
OUT.mkdir(exist_ok=True)
rapport = {"text_over_photo": [], "wheel_listeners": None, "frames": None, "reduced": {}, "font_sizes": {}, "pure_poles": {}}

HIT_TEST = """
() => {
  const imgs = [...document.querySelectorAll('img')].map(i => i.getBoundingClientRect())
    .filter(r => r.width > 40 && r.height > 40 && r.bottom > 0 && r.top < innerHeight);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: n => n.textContent.trim().length > 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
  });
  const hits = [];
  const opaque = (el) => {
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      const bg = getComputedStyle(e).backgroundColor;
      const m = bg.match(/rgba?\\(([^)]+)\\)/);
      if (m) { const p = m[1].split(',').map(parseFloat); if (p.length < 4 || p[3] >= 0.99) return true; }
    }
    return false;
  };
  let node;
  while ((node = walker.nextNode())) {
    const el = node.parentElement;
    if (!el) continue;
    const range = document.createRange(); range.selectNode(node);
    const r = range.getBoundingClientRect();
    if (r.width === 0 || r.height === 0 || r.bottom < 0 || r.top > innerHeight) continue;
    for (const ir of imgs) {
      const ix = Math.max(0, Math.min(r.right, ir.right) - Math.max(r.left, ir.left));
      const iy = Math.max(0, Math.min(r.bottom, ir.bottom) - Math.max(r.top, ir.top));
      if (ix > 2 && iy > 2 && !opaque(el)) {
        hits.push({ text: node.textContent.trim().slice(0, 40), rect: [r.left, r.top] });
      }
    }
  }
  return hits;
}
"""

FONT_AUDIT = """
() => {
  const sizes = new Set();
  for (const el of document.querySelectorAll('section, main, header')) {
    for (const n of el.querySelectorAll('*')) {
      if (n.childNodes.length && [...n.childNodes].some(c => c.nodeType === 3 && c.textContent.trim())) {
        const r = n.getBoundingClientRect();
        if (r.width && r.height) sizes.add(Math.round(parseFloat(getComputedStyle(n).fontSize)));
      }
    }
  }
  return [...sizes].sort((a,b)=>a-b);
}
"""

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        # — instrumentation wheel : détecter tout listener wheel non-passif (hijack)
        ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx.new_page()
        page.add_init_script("""
          window.__wheelListeners = [];
          const orig = EventTarget.prototype.addEventListener;
          EventTarget.prototype.addEventListener = function(type, fn, opts) {
            if (type === 'wheel' || type === 'touchmove') {
              const passive = typeof opts === 'object' && opts ? !!opts.passive : false;
              window.__wheelListeners.push({ type, passive });
            }
            return orig.call(this, type, fn, opts);
          };
        """)
        page.goto(BASE + "/", wait_until="networkidle")
        page.wait_for_timeout(600)

        rapport["wheel_listeners"] = page.evaluate("() => window.__wheelListeners")

        # — chapitres : stops 0/25/50/75/100%
        chapitres = page.evaluate("""() => [...document.querySelectorAll('section.chapitre')].map(s => ({id: s.id, top: s.offsetTop, h: s.offsetHeight}))""")
        vh = 900
        for ch in chapitres:
            for frac in (0, 0.25, 0.5, 0.75, 1.0):
                y = ch["top"] - vh * (1 - frac) + ch["h"] * frac
                y = max(0, min(y, page.evaluate("() => document.documentElement.scrollHeight") - vh))
                page.evaluate(f"window.scrollTo(0, {y})")
                page.wait_for_timeout(180)
                hits = page.evaluate(HIT_TEST)
                if hits:
                    rapport["text_over_photo"].append({"chapitre": ch["id"], "stop": frac, "hits": hits})
            # screenshot à l'entrée pleine du chapitre
            page.evaluate(f"window.scrollTo(0, {ch['top']})")
            page.wait_for_timeout(700)
            page.screenshot(path=str(OUT / f"{ch['id']}.png"))

        rapport["font_sizes"]["home"] = page.evaluate(FONT_AUDIT)

        # — cadence de frames pendant un scrub continu (scroll piloté, mesure rAF)
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(300)
        frames = page.evaluate("""
          () => new Promise(res => {
            const deltas = [];
            let last = performance.now(); let y = 0;
            const max = document.documentElement.scrollHeight - innerHeight;
            const step = () => {
              const now = performance.now();
              deltas.push(now - last); last = now;
              y += max / 240;  // ~4 s de scrub
              window.scrollTo(0, y);
              if (y < max) requestAnimationFrame(step); else res(deltas.slice(1));
            };
            requestAnimationFrame(step);
          })
        """)
        frames.sort()
        n = len(frames)
        rapport["frames"] = {
            "n": n,
            "p50": round(frames[n // 2], 1),
            "p95": round(frames[int(n * 0.95)], 1),
            "max": round(frames[-1], 1),
            "jank_over_20ms": sum(1 for d in frames if d > 20),
        }

        # — pôles purs sur frame chrome (ch-5)
        page.evaluate("document.getElementById('ch-5').scrollIntoView()")
        page.wait_for_timeout(700)
        page.screenshot(path=str(OUT / "chrome-ch5.png"))

        # — PDP + collections + checkout
        for path, name in [("/piece/la-tresse", "pdp"), ("/collections", "collections"), ("/checkout", "checkout")]:
            page.goto(BASE + path, wait_until="networkidle")
            page.wait_for_timeout(600)
            page.screenshot(path=str(OUT / f"{name}.png"))
            hits = page.evaluate(HIT_TEST)
            if hits:
                rapport["text_over_photo"].append({"chapitre": name, "stop": "load", "hits": hits})
            rapport["font_sizes"][name] = page.evaluate(FONT_AUDIT)
        ctx.close()

        # — reduced-motion : la page complète en statique
        ctx2 = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        pg = ctx2.new_page()
        pg.goto(BASE + "/", wait_until="networkidle")
        pg.wait_for_timeout(600)
        rapport["reduced"]["fil_fixe_absent"] = pg.evaluate("() => !document.querySelector('svg.fil path[stroke-width]') || !document.querySelector('svg.fil')")
        rapport["reduced"]["fils_statiques"] = pg.evaluate("() => document.querySelectorAll('svg.fil-statique').length")
        rapport["reduced"]["reveals_visibles"] = pg.evaluate("() => [...document.querySelectorAll('.reveal')].every(e => getComputedStyle(e).opacity === '1')")
        pg.screenshot(path=str(OUT / "reduced-full.png"), full_page=True)
        ctx2.close()
        browser.close()

    print(json.dumps(rapport, indent=2, ensure_ascii=False))

if __name__ == "__main__":
    run()
