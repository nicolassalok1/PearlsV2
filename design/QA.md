# Pearls V3 — QA visuelle (refero-design, visual-workflow.md)

```
Source truth : design/VERROU.md (verrou approuvé) + resille/PROMPT.md (DNA v2)
Evidence     : site/qa/shots/*.jpg (rendu de production, Playwright), site/qa/RAPPORT.md (243 contrôles)
Viewports    : 1440 × 900 · 768 × 1024 · 390 × 844 ; reduced-motion ; flux d'achat complet
Final result : passed — 0 P0/P1/P2 ouvert
```

## Rendu comparé au verrou

| Trait verrouillé | Rendu | Preuve |
|---|---|---|
| La photo est la page (hero 100 svh, bord à bord) | hero-net en boucle (poster par viewport), masthead bas gauche | `home-1440.jpg`, `home-390.jpg` |
| Chrome invisible (sans 12–14 px, capitales espacées, wordmark centré) | nav texte seul ; encre sur le haut du hero, sable ailleurs | `home-1440-top.png` (contraste nav mesuré) |
| Radius 0 / 0 ombre / 0 dégradé / 0 accent | lint CSS : 0 occurrence | `qa/lint-css.mjs` |
| Masthead ≥ 8× le corps | 168 / 15 = 11,2× à 1440 · 96 / 15 = 6,4× à 768 · 88 / 15 = 5,9× à 390 | RAPPORT « ratio-display » |
| Fiche 50/50, colonne collante, radios, barre sombre, « + » | conforme | `fiche-1440.jpg`, `fiche-390.jpg` |
| Mini-panier volet droit, panier 2 colonnes, commande 3 étapes | conforme, flux joué de bout en bout | `flux-1…4-*.jpg` |
| Tuiles 2 × 2, still ≥ 600 px à 1440 | 664 px de large à 1440 | `collection-1440.jpg` |
| Fil = séparateur ≤ 14 % du viewport, une tresse par page | 13,5 vh, letterbox sur sable, tresse à l'arrivée ; couture F5 ailleurs | RAPPORT « fil-* », « tresse-unique » |
| Texte sur photo lisible | masthead moyen ≥ 3:1 · légende ≥ 4,5:1 moyen et ≥ 3:1 p75 (1440/768) ; légende sous la photo à 390 | RAPPORT « contraste-* » |
| DNA look (palette, contraste, void, pôles purs, axe ambre) | check.py v2 vert sur les 18 premiers écrans | RAPPORT « checkpy:* » |

## Dérives trouvées pendant la boucle, corrigées

| Sév. | Constat | Correction |
|---|---|---|
| P1 | Wordmark de la nav illisible sur les perles du haut du hero | wordmark masqué tant que le masthead est visible (Cori Corinne : C+C petit / nom géant) |
| P1 | Nav 390 : « Matières » chevauchait le wordmark | grille auto / 1fr / auto, 11 px, wordmark centré dans sa cellule |
| P1 | Légende 15 px sur les festons de hero-net-m (p90 < 3:1) | à ≤ 600 px la légende et le lien passent sous la photo |
| P1 | Bande du fil à 18,9 % du viewport (promesse ≤ 14 %) | hauteur 13,5 vh ; dessin letterbox (collier jamais rogné) |
| P1 | Trait d'union de « Ras-du-cou » invisible (hairline Bodoni à opsz 40) | U+2011 |
| P1 | Commande sans tresse | couture F5 ajoutée |
| P2 | Canvas du fil noir avant le premier dessin | canvas masqué jusqu'au premier dessin, repli F5 dessous |
| P2 | Apparitions dépendantes de JS (contenu invisible sans hydratation) | classe `js` posée avant le rendu ; sans JS tout est visible |
| P2 | Prix « 1240€ » (espaces fines U+202F invisibles à 12 px) | U+00A0 |
| P2 | Test de contraste jugeant le sable vide (58–102) | check.py mesure les pixels photographiques ; chrome = contraste par token |
| P2 | Premier écran Matières à 768 : photo haute-clé rognée (145) | spreads en deux colonnes dès 700 px, image entière visible |
| P2 | Mesure de teinte polluée par l'anticrénelage sous-pixel | Chromium `--disable-lcd-text` dans la QA |
| P3 | Barre d'achat mobile doublant le bouton principal | s'efface quand le bouton principal est visible |
| P3 | Focus non rendu au déclencheur à la fermeture du volet | rendu |

## Ce qui reste hors périmètre V3-preview

Paiement réel (Stripe), comptes clients, stock, e-mails transactionnels, mentions légales complètes, EN.
