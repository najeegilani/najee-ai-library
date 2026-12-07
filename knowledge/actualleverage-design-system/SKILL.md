---
name: actualleverage-design-system
description: "Use when designing Actual Leverage brand UI."
user-invocable: true
---

## Case-study measure / full-bleed (hard rules, 2026-09-16)

See `references/ridgeline-case-study-control.md` section **Measure / full-bleed hard rules**. Summary:

- Base `.wrap { padding: 0 }` — never `padding: 0 var(--gutter)` as the default.
- Gutters only under `@media (max-width: 1044px)` on `.wrap` / `.nav .wrap` / `footer .wrap`.
- Full-bleed backgrounds on the **section**; content in an **inner** `.wrap`. Never `class="close wrap"` (or any `section` + `wrap` on the same element).
- Content left edge aligns with the nav wordmark. Do not restyle the nav to fix content alignment.


# Actual Leverage – Design System Spec

Complete machine-readable reference for the Actual Leverage design system. Built for a premium B2B advisory firm. Use this document as ground truth when designing or building anything under this brand – every token, rule, and component signature below is the current, shipped state of the system.

When the user invokes this skill without other guidance, ask what they want to build or design, then act as an expert designer who outputs HTML artifacts (for throwaway mocks/prototypes, produce a static HTML file) or production code depending on the need. When creating visual artifacts, keep them as static HTML the user can view.

**Always carry placeholders forward.** Every metric, client name, and outcome in sample content is placeholder (`[–]` / `[EXAMPLE …]`). Never invent a real number or claim — keep the placeholder until the user supplies real, cleared copy.

## 1. Brand voice & content rules

- Tone: confident and editorial, not salesy. State what a step *does*, not how impressive it is ("Sequence the moves that free capacity fastest at lowest risk," never "Unlock unprecedented growth").
- Headlines: Title Case, built around exactly one highlight word. The highlight token depends on the surface. Never ALL-CAPS (ALL-CAPS is reserved for small labels: eyebrows, badges, status chips, table headers, footer column titles).
- Body copy bolds the 2–4 words carrying the sentence's point – never italics, never exclamation marks.
- The one place voice loosens: the Fraunces-italic micro-line under a CTA – short, aside-like, e.g. *"Next decade, by design."*
- No second-person hard-sell ("Act now!"), no emoji anywhere, no invented superlatives, no exclamation points.
- CTA copy: short and concrete ("Talk to advisory," "Book diagnostic") – never vague verbs ("Submit," "Learn more").
- **All example content is placeholder.** Never state a real client name, metric, or outcome. Use the established vocabulary: `[–]`, `[EXAMPLE METRIC]`, `[EXAMPLE CLIENT – SECTOR]`, `Example line – not a claim.` Never invent a real-sounding number or claim; never leave a section empty.
- Numbers are tabular everywhere (`font-variant-numeric: tabular-nums`).
- Every HTML file declares `<meta charset="utf-8">`.
- **No em dashes anywhere** (—, U+2014) — in copy, labels, headings, or placeholders. Use en dashes (–, U+2013), commas, colons, or restructure the sentence. Placeholder vocabulary uses `[–]` and `[EXAMPLE CLIENT – SECTOR]`.
- **No section signs anywhere** (§, U+00A7) — in copy, labels, headings, placeholders, or page chrome. Write "section 7" or drop the pointer. Never use § on Actual Leverage pages.

## 2. Color tokens (`tokens/colors.css`)

### Base palette
| Token | Value | Role |
|---|---|---|
| `--green-forest` | `#0D3625` | Primary shell – nav, hero, footer, dense bands |
| `--green-deep` | `#0A2A1C` | Nested-on-green surfaces |
| `--green-mid` | `#13402B` | Hover state for on-green surfaces |
| `--lime` | `#D5FA9C` | Pistachio lime. Primary CTAs + positive status ONLY – never body text, headlines, or backgrounds |
| `--gold-champagne` | `#C1A45A` | Eyebrows, labels, rules, step numerals, badge outlines |
| `--gold-bright` | `#E3D06B` | Headline highlight **on forest green only** (hero, green bands). Never on cream or paper. |
| `--gold-readable` | `#756020` | Headline highlight **on cream/paper**, plus cream eyebrow fill/border. Ridgeline control (`kindly-tassel-zhh4`) uses this, not lemon `#E3D06B`, on light sections. |
| `--cream` | `#F0EAE9` | Light/proof section background |
| `--paper` | `#FFFFFF` | Card surface |
| `--ink` | `#1D1B1D` | Primary text on light surfaces |

