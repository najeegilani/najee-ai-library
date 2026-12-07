# Build brief: "The Specialist", a long-form, motion-rich web page on building cold offers that strangers say yes to

You are building one complete, production-quality web page from scratch. Everything you need is in this brief: the goal, the full written content, the design system, the motion plan, the list of banned "AI look" patterns, the tech stack, and the checks to run before you call it done. Do not ask me questions. Where something is unspecified, make the choice a senior human designer at an independent studio would make, and note it in `DECISIONS.md`.

---

## 1. What this page is

A single long-scroll page that teaches, step by step, how to build an offer for cold outreach that a total stranger believes and says yes to. It is written in first person by an operator who has done this work. There is **no author name, no company name, no testimonials, no citations, and no references to any other person, book, or framework creator anywhere on the page.** The voice is the authority.

The page has two jobs:
1. **Teach.** A reader should finish it able to write a strong cold offer for their own business.
2. **Become a motion graphic.** Every section will later be screen-recorded and cut into a 60 to 90 second video. So each section must work as a self-contained 16:9 "scene" with a clear entrance, a clear peak moment, and a clean resting state.

**The spine of the story:** a "handyman" who says "we do everything" loses to a "specialist" who walks in, names the exact problem, and offers one precise fix. The page opens with the handyman's mess collapsing, walks through twelve principles, and closes on a worked example (a speed-to-lead service called **Instant Reply**) built using every principle.

---

## 2. Design direction (read this twice)

### The concept: "The Service Manual"
The page should feel like a beautifully printed technician's field manual crossed with a repair work order. Think of a mid-century industrial service binder, a machinist's spec sheet, a ruled carbon-copy job ticket, and an editorial magazine spread, all made by a person with taste. Paper, ink, rules, stamps, part numbers, margin notes, diagrams. Confident, warm, a little dry-humored. Nothing glows.

### Colour (use exactly these, defined as CSS custom properties)
| Token | Hex | Use |
|---|---|---|
| `--paper` | `#EFE9DD` | Main background. Warm, slightly yellowed stock. |
| `--paper-deep` | `#E4DCCB` | Alternate section bands, cards, form fields. |
| `--ink` | `#1B1A17` | All body text and primary lines. Never pure black. |
| `--pencil` | `#7D776B` | Secondary text, captions, rules, margin notes. |
| `--signal` | `#C8371D` | Work-order red. Stamps, the single key word per section, the active state. Use sparingly: max ~5% of any screen. |
| `--blueprint` | `#2E4A68` | Diagrams and technical overlays only. |
| `--brass` | `#B08A3E` | Tiny accents only (a dial needle, a tier medal). Max two uses on the page. |

Rules: no gradients anywhere except a barely visible paper grain. No dark mode. No transparency-on-blur effects. Contrast for body text must pass WCAG AA.

### Typography (self-host via `@fontsource` packages or downloaded woff2; do not use the Google Fonts CDN at runtime)
- **Display / headlines:** `Gloock` (high-contrast serif). Large, tight leading (0.95 to 1.0), slight negative tracking on sizes above 64px.
- **Body:** `Newsreader` (optical-size serif), 19 to 21px on desktop, line-height 1.55, measure 60 to 68 characters.
- **Labels, part numbers, data, form fields:** `Martian Mono`, uppercase for small labels, tracked +4% to +8%, 11 to 13px.
- Use real typographic detail: hanging punctuation where supported, `font-variant-numeric: tabular-nums` for all figures, proper curly quotes and apostrophes, true multiplication sign ×, and non-breaking spaces to stop orphans in headlines.
- Headline sizes come from a deliberate scale (for example 14 / 17 / 21 / 28 / 40 / 64 / 104 / 152 px), with `clamp()` for fluid scaling.

