# EP's Video Components Library: Vera's working notes

Saved 2026-11-29 at Najee's request (relayed by Claudia). Unlike the other named references, Vera should bring this one up herself: suggest or use the right components whenever a video, explainer, promo or website section shows an AI product, chat, terminal, inbox, receipt, skill install, model comparison, usage or cost, and so on.

- The library: https://www.everestchris.com/components, made by Chris (@everestchris6) and shared by EP (@eptwts). It's free. There are 69 components, each with 3 variants in light and dark.
- The full source note is /home/box/resource-library/vera-design/2026-11-29-eptwts-video-components-library.md.
- Each component's page is https://www.everestchris.com/components/<slug>.
- To get one, download https://ai-component-library-dun.vercel.app/projects/<slug>.zip and unzip it into components/<slug>/.
- To change the copy, edit the CONFIG block at the top of the script in index.html. It's a HyperFrames plus GSAP composition at 1920x1080, 30 fps.
- To render: `npx hyperframes@0.8.162 render . --variables '{"variant":"0","theme":"light"}' -o out.mp4`. An 8 second clip takes about 20 seconds on the box.
- Licence: publish only the MP4 renders. Never publish the component source or `assets/kit/motion/motion.js`, because its licence bars redistribution.
- Taste check: the bundled fonts are Inter, Source Serif 4 and JetBrains Mono, and Najee dislikes Inter and the serif-italic look. Swap the fonts in CONFIG or CSS when a component sits on one of his own pages.
- Worked example: https://floral-saddle-gr69.here.now/ (folder /workspace/eptwts-sample/). It uses prompt-reveal, inbox-triage, skill-install, run-receipt, terminal-run, build-timer and chat-prompt.

## All 69 components (slug, number and name, then what it shows and its variants)

### Product UI

- `chat-prompt` (01 Chat prompt): Prompt types into the real chat window, sends, reply streams in. Variants: ChatGPT, Claude, Gemini.
- `composer-bar` (02 Composer bar): Only the input box floating on the stage: prompt types, attachment chips drop in, send pulses. Variants: ChatGPT, Claude, Grok.
- `model-picker` (03 Model picker): Model/effort dropdown opens, cursor picks, it locks in. Variants: ChatGPT (GPT-6 Astra / Sol / Luna), Claude (Opus / Sonnet / Haiku 5.5), Codex effort (low to xhigh).
- `terminal-run` (04 Terminal run): Agent CLI: task typed, Read/Edit/Bash tool calls tick by, diff summary, done line. Variants: Claude Code, Codex CLI, Gemini CLI.
- `coding-app` (05 Coding app): Desktop agent app: thread list, active task streaming, status chips go running to done. Variants: Codex app, Projects in Claude Code, Cursor.
- `agent-notification` (06 Agent notification): Lock-screen / Mac notification from a personal agent, then push-in. Variants: dots, Grok Bot, Muse.
- `agent-chat-thread` (07 Agent chat thread): You text your agent in a messaging app; typing dots; it replies with a done card. Variants: dots in iMessage, Grok Bot in Slack, Muse in WhatsApp.
- `browser-agent` (08 Browser agent): Agent cursor clicks through a website; step chips stack. Variants: ChatGPT agent, Claude in Chrome, Perplexity Comet.
- `diff-card` (09 Diff card): Files changed, green/red lines, +312 -48 count up, merged badge. Variants: GitHub PR, Cursor review, Codex code review.
- `artifact-panel` (10 Artifact panel): Chat on the left; the built thing slides out on the right and comes alive. Variants: Claude artifact, ChatGPT canvas, Gemini canvas.
- `sourced-answer` (11 Sourced answer): Answer builds line by line while numbered source chips pop in. Variants: Perplexity, ChatGPT search, Gemini Deep Research.
- `approval-gate` (12 Approval gate): Agent pauses at a permission prompt; approve, it continues. Variants: dots approval, Claude Code permission, Codex sandbox.
- `usage-meter` (13 Usage meter): The real usage panel: 5-hour and weekly bars fill to a percent. Variants: Claude, Codex, Cursor.
- `voice-call` (14 Voice call): Call screen with your agent: live waveform and captions of what it is doing. Variants: dots call, ChatGPT Voice, Gemini Live.

### Prompts and results