### Opacity & derived tokens
| Token | Value |
|---|---|
| `--on-green-92` | `rgba(255,255,255,.92)` |
| `--on-green-72` | `rgba(255,255,255,.72)` |
| `--on-green-55` | `rgba(255,255,255,.55)` |
| `--hair-on-green` | `rgba(255,255,255,.08)` |
| `--hair-on-cream` | `rgba(29,27,29,.12)` |
| `--gold-border-35` | `rgba(193,164,90,.35)` |
| `--gold-border-20` | `rgba(193,164,90,.20)` |
| `--focus-ring-gold` / `--focus-ring-green` | `#C1A45A` / `#0D3625` |

### Semantic aliases
```
--surface-shell: var(--green-forest);        --surface-shell-nested: var(--green-deep);
--surface-shell-hover: var(--green-mid);     --surface-proof: var(--cream);
--surface-card: var(--paper);                --surface-card-on-green: rgba(255,255,255,.04);
--text-on-green-primary: var(--on-green-92); --text-on-green-secondary: var(--on-green-72);
--text-on-green-tertiary: var(--on-green-55);--text-on-cream-primary: var(--ink);
--text-on-cream-secondary: #3A383A; --text-on-cream-tertiary: #575357;
--accent-action: var(--lime);                --accent-action-ink: #1A2E1F;
--accent-label: var(--gold-champagne);       --accent-highlight: var(--gold-bright);
--accent-highlight-on-cream: var(--gold-readable);
--border-on-green: var(--hair-on-green);     --border-on-cream: var(--hair-on-cream);
--border-badge-gold: var(--gold-border-35);
--status-positive: var(--lime);              --status-neutral: var(--gold-champagne);
--status-info: #9FD4C7;
```
**Rule**: max two background colors visible on screen at once (one green + one light surface) – never more.

## 3. Typography (`tokens/typography.css`, `tokens/fonts.css`)

Fonts: **League Spartan** (700/800, display), **Hanken Grotesk** (400/500/600/700, body/UI), **Fraunces italic** (400/500, accent only). Self-hosted `.woff2`, real Google Fonts.

```
--font-display: 'League Spartan', sans-serif;   --font-body: 'Hanken Grotesk', sans-serif;
--font-accent: 'Fraunces', serif;
--weight-display-bold: 700;   --weight-display-black: 800;
--weight-body-regular: 400;   --weight-body-medium: 500;
--weight-body-semibold: 600;  --weight-body-bold: 700;

--text-display-1: clamp(40px,4.8vw,62px);  --text-display-2: clamp(30px,3.4vw,44px);
--text-display-3: clamp(22px,2.2vw,28px);  --text-lead: 19px;
--text-body: 16px;  --text-label: 14px;  --text-legal: 12px;

--leading-display: 1.04;  --leading-tight: 1.15;  --leading-body: 1.6;  --leading-label: 1.3;
--tracking-caps: 0.06em;  --tracking-label: 0.08em;  --tracking-display: -0.005em;
--measure-body: 66ch;
```
**Rules**: every display headline (Hero h1, every section h2/h3) is conventional Title Case with `text-transform:none` — never ALL-CAPS, no exceptions. ALL-CAPS is reserved strictly for small labels (Eyebrow, Badge, StatusChip, marquee items, footer column titles, table headers). Fraunces italic never appears in headlines or body paragraphs – CTA micro-lines and pull-quotes only. Body floor 16px, 1.6 leading, ~66ch measure cap. On cream/paper, body and supporting copy use `--ink` or `#3A383A` at 16px minimum. Do not use `--text-on-cream-tertiary` or rgba ink at 48–68% for captions, table notes, or figcaptions; those read as unreadable grey. Readability floor: nothing below 14px anywhere except legal microcopy (12px) — workflow node descriptions are 15px at 1.5 line-height, matching the hero step descriptions. Headlines use the display tokens only (`--text-display-1` / `--text-display-2` / `--text-display-3`). Do not invent larger or smaller display sizes. A hero h1 stays inside `clamp(40px,4.8vw,62px)`; section h2 inside `clamp(30px,3.4vw,44px)`; card/subhead h3 inside `clamp(22px,2.2vw,28px)`. If a line wraps poorly, shorten the copy or use `--leading-tight` — do not shrink or enlarge the type.

## 4. Spacing (`tokens/spacing.css`)

