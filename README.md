# NEON GRIND

A one-page concept site for a fictitious late-night specialty coffee bar on Great Eastern Street,
Shoreditch, London. Built as a portfolio piece: a real café that happens to look like the future,
photographed rather than rendered.

**This is a design proposal, not a trading business.** No reviews, awards, press or ratings are
claimed. Every fact a real shop would supply — address, hours, prices, seat count, history — is
marked `data-assumed` in the markup and listed in `content.md`.

## What is here

- `index.html` — the page, hand-written, no framework, no build step.
- `assets/css/tokens.css` — palette, type scale, spacing, motion and the one ambient effect.
- `assets/css/site.css` — layout and components.
- `assets/js/content.js` — brand constants and menu data (`window.NEON_GRIND`), plus small hooks.
- `assets/js/scroll.js` — pinned photo chapters and the word-highlight statement.
- `assets/img` — eight Unsplash stand-in photographs, each under 300 KB.
- `CREDITS.md` — every photograph, source and licence.
- `DESIGN.md` — the direction, tokens, contrast measurements and the documented deviation.
- `content.md` — the copy deck, assumed facts and brand-swap map.
- `BRIEF.md` — the build contract this page was made against.
- `.taste-skill/waivers.json` — the single deviation from the `place` page rules, with its reason.

## Run it

```bash
node tests/serve.mjs
# http://127.0.0.1:8090
```

Any static server works. The page also opens from `file://`: no modules, no fetch, no build.

## Swapping in a real business

The brand name and address live in three deliberate places: the `BRAND`/`address` constants at the
top of `assets/js/content.js`, the `.wordmark` and `[data-brand]` blocks in `index.html`, and the
JSON-LD `name`/`address`. `content.md` lists the exact lines.

## Motion and accessibility

- `prefers-reduced-motion: reduce`: the ambient effect is off, the pinned chapters become stacked
  sections, the statement is fully lit, transitions are removed.
- JavaScript off: every section, the full menu and the contact details remain visible.
- Keyboard: skip link first, 2px amber `:focus-visible` ring, 44px targets.

Photographs: Unsplash Licence. See `CREDITS.md`.
