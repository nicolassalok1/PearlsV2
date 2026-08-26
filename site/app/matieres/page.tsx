import type { Metadata } from "next";
import { Seam } from "@/components/fil/Seam";
import { details, site } from "@/content/site";

export const metadata: Metadata = { title: "Matières", description: "Perles rondes calibrées, nacre blanche blushée, soie nouée main. Entretien, livraison, retours, paiement." };

export default function Matieres() {
  return (
    <>
      <section className="section wrap" aria-labelledby="mat-title">
        <div className="stack--lg stack" style={{ marginBottom: 64 }}>
          <h1 id="mat-title" className="title">Matières</h1>
          <p className="body prose muted">Une seule matière pour quatre pièces. Ce qu'elle est, comment elle est montée, comment elle vieillit.</p>
        </div>

        <div className="spread">
          <img src="/img/pdp/piece-princesse-porte.webp" width={1536} height={2048} alt="Un rang de perles rondes porté sous les clavicules" fetchPriority="high" />
          <div className="spread__text">
            <h2 className="name">Perles</h2>
            <div className="list-lines prose body">
              <p>Perles de culture rondes, calibrées à un demi-millimètre près sur chaque rang.</p>
              <p>Nacre blanche, légèrement rosée : elle prend la couleur de la peau qu'elle reflète.</p>
              <p>Un seul reflet par perle. Ni teinte, ni vernis.</p>
            </div>
          </div>
        </div>

        <div className="spread">
          <div className="spread__text">
            <h2 className="name">Soie</h2>
            <div className="list-lines prose body">
              <p>Chaque perle est nouée sur soie, à la main. Un nœud, une perle.</p>
              <p>Si le fil cède, une seule perle tombe. Le rang se ré-enfile ; il ne se perd pas.</p>
              <p>Aucun métal apparent. Le fermoir reste hors de l'image comme hors de la main.</p>
            </div>
          </div>
          <img src="/img/pdp/piece-princesse-macro.webp" width={1536} height={2048} alt="Les perles nouées une à une sur soie, en gros plan : un nœud entre chaque perle" loading="lazy" />
        </div>

        <div className="spread">
          <img src="/img/pdp/piece-opera-porte.webp" width={1536} height={2048} alt="Un rang de 80 centimètres porté long" loading="lazy" />
          <div className="spread__text">
            <h2 className="name">Entretien</h2>
            <div className="list-lines prose body">
              <p>La nacre aime la peau et craint le parfum : le collier se met en dernier, s'enlève en premier.</p>
              <p>Un linge doux, humide, après le port. Jamais d'eau chaude ni de produit.</p>
              <p>Rangé à plat, dans son écrin, loin des autres bijoux.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }} aria-label="Livraison, retours, paiement, garantie">
        <div className="trust" id="livraison">
          <div><h3 className="label">{details.livraison.title}</h3>{details.livraison.body.map((s) => <p key={s} className="body muted">{s}</p>)}</div>
          <div><h3 className="label">{details.paiement.title}</h3>{details.paiement.body.map((s) => <p key={s} className="body muted">{s}</p>)}</div>
          <div><h3 className="label">Un conseil</h3><p className="body muted">Écrivez-nous : <a className="link" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>. Réponse sous 24 h.</p></div>
        </div>
        <div className="stack" style={{ marginTop: 48, maxWidth: "58ch" }} id="cgv">
          <h3 className="label">Conditions de vente</h3>
          <p className="body muted">Prix en euros, toutes taxes comprises. Commande confirmée par e-mail. Rétractation 14 jours à réception ; retours acceptés 30 jours pour une pièce non portée, dans son écrin. Remboursement sous 14 jours après réception du retour.</p>
        </div>
        <div className="stack" style={{ marginTop: 32, maxWidth: "58ch" }} id="mentions">
          <h3 className="label">Mentions légales</h3>
          <p className="body muted">{site.name} — site en préversion. Éditeur, hébergeur (Vercel Inc.) et coordonnées complètes seront renseignés avant l'ouverture des ventes.</p>
        </div>
      </section>
      <Seam />
    </>
  );
}
