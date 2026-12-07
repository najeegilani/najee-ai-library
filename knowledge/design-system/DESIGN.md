---
name: Najee Gilani personal design system
version: 0.1.0
status: v0, provisional type
updated: 2026-10-26
modes:
  paper:
    label: Paper
    description: Light editorial mode. White page, near-black ink, cobalt accent.
    color-scheme: light
    colors:
      bg: "#FFFFFF"
      surface: "#F2F2F0"
      surface-2: "#E6E6E2"
      line: "#D4D4CF"
      line-strong: "#111214"
      text: "#111214"
      text-2: "#3A3B3F"
      muted: "#5E5F65"
      accent: "#1F3BFF"
      accent-hover: "#1630D6"
      on-accent: "#FFFFFF"
      link: "#1F3BFF"
      focus: "#1F3BFF"
      highlight: "#D7FF3A"
      on-highlight: "#111214"
      danger: "#B3261E"
      success: "#0B6E35"
      warning: "#7A4F00"
      danger-bg: "#FDECEA"
      success-bg: "#E7F6EC"
      warning-bg: "#FFF3D6"
      overlay: "rgba(17, 18, 20, 0.48)"
    shadows:
      raise: "0 1px 0 rgba(17, 18, 20, 0.06), 0 8px 24px -12px rgba(17, 18, 20, 0.18)"
      pop: "0 2px 0 rgba(17, 18, 20, 0.08), 0 24px 48px -16px rgba(17, 18, 20, 0.28)"
  ink:
    label: Ink
    description: Dark product mode. Near-black page, warm white text, lime accent.
    color-scheme: dark
    colors:
      bg: "#0D0E10"
      surface: "#17181C"
      surface-2: "#22242A"
      line: "#30323A"
      line-strong: "#F4F4F1"
      text: "#F4F4F1"
      text-2: "#C9CAC5"
      muted: "#9C9DA3"
      accent: "#D7FF3A"
      accent-hover: "#C4F01A"
      on-accent: "#0D0E10"
      link: "#D7FF3A"
      focus: "#D7FF3A"
      highlight: "#1F3BFF"
      on-highlight: "#FFFFFF"
      danger: "#FF7A6E"
      success: "#5FDB92"
      warning: "#FFC24A"
      danger-bg: "#3A1714"
      success-bg: "#0F2C1C"
      warning-bg: "#33270B"
      overlay: "rgba(0, 0, 0, 0.64)"
    shadows:
      raise: "0 1px 0 rgba(255, 255, 255, 0.04), 0 8px 24px -12px rgba(0, 0, 0, 0.6)"
      pop: "0 2px 0 rgba(255, 255, 255, 0.05), 0 24px 48px -16px rgba(0, 0, 0, 0.7)"
  signal:
    label: Signal
    description: Optional loud mode for one block per page. Cobalt field, white text, lime action.
    color-scheme: dark
    colors:
      bg: "#1F3BFF"
      surface: "#1A33E6"
      surface-2: "#152BC7"
      line: "#4D63FF"
      line-strong: "#FFFFFF"
      text: "#FFFFFF"
      text-2: "#E4E8FF"
      muted: "#D2D9FF"
      accent: "#D7FF3A"
      accent-hover: "#C4F01A"
      on-accent: "#0D0E10"
      link: "#FFFFFF"
      focus: "#D7FF3A"
      highlight: "#0D0E10"
      on-highlight: "#FFFFFF"
      danger: "#FFD3CE"
      success: "#CFFFE1"
      warning: "#FFE7A8"
      danger-bg: "#152BC7"
      success-bg: "#152BC7"
      warning-bg: "#152BC7"
      overlay: "rgba(13, 14, 16, 0.6)"
    shadows:
      raise: "0 8px 24px -12px rgba(13, 14, 16, 0.5)"
      pop: "0 24px 48px -16px rgba(13, 14, 16, 0.6)"
