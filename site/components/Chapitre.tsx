"use client";

// Chapitre en flux (prefers-reduced-motion — MOTION.md §5) : la page complète en statique.
// Photo et voix sont DEUX boîtes séparées ; entre elles, la bande du fil porte l'état du chapitre
// (un webp, aucune séquence chargée, aucune vidéo). Aucune révélation, aucun scrub.
// Évolution 26/08 : remplace le SVG FilStatique (déprécié, conservé jusqu'en V3).

import PhotoChapitre from "./PhotoChapitre";
import { cheminEtat } from "@/lib/fil";

type Props = {
  id: string;
  nom: string;
  photo?: { base: string; alt: string; srcDesktop?: string };
  voix: string;
  labels?: string[];
  etatFil: number; // l'état du fil de ce chapitre (0..5)
  children?: React.ReactNode;
  bas?: React.ReactNode;
};

export default function Chapitre({ id, nom, photo, voix, labels, etatFil, children, bas }: Props) {
  return (
    <section id={id} className="chapitre" aria-label={nom}>
      {photo ? (
        <div className="chapitre-photo">
          <PhotoChapitre base={photo.base} alt={photo.alt} srcDesktop={photo.srcDesktop} />
        </div>
      ) : (
        <div className="chapitre-chrome col">{children}</div>
      )}
      <div className="fil-bande fil-bande-statique" aria-hidden="true" data-fil-bande>
        <img src={cheminEtat(etatFil)} alt="" />
      </div>
      <div className="chapitre-voix">
        <div className="col chapitre-voix-inner">
          <p>{voix}</p>
          {labels && labels.length > 0 ? (
            <div className="labels t-caption">
              {labels.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </div>
          ) : null}
          {bas}
        </div>
      </div>
    </section>
  );
}
