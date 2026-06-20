# Soltere — Design System

> *Dream beyond the stars.*

Soltere takes the **Widmanstätten lattice** — a crystalline structure that only forms as a meteorite cools over millions of years in space — and renders it in precise, surgical-grade craft you wear every day. The first object is **Soltere Visto**, a 42mm meteorite-dial chronograph. Eight years from idea to object (2018–2026). *Not here to compete — here to elevate.*

Visual system: **Graphite Monochrome**. Dark by default, silver for metal and lines, one rare warm Ember spark.

## Sources
- `uploads/soltere-brand-concept-spec.md` — the brand concept spec (mission, palette, type, voice, product spec). Source of truth for this system.
- `uploads/Soltere Logo.png` — original winged-sun emblem (white on transparent).
- No production codebase or Figma file was provided. The marketing-site UI kit is built from the brand spec.

---

## CONTENT FUNDAMENTALS

**Voice:** short, declarative, a little awe — always grounded by a real spec. The romance is earned because the engineering is real.

- **Tone:** confident, quiet, precise. Reverent about the material, never breathless.
- **Casing:** Sentence case for prose and display headlines. UPPERCASE only for the mono label device (eyebrows, spec labels, button text), always letterspaced.
- **Person:** Mostly second person / imperative ("Reserve yours", "Worn today") and impersonal product statements. Avoid "we" chest-beating beyond the one positioning line.
- **Punctuation:** No exclamation marks. Periods are deliberate — full stops mid-line give the cadence ("Forged over millions of years. Finished to outlast us. Worn today."). Em-dashes and mid-dots (·) for spec separators.
- **Emoji:** Never. Not part of the brand.
- **Numbers/specs:** Always concrete — `42mm`, `316L`, `3 ATM`, `Miyota OS20`. A claim should sit next to a number.

**Do:** "A piece of space, worn today." · "Every dial is a geometric fingerprint that only forms beyond Earth."
**Don't:** hype stacks, exclamation marks, sci-fi cheese ("blast off into luxury!"), empty superlatives ("the best watch ever").

---

## VISUAL FOUNDATIONS

**Color.** Graphite Monochrome. `--graphite #14151A` is the default surface *everywhere*; `--light #ECEDEF` is text; `--silver #9AA3B0` carries metal, lines, and most accents. `--ember #D5613C` is the single warm spark — **one per view**, on a key CTA or one highlight, so it always means something. Two embers in a view is a bug. A four-step ink scale (`--ink-1…4`) handles text hierarchy; depth comes from layering graphite → surface → raised, not from color.

**Type.** Three families in deliberate contrast:
- **Cormorant Garamond** (serif, weight 400 — runs *light* and large) for display headlines and emotional lines.
- **Inter** for all running body text.
- **Space Mono**, UPPERCASE, tracked `0.18–0.22em`, for eyebrows, spec labels, and button text.
The serif-for-emotion / mono-for-precision pairing is the most recognizable repeatable device. Display sizes are big (44–96px) and tight (`-0.01em`).

**Spacing.** 4px base scale (`--space-1…10`). Generous vertical rhythm — sections breathe at 96px.

**Backgrounds.** Flat graphite or a single subtle radial that lifts toward a focal corner (see Hero: `radial-gradient(... #20222B → #14151A → #0D0E12)`). No busy textures, no photographic full-bleeds by default, no decorative patterns. The meteorite dial itself is the only ornament — supplied as real product photography (placeholders mark where it goes). No hand-drawn illustration.

**Imagery vibe.** Cool, dark, metallic. Macro product shots of steel and the lattice dial; deep shadow, controlled specular highlights. No warm filters except where Ember intentionally appears.

**Borders.** Hairline `1px` `--line #353947` on dark; `--silver-dim` for metal-edged elements. Dividers are single hairlines, never heavy.

**Corner radii.** Surgical and tight: `2px` (badges), `4px` (buttons, inputs), `8px` (cards). Pills reserved for rare chips. Nothing is pill-rounded by default — the brand reads precise, not friendly-soft.

