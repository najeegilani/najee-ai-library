# How to build lead lists in Claude Code (for really cheap)

Short name: Michel's Cheap Claude Code Lead Lists
Author: Michel Lieben (@MichLieben), ColdIQ
Source (article post): https://x.com/MichLieben/status/2126000967573471589
Article: https://x.com/i/article/2125939273425944576
Quoted in: https://x.com/MichLieben/status/2126086182379622851 ("pov: you found out leads were this cheap the whole time")
Published: 26 Nov 2026, 17:11 UTC (26 Nov 2026, 10:11 PM Asia/Karachi)
Saved: 27 Nov 2026
Owner: Lena · Lead List Dev
Use case: When you want to build tight, cheap B2B lead lists in Claude Code with Prospeo, in six layers that each remove one kind of wrong row, then save the run as a one-prompt skill.
Images: `/home/box/ai-library/2026-11-27-michlieben-cheap-lead-lists-images/` (8 images: 01-cover.jpg plus 02.jpg–08.jpg in article order; 02 is jpg, 03 and 05–06 are png, 04 and 07–08 are jpg)

The quoting post is a 7.9-second video. It was not saved here. The full article text, every prompt, and all 8 article images are below, captured from the X article via the fxtwitter API on 27 Nov 2026. Nothing was invented.

---

![Cover: a Claude starburst icon feeding a hand-drawn funnel labeled Leads, Prospects and Customers, with a dollar sign at the bottom. Cold IQ logo.](/home/box/ai-library/2026-11-27-michlieben-cheap-lead-lists-images/01-cover.jpg)

**We went through 1M+ cold emails in Instantly: 100K blasts got 2-3% reply rates, while lists of 500 to 1,000 people with a reason to reply got 20-30%.**

So the first thing to fix in a campaign with low replies is the list.

You build it in Claude Code with Prospeo (a B2B contact database) connected, in 6 layers that each remove one kind of wrong row. You do it by hand once, save the run as a skill, and every list after that takes 1 prompt. It starts with your data API and your won and lost deals.

At ColdIQ we've run 6,000+ campaigns for 300+ B2B clients and found 2M+ emails with Prospeo. With our Claude Code skills, campaigns that took days to launch now take hours.

By the end, you'll have:

→ Lookalikes of your best customers, with customers, open deals, competitors and churn removed

→ 2+ verified contacts per account, plus mobiles for decision makers

→ A list ready for your sequencer the same day

→ A skill that builds the next one for you

**The entire thing is in the article below.**

![The system in 6 layers: one prompt in, a clean list out. Tools are Prospeo, folk and Instantly. Layers: 1 Data (old records), 2 ICP (wrong companies), 3 Accounts (customers, competitors), 4 People (1 contact per account), 5 Checks (bounces, job changers), 6 Launch (duplicates, overload). Footer: Build it by hand once. Then save the run as a skill and the next list is 1 prompt.](/home/box/ai-library/2026-11-27-michlieben-cheap-lead-lists-images/02.jpg)

---

## What is a lead list?

A lead list is a sheet where every row is 1 person you plan to email: the company, the role, a verified email, and the reason they're on it.

Claude Code builds it by searching Prospeo from your terminal through an MCP (a connector), so you describe who you want and Claude runs the searches.

```plaintext
YOU the ICP, the exclusions, the final read
CLAUDE CODE turns your words into searches
PROSPEO the companies, the people, their emails
FOLK your won and lost deals
INSTANTLY where the finished list goes
```

---

## Layer 1. Data

**Fixes:** a list built on old records.

Every prompt below searches a database, so pick the data API first and check 3 things.

- **Coverage:** how many contacts it holds. Prospeo has 300M+ verified profiles.
- **Freshness:** how often those records are refreshed. Prospeo refreshes the leads showing the strongest buying signals every week and the rest of its data about every 30 days.
- **Access:** whether Claude can call it. Prospeo has its own MCP server, so Claude searches it directly from your terminal.

Prospeo's MCP runs on your API key, which you'll find in your Prospeo dashboard. The API and the Funding, Technologies and AI Lookalikes filters start on the Starter plan. Run this in your terminal:

```plaintext
claude mcp add prospeo --env PROSPEO_API_KEY=your_api_key_here -- npx -y @prospeo/prospeo-mcp-server
```

Prospeo is also one of the 40+ data providers inside the ColdIQ MCP. Company search isn't part of that connection yet, so for the lookalikes in Layer 3 you need Prospeo's own server.

