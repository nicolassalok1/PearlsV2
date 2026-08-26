// Carte produit — archétype satin-still : photo pleine largeur sans radius,
// nom + matière + prix, 9 mots ou moins (dna archetypes). Sources 768 / 1536 (E5).

import Link from "next/link";
import { prixFmt, type Piece } from "@/lib/pieces";

export default function SatinStill({
  piece,
  sizes = "(max-width: 40rem) 83vw, 40vw",
  compact = false,
}: {
  piece: Piece;
  sizes?: string;
  compact?: boolean; // grille à 4 de l'accueil : nom + prix seulement
}) {
  return (
    <article className="still">
      <Link href={`/piece/${piece.slug}`}>
        <img
          src={piece.imagePetite}
          srcSet={`${piece.imagePetite} 768w, ${piece.image} 1536w`}
          sizes={sizes}
          alt={`${piece.nom} — ${piece.matiere}`}
          loading="lazy"
        />
      </Link>
      <div className="still-meta">
        <span>
          {piece.nom}
          {compact ? null : (
            <>
              {" · "}
              <span className="t-caption">{piece.matiere}</span>
            </>
          )}
        </span>
        <span className="t-num">{prixFmt(piece.prix)}</span>
      </div>
    </article>
  );
}
