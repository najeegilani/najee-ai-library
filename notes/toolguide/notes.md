# Tool research notes. Checked on 2026-11-19
Read with Keenable fetch_page_content (live) and search_web_pages. Every line has its source URL. Anything marked NOT VERIFIED is not stated on the tool's own site.
Source list: James Hanzimanolis (@HyperSalesman) post https://x.com/HyperSalesman/status/2123225856311271733

## Floqer (https://floqer.com)
- Home: "AI agents for CRM data enrichment". Waterfall enrichment ("Best match per field, pay only for hits"), AI web research (every result carries its source), built-in verification (emails bounce-checked, numbers validated), 100+ sources, 80+ signals (funding, hiring, website visits, search intent, G2 reviews, Reddit mentions), self-healing records (job changes, dead emails). Source: https://floqer.com/
- Actions: one-click apps for reps, plays shown in context (page or Slack), or fully automated routing. Source: https://floqer.com/
- Pricing: Free "100 credits and core access", no credit card. Self-serve from $49/mo (3,630 credits) to $999/mo (74,000 credits), 10% off annual, unlimited seats, "Salesforce, HubSpot & 10+ CRM connections", "500K rows per table", "Chrome extension & interfaces", "HTTP APIs & bring-your-own-keys". Enterprise custom. Credit cost of each action is visible before running. Source: https://floqer.com/pricing
- NOT VERIFIED: CSV upload wording (not stated on home page text).

## ReactIn (https://reactin.io)
- "all-in-one LinkedIn prospecting platform". Scrape leads from post likes, competitors' audiences and 20+ signals (profile visits, post engagement, webinar sign-ups, lead-magnet downloads). Enrich with AI (company, role, contact; AI filters tag B2B, ICP match, decision maker). Run LinkedIn campaigns: connection request first, then follow-up after acceptance, branching multi-step. Auto-accept and welcome new connections. Unified inbox. Webhooks on 5 events, Zapier/Make, API. "each one auto-capped at its safe daily limit", sender rotation. Source: https://www.reactin.io/
- Pricing: Basic $29/sender/mo (first touch only: signals, enrichment, 2,000 enrichment credits, no outreach follow-up, no lead management). Growth $69/sender/mo (first touch + follow-up + lead management, sender rotation). Agency $999/mo up to 50 senders. 7-day free trial, no credit card. Source: https://www.reactin.io/pricing
- NOT VERIFIED: whether it runs as extension or in the cloud; how LinkedIn account is connected. Ban-risk claims ("zero bans") are the vendor's own claims. LinkedIn automation can break LinkedIn's terms (general knowledge, not from the site).

## Granola (https://granola.ai)
- "AI notepad for back-to-back meetings". No meeting bot, transcribes in the background. Calendar sync. Notes, action items, follow-ups. Granola Chat across meetings. MCP connector for AI apps. Source: https://www.granola.ai/
- Platforms: macOS, Windows, iOS, Android. On Windows mic and system audio permissions are granted automatically. Source: https://docs.granola.ai/help-center/getting-started/setting-up-granola-for-the-first-time
- Pricing: Basic $0 (30 days of meeting history, AI notes, chat, no pre-meeting briefs, no follow-up emails, no Zapier/HubSpot style integrations); Business $14/user/mo (unlimited history, pre-meeting briefs, follow-up emails, integrations with Attio, Notion, HubSpot, Affinity, Zapier, MCP, API); Enterprise $35/user/mo. Source: https://www.granola.ai/pricing
- Home page says: "Unlimited meeting notes for free ... Upgrade to view and work with notes older than 30 days." Source: https://www.granola.ai/
- Consent: site says "We recommend always asking for permission before transcribing others." Source: https://www.granola.ai/pricing
- NOT VERIFIED: free trial of paid plans.

## MoltSets (https://moltsets.com)
- B2B search and enrichment data. "no UI". API or MCP from Clay, Claude, Codex, n8n, CRM. Verified business emails with risk score, carrier-verified mobile numbers, email validation, personal emails, people and company search, reverse email lookup. Use cases: outreach, CRM enrichment, inbound lead enrichment, list cleaning. Source: https://moltsets.com/
- Pricing: Free $0 (1k lifetime enrichment/API calls, 100 search records total, no card). Solo $27/mo (1k enrichment records per 5 hours, 500 search records per 5h). Pro $97/mo (15k per 5h). Team $397/mo (150k per 5h). Mobile numbers 15c each; phone token add-ons $27 for 180, $97 for 646, $197 for 1,313 (paid plans only). Source: https://moltsets.com/
- Quirk: the page's limits are "per 5 hours" rate windows, not monthly totals. Say so plainly.

## Jungler (https://jungler.ai)
- "Social signals platform". Paste a profile URL, monitor in under 60 seconds, "no cookies, no browser extension, no logins". Catch prospects within 24h of engaging, enriched with email, region, company size, industry, job title, seniority. Track followers, engagement, reach on any profile. Integrations: Clay, Slack, API. Source: https://jungler.ai/
- Pricing: Starter $99/mo, Discovery $199/mo, Growth $299/mo, Enterprise custom. "Each credit gets you one enriched post, reaction or comment". 7-day free trial on the three paid plans. Source: https://jungler.ai/pricing
- NOT VERIFIED: credits per plan (not shown in the text I read).

