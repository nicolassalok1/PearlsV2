// Carte produit — archétype satin-still : photo pleine largeur sans radius,
// nom + matière + prix, 9 mots ou moins (dna archetypes).

import Link from "next/link";
import { prixFmt, type Piece } from "@/lib/pieces";

export default function SatinStill({ piece }: { piece: Piece }) {
  return (
    <article className="still">
      <Link href={`/piece/${piece.slug}`}>
        <img src={piece.image} alt={`${piece.nom} — ${piece.matiere}`} />
      </Link>
      <div className="still-meta">
        <span>
          {piece.nom} · <span className="t-caption">{piece.matiere}</span>
        </span>
        <span className="t-num">{prixFmt(piece.prix)}</span>
      </div>
    </article>
  );
}
