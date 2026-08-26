"use client";

import { useRouter } from "next/navigation";
import { pieces, type Piece } from "@/content/pieces";

/** Longueur en radios texte (Aesop) : chaque longueur est une pièce — choisir mène à sa fiche. */
export function LengthRadios({ current }: { current: Piece["slug"] }) {
  const router = useRouter();
  return (
    <fieldset className="radios" style={{ border: 0, padding: 0, margin: 0 }}>
      <legend className="label muted" style={{ padding: 0, marginBottom: 12 }}>Longueur</legend>
      <div className="radios__row">
        {pieces.map((p) => (
          <label key={p.slug} className="radio body">
            <input
              type="radio"
              name="longueur"
              value={p.slug}
              checked={p.slug === current}
              onChange={() => router.push(`/collection/${p.slug}`)}
              aria-label={`${p.lengthShort} cm — ${p.name}`}
            />
            <span>{p.lengthShort} cm</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