Strict 8px scale:
```
--space-1:4px  --space-2:8px  --space-3:12px  --space-4:16px  --space-5:24px
--space-6:32px --space-7:40px --space-8:48px  --space-9:64px  --space-10:80px
--space-11:96px --space-12:128px
--space-section: clamp(72px,9vw,110px);        --space-section-dense: clamp(56px,6vw,96px);
--layout-max: 1100px;                           --gutter: clamp(24px,4.5vw,40px);
```
Sections are separated by background-color contrast, never a divider line. Marketing/home pages may use 1100px (`.ac-container`) and gutter `clamp(24px,4.5vw,40px)` (Outbound Playbook). **Client case-study pages do not.** They copy Ridgeline (`kindly-tassel-zhh4`): `--layout-max:1044px`, `--gutter:clamp(24px,5vw,52px)`, class `.wrap` not `.ac-container`. Do not jump to 1160, 1200, or 1280. See `references/ridgeline-case-study-control.md`.

## 5. Radius, border & shadow (`tokens/radius.css`)

Exactly four radii, no others:
```
--radius-pill: 999px    (buttons, badges, chips, step pills)
--radius-card: 14px     (cards, panels)
--radius-control: 10px  (form controls)
--radius-table: 0px     (tables)
--border-width: 1px     (decorative hairlines)
--border-cta-secondary: 2px  (gold outline on secondary buttons only)
--shadow-overlay: 0 24px 64px rgba(10,20,15,.28)   (modal/overlay – one of two shadow exceptions)
```
**No drop shadows on cards, ever.** Cards are a 1px hairline border on a flat surface; hover state lifts via `transform`, never `box-shadow`. The only two shadow exceptions in the system: `--shadow-overlay` (modals/overlays) and the sticky nav bar's soft floating shadow (part of its liquid-glass treatment, see section 7).

## 6. Motion (`tokens/motion.css`)

### Infinite ticker implementation rule

For horizontal infinite-scroll marquees, do not rely on CSS animation alone. Browser reduced-motion settings, capture tools, hover state, or animation throttling can make a CSS-only ticker appear static. Use a duplicated content track and drive its transform with `requestAnimationFrame`:

```css
.ac-marquee { overflow:hidden; }
.ac-marquee-track { display:flex; width:max-content; will-change:transform; transform:translate3d(0,0,0); }
```

```js
const track = document.querySelector('.ac-marquee-track');
let offset = 0;
let previous = performance.now();
function moveTicker(now) {
  const elapsed = Math.min(now - previous, 80);
  previous = now;
  const loopWidth = track.scrollWidth / 2;
  offset -= elapsed * 0.045; // approximately 45px per second
  if (loopWidth > 0 && offset <= -loopWidth) offset += loopWidth;
  track.style.transform = `translate3d(${offset}px, 0, 0)`;
  requestAnimationFrame(moveTicker);
}
requestAnimationFrame(moveTicker);
```

Requirements: render the item set twice in the track, keep the track `width:max-content`, reset by exactly half the track width for a seamless loop, and verify in the browser that the computed transform changes between two readings. `CapabilityMarquee` runs continuously by default: do not add hover-to-pause behavior. Under `prefers-reduced-motion: reduce`, disable the animation entirely. Keep the ticker content and styling within the existing brand palette.

```
--motion-color: 120ms ease;                 --motion-transform: 200ms ease;
--motion-fade-rise: 420ms cubic-bezier(.2,.8,.2,1);
--ease-standard: cubic-bezier(.2,.8,.2,1);
--rise-hover: -2px;                         --rise-hover-lg: -4px;
--motion-ambient: 8s ease-in-out infinite;  (hero glow pulse)
--motion-marquee: 28s linear infinite;      (capability ticker loop)
```
All durations collapse to `0`/`0ms`/`0s` under `prefers-reduced-motion: reduce`. Rules: transform/opacity only, ease-out, 120–300ms for interaction states; hover = border/text color shift to accent + a small rise, never a shadow or scale bounce; no opacity-fade hover states, no color inversions.

## 7. Backgrounds & texture

### Optional evidence-grid surface

The approved Uare-inspired editorial grid may be used only on evidence, proof, workflow, capability, or data-heavy light sections when the design benefits from quiet structure. Use a rounded paper panel with a low-contrast 48px grid, never a dark or high-contrast blueprint treatment. Do not use it for heroes, navigation, footers, or every alternating section:

```css
.ac-grid-surface {
  background-color: var(--paper);
  background-image:
    linear-gradient(to right, rgba(29,27,29,.055) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(29,27,29,.055) 1px, transparent 1px);
  background-size: 48px 48px;
  border: var(--border-width) solid var(--hair-on-cream);
  border-radius: var(--radius-card);
}

.ac-grid-surface .ac-card-group {
  padding: 28px;
  background: rgba(240,234,233,.72);
  border-radius: var(--radius-card);
}
```