## QuickEnrich (https://quickenrich.io)
- B2B email finder and verifier API. Claims "40% more B2B emails, contacts, and companies than the core database everyone else resells" (vendor claim), sourced from company websites, Google Maps, Common Crawl, public social profiles. Real-time verification with Bounceban. Bulk contact finder, domain and title finder, mobile dials included. "1 credit = 1 contact with email and/or phone number". Integrations: Clay, n8n, own stack. API 6,000 requests/min. Source: https://quickenrich.io/
- Pricing monthly: Starter $29 (6,000 credits/month, web app and API), Growth $99 (25,000 API credits/month, unlimited web app), GTM Unlimited $399 (unlimited API credits). Yearly billing shows $24, $83, $333 per month. Source: https://quickenrich.io/pricing
- NOT VERIFIED: free trial. The page has a "Start for Free" button but states no free credits. LinkedIn URL as an input is not mentioned.

## Up2Data (https://up2data.ai)
- "Fresh LinkedIn data, at scale". One API: profiles, companies, jobs, posts. "Scraped when you call. Billed per record returned. Credits never expire." Profile enrich (with activity, recommendations, interests), company enrich (open-job counts, posts, filtered headcount), post enrich plus list who commented, reacted, reposted; six search endpoints including Sales Nav; signals (webhook on change); single lookup or bulk batch. Docs: https://docs.up2data.ai/ . Source: https://up2data.ai/
- Credits: 1 credit per profile, company, post, job; 1 per search page (empty pages free); 1 per signal check. Source: https://up2data.ai/
- NOT VERIFIED: dollar price, tiers, free trial ("Bigger tiers, cheaper records" only). /pricing returns 404.
- Developer tool: needs API calls or a no-code tool that can make them.

## Kondo (https://trykondo.com)
- "Superhuman for DMs": inbox for LinkedIn, WhatsApp, iMessage. Labels, snippets (saved replies with placeholders), snooze and reminders, notes, keyboard shortcuts. CRM sync: HubSpot, Salesforce, Attio, Clarify, Notion, webhooks, Google Sheets. MCP. Source: https://www.trykondo.com/
- LinkedIn runs in Chrome, Edge or Brave with the Kondo extension. Kondo Desktop (macOS 13.3+) is for WhatsApp. Messages stay in your browser. Sources: https://trykondo.com/docs/install , https://trykondo.com/linkedin , https://trykondo.com/feature
- Pricing (billed annually, per user per month): Basic $28, Business $36 (CRM integrations, Sales Navigator inbox, multiple WhatsApp), Enterprise $52. 14-day money-back guarantee, "no questions asked". Source: https://www.trykondo.com/pricing and home page.
- NOT VERIFIED: monthly billing price; free trial (a refund guarantee, not a trial). Note: the MCP is listed as Business plan on a Kondo doc: https://trykondo.com/skills/kondo-linkedin.md

## Icypeas (https://icypeas.com)
- Email finder (upload names and domains), email verifier with catch-all verification for Google and Microsoft, reverse email lookup, domain scan, profile/company scrapers, API, no-code (Make, Zapier, n8n), MCP. Database "billion-plus record" refreshed monthly. Vendor claims lowest bounce rate; not verified by us. Source: https://www.icypeas.com/
- Pricing monthly (+VAT): Basic $19 (1,000 credits), Premium $39 (4,000), Advanced $89 (10,000), Hypergrowth from $178 (20,000 credits) up to $499 for 100,000 credits. 1 credit per found email, 0.1 credit per verification, 1 credit per domain scan. Credits never expire and roll over. Yearly saves 20%. "Sign Up for Free" button, but free credit amount not stated. Free public email finder and verifier tools need no login. Source: https://www.icypeas.com/pricing (read the HTML directly with curl)

## Helumi (https://helumi.app)
- A Mac drive in Finder backed by cloud storage. Files stream, nothing copied to disk, end-to-end encrypted, stored on Cloudflare R2. "needs macos 26.2". "free to download". "one plan. any size. pick the space you need. pay monthly or yearly." 3-day refund after first payment. Source: https://www.helumi.app/
- NOT VERIFIED: any price (home page text has none; /pricing is 404).

## Trellus (https://trellus.ai)
- Power and parallel dialing, live AI coaching, call review inside supported CRMs and sales platforms. Hot Numbers pickup prediction, number health and caller-ID rotation, practice bots, virtual salesfloor, MCP analytics. Source: https://www.trellus.ai/
- Pricing: Power $99.99/seat/mo (power dialing on supported platforms incl. Google Sheets and Clay, voicemail drop, 5 more phone numbers, about 1,300 US minutes per seat per week); Power + Parallel $149.99/seat/mo (up to five lines, unlimited AI practice calls, 8 more numbers, about 2,000 US minutes per seat per week); Business custom. "Trellus has no free plan or free trial." Source: https://www.trellus.ai/pricing
- NOT VERIFIED: operating system support (works through supported platforms).
