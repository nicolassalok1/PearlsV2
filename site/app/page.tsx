"use client";

// L'accueil : le récit en 6 chapitres (CHAPTERS.md + amendement 26/08).
// Scène sticky + bande réservée du fil (Recit) ; sous prefers-reduced-motion : la page en flux, statique.

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Recit, { type ChapitreDef } from "@/components/Recit";
import RailPerles from "@/components/RailPerles";
import Chapitre from "@/components/Chapitre";
import PhotoChapitre from "@/components/PhotoChapitre";
import SatinStill from "@/components/SatinStill";
import { PIECES } from "@/lib/pieces";

const CHAPITRES = [
  { id: "ch-1", nom: "Le fil" },
  { id: "ch-2", nom: "La matière" },
  { id: "ch-3", nom: "Les pièces" },
  { id: "ch-4", nom: "Le porté" },
  { id: "ch-5", nom: "La confiance" },
  { id: "ch-6", nom: "La boutique" },
];

const PHOTOS = {
  hero: { base: "hero-net", alt: "Sautoirs de perles classiques portés croisés sur un dos nu, en filet" },
  macro: { base: "macro-nacre", srcDesktop: "/img/rework/macro-nacre.webp" /* export webp (q86) du carré 1536² validé au run 1, /img/macro-nacre.jpg conservé */, alt: "Macro d'un rang de perles posé sur la peau, nœuds de soie visibles" },
  porte: { base: "porte-festons", alt: "Rangs de perles classiques superposés en festons sur les épaules" },
};

function Voix({ texte, labels }: { texte: string; labels?: string[] }) {
  return (
    <div className="col chapitre-voix-inner">
      <p>{texte}</p>
      {labels && labels.length > 0 ? (
        <div className="labels t-caption">
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Confiance() {
  return (
    <div className="col grille-4">
      <div>
        <h2>Matières &amp; entretien</h2>
        <p>
          Perles d&rsquo;eau douce choisies une à une, nouées main sur soie. Chaque pièce part avec son
          étui et sa fiche d&rsquo;entretien.
        </p>
      </div>
      <div>
        <h2>Retours 30 jours</h2>
        <p>Trente jours pour vivre avec la pièce. Retour simple, remboursement complet, sans justification.</p>
      </div>
      <div>
        <h2>Paiement sécurisé</h2>
        <p>Carte, virement ou paiement en trois fois. Les données ne quittent jamais le prestataire.</p>
      </div>
      <div>
        <h2>Ateliers</h2>
        <p>Nouage et re-nouage dans notre atelier. Une pièce se garde longtemps quand on l&rsquo;entretient.</p>
      </div>
    </div>
  );
}

function Newsletter() {
  return (
    <form className="col champ champ-inline" onSubmit={(e) => e.preventDefault()}>
      <label className="t-caption" htmlFor="nl">
        Recevoir les nouvelles pièces, rien d&rsquo;autre
      </label>
      <input id="nl" type="email" name="email" autoComplete="email" placeholder="adresse@exemple.fr" />
    </form>
  );
}

function Pieces({ charger = true }: { charger?: boolean }) {
  return (
    <div className="col">
      <p className="voix-tete">Quatre pièces, une seule matière.</p>
      <div className="grille-4 grille-stills">
        {PIECES.map((p) => (
          <SatinStill key={p.slug} piece={p} sizes="(max-width: 48rem) 40vw, 20vw" compact charger={charger} />
        ))}
      </div>
    </div>
  );
}

function Boutique() {
  return (
    <div className="col">
      <p className="t-display">Voir les collections</p>
      <p style={{ marginTop: "var(--s2)" }}>
        <Link className="pill pill-solid" href="/collections">
          Entrer dans la boutique
        </Link>
      </p>
    </div>
  );
}

const SCENE: ChapitreDef[] = [
  {
    ...CHAPITRES[0],
    haut: ({ desktop, proche }) => <PhotoChapitre {...PHOTOS.hero} video desktop={desktop} charger={proche} />,
    bas: <Voix texte="Un filet de perles, porté comme un vêtement." labels={["Pearls", "Rangs noués main"]} />,
  },
  {
    ...CHAPITRES[1],
    haut: ({ proche }) => <PhotoChapitre {...PHOTOS.macro} charger={proche} />,
    bas: <Voix texte="La nacre tient chaud à la peau." labels={["Eau douce", "Lustre profond", "Calibre choisi"]} />,
  },
  {
    ...CHAPITRES[2],
    haut: ({ proche }) => <Pieces charger={proche} />,
    bas: (
      <div className="col chapitre-voix-inner">
        <Link href="/collections">Toutes les pièces</Link>
      </div>
    ),
  },
  {
    ...CHAPITRES[3],
    haut: ({ desktop, proche }) => <PhotoChapitre {...PHOTOS.porte} video desktop={desktop} charger={proche} />,
    bas: <Voix texte="Le rang suit le corps, sans le tenir." />,
  },
  {
    ...CHAPITRES[4],
    haut: () => <Confiance />,
    bas: <Voix texte="Ce qui est promis est tenu." />,
  },
  {
    ...CHAPITRES[5],
    haut: () => <Boutique />,
    bas: <Newsletter />,
  },
];

export default function Accueil() {
  // La scène est le rendu nominal (et le HTML servi) ; le flux statique la remplace dès que la
  // préférence reduced-motion est connue (MOTION.md §5).
  const [reduit, setReduit] = useState(false);
  const [actif, setActif] = useState(0);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduit(mq.matches);
    const maj = () => setReduit(mq.matches);
    mq.addEventListener("change", maj);
    return () => mq.removeEventListener("change", maj);
  }, []);
  const surActif = useCallback((k: number) => setActif(k), []);

  return (
    <main>
      {reduit ? (
        <>
          <RailPerles chapitres={CHAPITRES} />
          <Chapitre id="ch-1" nom="Le fil" photo={PHOTOS.hero} voix="Un filet de perles, porté comme un vêtement." labels={["Pearls", "Rangs noués main"]} etatFil={0} />
          <Chapitre id="ch-2" nom="La matière" photo={PHOTOS.macro} voix="La nacre tient chaud à la peau." labels={["Eau douce", "Lustre profond", "Calibre choisi"]} etatFil={1} />
          <Chapitre id="ch-3" nom="Les pièces" voix="Quatre pièces, une seule matière." etatFil={2}>
            <div className="grille">
              {PIECES.map((p) => (
                <SatinStill key={p.slug} piece={p} />
              ))}
            </div>
          </Chapitre>
          <Chapitre id="ch-4" nom="Le porté" photo={PHOTOS.porte} voix="Le rang suit le corps, sans le tenir." etatFil={3} />
          <Chapitre id="ch-5" nom="La confiance" voix="Ce qui est promis est tenu." etatFil={4}>
            <Confiance />
          </Chapitre>
          <Chapitre id="ch-6" nom="La boutique" voix="Les pièces sont là." etatFil={5} bas={<Newsletter />}>
            <Boutique />
          </Chapitre>
        </>
      ) : (
        <>
          <RailPerles chapitres={CHAPITRES} actif={actif} />
          <Recit chapitres={SCENE} onActif={surActif} />
        </>
      )}

      <footer className="mentions">
        <div className="col t-caption" style={{ display: "flex", gap: "var(--s4)", flexWrap: "wrap" }}>
          <span>Pearls</span>
          <span>Mentions légales</span>
          <span>CGV</span>
          <span>Contact</span>
        </div>
      </footer>
    </main>
  );
}
