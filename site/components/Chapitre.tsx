"use client";

// Un chapitre plein viewport : photo et voix sont DEUX boîtes séparées, jamais superposées.
// Révélation à l'entrée (IntersectionObserver), échelonnée photo → voix → labels (MOTION.md §2).

import { useEffect, useRef, useState } from "react";
import FilStatique from "./FilStatique";

type Props = {
  id: string;
  image?: { src: string; alt: string };
  voix: string;
  labels?: string[];
  etatFil?: number; // pour prefers-reduced-motion : l'état statique du fil de ce chapitre
  children?: React.ReactNode;
};

export default function Chapitre({ id, image, voix, labels, etatFil, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduit, setReduit] = useState(false);

  useEffect(() => {
    setReduit(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} id={id} className="chapitre" aria-label={voix}>
      {image ? (
        <div className={`chapitre-photo reveal ${visible ? "est-visible" : ""}`}>
          <img src={image.src} alt={image.alt} />
          {reduit && etatFil !== undefined ? <FilStatique etat={etatFil} /> : null}
        </div>
      ) : (
        <div className="chapitre-chrome col">
          {reduit && etatFil !== undefined ? <FilStatique etat={etatFil} /> : null}
          {children}
        </div>
      )}
      <div className="chapitre-voix">
        <div className="col chapitre-voix-inner">
          <p
            className={`reveal ${visible ? "est-visible" : ""}`}
            style={{ transitionDelay: reduit ? undefined : "120ms" }}
          >
            {voix}
          </p>
          {labels && labels.length > 0 ? (
            <div
              className={`labels t-caption reveal ${visible ? "est-visible" : ""}`}
              style={{ transitionDelay: reduit ? undefined : "240ms" }}
            >
              {labels.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
