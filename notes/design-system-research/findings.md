# Personal design system in Claude Code: how practitioners do it

Research for Najee Gilani. Compiled Monday 26 Oct 2026 (PKT, UTC+5). Read-only research, nothing was built.
Method: about 30 X reads (Grok Bot's built-in public X search and post lookups, including several long-form X articles), plus Anthropic docs, Anthropic's official skill files, Google's DESIGN.md spec, GitHub repos, two Reddit threads and one YouTube video summary. All like counts are as returned by the X API on the day of research.

---

## (a) Synthesis: the key points in plain language

1. **Everyone agrees on the problem.** With no direction, Claude falls back on the "average" look: Inter, purple gradients, identical rounded cards, cream backgrounds with a clay accent. Anthropic calls this "distributional convergence" in its own blog. The fix is always to give the model concrete inputs, not better adjectives.
2. **Adjectives don't work. Values and pictures do.** Several people report that long prose briefs ("premium", "calm", "avoid the AI look") still produce the default. One builder wrote a 782-line brief and still got the stock look. What changed the output was exact hex codes, named type styles and reference images.
3. **The dominant file format is DESIGN.md.** It is Google's open spec from Stitch: YAML tokens at the top (colors, type, spacing, radius, components) and markdown rules below, ending with a Do's and Don'ts section. It ships with a linter and can export tokens to CSS or Tailwind. Ready-made brand DESIGN.md files (awesome-design-md, about 123K GitHub stars) are popular as starting points.
4. **Claude Code does not auto-load DESIGN.md.** It only auto-loads CLAUDE.md (or AGENTS.md). Practitioners either `@import` DESIGN.md from CLAUDE.md, which loads it every session, or add a one-line pointer ("before UI work, read DESIGN.md") or have a skill read it. The pointer or skill approach saves context when you are not doing design work.
5. **The common layering is CLAUDE.md for short always-on rules, a DESIGN.md or tokens file for values, and Skills for procedures.** Anthropic's docs say to keep CLAUDE.md under about 200 lines and move multi-step procedures into skills. Skills load only when relevant.
6. **Anthropic's official `frontend-design` skill is the baseline most people install.** It names five specific "AI default" looks to avoid, makes Claude write a compact token plan (4 to 6 named hex colors, type roles, layout) before coding, and asks for a screenshot self-critique. In one informal blind test it beat plain Claude and two community taste skills. Others say it still looks bad on its own. The consensus is that it is a taste floor, not your brand.
7. **Generic taste skills are not the same as *your* taste.** A Reddit user who stacked frontend-design, ui-ux-pro-max and a 6,000-token system prompt for months still got generic pages. Their diagnosis: none of those layers carry anything specific to the project. You need your own tokens, references and rules underneath them.
8. **Memory of preferences comes from a written feedback loop, not magic.** The strongest pattern: every correction becomes a change to the shared source file (stylesheet, rules, template), then Claude re-renders the examples. "Make the title bigger" becomes a new heading scale. Anthropic engineers do the same with code: a comment that shows up twice gets moved into CLAUDE.md, a review file or a lint rule. Claude Code's auto memory also stores "feedback" notes, but it is machine-local and per-repo.
9. **Cross-medium consistency comes from shared tokens plus a separate production method for each medium.** The most detailed write-up (an X article on a creator design system) uses four layers: tokens, rules, templates and examples. Carousels and infographics are HTML/CSS templates rendered to 1080x1350 PNG or PDF. Video is Remotion reading one theme file. Image-model covers get a fixed "brand block". Its lesson: motion exposes vague rules. A display font that worked on covers failed in moving captions, so the rule was split by medium.
10. **Templates beat regenerating from scratch for repeat assets.** Practitioners build a carousel template once (cover, body and end slides, six or more body layouts) and package it as a skill. One-off pieces like a campaign landing page stay freeform. One person's carousel workflow: "I just write the text and the skill gives me carousels based on my design system."
11. **A visual review loop is now standard.** Claude can't see its output until you make it look. The usual setup is a Playwright MCP or CLI screenshot at several widths, compared against the reference or DESIGN.md, with fixes before you see it. One harness scores each section and fixes anything under 8/10. Anthropic's head of design for Claude Code runs five versions, Claude picks one and defends it, then a browser check and a PR with a screenshot. The final taste call stays human.
12. **Extraction tools seed the system from work you already like.** Options include REA and extract-design-system against a live site, Duncan Rogoff's design-taste skill (1 to 3 sites into one file), impeccable's `document` command (code into DESIGN.md), and Claude Design's design system extractor. The creator article stresses using your own approved past work, because source files give exact values while screenshots only give guesses.
13. **Image-first is an alternative to text-first.** One builder generates a single "brand board" image (logo, 10 named hex colors, type, icons, motion notes) with an image model, then has Claude Code write tokens from it before building screens. Others report text specs reproduce more reliably than reference images. This is a real disagreement.
14. **Big, complex systems still break.** A team with a full Figma and Storybook design system says Claude Design "made a lot of it up" and couldn't parse it. People who need strict fidelity wire up Claude Code with Figma MCP and Storybook MCP, and it still has limits. Small, personal, opinionated systems work far better than huge ones.
15. **Keep it short and keep it honest.** Long CLAUDE.md taste essays get skimmed. Contradicting rules make Claude pick one at random. DESIGN.md drifts from the real CSS over time, and there are now drift-check skills for that. A DESIGN.md from a template or download is also a prompt-injection surface, so treat it as data.

---

## (b) Recommended architecture for Najee

**Goal:** one source of truth for *your* taste that every asset type reads, plus per-medium rules and templates, plus a loop that turns your corrections into permanent rules.

### Layout (one git repo at user level, e.g. `~/design-system/`)

```
~/design-system/
  DESIGN.md                 # Google spec: YAML tokens + rules + Do's and Don'ts (the single source of truth)
  tokens.css / tokens.json  # generated from DESIGN.md (npx @google/design.md export), never hand-edited
  TASTE.md                  # short: what "good" means to you, anti-slop bans, voice, 3-6 named references and what to borrow
  mediums/
    web.md                  # landing pages: grid, breakpoints, hero rules, motion budget
    deck.md                 # 16:9, type scale for projection, max words per slide, chart style, editable .pptx or HTML/PDF
    social.md               # 1080x1350 / 1080x1080 / 1920x1080, safe zones, caption rules, cover vs body slides
    case-study.md           # long-form: reading width, image treatment, metric callouts
  templates/                # HTML/CSS templates that import tokens.css (carousel, slide, case-study page, landing sections)
  examples/approved/        # renders you signed off, with one line on why
  examples/rejected/        # renders you rejected, with one line on why (anti-examples)
  references/               # inspiration screenshots + notes ("borrow the rhythm, not the layout")
  feedback-log.md           # dated corrections; anything repeated twice gets promoted into DESIGN.md or a medium file
  scripts/render.mjs        # Playwright: HTML to PNG/PDF at exact sizes, and screenshots for review
```

### Claude Code wiring

- **`~/.claude/CLAUDE.md` (3 to 5 lines):** "For any visual asset, use the `brand-design` skill. Never invent a color, font or spacing value that is not in `~/design-system/DESIGN.md`. A client brief or a client DESIGN.md overrides mine." Keep it a pointer, not an import, so non-design sessions stay lean.
- **Skill `brand-design` (core):** reads DESIGN.md, TASTE.md and the right `mediums/*.md` file. Writes a short plan (tokens used, layout idea, the one bold move) and checks it against the anti-slop list before building.
- **Thin per-medium skills (`make-deck`, `make-carousel`, `make-landing`, `make-case-study`):** each fills a template from `templates/`, renders it with `scripts/render.mjs`, then runs the critic.
- **Critic (a subagent or skill, `design-critique`):** screenshots at the real output sizes (and 3 widths for web), compares against DESIGN.md, the approved examples and the anti-slop list, scores each item, and fixes or flags anything below the bar before showing you. It should be a fresh context with only the design files, which several sources say avoids the "regression to the mean" of one big context.
- **Skill `design-learn`:** after each review, turns your comments into a dated entry in `feedback-log.md`. When the same point shows up twice, it proposes the exact edit to DESIGN.md or the medium file, regenerates tokens, re-renders the approved examples and shows a before/after.
- **Baseline taste:** install Anthropic's `frontend-design` for web work and keep it below your own files ("the brief wins"). Optionally add `impeccable` for `audit`/`polish` on landing pages. Don't stack several taste skills, because the one informal blind test found that more is not better.

### Why this shape

- DESIGN.md is the most widely supported format (Stitch, Claude Code, Codex, Cursor), lintable and exportable to CSS, so web, deck and social templates read the *same* values.
- Separating **values** (tokens) from **behavior rules** (per medium) is how the most detailed cross-medium write-up handled the "font works on covers but not in motion" problem without forking the brand.
- Templates plus render scripts give exact copy and dimensions for decks and carousels, which image models don't.
- Skills keep context lean, as Anthropic recommends. CLAUDE.md stays short.
- The feedback log plus a "promote on second occurrence" rule is the cheapest real form of "remembering preferences". It also works across machines and projects, which Claude Code's auto memory does not.
- As a freelancer, you need your own brand *and* client brands. One personal system plus a per-client DESIGN.md that overrides it keeps both clean.

### How to bootstrap (suggested order, for the later build)

1. Collect 5 to 10 pieces of your own past work you still like, plus 3 to 6 outside references, each with a note on *what* you like about it.
2. Have Claude extract a first DESIGN.md from those (source files first, screenshots second). Lint it.
3. Write TASTE.md by hand: 10 to 15 do/don't lines, including bans on the five AI-default looks.
4. Build one template per medium (carousel first, since it is the most repeated), render it, and critique it.
5. Run 5 to 10 real assets through the loop and let `feedback-log.md` grow the rules.

---

## (c) Open questions and disagreements to debate with a designer

1. **Text spec vs reference images.** One camp says written specs reproduce more reliably than reference images. Another says words never steer design and only a picture (screenshot or generated brand board) works. Should the system lead with a written DESIGN.md, a visual brand board, or require both?
2. **How exact should the rules be?** Anthropic's blog warns against prompting at "low altitude" (hard-coded hex codes) for general taste skills, while personal-brand practitioners say exact hex and px values are the whole point. Where is the line between fixed tokens and room for the model to make creative choices on each asset?
3. **One personal look vs range.** Fixed tokens give consistency but risk every deliverable looking the same. Anthropic's skill itself says human designers "always try to do something new". How much variation per asset (a variance dial, two themes, a "one bold move" rule)?
4. **Personal brand vs client brands.** Should client work inherit any of Najee's taste (layout grammar, restraint, typography standards), or should only the process carry over while values come from the client?
5. **Copying a known brand's DESIGN.md as a start.** It is fast and popular, but risks looking like Stripe or Linear clones and raises "copy the grammar, not the layout" concerns. Start from borrowed files or only from Najee's own past work?
6. **How many taste skills to stack.** frontend-design alone, frontend-design plus impeccable, or a custom skill only? Informal tests disagree, and one found that a popular taste skill scored below plain Claude.
7. **AI critic vs human sign-off.** An automated critic with a score bar (for example 8/10) catches basics. Anthropic's own design lead keeps final taste human. Which checks can be automated (contrast, spacing tokens, overflow, banned patterns) and which need Najee's eye?
8. **Decks: HTML/PDF or editable PowerPoint/Google Slides?** HTML gives the best fidelity to tokens. Clients often want editable files. Which is the default deliverable?
9. **Where the canonical system lives.** Claude Design's design system feature, a git folder read by Claude Code, or a Figma library through MCP? Users report confusion about how Claude Design's system relates to Claude Code and repos.
10. **How the system should learn.** Manual promotion of repeated feedback, Claude Code auto memory, or a hosted "taste profile" over MCP? What should never be learned automatically?
11. **Anti-slop lists can become the new slop.** One X user, citing Anthropic's Opus guide, says "avoid a generic AI look" mostly swaps one default for another. Should TASTE.md be mostly bans, or mostly positive choices with a few bans?

---

## (d) Sources

### X (posts and X articles)

1. https://x.com/reyhanmerekar/status/2113735389840019727 : X article "Your AI Agents Need Taste. So Give Them a Design System." Four layers (tokens, rules, templates, examples), different production methods per medium (image model, HTML/CSS carousels at 1080x1350, Remotion video), turning feedback into memory. The most relevant single source.
2. https://x.com/dr_cintas/status/2106482844025376965 : DESIGN.md as Google's open format, the "Read DESIGN.md before any UI work" line in AGENTS.md, section order, the `npx @google/design.md lint` command (272 likes).
3. https://x.com/srcbuild/status/2114710893317816438 : Claude Code auto-loads CLAUDE.md but not DESIGN.md, so you must @import it or point a skill at it.
4. https://x.com/velcue_07/status/2114424237549322664 : Pointer line vs @import: choose deliberately (import loads it every session).
5. https://x.com/Voxyz_ai/status/2109388573711512054 : Use awesome-design-md to pick a look so pages stop looking like default shadcn (300 likes, 538 bookmarks).
6. https://x.com/sumitdesk/status/2106274712167047306 : Anthropic's frontend-design skill calls Claude's orange #D97757 "a tell", names 5 default looks, asks for 4 to 6 named colours, one motion moment and a screenshot check.
7. https://x.com/fedepontehq/status/2105690033839657434 : Informal blind AI-judge test: frontend-design won, taste-skill scored below plain Claude.
8. https://x.com/elipseday/status/2111431059980091759 : Counterpoint: frontend-design skill "still looks bad". Reply suggests committing to one type pairing and one palette with real references.
9. https://x.com/rwspatin/status/2106437552844444129 : Stack of frontend-design to build, impeccable to critique and polish, and one tokens file. "Getting better, but far from solved."
10. https://x.com/aydenpixels/status/2112338318604026332 : X article: a 782-line text brief failed. An image-model brand board, then tokens, then screens with a screenshot check worked.
11. https://x.com/kaijucode/status/2109363441899343975 : Harness: frontend-design for taste, Playwright screenshots at 3 widths, fix anything under 8/10, log decisions so the next site starts smarter.
12. https://x.com/kaijucode/status/2107772504232309223 : X article course: CLAUDE.md plus DESIGN.md, screenshot-to-JSON-spec references, Mobbin MCP, build section by section with screenshots.
13. https://x.com/Slonski_rt/status/2107538401713176839 : Megan Choi (head of design for Claude Code) /prototype skill: five versions, Claude picks and defends one, browser check, PR with screenshot. Humans own final taste.
14. https://x.com/charliejhills/status/2111816758613143771 : X article on REA: extract a brand's CSS into DESIGN.md. He updated one design file and his LinkedIn infographics and sales page changed with it.
15. https://x.com/DuncanRogoff/status/2104255198629695998 : design-taste skill: name or screenshot 1 to 3 sites and it writes the underlying decisions into one file.
16. https://x.com/moyoluwatuyi/status/2103825625047822653 : Carousels from a personal design system skill: "I just write the text and the skill gives me carousels".
17. https://x.com/MaximGavrikov/status/2107077562883027408 : Claude Design works for landing pages, decks and quick graphics but "made a lot of it up" on a large Figma/Storybook design system. Strict design-system builds are still unsolved.
18. https://x.com/lukejdalton/status/2113324784658358342 : A curated "Taste Profile" (references, principles) served to Claude Code live over MCP instead of a static CLAUDE.md. Feedback-based refinement still being explored.
19. https://x.com/chrislopezio/status/2112538108759814244 : When the same review comment shows up twice, Anthropic moves it into CLAUDE.md, a REVIEW.md or a lint rule. Keep files short.
20. https://x.com/vibeforgelabs/status/2114175037842268610 : Minimal approach: 2 fonts, a 5-color palette and a spacing scale in CLAUDE.md, plus 2 or 3 reference screenshots.
21. https://x.com/roberto84816516/status/2114012791723983270 : Counterpoint: prose about taste in CLAUDE.md gets skimmed. Commands come first.
22. https://x.com/LaboNft/status/2110969021327884630 : Claims text specs (DESIGN.md) reproduce more stably than reference images.
23. https://x.com/FavourYusuf1/status/2104905304752230907 : Reference screenshots from Behance, Dribbble, Awwwards and Mobbin, plus stacking taste skills (1,089 likes).
24. https://x.com/thenikacode/status/2114474259091460218 : Give Claude a browser (Playwright MCP or Claude in Chrome) to screenshot its page next to the reference and list differences before changing code.
25. https://x.com/Shasko/status/2103982951633690639 : Impeccable: deterministic anti-slop rules (Inter, purple gradient, nested cards), audit and polish commands, PRODUCT.md plus DESIGN.md as context.
26. https://x.com/RoundtableSpace/status/2110532356818010193 : Taste-Skill: picks a design direction before code, variance/motion/density dials. Main skill still marked experimental.
27. https://x.com/0xpipimd/status/2108603403878232247 : anti-slop rulebook: 38 PASS/FAIL rules checked before delivery, and it deliberately prescribes no fonts or colors.
28. https://x.com/hasantoxr/status/2110043923121045708 : Carousels through an MCP (PostNitro) with a brand kit and prebuilt templates. Promotional post with a discount code, so treat it as a vendor pitch.
29. https://x.com/colerepo/status/2109688831234445648 : X article "Harness Engineering": turn every agent failure into a rule, hook, skill or test, with a failure log deciding what goes into CLAUDE.md.
30. https://x.com/lialexlin/status/2106568853715337524 : Users find the Claude Design design system vs Claude Code terminology confusing.
31. https://x.com/0xnfrith/status/2112084640555286748 : Confusion about whether Claude's design system feature is tied to a repo, local or cloud.

### Web, docs, GitHub, Reddit, YouTube

32. https://claude.com/blog/improving-frontend-design-through-skills : Anthropic blog (12 Nov 2025): distributional convergence (Inter, purple gradients, minimal animation), skills as on-demand context, warns against both hard-coded hex values and vague guidance.
33. https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md : The official frontend-design skill text: five AI-default clusters, a two-pass plan-then-build process, "the brief's own words always win", screenshot self-critique, note-taking between passes.
34. https://raw.githubusercontent.com/anthropics/skills/main/skills/brand-guidelines/SKILL.md : Anthropic's own brand-guidelines skill: a brand as a skill with hex colors and heading/body fonts, applied to artifacts including python-pptx decks.
35. https://code.claude.com/docs/en/memory : Claude Code docs: CLAUDE.md scopes (user `~/.claude/CLAUDE.md`), @imports, `.claude/rules/` path scoping, under-200-line guidance, auto memory with "feedback" type, machine-local and per repo.
36. https://github.com/google-labs-code/design.md/ : DESIGN.md spec: YAML tokens plus markdown rationale, section order, component tokens, lint/export/spec CLI.
37. https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/ : Google announcement (21 Apr 2026) open-sourcing the DESIGN.md format.
38. https://github.com/VoltAgent/awesome-design-md : Collection of DESIGN.md files from real brand sites (about 123K stars at research time), with preview HTML per brand.
39. https://github.com/pbakaus/impeccable/ : Impeccable skill: init (PRODUCT.md), document (code to DESIGN.md), critique, audit, polish and more, plus an anti-pattern list.
40. https://github.com/Leonxlnx/taste-skill/ : Taste-skill: the experimental version uses DESIGN_VARIANCE, MOTION_INTENSITY and VISUAL_DENSITY dials. The current default uses a different pipeline.
41. https://github.com/OneRedOak/claude-code-workflows/tree/main/design-review : Design-review subagent and slash command using Playwright MCP, with design principles stored in CLAUDE.md. Tutorial: https://www.youtube.com/watch?v=xOO8Wt_i72s
42. https://github.com/tansuasici/claude-code-kit/blob/main/.claude/skills/design-review/SKILL.md : Report-only design-review skill that treats DESIGN.md as the source of truth and flags AI slop and token drift.
43. https://github.com/dvnc-labs/design-md-drift-check : Skill that checks whether DESIGN.md still matches the real tokens and components.
44. https://raw.githubusercontent.com/naveedharri/benai-skills/develop/plugins/benai-marketing/skills/design-system-creator/SKILL.md : Skill that builds one brand design-system folder for websites, decks, carousels, emails and ads. It uses real shipped assets over synthetic ones and has a self-improvement rule: corrections update the skill, and good outputs go to examples.
45. https://github.com/owl-listener/designpowers/blob/main/skills/design-md/SKILL.md : Skill that builds from a user-provided DESIGN.md and treats its prose as data, not instructions (prompt-injection warning).
46. https://www.reddit.com/r/ClaudeAI/comments/1t24gan/few_months_of_frontenddesign_uiuxpromaxskill/ : Months of stacked taste skills still gave generic pages. Fix: a project DESIGN.md, real references through Playwright, isolated design-only agents.
47. https://www.reddit.com/r/ClaudeCode/comments/1s9h0ry/use_designmd_files_to_stop_claude_from_generating/ : Explicit tokens beat aesthetic descriptions, include component examples, and watch context size.
48. https://www.reddit.com/r/ClaudeCode/comments/1sdcrum/i_used_claude_code_to_build_a_library_of_designmd/ : Use a pointer line instead of always loading DESIGN.md. Wrap DESIGN.md into a skill alongside frontend-design.
49. https://glasp.co/youtube/aF57uCHuXgY : Summary of Grace Leung's YouTube video "How to Build a Claude Marketing Design System": brand system in Claude Design, carousel template with six or more body layouts, export to HTML, package recurring assets as skills, keep one-offs freeform.

Notes on source quality: many X posts in this space are engagement-bait threads or product promotions (flagged where obvious). Star counts and like counts are as reported by the source or API on the research date and change quickly. No source gave rigorous benchmarks. The one A/B "blind judge" test is informal and a single run.
