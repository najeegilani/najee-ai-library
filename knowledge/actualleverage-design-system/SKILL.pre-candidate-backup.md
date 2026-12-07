---
name: applied-capacity-brand
description: "Use when designing or building Applied Capacity brand UI."
user-invocable: true
---

# Applied Capacity – Design System Spec

Complete machine-readable reference for the Applied Capacity design system. Built for a premium B2B advisory firm. Use this document as ground truth when designing or building anything under this brand – every token, rule, and component signature below is the current, shipped state of the system.

This skill is a visual and delivery specification, not proof that a component library, font files, or a particular project structure exists. Inspect available files and preserve the existing architecture before importing or modifying implementation details.

When the user invokes this skill without a task, ask what they want to create. Otherwise: establish the asset type, audience, purpose, primary next step, available evidence, and delivery format; preserve supplied approved content and distinguish evidence from examples; choose format-appropriate structure and surface pairings; build in the requested native format; then render, inspect, correct, and report only checks actually performed.

**Always carry placeholders forward.** Every metric, client name, and outcome in sample content is placeholder (`[–]` / `[EXAMPLE …]`). Never invent a real number or claim — keep the placeholder until the user supplies real, cleared copy.

## 1. Brand voice & content rules

- Tone: confident and editorial, not salesy. State what a step *does*, not how impressive it is ("Sequence the moves that free capacity fastest at lowest risk," never "Unlock unprecedented growth").
- Headlines: Title Case, built around exactly one bright-gold highlight word. Never ALL-CAPS (ALL-CAPS is reserved for small labels: eyebrows, badges, status chips, table headers, footer column titles).
- Body copy bolds the 2–4 words carrying the sentence's point – never italics, never exclamation marks.
- The one place voice loosens: the Fraunces-italic micro-line under a CTA – short, aside-like, e.g. *"Next decade, by design."*
- No second-person hard-sell ("Act now!"), no emoji anywhere, no invented superlatives, no exclamation points.
- CTA copy: short and concrete ("Talk to advisory," "Book diagnostic") – never vague verbs ("Submit," "Learn more").
- **All example content is placeholder.** Never state a real client name, metric, or outcome without cleared evidence. Use the established vocabulary: `[–]`, `[EXAMPLE METRIC]`, `[EXAMPLE CLIENT – SECTOR]`, `Example line – not a claim.` Drafts may use clearly labelled placeholders. Final public assets must replace placeholders with cleared evidence or omit the unsupported claim, metric, proof block, testimonial, logo strip, chart, or section. Label illustrative charts, modeled figures, and projected outcomes explicitly. Do not turn unknown data into zero or manufacture filler to satisfy a layout. At handoff, tell the user which unsupported sections were omitted and which remain as clearly labelled placeholders.
- Numbers are tabular everywhere (`font-variant-numeric: tabular-nums`).
- Every HTML file declares `<meta charset="utf-8">`.
- **No em dashes anywhere** (—, U+2014) — in copy, labels, headings, or placeholders. Use en dashes (–, U+2013), commas, colons, or restructure the sentence. Placeholder vocabulary uses `[–]` and `[EXAMPLE CLIENT – SECTOR]`.

## 2. Color tokens (`tokens/colors.css`)

### Base palette
| Token | Value | Role |
|---|---|---|
| `--green-forest` | `#0D3625` | Primary shell – nav, hero, footer, dense bands |
| `--green-deep` | `#0A2A1C` | Nested-on-green surfaces |
| `--green-mid` | `#13402B` | Hover state for on-green surfaces |
| `--lime` | `#D5FA9C` | Pistachio lime. Primary CTAs + positive status ONLY – never body text, headlines, or backgrounds |
| `--gold-champagne` | `#C1A45A` | Eyebrows, labels, rules, step numerals, badge outlines |
| `--gold-bright` | `#E3D06B` | Exactly one headline highlight word per hero/section |
| `--cream` | `#F0EAE9` | Light/proof section background |
| `--paper` | `#FFFFFF` | Card surface |
| `--ink` | `#1D1B1D` | Primary text on light surfaces |
| `--ink-secondary` | `#575357` | Supporting text on cream or paper |
| `--ink-muted` | `#686268` | Captions and metadata on cream or paper |
| `--gold-readable` | `#756020` | Gold-toned labels/highlights on cream or paper |