Then open Claude Code and test it before you build anything. Enrich means pulling a person's verified email and mobile, and this test skips it:

```plaintext
List the Prospeo tools you can use. Then find 5 heads of sales at software companies in the UK with 50 to 200 employees. Show me the filters you used. Don't enrich anyone yet.
```

**Check before you move on:** Claude shows you the filters it used, and the 5 people match them. Each search page of up to 25 results costs 1 credit, so tests stay cheap.

![Layer 1 Data: Pick the data before the prompt. Three checks: Coverage 300M+ verified profiles; Freshness weekly for highest-intent leads, the rest about every 30 days; Access via MCP, its own server, API key from Starter. Includes the Prospeo and folk MCP install commands.](/home/box/ai-library/2026-11-27-michlieben-cheap-lead-lists-images/03.png)

---

## Layer 2. ICP

**Fixes:** companies that don't fit.

The won and lost deals in your CRM show who buys from you. We keep ours in folk, and with folk connected to Claude Code, pulling every won and lost deal takes a single request.

Run this to add folk's official MCP, then type /mcp inside Claude Code and sign in:

```plaintext
claude mcp add --transport http folk https://mcp.folk.app/mcp
```

folk tracks deals in a pipeline you set up, usually ending in closed-won and closed-lost (deals need the Premium plan). Use your own stage names in the prompt.

```plaintext
Pull every closed-won and closed-lost deal from folk. Compare them on industry, headcount, country and the title of the person who signed. Tell me what the won deals share that the lost ones don't.
```

Next, describe your buyer the way you'd explain it to a new hire, and Claude translates it into Prospeo filters, which fall into 4 groups:

- **Company:** Industry, Headcount, Location, Keywords, Technologies
- **Timing:** Funding (in the last 90 days), Headcount Growth, Job Change
- **How they sell:** AI Attributes (offers a demo, offers a free trial), Revenue model (public pricing page)
- **Person:** Job Title, Seniority

Job Change needs Prospeo's Growth plan.

```plaintext
Our buyer: [paste your description]. Turn it into Prospeo filters. List each filter with the value you picked, then pull 50 accounts as a sample.
```

**Check before you move on:** read those 50 yourself and count how many fit. Our bar is 70% or more before we pull the full list, so tighten the filters and pull fresh samples of 50 to reach it.

![Layer 2 ICP: Let your deals write the filters. Example closed-won (Software, 50-200, UK, Head of Sales) vs closed-lost (Agencies, 10-30, mixed, Founder). A plain-English buyer description, the four Prospeo filter groups, and the 70%+ fit bar on a 50-account sample.](/home/box/ai-library/2026-11-27-michlieben-cheap-lead-lists-images/04.jpg)

---

## Layer 3. Accounts

**Fixes:** emailing your own customers and competitors.

Start from the accounts that already pay you. Pick your 5 best customers, the ones with the cleanest results, as your seeds (the examples Claude matches against), and give Claude their domains. Prospeo's AI Lookalikes filter takes up to 10 accounts in 1 search and returns companies that look like any of them.

Before you go further, build an exclusion list. Export your current customers, open deals and churned accounts from your CRM, add your competitors by hand, and save it as exclusions.csv, 1 domain per row, in the folder where you run Claude Code.

```plaintext
Here are our 5 best customers: [5 domains]. Look up their Prospeo company IDs, then use the AI Lookalikes filter with those IDs to find 200 similar companies. Then remove every domain in exclusions.csv and tell me how many you removed and why.
```

**Check before you move on:** your 5 seed customers are gone from the results, because they're in the exclusion file too.

![Layer 3 Accounts: 200 like your top 5. Five seed customers feed AI Lookalikes (up to 10 seeds in 1 search, ask for 200). An exclusions.csv lists current customers, open deals, churned accounts and competitors. Claude removes every excluded domain, including the 5 seeds.](/home/box/ai-library/2026-11-27-michlieben-cheap-lead-lists-images/05.png)

---

## Layer 4. People

**Fixes:** 1 contact per account.

Ask for at least 2 contacts per account, by title and seniority, so one silent inbox doesn't end the account. Start with **the decision maker** who signs. Add **the end user**, the person who deals with the problem every day, and **a potential champion** who would push for you inside the company.

Claude enriches each one, and the verified email and mobile come back in the same call. Pricing is 1 credit per email and 10 per mobile, with the email included in the mobile price, so asking for mobiles on decision makers only saves credits.