typography:
  status: PROVISIONAL
  default-pairing: grotesk
  pairings:
    grotesk:
      label: Bricolage Grotesque and Geist
      status: PROVISIONAL
      display: '"Bricolage Grotesque", "Geist", ui-sans-serif, system-ui, sans-serif'
      text: '"Geist", ui-sans-serif, system-ui, sans-serif'
      code: '"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace'
      display-weight: 800
      display-stretch: 88%
      display-tracking: -0.038em
      heading-weight: 700
    instrument:
      label: Instrument Sans and JetBrains Mono
      status: PROVISIONAL
      display: '"Instrument Sans", ui-sans-serif, system-ui, sans-serif'
      text: '"Instrument Sans", ui-sans-serif, system-ui, sans-serif'
      code: '"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace'
      display-weight: 700
      display-stretch: 100%
      display-tracking: -0.04em
      heading-weight: 650
    archivo:
      label: Archivo Expanded and Archivo
      status: PROVISIONAL
      display: '"Archivo", ui-sans-serif, system-ui, sans-serif'
      text: '"Archivo", ui-sans-serif, system-ui, sans-serif'
      code: '"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace'
      display-weight: 800
      display-stretch: 125%
      display-tracking: -0.035em
      heading-weight: 700
  fluid-range: { min-viewport: 390, max-viewport: 1440 }
  scale:
    display: { min: 56, max: 152, line-height: 0.92, role: display }
    h1: { min: 44, max: 96, line-height: 0.96, role: display }
    h2: { min: 34, max: 64, line-height: 1.0, role: display }
    h3: { min: 24, max: 32, line-height: 1.12, role: heading }
    h4: { min: 20, max: 22, line-height: 1.25, role: heading }
    lead: { min: 19, max: 23, line-height: 1.45, role: text }
    body: { min: 16, max: 17, line-height: 1.6, role: text }
    small: { min: 15, max: 15, line-height: 1.5, role: text }
    label: { min: 13, max: 14, line-height: 1.4, role: text }
    code: { min: 14, max: 14, line-height: 1.6, role: code }
spacing: { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 24, 6: 32, 7: 48, 8: 64, 9: 96, 10: 128, 11: 160 }
radius: { none: 0, xs: 4, sm: 8, md: 14, lg: 24, xl: 36, round: 999 }
motion:
  duration: { instant: 80, fast: 140, base: 220, slow: 380, scene: 900 }
  easing:
    out: cubic-bezier(0.2, 0.8, 0.2, 1)
    in-out: cubic-bezier(0.65, 0, 0.35, 1)
    snap: cubic-bezier(0.3, 1.4, 0.5, 1)
layout:
  max-width: 1320
  text-measure: 64ch
  gutter: { min: 20, max: 40 }
  columns: 12
breakpoints: { sm: 390, md: 768, lg: 1024, xl: 1440 }
targets: { touch-min: 44, control-height: 48, control-height-lg: 60 }
---

# Najee Gilani design system, v0

This file is the single source of truth. `scripts/tokens.mjs` turns the YAML above into `tokens.css` and `tokens.json`. Never edit `tokens.css` by hand. Change a value here, run `node scripts/tokens.mjs`, then re-render the examples.

## What this system is for

Najee builds AI automation services (outbound systems, speed-to-lead, cold email) and makes motion graphics. The system has to sell a service on a landing page, carry a case study, and survive being animated. It is loud on purpose. Big type and one hard accent do the work that gradients and decoration do on template sites.

## Modes

There are three named modes. Each one is a complete set of color tokens, and every component reads the same token names, so a section can switch modes with one attribute (`data-mode="paper"`).

- **Paper** is the light editorial mode. Use it for reading: case studies, FAQ, pricing detail.
- **Ink** is the dark product mode. Use it for product visuals, the hero, and anything that shows the service working.
- **Signal** is the loud mode. Use it at most once or twice per page, for the main call to action or one statement.

