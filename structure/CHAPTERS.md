# Pearls V2 — Séquence du récit au scroll (Stage 2)

Six chapitres plein viewport (ledger A1), un objet-fil (A2-A3), rail de 6 perles à droite (A4).
Archétypes DNA : `net` · `festoon` · `satin-still` · `chrome` (resille/dna.json). Zéro texte sur photo, partout (A6).
Densité et lumière suivent la loi Net-to-festoon à l'échelle de la page : serré et lumineux en tête,
ouvert et sombre vers la fin (A3).

| Ch. | Nom | Archétype | Objet-fil (état) | Contenu (budget) | Rôle |
|-----|-----|-----------|------------------|------------------|------|
| 1 | Le fil | `net` | **Croisement** — le X du filet, maille serrée | 0 mot sur photo ; wordmark + 1 phrase sur bandeau `chrome` (≤6 mots) | Désir immédiat — la référence incarnée |
| 2 | La matière | `net` (variante macro — détail secondaire autorisé : tuiles 212846/213846) | **Ligne** — un seul rang tendu traverse le viewport | 1 phrase (≤12 mots) + 3 labels matière (lustre · calibre · origine) | Confiance par la matière, sans discours |
| 3 | Les pièces | `satin-still` ×4, grille verticale 2 colonnes (C3, D4) | **Feston** — le rang se détend en une courbe | nom + matière + prix, ≤9 mots par pièce | Le commerce entre dans le récit |
| 4 | Le porté | `festoon` | **Festons** — rangées parallèles, registre blush | 1 phrase (≤12 mots) | Projection — le bijou sur soi |
| 5 | La confiance | `chrome` (3 blocs : matières & entretien / retours 30 jours / paiement sécurisé) (C8) | **Tresse** — LE weird move, unique occurrence de la page (D3) | 3 blocs ≤65 caractères/ligne, hairlines | Lever les objections au moment du lien |
| 6 | La boutique | `chrome` + porte vers catalogue | **Dénoué** — la ligne sort du cadre vers la droite | 1 CTA pilule + newsletter 1 ligne (C9) | Sortie du récit vers l'achat |

Footer minimal hors récit après le chapitre 6 (D2) : mentions, CGV, contact — archétype `chrome`, une rangée.

## Routes commerce (hors récit, ledger C)

- **/collections** — catalogue : grille 2 colonnes `satin-still`, interstitiel éditorial typographique
  toutes les 4 rangées (C3) ; filtres en pilules discrètes (squelette chrome UI).
- **/piece/[slug]** — PDP : 3 colonnes (rail vignettes / image / panneau achat) (C1) ;
  accordéons Matière & perles · Dimensions · Livraison & retours · Paiement sécurisé (C2) ;
  après le bloc achat, récit éditorial de la pièce en frames `net`/`festoon` ; recommandations en `satin-still`.
- **Panier** — drawer latéral (C4), l'arrière-plan reste visible ; le drawer porte le récapitulatif
  et la première réassurance (retours / paiement).
- **/checkout** — 5 pas : adresse → livraison → paiement → review → confirmation numérotée (C5) ;
  erreurs inline, on reste sur page (C6) ; code promo replié dans le récapitulatif (C7).
  Archétype `chrome` de bout en bout — le checkout est la partie la plus silencieuse du site.

## Le rail (A4)

Six perles empilées, bord droit, position fixe, visible dès le chapitre 1, masqué sur les routes commerce.
Perle active : échelle supérieure de la famille Bead scales ; les autres à l'échelle minimale.
Clic = défilement natif animé vers le chapitre (scroll programmatique, pas de téléportation).

## La voix (A6)

Une phrase conversationnelle par chapitre, française, déclarative, ≤12 mots, nom + matière,
jamais d'impératif, zéro superlatif (DNA voice). Tout le reste : labels. Exemples de gabarit
(à écrire au Stage 4 avec le contenu réel) : « La nacre tient chaud à la peau. » — jamais
« Découvrez nos perles d'exception ».

## Amendement du 2026-08-26 (ledger §E) — sujet, bande du fil, vidéo

Sujet de toute image : **colliers de perles classiques** (E0). Le filet du chapitre 1 est fait de sautoirs
portés croisés sur un dos nu ; le porté du chapitre 4, de rangs superposés en festons ; l'objet-fil est la
Princesse 45 cm (E1). Le tableau des chapitres ci-dessus reste valable ; cette table le complète.

| Ch. | Bande du fil (E2) — calque fixe, bande réservée à hauteur constante | État du fil au repos (50 % du chapitre) | Vidéo (E3) | Actifs (`REWORK-HIGGSFIELD.md` §4) |
|-----|----------------------------------------------------------------------|------------------------------------------|------------|-------------------------------------|
| 1 | entre la photo (au-dessus) et la voix (au-dessous) | F1 croisement | boucle VH1, poster H1 ; mobile = H1m | H1, H1p, H1m, VH1 |
| 2 | idem | F2 ligne | still | M2 (validé), M2p |
| 3 | entre la voix de tête et la grille `satin-still` | F3 feston | — | S1–S4 |
| 4 | entre la photo et la voix | F4 festons | boucle VP4, poster P4 ; mobile = P4m | P4, P4p, P4m, VP4 |
| 5 | entre les blocs de confiance (2 au-dessus, 2 au-dessous) | F5 tresse — le weird move, unique (D3) | — | F5 |
| 6 | entre le CTA et la newsletter | F6 dénoué — sort du cadre à droite | — | F6 |

Transitions F(k)→F(k+1) : scrubbées sur le franchissement (75 % du chapitre k → 25 % du chapitre k+1),
détail dans `MOTION.md` §1bis. Les routes commerce n'ont pas de fil (inchangé).

### Routes commerce — évolution (E4, E6)

- **Pièces** : Ras-du-cou 40 cm · Princesse 45 cm · Double rang 42/45 cm · Opéra 80 cm (E6) —
  remplacent Rang / Baroque / La Tresse / Feston dans `site/lib/pieces.ts` au Build 4'.
- **/piece/[slug]** : le rail de vignettes porte les 3 vues de la pièce (E4) — satin-still S-n, porté Q-n-a, macro Q-n-b.
- **/collections** : grille des 4 pièces ; interstitiel typographique inchangé (C3).
