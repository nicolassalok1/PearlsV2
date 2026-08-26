"use client";

// La bande réservée du fil (E2) : un <canvas> dans un calque fixe pleine largeur, à hauteur
// constante du viewport ; états au repos et frames de transition dessinés en « cover » (MOTION.md §1bis).
// API impérative : dessiner(position) — appelée par Recit dans sa boucle rAF, jamais de re-render React.
//
// Comportement importé de 21st.dev — `@joyco/image-sequence` (demo id 20024, components/MANIFEST.md) :
// ordre de chargement binaire d'une séquence (première, dernière, milieu, quarts…) par lots de 4, et
// repli sur la frame chargée la plus proche tant que la frame exacte n'est pas décodée. La lecture
// temporelle du composant source (durée par frame, boucle) est strippée : ici, l'index de frame vient
// de la position native du scroll (A2, A7) et de rien d'autre.

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { cheminEtat, cheminFrame, NB_ETATS, NB_FRAMES, type PositionFil } from "@/lib/fil";

export type FilBandeHandle = { dessiner: (pos: PositionFil) => void; precharger: (transition: number) => void };

/** Ordre binaire : 0, n-1, milieu, puis les milieux de chaque moitié — la transition est scrubbable
 *  de bout en bout dès les premières frames reçues, et gagne en finesse à mesure. */
function ordreBinaire(n: number): number[] {
  if (n <= 0) return [];
  if (n === 1) return [0];
  const ordre = [0, n - 1];
  const vus = new Set(ordre);
  const file: Array<[number, number]> = [[0, n - 1]];
  while (file.length) {
    const [a, b] = file.shift()!;
    if (b - a <= 1) continue;
    const m = Math.floor((a + b) / 2);
    if (!vus.has(m)) {
      ordre.push(m);
      vus.add(m);
    }
    file.push([a, m], [m, b]);
  }
  return ordre;
}

const LOT = 4; // requêtes simultanées par séquence (comportement importé)

const FilBande = forwardRef<FilBandeHandle, { petit: boolean }>(function FilBande({ petit }, ref) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const cache = useRef(new Map<string, HTMLImageElement>());
  const derniere = useRef<HTMLImageElement | null>(null); // dernière image peinte
  const dernierePos = useRef<PositionFil | null>(null);
  const enAttente = useRef<PositionFil | null>(null);
  const prechargees = useRef(new Set<number>());
  const zoom = useRef(1); // --fil-zoom lu au dimensionnement, jamais dans la boucle de dessin (aucun recalcul de style par frame)

  const prete = (im: HTMLImageElement | undefined) => !!im && im.complete && im.naturalWidth > 0;

  const charger = (src: string): Promise<HTMLImageElement> => {
    const c = cache.current;
    const existante = c.get(src);
    if (existante) {
      return prete(existante) ? Promise.resolve(existante) : new Promise((ok) => existante.addEventListener("load", () => ok(existante), { once: true }));
    }
    const im = new Image();
    im.decoding = "async";
    c.set(src, im);
    const p = new Promise<HTMLImageElement>((ok) => {
      im.addEventListener(
        "load",
        () => {
          // si la frame attendue (ou une plus proche) vient d'arriver, on redessine
          if (enAttente.current) dessiner(enAttente.current);
          ok(im);
        },
        { once: true },
      );
      im.addEventListener("error", () => ok(im), { once: true });
    });
    im.src = src;
    return p;
  };

  const srcPour = (pos: PositionFil) =>
    pos.mode === "repos" ? cheminEtat(pos.chapitre, petit) : cheminFrame(pos.chapitre, pos.frame, petit);

  /** Frame chargée la plus proche dans la même transition, sinon l'état de repos le plus proche
   *  (frame 0 ≈ état k, frame finale = état k+1) — jamais une frame étrangère, jamais un vide. */
  const repli = (pos: PositionFil): HTMLImageElement | undefined => {
    if (pos.mode !== "transition") return undefined;
    for (let d = 1; d < NB_FRAMES; d++) {
      const avant = pos.frame - d;
      const apres = pos.frame + d;
      if (avant >= 0) {
        const im = cache.current.get(cheminFrame(pos.chapitre, avant, petit));
        if (prete(im)) return im;
      }
      if (apres < NB_FRAMES) {
        const im = cache.current.get(cheminFrame(pos.chapitre, apres, petit));
        if (prete(im)) return im;
      }
    }
    const etat = cache.current.get(cheminEtat(pos.t < 0.5 ? pos.chapitre : pos.chapitre + 1, petit));
    return prete(etat) ? etat : undefined;
  };

  const peindre = (cv: HTMLCanvasElement, im: HTMLImageElement) => {
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const cw = cv.width;
    const ch = cv.height;
    const s = Math.max(cw / im.naturalWidth, ch / im.naturalHeight) * zoom.current;
    const dw = im.naturalWidth * s;
    const dh = im.naturalHeight * s;
    ctx.drawImage(im, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
  };

  const dessiner = (pos: PositionFil) => {
    const cv = canvas.current;
    if (!cv) return;
    const src = srcPour(pos);
    const exacte = cache.current.get(src);
    if (!prete(exacte)) {
      if (!exacte) void charger(src);
      enAttente.current = pos; // la frame exacte sera dessinée à son arrivée
      const proche = repli(pos);
      if (!proche) return; // rien de plus proche : tenir la dernière frame dessinée (aucun flash)
      dernierePos.current = pos;
      if (proche === derniere.current) return;
      derniere.current = proche;
      peindre(cv, proche);
      return;
    }
    const im = exacte as HTMLImageElement;
    enAttente.current = null;
    dernierePos.current = pos;
    if (im === derniere.current) return;
    derniere.current = im;
    peindre(cv, im);
  };

  const precharger = (transition: number) => {
    if (transition < 0 || transition >= NB_ETATS - 1) return;
    if (prechargees.current.has(transition)) return;
    prechargees.current.add(transition);
    const ordre = ordreBinaire(NB_FRAMES);
    (async () => {
      for (let i = 0; i < ordre.length; i += LOT) {
        await Promise.all(ordre.slice(i, i + LOT).map((f) => charger(cheminFrame(transition, f, petit))));
      }
    })();
  };

  useImperativeHandle(ref, () => ({ dessiner, precharger }));

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // la scène va être démontée (MOTION.md §5)
    cache.current = new Map();
    prechargees.current = new Set();
    derniere.current = null;
    const dimensionner = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.max(1, Math.round(r.width * dpr));
      cv.height = Math.max(1, Math.round(r.height * dpr));
      zoom.current = parseFloat(getComputedStyle(cv).getPropertyValue("--fil-zoom")) || 1;
      derniere.current = null; // forcer le redessin
      const p = enAttente.current ?? dernierePos.current;
      if (p) dessiner(p);
    };
    dimensionner();
    for (let k = 0; k < NB_ETATS; k++) void charger(cheminEtat(k, petit)); // les 6 états, tout de suite
    const ro = new ResizeObserver(dimensionner);
    ro.observe(cv);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [petit]);

  return (
    <div className="fil-bande" aria-hidden="true" data-fil-bande>
      <canvas ref={canvas} />
    </div>
  );
});

export default FilBande;