Sections using the grid should also read as inset panels: preserve a visible 24px minimum outer gutter from the surrounding surface, use the approved `--radius-card` on the panel, and keep the panel separated by background contrast rather than a heavy divider. White card groups inside use a rounded off-white frame with 28px minimum group padding. Use 32px or more internal padding on white cards inside the group, with 42px as the approved control reference for stat cards. Use no more than one grid-surface panel in a page-length composition unless the brief explicitly calls for a denser report-like layout.

Approved motifs only:
- Hero ambient glow: 2–3 layered `radial-gradient`s (lime `rgba(213,250,156,.09)` + gold `rgba(227,208,107,.08)`), blurred 40–50px, one on the 8s pulse (`--motion-ambient`).
- Never use a hero-wide cursor-tracking aurora (no 480px gold/lime `mix-blend-mode: screen` wash across the hero, and never as light behind the nav glass). Cursor-following light is allowed only inside a present `GlareCard`, scoped to that card via `--mx`/`--my`. If there is no `GlareCard`, there is no cursor-following light.
- 24px dot-grain texture on cream sections and body (`radial-gradient(circle at 1px 1px, rgba(29,27,29,.03) 1px, rgba(29,27,29,.02) 1.6px, transparent 1.6px)`, `background-size: 24px 24px`) – reads as paper, not a pattern.
- Full-bleed capability marquee band on deep green.
- Do not add giant background section numerals or watermark numbers unless the user explicitly asks. Prefer clear section hierarchy, whitespace, and surface contrast.
- Sticky nav bar liquid glass: translucent forest-green gradient, heavy backdrop blur + saturate, inset top highlight, soft floating shadow – the system's second approved shadow exception. On web pages with sticky nav, the bar contracts into a centered floating pill after 24px of scroll (eased, never snapped). Omit sticky nav and the pill on print, slides, and artifacts that have no page chrome.
No photography, no illustration, no pinstripes, no hard grid lines.

## 8. Base rules (`tokens/base.css`)

- `.ac-container` – max-width 1100px, centered, gutter `clamp(24px,4.5vw,40px)`, `position:relative;z-index:1` (sits above decorative layers). Nav wordmark and nav CTA must share this container’s left and right edges with the hero headline and hero card. Do not shrink or widen the bar independently of `.ac-container`.
- **No horizontal page scroll.** `html`/`body` use `overflow-x:clip; max-width:100%` (`hidden` breaks `position:sticky` and the pill nav scrolls away). Never use `100vw` for width (it includes the scrollbar and leaves a white strip). Images, SVG, and diagrams are `max-width:100%; height:auto`. A 1400px artboard must scale to the column; do not wrap it in a drag-scroller.
- **SVG as `<img>`:** bake hex colors into the file (`#FFFFFF`, `#1D1B1D`, `#0D3625`). CSS variables such as `var(--paper)` do not apply inside an image and render as black slabs. Keep `width`/`height` in user units (e.g. 1400×520) plus `viewBox`; scale with CSS `width:100%; height:auto` on the `<img>`, never `height="auto"` on the SVG root.
- **Evidence screenshots** (product, Zapier, CRM): one per row, full content column width, readable at desktop. Do not put workflow graphs in a half-width two-up grid.
- `.ac-section` / `.ac-section-dense` – section padding rhythm, `position:relative;overflow:hidden` (preserves section boundaries and clips decorative ambient layers such as glows).
- `.ac-on-green` / `.ac-on-green-nested` / `.ac-on-cream` – surface + text-color utility classes (cream carries the paper grain).
- Links: `color:var(--green-forest)` with hairline underline (`.ac-on-green a` swaps to gold); focus rings are 2px gold/green with 2px offset.
- `.ac-eyebrow` – semibold label, uppercase, `--tracking-label`, gold. Do not zero the following `h2` top margin. Shipped control: pill has no extra margin; `h2` uses `margin: 16px 0`. A `.prose h2 { margin-top: 0 }` rule collapses the tag into the headline.
- **Headline highlight class** (`.hi` / `.gold`): `color: var(--gold-bright)` by default; **must** override `.ac-on-cream .hi, .ac-on-cream .gold { color: var(--gold-readable); }`. Applying `--gold-bright` on cream is the lemon highlight Najee rejected against Ridgeline.
- **On-green body copy** is `--on-green-92` (paragraphs) and `--on-green-72` (leads/notes). Never let a cream utility such as `.prose p { color: #3A383A }` apply inside `.ac-on-green`. That is illegible gray-on-forest.
- **Cream lead** is 16px `#3A383A`, not the hero 19px on-green lead.
- `::selection` – lime background, dark ink text.
- `.ac-visually-hidden` – standard sr-only clip pattern.

