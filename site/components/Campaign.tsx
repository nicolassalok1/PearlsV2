import Link from "next/link";
import { AmbientVideo } from "./media/AmbientVideo";

/** Bloc campagne (YSL) : la boucle « porté » bord à bord, une légende en bas à gauche. */
export function Campaign() {
  return (
    <section className="campaign" aria-label="Rangs portés">
      <div className="campaign__media">
        <picture>
          <source media="(max-width: 600px)" srcSet="/img/rework/porte-festons-m.webp" />
          <source media="(max-width: 900px) and (orientation: portrait)" srcSet="/img/rework/porte-festons-p.webp" />
          <source media="(min-width: 1600px)" srcSet="/img/rework/porte-festons.webp" />
          <img src="/img/rework/porte-festons-1440.webp" width={1440} height={810} alt="Cinq rangs de perles de longueurs croissantes, portés superposés" loading="lazy" />
        </picture>
        <AmbientVideo webm="/video/porte-festons.webm" mp4="/video/porte-festons.mp4" />
      </div>
      <div className="campaign__text">
        <p className="body" data-campaign-caption>Les rangs se superposent : 40, 45, 80.</p>
        <Link className="link link--label" href="/collection">Voir la collection</Link>
      </div>
    </section>
  );
}
