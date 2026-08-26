import Link from "next/link";
import { Hero } from "@/components/Hero";
import { PieceTile } from "@/components/PieceTile";
import { FilBand } from "@/components/fil/FilBand";
import { Campaign } from "@/components/Campaign";
import { Trust } from "@/components/Trust";
import { Reveal } from "@/components/Reveal";
import { pieces } from "@/content/pieces";

export default function Home() {
  return (
    <>
      <Hero />

      {/* La collection — deux par rangée, l'image puis le nom (YSL), à grande échelle */}
      <section className="section wrap" aria-labelledby="collection-title">
        <div className="section__head">
          <h2 id="collection-title" className="label">La collection · quatre longueurs</h2>
          <Link className="link link--label" href="/collection">Tout voir</Link>
        </div>
        <Reveal className="pieces" as="div">
          {pieces.map((p, i) => <PieceTile key={p.slug} piece={p} eager={i < 2} />)}
        </Reveal>
      </section>

      {/* Le fil, une fois : séparateur scrubbé, la tresse à l'arrivée */}
      <FilBand />

      {/* Matière — bloc immersif / panneau typographique (YSL), filets (Aesop) */}
      <section className="split" aria-labelledby="nacre-title">
        <div className="split__media">
          <img src="/img/rework/macro-nacre.webp" width={1536} height={1536} alt="Un rang de perles en gros plan : nacre blanche blushée par la peau" loading="lazy" />
        </div>
        <Reveal className="split__panel" as="div">
          <h2 id="nacre-title" className="title">Nacre</h2>
          <div className="list-lines prose">
            <p>Perles rondes, calibrées à un demi-millimètre près.</p>
            <p>Nacre blanche, blushée par la peau qu'elle reflète.</p>
            <p>Soie nouée entre chaque perle. Un nœud, une perle.</p>
          </div>
          <Link className="link link--label" href="/matieres" style={{ justifySelf: "start" }}>Matières</Link>
        </Reveal>
      </section>

      {/* Porté — bloc campagne */}
      <Campaign />

      {/* Confiance — triade Aesop */}
      <section className="section wrap" aria-label="Livraison, paiement, conseil">
        <Reveal as="div"><Trust /></Reveal>
      </section>
    </>
  );
}
