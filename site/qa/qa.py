#!/usr/bin/env python3
"""Stage 5 — QA v2 du rendu réel (site-conductor · rework 26/08, ledger E8).
Contrôles : texte × TOUT calque graphique (img, picture, video, canvas, svg) et bande du fil × photo
aux arrêts 0/25/50/75/100 % de chaque chapitre ; captures 25/50/75 % pour check.py (frames vidéo
comprises) ; reduced-motion = aucune lecture auto, aucune séquence chargée ; scroll natif ; 60 fps ;
budget de poids au-dessus du pli ; viewports 390/768 sur sources portrait.
Usage : QA_BASE=http://localhost:3000 python3 qa.py  → shots/ + rapport JSON sur stdout.
"""
import json, os, re, subprocess, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = os.environ.get("QA_BASE", "http://localhost:3000")
RACINE = Path(__file__).resolve().parents[2]  # dépôt
CHECK = RACINE / "resille" / "tools" / "check.py"
DNA = RACINE / "resille" / "dna.json"
OUT = Path(__file__).parent / "shots"
OUT.mkdir(exist_ok=True)
NB = 6
rapport = {"overlaps": [], "fil_sur_photo": [], "check": {}, "wheel_listeners": None, "frames": None,
           "reduced": {}, "poids": {}, "portrait": {}, "font_sizes": {}, "debordement": {}}

# — texte × calque graphique : tout nœud texte visible qui recouvre un calque graphique visible
HIT_TEST = """
() => {
  const vis = (el) => { const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') return false;
    for (let e = el; e && e !== document.body; e = e.parentElement) { if (parseFloat(getComputedStyle(e).opacity) < 0.05) return false; } return true; };
  // rect visible d'un élément = son rect ∩ les rects de ses ancêtres à overflow non visible (Embla, scène…)
  const clip = (el) => { let r = el.getBoundingClientRect(); let x0 = r.left, y0 = r.top, x1 = r.right, y1 = r.bottom;
    for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) { const o = getComputedStyle(e).overflow;
      if (o !== 'visible') { const c = e.getBoundingClientRect(); x0 = Math.max(x0, c.left); y0 = Math.max(y0, c.top); x1 = Math.min(x1, c.right); y1 = Math.min(y1, c.bottom); } }
    return { left: x0, top: y0, right: x1, bottom: y1, width: Math.max(0, x1 - x0), height: Math.max(0, y1 - y0) }; };
  const gfx = [...document.querySelectorAll('img, video, canvas, svg')].filter(vis).map(g => ({ tag: g.tagName.toLowerCase(), r: clip(g) }))
    .filter(g => g.r.width > 24 && g.r.height > 24 && g.r.bottom > 0 && g.r.top < innerHeight);
  // un texte posé sur un fond opaque (header, tiroir) ne recouvre aucune photo : exclu (loi v1 conservée)
  const opaque = (el) => { for (let e = el; e && e !== document.body; e = e.parentElement) { const bg = getComputedStyle(e).backgroundColor;
    const m = bg.match(/rgba?\\(([^)]+)\\)/); if (m) { const p = m[1].split(',').map(parseFloat); if (p.length < 4 || p[3] >= 0.99) return e; } } return null; };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: n => n.textContent.trim().length > 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  const hits = []; let node;
  while ((node = walker.nextNode())) {
    const el = node.parentElement; if (!el || !vis(el)) continue;
    const fond = opaque(el); if (fond && !fond.querySelector('img, video, canvas, svg')) continue;
    const range = document.createRange(); range.selectNode(node); const rr = range.getBoundingClientRect();
    const c = clip(el); const r = { left: Math.max(rr.left, c.left), top: Math.max(rr.top, c.top), right: Math.min(rr.right, c.right), bottom: Math.min(rr.bottom, c.bottom) };
    if (r.right - r.left <= 0 || r.bottom - r.top <= 0 || r.bottom < 0 || r.top > innerHeight) continue;
    for (const g of gfx) {
      const ix = Math.max(0, Math.min(r.right, g.r.right) - Math.max(r.left, g.r.left));
      const iy = Math.max(0, Math.min(r.bottom, g.r.bottom) - Math.max(r.top, g.r.top));
      if (ix > 2 && iy > 2) hits.push({ text: node.textContent.trim().slice(0, 40), sur: g.tag, rect: [Math.round(r.left), Math.round(r.top)] });
    }
  }
  return hits;
}
"""

