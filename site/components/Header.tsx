"use client";

// Chrome fixe silencieux (ledger A5) : 4 items max, fond opaque —
// les caractères ne chevauchent jamais la photographie (loi « zéro texte sur photo »).

import Link from "next/link";
import { usePanier } from "@/lib/panier";

export default function Header() {
  const { ouvrir, nombre } = usePanier();
  return (
    <header className="header">
      <div className="col header-inner">
        <Link href="/" aria-label="Pearls, accueil">
          Pearls
        </Link>
        <nav className="header-nav" aria-label="Principale">
          <Link href="/collections">Collections</Link>
          <Link href="/#ch-2">Matières</Link>
          <button onClick={ouvrir} aria-haspopup="dialog">
            Panier{nombre > 0 ? ` (${nombre})` : ""}
          </button>
        </nav>
      </div>
    </header>
  );
}
