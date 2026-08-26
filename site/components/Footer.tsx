import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer wrap">
      <span className="display" style={{ fontSize: 22 }}>{site.name}</span>
      <nav className="footer__links" aria-label="Pied de page">
        <a className="nav__link" href={`mailto:${site.contactEmail}`}>Contact</a>
        <Link className="nav__link" href="/matieres#livraison">Livraison &amp; retours</Link>
        <Link className="nav__link" href="/matieres#cgv">CGV</Link>
        <Link className="nav__link" href="/matieres#mentions">Mentions légales</Link>
        <a className="nav__link" href={site.instagram} rel="noreferrer noopener">Instagram</a>
      </nav>
    </footer>
  );
}
