# Style notes: Every Layout, and what we will follow

Inspected 17 November 2026, Asia/Karachi, from the live page https://every-layout.dev/rudiments/boxes/ and its only stylesheet, https://every-layout.dev/css/styles.css. Computed sizes were measured in a 1440 by 900 desktop viewport and a 375-wide mobile viewport. This is a plan, not a built page.

The aim is to follow this design honestly: the same typographic roles, colors, measure, sidebar, notes, and diagram language. We will not copy Every Layout's logo, paywall banner, checkout panel, or "editions" button. Those are their site chrome, not the teaching layout Najee approved.

## Fonts, as they really are

Every Layout defines four font roles as CSS variables. Only one file is self-hosted by them. The other three are system stacks.

### 1. Special / headings: Barlow Condensed Bold

- CSS: `--font-special: Barlow Condensed, Helvetica, sans-serif`
- They self-host a single face: `/css/lib/fonts/barlowcondensed-bold.woff2` (and a `.woff` fallback)
- `@font-face` sets `font-weight: 700` and `font-style: normal` only. No regular, italic, or other widths are loaded.
- The file's name table: "Barlow Condensed Bold", PostScript name `BarlowCondensed-Bold`, version 1.408, copyright "2017 The Barlow Project Authors (https://github.com/jpt/barlow)", license URL `http://scripts.sil.org/OFL`

Used for: `h1` to `h4` (weight 700, `hyphens: auto`, tighter line height), nav section titles, the menu button, pull-quote highlights, and a few labels. Nav section titles are also `text-transform: uppercase`. Body headings in the article are not uppercase.

