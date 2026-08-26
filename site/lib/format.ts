const eur = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

/** « 1 380 € » — espace fine insécable entre les milliers et avant le symbole. */
export const price = (n: number) => eur.format(n).replace(/[\s\u202f]/g, "\u00a0");

export const orderNumber = () => {
  const d = new Date();
  const tag = Math.random().toString(16).slice(2, 6).toUpperCase();
  return `P-${String(d.getDate()).padStart(2, "0")}${String(d.getMonth() + 1).padStart(2, "0")}-${tag}`;
};
