# Section 6: Find Your Unique Targeting


### Spend signals

Lesson id 63ec58a809. Source: https://www.skool.com/legion/classroom/eec9a32a?md=2973c0876c0647b0adf1ea5b9d44beb4

Outcome: your working sheet shows, for 20 accounts, whether each one is growing and the four spend-signal columns, each with a source link and a date.

**When you're done:** your working sheet shows, for 20 accounts, whether each one is growing and the four spend-signal columns, each with a source link and a date.

**Do this now:** Take 20 accounts from your list, or 20 companies from your segment if you have no list yet. Add `growth`, `hiring`, `ads`, `ad_stage` and `ad_themes` to your working sheet and fill them in with the steps below, using each careers page, the [LinkedIn Ad Library](https://www.linkedin.com/ad-library/), the [Google Ads Transparency Center](https://adstransparency.google.com/) and the [Meta Ad Library](https://www.facebook.com/ads/library/). This pass costs nothing. Run each domain through the free enrichment API first to get the ad, filing and GitHub columns for free.

## Growth is my first filter

**If nothing else, go after companies that are growing.** Growth is proven only by two observations over time showing an increase, or a dated hiring or funding signal. One snapshot is a lead, not proof, so hold it before any paid step. Brand-only ads show spend but no buying intent; with no hiring and `ad_themes` at `0` they show no growth either, so that account goes on hold.

Where each growth signal comes from:

* **Hiring:** a dated open role, found with the careers dork in step 1 below. A careers page or an empty search alone proves nothing. For a burst of new jobs across many companies, run the dorks through a Google Search API on RapidAPI (priced below).
* **Headcount growth:** write the LinkedIn employee count in your sheet with today's date, and look again in a month. The free enrichment API returns the LinkedIn company page for a domain.
* **Funding:** the Find Funding enrichment reads a recent round, and the Recent News Summary shows a round announced in the last 90 days (both priced below).
* **New locations:** search `site:theircompany.com (inurl:locations OR "now open" OR "grand opening")`. It is a standard operator pattern, so test it on three companies you know and count what comes back before you rely on it, then compare dated observations before calling it growth.
* **Rising ads:** record what ran in the three ad libraries on two dates. One current ad or start date is only a lead.
* **Rising traffic:** skip it. We teach no free tool for it, so I don't track it in this course.

## What counts as a spend signal

**Anything that tells you a company is actively spending money is worth enriching:** hiring (any open role, or a burst of new positions), ads on LinkedIn, Google or Meta, expansion (new offices, locations, products), a recent funding round, a new leader in the seat, or a big partner announcement or fresh case study.

**Our published playbooks put numbers on two of these.** The hiring playbook treats a job post as committed budget and cites 2 to 3 times the reply rate of plain cold outreach. The new-hire playbook targets VP and C-suite hires inside a 90-day window and claims 3 to 4 times the meeting rate. Both are on [leadgrow.ai/playbooks](https://leadgrow.ai/playbooks), and both are our published claims, not a promise for your list.

## The steps, account by account

**Do every column for one account before you move to the next.** It takes a few minutes each.

1. **Growth first.** `growth: yes` only for two observations showing an increase or a dated hiring or funding signal, with the evidence in `growth_sign` (for example "3 dated open roles"). Unproven is `hold`, not `no`: stop before paid work and recheck it. `no` only when compared observations show no growth.
2. **Hiring.** In Google, search `site:theircompany.com inurl:careers`, then `inurl:jobs` or `inurl:hiring` if that finds nothing. Same operators as in [Turn Google into a list-building database](#/l/70d79dbb4f). Open the page, then open one role.
3. **Read the whole job post, not the title.** A role counts only when its duties touch the problem you solve. Otherwise mark it `no`.
4. **Ads.** Search the company name in all three ad libraries and open every ad you find. `ads: yes` if any library shows one.
5. **Set `ad_stage`.** `bottom_of_funnel` if any ad pushes a demo or a webinar. `problem` if the ads name a problem or offer but push no demo or webinar. `brand` if they only build awareness and name no distinct problem or offer. `none` if all three libraries are empty.
6. **Set `ad_themes`.** Count the different problems or offers, not the ads. Five ads about one problem is 1, two ads about two problems is 2, no ads or brand-only ads is `0`. Brand-only ads are not a spend signal, and the next lesson puts them on hold.
7. **Save one proof link per signal.** The careers URL in `hiring_proof_url`, the ad library link in `ad_proof_url`, today's date in `checked_on`. A signal is a fact with a date and a source, or I don't use it: if a link is missing or does not open, do not count that signal, and leave growth on `hold` unless other evidence proves it. Signals go stale, so if `checked_on` is more than a few weeks old by the time you write, check the page again.

## Template

Copy

```
company: {company}
domain: {domain}
growth: yes | hold | no
growth_sign: {dated hiring or funding | two dated observations showing an increase | unproven lead, with source}
hiring: yes | no
hiring_role: {the role, and the duty that touches your offer}
ads: yes | no
ad_stage: bottom_of_funnel | problem | brand | none
ad_themes: {0, 1, 2 ...}
hiring_proof_url: {careers page or job post}
ad_proof_url: {ad library link}
checked_on: {date}
```

## Weak vs good

**Weak row.** `Acme | hiring: yes | ads: yes`. No role, no links, no date, so I can't trust it or write a first line from it.

**Good row.** `Acme | growth: yes | growth_sign: {3 dated open roles, with link} | hiring: yes | hiring_role: {role whose duties name your problem} | ads: yes | ad_stage: bottom_of_funnel | ad_themes: 2 | hiring_proof_url: {link} | ad_proof_url: {link} | checked_on: {date}`. I can open both proofs and write one line about it.

## A signal is not a reason to write

**A job post tells you a role is open, not that the company is buying,** so turn it into a question, not a claim: "Saw the open RevOps role. Is the bigger job right now cleaning the handoff from sales to ops, or finding the hire?" (a teaching example from the hiring-signal playbook). That playbook sits on a real hiring-led campaign: 1,162 emails sent, 17 replies (1.46% of sends) and 1 marked interested (0.09%), with the meeting count not recorded in our source data. That's the size of a normal hiring campaign, not a promised result.

**Our own campaigns show the same thing twice.** In the blog-signal campaigns, two sends split on "posted a blog last month" or not landed at about the same positive rate (0.27% against 0.30%), so the filter alone did nothing; tie their behavior to your offer in the line. And a funded-companies list with no content angle got almost nothing for that client, because the signal didn't connect, which is why you read the duties in step 2. More in Value-aligned targeting and Turn a hiring post into a verified lead.

## How I run the hiring signal live

**At scale I run the hiring signal as a daily chain.** Copy it by hand at a smaller size.

1. Search job boards for the roles that touch the offer, then filter by title.
2. Check each job is new, so I don't pay twice for the same post.
3. Pull the full job description and read it, not the title.
4. Drop staffing and recruiting firms before any money is spent. They post roles for other companies, so it is not their growth.
5. Qualify the description against the offer: the thing the role is hired to do, one quote from the post as evidence, and the tools it names. No quote, no signal.
6. Remember the verdict. I reuse a qualified company for 30 days, a disqualified one for 90 days and a company with no contact found for 14 days before checking again.

By hand, steps 2 and 4 still apply: skip staffing firms, and do not re-check an account you checked this month.

## Paying for signals, cheapest first

**Pay only after the free pass shows which signals your segment cares about.** Go cheapest first: your own sheet and the free checks above, then a free public source, then a paid enrichment or scraper. Each paid option bills per row or per result, so check your plan's rate before you run it on 20 rows, let alone 2,000.

* **Hiring activity and open roles**: How we pull it: Find Hiring enrichment, or a Google Search API on RapidAPI that runs the dork queries and returns result URLs for companies that are hiring; Cost in our setup: $2.50 per 100 rows
* **Funding rounds and investors**: How we pull it: Find Funding enrichment; Cost in our setup: $2.00 per 100 rows
* **Growth signals (blog, pricing page, demo button, free trial)**: How we pull it: Find Growth Signals; Cost in our setup: $2.50 per 100 rows
* **Last 90 days of news**: How we pull it: Recent News Summary; Cost in our setup: $0.50 per 100 rows
* **Press releases and partnerships**: How we pull it: Find Press Releases; Cost in our setup: $2.50 per 100 rows
* **New companies that are hiring**: How we pull it: LinkedIn Jobs scraper on Apify; Cost in our setup: about $0.001 per result (100 results is about $0.10)
* **New companies running LinkedIn ads**: How we pull it: LinkedIn Ad Library scraper on Apify, or the same Google Search API on RapidAPI billed per request at your plan's rate; Cost in our setup: Apify credits

**Buy only the signals your offer uses.** Funding data on a list of family-owned plants is wasted money. Before you buy any tool, check the Legion member discounts.

## Post it

Share your first three rows in the [Legion community](https://www.skool.com/legion). Remove company names first.

Copy

```
Lesson: Spend signals
My market:
Accounts checked: __ of 20
Growth proven (two observations or dated hiring or funding): __ of 20
Growth unproven, held: __ of 20
Hiring with a duty that fits my offer: __
Running ads: __ (bottom_of_funnel: __)
The one that surprised me:
```

## Agent prompt

Paste this into Claude Code with your sheet. It only fills what it can show a link for.

Copy

```
Open my working sheet. For each of the first 20 rows, check growth first. Write
growth: yes only for two dated observations showing an increase or a dated hiring
or funding signal. Put the dated evidence and source in growth_sign. A single
headcount snapshot, careers search, location or current ad is only a lead:
write growth: hold and the lead in growth_sign. Write growth: no only when
compared observations show no growth. For hold or no, leave the other columns
blank and recheck held rows later. For yes, find the company's careers
page and any open role whose duties touch {the problem my offer solves}. Then
check the LinkedIn Ad Library, Google Ads Transparency Center and Meta Ad Library
for the company name. Fill hiring, hiring_role, ads, ad_stage (bottom_of_funnel
for demo or webinar ads, problem for ads that name a problem or offer with no
demo, brand for awareness-only ads, none), ad_themes (count of different
problems the ads cover, 0 for brand-only), hiring_proof_url, ad_proof_url and
checked_on. Open each proof link before you write a yes. If you can't open a
page, write "unreadable", never guess. Show me the rows you are least sure of.
```

Next: [Growing or not growing](#/l/a7a9b25161).

## Related

* [Growing or not growing](#/l/a7a9b25161)
* [Find your segments module](https://www.skool.com/legion/classroom/eec9a32a)
* [Turn Google into a list-building database](#/l/70d79dbb4f)
* [Advanced: maximise data](#/l/476dfad12e)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Growing or not growing

Lesson id a7a9b25161. Source: https://www.skool.com/legion/classroom/eec9a32a?md=db0194585ce54a3ebdc1b8a773a45a42

Outcome: your 20 companies are split into two groups: growing, which you send to, and not growing or unknown, which you hold and check again next month.

**When you're done:** your 20 companies are split into two groups: growing, which you send to, and not growing or unknown, which you hold and check again next month.

**Do this now:** open your working sheet from [Spend signals](#/l/63ec58a809). Add a `send` column. Write `yes` for every company with proof it's growing, and `hold` for everything else.

## What counts as growing

**Growing versus not growing matters most, if you can find it.** A growing company has budget and new problems. A company that isn't growing is cutting, not buying, so you don't need a ranking on top of that. Growing means you have proof:

* a dated open role whose duties touch the problem you solve, or
* a dated funding round, or
* two observations over time that show an increase: headcount, locations or ads.

**One snapshot is a lead, not proof.** A single current ad, one headcount number or a careers page with nothing dated goes to `hold`. Brand-only ads don't count either: an ad that names no problem or offer shows a marketing budget, not that they're growing or buying what you sell.

## The steps

1. **Open the proof link on every row,** `hiring_proof_url` and `ad_proof_url`. If a link is missing, dead or doesn't show the signal, that signal is `no`.
2. **Check the job matches your offer.** A role that doesn't touch your problem isn't a growth signal for you.
3. **Write `send: yes`** for every company with proof from the list above, and **`send: hold`** for everything else, with a recheck date next month.
4. **Write one first line for the growing group.** Open on the signal you saw: the role, the funding, the new location. If you can't prove something, ask it as a question.
5. **Read the first five by hand** and check the proof link still works. You approve the first send, not the sheet.

## Template

Copy

```
send: yes | hold
growth proof: {what you saw, where, date}
hiring_proof_url: {link or none}
ad_proof_url: {link or none}
first line: {one line that names the signal, as a question where unsure}
recheck: {date, for hold}
```

## Example rows

Illustrative, made up:

* Alpha Example Co: 4 dated open sales roles. Send.
* Beta Example Co: headcount 42 last month, 51 today. Send.
* Gamma Example Co: one LinkedIn ad running today, nothing else. Hold.
* Delta Example Co: 1 brand-only ad, no hiring. Hold.

## Weak vs good

**Weak.** "They're hiring, so they're growing," from a job title, with no date and no link, and the same email to everyone.

**Good.** A dated role whose duties touch your offer, with the link opened, and a first line that asks about the situation: "Saw the open RevOps role. Is the bigger job right now cleaning the handoff from sales to ops, or finding the hire?"

## Judge it on replies, not opens

**Small groups swing hard.** In event campaigns, most "winners" rested on a handful of positive replies. A quiet first send of 20 is normal: send, check the signal read true, then do your next 20.

## Post it

Share this in the [Legion community](https://www.skool.com/legion). Copy, fill in, post:

Copy

```
Lesson: Growing or not growing
My market:
Out of 20: growing __  hold __
The signal I'll open my first line on:
```

## Agent prompt

Copy

```
Open my working sheet. For each row, open hiring_proof_url and ad_proof_url first, and
treat a signal as no when its link is missing, dead or does not show it. Treat hiring
as no when the role's duties do not touch {my offer}. Set send to yes only when there
is a dated open role that fits, a dated funding round, or two dated observations
showing an increase in headcount, locations or ads. Brand-only ads do not count.
Everything else is hold, with a recheck date next month. Write one first line for the
growing rows that names the signal and asks a question where a fact is unproven.
Don't invent anything the proof link doesn't show.
```

Next: [Find competitor customers and candidates](#/l/b4785a0226).

## Related

* [Spend signals](#/l/63ec58a809)
* [Turn your segments into offers](#/l/75b287e8fd)
* [Find your segments module](https://www.skool.com/legion/classroom/eec9a32a)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Tell us your business, your offer and who you're sending to. Name this lesson, link it, and paste the part you're stuck on.

### Find competitor customers and candidates

Lesson id b4785a0226. Source: https://www.skool.com/legion/classroom/eec9a32a?md=1a402b97b2244912a9f6b8033768006b

Outcome: you have a sheet of confirmed competitor customers and candidates, each with a source link, date, exact observation, evidence level and status.

**When you're done:** you have a sheet of confirmed competitor customers and candidates, each with a source link, date, exact observation, evidence level and status.

**Do this now:** Pick one competing tool. Search current job posts, public stack pages, case studies and integration directories for accounts associated with it. For each account, record the URL, date, exact observation, evidence level and status: confirmed customer or candidate. Reject accounts where the evidence is too thin.

**Only a current source that directly establishes use makes a confirmed customer.** A job post or other indirect signal makes a candidate, so confirm before you state use as fact. Do not attack a competitor or imply a customer relationship you cannot verify.

## Three places to look

1. **Who follows the competitor.** The people following a competitor's company page are often its customers, or shopping for one.
2. **Who engages with the competitor's posts,** and with posts by the people who post about them.
3. **Job posts that name the competitor's tool.** A company hiring someone to run that tool uses it, or is about to, and is usually growing too.

Write to them about the problem you solve. Never name the competitor in the email.

## Note the evidence level

* **Current job post requires the tool.** Status: candidate. Safe conclusion: the role needs familiarity with it. Next check: ask whether it is in use now.
* **Integration directory or public stack page that only mentions the tool.** Status: candidate. Safe conclusion: the account has mentioned it. Next check: confirm the relevant team uses it.
* **Review or complaint.** Status: candidate unless a current source directly confirms this company's use. Safe conclusion: someone reported friction. Next check: how recent it is and whether your offer fixes it.
* **Current case study or company statement directly showing use.** Status: confirmed customer. Save the source and date. Next check: verify the relevant team still uses it before outreach.

**Keep direct users of the competitor apart from users of a tool you integrate with.** The first group is a switch, the second an add-on.

## Then build a battle card

Paste this into your research agent with your product facts and source links:

Copy

```
Create a battle card for [competitor] versus [our company].
Summarize each product, buyer, and pricing model with sources and dates.
List verified gaps and complaints, separating facts from hypotheses.
Map each complaint to a capability we can actually demonstrate.
Name one buyer situation where switching is worthwhile and one where it is not.
Propose a one-sentence line in the sand and a low-friction next step.
Do not invent product features, customer outcomes, or competitor weaknesses.
Return open questions for human review before any outreach.
```

**The line in the sand is one sentence** that matters to the buyer, exposes a verified difference and shows your strength and fit. It is a point of view about the work, not a list of features. Check the card by hand before any outreach.

## Why only you are emailing this list

**The confirmed customers and candidates for one competitor are not on any database.** Keep their statuses separate in the sheet and in your outreach. The copy angles for this list are in the [copy module](https://www.skool.com/legion/classroom/39acafba); keep replies tied to the source segment and let the next test come from real replies.

Next: [Segments from situations](#/l/9d6540dd95).

## Related

* Watch: [How to EXTRACT Customers From Your Competitors](https://www.youtube.com/watch?v=j8_hPSklXYQ), on my channel.
* Competitor customer capture playbook
* Deep dive 07: proven GTM playbooks
* [Find your segments module](https://www.skool.com/legion/classroom/eec9a32a)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Tell us your business, your offer and who you're sending to. Name this lesson, link it, and paste the part you are stuck on.

### ⭐ Segments from situations

Lesson id 9d6540dd95. Source: https://www.skool.com/legion/classroom/eec9a32a?md=886bb8f3ddb2408eade97c7a0c5d9624

Outcome: you have one segment written with the situation under it, clear enough that a stranger could look at any company and say yes, no or unknown.

**When you're done:** you have one segment written with the situation under it, clear enough that a stranger could look at any company and say yes, no or unknown.

**Do this now:** pick one group of companies from your research. Write one sentence: "They're in this situation right now: \_\_\_." Then fill in the template below.

## Segments come from situations

**A segment** is one group of companies with the same buyer, the same problem and the same words for it. **A situation** goes under it: what just happened, or what's true right now, that makes the problem real. For private-label manufacturers, "a new local buyer just opened in their territory" is a situation. It's also how you wrap the offer: you don't pitch your service, you pitch the way out of their situation.

**A situation is more than a data point.** "Hiring a service manager" is a data point; the situation is what it means for their day. This example is invented to show the shape:

* **Just a label:** "New service manager started."
* **A situation:** "A new service manager just inherited stock counts she didn't build, and the first stockout on her watch will look like her fault."

If you can't write the second kind of sentence, the data point is trivia.

**Every segment starts with growing companies.** Prove growth with a dated hiring or funding signal, or two observations over time that show an increase, as in [Growing or not growing](#/l/a7a9b25161). A current ad, an exhibitor listing or one headcount number only tells you where to look, so leave those on hold until you have proof.

## The steps

1. **Name the group and the situation.** One sentence: what's true for them right now that makes your offer matter?
2. **Name the growth sign** they must show, and where you read it.
3. **Find what the situation leaves in public:** a listing, a job post, a role that exists or is missing on the team, a certification, an award, an event list. Being on the list can be the qualification. Write down where you see it and the exact fact you read there.
4. **Write the yes, no or unknown test** so a stranger gets the same answer.
5. **Pick who owns the problem,** the person who feels it, not just any executive, and write your question to them. A question, not a claim.
6. **Add the limits:** where, what size, and how recent the situation has to be.
7. **Check it on three real companies.** Open each one's public footprint and apply your test.

## A real one

From one of our campaigns to equipment makers (anonymized):

* **The group:** equipment makers whose buyers are local, physical businesses you can see on Google Maps.
* **Growing:** a dated open sales role on the maker's site. (Added here. It wasn't in the original campaign.)
* **The situation:** new local businesses keep opening in their territory, and nobody on their side calls them the month they open.
* **Where you see it:** one buyer category's trade-show exhibitor list.
* **What you read there:** who they sell to, and how: own reps, distributors or self-serve.
* **Yes, no or unknown:** yes if growing, on the list, sells to local owners and no distributor already reaches most of them. Sells to OEMs, procurement or chain HQs: no.
* **Who owns the problem:** the person who owns new accounts.
* **The question:** "Who on your team calls a new location the month it opens?"
* **Limits:** US companies, one buyer category, this year's list.

**The offer wrapped around that situation:** a map of every local buyer in their territory, then a monthly feed of new openings, so their reps call them first.

**We built that list from** trade-show exhibitor lists, a trade-association event list and an industry directory. This is Tested Drop 002, read later than the snapshot in Offers that worked: we emailed 2,585 manufacturers and counted 14 interested, about 1 per 185 contacted (read 2026-10-21 while the campaign was still running). It ran as one campaign, so I can't say which part carried it.

## Where I look

**Directories first.** Industry directories, exhibitor lists, registries, careers pages, public award records: places the big databases don't have. A Canadian aerospace directory from my own research listed 2,750 companies. Directories often carry other signals too, like certifications or equipment, so check what else they tell you.

**Reverse engineer from job titles.** When a market is hard to find, look for a job title only that market has. I want PCB manufacturers, so I look up PCB engineers and see where they work. Same for law firms through lawyers, and accounting firms through accountants. Start with people, go to the companies, then come back for the decision makers.

**It finds problem-aware segments too.** If you sell AI to customer service teams, search people's profiles for "AI CSAT". Companies that track it care about the problem, and there's little noise.

**Google Maps for anything with a physical location,** not just local shops. Logistics, manufacturing, home services and commercial services all operate out of a place. Maps also gives you reviews and categories, and it's a good way to expand a list once you've used up the directories.

**DiscoLike for lookalikes.** When no public directory exists for a nuanced market, DiscoLike finds lookalikes of companies you already like. It indexes the whole web, so it also finds businesses that aren't on LinkedIn. That's how I split the two: AI Ark for what's on LinkedIn, DiscoLike for the rest of the internet. It's in the [Go to Market Orchestrator plugin](https://github.com/JoinLegion/gtm-orchestrator) as the `discolike` skill.

Heads up, the orchestrator drops this week. Until then do this step by hand.

## Template

Copy

```
The group: {buyer, problem, their words}
Growing: {the growth sign and where you read it}
The situation: {what's true for them right now}
Where I see it: {public place}
What I read there: {the exact fact}
Yes, no or unknown: {yes if growing AND ...; no if ...; unknown stays out}
Who owns the problem: {role}
My question: {a question}
Limits: {where, size, how recent}
How I'd wrap my offer around it: {one line}
```

## Weak vs good

**Weak.** "Growing companies, found on LinkedIn, that seem like a fit." A stranger can't repeat it, and every sender can say it.

**Good.** The equipment makers above. A stranger can open the dated role and the exhibitor list, read who they sell to and reach the same answer.

## Narrower, not vaguer

**When a segment finds too many companies,** tighten where you look, not the adjectives. For an aerospace campaign, searching profiles for "CFD engineer" returned 72,000 people and a lot of noise, teachers included. Searching it as a job title with the location narrowed returned 763.

**Every keyword is a trade-off.** Check a sample of 100 companies as you go. Say a keyword adds only 500 companies but drops the share of good companies from 70% to 60%: that's borderline not worth it, because you're trading market coverage for a lot more filtering work later.

**You can run two sets of filters.** Tier 1 is strict, for extreme accuracy on the companies you pull. Tier 2 is looser, built to pull as many companies as humanly possible. If a segment finds only ten companies, widen the limits or accept a small, high-quality list.

## Unknown stays out

**If a stranger can't reach yes from the public footprint, the company stays out.** When the data is missing, look once more, and if it's still unknown, leave it out. Anything you couldn't check becomes a question in your email, never a claim.

**Use only sources you can check and are allowed to use:** the company's own site, public directories and registries, job posts, news. If the only way to know a company fits is to ask them, you can describe the segment but not find it, so tighten it until a public source answers.

## Post it

Share your segment in the [Legion community](https://www.skool.com/legion) and ask: "Could you find fifty of these from public sources alone?" Remove client and prospect names first.

Copy

```
Lesson: Segments from situations
The group:
The situation:
Where I see it, and what I read:
Yes, no or unknown:
Checked on 3 companies: yes __ no __ unknown __
```

## Agent prompt

Copy

```
Here is my segment: {paste it}. Take these three companies: {three domains}.
For each, read only its public footprint (site, directory, listing, job posts) and
apply my yes, no or unknown test. Check the growth sign first, and return yes, no or
unknown with the exact page and quote that decided it. Then tell me which part of my
test was too vague to apply, and suggest a tighter version. Don't guess; unknown is a
valid answer.
```

Next: [Turn your segments into offers](#/l/75b287e8fd).

## Related

* [Spend signals](#/l/63ec58a809)
* [Growing or not growing](#/l/a7a9b25161)
* Research a market: signal to situation
* [Find your segments module](https://www.skool.com/legion/classroom/eec9a32a)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Tell us your business, your offer and who you're sending to. Name this lesson, link it, and paste the part you're stuck on.