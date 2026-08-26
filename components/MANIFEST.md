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
| Séquence du fil (Build 4', E1) | `@joyco/image-sequence` (demo id 20024, `CanvasSequence` + `useSequence`) | Ordre de chargement **binaire** des frames (première, dernière, milieu, quarts…) par lots de 4 ; repli sur la frame chargée la plus proche tant que la frame exacte n'est pas décodée ; canvas dimensionné au DPR ; peinture en « cover » | Lecture temporelle (`frameDuration`, `isPlaying`, boucle, `resetOnPlay`) → **remplacée par le scrub sur la position native** (A2, A7 : aucune durée propre) ; `cn` / Tailwind (`rounded-lg`, `size-full`) → rien ; taille → la bande CSS (`--fil-h`, `--fil-zoom`) ; état React par frame → refs + boucle rAF (zéro re-render) |

Dépendances npm retenues : `@base-ui-components/react`, `motion`, `embla-carousel-react` —
headless, aucun style imposé. Les `registryDependencies` shadcn livrées avec la galerie
(button, card `shadow-sm`, select, switch, checkbox, input, label) sont **refusées en bloc** :
remplacées par le squelette chrome re-tokenisé.

## Custom — sans source 21st (assumé au ledger)

| Composant | Autorité | Note |
|-----------|----------|------|
| Fil (objet-fil SVG scrubbed, 6 états) — **déprécié 26/08 (E1)** | DNA (Strand-as-line, weird move) + MOTION.md §1 (déprécié) | `Fil.tsx` / `FilStatique.tsx` conservés en alias, plus importés ; retrait en V3 |
| `FilBande` (bande du fil, canvas — Build 4') | E1-E2 + MOTION.md §1bis ; comportement importé ci-dessus | Dessine l'état au repos ou la frame de transition (156 webp, `site/public/fil/`) ; API impérative `dessiner(position)` / `precharger(transition)` |
| `Recit` (scène sticky + six pistes — Build 4') | A2, A7 (ORYZO : objet persistant, scrub natif) ; CHAPTERS.md « Build 4' » | Six cadres à fondus séquentiels, position du fil dérivée de `scrollY` (`lib/fil.ts`), chapitre actif → rail et boucles ; reduced-motion = non monté |
| `ChapitreCadre` (haut / bande / bas — Build 4') | E2 (bande réservée à hauteur constante) | Grille 3 rangées `--haut-h` / `--fil-h` / `--bas-h` ; la rangée bande est vide (le canvas est dans la scène) |
| `PhotoChapitre` (`<picture>` + boucle — Build 4') | E3, E5 | Sources `-m` (≤ 30 rem) / `-p` (≤ 48 rem) / 1440-2560 w, posées seulement à ≤ 1 chapitre (`charger`, E8) ; desktop + vidéo → `<video muted playsinline loop poster>` (webm VP9 puis mp4), lecture / pause pilotées par `Recit` ; `img.decode()` anticipé ; reduced-motion → `<picture>` seul |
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
