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