### Surface-local roles

Choose foreground roles with their actual surface, including nested cards and interaction states. Do not use a broad ancestor selector that lets a nested light card inherit white text or gold-on-green links.

| Actual surface | Primary | Supporting text | Caption / metadata | Label / highlight |
|---|---|---|---|---|
| Forest, deep, or mid green | `rgba(255,255,255,.92)` | `rgba(255,255,255,.72)` | `rgba(255,255,255,.55)` | champagne / bright gold |
| Cream or paper | ink | ink-secondary | ink-muted | gold-readable |
| Lime action | action ink | none | avoid ancillary text | action ink |

Bind component-local roles such as `--surface`, `--text`, `--text-secondary`, `--text-muted`, `--label`, `--highlight`, `--link`, `--focus`, and `--hairline` to the component's actual surface. A paper card inside a green section must explicitly reset to the light-surface roles.

Keep the named base tokens. Do not use `--accent-label`, `--accent-highlight`, or `--text-on-cream-tertiary` as global aliases: their safe values depend on the actual surface. Existing `onGreen` props may remain only when they explicitly select the component surface.

### Contrast and surface rules

- Ordinary text, captions, labels, placeholders, and enabled CTA states require at least **4.5:1** against the final composited background. Large text may use **3:1** only at 24 CSS px regular or 18.67 CSS px bold and above. Functional non-text indicators require **3:1** against adjacent colors.
- Bright gold, champagne, lime, and info mint are not text colors on cream or paper. On light surfaces use `--gold-readable` for gold-toned labels/highlights, or keep the content monochrome.
- Lime is reserved for primary actions, positive-status accents, and selection treatment with action-ink text. Do not use it as decorative glow, chart series, card-hover borders, progress bars, or general backgrounds.
- Use two surface families, dark green and warm light. Avoid unnecessary color banding. This is not a literal two-color-per-viewport limit.
- Measure text against the least favorable final background. Text over glows, translucent glass, or images needs an opaque surface if contrast cannot be established.
- Focus indicators are functional: use a contrasting 2px or thicker outline when needed, outside the component without clipping. Decorative 1px border conventions do not limit focus rings.
- Quiet hairlines are decorative only; they cannot be the sole way to identify an input, selected state, error, or success state. Pair color with text or another non-color signal.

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
### Format-specific type defaults

| Role | Web default | Native slides, 16:9 | Print documents |
|---|---|---|---|
| Main title | `clamp(40px,4.8vw,62px)` | 36–44pt | 26–34pt |
| Section title | `clamp(30px,3.4vw,44px)` | 28–34pt | 18–24pt |
| Card/subheading | `clamp(22px,2.2vw,28px)` | 22–26pt | 13–16pt |
| Body | 16px; lead 19px | 20–24pt | 10.5–12pt |
| Labels/captions | 14px minimum | 16–18pt; sources 12–14pt | 9–10pt |
| Legal/source only | 12px minimum | 12pt minimum | 8pt minimum |

Typography is format-specific. The 14px readability floor applies to web UI and browser artifacts. Native slides and print documents use their format-specific point-size defaults. Do not mechanically convert CSS pixels to points: inspect the output at its intended reading size. If content overflows, edit, reflow, split content, or add pages/slides. Do not reduce normal body text below the format default simply to make it fit.

**Web rules**: every display headline (Hero h1, every section h2/h3) is conventional Title Case with `text-transform:none` — never ALL-CAPS, no exceptions. ALL-CAPS is reserved strictly for small labels (Eyebrow, Badge, StatusChip, marquee items, footer column titles, table headers). Fraunces italic never appears in headlines or body paragraphs – CTA micro-lines and pull-quotes only. Web body uses a 16px floor and 1.6 leading; prose normally measures ~45–66ch. Web labels use a 14px floor and legal microcopy a 12px floor. Use 1.15 leading for wrapping display headlines that would otherwise collide. Do not letter-space paragraphs; use real heading styles and native document styles where available.

