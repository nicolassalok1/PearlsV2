"use client";

// Stage 3 — importé de 21st.dev @ddoemonn/drawer (demo 23558), strippé.
// Gardé : scrim, scroll-lock avec compensation de gouttière, focus-trap, inert, Escape,
// retour de focus, drag-to-dismiss, reduced-motion → durée 0.
// Strippé : LE SPRING (interdit DNA) → tween easing/durée tokens ; ombres, radius, palette stone.

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { animate, motion, useDragControls, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { EASE, REVEAL_S } from "@/lib/motion-tokens";

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

type Inertable = HTMLElement & { inert?: boolean };
type DragInfo = { offset: { x: number; y: number }; velocity: { x: number; y: number } };

export default function Tiroir({
  ouvert,
  surFermeture,
  titre,
  children,
  pied,
  largeur = 400,
}: {
  ouvert: boolean;
  surFermeture: () => void;
  titre: string;
  children: React.ReactNode;
  pied?: React.ReactNode;
  largeur?: number;
}) {
  const titreId = useId();
  const away = largeur + 24;
  const x = useMotionValue(ouvert ? 0 : away);
  const voile = useTransform(x, (v) => 1 - Math.min(1, Math.abs(v) / largeur));
  const panelRef = useRef<HTMLDivElement>(null);
  const retourFocus = useRef<HTMLElement | null>(null);
  const anim = useRef<{ stop: () => void } | null>(null);
  const reduit = useReducedMotion();
  const controls = useDragControls();
  const [host, setHost] = useState<HTMLElement | null>(null);

  useEffect(() => setHost(document.body), []);

  const glisser = useCallback(
    (vers: number) => {
      anim.current?.stop();
      // tween DNA — jamais de spring (ban « zéro spring »)
      anim.current = animate(x, vers, reduit ? { duration: 0 } : { duration: REVEAL_S, ease: EASE });
    },
    [x, reduit],
  );

  useEffect(() => {
    glisser(ouvert ? 0 : away);
    return () => anim.current?.stop();
  }, [ouvert, away, glisser]);

  // inert + focus
  useEffect(() => {
    const panel = panelRef.current as Inertable | null;
    if (!panel) return;
    panel.inert = !ouvert;
  }, [ouvert]);

  useEffect(() => {
    if (ouvert) {
      const actif = document.activeElement;
      retourFocus.current = actif instanceof HTMLElement ? actif : null;
      const panel = panelRef.current;
      if (!panel) return;
      const premier = panel.querySelector<HTMLElement>(FOCUSABLE);
      (premier ?? panel).focus({ preventScroll: true });
      return;
    }
    const cible = retourFocus.current;
    retourFocus.current = null;
    if (cible && cible.isConnected) cible.focus({ preventScroll: true });
  }, [ouvert]);

  // scroll-lock + compensation de gouttière
  useEffect(() => {
    if (!ouvert) return;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    const padding = root.style.paddingRight;
    const gouttiere = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (gouttiere > 0) root.style.paddingRight = `${gouttiere}px`;
    return () => {
      root.style.overflow = overflow;
      root.style.paddingRight = padding;
    };
  }, [ouvert]);

  const surTouche = useCallback(
    (e: React.KeyboardEvent) => {
      const panel = panelRef.current;
      if (!panel) return;
      if (e.key === "Escape") {
        e.stopPropagation();
        surFermeture();
        return;
      }
      if (e.key !== "Tab") return;
      const nodes = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (nodes.length === 0) {
        e.preventDefault();
        panel.focus({ preventScroll: true });
        return;
      }
      const premier = nodes[0];
      const dernier = nodes[nodes.length - 1];
      const actif = document.activeElement;
      if (e.shiftKey && (actif === premier || actif === panel)) {
        e.preventDefault();
        dernier.focus();
      } else if (!e.shiftKey && actif === dernier) {
        e.preventDefault();
        premier.focus();
      }
    },
    [surFermeture],
  );

  const finDrag = useCallback(
    (_e: MouseEvent | TouchEvent | PointerEvent, info: DragInfo) => {
      if (info.offset.x > largeur * 0.38 || info.velocity.x > 520) {
        surFermeture();
        return;
      }
      glisser(0);
    },
    [largeur, surFermeture, glisser],
  );

  if (!host) return null;

  return createPortal(
    <div className="tiroir-racine" style={{ pointerEvents: ouvert ? undefined : "none" }}>
      <motion.div aria-hidden className="tiroir-voile" style={{ opacity: voile }} onClick={surFermeture} />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titreId}
        tabIndex={-1}
        className="tiroir-panneau"
        style={{ x, width: largeur, maxWidth: "calc(100% - 40px)", touchAction: "pan-y" }}
        onKeyDown={surTouche}
        drag="x"
        dragControls={controls}
        dragListener={false}
        dragMomentum={false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={{ top: 0, bottom: 0, left: 0, right: 1 }}
        onDragEnd={finDrag}
      >
        <header className="tiroir-tete" onPointerDown={(e) => controls.start(e)}>
          <h2 id={titreId}>{titre}</h2>
          <button onClick={surFermeture} aria-label="Fermer le panier">
            Fermer
          </button>
        </header>
        <div className="tiroir-corps">{children}</div>
        {pied ? <div className="tiroir-pied">{pied}</div> : null}
      </motion.div>
    </div>,
    host,
  );
}
