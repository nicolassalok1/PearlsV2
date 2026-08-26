import type { Metadata } from "next";
import { PieceTile } from "@/components/PieceTile";
import { Seam } from "@/components/fil/Seam";
import { Trust } from "@/components/Trust";
import { pieces } from "@/content/pieces";

export const metadata: Metadata = { title: "La collection", description: "Quatre colliers de perles rondes, soie nouée : ras-du-cou 40 cm, princesse 45 cm, double rang 42/45 cm, opéra 80 cm." };

export default function Collection() {
  return (
    <>
      <section className="section wrap" aria-labelledby="col-title">
        <div className="stack--lg stack" style={{ marginBottom: 48 }}>
          <h1 id="col-title" className="title">La collection</h1>
          <p className="body prose muted">Quatre longueurs, une seule matière : perles rondes calibrées, nacre blanche blushée, soie nouée entre chaque perle.</p>
        </div>
        <div className="pieces">
          {pieces.map((p, i) => <PieceTile key={p.slug} piece={p} eager={i < 2} />)}
        </div>
      </section>
      <section className="section wrap" style={{ paddingTop: 0 }} aria-label="Livraison, paiement, conseil"><Trust /></section>
      <Seam />
    </>
  );
}
