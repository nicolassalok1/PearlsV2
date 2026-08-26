"use client";

import Link from "next/link";
import { useCart, type Line } from "./CartProvider";
import { pieceBySlug } from "@/content/pieces";
import { price } from "@/lib/format";

export function LineItem({ line }: { line: Line }) {
  const cart = useCart();
  const p = pieceBySlug(line.slug);
  if (!p) return null;
  return (
    <li className="line-item">
      <Link href={`/collection/${p.slug}`} onClick={cart.close}>
        <img src={p.images.still768} alt={`${p.name}, ${p.length}`} width={768} height={1024} loading="lazy" />
      </Link>
      <div className="line-item__meta">
        <div className="tile__row">
          <Link className="display" style={{ fontSize: 24, lineHeight: 1 }} href={`/collection/${p.slug}`} onClick={cart.close}>{p.name}</Link>
          <span className="price">{price(p.price * line.qty)}</span>
        </div>
        <span className="label muted">{p.length} · {p.gauge}</span>
        <div className="tile__row" style={{ marginTop: 6 }}>
          <div className="qty" aria-label={`Quantité pour ${p.name}`}>
            <button type="button" onClick={() => cart.setQty(p.slug, line.qty - 1)} aria-label="Retirer une pièce">−</button>
            <output aria-live="polite">{line.qty}</output>
            <button type="button" onClick={() => cart.setQty(p.slug, line.qty + 1)} aria-label="Ajouter une pièce" disabled={line.qty >= 3}>+</button>
          </div>
          <button className="link link--label" type="button" onClick={() => cart.remove(p.slug)}>Retirer</button>
        </div>
      </div>
    </li>
  );
}
