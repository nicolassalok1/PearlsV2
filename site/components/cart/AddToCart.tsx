"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import type { Piece } from "@/content/pieces";
import { price } from "@/lib/format";

export function AddToCart({ piece, withPrice = false, wide = true }: { piece: Piece; withPrice?: boolean; wide?: boolean }) {
  const cart = useCart();
  const [added, setAdded] = useState(false);
  return (
    <button
      type="button"
      className={["btn", "btn--fill", wide ? "btn--wide" : ""].filter(Boolean).join(" ")}
      onClick={() => { cart.add(piece.slug); setAdded(true); setTimeout(() => setAdded(false), 1600); }}
      aria-live="polite"
    >
      {added ? "Ajouté au panier" : "Ajouter au panier"}
      {withPrice && <span className="price">— {price(piece.price)}</span>}
    </button>
  );
}
