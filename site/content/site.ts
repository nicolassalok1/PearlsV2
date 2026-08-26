// Textes de confiance et coordonnées — gabarits (checkpoint V3 §8), modifiables en une ligne.

export const site = {
  name: "Pearls",
  tagline: "Colliers de perles rondes, soie nouée. Quatre pièces.",
  contactEmail: "bonjour@pearls.fr",
  instagram: "https://www.instagram.com/",
};

export const trust = [
  {
    title: "Livraison offerte",
    text: "En France, avec signature, sous 3 jours ouvrés. Retours acceptés 30 jours.",
  },
  {
    title: "Paiement sécurisé",
    text: "Carte bancaire, Apple Pay, ou trois fois sans frais.",
  },
  {
    title: "Un conseil",
    text: `Écrivez-nous : ${site.contactEmail}. Réponse sous 24\u00a0h.`,
  },
];

export const details = {
  matiere: {
    title: "Matière & fabrication",
    body: [
      "Perles rondes calibrées, nacre blanche blushée.",
      "Soie nouée à la main entre chaque perle : si le fil cède, une seule perle tombe.",
      "Aucun métal apparent.",
    ],
  },
  dimensions: {
    title: "Dimensions & calibre",
    body: (length: string, gauge: string) => [
      `Longueur ${length}, mesurée fermée.`,
      `Perles ${gauge}, calibrées à un demi-millimètre près.`,
    ],
  },
  livraison: {
    title: "Livraison & retours",
    body: [
      "Livraison offerte en France, avec signature, sous 3 jours ouvrés.",
      "Retours acceptés 30 jours, pièce non portée, dans son écrin.",
    ],
  },
  paiement: {
    title: "Paiement & garantie",
    body: [
      "Carte bancaire, Apple Pay, ou trois fois sans frais.",
      "Ré-enfilage offert la première année.",
    ],
  },
};
