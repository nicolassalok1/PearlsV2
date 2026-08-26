// Carte produit — archétype satin-still : photo pleine largeur sans radius,
// nom + matière + prix, 9 mots ou moins (dna archetypes). Sources 768 / 1536 (E5).

"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { prixFmt, type Piece } from "@/lib/pieces";

export default function SatinStill({
  piece,
  sizes = "(max-width: 40rem) 83vw, 40vw",
  compact = false,
  charger = true,
}: {
  piece: Piece;
  sizes?: string;
  compact?: boolean; // grille à 4 de l'accueil : nom + prix seulement
  charger?: boolean; // false → aucune source posée (cadre lointain de la scène, budget E8)
}) {
  const img = useRef<HTMLImageElement>(null);
  // décodage anticipé (voir PhotoChapitre) : la grille du chapitre 3 se peint sans décodage au franchissement
  useEffect(() => {
    const i = img.current;
    if (!charger || !i) return;
    i.decode().catch(() => {});
  }, [charger]);
  return (
    <article className="still">
      <Link href={`/piece/${piece.slug}`}>
        {charger ? (
          <img
            ref={img}
            src={piece.imagePetite}
            srcSet={`${piece.imagePetite} 768w, ${piece.image} 1536w`}
            sizes={sizes}
            alt={`${piece.nom} — ${piece.matiere}`}
            loading="lazy"
          />
        ) : (
          <img alt={`${piece.nom} — ${piece.matiere}`} data-differe />
        )}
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
