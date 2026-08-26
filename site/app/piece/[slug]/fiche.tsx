"use client";

// PDP : rail de vignettes / image majeure / panneau achat (ledger C1, galerie strippée Embla),
// accordéons de réassurance sous le CTA (C2), récit éditorial après le bloc achat.

import { useState } from "react";
import Galerie from "@/components/ui/Galerie";
import Accordeon from "@/components/ui/Accordeon";
import SatinStill from "@/components/SatinStill";
import { PIECES, prixFmt, type Piece } from "@/lib/pieces";
import { usePanier } from "@/lib/panier";

const LONGUEURS = ["42 cm", "50 cm"];

export default function FichePiece({ piece }: { piece: Piece }) {
  const { ajouter } = usePanier();
  const [longueur, setLongueur] = useState(LONGUEURS[0]);
  const autres = PIECES.filter((p) => p.slug !== piece.slug).slice(0, 2);

  const vues = [
    { src: piece.image, alt: `${piece.nom} sur soie ivoire` },
    { src: "/img/macro-nacre.jpg", alt: "La matière de près : nacre sur peau" },
    { src: "/img/porte-festons.jpg", alt: "Le porté, vu de dos" },
  ];

  return (
    <main>
      <div className="col pdp">
        <Galerie vues={vues} />
        <div />
        <div className="pdp-panneau">
          <h1 className="t-display">{piece.nom}</h1>
          <p className="t-caption">{piece.matiere}</p>
          <p className="t-num">{prixFmt(piece.prix)}</p>
          <div className="choix" role="radiogroup" aria-label="Longueur">
            {LONGUEURS.map((l) => (
              <button
                key={l}
                className={`pill${l === longueur ? " pill-solid" : ""}`}
                role="radio"
                aria-checked={l === longueur}
                onClick={() => setLongueur(l)}
              >
                {l}
              </button>
            ))}
          </div>
          <button className="pill pill-solid" onClick={() => ajouter(piece, longueur)}>
            Ajouter au panier
          </button>
          <p className="t-caption reassurance">
            <span>Retours 30 jours</span>
            <span>Paiement sécurisé</span>
          </p>
          <div>
            <Accordeon titre="Matière &amp; perles" defaultOpen>
              {piece.matiere}. {piece.phrase}
            </Accordeon>
            <Accordeon titre="Dimensions">{piece.dimensions}</Accordeon>
            <Accordeon titre="Livraison &amp; retours">
              Expédition suivie sous 48 h, en écrin. Trente jours pour retourner la pièce, remboursement complet.
            </Accordeon>
            <Accordeon titre="Paiement sécurisé">
              Carte, virement ou trois fois sans frais. Les données bancaires ne quittent jamais le prestataire.
            </Accordeon>
          </div>
        </div>
      </div>

      <section className="col" style={{ paddingBlock: "var(--section-gap)" }}>
        <p>{piece.phrase}</p>
        <p className="t-caption">{piece.entretien}</p>
      </section>

      <section className="col hairline-top" style={{ paddingBlock: "var(--section-gap)" }}>
        <h2 style={{ marginBottom: "var(--s2)" }}>À porter ensemble</h2>
        <div className="grille">
          {autres.map((p) => (
            <SatinStill key={p.slug} piece={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