A page alternates Paper and Ink. Never put two Signal blocks next to each other.

## Color rules

1. One accent per mode. Paper uses cobalt `#1F3BFF`. Ink uses lime `#D7FF3A`. Signal uses lime on cobalt.
2. The accent is for actions and the one word or shape you want seen first. It is never a background for paragraphs.
3. Text sits on `bg`, `surface` or `surface-2` only. Every text token passes WCAG AA (4.5:1) on all three in its mode. The critic checks this.
4. `highlight` is a fill for marks and small shapes. Text on it uses `on-highlight`.
5. Status colors (danger, success, warning) appear only in forms, alerts and toasts.
6. No gradients. No glows. No colored shadows.

## Type rules

Type families are PROVISIONAL. Three pairings are live on the landing library so Najee can pick one. Until he picks, `grotesk` is the default.

1. Display sizes are heavy and tight: weight 700 to 800, tracking -0.035em to -0.045em, line height under 1.0.
2. Headings are sentence case. No italics in headings, ever. Emphasis in a heading comes from the accent color or weight.
3. Body is 16px minimum at 390px wide and 17px on desktop, line height 1.6, measure 64ch.
4. The smallest text anywhere is 13px (`label`). Use it rarely.
5. Mono is for code and keyboard input only. It is not a costume for numbers or labels.
6. Use tabular numbers (`font-variant-numeric: tabular-nums`) for prices, tables and counters.

## Spacing and layout

- Spacing steps: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160 px. Use the scale. If a value is not on it, the layout is wrong.
- Section padding is 128px top and bottom on desktop, 64px at 390px.
- Content max width is 1320px. Running text stops at 64ch.
- Use a 12 column grid on desktop. Break it on purpose: a heading spanning 9 columns next to empty space reads as confident.

## Shape

- Radius: 4, 8, 14, 24, 36, and 999 for round avatars and switches only.
- Cards use 24px. Buttons and inputs use 14px. Never mix radii inside one component.
- Borders are 1px `line` for structure and 2px `line-strong` for emphasis. Prefer a border or a surface change over a shadow.

## Motion

- Durations: 80 (press), 140 (hover), 220 (open and close), 380 (panels), 900 (scene moves in motion pieces).
- Easing: `out` for things entering, `in-out` for things moving between two states, `snap` for one playful detail per page at most.
- Every animation stops or becomes instant under `prefers-reduced-motion: reduce`.
- Motion budget per web page: one looping visual, transitions on interactive controls, nothing that moves on scroll alone.

## Components (summary)

- Buttons: 48px tall (60px large), 14px radius, weight 600. Primary is a solid accent block. Secondary is a 2px outline in `line-strong`. Every button has default, hover, focus, active, disabled and loading states.
- Inputs: 48px tall, 1px `line` border, 2px `focus` border on focus, error text under the field in `danger`, never only color.
- Focus ring: 3px solid `focus` with 3px offset, on every interactive element.
- Section numbers: the plain section number sits next to the section title in the display face. No badge, no box.

## Do's and Don'ts

Do:
- Make one thing on each screen much bigger than everything else.
- Use exact token values. Name the token in the code.
- Alternate Paper and Ink so the page has rhythm.
- Show the product working (an inbox, a timer, a reply) instead of describing it.
- Mark placeholder figures as placeholders.
- Check every page at 390, 768 and 1440 with `scripts/render.mjs` and `scripts/critic.mjs`.

Don't:
- Don't use uppercase letter-spaced eyebrow tags above headings.
- Don't pair a serif display with an italic accent word.
- Don't use mono for stats strips or "techy" labels.
- Don't use pills or chips for metadata, or dot separators between metadata.
- Don't use purple gradients, glow blobs, or colored shadows.
- Don't build grids of identical rounded cards. Vary size and content.
- Don't default to cream with a clay accent, or to Inter.
- Don't use em dashes or en dashes.
- Don't invent stats, client names, or urgency.
