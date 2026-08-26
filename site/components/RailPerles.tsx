"use client";

// Le rail de chapitres : un mini-rang vertical de 6 perles (ledger A4).
// Clic = défilement natif vers le cœur du chapitre ; la perle active prend l'échelle supérieure.
// `actif` est fourni par Recit (scène) ; sans lui (reduced-motion, flux classique), un IntersectionObserver.

import { useEffect, useState } from "react";
import { REPOS_DEBUT } from "@/lib/fil";

export default function RailPerles({
  chapitres,
  actif: actifExterne,
}: {
  chapitres: { id: string; nom: string }[];
  actif?: number;
}) {
  const [actifInterne, setActifInterne] = useState(0);
  const actif = actifExterne ?? actifInterne;

  useEffect(() => {
    if (actifExterne !== undefined) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const i = chapitres.findIndex((c) => c.id === e.target.id);
            if (i >= 0) setActifInterne(i);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const c of chapitres) {
      const el = document.getElementById(c.id);
      if (el) obs.observe(el);
    }
    return () => obs.disconnect();
  }, [chapitres, actifExterne]);

  const aller = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (el.classList.contains("piste")) {
      // scène : viser le cœur du chapitre (25–75 % de sa piste), pas son franchissement
      const y = el.getBoundingClientRect().top + window.scrollY + el.offsetHeight * (REPOS_DEBUT + 0.15);
      window.scrollTo({ top: y, behavior: reduit ? "auto" : "smooth" });
      return;
    }
    el.scrollIntoView({ behavior: reduit ? "auto" : "smooth", block: "start" });
  };

  return (
    <nav className="rail" aria-label="Chapitres">
      {chapitres.map((c, i) => (
        <button key={c.id} aria-current={i === actif} aria-label={c.nom} onClick={() => aller(c.id)}>
          <span className="perle" />
        </button>
      ))}
    </nav>
  );
}
