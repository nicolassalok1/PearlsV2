"use client";

import { useEffect, useRef } from "react";

/**
 * Le fil, une fois par home : bande ≤ 14 % du viewport, scrubbée au scroll de F2 (ligne) à F5 (tresse).
 * 90 frames 960×227 (seq-2, seq-3, seq-4) décodées à l'avance, dessinées sur un canvas dans une
 * boucle rAF active seulement quand la bande est visible. Aux deux repos, les stills 1920 (F2, F5).
 * La tresse (F5) est l'état d'arrivée : c'est le weird move de la DNA — présent une fois.
 * Reduced-motion : F5 statique, aucune boucle.
 */
const SEQS = ["seq-2", "seq-3", "seq-4"];
const FRAMES = SEQS.flatMap((s) => Array.from({ length: 30 }, (_, i) => `/fil/960/${s}/${String(i).padStart(2, "0")}.webp`));
const REST_START = "/fil/F2.webp";
const REST_END = "/fil/F5.webp";

export function FilBand() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current, cv = canvas.current;
    if (!el || !cv) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { el.dataset.state = "static"; return; }

    const ctx = cv.getContext("2d", { alpha: false });
    if (!ctx) return;
    const imgs: (HTMLImageElement | null)[] = new Array(FRAMES.length).fill(null);
    let restStart: HTMLImageElement | null = null, restEnd: HTMLImageElement | null = null;
    let loaded = 0, preloading = false, active = false, dirty = true, raf = 0, lastIdx = -2, dpr = 1;
    const draws: number[] = [];

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = el.getBoundingClientRect();
      const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; lastIdx = -2; dirty = true; }
    };

    const SAND = "#f2e7dd"; // = fond exact des frames (imagerie/MANIFEST.md §1) : les marges sont invisibles
    const draw = (img: HTMLImageElement) => {
      // Le collier vit dans les lignes 29–71 % de la frame (MANIFEST). On dessine l'image à l'échelle
      // qui fait tenir cette bande dans la hauteur du séparateur (jamais plus large que le viewport),
      // centrée, sur fond sable : le collier n'est jamais rogné, quelle que soit la hauteur du bandeau.
      const cw = cv.width, ch = cv.height, iw = img.naturalWidth, ih = img.naturalHeight;
      const scale = Math.min(cw / iw, ch / (ih * 0.44));
      const dw = iw * scale, dh = ih * scale, dx = (cw - dw) / 2, dy = (ch - dh) / 2;
      ctx.fillStyle = SAND; ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(img, 0, 0, iw, ih, dx, dy, dw, dh);
      el.dataset.state = "drawn";
    };

    const load = (src: string) => new Promise<HTMLImageElement>((res, rej) => {
      const im = new Image(); im.decoding = "async";
      im.onload = () => im.decode().then(() => res(im)).catch(() => res(im));
      im.onerror = rej; im.src = src;
    });

    const preload = () => {
      if (preloading) return; preloading = true;
      load(REST_START).then((im) => { restStart = im; dirty = true; }).catch(() => {});
      load(REST_END).then((im) => { restEnd = im; dirty = true; }).catch(() => {});
      FRAMES.forEach((src, i) => load(src).then((im) => { imgs[i] = im; loaded++; dirty = true; }).catch(() => {}));
    };

    let bandTop = 0, vh = window.innerHeight;
    const measure = () => { const r = el.getBoundingClientRect(); bandTop = r.top + window.scrollY; vh = window.innerHeight; };
    const progress = () => {
      // p = 0 quand la bande entre par le bas ; p = 1 quand son haut atteint 30 % du viewport.
      // Aucune lecture de layout dans la boucle : bandTop est mesuré à l'activation et au resize.
      const top = bandTop - window.scrollY;
      return Math.min(1, Math.max(0, (vh - top) / (vh * 0.7)));
    };

    const frameAt = (p: number) => {
      if (p <= 0) return restStart;
      if (p >= 1) return restEnd ?? imgs[FRAMES.length - 1];
      let idx = Math.round(p * (FRAMES.length - 1));
      while (idx >= 0 && !imgs[idx]) idx--; // frame décodée la plus proche en dessous
      return idx >= 0 ? imgs[idx] : restStart;
    };

    const tick = () => {
      raf = active ? requestAnimationFrame(tick) : 0;
      if (!dirty) return;
      dirty = false;
      const p = progress();
      const idx = p <= 0 ? -1 : p >= 1 ? FRAMES.length : Math.round(p * (FRAMES.length - 1));
      const img = frameAt(p);
      if (!img) return;
      if (idx === lastIdx && loaded >= FRAMES.length) return;
      lastIdx = idx;
      const t0 = performance.now();
      draw(img);
      // Coût du dessin par frame (QA : p95 ≤ 4 ms pour tenir 60 fps sur du vrai matériel)
      draws.push(performance.now() - t0); if (draws.length > 120) draws.shift();
      const sorted = [...draws].sort((a, b) => a - b);
      el.dataset.drawP95 = (sorted[Math.floor(sorted.length * 0.95)] ?? 0).toFixed(2);
      el.dataset.frame = String(idx);
    };

    const onScroll = () => { dirty = true; };
    const onResize = () => { size(); measure(); dirty = true; };

    // Deux observateurs : l'un précharge à 150 % du viewport, l'autre active la boucle à 20 %.
    const ioPreload = new IntersectionObserver(([e]) => { if (e.isIntersecting) { preload(); ioPreload.disconnect(); } }, { rootMargin: "150% 0px 150% 0px" });
    const ioActive = new IntersectionObserver(([e]) => {
      const nowActive = e.isIntersecting;
      if (nowActive && !active) { active = true; size(); measure(); dirty = true; raf = requestAnimationFrame(tick); }
      if (!nowActive && active) { active = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
    }, { rootMargin: "20% 0px 20% 0px" });
    ioPreload.observe(el);
    ioActive.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    size(); measure();
    return () => { ioPreload.disconnect(); ioActive.disconnect(); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={root} className="fil" data-braid data-fil aria-hidden="true">
      <div className="fil__fit"><img src={REST_END} width={1920} height={454} alt="" loading="lazy" decoding="async" /></div>
      <canvas ref={canvas} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
    </div>
  );
}
