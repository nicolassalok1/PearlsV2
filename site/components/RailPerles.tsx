"use client";

// Le rail de chapitres : un mini-rang vertical de 6 perles (ledger A4).
// Clic = défilement natif vers le chapitre ; la perle active prend l'échelle supérieure.

import { useEffect, useState } from "react";

export default function RailPerles({ chapitres }: { chapitres: { id: string; nom: string }[] }) {
  const [actif, setActif] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const i = chapitres.findIndex((c) => c.id === e.target.id);
            if (i >= 0) setActif(i);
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
  }, [chapitres]);

  const aller = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
