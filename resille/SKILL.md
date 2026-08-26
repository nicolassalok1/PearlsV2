---
name: resille
description: "Résille — the Pearls V2 identity: a net of pearls as sole garment, amber skin as ground, strand diamonds above, festoon swags below, one braid. Use for every visual output of the Pearls V2 site — hero frames, product frames, chrome UI, generated stills — and whenever the user says « Résille », « the Pearls identity », or asks for anything that must sit in the same set as the reference. Visual authority of the site-conductor pipeline: palette, coverage, type ratios, bans, motion durations and easing all come from here."
---

# Résille

A net of pearls as sole garment: amber skin as ground, strand diamonds above, festoon
swags below, one braid. 90s couture body jewellery. Reads at desk. Adjectives that
decide close calls: sensual, dense, warm, ordered, tactile.

## The one break in the system

Strands only ever cross — except once: two strands twist into a braid, low in the
frame. One braid per page, at a seam, a divider, or the scroll-object's turn — then
they part.

The discipline of the net is what makes the single entwining sensual; everywhere else
the strands touch without holding.

It appears **exactly once** per piece. Twice and it stops being a break and becomes a
pattern; zero times and the work comes out fine, and forgettable.

## Use this when

- Any visual output for Pearls V2: site frames, tokens, generated imagery, decks.
- Something needs to sit beside earlier output as part of a set.

Do not use it for: work that belongs to a different identity. The average of two good
designs is a bad design — if the brief genuinely wants another look, make or find
another skill rather than bending this one.

## What to get from the user before you build

- **Chapter copy** — one voice per chapter, French, sentence case, 12-word median,
  zero superlatives; at most 6 words adjacent to a hero photograph, never on it.
- **Product slots** — name + material + price per piece, 9 words or fewer
  (`satin-still` budget). Prices in lining tabular numerals.
- **Trust content** — materials, returns, payment; plain declarative French for
  `chrome` frames, under 65 characters per line.
- **Imagery subjects** — which pieces/body regions per chapter; faces are never
  requested and never rendered.

Ask for missing slots; do not invent them.

## Pick an archetype

Named layouts are what make output #8 sit beside output #1 as a set.

| Archetype | Use it for | Holds |
| --- | --- | --- |
| `net` | chapter hero — desire | zero words on the photograph |
| `festoon` | transition — rhythm | zero words on the photograph |
| `satin-still` | product frame | name + material + price, 9 words or fewer |
| `chrome` | trust text frame | under 65 characters per line, 3 sizes |

## Build it

1. **Load the payload.** Read `PROMPT.md` and attach `reference/resille.png` with it —
   at the END of the prompt, immediately before generation, never buried mid-context.
2. **Render.**
   - *Site (Stage 4):* Next.js; a single token source generated from `dna.json`
     (CSS variables); components consume tokens only — no visual literals. Fonts:
     PP Neue Montreal 350 (licensed), fallback Neue Haas Grotesk / Arial.
   - *Stills:* image generation with composition and object scale in the FIRST
     sentence; square-leaning frames near 1:1; no identifiable face in any reference
     or output; moodboard photos are style references only, never shipped.
   - *Screens for checking:* screenshot the rendered site (not mockups), one frame
     per chapter stop.
3. **Check.** `python tools/check.py <output.png> --dna dna.json --reference
   reference/resille.png` — runs the automatable tests, prints the rest as a
   checklist. One still must pass before any video is generated.

`dna.json` holds every measured value: full palette with coverage, type scale,
spacing, surface, motion durations/easing, voice, UI derivation notes, and the
reconstruction log (2 passes, 6 gaps folded back). Consult it when you need a number.
**Never paste it into a prompt** — that is what `PROMPT.md` is compiled for.

## Self-check before returning

- 78%+ of pixels in the declared palette.
- Luminance range (p95−p05) at least 150 of 255.
- Burnt void under 10% of the frame.
- Photo frames: nacre holds 20-30% of the frame.
- At most 3 distinct type sizes per frame.
- No character overlaps photography at any scroll stop (0/25/50/75/100%).
- Exactly one braid per page.
- Hero frames: net openings grow top to bottom.

Build rules that ride along (from `ui_derivation`): display 1.6-1.8× body; pure #fff
and #000 each under 1% in UI.

Before returning any output, run every test above. Name each test and its result. If
any fails, repair the output and run them again. Never return output with a failing
test and a note explaining it away.
