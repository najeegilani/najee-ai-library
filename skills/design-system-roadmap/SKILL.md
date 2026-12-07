---
name: design-system-roadmap
description: >-
  Use when the user asks for the design system roadmap, the Claude Code design
  system steps, or which step comes next in building their personal design
  system. Resend the roadmap below exactly as written.
---
# Design system roadmap (Claude Code, step by step)

When invoked, send the user the roadmap below exactly as written. If they name a step, send just that step and offer help with it. If they paste Claude Code output, help them get past that step.

---

Your design system is just a folder of notes that tells Claude Code exactly how you like things to look. Each step below adds one piece to it. Do one step per sitting, and only move on once that step's finish line is met.

**Step 1. Collect what you like (no Claude yet, about an hour)**
Screenshot 8 to 10 websites, decks or designs you love, and 5 you hate. Write one line under each saying why, like "love the huge bold headline" or "hate the purple gradient." Put them in a folder called `~/design-system/references/`. This is the most important step, because everything else gets built from it.
*Done when:* the folder has your screenshots and your one-line notes.

**Step 2. Make the empty folder structure**
Open Claude Code in `~/design-system/` and paste:
`Set up this folder as my design system and init git. Create empty files: DESIGN.md (Google's DESIGN.md format), TASTE.md, COPY.md, feedback-log.md, and folders mediums/, templates/, examples/approved/, examples/rejected/. Don't fill anything in yet. Explain in one line what each file is for.`
*Done when:* you can see the files and you understand what each one is for.

**Step 3. The taste interview (this is where your look comes from)**
Paste:
`Look at everything in references/. Interview me one question at a time about what I like and dislike. Then propose 2 font pairings and 2 color palettes as exact values. After I pick, write DESIGN.md (colors, fonts, type sizes, spacing, corner radius, rules) and TASTE.md (my likes plus a short list of specific banned patterns). Also write COPY.md: no em dashes, plain words, short sentences.`
*Done when:* DESIGN.md has real numbers in it and the fonts and colors feel like you.

**Step 4. Give Claude eyes (the review loop)**
Install Anthropic's `frontend-design` skill, and only that one. Then paste:
`Create scripts/render.js using Playwright that screenshots any HTML file at 390, 768 and 1440 px wide. Then create a skill called design-critique that renders my work, checks contrast, tiny text, overflow, colors or fonts not in DESIGN.md, banned patterns from TASTE.md, and em dashes, fixes what fails (max 3 rounds), then shows me the screenshots.`
*Done when:* you ask it to critique a test page and it hands you screenshots.

**Step 5. Build the landing page "everything page"**
This is your taste session. Paste:
`Using DESIGN.md and TASTE.md, build one long landing page that shows every section type a landing page can have: heroes, features, testimonials, pricing, FAQ, CTAs, footers, and so on. Number each section. Run design-critique on it.`
Then go through it and say keep or kill for each section, with a short reason.
*Done when:* you've marked every section.

**Step 6. Turn your picks into rules**
Paste:
`Turn my keep/kill notes into rules. Kept sections go in templates/web/ as reusable layouts, and killed ones go in examples/rejected/ with my reason. Write mediums/web.md with the landing page rules. Then create a skill called design-learn: whenever I give design feedback, log it in feedback-log.md, and when the same note shows up a second time, propose a rule change and wait for my OK.`
*Done when:* `templates/web/` has your kept layouts and `mediums/web.md` exists.

**Step 7. Connect it so Claude always uses it**
Paste:
`Create a skill called brand-design that loads DESIGN.md, TASTE.md, COPY.md and the right mediums file, picks a layout, states one bold move, builds, then runs design-critique. Add 3 to 5 lines to ~/.claude/CLAUDE.md telling Claude to use this skill for any design work and never invent values outside DESIGN.md. If a client folder has its own DESIGN.md, that one wins.`
*Done when:* both are saved.

**Step 8. The real test**
Open a fresh Claude Code session in a different folder and ask for a landing page for a made-up business, without mentioning the design system. If it comes out looking like yours, the landing page part is finished. If it doesn't, tell it what's off, and the learning skill will log it.

**Step 9. Repeat for the other mediums**
Do Steps 5 to 8 again for slide decks, then the lead magnet, then motion. Each one gets its own "everything" page, its own keep/kill pass, its own `mediums/` file and its own templates. Your colors and fonts stay the same. Only the rules for that format change.

**From then on**
Use it on real work and correct it out loud. Anything you say twice becomes a rule once you approve it. After 5 to 10 real projects it'll feel properly yours.
