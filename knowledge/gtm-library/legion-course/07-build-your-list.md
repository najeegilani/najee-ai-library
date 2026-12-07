# Section 7: Build Your List


### Stress-test your offer on 100 companies

Lesson id e97cc7df69. Source: https://www.skool.com/legion/classroom/d7d98a18?md=544a910acd2a45f3b50363d3914551b2

Outcome: you'll have run your offer on 100 companies, read the email rendered for real rows, and know whether the offer, the variables and the copy hold up before you build the whole list.

**When you're done:** you'll have run your offer on 100 companies, read the email rendered for real rows, and know whether the offer, the variables and the copy hold up before you build the whole list.

**TL;DR:** run the list on 100 companies. Check that your offer is possible for them, that your variables can be filled, and that they read right in the sentence. If all three pass, you're pretty much good to go.

## Copy first

**Write your rough email** before you build anything. Once you know who you're going after and what you're saying, the copy tells the list what it has to find. See [Pull the six things your copy needs](#/l/e6cfaad0c8) and [Write the first email](#/l/1c17b9648a).

**When you build the list,** make sure your agent has the copy you're running. The copy is what tells it which variables each row needs.

## Have the agent write the campaign contract

**A campaign contract is** one file that says, step by step, what the list build does: the tool at each step, the check, and where it stops for you. Your agent writes it, you read it and say yes.

**Use the Go to Market Orchestrator plugin,** the version we give members ([set up Claude Code first](#/l/14e416107b)). Open Claude Code in your client folder and paste:

Heads up, the orchestrator drops this week. Until then do this step by hand.

Here is my offer, my segment and my rough email. Write a campaign contract for a 100-company test: the steps in order, the tool at each step, the check that decides what moves on, and where you stop for my yes before anything paid runs. Use directories first, then DiscoLike lookalikes, then a qualifying prompt on gpt-6-luna. List the variables my email needs and the column that fills each one. The budget is $60.

**Give it a budget.** I don't want to hand off a goal and wake up to an $8,000 bill. My default is $60 per campaign without approval for more, and the agent stops and asks when it runs out. A tight budget makes the agent resourceful: it'll reach for free directories before paid discovery.

**There are a lot** of ways to get help with this. If you get stuck, post the contract in the community.

## The three steps

1. **Directories.** Start from a public directory, member list or association for your market. They're often free and extremely accurate if you pick the right one. How to find one: [Find the directory for your market](#/l/cc369f51a6).
2. **DiscoLike lookalikes.** Take the best companies from the directory as seed domains and have DiscoLike find more like them. It's built for lookalikes when there's no public directory, and it holds a lot of businesses that aren't on LinkedIn. The count is free, so check it first, then pull a sample of 50 and read it before you scale.
3. **Qualify on gpt-6-luna, on Flex.** Have AI read each company's website and answer one TRUE or FALSE question, plus fill the variables your email needs.

**Put the shared instructions** at the top of the prompt and each company's own details at the bottom. The top stays the same for every row, so it gets cached. On the Flex tier, cached input costs $0.005 per million tokens against $0.10 standard, which is up to 95% off the input. Output is half price on Flex. Don't assume caching works because someone says it's on: check the cached tokens in your actual usage.

**Use the cheapest model** that gets the thing right. If gpt-6-luna gets your TRUE or FALSE question wrong too often, a cheaper bill isn't a saving.

**Stop at 100 companies.** Don't pull people or pay for emails yet.

## The three checks

Read the 100 rows, then have AI render your email for 5 to 10 of them.

1. **Is the offer possible?** Are these companies really the ones your offer is for? If a lot of rows came back FALSE, fix the segment or the offer before you build more.
2. **Can the variables be filled?** A variable can never be empty and can never be a generic placeholder. If one comes back empty for half the list, it can't go in the email. Names need a fallback too: when there's no first name, "there" lets you write "hi there".
3. **Do they read right?** Read the rendered emails out loud. Does each filled variable fit the sentence grammatically? "We work with {BUYER\_PROFILE}" breaks if the column says "N/A" or a full paragraph.

**All three pass?** Finalize the copy, then build and enrich the whole list. One fails? Fix that one and run another 100.

## Every step is a fork in the road

**Every step in the** contract is a fork. A row either moves on or it doesn't, and a written rule decides which. "Is it a good company?" isn't a rule. "Does its website say CNC machining?" is. Write where every answer goes, including "dropped" and "held", so you can say where every row went and why.

**If you want to draw yours,** use the blank fork worksheet, or open a filled-in example.

**Post it:** share your test in the Legion community. Copy this:

Copy

```
My offer and segment:
Where the 100 came from (directory, DiscoLike seeds):
My TRUE/FALSE question:
How many of 100 came back TRUE:
Variables my email needs, and how many rows filled each:
One rendered email (names removed):
What it cost:
```

**COMPANION:** [End to End Walkthrough of My Agent-Driven GTM Workflow](https://www.youtube.com/watch?v=29jk1glg72w&t=883s), from 14:43: I put quality gates in front of the sequencer. Each gate is a fork with a written rule.

## Related

* Next: [Start from five companies you handpick](#/l/abc97c8f1f)
* The full ten-step build, once the test passes: [The list-building stack, in order](#/l/3c2e6afe3a)
* All the sourcing tactics: [Tactics](https://www.skool.com/legion/classroom/d7d98a18)
* Back to [Build your list](https://www.skool.com/legion/classroom/d7d98a18)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste your contract or the check that failed.

### Start from five companies you handpick

Lesson id abc97c8f1f. Source: https://www.skool.com/legion/classroom/d7d98a18?md=ec2084409134442a94119f40822b9994

Outcome: you'll have five to ten companies you'd love as clients, the words they use for themselves, a set of keywords you tested, and a list your AI built from those words.

**When you're done:** you'll have five to ten companies you'd love as clients, the words they use for themselves, a set of keywords you tested, and a list your AI built from those words.

**Do this now:** handpick five real companies you'd love as clients. Open each homepage and LinkedIn company page side by side. Copy the exact phrases they use for what they do and who they serve.

![Keyword flow: pull phrases from your companies, keep five, run the five-result test, then check growth on the fits](img/2a64bd95/28766bc949eb481aad0f42df66ef0a08.webp)

Keyword flow: pull phrases from your companies, keep five, run the five-result test, then check growth on the fits

## Start from companies you love

**In general, list building** happens via keywords. I start with five to ten great companies I've hand-audited and take it from there. If you have a client with closed-won deals in their CRM, start from those. It's even easier.

**A company's LinkedIn and** its website are the two best places to see how it talks about itself. The words that show up on both are the most valuable ones. "CNC machining", "tilt-up", "private label": that's the company's own word for what it does.

**Keywords beat industries.** An industry label is a box someone else put the company in. A database might file one machine shop under "Industrial Automation", "Manufacturing" or "Mechanical Engineering", and those labels overlap a lot. I use industries mostly to exclude.

## Pull the words

For each of your companies:

1. **Homepage:** copy the headline and the line under it.
2. **Services or capabilities page:** this gives you "precision machining" where the homepage said "manufacturing".
3. **Who they serve:** "for pet brands" is a keyword too.
4. **LinkedIn About:** copy the specialties and the first two lines.

**Then tally them.** Put every phrase in a sheet with a count of how many of your companies use it. The ones that show up most, and on both LinkedIn and the website, are where you start.

Paste this into Claude Code if you'd rather not do it by hand:

Copy

```
Here are the homepage and LinkedIn About text of five companies I'd love as
clients: {paste}. Pull every phrase they use for what they do, who they serve
and how they work. Count how many of the five use each phrase, and mark the
ones that appear on both the website and LinkedIn. Return the top ten, with the
exact quote and page for each. Don't invent phrases that aren't on the pages.
```

## Add keywords slowly and watch for noise

**Noise is what happens** when a word has many meanings. "Wellness" pulled yoga studios and supplement shops into a list meant for clinics. The keyword looked relevant, but it brought the wrong businesses.

**Before you start any list,** set your expectations on how big it should be. Without a frame of reference you can't tell if you're too narrow or too broad.

**Add one keyword at a time** and check what comes back. You have to have a conversation with the data. A quick way to check one: search `site:linkedin.com/company "your keyword"` in Google and open the first five results. If four or five are companies you'd want, it's a good keyword. If two or fewer are, it's creating noise.

**Every keyword is a trade-off.** Say you add a keyword and it only adds 500 companies, but the share of good companies in your 100-company sample drops from 70% to 60%. That's borderline not worth it. You're trading a little more market coverage for a lot more work filtering down to the right companies. The more of that work you do up front, the better your list.

**Here's what a real check looked like.** On Oct 20, 2026, `site:zoominfo.com/c/ "precision machining"` returned 10 company profiles. Six were clearly US machine shops, and one was a 1,000+ person auto parts maker in China I'd cut. On the first five, three were clear fits and two needed a click to confirm, so I'd narrow it with a second word before trusting it. The example sheet has the rows.

## Two sets of filters

**You can run two** sets of filters. Tier 1 is extremely accurate: your best keywords and tight filters, so almost every company it pulls is right. Tier 2 is looser and pulls as many companies as possible, for when tier 1 runs dry. Keep them separate, so you always know which list a company came from.

**Use the providers' filters** to exclude as much as you can: location, company size and founding date. Start wide, then exclude. In a one-off check of 1,000 map-sourced websites in October 2026, the category on the map listing agreed with a reference only 73% of the time. An AI reading the homepage got about 95%, for about $0.14 per 1,000 sites. That's why I exclude with AI on the homepage, not with the category field.

## Let AI build the list from their words

Once you have keywords that hold up, hand them to your agent with your five companies and let it build out the list.

* **Directories.** If there's a public directory, member list or association for your market, start there. They're often free and very accurate. See [Find the directory for your market](#/l/cc369f51a6).
* **AI Ark.** Company search by your keywords. AI Ark gets you what's on LinkedIn.
* **DiscoLike.** It indexes the rest of the web. Give it your five companies as seed domains and your keywords as homepage phrases. I use it for lookalikes when no public directory exists, and to keep expanding once LinkedIn runs out. The count is free, so check it first, then pull 50 and read them before you scale.
* **Google Maps.** For any business with a physical location it works out of: manufacturing, logistics, home services, commercial services. See [Maximize Google data](#/l/f403bc6a06).
* **QuickEnrich.** Once you have the companies, it finds the people who work there. It finds people, not companies.

**As you pull from each source,** exclude the companies you already got from the last one. That way you're not paying for the same company twice.

Copy

```
Here are five companies I'd love as clients: {domains}. Here are my tested
keywords, in their words: {keywords}. Build me a list of companies like them.
Use a directory if one exists, AI Ark company search, and DiscoLike with these
domains as seeds and these keywords as homepage phrases. Exclude companies
already pulled from an earlier source. Tell me the count from each source
before you pull anything paid, and stop for my yes. Then sample 50 and show me
which ones don't fit and why.
```

**Read the 50.** If a lot of them don't fit, one of your keywords is creating noise. Find it and pull it out.

## Then check growth

**If nothing else, I** go after companies that are growing. A keyword tells me who does the work. Growth tells me which of them to email first. Anything that shows a company is spending money counts: hiring, ads, a new office or product, new funding. The signs and how to find each one are in [Spend signals](#/l/63ec58a809).

## Post it

Share your keywords in the [Legion community](https://www.skool.com/legion) so other members can tell you which ones are too wide. Copy this:

Copy

```
My market:
The five companies I started from:
My keywords (and which showed up on both LinkedIn and the website):
One keyword I cut because it created noise, and what it pulled in:
How many companies each source found:
```

## Related

* Before this: [Stress-test your offer on 100 companies](#/l/e97cc7df69)
* More of the market's own words, from job titles: [Reverse-engineer a market from one person](#/l/ecf2004590)
* The Google search itself: [Turn Google into a list-building database](#/l/70d79dbb4f)
* Where each source takes a keyword: [Pick your source](#/l/2f2fca5880)
* Next: [The four-layer list](#/l/c77138d64f)
* Back to [Build your list](https://www.skool.com/legion/classroom/d7d98a18)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste your five companies and the keywords you pulled, so the answer helps everyone.

## Group: Tactics


### Turn Google into a list-building database

Lesson id 70d79dbb4f. Source: https://www.skool.com/legion/classroom/d7d98a18?md=233c0356f02547fdb8adc3a98dde329c

Outcome: you'll have one saved dork that pulls real companies in your market, plus a sheet of what it found.

**When you're done:** you'll have one saved dork that pulls real companies in your market, plus a sheet of what it found.

**Do this now:** paste `site:zoominfo.com/c/ "your industry phrase"` into Google. Swap in the words your buyers use, like `"precision machining"`. Open the first five results and count how many fit your market. Save the version that fits best, and paste its results into a sheet.

## What a dork is

A **dork** is a Google search with operators in it. An **operator** is a short command like `site:` or `-` that tells Google where to look and what to skip.

**Boolean search** combines words: `OR` widens, a space narrows, `-` removes.

ZoomInfo, LinkedIn and many trade associations publish public pages that Google has already indexed, so a search pulls from them for free.

**Next:** keep the cheat sheet below open in a tab while you run the dorks in the next section.

![Anatomy of a dork](img/a5cc0c21/657e00f157e74496aff3d3e818a20fa9.webp)

Anatomy of a dork

## The cheat sheet

![Dork cheat sheet: the ten operators with what each does and an example](img/a5cc0c21/c6c4a9f9a5f5411eb2ca25492906389f.webp)

Dork cheat sheet: the ten operators with what each does and an example

## Three dorks I ran on Oct 20, 2026

**1. A free company list from someone else's database** `site:zoominfo.com/c/ "precision machining"` returned 10 ZoomInfo company profiles. Six were clearly US machine shops and three needed one click to confirm. One was a 1,000+ person auto parts maker in China, so I'd cut it.

![Real results for the ZoomInfo dork](img/a5cc0c21/193b93a23609418ca60ed0e3e8ff51d6.webp)

Real results for the ZoomInfo dork

**2. Company pages straight from LinkedIn** `site:linkedin.com/company "PCB assembly" Texas` returned 10 company pages, mostly contract manufacturers in Austin, Houston and Dallas.

**3. A whole ecosystem in one search** `site:zoominfo.com/integrations` pulls up ZoomInfo's partner pages: Salesforce, Lever, Genesys, Marketo and more. Each one is a company whose software connects to ZoomInfo.

![A ZoomInfo integration partner page](img/a5cc0c21/38fdbd7bfe72409bba06d8c5039fda94.webp)

A ZoomInfo integration partner page

One thing bit us: operators behave differently in each search tool. In April 2026, the search tool behind our automated jobs stopped handling `intitle:` and `after:`. **Next:** run each operator once in Google yourself and check the results look right before you build on it.

Grab the example sheet from dork 1 to see how I log results. Can't open CSVs in Skool? Same sheet as a picture:

![Example dork log](img/a5cc0c21/381ee04c2b86474eaeea3a1d776802f6.webp)

Example dork log

**Post it:** share your dork in the Legion community so other members can tighten it. Copy this:

Copy

```
My market:
My dork:
How many of the first five results fit:
What I'd cut and why:
```

**COMPANION:** [Using Google Boolean Search For Free B2B Leads (4 Ways)](https://www.youtube.com/watch?v=1LoLysfmnR4): my walkthrough of boolean searches that pull leads. If you want every operator explained slowly, Ahrefs has a good one: [How to Google with Advanced Search Operators](https://www.youtube.com/watch?v=yWLD9139Ipc).

## Find creator and influencer emails with dorks

Creators often publish a business address on purpose: in a bio, a link-in-bio page, their own site or a media kit. A dork can find those pages. Skip this section unless you sell to creators or run creator outreach for a brand.

**Read this first.** These are standard Google operators to test. I did not take them from a campaign and I have not counted what they return. Run each one yourself in Google and count what comes back before you build on it.

**Do this now:** swap `{niche}` for the phrase the creator uses about themselves, such as `"home bakers"`, and run dorks 1, 2 and 5 in Google yourself, not through an agent tool.

### The dorks

**1. Business-inquiry phrase on the open web**

Copy

```
"{niche}" "business inquiries" "@gmail.com"
```

Returns personal sites, bio pages and media kits. Expect noise: scraped email lists, old posts and big-brand PR pages. Ignore those and log the rest.

**2. Link-in-bio pages for your niche**

Copy

```
site:linktr.ee "{niche}" "email"
site:beacons.ai "{niche}" "contact"
site:bio.link "{niche}" "business"
```

Returns the public hub page, sometimes with a mailto link. Many hubs only show buttons with the email behind a click, and not every creator is indexed. So this is a sample, not a full list. Open one result per domain to check it still serves bio pages.

**3. Hub pages that print an address**

Copy

```
site:linktr.ee ("business" OR "collabs" OR "partnerships") "@gmail.com"
```

Returns hub pages with an address in the text. Volume is low. An address drawn as an image will not show.

**4. The creator's own contact page (my most reliable one)**

Copy

```
site:theirsite.com (inurl:contact OR inurl:about OR inurl:press OR inurl:partnerships)
```

Use it once you know a creator's site. Paste in their domain. It is the same move as `site:theircompany.com inurl:careers` in the [spend signals lesson](#/l/63ec58a809). Some contact pages are only a form with no address.

**5. Media kits and collab pages**

Copy

```
"{niche}" (intitle:"media kit" OR intitle:"work with me" OR intitle:"partnerships") "@gmail.com"
"{niche}" filetype:pdf "media kit" "contact"
```

Returns media kits and PDFs with a contact line. Watch for templates for sale and old PDFs. Add `-inurl:template -intitle:template` to cut the templates.

**6. Find creators first (discovery only)**

Copy

```
"{niche}" ("youtube" OR "instagram" OR "tiktok") "business email" -jobs -hiring
```

Returns roundups and "top creators" posts. It gives you names, not addresses. Take each name to dork 4.

**7. Newsletter and podcast creators**

Copy

```
site:substack.com "{niche}" "contact" "@gmail.com"
"{niche}" inurl:podcast "business inquiries" OR "sponsorship"
```

The second one extends the podcast dork above. Returns about pages and show pages with a booking or sponsorship line.

**Optional: social profile snippets.** `site:instagram.com "{niche}" "business inquiries" "@gmail.com"` can show a bio email in the Google snippet. Snippets are patchy and often stale, and many results are single posts. Read only what Google shows or what a logged-out page shows. Never log in to read a profile.

### Count before you build

Run dorks 1, 2 and 5 for one niche. Log the first ten results of each with this:

Copy

```
Dork: {string}
Niche: {niche}
Creators in the first 10: {n}
Pages showing a published address: {n}
Address on the creator's own page: {n}
Keep, narrow or cut: {verdict}
```

Apply the same keep, narrow or cut rule as the keywords lesson. Add a second word, a place or `-inurl:template` and run it again before you cut it.

### Verify the email: the same waterfall, cheapest first

Treat a found address as a candidate. Run each one through the steps from [Run the email waterfall](#/l/5d7c9f74b8) and its [stop rules](#/l/5d7c9f74b8).

1. **Your own records first.** Look the creator up by name and site in your table. Free.
2. **Identity check.** The address must sit on a page the creator controls, or one clearly linked from it. An address that only appears on a scraped list is not confirmed. A wrong person is worse than an empty cell. Free.
3. **MillionVerifier on every candidate.** It is the cheap check, so it goes first (check your plan's rate). `valid` stops the chain. `invalid` and `disposable` never ship. `unknown` is held.
4. **Catch-alls only go to BounceBan.** It is the dearer check, so nothing else gets it (check your plan's rate). If BounceBan says deliverable, it is sendable. Send it.
5. **Log every attempt and its cost,** misses included, in your [coverage sheet](#/l/ec3dbe7e58).

Two cases the work-email waterfall does not cover. Tag each candidate with the one that applies:

* **Free-mail addresses** (`@gmail.com`). There is no company domain to look anything up on. I treat a free-mail address the way the coverage ladder treats a personal email. Verify it on its own, keep it out of named-email coverage and send only in a separate campaign that is already winning. See rung 6 in [Fix low coverage](#/l/db26f95eb6). Verifiers often return `unknown` on free-mail, and unknown stays held.
* **Role inboxes.** A `collabs@` or `partnerships@` address the creator published for brand deals is the door they want you to use, so I keep it and tag it `role`. An `info@` with no business wording stays held, as in the stop rules. That is my rule for creator campaigns, so change it if your first sends say otherwise.

### Respectful outreach

These are my rules. Platform terms and email law differ by place and change. **Before you start:** read the platform's terms and the rules where you send.

* **Use only addresses the creator published for business contact.** A bio line, a contact page or a media kit. If it looks personal and has no business wording, skip it.
* **Do not log in** to Instagram, TikTok, YouTube or any platform to read a profile. Do not run bots on those pages, and do not work around a login or a bot wall. Read the page as a logged-out visitor, or read the snippet.
* **Skip anyone who says no.** A bio that says no solicitation, or no messages about services, means skip. Skip anyone who may be a minor.
* **One relevant message.** Refer to something specific they made, give a clear business reason and include a plain opt-out line. No chain of bumps to creators who are not a fit.
* **Honor every opt-out at once and for good.** Suppress the address and never add it back on a later pull. If someone asks how you got their address, stop the sequence, answer that plain question honestly and suppress them.

## Agent prompt

Paste this into Claude Code. You run the searches in Google yourself and paste what comes back.

Copy

```
My buyers call what they do "{phrase}". Help me build one dork for my market.
1. Write site:zoominfo.com/c/ "{phrase}", the same dork with the other phrases
   my buyers use, and a site:linkedin.com/company "{phrase}" version.
2. I'll run each in Google and paste the first five results. For each result,
   tell me if it fits my market and why.
3. Pick the version where the most fit, and tell me what to cut or add to
   narrow it.
4. Put the results I paste into a sheet.
5. Fill in:
My market:
My dork:
How many of the first five results fit:
What I'd cut and why:
Use only the results I paste. Use no em dashes.
```

## Related

* Next: [Find the directory for your market](#/l/cc369f51a6)
* Rows with no website later: [Find any company's website](#/l/60f4a1f5c7)
* Reverse-engineer a market from one person: [lesson 4](#/l/ecf2004590)
* Verify what you find: [Run the email waterfall](#/l/5d7c9f74b8) (Part 2 has the stop rules)
* Pick your market words first: [Build your offer](https://www.skool.com/legion/classroom/9061eeff)
* Before this: [Stress-test your offer on 100 companies](#/l/e97cc7df69)
* Back to [Build your list](https://www.skool.com/legion/classroom/d7d98a18)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the exact dork you ran plus what came back. The answer will help the next person too.

### Find the directory for your market

Lesson id cc369f51a6. Source: https://www.skool.com/legion/classroom/d7d98a18?md=3d426e49ab9c4c979da6d5443e1c1bfa

Outcome: you'll have one directory for your market and the first 25 rows pulled into a sheet.

**When you're done:** you'll have one directory for your market and the first 25 rows pulled into a sheet.

**Do this now:** run `("find a member" OR "member directory") "your market word" association` on Google. Pick the result with the most companies that look like your buyers. Then pull its first 25 rows into a sheet.

## Why directories beat bulk databases

A **directory** is any public list of companies in one market. A trade association's member list counts. So does a government licence register, a certification registry or an awards list.

A bulk database is a stranger's guess about who belongs in your market. A directory is the club's own member list, and everybody on it joined. In our own SOPs, Apollo filters alone were wrong up to half the time.

Take the North Texas chapter of the National Tooling and Machining Association. It lists 26 shops, and 23 show their website.

![NTMA North Texas member directory](img/b097ba65/cc765abefa1e4bf29bf6f04ce02af402.webp)

NTMA North Texas member directory

Directories are also the cheaper source. Most are free to read, so they come before any paid database. We switch to directories when a bulk database pull gives us fewer than about 15 to 20 good companies out of every 100. If your whole segment lives on one directory, scrape that named source first, before any general tool.

## Dorks that find directories

You want, then Dork I ran (Oct 20, 2026)

* **Association member lists**: `("find a member" OR "member directory") "machine shop" association`
* **Member lists as PDFs**: `filetype:pdf "membership directory" "metal finishing"`
* **Certification registries**: `AS9100 certified suppliers directory search` (found the aerospace OASIS registry)
* **State licence lookups**: `site:.gov "contractor license" lookup search`

Or ask a deep-research AI, "Which public databases or associations list every [your buyer] in [your region]?" The [by-hand research path](https://www.skool.com/legion/classroom/be222f99) produces a buyer and market note, one existential data point, 3 to 5 sourced buyer phrases, competitor notes and one messaging line to test, plus a one-page report. It does not find niche data sources for you today; the package will add that output, a pain-qualified segment and a permissionless value proposition when it lands in the toolkit.

Skip vendor-side trade show exhibitor lists when the exhibitors sell *to* your market. If the exhibitors themselves are your buyers and being on the list is a useful signal, use the list as a detection source.

## What to pull from every row

Pull the company data plus any **signal fields**. A signal field is a column you'd use in an email, like a SOC 2 badge, a certification, their equipment or their employee count.

## The minimum record

A row needs one of three things to go on your list. It needs a **website or LinkedIn page**, the **company name plus what type of company it is** (listed or worked out), or the **founder plus the company name**.

![The minimum record: three ways a row passes](img/b097ba65/0071e9db6e3647f3bfc741f8555f4775.webp)

The minimum record: three ways a row passes

Add the **address** whenever the directory has it. This is a [fork in the road](#/l/e97cc7df69): pass and the row moves on, fail and it's dropped with the reason written down.

Decatur Machine Services had no website in the directory. It still passes on name plus type, then goes through the [two-search website finder](#/l/60f4a1f5c7), the next lesson.

![Directory pull example](img/b097ba65/0262d68199404fff8a9fec650fd2a050.webp)

Directory pull example

Download the example sheet.

**Post it:** share your directory in the Legion community so members in nearby markets can use it too. Copy this:

Copy

```
My market:
The directory (link):
Rows pulled / rows that pass the minimum record:
Signal fields it has:
```

## Let Claude Code do the pull

Grab the directory-sourcing skill. It maps your sources first, groups matching companies, keeps every dropped row with a reason and stops before it spends money. Install steps and matching rules are in the download.

**COMPANION:** [Building a Random Y Combinator Company an Outbound Strategy](https://www.youtube.com/watch?v=CjJH7fpCg-g&t=819s), from 13:39: I build the company list starting from the Y Combinator company directory.

## Related

* Before this: [Turn Google into a list-building database](#/l/70d79dbb4f)
* Next: [Find any company's website](#/l/60f4a1f5c7), for rows with no website
* No directory for your market? [Reverse-engineer it from one person](#/l/ecf2004590)
* Back to [Build your list](https://www.skool.com/legion/classroom/d7d98a18)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste your market and the directory dorks you tried.

### Find any company's website with two searches

Lesson id 60f4a1f5c7. Source: https://www.skool.com/legion/classroom/d7d98a18?md=db30c8a5e964457f81d84d7c320bf6ca

Outcome: you'll have a website (or an honest "none found") next to every company name on your list.

**When you're done:** you'll have a website (or an honest "none found") next to every company name on your list.

**Do this now:** take five company names with no website, from your own list or from the directory you just pulled in [Find the directory for your market](#/l/cc369f51a6). Run search 1 below on each, then search 2 on any still missing. Log a website or "no website" for each in a copy of the example sheet.

## Why this matters

Directories, PDFs and state filings often give you a name and a town, nothing else. You need the website for everything after it: emails, LinkedIn, what the company sells.

Think of a bouncer checking ID. Anyone can say a name, so the bouncer checks the address on the card too. Your searches do the same: match the name, then match the town.

My rule: **a wrong website is worse than an empty cell.** A wrong one sends your email to the wrong company. An empty one waits for a better source.

## Coverage is the problem, not accuracy

When a website finder fails, it almost never hands you the wrong company. It hands you nothing. The identity check below keeps the wrong ones out, so the number to watch is coverage: how many rows end up with a confirmed website. Work the cheapest source first. Search 1 is free and the most reliable for local businesses, so it goes first. Search 2 only runs on rows that are still missing.

## The two searches

**Search 1, local business:** `"Company Name" City site:bbb.org`

The BBB (Better Business Bureau) profile lists the website, owner, address and phone in one page. Accept its listed website when the BBB address matches the source row. This path does not need a domain score.

**Search 2, everyone else:** `"Company Name" City State`, or `"Company Name" what-they-do` when you have no town.

For Search 2, score each result domain: +3 if the company name is in the domain, +2 if the result mentions the row's city or state, +2 if several results point to the same domain, and -10 for a directory or social site. A score of 5 or more makes it a candidate, not a confirmed website. Before accepting it, check that the official site or BBB profile matches the row's city or address, or independently matches a known company identifier from the source row such as its owner or phone number. A name match and repeated results alone never pass. If neither path passes after two searches, write "no website" and hold any candidate for a hand check. That's the [fork in the road](#/l/e97cc7df69): accept the BBB website when its address matches the row, or accept a Search 2 candidate when both score and identity check pass. Otherwise the row waits without a website.

When our automated version ran it on 15 local businesses, it found a website for 12, which is 80% coverage. The cost per lead was a fraction of a cent (check your plan's rate). Typed into Google by hand, it's free. Two of the three misses had no website at all. Leave a miss as "no website." It can stay on your list as name plus type (the minimum record in [Find the directory for your market](#/l/cc369f51a6)), and later you can try the owner's name plus the company name.

## What it looked like on real companies (Oct 20, 2026)

* `"Tolerance Masters" Circle Pines MN` put **tolerancemasters.com** first.
* `Savannah website` returned the City of Savannah, a shoe store and a university. Adding what they do, `"Savannah Company" precision machining CNC`, put **savannahprecisionmachining.com** first. That's a name match with no town to confirm, so I hold it for a hand check instead of accepting it.
* `"Noron Precision Machining" California` returned only directories, so that row became "no website."

![Website finder results](img/d55b3779/df1e3900073848b8bda47f5af28fe4d0.webp)

Website finder results

## Never search these

* `Company website` with nothing else: too many namesakes
* `Company .com`: the dot confuses search engines

## Scoring 500 rows by hand?

Scoring 500 rows by hand? Run the same prompt over the whole sheet with the free batch runner. It never pays twice for a row.

## Let Claude Code run it

Paste this into Claude Code with your CSV attached:

Copy

```
For each row, find the company's official website. Search 1: "{company}" {city} site:bbb.org.
Accept the BBB-listed website if the BBB address matches the row; no score is needed for this path.
Search 2: "{company}" {city} {state}, or "{company}" {what they do} if there is no city.
Score Search 2 domains: +3 name in domain, +2 city or state in the result, +2 repeated,
-10 directory or social site. Treat 5+ as a candidate. Accept a Search 2 candidate only if
the official site or BBB profile also matches the row's city or address, or independently matches
a known owner or phone number from the source row. A name match plus repeated results is not enough.
After 2 searches, write "no website" if neither path passes and hold any candidate for a hand
check. Never guess {company}.com. Return website, confidence, and the evidence URL.
```

## Related

* Before this: [Find the directory for your market](#/l/cc369f51a6), where the names come from
* Next: [Reverse-engineer a market from one person](#/l/ecf2004590)
* When there's still no website: [Advanced](https://www.skool.com/legion/classroom/dc433b6d), where this lesson's stop rule is the one the local track uses
* Back to [Build your list](https://www.skool.com/legion/classroom/d7d98a18)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the company row and both searches you ran.

### tam mapping: the whole market, off their own sites

Lesson id 47af4e09ee. Source: https://www.skool.com/legion/classroom/d7d98a18?md=80a4726e2bb74cb5ac5e9705b8816633

Outcome: the long version of the X article (https://x.com/MitchellKeller_/status/2115855633908138212). the article covers the why. this lesson covers the how: prompts, search strings, the checks, and the code …

the long version of the X article (<https://x.com/MitchellKeller_/status/2115855633908138212>). the article covers the why. this lesson covers the how: prompts, search strings, the checks, and the code is attached.

the old way was pulling 50k companies from data provider one, then two, then three, and still missing everyone who isn't in a database. your competitors are pulling from the same databases. the new way is one map built off the companies' own websites

we mapped 1.16 million companies that won government contracts in about 4 hours, from over 600 sources. the scraping ran through boat.dev, which works out to about 180,000 companies for $120, plus whatever you spend on people data

the order: signals and a company tam, then dedupe, websites, pull everything off the site once, size, score, contacts on linkedin, contacts off linkedin, then send

![tam-01.png](img/2e000207/11951f732fbe4a1693f84311a9aeef01.webp)

tam-01.png

### 1. two buckets from day one

keep signal data and the company tam separate. signals pile up over time, so matching should be a script that runs from signal to company, not something you redo by hand every month. feed the company tam from more than one source, because one source always misses people. live data and job based sourcing are your big winners

gov example stack:

* federal awards: usaspending.gov award search, filtered to contracts, your agencies and NAICS or PSC codes. export the CSV, or automate it with the free API at api.usaspending.gov
* sam.gov for entity registrations (unique entity id, cage code, registered address)
* state and local: search `"[state name] procurement portal"` or `"[state name] bid awards"`. city and county bid tabulations are almost never in a database, which is exactly why you want them
* competitor users: case study pages, logo walls, and job posts that name the competitor's tool

### 2. the people search trick

run a keyword search over linkedin people data (headlines, about, experience) and reverse out to the companies they work at. you aren't emailing these people, they're how you find the companies

Copy

```
("government contracts" OR "public sector" OR "SLED" OR "municipal" OR "GSA schedule" OR "prevailing wage")
AND (estimator OR "project manager" OR "contracts manager" OR "bid coordinator")
```

group by current company, dedupe, push into the tam. it works anywhere a job only exists at the kind of company you want. paint shops? search spray booth operators

related: [Reverse-engineer a market from one person](#/l/ecf2004590)

### 3. directory reverse search

take a company you know is a fit and find every place its name or site shows up. companies get listed next to similar companies, so one known fit hands you a directory full of more

Copy

```
"Smith Paving" -site:smithpaving.com
"smithpaving.com" -site:smithpaving.com
"Smith Paving" (directory OR "member list" OR "vendor list" OR "contractor list")
"Smith Paving" "Springfield" (association OR chamber OR "approved vendors")
```

directories worth checking: sam.gov entity search, sec edgar, thomasnet, getlatka, clutch, g2, crunchbase, bbb.org, state contractor licensing boards

paste this into any model with web search:

Copy

```
You are helping me find directories and lists that contain companies like this one.
Known company: {company_name}
Website: {company_website}
What they do: {one_line_description}

1. Search the web for pages that mention this company or link to its website, excluding the company's own site.
2. Keep only pages that list several companies, like directories, association member lists, vendor lists, award lists, licensing databases or "top companies" roundups.
3. For each one return: the directory name, the URL, roughly how many companies it lists, whether it can be filtered or exported, and the exact search query you used to find it.
4. Then suggest five more queries I should run to find similar directories for this market.
Only include pages you opened and confirmed list this company or companies like it.
```

run it on five or ten of your best customers, not one. the directories that come up more than once get scraped first

related: [Find the directory for your market](#/l/cc369f51a6)

### 4. dedupe the whole tam, not source by source

match on the normalized name plus address (lowercase, strip punctuation, strip inc, llc, corp, co), the root domain, the linkedin company url and the google maps place id. for gov, add the sam.gov unique entity id

don't drop a company because it has no linkedin. data not on linkedin is roughly a 3.2x increase in reply rate

### 5. the website finder, cheapest step first

award data gives you names and addresses, no websites. no website means no domain, no stack, no emails

1. **use what you have.** free. pull domains from your crm or an earlier source first
2. **guess the domain.** free. "Smith Paving Inc" becomes smithpaving.com, smithpavinginc.com and smith-paving.com. check dns, read the homepage, and only match if the page shows the name and location. all 1.16M ran this way and got 251,397 matches
3. **google maps.** about $25 a month for 300k lookups. on 136 companies where we already knew the site, maps returned a website for 113, 54 passed the check, and 53 of those 54 were right. run it through an actor on rapidapi or the places api (new google cloud accounts get $300 in credits)
4. **google search, only where maps missed.** about $0.15 per 1,000 searches
5. **scrape the confirmed sites.** free. we scraped 248,751 sites for linkedin pages, contact pages, emails and phones

the attached `company-find-domains.zip` is a domain finder workflow (trigger.dev plus serper for search). bring your own serper key

related: [Find any company's website with two searches](#/l/60f4a1f5c7)

### 6. the check is the part that matters most

![tam-website-finder.png](img/2e000207/7050e08bfc6a4af3bdee4c027c6ff6e2.webp)

tam-website-finder.png

a url is a guess until you verify it. parked domains and totally different businesses sit on a lot of names. every site gets same company, different company or unsure. it cost us $0.54 to check 17,160 sites

Copy

```
Here is the homepage text (and contact page text if needed) of a website, and a government contract record.
Contract: {recipient_name}, {recipient_address}
Homepage: {homepage_text}
Is this website the same company that won this contract? Answer same company, different company or unsure, then give one sentence of reasoning.
```

result: 294,739 with a website, 133,483 confirmed, and 49,277 caught as the wrong company. that's 49k bad rows that would've gone straight into a campaign

### 7. the dns waterfall, free, before any ai

once you have the domain, dns tells you a lot for free: who hosts their email, which tools they've verified on the domain, whether they send transactional email, and whether the site is live. the full script is attached (`dns-waterfall-pack.zip`). no api keys, python and one dependency, and 20 domains run in about 3 seconds

Copy

```
pip install -r requirements.txt
python dns_waterfall.py my_domains.csv out.csv --workers 64
python dns_waterfall.py my_domains.csv out.csv --retry-errors
```

the layers:

1. **mx**: google workspace, microsoft 365, a secure email gateway (proofpoint, mimecast), self hosted or no mx. a gateway means cold email gets filtered, and no mx means you can't reach them by email
2. **txt**: verification tokens left behind when they signed up for a tool. a token is evidence they have an account
3. **spf**: every service allowed to send as them. sendgrid, postmark, mailgun or ses means their product emails its users
4. **live site**: does it resolve, does it load, and where does it end up

rules that matter:

* an `error:` lookup is unknown, not clean. rerun with `--retry-errors`
* a missing signal proves nothing. only tag yes from a signal, never tag no from its absence
* `redirect_off_domain = true` means a rebrand, a parked page or a for sale page. check `final_url` first
* measure every layer against labels from your own list. `calibrate.md` and `lift.py` in the zip show how

from the saas run, which ended with 46k qualified saas companies: free checks first and the model last. the free sweep cost under $0.01 per 1,000 domains, and the model about $0.30 per 1,000 companies. a strict prompt built from reviewed false positives threw out 46% of a first pass's yeses (staffing firms, installers and manufacturers that sounded like software). the best free rule was a demo or trial page AND an integrations page: 24 of 24 correct on a 183 company holdout, but it only tags 13%. full write up: [the saas data drop](https://www.skool.com/legion/we-ran-a-saas-finding-bot-over-188948-domains-free-checks-first-the-model-last)

the same trick works for ecom: check for pages every store in the niche has, like /shipping or /order-status. if they're there, the row qualifies for free. tech stack doesn't equal company type, because plenty of agencies and logistics firms build on shopify

want more on sweeping big domain lists (dead, parked, redirected, plus pricing, login, careers and ats pages)? `fast-domain-triage.zip` is a local node tool for 1,000 to 50,000 domains, and it's free

**treg for extra data:** for firmographics, hiring and headcount, local business data or web search on top, treg (treg.to) gives your agent one key to thousands of data endpoints, and you pay per call instead of a seat at each provider

### 8. pull everything off the site once

1. social links, for linkedin
2. addresses and unique addresses
3. as much homepage text as you can, because that's what you qualify on
4. team page, 5. careers page, 6. founded date from the footer plus the wayback machine, 7. locations or franchise page, 8. emails, 9. clear full names (not from testimonials)

paths to try in order, keeping the first real page:

* team: /team, /our-team, /about, /about-us, /leadership, /staff
* careers: /careers, /jobs, /join-us, /employment
* locations: /locations, /our-locations, /service-areas, /franchise
* contact: /contact, /contact-us
* nothing hit? check the nav and footer links, then /sitemap.xml

go free first with crawl4ai locally and plain http. if the homepage comes back under 600 characters, it's usually js loaded, so send it to context.dev (member code LEGION50OFFCUSTOM gets 50% off any plan for 6 months)

names prompt:

Copy

```
From this page text, list the full names of people who work at this company, with their title if it's stated.
Only include people the page clearly says work here.
Do not include names from testimonials, reviews, case studies or quotes from customers.
If there are none, return an empty list.
```

company type prompt:

Copy

```
Here is a company's homepage text: {homepage_text}
Pick the one company type from this list that fits best: {your_tag_list}
Return the tag and the sentence from the homepage that made you pick it.
```

**where to run it:** boat.dev for agentic jobs, since it spins up full vms in parallel. about $120 for site extractions on 180,000 companies. for simple fetches, cloudflare workers do the same thing cheaper. fallback is browser use inside a boat vm, or context.dev when you need it fast.

related: [Scraper Pack](#/l/38a9fc6697), [Maximize Google data](#/l/f403bc6a06)

### 9. size, then score

size clues, waterfalled, because none is reliable alone: contract size, wayback first capture (`web.archive.org/cdx/search/cdx?url=theirdomain.com&limit=1`), whether they need a physical facility, domain age from whois, a locations or franchise page, how much they're hiring, and funding and headcount from linkedin. ecom: ads live for 90+ days means they're spending

Copy

```
site:theirdomain.com "new location" OR "now hiring" OR "expansion"
site:theirdomain.com intitle:careers
"Smith Paving" "employees" -site:linkedin.com
"Smith Paving" ("awarded" OR "contract") site:.gov
```

score: test your engine on closed won and booked calls first. if it doesn't rank your real winners near the top, it isn't ready. for gov, hand them the next contract that looks like one they already won, and add proximity

related: [Qualify the next source](#/l/06312fa9f6)

### 10. contacts on linkedin, then off it

on linkedin: quick enrich (member code LEGION gets 30% off) in rounds (tier one titles, then anyone who works there), with ai ark and harvestapi as alternatives. regex the easy titles, and give the rest to a cheap model:

Copy

```
Company type: {company_type}. We sell: {what_you_sell}.
Here is a person's title and headline: {title}, {headline}
Are they a decision maker, a champion, or neither for this purchase? Answer with one word and one sentence of reasoning.
```

no qualified title but there's a person? keep them. one person beats none

emails: millionverifier, then catch alls through quick enrich and bounceban, then find with quick enrich, ai ark, trykitt or clay, then validate again. related: [The email waterfall](#/l/5d7c9f74b8)

off linkedin, where the 3.2x lives: the about page, google review replies (owners sign their names), bbb.org, yelp, the award data, public incorporation records, event and trade show lists, local news, and exa:

Copy

```
"Smith Paving" ("owner" OR "founder" OR "president") "Springfield"
"Smith Paving" site:bbb.org
site:instagram.com "company name"
Who is the owner of Smith Paving at 123 Main St, Springfield?
```

then guess and verify: known patterns for the domain first, then prospeo's open sourced pattern database, then first@, first.last@, firstlast@, flast@ and firstl@. save the winning pattern at the domain level, and cache everything in supabase, misses included

related: [Local businesses: from a map pin to the owner](#/l/14db7c5ab1)

### 11. before you send

every variable gets normalized and grammar checked before approval. no first name? fall back to {COMPANY\_NAME} team. "SMITH PAVING INC." screams machine

### in the zips

* `dns-waterfall-pack.zip`: the free dns waterfall script, sample in and out, calibration steps and the lift script
* `fast-domain-triage.zip`: a bulk domain health and gtm signal sweep (node)
* `company-find-domains.zip`: a domain finder workflow (trigger.dev plus serper, bring your own key)
* `lead-waterfall-skills.zip`: agent skills for lead waterfall processing and scrubbing a list before it goes into your sequencer
* `gov-contract-winners-code-only.zip`: the gov contract winners code with no data: the website finder, the free domain guesser and its judge prompt, the icp prompt builder and the filter skill (the data itself is in free data drops)

### Reverse-engineer a market from one person

Lesson id ecf2004590. Source: https://www.skool.com/legion/classroom/d7d98a18?md=35be921d20a94e20ae4091c19ab28d59

Outcome: you'll have a list of companies built from the people who work there, plus the job titles and words your market uses.

**When you're done:** you'll have a list of companies built from the people who work there, plus the job titles and words your market uses.

**Do this now:** write down one job title that only exists inside your market. Run `site:linkedin.com/in "that title" -jobs` and note the employer in each of the first 10 results in a sheet, plus any title words you hadn't heard before.

## When to use this

Some markets hide. There's no directory, and the industry labels in databases are a mess.

Follow the bees home to find the hive. Here the bees are people with titles only your market has. A PCB (printed circuit board) engineer works at a company that builds circuit boards. An associate attorney works at a law firm. A senior tax accountant works at an accounting firm.

Find the people first, then their employers, and you've got your company list.

![One title points to one market](img/9c7589d1/86e26d6e97334b53accd8a96a0d45f09.webp)

One title points to one market

![From one title to a company list](img/9c7589d1/cd6874554f8b4741874e39801227365e.webp)

From one title to a company list

## Step 1: search the title

`site:linkedin.com/in "SMT process engineer" -jobs`

**SMT** means surface-mount technology, the machines that place parts on circuit boards. The `-jobs` drops job postings.

Each result title reads `Name - Title - Company`. You want the company, not the name.

## Step 2: sort the employers

I ran it on Oct 20, 2026. This came back, with people's names hidden:

![Employers behind 10 SMT engineers](img/9c7589d1/a942c808cce34ba399e0fb822c1631cc.webp)

Employers behind 10 SMT engineers

Four were contract electronics manufacturers I'd keep: Sonic Manufacturing Technologies, Qualitel, AmTECH Microelectronics and SMC Integration Solutions. One more needs a check.

Two I'd cut: one builds its own products and one is in India. Three results didn't name an employer, so I'd open those profiles. Keep or cut is a [fork in the road](#/l/e97cc7df69): write the rule before you sort, so you judge every employer the same way.

The same move works in other markets. `site:linkedin.com/in "senior tax accountant" CPA Ohio` returned people at accounting firms like Sikich, plus one at Humana, a health insurer. Cut Humana, keep the firms.

**For local services, follow the people who must be on site.** Property managers, regional managers and district managers are location based: they need to be on site. So reverse out from the property manager to the business and its portfolio, and match where they are to the area you sell into. That's how you know who to target in which area. One member scraped everywhere and found only 200 manufacturers working with distributors, which was wrong. Another reversed out from job titles, LinkedIn about sections, experience and bios, and found 40,000 companies.

## Step 3: learn the market's words

Pick two or three companies you'd love as customers. Pull every employee you can find:

`site:linkedin.com/in "Sonic Manufacturing Technologies" -jobs`

At two of those shops, the titles were Program Manager, Buyer, VP Engineering Services, Production Manager, Quality Engineer and Industrial Process Engineer.

Use those titles as your people filters, and the words in their headlines as your company keywords.

Download the example sheet. Research each employer with the [by-hand research steps](#/l/5a9350afb5); the package will add the remaining outputs when it lands in the toolkit.

**Post it:** share your market pick in the Legion community and get feedback before you build the full list. Copy this:

Copy

```
My market:
The title I searched:
Employers I kept, and one I cut with why:
Titles I found at my best 2 or 3 companies:
```

## Let Claude Code do it

Copy

```
I sell to [market]. The title only this market has is "[title]". Search
site:linkedin.com/in "[title]" -jobs, read the employer from each result title,
and look up what each employer does. Keep companies that do [what your buyer does]
in [country]. Then pick the 3 best and list every job title you can find there.
Return: company, website, why kept or cut, and the title list.
```

## Related

* Before this: [Turn Google into a list-building database](#/l/70d79dbb4f)
* If your market does have one: [Find the directory for your market](#/l/cc369f51a6)
* Turn the employers into websites: [Find any company's website](#/l/60f4a1f5c7)
* Use the titles and words in your offer: [Build your offer](https://www.skool.com/legion/classroom/9061eeff)
* Next: [Start from five companies you handpick](#/l/abc97c8f1f)
* Back to [Build your list](https://www.skool.com/legion/classroom/d7d98a18)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste your title, the dork you ran and the employers you got.

### The list-building stack, in order

Lesson id 3c2e6afe3a. Source: https://www.skool.com/legion/classroom/d7d98a18?md=cd47f7167cc547e3b65ee2224c70beae

Outcome: you'll have your own list build written as ten steps, each with the tool you'll use and the rule that stops it.

**When you're done:** you'll have your own list build written as ten steps, each with the tool you'll use and the rule that stops it.

**Do this now:** open your offer and the segment you're going after. Under it, write the numbers 1 to 10 from this page. Next to each, write the tool you will use. Where you don't have one yet, leave it blank.

## The picture

Think of a kitchen line. The produce gets washed before anyone chops it, and the expensive protein is cooked last, only for orders that came in. Our list build runs the same way: free and cheap steps first, paid steps only on rows that survived the earlier ones.

Every campaign we run follows the same contract. It's a written order of steps, and each step has a tool, a check and a stop. The lessons before this one teach the skills. This one lays the steps out in the order we run them.

Anything in a step marked **stop** waits for a person before the list moves on. That's the [fork in the road](#/l/e97cc7df69) with a human at it.

## The ten steps

**1. Source the list.** Pick the direction first: company-first or person-first. Company-first sources are a Google Maps pull for local businesses, DiscoLike lookalikes, AI Ark company search, a public directory, or one of our named-source scrapers. Person-first sources are LinkedIn post engagers, titles, or newly hired people. Keep every raw row. Record the source, the row count and how many rows were duplicates or malformed. See [Find the directory for your market](#/l/cc369f51a6) and [Maximize Google data](#/l/f403bc6a06). The choice between sources is in [Pick your source](#/l/2f2fca5880).

**2. Fill in company information.** Check your own database first. For fields still missing, use free LinkedIn company data. After that, use the enrichment library. Record the fill rate for each field before and after. Don't guess a provider when none fills the gap.

**3. Filter with rules, not a model.** Remove companies that fail a scriptable test: employee count, geography, funding, anything a script can check. Every removed row gets a recorded reason. Nothing disappears without one.

**4. Qualify with a locked AI prompt.** For companies with thin descriptions, fetch the homepage text first (search and fetch tools are in [Maximize Google data](#/l/f403bc6a06)). Then tune a qualification prompt on batches of 10, fix what it gets wrong each round, and stop after two rounds in a row with zero corrections. A person approves it. Then lock the prompt and run it over the list on a cheap model. Every company ends with a verdict and a reason. This is layer 1 of the [four-layer list](#/l/c77138d64f). **Stop:** no locked prompt, no run.

**5. Approve the people filters.** Write the titles to include and the words to exclude. Run the search on a sample three times and adjust. Write down how many people you expect and what it will cost. **Stop:** nothing paid runs for finding people until you've said yes.

**6. Find the people.** Check your own database first, free. Then run QuickEnrich employee search. Run AI Ark people search only for companies that still have fewer than five qualifying people. We keep at most five per company. A list over 5,000 companies flips to one person per company, any current employee, and the copy says so. Count the results with a script, not by eye.

**7. Research the companies still missing people.** For companies that came back empty, there is an optional parallel research pass. You can skip it. If you skip it, write down that you chose to.

**8. Check each person still works there.** Search Google for the name and company (RapidAPI Google Search). Only when the result is inconclusive, fetch the profile page with TinyFish. Each person ends as yes, no or unknown. A changed title at the same company is a yes. Unknown keeps the row. No row is ever deleted at this step.

**9. Find and verify the email.** Check your own database, then run the finders in order and verify every address. Catch-alls get their own check. The order, prices and stop rules are in [the email waterfall](#/l/5d7c9f74b8). **Stop:** the spend cap. Our default is $60 per campaign.

**10. Add campaign enrichments, then check the whole list.** Run the enrichments your copy needs, each with a fallback line so no variable reads wrong. Then run the final checks: required fields, duplicates, employment status, email status, suppression and variable completeness. We cap contacts at five per company. A grade of F on the scorecard stops the list for a person to look at it.

## What we don't use

* Serper and Apify. We retired both.
* Brave Search. We never used it.
* Kitt as an email finder. We ruled it out of the order.
* Clay for company data or people search. It's retired.

If you find an older page that names one of these, trust this page.

## Refill when it works

A list that works runs out. When a winning campaign has half its list left, start sourcing the next batch right then, and write down which sources you've already used up so the next pull skips them. Don't wait until 70% is sent.

## Your turn

You wrote the ten steps with your tools. Pick the first step where your tool cell is empty. That's the lesson to open next.

**Post it:** share your ten steps in the Legion community. Copy this:

Copy

```
My market:
Source (step 1):
Qualification question (step 4):
Titles I include and exclude (step 5):
Where my list loses the most rows:
The step I have no tool for:
```

**COMPANION:** [End to End Walkthrough of My Agent-Driven GTM Workflow](https://www.youtube.com/watch?v=29jk1glg72w&t=883s), from 14:43: the quality gates in front of the sequencer.

## Related

* Before this: [The four-layer list](#/l/c77138d64f)
* Next: [Maximize Google data](#/l/f403bc6a06)
* Your offer and its variables: [Build your offer](https://www.skool.com/legion/classroom/9061eeff)
* Back to [Build your list](https://www.skool.com/legion/classroom/d7d98a18)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the step you can't name a tool for.

### Maximize Google data

Lesson id f403bc6a06. Source: https://www.skool.com/legion/classroom/d7d98a18?md=4cd28a952db34804b2b8b259c1c7e102

Outcome: you'll have a Maps pull for one category and one city, a website or an honest miss on each row, and a plan for finding the owner.

**When you're done:** you'll have a Maps pull for one category and one city, a website or an honest miss on each row, and a plan for finding the owner.

**Do this now:** pick one category and one city. Write them down. Then write the one title you want on every row: owner, founder or principal for a small local firm. Everything below finds that person.

## The picture

Google is three different tools in one trench coat. **Maps** is the phone book: every business at a street address. **Search** is the librarian who has read every public page. **A listing page** is a business card: name, phone, site, nothing about who runs the place. You use the phone book to find who exists, the librarian to confirm who they are, and you walk to the door to find the person.

## What Google gives you, and what it doesn't

A Maps listing gives you a business: name, address, phone, website, rating, review count, coordinates, category and a place ID. It does not give you a person. For a campaign that needs a named buyer, find the person. At small owner-run brands, the founder often reads `hello@`, `info@` or `support@`; run those role inboxes in their own campaign alongside the founder email.

Search gives you pages: a company's own About page, a BBB profile, a state filing, a directory entry. Pages can name the owner. Search doesn't hand you the owner. You read the page.

## Source 1: Maps, for any business that has a place

We pull Maps through the RapidAPI Maps Data API with our own key. The calls we use are a text search (`searchmaps`), a search around a point (`nearby`), a single business by place ID (`place`) and a zip or address to coordinates lookup (`geocoding`).

Steps for your 50-row test:

1. Search your category in one city. Use overlapping nearby areas so a business on a border isn't missed.
2. Keep the place ID, name, category, address, website, phone and the date you pulled it.
3. Dedupe by place ID first. Chain locations that share a website stay separate accounts. Same-name rows in one city stay separate until the address or phone confirms they're the same place.
4. **Qualify before you spend.** Maps returns thousands of rows for a category and most won't fit. Read 10 rows, mark each yes or no with a reason, fix the AI prompt, and run the next 10. Stop when two rounds in a row need no corrections. Then run it on the rest. Everything after this costs money, roughly $0.10 to $0.30 a contact for owner and email lookups, so a bad row costs you at every step.

Check the terms of the data you use. Google's terms limit scraping and redistributing its data, so we teach the method and the tool and don't hand out scraped files. Run your own pull with your own key.

**Free option:** open places data from Overture (BrightQuery is one source) is free. It is Overture's data, not Google Maps data, so you don't pay and you don't touch Google's terms. The toolkit download isn't on Skool yet, so there is no link.

## Source 2: Search, for websites and pages

Search has a job at four points in the list build. All of them use Google-backed search so the `site:` operator works.

* **Find a business's website.** The two-search method in [Find any company's website with two searches](#/l/60f4a1f5c7). Search 1 is `"Company Name" City site:bbb.org`. Search 2 is `"Company Name" City State`. Score the results and check the address. On 15 local businesses we found a website for 12 of 15, and 3 of 15 had a BBB page.
* **Find the list itself.** The dorks in [Turn Google into a list-building database](#/l/70d79dbb4f) and the directory searches in [Find the directory for your market](#/l/cc369f51a6).
* **Find the owner on a page.** About, Team, a BBB profile or a state filing.
* **Check someone still works there.** Search the name and company, and fetch the profile page only when the snippet isn't enough.

Which tools we run for those searches:

* **RapidAPI Google Search** is the first hop. It's Google-backed, so `site:` works, and it costs $0.00015 a request.
* **TinyFish search** is the second hop, used when the first comes back empty or errors.
* **Keenable** is the search we hold credits for and use alongside the other two.
* **TinyFish fetch** opens the page. It's free inside 150 URLs a minute and 1,000 a day.

We don't use Serper, Apify or Brave Search. If a search tool stops understanding an operator, test each operator on the tool you use before you build on it.

Searching by hand is free. Use the tools when you have more than a few dozen rows.

## From a pin to a person

This is the owner flow for a local list. It runs the free steps first and pays only for the rows that are left. We built it merging two real flows: a local services campaign and a data brokering contract.

1. **Reuse your own records.** A hit under three months old is still verified before you use it.
2. **Website.** Use the Maps website if it matches the business and address. If it's missing or wrong, search BBB, then the business name with city and state. If no official site is confirmed, write `no website found` and hold the row. A paid site finder, about $0.30 per 100 rows, runs only on rows that already passed the Maps fit screen, and only inside your spend cap.
3. **Fit check.** Read the homepage and save a `fit_reason` with the quoted line and the URL.
4. **Owner on the site.** Read the About or Team page by hand or scrape it.
5. **Email on the site.** For a named owner, check the contact and team pages with a plain page fetch. Keep role inboxes in a separate list.
6. **Owner discovery, only if you still have no owner.** It searches BBB, the state business filing, the site and LinkedIn, and returns name, title, source and confidence. Our setup runs about $0.40 per 100 rows. If it finds someone new, go back to step 5 before paying for an email finder.
7. **People finder, only if you have a name and no verified email.** QuickEnrich, then AI Ark. Verify every address. The order, prices and stop rules are in [the email waterfall](#/l/5d7c9f74b8).

Put a spend cap on the whole run before the first paid call.

## When the owner isn't on LinkedIn: crawl first, then search

Most small businesses have no LinkedIn page for the owner. On a call with a small-business outreach client, we walked the order we use when the owner can't be looked up by profile. QuickEnrich runs first because it's the cheapest lookup that works. When it misses, the free steps come next and the paid ones come last.

1. **Crawl the site for free.** On that call we put it at roughly 70% of websites crawled end to end for free, with about another 15% handled by Cloudflare's crawl endpoint. Heavier scrapers come last, only for the pages those two can't open. These are figures from the call, not a measured run.
2. **Decode the emails on the page.** Emails on a page follow a uniform pattern, so a short script with a pattern match (a regex) pulls them out. Keep named-person addresses apart from role inboxes.
3. **Find the pages that carry a name.** Look through the sitemap and the links from your crawl for team pages, our-story pages and team blog posts. Have AI pull out a full name and whether the page says owner or founder.
4. **Check the social links you captured.** Instagram and TikTok pages often list an email. They're hard to access, they cost extra, and they're a last stop.
5. **Search Google for the owner.** Search for the founder or owner of the domain with RapidAPI Google Search, then TinyFish to open the page. Domain registration records sometimes carry a public name. This is the last place we look for a name.
6. **Guess the email, then verify every guess.** With a full name and a domain, run the common formats in order of how common they are and verify each one. On the call we put it at about seven verifier calls per valid email, and a verification costs much less than a finder lookup. A wrong name is cheap here: if the guess never verifies, you spend a few verifier checks and move on.

A name found this way still follows the owner rules below. A dated page or a current profile counts. A name with no source doesn't.

One more thing from that client's first send: a 3.8% bounce rate on day one. The reason was invalid addresses in a list that had been merged from several sources. Re-verifying it cut roughly 40,000 rows to about 27,000 good emails. Verify the whole list before the first send, whoever supplied it.

## Rules that decide who counts as the owner

* **Confirm they decide for this location.** For a company-owned branch, a verified company-wide owner can count. For a franchise, check local ownership.
* **Confirm they still work there.** A dated source or a current profile role. A name on an old page isn't enough.
* **No guessing.** If you can't find a current person, write `no_current_person` and hold the row. Don't invent an owner or an email.
* **A business phone is not the owner's direct line.** Never describe it that way.
* **Hold ambiguous aliases.** `owner@` waits until you know who reads it.
* **Role inboxes are their own list.** Only if your policy allows it, and never mixed with named owners.

Add three columns: `owner_name`, `owner_title`, `owner_source`. A row with no source isn't an owner.

## What to measure

We don't have an end-to-end owner run at volume, so we can't tell you "8 of 10 rows end with a verified owner email." Measure yours. Start with 50 Maps rows, drop clear mismatches, resolve websites, run the free site steps on the survivors and count how many have a name and how many have an email tied to that person. Write the numbers down.

**Post it:** share this in the Legion community. Copy this:

Copy

```
Category and city:
Places pulled:
Kept after qualifying:
Websites found: __ out of 50
Named current owners found: __
Verified named emails: __
Where it broke:
```

**COMPANION:** [How I Build Local Lead Lists: Prospecting Walkthrough](https://www.youtube.com/watch?v=u0vUH3BFyj4), on Mitchell's channel.

**COMPANION:** [Using Google Boolean Search For Free B2B Leads (4 Ways)](https://www.youtube.com/watch?v=1LoLysfmnR4), on Mitchell's channel.

## Agent prompt

Paste this into Claude Code before your 50-row test.

Copy

```
Help me run a 50-row Maps test for {category} in {city}. The title I want on
every row is {owner, founder or principal}.
1. Search with overlapping nearby areas. Keep place ID, name, category,
   address, website, phone and the date pulled. Dedupe by place ID.
2. Qualify 10 rows at a time, yes or no with a reason. I fix the prompt, then
   you run the next 10. Stop tuning when two rounds in a row need no
   corrections, then use the settled prompt to qualify every remaining row
   before moving to step 3.
3. For each kept row, confirm the website or write "no website found" and
   hold the row. Save a fit_reason with the quoted line and the URL.
4. Look for the owner on the site first (About or Team page), then BBB and
   the state filing. Fill owner_name, owner_title and owner_source. A row
   with no source isn't an owner, and a name on an old page isn't enough:
   confirm they still work there with a dated source or a current profile.
   For a franchise, check local ownership. No current person: write
   no_current_person and hold the row.
5. Keep role inboxes in a separate list.
6. Count: places pulled, kept, websites found out of 50, named current owners,
   verified named emails, and where it broke.
Never invent an owner or an email. If you guess an email from a name and the
domain, verify every guess. Stop before any paid call and show me the cost
against my spend cap. Use no em dashes.
```

## Related

* Before this: [The list-building stack, in order](#/l/3c2e6afe3a)
* Full local method with coverage counts: [Build your local track](#/l/14db7c5ab1)
* Owner-data playbook with agent prompts: Local business owner data
* Next: [Write the copy](https://www.skool.com/legion/classroom/39acafba)
* Back to [Build your list](https://www.skool.com/legion/classroom/d7d98a18)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the row you can't resolve.