## 4. Spacing (`tokens/spacing.css`)

Use a 4px base with an 8px main rhythm for web layouts:
```
--space-1:4px  --space-2:8px  --space-3:12px  --space-4:16px  --space-5:24px
--space-6:32px --space-7:40px --space-8:48px  --space-9:64px  --space-10:80px
--space-11:96px --space-12:128px
--space-section: clamp(72px,9vw,110px);        --space-section-dense: clamp(56px,6vw,96px);
--layout-max: 1200px;                           --gutter: clamp(20px,4vw,48px);
```
Preserve the intended proportional rhythm in slides and documents rather than mechanically converting pixels to points.
Sections are separated by background-color contrast, never a divider line. Max content width 1200px (`.ac-container`), fluid gutter.

## 5. Radius, border & shadow (`tokens/radius.css`)

Exactly four radii, no others:
```
--radius-pill: 999px    (buttons, badges, chips, step pills)
--radius-card: 14px     (cards, panels)
--radius-control: 10px  (form controls)
--radius-table: 0px     (tables)
--border-width: 1px     (all borders – hairlines only, never thicker)
--shadow-overlay: 0 24px 64px rgba(10,20,15,.28)   (modal/overlay – one of two shadow exceptions)
```
**No drop shadows on cards, ever.** Cards are a 1px hairline border on a flat surface; hover state lifts via `transform`, never `box-shadow`. The only two shadow exceptions in the system: `--shadow-overlay` (modals/overlays) and the sticky nav bar's soft floating shadow (part of its liquid-glass treatment, see §7).

## 6. Motion (`tokens/motion.css`)

### Capability ticker policy

Prefer a static capability strip. Reports, case studies, one-pagers, slides, decks, print, reduced-motion contexts, and coarse pointers use the static readable strip only. An automatic ticker is permitted only on a marketing landing page where it materially improves the composition; it must never carry essential information.

For an allowed ticker, use a duplicated visual track driven by `requestAnimationFrame`. Measure the complete repeat unit after fonts and layout settle, including item gaps; do not assume `scrollWidth / 2` is seamless. Reset exactly at the measured repeat width and verify in-browser that the computed transform changes and loops without a visible jump. Hide duplicate visual content from assistive technology and ensure it contains no duplicate focusable controls.

Provide an operable Pause motion / Resume motion control. Pause automatically on hover and keyboard focus. At startup and on every `prefers-reduced-motion` change, cancel animation frames, remove listeners, reset transforms, and show the static readable strip. Preserve an explicit user pause choice across preference changes and never create duplicate loops or listeners when restarting.

```
--motion-color: 120ms ease;                 --motion-transform: 200ms ease;
--motion-fade-rise: 420ms cubic-bezier(.2,.8,.2,1);
--ease-standard: cubic-bezier(.2,.8,.2,1);
--rise-hover: -2px;                         --rise-hover-lg: -4px;
--motion-ambient: 8s ease-in-out infinite;  (hero glow pulse)
--motion-marquee: 28s linear infinite;      (capability ticker loop)
```
All motion is optional. Use transform/opacity for movement and short color/border-color transitions for state feedback; use 120–300ms interaction durations and the named 8s ambient pulse only where it materially improves the composition. Do not use motion to carry essential meaning. Respect `prefers-reduced-motion: reduce` at startup and when it changes: CSS duration overrides alone do not stop JavaScript loops, so gate loops with `matchMedia`, cancel frames, remove listeners, and reset transforms. Avoid invisible content waiting for an entrance animation.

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

### Evidence-first visual policy

Default visual language is editorial typography, purposeful charts, workflow diagrams, evidence panels, and genuine product or user-supplied screenshots when they clarify the work. These visuals must support the message, not fill empty space.

