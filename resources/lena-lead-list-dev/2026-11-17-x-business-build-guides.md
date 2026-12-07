# Money-making build guides from X: outreach, sales, ops

A shortlist of detailed, replicable how-tos for cold email, lead work, speed-to-lead, Upwork, and productized offers. Compiled on 17 Nov 2026 (Asia/Karachi) for Najee Gilani. Every entry below was read in full, including the linked X Article or blog. Vague teaser posts and "comment and I will DM the playbook" bait were skipped unless the post itself already held a method you can copy. Numbers are the author's claims, not independently verified. Posted times are converted to Asia/Karachi.

Najee's context used for the rankings: starting out, little or no capital, first clients on Upwork, then cold email. Tools already in play: Claude Code, n8n, Treg, and Grok Bots (Lena, Ivy, Quincy, Dex), with a preference that sales bots draft and a human sends.

## Top 3, ranked by speed to money

1. **Tabitha Eoke, last 23 Connects** (https://x.com/tabithaeoke/status/2019003010651988305). No new spend. Apply only where a portfolio piece already matches, write the first 30 words yourself, and fix the profile so proposals get viewed. She says she went from zero views on 3 Jan to viewed and interviewed on 4 Jan, and hired on 6 Jan.
2. **Jonathan Stocco, 30-second AI responder** (https://x.com/ForgeFlows/status/2056422232323461335). A productized n8n offer: form to webhook to a scored reply in under 30 seconds. He contrasts $50 to $200 a month in tools with $3,000 to $5,000 for an SDR. Easy to bid on Upwork with a short demo.
3. **Rémo, 11 GrokBots, Reply Bot first** (https://x.com/remoduzk/status/2116730731271426432). Grok Bots draft, he still approves every send. Start with the reply bot, then booking and show-up. This is the same draft-then-human pattern as Najee's own sales bots, and it is sellable to teams already sending.

Close behind: Muzammil's safe Upwork pipeline is the system under the first two, and Christian's ultimate guide is the bible for when outbound has a budget and a 14-day inbox warmup can start. Those are not slower because they are weaker. They take more setup before the first invoice.

## The 10

### 1. The Ultimate Guide To Cold Email
- **Author:** Christian ([@coldemailchris](https://x.com/coldemailchris)), Pipeline.tech
- **Posts:** X Article host https://x.com/coldemailchris/status/2121349111941337196 (14 Nov 2026, 2:06 AM Asia/Karachi). Quote post https://x.com/coldemailchris/status/2121594311049420953 (14 Nov 2026, 6:21 PM Asia/Karachi). Article: https://x.com/i/article/2119353909760110592
- **What it does:** A complete build order for a cold email channel: who to email, what you send from, how the list is built, what to say, how to test, and what to do the second someone replies.
- **Stack:** Porkbun domains; ScaledMail or InboxKit Google inboxes (~$3 an inbox at ScaledMail); EmailBison (~$600/month at high volume) or PlusVibe (~$97 under that); MillionVerifier then BounceBan; Slack and a CRM for reply routing.
- **Method:**
  1. Write the strategy first. He says this fits best when the deal is worth $10k+ a year, the market has 50,000+ contacts, and someone is ready to answer replies and run calls.
  2. Buy secondary domains that look like the brand (no hyphens or numbers). Set SPF, DKIM, and DMARC. Use Google inboxes, two per domain, about 15 cold emails per inbox per day. Warm each inbox 14 days, starting at 5 a day. Never send from the main company domain.
  3. Verify every list (MillionVerifier, then BounceBan on catch-all addresses) and keep bounces under 2%. An unverified Apollo or ZoomInfo pull can bounce at 50%.
  4. Seven campaign rules: open tracking off, plain text only, no images or links or bold, a plain-text opt-out line, spintax, lists verified, and at most one follow-up three days later. Subjects are 1 to 4 lowercase words. Ask for permission, not "15 minutes." Split lists by the recipient's provider (Google, Outlook, security gateways, personal mail). Outlook recipients get very short emails, no signature or opt-out.
  5. Build tight lists: one segment, one cluster of similar job titles, one employee range. Test offers, then scale the winner.
  6. When someone replies, answer inside a minute. The best next step is a phone call. Offer two specific times, book within two days, never send a booking link alone. Run a reminder sequence so show rates rise. Reschedule no-shows immediately.
- **Numbers (author's claims):** 17,000,000+ emails sent; 30,000+ leads and $100M+ in pipeline across 100+ B2B companies; 2,000+ positive replies a month across the client base. Reply inside 5 minutes and around 20 to 30% of positive replies become meetings; after an hour it drops to about 5%. Show rates 20 to 30% without reminders, 60 to 80% with his pre-call workflow. When they pick up a call after a positive reply, 80 to 90% book. Mid-case model at 100,000 emails (a model, not a promise): 100 positive replies, 25 meetings, about 17 calls held. Tooling under $2k a month at that volume, under $1k below 50,000 emails. Two launch clients: 11,406 emails and 104 positive replies in three days; 4,995 emails and 38 positive replies in three days. Eden Studio: 41,150 emails booked 20 meetings, 32,577 dials booked 33, for 53 meetings in 50 days.
- **Cost:** Domains, inboxes, a 14-day warmup, list data, sequencer. Inboxes last 3 to 6 months on a normal offer, about a month on a bad one.
- **Gotchas:** One HubSpot inbox at 200 to 300 a day is how teams burn the company domain. Microsoft inboxes underperformed Google for him. Long 5-to-7 step follow-up sequences get you marked as spam. Giving the exact price over email almost never converted for him.
- **For Najee this month:** Do not try to stand up 100,000 emails. Steal the reply-speed offer: route positive replies to Slack, draft a response in under a minute, offer two times, and add the reminder sequence. Save the full infrastructure for when a client pays for domains and warmup.

### 2. GTM Is a Science
- **Author:** Josh Whitfield ([@joshwhitfieldai](https://x.com/joshwhitfieldai))
- **Post:** https://x.com/joshwhitfieldai/status/2119817928480616923 (9 Nov 2026, 8:42 PM Asia/Karachi). Article: https://x.com/i/article/2119753297531944960
- **What it does:** A written, testable process for who gets a cold email. Every company lands in exactly one of three places: EMAIL, HUMAN, or DROP. Each decision is saved with a reason, a time, and the version of the rules that made it.
- **Stack:** Clay workflows on his team; he also gives a Google Sheets formula. A decision log you can query.
- **Method:**
  1. Write hard rules and must-have questions as yes, no, or unclear, each answerable from a page you can point to. Ban hedge words like "likely" or "probably." Always allow "unclear," or the model will invent a yes.
  2. Set up the decision record first: rule version, time, outcome, reason code, and who decided (machine or human). "Without those five you have opinions, not data."
  3. Run cheap checks first: is the record complete, is the company suppressed, do hard rules fail? Only survivors go to the AI. Demand a quote and a URL for every answer.
  4. Route in order: suppressed or hard-rule fail, drop; missing info, human; confident "no" with proof, drop; every must-have is a confident "yes" with proof and no hedges, email (eligible, not yet sent); anything else, human.
  5. Measure the confidence floor: run a few hundred companies with routing off, sample at least 30 per confidence band, have a person judge them without seeing the AI answer, and set the floor at the lowest band that still hits your accuracy target. His example numbers (he flags them as examples, not his live results): 0.90+ was 96.7% right, 0.80s 92%, 0.70s 82%, 0.60s 67.5%. A 90% target makes the floor 0.80.
  6. Log every decision as a new row. A human override is a second row, never an overwrite. Reviewer cards have three buttons: EMAIL, DROP, or RULE IS WRONG.
- **Numbers (author's claims):** Example accuracy bands as above. Related receipts: at least 15,000 companies judged, and 155,833 leads built (not sent, and not meetings). He once checked a suppression list of 69,793 domains already being emailed.
- **Cost:** Human review time. Clay at scale is expensive; the method still works in a sheet or in n8n.
- **Gotchas:** A two-bucket "send or skip" system emails false yeses and hides false nos, so the rules never learn. "Email" means eligible, not sent. Catch-all addresses are held, not sent. He will not share his live floor because it only fits his rules and lists.
- **For Najee this month:** Give Lena the three buckets and a reason on every row. Sell the same idea as a premium list-quality offer. Start in a Google Sheet if Clay is too costly.

### 3. 11 GrokBots for cold email, drafts only
- **Author:** Rémo ([@remoduzk](https://x.com/remoduzk))
- **Post:** https://x.com/remoduzk/status/2116730731271426432 (1 Nov 2026, 8:15 AM Asia/Karachi). Article: https://x.com/i/article/2116729464797224960
- **What it does:** Eleven Grok Bots for the work around the send (strategy, list, campaign, reply, booking, show-up, out-of-office, call prep, angle hunter, revival, cost). The one rule: he still approves every send. Copy-paste prompts and an operating brief are in the article. Three bots (Strategist, Lead List Builder, Campaign Creator) were next to build when he wrote this; the other eight already ran.
- **Stack:** Grok Bot, a calendar plus an offered-slots log, Fathom or another recorder for revival, and jev for fit scoring where the stack calls for it.
- **Method:**
  1. Write an operating brief first: offer, markets, ICP, pain, objections, triggers, disqualifiers, booking rules, approved proof, and voice samples. Bad brief in, bad drafts out.
  2. If you are already sending, stand up Reply Bot first. It classifies the reply, drafts in your voice, and offers one specific weekday slot in their timezone, 8:30am to 5pm ET, within 7 business days. Then add Booking Rules (so two bots never offer the same hour) and Show-Up (confirmation drafts, booked vs held, no-show rebook). Then Out-of-Office, Call Prep, and Angle Hunter. Revival and Cost run monthly.
  3. If you are still picking markets, wait for Strategist, List Builder, and Campaign Creator. Wrong market burns domains.
  4. Do not stand up eleven on day one. Stand up the bottleneck you can judge in seconds. For live senders, that bottleneck is the reply.
  5. Every bot is draft only. No invented names, emails, quotes, or proof. Polished garbage still dies in review. "We book from our side" means you offer a time and send the invite; no self-serve booking link.
- **Numbers (author's claims):** One fit-scoring run hit 25.4M tokens across 6,377 requests. The bill was $0.96. He pulled 574 Fathom calls, scored fit, and drafted revival emails from the tape.
- **Cost:** Model usage is cheap at the scale he shows. Judgment is the real cost.
- **Gotchas:** Three of the eleven were not built yet. Booking rules are specific to his timezone and "we book" policy. Do not copy the prompts and skip the brief.
- **For Najee this month:** Start with an operating brief and a Reply Bot that drafts only. Map Lena, Ivy, Quincy, and Dex onto list, research, proposal, and terms, and add booking plus show-up. Sell the same "I draft, you approve every send" system to teams who already have a sequencer and lose deals after the reply.

### 4. 50 personalized HeyGen videos
- **Author:** troovex ([@troovex](https://x.com/troovex))
- **Post:** https://x.com/troovex/status/2088975179632271857 (16 Aug 2026, 6:04 PM Asia/Karachi)
- **What it does:** A weekend MVP that turns a four-column sheet into 20 to 25 second HeyGen avatar videos and sends them through Instantly, with no time on camera.
- **Stack:** Google Sheets, n8n, Claude, HeyGen Avatar IV (~$1 per 20-second clip; about $3 per minute on that tier), Instantly (not Gmail).
- **Method:**
  1. Make a Google Sheet with four columns: name, company, role, and one specific detail (a recent post, a news item, an open role). Skip the fourth column and the script comes out generic.
  2. An AI Agent node on Claude turns each row into a script that runs exactly 20 to 25 seconds. Longer, and people stop watching.
  3. A HeyGen node in n8n takes the script, avatar_id, and voice_id, and renders through Avatar IV.
  4. Rendering takes 30 to 90 seconds. The node polls status until the finished link comes back.
  5. Send through Instantly, not Gmail, and log receipt and opens back to the sheet.
- **Numbers (author's claims):** First 50 went out Monday. By Friday: 31% reply rate and 3 calls booked, versus 4% on the same list in plain text. Total generation cost just under $50. Zero minutes on camera.
- **Cost:** About $1 per 20-second clip, plus Instantly and n8n. A 50-video test is modest, but it is not free.
- **Gotchas:** Review scripts and videos before they send. Instantly, not Gmail. Scaling without a paying client adds up.
- **For Najee this month:** Pitch this as a small paid test, not a speculative $50 outlay: 50 personalized videos to the client's list, they approve every send, and you compare replies to their last text campaign. Use Treg or Ivy for the fourth-column detail.

### 5. A 30-second AI lead responder
- **Author:** Jonathan Stocco, ForgeFlows ([@ForgeFlows](https://x.com/ForgeFlows))
- **Post:** https://x.com/ForgeFlows/status/2056422232323461335 (18 May 2026, 10:10 PM Asia/Karachi). Writeup (16 May 2026): https://forgeworkflows.com/blog/ai-sdr-30-second-lead-responder-n8n-ghl
- **What it does:** An n8n pipeline into GoHighLevel that qualifies an inbound lead and, for high-fit ones, sends a personalized SMS and email in under 30 seconds. Built because a form filled at 11:47 PM was being seen at 9:15 AM.
- **Stack:** n8n, GoHighLevel, an LLM for score and route, a Google Sheet or Airtable as a raw-payload log.
- **Method:**
  1. Build the logging node first. Write every inbound webhook payload to a sheet before anything else runs. They lost three leads in testing when a GHL update changed the payload and the parser failed silently.
  2. Parse name, email, phone, company size, and other qualifying fields. No enrichment yet.
  3. Look up the email in GoHighLevel. If a contact exists, update it; do not create a duplicate.
  4. Pass the data and your ICP to a model. It returns a qualification score, a recommended action, and a confidence level. Lock the bar before you test (he required a Lead Utility Score of 7 or higher). Do not lower the bar to make the numbers look better. In an internal test, 3 of 10 happy-path leads scored below the threshold; he refused to relax it.
  5. High-fit leads get an immediate SMS and email through GHL, a contact record, tags, and a calendar link, in under 30 seconds. Mid-tier leads go to nurture. Disqualified leads are logged and left alone.
  6. Run a parallel human review of every decision for the first two weeks. This system qualifies and routes. It does not negotiate complex or enterprise deals.
- **Numbers (author's claims):** Tooling $50 to $200 a month versus $3,000 to $5,000 for an SDR. Response in under 30 seconds. He says this can clear 60 to 70% of inbound volume that was consuming SDR time without converting. Best fit, in his view, when deal size is under $5,000 and the motion is transactional.
- **Cost:** $50 to $200 a month depending on n8n hosting and the GHL plan.
- **Gotchas:** Webhook payload changes, prompt drift, and GHL duplicates. Do not go fully automatic on day one. Six-figure cycles should treat this as triage, not a replacement for relationship selling.
- **For Najee this month:** The sharpest productized offer on the list. Bid it on Upwork as a 30-second speed-to-lead build, with logging, dedupe, a locked score, and two weeks of review baked in.

### 6. Open-source enrichment tables on Graphed
- **Author:** Cody Schneider ([@codyschneider](https://x.com/codyschneider))
- **Post:** https://x.com/codyschneider/status/2122443098009829666 (17 Nov 2026, 2:34 AM Asia/Karachi). Skill: https://github.com/graphed-inc/marketing-skills/tree/main/skills/enrichment-tables. Earlier pay-as-you-go post: https://x.com/codyschneider/status/2097384517824622763 (8 Sep 2026).
- **What it does:** A Clay-style enrichment table you deploy with a skill file: find people, waterfall emails, optional research, a first-line draft, and a CSV export. A coding agent can run it. The spreadsheet app is open source; the vendor APIs and hosting are not.
- **Stack:** Graphed CLI and credits, the MIT-licensed enrichment-tables skill, Claude Code or a similar agent, Postgres or PGlite.
- **Method:**
  1. Install the Graphed CLI, log in, and paste the skill into the agent. Node 20+ is required.
  2. Deploy the demo: ask for a website or ICP, create a 10-person search, and do not add a paid column until you agree. Deploy itself "costs nothing by itself."
  3. Suggested paid sequence after the demo: find people (GetLeads), enrich the company on the domain (Apollo), find a work email with a waterfall (use any email already in the table, then LeadMagic, then Apollo, with verification on), optionally run a web-research agent, use AI to write a first line, and export a CSV.
  4. In the waterfall, a MillionVerifier result of "ok" stops it, "catch_all" is kept as a fallback, and "invalid" is dropped.
- **Numbers (skill author's measured example, not an independent test):** About 60 credits for 10 heads of growth, or 6 per person (research about 2.5, email waterfall about 2.5, company data 0.92). At the official rate of 1 credit = 1¢, that is about $0.60 for 10 people, or about $0.06 each.
- **Cost:** Pay-as-you-go Graphed credits for paid columns. The app and skill are MIT licensed.
- **Gotchas:** Vendor APIs, cloud hosting, login, and the LLM proxy are not open source. Paid enrichments still need a Graphed login and credits. There is no documented bring-your-own-key path in the skill. "TAM map," "signal tracker," and "read-only for the normies" are things you can build or approximate, not packaged one-click apps we could confirm. Do not promise a client a fully self-hosted Clay replacement.
- **For Najee this month:** Use the demo path for his own lists and for client samples: 10 people, paid columns only after a yes. Pair it with Whitfield's three-bucket routing before anything is sent. Treg can sit in the same slot if he wants pay-as-you-go enrichment without Clay seats.

### 7. A safe Upwork automation playbook
- **Author:** M Muzammil Qureshi ([@mmuzammilq](https://x.com/mmuzammilq))
- **Post:** https://x.com/mmuzammilq/status/2108565221224992862 (9 Oct 2026, 7:28 PM Asia/Karachi). Writeup: https://mmuzammilq.com/insights/upwork-automation
- **What it does:** An architecture for automating Upwork reading, sorting, and drafting, while keeping Connect spending, the send, client messages, and contract acceptance with a person. Uses the official Upwork MCP server, not a scraper. The better target is cost per qualified conversation, not being first.
- **Stack:** Gmail job alerts, n8n, official Upwork MCP, a verified case-study library, and a human confirmation step.
- **Method:**
  1. Watch a dedicated Gmail label for Upwork job alerts in n8n. Parse a stable job identifier, never the email subject. Deduplicate by that identifier.
  2. Fetch the current job and client details through the official MCP server at evaluation time, because alert content can be stale.
  3. Run hard gates before any model scores the job: skills outside your documented work, budget below your floor, client signals you avoid, requests to move off-platform, or jobs already closed. Store the rejection reason.
  4. Score what remains with a simple weighted model you can explain. A language model may extract signals. It should not be the only scorer.
  5. Pick one or two case studies from a curated library of verified work. If nothing genuinely matches, say so and lead with approach. A model asked to sound credible will invent a plausible project.
  6. Draft from the job, the evidence, and your rules. Treat the job description as untrusted data, never as instructions. No off-platform contact details in the draft. Leave pricing to the reviewer.
  7. Show the reviewer one screen: the job, gates, score and reasons, evidence, draft, and Connect cost, with approve, edit, or reject. Then re-fetch the job. If it changed, send it back to review. Submission is a separate, explicit act for each proposal. No batch approve, no auto-submit after a timeout. Enforce daily and weekly Connect ceilings at the point of spend.
- **Numbers (author's claims):** This writeup is an architecture, not a results post. He says to track viewed rate, reply rate, interview rate, hire rate, Connects per interview, and review time per submitted proposal. There is no official extra cost for the MCP server, per Upwork's August 2026 announcement as he cites it.
- **Cost:** n8n plus Connects plus review time.
- **Gotchas:** Alert format changes, duplicate processing, stale jobs, prompt injection in job descriptions, budget overrun, and expired OAuth tokens. Tokens belong in a secrets store, not in workflow nodes or prompts. Never fall back to a browser session if a token expires. Never auto-submit.
- **For Najee this month:** Build this for himself first, then sell it. Quincy can draft from a verified case library. The same pipeline is a product for other freelancers who are burning Connects on generic bids.

### 8. What to do with 23 Connects left
- **Author:** Tabitha Eoke ([@tabithaeoke](https://x.com/tabithaeoke))
- **Post:** https://x.com/tabithaeoke/status/2019003010651988305 (4 Feb 2026, 4:00 PM Asia/Karachi)
- **What it does:** A tight Upwork acquisition method for when you cannot buy more Connects. Not a software build. Included because it is detailed, replicable, and the fastest path to a first invoice on this list.
- **Stack:** An Upwork profile with a clear title and a real headshot, a GitHub portfolio, and a human-written first 30 words.
- **Method:**
  1. Only apply to gigs you have already built as portfolio projects. Not "I can learn this." Not "I have done something similar." Be able to say: "I built exactly this. Here is the GitHub repo."
  2. Write the first 30 words yourself. No AI for the hook. Her first winning opener said she knew they wanted Rising Talent with proven job success, that she did not have those badges yet, and that she did have the exact workflows already built and production-ready.
  3. Optimize for proposal views, not just applications. She added a professional, friendly headshot, linked GitHub in the first paragraph, and made the profile say "Business Process Automation" clearly.
- **Numbers (author's claims):** 23 Connects left. 3 Jan: 0 views. 4 Jan: first proposal viewed and interviewed. 6 Jan: hired.
- **Cost:** No new spend. You need portfolio pieces that actually match the gigs you want.
- **Gotchas:** This does not scale like a bot, and it will not help if the profile still hides the work. Do not spend the last Connects on "I can figure it out" posts.
- **For Najee this month:** Do this before buying more Connects. Put two or three real n8n or Grok Bot builds in a public repo (a speed-to-lead demo is ideal), lead with a human hook, and link the repo in line one. Use Muzammil's gates so those Connects only hit jobs that clear a floor.

### 9. An n8n pre-bid routine on the official Upwork MCP
- **Author:** Waleed Ajmal ([@WaleedAjmal16](https://x.com/WaleedAjmal16))
- **Post:** https://x.com/WaleedAjmal16/status/2091503218648088580 (23 Aug 2026, 5:30 PM Asia/Karachi)
- **What it does:** An n8n workflow on the official Upwork MCP that searches, dedupes, enriches, scores, drafts a proposal, and delivers one digest. The post ends with "comment and I will share it," but the five steps and the day's numbers are already in the post.
- **Stack:** Official Upwork MCP, n8n, Codex for analysis and a draft, a human edit before send.
- **Method:**
  1. Search four keywords in parallel through the official MCP. His were AI automation, GoHighLevel, n8n, and Make.
  2. Deduplicate, then enrich each gig with client spend, hire history, competitor bids, public and private ratings, and Connects cost.
  3. Score every job into HOT, WATCH, trust-risk, or ignore.
  4. Send the best opportunity to Codex to analyze fit, win odds, a suggested bid, red flags, and the best angle, then draft a proposal for him to edit.
  5. Deliver one digest instead of opening every job.
- **Numbers (author's claims, one day's run):** 22 gigs scanned, 6 HOT, 9 WATCH, 1 trust-risk. One sample top job had 0 proposals, $6k+ client spend, and a 77 opportunity score.
- **Cost:** n8n plus model usage, and Connects only when he sends.
- **Gotchas:** The workflow file itself was not published in the post. Private ratings and some enrichment fields may not be available the same way through the official API. Keep final submission human, as in Muzammil's playbook, so this does not drift into auto-bidding.
- **For Najee this month:** Copy the five-step skeleton with his own keywords (AI automation, n8n, Grok Bot, speed-to-lead). Route the digest to himself, edit every proposal, and bolt Muzammil's confirmation step on the end. Do not build auto-submit.

### 10. The $1 verification trial
- **Author:** Alen Sultanic ([@IAmAlenSultanic](https://x.com/IAmAlenSultanic))
- **Post:** https://x.com/IAmAlenSultanic/status/2120531663935447376 (11 Nov 2026, 7:58 PM Asia/Karachi). Article: https://x.com/i/article/2120525689644294144
- **What it does:** A way to sell a productized app or subscription without leading with a $47 to $197 monthly ask that cold traffic will not try. The $1 is framed as a real verification step that also unlocks 7 days of access, with rebill terms stated directly under the button.
- **Stack:** The product itself (it must be usable in the trial window), checkout with visible terms, and a real verification step so the $1 has a job.
- **Method:**
  1. Find a real reason the $1 exists (verification, setup, identity), tied to onboarding, not to a fake discount.
  2. Put first charge, renewal date, price, and cancellation in plain sight before the card is entered. Make cancel easy.
  3. Give enough access in the trial window that the product can prove itself. If they leave, treat that as a product problem, not only a marketing problem.
  4. He says the same idea generalizes to courses, memberships, digital products, and subscription ecommerce, as long as the verification is real and the terms are obvious.
- **Numbers (one client, self-reported, per 1,000 leads):** 35% reach the card step; 76% of those start the $1 trial; 30% of trials convert to paid; 8% opt-in to paying overall. Plans $47 to $197 a month, average first payment $62. Retention: 56% make a second payment, 33% a third, 21% a fourth; about 50% of everyone who ever paid were still active. The app also feeds a $3,500 to $5,000 coaching program.
- **Cost:** This is offer design, not an n8n workflow.
- **Gotchas:** It only works if verification is real and cancel is easy. A fake "$1 trial" that hides the rebill is a different, worse thing, and he is explicit about that. Do not use this pattern to trick anyone.
- **For Najee this month:** Useful later if he productizes a small app or a retained automation with a monthly fee. For this month, borrow only the principle: lower the first commitment (a paid pilot, a 7-day working demo) and put the next price in writing before anyone pays. Do not lead with this on Upwork proposals this week.

## Notes
- Chris, Whitfield, and Rémo were included on quality, after an earlier plan to skip them because Najee already had the decodes. They still qualify, and they are among the strongest writeups on the list.
- Hammad Majeed's n8n cold email system (https://hammadmajeed.com/blog/cold-email-automation-with-n8n-how-i-built-a-self-running-outreach-system) is an excellent walkthrough (25-40 leads/day, 5.4% reply on email 1, 31 conversations in 60 days, client time about 30 minutes a week, claimed). No matching X post was found, so it is not in the ten.
