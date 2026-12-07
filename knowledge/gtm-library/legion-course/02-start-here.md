# Section 2: Start Here


### Sprint to value: get set up and find your way

Lesson id 3f94b5e2a8. Source: https://www.skool.com/legion/classroom/75c3bfee?md=e923d5024b2d43cc926ad9de233a4cd0

Outcome: Claude Code is running, you're in the JoinLegion GitHub org (or your invite is requested), you've rewritten one real campaign drop for your offer, you've opened member deals, you've done a planning-on…

**When you're done:** Claude Code is running, you're in the JoinLegion GitHub org (or your invite is requested), you've rewritten one real campaign drop for your offer, you've opened member deals, you've done a planning-only pass in GTM Orchestrator, you've asked the Legion MCP one real question, and you know where courses, calls, Questions, perks and tools live.

**Do this now:** open a note called `legion-first-stop` and check items off as you go. If you already run an agency, use the same tour on one offer or client. Skip any step you've already finished.

## Two tools, don't mix them up

**Legion MCP** is our read-only knowledge server. Your agent asks it about experts, plays, recipes and curriculum. It does not write to your tools and it does not send email. [Connect the Legion MCP](https://knowledge.joinlegion.io/connect)

**GTM Orchestrator** is a Claude Code plugin that takes a client from website to research, ideas, list, copy, and a paused campaign file. It can use your own tool keys after you approve them. Later steps can cost money or prepare sends if you approve them. Your first pass stays planning-only: no paid pulls, no uploads you did not ask for, no send, no launch.

You want both. They do different jobs.

## Tour checklist

### 1. Say hello

* ☐ Post a short intro: what you sell, who you sell to, whether you already have clients.

### 2. Install Claude Code

Follow [Set up Claude Code and your toolkit access](#/l/14e416107b). That lesson has the current install commands for Mac, Linux, WSL and Windows PowerShell, plus the smoke test.

* ☐ `claude --version` works.
* ☐ Claude answers inside a project folder.

### 3. Get into the JoinLegion repos

Private tools live under the JoinLegion GitHub org. Invites go to the email you joined Skool with.

* ☐ Read [GITHUB INVITES ARE OUT](https://www.skool.com/legion/github-invites-are-out).
* ☐ Accept the JoinLegion invite (check spam). It expires in about 7 days.
* ☐ If you never got one or it expired: DM me your email and GitHub username. Never post a token or password.
* ☐ Confirm you can see org repos at [github.com/JoinLegion](http://github.com/JoinLegion) after you accept.

Tool map with a lesson link per repo: [10 MONTHS OF DEVELOPMENT IS YOURS](https://www.skool.com/legion/10-months-of-development-is-yours-this-thread-will-update-over-time) Classroom start page: [Legion Toolkit: start here](#/l/5168fa9c19)

### 4. Steal campaign sauce from one proven drop

Open [Tested Campaign Drops](https://www.skool.com/legion/classroom/2b111ee8) (open day 0).

1. Read [The drop shape and the blank template](#/l/c8ea29a3cb).
2. Open **one** drop close to your market. If you're unsure, start with [Drop 03: A free Reddit audit for software teams](#/l/eef8fed9bf). For local clinics and nearby businesses, use [Drop 01: Medspas](#/l/52ebca1b48).

* ☐ Copy that drop's template into your note.
* ☐ Rewrite who it's for, the free/paid wedge, and the first ask for **your** offer. Keep the structure. Do not reuse their proof lines as if they were yours.
* ☐ One line in your note: what you kept from the structure, and what you changed for your buyer.

### 5. Browse free deals and credits

Member perks and tool deals live in the pinned post and JoinSecret. Grab codes there when you buy.

* ☐ Open [HOW TO EXTRACT VALUE FROM LEGION](https://www.skool.com/legion/how-to-extract-value-from-legion).
* ☐ Open the [JoinSecret deals page](https://mitchell-keller.joinsecret.com/).
* ☐ Write down 2 to 3 tools you might actually use. Don't buy the whole stack today.

When you're ready to send: [Minimum viable stack for cold email and testing](#/l/4c62ec09ea).

### 6. Try GTM Orchestrator (planning-only first pass)

Setup and client walkthrough: [GTM Orchestrator: how the plugin works, how to set up a client, and what's coming](#/l/78fa091ef3)

That post is the install source. Before you run it, you need:

* Claude Code working (step 2)
* JoinLegion GitHub access accepted (step 3)
* `gh` logged in (`gh auth login`)
* `uv`, Python 3.11+, Node 20+, git (the post and the classroom setup lesson list these)
* A dedicated project folder for client work so your other plugins don't collide

Classroom backup for how the plugin thinks: [How GTM Orchestrator works, part 1](#/l/a9d338cef0) · [part 2](#/l/ac8ca1fce6) · [Install the plugin and run setup](#/l/7eb0d53b19)

**This first pass:**

* ☐ Follow the setup post through install + `/gtm-orchestrator:setup`. Never paste API keys into chat.
* ☐ Run `/gtm-orchestrator:icp-onboarding` on a public site you're allowed to research, **or** ask `what's next for <client>?` after onboarding.
* ☐ If anything asks to pull paid data, enrich people, upload, send, or launch: say **no** and stop.
* ☐ Do not type `launch approved`.

Can't clone the repo? Comment your GitHub username on the setup post. Never a token.

### 7. Try the Legion MCP

Connect walkthrough: [What the Legion MCP does for you now](https://www.skool.com/legion/what-the-legion-mcp-does-for-you-now-charles-has-been-shipping)

Also in the classroom: [Connect the Legion MCP](#/l/0fa6df66bc) · [Get the most out of the Legion MCP](#/l/4d96a2646c)

Follow the connect post (Skool email → one-time link → store `LEGION_KNOWLEDGE_TOKEN` on your machine → add the `legion-knowledge` MCP → restart → `/mcp`). If GTM Orchestrator is already installed, it can wire legion-knowledge once the token is saved. Still confirm with `/mcp`.

Never paste the token into Skool, chat, a screenshot or a repo.

**Ask one of these:**

* `How do I write a cold email opener that gets replies?`
* `Eric Nowoslawski and Kellen Casebeer both talk about segmenting. What should I test first on a small list?`
* `/brainstorm My cold email offer for [your niche] gets opens but no replies. How do I make it stronger?`
* `Start a 10 minute Legion lesson on testing my campaigns`
* `Use the Legion knowledge server to list the experts in the current release, with their topics, and tell me the release id.`
* ☐ `/mcp` shows `legion-knowledge` connected.
* ☐ You got an answer with sources, or a clear miss from the library.
* ☐ Token stays on your machine only.

### 8. Know where the room is

Skim the map below. You do not need to open every link today.

* ☐ You can point to Questions, call recordings, and Tested Campaign Drops.

## Done looks like

1. Intro posted
2. Claude Code answering in a folder
3. JoinLegion access accepted or requested
4. One campaign drop template rewritten for your offer
5. Perks / JoinSecret opened
6. GTM Orchestrator installed or access requested, planning-only pass done, no spend and no launch
7. Legion MCP connected, one real question asked
8. You know where Classroom, Questions, Calendar, recordings, perks and Toolkit live

That's the sprint. Learn at your own pace after. The main courses are open from day 0.

## Navigation map

* Welcome / what you get → [Welcome to Legion](#/l/c3ae0f3bc4)
* Which path you're on → [Pick your path](#/l/08ca77ce40)
* Buy domains / start the clock → [Start the clock: buy your sending domains](#/l/642fe50eef)
* Claude Code + toolkit access → [Set up Claude Code and your toolkit access](#/l/14e416107b)
* How to ask so you get an answer → [How to ask a question that gets answered](#/l/f8cddb70d1)
* Full course map (post) → [Everything inside Legion](https://www.skool.com/legion/everything-inside-legion)
* Classroom home → [Classroom](https://www.skool.com/legion/classroom)
* Start Here → [Start Here](https://www.skool.com/legion/classroom/75c3bfee)
* Tool Stack and Inboxes → [Tool Stack and Inboxes](https://www.skool.com/legion/classroom/0df0d814)
* Minimum viable stack → [Minimum viable stack](#/l/4c62ec09ea)
* Build Your Offer → [Build Your Offer](https://www.skool.com/legion/classroom/9061eeff)
* One-sentence offer → [Write your one-sentence offer](#/l/72b0f4e2c3)
* Research Your Market → [Research Your Market](https://www.skool.com/legion/classroom/be222f99)
* Find Your Unique Targeting → [Find Your Unique Targeting](https://www.skool.com/legion/classroom/eec9a32a)
* Build Your List → [Build Your List](https://www.skool.com/legion/classroom/d7d98a18)
* List-building stack → [The list-building stack, in order](#/l/3c2e6afe3a)
* TAM mapping → [TAM mapping](#/l/47af4e09ee)
* Write the Copy → [Write the Copy](https://www.skool.com/legion/classroom/39acafba)
* Launch and Keep Sending → [Launch and Keep Sending](https://www.skool.com/legion/classroom/e6875b42)
* Replies to Booked Calls → [Replies to Booked Calls](https://www.skool.com/legion/classroom/60ddfad2)
* Tested Campaign Drops → [Tested Campaign Drops](https://www.skool.com/legion/classroom/2b111ee8)
* Run It from Claude Code → [Run It from Claude Code](https://www.skool.com/legion/classroom/f857ae39)
* GTM Orchestrator setup post → [GTM Orchestrator setup](#/l/78fa091ef3)
* Legion MCP → [What the Legion MCP does for you now](https://www.skool.com/legion/what-the-legion-mcp-does-for-you-now-charles-has-been-shipping)
* Library / Toolkit → [Library](https://www.skool.com/legion/classroom/80defe3a)
* Free tools thread → [10 months of development](https://www.skool.com/legion/10-months-of-development-is-yours-this-thread-will-update-over-time)
* GitHub invites → [GitHub invites](https://www.skool.com/legion/github-invites-are-out)
* Email waterfall → [The email waterfall](#/l/5d7c9f74b8)
* Advanced → [Advanced](https://www.skool.com/legion/classroom/dc433b6d)
* Agent-Native Systems → [Agent-Native Systems](https://www.skool.com/legion/classroom/a0f21cfe)
* How to Get Hired as a GTME → [How to Get Hired as a GTME](https://www.skool.com/legion/classroom/6f83a56a)
* Cold Email Agency Scaling → [Cold Email Agency Scaling](https://www.skool.com/legion/classroom/05bbbd26)
* Call recordings → [Call Recordings](https://www.skool.com/legion/classroom/1ca47893)
* Calendar (Tue lesson / Thu office hours) → [Calendar](https://www.skool.com/legion/calendar)
* Questions → [Questions, ask here](https://www.skool.com/legion/questions-ask-here)
* Perks → [HOW TO EXTRACT VALUE FROM LEGION](https://www.skool.com/legion/how-to-extract-value-from-legion)
* JoinSecret → [JoinSecret deals](https://mitchell-keller.joinsecret.com/)
* Community home → [Legion](https://www.skool.com/legion)

## After the sprint

1. [Pick your path](#/l/08ca77ce40) and follow that order.
2. If you need sending infra, [start the domain clock](#/l/642fe50eef), then Tool Stack when aging allows.
3. Build from your rewritten drop template.

## Stuck?

Ask in [Questions](https://www.skool.com/legion/questions-ask-here). Name this lesson, link it, say which checklist number you're on, and paste the error with tokens removed.

### Welcome to Legion: get your first campaign live

Lesson id c3ae0f3bc4. Source: https://www.skool.com/legion/classroom/75c3bfee?md=26cac90b5ea84e328972759c29b87047

Outcome: you'll have said hello in the community, and you'll know what's in here and where to go next.

**When you're done:** you'll have said hello in the community, and you'll know what's in here and where to go next.

**Do this now:** post a short intro in the [Legion community](https://www.skool.com/legion). Say what you sell, who you sell it to, and whether you've sent cold email before. It tells me which path to point you to.

Watch: [How I book cold email calls, what worked in 2025](https://www.youtube.com/watch?v=iheqddsNN_Q) on my YouTube channel.

## Hey, I'm Mitchell

**I've run an outbound agency for five years.** Everything in here is what we do for clients, written down so you can run it in your own business.

## What you get

* **The course:** short lessons, each one action, in the order I'd do them
* **Proof:** the Tested Campaign Drops course, open from day 0, with real campaigns, the copy, the list rules and what happened
* **The skills we run:** our Claude Code skills as downloadable zips, so your agent can do the data work
* **Live calls with me:** two a week. The Tuesday lesson call (11:00, America/Toronto) goes deep on one lesson, starting with your offer, then list building, and so on. Thursday office hours (11:00, America/Toronto) are open, so bring whatever you're stuck on. Times are also on the [Calendar](https://www.skool.com/legion/calendar)
* **The community:** ask in the pinned Questions post and I answer once for everyone

## Go at your own pace

**There are no weeks to keep up with.** Some lessons take 10 minutes. Some take two weeks, because you're waiting on domains to age. Do the lessons for your path in order and move when you're done, not when a calendar says so. New material drops every week in the [Classroom](https://www.skool.com/legion/classroom).

Lessons marked ⭐ are the building blocks. Read them first; the rest of the course builds on them.

## One note, said once

**Everything here is what worked for us and our clients.** Your results depend on your offer, your list and your market, so treat our numbers as starting points, not promises.

**Follow the email laws** where you and your prospects live, and give every email a way to opt out. When someone asks to stop, add that address to the opt-out list in every sender workspace you use, because one workspace's opt-out does not carry over to the others.

## Agent prompt

Paste this into Claude Code, or any AI chat if you haven't set up Claude Code yet.

Copy

```
Help me with my first stop in Legion. Ask me what I sell, who I sell it to,
whether I already have clients and whether I've sent cold email before. Then:
1. Draft a short intro post for the Legion community from my answers.
2. Give me my first stop as a checklist, in order: post my intro, do Sprint to
   value in Start Here, pick my path, and buy my domains today if my sending
   infrastructure is not already warm.
Use only what I tell you. Use no em dashes.
```

## What to do next

**Your first stop:**

1. Post your intro (what you sell, who you sell to, whether you already have clients)
2. Do Sprint to value in Start Here: Claude Code, GitHub access, one campaign drop rewritten for your offer, perks, planning-only GTM Orchestrator pass, Legion MCP, navigation map

[https://www.skool.com/legion/classroom/75c3bfee?md=e923d5024b2d43cc926ad9de233a4cd0](#/l/3f94b5e2a8)

1. Pick your path so the rest of the course matches you
2. If your sending infrastructure is not already warm, buy your domains today to start the clock

Sprint to value is the orientation. The other courses stay open whenever you want them. No week clock.

## Related

* [Pick your path](#/l/08ca77ce40)
* [How to ask a question that gets answered](#/l/f8cddb70d1)
* The full course map
* [Sprint to value: get set up and find your way](#/l/3f94b5e2a8)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Pick your path

Lesson id 08ca77ce40. Source: https://www.skool.com/legion/classroom/75c3bfee?md=9d4a040f12764f32ad76f25f06b5e299

Outcome: you'll know which path you're on, and you'll have posted it so I can point you to the right lessons.

**When you're done:** you'll know which path you're on, and you'll have posted it so I can point you to the right lessons.

**Do this now:** read the three paths below, pick the one that sounds like you, and post it in the community with the template at the bottom.

If you haven't done Sprint to value yet, do that first. Then come back and post your path with the template below. [https://www.skool.com/legion/classroom/75c3bfee?md=e923d5024b2d43cc926ad9de233a4cd0](#/l/3f94b5e2a8)

## Why the offer comes first

**The biggest failure I've had in outbound** was marketing offers for businesses that were too early and not invested in the process. So pick buyers who already spend money on the problem you solve: they're hiring for it, paying for tools, running ads, opening locations. Then get the offer right for **one** segment before you build a list.

**The one rule for every list in this course: go after growing companies first.** Hiring, headcount growth, new funding, new locations or rising ads. If a company shows none of those, it comes last. [Spend signals](#/l/63ec58a809) shows how to find each one. A segment is one group of companies with the same buyer, the same problem and the same words for it.

![Rough and specific one-sentence offers compared](img/4bfe397f/1109a3943ea34c87b4fcc19557f29551.webp)

Rough and specific one-sentence offers compared

## Pick a market you know

If you are choosing a market, think first about markets where you have a unique perspective or unique experience. Those are the markets where you will be most successful. Someone who spent 2 years working in commercial insurance and then started a cold email agency is going to do a way better job on cold emails than someone who picked the market from a list.

Write down every industry you have worked in, studied or sold to. Start with the one you know best, then check it against the spend rule above.

## Forks in the road

**Every workflow in this course is a series of forks in the road.** At each fork you pick the rule for what moves on: keep this contact or drop it, send from this domain or rest it. [Stress-test your offer on 100 companies](#/l/e97cc7df69) gives you the worksheet later.

**This is your first fork.** The rule is one question: are you already closing clients with an offer you're happy with?

![Two paths through the offer module](img/4bfe397f/dfcedaa3e3b44abf942731b2183e29ee.webp)

Two paths through the offer module

## The paths

**Starting from scratch: no offer yet, or you're not closing clients with it.** This is the default: you start your domains today, then build an offer for one segment and research it while the domains age. Your lessons: [Start the clock](#/l/642fe50eef), then [your one-sentence offer](#/l/72b0f4e2c3), [Research your market](https://www.skool.com/legion/classroom/be222f99), [Find your segments](https://www.skool.com/legion/classroom/eec9a32a) and the rest of [Build your offer](https://www.skool.com/legion/classroom/9061eeff) (including social proof without case studies). Only after the domain wait, do [Tool stack and inboxes](https://www.skool.com/legion/classroom/0df0d814) for inbox setup, DNS and warmup. Then the first two lessons of [Write the copy](https://www.skool.com/legion/classroom/39acafba), [Build your list](https://www.skool.com/legion/classroom/d7d98a18), the rest of Write the copy, [Launch and keep sending](https://www.skool.com/legion/classroom/e6875b42) once warmup and launch checks pass, and [Replies to booked calls](https://www.skool.com/legion/classroom/60ddfad2).

**Already closing clients: you have an offer you're happy with.** Don't rebuild what works: keep the service and change the targeting: a segment or a signal only you are going after. If your sending infrastructure is not already warm, [buy your domains today](#/l/642fe50eef) to start the clock. While they age, write [your one-sentence offer](#/l/72b0f4e2c3) (that lesson only) and do [Research your market](https://www.skool.com/legion/classroom/be222f99). Only after the domain wait, do [Tool stack and inboxes](https://www.skool.com/legion/classroom/0df0d814) for inbox setup, DNS and warmup. If your sending infrastructure is already warm, skip the domain buy and module 1 and go straight to the one-sentence offer and research. Then [Find your segments](https://www.skool.com/legion/classroom/eec9a32a), your rough copy, [Build your list](https://www.skool.com/legion/classroom/d7d98a18) and on from there. Wait for the launch checks before sending.

**Side door: you're here to get hired as a GTM engineer.** You don't need a campaign for this. Go to the Getting hired track: what the job is, the skills ladder, a portfolio, and how to apply. The course lessons are the projects your portfolio shows, so you can come back to them later.

Not sure? Start from scratch. Switching later costs you nothing.

## Where to go for what you need

The paths set your order. This table covers the problem you have today.

If this is you, then Go here first

* **You run an agency that's already doing well**: [Cold Email Agency Scaling](https://www.skool.com/legion/classroom/05bbbd26): [which clients to take](https://www.skool.com/legion/classroom/05bbbd26?md=97959ef8e5d247fba81e8dc07ad42b01), pricing, client pods and hiring
* **Fulfillment is what's hurting**: [Deliver it](#/l/9775903cf9), then [Run it without burning out](#/l/a6b286ac12) and [Run it from Claude Code](https://www.skool.com/legion/classroom/f857ae39) to hand the repeat work to agents
* **You want to get deeper into AI**: [Run it from Claude Code](https://www.skool.com/legion/classroom/f857ae39) and the [Legion Toolkit](#/l/5168fa9c19)
* **You want your first campaign live**: The path you picked above, in order
* You want the first-stop tour of tools and where things live: [Sprint to value in Start Here (then return here)](#/l/3f94b5e2a8)

## Post it

Post your path in the Legion community:

**My path:** starting from scratch, already closing clients, or getting hired

**My segment:** [one group of companies, or "not sure yet"]

**My next lesson:** [link to the lesson]

Watch: [Your Offer Isn't Cold-Ready (Here's Why)](https://www.youtube.com/watch?v=3i_5N2dAEbU), my walkthrough of why an offer dies on cold traffic.

## Agent prompt

Paste this into Claude Code, or any AI chat if you haven't set up Claude Code yet.

Copy

```
Help me pick my path in the Legion course. Ask me three things: am I already
closing clients with an offer I'm happy with, is my sending infrastructure
already warm, and am I here to get hired as a GTM engineer?
1. Name my path: starting from scratch, already closing clients, or getting
   hired. If I'm not sure, pick starting from scratch.
2. If I'm building a campaign, ask me every industry I have worked in, studied
   or sold to. List them with the one I know best first, and remind me to
   check it against the rule: go after growing companies first.
3. Name my next lesson. Starting from scratch, or already closing clients
   without warm sending infrastructure: buy my domains. Already closing
   clients with warm infrastructure: write my one-sentence offer. Getting
   hired: the Getting hired track.
4. Fill in this post from my answers:
My path:
My segment: (one group of companies, or "not sure yet")
My next lesson:
Use no em dashes.
```

## What to do next

Starting from scratch, or already closing clients without warmed sending infrastructure: [start the clock and buy your domains](#/l/642fe50eef), finish Start Here, then work on your [offer](https://www.skool.com/legion/classroom/9061eeff) (if you're already closing clients, do the one-sentence lesson only) and [research](https://www.skool.com/legion/classroom/be222f99) while they age. After the domain wait, [set up inboxes, DNS and warmup](https://www.skool.com/legion/classroom/0df0d814). Already closing clients with warmed sending infrastructure: finish Start Here, then [write your one-sentence offer](#/l/72b0f4e2c3). Getting hired: open the Getting hired track.

## Related

* [Write your one-sentence offer](#/l/72b0f4e2c3)
* [Turn your segments into offers](#/l/75b287e8fd)
* [Validated offers for cold email](#/l/30cb1d9106)
* [Build your offer: module index](https://www.skool.com/legion/classroom/9061eeff)
* [Find your segments](https://www.skool.com/legion/classroom/eec9a32a)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it and share your segment.

### Start the clock: buy your sending domains

Lesson id 642fe50eef. Source: https://www.skool.com/legion/classroom/75c3bfee?md=3fc7988d2f164e768ba0bc5df1265cd7

Outcome: you'll own the domains you'll send from, with a date on each one for when its inboxes can go on.

**When you're done:** you'll own the domains you'll send from, with a date on each one for when its inboxes can go on.

**Do this now:** work out how many domains your market needs with the calculator below, then buy the first batch today.

## Why today

I let new domains rest for up to 14 days before adding inboxes, on both the minimum-viable and elite setups. Keep the inbox warmup and readiness checks.

**New sending domains can't send cold email on day one.** A new domain is like a new lifter who walks into the gym and maxes out on day one: the staff start watching him. Blacklist providers watch domains that just changed hands, and a pile of inboxes on a brand new domain looks like a spammer, so it can get blacklisted before it sends anything. So I let new domains sit for up to 14 days before I add a single inbox. This is the clock I run on every new setup:

The drawing shows an earlier 20-a-day ramp. Use these limits instead: I keep inboxes at 15 cold sends a day or under. Keep a campaign at 10 when it is not doing well; raise above 15 only as an experiment on a campaign doing exceptionally well. Google sending domains stay at or below 100 cold sends per domain per day. Microsoft has a different per-domain limit; do not apply the Google limit to it.

![The domain clock: day 0 buy domains, up to day 14 the domains sit with no inboxes, the next 3 weeks inboxes warm up with zero cold email, about week 5 the first cold emails at 4 a day per inbox, about week 10 full volume at 20 a day per inbox, which is a conservative member cap](img/28520532/808f9eb9191e4350bf9c8197a2c83ecd.webp)

The domain clock: day 0 buy domains, up to day 14 the domains sit with no inboxes, the next 3 weeks inboxes warm up with zero cold email, about week 5 the first cold emails at 4 a day per inbox, about week 10 full volume at 20 a day per inbox, which is a conservative member cap

Where each step comes from: the domains and inboxes module, the warmup module, the ramp module and the masterclass start.

**Buying domains in a month means waiting about five more weeks.** Buy them today, then build your offer and your list while the clock runs, so you have something worth sending by the time your inboxes are warm.

## How many to buy

Work it out from your market, not from a number you like.

1. **Size your market.** How many people could you email in your segment? A rough count is fine, like "about 12,000 owners".
2. **Pick your contact cadence.** For a small market, I hit one persona every 30 days and the whole account every 60 to 90 days. Keep a message history by person. Work out the contacts a month from that cadence before sizing inboxes.
3. **Run the calculator.** The [infra-kit](https://github.com/JoinLegion/infra-kit) plugin in your toolkit has `infra-calc`. Ask Claude Code: "How many inboxes and domains do I need for 6,000 contacts a month with a 2 email sequence?"

Here is the same example recalculated at 15 a day, with the calculator's 10% reserve default:

Copy

```
Goal: 546 emails a sending day (6,000 contacts x 2 emails / 22 days)

Inboxes:  82 total
  37 send at a time at 15 a day, x 2 batches taking turns = 74
  8 kept warm as reserve (10%, rounded to whole domains)
Domains:  41 at 2 inboxes each (30 sends per active Google domain per day)

Timeline from your first domain purchase:
  up to day 14: domains rest, then inboxes are set up and warming
  about day 35: first cold emails, 4 a day per inbox
  later increases: only when score, real sends and campaign results justify them
```

**The calculator builds in two things.** Your inboxes split into 2 batches that take turns, so one sends while the other rests, and about 10% sits warm with no campaign, so you can swap out a tired domain or take on a new client. 15 a day per inbox is my operating ceiling, with higher limits reserved for exceptional campaign experiments (how the ramp works).

**Below the scale line, you can skip the second batch.** Under 1,000 inboxes and 100,000 sends a month per client, ask for one sending batch plus a few warm spares. That roughly halves the inbox bill. The two batches and their rotation are the at-scale version.

Tell it if your numbers differ: more emails in your sequence, 3 inboxes per domain, or sending on weekends.

**No toolkit access yet?** Do the same math by hand: contacts a month x emails per contact / 22 sending days = emails a day. Divide by 15 for the inboxes sending at once, or by 10 for an underperforming campaign. Below the scale line, keep that one batch and add a few warm spares. At scale, double it, so one batch rests while the other sends, and add 10% for the reserve. Then divide by 2 inboxes per domain.

## What to buy

* **Endings:** .com and .pro first. .pro domains are ripping right now, and they're super cheap to buy: $3.09 the first year at Porkbun (2026-10-20), though the $22.14 renewal is about double .com. Eric Nowoslawski says .pro has been performing best for him lately. Still mix in .com, .org and .co; any domain that works, works.
* **Where:** I buy domains and inboxes through [Zapmail](https://zapmail.ai/). It sets up SPF, DKIM and DMARC for you. Want to buy domains yourself? Porkbun, Spaceship and Dynadot all work, and infra-kit's `buy-domains` skill buys on Dynadot a few a day.
* **Names:** never your main domain. We use fully anonymized sending, under alias brands like `getharborreach.com` for a business called Northwind Ops. A few domains with your company name are fine; keep it to a few. Mix aliases and senders so the domains do not look alike.
* **Batches:** buy in small tranches per provider, spread across a few days. Do not put your whole count in one order. Then do your wait period before you put inboxes on the domain; it matters more these days.
* **Hosting:** Host the sending domains on AWS Route 53 first; Cloudflare is the next choice. Use a real landing page or domain masking rather than a plain redirect that exposes your main domain. At scale (over 1,000 inboxes or over 100,000 sends a month per client), use the landing-page setup and test what a visitor sees. The exact masking setup still needs confirmation.

![Porkbun prices per domain per year on 2026-10-20: .com $11.08 first year and $11.08 renewal, .co $15.76 then $31.20, .pro $3.09 then $22.14](img/28520532/ea8f04b9f41d446789c60661258646e5.webp)

Porkbun prices per domain per year on 2026-10-20: .com $11.08 first year and $11.08 renewal, .co $15.76 then $31.20, .pro $3.09 then $22.14

Ten .com domains is about $111 a year. Prices move, so check on the day. Download the prices: porkbun-prices-2026-10-20.csv

## Never do these

* **Send cold from your main domain:** it runs your invoices and client email
* **Put a client's name on a sending domain:** if they leave, the domain is dead weight
* **Buy an aged domain blind:** check its history and blacklists first. An old domain that sent spam is worse than a new one.

## Your register

Log every domain the day you buy it. Add the up-to-14-day domain rest to its buy date for its inbox date, on both setups.

![Example domain register for a made-up business: 10 domains, 5 active and 5 reserve, bought in two batches](img/28520532/d311f340b73143a097efa1a6efca103f.webp)

Example domain register for a made-up business: 10 domains, 5 active and 5 reserve, bought in two batches

Download the example: domain-register-example.csv

## Buy now, buy later

**Today you only need two things:** domains, and Claude Code (the [next lesson](#/l/14e416107b)). Everything else waits until a lesson asks for it, so you don't pay for tools that sit idle.

**Check Legion perks for a member discount before you buy any tool.** Right now the perks pages list a member discount on AI Ark, 30% off QuickEnrich with code LEGION (Legion partner deals), an extra 20% off Instantly and 20% off Google Workspace Standard for a year (JoinSecret deals).

**Later, and when each one comes up** (prices read on 2026-10-20, so check the day):

* **Inboxes, Zapmail** (about $99 a month for 30 inboxes): when your domains' wait is over, in [Set up your inboxes](#/l/6a3dfe97e9). Pre-warmed inboxes are an option if you want to send sooner. On any domain I buy myself, I complete the up-to-14-day rest before adding any inbox, pre-warmed or not. I'd rather warm my own, and [Set up your inboxes](#/l/6a3dfe97e9) says why
* **Sender:** EmailBison is best ($599 a month), PlusVibe is good ($37 a month for 25,000 emails), and Instantly ($47 a month) is the fallback: when you switch warmup on, in [Pick and set up your sequencer](#/l/70f7e2b265). Our flows assume EmailBison. Any sender that sends plain text, warms inboxes and shows reply rate per inbox works. Compare them in sender-comparison.csv
* **Finding people, AI Ark** ($49 a month for 5,000 credits) and **finding emails, QuickEnrich** ($29 a month): when you build your list, in [Build your list](https://www.skool.com/legion/classroom/d7d98a18). Run the finders cheapest first: your own database, then QuickEnrich, then AI Ark, and verify after each find. If a finder is out of credits, skip it and continue
* **Checking emails, MillionVerifier** ($89 once for 50,000): after each email find, and again before you launch, in [Launch and keep sending](https://www.skool.com/legion/classroom/e6875b42). Catch-alls go to BounceBan only (check your plan's rate): deliverable from BounceBan means sendable

That's about $235 a month once everything is running, with PlusVibe as your sender. Already have a stack? Keep it.

**Inbox providers:** we use Zapmail. We've also been working with another provider on an open-source infra platform, and we're getting great results.

Watch: [Brutally Ranking 47 GTM Tools](https://www.youtube.com/watch?v=n-2zE4RaU-w) on my YouTube channel, if you want my take on the tools outside this stack.

## What you get, and how it stays healthy

**When this module and the next are done,** you have clean sending infrastructure: aged domains, warm inboxes, records that pass. Keeping it healthy is a job for your infra agent, not for you every morning: infra-kit sizes and buys, and [bison-autopilot](https://github.com/JoinLegion/bison-autopilot) watches inbox health, bounces and warmup in the background. How to set that up is in [Set up your inboxes](#/l/6a3dfe97e9).

## Agent prompt

Paste this into Claude Code. It does the math and plans the buy; you do the buying.

Copy

```
Help me size and plan my sending domains. Ask me my segment, a rough count of
the people I could email in it, my contact cadence and how many emails are in
my sequence.
1. Work out contacts a month from my cadence. Emails a day = contacts a month
   x emails per contact / 22 sending days.
2. Inboxes sending at once = emails a day / 15, or / 10 for an
   underperforming campaign. Below 1,000 inboxes and 100,000 sends a month,
   keep one batch plus a few warm spares. At scale, double it so one batch
   rests while the other sends, and add 10% reserve. Domains = inboxes / 2.
   If the infra-kit plugin is installed, run infra-calc and show me its answer.
3. Suggest domain names: never my main domain, never a client's name, a few
   with my company name at most and the rest alias brands. .com and .pro first,
   .org and .co are fine. Mix them so they don't look alike.
4. Split the buy across registrars and a few days, not one order.
5. Draft my domain register: one row per domain with its buy date and inbox
   date (after the up-to-14-day domain rest, on both setups).
Don't buy anything. Show me the numbers and wait for my yes. Use no em dashes.
```

## What to do next

Next, [set up Claude Code](#/l/14e416107b), so your agent is ready for the work that fills the domain wait.

## Related

* [Pick your path](#/l/08ca77ce40)
* [Set up Claude Code and your toolkit access](#/l/14e416107b) (next)
* [Set up your inboxes](#/l/6a3dfe97e9): once the wait is over
* Legion perks: every member discount
* [infra-kit](https://github.com/JoinLegion/infra-kit): the calculator and domain buyer in your toolkit
* Deliverability masterclass, domains and inboxes: the long version

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Set up Claude Code and your toolkit access

Lesson id 14e416107b. Source: https://www.skool.com/legion/classroom/75c3bfee?md=ed7b7c4a301e4b3ca0a15b55c5a01d7e

Outcome: Claude Code runs on your computer, you know how I run agents, you've added one skill, and you're in the Legion GitHub org (or your username is posted and the invite is on its way).

**When you're done:** Claude Code runs on your computer, you know how I run agents, you've added one skill, and you're in the Legion GitHub org (or your username is posted and the invite is on its way).

**Do this now:** install Claude Code with step 1 below. It takes about ten minutes. If you bought new sending domains, they are aging while you do it.

## Why now

**Claude Code is the agent that does the data work in this course:** it runs the offer workshop, finds company websites, scores rows and checks your sending. Install it once now and every later lesson can say "paste this into Claude Code" without a detour. It needs a Claude plan. Claude Pro is $20 a month ([claude.com/pricing](https://claude.com/pricing), read 2026-10-20), and that's enough to start.

## How I run agents: the first mate

**Everything in this course runs on one idea:** you talk to one agent, the first mate.

* **One agent owns the goal.** You tell it what you want in plain words. It plans the work and remembers what you decided.
* **It hands out the small jobs.** Bounded pieces, like "find the website for these 50 companies", go to helper agents. The first mate checks their work before it trusts it.
* **It brings you decisions, not busywork.** It runs the routine steps itself and only stops when something needs your call.
* **Nothing ships without your yes.** No send, no spend, no merge until you say so.
* **Background jobs get their own agent.** Infra and campaign checks run on a schedule in their own workspace. You rarely talk to those agents. You read what they flag.

**You start with plain Claude Code as your first mate.** When you give it real work every day, the [Agent Fleet](https://github.com/JoinLegion/agent-fleet) in your toolkit runs a whole crew this way, with a web page that shows what each agent is doing.

## Step 1: install it

Follow Anthropic's [Claude Code setup page](https://code.claude.com/docs/en/setup). In short:

* **Mac, Linux or Windows with WSL:** run `curl -fsSL https://claude.ai/install.sh | bash` in a terminal
* **Windows without WSL:** run `irm https://claude.ai/install.ps1 | iex` in PowerShell

Then check it worked:

Copy

```
claude --version
```

You should see a version number.

## Step 2: open it in a project folder

Make a folder for your work, open a terminal in it and start Claude Code.

Copy

```
mkdir legion
cd legion
claude
```

Sign in with your Claude account when it asks. Then type this and press enter:

Copy

```
List the files in this folder, then tell me what you can do here in two sentences.
```

If it answers, you're set.

## Step 3: join the Legion GitHub org

The Legion Toolkit is the free tools we run at LeadGrow, packaged for your own computer: the infra calculator, the reply inbox, the sending automations and more. They live in the Legion org on GitHub, and GitHub invites you by username.

1. No GitHub account yet? Make one at [github.com](https://github.com/). It's free.
2. Post your GitHub username in the pinned **Toolkit access** post in the [Legion community](https://www.skool.com/legion).
3. Check your email for the GitHub invite to the Legion org and accept it.
4. **No invite after 24 hours?** Ping Charles in the community.

The toolkit is free. You pay for your own Claude plan and the services the tools connect to, like your domains and inboxes.

## Step 4: add one skill, then one plugin

**A skill is a folder of instructions Claude follows when you ask.** A plugin is a bundle of skills you install with one command. Start with the offer workshop, which works before your invite lands. You'll run it in [Build your offer](#/l/9df28e87c0).

1. Download the offer-workshop skill and unzip it.
2. Copy the `offer-workshop` folder into `~/.claude/skills/offer-workshop/`. That puts it in every project. For one project only, use `<your-project>/.claude/skills/offer-workshop/`.
3. Restart Claude Code and type `/`. You should see `offer-workshop` in the list.

Don't run it yet. It needs a segment, and you'll pick one in the offer lessons.

**Once your invite lands,** install your first toolkit plugin, [infra-kit](https://github.com/JoinLegion/infra-kit). It sizes your sending setup from your market:

Copy

```
gh repo clone JoinLegion/infra-kit
claude plugin marketplace add ./infra-kit
claude plugin install infra-kit@infra-kit
```

Restart Claude Code and ask: "How many inboxes do I need for 6,000 contacts a month with a 2 email sequence?" If it answers with inboxes, domains and a timeline, plugins work.

## Get good with Claude

**Biggest thing: do an entire work-through in Claude as much as you can.** Then run a session-long review of where everything went wrong or where you repeated yourself. That's what makes your Claude durable over time.

1. Pick one real job, like building a list or writing a sequence, and do every step of it inside Claude Code.
2. At the end of the session, ask Claude: "Review this whole session. Where did things go wrong, and where did I repeat myself?"
3. Turn each answer into a fix: a line in your project's instructions, or a skill, so you never correct the same thing twice.

## Agent prompt

Once Claude Code answers in your project folder, paste this to finish the setup.

Copy

```
Check my Legion setup and walk me through what's left, one step at a time:
1. Run claude --version and tell me the version.
2. Check that ~/.claude/skills/offer-workshop/ exists. If it doesn't, tell me
   to download the offer-workshop skill from the lesson, unzip it, copy the
   offer-workshop folder there and restart Claude Code. Don't run it yet.
3. Ask me if I've posted my GitHub username in the pinned Toolkit access post
   and accepted the Legion org invite. If no invite came after 24 hours,
   remind me to ping Charles in the community.
4. Once I'm in the org: gh repo clone JoinLegion/infra-kit, then
   claude plugin marketplace add ./infra-kit, then
   claude plugin install infra-kit@infra-kit. Tell me to restart and ask how
   many inboxes I need for 6,000 contacts a month with a 2 email sequence.
5. At the end of this session, review the whole session: where did things go
   wrong, and where did I repeat myself? Turn each answer into a line in my
   project's instructions or a skill.
Use no em dashes.
```

## What to do next

Next, [ask your questions where everyone can see the answer](#/l/f8cddb70d1), then follow the route you chose in [Pick your path](#/l/08ca77ce40). If your sending infrastructure is not warm, set up inboxes, DNS and warmup only after the domain wait.

## Related

* [Start the clock: buy your sending domains](#/l/642fe50eef)
* Legion Toolkit start page
* [infra-kit](https://github.com/JoinLegion/infra-kit) and [Agent Fleet](https://github.com/JoinLegion/agent-fleet) in the Legion org
* [Write your one-page offer](#/l/9df28e87c0): where you run the skill you just added

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Ask your question in the community, not in my DMs

Lesson id f8cddb70d1. Source: https://www.skool.com/legion/classroom/75c3bfee?md=c2dd8d3d11c548bea6307f2b2de39e64

Outcome: you'll know where to post, what to include, and why it gets you a faster answer.

**When you're done:** you'll know where to post, what to include, and why it gets you a faster answer.

**Do this now:** copy the template below into a note. Next time you get stuck, fill it in and post it as a comment on the pinned **Questions** post in the [Legion community](https://www.skool.com/legion).

## Why I want it in the community

**When you ask in a DM, I answer one person.** When you ask in the community, I answer once and every member who hits the same wall finds it. When a question comes up again, I add the answer to the lesson it came from.

## What to put in your post

**Treat me like an AI model:** the more context you give me, the better the answer you get. So every post starts with three lines about you.

1. **Your business, your offer and who you're sending to:** one line each. The same question gets a different answer for a dental agency than for a software reseller.
2. **The lesson:** its name and a link to it
3. **What you're trying to do:** one sentence
4. **The part you're stuck on:** paste the exact line, setting or step
5. **What you tried:** and what happened, with a screenshot if you have one

**We're building a profile on every member,** so we can give you answers that fit your business. Ask in the pinned **Questions** post at the top of the [community](https://www.skool.com/legion): it's one ongoing thread, so every answer lives in one place.

## The template

Copy

```
My business: <what you do, one line>
My offer: <your one-sentence offer>
Sending to: <who you email>
Lesson: <name> (<link>)
Trying to: <one sentence>
Stuck on: <paste the line or step>
Tried: <what you did and what happened>
```

## Example

![A vague post, "domains question?? help", next to one that gets answered. Lesson: Buy your domains. Trying to: buy my first 10 sending domains. Stuck on: wait up to 14 days before adding inboxes, my inbox provider lets me add them today, do I still wait? Tried: bought 10 .com domains on Porkbun yesterday, no inboxes yet](img/4bfe397f/5b968c4b96044b7a9d3a5913880ce5ef.webp)

A vague post, "domains question?? help", next to one that gets answered. Lesson: Buy your domains. Trying to: buy my first 10 sending domains. Stuck on: wait up to 14 days before adding inboxes, my inbox provider lets me add them today, do I still wait? Tried: bought 10 .com domains on Porkbun yesterday, no inboxes yet

I can answer that in one reply, and the next person with the same question finds it with search.

## Post what you're working on, not just questions

**When you pick a market, write an offer or get your first results, post it.** Other members tell you what they see, and you learn from theirs.

**Post it:** share the market you're going after.

Copy

```
Market I'm going after: <who>
Why them: <one line>
My offer in one line: <what you'll say>
Where I'd like feedback: <one line>
```

## Before you post

* **Search the thread first:** your question may already have an answer
* **Never paste secrets:** no API keys, passwords or client data, ever
* **One question per comment:** it keeps answers easy to find

## Agent prompt

Paste this into Claude Code, or any AI chat, when you're stuck.

Copy

```
Help me ask a question in the Legion community. Ask me for each line, then
fill in this template:
My business: (what I do, one line)
My offer: (my one-sentence offer)
Sending to: (who I email)
Lesson: (name and link)
Trying to: (one sentence)
Stuck on: (the exact line, setting or step)
Tried: (what I did and what happened)
Keep it to one question. Remove any API keys, passwords or client data. Use no
em dashes.
```

## What to do next

If you're building a campaign and haven't yet, [set up Claude Code](#/l/14e416107b). Then follow the route you chose in [Pick your path](#/l/08ca77ce40). If your sending infrastructure is not warm, set up inboxes, DNS and warmup only after the domain wait. If you're here to get hired, open the Getting hired track.

## Related

* [Welcome](#/l/c3ae0f3bc4)
* [Set up Claude Code and your toolkit access](#/l/14e416107b)
* [Pick your path](#/l/08ca77ce40)
* The full course map

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.