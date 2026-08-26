"use client";

// La bande réservée du fil (E2) : un <canvas> dans un calque fixe pleine largeur, à hauteur
// constante du viewport ; états au repos et frames de transition dessinés en « cover » (MOTION.md §1bis).
// API impérative : dessiner(position) — appelée par Recit dans sa boucle rAF, jamais de re-render React.

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { cheminEtat, cheminFrame, NB_ETATS, NB_FRAMES, type PositionFil } from "@/lib/fil";

export type FilBandeHandle = { dessiner: (pos: PositionFil) => void; precharger: (transition: number) => void };

const FilBande = forwardRef<FilBandeHandle, { petit: boolean }>(function FilBande({ petit }, ref) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const cache = useRef(new Map<string, HTMLImageElement>());
  const derniere = useRef<string>("");
  const dernierePos = useRef<PositionFil | null>(null);
  const enAttente = useRef<PositionFil | null>(null);

  const charger = (src: string) => {
    const c = cache.current;
    let im = c.get(src);
    if (!im) {
      im = new Image();
      im.decoding = "async";
      im.src = src;
      im.onload = () => {
        // si la frame attendue vient d'arriver, on la dessine
        if (enAttente.current) dessiner(enAttente.current);
      };
      c.set(src, im);
    }
    return im;
  };

  const srcPour = (pos: PositionFil) =>
    pos.mode === "repos" ? cheminEtat(pos.chapitre, petit) : cheminFrame(pos.chapitre, pos.frame, petit);

  const dessiner = (pos: PositionFil) => {
    const cv = canvas.current;
    if (!cv) return;
    const src = srcPour(pos);
    const im = charger(src);
    if (!im.complete || im.naturalWidth === 0) {
      enAttente.current = pos;
      // en attendant : tenir la dernière frame dessinée (aucun flash)
      return;
    }
    enAttente.current = null;
    dernierePos.current = pos;
    if (src === derniere.current) return;
    derniere.current = src;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const zoom = parseFloat(getComputedStyle(cv).getPropertyValue("--fil-zoom")) || 1;
    const cw = cv.width;
    const ch = cv.height;
    const s = Math.max(cw / im.naturalWidth, ch / im.naturalHeight) * zoom;
    const dw = im.naturalWidth * s;
    const dh = im.naturalHeight * s;
    ctx.drawImage(im, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
  };

  const precharger = (transition: number) => {
    if (transition < 0 || transition >= NB_ETATS - 1) return;
    for (let i = 0; i < NB_FRAMES; i++) charger(cheminFrame(transition, i, petit));
  };

  useImperativeHandle(ref, () => ({ dessiner, precharger }));

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const dimensionner = () => {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.max(1, Math.round(r.width * dpr));
      cv.height = Math.max(1, Math.round(r.height * dpr));
      derniere.current = ""; // forcer le redessin
      const p = enAttente.current ?? dernierePos.current;
      if (p) dessiner(p);
    };
    dimensionner();
    for (let k = 0; k < NB_ETATS; k++) charger(cheminEtat(k, petit)); // les 6 états, tout de suite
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
