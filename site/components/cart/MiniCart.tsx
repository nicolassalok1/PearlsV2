"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "./CartProvider";
import { LineItem } from "./LineItem";
import { price } from "@/lib/format";

/** Volet droit (YSL flow 504/507) : « n pièces », vignette, ±, retirer, total estimé, deux boutons. */
export function MiniCart() {
  const cart = useCart();
  const [mounted, setMounted] = useState(false);
  const [closing, setClosing] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (cart.isOpen) {
      opener.current = document.activeElement as HTMLElement | null;
      setMounted(true);
      setClosing(false);
      document.documentElement.style.overflow = "hidden";
      const t = setTimeout(() => closeBtn.current?.focus(), 60);
      return () => clearTimeout(t);
    }
    document.documentElement.style.overflow = "";
    if (mounted) {
      setClosing(true);
      opener.current?.focus?.();
      const t = setTimeout(() => { setMounted(false); setClosing(false); }, 320);
      return () => clearTimeout(t);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cart.isOpen]);

  useEffect(() => {
    if (!cart.isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") cart.close(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cart.isOpen, cart]);

  if (!mounted) return null;
  const n = cart.count;

  return (
    <div className={["drawer-root", cart.isOpen ? "is-open" : "", closing ? "is-closing" : ""].filter(Boolean).join(" ")} aria-hidden={!cart.isOpen}>
      <div className="drawer__veil" onClick={cart.close} />
      <div className="drawer" role="dialog" aria-modal="true" aria-labelledby="minicart-title" ref={panel}>
        <div className="drawer__head">
          <h2 id="minicart-title" className="label">{n === 0 ? "Panier" : `${n} pièce${n > 1 ? "s" : ""}`}</h2>
          <button ref={closeBtn} className="iconbtn" type="button" onClick={cart.close} aria-label="Fermer le panier">×</button>
        </div>
        <div className="drawer__body">
          {cart.lines.length === 0 ? (
            <div className="empty">
              <p className="muted">Votre panier est vide.</p>
              <Link className="link link--label" href="/collection" onClick={cart.close}>Voir la collection</Link>
            </div>
          ) : (
            <ul>
              {cart.lines.map((l) => <LineItem key={l.slug} line={l} />)}
            </ul>
          )}
        </div>
        {cart.lines.length > 0 && (
          <div className="drawer__foot">
            <div className="summary__row"><span className="label">Total estimé</span><span className="price">{price(cart.total)}</span></div>
            <p className="status">Livraison offerte en France · Retours 30 jours</p>
            <div className="drawer__actions">
              <Link className="btn btn--line" href="/panier" onClick={cart.close}>Voir le panier</Link>
              <Link className="btn btn--fill" href="/commande" onClick={cart.close}>Commander</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