### Layout
- A 12-column editorial grid with a visible logic: a narrow left margin column (columns 1 to 2) holds section numbers, part codes, and handwritten-style margin notes; the main column holds the text; diagrams break out across the full width.
- Asymmetry on purpose. Not every section is centred. Headlines sometimes hang into the margin.
- Hairline rules (1px `--ink` at 20% to 100%) separate things instead of boxes and shadows.
- Every section has a "part number" label like `SEC. 04 / POSITION` set in Martian Mono in the margin.
- Generous, uneven whitespace. Some sections are dense like a spec sheet, others are one sentence on an empty page. Rhythm matters more than uniformity.

### Graphics
- **All illustration is custom SVG drawn in code**, in a consistent line-drawing style: 1.5px strokes in `--ink` or `--blueprint`, flat `--paper-deep` fills, `--signal` only for the thing that matters. Think technical diagram, exploded-view drawing, and rubber stamp.
- Recurring graphic devices: rubber stamps (rotated 3 to 7 degrees, slightly rough edge via an SVG turbulence filter), ruled work-order tickets, dimension lines with arrows, callout leaders pointing at diagram parts, a pressure gauge or dial, index tabs.
- A subtle paper grain overlay (SVG `feTurbulence` noise at 3% to 5% opacity, static, not animated).
- **No stock photos, no AI-generated images, no emoji, no icon-library icons** (no Lucide, Heroicons, Font Awesome, Material). If you need a pictogram, draw it as SVG in the line style above.

---

## 3. Banned: the "AI slop" checklist

Before writing any CSS, read this list. If any of these appear in the final build, it fails. Run a final pass specifically looking for each one.

**Fonts:** Inter, Roboto, Open Sans, Poppins, Montserrat, Lato, Nunito, Raleway, Manrope, Plus Jakarta Sans, DM Sans, Space Grotesk, Outfit, Sora, Satoshi, General Sans, Geist, Instrument Serif, Playfair Display, Fraunces, system-ui as a design choice, and any "Inter-plus-a-serif-for-headlines" combination.

