import Link from "next/link";
import { AmbientVideo } from "./media/AmbientVideo";
import { site } from "@/content/site";

/** La photographie est la page (Saint Laurent) ; le masthead en bas à gauche (Cori Corinne).
 *  Le bas du hero est la zone la plus sombre de l'image : le sable y tient le contraste. */
export function Hero() {
  return (
    <>
    <section className="hero" data-hero aria-labelledby="mast">
      <div className="hero__media">
        <picture>
          <source media="(max-width: 600px)" srcSet="/img/rework/hero-net-m.webp" />
          <source media="(max-width: 900px) and (orientation: portrait)" srcSet="/img/rework/hero-net-p.webp" />
          <source media="(min-width: 1600px)" srcSet="/img/rework/hero-net.webp" />
          <img src="/img/rework/hero-net-1440.webp" width={1440} height={810} alt="Plusieurs sautoirs de perles portés croisés sur un dos, en filet" fetchPriority="high" />
        </picture>
        <AmbientVideo webm="/video/hero-net.webm" mp4="/video/hero-net.mp4" />
      </div>
      <div className="hero__text">
        <h1 id="mast" className="mast" data-mast>{site.name}</h1>
        <p className="hero__tagline body" data-hero-caption>{site.tagline}</p>
        <Link className="link link--label hero__cta" href="/collection">Voir la collection</Link>
      </div>
    </section>
      <div className="hero__below">
        <p className="body" style={{ maxWidth: "34ch" }}>{site.tagline}</p>
        <Link className="link link--label" href="/collection" style={{ justifySelf: "start" }}>Voir la collection</Link>
      </div>
    </>
  );
}
