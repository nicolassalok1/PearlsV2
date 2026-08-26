"use client";

// L'accueil : le récit en 6 chapitres plein viewport (CHAPTERS.md).
// Un objet-fil scrubbed traverse la page ; rail de 6 perles à droite ; voix : 1 phrase par chapitre.

import { useEffect, useState } from "react";
import Link from "next/link";
import Fil from "@/components/Fil";
import RailPerles from "@/components/RailPerles";
import Chapitre from "@/components/Chapitre";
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

export default function Accueil() {
  const [reduit, setReduit] = useState(false);
  useEffect(() => {
    setReduit(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <main>
      {!reduit ? <Fil /> : null}
      <RailPerles chapitres={CHAPITRES} />

      <Chapitre
        id="ch-1"
        image={{ src: "/img/hero-net.jpg", alt: "Un filet de rangs de perles porté à même le dos, seul vêtement" }}
        voix="Un filet de perles, porté comme un vêtement."
        labels={["Pearls", "Rangs noués main"]}
        etatFil={0}
      />

      <Chapitre
        id="ch-2"
        image={{ src: "/img/macro-nacre.jpg", alt: "Macro d'un rang de perles posé sur la peau, grain visible" }}
        voix="La nacre tient chaud à la peau."
        labels={["Eau douce", "Lustre profond", "Calibre choisi"]}
        etatFil={1}
      />

      <Chapitre id="ch-3" voix="Quatre pièces, une seule matière." etatFil={2}>
        <div className="grille">
          {PIECES.map((p) => (
            <SatinStill key={p.slug} piece={p} />
          ))}
        </div>
      </Chapitre>

      <Chapitre
        id="ch-4"
        image={{ src: "/img/porte-festons.jpg", alt: "Festons de perles épousant une épaule nue, vus de dos" }}
        voix="Le rang suit le corps, sans le tenir."
        etatFil={3}
      />

      <Chapitre id="ch-5" voix="Ce qui est promis est tenu." etatFil={4}>
        <div className="grille" style={{ ["--s4" as string]: "var(--section-gap)" }}>
          <div>
            <h2>Matières &amp; entretien</h2>
            <p>
              Perles d&rsquo;eau douce choisies une à une, nouées main sur soie. Chaque pièce part
              avec son étui et sa fiche d&rsquo;entretien.
            </p>
          </div>
          <div>
            <h2>Retours 30 jours</h2>
            <p>
              Trente jours pour vivre avec la pièce. Retour simple, remboursement complet, sans
              justification.
            </p>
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
      </Chapitre>

      <Chapitre id="ch-6" voix="Les pièces sont là." etatFil={5}>
        <div>
          <p className="t-display">Voir les collections</p>
          <p style={{ marginTop: "var(--s2)" }}>
            <Link className="pill pill-solid" href="/collections">
              Entrer dans la boutique
            </Link>
          </p>
        </div>
        <form className="champ" style={{ maxWidth: "28rem" }} onSubmit={(e) => e.preventDefault()}>
          <label className="t-caption" htmlFor="nl">
            Recevoir les nouvelles pièces, rien d&rsquo;autre
          </label>
          <input id="nl" type="email" name="email" autoComplete="email" placeholder="adresse@exemple.fr" />
        </form>
      </Chapitre>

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
