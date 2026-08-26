---
name: resille
description: "Résille v2 — the Pearls identity, look only: a net of pearls as sole garment, amber skin as ground, strand diamonds above, festoon swags below, one braid. Governs palette and coverage, light, matter, typography and its ratios, visual bans and the weird move for every visual output of the Pearls site — chrome, generated stills, video frames. It never governs layout: structure, hierarchy, density, motion timing, composition and copy belong to refero-design. Use whenever the user says « Résille », « the Pearls identity », or asks for anything that must sit in the same set as the reference."
---

# Résille (v2 — 2026-08-26)

A net of pearls as sole garment: amber skin as ground, strand diamonds above, festoon
swags below, one braid. 90s couture body jewellery. Reads at desk. Adjectives that
decide close calls: sensual, dense, warm, ordered, tactile.

**Division of roles (V3, non-negotiable).** This skill says what the site *looks like*.
`refero-design` says how the site is *built*: pages, sections, hierarchy, density,
grid, motion timing, composition, copy. None of the tests below is a layout rule. If a
rule here seems to say where a text may sit, how many sizes a frame may have, or how
tall a band must be — it is a leftover from v1 and it is wrong.

## The one break in the system

Strands only ever cross — except once: two strands twist into a braid (state F5 of the
scroll object). One braid per page, as a seam: a divider, the scroll-object's turn —
then they part. Twice and it stops being a break and becomes a pattern; zero times and
the work comes out fine, and forgettable.

## Use this when

- Any visual output for Pearls: site chrome, tokens, generated imagery, video frames.
- Something needs to sit beside earlier output as part of a set.

Do not use it for work that belongs to a different identity. The average of two good
designs is a bad design.

## What the DNA fixes

- **Palette and coverage** — amber skin 27 %, sienna shade 35 %, sunlit glow 4 %, nacre
  pale 12 %, blush rose 14 %, burnt void 5 %, silk ivory 3 % (measured on the tile).
  Chrome derived from it: sand `#f2e7dd` ground, espresso `#2b1408` ink, sienna at 25 %
  for hairlines, espresso fill for the single primary action. No accent exists.
- **Light** — one key, upper right; the light dies downward; whites always blushed.
- **Matter** — nacre matte-silk with one specular per bead, skin grain under 5 %,
  crushed ivory silk under product stills; no metal, ever; no face, ever.
- **Type** — Bodoni Moda 400 (display: wordmark, the name of a piece, one title per
  page) and Hanken Grotesk 400/500 (everything else). Masthead ≈ 10× body at desktop
  (floor 8×; 5× on phones). Capitals only for labels ≤ 12 px, tracked. Never bold as
  emphasis, never a decorative one-word serif swap.
- **Bans** — never pure #fff or #000 in UI; no hue off the amber axis; no metallics; no
  UI shadow, glow, gradient or radius; never capitals above 12 px or superlatives;
  never scatter beads; never a second braid; never a face.
- **Voice** — sensual, precise, silent; French; nouns + materials; ≤ 12 words; the
  banned words: luxe, exclusif, premium, unique, exceptionnel, intemporel, élégant,
  raffiné.

## Build it

1. **Load the payload.** Read `PROMPT.md` and attach `reference/resille.png` with it —
   at the END of the prompt, immediately before generation, never buried mid-context.
2. **Render.**
   - *Site:* tokens come from `dna.json` (`site/app/tokens.css` is generated from it);
     components consume tokens only. Layout comes from `design/VERROU.md` (refero lock).
   - *Stills:* image generation with composition and object scale in the FIRST
     sentence; archetypes `net`, `festoon`, `satin-still`, `macro` are photographic
     archetypes; no identifiable face in any reference or output; moodboard photos are
     style references only, never shipped; `kling3_0` with `sound: "off"`.
3. **Check.** `python tools/check.py <output.png> --dna dna.json --reference
   reference/resille.png` — runs the automatable tests (in-palette, contrast, void,
   pure poles, amber axis), prints the rest as a checklist. The DOM/CSS tests
   (display ratio, one braid, no chrome effects) run in `site/qa/qa.mjs` on the rendered
   site. One still must pass before any video is generated.

`dna.json` holds every measured value and the amendment log (v1 → v2). **Never paste it
into a prompt** — that is what `PROMPT.md` is compiled for.

## Self-check before returning

- 78 %+ of pixels in the declared palette.
- Luminance range (p95 − p05) at least 150 of 255.
- Burnt void under 10 % of the frame.
- Pure #fff and #000 each under 1 % of UI pixels.
- Off-axis hue under 1 % of pixels (24° ± 18°).
- Photo frames: nacre holds 20–30 % of the frame.
- Hero display at least 8× body (5× on phones).
- Exactly one braid per page.
- Zero box-shadow, gradient or radius in the CSS.
- Generated hero photo: net openings grow downward; no metal in any image.

Before returning any output, run every test above. Name each test and its result. If
any fails, repair the output and run them again. Never return output with a failing
test and a note explaining it away.