### Internal visual-production routing

`applied-capacity-brand` is the only user-facing entry point for Applied Capacity work. The agent determines and loads any specialist capability silently when needed; the user does not need to know, select, or repeat skill names.

- For workflow diagrams, flowcharts, systems maps, timelines, and charts: use the diagram-design method internally for semantic-pattern selection, visual type, layout grammar, connector geometry, accessible SVG/HTML, and structural checks; then apply this skill as the final authority for Applied Capacity colors, typography, surfaces, evidence policy, and contrast.
- For websites, decks, documents, or exports: use the format-appropriate production and verification method internally, while this skill remains the final authority for brand and delivery requirements.
- If a specialist convention conflicts with this skill, retain its structural/accessibility rule but apply the closest compliant Applied Capacity visual treatment. Never ship a specialist tool's default palette, fonts, radii, shadow treatment, or generic branding.

Charts must use direct labels or other non-color-only distinctions, readable encodings, units, a time period, source/context, and honest axes. Clearly label illustrative, modeled, or projected data. Screenshots and evidence visuals must be genuine, legible, and contextualized.

Do not use decorative stock photography, generic SaaS illustrations, ornamental imagery, giant ghost numerals, decorative alphabet markers, background wordmarks, pinstripes, or hard grid lines. Do not use any imagery simply to make a section feel occupied.

### Approved motifs only
- Gold-only hero ambient glow: 2–3 layered gold `radial-gradient`s at restrained opacity, blurred 40–50px, with one optional 8s pulse (`--motion-ambient`). It is permitted only on full marketing pages, stays behind readable content, and must be omitted if it compromises contrast. Lime is never ambient or decorative.
- Cursor aurora is never hero-wide. It may appear only inside an optional right-side `HeroEvidenceCard` when that card has credible proof, a meaningful process state, or a concise explanatory signal. Use a gold-only card-scoped radial sheen behind its content; calculate pointer position relative to the card, clip it to the card radius, and omit it from case studies, reports, diagnostics, prospect-facing one-pagers, print, native slides, reduced-motion contexts, and coarse pointers. If the hero has no useful card content, omit both the card and cursor effect.
- 24px dot-grain texture on cream sections and body (`radial-gradient(circle at 1px 1px, rgba(29,27,29,.03) 1px, rgba(29,27,29,.02) 1.6px, transparent 1.6px)`, `background-size: 24px 24px`) – reads as paper, not a pattern.
- Full-bleed capability marquee band on deep green.
- Ghost section numerals are deprecated. Do not add giant background numerals or watermark numbers by default. Prefer clear section hierarchy, whitespace, and surface contrast.
- Sticky nav bar liquid glass: translucent forest-green gradient, heavy backdrop blur + saturate, inset top highlight, soft floating shadow – the system's second approved shadow exception. For exploratory marketing pages and long-form landing pages, it may contract into a floating pill after 24px of scroll. Do not introduce this variant into a locked control or existing production page unless the brief requests it.

## 8. Base rules (`tokens/base.css`)

- `.ac-container` – max-width 1200px, centered, fluid gutter padding, `position:relative;z-index:1` (sits above decorative layers).
- `.ac-section` / `.ac-section-dense` – section padding rhythm, `position:relative;overflow:hidden` (preserves section boundaries and clips decorative ambient layers such as glows).
- `.ac-on-green` / `.ac-on-green-nested` / `.ac-on-cream` – surface + text-color utility classes (cream carries the paper grain).
- Links: `color:var(--green-forest)` with hairline underline (`.ac-on-green a` swaps to gold); focus rings are 2px gold/green with 2px offset. Apply interactive focus treatment only to native interactive elements or elements that are genuinely actionable; do not add focusability to static cards or panels.
- `.ac-eyebrow` – semibold label, uppercase, `--tracking-label`, gold.
- `::selection` – lime background, dark ink text.
- `.ac-visually-hidden` – standard sr-only clip pattern.

