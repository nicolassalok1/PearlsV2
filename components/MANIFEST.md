# Pearls V2 — Manifeste composants (Stage 3 · 21st.dev)

Règle du stage : structure + comportement importés, tout token visuel strippé à l'arrivée.
Test d'échec : si un styling par défaut ci-dessous survit au build, le stage a échoué.
Les composants strippés sont réimplémentés dans `site/components/ui/` en CSS tokens
(`var(--*)` uniquement — aucun literal visuel dans le code composant).

## Importés depuis 21st.dev

| Composant | Source (21st.dev) | Comportement importé (gardé) | Strippé (remplacé par tokens DNA) |
|-----------|-------------------|------------------------------|-----------------------------------|
| Accordéon PDP | `@cnippet.dev/cnippet-collapsible` (demo id 19706, Base UI Collapsible) | Root/Trigger/Panel, contrôlé/incontrôlé (`open`/`defaultOpen`), animation de hauteur via `--collapsible-panel-height`, hooks d'état `data-panel-open`, a11y Base UI | `duration-200` Tailwind → `var(--motion-control)` + easing DNA ; chevron lucide → glyphe hairline ; toutes classes utilitaires ; icônes fill |
| Tiroir panier | `@ddoemonn/drawer` (demo id 23558, hook `useDrawer` headless) | Scrim cliquable, scroll-lock avec compensation de gouttière, focus-trap complet (Tab/Shift-Tab), `inert` sur le fond, Escape, retour de focus, drag-to-dismiss, `useReducedMotion` → durée 0 | **Le spring `{stiffness:150,damping:27}` → interdit (ban DNA « zéro spring ») : remplacé par tween `var(--motion-reveal)` easing DNA** ; `rounded-[14px]` → 0 ; `shadow-[0_28px_56px…]` → aucune ombre (profondeur par ton de surface) ; palette stone/bleu focus → encre/hairline tokens ; le voile `bg-stone-900/25` → sienna en opacité |
| Galerie PDP | `@uilayout.contact/vertical-thumbnail-slider` (demo id 19094, Embla axe Y) | Carousel core Embla (contexte, `select`/`reInit`, clavier ←/→), rail de vignettes vertical synchronisé (clic → `scrollTo`, vignette active suivie) | `rounded-lg` sur images → **jamais de radius sur photographie** ; `border-black` vignette active → hairline sienna ; boutons flèches shadcn → retirés (rail + clavier suffisent) ; images Unsplash de démo → imagerie Pearls |

Dépendances npm retenues : `@base-ui-components/react`, `motion`, `embla-carousel-react` —
headless, aucun style imposé. Les `registryDependencies` shadcn livrées avec la galerie
(button, card `shadow-sm`, select, switch, checkbox, input, label) sont **refusées en bloc** :
remplacées par le squelette chrome re-tokenisé.

## Custom — sans source 21st (assumé au ledger)

| Composant | Autorité | Note |
|-----------|----------|------|
| Fil (objet-fil SVG scrubbed, 6 états) | DNA (Strand-as-line, weird move) + MOTION.md | Trop spécifique pour un import ; dots tangents, morph par échantillonnage, scrub natif |
| Rail de chapitres (6 perles) | Ledger A4 (ORYZO × DNA Bead scales) | Mini-rang vertical fixe, perle active à l'échelle supérieure |
| Carte `satin-still` | DNA archétype | Photo pleine largeur sans radius, nom + matière + prix |
| Header / pilules / champs | Squelette chrome UI (re-tokenisé Stage 4) | Pilules radius plein, hairlines, zéro ombre |
| Formulaires checkout + stepper quantité | Flows C5-C7 (natifs) | HTML natif + validation inline ; pas d'import justifié |

## Notes de migration

- `--radius-pill` est la SEULE valeur de radius du système (contrôles interactifs) ; héritée
  du squelette chrome, pas d'ORYZO ni des imports.
- Typo : `PP Neue Montreal` (licence à fournir) → stack de rendu
  `"PP Neue Montreal","Neue Haas Grotesk","Helvetica Neue","InterVariable",Arial` à graisse 350 ;
  InterVariable est un **substitut de rendu temporaire documenté**, à retirer à la pose de la licence.
