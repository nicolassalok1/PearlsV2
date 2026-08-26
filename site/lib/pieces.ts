// Gamme E6 (ledger §E, 26/08) : quatre colliers classiques, une seule matière.
// Rang / Baroque / La Tresse / Feston sont retirés (aliases de redirection en bas de fichier).
// Calibres et prix : gabarits à confirmer par Nicolas (REWORK-HIGGSFIELD.md §E6).

export type Vue = { src: string; srcPetit: string; alt: string };

export type Piece = {
  slug: string;
  nom: string;
  matiere: string;
  prix: number; // EUR — gabarit
  image: string; // satin-still (vue 1) — 1536×2048
  imagePetite: string; // 768×1024 pour les grilles
  vues: Vue[]; // rail PDP : satin-still, porté sans visage, macro (E4)
  phrase: string; // la voix de la pièce — nom + matière, jamais d'impératif
  dimensions: string;
  longueurs: string[]; // choix proposés sur la PDP
  entretien: string;
};

const ENTRETIEN = "La nacre aime la peau et craint le parfum. Un linge doux après le porté.";

const vues = (base: string, nom: string): Vue[] => [
  { src: `/img/rework/piece-${base}.webp`, srcPetit: `/img/rework/piece-${base}-768.webp`, alt: `${nom} sur soie ivoire` },
  { src: `/img/pdp/piece-${base}-porte.webp`, srcPetit: `/img/pdp/piece-${base}-porte-768.webp`, alt: `${nom}, porté à la base du cou` },
  { src: `/img/pdp/piece-${base}-macro.webp`, srcPetit: `/img/pdp/piece-${base}-macro-768.webp`, alt: `${nom}, la nacre et les nœuds de soie de près` },
];

export const PIECES: Piece[] = [
  {
    slug: "ras-du-cou",
    nom: "Ras-du-cou",
    matiere: "Perles rondes calibrées, soie nouée",
    prix: 1240,
    image: "/img/rework/piece-ras-du-cou.webp",
    imagePetite: "/img/rework/piece-ras-du-cou-768.webp",
    vues: vues("ras-du-cou", "Ras-du-cou"),
    phrase: "Un rang court, à la base du cou.",
    dimensions: "Longueur 40 cm · perles Ø 8 mm",
    longueurs: ["38 cm", "40 cm", "42 cm"],
    entretien: ENTRETIEN,
  },
  {
    slug: "princesse",
    nom: "Princesse",
    matiere: "Perles rondes calibrées, soie nouée",
    prix: 1380,
    image: "/img/rework/piece-princesse.webp",
    imagePetite: "/img/rework/piece-princesse-768.webp",
    vues: vues("princesse", "Princesse"),
    phrase: "Le rang classique, juste sous les clavicules.",
    dimensions: "Longueur 45 cm · perles Ø 8 mm",
    longueurs: ["43 cm", "45 cm", "48 cm"],
    entretien: ENTRETIEN,
  },
  {
    slug: "double-rang",
    nom: "Double rang",
    matiere: "Deux rangs calibrés, soie nouée",
    prix: 2340,
    image: "/img/rework/piece-double-rang.webp",
    imagePetite: "/img/rework/piece-double-rang-768.webp",
    vues: vues("double-rang", "Double rang"),
    phrase: "Deux rangs parallèles, le second un peu plus long.",
    dimensions: "Longueurs 42 et 45 cm · perles Ø 7,5 mm",
    longueurs: ["42 / 45 cm", "45 / 48 cm"],
    entretien: ENTRETIEN,
  },
  {
    slug: "opera",
    nom: "Opéra",
    matiere: "Perles rondes calibrées, soie nouée",
    prix: 1890,
    image: "/img/rework/piece-opera.webp",
    imagePetite: "/img/rework/piece-opera-768.webp",
    vues: vues("opera", "Opéra"),
    phrase: "Le rang long, qui tombe au sternum et se porte aussi doublé.",
    dimensions: "Longueur 80 cm · perles Ø 7,5 mm",
    longueurs: ["80 cm", "90 cm"],
    entretien: ENTRETIEN,
  },
];

export const prixFmt = (n: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

// @deprecated — anciens slugs (Rang / Baroque / La Tresse / Feston) : redirigés vers la gamme E6, à retirer en V3.
export const SLUGS_DEPRECIES: Record<string, string> = {
  rang: "princesse",
  baroque: "princesse",
  "la-tresse": "double-rang",
  feston: "opera",
};

export const parSlug = (slug: string) => PIECES.find((p) => p.slug === (SLUGS_DEPRECIES[slug] ?? slug));
