# Section 15: Advanced


## Group: Pick your track and source


### Maximise data: see where your list loses usable contacts

Lesson id 476dfad12e. Source: https://www.skool.com/legion/classroom/dc433b6d?md=a9424299723348adafa3f0b89b5776d1

Outcome: you'll see why company count, found email count and usable contact count are different, and you'll have counted your own list stage by stage.

**When you're done:** you'll see why company count, found email count and usable contact count are different, and you'll have counted your own list stage by stage.

**Do this now:** Download the coverage kit and open `examples/coverage-sheet-example.csv` from the unzipped folder. Read the eight accounts, including the two B1 person rows, then mark where each account stopped. You don't need the column names yet; [the coverage sheet](#/l/ec3dbe7e58) teaches them. For now, just follow each row up the wall.

## The list that looked full

We built a list for a professional services campaign. Roughly 8,000 firms.

Roughly 6,300 of them had at least one contact our system called sendable.

That looked great until we ran the quality check.

The check blocked the upload. A big chunk of those "contacts" were generic inboxes like `info@` with no name and no job title. Verified, sure, but not a decision maker.

**A company isn't a contact, a found email isn't a verified email, and a verified email to the wrong person isn't a usable contact.**

So I count every stage on its own. At each stage, a rule you wrote decides what moves on and what gets held. If forks are new to you, read [forks in the road](#/l/e97cc7df69) first.

![The data waterfall: each stage loses rows and costs money](img/41d1ef3d/c474eeece3e64d719e2a1abf6694bcf3.webp)

The data waterfall: each stage loses rows and costs money

## The five stages

I count the same five stages on every list. Each stage is a yes or no per account.

* **1. Company**: The question: Does it fit and is it growing, with a reason you can point to?; Where you teach it: [Qualify the next source](#/l/06312fa9f6)
* **2. Domain**: The question: Do you have its confirmed website?; Where you teach it: [Local businesses](#/l/14db7c5ab1) or [Companies anywhere](#/l/af5c87fb9e)
* **3. Person**: The question: Is there a current person in a target title?; Where you teach it: the same two lessons and [fix low coverage](#/l/db26f95eb6)
* **4. Email**: The question: Did a finder return an address for that person?; Where you teach it: [the email waterfall](#/l/5d7c9f74b8)
* **5. Allowed**: The question: Is the address verified and does it pass your rules?; Where you teach it: [stop rules in the email waterfall](#/l/5d7c9f74b8)

Do this: for each account, write down the first stage with a "no". That is where it stopped.

## Growth is the first filter

If you do nothing else, go after growing companies. Stage 1 asks about growth before anything else, and the proof goes into the `fit_reason`. Two dated observations showing an increase or dated hiring or funding proves it; a single count, ad or location search is a lead to check and stays on hold.

I check these, free first:

* **Hiring:** a dated open role on a careers page that touches your offer. [Spend signals](#/l/63ec58a809) has the Google search for it.
* **Ads:** the LinkedIn, Google and Meta ad libraries. Same lesson.
* **Funding and new locations:** a paid funding or growth-signal lookup in your enrichment tool. Check your plan's rate, and run it only on accounts that passed the free checks.
* **Headcount:** the employee count on the company's LinkedIn page. Write down the number and the date, so the next pull shows whether it moved.

I don't use rising traffic as a filter because there is no free way to see it. Do this: run this filter on your list, then open [Qualify the next source](#/l/06312fa9f6), which runs it before it samples.

## Run the free checks first

Run everything free before any paid step. Before you pay to find people, open each domain and drop the ones that do not load a readable homepage. On a 1,000-site open-data list we ran on 2026-10-17, only 62% of sites served a readable homepage. That is 38% of the list you never pay to find people for.

Do this: after you confirm domains, check every homepage loads. Hold the ones that do not, and only then send the rest to people and email finding.

## Mark the example sheet

Do these in order. It takes about ten minutes.

1. Unzip the coverage kit. Open `examples/coverage-sheet-example.csv` in Google Sheets or Excel. Open `examples/attempt-log-example.csv` beside it.
2. Make a note with eight lines, A1 to H1. Write the five stage names beside each.
3. For each account, read `domain`, `person`, `email`, `email_verdict` and `qa_status` in the sheet. These are the kit's example rows, made up on `.example` domains.
4. Write the first stage with a "no" or a blank. That is where the account stopped.
5. For the two B1 rows, mark each person on their own. One account can have a person who topped out and another who didn't.
6. Open the attempt log. Find the last step logged for each account and check it agrees with your mark.
7. Compare with the answer key below.

## Answer key for the eight example accounts

Everything here is read from the kit's two example files.

* **A1**: Where it stopped: Topped out; What the sheet shows: Owner found, email found, verified `valid`. Allowed named email. Spend $0.031
* **B1, Operations Director**: Where it stopped: Topped out; What the sheet shows: Email came from our own records (hit under 3 months old), then verified `valid`. Allowed. Spend $0.021
* **B1, Facilities Manager**: Where it stopped: Stage 4, email; What the sheet shows: Own-records check was a miss and no email was found. Held, next action "try next finder". Spend 0 on this row
* **C1**: Where it stopped: Stage 5, allowed; What the sheet shows: Email found but the verifier said `catch_all` and BounceBan said `unknown`, so it is not sendable. Dropped from sending. Spend $0.041
* **D1**: Where it stopped: Stage 4, email; What the sheet shows: General Manager found. The email finder was skipped: no LinkedIn URL. Held. Spend $0.02
* **E1**: Where it stopped: Stage 3, person; What the sheet shows: No person. A published `info@` inbox is `valid`, but it is a role inbox and this campaign needs a named buyer. Held. Spend $0.002
* **F1**: Where it stopped: Stage 3, person; What the sheet shows: The people search found no current person. Held. Spend $0.02
* **G1**: Where it stopped: Stage 4, email, but reachable; What the sheet shows: Local business. Owner found on the About page, no email. The business line matches the website, so a business-phone route is allowed. Spend $0.01
* **H1**: Where it stopped: Stage 2, domain; What the sheet shows: No website found, so no domain. Held for manual domain review. Spend $0.01

Add the spend column and you get $0.155 for all eight accounts. These are example rates, not ours. The kit README shows how that becomes cost per contact, and [read coverage numbers](#/l/1cb2052dfe) teaches it.

## Count the stages

Here is the same example counted my way, one stage at a time. These are the kit's example rows, not a member result.

Stage, then Accounts that passed

* **1. Company with a `fit_reason`**: 8 of 8
* **2. Domain filled in**: 7 of 8 (H1 has none)
* **3. A person on the row**: 5 of 8 (A1, B1, C1, D1, G1)
* **4. An email found for a person**: 3 of 8 (A1, B1, C1)
* **5. Allowed named email**: 2 of 8 (A1, B1), which is 25%

One more number: 3 of 8 accounts have any allowed route, because G1 has a checked business phone. Count accounts, never routes.

Do this: now count your own list with the seven lines below. The professional services list stopped at 6,300 "sendable" contacts, and the stages after that are what the quality check caught.

## Weak vs good counting

**Weak:**

Copy

```
8,000 companies. 6,300 contacts. About 79% coverage.
```

*One number that mixes generic inboxes, found emails and verified ones.*

**Good:**

Copy

```
Companies kept with a fit_reason: __
With a confirmed domain: __
With a current named person: __
With an email found: __
With an allowed named email: __   (this over line 1 is coverage)
With any allowed route: __
Total spend, misses included: $__
```

*Seven lines, each a count of distinct accounts, so the drop-off shows where to fix first.*

## Post it

Mark your own list the same way and share it. Copy, fill in, post:

Copy

```
Lesson: Maximise data
My market:
Accounts counted:
Stopped at domain: __  person: __  email: __  allowed: __  topped out: __
The stage I'll fix first:
```

## Before you move on

* **Marked all eight:** every example account has a stopping stage and you checked it against the attempt log.
* **Counted stages apart:** you can say what a company, a found email and an allowed contact each mean.
* **Counted accounts:** your own numbers count distinct accounts, not rows or routes.
* **Kept the misses:** the spend on accounts that went nowhere is still on the sheet.

## Agent prompt

Paste this into Claude Code with your list file, after you have marked the eight example accounts yourself.

Copy

```
Count my list stage by stage. Read my list file. Change nothing in it and run
no paid step.
1. For each account, answer the five stages as yes or no, in order:
   1 Company: does it fit and is it growing, with a reason I can point to in
     its fit_reason? Two dated observations showing an increase, or dated
     hiring or funding, proves growth. A single count, ad or location search
     is a lead to check and stays on hold.
   2 Domain: do I have its confirmed website?
   3 Person: is there a current person in a target title? A role inbox like
     info@ is not a person when the campaign needs a named buyer.
   4 Email: did a finder return an address for that person?
   5 Allowed: is the address verified and does it pass my rules?
   Write the first stage with a "no" or a blank. That is where it stopped.
   Mark each person on an account on their own.
2. List the accounts whose confirmed domain does not load a readable
   homepage. Those are held and never go to people or email finding.
3. Give me the seven lines, each a count of distinct accounts, never rows or
   routes:
   Companies kept with a fit_reason
   With a confirmed domain
   With a current named person
   With an email found
   With an allowed named email (this over line 1 is coverage)
   With any allowed route
   Total spend, misses included
   Keep the spend on accounts that went nowhere.
4. Tell me the stage where the most accounts stopped, so I know where to fix
   first. Leave any missing value blank. Do not guess it.
Use no em dashes.
```

## Related

* [Continue: Local businesses or companies anywhere?](#/l/656c4ccff5)
* [Advanced module](https://www.skool.com/legion/classroom/dc433b6d)
* [Read coverage numbers](#/l/1cb2052dfe): the four numbers in full
* [How everything connects](#/l/3ea1130bc7): the course map, for looking things up

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Local businesses or companies anywhere?

Lesson id 656c4ccff5. Source: https://www.skool.com/legion/classroom/dc433b6d?md=b2b59278f92341caa7aa32bed25b0531

Outcome: you'll know whether your buyers are local businesses or a job title at companies anywhere, and which lesson to do at step 5.

**When you're done:** you'll know whether your buyers are local businesses or a job title at companies anywhere, and which lesson to do at step 5.

**Do this now:** Use the two-row table below to pick the kind of buyer you have. Write down why, then open [Pick your source](#/l/2f2fca5880).

![Decision between local businesses (physical buyers, start with Google Maps) and companies anywhere (a role at a company anywhere, start with AI Ark or DiscoLike)](img/53b65d05/c3f9f8cbac1e4632b88e2f47e92ca44e.webp)

Decision between local businesses (physical buyers, start with Google Maps) and companies anywhere (a role at a company anywhere, start with AI Ark or DiscoLike)

## Which buyer you have

* **Work out of a physical place: shops, clinics, contractors, plants, depots**: Lesson at step 5: Local businesses; Start with: Google Maps
* **Are a role at a company anywhere in the country**: Lesson at step 5: Companies anywhere; Start with: AI Ark or DiscoLike

"Local" doesn't mean small: logistics, manufacturing, home services and commercial services all run out of a physical place.

## The path

Steps 1 to 4 are the same for everyone. At step 5 you do only the lesson for your kind of buyer.

* **3**: Lesson: [Pick your source](#/l/2f2fca5880); What you walk away with: Your source order, decided before you spend
* **4**: Lesson: [Qualify the next source](#/l/06312fa9f6); What you walk away with: An expand-or-stop decision from a sample
* **5**: Lesson: [Local businesses](#/l/14db7c5ab1) or [Companies anywhere](#/l/af5c87fb9e); What you walk away with: Qualified companies with people and routes
* **6**: Lesson: [Save everything: build your own database](#/l/c624d55548); What you walk away with: A place that remembers every result you pay for
* **7-8**: Lesson: [The email waterfall](#/l/5d7c9f74b8); What you walk away with: The skill finds and verifies emails in our order, under your spend cap
* **9**: Lesson: [The coverage sheet](#/l/ec3dbe7e58); What you walk away with: Your agent fills it, you check it
* **10**: Lesson: [Read coverage numbers](#/l/1cb2052dfe); What you walk away with: Your funnel and your cost per usable contact
* **11**: Lesson: [Fix low coverage](#/l/db26f95eb6); What you walk away with: What to do when accounts have no allowed email route

If you haven't built your first list yet, start with [Build your list](https://www.skool.com/legion/classroom/d7d98a18) (module 5).

**Post it:** share this in the [Legion community](https://www.skool.com/legion) so other members can weigh in. Copy, fill in, post:

Copy

```
Lesson: Local businesses or companies anywhere?
My market:
My buyers: local businesses / companies anywhere
Why:
Biggest gap in my list right now:
```

Watch: ["6x More Leads in the Next 10mins"](https://www.youtube.com/watch?v=wKolbh7wztY), on my channel: turning names into contacts with waterfall enrichment.

## Agent prompt

Paste this into Claude Code with a few of your best customers or your list.

Copy

```
Help me pick my track for the Advanced module. Change nothing.
1. Ask me what my buyers are, and look at the customers or list I give you.
   If they work out of a physical place (shops, clinics, contractors, plants,
   depots), the track is Local businesses and I start with Google Maps. If
   they are a role at a company anywhere in the country, the track is
   Companies anywhere and I start with AI Ark or DiscoLike. Local doesn't
   mean small: logistics, manufacturing, home services and commercial
   services all run out of a physical place.
2. Tell me the track and why, in one line, for me to write down.
3. Tell me steps 1 to 4 are the same for everyone, and at step 5 I do only
   the lesson for my kind of buyer. If I haven't built my first list yet,
   tell me to start with Build your list (module 5) first.
4. Fill my Post it with my market, my buyers, why, and the biggest gap in my
   list right now, for me to post.
Use no em dashes.
```

Next: [Pick your source](#/l/2f2fca5880)

## Related

* [Continue: Pick your source](#/l/2f2fca5880)
* [Build your list: dorking and directories](https://www.skool.com/legion/classroom/d7d98a18) (module 5)
* [Build your offer: segment your market first](https://www.skool.com/legion/classroom/9061eeff) (module 2)
* [Tool stack and inboxes](https://www.skool.com/legion/classroom/0df0d814) (module 1)
* [How everything connects](#/l/3ea1130bc7): the course map, for looking things up

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on. Then the answer helps everyone.

### Pick the right source for your list and check duplicates

Lesson id 2f2fca5880. Source: https://www.skool.com/legion/classroom/dc433b6d?md=d6c911004bf843dbae8bf16acbfeb6e6

Outcome: you'll have a source order for your market, cheapest first, written down before you spend a cent.

**When you're done:** you'll have a source order for your market, cheapest first, written down before you spend a cent.

**Do this now:** Write your three best customers' domains on a sheet. Next to them, write the five words they use on their own homepage to describe what they do. Those words are your first filters.

## Picture it

Each source is a fishing net cast in a different spot. Directories fish one pond. AI Ark fishes LinkedIn. Google Maps fishes the street. DiscoLike fishes the open web. Cast the cheapest net first, then the next, and throw back whatever you already caught.

## How I decide

* **Directories**: I use it when: An association, registry or marketplace already lists the market; It gives me: Company data plus signals like SOC 2, equipment or headcount; Watch out for: Needs a website or LinkedIn to go further
* **AI Ark**: I use it when: The buyer lives on LinkedIn; It gives me: Companies by keyword, size and location, plus the people at them; Watch out for: It only knows what LinkedIn knows
* **DiscoLike**: I use it when: No public directory exists, or LinkedIn is tapped out; It gives me: Lookalikes and businesses that aren't on LinkedIn at all, searched by what their website says; Watch out for: Seed-only lookalikes drift (see [the sample check](#/l/06312fa9f6))
* **Google Maps**: I use it when: The business runs out of a physical location, or I need reviews, category or a geography; It gives me: Name, website, phone, address, rating; Watch out for: Companies only. No people

![Which source to start with](img/53b65d05/84323c93cb004749b6e89ed4fdc0d823.webp)

Which source to start with

Before you buy any tool here, check the Legion member discounts first.

**Free option:** start from 22 million companies you can download for free (the People Data Labs free company dataset), filter to your market, and pay only for the people. It is company data, so check its licence terms before you load anything person-level next to it. Download it from [People Data Labs](https://docs.peopledatalabs.com/docs/free-company-dataset). The other free sources are in [Free data sources](#/l/13ef68bf47) in the Legion Toolkit.

## Stack them in this order

Cheapest source first. Every data step is a waterfall: free and public sources go first, and each paid source only fills what the one before it missed.

1. **Start from companies you love.** Pull keywords from their websites and LinkedIn. Keywords beat industries. I use industries mostly to exclude. [Research your market](https://www.skool.com/legion/classroom/be222f99) shows the order I do it in.
2. **Check for one directory first.** If your segment lives on one association, registry or marketplace, a scraper for that named source comes before any paid vendor. Free open places data does the same job for local businesses. Google dorking (search operators that narrow Google to one kind of page) is also free: [Dorking and booleans](#/l/70d79dbb4f) (module 5, Build your list).
3. **Pull your first paid vendor.** Usually AI Ark for a role-based market, Google Maps for a location-based one. Check your plan's rate and pick the cheaper fit.
4. **Exclude what you already have before the next pull.** For companies anywhere, exclude known main domains in the next vendor. For local businesses, keep one account per Maps place ID with or without a website. Chain locations sharing a domain stay separate. Keep same-name rows in one city separate until the address or phone confirms the same location.
5. **Expand with DiscoLike.** Counting results is free on its basic filters, so check the size first.

Do this: write your order on your sheet with a free or paid label next to each source.

## Agent prompt

Paste this into Claude Code with your three best customers' domains.

Copy

```
Help me write my source order for this market, cheapest first, before I
spend anything. Run no paid pull.
1. For each of my three best customers' domains, read the homepage and give
   me the five words it uses to describe what they do. Those are my first
   filters. Keywords beat industries; use industries mostly to exclude.
2. Ask me whether my segment lives on one association, registry or
   marketplace. If it does, a scraper for that named source comes before
   any paid vendor. Free open places data does the same job for local
   businesses, and Google dorking is free too. Name the free options, and
   the People Data Labs free company dataset, which is company data: tell me
   to check its licence terms before I load anything person-level next to
   it.
3. Pick my first paid vendor: usually AI Ark for a role-based market, Google
   Maps for a location-based one. Tell me to check my plan's rate and pick
   the cheaper fit, and to check the Legion member discounts before I buy
   any tool.
4. Before each next pull, exclude what I already have. Companies anywhere:
   exclude known main domains in the next vendor. Local businesses: keep one
   account per Maps place ID with or without a website, keep chain locations
   sharing a domain separate, and keep same-name rows in one city separate
   until the address or phone confirms the same location.
5. Last, expand with DiscoLike. Counting results is free on its basic
   filters, so check the size first. Seed-only lookalikes drift.
6. Write my order as a list with a free or paid label next to each source.
   Every paid source only fills what the one before it missed.
Use no em dashes.
```

Next: [Qualify the next source](#/l/06312fa9f6)

## Related

* [Continue: Qualify the next source](#/l/06312fa9f6)
* [Maximize Google data](#/l/f403bc6a06): Maps, Search and the owner flow in module 5
* [Advanced module](https://www.skool.com/legion/classroom/dc433b6d)
* [How everything connects](#/l/3ea1130bc7): the course map, for looking things up

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you are stuck on.

### Qualify the next source

Lesson id 06312fa9f6. Source: https://www.skool.com/legion/classroom/dc433b6d?md=5a69e839fe9b457190d353497eca32a8

Outcome: you will have a sample-based decision to expand the pool or stop, written down with the numbers behind it.

**When you're done:** you will have a sample-based decision to expand the pool or stop, written down with the numbers behind it.

**Do this now:** Take 100 companies from your next source. Hold the ones whose growth is unproven, then mark the growth-qualified survivors good or bad before you expand the pull.

## The fork: add the next source or stop?

Run three checks in order ([forks in the road](#/l/e97cc7df69) explains forks). Each one only runs if the one before it passes, and each is cheaper than the next.

![Qualify the next source: growth filter, up to 100-company sample, audit up to 50 rows, then expand or stop](img/53b65d05/63eefec5f7594baa80b343e16c4f89b2.webp)

Qualify the next source: growth filter, up to 100-company sample, audit up to 50 rows, then expand or stop

## Check 0: the growth filter

Run this before you sample. Growth means two observations over time showing an increase, or a dated hiring or funding signal. A single current snapshot is only a lead.

Look for proof per company, free first:

1. **Hiring.** In Google, search `site:theircompany.com inurl:careers`. A dated open role counts when its duties touch your offer; the search result alone does not ([spend signals](#/l/63ec58a809) has the full steps).
2. **Ads.** Search the name in the LinkedIn Ad Library, the Google Ads Transparency Center and the Meta Ad Library. Compare dated observations before calling ad spend growth.
3. **Headcount.** Read the employee count on the company's LinkedIn page. Write down the number and the date, so your next pull shows whether it grew.
4. **New locations.** In Google, search `site:theircompany.com "new location" OR "now open"`. Treat one result as a lead until you have dated evidence of change. Same operators as in [Turn Google into a list-building database](#/l/70d79dbb4f).
5. **Funding and growth pages.** Check the company's news page for a dated funding announcement first. On held rows worth a paid check, run a funding or growth-signal lookup in your enrichment tool at your plan's rate. A dated funding result can establish growth even when the careers search found nothing.

Keep a company only if it has growth proof with a link and date, or two dated observations. Hold unproven rows rather than calling them `no`. If none qualify, stop here. If fewer than 100 survive, sample all of them (that count is your N below) and widen one signal, not all of them at once. Skip rising traffic, there is no free way to check it.

## Check 1: the 100-company sample

Take 100 from the companies that passed Check 0 (or all of them if fewer than 100 passed) and mark each good or bad. Call the number you mark N. Example: a new keyword adds 500 companies but drops your good share from 70% to 60%. That is borderline not worth it.

Do it in this order:

1. **Pull N at random** (100, or every survivor if fewer) from the growth-filtered pool, not the first N rows. The first rows are often the best ones.
2. **Write your one-line rule** for good. Mine is a sentence on the company's own site that proves it fits.
3. **Open each site and mark good or bad.** Write the proof sentence for each good one, or the reason for each bad one.
4. **Compute your good share:** good divided by N. If 36 of 40 survivors fit, N is 40 and the share is 90%, not 36%.
5. **Compare it with your current source.** In the example above, the 500 new companies at 60% good give about 300 good ones, and you sort 200 bad ones to get them.
6. **Decide:** expand, change one filter and resample, or stop.

## Check 2: the qualification pass, up to 50 rows

Before paying to find owners on a Maps pull, run an AI qualification prompt on the smaller of 50 rows or the available growth-qualified pool. Run free checks first (a staffing flag, the country, the domain), then a free homepage scrape, and the paid people search last. Finding owners and emails is billed per contact at your plan's rate, so on a 10,000-business scrape it adds up fast. Qualifying first saves most of it.

To run it:

1. **Write the prompt.** It reads the business or its site and returns `keep`, `drop` or `review`, plus the sentence or fact that proves it. Copy this and fill it in:

Copy

```
I'm building a list of: <who a good company is, in plain English>
Keep it if: <one inclusion rule, with the proof sentence to look for>
Drop it if: <one exclusion rule>
Review it if: <what you can't tell from the site>
Return: keep / drop / review, plus the sentence or fact that proves it.
```

1. **Run it on min(50, available growth-qualified pool) rows.** If 40 survive, audit all 40. Inspect every decision yourself.
2. **Label each one:** true keep, true drop, false keep, false drop, or uncertain. Sample the model's keeps, its drops and its uncertains separately.
3. **Change one rule at a time.** Many false drops: loosen one inclusion or exclusion. Many false keeps: add one specific exclusion. Then retest.
4. **Stop fixing** when two rounds in a row need no corrections, then run it on the rest.

Keep `review` in the prompt for rows it can't call. In our 1,000-site test of a classifier, anything under 0.7 confidence went to a hold queue (8% of rows) instead of getting a guess, and the 92% above it was 98.0% accurate. Fifty is the maximum starting audit size, not a promise about accuracy. Before the prompt feeds a people search, check it is 95% accurate on a sample ([build your non-local track](#/l/af5c87fb9e) has that gate).

## Weak vs good

**Weak:**

Copy

```
New source looks big. Pull all 10,000 and enrich.
```

*No sample, no proof sentence, and the full enrichment bill lands before you know the fit.*

**Good:**

Copy

```
Growth filter: {n} of 100 have dated hiring or funding proof, or two dated observations showing an increase.
Sample of those: {n} good out of {N} = {share}%.  Current source: {share}% good.
Pass on min(50, pool) rows: {n} false keeps, all one kind of business.
Added one exclusion, re-ran: 0 corrections in 2 rounds.
Decision: expand, qualify before any people search.
```

*A pattern with {placeholders}, not a member result. The point is the shape: a growth share, a good share, a fix, a decision.*

## The scar

We ran a lookalike for a medical device maker off seed domains alone. It came back full of clinics, which are its customers, not other manufacturers. Do this: describe what the company *is* in plain English, add homepage phrases, and sample 50 before scaling.

## Post it

Share this in the [Legion community](https://www.skool.com/legion) so other members can weigh in. Copy, fill in, post:

Copy

```
Lesson: Qualify the next source
My market:
Source order: 1) 2) 3)
Growth proof I filtered on, and how many of the 100 had it: __
Sample: __ good out of N = __ (share = good / N): __%
My current source's good share: __%
Keywords I'm filtering on:
Pass on min(50, pool) rows: false keeps __  false drops __
Decision: expand / change one filter / stop
```

## Before you expand

* **Filtered for growth:** every company in the sample has dated hiring or funding proof, or two dated observations showing an increase.
* **Sampled:** you marked N random companies (100, or every survivor if fewer), not the first N rows, and the share is good divided by N.
* **Wrote the proof:** every good row has a sentence from the company's own site.
* **Audited up to 50:** you labelled false keeps and false drops on min(50, pool) rows yourself.
* **Compared shares:** the new source's good share is next to your current one.
* **Wrote the decision:** expand, change one filter, or stop, with the numbers.

Watch: ["Building Perfect Lead Lists With Claude Code (Step by Step)"](https://www.youtube.com/watch?v=ESIxitOLYoQ), on my channel, using AI Ark and DiscoLike.

Do this next: step 5. [Local businesses](#/l/14db7c5ab1) for buyers at a physical place, or [Companies anywhere](#/l/af5c87fb9e) for job titles at companies anywhere. Do only one.

## Related

* [Back to Maximise data](#/l/476dfad12e)
* [Pick your source](#/l/2f2fca5880): the order the sources go in
* [Spend signals](#/l/63ec58a809): what to enrich once you have the pool
* [Build your list: dorking and directories](https://www.skool.com/legion/classroom/d7d98a18) (module 5)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Local businesses: from a map pin to an owner and a route

Lesson id 14db7c5ab1. Source: https://www.skool.com/legion/classroom/dc433b6d?md=2d9fa0e82bdf4c508deedd5086cb2a11

Outcome: each local business has a matched website or a recorded miss, and an owner or a checked route.

**When you're done:** each local business has a matched website or a recorded miss, and an owner or a checked route.

**Do this now:** pick one category and one city. Pull 50 businesses, then run the website finder on 10 of them by hand.

## What counts as local

Local means a physical place: home services, clinics, shops, logistics, manufacturing and commercial services. One Maps place ID is one local account, even when branches share a website. The listing has no person on it.

**Free option:** pull local businesses from free open places data before you pay for a map scrape. It is Overture's open places data (BrightQuery is one source), not Google Maps data. The query to run is in [Free data sources](#/l/13ef68bf47) in the Legion Toolkit.

## Step 1: qualify before you pay

A map search for "commercial plumber" returns thousands of rows, and most won't fit. Qualify 50 rows with an AI prompt. Fix the prompt until two rounds in a row need no corrections, then run it on the rest. Record a `fit_reason` for each kept location; hold blank rows before enrichment. ([Qualify the next source](#/l/06312fa9f6) has the cost math.)

## Step 2: find the website

Run the two-search website finder from [Find any company's website with two searches](#/l/60f4a1f5c7) (module 5, Build your list). Use its rules and its stop point as they are written there. Two things are specific to a local pull:

* A matching city alone doesn't prove the domain is your listing's. If a same-name business could be in that city, check the street address or phone on the candidate's site against Maps or the BBB page. No match? Hold the row for review.
* Keep chain locations that share a domain as separate accounts. Keep same-name rows in one city separate until the address or phone confirms the same location.

We ran it on 15 local businesses.

Test, then Result

* **Businesses tested**: 15
* **Website found**: 12 of 15
* **Had a BBB page**: 3 of 15

The finder is a coverage problem, not an accuracy problem: the rows it misses need a fallback, not a better guess.

**What to do with the misses:**

* Keep them on the sheet as `no website found`, so you can come back and fix them later.
* If the Maps listing has a checked phone and your policy allows calls, that business line is a route on its own, even without a website or owner, once the company and location match is confirmed.
* Try a trade directory or licensing list that carries the address.
* Before the owner search, have a human check any match the finder marked medium or low confidence.

## Step 3: owner and route

Check the site's About or Team page for the owner first. Our owner search (BBB, web search, public filings) is a paid step, so check your plan's rate. Confirm the owner serves the listed location before you move them on.

A checked business phone can be allowed without a named person or matched website when calling is allowed, once it matches the listed company and location. A verified role inbox needs the same match even when the domain is known. The business line is never the owner's direct line.

No emails yet: step 6 saves your results, and step 7 is the email waterfall.

**Post it:** share this in the [Legion community](https://www.skool.com/legion) so other members can weigh in. Copy, fill in, post:

Copy

```
Lesson: Local businesses
Category and city:
Websites found: __ out of 10
Owners found: __ out of 10
Where it broke:
```

Watch: ["How I Build Local Lead Lists: Prospecting Walkthrough"](https://www.youtube.com/watch?v=u0vUH3BFyj4), on my channel.

Watch: ["Using Google Boolean Search For Free B2B Leads (4 Ways)"](https://www.youtube.com/watch?v=1LoLysfmnR4), on my channel.

## Agent prompt

Paste this into Claude Code with your pull of 50 local businesses from one category and one city.

Copy

```
Take my local business pull from map pin to an owner or a checked route.
One Maps place ID is one local account, even when branches share a website.
Run no paid step until I say yes, and find no emails yet.
1. Qualify the 50 rows with a fit prompt. Show me the results, take my
   corrections and fix the prompt. Run it on the rest only after two rounds
   in a row need no corrections. Record a fit_reason for each kept location
   and hold blank rows before enrichment.
2. Find each website with the two-search website finder from Find any
   company's website with two searches, using its rules and its stop point
   as written there. A matching city alone doesn't prove the domain is the
   listing's: if a same-name business could be in that city, check the
   street address or phone on the candidate's site against Maps or the BBB
   page. No match: hold the row for review. Keep chain locations that share
   a domain as separate accounts. Keep same-name rows in one city separate
   until the address or phone confirms the same location.
3. Misses: keep them on the sheet as "no website found". If the Maps listing
   has a checked phone and my policy allows calls, that business line is a
   route on its own once the company and location match is confirmed. Try a
   trade directory or licensing list that carries the address. List every
   match the finder marked medium or low confidence for me to check before
   the owner search.
4. Owner: check the site's About or Team page first. The owner search (BBB,
   web search, public filings) is a paid step: tell me to check my plan's
   rate, and wait for my yes. Confirm the owner serves the listed location
   before you move them on.
5. A checked business phone can be allowed without a named person or
   matched website when calling is allowed, once it matches the listed
   company and location. A verified role inbox needs the same match even
   when the domain is known. The business line is never the owner's direct
   line.
6. Tell me websites found and owners found out of 10, and where it broke.
Use no em dashes.
```

Next: [Save everything: build your own database](#/l/c624d55548)

## Related

* [Qualify the next source](#/l/06312fa9f6)
* [Maximize Google data](#/l/f403bc6a06): the Maps and Search tools behind this lesson
* [Companies anywhere](#/l/af5c87fb9e): for buyers who are a job title at companies anywhere
* [Build your list: dorking and directories](https://www.skool.com/legion/classroom/d7d98a18) (module 5)
* [Advanced module](https://www.skool.com/legion/classroom/dc433b6d)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on. Then the answer helps everyone.

### Companies anywhere: find the right person

Lesson id af5c87fb9e. Source: https://www.skool.com/legion/classroom/dc433b6d?md=2c0866760b1944d5899831ba26794519

Outcome: you have qualified companies, and a current person at each one or a written reason why not.

**When you're done:** you have qualified companies, and a current person at each one or a written reason why not.

**Do this now:** write your rule for a usable contact in one line. Mine for a decision-maker campaign: "qualified company + a current person in a target title + a verified work email + not on my do-not-contact list." Then run the three steps below on five companies.

This lesson is for buyers who are a job title at a company, wherever the company is: a head of operations, a founder, a VP of sales. If your buyers work out of a physical place, like a clinic or a contractor, use [Local businesses](#/l/14db7c5ab1) instead.

## What happened on a real list

On a professional services campaign we had about 8,000 firms, and about 6,300 had a contact our system called sendable. The quality check blocked the upload. Many of those were `info@` inboxes with no name and no job title.

![The real funnel: 8,000 firms, 6,300 with a sendable contact, blocked at the quality check, then 5,400 sent, 90 replies, 20 interested](img/53b65d05/a6b0556d23a04251b43ad4ec361edf00.webp)

The real funnel: 8,000 firms, 6,300 with a sendable contact, blocked at the quality check, then 5,400 sent, 90 replies, 20 interested

So we split the sheet: named people in one lane, `info@` inboxes in another. We never reported those 6,300 as named buyers. The same campaigns later sent about 5,400 emails and got about 90 replies, a 1.7% reply rate.

## The steps

**1. Qualify the company first.** Start from your best customers' domains, lookalikes or a keyword search. Have your AI read each website and return keep, drop or review, with the sentence that proves it. Only open the gate to paid people searches once your qualifying prompt is right on 95% of a checked sample. [Qualify the next source](#/l/06312fa9f6) shows how to check it.

**2. Let the plugin find the people.** The [Go to Market Orchestrator plugin](#/l/7eb0d53b19) in your toolkit has a people-find skill that does this for you. It checks your own contacts first, then QuickEnrich, then AI Ark, and keeps going until a company has up to 5 people in your target titles. It asks for your yes before every paid search.

Heads up, the orchestrator drops this week. Until then do this step by hand.

**Who counts as "the right person".** I contact by job title most of the time. When what someone owns matters more than their title, I go by persona instead: the keywords on their profile, like the person who owns compliance or runs procurement. AI Ark searches profile keywords and gives you a profile summary, so you can do this without another tool. Put people in two tiers:

* **Tier 1:** the people who own the outcome you sell.
* **Tier 2:** the VP, director or chief of that area. A company with one or fewer tier 1 people gets its tier 2.

Aim for about 5 people per team. Every business has at least one person worth contacting if you qualified the list well. If you can't find them, [fix low coverage](#/l/db26f95eb6) shows how to reverse engineer the market's own titles from 5 good contacts.

**3. Read what it hands back.** It writes three files:

* `people.csv`: the people it kept.
* `people_gaps.csv`: companies with too few people, or none in your titles, and the searches it hasn't tried yet.
* `people_excluded.csv`: the people it dropped, and why.

The gaps file is your to-do list for [fix low coverage](#/l/db26f95eb6). Check that the people it kept still work there before you export.

Before you buy any tool here, check the Legion member discounts. QuickEnrich is 30% off for members with code LEGION.

No email verification here: [save everything](#/l/c624d55548) keeps the results, then [the email waterfall](#/l/5d7c9f74b8) finds and checks the addresses.

**A verified email to the wrong person is still a bad contact.Post it:** share this in the [Legion community](https://www.skool.com/legion) so other members can weigh in. Copy, fill in, post:

Copy

```
Lesson: Companies anywhere
My market:
Companies qualified:
With a current named person:
In the gaps file:
```

Watch: ["Don't Build a Lead Gen Agency, Do This Instead (Data Broker Course)"](https://www.youtube.com/watch?v=yJ_KOwrRh_4), on my channel. Qualifying companies starts at 6:05, finding owners at 8:12.

Next: [Save everything: build your own database](#/l/c624d55548)

## Related

* [Qualify the next source](#/l/06312fa9f6)
* [Pick your source](#/l/2f2fca5880)
* [Local businesses](#/l/14db7c5ab1): for buyers at a physical place
* [Advanced module](https://www.skool.com/legion/classroom/dc433b6d)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you are stuck on.

## Group: Find the email waterfall and stop rules


### Save everything: build your own database

Lesson id c624d55548. Source: https://www.skool.com/legion/classroom/dc433b6d?md=46eeca52fa2740ac97f1a2a0f4b0e708

Outcome: you have your own table that saves every enrichment result, so a saved address that verifies as valid skips repeat finder calls.

**When you're done:** you have your own table that saves every enrichment result, so a saved address that verifies as valid skips repeat finder calls.

**Do this now:** create a table with one row per person and these columns: `account_id`, `person_id`, `email`, `domain`, `full_name`, `title`, `verdict` (unresolved, valid, catch\_all, invalid), `found_by`, `cost_usd` and `checked_at` (a date). Paste in the results from the list you just built, with today's date.

![Save everything: check your table first, a young hit only gets verified, a miss goes down the waterfall and is written back](img/cbe06c89/19829d26c60e4eaaacaf4f79a6d86ec2.webp)

Save everything: check your table first, a young hit only gets verified, a miss goes down the waterfall and is written back

## The rule your table runs

A hit has a nonblank saved email, a `valid` verdict and a `checked_at` under 3 months ago. A blank, unresolved, invalid or older row is a miss. Math below is illustrative, built from example rates (a find at $0.10 a contact, a verifier check at $0.001), not our rates and not a member result. Swap in yours. The repeat campaign runs six weeks later, inside the 3-month reuse window.

What, then Cost

* **Enrich 5,000 contacts at $0.10 each**: about $500
* **Six weeks later, a second campaign into the same market: 5,000 contacts, with nothing saved**: another $500
* **Same second campaign, with your database, if all 5,000 have recent saved valid emails: every hit skips the finders and only needs a verifier check at $0.001**: about $5
* **Same second campaign, if only 2,000 of the 5,000 have recent saved valid emails: 2,000 verifier checks ($2), and 3,000 misses enriched at $0.10 ($300)**: about $302
* **A hosted database**: check the host's plan rate

Your saving is the hits times the price of a find. Run a repeat after three months and the first list has aged out, so you pay again. Do this: schedule repeat campaigns inside the 3-month window.

## How it fits

The [email waterfall](#/l/5d7c9f74b8) starts at step 0: check this table. A hit skips the finders but still goes through the verifier. A missing or unresolved address, a saved invalid address, or one that verifies as invalid is a miss and goes down the waterfall. Hold catch-alls under the [stop rules in the same lesson](#/l/5d7c9f74b8). Whatever the waterfall finds is written back here with the verdict, the cost and the date.

Key the table on `account_id` plus `person_id`, the same pair used in the [coverage sheet](#/l/ec3dbe7e58) and attempt log. A `person_id` needs to be stable within its account; assign a local one when the source has no durable ID. Keep the same pair through every later attempt. For a person whose email is still unresolved, keep their row under that pair with a blank `email` and `verdict` marked `unresolved`. Two unresolved people at one domain still have separate rows, even if another account reuses the same `person_id`. An account with no identified person has no person row yet. Use `email` and `domain` as lookup columns, not the key. Match repeats to the existing pair before adding a row, update `checked_at` whenever you verify again, and never overwrite a `valid` with an older result.

## The hosted version, and where it stands

The hosted version is Supabase on Railway: a Postgres database deployed into your own Railway account, so the data stays yours.

* **Status: one-click is pending.** When it lands in your toolkit invite, deploy it and move the table you build today into it. Until then, keep the table in a sheet or a CSV. It does the same job on lists of a few thousand rows.

## Seed it with free data

Two free datasets can seed the company side of your tables. Neither is on Skool yet, so there are no links here.

* **The People Data Labs free company dataset:** 22 million or more companies you can download for free. Filter to your market and pay only for the people. It is company data, so check its licence terms first.
* **Overture's open places data (BrightQuery is one source):** open records for local businesses and places. It is not Google Maps data. It is the free option for [local businesses](#/l/14db7c5ab1).

## Keep your own campaign data

This table is your own campaign data: every result you paid for, saved so you never pay twice. Keep it for your campaigns. This is not legal advice. Check your local law before you store more than that.

Do this next: open [the email waterfall](#/l/5d7c9f74b8) and run step 0 against your new table.

## Related

* [The email waterfall](#/l/5d7c9f74b8): step 0 reads this table
* [The coverage sheet](#/l/ec3dbe7e58): the sheet that logs each attempt and its cost
* [Advanced module](https://www.skool.com/legion/classroom/dc433b6d)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on. Then the answer helps everyone.

### The email waterfall: install the skill and let it run

Lesson id 5d7c9f74b8. Source: https://www.skool.com/legion/classroom/dc433b6d?md=0fe5d84234474608b4af3d6124b543e3

Outcome: the waterfall skill runs on your list in our order, with your spend cap set, and you know how to read what it hands back.

**When you're done:** the waterfall skill runs on your list in our order, with your spend cap set, and you know how to read what it hands back.

**Do this now:** download the [coverage kit](https://assets.skool.com/f/5bb076b6d6254fb2a3f0e4347bbe47a8/d0495fd4b159409a96450a53245336db09d36ce507dc4c079ff91288dabb2a96), install its waterfall skill in Claude Code, and run it on 20 people.

**This isn't advanced,** and you don't need to run it by hand. It's a fixed order with fixed stop rules, which is exactly the kind of work to give an agent. Here's what it does, so you can check it.

## Three words first

* **Finder:** a tool that looks up someone's work email
* **Verifier:** a tool that checks whether that address will accept mail
* **Catch-all:** a mail server that accepts every address, so a normal verifier can't tell a real inbox from a fake one

## The order we run

![The email waterfall: own records, QuickEnrich, AI Ark, then Exa and DiscoLike on the misses, a verifier after every find](img/cbe06c89/860f979e625a4a8e9fbc55b9cc3fb2bd.webp)

The email waterfall: own records, QuickEnrich, AI Ark, then Exa and DiscoLike on the misses, a verifier after every find

**A waterfall goes to the cheapest provider first,** the one with the most successful finds per dollar, and only sends the misses down to the next one. You never pay twice for a person you already found.

* 0. Check what you already have: [Your own database](#/l/c624d55548). Free
* 1. First finder: QuickEnrich, our primary enrichment tool (30% off for members, code LEGION)
* 2. Second finder: AI Ark
* 3. Gap-fill, misses only: Exa people-find (Agent, medium effort, 10 domains a run, people only), with [the guess step](#/l/5d7c9f74b8) on the people it names, then DiscoLike Contacts (2 per company) only on the companies still without a usable contact
* After every find: A verifier (we use MillionVerifier)
* Catch-alls only: BounceBan

Before you buy any of these, check the Legion member discounts.

**Finding owners at Shopify stores?** Run QuickEnrich's company search (dataset-search) before the named-person finders: one call with just the domain returns people at the store. **Local businesses** start from public records by address instead. The full order for both, with the guess step, the mail-host gate and the right-person check, is in [The owner and decision-maker waterfall](#/l/85ff08f181). Untapped inboxes reply at a 4x rate, and those owners are the ones the databases miss.

## Install the skill

1. Download and unzip the [coverage kit](https://assets.skool.com/f/5bb076b6d6254fb2a3f0e4347bbe47a8/d0495fd4b159409a96450a53245336db09d36ce507dc4c079ff91288dabb2a96).
2. Copy its `skills/coverage-waterfall` folder into `~/.claude/skills/` (or `.claude/skills/` inside one project).
3. Restart Claude Code, put your accounts CSV in the project and say: "run the coverage waterfall on accounts.csv".

It asks for your tools, your rates, your spend cap and your do-not-contact file before it runs anything. It never sends or uploads.

## The rules it follows

* **Own records first.** A saved address under 3 months old that verified valid skips the finders. It still gets verified.
* **Verify every find.** A finder's own "valid" doesn't count.
* **Valid means stop.** No more finder credits on that person.
* **Catch-alls go to BounceBan only.** At this stage I believe catch-alls are always worth validating. They're a real slice of most lists, and a normal verifier can't tell you which ones are safe. Deliverable means send it. Anything else is dropped. Send catch-alls in their own campaign ([catch-alls and gateways](#/l/a21c220fbb)).
* **Invalid, throwaway or wrong domain means next finder.**
* **Out of credits means skip.** It logs the finder as skipped and moves on.
* **Spend cap before every paid call.** Our default is $60 per campaign.
* **Every call gets logged with its cost,** misses included.

## The guess step

**The skill guesses only when you turn it on.** It guesses for people a finder named but no finder has an email for, verifies each guess before the next, and stops at the first verified one. The patterns depend on the list:

* **Companies anywhere:** `first@`, `flast@`, `first.last@`, `firstl@`, `firstlast@`, in that order. A catch-all or unknown goes to BounceBan, at most 3 BounceBan checks per person.
* **Shopify stores:** `first@` and `first.last@` only, for at most 3 people per store, founders first ([why](#/l/85ff08f181)).
* **Local business owners:** `first@`, `first.last@`, `firstlast@`, `flast@`, `f.last@` on the verified own domain, after the free and QuickEnrich routes ([the local email order](#/l/85ff08f181)).

Past that, move on.

**Read your verifier's terms before you send it guesses.** We use Reoon and MillionVerifier for permutation checks, but check each vendor's current terms before you do. One vendor's terms forbid it.

## Check its work

**The skill hands back a coverage sheet** with a verdict on every person, and an attempt log with every call and its cost. Read three things:

1. **Every sendable address has a verifier result.** No blank verdicts.
2. **No catch-all is in the send file** unless BounceBan said deliverable.
3. **Total spend is under your cap,** and you can see which finder found the most.

**After you send, keep bounces under 1.5%** on average. A local-business list can run at 5% to 6% if the offer is worth it and you rotate domains faster. On our tested campaigns a med spa list bounced 11 of 744 (about 1.5%) and a manufacturing list 61 of 2,585 (2.4%).

## One scar

**Our first waterfall took the first provider's email.** A wrong answer hid a valid one further down. That's why every find gets verified before the next step.

## Post it

Share this in the [Legion community](https://www.skool.com/legion) so other members can weigh in. Copy, fill in, post:

Copy

```
Lesson: The email waterfall
Rows run: 20
Valid: __  Catch-all: __  No email: __
Total spend: $__ of a $__ cap
Which finder found the most:
```

COMPANION: ["6x More Leads in the Next 10mins"](https://www.youtube.com/watch?v=wKolbh7wztY), on Mitchell's channel: turning names into contacts with waterfall enrichment.

COMPANION: ["Data Broker Course", from 9:14](https://www.youtube.com/watch?v=yJ_KOwrRh_4&t=554s), on Mitchell's channel: finding and verifying owner emails.

## Agent prompt

Paste this into Claude Code after you copy the coverage kit's `skills/coverage-waterfall` folder into `~/.claude/skills/` and restart.

Copy

```
Run the coverage waterfall on accounts.csv, on 20 people first. Ask me for
my tools, my rates, my spend cap and my do-not-contact file before you run
anything. Before I buy any of these tools, remind me to check the Legion
member discounts. Never send or upload.
Order: my own records first (free), then QuickEnrich, then AI Ark, then on
the misses Exa people-find (Agent, medium effort, 10 domains a run, people
only) and then DiscoLike Contacts (2 per company) only on companies still
without a usable contact. A verifier after every find. BounceBan for
catch-alls only. Only the misses go down to the next step.
Rules:
- A saved address under 3 months old that verified valid skips the finders.
  It still gets verified.
- Verify every find. A finder's own "valid" doesn't count.
- Valid means stop. No more finder credits on that person.
- Catch-alls go to BounceBan only. Deliverable means send it, in its own
  campaign. Anything else is dropped.
- Invalid, throwaway or wrong domain means next finder.
- Out of credits means skip: log the finder as skipped and move on.
- Check the spend cap before every paid call.
- Log every call with its cost, misses included.
- Guess only if I turn the guess step on, each guess verified before the
  next: companies anywhere first@, flast@, first.last@, firstl@, firstlast@
  (at most 3 BounceBan checks per person); Shopify stores first@ and
  first.last@ for at most 3 people, founders first; local owners first@,
  first.last@, firstlast@, flast@, f.last@. I read the verifier's current
  terms before I send it guesses.
When it finishes, check the coverage sheet and attempt log with me:
1. Every sendable address has a verifier result. No blank verdicts.
2. No catch-all is in the send file unless BounceBan said deliverable.
3. Total spend is under my cap, and which finder found the most.
Remind me: after I send, keep bounces under 1.5% on average. A
local-business list can run at 5% to 6% if the offer is worth it and I
rotate domains faster.
Then fill my Post it: rows run, valid, catch-all, no email, total spend
against my cap, and the finder that found the most.
Use no em dashes.
```

Next: [The coverage sheet](#/l/ec3dbe7e58)

## Related

* [Back to Maximise data](#/l/476dfad12e)
* [Save everything: build your own database](#/l/c624d55548): what step 0 reads
* [The owner and decision-maker waterfall](#/l/85ff08f181): owners at Shopify stores and local businesses
* [The coverage sheet](#/l/ec3dbe7e58): where every attempt and its cost gets logged
* [Fix low coverage](#/l/db26f95eb6)
* [Launch and keep sending healthy](https://www.skool.com/legion/classroom/e6875b42) (module 7)
* [The list-building stack, in order](#/l/3c2e6afe3a): where this step sits in the whole build
* [Advanced module](https://www.skool.com/legion/classroom/dc433b6d)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Apply email stop rules

Lesson id aa7f11004e. Source: https://www.skool.com/legion/classroom/dc433b6d?md=40f9231bab624e12999e2d8a74092283

Outcome: you will know which addresses to send, hold, discard, or try again.

**When you're done:** you will know which addresses to send, hold, discard, or try again.

**Do this now:** Take five finder results and mark valid, catch-all, invalid, or wrong-domain before another paid call.

## Steps

Apply each verdict rule below and record the cost and final lane.

## The rules that save money

Each verdict determines the send, hold, or next-finder lane. See [forks in the road](#/l/e97cc7df69) in module 5, Build your list.

**Run every found email through the verifier.** Kitt's own "valid" flag doesn't count.

**Valid means stop.** Don't spend another finder credit on that person.

**Wrong domain means skip.** Discard an address on another domain without verifying it; run the next finder.

**Catch-alls get their own check.** Until BounceBan says deliverable, they stay out of the send file. Even a deliverable catch-all waits in its own lane until your main campaign is winning. [Catch-alls and gateways](#/l/a21c220fbb) (module 7) has the rule.

**Set a spend cap before you run.** Our default ceiling is $60 per campaign. Before every paid call, require its quoted price; stop if running spend plus that price exceeds the cap.

## Two scars

Our first waterfall took the first provider's email. A wrong answer hid a valid one later. Now each step is find, verify, then next.

In July 2026 we ran a test with the sample setting at 10 rows. It billed 155 waterfall lookups, $0.79 in total, because that setting capped rows per stage, not the waterfall. Budget by the number of people who will hit the waterfall.

## Before you upload

Our list scorecard won't let a list launch unless every email has a verification result and duplicates are under 1%. Keep the verifier's receipt for every address.

**Post it:** share this in the [Legion community](https://www.skool.com/legion) so other members can weigh in. Copy, fill in, post:

Copy

```
Lesson: Apply email stop rules
Rows run: 20
Valid: __  Catch-all: __  No email: __
Total spend: $
Which finder found the most:
```

COMPANION: ["Data Broker Course", from 9:14](https://www.youtube.com/watch?v=yJ_KOwrRh_4&t=554s), on Mitchell's channel: finding and verifying owner emails.

COMPANION: ["How to Verify Catch All Emails for Cold Email (Clay + BounceBan)"](https://www.youtube.com/watch?v=j0Iyi5O3850), from Niko Kempas.

Next: [The coverage sheet](#/l/ec3dbe7e58)

## Related

* [Back to Maximise data](#/l/476dfad12e)
* [The email waterfall](#/l/5d7c9f74b8)
* [The coverage sheet](#/l/ec3dbe7e58): where every attempt and its cost gets logged
* [Fix low coverage](#/l/db26f95eb6)
* [Launch and keep sending healthy](https://www.skool.com/legion/classroom/e6875b42) (module 7)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on. Then the answer helps everyone.

### The owner and decision-maker waterfall: Shopify stores and local businesses

Lesson id 85ff08f181. Source: https://www.skool.com/legion/classroom/dc433b6d?md=a0f7700487c34361a49bf197b62ee67f

Outcome: you'll have a waterfall for store owners and local-business owners. It runs the cheapest step first, sends only the misses down the chain, stops at a verified email for the right person, and logs what…

**When you're done:** you'll have a waterfall for store owners and local-business owners. It runs the cheapest step first, sends only the misses down the chain, stops at a verified email for the right person, and logs what each step found and cost.

**Do this now:** pick 50 rows from your list, Shopify stores or local businesses. Run every step below on those 50 before you touch the rest.

## Why this is worth the effort

The contact databases are built from LinkedIn. Most small stores and local businesses barely exist there, so everyone who buys the same database emails the same few people at those businesses. The owners the databases miss sit in inboxes nobody else is pitching.

**Untapped inboxes reply at a 4x rate.** This waterfall is how you reach them. For stores it finds the owner from QuickEnrich's company search, the store's own pages, Google, social profiles and two email guesses. For local businesses it starts from public records. Then it checks it's the right person.

## Step 1: free recon on every store

This is for Shopify stores. Local businesses start at Step 8.

Before any paid call, collect what's free. For every store domain:

* **DNS.** The MX record tells you the mail host: Google Workspace, Microsoft 365 or something else. No MX record means the domain can't receive mail, so skip every email step for that row.
* **The store's own pages.** `meta.json`, `products.json`, the about, contact, team and founder pages from the sitemap, JSON-LD, social links and any `mailto:` address.
* **The registration date** from RDAP.

**Pace it.** Shopify throttles per IP across every store, not per store. Send about 1 request a second per IP, back off when a reply carries `Retry-After`, and don't save a 429 as an answer: rerun those rows later at the slower pace. Datacenter IPs get throttled harder than a home connection, so run recon from your own computer or residential IPs.

The [Scraper Pack](#/l/38a9fc6697) `enrich` tool gives you DNS, RDAP and an ads signal on any domain. It doesn't find people, so use it for the routing columns, not for contacts.

**Do:** run recon on your 50 stores. Add `mail_host` and `has_mx` columns.

## Step 2: keep the stores that pay for ads (Shopify)

A store that keeps paying for ads is spending money, so it can pay you. Check Meta and Google, not Meta alone. Plenty of stores run Google ads and no Meta ads, and a Meta-only check throws them away.

* **Meta:** the Scraper Pack `metaads` tool reads the public Ad Library. Search the store's domain across all countries, active ads only. A store runs Meta ads if at least one active ad points at the store's own domain.
* **Google:** the Scraper Pack `googleads` tool reads the public Ads Transparency Center. No key, no login. Search the store's domain, any region, up to 100 ads. A store runs Google ads if at least one ad tied to its own domain showed in the last 30 days.
* **Run Google only on the stores with no active Meta ad.** Google shows a captcha after a couple of hundred searches from one IP, and the block lasts well over an hour. On a big list, plan for rotating IPs before you start, and space the searches 1 to 2 seconds apart.

Both searches also return ads that someone else runs for the store's domain, like an agency or a reseller. Read the advertiser names on 20 hits before you trust the column.

**Do:** add `ads_meta` and `ads_google` to your 50 rows. Keep a row if either one is yes.

## Step 3: the store owner waterfall, cheapest first

This is the order for Shopify stores. Local businesses use a different order, in Step 8.

Each step runs only on rows that still have no verified owner email. Stop a row at the first verified email for a current owner, founder, CEO or marketing lead on the store's own domain.

* 1 - Step: QuickEnrich company search; What it does: `GET /api/employees/dataset-search?company_url=<domain>`, one call per store, up to 3 pages of 20 people. Returns people at the company, often with an email. Keep the owner and marketing titles; Cost: $0 on the flat plan; you pay only to verify
* 2 - Step: Store pages + QuickEnrich; What it does: Founder, owner, CEO and marketing names from the about and team pages, kept only when an AI read of the same pages also names them, then looked up in QuickEnrich; Cost: a fraction of a cent
* 3 - Step: Strict Google LinkedIn search; What it does: Search for LinkedIn profiles at the brand. **Keep a hit only when the title or Experience line names the brand.** Look each name up in QuickEnrich; Cost: a fraction of a cent a search
* 4 - Step: Loose Google LinkedIn search; What it does: The same search without the brand tie, each name looked up in QuickEnrich; Cost: a fraction of a cent a search
* 5 - Step: AI Ark people search\*; What it does: Founders, C-suite, VPs, directors and heads at the company, each owner or marketing name looked up in QuickEnrich; Cost: credits per person returned
* 6 - Step: Social founder search\*; What it does: Google `site:instagram.com` with founder "@handle" or role "@handle", then TikTok and X with the domain. An AI read of each profile keeps only the store's leaders; their names are looked up in QuickEnrich; Cost: a fraction of a cent a search, plus profile reads
* 7 - Step: Guess and verify; What it does: `first@` and `first.last@` only, for at most 3 people per store; Cost: one verifier call per guess
* 8 - Step: Exa people-find\*; What it does: Exa Agent at low effort, 10 stores a run. Owner and marketing names are looked up in QuickEnrich, then new names are guessed and verified; Cost: per run
* 9 - Step: DiscoLike Contacts\*; What it does: The paid backstop. Bills only for the contacts it delivers; Cost: per validated contact

\\* Only on domains whose mail runs on Google Workspace or Microsoft 365. On other mail hosts these paid finders almost never find anyone, so skip them there and save the spend.

How to run each step:

* **QuickEnrich's company search goes first.** It needs no storefront fetch and answers fast. Call it once per store with just the domain, no title, and read up to 3 pages of 20 people. Then keep the people whose title is an owner title (founder, co-founder, owner, CEO, president, managing director, principal) or a marketing lead (CMO, or a head, director, VP or manager of marketing, growth, ecommerce, digital or brand), and drop former staff, interns, advisors, investors and agencies. It returns the literal text `N/A` when it has no LinkedIn URL or surname, so treat `N/A` as empty. Check your plan's fair use before you run a big list through it.
* **Steps 2, 4 and 5 rarely end a row on their own.** Their names pay off at step 7, when you guess the email. Keep them as name sources.
* **Social finds people, not emails.** Use it for founder names and handles, then guess the email at step 7. Don't pay for it as an email step.
* **Keep every source.** Each one finds owners the others miss. Drop AI Ark's email export, though. Use AI Ark for names only.
* **DiscoLike hands you addresses.** Verify each one and keep it only if the person has an owner or marketing title. Don't send DiscoLike's names back to the guess step.

**Do:** run steps 1 to 4 on your 50 stores and count the verified owners after each step.

## Step 4: guess two patterns, for three people at most

This is the store guess. Local businesses guess five patterns, in Step 8.

Small brands use the owner's first name. So guess two patterns only:

1. `first@domain`
2. `first.last@domain`

Guess for at most 3 people per store, founders first. More patterns and more people mostly buy verifier calls that come back invalid.

Clean the name before you guess. Fold styled unicode, drop emoji, @handles, honorifics and role words, and join spaced letters, so "L U I S E" becomes "luise". A single-word name only gets `first@`.

Read your verifier's terms before you send it guesses. Some forbid pattern checks.

## Step 5: verify, and treat catch-alls properly

* **MillionVerifier `ok`** means valid.
* **Catch-all or unknown** goes to BounceBan. Only `deliverable` counts.
* **Anything else is do-not-send.**

Don't skip BounceBan on store and local lists. Small businesses run catch-all domains all the time, and a lot of real owner emails sit on them. Check each domain's catch-all status once, with a random local part, not once per guess.

Send catch-alls in their own campaign ([Catch-alls and gateways](#/l/a21c220fbb)).

## Step 6: check it's the right person

Verified isn't the same as right. A guessed `first@` address at the store's domain can verify and still belong to a different person, or land in the store's catch-all.

Check every hit:

1. Read the person's LinkedIn profile and parse the current employer. It must name the store or the business.
2. Small-business owner profiles are often private to the cheap profile readers. When one comes back "not available", read it with a second reader, such as Harvest.
3. No LinkedIn? Check the person by hand against the business's about page, a public business record or a BBB profile.

Trust the name sources in this order: strict Google LinkedIn search, QuickEnrich, DiscoLike, loose Google LinkedIn search, then Exa. The lower a source sits, the harder you check its people. Paid databases go stale too, so a person can verify and have left months ago.

For a local business, also reject anyone who doesn't decide for this location: a franchisor's executive, a corporate operator, or the CEO of the booking software on the business's site.

**Do:** run the check on every hit from your 50 rows. Write `right_person` as yes, no or unclear. Withhold every no, with the reason.

## Step 7: the store inbox, only when there's no owner

If a store has no verified owner email, look for a general inbox (hello@, info@, support@) on its pages and socials. Skip the stores that already have a verified owner.

Count only inboxes MillionVerifier marks `ok`, or BounceBan marks `deliverable`. A catch-all inbox that never went to BounceBan is do-not-send, however many your script reports.

Keep inboxes in their own list, never mixed with named owners.

## Step 8: local businesses, public records first

Local businesses get their own order. Most small local businesses barely exist on LinkedIn, and plenty have no website, so key every lookup on the business name, street address and phone from the Maps listing, not on a domain. Public records name the owner without a domain.

Stop at the first step that names an owner. Keep at most 3 people per business.

1. **The state sales-tax permit at the listing's address.** Match the permit's zip and street number to the listing, and accept it only when the permit's business or taxpayer name shares at least half of the listing's distinctive name words. A sole proprietor's permit holder is the owner. For a company, take its officers from the state's franchise-tax or business-entity record. Use the registered agent only when no officer is listed, and never a law firm or a registered-agent service. Free.
2. **The state business-entity name search, anchored on the address.** Search the business name, with "&" both spaced and unspaced ("J&R" and "J & R"). Accept an entity whose mailing street number and street name match the listing's, in any zip. Free.
3. **County assumed-name (DBA) filings, only to confirm a name from another step.** On their own they name the wrong person too often. Free.
4. **The business's About or Team page,** when it has its own website. Confirm the site is the listing's by its phone or street address first. Free.
5. **QuickEnrich's company search on that website,** one call per title: Owner, President, Founder, CEO, Partner, Principal. Add AI Ark by domain only for a chain or corporate business with its own website. Skip both for businesses in strip centres, where they return the wrong owner.

Don't use Google review replies as an owner source: they're rarely signed. Yelp's "First L." names are worth keeping, though. A first name plus last initial is still enough to help find the owner's email. Don't run Exa, DiscoLike or a paid AI web search on local businesses. They add wrong owners.

We built this ladder on Texas records: the Comptroller's sales-tax permit data and franchise-tax search, and the county clerk's assumed-name search. In another state, find the same three records: sales-tax permits by address, the business-entity search with officers, and the county DBA filings.

**The email, once you have the owner.** Run these in order and stop at the first verified email for that owner:

1. An email on the Maps listing, the BBB profile or the site whose local part carries the owner's first or last name. Free.
2. QuickEnrich's person lookup on the owner's first and last name and the business's own website.
3. QuickEnrich's Bulk Find and Verify on the owner's name and website. It's free on the flat plan and checks deliverability itself, but it only returns emails QuickEnrich already holds. It won't check an address you bring.
4. Guess on the verified own domain, in this order: `first@`, `first.last@`, `firstlast@`, `flast@`, `f.last@`. Guess only when you have both a first and a last name, with accents folded to plain letters and anything that isn't a letter dropped. Verify each guess before the next. If a guess comes back catch-all, stop guessing on that domain: BounceBan's answer on that guess decides it.
5. LeadOcean's personal email lookup, only when you have a LinkedIn URL for the same person (the profile name shares the owner's first and last name). It returns a personal address, so keep it in its own list.

An email counts as verified when MillionVerifier says `ok`, when BounceBan says `deliverable` on a catch-all or unknown, or when QuickEnrich's Bulk Find and Verify marks it deliverable.

For a sole proprietor, the business line from Maps is the owner's line. Label it as the business line, never as a personal mobile.

Three kinds of local business need extra care:

* **A name with no email.** Nail salons and dry cleaners often have a named owner who uses a personal Gmail address. A domain guess can't reach it. Hold those rows for a new source.
* **Strip-centre tenants.** The address match can return another tenant in the same centre, and a salon's company often mails from another zip. Check the name match by hand before you count the owner.
* **Owners behind an operator.** Franchise brands, corporate park operators and absentee investors hide the real owner. Confirm who decides for this location before you count anyone.

## What it costs

Every step before the paid finders is free or a fraction of a cent a row. The spend goes to verifier calls and to the paid finders on the rows the cheap steps missed. Prices drift, so check before you budget:

* Google search API (RapidAPI google-search74): a fraction of a cent a search.
* MillionVerifier: per check, cheaper in big packs.
* BounceBan: per check, cheaper at volume. Use it on catch-alls only.
* DiscoLike: per validated contact, plus a fee on every API request, including balance checks. Don't poll your balance.
* QuickEnrich: a flat monthly plan. Members get 30% off with code LEGION.
* LeadOcean (local owners only): per hit.

Before you buy any of these, check the Legion member discounts. Set a spend cap before the first paid call. The course default is $60 per campaign.

## Run your best rows first

Work the rows most likely to have a findable owner first:

* **Stores whose old contact bounced.** They're real businesses with a new person. Keep the old address suppressed.
* **Stores with the most traffic,** if your export has a traffic column.
* **Stores on Google Workspace mail.**

## Log every run

One row per candidate, so next month's order comes from your own log, not from memory:

`domain, mail_host, source, person_name, title, linkedin_url, title_ties_to_brand, email, email_origin (held or guess pattern), millionverifier, bounceban, verdict, right_person, usd, won`

Change the order or a cap only when the change beats the current order on two batches.

## Let the skill run it

The [coverage kit](https://assets.skool.com/f/5bb076b6d6254fb2a3f0e4347bbe47a8/d0495fd4b159409a96450a53245336db09d36ce507dc4c079ff91288dabb2a96) skill runs this waterfall for you: for stores, QuickEnrich's company search first, the mail-host gate and the two-pattern guess for at most 3 people; for local businesses, the public-records order from Step 8; for both, BounceBan on catch-alls and the right-person check. Install it as in [The email waterfall](#/l/5d7c9f74b8), turn the guess step on when the skill asks (it's off by default), then use the prompt below.

## Agent prompt

Paste this into Claude Code in your campaign folder. Strip client names first.

Copy

```
OUTCOME: a verified owner contact file for my list, built with the owner and decision-maker waterfall, plus a log of every candidate and a per-step hit and cost table, ready for my review.
PRE-FLIGHT (fill these in once; a blank uses the default): Report defaults used. For a BLOCKED input, skip dependent steps and report the missing fact.
- List: <csv; stores need a domain column, local businesses need name, street address, phone and website if any; default: BLOCKED: list missing>
- List type: <shopify or local; default: shopify>
- Target titles: <default: owner, founder, co-founder, CEO, president, marketing lead>
- Tools I have, with rates: <QuickEnrich, google-search74, AI Ark, Exa, DiscoLike, MillionVerifier, BounceBan, a LinkedIn profile reader; default: QuickEnrich, google-search74, MillionVerifier, BounceBan>
- Spend cap: <dollars; default: $60>
- Suppression files: <opt-outs, do-not-contact, current clients, old bounced addresses; default: BLOCKED: suppression missing>
NON-NEGOTIABLES:
- Free recon first, paced at 1 request a second per IP with Retry-After backoff. A 429 is not an answer: rerun it later.
- No MX means no email steps for that row.
- Each paid step runs only on rows still missing a verified owner email. Stop a row at the first verified email for a current target-title person on the business's own domain.
- Stores: AI Ark, social founder search, Exa and DiscoLike only on Google Workspace or Microsoft 365 rows.
- Local: no Exa, no DiscoLike, no paid AI web search, no Google review replies as an owner source. Keep Yelp's "First L." names.
- Stores: guess only first@ and first.last@, for at most 3 people per store, founders first.
- Local: guess first@, first.last@, firstlast@, flast@, f.last@ on the verified own domain, in that order.
- MillionVerifier ok, or catch-all/unknown plus BounceBan deliverable, or (local) QuickEnrich Bulk Find and Verify deliverable. Everything else is do-not-send.
- Never invent a person or an email. Treat QuickEnrich's "N/A" as empty.
- Ask me before every paid call with provider, price, row count and the running total against my cap.
STEPS: each one is do, check, pass.
1. Stores only: recon of DNS (mail host, MX), the store's own pages, socials, mailto, RDAP. / Check: rows answered vs rate-limited. / Pass: every row has mail_host or is marked unknown.
2. Shopify only: ads filter. Keep a store if at least one active Meta ad points at its own domain; run Google Ads Transparency (up to 100 ads per domain) only on stores with no active Meta ad, and keep them if a Google ad on their domain showed in the last 30 days. / Check: 20 advertiser names by hand. / Pass: I approve the kept list.
3. Stores: QuickEnrich company search (one call per domain, up to 3 pages of 20, keep owner and marketing titles), page names an AI read of the same pages confirms, strict LinkedIn search (title names the brand), loose LinkedIn search, AI Ark names, social founder search with an AI read keeping only store leaders, each named person looked up in QuickEnrich, then two-pattern guesses, Exa low, DiscoLike (its addresses verified, its names never guessed). Local: keyed on name, address and phone, stop at the first step that names an owner, at most 3 people: the state sales-tax permit at the address (sole proprietor = owner; a company's officers from its franchise-tax or entity record), the address-anchored entity name search, county DBA filings only to confirm another step's name, the site's About or Team page, then QuickEnrich company search per title (Owner, President, Founder, CEO, Partner, Principal) on a verified own website, with AI Ark by domain only for a chain or corporate business; then the owner's email, stopping at the first verified one: a listing, BBB or site email whose local part carries the owner's name, QuickEnrich person lookup, QuickEnrich Bulk Find and Verify, guesses first@, first.last@, firstlast@, flast@, f.last@ on the verified own domain, then LeadOcean personal email only when a same-person LinkedIn URL exists (personal addresses in their own file). / Check: hits and spend per step. / Pass: every hit has a source.
4. Verify every email as above. / Check: every sendable email has a receipt. / Pass: no unverified email in the send file.
5. Right-person check: the current LinkedIn employer must name the business; private profiles go to a second reader; no LinkedIn means a hand check against the business's page or a public record. / Check: show me 10 hits with their evidence. / Pass: wrong-company people are withheld with a reason.
6. Store inbox only where no verified owner exists, same verification rule, in its own file.
STOP LINE: never send, upload, spend past the cap, delete or invent. I review and ship.
OUTPUT: owners.csv, personal.csv (local LeadOcean addresses), inboxes.csv, hold.csv, candidates_log.csv (one row per candidate with the log columns from the lesson), and a table: step, rows reached, new verified, right person, spend, cost per confirmed contact.
Use no em dashes.
```

## Post it

Post it in **Free Data Drops**, names and domains removed.

Copy

```
Lesson: The owner and decision-maker waterfall (<link>)
List type and size (no names): <e.g. 50 skincare stores>
Kept after the ads filter:
Verified owners after each step:
Right person (yes / no / unclear):
Cost per confirmed contact:
The step that found the most:
Where I'd like feedback: <one thing>
```

## Before you send

* Every email has a verifier receipt, and every catch-all has a BounceBan `deliverable`.
* Every owner has a source and a right-person check.
* Owners, store inboxes and the hold list are separate files.
* Old bounced addresses, opt-outs and current clients are suppressed.
* You read 10 rows by hand.

Then run the [5-check launch check](#/l/9775903cf9).

Next: [The coverage sheet](#/l/ec3dbe7e58)

## Related

* [The email waterfall](#/l/5d7c9f74b8) (before this)
* [Ecommerce stores: bulk export to booked call](#/l/941b0644ef)
* [Local business owner data](#/l/8a9c2f6df1) and [Find the decision makers for a local-business client](#/l/d040c9da84)
* [Local businesses: from a map pin to the owner](#/l/14db7c5ab1)
* [Scraper Pack](#/l/38a9fc6697)
* [Read coverage numbers](#/l/1cb2052dfe)
* [Advanced module](https://www.skool.com/legion/classroom/dc433b6d)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the step and the row you're stuck on, so the answer helps everyone.

## Group: Coverage measure and fix


### The coverage sheet: your AI fills it, you check it

Lesson id ec3dbe7e58. Source: https://www.skool.com/legion/classroom/dc433b6d?md=c0da5daee4f54a77aa839b550a14aace

Outcome: your agent has filled a coverage sheet and an attempt log for your list, and you've checked them.

**When you're done:** your agent has filled a coverage sheet and an attempt log for your list, and you've checked them.

**Do this now:** run the coverage kit's skill on 20 of your accounts ([lesson 7](#/l/5d7c9f74b8) has the install), then check its output against the list below.

**This is something your AI does, not you.** A go-to-market orchestrator keeps this sheet as it builds the list: one row per person, every paid call logged with its cost. Your job is to know what a good sheet looks like and catch the mistakes.

## What it looks like

Eight made-up accounts on nine person or account rows. The costs are example rates, not ours. Use your plan's rate.

![The example coverage sheet, eight accounts on nine rows](img/866e7d06/0cebf2e08d6f425a83e4880d3a60ceb1.webp)

The example coverage sheet, eight accounts on nine rows

Open the example sheet and check these four rows:

* **C1** has an email, but it's a catch-all and BounceBan said `unknown`. Not sendable, so it is dropped.
* **E1** has a valid `info@` inbox. Held, because this campaign needs a named buyer.
* **F1** has no current person at all. That goes to [fix low coverage](#/l/db26f95eb6) (lesson 11).
* **H1** has no website or checked alternate route, so named-email work waits for a human domain match.

## Your AI's job

**Tell your agent it owns the sheet.** If you use the coverage kit's `coverage-waterfall` skill, it fills both files for you from your own tools and prices. Paste this after you install it:

Copy

```
Run the coverage waterfall on my account list.
Ask me for my tools, prices, spend cap and do-not-contact file first.
Never send or upload anything.
Give me the coverage sheet, the attempt log and the four numbers.
```

**If you build lists with the** Go to Market Orchestrator plugin, its people-find step writes the same idea in its own files: the people it kept, the companies with gaps, and the people it dropped.

What the agent puts on each row:

Column, then What it means

* **`account_id`, `person_id`**: The company, and the person inside it
* **`email_verdict`**: `valid`, `catch_all`, `invalid`, `no_email`, `no_current_person`, `not_checked`
* **`route`**: How you'll reach them: `named_email`, `business_phone`, `role_inbox` or `none`
* **`qa_status`**: `allowed`, `held` or `blocked`. Only `allowed` rows move on to your sequencer
* **`spend_usd`**: Every paid step for that account, misses included, on its first row only
* **`next_action`**: What happens next for any row that isn't allowed

The attempt log has one row per tool call: the tool, the result and the cost.

## Check five things

1. **Every allowed email has a verifier result.** An `allowed` row with a blank or `not_checked` verdict is a mistake.
2. **Only allowed rows move on.**
3. **Cost sits once per account,** on its first row. Later rows for the same account show 0.
4. **The totals match.** The sum of `spend_usd` equals the sum of `cost_usd` in the log. If not, a call is missing.
5. **The misses are still there.** An account that went nowhere still cost money. It keeps its row and a `next_action`.

Three rows from the kit's example (made up on `.example` domains, example rates):

* **A1**: What happened: people search $0.02, email find $0.01, verify valid $0.001; Sheet row: `valid`, `named_email`, `allowed`, 0.0310, `send`
* **B1**: What happened: two people: one valid from your own records, one with nothing found; Sheet row: First row `allowed` at 0.0210. Second row `held`, 0.0000, `try next finder`
* **G1**: What happened: owner search $0.01, business line checked against the website; Sheet row: `no_email`, `business_phone`, `allowed`, 0.0100

## Write down what you divide by

**Cost per contact means a different number** if you divide by contacts released, processed, sendable, uploaded or sent. Put the word next to every cost-per-contact figure, so you never compare two figures that don't match.

## Post it

Share this in the [Legion community](https://www.skool.com/legion) so other members can weigh in. Copy, fill in, post:

Copy

```
Lesson: The coverage sheet
Accounts run: __
Rows allowed: __  held: __
Total spend from the log: $
Did the five checks pass? yes / no, and which failed
```

Do this next: [Read coverage numbers](#/l/1cb2052dfe)

## Related

* [Continue: Read coverage numbers](#/l/1cb2052dfe)
* [The email waterfall](#/l/5d7c9f74b8)
* [Maximise data](#/l/476dfad12e): the stages these rows track
* [Advanced module](https://www.skool.com/legion/classroom/dc433b6d)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Read coverage numbers

Lesson id 1cb2052dfe. Source: https://www.skool.com/legion/classroom/dc433b6d?md=237fc8ad259648c39ff174ffe4a4dc8f

Outcome: you will have four accurate account-level coverage and cost numbers.

**When you're done:** you will have four accurate account-level coverage and cost numbers.

**Do this now:** Take the four numbers your agent gave you at the end of the run. Check one of them by hand against the example below, then pick your weakest stage.

![The four coverage numbers with the example values: named-email coverage 25%, 3 reachable accounts, about $0.08 per usable named contact, about $0.05 per reachable account](img/4d668cf1/9378b08c377141c4a28c5ebbc763f55d.webp)

The four coverage numbers with the example values: named-email coverage 25%, 3 reachable accounts, about $0.08 per usable named contact, about $0.05 per reachable account

## The four numbers

Your agent works these out from the coverage sheet. You check they add up. From the example sheet (example rates, not ours):

* **Named-email coverage**: How: distinct qualified accounts with at least one allowed named email / distinct accounts in the full frozen qualified pool; Example: 2 / 8 = 25%
* **Reachable accounts**: How: distinct qualified accounts with at least one allowed route; Example: 3 (two emails, one business phone)
* **Cost per usable named contact**: How: total spend / distinct people with an allowed named email; Example: $0.155 / 2 = about $0.08
* **Cost per reachable account**: How: total spend / reachable accounts; Example: $0.155 / 3 = about $0.05

The full frozen qualified pool is every account with a `fit_reason` when you froze the list. Total spend is every cost in the attempt log, misses and held accounts included. It equals the sum of `spend_usd`, because each account's cost sits on its first row only.

Two rules I never break:

**Count misses in the spend.** D1 and F1 cost money and produced nothing. That money is part of what your contacts cost.

**Never add email and phone counts together.** One account can have both or several people. Count distinct accounts, not rows or routes.

## Fix the weakest stage first

If people are missing, fix people before you buy a second email finder. If domains are missing, fix the domain match before you search for people. Then rerun a small batch and compare usable contacts per dollar.

Your agent can look at the four numbers and suggest why a stage is weak. Those are hypotheses. You check them and you decide what to fix.

**Post it:** share this in the [Legion community](https://www.skool.com/legion) so other members can weigh in. Copy, fill in, post:

Copy

```
Lesson: Read coverage numbers
Qualified accounts in the frozen pool:
Named-email coverage: __%
Reachable accounts:
Cost per usable named contact: $
Weakest stage:
```

Watch: ["I Tested 3 Unlimited B2B Data Tools on 8,999 Companies With Claude Code"](https://www.youtube.com/watch?v=KfT0UaO2mNc), on my channel: coverage and price, side by side.

Next: [Fix low coverage](#/l/db26f95eb6)

## Related

* [Back to Maximise data](#/l/476dfad12e)
* [The email waterfall](#/l/5d7c9f74b8): what fills the email columns
* [Spend signals](#/l/63ec58a809): extra columns worth adding
* The coverage kit has blank copies of both sheets

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on. Then the answer helps everyone.

### Fix accounts with no allowed email route

Lesson id db26f95eb6. Source: https://www.skool.com/legion/classroom/dc433b6d?md=0f91125b173e4257a9ff62c4195f86d1

Outcome: every qualified account has an allowed email route or a written reason why not.

**When you're done:** every qualified account has an allowed email route or a written reason why not.

**Do this now:** Group your coverage sheet by `account_id` and keep the accounts with no allowed email row. Count them and pick 3. No domain? Match it, or verify an approved alternate route for that company and location. Domain confirmed? Pull **every** employee.

## Picture it

You're in a new city asking for directions. Instead of guessing street names, ask the locals. Pull everyone at a few good companies and read what they call themselves.

## My target

At least one allowed email route per qualified account. Every company has somebody worth emailing.

Before you climb this ladder, check one thing: is the account qualified? I only search for people once my qualification prompt hits 95% accuracy on a checked sample. Otherwise you're paying to find people at the wrong companies.

## The ladder

Accounts without a domain get matched first. Climb one rung, then re-count. Your agent can suggest which rung to try, but that is a hypothesis; you decide. Each rung is a fork: if coverage went up enough, stop. If not, climb the next one. More on [forks in the road](#/l/e97cc7df69) (module 5, Build your list).

![The six rungs, from reading the market's own titles up to personal email](img/763684d0/d50d2133bbc54c0f9588ed2bfaeb9c9d.webp)

The six rungs, from reading the market's own titles up to personal email

* **1. Read the market's own titles**: What I do: For accounts with a confirmed domain, pull every employee at 2 or 3 good companies. Read their titles, headlines and bio keywords; Why it works: The market's titles are rarely the ones you guessed
* **2. Clone your best contact**: What I do: Open the profile of your most qualified contact. Compare it with 4 more good ones. Look for the same words in their bios; Why it works: Finds people your title filter missed. Example: IT folks who mention "on-site deployments"
* **3. Widen seniority**: What I do: Drop the seniority filter, keep the junk out (intern, student, assistant); Why it works: One real person beats an empty row
* **4. Ask for the right person**: What I do: For those wider contacts, the ask is "who's the best person to talk to about this?"; Why it works: Same ask I use for founders of big companies
* **5. Website emails**: What I do: Pull general or personal emails published on their site; Why it works: A last route for accounts with no one in the databases
* **6. Personal email**: What I do: Only when you have the perfect contact on LinkedIn, no work email, **and** a campaign you already know is winning; Why it works: Worth the spend only on a proven offer

For rung 6, skip the work-email waterfall: verify the personal address on its own, record it in `next_action`, and keep it out of named-email coverage. Send only in a separate campaign already winning, to a person who clearly fits, honoring every opt-out and the rules where you send.

## When the list is huge

Past 5,000 companies, our people-find skill stops hunting for the decision maker. It takes any one current employee per company, still dropping interns and assistants, and opens Email 1 with:

"wasn't sure if I should contact you about this."

Below 5,000 it keeps up to 5 qualifying people per company.

## Two fallbacks people forget

**No first name?** Your first-name variable becomes "there", so the email opens "Hi there," instead of "Hi ,".

**Over 1,000 people in a second-tier persona?** Split them into their own campaign, or tag each lead with a `persona_tier` variable. Then you can see whether tier 2 converts.

**Post it:** share this in the [Legion community](https://www.skool.com/legion) so other members can weigh in. Copy, fill in, post:

Copy

```
Lesson: Fix low coverage
Accounts with no email route, before:
Rung I used:
Accounts with no email route, after:
Titles I'd never have guessed:
```

Next: [Spend signals](#/l/63ec58a809) in module 4, then [Rank spend signals](#/l/a7a9b25161). [How everything connects](#/l/3ea1130bc7) is the map to look things up on.

## Related

* [Back to Maximise data](#/l/476dfad12e)
* [Build your list: reverse-engineer a market from one person](#/l/ecf2004590) (module 5)
* [The email waterfall](#/l/5d7c9f74b8)
* [The coverage sheet](#/l/ec3dbe7e58)
* [How everything connects](#/l/3ea1130bc7): the course map, for looking things up

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on.

### Rank accounts by spend signals

Lesson id 06946ab47e. Source: https://www.skool.com/legion/classroom/dc433b6d?md=57d12ff428704ce38c335d73ab2eab02

Outcome: you will have your accounts sorted by the two-signal send order.

**When you're done:** you will have your accounts sorted by the two-signal send order.

**Do this now:** Use your 20 accounts' `hiring`, `ads`, `ad_stage` and `ad_themes` columns from [Spend signals](#/l/63ec58a809). Assign each account a tier using the table below.

## Steps

Assign the tiers below and sort your sheet by send order.

## Rank with two signals

The strongest account shows up in both the jobs pull and the ads pull. The tier is the fork that decides send order. More on [forks in the road](#/l/e97cc7df69) (module 5, Build your list).

Read top to bottom; use the first tier that fits each account.

* **Highest**: What you see: Hiring **and** running bottom-of-funnel ads (demo, webinar); Send: First
* **High**: What you see: Ads across two or more intent themes; Send: Second
* **Medium**: What you see: Hiring without bottom-of-funnel ads (including a single brand ad), or one ad theme without hiring; Send: Third
* **Lowest**: What you see: No hiring and either no ads or brand-only ads with zero intent themes. Brand-only ads show spend, but no buying intent or growth signal; Send: Last, or hold and recheck next month

![Two signals beat one](img/218d8221/b06360c68a8144a898359e28b3575267.webp)

Two signals beat one

Example rows (made up):

* **Alpha Example Co**: Hiring: 4 open sales roles; Ads: LinkedIn demo ads; Tier: Highest
* **Beta Example Co**: Hiring: none; Ads: Google and LinkedIn, two themes; Tier: High
* **Gamma Example Co**: Hiring: 1 open ops role; Ads: none; Tier: Medium
* **Delta Example Co**: Hiring: 1 open ops role; Ads: 1 brand ad; Tier: Medium
* **Epsilon Example Co**: Hiring: none; Ads: none; Tier: Lowest
* **Zeta Example Co**: Hiring: none; Ads: 1 brand-only ad, zero intent themes; Tier: Lowest

Want to dig into one account before you write to it? The research a market lesson walks through it.

When you launch, upload the size and money fields with every lead: employee count, funding and revenue. Then your sequencer (EmailBison or PlusVibe, Instantly as the fallback) and CRM can split results by them later.

**Post it:** share this in the [Legion community](https://www.skool.com/legion) so other members can weigh in. Copy, fill in, post:

Copy

```
Lesson: Rank accounts by spend signals
My market:
Out of 20 accounts:
Hiring: __  Running ads: __  Both: __  Lowest rank: __
The signal I'll use in my first line:
```

COMPANION: ["Building an Autonomous Lead Gen System With Claude Code (LIVE)", from 12:40](https://www.youtube.com/watch?v=OzUaKotnohY&t=760s), on Mitchell's channel: mining job posts for buying signals.

COMPANION: ["Scrape Facebook, LinkedIn, Google ad libraries and More w/ Clay & Apify"](https://www.youtube.com/watch?v=lZcwGiQTNsk), from Eric Nowoslawski.

Next: back to the [Advanced module](https://www.skool.com/legion/classroom/dc433b6d). You've finished the path.

## Related

* [Back to Maximise data](#/l/476dfad12e)
* [Spend signals](#/l/63ec58a809): where you add the four working-sheet columns
* [Build your offer: where custom variables come in](https://www.skool.com/legion/classroom/9061eeff) (module 2)
* [Fix low coverage](#/l/db26f95eb6)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on. Then the answer helps everyone.

## Group: How it all connects


### See how the whole course connects, and find your next step

Lesson id 3ea1130bc7. Source: https://www.skool.com/legion/classroom/dc433b6d?md=77d9b22ce7534ec08e735082e7b38867

Outcome: you'll know where you are in the course and which lesson to open next.

**When you're done:** you'll know where you are in the course and which lesson to open next.

This page is a map, not a step on the Advanced path. Come back to it whenever you need to look something up.

**Do this now:** Find the lesson you're on in the map below. Follow any line to its other end. If no line is drawn, use that lesson's Related links. An orange line points to something to do first; the other lines give you a resource or a related lesson.

## The map

![Every lesson and download in the course, and how they link](img/16782ec6/825d035624cf436dae29fabab5268a5d.webp)

Every lesson and download in the course, and how they link

Every box is a lesson, a module page, a download, an example sheet or a library page. Every line is a link one page makes to another. Nothing on this map was drawn by hand. A small script reads the links in every lesson and redraws it, and we rerun it whenever lessons are added.

The picture hides related links within one module to keep it readable. They remain in the graph file and in each lesson's Related list.

Think of it like the map screen in a big open-world game. You don't clear it top to bottom. You check where you are, see what's unlocked next, and head there.

## What the lines mean

* **Orange**: Means: **Prerequisite**; What to do with it: Follow the line to its other end, and do that lesson first
* **Green**: Means: **Uses a download**; What to do with it: Grab the kit before you start
* **Purple**: Means: **Has a worked example**; What to do with it: Open it next to the lesson
* **Blue, dashed**: Means: **Related**; What to do with it: Read it when you want to go deeper

## How I'd use it

The course is taken in order: offer, research, list, then copy, with your sending set up first. This page is a map to look things up on, not a different route through it. When you're stuck, find your lesson, follow the lines, and then go back to where you were.

No offer yet? Go to [Build your offer](https://www.skool.com/legion/classroom/9061eeff) (module 2).

Offer done but no list? [Build your list](https://www.skool.com/legion/classroom/d7d98a18) (module 5).

List built but half the rows are empty? [Maximise data](#/l/476dfad12e), the first step of the Advanced path.

New lessons unlock week by week, so the map will grow.

## For the builders

The same map ships as a file: course-graph.json. Every lesson is a node with its module and release week. Links to Markdown pages, downloads and example CSVs are typed edges; external links and images are omitted. Load it into your own agent, or into a notes app that draws graphs, and ask it questions like "what do I need before the email waterfall?"

**Post it:** share this in the [Legion community](https://www.skool.com/legion) so other members can weigh in. Copy, fill in, post:

Copy

```
Lesson: How everything connects
Where I am:
What I'm working on this week:
What's blocking me:
```

## Related

* [Start here](https://www.skool.com/legion/classroom/75c3bfee) (module 0)
* [Maximise data](#/l/476dfad12e): the first step of the Advanced path
* [Tool stack and inboxes](https://www.skool.com/legion/classroom/0df0d814) (module 1)
* [The Advanced module](https://www.skool.com/legion/classroom/dc433b6d)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on. Then the answer helps everyone.

### Old way vs new way

Lesson id 461d7e190a. Source: https://www.skool.com/legion/classroom/dc433b6d?md=e7373c9f19a140f2851f54d69dd35021

Outcome: you'll have your offer and first email written against the old way, checked at grade 7 or lower, and you'll know when to stop writing against the old way and start writing against what other vendors s…

**When you're done:** you'll have your offer and first email written against the old way, checked at grade 7 or lower, and you'll know when to stop writing against the old way and start writing against what other vendors say.

**Do this now:** paste your current first email into the grade checker below, or into a free checker. Write down the number. Then write one line: "My buyer does this today: \_\_\_." That line is your old way.

## The rule

I always write against the old way first. The old way is what your buyer does today without you: a spreadsheet, a person on the team, an end-of-month report, a tool they already pay for, or nothing.

I switch only when the market is saturated. That is when most buyers in your market have already heard a vendor pitch the new way. Then the old way is no longer news to them. I write against what the other vendors say.

![Stage 1: write against the old way. Stage 2, when the market is saturated: write against what other vendors say](img/ef7fae4d/a2a973c0905c4214b1afb66372b29055.webp)

Stage 1: write against the old way. Stage 2, when the market is saturated: write against what other vendors say

So the order is:

1. **Not saturated:** old way vs new way. Name what they do today, then show your way.
2. **Saturated:** your way vs the claims everyone else makes.

Why: a buyer who has never heard the new-way pitch needs to see what is wrong with today. When most buyers have heard it already, they tune out a claim that sounds like everyone else's.

**Do this now:** write which stage you are in, then go to step 1.

## Step 1: Find your old way

1. Open your research report from [Read your report](#/l/d47a5824d5). Find the **Competitors and the old way they replace** part.
2. Read five competitor homepages. For each, write down what they say they replace. That is the old way they position against.
3. Read your own replies. Lines like "we already do this in-house" or "we use a spreadsheet" name the old way in your buyer's words.
4. Write it as one line: **"Today they \_\_\_. We \_\_\_."**

Use their words, not ours. A site often describes itself in the words that sell to investors. For example, "an intelligence layer that sits on top of the software you already use" is not how a care home owner talks. Use the website for facts. Get the language from the market.

## Step 2: Which stage are you in?

Read these off your own research. Do not guess.

What you see, then Stage

* **You do not have evidence that most buyers in your market have heard the new-way pitch**: **1: write against the buyer's old way**
* **Buyers name a person, a spreadsheet, nothing, or a tool, but have not heard the new-way pitch**: **1: explain the problem, then your way**
* **Most of your recent buyer replies say they have heard this pitch or already use a vendor for it**: **2: write against competitor claims**

Count the replies from buyers in the market you are addressing. A named tool or many established competitors is not evidence that most buyers have heard the new-way pitch. If the replies do not show that most have heard it, stay in stage 1.

## Part 1: Positioning (buyer old way vs new way)

The buyer's old way always means what they do today. These offer and positioning-line pairs show how to write about the change. Their left columns show old copy, which is not necessarily the buyer's old way.

### Offers

Left is the common version. Right is the version I write. Each pair says whether the right side is real copy from our campaigns or a shape I built. Names are removed.

**1. The guarantee** (shape to test)

OLD COPY, then NEW COPY

* **"Free if it doesn't work. Only pay if we win."**: "It works inside the charting system you already use. No new software to roll out."

Why the new copy should win: the old offer is a gimmick buyers hear all the time. On the show, the host said it sounds like an ad. The new offer answers the thing they are actually afraid of, which you find in your replies and your FAQ. I built this right side live and have not tested it. A different offer in our finance campaigns, a "downside risk" offer, got about 37 replies and no interested ones from about 2,600 contacts. Test the right side before you trust it.

**2. Proof they can check** (real campaign copy)

OLD COPY, then NEW COPY

* **"Request a quote for our humidification systems."**: "We'd supply the system, and in return we'd track the results together. A state university did this in its greenhouse and low-humidity events fell by more than half."

Why the new offer wins: a quote is the old way of buying equipment. A trial with measured results is the new way, and it comes with a peer result the buyer can ask about. In that campaign, the first email got 8 interested replies from 450 sends. That is a small sample.

### Positioning line

**3. The positioning line** (shape, not a campaign)

OLD COPY, then NEW COPY

* **"We are an intelligence layer that leverages advanced analytics to streamline incident reporting."**: "Your team finds out about falls at the end of the month. We send each fall report to your legal team the same day."

Why: the left is how a site talks to investors. The right names the old way (end-of-month discovery) and your way in the buyer's own words. I built this one live from a company's homepage on a show. It is the shape to copy, not a campaign we ran.

### After saturation

Here is the stage 2 shape. Fill it with your own facts.

COMMON COMPETITOR CLAIM (after saturation), then YOUR DISTINCT CLAIM (stage 2)

* **"Stop doing outbound by hand. Our tool does it for you."**: "Every tool promises more emails. We send first to the ten accounts that are hiring this month, and you see the list before anything goes out."

Use this pair only after your buyer replies show that most buyers in the market have already heard the new-way pitch. It is a pattern to test, not a measured result. Write it in three moves:

1. **Collect the claims.** From the five competitor homepages, write down each headline promise. Circle the one at least three of them share.
2. **Say what you do differently, in plain words.** One thing you can show.
3. **Make the proof checkable.** The list they see, the sample they can open, the number they can ask about.

## Part 2: Copy rewrites (old copy vs new copy)

The left column in each pair is old copy. The right column is new copy. These are wording changes; only a line that names what the buyer does today describes the buyer's old way.

**1. The first thing they get** (shape, built from a real offer)

OLD COPY, then NEW COPY

* **"Book a demo and we'll show you how we can help."**: "Mind if I send over a free mockup of how I'd redesign your {{bestsellerName}} page?"

Why the new copy wins: the old ask makes the buyer spend time before they see anything. The new ask hands them the thing first and asks for one yes. A free Reddit audit worked the same way: across a few dozen campaigns we contacted about 58,000 people and about 450 were interested.

The mockup offer is a separate, thinner case: about 0.6% positive replies, and the email that named the store's bestseller did best, near 1%. That is client-reported from one call, so read it as a pattern to test.

**2. Subject line** (real subject lines)

OLD COPY, then NEW COPY

* **Exciting opportunity to 10x your pipeline!**: paid trip

Why: a subject that looks like a note from a colleague gets opened. Marketing words get filed. Keep it to 2 to 5 lowercase words about their situation. Two real ones from our campaigns: `paid trip` and `greenhouse research project`. Subject lines are the smallest lever, so don't spend a week here. Just don't write the old copy.

**3. Opener** (the good example from a validated offer)

OLD COPY, then NEW COPY

* **"Hope this email finds you well. My name is Sam and I'm reaching out on behalf of a leading provider of innovative solutions."**: "Saw your post on switching from a blog to short guides. We get content like that into the threads buyers search."

Why: the old copy is about you. The new copy names the one thing that made you write to this person. Leave out "Hope you're doing well" and "My name is". Move your name to the end. How to build this line from a verified column is in [Open with a line that is true about them](#/l/6429766c47).

**4. The ask** (real asks)

OLD COPY, then NEW COPY

* **"Would you be available for a 30-minute call next week to discuss?"**: "Are you game?" or "Worth a quick email back and forth?"

Why: the buyer should be able to answer in five words or fewer. In one set of tests, "Are you game?" and "Worth a quick email back and forth?" did best, and "Just say the word" got no meetings. More on this in [Make one clear ask](#/l/ac1ac96843).

**5. The follow-up** (real campaign copy)

OLD COPY, then NEW COPY

* **"Just following up on my last email. Bumping this to the top of your inbox."**: "Forgot to mention: the university's team installed it themselves and connected it to their existing controls. Want me to send over what the setup involved?"

Why: each follow-up makes one new move. A bump gives them nothing new. That new-move follow-up got 4 interested replies from 326 sends. For the full set, see [Write the follow-ups](#/l/c2a4cb3229).

**What these numbers are.** They come from different lists and different offers. I can't separate the wording from the list in them, so use the pairs for their shape and test one change at a time ([Test one offer](#/l/b094a23262)).

**Do this now:** pick the pair closest to your weakest line. Write your own right-hand side for one real row of your list. Do not send it yet.

## The other half: grade level

Copy that is hard to read gets deleted. I write every email at **grade 7 or lower**, on average. That is the bar we use before a campaign goes out. We flag an average above 7.0. We look closer at any single email above grade 9 and any single sentence above grade 12.

Grade level is a check, not the goal. "Hope this email finds you well" scores a low grade and is still old copy. Pass both checks.

**The one exception.** Hard words are fine when they are your buyer's own words. "RevOps" to a VP of Sales is fine. "RevOps" to a restaurant owner is your jargon. I ran one of our best greenhouse emails through the checker and it scored about 8. The longest sentence was the research result, which is the proof, so I kept it. Keep a hard word or sentence only when you can say why. Do that on purpose, not by accident.

### Measure it

Cheapest first:

1. **Free checker in a browser.** Paste your email into the Hemingway Editor (hemingwayapp.com). It shows a grade. It uses a slightly different formula than the one below, so its number can differ.
2. **Word.** In Microsoft Word, turn on readability statistics (File, Options, Proofing, "Show readability statistics"), then run the spelling check. It shows the Flesch-Kincaid grade.
3. **The script below.** Same Flesch-Kincaid math we use. Each line break ends a sentence, a `{{variable}}` counts as one short word, and it averages across all your emails.

Create the files yourself. I call them `grade.py` and `emails.txt` here. Name them whatever you like. Put one email per block in the text file, with a line of `---` between blocks.

Copy

```
import re
import sys

def syllables(word):
    if word[:1].isdigit():
        return 1
    letters = re.sub(r"[^a-z]", "", word.lower())
    if not letters:
        return 0
    if word.isupper() and len(word) > 1:
        return min(len(letters), 3)
    count = len(re.findall(r"[aeiouy]+", letters))
    if letters.endswith("e") and not letters.endswith(("le", "ee", "ye")) and count > 1:
        count -= 1
    if letters.endswith(("ed", "es")) and count > 1 and not letters.endswith(("ted", "ded", "ses", "zes", "ces", "ges")):
        count -= 1
    return max(count, 1)

def clean(text):
    text = re.sub(r"https?://\S+|www\.\S+", "Sam", text)
    return re.sub(r"\{\{[^}]*\}\}|\{[^}]*\}|\[[^\]]*\]|<[^>]*>", "Sam", text)

def sentences(text):
    out = []
    for line in clean(text).splitlines():
        out += [s for s in re.split(r"(?<=[.!?])\s+", line.strip()) if re.search(r"[A-Za-z]", s)]
    return out

def grade(words, sents, syl):
    if not words or not sents:
        return 0.0
    return 0.39 * words / sents + 11.8 * syl / words - 15.59

def score(block):
    sents = sentences(block)
    hard = [(grade(len(w), 1, sum(map(syllables, w))), s)
            for s in sents for w in [re.findall(r"[A-Za-z']+", s)] if w]
    words = [w for s in sents for w in re.findall(r"[A-Za-z']+", s)]
    g = grade(len(words), len(sents), sum(map(syllables, words)))
    return g, max(hard, default=(0.0, ""))

text = open(sys.argv[1], encoding="utf-8").read()
blocks = [b.strip() for b in re.split(r"^---\s*$", text, flags=re.M) if b.strip()]
grades = []
for i, block in enumerate(blocks, 1):
    g, (hard_grade, hard_sentence) = score(block)
    grades.append(g)
    print(f"email {i}: grade {g:.1f}" + ("  <- over 9, rewrite" if g > 9 else ""))
    if hard_grade > 12:
        print(f"  sentence over grade 12: {hard_sentence}")
average = sum(grades) / len(grades)
print(f"average: {average:.1f}  ->  {'FLAG, rewrite' if average > 7.0 else 'pass'}")
```

Run it: `python3 grade.py emails.txt`. It needs only Python 3. Don't have Python? Ask Claude Code: "Save this script and run it on my emails file."

It is an approximation. Short emails make the grade jumpy, so judge the average across your emails and the sentences it flags.

### Before and after

Same offer. Left is old copy. Right is new copy that names the buyer's old way.

![The same offer written as old copy and new copy, with the grade of each](img/ef7fae4d/3bcf15a184ea4a05bfc14c2d3f899895.webp)

The same offer written as old copy and new copy, with the grade of each

**Old copy: grade 10.0**

Copy

```
Hi {{firstName}},

I hope this email finds you well. I wanted to reach out because we are an intelligence layer that leverages advanced analytics to streamline incident reporting across your organization's existing software ecosystem.

Our industry-leading platform enables operators to proactively optimize compliance outcomes. Would you be available for a 30-minute call next week to discuss how we can support your organization's objectives?

Best regards,
Sam
```

**New copy: grade 2.8**

Copy

```
{{firstName}}, your team finds out about falls at the end of the month.

We send each fall report to your legal team the same day.

It works inside the charting software you already use.

Worth a quick email back and forth?
```

What changed, in order: the old way became the first line, the vendor words became plain ones, one idea per line, and the call became a five-word ask. Every claim in the new email has to be true for your product. If you can't trace it, cut it ([Cut every claim you cannot trace](#/l/9106a0230d)).

### The rewrite prompt

Paste this into your own Claude Code, with your email below it. Do not ask the AI to guess the grade. You run the checker.

Rewrite the email below for a reader at grade 7 or lower. Rules: sentences of 15 words or fewer, one idea each, active voice, at most two commas. Swap corporate words for plain ones (use, not leverage; help, not facilitate; numbers, not metrics; make easier, not streamline). Keep every fact, number and claim exactly as I wrote it. Add no proof, no number and no second ask. Leave every {{variable}} untouched. Keep these words, because my buyer uses them: [list 3 to 5 of your buyer's own words]. Open with the old way my buyer lives with today: [your "Today they \_\_\_" line]. Then give my way in one line. End with one ask they can answer in five words or fewer. Do not use "hope this email finds you well", "just following up", "circling back" or any em dash. Show me the new email, then list each change you made. Do not estimate the grade.

Then run the checker on the result. If the average is still above 7.0, run it on the sentences it flagged and ask for a shorter version of only those.

## Fill this in

Copy this into a note.

Copy

```
Market: <who>
Stage: <1 not saturated / 2 saturated>
Today they: <the old way, in their words>
We: <your way, one line>
Proof they can check: <sample, number, list, trial>
One ask (five-word answer): <ask>
Their own words I'll keep: <3 to 5 terms>
Grade before: <number>
Grade after: <number>
```

## Post it

Post your old way and the grade of your first email, before and after, in the Legion community. Link this page.

Copy

```
Market I'm going after: <market>
Stage I'm in: <1 or 2, and what told me>
Today they: <old way>
Grade before / after: <numbers>
Where I'd like feedback: <question>
```

## Before you send

* **Check the stage:** your first line names the buyer's old way (stage 1) or the competitor claim you differ from (stage 2).
* **Check the order:** write against competitor claims only when evidence from your buyer replies shows that most buyers in the market have heard the new-way pitch. A named tool or many competitors alone is not enough.
* **Check the grade:** the average is 7.0 or lower, no email is above 9, and no sentence is above 12.
* **Check the words:** every hard word is your buyer's own, or it is gone.
* **Check the claims:** each one traces to something you can show.
* **Check the ask:** one ask, answerable in five words.

## Agent prompt

Read this page. For my offer (paste it) and my market (paste it), do five things. First, name the old way my buyer lives with today, in their words, from the research I paste next. Second, tell me which stage I am in using buyer replies as evidence that most buyers in the market have heard the new-way pitch; otherwise choose stage 1. Third, rewrite my first email against that old way. Fourth, keep the words my buyer uses and cut the rest of the jargon. Fifth, write the stage 2 version I would switch to once the market is saturated. Do not estimate reading level. Tell me to run the checker on each version.

## Related

* [Read your report](#/l/d47a5824d5): where your old way comes from
* [Open with a line that is true about them](#/l/6429766c47)
* [Offers that worked](#/l/2284f516ff)
* Market segments
* [Advanced module](https://www.skool.com/legion/classroom/dc433b6d)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you are stuck on, so the answer helps everyone.