## 8.1 Current photosynthesis control

### Exact layout values

The current control keeps navigation and all non-hero section spacing unchanged. The hero uses a modestly reduced entry offset and internal rhythm: `.ac-hero-inner` uses `gap:52px`, top padding `clamp(52px,7.5vw,104px)`, bottom padding `clamp(64px,8vw,100px)`, the headline uses `20px` vertical margins, and the hero body uses `30px` bottom margin. These values are intentionally scoped to the hero so they do not alter the spacing rhythm of Sections 01–06, Section 04 framing, or downstream rhythm. The navigation bar remains structurally unchanged.

Current control watermark policy: `.ac-ghost` elements are hidden. Do not add giant background section numerals by default; use section headings, surface contrast, and whitespace for hierarchy.

### Current Section 05 H treatment

Section 05 uses consistent white cards with no visible decorative alphabet markers, a two-column rhythm, and a restrained gold vertical signal edge. On hover and keyboard focus, the edge expands and the heading may move with transform lift. Supporting copy must remain readable and accessible on keyboard focus.

### Reference artifacts

These references apply only when revising the named photosynthesis control or its companion presentation. They are not mandatory references for unrelated Applied Capacity builds.

- Permanent control: `https://astral-atlas-gqqq.here.now/`
- Local control source: `C:\hermes\appliedcapacity-design\experiments\science-photosynthesis-experiment-h.html`
- Companion presentation: `https://cozy-haven-e6kd.here.now/`
- The companion deck is a self-contained 13-slide HTML deck. Preserve the same tokens and include keyboard navigation, overview mode, fullscreen support, responsive behavior, and print styling.

### Format playbooks

**Landing pages and websites:** Use semantic heading hierarchy, landmarks, meaningful links, keyboard operation, and descriptive alt text for informative images. Use one `h1` per page. Build static HTML/CSS for browser prototypes and the project's real stack for production web work.

**Case studies, reports, and one-pagers:** Lead with the problem and resulting behavior, then context/constraints, intervention, evidence, and next step. Distinguish observed outcomes from projections and examples. For PDF/DOCX, select A4 or Letter from the brief or state the assumption; use real text, semantic headings, intentional page layouts, consistent running headers/page numbers for multi-page reports, and deliberate table/page-break handling.

**Slides and pitch decks:** Default to 16:9, 13.333×7.5in unless requested otherwise. Use a consistent grid and safe margins. Each slide makes one point with an assertion title, supporting evidence, and clear reading order. For PPTX, keep text, shapes, charts, and tables editable where feasible and inspect native rendering. For HTML decks, provide keyboard navigation, progress, overview, responsive controls, optional fullscreen, and one-slide-per-page print styling.

**Other branded assets:** Use requested dimensions, channel safe areas, and delivery formats. Apply the same hierarchy and surface pairings at final viewing size; do not mechanically inherit website spacing or type sizes into social, email, or spreadsheet artifacts.

### Acceptance: render, inspect, fix

Check the actual deliverable, not just its source. Apply only checks relevant to the requested artifact: a static browser prototype does not need PPTX export checks, and a PPTX does not need responsive-web checks.

- Preserve supplied facts, identify placeholders, and do not fabricate evidence.
- Inspect final layout at target sizes: no clipped essential text, overlaps, accidental blank pages, unreadable diagrams, or cramped action labels.
- For web artifacts, inspect 320, 375/390, 768, and 1440 CSS px plus 200% text enlargement/zoom, fallback fonts, long content, keyboard order/focus, real CTA destinations, anchors, menus, forms, and selected/disabled states as applicable.
- For PDF, PPTX, and DOCX, open/render the actual export and verify dimensions, pagination, fonts, links, page/slide count, and editability where relevant.
- Verify reduced-motion behavior for any motion that is present. Distinguish an unwired prototype from a production-ready deliverable.
- Review at reading size and thumbnail scale for focal point, alignment, balanced density, evidence readability, and restrained accents.

