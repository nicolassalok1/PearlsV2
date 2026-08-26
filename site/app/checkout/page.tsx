"use client";

// Checkout 5 pas : adresse → livraison → paiement → relecture → confirmation numérotée (ledger C5).
// Erreurs inline, on reste sur page (C6) ; code promo replié dans le récapitulatif (C7).
// Archétype chrome : la partie la plus silencieuse du site.

import { useState } from "react";
import Link from "next/link";
import Accordeon from "@/components/ui/Accordeon";
import { usePanier } from "@/lib/panier";
import { prixFmt } from "@/lib/pieces";

const PAS = ["Adresse", "Livraison", "Paiement", "Relecture", "Confirmation"];

type Adresse = { nom: string; rue: string; ville: string; cp: string };

export default function Checkout() {
  const { lignes, total } = usePanier();
  const [pas, setPas] = useState(0);
  const [adresse, setAdresse] = useState<Adresse>({ nom: "", rue: "", ville: "", cp: "" });
  const [livraison, setLivraison] = useState("suivie");
  const [carte, setCarte] = useState("");
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  const [promo, setPromo] = useState("");
  const [promoErreur, setPromoErreur] = useState("");

  const validerAdresse = () => {
    const e: Record<string, string> = {};
    if (!adresse.nom.trim()) e.nom = "Le nom manque.";
    if (!adresse.rue.trim()) e.rue = "La rue manque.";
    if (!adresse.ville.trim()) e.ville = "La ville manque.";
    if (!/^\d{5}$/.test(adresse.cp)) e.cp = "Code postal à cinq chiffres.";
    setErreurs(e);
    if (Object.keys(e).length === 0) setPas(1);
  };

  const validerPaiement = () => {
    const e: Record<string, string> = {};
    if (!/^\d{16}$/.test(carte.replaceAll(" ", ""))) e.carte = "Seize chiffres attendus — la carte reste ici en attendant.";
    setErreurs(e);
    if (Object.keys(e).length === 0) setPas(3);
  };

  const champ = (cle: keyof Adresse, label: string, autoComplete: string) => (
    <div className="champ" data-invalide={Boolean(erreurs[cle])}>
      <label className="t-caption" htmlFor={cle}>
        {label}
      </label>
      <input
        id={cle}
        autoComplete={autoComplete}
        value={adresse[cle]}
        onChange={(ev) => setAdresse({ ...adresse, [cle]: ev.target.value })}
        aria-invalid={Boolean(erreurs[cle])}
        aria-describedby={erreurs[cle] ? `${cle}-err` : undefined}
      />
      {erreurs[cle] ? (
        <p className="erreur t-caption" id={`${cle}-err`}>
          {erreurs[cle]}
        </p>
      ) : null}
    </div>
  );

  if (lignes.length === 0 && pas < 4) {
    return (
      <main className="col chapitre-chrome">
        <p>Le panier est vide.</p>
        <p>
          <Link className="pill" href="/collections">
            Voir les collections
          </Link>
        </p>
      </main>
    );
  }

  return (
    <main className="col chapitre-chrome" style={{ maxWidth: "42rem" }}>
      <nav className="pas t-caption" aria-label="Étapes">
        {PAS.map((p, i) => (
          <span key={p} aria-current={i === pas ? "step" : undefined}>
            {p}
          </span>
        ))}
      </nav>

      {pas === 0 ? (
        <fieldset>
          <legend>Adresse de livraison</legend>
          {champ("nom", "Nom complet", "name")}
          {champ("rue", "Rue", "street-address")}
          {champ("ville", "Ville", "address-level2")}
          {champ("cp", "Code postal", "postal-code")}
          <button className="pill pill-solid" onClick={validerAdresse}>
            Continuer
          </button>
        </fieldset>
      ) : null}

      {pas === 1 ? (
        <fieldset>
          <legend>Livraison</legend>
          <div className="choix" role="radiogroup" aria-label="Mode de livraison">
            <button
              className={`pill${livraison === "suivie" ? " pill-solid" : ""}`}
              role="radio"
              aria-checked={livraison === "suivie"}
              onClick={() => setLivraison("suivie")}
            >
              Suivie, 48 h — incluse
            </button>
            <button
              className={`pill${livraison === "remise" ? " pill-solid" : ""}`}
              role="radio"
              aria-checked={livraison === "remise"}
              onClick={() => setLivraison("remise")}
            >
              Remise en main propre, Paris
            </button>
          </div>
          <div className="choix">
            <button className="pill" onClick={() => setPas(0)}>
              Revenir
            </button>
            <button className="pill pill-solid" onClick={() => setPas(2)}>
              Continuer
            </button>
          </div>
        </fieldset>
      ) : null}

      {pas === 2 ? (
        <fieldset>
          <legend>Paiement</legend>
          <div className="champ" data-invalide={Boolean(erreurs.carte)}>
            <label className="t-caption" htmlFor="carte">
              Numéro de carte
            </label>
            <input
              id="carte"
              inputMode="numeric"
              autoComplete="cc-number"
              value={carte}
              onChange={(ev) => setCarte(ev.target.value)}
              aria-invalid={Boolean(erreurs.carte)}
              aria-describedby={erreurs.carte ? "carte-err" : undefined}
            />
            {erreurs.carte ? (
              <p className="erreur t-caption" id="carte-err">
                {erreurs.carte}
              </p>
            ) : null}
          </div>
          <div className="choix">
            <button className="pill" onClick={() => setPas(1)}>
              Revenir
            </button>
            <button className="pill pill-solid" onClick={validerPaiement}>
              Continuer
            </button>
          </div>
        </fieldset>
      ) : null}

      {pas === 3 ? (
        <fieldset>
          <legend>Relecture avant paiement</legend>
          {lignes.map((l) => (
            <div className="still-meta" key={`${l.piece.slug}-${l.longueur}`}>
              <span>
                {l.piece.nom} · {l.longueur} × {l.qte}
              </span>
              <span className="t-num">{prixFmt(l.piece.prix * l.qte)}</span>
            </div>
          ))}
          <div className="still-meta hairline-top" style={{ paddingTop: "var(--s1)" }}>
            <span>Total</span>
            <span className="t-num">{prixFmt(total)}</span>
          </div>
          <p className="t-caption">
            {adresse.nom} — {adresse.rue}, {adresse.cp} {adresse.ville} ·{" "}
            {livraison === "suivie" ? "Livraison suivie 48 h" : "Remise en main propre"}
          </p>
          <Accordeon titre="Un code ?">
            <div className="champ" data-invalide={Boolean(promoErreur)}>
              <label className="t-caption" htmlFor="promo">
                Code
              </label>
              <input
                id="promo"
                value={promo}
                onChange={(ev) => {
                  setPromo(ev.target.value);
                  setPromoErreur("");
                }}
                onBlur={() => setPromoErreur(promo && promo !== "SOIE" ? "Ce code ne dit rien à personne." : "")}
              />
              {promoErreur ? <p className="erreur t-caption">{promoErreur}</p> : null}
            </div>
          </Accordeon>
          <div className="choix">
            <button className="pill" onClick={() => setPas(2)}>
              Revenir
            </button>
            <button className="pill pill-solid" onClick={() => setPas(4)}>
              Payer {prixFmt(total)}
            </button>
          </div>
        </fieldset>
      ) : null}

      {pas === 4 ? (
        <div style={{ display: "grid", gap: "var(--s2)" }}>
          <h1 className="t-display">Commande PV2-0001</h1>
          <p>
            La pièce part sous 48 h, en écrin, avec sa fiche d&rsquo;entretien. Un message suivra à
            l&rsquo;expédition.
          </p>
          <p>
            <Link className="pill" href="/">
              Revenir au récit
            </Link>
          </p>
        </div>
      ) : null}
    </main>
  );
}
