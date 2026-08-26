"use client";

// La photographie d'un chapitre : sources par viewport via <picture> (E5 — jamais de recadrage CSS
// d'un paysage : le 16:9 s'affiche entier, ajusté à la hauteur de sa zone), boucle vidéo ambiante
// sur desktop pour ch-1 et ch-4 (E3 : poster = le still validé, lecture à l'entrée, pause à la sortie —
// pilotées par Recit —, jamais sous prefers-reduced-motion ni sur mobile — MOTION.md §2bis).
// Budget (E8) : les sources ne sont posées que lorsque le chapitre est proche du chapitre actif
// (`charger`) — un cadre à trois chapitres de distance ne charge rien au-dessus du pli.

import { useEffect, useRef } from "react";

type Props = {
  base: string; // ex. "hero-net" → /img/rework/hero-net.webp, -1440, -p (3:4), -m (9:16)
  alt: string;
  video?: boolean; // /video/{base}.webm (VP9) puis .mp4 (H.264) en repli
  desktop?: boolean; // > 48rem et sans reduced-motion
  srcDesktop?: string; // source > 48rem hors convention (ex. le carré macro-nacre validé au run 1)
  charger?: boolean; // false → aucune source posée (cadre lointain)
};

export default function PhotoChapitre({ base, alt, video, desktop = false, srcDesktop, charger = true }: Props) {
  const img = useRef<HTMLImageElement>(null);
  const avecVideo = Boolean(video && desktop);
  // lecture / pause : pilotées par Recit (chapitre actif), impérativement — voir Recit.tsx

  // décodage anticipé dès que la source est posée (au cœur du chapitre voisin) : le premier paint du
  // cadre au franchissement est un blit, pas un décodage sur le fil principal (60 fps, Stage 5)
  useEffect(() => {
    const i = img.current;
    if (!charger || !i) return;
    i.decode().catch(() => {});
  }, [charger, srcDesktop]);

  // Le poster est la source 1440 w : la même que celle que <picture> a déjà choisie avant que la
  // vidéo ne soit montée (un seul fichier, aucun double chargement) ; la boucle 1928 px la remplace.
  const poster = `/img/rework/${base}-1440.webp`;

  if (avecVideo) {
    return (
      <video
        className="cadre-media"
        muted
        playsInline
        loop
        preload={charger ? "metadata" : "none"}
        poster={charger ? poster : undefined}
        aria-label={alt}
        data-chapitre-video
      >
        {charger && <source src={`/video/${base}.webm`} type="video/webm" />}
        {charger && <source src={`/video/${base}.mp4`} type="video/mp4" />}
      </video>
    );
  }
  if (!charger) {
    return (
      <picture className="cadre-media">
        <img alt={alt} data-differe />
      </picture>
    );
  }
  return (
    <picture className="cadre-media">
      <source media="(max-width: 30rem)" srcSet={`/img/rework/${base}-m.webp`} />
      <source media="(max-width: 48rem)" srcSet={`/img/rework/${base}-p.webp`} />
      {srcDesktop ? (
        <img ref={img} src={srcDesktop} alt={alt} />
      ) : (
        <img
          ref={img}
          src={poster}
          srcSet={`/img/rework/${base}-1440.webp 1440w, /img/rework/${base}.webp 2560w`}
          sizes="(max-width: 48rem) 100vw, 60vw"
          alt={alt}
        />
      )}
    </picture>
  );
}