For print, remove sticky navigation, animation, cursor effects, and interactive-only chrome. Inspect with background graphics disabled: no white-on-white text or disappearing data. Preserve a readable URL or contact route when interaction is unavailable.

Do not finalize with a known broken CTA, contrast failure, clipped essential text, unsupported claim, or wrong file format. If a required destination, content item, or rendering environment is unavailable, deliver a clearly labelled draft with that specific limitation. At handoff, name delivered files, material assumptions, checks performed, and unresolved issues.

## 9. Components

These are reusable visual and behavioral roles, not proof that source files or APIs exist. When an existing component library is present, inspect its implementation and types before changing consumers. When it is absent, build only the minimum format-appropriate structure required for the requested asset. Use `ac-` class names in new standalone web artifacts.

### buttons/
**`Button`** – `{ variant?: 'primary'|'secondary'|'ghost'; size?: 'md'|'sm'; onGreen?: boolean; disabled?: boolean; onClick?: ()=>void; type?: 'button'|'submit'; children?: ReactNode; className?: string }`. primary = lime fill (actions only); secondary = outline; ghost = text-only for on-green contexts. Label is 16px (sm variant 14px), pill radius, 16px 32px padding, lime fill + `#1A2E1F` ink on primary.

### labels/
- **`Badge`** – `{ children?; onGreen?: boolean; className?: string }`
- **`Eyebrow`** – `{ children?; onGreen?: boolean; withRule?: boolean (28px gold rule prefix); className?: string }`
- **`StatusChip`** – `{ children?; tone?: 'positive'|'neutral'|'info'; onCream?: boolean; className?: string }`

### navigation/
- **`Nav`** – `{ onGreen?: boolean; links?: string[]; ctaLabel?: string; onLinkClick?: (label:string)=>void; onCtaClick?: ()=>void; className?: string }`. Wordmark is text-only ("AppliedCapacity", no icon/mark). Use the sticky liquid-glass treatment only for qualifying web pages: `position:sticky;top:0;z-index:100;background:linear-gradient(180deg,rgba(19,64,43,.55),rgba(13,54,37,.75));backdrop-filter:blur(22px) saturate(160%);border-bottom:1px solid var(--border-on-green);box-shadow:inset 0 1px 0 rgba(255,255,255,.10),0 16px 32px -20px rgba(10,20,15,.35)`. The centered floating-pill variant is optional and limited to long-form marketing pages when the brief calls for it. Toggle `.is-scrolled` only after `window.scrollY > 24`; it sets `top:14px;width:min(calc(100% - 32px),1160px);margin:0 auto;border:1px solid rgba(255,255,255,.14);border-radius:var(--radius-pill);background:linear-gradient(180deg,rgba(19,64,43,.72),rgba(13,54,37,.88));box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 18px 40px -18px rgba(10,20,15,.55)`. Use eased transitions, never a snapped state change. Omit sticky/floating navigation from print, slides, documents, and interactive tools unless it is part of the requested web artifact.

**Section links:** On a single-page build with four or more substantive jumpable sections, include at least 3–4 semantic section links between the wordmark and CTA. With two or three substantial sections, include them only when they materially improve navigation. Use matching content-based IDs such as `#situation`, `#build`, or `#workflow`, never generic numbered IDs. Set `scroll-margin-top:96px` on linked sections. Hide the link row at the mobile breakpoint while keeping the primary CTA visible. This rule does not apply to short pages, focused campaign pages, interactive tools, slide decks, or intentionally minimal prototypes.

- **`ScrollProgress`** – `{ className?: string }`. Optional orientation UI for long, scroll-led marketing pages, case studies, and reports. Fixed 3px top rail: `position:fixed;top:0;left:0;height:3px;z-index:200;background:linear-gradient(90deg,var(--gold-readable),var(--gold-bright))`. Set its width from `(scrollTop / (scrollHeight - clientHeight)) * 100`, guarding against zero scrollable height. Omit it from short pages, interactive tools, print, slides, and static/reduced-motion contexts. Schedule scroll work through one passive scroll listener and `requestAnimationFrame`; update nav and progress independently, so neither state is derived from the other.

