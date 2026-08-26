export type Piece = {
  slug: string;
  nom: string;
  matiere: string;
  prix: number; // EUR
  image: string;
  phrase: string; // la voix de la pièce — nom + matière, jamais d'impératif
  dimensions: string;
  entretien: string;
};

export const PIECES: Piece[] = [
  {
    slug: "rang",
    nom: "Rang",
    matiere: "Perles d'eau douce, soie nouée",
    prix: 1240,
    image: "/img/piece-rang.jpg",
    phrase: "Un rang calibré, noué main sur soie.",
    dimensions: "Longueur 42 cm · perles Ø 7,5–8 mm",
    entretien: "La nacre aime la peau et craint le parfum. Un linge doux après le porté.",
  },
  {
    slug: "baroque",
    nom: "Baroque",
    matiere: "Perles baroques, soie nouée",
    prix: 1580,
    image: "/img/piece-baroque.jpg",
    phrase: "Chaque perle a sa forme, aucune ne se répète.",
    dimensions: "Longueur 45 cm · perles 9–12 mm",
    entretien: "La nacre aime la peau et craint le parfum. Un linge doux après le porté.",
  },
  {
    slug: "la-tresse",
    nom: "La Tresse",
    matiere: "Deux rangs entrelacés, soie",
    prix: 2340,
    image: "/img/piece-tresse.jpg",
    phrase: "Deux rangs qui se tiennent, une seule fois.",
    dimensions: "Longueur 40 cm · perles Ø 6 et 9 mm",
    entretien: "La tresse se défait pour le rangement. Étui de soie fourni.",
  },
  {
    slug: "feston",
    nom: "Feston",
    matiere: "Sautoir, perles de semence",
    prix: 1890,
    image: "/img/piece-feston.jpg",
    phrase: "Un sautoir qui tombe en guirlandes calmes.",
    dimensions: "Longueur 88 cm · perles Ø 4,5 mm",
    entretien: "La nacre aime la peau et craint le parfum. Un linge doux après le porté.",
  },
];

export const prixFmt = (n: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

export const parSlug = (slug: string) => PIECES.find((p) => p.slug === slug);