- `prompt-to-result` (15 Prompt to result): Prompt card, arrow, the output under the product wordmark. Variants: App (Codex), 3D scene (Codex + Blender), Image (ChatGPT Images).
- `prompt-reveal` (16 Prompt reveal): The full prompt, big and readable; key phrases light up as read. Variants: One-liner, Long prompt that scrolls, Prompt with attached files.
- `build-timer` (17 Build timer): The output builds up in stages while an elapsed timer runs, ending on a quiet '1 prompt · 16 min' stamp. Variants: Minutes, Hours, Overnight.
- `self-check-loop` (18 Self-check loop): Agent screenshots its work, rings the bug, fixes it, ticks it. Variants: Browser check, Test suite, Game playtest.
- `fail-marker` (19 Fail marker): Honest failure call-out on the output: strike, ring or red error line. Variants: Wrong answer in chat, Broken app, Terminal error.
- `build-gallery` (20 Build gallery): A clean grid or reel of real things people built with a model, each with its creator handle and the model's mark. Variants: 2x2 grid, Horizontal reel, Single hero.
- `live-deploy` (21 Live deploy): Local preview, URL types in, live site opens, link copies. Variants: Vercel, ChatGPT Sites, Claude publish.

### Agents and workflows

- `subagent-fanout` (22 Sub-agent fan-out): The coordinator agent's live task list: parallel sub-agents appear as rows, each streams its status and ticks done, then a merged summary lands (a real product surface, not a node diagram). Variants: Claude Code, Codex, Grok Bot.
- `handoff-chain` (23 Handoff chain): A task passing between real surfaces: you ask your personal agent, it opens the job in the coding agent, and the result comes back to you (the actual chat, task and notification surfaces, not boxes and arrows). Variants: Voice to dots to Codex, Slack to Grok Bot to Cursor, Gmail to Muse to Calendar.
- `connector-hub` (24 Connector hub): The agent's real Connectors settings: Gmail, Slack, Notion, GitHub and Calendar switch on one by one and show connected. Variants: ChatGPT apps, Claude connectors, Muse.
- `background-agent` (25 Background agent): The laptop lid closes, the cloud task card keeps progressing, and a done notification arrives. Variants: Codex cloud, Projects in Claude Code, Cursor background agents.
- `scheduled-run` (26 Scheduled run): Week strip with recurring task pills firing on time. Variants: dots heartbeat, ChatGPT tasks, Codex automations.
- `inbox-triage` (27 Inbox triage): Inbox sorts itself; Reply/Skip/Urgent chips land; drafted reply slides out. Variants: dots, Grok Bot, Jev confidence scores.
- `computer-use` (28 Computer use): Agent cursor with a badge opens and drives a real desktop app. Variants: Codex driving Blender, Muse on Mac, Claude.
- `skill-install` (29 Skill install): A SKILL.md card drops into the agent skills folder; a new ability lights up. Variants: Claude Code, Codex, ChatGPT.
- `memory-bank` (30 Memory bank): The real memory surface: facts from a chat get saved into the memory list, then recalled in a new chat. Variants: ChatGPT memory, Claude memory, Obsidian second brain.

### Models and benchmarks

- `benchmark-bars` (31 Benchmark bars): 3-5 models bars grow with logos at the base; the winner takes the accent. Variants: Terminal-Bench 4.0, ARC-AGI-3, Humanity's Last Exam.
- `score-jump` (32 Score jump): Old score, arrow, new score, delta counts up. Variants: Version on version, Sibling model, Against a human baseline.
- `model-family` (33 Model family): A lab's model lineup as one clean spec picker: tiers side by side with speed, price and intelligence; one is marked recommended. Variants: Anthropic (Haiku / Sonnet / Opus), OpenAI (Luna / Sol / Astra), Google (Flash / Argon).
- `version-timeline` (34 Version timeline): Model versions on a dated line, each with its key number. Variants: Claude, GPT, Gemini.
- `model-card` (35 Model card): Spec card: name, context, price in/out, date, availability chips. Variants: OpenAI, Anthropic, Google.
- `context-window` (36 Context window): A container fills with documents up to the model limit. Variants: One model, 272K vs 1M, Context rot.
- `token-counter` (37 Token counter): A sentence splits into token chips while a counter climbs. Variants: Tokenizing, Live run counter, Input vs output.
- `leaderboard-climb` (38 Leaderboard climb): The new model slides into #1 and the rest shift down. Variants: LMArena, Artificial Analysis, OpenRouter, Comparisons.
- `same-prompt-race` (39 Same prompt race): One prompt into two real app windows; timers run; finish order lands. Variants: ChatGPT vs Claude, Codex vs Claude Code, Gemini vs Grok.
- `output-faceoff` (40 Output face-off): Two results side by side under their wordmarks; the winner ticks, the loser dims. Variants: Websites, 3D games, Images.
- `spec-compare` (41 Spec compare): Columns of price, context, speed, best-for with ticks. Variants: 2-way, 3-way, With a pick column.
- `before-after` (42 Before and after): A long manual checklist of steps and tools collapses into a single prompt bar. Variants: Steps collapse, Time collapse, Cost collapse.
- `best-model-for` (43 Best model for): A clean recommendation table: task rows, with the recommended model chip landing in each row. Variants: By task, By budget, By speed.

### Launch and news

