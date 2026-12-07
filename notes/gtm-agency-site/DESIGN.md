# Design direction (Stage 1)

## Idea
A plain, high-contrast agency page that reads like a clear operating manual for a machine, not a SaaS landing page. The one visual signature is the three-path triage: green for Email, amber for Review, gray for Drop. Those three colors are the only color on the page besides the CTA, so they teach the method by repetition.

## Fonts (self-hosted, all SIL Open Font License 1.1)
- Headings: Barlow Condensed Bold (700). Tall, narrow, confident. Same family he liked on Every Layout. OFL, Jeremy Tribby.
- Body: Archivo (variable, regular 400 and semibold 600). A sturdy grotesque in the Helvetica family feel, very readable at 18px. OFL, Omnibus-Type.
- Data only (decision record, report sample): IBM Plex Mono 400, normal case, not uppercase. OFL, IBM. Used in two or three proof blocks, nowhere else.
- No italics anywhere. No uppercase labels.

## Colors
- Page: #fafaf9 (barely off-white). Text: #111. Secondary text: #444.
- Rules and borders: #111 dashed 1px for section dividers (Every Layout nod), solid #d4d4d4 for cards.
- CTA buttons: solid #111 with #fff text; hover inverts with a 2px border.
- Triage colors: Email #13795b, Review #b45309, Drop #6b6b6b. Used in the diagram, the decision record, and the who-it's-for lists (green ticks, gray crosses).
- One dark band for Speed to lead: #111 background, #fafaf9 text, the "Under 1 minute" figure in Barlow Condensed at very large size.
- Links: #111 underlined; focus ring 3px #13795b.
- All pairs pass WCAG AA; body text is about 18:1.

## Layout
- 1200px max container, 68ch reading width for paragraphs.
- Hero: large left-aligned headline (clamp 44px to 88px), subhead under it, buttons below. No hero image; the right side on desktop shows a small triage panel drawn in HTML: three placeholder accounts, each sliding into its path (Email, Review, Drop) with its reason code. No numbers.
- How it works: the inline SVG flow diagram runs full width, then the 8 steps as a numbered two-column grid on desktop, one column on mobile. The diagram rotates to vertical under 720px.
- Pricing: three equal columns on desktop, stacked on mobile. Plain bordered boxes, no "most popular" badge.
- Dashed rules between sections. Generous vertical spacing (96px desktop, 64px mobile).
- Sticky slim nav with the name on the left and Book a call on the right; on mobile, links collapse to a simple menu button.
- Tested at 390px and 1440px.

## Motion (all off under prefers-reduced-motion: reduce)
- Diagram: when it scrolls into view, a single dot travels along the path from Source to Meeting and splits at Triage into the three colors. Runs once, about 3 seconds.
- Hero triage panel: the three placeholder accounts slide into their paths one after another, once, labeled "Example".
- Sections fade up 12px on first view, 300ms, once.
- No parallax, no looping animations, no cursor effects.

## What it avoids
No Inter, Roboto, Poppins. No gradients, glass, glow, or blobs. No pills or tags. No serif. No stock photos or fake logos. Not the old Actual Leverage look.