# — bande du fil × photo/vidéo : la bande ne partage jamais un pixel avec une photographie (E2)
FIL_PHOTO = """
() => {
  const vis = (el) => { for (let e = el; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e);
    if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) < 0.05) return false; } return true; };
  const clip = (el) => { let r = el.getBoundingClientRect(); let x0 = r.left, y0 = r.top, x1 = r.right, y1 = r.bottom;
    for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) { const o = getComputedStyle(e).overflow;
      if (o !== 'visible') { const c = e.getBoundingClientRect(); x0 = Math.max(x0, c.left); y0 = Math.max(y0, c.top); x1 = Math.min(x1, c.right); y1 = Math.min(y1, c.bottom); } }
    return { left: x0, top: y0, right: x1, bottom: y1, width: Math.max(0, x1 - x0), height: Math.max(0, y1 - y0) }; };
  const bandes = [...document.querySelectorAll('[data-fil-bande]')].filter(vis).map(clip).filter(r => r.height > 0 && r.bottom > 0 && r.top < innerHeight);
  const photos = [...document.querySelectorAll('img, video')].filter(vis).filter(p => !p.closest('[data-fil-bande]')).map(clip).filter(r => r.width > 24 && r.height > 24);
  const out = [];
  for (const b of bandes) for (const p of photos) {
    const ix = Math.max(0, Math.min(b.right, p.right) - Math.max(b.left, p.left));
    const iy = Math.max(0, Math.min(b.bottom, p.bottom) - Math.max(b.top, p.top));
    if (ix > 1 && iy > 1) out.push({ bande: [Math.round(b.top), Math.round(b.bottom)], photo: [Math.round(p.top), Math.round(p.bottom)] });
  }
  return out;
}
"""

FONT_AUDIT = """
() => { const sizes = new Set();
  for (const n of document.querySelectorAll('main *, header *')) {
    if ([...n.childNodes].some(c => c.nodeType === 3 && c.textContent.trim())) {
      const r = n.getBoundingClientRect(); if (r.width && r.height) sizes.add(Math.round(parseFloat(getComputedStyle(n).fontSize))); } }
  return [...sizes].sort((a,b)=>a-b); }
"""

def check_py(png):
    """Verdict check.py sur une capture : (in-palette %, contraste, void %) ou None si outil absent."""
    if not CHECK.exists():
        return None
    o = subprocess.run([sys.executable, str(CHECK), str(png), "--dna", str(DNA)], capture_output=True, text=True).stdout
    ip = re.search(r"in-palette\s+([\d.]+)%", o); c = re.search(r"range (\d+)", o); v = re.search(r"covers ([\d.]+)%", o)
    return {"in_palette": float(ip.group(1)) if ip else None, "contraste": int(c.group(1)) if c else None, "void": float(v.group(1)) if v else None}

def arrets(page):
    """Positions de scroll des arrêts 0/25/50/75/100 % de chaque chapitre (scène : pistes ; flux : sections)."""
    return page.evaluate("""() => {
      const recit = document.querySelector('[data-recit]');
      if (recit) { const top = recit.getBoundingClientRect().top + scrollY; const L = recit.offsetHeight / %d;
        return [...Array(%d).keys()].map(k => ({ id: 'ch-' + (k+1), stops: [0, .25, .5, .75, 1].map(f => Math.round(top + L * (k + f))) })); }
      return [...document.querySelectorAll('section.chapitre')].map(s => { const top = s.offsetTop, h = s.offsetHeight;
        return { id: s.id, stops: [0, .25, .5, .75, 1].map(f => Math.round(top - innerHeight * (1 - f) + h * f)) }; });
    }""" % (NB, NB))