- `model-lockup` (44 Model lockup): Lab mark, model name, version number ticks into place. Variants: OpenAI GPT-6 Astra, Anthropic Claude Opus 5.5, Google Gemini 4 Argon.
- `blog-highlight` (45 Blog highlight): Official post or system card scrolls; one sentence highlights. Variants: OpenAI blog, Anthropic system card, Google DeepMind blog.
- `launch-post` (46 Launch post): The real X launch post recreated with its media playing. Variants: @OpenAI, @claudeai, @GoogleDeepMind.
- `rollout-chips` (47 Rollout chips): Who gets it: tiers, regions, platforms light up. Variants: Plan tiers, Regions, Platforms.

### Pricing and limits

- `plan-cards` (48 Plan cards): Subscription tiers; the one you need lifts. Variants: ChatGPT, Claude, Grok.
- `api-price-tag` (49 API price tag): $ in / $ out per 1M tokens with the old price struck through. Variants: Single model, 3-model compare, Price cut.
- `run-receipt` (50 Run receipt): A receipt prints for one task: tokens, minutes, tool calls, total cost. Variants: Single run, Overnight run, Swarm run.

### Lower thirds and labels

- `name-lower-third` (51 Name lower third): Speaker/guest name and role over A-roll; a tasteful line, pill or accent bar that slides in and settles. AI context: the guest is an AI researcher; the name is a placeholder, e.g. "Your Name · Research Scientist, Agents". Variants: Minimal line, Pill, Accent bar.
- `source-tag` (52 Source tag): Small corner credit for third-party AI footage, e.g. "SOURCE: @OpenAI" with the real favicon/mark. Variants: Corner chip, Bottom bar, With favicon.
- `keyword-pills` (53 Keyword pills): One to three floating keyword pills near the speaker's gesture, e.g. "Agents", "MCP", "Context window". Variants: Single, Pair, Trio stagger.
- `point-counter` (54 Point counter): Corner badge counting through "4 reasons Claude Code beat Codex this week". Variants: Numeral, Progress dots, Checklist.
- `air-quote-pop` (55 Air-quote pop): A sarcastic quoted claim beside the speaker: "AGI", "up to 10x faster", "PhD-level". Variants: Quoted word, Strikethrough relabel, Allegedly.
- `timestamp-chip` (56 Timestamp chip): Date / relative-time context for a clip or launch, e.g. "Sep 29, 2026 · DevDay", "3 days ago". Variants: Date, Relative time, Live clock.
- `handle-credit` (57 Handle credit): Crediting whoever built the demo on screen: an X handle, a GitHub repo, a YouTube channel. Variants: X, GitHub, YouTube.

### B-roll frames

- `framed-broll` (59 Framed B-roll): A third-party AI clip (official launch footage, a screen recording of Claude Code) in a clean frame with a source line on the stage. Variants: Rounded frame, Device bezel, Full-bleed + source.
- `face-pip` (60 Face PiP): Rounded presenter inset that keeps the face on screen while a full-frame AI graphic (a ChatGPT screen) plays. Variants: Corner circle, Corner rounded, Side strip.
- `blurred-backdrop-insert` (61 Blurred-backdrop insert): An AI product clip or screenshot centred over a blurred, darkened copy of your own footage. Variants: Clip, Screenshot, Vertical video.
- `split-screen` (62 Split screen): Two clips side by side with a divider and labels: ChatGPT vs Claude running the same demo; then vs now. Variants: 50/50, 70/30, Then/Now.
- `phone-recording-frame` (63 Phone recording frame): A vertical phone capture of an AI app (ChatGPT voice, Grok, Gemini Live) centred in a bezel with clean sides. Variants: iPhone, Android, Frameless.
- `screen-zoom` (64 Screen zoom): A screen recording of an AI tool with a smooth punch-in to one area and a ring on the target (the model picker, a tool call). Variants: Punch-in, Spotlight dim, Cursor follow.
- `own-video-card` (65 Own-video card): Your past AI video as a YouTube watch-page card: "remember when I tested GPT-6…". Variants: Thumbnail card, Channel card, Playlist.

### Evidence and quotes

- `post-card` (67 Post card): A real-style launch or reaction post with the key phrase highlighted and optional media. Variants: X, Threads, LinkedIn.
- `document-excerpt` (69 Document excerpt): A system card, research paper or PDF page: the rest dims, one line highlights, slow push-in. Variants: Paper, PDF, Slide.
- `floating-screenshot` (71 Floating screenshot): A screenshot of an AI product on the stage with a soft shadow and a source chip. Variants: Single, Stacked pair, Cascade.
- `email-card` (72 Email card): An email (From / Subject / body) with the key line highlighted: a launch announcement, an agent's drafted reply. Variants: Gmail, Apple Mail, Plain.

### AI: usage and cost

- `limit-reached` (90 Limit reached): The usage bar hits the cap and the product's real limit banner slides in with a reset countdown. Variants: Claude, ChatGPT, Codex.