```plaintext
For each account, find the decision maker, the end user and a potential champion, by title and seniority. Enrich everyone with a verified email, and add a mobile for decision makers only. Before you start, check my credit balance and tell me the most this can cost.
```

**Check before you move on:** every account has at least 2 people, and none of them sits in a department you don't sell to.

![Layer 4 People: 2+ contacts per account. For one example account, a decision maker (email and mobile), an end user (email, mobile optional) and a potential champion (email, mobile optional). Steps: ask for each role by title and seniority; mobiles for decision makers in the same enrich call; check credit balance and max cost first.](/home/box/ai-library/2026-11-27-michlieben-cheap-lead-lists-images/06.png)

---

## Layer 5. Checks

**Fixes:** bounces and people who already left.

Run 3 passes on the finished list.

**Keep verified emails only.** Prospeo marks each email VERIFIED or UNAVAILABLE, and its checks also cover catch-all domains (mail servers that accept every address, so a normal check can't confirm the person). Anything without VERIFIED stays out of a live sequence. On verified-email campaigns, we aim for bounces under 2%.

**Re-check right before you send.** A list can sit for a week or two before it goes out, and people change jobs in that time. A fresh enrich returns Prospeo's latest record for each person, current job included, and it's free within 90 days of the first one.

**Read a sample yourself.** Open 20 random rows and fix the filter behind any title that looks off, then run it again.

```plaintext
Re-enrich every person on the list. Drop anyone whose email isn't VERIFIED or whose current company no longer matches the account. Then show me 20 random rows with their title, company and email status.
```

**Check before you move on:** the 20 rows you read all belong there.

![Layer 5 Checks: 3 passes before it sends. Pass 1, keep VERIFIED only (drop UNAVAILABLE; only_verified_email: true). Pass 2, still in role: re-enrich before you send, free within 90 days. Pass 3, read 20 rows and fix the filter behind a bad title. The bar: under 2% bounce rate on verified-email campaigns.](/home/box/ai-library/2026-11-27-michlieben-cheap-lead-lists-images/07.jpg)

---

## Layer 6. Launch

**Fixes:** contacting the same person twice, and rebuilding all of this next month.

3 things happen before the list goes out:

- **Dedupe** against everyone you've already contacted. Export them from your sequencer and CRM, and Claude removes them by email.
- **Cap** the contacts per company, so no account gets 5 emails in one morning.
- **Push** the list to your sequencer. With Instantly's MCP connected, Claude adds the leads to a campaign for you. You can also have Claude save the list as a CSV and upload it to Instantly yourself.

To connect Instantly, create an API v2 key in Settings > Integrations > API Keys, give it lead and campaign scopes, and run:

```plaintext
claude mcp add --transport http instantly https://mcp.instantly.ai/mcp --header "Authorization: YOUR_API_KEY"
```

After a clean run by hand, save it as a skill:

```plaintext
Save everything we just did as a skill called build-lead-list. Include the filters, the exclusion file, the checks, the cap per company and the push to Instantly. Ask me for the client and the 5 seed domains when it starts. Save it in .claude/skills/build-lead-list/SKILL.md.
```

Claude writes it to that file. From then on, typing /build-lead-list plus the client name builds the next one.

![Layer 6 Launch: Ship it, then save it. Three steps: Dedupe against everyone already contacted; Cap a max number of people per company; Push to your sequencer. A skill file preview for build-lead-list/SKILL.md, and the next-list command: /build-lead-list for this client.](/home/box/ai-library/2026-11-27-michlieben-cheap-lead-lists-images/08.jpg)

---

## 4 mistakes that break a list

**The open filter.** "Software companies in the US" returns a list nobody can read through. Add headcount, a timing filter and a title before you pull.

**The stale pull.** The list was built 3 weeks ago and nobody checked it again. People change jobs, and the email that worked at their old company now bounces.

**The single thread.** A single contact gives you 1 try at the account. Pull at least 2, so one unanswered email never closes the account.

**The unread list.** Claude builds the list for you, so it's easy to send it unread. Reading 20 rows takes 5 minutes and shows you which filter is wrong.

---

## Start with your won deals

Connect Prospeo and folk today, run Layers 1 and 2, and score the 50-account sample against the 70% bar. Build Layers 3 to 6 the next day, save the skill, and check the first campaign's bounces against our 2% target.
