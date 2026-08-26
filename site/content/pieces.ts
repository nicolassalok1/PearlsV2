// Les quatre pièces. Noms, longueurs, calibres et prix = gabarits à confirmer par Nicolas
// (checkpoint V3 §8). Toute l'imagerie est validée (imagerie/MANIFEST.md).

export type Piece = {
  slug: "ras-du-cou" | "princesse" | "double-rang" | "opera";
  name: string;
  /** Longueur affichée, ex. « 45 cm » ou « 42 / 45 cm » */
  length: string;
  /** Valeur courte pour le sélecteur de longueur */
  lengthShort: string;
  /** Calibre des perles */
  gauge: string;
  /** Prix en euros */
  price: number;
  /** Une phrase, ≤ 12 mots, noms + matières */
  line: string;
  /** Description de la fiche : deux ou trois phrases courtes */
  description: string[];
  /** Vues 3:4 — chemins sous /public */
  images: { still: string; still768: string; worn: string; worn768: string; macro: string; macro768: string };
};

export const pieces: Piece[] = [
  {
    slug: "ras-du-cou",
    name: "Ras\u2011du\u2011cou",
    length: "40 cm",
    lengthShort: "40",
    gauge: "Ø 7–7,5 mm",
    price: 1240,
    line: "Quarante centimètres, à la base du cou.",
    description: [
      "Quarante centimètres, à la base du cou. Un rang court, qui suit la clavicule.",
      "Perles rondes de 7 à 7,5 millimètres, nouées une à une sur soie.",
    ],
    images: {
      still: "/img/rework/piece-ras-du-cou.webp",
      still768: "/img/rework/piece-ras-du-cou-768.webp",
      worn: "/img/pdp/piece-ras-du-cou-porte.webp",
      worn768: "/img/pdp/piece-ras-du-cou-porte-768.webp",
      macro: "/img/pdp/piece-ras-du-cou-macro.webp",
      macro768: "/img/pdp/piece-ras-du-cou-macro-768.webp",
    },
  },
  {
    slug: "princesse",
    name: "Princesse",
    length: "45 cm",
    lengthShort: "45",
    gauge: "Ø 7,5–8 mm",
    price: 1380,
    line: "Quarante-cinq centimètres, sous les clavicules.",
    description: [
      "Quarante-cinq centimètres, sous les clavicules. Le rang que l'on porte tous les jours.",
      "Perles rondes de 7,5 à 8 millimètres, nouées une à une sur soie.",
    ],
    images: {
      still: "/img/rework/piece-princesse.webp",
      still768: "/img/rework/piece-princesse-768.webp",
      worn: "/img/pdp/piece-princesse-porte.webp",
      worn768: "/img/pdp/piece-princesse-porte-768.webp",
      macro: "/img/pdp/piece-princesse-macro.webp",
      macro768: "/img/pdp/piece-princesse-macro-768.webp",
    },
  },
  {
    slug: "double-rang",
    name: "Double rang",
    length: "42 / 45 cm",
    lengthShort: "42 / 45",
    gauge: "Ø 6,5–7 mm",
    price: 2340,
    line: "Deux rangs, 42 et 45 centimètres, qui se suivent.",
    description: [
      "Deux rangs, 42 et 45 centimètres, qui se suivent sans se toucher.",
      "Perles rondes de 6,5 à 7 millimètres, plus serrées, nouées une à une sur soie.",
    ],
    images: {
      still: "/img/rework/piece-double-rang.webp",
      still768: "/img/rework/piece-double-rang-768.webp",
      worn: "/img/pdp/piece-double-rang-porte.webp",
      worn768: "/img/pdp/piece-double-rang-porte-768.webp",
      macro: "/img/pdp/piece-double-rang-macro.webp",
      macro768: "/img/pdp/piece-double-rang-macro-768.webp",
    },
  },
  {
    slug: "opera",
    name: "Opéra",
    length: "80 cm",
    lengthShort: "80",
    gauge: "Ø 7–7,5 mm",
    price: 1890,
    line: "Quatre-vingts centimètres, porté long ou doublé.",
    description: [
      "Quatre-vingts centimètres. Porté long, ou doublé en deux rangs courts.",
      "Perles rondes de 7 à 7,5 millimètres, nouées une à une sur soie.",
    ],
    images: {
      still: "/img/rework/piece-opera.webp",
      still768: "/img/rework/piece-opera-768.webp",
      worn: "/img/pdp/piece-opera-porte.webp",
      worn768: "/img/pdp/piece-opera-porte-768.webp",
      macro: "/img/pdp/piece-opera-macro.webp",
      macro768: "/img/pdp/piece-opera-macro-768.webp",
    },
  },
];

export const pieceBySlug = (slug: string) => pieces.find((p) => p.slug === slug);
