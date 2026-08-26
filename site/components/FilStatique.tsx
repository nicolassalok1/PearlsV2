// @deprecated (26/08, E1) — remplacé par Chapitre.tsx (bande statique webp). Conservé jusqu'en V3.
// Version statique du fil, rendue par chapitre sous prefers-reduced-motion :
// la page complète en statique — chaque chapitre montre l'état final de son fil (MOTION.md §5).
import { catmullRomPath, ETATS, INVITE } from "./Fil";
import { BEADS } from "@/lib/motion-tokens";

export default function FilStatique({ etat }: { etat: number }) {
  const W = 1000;
  const H = 700;
  const o = (BEADS.m / 100) * H;
  const oi = (BEADS.s / 100) * H;
  const pts = ETATS[Math.min(etat, ETATS.length - 1)];
  return (
    <svg
      className="fil-statique"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {etat === 4 ? (
        <path d={catmullRomPath(INVITE, W, H)} strokeWidth={oi} strokeDasharray={`0 ${oi}`} />
      ) : null}
      <path d={catmullRomPath(pts, W, H)} strokeWidth={o} strokeDasharray={`0 ${o}`} />
    </svg>
  );
}