### hero/
**`Hero`** – `{ badgeText?; headlinePrefix?; headlineHighlight?; headlineSuffix?; bodySegments?: {text,bold?}[]; primaryCtaLabel?; secondaryCtaLabel?; microLine?; steps?: {title,desc}[]; outcomeLabel?; outcomeValue?; evidenceCard?; ambientGlow?: boolean }`. A content-adaptive opening region, not a required landing-page template. Start with a clear Title Case headline and sufficient supporting context. Add an eyebrow, one meaningful highlighted phrase, primary CTA, secondary CTA, Fraunces micro-line, `HeroEvidenceCard`, or ambient glow only when each materially improves the specific asset. Never add a second CTA, micro-line, proof card, or empty right-side space merely to fill a composition.

For full marketing pages, the complete conversion composition may be appropriate: eyebrow → headline with at most one gold highlight → supporting copy → CTA(s) → optional micro-line → optional right-side evidence card. Gold-only ambient glow is optional, limited to this context, and requires final composited-background contrast validation. Reports, case studies, decks, tools, and print default to a quiet editorial title block: no forced CTA pair, ambient glow, cursor effect, sticky web chrome, or empty card slot. The only permitted hero cursor effect is the gold-only, card-scoped sheen inside a qualifying `HeroEvidenceCard`.

### cards/
- **`StatCard`** – `{ label?; value?; caption?; onGreen?; className? }`
- **`CaseStudyCard`** – `{ clientLabel?; summary?; tags?: string[]; outcomeLabel?; outcomeValue?; onGreen?; className? }`
- **`PipelineCard`** – `{ title?; stage?; meta?: {key,value}[]; onGreen?; className? }`
- **`ReferenceCard`** – `{ quote?; attribution?; onGreen?; className? }`
- **`HeroEvidenceCard`** – Optional right-side hero card, rendered only when credible evidence, a meaningful process state, or a concise explanatory signal materially improves the hero. Composition: uppercase eyebrow, one dominant metric/process-state/outcome line, one short factual explanation, and optional restrained index or factual micro-status. Use a paper or translucent dark-green surface, `--radius-card`, 1px surface-appropriate hairline, 28–32px desktop padding, and no drop shadow. On paper, use `--gold-readable` for labels; on dark surfaces, use champagne or bright gold. Stack below hero copy on narrow screens and disable cursor tracking. For unsupported proof, omit the card from final work or use clearly labelled draft placeholders.
- **`GlareCard`** – Generic optional card-scoped radial sheen (600px circle). Set `--mx`/`--my` on `pointermove` relative to the card's own bounding rectangle, never the viewport or parent hero. Keep it behind text, clipped to the card radius, and fade it only on `:hover`; disable it for reduced motion, coarse pointers, print, and native slides. `HeroEvidenceCard` is the only permitted hero use of this effect.
- All cards (`.ac-card`): static cards are not interactive and must not receive `tabindex` merely for styling. Linked or actionable cards use a semantic `<a>` or `<button>` wrapper. On paper, interactive-card hover and `:focus-visible` may use `--rise-hover-lg` (-4px) plus a `--gold-readable` border shift; on dark green, use champagne or bright gold. Provide a visible 2px focus ring with offset and do not rely on color alone: the focus ring and state change must remain perceptible. Lime is reserved for primary actions, selected cards, and genuine positive-status indicators, never generic card hover. Disable nonessential lift on coarse pointers and reduced-motion contexts. No drop shadows. For ordered or process-oriented card groups, use a consistent surface and restrained directional accent.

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
**`Footer`** – `{ tagline?; columns?: {title,links}[]; legalText?; legalLinks?: string[]; className? }`. Forest-green shell, text-only wordmark, footer columns, and legal row. Do not add a giant low-opacity watermark mark by default. A large low-opacity wordmark is permitted only when specifically requested for a branded campaign page or presentation closing slide; it must not compete with legal or navigation content.

