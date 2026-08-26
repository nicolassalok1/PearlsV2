"use client";

// @deprecated (26/08, E1) — remplacé par FilBande.tsx + lib/fil.ts (fil photographique, MOTION.md §1bis).
// Conservé comme alias jusqu'en V3 ; plus importé nulle part.
// L'objet-fil : UN rang de perles persistant, morphé entre 6 états au fil du scroll.
// Scrub natif : lié à la position de scroll, aucune durée propre, jamais de hijack (MOTION.md §1).
// La tresse (état 5) : un second fil s'entrelace, une seule fois par page (weird move DNA).

import { useEffect, useRef } from "react";
import { BEADS } from "@/lib/motion-tokens";

type Pt = [number, number];

// 7 points de contrôle par état, en % du viewport (x, y).
export const ETATS: Pt[][] = [
  // 1 — croisement (le X du filet)
  [[-5, 50], [20, 26], [45, 20], [65, 38], [45, 52], [70, 64], [105, 58]],
  // 2 — ligne tendue
  [[-5, 38], [15, 37], [35, 36], [55, 36], [75, 37], [90, 38], [105, 39]],
  // 3 — feston
  [[-5, 30], [15, 45], [35, 54], [50, 57], [65, 54], [85, 45], [105, 30]],
  // 4 — festons
  [[-5, 35], [12, 52], [30, 36], [50, 56], [70, 38], [88, 54], [105, 40]],
  // 5 — tresse (fil principal)
  [[-5, 45], [15, 52], [35, 42], [50, 52], [65, 42], [85, 52], [105, 46]],
  // 6 — dénoué (sort du cadre)
  [[-5, 55], [18, 60], [38, 66], [58, 72], [76, 80], [92, 90], [105, 100]],
];

// Le fil invité de la tresse — en opposition de phase avec l'état 5.
export const INVITE: Pt[] = [[-5, 52], [15, 44], [35, 53], [50, 43], [65, 53], [85, 44], [105, 50]];

export function catmullRomPath(pts: Pt[], w: number, h: number): string {
  const px = pts.map(([x, y]) => [(x / 100) * w, (y / 100) * h] as Pt);
  let d = `M ${px[0][0]},${px[0][1]}`;
  for (let i = 0; i < px.length - 1; i++) {
    const p0 = px[Math.max(0, i - 1)];
    const p1 = px[i];
    const p2 = px[i + 1];
    const p3 = px[Math.min(px.length - 1, i + 2)];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return d;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpPts = (a: Pt[], b: Pt[], t: number): Pt[] =>
  a.map((p, i) => [lerp(p[0], b[i][0], t), lerp(p[1], b[i][1], t)]);

export default function Fil() {
  const principal = useRef<SVGPathElement>(null);
  const invite = useRef<SVGPathElement>(null);
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // FilStatique prend le relais
    let raf = 0;
    let w = window.innerWidth;
    let h = window.innerHeight;

    const bead = () => (BEADS.m / 100) * Math.min(w, h);

    const rendre = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - h;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const t = p * (ETATS.length - 1); // 0..5
      const k = Math.min(ETATS.length - 2, Math.floor(t));
      const f = t - k;
      const pts = lerpPts(ETATS[k], ETATS[k + 1], f);
      const d = catmullRomPath(pts, w, h);
      const o = bead();
      if (principal.current) {
        principal.current.setAttribute("d", d);
        principal.current.setAttribute("stroke-width", String(o));
        principal.current.setAttribute("stroke-dasharray", `0 ${o}`);
      }
      // fil invité : n'existe qu'aux abords de la tresse (t ∈ [3.4 .. 4.8]), cloche d'opacité
      if (invite.current) {
        const visible = Math.max(0, 1 - Math.abs(t - 4.1) / 0.7);
        invite.current.setAttribute("opacity", visible.toFixed(3));
        if (visible > 0) {
          const pi = lerpPts(ETATS[k], INVITE, Math.min(1, visible + f * 0.2));
          const oi = o * (BEADS.s / BEADS.m);
          invite.current.setAttribute("d", catmullRomPath(t < 4 ? lerpPts(pts, INVITE, visible) : pi, w, h));
          invite.current.setAttribute("stroke-width", String(oi));
          invite.current.setAttribute("stroke-dasharray", `0 ${oi}`);
        }
      }
    };

    const demander = () => {
      if (!raf) raf = requestAnimationFrame(rendre);
    };
    const surResize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      if (svg.current) svg.current.setAttribute("viewBox", `0 0 ${w} ${h}`);
      demander();
    };

    surResize();
    rendre();
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", surResize);
    return () => {
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", surResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <svg ref={svg} className="fil" aria-hidden="true">
      <path ref={invite} opacity="0" />
      <path ref={principal} />
    </svg>
  );
}
