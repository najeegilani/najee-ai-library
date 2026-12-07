# Graphed enrichment tables: what it can do, and what it costs

Researched 17 Nov 2026, Asia/Karachi, from Cody Schneider's post and official sources. Numbers below are quoted from those pages or from the public GitHub skill. Nothing here was verified by running a paid Graphed account. Where sources disagree, both sides are marked.

- Cody's post: https://x.com/codyschneider/status/2122443098009829666
- Earlier related post (13 Nov 2026): https://x.com/codyschneider/status/2121289523858440262
- Product: https://www.graphed.com/
- Tools and credit prices: https://www.graphed.com/tools
- Skill repo: https://github.com/graphed-inc/marketing-skills/tree/main/skills/enrichment-tables
- License: https://github.com/graphed-inc/marketing-skills/blob/main/LICENSE
- Agent setup playbook: https://www.graphed.com/llms.txt
- Clay pricing (for comparison): https://www.clay.com/pricing
- Clay credits guide: https://university.clay.com/docs/actions-data-credits

## What Cody is selling

The post says: cancel Clay; here is an open source version; it has waterfall enrichment, Postgres for hosting, a coding agent can run it, you can build a TAM map and a signal tracker, it is multiplayer with read-only for "the normies," and you can get started for free at graphed.com, with a skill file on GitHub.

The image is a hosted spreadsheet, not a local file. URL in the screenshot: `svc-ktvfwdfnha1be9k9.graphed.cloud`. It looks like a Clay table: rows of "Head of Growth" people, columns for name, title, company, domain, unverified email, email status (UNKNOWN / CATCH_ALL / VALID). Top bar shows "698.77 credits," Auto-update, Export, Find leads, Import CSV, and Add enrichment. Footer: "Paid columns bill credits per row." 110 rows in the visible table.

## What the product actually is

Graphed markets itself as a "Marketing Engineering Cloud": agents deploy marketing apps onto Graphed's hosting, and vendor APIs are called through one Graphed login and one credit balance. Homepage, 17 Nov 2026: "200+ marketing tools behind one router. Find emails, scrape social, pull ad libraries, make video. No vendor accounts." And: "Dashboards, daily jobs, and databases run on Graphed." Source: https://www.graphed.com/

Enrichment tables is one skill in that system. It deploys a small web app to your Graphed project. It works like a Clay table:

- Rows are people or companies, from a CSV, typing, or a lead search (GetLeads people search, Apollo people search, Google Maps places).
- Columns run once per row: formulas, one Graphed tool, waterfalls (try providers in order until one finds a value), AI prompts, an optional web-research agent, or HTTP calls.
- A cell's full result is JSON. Any field can become its own column.
- Auto-update reruns paid columns on new rows and when an input changes.
- The app sits behind Graphed login, so teammates on that account can open it.
- There is no pricing page inside the app. Paid cells bill the project's Graphed credits.

Source: skill `SKILL.md` description and body, https://github.com/graphed-inc/marketing-skills/blob/main/skills/enrichment-tables/SKILL.md

Default demo the skill tells an agent to build: ask for a website or ICP, create a 10-person GetLeads search, and do not add a paid column until the user agrees. Deploy itself "costs nothing by itself." Paid columns bill per row. The app estimates cost and asks before any run of 1 credit or more.

Suggested paid sequence after the demo (from the skill):

1. Find people (GetLeads): titles, countries, limit. Adds name, title, company, domain, unverified email, LinkedIn, employees, industry.
2. Enrich company (Apollo) on the domain.
3. Find work email (waterfall): use any email already in the table, then LeadMagic, then Apollo, with "Verify each email" on. MillionVerifier `ok` stops the waterfall, `catch_all` is kept as a fallback, `invalid` is dropped.
4. AI web research agent (optional fields such as what they sell, growth signal, source URL).
5. Use AI to write a first line.
6. Export CSV.

Other column types: formulas (free), HTTP API (any URL per row, for webhooks or a CRM), Custom tool (any Graphed tool id, including any Apify actor).

The skill's measured example, on 10 heads of growth with that six-step list: about 60 credits, or 6 per person (research about 2.5, email waterfall about 2.5, company data 0.92). At the official rate of 1 credit = 1¢, that is about $0.60 for 10 people, or about $0.06 each. This is the skill author's measurement, not an independent test.

