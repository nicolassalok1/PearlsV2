import Link from "next/link";
import { Seam } from "@/components/fil/Seam";

export default function NotFound() {
  return (
    <>
      <section className="section wrap">
        <div className="confirm">
          <h1 className="title">Page introuvable.</h1>
          <p className="body muted prose">L'adresse a changé ou n'a jamais existé. Les quatre pièces sont ici.</p>
          <Link className="btn btn--line" href="/collection" style={{ justifySelf: "start" }}>Voir la collection</Link>
        </div>
      </section>
      <Seam />
    </>
  );
}
