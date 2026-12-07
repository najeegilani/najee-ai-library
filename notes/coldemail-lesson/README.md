# Cold email system lesson

A static, no-build lesson that teaches how to build and run a cold email system, one stage at a time. Open `index.html` through any static server (for example `python3 -m http.server`). Nothing is published.

Source of truth: `/home/box/gtm-library/2026-11-18-mitchell-keller-cold-email-system-curriculum.md` (Mitchell Keller, distilled). Stage 6 is Josh Whitfield's routing method from his X article "GTM Is a Science", credited on screen. Josh's parts of the pre-send check (stage 8) are credited too.

## Files

| File | What it does |
|---|---|
| `index.html` | Entry file. Shell with top bar and `<main>`. |
| `content.js` | All lesson copy: stages, teach screens, mistakes, scenarios, recap lines, the 15 gaps. Edit copy here only. |
| `app.js` | Hash router, rendering, scoring, localStorage progress, keyboard handling. |
| `styles.css` | Styles. IBM Plex Sans self-hosted from `fonts/`. Light (#fff/#111) and dark (#121212/#eee) via `prefers-color-scheme`. |
| `fonts/` | IBM Plex Sans 400/600/700 woff2, copied from `/workspace/ryan-manual/fonts/`. |
| `tests/play.py` | Playwright end-to-end run at 1280x800, 375x812 and 360x740. |
| `tests/extra.py` | Extra screenshots (recap, dark mode). |
| `screens/` | Screenshots from the test runs. |

## How it plays

Routes: `#/` start, `#/map` campaign map, `#/s/{i}/intro`, `#/s/{i}/t/{n}` teach screens, `#/s/{i}/q/{n}` decisions, `#/s/{i}/done`, `#/recap`, `#/reset`.

Each stage: an intro screen (title, one line, the campaign piece you will add), 2 to 7 short teach screens, a "Mistakes to avoid" screen, then the decisions. Each decision shows the "why" for your pick instantly. A wrong pick also reveals the right move and its why, then lets you continue or try again. After the last decision the stage is marked done, the next stage unlocks, and the done screen shows the campaign pieces built so far plus the scoreboard.

Scoreboard: three game meters (Reply power, Inbox health, Meetings) shown as bars with "x of y points". Only the first pick on each decision counts: right +2, wrong -1 (meters never go below 0). Retries are labeled as practice. Meters are clearly labeled as game points, not real stats.

Progress lives in localStorage (`coldemail-lesson-v1`): done stages, first pick per decision, last screen. The start screen offers "Continue where you left off". The map shows Done, Up next or Locked for every stage. Locked stages are disabled and guarded in the router. Reset lives on the map with a confirm screen.

Keyboard: number keys 1 to 9 pick an answer, Enter activates the primary button, Tab moves through real buttons with visible focus rings. Feedback sits in an `aria-live` region, and focus moves to the Continue button after you answer.

Answer order is shuffled with a fixed seed per question, so the right answer isn't always the second option (in the source it usually is).

## Content map (module to stage)

| Curriculum module | Stage on screen | Teach screens (incl. mistakes) | Decisions |
|---|---|---|---|
| 0 Mindset | 1 | 4 | 3 (0.1, 0.2, +0.3 added) |
| 1 Market research and ICP | 2 | 6 | 4 |
| 2 Offer | 3 | 7 | 4 |
| 3 Backend | 4 | 8 | 4 |
| 4 Lead lists and enrichment (TAM article) | 5 | 8 | 4 |
| 5 Who gets emailed (Josh Whitfield) | 6 | 6 | 4 |
| 6 Copy and sequences | 7 | 6 | 4 |
| 7 Pre-send check | 8 | 4 | 4 (7.1, 7.2, +7.3, +7.4 added) |
| 8 Launch and deliverability | 9 | 4 | 3 |
| 9 Replies and meetings | 10 | 5 | 4 |
| 10 Measuring and improving | 11 | 5 | 3 |
| Bonus: AI agents | 12 | 3 | 3 (B.1, +B.2, +B.3 added) |
| 11 What isn't covered | Recap, "Not covered by Mitchell" | | 15 gaps listed |

Totals: 12 stages, 66 teach screens, 44 decisions (39 from the file, 5 added).

## What was added, and why

Mitchell said modules 0, 7 and the bonus are thin. Five decisions were added, each built only from ideas already in the file:

- 0.3 "Look at who is on the list first": from "the list is the message", "the truck doesn't matter if the package is empty", and "stop writing follow-up #6".
- 7.3 "AI marks samples PASS, a human decides": from Josh's "The AI sorts; the human decides."
- 7.4 "No first name, use {COMPANY_NAME} team": from Mitchell's first name fallback and "one person is always worth contacting over none" (module 4).
- B.2 "Compress in stages, for example 8 hours to 1.5": from the bonus module, with the 8 to 1.5 example labeled "for example".
- B.3 "Cheap models for bulk enrichment": from the bonus module.

Wording was shortened into plain English. A few crude quotes were paraphrased or left out. Example figures ("8 calls", "40 jobs", "8 hours to 1.5") are labeled as examples. The volume math screen says "This is just Mitchell's numbers multiplied together. It is not a stat." Josh's confidence floor numbers are labeled as his example, not a real result. Gaps (DNS and auth setup, inboxes per domain, follow-up count and spacing, bounce cutoffs, compliance and more) are stated as "Mitchell hasn't given a number" where they come up, and all 15 are listed in the recap.

Lookalike case studies are in the offer tier list, labeled Strong, with no tier letter. Left out on purpose: the reference IDs (status ids, YouTube ids), and the less essential numbers in module 4 (shipping manifests, satellite parking lots, scraping benchmark, Google Cloud credits).

## Testing

`python3 tests/play.py` (edit the URL inside first). It plays every stage at each viewport: wrong then retry then right on odd decisions, right on even ones, number keys and Enter, back button and browser back, a locked stage URL, reload and resume, the map, the recap with 15 gaps, cancel reset and reset. On every screen it checks horizontal overflow, clipped or offscreen elements, text under 18px, buttons under 48px, en and em dashes in visible text, that the font is Plex, and JS errors.