## Open-source reality check

The repo https://github.com/graphed-inc/marketing-skills is MIT licensed, copyright (c) 2026 Graphed Inc. That license covers the software in the repo: skill instructions, prompts, deploy scripts, and the enrichment-tables app source (Next.js spreadsheet, worker, presets, CLI, Docker Compose for local Postgres, embedded PGlite fallback).

What is open source:

- The Clay-style spreadsheet app and the agent skill that deploys it.
- Other skills in the same repo (LinkedIn engagers, post engagers, Instantly cold email plugin, ad spy, UGC studio, and more). Catalog: https://www.graphed.com/skills and the repo README.

What is not open source, and what you still need Graphed for:

- Graphed Cloud: login gateway, managed cloud Postgres, runtime hosting, tool catalog, vendor API proxies, LLM proxy, billing.
- `SKILL.md` is explicit: "Every vendor call goes through Graphed Tools and the Graphed LLM proxy, so there are no vendor keys and every call is billed in Graphed credits."
- Setup requires the Graphed CLI and a login: `npm i -g @graphed-inc/cli` then `graphed login`. Node 20+. You pick a Graphed account and project slug, then `deploy.sh` pushes the app. The app has no auth of its own; "the Graphed gateway is its login."
- You can run the UI and database locally (Docker Postgres, or PGlite when `DATABASE_URL` is unset). Paid enrichments still need Graphed credentials and credits. The skill does not ship a bring-your-own-vendor-key path.

So this is not a fully self-hosted Clay replacement. It is an open-source table app that is designed to run on Graphed's paid-per-call platform. Cody's "open source version" claim is true for the app and prompts, and overstated if it is taken to mean the data providers and hosting are free or self-hostable.

## Cody's feature claims, checked

| Claim | What's actually true | Evidence |
| --- | --- | --- |
| Waterfall enrichment | Yes, built into the app. Email and phone waterfalls, plus "use a value already in the table" as a free first step, with optional MillionVerifier on each email. | `SKILL.md`, `presets.ts` |
| Postgres for hosting | Yes, on deploy. `graphed.yaml` declares a primary database; Graphed injects `DATABASE_URL`. Locally you can use Docker Postgres or embedded PGlite. Cloud Postgres keeps tables across deploys. | `graphed.yaml`, `env.example`, `SKILL.md` |
| Your coding agent can run it | Yes. That is the intended path: paste the skill into Claude Code, Cursor, Codex, or similar. CLI + `graphed exec` can create tables, find leads, add columns, and export CSV without clicking the UI. | `SKILL.md`, https://www.graphed.com/skills |
| Build a TAM map | Not a packaged skill in the repo or on the skills page as of this research. You can build a market list with people/company search, lookalikes, and enrichments. An older `/platform` page (indexed 22 Oct 2026) mentioned a "TAM Mapping Agent"; that URL now redirects to the homepage, so it is unclear whether that agent still exists as a product. | https://www.graphed.com/skills, repo `index.json`, stale https://graphed.com/platform |
| Signal tracker for your TAM | Also "you can build it," not a one-click app. Official tools that help: job-change detection (LeadMagic), funding and acquisition signals (GetLeads, almost free), company funding, job postings, LinkedIn engager skills. | https://www.graphed.com/tools catalog; skills `enrich-linkedin-engagers` and `post-engagers` |
| Multiplayer for the GTM team | Partial. The app is behind Graphed login, and teammates on the account can open it. `llms.txt` mentions "Invite teammates — Graphed app settings." No further official role docs were found. | `SKILL.md`, https://www.graphed.com/llms.txt |
| Read-only for "the normies" | Unverified as a product toggle. Nothing in the enrichment-tables app source implements a viewer/read-only role. Cody's 13 Nov post says to give the team read-only access to the Postgres database so they do not burn credits. That sounds like a database permission you would set, not a documented one-click switch. | App source search; https://x.com/codyschneider/status/2121289523858440262 |

## Integrations and data providers

No vendor signups or API keys. Graphed holds the provider accounts. FAQ on the tools page: "No. Graphed holds the provider accounts. Your agent logs in once with the Graphed CLI and every tool in the catalog works with that one login. No per-vendor signups, no key files on your machine." There is no official bring-your-own-API-key option (the opposite of Clay). Source: https://www.graphed.com/tools

