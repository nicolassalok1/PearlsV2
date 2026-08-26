// Catalogue : grille 2 colonnes + interstitiel éditorial typographique (ledger C3).
import SatinStill from "@/components/SatinStill";
import { PIECES } from "@/lib/pieces";

export const metadata = { title: "Collections — Pearls" };

export default function Collections() {
  return (
    <main className="col" style={{ paddingTop: "calc(var(--header-h) + var(--s4))" }}>
      <h1 className="t-display" style={{ paddingBlock: "var(--s4)" }}>
        Collections
      </h1>
      <div className="grille">
        {PIECES.slice(0, 2).map((p) => (
          <SatinStill key={p.slug} piece={p} />
        ))}
      </div>
      <div className="interstitiel">
        <p className="t-display">Des rangs noués main, une pièce à la fois.</p>
      </div>
      <div className="grille" style={{ paddingBottom: "var(--section-gap)" }}>
        {PIECES.slice(2).map((p) => (
          <SatinStill key={p.slug} piece={p} />
        ))}
      </div>
      <footer className="mentions">
        <div className="t-caption" style={{ display: "flex", gap: "var(--s4)", flexWrap: "wrap" }}>
          <span>Pearls</span>
          <span>Mentions légales</span>
          <span>CGV</span>
          <span>Contact</span>
        </div>
      </footer>
    </main>
  );
}
