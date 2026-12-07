# bencho.dev notes

Studied 2026-10-26 with a fetch of the page and headless screenshots at 1440 and 390 (`bencho-1440-top.png`, `bencho-1440-full.png`, `bencho-390-top.png` in this folder).

Measured from computed styles:

- Ink is a near-black `rgb(23, 24, 26)` on pure white. Secondary text is a warm grey `rgb(115, 114, 109)`.
- H1 is 40px, weight 500, line height 44px, tracking -0.48px. H2 is 38px, tracking -0.76px.
- Body 16px with a 24px line height. Nav links are 13px.
- Surfaces are ink at 6% opacity (`rgba(23, 24, 26, 0.06)`), not a separate grey. Overlays are white at 94%.
- Tiles are large (about 325px wide at 1440) with a radius near 24px and no border or shadow. The preview inside the tile does the talking.
- Primary action is a solid near-black button. Filters are round-ended toggles.
- Generous white space above the hero (about 140px), then the grid starts right away.

What to borrow:

- The finish of each control in every state, and how little decoration it needs.
- Soft tinted surfaces instead of borders on big tiles.
- Tight negative tracking on headings.
- One near-black primary action.

What not to borrow:

- The quiet scale. Najee wants it bolder, so display type here is 3 to 4 times bigger.
- Inter as the text face.
- Round-ended chips for metadata (banned in TASTE.md). Filters as toggles are fine.
