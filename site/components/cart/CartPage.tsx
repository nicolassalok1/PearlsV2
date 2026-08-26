"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import { LineItem } from "./LineItem";
import { price } from "@/lib/format";
import { Seam } from "@/components/fil/Seam";

/** Panier deux colonnes (YSL flow 508, étape 2) : pièces à gauche, récapitulatif à droite. */
export function CartPage() {
  const cart = useCart();
  const n = cart.count;
  return (
    <>
      <section className="section wrap" aria-labelledby="cart-title">
        <h1 id="cart-title" className="title" style={{ marginBottom: 40 }}>Panier</h1>
        {!cart.hydrated ? (
          <p className="status">Chargement…</p>
        ) : cart.lines.length === 0 ? (
          <div className="empty">
            <p className="body muted">Votre panier est vide.</p>
            <Link className="btn btn--line" href="/collection">Voir la collection</Link>
          </div>
        ) : (
          <div className="cart">
            <ul className="cart__items" aria-label={`${n} pièce${n > 1 ? "s" : ""}`}>
              {cart.lines.map((l) => <LineItem key={l.slug} line={l} />)}
            </ul>
            <aside className="summary" aria-label="Récapitulatif">
              <div className="summary__row"><span className="body">Sous-total</span><span className="price">{price(cart.total)}</span></div>
              <div className="summary__row"><span className="body">Livraison</span><span className="body">Offerte</span></div>
              <div className="summary__row summary__row--total"><span className="display">Total</span><span className="price">{price(cart.total)}</span></div>
              <Link className="btn btn--fill btn--wide" href="/commande">Commander</Link>
              <div className="payicons" aria-label="Moyens de paiement"><span>CB</span><span>Visa</span><span>Mastercard</span><span>Apple Pay</span><span>3× sans frais</span></div>
              <p className="status">Retours acceptés 30 jours, pièce non portée. Paiement chiffré.</p>
            </aside>
          </div>
        )}
      </section>
      <Seam />
    </>
  );
}
