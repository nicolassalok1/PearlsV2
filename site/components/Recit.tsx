"use client";

// Le récit en scène (Build 4', E1-E3) : six pistes de scroll (200svh chacune) sous une scène sticky
// plein viewport. Dans la scène : six cadres (ChapitreCadre) crossfadés sur le franchissement, et la
// bande réservée du fil (FilBande) dessinée frame par frame. Tout est scrubbé sur la position native
// du scroll : aucune durée propre, aucun wheel hijack, aucun snap (A2, A7, MOTION.md §1bis).

import { useEffect, useRef, useState } from "react";
import ChapitreCadre from "./ChapitreCadre";
import FilBande, { type FilBandeHandle } from "./FilBande";
import { chapitreActif, LARGEUR_PISTE_SVH, NB_ETATS, opacites, positionFil, REPOS_DEBUT } from "@/lib/fil";

export type Contexte = { actif: boolean; desktop: boolean };
export type ChapitreDef = {
  id: string;
  nom: string;
  haut: (ctx: Contexte) => React.ReactNode;
  bas?: React.ReactNode;
};

export default function Recit({ chapitres, onActif }: { chapitres: ChapitreDef[]; onActif?: (k: number) => void }) {
  const recit = useRef<HTMLDivElement>(null);
  const cadres = useRef<(HTMLElement | null)[]>([]);
  const bande = useRef<FilBandeHandle>(null);
  const [actif, setActif] = useState(0);
  const [desktop, setDesktop] = useState(false);
  const [petit, setPetit] = useState(false);

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 48.01rem)");
    const mqPetit = window.matchMedia("(max-width: 60rem)");
    const maj = () => {
      setDesktop(mqDesktop.matches);
      setPetit(mqPetit.matches);
    };
    maj();
    mqDesktop.addEventListener("change", maj);
    mqPetit.addEventListener("change", maj);
    return () => {
      mqDesktop.removeEventListener("change", maj);
      mqPetit.removeEventListener("change", maj);
    };
  }, []);

  useEffect(() => {
    const el = recit.current;
    if (!el) return;
    let raf = 0;
    let haut = 0; // offset du récit dans le document
    let L = 1; // hauteur d'une piste en px
    let dernierActif = -1;
    let dernierPrecharge = -1;

    const mesurer = () => {
      const r = el.getBoundingClientRect();
      haut = r.top + window.scrollY;
      L = Math.max(1, el.offsetHeight / NB_ETATS);
    };

    const rendre = () => {
      raf = 0;
      const y = window.scrollY - haut;
      const pos = positionFil(y, L);
      const o = opacites(pos);
      cadres.current.forEach((c, i) => {
        if (!c) return;
        const v = o[i];
        c.style.opacity = v.toFixed(3);
        if (v <= 0) {
          if (!c.hasAttribute("inert")) c.setAttribute("inert", "");
          c.style.visibility = "hidden";
        } else {
          if (c.hasAttribute("inert")) c.removeAttribute("inert");
          c.style.visibility = "visible";
        }
      });
      bande.current?.dessiner(pos);
      // préchargement de la prochaine transition dès le cœur du chapitre
      const k = Math.min(NB_ETATS - 1, Math.floor(Math.max(0, y) / L));
      const f = Math.max(0, y) / L - k;
      const cible = f >= 0.4 ? k : k - 1;
      if (cible !== dernierPrecharge && cible >= 0) {
        dernierPrecharge = cible;
        bande.current?.precharger(cible);
      }
      const a = chapitreActif(pos);
      if (a !== dernierActif) {
        dernierActif = a;
        setActif(a);
        onActif?.(a);
      }
    };
    const demander = () => {
      if (!raf) raf = requestAnimationFrame(rendre);
    };
    const surResize = () => {
      mesurer();
      demander();
    };

    mesurer();
    // #ch-k dans l'URL : atterrir au cœur du chapitre, pas sur son franchissement
    const m = /^#ch-(\d)$/.exec(window.location.hash);
    if (m) {
      const k = Number(m[1]) - 1;
      if (k >= 0 && k < NB_ETATS) window.scrollTo(0, haut + L * (k + REPOS_DEBUT + 0.15));
    }
    rendre();
    bande.current?.precharger(0);
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", surResize);
    return () => {
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", surResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [onActif]);

  return (
    <div
      ref={recit}
      className="recit"
      style={{ height: `calc(${NB_ETATS} * ${LARGEUR_PISTE_SVH}svh)` }}
      data-recit
    >
      <div className="scene">
        {chapitres.map((c, i) => (
          <ChapitreCadre
            key={c.id}
            ref={(n) => {
              cadres.current[i] = n;
            }}
            id={c.id}
            nom={c.nom}
            haut={c.haut({ actif: i === actif, desktop })}
            bas={c.bas}
          />
        ))}
        <FilBande ref={bande} petit={petit} />
      </div>
      {chapitres.map((c, i) => (
        <section
          key={c.id}
          id={c.id}
          className="piste"
          style={{ top: `calc(${i} * ${LARGEUR_PISTE_SVH}svh)` }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
