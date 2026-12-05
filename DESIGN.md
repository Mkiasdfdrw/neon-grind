# NEON GRIND — direction

**Concept site.** Fictitious late-night coffee bar, Great Eastern Street, Shoreditch, London. Not a trading business.

## The direction

One warm room. A single amber sign is the only light source on the page; everything else is near-black, bone text and brass hairlines. Photographs are the colour that matters — they arrive at full strength, sit on black, and are never captioned. Type is Space Grotesk, tight and slightly compressed at display size, with JetBrains Mono reserved for labels, prices and hours, so the page reads like signage rather than a brochure.

Critique in one line: **Blade Runner 2049, not synthwave** — amber signage, fog, silhouette, a lot of black.

The page is quiet on purpose. No card grid, no glass, no gradient text, no decorative second accent. The only movement is the ambient edge drift and the hero entrance.

## Palette

Contrast ratios are measured against `--ground` (`#0d0b09`) and carried over from the build contract unchanged.

| Token | Hex | Contrast on ground | Role |
|---|---|---|---|
| `--ground` | `#0d0b09` | — | page background |
| `--ground-lift` | `#14110d` | 1.04:1 (tint, not text) | raised band (visit, menu) |
| `--surface` | `#191510` | 1.08:1 (tint, not text) | cards, sticky rail, small panels |
| `--ink` | `#ece4d6` | **15.56:1** | headings, hero lede |
| `--ink-soft` | `#c9bfae` | **10.80:1** | body copy |
| `--ink-muted` | `#a89d8b` | **7.35:1** | secondary body, intro lines |
| `--ink-faint` | `#918675` | **5.49:1** | smallest text, still passes 4.5 |
| `--amber` | `#f2a33c` | **9.43:1** | accent one: links, hover, focus ring |
| `--amber-deep` | `#b9721f` | **5.14:1** | pressed / hover fill |
| `--cyan` | `#7fd4d9` | **11.53:1** | accent two — **one element only** |
| `--brass` | `#a8854f` | **5.74:1** | hairlines, the brass token detail |
| `--line` | `#2a2520` | 1.29:1 (decorative) | rules, dividers |
| `--line-strong` | `#3a332b` | 1.58:1 (decorative) | emphasised rules |

`--line` and `--line-strong` are separators, not interface boundaries — nothing interactive relies on them to be found. Every control edge and focus ring uses `--brass` (5.74:1) or `--amber` (9.43:1), so no component outline depends on a 1.3:1 hairline.

**Amber dominates.** Cyan appears on exactly one element: the kiosk step marker in `#order` (the numbered disc on step 1). It is not a link colour, not a hover state, not a gradient stop, and it must not be added anywhere else — a second cyan element turns this palette into the synthwave look the direction is arguing against.

Every colour on the page resolves through these tokens. No colour literal exists outside `tokens.css`, and inside it the only mixed colours are the two ambient gradients, built with `color-mix()` from `--amber` and `--amber-deep`.

## Type scale

Two families, three weights total. Space Grotesk 400 and 500; JetBrains Mono 400. Mono never goes below 12px (`--step--1` at its floor is 13px) and never sets a paragraph.

| Token | Clamp | Range | Use |
|---|---|---|---|
| `--step--1` | `.8125 → .875rem` | 13–14px | mono labels, prices, kickers |
| `--step-0` | `1 → 1.0625rem` | 16–17px | body, menu descriptions |
| `--step-1` | `1.125 → 1.25rem` | 18–20px | lede, chapter captions |
| `--step-2` | `1.375 → 1.75rem` | 22–28px | h3, address line two |
| `--step-3` | `1.75 → 2.5rem` | 28–40px | h2, section headings |
| `--step-4` | `2.25 → 4rem` | 36–64px | large h2, `#find` address line one |
| `--step-5` | `3 → 6.75rem` | 48–108px | h1 only |

Headings: `line-height: 1.04`, `letter-spacing: -.03em`. Body: `line-height: 1.62`, measure capped at `--measure` (66ch). The `#find` address is the page's one type moment — it takes `--step-4`/`--step-5` and the tightest tracking on the page.

## Spacing rhythm

