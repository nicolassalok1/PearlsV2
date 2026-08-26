import { trust } from "@/content/site";

/** Triade de confiance (Aesop) : trois blocs alignés, filets, aucune icône. */
export function Trust() {
  return (
    <ul className="trust">
      {trust.map((t) => (
        <li key={t.title}>
          <h3 className="label">{t.title}</h3>
          <p className="body muted">{t.text}</p>
        </li>
      ))}
    </ul>
  );
}
