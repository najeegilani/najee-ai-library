# Case-study chrome (control)

Live control for **nav, hero, cream sections, cards, and close/footer**: `https://liminal-parcel-akqv.here.now/`

Ridgeline (`https://kindly-tassel-zhh4.here.now/`) stays a reference for measure, class names, and not using `.ac-*` chrome. Do not restyle Ridgeline itself. Do not invent a parallel chrome from the React `.ac-*` classes.

## Why this file exists

Claude Code rebuilt four case studies from `actualleverage-design-system` using `.ac-*` classes, 1100px measure, cream page shell, Title Case CTAs, and a different nav/footer. Hermes then had to restyle them. Use this file as the HTML/CSS contract so that does not happen again.

## Tokens (paste into `:root`)

```css
--green-forest:#0D3625; --green-deep:#0A2A1C; --green-mid:#13402B;
--lime:#D5FA9C; --gold-champagne:#C1A45A; --gold-bright:#E3D06B; --gold-readable:#756020;
--cream:#F0EAE9; --paper:#FFFFFF; --ink:#1D1B1D;
--on-green-92:rgba(255,255,255,.92); --on-green-72:rgba(255,255,255,.72);
--on-green-55:rgba(255,255,255,.55); --hair-on-green:rgba(255,255,255,.08);
--hair-on-cream:rgba(29,27,29,.12); --action-ink:#1A2E1F;
--font-display:'League Spartan',sans-serif; --font-body:'Hanken Grotesk',sans-serif; --font-accent:'Fraunces',serif;
--text-display-1:clamp(40px,4.8vw,62px); --text-display-2:clamp(30px,3.4vw,44px); --text-display-3:clamp(22px,2.2vw,28px);
--layout-max:1044px; --gutter:clamp(24px,5vw,52px);
--radius-pill:999px; --radius-card:14px;
--motion-color:120ms ease; --motion-transform:200ms ease;
--hero-grad:linear-gradient(90deg,var(--green-forest) 0%,#092219 48%,#071610 100%);
```

Fonts: Fraunces italic 400, Hanken Grotesk 400/500/600/700, League Spartan 700/800 (Google Fonts).

## Shell classes (do not rename)

| Piece | Classes |
|---|---|
| Progress | `.progress` `#bar` |
| Nav | `header.nav#nav` > `.wrap.nav-in` > `.mark` + `nav.links` + `a.btn.btn-p` |
| Hero | `section.hero` > `.wrap` > `.hero-grid` > copy + `article.card.impact` |
| Light section | `section.cream.on-cream` > `.wrap` > `.grid-panel` |
| Workflow band | `section.band-green` > `.wrap` |
| Close | `section.close` > `.wrap` > `.close-grid` + `aside.close-panel` |
| Footer | `footer` > `.wrap.foot-in` |

Buttons: `.btn.btn-p` (lime, `#1A2E1F` ink) and `.btn.btn-s` (2px gold, on-green). CTA label is sentence case.

Wordmark HTML: `<a class="mark" href="#">Actual<span>Leverage</span></a>`

Wordmark: League Spartan 800, 22px. **Actual** in `--on-green-92`. **Leverage** in `--gold-bright`. Same face, two colors. No script face. No all-caps on the wordmark.

## Page background

`html`/`body`: `overflow-x:clip; max-width:100%`. `body` background is `--green-forest`. Cream is a **section** surface only.

## Nav + hero

**Background.** Nav and hero share `--hero-grad`. Forest on the left, a clearly darker green on the right. Do not leave the hero a flat forest slab. Do not drop the right edge to near-black.

**Nav at rest.** Full-width rectangle. Same wash as the hero. **No gold line** under the bar. `.nav .wrap` has `padding-left:0; padding-right:0` so wordmark and CTA share the hero edges.

**Nav after 24px scroll.** The bar itself is transparent. `.wrap` becomes the pill: liquid-glass near-black (`linear-gradient(180deg,rgba(5,12,9,.78),rgba(5,12,9,.92))` + `backdrop-filter:blur(22px) saturate(160%)`), gold outline all the way around, 24px side padding, `top:14px`. Spy + jump lock unchanged. Hide `.links` below 960px. Keep the CTA.

