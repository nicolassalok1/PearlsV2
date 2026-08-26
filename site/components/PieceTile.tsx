import Link from "next/link";
import type { Piece } from "@/content/pieces";
import { price } from "@/lib/format";

/** Image puis nom, sans carte (YSL). Au survol : la vue portée (320 ms). */
export function PieceTile({ piece, eager = false }: { piece: Piece; eager?: boolean }) {
  return (
    <article className="tile">
      <Link href={`/collection/${piece.slug}`} className="tile__media" aria-label={`${piece.name}, ${piece.length}, ${price(piece.price)}`}>
        <img src={piece.images.still} srcSet={`${piece.images.still768} 768w, ${piece.images.still} 1536w`} sizes="(max-width: 600px) 100vw, 50vw" width={1536} height={2048} alt={`${piece.name} — collier de perles ${piece.length}, posé sur soie`} loading={eager ? "eager" : "lazy"} />
        <img className="tile__worn" src={piece.images.worn768} srcSet={`${piece.images.worn768} 768w, ${piece.images.worn} 1536w`} sizes="(max-width: 600px) 100vw, 50vw" width={1536} height={2048} alt="" aria-hidden="true" loading="lazy" />
      </Link>
      <div className="tile__meta">
        <div className="tile__row">
          <h3 className="name-tile"><Link href={`/collection/${piece.slug}`}>{piece.name}</Link></h3>
          <span className="price body">{price(piece.price)}</span>
        </div>
        <p className="label muted">{piece.length} · {piece.gauge}</p>
      </div>
    </article>
  );
}
