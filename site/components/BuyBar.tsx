"use client";

import { useEffect, useRef } from "react";
import { AddToCart } from "./cart/AddToCart";
import type { Piece } from "@/content/pieces";

/** Barre d'achat collante (mobile) : s'efface tant que le bouton principal de la fiche est visible. */
export function BuyBar({ piece }: { piece: Piece }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const main = document.querySelector("[data-main-add]");
    const bar = ref.current;
    if (!main || !bar) return;
    const io = new IntersectionObserver(([e]) => bar.classList.toggle("is-hidden", e.isIntersecting), { threshold: 0.6 });
    io.observe(main);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="buybar">
      <AddToCart piece={piece} withPrice />
    </div>
  );
}
