"use client";

// Stage 3 — importé de 21st.dev @uilayout.contact/vertical-thumbnail-slider (demo 19094), strippé.
// Gardé : Embla core (select/reInit, clavier), rail de vignettes vertical synchronisé.
// Strippé : rounded-lg (jamais de radius photo), border-black, flèches shadcn, images de démo.

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";

export default function Galerie({ vues }: { vues: { src: string; srcPetit?: string; alt: string }[] }) {
  const [ref, api] = useEmblaCarousel({ axis: "y" });
  const [actif, setActif] = useState(0);

  useEffect(() => {
    if (!api) return;
    const surSelect = () => setActif(api.selectedScrollSnap());
    api.on("select", surSelect);
    api.on("reInit", surSelect);
    return () => {
      api.off("select", surSelect);
      api.off("reInit", surSelect);
    };
  }, [api]);

  const aller = useCallback((i: number) => api?.scrollTo(i), [api]);

  return (
    <div className="galerie">
      <div className="galerie-thumbs" role="tablist" aria-label="Vues de la pièce">
        {vues.map((v, i) => (
          <button key={v.src} role="tab" aria-current={i === actif} aria-label={v.alt} onClick={() => aller(i)}>
            <img src={v.srcPetit ?? v.src} alt="" />
          </button>
        ))}
      </div>
      <div className="galerie-viewport" ref={ref}>
        <div className="galerie-container">
          {vues.map((v) => (
            <div className="galerie-slide" key={v.src}>
              <img src={v.src} alt={v.alt} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
