# Medium: web (landing pages)

Reads DESIGN.md tokens through `tokens.css`. Pages import `tokens.css` and never write raw colors.

## Grid and widths

- 12 columns on desktop (1024px and up), 6 at 768px, 4 at 390px.
- Content max width 1320px. Gutter is fluid from 20px (390px wide) to 40px (1440px wide).
- Running text max 64ch. Headlines may run the full width.

## Breakpoints

- 390 (small phone, the floor we test), 768 (tablet), 1024 (laptop), 1440 (desktop).
- Every page is checked at 390, 768 and 1440 with `scripts/render.mjs`.

## Hero rules

- The headline is the biggest thing on the page (`--size-display` or `--size-h1`).
- One sentence of support copy, one primary action, at most one secondary action.
- The hero shows the service working (product visual or motion loop) or is pure type. Never stock photos.
- No eyebrow tag above the headline. No badge "New!" above it.

## Minimum sizes at 390px

- Body copy 16px or more.
- Smallest label 13px or more. Nothing smaller anywhere.
- Display at 390 is 56px, h1 is 44px. Check for orphans and words breaking mid-word.
- No horizontal scroll on the page. Wide tables scroll inside their own wrapper.

## Touch targets

- Every button, link in nav, form control, tab and toggle is at least 44 by 44px.
- Inline text links are exempt but get a 0.2em underline offset.

## Motion budget

- One looping visual per page, with a pause button.
- Control transitions: 140ms hover, 220ms open and close.
- Nothing animates on scroll alone.
- Under `prefers-reduced-motion: reduce`, loops stop on their final frame and transitions become instant.

## Required checks

- `node scripts/critic.mjs <page>` must report zero failures before a page goes to Najee.
