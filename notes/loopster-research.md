# Loopster (loopster.ai) research for Najee
Checked: Wed Oct 28, 2026, about 7:30 PM PKT (UTC+5). All prices are USD, monthly billing unless noted.

## 1. What Loopster is
Loopster is a Clay-style GTM data and orchestration tool: spreadsheet tables, email/phone "waterfalls", AI research agents ("Loopgents"), reusable "Functions", API, MCP and CLI. Its pitch: a flat monthly fee with its own contact database (claims 750M+ contacts, 145M+ work emails, 115M+ personal emails, 74M+ phones, 75M+ companies, 92M+ jobs) included free under a fair-use policy, plus 50+ paid data vendors resold "at cost" from a dollar wallet, or free if you bring your own API keys.
It is NOT a cold email sending tool, inbox provider, warm-up tool or deliverability tool. It sits upstream: it builds and enriches the list, writes first lines, then pushes leads into Instantly, Smartlead, HeyReach or Mixmax (your keys, their billing).

Who/when: Built by the HeyReach team (Nick Velkovski, co-founder and CEO of HeyReach and Loopster). Legal entity in the current Terms: Loopworks OÜ (Estonia). The product grew out of an earlier AI-spreadsheet tool called Fluar (blog post dated Apr 1, 2025), later "Loopster, a product of Loopster Labs Inc.", which was credit-based. It was then repositioned to the flat-fee, free-data model, announced for Sept 15, 2026, slipped, and publicly launched TODAY, Oct 28, 2026 (Nick's launch post 6:01 PM PKT, @loopsterGTM post 6:15 PM PKT). Terms were last updated Oct 27, 2026; Fair Use Policy Oct 24, 2026. The relationship between Loopster Labs Inc. and Loopworks OÜ is not stated anywhere I found (unverified).

Pricing (source: https://loopster.ai/pricing , checked Oct 28, 2026):
- Free trial: 14 days of the Scale plan, 1,000 contacts, no card; add a card and they put $10 in the wallet.
- Launch $179/mo: unlimited free Loopster Data (fair use), 50K rows per table, 1 workspace, up to 500 rows/min, 50K API requests/day, $25 one-time wallet balance, all integrations/CRMs/BYOK, unlimited seats.
- Scale $449/mo: 200K rows per table, 2,000 rows/min, 100K API req/day, $80 wallet, priority support.
- Unlimited $1,299/mo: unlimited rows, unlimited workspaces (separate client workspaces, client roles), 5,000 rows/min, 200K API req/day, $200 wallet.
- Extras paid from wallet: premium vendor lookups (e.g. Findymail work email $0.0127/row, AI Ark mobile $0.013, Kitt email check $0.0106, cheapest work-email find "from $0.0026/row") and AI columns (e.g. ~$0.013/row on OpenAI models, ~$0.243/row on Claude, per their integrations page). BYOK = $0 from wallet.
- Fair-use caps (https://loopster.ai/fair-use): 2.5M enrichment actions/month on Launch, 10M on Scale, 30M on Unlimited; storage 2/4/8 GB.
- No annual price shown on the page.

Integrations (from the site): data vendors Findymail, Icypeas, Prospeo (BYOK), ContactOut, FullEnrich, BetterContact, Wiza, Surfe, Aviato, Blitz, Apollo (BYOK), Hunter (BYOK), Lusha (BYOK), AI Ark, Up2Data, Reverse Contact, PredictLeads, TheirStack (BYOK), Kitt, Reoon (BYOK), ClearoutPhone, Exa, Apify, Google Maps, Google Search; AI: OpenAI, Anthropic, Gemini, Grok, OpenRouter; outreach: HeyReach, Instantly, Smartlead, Mixmax, Upscale; CRM: HubSpot, Salesforce, Attio; Slack, Zapier, n8n, Make, Clay, Luma, Cursor, generic HTTP API.

## 2. How it can improve cold email quality
Mapped to Illingworth's stack (domains + 2 to 3 inboxes each, Workspace/M365, SPF/DKIM/DMARC/MX, 14-day warm-up at 10 to 20/day, buying-signal lists with verified emails, short no-link copy):

| Playbook layer | Does Loopster touch it? |
|---|---|
| Domains, inboxes, DNS auth | No |
| Warm-up, sending, rotation, inbox placement | No |
| Buying-signal lists (the ~80% lever) | Yes, this is its core |
| Verified emails / bounce control | Yes, claims emails are verified before delivery; email-check vendors (Kitt, Reoon BYOK, Findymail verify) available |
| Short, relevant copy | Partly: AI columns can write one-line openers per row; sending stays in Instantly/Smartlead |

Concrete mechanisms:
1. Signal-based list building: free jobs data (claims 92M+ jobs, 300K+ new per day) for "hiring SDRs / new CRO" style triggers; PredictLeads (funding, news, tech stack, jobs), TheirStack (tech from job posts), Apify/Google Maps scraping; LinkedIn post-engagement playbook (scrape likers/commenters, score, opener, push to HeyReach).
2. Coverage via waterfall: Loopster Data first, then vendors in your order until a verified hit; most finders charge only on a hit (Terms note some actions, like verification and AI, charge even without a useful result).
3. Bounce protection: work emails "verified before they reach your table"; extra verification vendors available. Lower bounce rate is the only real deliverability benefit, and it is indirect.
4. Personalization at scale: Loopgents answer research questions per row (hiring? last funding? ICP fit 1 to 10?) and "write a first line about their latest news".
5. Ops speed: MCP/API/CLI so Claude or Cursor can build and run tables; push to Instantly/Smartlead/HeyReach directly.

Evidence FOR: only vendor claims and launch-day posts. Five testimonials on the site (Bill at SalesCaptain, Alex Fine at Understory, Dan Rosenthal at Workflows, Nicolas Schell at Scalantec, Balsa Cosic at Prospeqt); several are HeyReach partners or affiliates (Dan Rosenthal calls HeyReach "our partners"; the affiliate program pays 30% for 12 months). Launch-day X replies are mostly congratulations from HeyReach staff (CMO, support, GTM engineer) and AI-influencer accounts.
Evidence AGAINST / missing: zero independent reviews (nothing on G2, Capterra, Trustpilot, Product Hunt or Reddit as of today), no published bounce rates, match rates or accuracy tests, no explanation of how "verified" is done or how often records are re-checked. The co-op means much of the data is re-served from other users' past paid lookups; freshness is a claim, not proven. Outbound operator Janis Plume (claims 30M+ emails/month) asked on launch day "How is it different to the 200+ other unlimited/high volume data providers on the market?"; no answer visible yet. A French user asked about French-market coverage.

## 3. Cost comparison
Assumptions (mine, state them when quoting): Small = 10 inboxes, ~4,000 emails/mo, 3-step sequences, so ~1,300 new prospects/mo; budget ~2,000 verified emails/mo. Scaled = 50 inboxes x ~25/day x ~22 days, ~27,500 emails/mo; budget ~10,000 verified emails/mo. Domain registration (roughly 4 to 5 domains small, ~20 to 25 scaled) is excluded because I did not verify registrar prices. Loopster figures assume most contacts hit its free database (best case); misses cost ~$0.0127 each via Findymail. All checked Oct 28, 2026.

Sending layer (same for every option, Loopster does not replace it):
- Instantly Growth $47/mo (5,000 emails/mo, 1,000 uploaded contacts, unlimited accounts); Hypergrowth $97/mo (125,000 emails, 25,000 contacts). https://instantly.ai/pricing
- Smartlead Base $39/mo, Pro $94/mo, unlimited email accounts (plan send/lead limits not readable from page, unverified). https://www.smartlead.ai/pricing
- Zapmail: Starter $39/mo for 10 Google/Microsoft inboxes; Growth $99/mo for 30 plus $3.25 each extra (50 inboxes = $164); ZapShield $3/domain/mo optional. https://zapmail.ai/pricing
- Google Workspace direct: Business Starter $7/user/mo (1-year plan, as shown to this region; 10% intro discount for up to 20 users). 10 inboxes $70, 50 inboxes $350. https://workspace.google.com/pricing

Data layer, small setup (~2,000 verified emails/mo):
| Option | Plan | $/mo | Approx $ per 1,000 emails | Notes |
|---|---|---|---|---|
| Loopster | Launch | 179 | ~90 | Includes tables, AI, waterfalls, phones, personal emails. Best case (DB hits) |
| Clay | Launch | 185 (167 annual) | ~93 | 15K actions + 2,500 data credits at $0.05; per-email credit cost not shown on Clay page |
| Prospeo | Starter | 49 (37 annual) | ~25 | 2,000 credits, 1 credit per verified email found, mobile 10 credits |
| MoltSets | Solo | 27 | ~14 | API/MCP only, no UI; 1k records per 5 hours; phones $0.15 each |
| Apollo | Basic | 49/seat, billed annually | ~20 (if 1 credit per email, unverified) | 30,000 credits/yr upfront; includes 1 mailbox and 250 sends/day, so not a 10-inbox sender |
| Findymail | Individual | 99 | not stated | "Generous usage", limits not published |

Full small stack (data + Instantly Growth $47 + Zapmail 10 inboxes $39 = $86 sending):
- MoltSets route: ~$113/mo
- Prospeo route: ~$135/mo
- Apollo Basic route: ~$135/mo equivalent ($588/yr upfront for Apollo)
- Loopster route: ~$265/mo
- Clay route: ~$271/mo

Data layer, scaled setup (~10,000 verified emails/mo):
| Option | Plan | $/mo | Approx $ per 1,000 emails | Notes |
|---|---|---|---|---|
| Loopster | Launch | 179 | ~18 | Well inside fair use (2.5M actions). Unlimited ($1,299) only if you need separate client workspaces |
| MoltSets | Pro | 97 | ~10 | 15k records per 5 hours; Loopster says a 75K/week cap applies (unverified) |
| Prospeo | Pro | 249 (187 annual) | ~25 | 15,000 credits |
| Clay | Launch + bigger credit tier | ~350 to 520 (derived) | ~35 to 52 | $60 actions + $290 (6K credits) or $460 (10K credits) tier; depends on credits per email (unverified). Loopster claims a Findymail email costs ~$0.029 on Clay |
| Apollo | multiple seats | ~150 to 240+ (derived, annual) | unclear | Needs 3+ seats for credit volume; credit rules not verified |

Full scaled stack (data + Instantly Hypergrowth $97 + Zapmail 50 inboxes $164 = $261 sending):
- MoltSets route: ~$358/mo
- Loopster route: ~$440/mo
- Prospeo route: ~$510/mo (~$448 annual)
- Clay route: ~$611 to $781/mo

Bottom line on cost: at 2,000 emails/mo Loopster costs 3 to 7x more than Prospeo or MoltSets for the data. The break-even vs Prospeo is around 7,000 to 10,000 verified emails/mo. It is clearly cheaper than Clay at every volume for the same job (if its database coverage holds for your ICP). It only wins outright if you also use the phones, personal emails, AI research and orchestration that the cheap data tools do not include.

## 4. Red flags and limits
1. Brand-new: public launch was today. No independent reviews, no track record, Terms/fair-use rewritten in the last week. Pivoted pricing model at least once (credits, then flat fee).
2. Data quality is self-reported: database sizes, "verified", "updated daily" have no third-party validation. Co-op data is recycled from other users' lookups; ask how old a record is before trusting it.
3. "Unlimited" has limits: Fair Use Policy (2.5M actions/mo on Launch), throttling, and the right to switch you to paid vendors once a free allowance is used (section 5.2(d)). Prices and credit-consumption rates can change any time without separate notice (Terms).
4. Lock-in and money: fees and wallet top-ups are non-refundable; wallet balance cannot be withdrawn; if your subscription ends the balance is frozen, and if the account is closed it is cancelled. Trial/promo wallet money expires.
5. Your paid lookups feed the shared pool: verified results you pay for (plus LinkedIn URLs you submit) can be added to the Loopster Database and served to competitors, perpetually (Terms 5.6). BYOK lookups are excluded.
6. Compliance is on you: you are the controller for Results, must handle GDPR/anti-spam/notice duties, and may have to name Loopster as the source. Personal emails (115M+ advertised) are risky for B2B cold email; Loopster's own privacy policy says customers may not contact people in their personal capacity as consumers.
7. Deliverability: Loopster does nothing for inbox placement. Your deliverability still depends on domains, auth, warm-up, volume, copy.
8. Inbox ToS (applies to your stack, not to Loopster): Google Workspace's acceptable use policy bans using the service "to generate, distribute, publish or facilitate unsolicited mass email ... ("spam")". Resold/pre-warmed inbox providers (Zapmail and similar) run on Google/Microsoft tenants; accounts can be suspended if flagged. Keep volume low per inbox and target tightly.
9. Conflict of interest: built by HeyReach; integrations and playbooks lean toward HeyReach; most launch buzz is from HeyReach staff, partners and affiliates.
10. Agency multi-client separation needs Unlimited ($1,299/mo). On Launch/Scale you get one workspace; giving client staff access outside client workspaces is not fair use.

## 5. Verdict for Najee
Now (no income, Upwork first): Do not pay for Loopster. $179/mo for data you do not need yet is the wrong spend. Cheapest sensible stack when you start your own outbound: Prospeo free (100 credits/mo) or Starter $49 for verified emails, or MoltSets $27 if you are comfortable driving it from n8n/Claude; Instantly Growth $47 or Smartlead Base $39; Zapmail $39 for 10 inboxes (or Google Workspace at $7/inbox if you want to own the tenant); 4 to 5 cheap domains. Roughly $115 to $135/mo plus domains. Use free AI (your own scripts) for signal research and openers. Worth doing for free: start the 14-day trial (no card) only when you have a real list to build, pull 200 to 500 contacts for one ICP, and run them through a verifier to measure the real bounce rate. That gives you a test result, not marketing claims.
Later (own outbound at ~10K emails/mo, or selling setups to clients): Loopster becomes a serious option, since $179 flat beats Clay clearly and roughly matches Prospeo at that volume while adding signals, AI columns and phones. For a client-facing agency with separate workspaces you are at $1,299/mo, only justified with several paying retainers. Revisit in 2 to 3 months, once independent reviews and real bounce data exist. Selling it to clients: the 30% affiliate program could be a side income, but only recommend it after you have tested its data yourself.
One-line verdict: a promising Clay replacement aimed at agencies, not a cold email quality tool; useless for deliverability, possibly great for list cost at volume, unproven on data quality, and overkill for you today.

## 6. Key sources
- https://loopster.ai/ (homepage, FAQ, features, all product pages render from this SPA)
- https://loopster.ai/pricing
- https://loopster.ai/vs/clay , https://loopster.ai/vs/moltsets , https://loopster.ai/integrations , https://loopster.ai/wallet
- https://loopster.ai/fair-use , https://loopster.ai/terms , https://loopster.ai/privacy , https://loopster.ai/subprocessors
- https://docs.loopster.ai/api-reference/mcp/overview
- https://loopster.ai/blog/announcing-fluar (Fluar origin, Apr 2025)
- Launch posts: https://x.com/nikolak47/status/2115428702410682667 , https://x.com/loopsterGTM/status/2115432343972598200
- Skeptical question: https://x.com/janisoutbound/status/2115434669592518758
- Competitor pricing: https://www.clay.com/pricing , https://www.apollo.io/pricing , https://prospeo.io/pricing , https://moltsets.com/pricing , https://www.findymail.com/pricing/ , https://instantly.ai/pricing , https://www.smartlead.ai/pricing , https://zapmail.ai/pricing , https://workspace.google.com/pricing
- Google Workspace AUP: https://workspace.google.com/terms/use_policy/
