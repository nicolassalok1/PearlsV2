"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { site } from "@/content/site";

/** Navigation YSL : texte seul, wordmark centré. Sur la home elle se pose sur le hero (encre
 *  sur le haut clair de la photo) puis reprend le sable une fois le hero passé. */
export function Nav() {
  const pathname = usePathname();
  const { count, open, hydrated } = useCart();
  const over = pathname === "/";
  const [past, setPast] = useState(false);

  useEffect(() => {
    if (!over) return;
    const hero = document.querySelector("[data-hero]");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting), { rootMargin: "-64px 0px 0px 0px", threshold: 0 });
    io.observe(hero);
    return () => io.disconnect();
  }, [over]);

  const cls = ["nav", "wrap", over ? "nav--over" : "", over && past ? "is-past" : ""].filter(Boolean).join(" ");
  const current = (href: string) => (pathname === href || (href !== "/" && pathname.startsWith(href)) ? "page" : undefined);

  return (
    <header className={cls}>
      <nav className="nav__group" aria-label="Principale">
        <Link className="nav__link" href="/collection" aria-current={current("/collection")}>Collection</Link>
        <Link className="nav__link" href="/matieres" aria-current={current("/matieres")}>Matières</Link>
      </nav>
      <Link className="nav__mark" href="/" aria-label={`${site.name} — accueil`}>{site.name}</Link>
      <div className="nav__group nav__group--right">
        <button className="nav__link" type="button" onClick={open} aria-haspopup="dialog" aria-label={`Panier, ${count} pièce${count > 1 ? "s" : ""}`}>
          Panier <span className="nav__count">({hydrated ? count : 0})</span>
        </button>
      </div>
    </header>
  );
}