## 9. Components

All under `components/<group>/`, each `.jsx` + `.d.ts` + `.css`, prefixed `ac-` in class names.

### buttons/
**`Button`** – `{ variant?: 'primary'|'secondary'|'ghost'; size?: 'md'|'sm'; onGreen?: boolean; disabled?: boolean; onClick?: ()=>void; type?: 'button'|'submit'; children?: ReactNode; className?: string }`. primary = lime fill (actions only); secondary = outline; ghost = text-only for on-green contexts. Label is 16px (sm variant 14px), pill radius, 16px 32px padding, lime fill + `#1A2E1F` ink on primary. Scope link styles so `.ac-on-green a` never overrides a CTA. Primary lime keeps `#1A2E1F` in default, hover, focus-visible, and visited states. White or gold text on lime is prohibited. Secondary on green uses a **2px** `--gold-champagne` trim and `--on-green-92` label, not a gold fill and not a 1px hairline. **Gold-fill backup (opt-in only):** if the user explicitly asks for the gold CTA, use `--gold-champagne` fill with `#FFFFFF` label (never gold text on lime, never as the default primary). Do not use that backup unless asked.

### labels/
- **`Badge`** – `{ children?; onGreen?: boolean; className?: string }`
- **`Eyebrow`** – `{ children?; onGreen?: boolean; withRule?: boolean; pill?: boolean; className?: string }`. Section tags and hero kickers use the pill: `--radius-pill`, 1px **solid** `--gold-champagne` border (not the 35% gold hairline), champagne label on green. On cream/paper, use `#756020` for both label and border so the tag stays readable. Do not use the 28px rule prefix for section tags.
- **`StatusChip`** – `{ children?; tone?: 'positive'|'neutral'|'info'; onCream?: boolean; className?: string }`

### navigation/
- **`Nav`** – `{ onGreen?: boolean; links?: string[]; ctaLabel?: string; onLinkClick?: (label:string)=>void; onCtaClick?: ()=>void; className?: string }`. Wordmark is text-only ("ActualLeverage", no icon/mark). Render **Actual** in `--on-green-92` and **Leverage** in `--gold-bright`. Wrap in `.ac-nav-bar` for the sticky liquid-glass treatment: `position:sticky;top:0;z-index:100;background:linear-gradient(180deg,rgba(19,64,43,.55),rgba(13,54,37,.75));backdrop-filter:blur(22px) saturate(160%);border-bottom:1px solid var(--border-on-green);box-shadow:inset 0 1px 0 rgba(255,255,255,.10),0 16px 32px -20px rgba(10,20,15,.35);transition:top var(--motion-transform),width var(--motion-transform),border-radius var(--motion-transform),margin var(--motion-transform),background var(--motion-color),box-shadow var(--motion-transform)`. **Default on web pages with sticky nav:** after `window.scrollY > 24`, keep the bar full-width and apply the floating pill chrome to `.ac-container` (same max-width and gutter as the page): `border:1px solid rgba(255,255,255,.14);border-radius:var(--radius-pill);background:linear-gradient(180deg,rgba(19,64,43,.72),rgba(13,54,37,.88));box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 18px 40px -18px rgba(10,20,15,.55);top` offset 14px on the bar. When `.is-scrolled`, the **bar itself** is `background:transparent` with no backdrop, border, or shadow (no full-width green rectangle around the pill). The **pill** (`.ac-container`) is opaque `#0D3625` so page type cannot show through the nav. Never a second glass or forest strip behind the pill. At rest, `.ac-nav-bar .ac-container` has `padding-left:0; padding-right:0` so the wordmark shares the headline’s left edge and the nav CTA shares the hero card’s right edge. When `.is-scrolled`, the pill may use 24px inner padding so type clears the radius. Do not set a separate nav width such as `100% - 32px`. `overflow-x:hidden` on `html`/`body` is forbidden because it unsticks the bar. Nav inner is three columns: wordmark start, links `minmax(0,1fr)` with `gap:clamp(12px,2vw,28px)`, CTA end. Hide `.ac-nav-links` below about 960px. Omit the pill (and sticky nav) on print, slides, and artifacts with no page chrome.