**Hero shell.** Full-bleed `section.hero` (the gradient lives on the section). Inner `.wrap` holds `.hero-grid`. Hero h1 is `clamp(36px,4.3vw,56px)` — not `--text-display-1`.

**Impact card.** Opaque forest fill so the page gradient does not show through. Keep the gold border and the existing inner gold/lime glows.

**Hero CTAs.** One lime primary. Do not add a second hero button that goes to the same place. Fraunces `.micro` is a short forward aside, not a restatement of the headline.

## Cream sections + grid

Results, Situation, and Build each wrap their content in `.grid-panel` (white panel on cream).

`.grid-panel` grid: 70px cells, line color `rgba(29,27,29,.10)`. Do not let the grid show through tags or cards. `.grid-panel .pill` has a solid white fill.

Section vertical padding (cream, band-green, close top): `clamp(56px,7vw,88px)`.

## Cards on cream / workflow

`.paper` (results table wrap, In progress, Roadmap, Situation KPI cards) and `.diagram` (workflow figure): 1px solid `--gold-champagne` border at rest. **No hover lift. No hover border change.**

## Section rhythm

1. Hero (wash)
2. Results (cream + `.grid-panel`)
3. Situation (cream + `.grid-panel`)
4. Build (cream + `.grid-panel`)
5. Workflow (`.band-green`)
6. Close (full-bleed, forest fading to near-black)
7. Footer (near-black, no hairline)

Eyebrows are `.pill` (1px gold; on cream, `--gold-readable`). `h2` margin `16px 0`. One highlight word via `.hi`.

## Close + footer

Close is **not** inside Results. Full-bleed `section.close` with inner `.wrap`. Background `linear-gradient(180deg, var(--green-forest) 0%, #06140F 58%, #050c09 100%)`. Two columns: story + gold `.close-panel`. Footer `background:#050c09; border-top:none`. Three columns: wordmark + tagline | On this page | Advisory. No copyright row.

## Pre-publish grep

Must include: `--layout-max:1044px`, `--hero-grad`, `class="nav"`, `wrap nav-in`, `foot-in`, `grid-panel`
Must not include: `ac-nav-bar`, `ac-container`, `Book Diagnostic`, `--layout-max:1100px`, `.hero.wrap`, `close wrap` (or any `section.*wrap`), base `.wrap` with `padding: 0 var(--gutter)`


## Measure / full-bleed hard rules (2026-09-16)

Locked after a live regression on case-study pages. Do not regress.

### Content measure (align to wordmark)
- Base `.wrap` is `max-width: var(--layout-max); margin: 0 auto; padding: 0;` — **no** horizontal gutter on the default rule.
- Side gutters only below the measure: `@media (max-width: 1044px) { .wrap, .nav .wrap, footer .wrap { padding-left: var(--gutter); padding-right: var(--gutter); } }`
- At viewports wider than 1044px, section text / cards share the **same left edge as the Actual Leverage wordmark** in the nav (nav itself stays as Maple specifies; do not restyle the bar to “fix” content).
- Forbidden: `.wrap { padding: 0 var(--gutter); }` as the base rule (that insets body copy past the logo).

### Full-bleed backgrounds
- Backgrounds and fades live on the **section** (`hero`, `cream`, `band-green`, `close`, `footer`), never on `.wrap`.
- Structure is always: `<section class="hero|cream|band-green|close">` → inner `<div class="wrap">` → content.
- **Never** put `wrap` on the section: forbidden class combos include `close wrap`, `hero wrap`, `cream wrap`, `band-green wrap`.
- If `wrap` is on the section, `max-width: 1044px` boxes the gradient/fade to the content measure (visible side gutters of page background). That is a hard fail.

### Must / must-not (additions)
Must include: base `.wrap` with `padding: 0`; the `max-width: 1044px` gutter media query above; `section.close` > `.wrap` (inner only).
Must not include: `class="close wrap"` (or any full-bleed section + `wrap` on the same element); base `.wrap` horizontal padding via `--gutter`.
