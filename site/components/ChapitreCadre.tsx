"use client";

// Un cadre de la scène (Recit) : trois rangs à hauteur constante — zone haute / bande du fil (vide) /
// zone basse. La bande n'est jamais occupée : photo et texte vivent au-dessus et au-dessous (E2).
// L'opacité du cadre est pilotée par Recit (crossfade scrubbé au franchissement, A2).

import { forwardRef } from "react";

type Props = {
  id: string;
  nom: string;
  haut: React.ReactNode;
  bas?: React.ReactNode;
};

const ChapitreCadre = forwardRef<HTMLElement, Props>(function ChapitreCadre({ id, nom, haut, bas }, ref) {
  return (
    <section ref={ref} className="cadre" data-cadre={id} aria-label={nom}>
      <div className="cadre-haut">{haut}</div>
      <div className="cadre-bande" aria-hidden="true" />
      <div className="cadre-bas">{bas}</div>
    </section>
  );
});

export default ChapitreCadre;
