# EP's Video Components Library

Source: https://x.com/eptwts/status/2126731585684742381 (by EP, @eptwts, "attention engineer", EU). Posted 2026-11-28 17:34 UTC (22:34 Pakistan time). Saved 2026-11-29.
Use case: ready-made animated AI product UI scenes (chat windows, terminals, receipts, inbox, skill installs) that an agent renders from code for videos or a website.
Engagement when saved: 57 likes, 115 bookmarks, 4,540 views, 8 replies. No quoted post, no thread.

## Full post text
> huge shoutout to @everestchris6 for making everestchris.com/components free...
>
> over 250+ components that your agent can use for making pixel perfect visualizers either in your videos or on a website
>
> saves you the effort of screen recording, your agent can just make recordings for you via. code

Attached: one image, a screenshot of the "Video components." page (saved as `2026-11-29-eptwts-images/00-components-page-screenshot.jpg`). No video in the post.

## Everything the post names or links
- Chris (@everestchris6, https://x.com/everestchris6): maker of the library.
- http://everestchris.com/components (resolves to https://www.everestchris.com/components): the library. Free.
- Related pages on the same site (seen in its nav, not named in the post): https://www.everestchris.com/skills (copy or download SKILL.md files: copywriting, frontend design, info products, Reddit, software stack, short-form videos, YouTube videos) and https://www.everestchris.com/guides/websites (free guides, e.g. websites for local businesses).
- Note: the post says "250+ components". The page itself says "69 components, three variants each, light and dark" (about 200 variants). Treat 69 components x 3 variants x 2 themes as what is actually listed.

## What the library is (checked on the site, 2026-11-29)
Chris's "Video components": motion graphics for AI videos, built for your agent to edit. Each component has its own page (e.g. https://www.everestchris.com/components/chat-prompt) with:
1. Previews of three variants, light and dark, as MP4 (hosted at ai-component-library-dun.vercel.app/media/...).
2. A "Prompt for your agent" to paste into Claude Code or Codex. Example for Chat prompt: download the project zip (https://ai-component-library-dun.vercel.app/projects/chat-prompt.zip), unzip into components/chat-prompt/, then render with `npx hyperframes@0.8.162 render . --variables '{"variant":"0","theme":"light"}' -o chat-prompt.mp4`.
3. The code: one `index.html` (a HeyGen HyperFrames composition, GSAP timelines, 1920x1080 at 30 fps). The text, names and timings live in a CONFIG block at the top of the script, so you change copy by editing CONFIG.
Each zip also carries fonts (Inter, Source Serif 4, JetBrains Mono), product skins (chatgpt, claude, claude-code, codex, cursor, gemini, grok, perplexity, messaging, device), logos, and a motion kit (`assets/kit/motion/motion.js`).

Licence note: the bundled motion kit says its transitions.dev snippets may be used inside the project only. Do not publish `motion.js` or redistribute it as a pack. Rendered videos are fine. So publish MP4 renders, not the source.
Rendering works on the box: Node 22, ffmpeg and Chrome are installed, and one 8 second clip renders in about 20 seconds with `npx hyperframes@0.8.162 render`.
The components show real products (ChatGPT, Claude, Gemini, Grok Bot, Codex, Cursor and so on) as they look in late 2026.

## All 69 components on the page

### Product UI

- 01 **Chat prompt**: Prompt types into the real chat window, sends, reply streams in. Variants: ChatGPT, Claude, Gemini.
- 02 **Composer bar**: Only the input box floating on the stage: prompt types, attachment chips drop in, send pulses. Variants: ChatGPT, Claude, Grok.
- 03 **Model picker**: Model/effort dropdown opens, cursor picks, it locks in. Variants: ChatGPT (GPT-6 Astra / Sol / Luna), Claude (Opus / Sonnet / Haiku 5.5), Codex effort (low to xhigh).
- 04 **Terminal run**: Agent CLI: task typed, Read/Edit/Bash tool calls tick by, diff summary, done line. Variants: Claude Code, Codex CLI, Gemini CLI.
- 05 **Coding app**: Desktop agent app: thread list, active task streaming, status chips go running to done. Variants: Codex app, Projects in Claude Code, Cursor.
- 06 **Agent notification**: Lock-screen / Mac notification from a personal agent, then push-in. Variants: dots, Grok Bot, Muse.
- 07 **Agent chat thread**: You text your agent in a messaging app; typing dots; it replies with a done card. Variants: dots in iMessage, Grok Bot in Slack, Muse in WhatsApp.
- 08 **Browser agent**: Agent cursor clicks through a website; step chips stack. Variants: ChatGPT agent, Claude in Chrome, Perplexity Comet.
- 09 **Diff card**: Files changed, green/red lines, +312 -48 count up, merged badge. Variants: GitHub PR, Cursor review, Codex code review.
- 10 **Artifact panel**: Chat on the left; the built thing slides out on the right and comes alive. Variants: Claude artifact, ChatGPT canvas, Gemini canvas.
- 11 **Sourced answer**: Answer builds line by line while numbered source chips pop in. Variants: Perplexity, ChatGPT search, Gemini Deep Research.
- 12 **Approval gate**: Agent pauses at a permission prompt; approve, it continues. Variants: dots approval, Claude Code permission, Codex sandbox.
- 13 **Usage meter**: The real usage panel: 5-hour and weekly bars fill to a percent. Variants: Claude, Codex, Cursor.
- 14 **Voice call**: Call screen with your agent: live waveform and captions of what it is doing. Variants: dots call, ChatGPT Voice, Gemini Live.

### Prompts and results

- 15 **Prompt to result**: Prompt card, arrow, the output under the product wordmark. Variants: App (Codex), 3D scene (Codex + Blender), Image (ChatGPT Images).
- 16 **Prompt reveal**: The full prompt, big and readable; key phrases light up as read. Variants: One-liner, Long prompt that scrolls, Prompt with attached files.
- 17 **Build timer**: The output builds up in stages while an elapsed timer runs, ending on a quiet '1 prompt · 16 min' stamp. Variants: Minutes, Hours, Overnight.
- 18 **Self-check loop**: Agent screenshots its work, rings the bug, fixes it, ticks it. Variants: Browser check, Test suite, Game playtest.
- 19 **Fail marker**: Honest failure call-out on the output: strike, ring or red error line. Variants: Wrong answer in chat, Broken app, Terminal error.
- 20 **Build gallery**: A clean grid or reel of real things people built with a model, each with its creator handle and the model's mark. Variants: 2x2 grid, Horizontal reel, Single hero.
- 21 **Live deploy**: Local preview, URL types in, live site opens, link copies. Variants: Vercel, ChatGPT Sites, Claude publish.

### Agents and workflows

- 22 **Sub-agent fan-out**: The coordinator agent's live task list: parallel sub-agents appear as rows, each streams its status and ticks done, then a merged summary lands (a real product surface, not a node diagram). Variants: Claude Code, Codex, Grok Bot.
- 23 **Handoff chain**: A task passing between real surfaces: you ask your personal agent, it opens the job in the coding agent, and the result comes back to you (the actual chat, task and notification surfaces, not boxes and arrows). Variants: Voice to dots to Codex, Slack to Grok Bot to Cursor, Gmail to Muse to Calendar.
- 24 **Connector hub**: The agent's real Connectors settings: Gmail, Slack, Notion, GitHub and Calendar switch on one by one and show connected. Variants: ChatGPT apps, Claude connectors, Muse.
- 25 **Background agent**: The laptop lid closes, the cloud task card keeps progressing, and a done notification arrives. Variants: Codex cloud, Projects in Claude Code, Cursor background agents.
- 26 **Scheduled run**: Week strip with recurring task pills firing on time. Variants: dots heartbeat, ChatGPT tasks, Codex automations.
- 27 **Inbox triage**: Inbox sorts itself; Reply/Skip/Urgent chips land; drafted reply slides out. Variants: dots, Grok Bot, Jev confidence scores.
- 28 **Computer use**: Agent cursor with a badge opens and drives a real desktop app. Variants: Codex driving Blender, Muse on Mac, Claude.
- 29 **Skill install**: A SKILL.md card drops into the agent skills folder; a new ability lights up. Variants: Claude Code, Codex, ChatGPT.
- 30 **Memory bank**: The real memory surface: facts from a chat get saved into the memory list, then recalled in a new chat. Variants: ChatGPT memory, Claude memory, Obsidian second brain.

### Models and benchmarks

- 31 **Benchmark bars**: 3-5 models bars grow with logos at the base; the winner takes the accent. Variants: Terminal-Bench 4.0, ARC-AGI-3, Humanity's Last Exam.
- 32 **Score jump**: Old score, arrow, new score, delta counts up. Variants: Version on version, Sibling model, Against a human baseline.
- 33 **Model family**: A lab's model lineup as one clean spec picker: tiers side by side with speed, price and intelligence; one is marked recommended. Variants: Anthropic (Haiku / Sonnet / Opus), OpenAI (Luna / Sol / Astra), Google (Flash / Argon).
- 34 **Version timeline**: Model versions on a dated line, each with its key number. Variants: Claude, GPT, Gemini.
- 35 **Model card**: Spec card: name, context, price in/out, date, availability chips. Variants: OpenAI, Anthropic, Google.
- 36 **Context window**: A container fills with documents up to the model limit. Variants: One model, 272K vs 1M, Context rot.
- 37 **Token counter**: A sentence splits into token chips while a counter climbs. Variants: Tokenizing, Live run counter, Input vs output.
- 38 **Leaderboard climb**: The new model slides into #1 and the rest shift down. Variants: LMArena, Artificial Analysis, OpenRouter, Comparisons.
- 39 **Same prompt race**: One prompt into two real app windows; timers run; finish order lands. Variants: ChatGPT vs Claude, Codex vs Claude Code, Gemini vs Grok.
- 40 **Output face-off**: Two results side by side under their wordmarks; the winner ticks, the loser dims. Variants: Websites, 3D games, Images.
- 41 **Spec compare**: Columns of price, context, speed, best-for with ticks. Variants: 2-way, 3-way, With a pick column.
- 42 **Before and after**: A long manual checklist of steps and tools collapses into a single prompt bar. Variants: Steps collapse, Time collapse, Cost collapse.
- 43 **Best model for**: A clean recommendation table: task rows, with the recommended model chip landing in each row. Variants: By task, By budget, By speed.

### Launch and news

- 44 **Model lockup**: Lab mark, model name, version number ticks into place. Variants: OpenAI GPT-6 Astra, Anthropic Claude Opus 5.5, Google Gemini 4 Argon.
- 45 **Blog highlight**: Official post or system card scrolls; one sentence highlights. Variants: OpenAI blog, Anthropic system card, Google DeepMind blog.
- 46 **Launch post**: The real X launch post recreated with its media playing. Variants: @OpenAI, @claudeai, @GoogleDeepMind.
- 47 **Rollout chips**: Who gets it: tiers, regions, platforms light up. Variants: Plan tiers, Regions, Platforms.

### Pricing and limits

- 48 **Plan cards**: Subscription tiers; the one you need lifts. Variants: ChatGPT, Claude, Grok.
- 49 **API price tag**: $ in / $ out per 1M tokens with the old price struck through. Variants: Single model, 3-model compare, Price cut.
- 50 **Run receipt**: A receipt prints for one task: tokens, minutes, tool calls, total cost. Variants: Single run, Overnight run, Swarm run.

### Lower thirds and labels

- 51 **Name lower third**: Speaker/guest name and role over A-roll; a tasteful line, pill or accent bar that slides in and settles. AI context: the guest is an AI researcher; the name is a placeholder, e.g. "Your Name · Research Scientist, Agents". Variants: Minimal line, Pill, Accent bar.
- 52 **Source tag**: Small corner credit for third-party AI footage, e.g. "SOURCE: @OpenAI" with the real favicon/mark. Variants: Corner chip, Bottom bar, With favicon.
- 53 **Keyword pills**: One to three floating keyword pills near the speaker's gesture, e.g. "Agents", "MCP", "Context window". Variants: Single, Pair, Trio stagger.
- 54 **Point counter**: Corner badge counting through "4 reasons Claude Code beat Codex this week". Variants: Numeral, Progress dots, Checklist.
- 55 **Air-quote pop**: A sarcastic quoted claim beside the speaker: "AGI", "up to 10x faster", "PhD-level". Variants: Quoted word, Strikethrough relabel, Allegedly.
- 56 **Timestamp chip**: Date / relative-time context for a clip or launch, e.g. "Sep 29, 2026 · DevDay", "3 days ago". Variants: Date, Relative time, Live clock.
- 57 **Handle credit**: Crediting whoever built the demo on screen: an X handle, a GitHub repo, a YouTube channel. Variants: X, GitHub, YouTube.

### B-roll frames

- 59 **Framed B-roll**: A third-party AI clip (official launch footage, a screen recording of Claude Code) in a clean frame with a source line on the stage. Variants: Rounded frame, Device bezel, Full-bleed + source.
- 60 **Face PiP**: Rounded presenter inset that keeps the face on screen while a full-frame AI graphic (a ChatGPT screen) plays. Variants: Corner circle, Corner rounded, Side strip.
- 61 **Blurred-backdrop insert**: An AI product clip or screenshot centred over a blurred, darkened copy of your own footage. Variants: Clip, Screenshot, Vertical video.
- 62 **Split screen**: Two clips side by side with a divider and labels: ChatGPT vs Claude running the same demo; then vs now. Variants: 50/50, 70/30, Then/Now.
- 63 **Phone recording frame**: A vertical phone capture of an AI app (ChatGPT voice, Grok, Gemini Live) centred in a bezel with clean sides. Variants: iPhone, Android, Frameless.
- 64 **Screen zoom**: A screen recording of an AI tool with a smooth punch-in to one area and a ring on the target (the model picker, a tool call). Variants: Punch-in, Spotlight dim, Cursor follow.
- 65 **Own-video card**: Your past AI video as a YouTube watch-page card: "remember when I tested GPT-6…". Variants: Thumbnail card, Channel card, Playlist.

### Evidence and quotes

- 67 **Post card**: A real-style launch or reaction post with the key phrase highlighted and optional media. Variants: X, Threads, LinkedIn.
- 69 **Document excerpt**: A system card, research paper or PDF page: the rest dims, one line highlights, slow push-in. Variants: Paper, PDF, Slide.
- 71 **Floating screenshot**: A screenshot of an AI product on the stage with a soft shadow and a source chip. Variants: Single, Stacked pair, Cascade.
- 72 **Email card**: An email (From / Subject / body) with the key line highlighted: a launch announcement, an agent's drafted reply. Variants: Gmail, Apple Mail, Plain.

### AI: usage and cost

- 90 **Limit reached**: The usage bar hits the cap and the product's real limit banner slides in with a reset countdown. Variants: Claude, ChatGPT, Codex.

## Sample site built from it
Fictional bakery site, 7 components with the copy rewritten. Working folder `/workspace/eptwts-sample/`. See the resource README for the live link once published.

Live: https://floral-saddle-gr69.here.now/ (Third Rise Bakery, light and dark toggle). Components used: Prompt reveal (16), Inbox triage (27), Skill install (29), Run receipt (50), Terminal run (04), Build timer (17), Chat prompt (01). Build notes: /workspace/eptwts-sample/PUBLISHED.md. Method to reuse: download `https://ai-component-library-dun.vercel.app/projects/<slug>.zip`, edit CONFIG in index.html, `npx hyperframes@0.8.162 render . --variables '{"variant":"0","theme":"light"}' -o out.mp4`. Publish only the MP4s.
