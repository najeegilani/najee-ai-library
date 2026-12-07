# Cold email findings from 17M+ sends

- URL: https://gentle-fossil-a9gb.here.now/
- Slug: gentle-fossil-a9gb (new; permanent, authenticated)
- Published: 14 Nov 2026, 7:02 PM Asia/Karachi, from /tmp/coldemail-guide-ship (index.html + fonts/ only)
- Source: /workspace/coldemail-guide/index.html
- Fonts: STIX Two Text (variable, weight 400-700), roman and italic, SIL Open Font License. Vendored as:
  - fonts/STIXTwoText[wght].woff2
  - fonts/STIXTwoText-Italic[wght].woff2
  - fonts/OFL.txt
  Default figures in this face are tabular lining (equal-width 0-9 and $). CSS also sets font-variant-numeric: tabular-nums lining-nums. No Google Fonts stylesheet or CDN. Fallback stack is "Times New Roman", Times, serif.
- Checked after publish: new site HTTP 200 with title "Cold email findings from 17M+ sends"; both woff2 fonts HTTP 200 (content-type font/woff2, magic wOF2). Existing sites untouched and still 200: sturdy-lemon-8ta6 "PRISMFALL"; dreamy-garnet-3t77 "TSAR · 50 Megatons"; misty-plover-w3av "Totality · 21 August 2017".
- Screenshots:
  - /workspace/coldemail-guide/screens/desktop-1440x900.png (1440x900)
  - /workspace/coldemail-guide/screens/phone-390.png (390x844)

## Dark ink toggle (14 Nov 2026, 7:14 PM Asia/Karachi update)

- Republished to the same slug, gentle-fossil-a9gb, from /tmp/coldemail-guide-ship (index.html + fonts/ only).
- Day/Night typographic switch in the sticky bar. Defaults to prefers-color-scheme, remembers ink-theme in localStorage, sets data-theme before first paint.
- Live check: HTTP 200, title unchanged, toggle present, no JavaScript exceptions. Click flips theme and aria-pressed, and writes localStorage.
- Screenshots:
  - /workspace/coldemail-guide/screens/desktop-dark-1440x900.png (1440x900)
  - /workspace/coldemail-guide/screens/phone-dark-390.png (390x844)
