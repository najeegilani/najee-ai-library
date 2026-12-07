# Actual Leverage Cold Email Course: build notes

Source: /home/box/copy-desk/actual-leverage-course/source-course.md, copied untouched to src/source.md (6,487 words).
Edited copy: src/course.md (edits applied by edit.py so every change is listed and counted; counts in edit-counts.json).

## Checkpoints
- 20:14 PKT, content edit done. src/course.md written by edit.py (every replacement asserted to match exactly once). Comes first because the layout, copy buttons and calculators all read from the final text, so the words had to settle before anything was built on them.
- 20:32 PKT, layout built. build.py turns course.md into web/index.html (sticky course map, 68ch column, 18px Poppins body, Lora headings, mono script blocks, hand-inked stage loop in the hero). Came second so the tools had real sections and anchors to sit in.
- 20:41 PKT, extras built. Progress tracker (9 parts, localStorage key al-cold-email-course:progress:v1, reset button), 12 copy buttons, TAM / inbox / domain calculators, plus Najee's 8:12 PM scope addition: warm-up planner (Module 4) and cold email checker (Module 3). Came after layout because they hang off its sections.
- 20:55 PKT, verified. test.py (headless Chrome via Playwright): 0 console errors, no horizontal overflow at 1440 or 390, reduced motion turns off transitions and smooth scroll, progress survives reload, all 12 copy buttons put the right text on the clipboard and show "Copied", calculator and planner maths match hand-worked cases, checker gives 0 Fix on the passing draft and 6 Fix on the failing one. Fixed on the way: a 404 favicon, the inked line replaying on resize, a cramped planner table at 390. Comes before publishing so nothing broken goes live.
- 21:00 PKT, published as a NEW here.now site: https://zingy-sierra-8f6p.here.now/ (slug zingy-sierra-8f6p, authenticated, permanent). Live index, CSS, JS and fonts return 200 and match web/ byte for byte (md5); the full test.py suite passes against the live URL. Last because it is the only step that is visible outside the box.