**Colour:** purple, violet, indigo, or blue-to-purple gradients; teal-to-blue gradients; neon cyan or neon green on black; "tech dark mode" (#0A0A0A backgrounds with glowing accents); pastel rainbow palettes; any gradient text; any glowing box-shadow or coloured glow; pure #000 on pure #FFF.

**Components and layout:** the centred hero with a pill badge above the headline ("✨ New"); gradient blob or mesh backgrounds; glassmorphism and backdrop blur cards; the three-column feature grid with an icon in a rounded square above a bolded title and two lines of grey text; bento grids; floating 3D shapes; rounded-2xl cards with soft drop shadows everywhere; "trusted by" logo strips; fake testimonial carousels; pricing tables; FAQ accordions with chevrons; sticky "Get started" pill buttons; avatar stacks; star ratings; dashboards of fake stats with "+247%" counters; marquee rows of logos; generic wavy SVG section dividers; dot-grid or grid-line backgrounds as decoration.

**Motion:** everything fading up 20px with the same stagger; infinite floating or bobbing; parallax blobs; cursor-follower glows; typewriter effect on the hero; shimmering skeleton gradients; confetti; tilt-on-hover cards.

**Copy:** em dashes (use periods, commas, or separate sentences instead, zero em dashes on the page); the words "unlock", "elevate", "seamless", "supercharge", "revolutionize", "game-changer", "leverage" (as a verb), "cutting-edge", "next-level", "harness", "empower", "streamline", "in today's fast-paced world", "it's not just X, it's Y", "say goodbye to", "look no further"; rhetorical triplets in every paragraph; exclamation marks; emoji.

**General tell:** if a section could be dropped into any other SaaS landing page unchanged, redesign it.

---

## 4. Motion system

### Stack
- **GSAP 3 + ScrollTrigger** (npm) for all timeline and scroll work. GSAP's plugins are now free, so use **SplitText**, **DrawSVG**, **MorphSVG**, and **Flip** where they help.
- **Lenis** for smooth scroll, tuned light (`lerp: 0.1`).
- No other animation libraries.

### Principles
- Motion explains. Every animation shows a cause and effect from the content: something collapses, gets diagnosed, gets measured, gets stamped. Nothing moves just to move.
- Use a small, named set of easings: `--ease-paper: cubic-bezier(.2,.7,.1,1)` for things settling, `power3.inOut` for camera-like moves, and a short `back.out(1.6)` only for stamps landing.
- Physical metaphors: paper slides, stamps thump (scale 1.25 to 1 with a 2px shake), pencil lines draw on (DrawSVG), needles swing and overshoot, tickets tear along a perforation.
- Each section's main sequence is a **pinned scroll-scrubbed timeline** (pin for 100% to 200% of viewport height), so scrolling feels like turning a crank. Secondary details animate once on enter.
- **Recording mode:** if the URL has `?record=1`, disable Lenis and scroll-scrub, and instead autoplay every section's timeline in order at real time, holding each resting state for 2.5 seconds. Expose `window.__scenes` as an array of `{id, duration}` and fire a `scene:start` / `scene:end` CustomEvent on `document` for each, so the page can be captured to video frame-accurately. All motion must be deterministic: no `Math.random()` at runtime (seed any variation at build time).
- Respect `prefers-reduced-motion`: show every section in its final resting state, with fades only.
- Target 60fps. Animate only `transform` and `opacity` (and SVG stroke properties). No layout thrashing.

---

## 5. Page structure and full copy

Use this copy as written. You may tighten a line for layout, but do not add new claims, statistics, names, or testimonials. Section codes go in the margin.

---

### SEC. 00 / HERO: "The Handyman Problem"

**Visual and motion:** The screen fills with a messy, overlapping pile of 14 work-order tickets, each a vague service: "AI AUTOMATION", "CRM SETUP", "CHATBOTS", "LEAD GEN", "WE DO IT ALL", "CONTENT", "WEBSITES", "ZAPIER", "ADS", "GROWTH", "OUTREACH", "CONSULTING", "WORKFLOWS", "FULL SERVICE". On scroll, the pile slumps and slides off the bottom like papers knocked off a desk. One clean ticket remains, and a red stamp thumps onto it: **SPECIALIST**.

**Headline (Gloock, huge):**
> Nobody hires a handyman to fix a burst pipe.

**Sub:**
> They call a plumber. Cold outreach works the same way. If your offer says "we do everything", a stranger hears "I'm not sure what I do". This is how to build an offer a stranger believes the first time they read it.

**Margin note:** `MANUAL NO. 01 · COLD OFFERS · 12 PARTS`

---

### SEC. 01 / DESCRIPTION: "You don't have an offer yet. You have a description."

**Visual:** A ticket reading "We run cold email campaigns." gets crossed out with a pencil line (DrawSVG). Beneath it, a new ticket assembles itself field by field like a form being filled in: OUTCOME → TIMEFRAME → WITHOUT THE HASSLE OF → IF IT FAILS.

**Copy:**
> "We build automations." "We run cold email." "We do AI for businesses." Those are descriptions. They tell a stranger what you do. They don't tell them what they get.
>
> An offer has four parts:
> **A clear result.** What changes for them.
> **A clear timeframe.** When it happens.
> **Without the thing they hate.** The hassle, the risk, the extra work.
> **And a reason it's safe to say yes.** What happens if it doesn't work.
>
> Here's the shape: *"We'll book you 5 to 10 qualified sales calls in the next 28 days, or you don't pay."*
>
> The test is simple. If a stranger with no reason to trust you wouldn't want it, you don't have an offer yet.

---

### SEC. 02 / EXCAVATE: "The best offers are dug up, not made up."

**Visual:** A cross-section of ground, like a geology diagram. The surface layer is cluttered with labelled signposts: "FUNDING ROUND", "JOB POST", "VISITED PRICING PAGE". The camera scrolls down through strata labelled "SALES CALLS", "LOST DEALS", "FORUM COMPLAINTS", "INDUSTRY CHANGES", until it reaches a small glowing (not neon, just `--signal` fill) object at the bottom, labelled with a callout: "THE OFFER NOBODY ELSE IS MAKING".

**Copy:**
> Most offers are invented at a whiteboard. The best ones are found.
>
> The offer is the single biggest lever in cold outreach. Better copy, better lists, and better tools all matter less than what you're actually offering. And the strongest offer in any market is usually one your competitors would never think to make, but your customers would love.
>
> You find it by digging:
> **Read the sales calls you won and lost.** The words buyers use are your offer.
> **Talk to whoever does the selling.** They hear the real objections.
> **Read where your buyers complain.** Forums, communities, review sites.
> **Watch what's changing.** New rules, new tools, new pressure on their industry.
>
> Cold email is the fastest place to test what you dig up. You know within days whether strangers care.

---

### SEC. 03 / SITUATIONS: "Signals tell you who's shopping. Situations tell you who's hurting."

**Visual:** Two columns of labelled tickets. Left column: "SIGNALS" (visited your pricing page, posted a job, raised money). A small gauge above it shows only a sliver filled: "ALREADY SHOPPING". Right column: "SITUATIONS". Each ticket draws a dimension line to a consequence:
- "Raised money" + "no head of marketing" → "Spending blind"
- "Running paid ads" + "no follow-up system" → "Paying for leads that go cold"
- "Team doubled this year" + "same old process" → "Things are breaking"
- "Won a big contract" → "Cash gap until the invoice pays"

**Copy:**
> A signal says someone might be in the market right now. A pricing page visit, a new job post, a funding announcement. Signals are useful, but they only catch the small slice of buyers who are already shopping, and everyone else is emailing them too.
>
> A situation is different. It's a set of facts that only an expert would read as a problem. A company running heavy paid ads with nobody following up on the leads. A team that doubled in size with the same process it had at ten people. A business that just won a large contract and now has to fund the work before the invoice pays.
>
> When you build the offer around the situation, your email stops looking like an ad. It looks like someone who understands their business.
>
> One warning. A campaign aimed at a hot signal can get great replies because of timing, not because the offer is good. Test your offer outside the signal too, so you know what's actually working.

---

### SEC. 04 / POSITION: "How many ways can you sell a brick?"

**Visual:** One brick, drawn as an isometric line drawing, centred. As the reader scrolls, it re-labels itself three times with a Flip/morph transition: as a **doorstop** (a door appears), as **art** (a plinth and a gallery label appear), as a **building block** (a wall assembles around it). Each label is a little museum-style placard.

**Copy:**
> The same product can be a doorstop, a sculpture, or the start of a house. What it is depends on who it's for.
>
> Your service is the same. A meeting recorder pitched as "like the others, but live" is forgettable. The same tool pitched to a first-time founder making their first sales hire, as "teach it how you sell, then it coaches your new rep live on every call", is an offer. Pitched to a CTO who keeps getting stuck on late-stage security questions, it's a completely different offer again.
>
> Pick who it's for, then shape it for them. If you're for everyone, you're for no one.
>
> And don't solve weak positioning by piling on freebies. "Free forever" and "we'll pay you if it fails" often push serious buyers away. Knowing something true about their situation that nobody else has told them is worth more than any discount.

---

### SEC. 05 / VALUE: "Want it. Believe it. Get it fast. Get it easy."

**This is the interactive centrepiece.** Build a working **Offer Value Machine**: a drawn instrument panel with a fraction.

- Top of the fraction: two dials, **SIZE OF THE RESULT** and **BELIEF IT'S POSSIBLE**.
- Bottom: two dials, **TIME TO RESULT** and **EFFORT REQUIRED**.
- A large pressure gauge on the right shows **OFFER STRENGTH**, computed live as `(result × belief) / (time × effort)` normalized to 0 to 100.
- **The twist:** turning SIZE OF THE RESULT above about 70% automatically drags BELIEF down (strangers stop believing huge promises), so the gauge drops. The needle should visibly swing and overshoot.
- Then a fifth control slides in from the margin, a brass lever labelled **SPEAKS THEIR LANGUAGE**. Pulling it raises BELIEF back up, shortens how TIME feels, and lowers how EFFORT feels, and the gauge climbs into the red "STRONG" zone. A stamp lands: **BELIEVABLE**.
- Below the machine, two example offers update with the state: a weak one ("We'll make you go viral on LinkedIn.") and a strong one ("We'll make you the most talked-about founder in your startup cohort in five posts, so every sales call starts warm.").
- In `?record=1` mode, the machine plays this whole sequence automatically.
- It must be keyboard accessible (dials are `input type=range` underneath, styled as drawings) and have live text values for screen readers.

**Copy:**
> Every offer is weighed the same way, whether the buyer knows it or not. How big is the result? How likely is it to actually happen? How long will it take? How much work will it cost me?
>
> Make the result bigger and it gets more exciting, until it gets less believable. With strangers, a specific result beats a big one every time.
>
> Then there's the part most people forget: **speaking their language.** You know the feeling when you walk into a restaurant and the waiter greets you in your family's language. You stop checking the reviews. You stop comparing prices. You trust them.
>
> When an offer uses the exact words, problems, and details of the buyer's world, everything else gets easier to believe. The result feels specific, the speed feels realistic, and the effort feels small, because you've clearly been there before.

---

### SEC. 06 / OUTCOME: "Money, time, or status."

**Visual:** Three index tabs on the edge of a binder, labelled MONEY, TIME, STATUS. Each one pulls out as you scroll. The STATUS tab pulls out furthest and gets a red margin note in a handwritten-style annotation (drawn SVG underline and arrow, not a script font): "most underrated".

**Copy:**
> People buy one of three things: more money, more time, or more status. Pick the one your buyer actually wants and lead with it.
>
> Status is the one most people miss. Being known in your industry, being asked to speak, being the founder everyone's heard of. For plenty of buyers, that's worth more than the revenue.
>
> Say it plainly, so they read it and think "this is for someone exactly like me". Curiosity in a cold email comes from two places: the result you name, or the problem you name. Get one of those exactly right.

---

### SEC. 07 / BELIEF: "Before they decide if they want it, they decide if it's possible."

**Visual:** A stranger, drawn as a simple line-drawn figure at a desk reading a letter. Above their head, a thought-bubble shaped like a gauge labelled "IS THIS EVEN POSSIBLE?" sits at zero. Four tickets slide in one at a time, and each one ticks the needle up:
1. "You named a problem they hadn't noticed."
2. "You tied it to something they already pay for."
3. "You asked them to do one small thing."
4. "You borrowed trust from something they already trust."

**Copy:**
> With a stranger, the first question isn't "do I want this?" It's "do I even believe this is possible?" A huge promise with a money-back guarantee still fails if they've never heard of you.
>
> Guarantees help close people who are already interested. They don't create belief. Lead with belief.
>
> Four ways to build it:
> **Understand them better than they expect.** Describe their situation as well as they would, or point out a problem they hadn't considered.
> **Attach your offer to a bet they've already made.** If they already pay for ads, hire salespeople, or publish content, they already believe in that bet. Show how your offer makes it pay off, and they'll believe you too.
> **Ask for a small effort.** "We'll do everything for you" can sound too good. A little effort on their side makes the result feel more real, and more theirs.
> **Borrow trust carefully.** Point to tools, standards, or methods their world already respects. With complete strangers, a case study about yourself can raise their guard instead of lowering it.
>
> Here's what a wild claim sounds like when it's believable: *"Looks like you're growing the engineering team. I count seven. You might qualify for a sizeable tax credit on that hiring. It costs nothing to check, and you don't pay anything unless you get it."*

---

### SEC. 08 / MECHANISM: "Every bold promise needs a 'because'."

**Visual:** An exploded-view technical drawing. A sealed box labelled "WE'LL 10× YOUR PIPELINE WITH ZERO EFFORT" gets a "?" stamp. Then it breaks apart into labelled internal parts with callout leader lines (DrawSVG): "BECAUSE: we already built the system", "BECAUSE: we write in your voice from your past content", "BECAUSE: approval is one click". The "?" stamp is replaced by a check mark drawn in pencil.

**Copy:**
> "We'll triple your pipeline with zero effort from you" sounds fake, because nothing explains how.
>
> Every bold claim needs a mechanism, the real reason it's possible. We're fast because the system already exists. Approvals take one click because we write in your voice using what you've already published. Without the "because", a guarantee is just a slogan. With it, fast and easy start to sound true.

---

### SEC. 09 / GUARANTEE: "'Satisfaction guaranteed' means nothing."

**Visual:** Three guarantee tickets go through a quality-control station. Each gets a stamp:
- "Satisfaction guaranteed." → stamp: **VAGUE** (red, rejected, slides off).
- "We'll keep working until you're happy." → stamp: **ENDLESS** (rejected).
- "100,000 views in 14 days, or it's free." → stamp: **SPECIFIC** (accepted, slides into an "APPROVED" tray).

**Copy:**
> A good guarantee names a number and a deadline. It's specific enough that both sides know instantly whether it was met.
>
> "Satisfaction guaranteed" means nothing. "We'll keep working until it's done" is worse, because it promises forever and proves nothing. "100,000 views in 14 days, or you don't pay" is believable because it's testable.
>
> A word on money-back guarantees. With larger businesses, they're a fine way to take risk off the table. With very small businesses, they can attract the buyers you least want. Pick the guarantee that fits the buyer.

---

### SEC. 10 / TWO OFFERS: "A taste to start the conversation. A full meal to close it."

**Visual:** A large ticket labelled "FULL SERVICE" sits on the page. A perforated corner tears off along a dotted line (animate the tear) and slides forward, labelled "FIRST TASTE". A drawn hand gives a thumbs-up approval stamp on the small piece, then a Flip transition shows the small piece slotting back into the large ticket, which now has a red **ONGOING** stamp.

**Copy:**
> A normal offer works on people who already want what you sell. Strangers mostly don't yet. So you need two offers.
>
> **The first taste** is one small, specific, believable piece of what you do. It's fast, free or cheap, and it needs almost nothing from them. For example: *"We'll reach 5,000 of your ideal buyers in the next 7 days, free. All you do is approve the message."*
>
> **The full offer** is the real engagement they pay for once they've seen it work.
>
> The first taste creates demand. The full offer captures it. Build both and you won't run out of conversations. Only ask them for effort where it makes the result feel like theirs.

---

### SEC. 11 / SPECIALIST: "Name the problem. Then name the fix."

**Visual:** The "handyman vs specialist" payoff. On the left, a cartoonish handyman figure (line drawing) surrounded by floating tickets "AI", "CRM", "CONTENT", "CHATBOTS", shrugging. On the right, a specialist with a clipboard. The specialist's clipboard fills in a diagnosis ticket in pencil:
> DIAGNOSIS: Your ads aren't broken. Your follow-up is.
> CAUSE: Leads wait hours for a reply and go cold.
> FIX: Every inbound lead gets contacted in seconds.

Then the handyman's tickets drift away.

**Copy:**
> "We do everything" is the most expensive sentence in sales. Nobody searches for a general maintenance person when something specific is broken.
>
> Sell like a specialist. Talk about the exact problem they live with every day, the one they complain about in meetings, in their own words. That's diagnostic messaging. And when your list is precise enough, the list does most of the writing for you, because everyone on it shares the same problem.
>
> You don't even need the whole offer built first. Lead with the diagnosis, see which version people respond to, and build the one that wins.

---

### SEC. 12 / TEST: "Test it like a scientist."

**Visual:** A lab-notebook spread on ruled graph paper. Three columns labelled OFFER A, OFFER B, OFFER C. Under each, a tally of 200 small tick marks draws itself (DrawSVG, fast stagger). Bars rise for positive replies. One bar crosses a dashed line labelled "ROUGH BAR: ~12% POSITIVE REPLIES" and gets a stamp: **KEEP**. Below, a small loop diagram: TEST → LEARN FROM OBJECTIONS → REWRITE → RETEST (every 30 to 90 days).

Label the bars clearly as an illustration, with a small mono caption: `ILLUSTRATIVE DATA`.

**Copy:**
> Don't guess. Test in order:
> **First, the offer.** Write three versions. Send each to about 200 people.
> **Then the call to action.** What exactly you're asking them to do.
> **Then the length.**
>
> A rough bar: if around one in eight replies is positive, you've found something. A solid offer you can send at ten times the volume beats a clever one that only works on a small list.
>
> A cold email only has two jobs: make them curious (with the result or the problem you name) and make them trust you (with proof, borrowed authority, or research that shows you know them). Then go back to the same market every one to three months, rewritten with what you learned from objections and calls.

---

### SEC. 13 / PACKAGING: "What to put in front of a stranger."

**Visual:** A tier board drawn like a workshop pegboard with rows S, A, B, C, D. Offer-type tiles slam into their rows one by one with stamp animations, each with a one-line flashcard on hover or focus:
- **S:** "Free work up front" (a sample of the real thing) · "Custom research pack" (proof their problem is real, plus ideas) · "Benchmark scorecard" (how they compare to peers) · "Small gift as a P.S." (only alongside an easy ask, never as the offer itself)
- **A:** "Opportunity report" (what they're missing out on) · "Lookalike case study" (a business just like theirs) · "Small dinner or roundtable" · "Free trial" (only for products people can try alone)
- **B:** "Personal video teardown" (works, but takes your time) · "Money-back guarantee" (with care)
- **C:** "Free workshop" (if they don't know you) · "Pay only for results" · "Webinar invite"
- **D:** "Free audit" · "Launch discount"

The "Free audit" tile should land in A first, then get bumped down to D with a red **NO** stamp.

**Copy:**
> Some packages make strangers lean in. Others make them hit delete.
>
> The free audit is the classic mistake. Nobody wants a list of everything that's wrong with their business. They want someone who can fix it. Offer an **opportunity report** instead: what they could gain, not what they're doing wrong.

---

### SEC. 14 / RULES: "Five rules for an offer a stranger says yes to."

**Visual:** A single ruled card, like the back page of the manual. Five lines, each with a hand-drawn check box that gets ticked in pencil as it enters.

**Copy:**
> 1. Make it stupidly simple.
> 2. Name a result or a problem only they would recognize.
> 3. Say it in their words.
> 4. Take the risk off them with a specific guarantee.
> 5. Only ask for effort where it makes the result theirs.
>
> If an offer works on a stranger, with no contact, no trust, and no reason to listen, it'll work everywhere else too: ads, content, referrals, your website.

---

### SEC. 15 / WORKED EXAMPLE: "Built from scratch: Instant Reply."

**Visual:** A full work-order form fills itself in, field by field, connecting each line with a small red section-number tag back to the principle it uses (for example "→ SEC. 03"). Use a right-pointing triangle glyph or a drawn arrow, not the literal text "→", if it fits the type better. This section is the climax for the video, so give it the most polished, slowest sequence.

**Copy (as the filled-in form):**
> **SITUATION (SEC. 03):** Businesses paying for ads and forms, where leads wait hours for a reply.
> **DIAGNOSIS (SEC. 11):** The ads aren't the problem. The slow follow-up is.
> **WHO IT'S FOR (SEC. 04):** Service businesses that get inbound leads from paid ads.
> **OUTCOME (SEC. 06):** Money. More of the leads they already pay for turn into booked calls.
> **MECHANISM (SEC. 08):** An AI assistant that replies to every new lead in under 60 seconds, in the business's own voice, around the clock.
> **FIRST TASTE (SEC. 10):** We'll connect it to your lead form and answer your next 50 leads in under 60 seconds, free. You approve the reply first.
> **GUARANTEE (SEC. 09):** If every lead in the first 14 days isn't answered in under 60 seconds, you don't pay for setup.
>
> **THE OFFER:**
> *"Every new lead gets a personal reply in under 60 seconds, day or night, starting this week. If we miss that in the first 14 days, setup is free."*

End with a red stamp across the whole form: **READY TO SEND**.

---

### SEC. 16 / BUILD YOURS: interactive tool

A working **Offer Builder** styled as a blank work-order ticket. Fields (Martian Mono labels, Newsreader inputs, ruled lines instead of boxes):
- Who is it for?
- What situation are they in?
- What result do they get? (with a Money / Time / Status toggle)
- By when?
- Without what hassle?
- Why is it possible? (the mechanism)
- What's the first taste?
- What's the guarantee? (number + deadline)

As they type, a finished offer sentence assembles live at the bottom in Gloock. A checklist beside it ticks off the five rules from SEC. 14 with simple heuristics: for example, warn if the sentence is over 40 words, if the guarantee has no number, if the result has no timeframe, or if it contains "everything", "all-in-one", or "full service". Include a "Copy offer" button styled as a stamp. Everything stays in the browser (no network calls, no storage beyond `localStorage`).

### SEC. 17 / CLOSE

**Visual:** The page settles on one quiet, mostly empty paper screen.

**Copy:**
> Stop describing what you do.
> Start telling one stranger exactly what they get.

A small mono footer: `END OF MANUAL · NO. 01`. No social icons, no newsletter box, no "made with" badge.

---

## 6. Tech and file structure

- **Vite + vanilla TypeScript**, no framework. One `index.html`, modular files per section in `src/sections/`, one `src/motion/` folder for shared timelines and easings, and `src/styles/` with `tokens.css`, `type.css`, `grid.css`, and one CSS file per section.
- SVG illustrations live inline or in `src/svg/` as components that return SVG strings, so GSAP can target their parts.
- Self-host fonts. Preload the Gloock and Newsreader woff2 files you need above the fold.
- Semantic HTML: one `h1`, ordered `h2`s per section, `figure`/`figcaption` for diagrams, proper labels on every input, visible focus states (a `--signal` 2px offset outline, not the browser default glow).
- Every SVG diagram has a `<title>` and a text alternative.
- Lighthouse targets on desktop: Performance 90+, Accessibility 100, Best Practices 100.
- No analytics, no third-party scripts, no external network requests at runtime.
- `npm run dev` for local development and `npm run build` for a static `dist/` that works when opened from any static host.

## 7. Responsive

- Design for 1920×1080 first (that's the recording frame), then 1440, 1280, tablet, and mobile.
- At 1920×1080, each pinned section's resting state must fit fully inside the viewport with nothing important cut off, because each one becomes a video scene.
- On mobile, keep the manual feel: the margin column becomes a top strip with the section code, diagrams simplify, and the Value Machine stacks vertically. Pinned scrubbing may become simple on-enter timelines below 768px.

## 8. Process and definition of done

1. Read this whole brief. Write `DECISIONS.md` with any choices you had to make.
2. Build the design tokens, type, and grid first, and a static version of every section with final copy and SVGs. Screenshot it at 1920×1080 and check it against section 2 and section 3 before adding any motion.
3. Add motion section by section. After each one, check it in the browser.
4. Build `?record=1` mode and confirm the entire page plays start to finish unattended, with `scene:start`/`scene:end` events firing in order.
5. Run the **slop audit:** search the codebase for every banned font name, the banned words, the em dash character (U+2014), `backdrop-filter`, `linear-gradient` (only the paper grain is allowed, and it shouldn't need one), `box-shadow` with colour, `border-radius` values above 4px, and emoji. Fix anything you find.
6. Run Lighthouse and an accessibility check, and fix the issues.
7. Take full-page and per-section screenshots at 1920×1080 into `/screenshots`, and list in your final message anything that's not done.

**Done means:** every section from SEC. 00 to SEC. 17 exists with its full copy and its custom SVG; the Value Machine and the Offer Builder both work; `?record=1` plays the whole page as a sequence; the slop audit is clean; and the page looks like it came out of an independent design studio, not a template.
