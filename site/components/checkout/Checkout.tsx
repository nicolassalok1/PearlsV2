"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { pieceBySlug } from "@/content/pieces";
import { orderNumber, price } from "@/lib/format";
import { Seam } from "@/components/fil/Seam";

/**
 * Commande en trois étapes linéaires, récapitulatif persistant à droite (YSL flow 508) :
 * 1. E-mail · 2. Livraison (code postal → options → adresse, message cadeau) · 3. Paiement.
 * Périmètre V3 : interface complète, état côté client, aucun prestataire de paiement.
 */
type Shipping = "colissimo" | "chronopost";
const SHIPPING: Record<Shipping, { label: string; detail: string; cost: number }> = {
  colissimo: { label: "Colissimo avec signature", detail: "Sous 3 jours ouvrés — offert", cost: 0 },
  chronopost: { label: "Chronopost", detail: "Le lendemain avant 13 h — 12 €", cost: 12 },
};

export function Checkout() {
  const cart = useCart();
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState("");
  const [postal, setPostal] = useState("");
  const [country] = useState("France");
  const [shipping, setShipping] = useState<Shipping | "">("");
  const [addr, setAddr] = useState({ name: "", street: "", city: "", phone: "", gift: "" });
  const [paying, setPaying] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const emailRef = useRef<HTMLInputElement>(null);
  const cardRef = useRef<HTMLInputElement>(null);

  const shippingCost = shipping ? SHIPPING[shipping].cost : 0;
  const total = cart.total + shippingCost;
  const showOptions = /^\d{5}$/.test(postal);

  const lines = useMemo(() => cart.lines.map((l) => ({ ...l, piece: pieceBySlug(l.slug)! })), [cart.lines]);

  if (cart.hydrated && cart.lines.length === 0) {
    return (
      <>
        <section className="section wrap">
          <h1 className="title" style={{ marginBottom: 24 }}>Commande</h1>
          <div className="empty">
            <p className="body muted">Votre panier est vide.</p>
            <Link className="btn btn--line" href="/collection">Voir la collection</Link>
          </div>
        </section>
        <Seam />
      </>
    );
  }

  const validEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  const submitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validEmail(email)) { setErrors({ email: "Adresse e-mail incomplète. Format attendu : nom@domaine.fr" }); emailRef.current?.focus(); return; }
    setErrors({}); setStep(2);
  };

  const submitShipping = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!showOptions) err.postal = "Code postal à cinq chiffres.";
    if (!shipping) err.shipping = "Choisissez un mode de livraison.";
    if (!addr.name.trim()) err.name = "Nom et prénom.";
    if (!addr.street.trim()) err.street = "Adresse.";
    if (!addr.city.trim()) err.city = "Ville.";
    if (!/^(\+33|0)[1-9](\s?\d{2}){4}$/.test(addr.phone.replace(/\s/g, ""))) err.phone = "Numéro de téléphone français, ex. 06 12 34 56 78.";
    setErrors(err);
    if (Object.keys(err).length) return;
    setStep(3);
  };

  const submitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const card = (form.elements.namedItem("card") as HTMLInputElement).value.replace(/\s/g, "");
    const exp = (form.elements.namedItem("exp") as HTMLInputElement).value;
    const cvc = (form.elements.namedItem("cvc") as HTMLInputElement).value;
    const err: Record<string, string> = {};
    if (!/^\d{16}$/.test(card)) err.card = "Numéro de carte à seize chiffres.";
    if (!/^(0[1-9]|1[0-2])\s?\/\s?\d{2}$/.test(exp)) err.exp = "Date au format MM / AA.";
    if (!/^\d{3,4}$/.test(cvc)) err.cvc = "Trois chiffres au dos de la carte.";
    setErrors(err);
    if (Object.keys(err).length) { cardRef.current?.focus(); return; }
    setPaying(true);
    const order = { number: orderNumber(), email, shipping: shipping ? SHIPPING[shipping].label : "", total, lines: lines.map((l) => ({ name: l.piece.name, length: l.piece.length, qty: l.qty, price: l.piece.price })), gift: addr.gift, name: addr.name };
    try { sessionStorage.setItem("pearls-order", JSON.stringify(order)); } catch {}
    setTimeout(() => { cart.clear(); router.push("/commande/confirmation"); }, 900);
  };

  return (
    <>
    <section className="section wrap" aria-labelledby="co-title">
      <h1 id="co-title" className="title" style={{ marginBottom: 40 }}>Commande</h1>
      <div className="cart">
        <div className="steps">
          {/* 1. E-mail */}
          <div className={`step ${step > 1 ? "step--done" : ""}`}>
            <div className="step__head" onClick={() => step > 1 && setStep(1)}>
              <h2 className="label">1 · E-mail</h2>
              {step > 1 && <span className="status">{email} · <span className="link">modifier</span></span>}
            </div>
            {step === 1 && (
              <form onSubmit={submitEmail} className="stack" noValidate>
                <div className="field">
                  <label htmlFor="email">Adresse e-mail</label>
                  <input ref={emailRef} id="email" name="email" type="email" inputMode="email" autoComplete="email" spellCheck={false} placeholder="nom@domaine.fr…" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={errors.email ? "true" : "false"} aria-describedby={errors.email ? "email-error" : undefined} />
                  {errors.email && <span id="email-error" className="field__error" role="alert">{errors.email}</span>}
                </div>
                <p className="status">La confirmation et le suivi partent à cette adresse.</p>
                <button className="btn btn--fill" type="submit" style={{ justifySelf: "start" }}>Continuer</button>
              </form>
            )}
          </div>

          {/* 2. Livraison */}
          <div className={`step ${step > 2 ? "step--done" : ""}`}>
            <div className="step__head" onClick={() => step > 2 && setStep(2)}>
              <h2 className="label">2 · Livraison</h2>
              {step > 2 && <span className="status">{shipping && SHIPPING[shipping].label} · {postal} · <span className="link">modifier</span></span>}
            </div>
            {step === 2 && (
              <form onSubmit={submitShipping} className="stack--lg stack" noValidate>
                <div className="grid2">
                  <div className="field">
                    <label htmlFor="postal">Code postal</label>
                    <input id="postal" name="postal" inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="75008…" value={postal} onChange={(e) => setPostal(e.target.value.replace(/\D/g, ""))} aria-invalid={errors.postal ? "true" : "false"} aria-describedby={errors.postal ? "postal-error" : undefined} />
                    {errors.postal && <span id="postal-error" className="field__error" role="alert">{errors.postal}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="country">Pays</label>
                    <input id="country" name="country" value={country} readOnly aria-describedby="country-note" />
                    <span id="country-note" className="status">Livraison en France pour l'instant. Ailleurs : écrivez-nous.</span>
                  </div>
                </div>

                {showOptions && (
                  <fieldset style={{ border: 0, padding: 0, margin: 0 }} className="stack">
                    <legend className="label muted" style={{ padding: 0, marginBottom: 8 }}>Mode de livraison</legend>
                    <div>
                      {(Object.keys(SHIPPING) as Shipping[]).map((k) => (
                        <label key={k} className="opt">
                          <span className="radio"><input type="radio" name="shipping" value={k} checked={shipping === k} onChange={() => setShipping(k)} /></span>
                          <span className="stack" style={{ gap: 2 }}><span className="body">{SHIPPING[k].label}</span><span className="status">{SHIPPING[k].detail}</span></span>
                          <span className="price body">{SHIPPING[k].cost ? price(SHIPPING[k].cost) : "Offert"}</span>
                        </label>
                      ))}
                    </div>
                    {errors.shipping && <span className="field__error" role="alert">{errors.shipping}</span>}
                  </fieldset>
                )}

                {shipping && (
                  <div className="stack--lg stack">
                    <div className="field">
                      <label htmlFor="name">Nom et prénom</label>
                      <input id="name" name="name" autoComplete="name" value={addr.name} onChange={(e) => setAddr({ ...addr, name: e.target.value })} aria-invalid={errors.name ? "true" : "false"} />
                      {errors.name && <span className="field__error" role="alert">{errors.name}</span>}
                    </div>
                    <div className="field">
                      <label htmlFor="street">Adresse</label>
                      <input id="street" name="street" autoComplete="street-address" placeholder="12 rue de la Paix…" value={addr.street} onChange={(e) => setAddr({ ...addr, street: e.target.value })} aria-invalid={errors.street ? "true" : "false"} />
                      {errors.street && <span className="field__error" role="alert">{errors.street}</span>}
                    </div>
                    <div className="grid2">
                      <div className="field">
                        <label htmlFor="city">Ville</label>
                        <input id="city" name="city" autoComplete="address-level2" value={addr.city} onChange={(e) => setAddr({ ...addr, city: e.target.value })} aria-invalid={errors.city ? "true" : "false"} />
                        {errors.city && <span className="field__error" role="alert">{errors.city}</span>}
                      </div>
                      <div className="field">
                        <label htmlFor="phone">Téléphone</label>
                        <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="06 12 34 56 78…" value={addr.phone} onChange={(e) => setAddr({ ...addr, phone: e.target.value })} aria-invalid={errors.phone ? "true" : "false"} aria-describedby="phone-note" />
                        <span id="phone-note" className="status">Pour le transporteur, à la livraison.</span>
                        {errors.phone && <span className="field__error" role="alert">{errors.phone}</span>}
                      </div>
                    </div>
                    <details className="acc">
                      <summary className="label">Message cadeau</summary>
                      <div className="acc__body">
                        <div className="field">
                          <label htmlFor="gift" className="sr-only">Message cadeau</label>
                          <textarea id="gift" name="gift" maxLength={240} placeholder="Quelques mots, écrits à la main sur une carte…" value={addr.gift} onChange={(e) => setAddr({ ...addr, gift: e.target.value })} />
                          <span className="status">Le prix n'apparaît pas dans l'écrin.</span>
                        </div>
                      </div>
                    </details>
                    <button className="btn btn--fill" type="submit" style={{ justifySelf: "start" }}>Continuer vers le paiement</button>
                  </div>
                )}
              </form>
            )}
          </div>

          {/* 3. Paiement */}
          <div className="step">
            <div className="step__head"><h2 className="label">3 · Paiement</h2></div>
            {step === 3 && (
              <form onSubmit={submitPayment} className="stack--lg stack" noValidate>
                <div className="field">
                  <label htmlFor="card">Numéro de carte</label>
                  <input ref={cardRef} id="card" name="card" inputMode="numeric" autoComplete="cc-number" placeholder="4242 4242 4242 4242…" aria-invalid={errors.card ? "true" : "false"} aria-describedby={errors.card ? "card-error" : undefined} />
                  {errors.card && <span id="card-error" className="field__error" role="alert">{errors.card}</span>}
                </div>
                <div className="grid2">
                  <div className="field">
                    <label htmlFor="exp">Expiration</label>
                    <input id="exp" name="exp" inputMode="numeric" autoComplete="cc-exp" placeholder="MM / AA…" aria-invalid={errors.exp ? "true" : "false"} />
                    {errors.exp && <span className="field__error" role="alert">{errors.exp}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="cvc">Cryptogramme</label>
                    <input id="cvc" name="cvc" inputMode="numeric" autoComplete="cc-csc" placeholder="123…" aria-invalid={errors.cvc ? "true" : "false"} />
                    {errors.cvc && <span className="field__error" role="alert">{errors.cvc}</span>}
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="ccname">Nom sur la carte</label>
                  <input id="ccname" name="ccname" autoComplete="cc-name" defaultValue={addr.name} />
                </div>
                <p className="status">Paiement chiffré. Adresse de facturation identique à l'adresse de livraison.</p>
                <button className="btn btn--fill" type="submit" disabled={paying} style={{ justifySelf: "start" }}>{paying ? "Paiement en cours…" : `Payer ${price(total)}`}</button>
              </form>
            )}
          </div>
        </div>

        <aside className="summary" aria-label="Récapitulatif de la commande">
          <ul className="stack" aria-label="Pièces">
            {lines.map((l) => (
              <li key={l.slug} className="line-item" style={{ gridTemplateColumns: "64px 1fr", padding: "0 0 14px" }}>
                <img src={l.piece.images.still768} width={64} height={85} alt="" style={{ width: 64 }} />
                <div className="tile__row" style={{ alignItems: "start" }}>
                  <span className="stack" style={{ gap: 2 }}><span className="display" style={{ fontSize: 22, lineHeight: 1 }}>{l.piece.name}</span><span className="status">{l.piece.length} · {l.qty} pièce{l.qty > 1 ? "s" : ""}</span></span>
                  <span className="price body">{price(l.piece.price * l.qty)}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="summary__row"><span className="body">Sous-total</span><span className="price">{price(cart.total)}</span></div>
          <div className="summary__row"><span className="body">Livraison</span><span className="body">{shipping ? (shippingCost ? price(shippingCost) : "Offerte") : "—"}</span></div>
          <div className="summary__row summary__row--total"><span className="display">Total</span><span className="price">{price(total)}</span></div>
          <p className="status">Retours acceptés 30 jours. Ré-enfilage offert la première année.</p>
        </aside>
      </div>
    </section>
    <Seam />
    </>
  );
}