**Section links:** For a single-page build with four or more substantive jumpable sections, include at least 3–4 semantic section links between the wordmark and CTA. Use matching content-based IDs such as `#situation`, `#build`, or `#workflow`, never generic numbered IDs. Set `scroll-margin-top:120px` on linked sections so headings clear the sticky pill. Do not use `padding-top:0` on a jump-target section. Render them as a `.ac-nav-links` row: `display:flex;align-items:center;gap:8px`, each link `padding:6px 14px;border-radius:var(--radius-pill);color:var(--on-green-72);text-decoration:none;font-size:15px;font-weight:500`. Hover `color:var(--on-green-92)`. **Current section:** the in-view link gets `.is-here` — champagne fill (`--gold-champagne`) and ink `#1D1B1D`. Hero (above the first jump section) has no active link. **Manual scroll** updates `.is-here` as sections pass. **Nav click:** immediately set `.is-here` on the clicked link only and lock spy until `scrollend` (or ~180ms after the last scroll tick). Do not light intermediate links during a smooth jump. Hide the link row at the mobile breakpoint while keeping the primary CTA visible. This rule does not apply to short pages, focused campaign pages, interactive tools, slide decks, or intentionally minimal prototypes.

- **`ScrollProgress`** – `{ className?: string }`. Fixed 3px top rail: `position:fixed;top:0;left:0;height:3px;z-index:200;background:linear-gradient(90deg,var(--gold-bright),var(--lime))`. Set its width from `(scrollTop / (scrollHeight - clientHeight)) * 100`, guarding against zero scrollable height. Keep scroll-progress handling independent from Nav scroll behavior.

### hero/
**`Hero`** – `{ badgeText?; headlinePrefix?; headlineHighlight?; headlineSuffix?; bodySegments?: {text,bold?}[]; primaryCtaLabel?; secondaryCtaLabel?; microLine?; steps?: {title,desc}[]; outcomeLabel?; outcomeValue? }`. Full composition: badge → Title Case headline with one gold highlight word → bold-phrase body → CTA pair → Fraunces-italic micro-line (22px gap above it) → floating step card (a `GlareCard` with card-scoped cursor-tracking gold sheen). Includes the ambient glow pulse by default. Never add a hero-wide cursor aurora. Cursor-following light exists only inside a present `GlareCard`. Hero inner uses `padding-top: clamp(40px,5vw,56px)` and `padding-bottom: clamp(56px,7vw,88px)` (the extra top space is the nav-to-eyebrow gap approved on The Outbound Playbook). When a proof/impact card sits beside the headline, use `grid-template-columns: minmax(0,1fr) 440px` (`align-items:start`). The card is a fixed **440px** with 1px solid `--gold-champagne` border. Metric rows inside it are one line (`white-space:nowrap`; values `flex-shrink:0`). Do not shrink the card until those rows wrap. Headline copy wraps at the 1100px measure.

### cards/
- **`StatCard`** – `{ label?; value?; caption?; onGreen?; className? }`
- **`CaseStudyCard`** – `{ clientLabel?; summary?; tags?: string[]; outcomeLabel?; outcomeValue?; onGreen?; className? }`
- **`PipelineCard`** – `{ title?; stage?; meta?: {key,value}[]; onGreen?; className? }`
- **`ReferenceCard`** – `{ quote?; attribution?; onGreen?; className? }`
- **`GlareCard`** – `{ children?; onGreen?: boolean; bare?: boolean; illumination?: 'hover' | 'ambient'; className?; style? }`. One card, two modes. Switch with `illumination` only (default `'hover'`). Class: `.ac-glare` vs `.ac-glare--ambient` (or `illumination="ambient"`). Never both sheens at once. Never a hero-wide aurora.
  - **`hover`:** Radial gold sheen (600px) tracks the cursor via `--mx`/`--my` on `pointermove` relative to the card’s own box. Opacity on `:hover` only. Hairline border until hover gold. The only cursor-tracking light allowed.
  - **`ambient`:** Always-on gold/lime radials clipped to `--radius-card`, 1px solid `--gold-champagne` border at rest (not hover-gated), optional 8s pulse, off under `prefers-reduced-motion`. No pointer listeners. Use for close/proof panels on green.
  `LitCard` is an alias for `GlareCard` with `illumination="ambient"`.
- All cards (`.ac-card`): 1px hairline border, `--radius-card`, lift `--rise-hover-lg` (-4px) on hover with border brightening to gold (lime on green surfaces). The hero impact/proof card is gold-bordered in its resting state. No drop shadows. For ordered or process-oriented card groups, use a consistent surface and restrained directional accent. Supporting copy must remain readable and accessible on keyboard focus. No decorative alphabet markers or corner letters on cards.