### marquee/
**`CapabilityMarquee`** – `{ items?: string[]; className? }`. Default to a static readable strip. An automatic ticker is permitted only for qualifying marketing landing pages and follows the capability ticker policy in §6: duplicated visual track, verified measured loop, pause/resume control, hover/focus pause, assistive-technology-safe duplicates, and static presentation under reduced motion, coarse pointers, print, and native slides.

### numerals/
**`GhostNumeral`** – Deprecated. Do not add giant background numerals or watermark numbers by default. Prefer clear section headings, whitespace, and surface contrast instead.

### bento/
**`BentoGrid`** – `{ tiles?: {eyebrow?: string; title?: string; body?: string; meta?: string; size?: 'normal'|'wide'|'tall'; tone?: 'green'|'white'}[]; className? }`. Optional evidence-led layout, never a default section filler. Use mixed tile sizes only when the content hierarchy benefits from them. A tile may use a concise semantic eyebrow, actual stage name, supported metric/status, or no marker; decorative corner letters and alphabet markers are prohibited. Flat 1px hairline cards use transform lift and a surface-appropriate gold border shift on hover/focus: `--gold-readable` on paper, champagne or bright gold on dark green. Lime is never a decorative hover border. Prefer a normal card group, evidence panel, chart, or diagram when it communicates the content more clearly.

## 10. Iconography

No icon system, icon font, or SVG sprite. Icon use is intentionally near-zero:
- Comparison-panel check/x marks: hand-drawn inline SVG strokes (2px, round caps).
- Select caret, workflow connector chevron: pure CSS (rotated border corners).
- Status chips: plain CSS dot.
- No emoji anywhere.
- Wordmark is text-only – "AppliedCapacity" (no space), League Spartan 800, no icon or mark.

## 11. Implementation and component conventions

This skill defines a visual system, not a required repository structure. Before importing fonts, components, tokens, or styles, inspect the available project files and preserve the existing architecture. Named components are reusable visual and behavioral roles, not proof that source files or APIs exist.

Use static HTML for browser prototypes, the project's real stack for production web work, native editable slides for PPTX requests, and proper page-layout tools for document requests. An HTML preview is not a substitute for the requested file format.

When an existing component library is present, inspect its implementation and types before changing consumers. When it is absent, build only the minimum format-appropriate structure required for the requested asset. Do not generate `.jsx`, `.d.ts`, CSS, font, or specimen files merely because a former convention described them.

## 12. Hard constraints (do not violate)

1. Only forest green (`--green-forest`) for the primary shell; lime is reserved for primary CTAs, positive status, and selection treatment only – never decorative.
2. Use the dark-green and warm-light surface families deliberately. Limit the simultaneous surface count to what preserves hierarchy and readability; do not impose a literal two-background limit when the content requires an accessible inset panel or evidence card.
3. No drop shadows on cards – hairline border + transform-lift only. Two exceptions: `--shadow-overlay` for modals/overlays, and the sticky nav bar's liquid-glass shadow.
4. Exactly four radii: 999 / 14 / 10 / 0px.
5. Exactly one border width: 1px.
6. Fraunces italic never in headlines or body – CTA micro-lines and pull-quotes only.
7. ALL-CAPS never in headlines/body – small labels only.
8. Motion never carries essential meaning. Honor reduced-motion at startup and on live preference changes: cancel JavaScript loops, remove listeners, reset transforms, and use static readable alternatives where required.
9. No decorative stock photography, generic illustration, ornamental imagery, or icon system beyond what §10 lists. Purposeful workflow diagrams, honest charts, genuine product screenshots, and user-supplied evidence are allowed when they clarify the work; use the internal visual-production routing in §7 so Applied Capacity remains the final visual authority.
10. All example copy stays in the placeholder vocabulary – never a real name, metric, or claim.
11. No em dashes anywhere — en dashes, commas, colons, or restructured sentences only.
12. Nothing below 14px anywhere except legal microcopy (12px).