Tools page, 17 Nov 2026: 241 tools across 15 providers, one login. Providers listed in the catalog payload: Apify, Apollo, ByteDance, Cloro, DataForSEO, Exa, GetLeads, Graphed, HeyGen, Kie, LeadMagic, MillionVerifier, ScrapeCreators, Serper, fal. Any Apify actor can also be called as `apify:<owner~actor>`. Apps can use `@graphed-inc/sdk`. MCP exists for warehouse queries (https://www.graphed.com/mcp); enrichment tables are meant to be driven by the CLI and the hosted UI.

Lead and enrichment tools on https://www.graphed.com/tools (exact catalog prices, 17 Nov 2026). 1 credit = 1¢.

### Email and people

- Email validation (`email.validate`): from 0.046 credits / email. MillionVerifier `million-verifier:validate` and `million-verifier:bulk`: 0.046 credits / email. LeadMagic `leadmagic:people.email-validation`: 3.45 credits / email.
- Email finder (`email.find`): from <0.01 credits / email. GetLeads `enrich.from-person` and `enrich.from-linkedin`: 0.000115 credits / email. LeadMagic email finder and b2b-profile-email: 3.45 credits / email.
- People search (`people.search`): catalog rollup shows 0.805 credits / search, but that is not the cheapest option. Apollo `apollo:people.search`: 0 credits / search (skill says last names are hidden). GetLeads `contacts.search`: 0.000115 credits / contact. Exa: 0.805 credits / search (up to 10 results). LeadMagic search/role/employee finders: 3.45 credits / person.
- Person enrichment (`person.enrich`): from <0.01 credits / person. GetLeads from-email / from-phone: 0.000115. Apollo match / bulk match: 0.92 credits / person. LeadMagic profile search: 3.45.
- Mobile number (`person.phone`): from 0.92 credits / phone. Apollo: 0.92. LeadMagic: 3.45. Skill notes LeadMagic does not bill a miss.
- Personal email (`person.email`): from 0.92 credits / email. Apollo: 0.92. LeadMagic: 3.45.
- Job change (`person.job_change`): 3.45 credits / person (LeadMagic).

### Companies and signals

- Company search (`organization.search`): rollup 0.92 credits / company. Exa: 0.805 / search (up to 10). Apollo: 0.92 / company. LeadMagic: 3.45 / company.
- Company enrichment (`organization.enrich`): from 0.216 credits / company. ScrapeCreators LinkedIn company: 0.2162. Apollo: 0.92. LeadMagic: 3.45.
- Company job postings: 0.92 / company (Apollo) or 3.45 / job (LeadMagic).
- Company funding: 3.45 / company (LeadMagic).
- Competitors / lookalikes / job listings search: 3.45 each (LeadMagic).
- Funding signals (`signals.funding`): GetLeads `funding.signals`, 0.000115 credits / signal. "Latest startup funding rounds from US and EU news feeds."
- Acquisition signals (`signals.acquisition`): GetLeads, 0.000115 credits / signal.

### Other presets in the skill (may differ slightly from the public catalog rollup)

From `SKILL.md` cost table and `presets.ts` (1 credit = 1¢):

- Find local businesses (Google Maps / Apify): 0.23 credits / place.
- LinkedIn profile (ScrapeCreators): 0.2162 credits. LeadMagic profile: 3.45.
- Tech stack (DataForSEO): 1.38 credits. SEO overview: 1.3938.
- Google search / news / scrape page (Serper): 0.115 credits.
- Web answer (Exa): 0.575 credits.
- AI prompt via Graphed LLM proxy (Claude Haiku 4.5, Claude Sonnet 5.5, GPT-4o mini): about 0.1 (Haiku) to 0.6 (Sonnet).
- AI web research agent (LLM + Serper search + scrape): about 2.5 credits.

Use a value already in the table: 0 credits. Empty required inputs are skipped and cost nothing. Idempotent retries after a deploy are designed not to double-bill the same attempt.

## Graphed pricing (exact, with conflicts)

There is no public `/pricing` page. https://www.graphed.com/pricing and https://graphed.com/pricing both 404 as of 17 Nov 2026.

### What current marketing pages say

Homepage FAQ, https://www.graphed.com/ : "Credits. 1 credit is 1¢, packs from $10. Tools and models draw from one balance. No subscription."

Tools page, https://www.graphed.com/tools :

- "One plan. Pay per call."
- "241+ Tools across 15 providers"
- "$5 Of tool calls free with your trial"
- "1 credit = 1¢ · price listed on every tool · no provider subscriptions"
- "Add $10 to $100 of credits. No subscription."
- FAQ: "Add $10 to $100 of credits to start — there is no subscription."
- "You never buy a separate subscription or seat from Apollo, DataForSEO, HeyGen, or any other provider."

Exact pack increments between $10 and $100 are not listed. Whether a card is required for the $5 trial is not stated. Compute, managed Postgres, and app hosting are not itemized. The skill says "Deploying costs nothing by itself," which matches the "no subscription" claim, but that has not been confirmed on a live account.

### What `llms.txt` still says (conflict)

https://www.graphed.com/llms.txt , fetched live 17 Nov 2026, still tells agents:

- "The operator needs a Graphed account on an **active paid platform plan**."
- "Free accounts cannot mint MCP OAuth tokens or CLI tokens."
- "If auth fails with a billing redirect, or they are not on a paid plan, send them to platform checkout (there is **no self-serve trial**): https://graphed.com/onboard/platform"
- "If billing blocks auth, stop and send the operator to https://graphed.com/onboard/platform — do not mention a trial, and do not retry endlessly."

https://graphed.com/onboard/platform redirects to a registration / login flow (`/onboard/pick` or `/register?returnTo=%2Fonboard%2Fpick`), not a public price sheet. The dollar amount of any "platform plan," if it still exists, is not published.

This is a real contradiction between the marketing site (no subscription, $5 trial, $10 packs) and the agent playbook (paid plan required, no self-serve trial). A first-time signup is the only way to see which one is enforced. Until then, treat "get started for free" as advertised, not confirmed.

### Stale Graphed prices (do not use)

Older Graphed blog and landing pages still mention other models: about $500/month plus Fivetran pass-through (March/April 2026 blogs), and a Google Analytics page at $100/month. Those describe an earlier analytics product. They are not what the current homepage and tools page sell, and they should not be used as the enrichment-tables price.

## Clay comparison (from Clay's own pages, 17 Nov 2026)

Sources: https://www.clay.com/pricing and https://university.clay.com/docs/actions-data-credits (guide published 12 Nov 2026).

Clay uses two meters: Actions (platform work; each record enriched or exported counts as 1 Action) and Data Credits (third-party data and some AI). FAQ on the pricing page: "Data Credits start at $0.05 each and become more cost-effective as you grow." "Actions start at less than $0.01 each and get cheaper with scale within each plan." You can bring your own API keys: the run still uses 1 Action, but no Data Credit. Credit top-ups on Launch and Growth: "Buy more at a 30% premium."

Headline plans on https://www.clay.com/pricing :

- **Free**: $0. 500 actions/mo, 100 data credits/mo (also shown as 6,000 actions/year and 1.2K data credits/year). Unlimited seats and tables. Multi-provider waterfalls. Up to 200 rows per table. Claygent. Bring your own API key. No phone number enrichment. "Start for free today. No credit card required."
- **Launch**: headline price $167/mo, "Starts at 15,000 actions/mo." FAQ on the same page: "Launch (starting at $185/mo)" and "Includes 2,500 Data Credits and 15,000 Actions/mo." Also "up to 50,000 rows per table." Adds phone enrichment, job-change and other signals, email sequencer / integrations. The $167 vs $185 gap matches annual vs monthly billing in third-party writeups; the official FAQ quotes $185/mo as the starting Launch price. The page also shows action and credit sliders (for example 180K actions/year at $54/mo, and data-credit add-ons starting at 2.5K/mo for $125/mo). Those look like usage add-ons, not the base plan price. University guide: Launch includes 15,000 Actions/month and 2,500–10,000 Data Credits/month. The plan card also displays "3K data credits/mo" next to "30K data credits/yr." The starting data-credit allotment is therefore 2,500 or 3,000 per month depending on which line you read. Marked unclear.
- **Growth**: headline price $446/mo, "Starts at 40,000 actions/mo." FAQ: "Growth (starting at $495/mo)" and "Includes 6,000 Data Credits and 40,000 Actions/mo." Adds CRM auto-sync, HTTP API, webhooks, web intent signals, ad audiences, priority support. University guide: 40,000 Actions/month and 6,000–100,000 Data Credits/month.
- **Enterprise**: custom, annual commitment. FAQ: 100,000+ Data Credits and 200,000+ Actions/mo, SSO, RBAC, warehouse syncs, bulk enrichment over 50K records.

University example of Clay credit use (not Graphed): find 100 people in Clay's database = 0 Data Credits; enrich LinkedIn profiles = 0.5 credits each; find emails at 90% success = 0.5 credits per email found; validate emails in that example = 0 Data Credits.

Rough cost contrast, using published list prices only (not a quality or coverage comparison):

- Clay paid entry is a subscription: $167–$185/mo to start, plus Data Credits that start at $0.05 each. At 0.5 Data Credits per email, a found email is about $0.025 in data, plus 1 Action, before any waterfall steps that miss and retry.
- Graphed's advertised model has no subscription. A GetLeads email or people-search hit is 0.000115 credits (a tiny fraction of a cent). A LeadMagic found email is 3.45 credits = $0.0345, billed only when found, per the skill. Apollo email/company is 0.92 credits = $0.0092. MillionVerifier is 0.046 credits = $0.00046. The skill's 10-person six-step recipe is about $0.60.
- If Graphed's "no subscription" pages are what you actually get, Clay is far more expensive to start, and Graphed can be cheaper per record if you stick to GetLeads / Apollo / MillionVerifier and use LeadMagic only as a later waterfall step.
- If signup still requires an unpublished paid platform plan, the comparison cannot be finished from public pages.
- Clay's free tier (100 Data Credits, 500 Actions, 200 rows, waterfalls, BYO keys) is a real $0 alternative with a published limit. Graphed's $5 trial / $10 pack is advertised but clashes with `llms.txt`.

## Fit for Najee

Context: freelance AI automation consultant in Pakistan, almost no budget, starting on Upwork and later cold email. Lead-finder bot Lena already uses Treg pay-per-call people search.

This can complement Lena sooner than it should replace her. Graphed is a hosted list, waterfall, verification, company data, and optional AI-research layer, with a team UI and CSV export. Lena is a people-search API. You can import a CSV from Lena into Graphed, or skip that and use GetLeads people search inside the table, which the skill and catalog price at about 0.000115 credits per contact, essentially free. Email finding can also start on GetLeads at the same tiny rate, then fall through to Apollo ($0.0092) and LeadMagic ($0.0345 only if found), then MillionVerifier.

Do not rip out Treg/Lena until a 10-person test compares coverage and email quality on the same ICP. GetLeads being almost free does not mean it is as complete as Treg. Quality is unverified here.

Cheapest way to try, in order:

1. Sign up at https://www.graphed.com/ (Get started / register). If checkout demands a platform subscription and will not show a price, stop. That is the `llms.txt` risk.
2. If the tools-page trial is real, you get $5 of tool calls (500 credits). That is enough for the skill's six-step recipe on about 80 people at 6 credits each, or far more if you only run GetLeads search plus cheap verification.
3. Install `npm i -g @graphed-inc/cli`, run `graphed login`, and point a coding agent at https://github.com/graphed-inc/marketing-skills/tree/main/skills/enrichment-tables. Let it deploy and build the default 10-person demo. That search should cost about 0 credits.
4. Only then agree to a paid waterfall on those 10 rows. Budget about 60 credits ($0.60) for the full recipe, or less for email-only.
5. If the trial is missing or used up and the product is useful, the smallest advertised pack is $10 (1,000 credits). There is no official cheaper pack, and no BYO-key escape hatch.

Clay's free plan is the other $0 path, with published limits, if Graphed signup blocks on an unpublished plan.

## Recommendation

Try Graphed only as a cheap experiment, not as a Clay replacement you pay for up front. Sign up, see whether the $5 trial and CLI login actually work with no platform subscription, then run the 10-person GetLeads demo and one email waterfall. If that works, a $10 credit pack is the right next spend, and this can sit next to Lena as the enrichment and list UI. If signup demands an unpublished paid plan, walk away and keep using Treg plus, if needed, Clay's free tier.
