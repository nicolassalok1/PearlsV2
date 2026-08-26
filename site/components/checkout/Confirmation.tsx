"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { price } from "@/lib/format";
import { Seam } from "@/components/fil/Seam";

type Order = { number: string; email: string; shipping: string; total: number; lines: { name: string; length: string; qty: number; price: number }[]; gift: string; name: string };

export function Confirmation() {
  const [order, setOrder] = useState<Order | null | undefined>(undefined);
  useEffect(() => {
    try { const raw = sessionStorage.getItem("pearls-order"); setOrder(raw ? (JSON.parse(raw) as Order) : null); } catch { setOrder(null); }
  }, []);

  return (
    <>
      <section className="section wrap">
        {order === undefined ? (
          <p className="status">Chargement…</p>
        ) : order === null ? (
          <div className="confirm">
            <h1 className="title">Aucune commande en cours.</h1>
            <Link className="btn btn--line" href="/collection" style={{ justifySelf: "start" }}>Voir la collection</Link>
          </div>
        ) : (
          <div className="confirm">
            <h1 className="title">Merci.</h1>
            <p className="body prose">Commande <span className="price">{order.number}</span>. La confirmation part à {order.email} ; l'expédition {order.shipping ? `par ${order.shipping}` : ""} suit sous 3 jours ouvrés, avec un numéro de suivi.</p>
            <ul className="list-lines">
              {order.lines.map((l) => (
                <li key={l.name} className="tile__row"><span className="body">{l.name} · {l.length}{l.qty > 1 ? ` × ${l.qty}` : ""}</span><span className="price body">{price(l.price * l.qty)}</span></li>
              ))}
              <li className="tile__row"><span className="display" style={{ fontSize: 22 }}>Total</span><span className="price body">{price(order.total)}</span></li>
            </ul>
            {order.gift && <p className="status">Votre message accompagne l'écrin, écrit à la main.</p>}
            <Link className="link link--label" href="/" style={{ justifySelf: "start" }}>Retour à l'accueil</Link>
          </div>
        )}
      </section>
      <Seam />
    </>
  );
}
