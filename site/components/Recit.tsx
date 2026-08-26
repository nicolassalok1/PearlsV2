"use client";

// Le récit en scène (Build 4', E1-E3) : six pistes de scroll (200svh chacune) sous une scène sticky
// plein viewport. Dans la scène : six cadres (ChapitreCadre) crossfadés sur le franchissement, et la
// bande réservée du fil (FilBande) dessinée frame par frame. Tout est scrubbé sur la position native
// du scroll : aucune durée propre, aucun wheel hijack, aucun snap (A2, A7, MOTION.md §1bis).

import { startTransition, useEffect, useRef, useState } from "react";
import ChapitreCadre from "./ChapitreCadre";
import FilBande, { type FilBandeHandle } from "./FilBande";
import { chapitreActif, LARGEUR_PISTE_SVH, NB_ETATS, opacites, positionFil, REPOS_DEBUT } from "@/lib/fil";

export type Contexte = { desktop: boolean; proche: boolean }; // proche : à ≤ 1 chapitre du chapitre de charge → sources posées (budget E8)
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
  // chapitre « de charge » : bascule au cœur du chapitre (50 %), là où le fil est au repos — les cadres
  // à ≤ 1 chapitre posent alors leurs sources, jamais pendant le scrub d'une transition (budget E8, 60 fps)
  const [charge, setCharge] = useState(0);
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
    // reduced-motion : la scène (rendu nominal servi) est remplacée par le flux statique dès l'hydratation —
    // aucune boucle, aucun préchargement de séquence n'est engagé ici (MOTION.md §5).
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let haut = 0; // offset du récit dans le document
    let L = 1; // hauteur d'une piste en px
    let dernierActif = -1;
    let dernierePrecharge = -1;
    let derniereCharge = -1;
    const dernieresOpacites: string[] = []; // le DOM n'est touché que si la valeur change (au repos : zéro mutation par frame)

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
        const op = v.toFixed(3);
        if (dernieresOpacites[i] === op) return;
        dernieresOpacites[i] = op;
        c.style.opacity = op;
        // un cadre éteint est inerte (hors tabulation, hors arbre d'accessibilité, sans pointeur) ; il reste
        // rastérisé dans son calque — pas de visibility:hidden, qui forcerait un re-paint au franchissement
        if (v <= 0) {
          if (!c.hasAttribute("inert")) c.setAttribute("inert", "");
          if (c.hasAttribute("data-visible")) c.removeAttribute("data-visible");
        } else {
          if (c.hasAttribute("inert")) c.removeAttribute("inert");
          if (!c.hasAttribute("data-visible")) c.setAttribute("data-visible", "");
        }
      });
      bande.current?.dessiner(pos);
      // préchargement de la prochaine transition dès le cœur du chapitre
      const k = Math.min(NB_ETATS - 1, Math.floor(Math.max(0, y) / L));
      const f = Math.max(0, y) / L - k;
      const cible = f >= 0.4 ? k : y > 0 ? Math.max(0, k - 1) : -1;
      if (cible !== dernierePrecharge && cible >= 0) {
        dernierePrecharge = cible;
        bande.current?.precharger(cible);
      }
      const ch = Math.min(NB_ETATS - 1, f >= 0.5 ? k + 1 : k);
      if (ch !== derniereCharge) {
        derniereCharge = ch;
        startTransition(() => setCharge(ch)); // rendu découpé par React : jamais un bloc long pendant le scrub
      }
      const a = chapitreActif(pos);
      if (a !== dernierActif) {
        dernierActif = a;
        // boucles vidéo pilotées ici, impérativement : aucun re-render des cadres au franchissement
        // (le scrub de la transition est en cours) — lecture du chapitre actif, pause des autres (MOTION.md §2bis)
        const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        cadres.current.forEach((c, i) => {
          const v = c?.querySelector<HTMLVideoElement>("video[data-chapitre-video]");
          if (!v) return;
          if (i === a && !reduit) {
            const p = v.play();
            if (p && typeof p.catch === "function") p.catch(() => {});
          } else v.pause();
        });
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
    // la première transition n'est préchargée qu'au premier défilement (budget au-dessus du pli, E8) :
    // ordre binaire + repli sur la frame la plus proche, elle est scrubbable bien avant 75 % du chapitre 1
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
            haut={c.haut({ desktop, proche: Math.abs(i - charge) <= 1 })}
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