**Decision: self-host this exact family and weight.** It is free, under the SIL Open Font License. We will use official files from the Barlow project (not permanently hotlink Every Layout's copies), keep the reserved name "Barlow Condensed", and ship `woff2` plus a `woff` fallback. We do not need other weights.

### 2. Plain / body: Helvetica Neue

- CSS: `--font-plain: Helvetica Neue, Helvetica, Arial, sans-serif`
- Set on `:root`, so body text, lists, nav *links*, notes, and captions all use this stack. Nav links are Helvetica Neue at weight 700, not Barlow.
- Nothing is self-hosted. If the device has Helvetica Neue (typical on Apple), that is what you see. Otherwise the browser falls through to Helvetica, then Arial, then the generic sans.

**Helvetica Neue is a paid, proprietary Linotype/Monotype face. We cannot legally self-host it.**

**Decision:** keep `"Helvetica Neue", Helvetica, Arial` first in the stack, so Apple machines get the same face Every Layout specifies, which is likely what Najee saw and liked. Then self-host **TeX Gyre Heros** as the next fallback, then `sans-serif`.

TeX Gyre Heros is a well-known open Helvetica stand-in, derived from URW Nimbus Sans, under the GUST Font License (a free license based on the LPPL). It is the closest freely licensed match I am confident naming. It is not identical to Helvetica Neue, especially at the bold weight and in some letter shapes, but it is closer than Inter, IBM Plex Sans, or Source Sans 3, which we will not use for body text here.

We will not use IBM Plex Sans for this guide, even though earlier instructionals did. Najee approved this template for its fonts.

### 3. Mono / code: Menlo

- CSS: `--font-mono: Menlo, Courier, Courier New, Andale Mono, monospace`
- Used for inline `code`, block `pre code`, and some form UI we will not need.
- Inline code: same color as the body, no background, `font-size: 0.85em`.
- Code blocks: `pre code` is a block with background `#050505`, light text, padding `--s1`, horizontal scroll, line-height 1.4. Syntax colors are greys only (comments `#cecece`, punctuation `#fefefe`, and similar mid greys). Not a rainbow theme.

**Menlo is an Apple face and is not free to self-host.** It was based on Bitstream Vera Sans Mono, which continues as DejaVu Sans Mono.

**Decision:** keep `Menlo, Monaco, "Cascadia Mono", "Segoe UI Mono"` first for system closeness, then self-host **DejaVu Sans Mono** (DejaVu Fonts License, free), then `monospace`. DejaVu is the closest free lineage, not a fashionable coding font. We will not use a colorful or highly stylized mono.

### 4. Serif: Georgia, almost unused in the docs

- CSS: `--font-serif: Georgia, serif`
- In this stylesheet it is applied only to `.checkout-panel h2+p`, a marketing blurb, not to the article body, headings, or notes.

**Decision: do not use a serif in this guide.** Georgia is also proprietary, and introducing it would change the teaching pages Najee approved. If a serif ever became necessary, we would say so and pick an open substitute then. It is not necessary now.

## Colors

From `:root`, and measured as computed values:

| Token | Specified | Computed |
|---|---|---|
| `--color-dark` | `#050505` | `rgb(5, 5, 5)` |
| `--color-darkish` | `#404040` |  |
| `--color-mid` | `grey` | CSS `grey`, `#808080` |
| `--color-lightish` | `#e6e6e6` |  |
| `--color-light` | `#fafafa` | `rgb(250, 250, 250)` |

Page background is `--color-light`. Text is `--color-dark`. There is no accent color and no blue links. Focus rings are `--border-thin solid var(--color-mid)` with a matching offset. Table cells use a thin current-color border. Keyboard `<kbd>` inverts to light text on dark.

**Links in the article inherit the body color and are underlined.** Nav links are bold, not underlined, and underline only on hover. The current nav item is not underlined and is marked with a small right-pointing triangle plus `text-indent: -1em`.

This is a deliberate departure from the earlier "plain blue links only" instructional default. Najee approved this template's design, so article links will stay near-black and underlined, not blue.

## Size, measure, and rhythm

Root font size is fluid: `font-size: calc(.333vw + 1em)` on `:root` (the `1em` is the browser default, 16px).

- At 1440px wide: about **20.8px**
- At 375px wide: about **17.25px**

Root line-height is `--ratio: 1.4`. The article `main` tightens body copy to **line-height: 1.5** (about 31.2px on desktop). Headings use `--line-height-small`, which is `0.8 * 1.4` = 1.12.

A modular scale uses `--s-5` through `--s5`, each a `clamp()` so spacing and headings grow with the viewport. At 1440px, computed values were:

| Token | Role | About |
|---|---|---|
| `--s-5` | thin border | 6.9px |
| `--s-2` | thick border; tight nav gaps | 13.3px |
| `--s-1` | small text, captions, tighter paragraph gaps | 16.6px |
| `--s0` | 1rem | 20.8px |
| `--s1` | h4; code-block padding | 29.3px |
| `--s2` | h3; nav section titles; sidebar padding | 41.1px |
| `--s3` | h2; default block spacing | 58.0px |
| `--s4` | h1 | 81.8px |
| `--s5` | unused in the article | 115.4px |

Heading sizes: `h1` is `--s4` (~82px desktop, ~42px on a narrow phone), `h2` is `--s3`, `h3` is `--s2`, `h4` is `--s1`. All heading faces are Barlow Condensed Bold.

**Measure:** a `--measure: 65ch` token exists, but the article column does not use it. `main > *` and `footer` are capped at **`max-width: 35rem`** and centered in the main pane. At 1440px that is about **728px**. We will use the same 35rem cap.

Vertical rhythm: adjacent siblings in `main` get `margin-top: var(--s3)` (a large step, equal to the h2 size). Consecutive paragraphs are tighter: `main p + p` uses `--s-1`. Lists inside main or a note are indented `2em`.

## The left index and page shell

This is Every Layout's own "Sidebar" composition.

- A wrapper `.docs-page` is a wrapping flex row.
- The left column `.docs-header` has `flex-basis: 15rem` (about 312px at 1440), `flex-grow: 1`, padding `--s2`, and extra top padding `--s3`. It is outlined with a **dashed** line in the text color, `outline: var(--border-thin) dashed` (about 6px on desktop). That dashed vertical rule is the distinctive edge between nav and article.
- The right column `.docs-main` has `flex-basis: 0`, `flex-grow: 999`, and `min-width: 66%`. When the main pane would drop below two-thirds of the row, the sidebar wraps above the article. That is how it becomes a single column on small screens, without a separate "mobile layout" for the two panes.
- At **`max-width: 827px`**, and only when JavaScript has added `.with-js`, a full-width "Menu" button is shown and the nav is hidden until the button is expanded. We will do the same, with a no-JS fallback that leaves the nav visible.

Nav structure on the Boxes page:

- A logo (or, for us, a short wordmark) at the top
- A `<nav>` labelled for assistive tech
- Section titles as `h2`, Barlow Condensed, uppercase
- Lists with no bullets, small gaps (`--s-2` between items)
- Links are body-sans bold, no underline
- The active item uses `aria-current="true"` and a small triangle icon

We will map our outline onto those section titles (for example Beginner, Intermediate, The new beta, Pro, Claude Code, Limits), with in-page jump links, and mark the section in view where it is reasonable to do so.

The footer is a centered 35rem column. Every Layout prefixes it with the end-of-proof character `∎`. We can use a similarly quiet closer, without copying their copyright line.

## Notes

A note is `[class^="docs-note"]` (they use `class="docs-note"` and a warning modifier).

- Same type as the body
- A solid left bar of width `--s0` (about one rem) in the text color, plus matching left padding
- Nested siblings inside the note keep the large `--s3` gap
- The warning modifier replaces the solid bar with a diagonal repeating stripe (`border-image: repeating-linear-gradient(-25deg, ...)` in transparent and `--color-dark`)

No tinted background, no icon pills, no colored label chips. We will use the solid-bar note for ordinary caveats (plan limits, "this is not official"), and the striped warning for genuine conflicts or "do not do this" items, such as official pages disagreeing, or "do not upload secrets."

## Diagrams

On the Boxes page, diagrams are SVG files, each in a `[role="figure"]` wrapper (not a `<figure>` element). Images are full width of the 35rem column, centered. Captions, when present, sit underneath at `--s-1`.

The box-model SVG draws concentric rectangles with `stroke="currentColor"`, `fill="none"`, `stroke-width` about 5 on a large viewBox, and round caps and joins. Labels are outlined paths filled with `currentColor`, not live text, so they follow the page color. There is no extra fill color or drop shadow.

**Decision:** draw simple inline SVGs in that same language: near-black strokes on the page background, no decorative palette, labels either as SVG text in the body sans or as plain captions under the graphic. Keep them readable on a phone (the figure already shrinks with the column).

## What we will not copy

- Their logo, "editions" parallelogram link, or any checkout/paywall styling (including the one Georgia serif line)
- Small uppercase labels in the article body (nav section titles staying uppercase is part of this layout; we will not sprinkle uppercase micro-labels through the prose)
- Gratuitous italics. Their body uses `<em>` as true italics in Helvetica Neue; we will do the same only when the sentence needs emphasis, and never as a default heading style
- A colorful syntax theme
- A cream background

## Dark mode

Every Layout does not define a `prefers-color-scheme` dark theme. The approved look is the light page: `#fafafa` on `#050505`.

**Decision:** ship that light page as the default. Add a restrained dark inversion under `prefers-color-scheme: dark` so a phone at night is still readable: swap the dark and light tokens (`background #050505`, text `#fafafa`), keep the dashed sidebar and note bars in the text color, and give code blocks a slightly lifted dark grey so they do not disappear into the background. No second typography, no new accent.

## Planned layout, in plain words

A pale grey-white page (`#fafafa`) with almost-black text. A dashed vertical rule splits a narrow left index from a wider article column.

The left index holds a short wordmark and a list of sections with bold Helvetica-style links. Section headings in that index are compact, uppercase Barlow Condensed. On a wide screen the index stays on the left, about 15rem. On a narrower screen the article stacks under the index. Below 827px, a Menu button can collapse the list.

The article itself is a single centered column, 35rem at most, with a large condensed sans title, generous space between sections, and shorter gaps between paragraphs. Links look like the text, underlined. Warnings sit in the same column with a thick black left bar, or a striped bar when the warning is sharp. Code in a sentence is just a slightly smaller monospaced word, no chip. Code blocks are inverted: light monochrome type on near-black. Diagrams are simple black line SVGs in the same column.

Headings: self-hosted Barlow Condensed Bold. Body: Helvetica Neue when the system has it, otherwise self-hosted TeX Gyre Heros. Code: Menlo when the system has it, otherwise self-hosted DejaVu Sans Mono. No serif, no blue, no cream.

## Implementation tokens we should reuse

```css
:root {
  --font-plain: "Helvetica Neue", Helvetica, Arial, "TeX Gyre Heros", sans-serif;
  --font-special: "Barlow Condensed", Helvetica, sans-serif;
  --font-mono: Menlo, Monaco, "Cascadia Mono", "Segoe UI Mono", "DejaVu Sans Mono", monospace;
  --color-dark: #050505;
  --color-darkish: #404040;
  --color-lightish: #e6e6e6;
  --color-light: #fafafa;
  --color-mid: grey;
  --ratio: 1.4;
  --measure: 65ch; /* defined, but the column cap below is what we use */
  --s-5: clamp(0.33rem, 0.39rem + -0.29vw, 0.18rem);
  --s-4: clamp(0.41rem, 0.47rem + -0.31vw, 0.25rem);
  --s-3: clamp(0.51rem, 0.57rem + -0.31vw, 0.35rem);
  --s-2: clamp(0.64rem, 0.69rem + -0.27vw, 0.5rem);
  --s-1: clamp(0.8rem, 0.84rem + -0.18vw, 0.71rem);
  --s0: clamp(1rem, 1rem + 0vw, 1rem);
  --s1: clamp(1.25rem, 1.19rem + 0.32vw, 1.41rem);
  --s2: clamp(1.56rem, 1.39rem + 0.85vw, 2rem);
  --s3: clamp(1.95rem, 1.61rem + 1.7vw, 2.83rem);
  --s4: clamp(2.44rem, 1.83rem + 3.04vw, 4rem);
  --s5: clamp(3.05rem, 2.04rem + 5.07vw, 5.65rem);
  --line-height: var(--ratio);
  --line-height-small: calc(0.8 * var(--ratio));
  --border-thin: var(--s-5);
  --border-thick: var(--s-2);
  font-size: calc(.333vw + 1em);
  line-height: var(--ratio);
  font-family: var(--font-plain);
  background-color: var(--color-light);
  color: var(--color-dark);
}
```

Article column: `max-width: 35rem`. Sidebar: `flex-basis: 15rem`. Nav collapse: `827px`. Heading line-height: `var(--line-height-small)`. Body in `main`: `line-height: 1.5`.
