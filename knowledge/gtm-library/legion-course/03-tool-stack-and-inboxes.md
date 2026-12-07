# Section 3: Tool Stack and Inboxes


### Minimum viable stack for cold email and testing

Lesson id 4c62ec09ea. Source: https://www.skool.com/legion/classroom/0df0d814?md=16195d39b4de4ce2a52fdd2b995a207d

Outcome: On the call, people asked what the minimum stack is to get rolling, and whether paid tools like DiscoLike are worth it while you wait for your inboxes to warm up. Here's the minimum viable stack. It's…

On the call, people asked what the minimum stack is to get rolling, and whether paid tools like DiscoLike are worth it while you wait for your inboxes to warm up. Here's the minimum viable stack. It's enough to build lists and start testing. Don't go spending a ton of money on everything else yet.

## 1. Zapmail for your inboxes

[https://zapmail.ai](https://zapmail.ai/) Use it to set up your sending inboxes. Do this first, since warmup takes weeks.

## 2. QuickEnrich

[https://quickenrich.io](https://quickenrich.io/) Use it to find the people at the companies on your list, plus their emails and phone numbers. Best bang for your buck for testing. Two options:

* Starter, $29/mo: fine for small tests.
* Growth, $99/mo: unlimited use in the web app plus 25,000 API credits a month. Get this one once you're testing more lists or running it through the API.

Legion members get 30% off with the code LEGION at checkout.

## 3. Google Maps API on RapidAPI

<https://rapidapi.com/alexanderxbx/api/maps-data> Use it to find companies. Pull local businesses straight out of Google Maps. If you're starting out, go after Google Maps leads. They have emptier inboxes, and they're easier to reach and easier to scrape. How we pull Maps: [https://www.skool.com/legion/classroom/d7d98a18?md=4cd28a952db34804b2b8b259c1c7e102](#/l/f403bc6a06)

## 4. Free scraping plus [Context.dev](http://context.dev/)

[https://www.context.dev](https://www.context.dev/) Use it to scrape company websites. Scrape for free where you can. [Context.dev](http://context.dev/) is part of our scraping waterfall.

## 5. Google Cloud (GCP)

<https://cloud.google.com/free> Use it for a ton of free data. New accounts get $300 in free credit to use over 90 days, plus an always-free tier on 20+ products (like 1 TB of BigQuery queries a month) that doesn't count against the $300. Selling a product online? You may be able to get extra Google Cloud credits through our perks database: <https://mitchell-keller.joinsecret.com/> (agencies and services companies don't qualify for that one). The access code is in your welcome DM, or just ask me in DMs.

## 6. MillionVerifier

[https://www.millionverifier.com](https://www.millionverifier.com/) Use it to verify every email before you send, so you're not hard bouncing and burning your domains.

## 7. AI for list building and copy

You need a model to qualify companies, clean names and help write copy. Two ways in:

* Free: Freebuff ([https://freebuff.com](https://freebuff.com/)[),](https://freebuff.com),/) a free coding agent paid for by text ads. DeepSeek V4.1 Flash is on the free tier, no card or API key. You get a daily allowance, ads show inline, and your prompts may be used to target those ads, so strip client names and contact details before you paste anything in.
* Cheapest paid: Claude Pro at $20/mo ($17/mo billed yearly), which includes Claude Code. That's what we run everything out of. <https://claude.com/pricing>

Start free while you test. Move to Claude Pro when you hit the daily cap or want Claude Code.

## Later add

OrbiSearch ([https://orbisearch.com](https://orbisearch.com/)[)](https://orbisearch.com)/) for catch-all emails, the ones a normal check can't confirm. It's the cheapest option for catch-all checks.

## What it all costs

Prices from each pricing page on Oct 28, 2026. US dollars. Doesn't include your sequencer or domains.

Lean testing setup:

* Zapmail: $39/mo (Starter, 10 inboxes)
* QuickEnrich: $29/mo ($20.30 with LEGION) (Starter)
* RapidAPI Maps Data: $0 (Basic, 1,000 requests/mo)
* [Context.dev](http://context.dev/): $0 (Free, 1,000 credits/mo)
* Google Cloud: $0 (free trial and free tier)
* AI: $0 (Freebuff free tier, DeepSeek)

Lean monthly total: $68/mo, or $59.30 with LEGION One-time: MillionVerifier $39 for 10,000 emails (credits never expire) Later add: OrbiSearch, 100 free credits (500 checks) to start

Growth setup:

* Zapmail: $99/mo (Growth, 30 inboxes)
* QuickEnrich: $99/mo ($69.30 with LEGION) (Growth)
* RapidAPI Maps Data: $5/mo (Pro, 30,000 requests/mo)
* [Context.dev](http://context.dev/): $20/mo (Developer, 10,000 credits/mo)
* Google Cloud: $0 (free trial and free tier)
* AI: $20/mo (Claude Pro)

Growth monthly total: $243/mo, or $213.30 with LEGION One-time: MillionVerifier $89 for 50,000 emails (credits never expire) Later add: OrbiSearch, $30 for 10,000 checks (one-time, credits never expire)

Usage-based bits: RapidAPI, [Context.dev](http://context.dev/) and Google Cloud charge for anything over the free or plan limits, so watch your usage. The LEGION discount is shown on the QuickEnrich monthly price.

## Member discount codes

* QuickEnrich: 30% off with code LEGION at checkout. [https://quickenrich.io](https://quickenrich.io/)
* AI Ark: 10% off for 3 months with code LEGIONARK. [https://ai-ark.com](https://ai-ark.com/)
* BounceBan: 15% off for new customers with code LEGION15, good until Nov 30, 2026.
* Instantly (extra 20% off monthly and annual plans), Google Workspace (20% off Standard plans for a year) and more SaaS deals: <https://mitchell-keller.joinsecret.com/> (access code is in your welcome DM, or ask me in DMs).

## Everything else

Everything else you can probably figure out through experimentation. Run small tests, see what works, and only add a tool when a test shows you need it.

## Learn more

Set up your inboxes: [https://www.skool.com/legion/classroom/0df0d814?md=754c49490662480ba81995febac76165](#/l/6a3dfe97e9) Pick and set up your sequencer: [https://www.skool.com/legion/classroom/0df0d814?md=fbe10e83814640a6bed17a673e4ca360](#/l/70f7e2b265) The full order we run a list build in, The list-building stack, in order: [https://www.skool.com/legion/classroom/d7d98a18?md=cd47f7167cc547e3b65ee2224c70beae](#/l/3c2e6afe3a)

## Next: the agency stack

Once tests are working and you're running campaigns for clients, the stack grows: a server to run your tools on (Hetzner), a bigger AI plan, a real sequencer, paid data and catch-all verification. That's all here, with prices and codes: Agency stack: [https://www.skool.com/legion/classroom/0df0d814?md=ce67230253344ab7bc0d89ca76f18595](#/l/710eba5e46)

Full tech stack walkthrough: <https://www.skool.com/legion/our-full-cold-email-tech-stack-step-by-step-and-what-it-costs>

### Agency stack: what to add once you run clients

Lesson id 710eba5e46. Source: https://www.skool.com/legion/classroom/0df0d814?md=ce67230253344ab7bc0d89ca76f18595

Outcome: Short version of this lesson: https://www.skool.com/legion/our-full-cold-email-tech-stack-step-by-step-and-what-it-costs

Short version of this lesson: <https://www.skool.com/legion/our-full-cold-email-tech-stack-step-by-step-and-what-it-costs>

The minimum viable stack gets you testing. This is what we add once campaigns are live for clients and volume goes up. Don't buy any of it until a test or a client tells you to. Start with the minimum viable stack: [https://www.skool.com/legion/classroom/0df0d814?md=16195d39b4de4ce2a52fdd2b995a207d](#/l/4c62ec09ea)

## 1. Compute: Hetzner

<https://www.hetzner.com/cloud> A cheap server so your scrapers, scripts and agents run 24/7 instead of on your laptop. The smallest box (CX23, 2 vCPU, 4 GB RAM, 40 GB disk) runs about $7/mo with an IPv4 address. Some EU locations sell out, so check the Cloud Console for what you can order.

## 2. AI: Claude Max

<https://claude.com/pricing> Once you're running Claude Code all day you'll hit the Pro limits. Max 5x is $100/mo, Max 20x is $200/mo. Use cheap models like DeepSeek for the bulk screening and save the big models for the yeses.

## 3. Inboxes: Zapmail Growth

[https://zapmail.ai](https://zapmail.ai/) $99/mo for 30 inboxes. Add more as you add clients.

## 4. Sequencer: Instantly Hypergrowth

<https://instantly.ai/pricing> $97/mo for 25,000 uploaded contacts and up to 125,000 emails a month. Growth ($47) caps you at 1,000 contacts and doesn't let you reply from the Unibox or add teammates, so agencies end up on Hypergrowth. Extra discount on our perks page (below). How we set it up: [https://www.skool.com/legion/classroom/0df0d814?md=fbe10e83814640a6bed17a673e4ca360](#/l/70f7e2b265)

## 5. People data: QuickEnrich Growth

[https://quickenrich.io](https://quickenrich.io/) $99/mo, or $69.30 with LEGION. Unlimited web app plus 25,000 API credits a month.

## 6. Company search: DiscoLike

[https://discolike.com](https://discolike.com/) Lookalike and ICP search over company websites, so you can find companies Maps and the big databases miss. Starter is $99/mo and the whole fee turns into search credits.

## 7. More data: AI Ark

[https://ai-ark.com](https://ai-ark.com/) Starter starts at $49/mo for 5,000 credits. 10% off for 3 months with LEGIONARK.

## 8. Scraping: [Context.dev](http://context.dev/) Developer

[https://www.context.dev](https://www.context.dev/) $20/mo for 10,000 credits. Part of our scraping waterfall.

## 9. Google Maps: RapidAPI Maps Data Pro

<https://rapidapi.com/alexanderxbx/api/maps-data> $5/mo for 30,000 requests.

## 10. Verification

* MillionVerifier for every list: $89 one-time for 50,000 emails, credits never expire.
* BounceBan for catch-alls: $34/mo for 10,000 credits on a subscription, or $40 pay as you go. 15% off for new customers with LEGION15, until Nov 30, 2026.

## 11. Google Workspace for your main domain

[https://workspace.google.com](https://workspace.google.com/) Business Starter is $8.40 per user per month. Keep your real company email off your sending domains. 20% off Standard plans for a year on our perks page.

## 12. Automation: [Trigger.dev](http://trigger.dev/)

<https://trigger.dev/pricing> Runs our scheduled jobs in the cloud: hiring and engagement signal workflows, enrichment helpers and the pipeline monitor. Free gets you $5 of compute a month. Hobby is $10/mo with $10 of compute included, and you only pay while a task is running.

## 13. Database: Supabase

<https://supabase.com/pricing> One shared home for companies, contacts and ICP verdicts across every client. We check it before paying any provider, so you never buy the same email twice. Free to start, Pro is $25/mo once it's production.

## 14. Web search: RapidAPI Google Search, TinyFish, Exa, Keenable

Our search chain runs in order and falls through when one comes back empty. - Google Search on RapidAPI (google-search74), first hop and Google-backed, so site: searches work. Pay per request: <https://rapidapi.com/herosAPI/api/google-search74> - TinySearch by TinyFish, second hop, free inside its rate limits: <https://www.tinyfish.ai/pricing> - Exa, third hop, $10 free credits a month then from $4 per 1,000 searches: <https://exa.ai/pricing> - Keenable as a backup, 100,000 free requests a month then $4 per 1,000: <https://keenable.ai/pricing>

## 15. LinkedIn data: Harvest API

[https://harvestapi.io](https://harvestapi.io/) Our default paid LinkedIn route for jobs, profiles, companies, posts and search. Job posts feed the hiring signal. Pay per call.

## 16. Free scraping before you pay

Our scraping waterfall goes plain HTTP, then Crawl4AI (free, open source, [https://docs.crawl4ai.com](https://docs.crawl4ai.com/)), then [Context.dev](http://context.dev/) only when the free tiers read nothing, then a Wayback copy. TinyFetch by TinyFish handles single page fetches for free inside its limits. Most pages never hit the paid tier.

## 17. Tool gateway: Treg

[https://treg.to](https://treg.to/) One key for 4,000+ paid API endpoints, pay per call, like OpenRouter but for data tools. We run BounceBan catch-all checks through it, so you don't need separate accounts for every small provider.

## 18. AI in the pipeline: OpenAI gpt-6-luna

<https://platform.openai.com/docs/pricing> The cheap model we use for ICP qualification, copy variables and relevance checks. $0.10 per million input tokens and $0.50 per million output, half that on Batch. Claude Max is for building, this is for running thousands of rows.

## 19. Sending at volume: EmailBison

<https://emailbison.com/pricing> This is what we actually launch client campaigns into: campaign create, lead upload, launch checks and reply scoring all run through it. Base plan is $599/mo for 500,000 emails, no per-seat fees. Only worth it once volume justifies it, so it's not in the total below.

Not at that volume yet, or want a different tool? These all work: - PlusVibe: from $37/mo. <https://plusvibe.ai/plans> - Instantly: Outreach Growth from $47/mo (we use Hypergrowth, priced above). <https://instantly.ai/pricing> - Smartlead: Base from $39/mo. <https://www.smartlead.ai/pricing>

## 20. Checks before you launch

* MxToolbox blacklist check as a second opinion when something looks off, free: <https://mxtoolbox.com/blacklists.aspx>
* Spintax and spam-word checks on every approved copy, and a list quality grade before upload. We run these as Claude Code skills.

## What it all costs

Prices from each pricing page on Oct 28, 2026. US dollars, before tax.

* Hetzner CX23: about $7
* Claude Max 5x: $100
* Zapmail Growth: $99
* Instantly Hypergrowth: $97
* QuickEnrich Growth: $99 ($69.30 with LEGION)
* DiscoLike Starter: $99
* AI Ark Starter: $49 ($44.10 with LEGIONARK for the first 3 months)
* [Context.dev](http://context.dev/) Developer: $20
* RapidAPI Maps Data Pro: $5
* BounceBan subscription: $34
* Google Workspace Business Starter, 1 user: $8.40
* [Trigger.dev](http://trigger.dev/) Hobby: $10
* Supabase Pro: $25

Monthly total: about $652, or about $618 with LEGION and LEGIONARK - One-time on top: MillionVerifier, $89 for 50,000 emails

Pay per use, not in the total: RapidAPI Google Search, Harvest API, OpenAI gpt-6-luna, Treg calls, Exa past the free credits. For most people starting out these stay small.

Free: TinySearch, TinyFetch, Keenable's free tier, Crawl4AI, MxToolbox.

Not in the total: domains, extra inboxes and seats, usage over plan limits, EmailBison, and the Instantly and Workspace perks discounts.

## Member discount codes

* QuickEnrich: 30% off with LEGION at checkout. [https://quickenrich.io](https://quickenrich.io/)
* AI Ark: 10% off for 3 months with LEGIONARK. [https://ai-ark.com](https://ai-ark.com/)
* BounceBan: 15% off for new customers with LEGION15, until Nov 30, 2026.
* Instantly (extra 20% off monthly and annual plans), Google Workspace (20% off Standard plans for a year) and more: <https://mitchell-keller.joinsecret.com/> (access code is in your welcome DM, or ask me in DMs).

## Scale in this order

Don't add all of this at once. Usually it's the sequencer and inboxes first, then the AI plan, then the server, then paid data, then catch-all verification when bounces on catch-alls start costing you. Supabase and [Trigger.dev](http://trigger.dev/) come in once you're running the same jobs for more than one client.

### Set up your inboxes

Lesson id 6a3dfe97e9. Source: https://www.skool.com/legion/classroom/0df0d814?md=754c49490662480ba81995febac76165

Outcome: every domain whose wait is over has 2-3 inboxes, each with a real sender and warmup on.

**When you're done:** every domain whose wait is over has 2-3 inboxes, each with a real sender and warmup on.

**Do this now:** open your [domain register](#/l/642fe50eef) and find the domains whose wait is over. Create their inboxes today.

**TL;DR:** let the plugin handle it. Set up the inboxes once, then hand the day-to-day to an infra agent that runs in the background.

## Think of it like this

A domain is an office building and each inbox is a desk inside it: two or three desks per building, and a real person at every desk. A building packed with empty desks looks fake from the street.

## Wait before adding inboxes

**I let new domains sit for up to 14 days before adding inboxes,** on both the minimum-viable and elite setups. Complete that wait, then warm up the inboxes for 3 weeks. Waiting lowers the risk.

**Want to send sooner?** On any domain I buy myself, I complete the up-to-14-day rest before adding any inbox, pre-warmed or not. Pre-warmed inboxes skip most of the warmup, and they're a real option, but sometimes you're buying something pre-ruined rather than pre-warmed. Check each one's score and blacklists before it sends. My own preference is to keep my domains warming for as long as I can, because the longer they warm, the better they land.

## Where I get inboxes today

**Zapmail does the setup:** you connect your domains, pick Google or Microsoft 365 inboxes, and it sets up SPF, DKIM and DMARC for you. The Starter plan is $39 a month for 10 inboxes, and extra inboxes are $3.50 each (zapmail.ai, 2026-10-20). Up to 10 inboxes, Starter is enough. Past that, take the inbox total from the calculator in [Start the clock](#/l/642fe50eef): for that example recalculated at 15 a day, 82 inboxes is Growth plus 52 extra at $3.25, about $268 a month (using the dated pricing above).

![Zapmail's public pricing plans on 2026-10-20: Starter $39 a month for 10 mailboxes, Growth $99 for 30, Pro $299 for 100](img/dcf53a4b/79f38022367243d6adbca41b213bfe7a.webp)

Zapmail's public pricing plans on 2026-10-20: Starter $39 a month for 10 mailboxes, Growth $99 for 30, Pro $299 for 100

**Inbox providers:** we use Zapmail. We've also been working with another provider on an open-source infra platform, and we're getting great results.

**Don't shop on the name.** Basically all the major inbox providers run on the exact same underlying source, so all you should be looking for is what features they give you for the price.

**Stay on Google or Microsoft 365 inboxes, not a fleet of plain SMTP inboxes.** When the SMTP rules change, a whole SMTP fleet can go down at once, and you start again from cold.

**Warm again after a switch.** I complete the up-to-14-day domain rest before adding inboxes. Then Hypertide warms the domain cheaply on SMTP and switches it over to Azure once the domain is warm. The SMTP part is only for that cheap warming; the domain sends cold from Azure. I still warm again after the switch, for about two weeks. Azure plays by its own rules, in [Scaling](#/l/66d16c3a3a).

## Running inboxes as an agency: pods

**If you send for clients,** don't build a separate setup for every client. The [client pod system](#/l/4c44420ad3) runs one workspace and one pool of neutral domains for several clients and moves domains between them as clients come and go, which is a much better way to handle inboxes as an agency.

**Pods are a moat.** I keep reserve inboxes warming for about 120 days, and when a client leaves I keep their inboxes in the fleet. So a new client starts sending in five days instead of waiting 30.

**Whose name goes on the inbox:** For client campaigns, use sender names that are not the client's own staff, each still backed by a real person who can answer replies, never invented people. For your own outreach, send under your own name.

## Give infra its own agent

**Most infra work should run in the background,** on a schedule, not in a chat. So make it a separate workspace: its own folder, its own agent, its own schedule. You won't talk to it much; you read what it flags. Do the same for campaign management.

[bison-autopilot](https://github.com/JoinLegion/bison-autopilot) in your toolkit is that agent's toolbox, for EmailBison:

* **Re-checks your inboxes** twice a day, including their MX records
* **Ramps new inboxes** each morning by age and provider, at most 4 more sends a day
* **Pauses a campaign** on a serious bounce code, or when one domain bounces 3 or more times in an hour
* **Sends alerts** to a Slack channel

**Every automation starts off and in dry run.** Turn them on one at a time, after a day of reading what each would have done. Do the settings below by hand once so you know what the agent sets up and checks.

## The settings

![Inbox settings I use: 2-3 inboxes per domain, Google or Microsoft 365 and a mix if you can, a real person as sender, a different real sender every 10-20 inboxes, a plain-text signature, warmup on at 4 a day in week 1, and 0 cold emails for the first 3 weeks](img/dcf53a4b/751731bbd51545fcaaa7f55be037c5b0.webp)

Inbox settings I use: 2-3 inboxes per domain, Google or Microsoft 365 and a mix if you can, a real person as sender, a different real sender every 10-20 inboxes, a plain-text signature, warmup on at 4 a day in week 1, and 0 cold emails for the first 3 weeks

Download the settings: inbox-settings.csv

**Minimum viable:** start on Google at low volume. **Elite:** go Google first. Over the last full year, Google has performed about twice as well as Microsoft 365, no matter what you do. Buy only a little Microsoft 365, just for diversification. It's all about reducing tail end risk. Azure through a good provider such as Hypertide is fine too. I keep inboxes at 15 cold sends a day or under. Keep a campaign at 10 when it is not doing well; raise above 15 only as an experiment on a campaign doing exceptionally well. Google sending domains stay at or below 100 cold sends per domain per day. Microsoft has a different per-domain limit; do not apply the Google limit to it. On an Azure domain with many inboxes, I run 75 to 125 cold sends per domain per day, starting at 75. That's outbound only; warmup is not counted.

**Drawing note:** the retained provider-mix image shows the older generic mix. Use the Google-first split above.

## Check it worked

Send a test from each new inbox to an account you own, open the original message and look for `spf=pass`, `dkim=pass` and `dmarc=pass` in the headers. Then visit each bare domain in a private window: It should load a real page about your business. Host the sending domains on AWS Route 53 first; Cloudflare is the next choice. Use a real landing page or domain masking rather than a plain redirect that exposes your main domain. At scale (over 1,000 inboxes or over 100,000 sends a month per client), use the landing-page setup and test what a visitor sees. The exact masking setup still needs confirmation.

## Your register

One row per inbox. Attach an inbox to any campaign only at a warmup score of 95 or higher. The first cold email goes out only when every chosen inbox on that domain has completed 3 full weeks of warmup and has a score of 95 or higher; until then, every inbox on that domain stays at 0 cold ([warmup rules](#/l/2c002c0eaa)).

![Example inbox register for a made-up business: 2 domains, 3 inboxes each, real senders, warmup at 4 a day, cold at 0](img/dcf53a4b/1fb62ddd5a9c4bd497c3114b6af9cf34.webp)

Example inbox register for a made-up business: 2 domains, 3 inboxes each, real senders, warmup at 4 a day, cold at 0

Download the example: inbox-register-example.csv

## Agent prompt

Paste this into Claude Code with your domain register. It plans; you create the inboxes.

Copy

```
Open my domain register and list only the domains whose up-to-14-day rest
is complete, on both setups. Do not plan inboxes before that wait is over. Then:
1. Plan 2 to 3 inboxes per domain, each with a real person who can answer
   replies.
2. Lean Google, with some Microsoft 365 in the mix.
3. Draft my inbox register, one row per inbox, with the columns from the
   example register: inbox, domain, provider, real sender, created on, warmup
   per day in week 1, cold per day and first cold on or after.
4. After I create the inboxes, I send a test from each new inbox to an
   account I own. Read the headers I paste for every inbox and confirm
   spf=pass, dkim=pass and dmarc=pass. Then check each bare domain
   loads a real page about my business, not a redirect straight to my main
   site.
5. Every new inbox gets 0 cold emails for its own first 3 weeks of warmup,
   whatever the domain has already sent. Mark an inbox ready for a campaign
   only after that, and only at a warmup score of 95 or higher. A domain's
   first cold email goes out only when every chosen inbox on it has completed
   3 full weeks of warmup and scores 95 or higher. Until then, every inbox on
   that domain stays at 0 cold.
Don't buy or create anything. Show me the plan and wait for my yes. Use no em
dashes.
```

## What to do next

Next, [check your DNS records](#/l/7cf9917790) so every domain proves it's yours.

## Related

* [Buy your sending domains](#/l/642fe50eef) (before this)
* [Check your DNS records](#/l/7cf9917790) (next)
* [Buy now, buy later: the tool stack](#/l/642fe50eef)
* [Deliverability masterclass, DNS records](#/l/cc27398eee): example SPF, DKIM and DMARC records
* [Deliverability masterclass, warmup](#/l/2c002c0eaa): the week-by-week curve
* [Client pods](#/l/4c44420ad3): one inbox pool for several clients
* [bison-autopilot](https://github.com/JoinLegion/bison-autopilot): the background jobs for your infra agent

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

See the full stack we run: <https://www.skool.com/legion/our-full-cold-email-tech-stack-step-by-step-and-what-it-costs>

### How many domains and inboxes you need

Lesson id 3b7b7678e8. Source: https://www.skool.com/legion/classroom/0df0d814?md=e35c0c1389d247a09c1879b18619f847

Outcome: Before you buy anything, work out how much sending infrastructure your volume actually needs. Too little and you burn inboxes. Too much and you pay to warm up inboxes you never use.

Before you buy anything, work out how much sending infrastructure your volume actually needs. Too little and you burn inboxes. Too much and you pay to warm up inboxes you never use.

Use Infra Kit: <https://github.com/JoinLegion/infra-kit>

Put in your monthly contacts and emails per contact. It tells you how many inboxes and domains you need, what they cost, and the day you can hit full volume. It can also check and price sending domains on Dynadot, and it won't buy anything until you say yes.

It's private to Legion members. Accept your JoinLegion GitHub invite first. If you don't have one, DM me your GitHub username.

What to keep in mind:

* Each inbox sends 15 cold emails a day or less.
* Warmup takes 3 weeks before any cold email. Then ramp from 4 a day.
* Buy domains first, since warmup is the slow part.

Next: Warm up for 3 weeks, then ramp from 4 to 20 a day: [https://www.skool.com/legion/classroom/0df0d814?md=e2821deb33194571bc302e56c68f37f6](#/l/71a5467472)

See the full stack we run: <https://www.skool.com/legion/our-full-cold-email-tech-stack-step-by-step-and-what-it-costs>

### Check your DNS records before anything sends

Lesson id 7cf9917790. Source: https://www.skool.com/legion/classroom/0df0d814?md=751416f979824cd99f46b5888d8ef2ab

Outcome: your first domain passes SPF, DKIM and DMARC by your own check, and your infra agent re-checks every domain from then on.

**When you're done:** your first domain passes SPF, DKIM and DMARC by your own check, and your infra agent re-checks every domain from then on.

**Do this now:** run the SPF lookup below on one of your sending domains and send yourself one test email from it.

**TL;DR:** this is a job for automation, not a weekly chore. Zapmail sets the records, your infra agent re-checks them, and you check one domain by hand, once, so you know what "passing" looks like.

## Think of it like this

DNS records are the ID check on every email you send. SPF is the list of servers allowed to send for you. DKIM is a wax seal that shows nobody changed the letter. DMARC tells the post office what to do with a letter that fails both.

![What the receiving server checks: SPF asks if this server is allowed to send for your domain, DKIM asks if the signature is intact, DMARC asks if SPF or DKIM passed for the From address. If neither did, the server follows your policy: p=none takes no action and sends reports, p=quarantine puts it in spam, p=reject bounces it](img/7d784852/ad97de927c034aa7b25d4522112d8fa1.webp)

What the receiving server checks: SPF asks if this server is allowed to send for your domain, DKIM asks if the signature is intact, DMARC asks if SPF or DKIM passed for the From address. If neither did, the server follows your policy: p=none takes no action and sends reports, p=quarantine puts it in spam, p=reject bounces it

## Let the agent re-check them

**A record set once isn't proof it works today,** so it gets re-checked on a schedule. [bison-autopilot](https://github.com/JoinLegion/bison-autopilot) asks EmailBison to re-check every inbox's MX twice a day, as part of the infra agent from [Set up your inboxes](#/l/6a3dfe97e9). SPF and MX (the record that says which servers take your mail) have to exist and match the provider your inboxes are on. A common miss: Google inboxes start sending while the domain's nameservers still point at an old Microsoft setup, because the registrar was never updated after the move.

**Keep your toolkit up to date.** Run `git pull` in your [infra-kit](https://github.com/JoinLegion/infra-kit) and bison-autopilot folders every week or so to pick up new checks as we add them.

## The records

This is the reference your agent checks against. Use your own domain in place of `getharborreach.com`.

* **SPF**: Where: TXT at the root; Value for Google: `v=spf1 include:_spf.google.com ~all`; Value for Microsoft 365: `v=spf1 include:spf.protection.outlook.com ~all`
* **DKIM**: Where: From your provider's admin; Value for Google: One TXT, 2048-bit; Value for Microsoft 365: Two CNAMEs
* **DMARC**: Where: TXT at `_dmarc`; Value for Google: `v=DMARC1; p=none; rua=mailto:dmarc@getharborreach.com`; Value for Microsoft 365: Same

Three rules that catch people:

* **One SPF record per domain:** two SPF records break both. Edit the one you have.
* **Switch DKIM signing on:** publishing the key isn't enough. Go back to the admin and turn signing on.
* **DMARC starts at `p=none`:** after 1-2 weeks of warmup with clean reports, change it to `p=quarantine`.

## Check it by hand, once

**1. Look it up.** Paste your domain into the [MXToolbox SPF lookup](https://mxtoolbox.com/SuperTool.aspx?action=spf). You want one record, every test green and fewer than 10 lookups.

![MXToolbox SPF lookup for gmail.com: one SPF record found, every test passing](img/7d784852/8e3fbd353ea14ce2ada7d03846a5b58e.webp)

MXToolbox SPF lookup for gmail.com: one SPF record found, every test passing

**2. Read a real email.** Send from the new inbox to an address you own. Open "Show original" and look for all three:

Copy

```
spf=pass
dkim=pass
dmarc=pass
```

Then visit the bare domain in a private window. It should load a real page about your business. Host the sending domains on AWS Route 53 first; Cloudflare is the next choice. Use a real landing page or domain masking rather than a plain redirect that exposes your main domain. At scale (over 1,000 inboxes or over 100,000 sends a month per client), use the landing-page setup and test what a visitor sees. Spread those domains across distributed Cloudflare accounts, at most two or three clients per account. The exact masking setup still needs confirmation.

## Check the blacklists

Look the domain up on Spamhaus DBL and SURBL. If a brand new domain is already listed, replace it rather than trying to fix it.

## Agent prompt

Paste this into Claude Code once per sending domain.

Copy

```
Check the DNS records on my sending domain {domain}. My inboxes are on
{Google or Microsoft 365}.
1. SPF: exactly one record, it includes my inbox provider, and it uses fewer
   than 10 lookups.
2. DKIM: the key is published for my provider. Remind me to check signing is
   switched on in the admin.
3. DMARC: a TXT at _dmarc that starts at p=none.
4. MX: it exists and matches my inbox provider, and the nameservers point
   where my inboxes are, not at an old setup.
5. Check the domain on Spamhaus DBL and SURBL. If a brand new domain is
   already listed, tell me to replace it.
6. Read the headers of the test email I paste and confirm spf=pass, dkim=pass
   and dmarc=pass.
7. Remind me to visit the bare domain in a private window. It should load a
   real page about my business, not a plain redirect to my main domain.
Show what you found next to what it should be. Change nothing. Use no em
dashes.
```

## What to do next

Next, [warm up and ramp](#/l/71a5467472) so each inbox earns its next limit from results, within the current operating limits.

## Related

* [Set up your inboxes](#/l/6a3dfe97e9) (before this)
* [Warm up and ramp](#/l/71a5467472) (next)
* Deliverability masterclass, DNS records: every record explained, plus Google's bulk-sender rules

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Warm up for 3 weeks, then ramp from 4 with results

Lesson id 71a5467472. Source: https://www.skool.com/legion/classroom/0df0d814?md=e2821deb33194571bc302e56c68f37f6

Outcome: every inbox has a warmup start date, and you know what its cold limit is this week and why.

**When you're done:** every inbox has a warmup start date, and you know what its cold limit is this week and why.

**Do this now:** make sure warmup is on for every inbox. Then write each inbox's warmup start date in your [inbox register](#/l/6a3dfe97e9).

**TL;DR:** only ramp if you're performing. I never ramp inboxes on a campaign that isn't. On a lot of campaigns I just keep inboxes at 15 a day, because I'd rather not worry about sending too much and breaking my system.

## Think of it like this

This is progressive overload. You don't put 100 pounds on your squat because you've been in the gym for six weeks; you add what last week's lifts earned. An inbox's limit goes up because of what it sent, not because of its age.

## Warmup: 3 weeks

Your sequencer swaps small amounts of email between your inbox and a network of real inboxes, which open your emails, reply to them and pull them out of spam. That history is what lets your cold email land later.

**Three weeks before the first cold email, and warmup never turns off.** That's how I like to do it, because the longer a domain warms, the better it lands. If you started with pre-warmed inboxes, check each score instead of waiting.

The curve in the drawing reaches 20. That is an exceptional campaign experiment, not the default. My current operating ceiling is 15; keep a weak campaign at 10 and keep the earlier ramp gates below.

![Warmup and cold emails per inbox per day, weeks 1 to 8: warmup climbs from 4 to 30, cold starts at 4 in week 4 and reaches 20 in week 8](img/7d784852/de69ef4599444388b55170686e7424c9.webp)

Warmup and cold emails per inbox per day, weeks 1 to 8: warmup climbs from 4 to 30, cold starts at 4 in week 4 and reaches 20 in week 8

## The score gates

Your sequencer shows a warmup or health score from 0 to 100.

![Warmup score bands: 95-100 permits a new campaign attachment; first cold email also needs every chosen inbox on its domain at 95+, 50-94 keeps an active inbox at its existing limit with no new attachments or limit increase, 0-49 detaches the inbox with warmup still on](img/7d784852/096dafbb748b4d68bc16a6004d609cc0.webp)

Warmup score bands: 95-100 permits a new campaign attachment; first cold email also needs every chosen inbox on its domain at 95+, 50-94 keeps an active inbox at its existing limit with no new attachments or limit increase, 0-49 detaches the inbox with warmup still on

Attach an inbox to any campaign only when its score is 95+. Once it is sending, a health score under 97 is probably an issue: check its bounces and replies by provider before you raise its limit ([the live-data check I run](#/l/a4061dd805)). If an active inbox falls to 50-94, keep its existing limit, but don't attach it to another campaign or raise that limit. Below 50 the daily sender check detaches it; keep warmup on.

## Ramp day: once a week

**Pick one day a week.** That's the only day limits go up. Here is the ramp I run on a new inbox:

1. **First cold limit is 4,** after every chosen inbox on that domain has completed 3 full weeks of warmup and reached a score of 95+. Until the whole set clears 95, every inbox on the domain stays at 0 cold.
2. **Raise the limit only at 95+.** The new limit is the lower of the next curve step or double last week's lowest real sending day. If any scheduled day had 0 sends, hold the current limit and check why sending paused. Never use 0 as the doubling base.
3. **Back from rest?** An inbox coming back from a rotation rest returns to its old limit on swap day if warmup stayed on and its score is 95+. The doubling rule is for new inboxes.
4. **Only ramp if the campaign is performing.** Stay at 10 or below until it gets more than 1 positive reply per 500 contacts.
5. **Set the operating limit.** I keep inboxes at 15 cold sends a day or under. Keep a campaign at 10 when it is not doing well; raise above 15 only as an experiment on a campaign doing exceptionally well. Google sending domains stay at or below 100 cold sends per domain per day. Microsoft has a different per-domain limit; do not apply the Google limit to it.
6. **Cut the same day** something breaks, never wait for ramp day.

**Rule 2 saves inboxes:** at 95+, an inbox that really sent 6 a day goes to 12, even if the curve says 16.

**The fork in the road:** on ramp day, every inbox goes up, holds or gets cut. I check its score, last week's real sends and whether the campaign is winning. ([how to think in forks](#/l/e97cc7df69))

![Example ramp day for six made-up inboxes: scores, lowest real sending day, positive replies per 500 contacts, curve step and the new limit](img/7d784852/30fde8835f8c4196ab73647d4bb1c9b2.webp)

Example ramp day for six made-up inboxes: scores, lowest real sending day, positive replies per 500 contacts, curve step and the new limit

Download the example: ramp-sheet-example.csv (the last column says why each limit was set).

**Let the agent run ramp day.** On EmailBison, [bison-autopilot](https://github.com/JoinLegion/bison-autopilot)'s auto ramp sets each inbox's send and warmup limits every morning by age and provider, at most 4 more a day. Its curve goes by inbox age, so check it against the rules above before you turn it on. You still decide whether a campaign is performing; that's the one call it can't make for you.

## Agent prompt

Paste this into Claude Code on ramp day, with your inbox register.

Copy

```
Run ramp day on my inbox register. For each inbox, read its warmup start date,
warmup score, this week's limit, last week's real sends per day, whether it is
back from a rotation rest (and whether warmup stayed on), and whether its
campaign gets more than 1 positive reply per 500 contacts. Ask me for anything
missing.
1. An inbox attaches to a campaign only after 3 full weeks of warmup and a
   score of 95 or higher. A domain's first cold email waits until every chosen
   inbox on it clears that; until then every inbox on the domain stays at 0.
2. A new inbox's first cold limit is 4.
3. Back from rest: return it to its old limit on swap day if warmup stayed on
   and its score is 95 or higher. The doubling rule is for new inboxes.
4. Raise only at 95 or higher. If a sending inbox is under 97, check its
   bounces and replies by provider before you raise it. The new limit is the lower of the next curve
   step or double last week's lowest real sending day. If any scheduled day had
   0 sends, hold the limit and tell me to check why sending paused.
5. Campaign not performing: stay at 10 or below.
6. Keep each inbox at 15 or under, and each Google domain at 100 cold sends a
   day or under. Above 15 only as an experiment on a campaign doing
   exceptionally well.
7. An active inbox at 50 to 94: keep its existing limit, don't raise it and
   don't attach it to another campaign. Below 50: the daily sender check
   detaches it; tell me, and keep warmup on.
For each inbox, write up, hold or cut, and why. Change nothing in my sequencer.
Use no em dashes.
```

## What to do next

Warmup takes about three weeks. Use them to finish any [offer](https://www.skool.com/legion/classroom/9061eeff) and [research](https://www.skool.com/legion/classroom/be222f99) work left from the domain wait, [build your list](https://www.skool.com/legion/classroom/d7d98a18) and [write the copy](https://www.skool.com/legion/classroom/39acafba), and, if you haven't yet, [pick and set up your sequencer](#/l/70f7e2b265). Once an inbox has three full weeks of warmup and a score of 95 or higher, it can attach to a campaign: go to [Launch and keep sending](https://www.skool.com/legion/classroom/e6875b42).

## Related

* [Check your DNS records](#/l/7cf9917790) (before this)
* [Pick and set up your sequencer](#/l/70f7e2b265) (next)
* [Launch and keep sending](https://www.skool.com/legion/classroom/e6875b42): the launch checks and what to watch once you're sending
* Deliverability masterclass, warmup and ramp: the long versions

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Pick and set up your sequencer

Lesson id 70f7e2b265. Source: https://www.skool.com/legion/classroom/0df0d814?md=fbe10e83814640a6bed17a673e4ca360

Outcome: you've picked a sequencer, connected your inboxes and saved every setting below. When your copy and list are ready, you load them, read the rendered emails and pass a spam check before the first send.

**When you're done:** you've picked a sequencer, connected your inboxes and saved every setting below. When your copy and list are ready, you load them, read the rendered emails and pass a spam check before the first send.

**Do this now:** pick your sequencer and connect your inboxes to it. Then go down the settings below, one row at a time.

**TL;DR:** just pick a sequencer. EmailBison is the best. PlusVibe is good. Instantly is kind of a fallback. Don't spend a week comparing them.

## Think of it like this

Shared tracking is like sharing one license plate with every other driver on your sequencer: one of them speeds and you all get pulled over. Turn tracking off, or get your own plate with a custom tracking domain for each sending domain.

## The settings

![The campaign settings I use: tracking off or a custom tracking domain for each sending domain, plain text, full signature, opt-out line, ramp limit, warmup on, a "there" fallback, the variable format, a campaign split, and a 9am to 6pm sending window in the recipient's time zone on all 7 days](img/7d784852/323a1f0012dd45f69b33c4f5c516871b.webp)

The campaign settings I use: tracking off or a custom tracking domain for each sending domain, plain text, full signature, opt-out line, ramp limit, warmup on, a "there" fallback, the variable format, a campaign split, and a 9am to 6pm sending window in the recipient's time zone on all 7 days

Download the checklist: campaign-settings-example.csv

**Which sequencer:** EmailBison first, PlusVibe second, Instantly as the fallback. The steps in this course, and the [bison-autopilot](https://github.com/JoinLegion/bison-autopilot) background jobs, assume EmailBison. Other tools work, but you'll have to find the same settings under different names.

**Daily limit:** I keep inboxes at 15 cold sends a day or under. Keep a campaign at 10 when it is not doing well; raise above 15 only as an experiment on a campaign doing exceptionally well. Google sending domains stay at or below 100 cold sends per domain per day; Microsoft has a different limit. Start low and step up with the ramp in [Warm up and ramp](#/l/71a5467472).

**Sending window:** send 9am to 6pm in the recipient's time zone. If your sequencer can schedule by each lead's time zone, use that. If it can't, split campaigns by region: an EU campaign and a North American one at minimum, and East coast and West coast campaigns when you send coast to coast.

**Gap between sends:** if your sequencer lets you pick the gap between sends, pick an odd one, like 17 minutes. A round, even gap is easy for a filter to spot.

**Signatures:** spintax the signatures like crazy, or test going with no signature at all. Avoid reusing the same words across emails, so no two sends look like copies.

**Sending days:** if the offer is good, send all 7 days (the 7-day sending rule). That goes double for local service business owners, who often work on their projects on weekends.

**Sequence:** load the two-email cold sequence you wrote: Email 1 on day 0, Email 2 threaded under it at +3 days. People who reply and then go quiet leave the sequence. Follow up with them 8 times in 20 days, plus 3 calls and texts if you can ([lesson 8.4](#/l/b9711431d6)).

**Test several versions at once:** in your first cycle, load many variants of the opener, the ask and the subject line, not one. Write subjects that read like an internal email. Split the list evenly across them so every variant gets a fair read. When you rerun, shift the copy hard, not a word or two ([Monitor reply rates](#/l/a4061dd805) covers when to judge).

## Variables can never be empty

A variable is a field that fills in per person, like `{FIRST_NAME}` or `{COMPANY_NAME}`.

* **Clean them first:** "Northwind Ops" in the sentence, not "NORTHWIND OPS, LLC"
* **Give every one a fallback:** no first name means "Hi there", never "Hi ,", so a missing field never drops the contact and never sends a blank
* **Match your sequencer's format:** EmailBison variables are capitals and underscores inside single curly braces, like `{FIRST_NAME}`. If you draft with `{{FIRST_NAME}}`, change it to `{FIRST_NAME}` before you upload.

## When your copy and list are ready

Everything above you set once, now. The rest of this lesson you do on launch week, when you load your copy from [Write the copy](https://www.skool.com/legion/classroom/39acafba) and your list into your first campaign.

## Read what actually goes out

**Don't read your template.** Open 10 rendered emails at random, with the variables filled in, and read them out loud. Check each one for:

* a blank or generic variable ("Hi ," or "your company")
* a stale or wrong fact about that business
* a contact who should have been suppressed

If one sounds like a mail merge, fix the field, not the email. Remove any contact that fails and write down how many you removed and why. Zero removals on a real list usually means you didn't look.

## Split campaigns by who receives them

**Run separate campaigns for people on Google and on Outlook,** because mixed, one weak group hides inside the overall rate. People behind a security gateway don't go in these campaigns: send to them later from separate domains, or reach them on LinkedIn. How to spot gateways is in [catch-alls and security gateways](#/l/a21c220fbb).

**The fork in the road:** every contact goes into exactly one campaign, by where their mail lands: Google or Outlook. ([how to think in forks](#/l/e97cc7df69): module 5, Build your list)

If Outlook recipients aren't replying, I try ultra-short emails in that one campaign.

## Add LinkedIn for your best leads

Email is the main channel. LinkedIn is where I escalate the leads I care about most.

1. **Tier 1 leads go to LinkedIn too.** Mark your best-fit accounts tier 1 and add them to a LinkedIn campaign as well as the email one.
2. **Wait before you upload.** Don't put a lead on LinkedIn the day they enter the sequence. Add them after email 2 or 3 has gone out, or once they are marked done in EmailBison.
3. **Gateway contacts you can't verify go to LinkedIn first.** If a contact sits behind a security gateway and you can't verify the address, skip email for them and make them your first priority on LinkedIn.

To automate step 2, I run a Supabase edge function on a daily cron. It checks which leads have had email 2 or 3, or are marked done in EmailBison, and adds them to the LinkedIn campaign.

## Spam check before launch

Before any email goes out, run the copy from [Write the copy](https://www.skool.com/legion/classroom/39acafba) through a spam-word check and add spintax, a few versions of each line, so no two sends are the same. Writing in a language other than English? Run that copy through a spam-word checker too. The cold email launch kit has both as Claude Code skills; install steps are in its README.

## Agent prompt

Paste this into Claude Code when you set up your sequencer, and again on launch week.

Copy

```
My sequencer is {EmailBison, PlusVibe or Instantly}. Help me set it up and
check my first campaign before it sends.
1. List each setting with its value: daily limit 15 or under per inbox (10
   for a weak campaign), sending window 9am to 6pm in the recipient's time
   zone, an odd gap between sends like 17 minutes, varied signatures or none,
   all 7 days if the offer is good, Email 1 on day 0 and Email 2 threaded at
   +3 days, tracking off or a custom tracking domain per sending domain,
   plain text, an opt-out line and warmup on.
2. Check every variable in my copy is clean, has a fallback and uses my
   sequencer's format (EmailBison: {FIRST_NAME}).
3. Split my list into a Google campaign and an Outlook campaign. Gateway
   contacts stay out.
4. Show me 10 rendered emails at random with the variables filled in. Flag
   blank or generic variables, stale or wrong facts, and contacts who should
   have been suppressed. Count what I remove and why.
5. Mark my best-fit accounts tier 1 for LinkedIn, added after email 2 or 3
   has gone out.
6. Run the copy through a spam-word check and add spintax, a few versions of
   each line, so no two sends are the same.
Don't load, launch or send anything. Use no em dashes.
```

## Related

* [Warm up and ramp](#/l/71a5467472): the three weeks your inboxes warm in this sequencer
* [Write the copy](https://www.skool.com/legion/classroom/39acafba): where the emails you're loading came from
* [Build your list](https://www.skool.com/legion/classroom/d7d98a18) (module 5): where the list came from
* [Build your offer](https://www.skool.com/legion/classroom/9061eeff) (module 2): where your variables come from

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: once warmup is done and your copy and list are loaded, [split out catch-alls and security gateways](#/l/a21c220fbb)