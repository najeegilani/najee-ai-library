# Eric's Best Business to Start in 2027, animated page (built, NOT published)

Source: /home/box/resource-library/claudia/2026-12-01-enowoslawski-best-business-to-start-2027.md ("Full X Article body", copy in src/source.md). Cover from the images folder next to it (copy in src/cover.jpg). Relayed by Claudia; Najee has not approved publishing.

## Signature move
The six-bar chart printed on the cover lifts off the cover as you scroll, arcs into the left margin (into the top bar on mobile) and becomes the step meter. On the way it drains to empty tracks, then each bar fills lime as you read through its step, turns grey when the step is done, and after Step 6 it is back to the cover's exact mark: five grey bars and one tall lime bar. A patch fades in over the cover so the bars really leave it.
Why: the cover already has six rising bars and the article has six steps. No made up chart, no numbers, it is his cover doing the navigation.

Supporting motion (all scroll linked, none of it is fade ups):
- Step 5 Circles of Warmth: 8 concentric rings beside the list (sticky). Each bullet you pass lights its ring, from the inside out (LinkedIn connections is the inner ring, industry events the outer one). Scrolling back unlights them.
- Step 1 prompt blockquote: words go from dim to full as the quote scrolls through.
- Step 3 depth-first list: the numbered tiles turn lime as each line passes.
- Recap: six bars grow behind the six lines into a staircase, the last one lime, echoing the cover.
- His own figures get a lime highlighter swept under them once (only figures from the article: $300K a month, roughly 1,000%, $3.5 million..., is down, 3,442, the five rates, 1,000 to 5,000, 100,000, 10 or 20, a couple hundred emails and two positive responses, 30,471).

## Tobi check
- Paper edition (serif headline + italic accent + mono labels): no serif, no italic, no mono.
- Purple glow launch page: no purple, no glow.
- KPI card dashboard: no number cards, no fake Whop dashboard, no charts of data.
- Dark dev tool: only the hero is dark (the cover's own tile world); the article is white #fff / #111 Plex Sans 18px, no mono, no terminal look.
- Overcorrected studio portfolio: no off white, no numbered mono labels, no header clock.
Shares at most one feature with any of them (dark hero with the dark tool). OK.

## Logo swap test
Swap the byline for another author and the page still says Whop data, six bars, Circles of Warmth, his lime and tile grid. The meter is built from his cover, the rings from his list, the staircase from his recap. It would not fit another article without rebuilding, so it passes.

## Fonts (self-hosted, OFL, licences in web/fonts)
- Archivo variable (width + weight axes), used condensed and heavy for display, close to the cover's grotesk.
- IBM Plex Sans 400/500/600/700 for body (Najee's doc style).
No Inter, Roboto, Poppins. No CDN, no GSAP (vanilla JS, ~6 KB).

## Reduced motion (prefers-reduced-motion: reduce)
No flight: the meter just sits in its slot (on mobile it appears with the top bar once the cover is gone). Bars snap whole instead of growing. All highlights are shown at once, the prompt is full strength, the recap bars are full, every transition is off. Rings and list still light by position (state, no animation). All content is visible. Screens: screens/desktop-reduced-*.png, screens/mobile-reduced-rings.png.
No JS: the whole article reads normally; meter and top bar are hidden.

## Accessibility
Skip link to the article (tested, focus lands on main). Rail nav is real links (keyboard tested). Meter, rings, top bar, step number tiles are aria-hidden decoration; headings carry the text. Visible lime focus ring. Text #111 on white, #111 on lime, #ededea on #121212 in dark mode. Dark mode follows the OS (#121212).

## Wording diff (tools/wordcheck.py)
Extracts every h2/p/li in the article from the served page (aria-hidden decoration removed) and compares with src/source.md:
- 70 source blocks, 70 page blocks (matches the 70 Draft.js blocks in article-blocks.json, which I also checked against source.md: 0 differences).
- Missing or altered: 0. Extra blocks in the article: 0. Order preserved. 129 sentences, all present verbatim.
- Visible em/en dashes: 0 (also 0 in html/css/js by grep).
- Links: whop.com/trends, x.ai/bot (full bot URL), docs.google.com/spreadsheets/edit (full sheet URL), post, article, @ENowoslawski profile; all target=_blank rel=noopener.
- "[YOUTUBE LINK]" is plain text, not a link.

Chrome-only copy I wrote (outside his body): "An X article by Eric Nowoslawski"; the byline "By Eric Nowoslawski (@ENowoslawski), PLG Growth Leader at Clay. Read it on X: the post and the article."; hero hint "Scroll. The six bars become your six steps."; "Skip to the article"; rail counter "Six steps" / "Step N of 6" / "All six steps"; top bar label "Intro" (other labels are his headings); footer credit "Written by Eric Nowoslawski (@ENowoslawski), PLG Growth Leader at Clay. The words above are his, from his X article. Read the original: the post on X and the article on X." and "Back to the top". Title in the hero is his article title. Step number tiles and gift numbers 1/2 are decoration.

## Left out or changed
- Nothing of his body left out. No engagement counts, post timestamp, Whop Trends dashboard figures (e.g. the $89.11M) or sheet title used.
- EP's Video Components Library: skipped on purpose. It is an article, no product UI scene fits.
- No contact CTAs, no X reply/like/bookmark/post buttons, no forms.

## Mobile caveats
- Under 960px the rail is replaced by a fixed dark top bar with a mini meter and the current heading (ellipsised).
- Under 640px the rings sit sticky above the list (170px) instead of beside it.
- Mid flight on mobile the bars cross the hero text for a moment.
- The meter's grey bars on the dark top bar are lower contrast than on desktop (decorative; the label carries the info).

## Files
web/ (site, 528 KB), screens/ (desktop 1280x800, mobile 390x844 @2x, full pages, motion states, reduced motion, dark mode, keyboard), tools/ (shots.py, extra.py, flight.py, wordcheck.py), src/ (source.md, cover.jpg).
Local preview: cd /workspace/eric-whop-2027/web && python3 -m http.server 8765, then http://localhost:8765/
