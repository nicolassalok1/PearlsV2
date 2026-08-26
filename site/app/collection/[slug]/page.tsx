import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pieces, pieceBySlug } from "@/content/pieces";
import { details } from "@/content/site";
import { price } from "@/lib/format";
import { AddToCart } from "@/components/cart/AddToCart";
import { PieceTile } from "@/components/PieceTile";
import { Seam } from "@/components/fil/Seam";
import { Trust } from "@/components/Trust";
import { LengthRadios } from "@/components/LengthRadios";
import { BuyBar } from "@/components/BuyBar";

export function generateStaticParams() {
  return pieces.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = pieceBySlug(slug);
  if (!p) return {};
  return { title: `${p.name} ${p.length}`, description: `${p.line} ${p.gauge}, soie nouée. ${price(p.price)}.` };
}

export default async function PiecePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = pieceBySlug(slug);
  if (!p) notFound();
  const others = pieces.filter((o) => o.slug !== p.slug).slice(0, 3);

  return (
    <>
      <article className="section wrap pdp" style={{ paddingTop: 24 }} aria-labelledby="piece-name">
        {/* Galerie empilée : still, portée, macro — chacune 3:4 pleine colonne (Aesop 50/50) */}
        <div className="pdp__gallery">
          <img src={p.images.still} srcSet={`${p.images.still768} 768w, ${p.images.still} 1536w`} sizes="(max-width: 900px) 84vw, 50vw" width={1536} height={2048} alt={`${p.name} — collier de perles ${p.length}, posé sur soie`} fetchPriority="high" />
          <img src={p.images.worn} srcSet={`${p.images.worn768} 768w, ${p.images.worn} 1536w`} sizes="(max-width: 900px) 84vw, 50vw" width={1536} height={2048} alt={`${p.name} porté, ${p.length}`} loading="lazy" />
          <img src={p.images.macro} srcSet={`${p.images.macro768} 768w, ${p.images.macro} 1536w`} sizes="(max-width: 900px) 84vw, 50vw" width={1536} height={2048} alt={`${p.name} — la nacre en gros plan, perles ${p.gauge}`} loading="lazy" />
        </div>

        {/* Colonne d'achat collante (YSL) : nom, ligne, prix, longueur, barre sombre, détails « + » (Aesop) */}
        <div className="pdp__buy">
          <div className="pdp__head">
            <p className="label muted">Collier</p>
            <h1 id="piece-name" className="name">{p.name}</h1>
            <p className="body">{p.length} · perles rondes {p.gauge} · soie nouée</p>
            <p className="price pdp__price">{price(p.price)}</p>
          </div>

          <div className="prose body">
            {p.description.map((s) => <p key={s}>{s}</p>)}
          </div>

          <LengthRadios current={p.slug} />

          <div className="stack" data-main-add>
            <AddToCart piece={p} />
            <p className="pdp__note muted">Livraison offerte · Retours 30 jours</p>
          </div>

          <div>
            <details className="acc">
              <summary className="label">{details.matiere.title}</summary>
              <div className="acc__body body muted">{details.matiere.body.map((s) => <p key={s}>{s}</p>)}</div>
            </details>
            <details className="acc">
              <summary className="label">{details.dimensions.title}</summary>
              <div className="acc__body body muted">{details.dimensions.body(p.length, p.gauge).map((s) => <p key={s}>{s}</p>)}</div>
            </details>
            <details className="acc">
              <summary className="label">{details.livraison.title}</summary>
              <div className="acc__body body muted">{details.livraison.body.map((s) => <p key={s}>{s}</p>)}</div>
            </details>
            <details className="acc">
              <summary className="label">{details.paiement.title}</summary>
              <div className="acc__body body muted">{details.paiement.body.map((s) => <p key={s}>{s}</p>)}</div>
            </details>
          </div>
        </div>
      </article>

      <section className="section wrap" style={{ paddingTop: 0 }} aria-label="Livraison, paiement, conseil"><Trust /></section>

      <Seam />

      <section className="section wrap" aria-labelledby="others-title">
        <div className="section__head">
          <h2 id="others-title" className="label">Les autres pièces</h2>
          <Link className="link link--label" href="/collection">La collection</Link>
        </div>
        <div className="others">
          {others.map((o) => <PieceTile key={o.slug} piece={o} />)}
        </div>
      </section>

      {/* Barre d'achat collante, mobile seulement — s'efface quand le bouton principal est visible */}
      <BuyBar piece={p} />
    </>
  );
}