**Cards.** `--surface #20222B` fill, `1px` hairline border, `8px` radius, quiet deep shadow (`--shadow-md`). Optional hover lifts `2px` and brightens the border to metal. No colored borders, no colored glows (Ember glow exists but is reserved).

**Shadows.** Quiet, deep, never colorful — pure black at low opacity (`0 6px 20px rgba(0,0,0,.45)`). Elevation reads through shadow depth + surface tone, not blur or color.

**Transparency & blur.** Used sparingly: the sticky header uses `rgba(20,21,26,0.72)` + `backdrop-filter: blur(14px)` so content passes under it. Elsewhere surfaces are opaque.

**Motion.** Calm and precise — **no bounce**. `--ease-standard` (cubic 0.4,0,0.2,1) and `--ease-out` for entrances; durations 140/220/420ms. Fades and small translates only.

**Hover states.** Primary buttons brighten to pure white; ember softens to `--ember-soft`; secondary/ghost lift their text from muted to `--light` and brighten the border. Links shift muted → light.

**Press states.** A 1px downward nudge (`translateY(1px)`) — a physical click, no scale-down, no color flash.

**Focus.** Silver border + soft silver ring (`0 0 0 3px rgba(154,163,176,0.18)`) — never browser blue.

**Layout.** Sticky blurred header; centered max-widths (`--maxw-prose 680px`, `--maxw-content 1200px`); 48px page gutters. Content is left-aligned and grid-based.

---

## ICONOGRAPHY

- **No bespoke icon set ships with the brand.** The only proprietary mark is the **winged-sun emblem** (`assets/soltere-logo-*.png`) — used as the logo lockup, not as a UI icon.
- The aesthetic is text-forward: mono labels, hairline rules, and the `·` mid-dot as a separator do most of the work icons would elsewhere. Prefer a letterspaced mono label over an icon where possible.
- **No emoji, ever.** No unicode pictographs as icons.
- If a UI genuinely needs functional icons (nav chevrons, close, arrows), use a **thin line set** to match the hairline aesthetic — recommended: [Lucide](https://lucide.dev) at `1.5px` stroke, colored `--silver`. Link from CDN; do not introduce filled or duotone icon styles. *(No icon set was present in the source materials — this is a documented recommendation, not an extracted asset. Confirm before standardizing.)*

---

## Assets
- `assets/soltere-logo-white.png` — primary mark, for graphite/dark backgrounds.
- `assets/soltere-logo-graphite.png` — for light backgrounds.
- `assets/soltere-logo-silver.png` — muted/metal contexts.

---

## Index / manifest

**Root**
- `styles.css` — global entry point (import this one file). `@import`s the tokens below.
- `readme.md` — this guide.
- `SKILL.md` — Agent-Skills-compatible entry for downloadable use.

**Tokens** (`tokens/`, all reachable from `styles.css`)
- `fonts.css` — Google Fonts loading (Cormorant Garamond · Inter · Space Mono).
- `colors.css` — Graphite Monochrome palette, ink scale, semantic aliases.
- `typography.css` — families, display/body/label scales, weights, tracking.
- `spacing.css` — spacing scale, radii, borders, shadows, motion, layout.
- `base.css` — body reset + a few helper classes (`.sol-eyebrow`, `.sol-display`, `.sol-rule`).

**Components** (`components/`, namespace `window.SoltereDesignSystem_b28dad`)
- `core/` — `Button`, `Badge`, `Eyebrow`, `Card`, `SpecRow`
- `forms/` — `Input`

**UI kits** (`ui_kits/`)
- `marketing-site/` — Soltere Visto landing page (header, hero, material band, spec section, reserve/waitlist, footer).

**Foundation cards** (`guidelines/`) — specimen HTML for the Design System tab (colors, type, spacing, radii/shadows, brand/logo, ember rule).

---

## Caveats
- **Fonts load from Google Fonts CDN** (not self-hosted woff2). The compiler may report 0 `@font-face` rules because they live in the remote stylesheet; consumers still get the fonts over the network. Ask if you need vendored offline binaries.
- **Product photography is placeholdered** — the meteorite dial render is a CSS stand-in. Drop in real imagery.
- Icon recommendation (Lucide) is a substitution, not an extracted asset.