A 4px base: `.25 / .5 / .75 / 1 / 1.5 / 2 / 3 / 4 / 6rem` (`--space-1` … `--space-9`). Nothing uses an off-scale number.

- Section padding: `--pad-section` = `clamp(4rem, 9vw, 8rem)` top and bottom.
- Content width: `--wrap` = `min(76rem, 100% - 2 * clamp(1.25rem, 5vw, 4rem))`, so the gutter grows with the viewport instead of staying at a fixed 24px.
- Inside a section: `--space-6` between heading and body, `--space-4` between rows, `--space-2` inside a mono label.
- Radius is `--radius: 2px` everywhere. There are no pills and no 12px cards — a room full of printed signage has square corners.

## Motion

| Token | Value | Where |
|---|---|---|
| `--ease` | `cubic-bezier(.2,.8,.2,1)` | everything |
| `--dur-1` | 150ms | colour on hover |
| `--dur-2` | 220ms | buttons, links, small transforms |
| `--dur-3` | 420ms | chapter panel change |
| `--dur-enter` | 760ms | hero entrance only |
| `--dur-vignette` | 26s | ambient drift |

Only `transform`, `opacity`, `color`, `background-color` and `border-color` are transitioned. Never `all`. One entrance on the page — the hero — and nothing else fades in on scroll.

## The ambient effect (the single deviation)

`.ambient` — a fixed, full-viewport layer, `pointer-events: none`, built from two stacked radial gradients in warm amber over transparency:

- `--amber-deep` at 6%, 85×65% ellipse centred just above the top edge.
- `--amber` at 4%, 105×80% ellipse centred just below the bottom edge.
- Total visible intensity is under 8% of the frame — a warm edge, not a wash.
- The layer is oversized by 10% on all four edges (`inset: -10%`), so `scale(.85)` still covers the viewport and no seam can appear at any point in the cycle.
- `vignette-drift`: `transform: scale(.85) → scale(1)` and `opacity: .85 → 1`, `26s`, `ease-in-out`, `infinite alternate`.
- No base colour in the layer. The page ground comes from site.css, so the ambient can never hide a photograph or a line of text.

Guard: under `prefers-reduced-motion: reduce` the layer is `display: none` and its animation is off — in `tokens.css`, not left to site.css.

This needs one line in `index.html` that this workstream does not own:

```html
<div class="ambient" aria-hidden="true"></div>
```

## What would make this look AI-generated, and what we did instead

- **Purple-to-cyan gradient hero.** Banned outright. The only accent is amber, and cyan is a single 6px disc deep inside `#order`.
- **Glow on everything.** Exactly one element is allowed to glow: the hero primary button. Everything else is flat, with a brass hairline where a designer would reach for a shadow.
- **Glass cards.** No `backdrop-filter`, no frosted panels, no blurred blobs. Panels are `--surface` and a 1px `--line` rule.
- **A three-column feature grid with emoji icons.** Sections are single-purpose and one per screen: a statement, a photograph, a menu list, three steps. Icons are text labels in mono.
- **Everything centred, everything 12px rounded.** The page is left-aligned on a 4px rhythm with `2px` corners.
- **Every section fading up on scroll.** One entrance, in the hero, 760ms. `#chapters` changes on scroll but nothing re-animates.
- **Placeholder copy** ("Elevate your coffee experience"). All copy is the canonical contract text: prices in pounds, a grinder that runs from open to close, a door that sticks in the rain.
- **Captions under photographs.** None. Credits live in one footer line.
- **Gradient text and drop shadows on headings.** Neither appears anywhere.
- **Purple-tinted "dark mode" greys.** The greys are warm: every neutral carries a little red/yellow, because the room is lit by one amber sign.

## Waivers and deviations

One documented deviation from the `place` rules, already filed in `BRIEF.md`, quoted exactly:

> Dark hero is allowed, plus one ambient CSS-only effect: **a slow vignette drift**
> (`.ambient` fixed, pointer-events none, radial warm edge, 26s opacity/scale cycle, disabled under
> reduced motion). No WebGL, canvas, particles, parallax, strobing.

Nothing else deviates. No canvas, no WebGL, no particles, no parallax, no scroll-jacking, no gradient text, no second glow.