### comparison/
**`ComparisonPanel`** – `{ withoutHeading?; withoutItems?: string[]; withHeading?; withItems?: string[]; onGreen?; className? }`. "Without/With" pattern, hand-drawn inline SVG check/x strokes (2px, round caps).

### workflow/
- **`StepPill`** – `{ index?; label?; active?; onGreen?; onClick?; className? }`
- **`NodeCard`** – `{ index?; title?; desc?; active?; className? }`
- **`Connector`** – `{ className? }`
- **`OutcomeCallout`** – `{ label?; value?; className? }`
- **`WorkflowDiagram`** – `{ steps?: {label,title,desc,outcomeLabel?,outcomeValue?}[]; outcomeLabel?; outcomeValue?; onGreen?; className? }`. Interactive: clicking a `StepPill` highlights its `NodeCard` and swaps the `OutcomeCallout` to that step's outcome (200ms fade). `NodeCard` description text is 15px/1.5 (readability floor, matches the hero step descriptions).

### table/
**`DataTable`** – `{ columns?: {key,label}[]; rows?: Record<string,string>[]; onGreen?; className? }`. `--radius-table: 0`.

### forms/
- **`TextField`** – `{ label?; placeholder?; type?; onGreen?; className? }`
- **`SelectField`** – `{ label?; options?: string[]; onGreen?; className? }`
- **`Checkbox`** / **`Switch`** – `{ label?; checked?; defaultChecked?; onChange?; onGreen?; className? }`
- `--radius-control: 10px` on all controls.

### footer/
**`Footer`** – `{ tagline?; columns?: {title,links}[]; legalText?; legalLinks?: string[]; className? }`. Forest-green shell, text-only wordmark, footer columns, and legal row. Do not add a giant low-opacity watermark or background wordmark. Do not ship a close that is only a centered headline and one button on empty forest. Pair the final CTA with a gold-border panel (what the diagnostic covers, or equivalent) and a three-column footer (wordmark, on-this-page, advisory).

### marquee/
**`CapabilityMarquee`** – `{ items?: string[]; className? }`. Full-width ticker on a deep-green band, 1px hairlines top/bottom, items separated by a gold dot, `translateX(-50%)` seamless loop at `--motion-marquee` (28s linear). It runs continuously by default and disables under `prefers-reduced-motion: reduce`; do not add hover pause.

### bento/
**`BentoGrid`** – `{ tiles?: {label,size?: 'normal'|'wide'|'tall', tone?: 'green'|'white'}[]; className? }`. Mixed tile sizes via `grid-auto-flow:dense`, hover lift + gold/lime border. No decorative alphabet markers or corner letters.

## 10. Iconography

No icon system, icon font, or SVG sprite. Icon use is intentionally near-zero:
- Comparison-panel check/x marks: hand-drawn inline SVG strokes (2px, round caps).
- Select caret, workflow connector chevron: pure CSS (rotated border corners).
- Status chips: plain CSS dot.
- No emoji anywhere.
- Wordmark is text-only – "ActualLeverage" (no space), League Spartan 800, **22px** in the nav (about 20% above the old 18px), no icon or mark. **Actual** uses `--on-green-92`; **Leverage** uses `--gold-bright`.

## 11. Technical structure

```
styles.css              – root stylesheet, @imports only
tokens/                  – colors.css, typography.css, spacing.css, radius.css, motion.css, fonts.css (@font-face), base.css
assets/fonts/            – self-hosted .woff2
components/<group>/      – Name.jsx + Name.d.ts + name.css + name.card.html (+ Name.prompt.md)
guidelines/               – foundation specimen cards (color, type, spacing, brand)
ui_kits/marketing-site/  – Home / Approach / Contact click-through built entirely from the components above
```

## 12. Client case-study pages (Ridgeline body, Maple nav/hero)

When building or restyling a **client case study HTML page**, Ridgeline Advisory is the visual control for measure, cream sections, workflow, close, and footer:

`https://kindly-tassel-zhh4.here.now/`

**Nav and hero** follow Maple high-leverage instead:

`https://liminal-parcel-akqv.here.now/`

Do not invent a parallel chrome from this spec's React class names. Do not restyle Ridgeline itself.

Read `references/ridgeline-case-study-control.md` before writing HTML. That file is the chrome contract.

Required chrome (fail the page if any is missing):