## Content edits (counts from edit-counts.json)
- Sections removed: 2 ("Where the sources disagree", "Source index").
- Sources lines removed: 9 (one per module, the overview and the worked example).
- Author or agency mentions removed or replaced: 5 (title and system name now Actual Leverage, byline now Najee, Actual Leverage; "Who is teaching" bullet on Christian Plascencia and his agency removed; "The author's summary" made neutral).
- Author credibility claims dropped, not moved: 2 (100+ B2B companies, 10M+ emails).
- References to resources not on the page removed or rewritten: 25 (Playbook, swipe file, videos, transcripts, file paths, knowledge-base file count, "ask me to quiz you").
- "The sources say" style phrasing made direct: 24.
- En dashes replaced inside scripts: 4 (framework skeletons 1 and 2, worked example email). No em dashes existed.
- Kept on purpose: Jordan Crawford credit for the PQS term (a third-party concept, not the course's author); tool names.
- Residual grep hits, all intended: "playbook" as a generic sales asset (Module 1) and as the scored factor "Proven campaign playbook" (Module 5 formula and the worked example score); "60-second video" and "longer video" are videos the reader sends prospects (Module 6, worked example); "disagree" in the worked example, where the two lead estimates differ.

## Calculator rules and where they come from
- TAM: reachable = companies x decision-makers per company x 60 to 80% (Module 1, step 2). Over 100,000 aggressive, under 30,000 surgical (Module 1, step 2). Leads = reachable / tier contacts-per-lead band (offer-tier table, system on one page). Companies and decision-makers per company have no course default, so they start empty.
- Inboxes: total sends = contacts x (1 + follow-ups); daily = total / (weekdays x months); inboxes = ceil(daily / per inbox); 1:1 reserve (Module 4). Defaults 10,000 contacts, 1 follow-up, 10 per inbox, 20 weekdays (worked example step 4; Module 5 one follow-up; Module 4 stay at 10). 33% extra at 1M+, resellers 2 to 3 at 50k and up to 6 at 1M, EmailBison above 50k (Module 4).
- Domains: ceil(monthly x 28 / 100,000), names to check = 2x (worked example step 4; Module 4 "generate at least double").
- Warm-up planner: warm-up 15 days, 5 a day plus 1 a day toward about 20; cold ramp 15 days, Google start 5 plus 1 a day to the cap (default 10), Microsoft start 2, range 2 to 5, no daily step given so the user must enter one; full volume day 31; same inbox and domain rules as above (Module 4; 20 weekdays from the worked example). Calendar days.
- Checker: under 75 words, ideally 25 to 45, tier bands (Module 3 principle 1, overview tier table); subject 1 to 3 lowercase words (principle 8); avoid "circling back" (Module 3 guardrails, Module 5), "curious" and "quick question" openers (Module 3 enterprise lesson), hard time asks like "got 15 minutes?" (principle 4); plain text and no Calendly link (Module 5 settings, Module 6), so any link is flagged; spintax every line (Module 3 final polish). Spam list is a small common list, labelled as not from the course; "free" and "guarantee" left out because the course's offers use them.
- Hand-worked: inbox 10,000 x 2 = 20,000 / 20 = 1,000 a day / 10 = 100 inboxes + 100 reserve; domains 20,000 x 28 / 100,000 = 5.6 -> 6, 12 names; TAM 2,000 x 3 = 6,000 x 60..80% = 3,600..4,800, Tier 2 -> 3.6..9.6 leads (shown 4 to 10), surgical; planner start Mon 7 Dec 2026, 1,000 a day at 10: 100 + 100 inboxes, 6 domains, first cold Tue 22 Dec, full volume Wed 6 Jan 2027, week 3 cold across inboxes 500 to 1,000.

## Revision 2 (4 Dec, 21:30 PKT), Najee's review
- Course map: hidden by default behind a left "Contents" tab (shows progress count). Hover the tab to slide it in, leave to hide (280ms grace). Tap the tab to open, tap outside to close, Escape closes. "Pin open" / "Unpin" button saved in localStorage (al-cold-email-course:toc:v1 = pinned | hover). Phone drawer (<=760px) unchanged. Inked progress line lives inside the revealed map.
- Contrast: body and UI text #141413; secondary #3D3C38 (10.48:1 on cream); small accent #7F3A1F (7.89:1), pass green #2F5A3A (7.54:1). Diagram caption #7F3A1F.
- Hero: eyebrow above the headline removed; "Written by: Najee, Actual Leverage" under the headline.
- Loop graphic rebuilt by loop.py: nodes sit on the stroke, Infrastructure label moved to the right of node 4, clear of the line. test2.py checks every label against sampled stroke points and each other at 1440, 1024, 390 (0 crossings, 0 overlaps). Animated: line draws 1 to 7, each node fills as the line reaches it (650ms a step), then the return path and caption; replays on hover or tap. Reduced motion shows the finished static state.
- Footer old: "Actual Leverage Cold Email Course, by Najee. Tool names are examples; check current pricing and features before you buy." / "Set in Lora, Poppins and JetBrains Mono, all under the SIL Open Font License." New: "Actual Leverage Cold Email Course, by Najee." / "Thanks for reading. Pick one segment, make an offer worth replying to, and start sending."
- Checkpoint: verified (test.py and test2.py both pass, 0 console errors), then republished to the same slug zingy-sierra-8f6p.

## Revision 3 (4 Dec, 21:55 PKT), Contents tab and loop not working for Najee
- Root cause: here.now serves styles.css and app.js with max-age=3600 plus stale-while-revalidate=86400, so his browser kept the pre-revision app.js (no tab handlers, no loop arming) after the republish. Separately, the loop deliberately stayed static under prefers-reduced-motion, which Windows turns on when "Animation effects" is off.
- Fixes: CSS fallback (.toc wrapper :hover / :focus-within opens the map until app.js adds html.js-toc), click/tap on the tab always opens, hover counts mouse and pen, unpin blurs the pin button, links close the map. Loop plays under reduced motion as a step-by-step fade (segments appear, no drawing movement), starts with threshold 0 plus an in-view check on load and scroll, replays on hover or tap. build.py stamps ?v=<unix time> on styles.css and app.js on every build.
- Verified on the live URL with fresh profiles at 1024x470 in default, reduced motion, touch and hover:none (verify3.py) plus JS disabled (nojs.py): all pass, 0 console errors.

## 2026-12-07 Claude design restyle
Restyled to the Claude design system (awesome-design-md). Fonts: Newsreader (display), Hanken Grotesk (body/UI), JetBrains Mono. Backup of the previous site: backup-pre-claude-2026-12-07/. Shots: shots-claude/. Source CSS copy: styles.src.css (same as web/styles.css). Footer moved out of main in template.html for a full-width dark band.
