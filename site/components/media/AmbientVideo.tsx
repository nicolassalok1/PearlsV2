"use client";

import { useEffect, useRef } from "react";

/** Boucle ambiante muette, chargée seulement en paysage ≥ 900 px et hors reduced-motion.
 *  Le poster (<picture> frère) reste l'image LCP ; la vidéo apparaît en fondu quand elle peut jouer. */
export function AmbientVideo({ webm, mp4 }: { webm: string; mp4: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const ok = window.matchMedia("(min-width: 900px) and (orientation: landscape)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok || reduced) return;
    const onReady = () => {
      v.classList.add("is-ready");
      v.play().catch(() => {});
    };
    v.addEventListener("canplay", onReady, { once: true });
    v.load();
    return () => v.removeEventListener("canplay", onReady);
  }, []);
  return (
    <video ref={ref} muted playsInline loop preload="none" aria-hidden="true" tabIndex={-1} disablePictureInPicture>
      <source src={webm} type="video/webm" />
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
