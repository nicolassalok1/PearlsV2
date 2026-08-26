"use client";

// Panier = tiroir latéral, jamais de page dédiée avant checkout (ledger C4).
// Première réassurance dès le tiroir : retours / paiement (ledger C2 généralisé).

import Link from "next/link";
import { usePanier } from "@/lib/panier";
import { prixFmt } from "@/lib/pieces";
import Tiroir from "./ui/Tiroir";

export default function TiroirPanier() {
  const { ouvert, fermer, lignes, retirer, changerQte, total } = usePanier();

  return (
    <Tiroir
      ouvert={ouvert}
      surFermeture={fermer}
      titre="Panier"
      pied={
        lignes.length > 0 ? (
          <>
            <div className="still-meta">
              <span>Total</span>
              <span className="t-num">{prixFmt(total)}</span>
            </div>
            <p className="t-caption reassurance">
              <span>Retours 30 jours</span>
              <span>Paiement sécurisé</span>
            </p>
            <Link className="pill pill-solid" href="/checkout" onClick={fermer}>
              Passer commande
            </Link>
          </>
        ) : null
      }
    >
      {lignes.length === 0 ? (
        <p>Le panier est vide. Les pièces l&rsquo;attendent.</p>
      ) : (
        lignes.map((l) => (
          <div className="ligne-panier" key={`${l.piece.slug}-${l.longueur}`}>
            <img src={l.piece.image} alt="" />
            <div>
              <p>{l.piece.nom}</p>
              <p className="t-caption">
                {l.longueur} · {prixFmt(l.piece.prix)}
              </p>
              <div className="choix t-caption">
                <button className="pill" onClick={() => changerQte(l.piece.slug, l.longueur, -1)} aria-label="Réduire la quantité">
                  −
                </button>
                <span className="t-num" aria-label="Quantité">
                  {l.qte}
                </span>
                <button className="pill" onClick={() => changerQte(l.piece.slug, l.longueur, 1)} aria-label="Augmenter la quantité">
                  +
                </button>
              </div>
            </div>
            <button className="t-caption" onClick={() => retirer(l.piece.slug, l.longueur)}>
              Retirer
            </button>
          </div>
        ))
      )}
    </Tiroir>
  );
}
