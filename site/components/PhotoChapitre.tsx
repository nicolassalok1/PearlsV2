"use client";

// La photographie d'un chapitre : sources par viewport via <picture> (E5 — jamais de recadrage CSS
// d'un paysage : le 16:9 s'affiche entier, ajusté à la hauteur de sa zone), boucle vidéo ambiante
// sur desktop pour ch-1 et ch-4 (E3 : poster = le still validé, lecture à l'entrée, pause à la sortie,
// jamais sous prefers-reduced-motion ni sur mobile — MOTION.md §2bis).

import { useEffect, useRef } from "react";

type Props = {
  base: string; // ex. "hero-net" → /img/rework/hero-net.webp, -1440, -p (3:4), -m (9:16)
  alt: string;
  video?: boolean; // /video/{base}.mp4
  actif?: boolean; // le chapitre est dominant → lecture
  desktop?: boolean; // > 48rem et sans reduced-motion
  srcDesktop?: string; // source > 48rem hors convention (ex. le carré macro-nacre validé au run 1)
};

export default function PhotoChapitre({ base, alt, video, actif = false, desktop = false, srcDesktop }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const avecVideo = Boolean(video && desktop);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (actif) {
      const p = v.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } else {
      v.pause();
    }
  }, [actif, avecVideo]);

  const poster = `/img/rework/${base}.webp`;

  if (avecVideo) {
    return (
      <video
        ref={ref}
        className="cadre-media"
        muted
        playsInline
        loop
        preload="none"
        poster={poster}
        aria-label={alt}
        data-chapitre-video
      >
        <source src={`/video/${base}.mp4`} type="video/mp4" />
      </video>
    );
  }
  return (
    <picture className="cadre-media">
      <source media="(max-width: 30rem)" srcSet={`/img/rework/${base}-m.webp`} />
      <source media="(max-width: 48rem)" srcSet={`/img/rework/${base}-p.webp`} />
      {srcDesktop ? (
        <img src={srcDesktop} alt={alt} />
      ) : (
        <img
          src={poster}
          srcSet={`/img/rework/${base}-1440.webp 1440w, /img/rework/${base}.webp 2560w`}
          sizes="(max-width: 48rem) 100vw, 60vw"
          alt={alt}
        />
      )}
    </picture>
  );
}