def parcours(page, vp, tag, captures=True):
    # arrêts atteints en défilement instantané (scroll-behavior: smooth est celui du rail, pas du harnais) :
    # chaque capture est prise exactement à l'arrêt annoncé
    for ch in arrets(page):
        for f, y in zip((0, .25, .5, .75, 1), ch["stops"]):
            page.evaluate(f"window.scrollTo({{ top: {max(0, y)}, behavior: 'instant' }})")
            page.wait_for_timeout(160)
            hits = page.evaluate(HIT_TEST)
            if hits: rapport["overlaps"].append({"vp": tag, "chapitre": ch["id"], "stop": f, "hits": hits[:8]})
            fp = page.evaluate(FIL_PHOTO)
            if fp: rapport["fil_sur_photo"].append({"vp": tag, "chapitre": ch["id"], "stop": f, "cas": fp[:4]})
            if captures and f in (.25, .5, .75):
                page.wait_for_timeout(240)
                png = OUT / f"{tag}-{ch['id']}-{int(f*100)}.png"
                page.screenshot(path=str(png))
                rapport["check"][png.name] = check_py(png)
                # la bande du fil seule (fil sur sable — famille chrome : in-palette + void) à chaque arrêt
                rb = page.evaluate("() => { const b = document.querySelector('[data-fil-bande]'); if (!b) return null; const r = b.getBoundingClientRect();"
                                   " return r.width > 50 && r.height > 20 && r.top >= 0 && r.bottom <= innerHeight ? [r.left, r.top, r.width, r.height] : null; }")
                if rb:
                    cb = OUT / f"{tag}-{ch['id']}-{int(f*100)}-bande.png"
                    page.screenshot(path=str(cb), clip={"x": rb[0], "y": rb[1], "width": rb[2], "height": rb[3]})
                    rapport["check"][cb.name] = check_py(cb)
                # la photographie seule (frame photo, doctrine check.py) : le plus grand média visible
                r = page.evaluate("""() => { const vis = (el) => { for (let e = el; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e);
                    if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) < 0.05) return false; } return true; };
                  const m = [...document.querySelectorAll('img, video')].filter(vis).filter(e => !e.closest('[data-fil-bande]')).map(e => e.getBoundingClientRect())
                    .filter(r => r.width > 100 && r.height > 100 && r.top >= 0 && r.bottom <= innerHeight).sort((a, b) => b.width * b.height - a.width * a.height)[0];
                  return m ? [m.left, m.top, m.width, m.height] : null; }""")
                if r and f == .5:
                    crop = OUT / f"{tag}-{ch['id']}-photo.png"
                    page.screenshot(path=str(crop), clip={"x": r[0], "y": r[1], "width": r[2], "height": r[3]})
                    rapport["check"][crop.name] = check_py(crop)
    # — franchissements : à 87,5 % de k, 100 % et 12,5 % de k+1 (t = 0,25 / 0,5 / 0,75 de la transition scrubbée) :
    #   hit-tests au milieu des fondus séquentiels + check.py sur la bande (frames vidéo du fil rendues)
    recit = page.evaluate("() => { const r = document.querySelector('[data-recit]'); if (!r) return null; return [r.getBoundingClientRect().top + scrollY, r.offsetHeight / %d]; }" % NB)
    if recit:
        top, L = recit
        for k in range(NB - 1):
            for lbl, pos in (("t25", k + .875), ("t50", k + 1.0), ("t75", k + 1.125)):
                y = round(top + L * pos)
                page.evaluate(f"window.scrollTo({{ top: {y}, behavior: 'instant' }})")
                page.wait_for_timeout(200)
                hits = page.evaluate(HIT_TEST)
                if hits: rapport["overlaps"].append({"vp": tag, "chapitre": f"tr-{k+1}", "stop": lbl, "hits": hits[:8]})
                fp = page.evaluate(FIL_PHOTO)
                if fp: rapport["fil_sur_photo"].append({"vp": tag, "chapitre": f"tr-{k+1}", "stop": lbl, "cas": fp[:4]})
                if captures:
                    page.wait_for_timeout(200)
                    rb = page.evaluate("() => { const b = document.querySelector('[data-fil-bande]'); if (!b) return null; const r = b.getBoundingClientRect();"
                                       " return r.width > 50 && r.height > 20 && r.top >= 0 && r.bottom <= innerHeight ? [r.left, r.top, r.width, r.height] : null; }")
                    if rb:
                        cb = OUT / f"{tag}-tr-{k+1}-{lbl}-bande.png"
                        page.screenshot(path=str(cb), clip={"x": rb[0], "y": rb[1], "width": rb[2], "height": rb[3]})
                        rapport["check"][cb.name] = check_py(cb)
                    if lbl == "t50":
                        png = OUT / f"{tag}-tr-{k+1}-{lbl}.png"
                        page.screenshot(path=str(png))
                        rapport["check"][png.name] = check_py(png)

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        # ——— desktop 1440×900
        ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx.new_page()
        page.add_init_script("""
          window.__wheelListeners = [];
          const orig = EventTarget.prototype.addEventListener;
          EventTarget.prototype.addEventListener = function(type, fn, opts) {
            if (type === 'wheel' || type === 'touchmove') { const passive = typeof opts === 'object' && opts ? !!opts.passive : false; window.__wheelListeners.push({ type, passive }); }
            return orig.call(this, type, fn, opts); };
        """)
        poids = {"total": 0, "n": 0, "video": 0, "seq": 0, "detail": {}}
        def sur_reponse(resp):
            try:
                if resp.request.resource_type in ("document", "script", "stylesheet", "image", "font", "media", "fetch", "xhr", "other"):
                    b = len(resp.body()) if resp.status in (200, 206) else 0
                    poids["total"] += b; poids["n"] += 1
                    u = resp.url
                    if "/video/" in u: poids["video"] += b
                    if "/fil/seq-" in u: poids["seq"] += b
                    k = re.sub(r"^https?://[^/]+", "", u).split("?")[0]
                    if b > 50_000: poids["detail"][k] = b
            except Exception:
                pass
        page.on("response", sur_reponse)
        page.goto(BASE + "/", wait_until="networkidle")
        page.wait_for_timeout(800)
        rapport["poids"]["au_dessus_du_pli"] = json.loads(json.dumps(poids))  # instantané avant tout scroll (copie profonde)
        rapport["poids"]["differes_au_chargement"] = page.evaluate("() => document.querySelectorAll('img[data-differe]').length")  # cadres lointains sans source (E8)
        rapport["wheel_listeners"] = page.evaluate("() => window.__wheelListeners")
        rapport["scene"] = page.evaluate("() => ({ recit: !!document.querySelector('[data-recit]'), cadres: document.querySelectorAll('.cadre').length, bande: !!document.querySelector('[data-fil-bande] canvas'), videos: document.querySelectorAll('video').length })")

        parcours(page, (1440, 900), "d")
        rapport["font_sizes"]["home"] = page.evaluate(FONT_AUDIT)
        # lecture vidéo : ch-1 actif → la vidéo joue ; ch-3 → en pause
        ch = arrets(page)
        page.evaluate(f"window.scrollTo({{ top: {ch[0]['stops'][2]}, behavior: 'instant' }})"); page.wait_for_timeout(900)
        rapport["video"] = {"ch1_joue": page.evaluate("() => { const v = document.querySelector('video'); return v ? (!v.paused && v.currentTime > 0) : null; }")}
        page.evaluate(f"window.scrollTo({{ top: {ch[2]['stops'][2]}, behavior: 'instant' }})"); page.wait_for_timeout(500)
        rapport["video"]["ch3_pause"] = page.evaluate("() => [...document.querySelectorAll('video')].every(v => v.paused)")
        page.evaluate(f"window.scrollTo({{ top: {ch[3]['stops'][2]}, behavior: 'instant' }})"); page.wait_for_timeout(900)
        rapport["video"]["ch4_joue"] = page.evaluate("() => { const v = document.querySelectorAll('video')[1]; return v ? (!v.paused && v.currentTime > 0) : null; }")
        rapport["video"]["ch4_source_posee"] = page.evaluate("() => { const v = document.querySelectorAll('video')[1]; return v ? !!v.querySelector('source') : null; }")
        rapport["video"]["differes_apres_parcours"] = page.evaluate("() => document.querySelectorAll('img[data-differe]').length")
        # — frames des boucles vidéo rendues à 25/50/75 % de leur durée (E8) : crop du <video> → check.py
        for idx, k in ((0, 0), (1, 3)):
            page.evaluate(f"window.scrollTo({{ top: {ch[k]['stops'][2]}, behavior: 'instant' }})"); page.wait_for_timeout(700)
            for frac in (.25, .5, .75):
                ok = page.evaluate("""([i, f]) => new Promise(res => { const v = document.querySelectorAll('video')[i]; if (!v || !v.duration) return res(null);
                    v.pause(); const done = () => res([v.getBoundingClientRect().left, v.getBoundingClientRect().top, v.getBoundingClientRect().width, v.getBoundingClientRect().height]);
                    v.addEventListener('seeked', done, { once: true }); v.currentTime = v.duration * f; setTimeout(() => res(null), 4000); })""", [idx, frac])
                if ok:
                    page.wait_for_timeout(120)
                    png = OUT / f"d-video-ch-{k+1}-{int(frac*100)}.png"
                    page.screenshot(path=str(png), clip={"x": ok[0], "y": ok[1], "width": ok[2], "height": ok[3]})
                    rapport["check"][png.name] = check_py(png)
                else:
                    rapport["check"][f"d-video-ch-{k+1}-{int(frac*100)}.png"] = None

        # — cadence de frames pendant un scrub continu de la page (rAF, 600 pas ≈ 18 px/frame) : 3 passes (la 1re à
        #   froid : décodages, boucles vidéo en lecture), chacune rapportée ; le verdict porte sur la médiane des p95
        passes = []
        for _ in range(3):
            page.evaluate("window.scrollTo({ top: 0, behavior: 'instant' })"); page.wait_for_timeout(400)
            frames = page.evaluate("""
              () => new Promise(res => { const deltas = []; let last = performance.now(); let y = 0;
                const max = document.documentElement.scrollHeight - innerHeight;
                const step = () => { const now = performance.now(); deltas.push(now - last); last = now; y += max / 600; window.scrollTo({ top: y, behavior: 'instant' });
                  if (y < max) requestAnimationFrame(step); else res(deltas.slice(1)); };
                requestAnimationFrame(step); })
            """)
            frames.sort(); n = len(frames)
            passes.append({"n": n, "p50": round(frames[n // 2], 1), "p95": round(frames[int(n * 0.95)], 1), "max": round(frames[-1], 1), "jank_over_20ms": sum(1 for d in frames if d > 20)})
        med = sorted(passes, key=lambda x: x["p95"])[1]
        rapport["frames"] = dict(med, passes=passes)
        rapport["poids"]["apres_scrub"] = {k: v for k, v in poids.items() if k != "detail"}

        # — PDP, collections, checkout
        for path, name in [("/piece/princesse", "pdp"), ("/collections", "collections"), ("/checkout", "checkout")]:
            page.goto(BASE + path, wait_until="networkidle"); page.wait_for_timeout(600)
            png = OUT / f"d-{name}.png"; page.screenshot(path=str(png))
            if name == "pdp":
                rapport["check"][png.name] = check_py(png)
                # la satin-still de la PDP jugée seule (frame photo) ; le plein cadre est une frame chrome
                r = page.evaluate("() => { const m = [...document.querySelectorAll('main img')].map(e => e.getBoundingClientRect()).filter(r => r.width > 200 && r.top >= 0 && r.top < innerHeight && r.left >= 0 && r.right <= innerWidth).sort((a, b) => b.width * b.height - a.width * a.height)[0]; return m ? [m.left, m.top, m.width, Math.min(m.height, innerHeight - m.top)] : null; }")
                if r:
                    crop = OUT / "d-pdp-photo.png"
                    page.screenshot(path=str(crop), clip={"x": r[0], "y": r[1], "width": r[2], "height": r[3]})
                    rapport["check"][crop.name] = check_py(crop)
            hits = page.evaluate(HIT_TEST)
            if hits: rapport["overlaps"].append({"vp": "d", "chapitre": name, "stop": "load", "hits": hits[:8]})
            rapport["font_sizes"][name] = page.evaluate(FONT_AUDIT)
        ctx.close()

        # ——— reduced-motion : la page complète en statique, aucune lecture auto, aucune séquence
        ctx2 = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
        pg = ctx2.new_page()
        seq_req = []
        pg.on("request", lambda r: seq_req.append(r.url) if "/fil/seq-" in r.url else None)
        pg.goto(BASE + "/", wait_until="networkidle"); pg.wait_for_timeout(600)
        rapport["reduced"]["scene_absente"] = pg.evaluate("() => !document.querySelector('[data-recit]')")
        rapport["reduced"]["videos"] = pg.evaluate("() => document.querySelectorAll('video').length")
        rapport["reduced"]["bandes_statiques"] = pg.evaluate("() => document.querySelectorAll('.fil-bande-statique img').length")
        rapport["reduced"]["canvas"] = pg.evaluate("() => document.querySelectorAll('canvas').length")
        parcours(pg, (1440, 900), "r", captures=False)
        rapport["reduced"]["sequences_chargees"] = len(seq_req)
        pg.screenshot(path=str(OUT / "reduced-full.png"), full_page=True)
        ctx2.close()

        # ——— 390×844 (tactile) et 768×1024 : sources portrait, hit-tests, débordement
        for w, h, tag, suffixe in ((390, 844, "m", "-m.webp"), (768, 1024, "t", "-p.webp")):
            c = browser.new_context(viewport={"width": w, "height": h}, is_mobile=(w < 500), has_touch=(w < 500), device_scale_factor=2)
            pm = c.new_page(); pm.goto(BASE + "/", wait_until="networkidle"); pm.wait_for_timeout(800)
            rapport["portrait"][tag + "_videos"] = pm.evaluate("() => document.querySelectorAll('video').length")
            rapport["debordement"][tag] = pm.evaluate("() => document.documentElement.scrollWidth - innerWidth")
            parcours(pm, (w, h), tag)
            # sources portrait : relevées chapitre par chapitre, au cœur de chacun (les cadres lointains n'ont pas de source, E8)
            srcs = []
            for ch in arrets(pm):
                pm.evaluate(f"window.scrollTo({{ top: {ch['stops'][2]}, behavior: 'instant' }})"); pm.wait_for_timeout(350)
                srcs += pm.evaluate("(id) => [...document.querySelectorAll(`[data-cadre='${id}'] picture img, #${id} .chapitre-photo picture img`)].map(i => i.currentSrc.replace(/^https?:\\/\\/[^/]+/, ''))", ch["id"])
            rapport["portrait"][tag] = srcs
            rapport["portrait"][tag + "_ok"] = len(srcs) == 3 and all(x.endswith(suffixe) for x in srcs)
            rapport["font_sizes"][tag] = pm.evaluate(FONT_AUDIT)
            for path, name in [("/piece/princesse", "pdp"), ("/checkout", "checkout")]:
                pm.goto(BASE + path, wait_until="networkidle"); pm.wait_for_timeout(500)
                rapport["debordement"][f"{tag}-{name}"] = pm.evaluate("() => document.documentElement.scrollWidth - innerWidth")
                pm.screenshot(path=str(OUT / f"{tag}-{name}.png"))
                hits = pm.evaluate(HIT_TEST)
                if hits: rapport["overlaps"].append({"vp": tag, "chapitre": name, "stop": "load", "hits": hits[:8]})
            c.close()
        browser.close()

    # ——— verdict compact
    checks = {k: v for k, v in rapport["check"].items() if v}
    # Doctrine check.py (VALIDATION.md v1, conservée) : le plancher de contraste p95−p05 vaut pour les frames
    # photographiques (ch-1, ch-2, ch-4 et tout crop « -photo ») ; une frame chrome (ch-3, ch-5, ch-6, PDP,
    # ce qui mesure son fond sable) est jugée sur in-palette et void, sa photo l'étant sur son crop.
    # Build 4' : toute frame d'arrêt est une scène chrome (sable) portant la photo entière et la bande du fil ; le
    # plancher de contraste s'applique donc aux crops « -photo » (la photographie) ; frames entières et crops
    # « -bande » (fil sur sable) sont jugés sur in-palette et void. Les trois valeurs restent rapportées partout.
    chrome = lambda k: not (k.endswith("-photo.png") or k.startswith("d-video-"))
    rouges = {k: v for k, v in checks.items() if (v["in_palette"] is not None and v["in_palette"] < 78) or (v["void"] is not None and v["void"] > 10) or (v["contraste"] is not None and v["contraste"] < 150 and not chrome(k))}
    rapport["verdict"] = {
        "texte_sur_graphique": len(rapport["overlaps"]) == 0,
        "fil_sur_photo": len(rapport["fil_sur_photo"]) == 0,
        "check_rouges": list(rouges.keys()),
        "captures_manquantes": [k for k, v in rapport["check"].items() if v is None],
        "wheel_non_passif": [l for l in (rapport["wheel_listeners"] or []) if not l["passive"]],
        "fps": rapport["frames"]["p95"] <= 20 if rapport["frames"] else None,
        "reduced_ok": rapport["reduced"].get("videos") == 0 and rapport["reduced"].get("sequences_chargees") == 0 and rapport["reduced"].get("bandes_statiques") == NB and rapport["reduced"].get("canvas") == 0,
        "poids_pli_ok": rapport["poids"]["au_dessus_du_pli"]["total"] <= 2_500_000,
        "video_ok": rapport.get("video", {}).get("ch1_joue") is True and rapport.get("video", {}).get("ch3_pause") is True and rapport.get("video", {}).get("ch4_joue") is True,
        "portrait_ok": rapport["portrait"].get("m_ok") and rapport["portrait"].get("t_ok") and rapport["portrait"].get("m_videos") == 0 and rapport["portrait"].get("t_videos") == 0,
        "debordement_ok": all(v <= 0 for v in rapport["debordement"].values()),
    }
    print(json.dumps(rapport, indent=2, ensure_ascii=False))

if __name__ == "__main__":
    run()