1. **Nav** – `header.nav` + `.wrap.nav-in` (not `.ac-nav-bar` / `.ac-container`). Wordmark `Actual<span>Leverage</span>`: League Spartan 800, 22px, Actual white, Leverage gold (same face, no script, no all-caps). Four section links. CTA sentence case. Nav and hero share `--hero-grad: linear-gradient(90deg, var(--green-forest) 0%, #092219 48%, #071610 100%)`. At rest: full-width rectangle, no gold line. After 24px scroll: transparent bar, liquid-glass near-black pill with gold outline all around. Spy + jump lock as on Ridgeline.
2. **Measure** – `--layout-max:1044px`, gutter `clamp(24px,5vw,52px)`, `body` background `--green-forest` (never cream or paper as the page shell).
3. **Hero** – full-bleed `section.hero` (not `.hero.wrap`) + inner `.wrap` + `.hero-grid` `minmax(0,1fr) 440px`. Pill eyebrow. One gold highlight word. Hero h1 is `clamp(36px,4.3vw,56px)` — do not use `--text-display-1` on the case-study hero. 19px `.lead`. One lime primary (no second hero button to the same place). Fraunces `.micro` is a forward aside, not a headline recap. Impact card `.card.impact` is opaque forest (page gradient must not show through), gold border, `.kl` / `.kv` / `.kc` + nowrap `.row`.
4. **Sections** – cream grain (`.cream.on-cream`) + `.band-green`. Results, Situation, and Build each wrap content in `.grid-panel` (70px grid, `rgba(29,27,29,.10)` lines). `.grid-panel .pill` is solid white so the grid does not cut the tag. Section padding `clamp(56px,7vw,88px)`. `.cream h2 { margin:16px 0 }`. `.on-cream .hi` / `.pill` use `--gold-readable`. Evidence full-column `.shots` / `figure`.
5. **Cards** – `.paper` and `.diagram` have a 1px gold border at rest and **no hover lift**. Tables sit in `.paper`.
6. **Close + footer** – full-bleed `section.close` with inner `.wrap`. Forest fades to near-black. Two columns: headline + CTAs + micro-line, gold `.close-panel`. Footer near-black, no top hairline, `.foot-in` three columns (wordmark, On this page, Advisory). No copyright legal strip.

Forbidden (these are what Claude Code shipped and had to be ripped out):
- `.ac-nav-bar`, `.ac-container`, `.ac-wordmark`, `.ac-btn`, Title Case `Book Diagnostic`
- `--layout-max:1100px` or gutter `4.5vw/40px` on a case study
- `body{background:var(--cream)}` or `var(--paper)`
- Hero as `.ac-section` with extra glow that shifts the nav alignment
- Close that is only a headline + one button, or a gold panel stuffed inside Results
- Footer legal row / extra padding that Ridgeline does not have
- A gold line or gold rectangle on the rest nav (gold trim is scroll-pill only)
- A second hero button that goes to the same place as the primary
- A transparent impact card that lets the page gradient show through
- Grid lines showing through tags or cards
- Hover lift on `.paper` / `.diagram`
- A script or all-caps wordmark; Actual and Leverage stay League Spartan, two colors

Pre-publish check: the live HTML must contain `--layout-max:1044px`, `class="nav"`, `wrap nav-in`, `foot-in`, and `Book diagnostic`, and must **not** contain `ac-nav-bar`.

## 13. Hard constraints (do not violate)

1. Only forest green (`--green-forest`) for the primary shell; lime reserved for primary CTAs/positive status only – never decorative.
2. Max two background colors on screen at once.
3. No drop shadows on cards – hairline border + transform-lift only. Two exceptions: `--shadow-overlay` for modals/overlays, and the sticky nav bar's liquid-glass shadow.
4. Exactly four radii: 999 / 14 / 10 / 0px.
5. Decorative hairlines are 1px. Secondary CTA outline is 2px `--gold-champagne`. Focus rings are 2px.
6. Fraunces italic never in headlines or body – CTA micro-lines and pull-quotes only.
7. ALL-CAPS never in headlines/body – small labels only.
8. All motion is transform/opacity, 120–300ms except the two named ambient loops (8s hero pulse, 28s marquee), ease-out, and collapses under `prefers-reduced-motion`.
9. No photography, no illustration, no icon system beyond what's listed in section 10.
10. All example copy stays in the placeholder vocabulary – never a real name, metric, or claim.
11. No em dashes anywhere — en dashes, commas, colons, or restructured sentences only.
12. Nothing below 14px anywhere except legal microcopy (12px).
13. No section signs (§) anywhere on pages — write "section 7" or omit the pointer.
