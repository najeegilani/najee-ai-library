Title: Mitchell Keller on X: "How to find every company and contact in your entire market" / X
URL: https://x.com/MitchellKeller_/status/2115855633908138212

****Short answer:**** stack several company sources, reverse search the directories your known companies sit in, dedupe the whole list, find every website, pull everything off each site once, qualify by size, score, and only then waterfall your contact data. Below is every step with the exact sources, search strings and prompts, shown on government contractors.

The old way of TAM mapping was pulling 50k companies at a time from data provider one, then data provider two, then data provider three, and still missing whoever wasn't in their databases. Your competitors were pulling from the same databases too.

The new way is one map built off the companies' own websites. We mapped 1.1 million companies that won government contracts in about 4 hours, from over 600 sources. All the scraping runs through boat.dev for next to free, so you can do about 180,000 companies for $120, plus whatever you spend on people data.

Here's how I do it now. I stack company sources, dedupe them, find every website, pull everything off those websites once, qualify and score the companies, and only then go get contacts. This is the map I drew on a whiteboard for a team selling into government, and I'm going to walk through it in the same order I drew it. Each section starts with the rule that works for any market, and then I show it on government contractors so you can see what it looks like with real sources.

[![Image 1](https://pbs.twimg.com/media/HV0HWtbWwAEoGJw.jpg)](https://x.com/MitchellKeller_/article/2115855633908138212/media/2115855486666850305)

### 1. Start with signal data and a company TAM

Keep two buckets from day one. One is your signal data and the other is your company TAM. Signals build up over time and you want to reuse them every time you add net new companies, so matching should be a script that runs from signal to company instead of something you redo by hand each month.

Feed the company TAM from more than one source, because one source always misses people. Live data and job based sourcing are going to be your big winners.

For government contractors, here's what I'd stack.

Gov awardees

This is your base, because it's historical data on who already won government contracts, which means they're real sellers and not people who say they sell to the government.

For federal awards, start at USAspending.gov. Use Award Search, filter by award type (contracts), pick your agencies, and filter by NAICS or product and service codes that match what your customer cares about. You can download the results as a CSV, and if you want to automate it there's a free public API at api.usaspending.gov. The recipient name, recipient address and award amount on each row are what you'll use later for dedupe, websites and size.

Then go to SAM.gov. That's where the entity registrations live, with the Unique Entity ID, the CAGE code and the registered address, and it's also where contract opportunities and the old FPDS contract data now sit. The Unique Entity ID is the gov seller code I'll use in the dedupe step.

For state and local work, go to each state's procurement portal. Every state runs its own, so search for "[state name] procurement portal" or "[state name] bid awards" and look for the award notices or vendor lists. Cities and counties usually post bid tabulations and award results on their purchasing pages, and those are almost never in any database, which is exactly why you want them.

Competitor users

Find out who uses the tools your competitors sell and what the rest of their stack looks like. Look at your competitors' case study pages and logo walls, and look for job posts that mention the competitor's product by name, because a company hiring someone to run that tool is using it.

Historical SLED jobs

SLED is state, local and education. Past jobs at those buyers tell you which contractors have done that work before, and you'll find them in the same state and city award records from above.

Live job posts and the people search trick

Run a SLED or gov keyword search on all the people data you can get from LinkedIn, meaning headlines, about sections, experience and education, and then reverse out to the companies those people work at. You don't necessarily want to contact these people. They're there to help you find the companies.

The query shape looks something like this, run against the text fields in whatever LinkedIn people data you're pulling:

("government contracts" OR "public sector" OR "SLED" OR "municipal" OR "GSA schedule" OR "prevailing wage")  
AND (estimator OR "project manager" OR "contracts manager" OR "bid coordinator")

Then group the results by current company, dedupe the companies, and push them into the company TAM. You can do the same thing on live job posts with phrases like "government contracts" or "prevailing wage" in the description.

I bring up the people search trick all the time and almost nobody uses it. It works anywhere a job only exists at the kind of company you want. If I want to find paint shops, I look for spray booth operators and engineer the companies out from them, because nobody has a spray booth operator on staff unless they paint things.

Directories, found by reverse search

Take a company you already know is a fit and search for every place its website or name shows up. Companies are almost always listed next to similar companies, so one known contractor leads you to a directory, and that directory hands you dozens more you didn't have.

Search operators that work for this:

"Smith Paving" -site:smithpaving.com  
"smithpaving.com" -site:smithpaving.com  
"Smith Paving" (directory OR "member list" OR "vendor list" OR "contractor list")  
"Smith Paving" "Springfield" (association OR chamber OR "approved vendors")

Directories worth checking, depending on the market:

*   SAM.gov entity search for registered government vendors
*   SEC EDGAR for public companies and their filings
*   Thomasnet for manufacturers and industrial suppliers
*   GetLatka for SaaS companies with revenue and headcount
*   Clutch for agencies and service firms
*   G2 for software vendors and their reviewers
*   Crunchbase for funded companies
*   bbb.org for local businesses by category and city
*   State contractor licensing boards, which list every licensed contractor by trade

Here's a prompt you can paste into any model with web search to find the lists for you:

You are helping me find directories and lists that contain companies like this one.  
Known company: {company_name}  
Website: {company_website}  
What they do: {one_line_description}

1. Search the web for pages that mention this company or link to its website, excluding the company's own site.  
2. Keep only pages that list several companies, like directories, association member lists, vendor lists, award lists, licensing databases or "top companies" roundups.  
3. For each one return: the directory name, the URL, roughly how many companies it lists, whether it can be filtered or exported, and the exact search query you used to find it.  
4. Then suggest five more queries I should run to find similar directories for this market.  
Only include pages you opened and confirmed list this company or companies like it.

Run it on five or ten of your best customers, not one. The directories that show up more than once are the ones to scrape first.

Lookalikes plus IPC codes

Governing standards are almost always on a company's own website, so when you search website text for the codes and standards your best customers mention, you get lookalikes that are relevant instead of companies that just share an industry tag.

[![Image 2](https://pbs.twimg.com/media/HV0HCctWcAEG57u.jpg)](https://x.com/MitchellKeller_/article/2115855633908138212/media/2115855138581540865)

### 2. Dedupe across the whole TAM

Before you enrich anything, you absolutely must dedupe, and you do it across the whole TAM instead of source by source, because the same company will show up in your award data, your job data and your lookalikes under three slightly different names.

Match on these keys:

*   Normalized company name plus address. Lowercase it, strip punctuation, and strip suffixes like Inc, LLC, Corp and Co before you compare.
*   Website, cut down to the root domain.
*   LinkedIn company URL.
*   Google Maps place ID.

For government contractors, the Unique Entity ID from SAM.gov is a good extra key, since one contractor keeps the same one across every award.

Keep this heuristic in mind while you build: data not on LinkedIn equals roughly a 3.2x increase in reply rate. The companies and people you find off LinkedIn are where a lot of the edge is, so don't throw a company out of the TAM because it has no LinkedIn page.

### 3. How to get websites

To get data you need websites, so find them first. Waterfall in order of reliability times cost, which means the cheap and reliable step goes first and the expensive one only runs on what's left.

Start with Clearbit's free company name to domain lookup. Give it the company name and it hands back a likely domain.

Then run a DNS waterfall on the company name to find a website close to it, kind of like email guessing. Take "Smith Paving Inc" and try smithpaving.com, smithpavinginc.com, smith-paving.com, then .net and .us, and keep the ones that resolve and return a real page.

Then run a prompt to check the site is relevant to the contract they won, because a lot of names have a parked domain or a totally different business sitting on them. Something like this works:

Here is the homepage text of a website and a government contract record.  
Contract: {recipient_name}, {recipient_address}, {award_description}  
Homepage: {homepage_text}  
Is this website the same company that won this contract? Answer yes, no or unsure, then give one sentence of reasoning.

Last is Google Maps with company name plus address. That gives you full coverage. For Google Maps, use an actor on RapidAPI, or use the Places API on Google Cloud. New Google Cloud accounts get $300 in free credits, unless you're on the Google for Startups Cloud Program, which gives you more.

For a government contractor, the award record already gives you the name and address, so Google Maps catches almost anyone the cheaper steps missed.

[![Image 3](https://pbs.twimg.com/media/HV0HFNZWkAAtjGT.jpg)](https://x.com/MitchellKeller_/article/2115855633908138212/media/2115855186010738688)

### 4. What to do with the website

Pull everything once and document it into a flow. If you do it right the first time it gets really easy going forward, because every new company just runs through the same flow. Here's what I pull from every site:

1.   Extract all social links to get LinkedIn, so you get the company data.
2.   Extract addresses and unique addresses.
3.   Extract as much homepage text as you can. That's what you qualify on.
4.   DNS waterfall to find a team page or similar and extract it.
5.   DNS waterfall to find a careers page or similar and extract it.
6.   Extract the founded date from the footer and run the Wayback Machine on the rest.
7.   DNS waterfall to find if a locations page exists, a franchise page and so on.
8.   DNS waterfall to extract any emails with common email patterns.
9.   Extract very clear full names, using AI. They can't come from testimonials, case studies or reviews.

The DNS waterfall on a website works the same way it does on a domain. You try the common paths in order and keep the first one that returns a real page:

*   Team: /team, /our-team, /about, /about-us, /leadership, /staff
*   Careers: /careers, /jobs, /join-us, /employment
*   Locations: /locations, /our-locations, /service-areas, /franchise
*   Contact and emails: /contact, /contact-us

If none of those hit, check the links in the site's navigation and footer for those words, and check /sitemap.xml, which a lot of sites have and which lists every page.

Go free first with Crawl4AI running locally and plain HTTP pulls. Then go paid with context.dev, which I've been benchmarking and is the cheapest scraping I've found. I asked them to give my community a discount instead of taking their affiliate program.

My trigger for the next step of the waterfall is under 600 characters pulled off the homepage. If the free pull comes back with less than that, it's usually a site that loads its text with JavaScript, so it goes to the paid step.

For the names in item 9, keep the prompt strict:

From this page text, list the full names of people who work at this company, with their title if it's stated.  
Only include people the page clearly says work here.  
Do not include names from testimonials, reviews, case studies or quotes from customers.  
If there are none, return an empty list.

Then run a prompt on the homepage to find the most likely company type, based on the tagging system you use for your signals:

Here is a company's homepage text: {homepage_text}  
Pick the one company type from this list that fits best: {your_tag_list}  
Return the tag and the sentence from the homepage that made you pick it.

For government contractors that means knowing what they sell, like paving or HVAC or janitorial, because "sells to the government" doesn't tell you which contract they'd want next.

Run all of this scraping through boat.dev. It gives your agents sandboxes to run the scrapes in, and it costs next to nothing. You can literally run the website extractions on 180,000 companies for about $120, plus whatever you spend on people data.

[![Image 4](https://pbs.twimg.com/media/HV0HKX-WoAAiCMr.jpg)](https://x.com/MitchellKeller_/article/2115855633908138212/media/2115855274749632512)

### 5. Qualify by size

Once a company is in your segment, all you care about is whether they have money. Get as many size clues as you can and waterfall them, because no single clue is reliable on its own.

For government contractors, start with contract size, since the award amounts on USAspending.gov and the state records tell you a lot about how big a job they can handle. Then check these:

*   The Wayback Machine, to see how long the business has been around. You can see the first capture of any site at web.archive.org, or pull it in bulk with the free CDX API at web.archive.org/cdx/search/cdx?url=theirdomain.com&limit=1.
*   Whether the business needs a physical location, and whether they make things in the facility. A shop that fabricates or paints on site has real overhead and real equipment.
*   Domain age, compared against companies of the same type. You can get the registration date from a WHOIS lookup.
*   A locations page, a franchise page, or a chain listing more than one HQ address.
*   How much they're hiring on the careers page. That's common for local businesses, and a company hiring a crew of field techs is a different size than one hiring nobody.
*   Funding and headcount from LinkedIn data.

When funding and size aren't easy to find, the company blog is almost always the best place, because owners post about new trucks, new buildings and new hires there. Then try Google dorking, and then enrichment providers.

A few dorks I'd start with:

site:theirdomain.com "new location" OR "now hiring" OR "expansion"  
site:theirdomain.com intitle:careers  
"Smith Paving" "employees" -site:linkedin.com  
"Smith Paving" ("awarded" OR "contract") site:.gov

### 6. Score the companies

Your job is to build a scoring engine you're happy with. Ideally you test it on your closed won deals and booked calls first, then look at their websites and figure out the patterns, because if the engine doesn't rank your real winners near the top it isn't ready.

For government contractors, start with what they won before. Extract it and tag it from the historical data, including the contract type. Ideally you hand them a perfect contract off one they already won, so a paving contractor who won a city resurfacing job sees the next resurfacing bid in their area.

You can also match competitors off award winners. A regex pattern pairs the competition with each awardee, so you know who they're up against on the bids they care about. The only thing I'd add is proximity, by address or state, since a contractor two towns over cares a lot more about a bid than one across the country.

### 7. Build the contact data TAM

Now you have qualified company data and you need contact data. Every company with a LinkedIn gets a pass through LinkedIn first. Quick Enrich, AI Ark and HarvestAPI all work as a LinkedIn scrape. I can get my community a discount on Quick Enrich too, since I told them to skip the affiliate cut and give people a bigger discount.

Run Quick Enrich in rounds. Round one is your tier one titles. Round two is give me anyone that works there, with bulk pulls.

Then let AI decide who's a decision maker or a champion on the bulk pulls that aren't regex matchable on title and seniority keywords. A cheap model handles it fine. Your regex catches the easy ones, like owner, president, founder, CEO, general manager and estimator, and the model handles the rest with a prompt like this:

Company type: {company_type}. We sell: {what_you_sell}.  
Here is a person's title and headline: {title}, {headline}  
Are they a decision maker, a champion, or neither for this purchase? Answer with one word and one sentence of reasoning.

Local government contractors put titles on LinkedIn you'd never filter for. Someone will list themselves as the commercial HVAC guy.

No contacts? Pass the company to AI Ark while excluding what Quick Enrich already returned. If there's no qualified title but there's a person, keep them. One person is always worth contacting over none.

For emails, here's the waterfall:

1.   Validate any emails already pulled with MillionVerifier.
2.   Validate the catch alls with Quick Enrich, and fall back to BounceBan.
3.   Quick Enrich for emails.
4.   AI Ark for emails.
5.   TryKitt or Clay credits.
6.   Repeat the validation waterfall on those.

[![Image 5](https://pbs.twimg.com/media/HV0HMpXWEAAzMIb.jpg)](https://x.com/MitchellKeller_/article/2115855633908138212/media/2115855313777594368)

### 8. Not on LinkedIn

This is where the 3.2x lives. For government contractors, plenty of owners have no LinkedIn at all, so you go find them yourself, and because nobody else is doing that work your email is the only one in their inbox from someone who knows their name.

Start with where to find full names:

*   The website, in the founder descriptions and the about page you already pulled in section 4.
*   Google reviews. Owners reply to reviews and sign their names big time, and those replies come back with the Google Maps data you already have.
*   bbb.org. A business profile often lists the owner or principal by name.
*   The contract award data, which often has person names in it.
*   Local news about the company, using Boolean search queries.
*   An Exa search.

For local news, scope it to the town so you don't get every company with the same name:

"Smith Paving" ("owner" OR "founder" OR "president") "Springfield"  
"Smith Paving" site:bbb.org  
"Smith Paving" "Springfield" (news OR "ribbon cutting" OR "chamber of commerce")

For Exa, write it the way you'd ask a person, with the name and the address so it knows which company you mean:

Who is the owner of Smith Paving at 123 Main St, Springfield?

Exa is the best at that kind of search, because it's built to find the page that answers the question instead of the pages that repeat your keywords.

Then guess the email and check it with MillionVerifier. Start with the known patterns you've already saved for that domain. Outside of those, use Prospeo's email pattern database that they open sourced. Then use the common patterns in order, like first@, first.last@, firstlast@, flast@ and firstl@, and validate each guess before you move to the next.

When you find a pattern that works, save it at the domain level and add it to your company data, so the next person you find at that company doesn't need the guessing at all. Save and cache everything in Supabase, including the misses, so you never pay to look up the same thing twice.

### 9. The data you end up with, and how it gets processed

Every step above writes to one row per company and one row per contact. Here's what each field is, where it comes from, what happens to it, and why you keep it.

[![Image 6](https://pbs.twimg.com/media/HV0HQNSXsAAR-Nc.jpg)](https://x.com/MitchellKeller_/article/2115855633908138212/media/2115855374960013312)

Per company

*   Field: Company name | Where it comes from: Award record, directory, LinkedIn | How it's processed: Lowercase copy for matching, suffixes like Inc and LLC stripped, proper casing for sending | What it's used for: Dedupe key, {COMPANY_NAME} variable
*   Field: Unique Entity ID | Where it comes from: SAM.gov | How it's processed: Stored as is | What it's used for: Gov seller code for dedupe
*   Field: Address | Where it comes from: Award record, website, Google Maps | How it's processed: Standardized street, city, state, zip | What it's used for: Dedupe key, proximity scoring
*   Field: Root domain | Where it comes from: Clearbit, DNS guessing, Google Maps | How it's processed: Cut to root, checked with the relevance prompt | What it's used for: Dedupe key, scraping, email patterns
*   Field: LinkedIn company URL | Where it comes from: Social links on the website | How it's processed: Cleaned to the canonical company URL | What it's used for: Dedupe key, LinkedIn contact pulls
*   Field: Google Maps place ID | Where it comes from: Google Maps | How it's processed: Stored as is | What it's used for: Dedupe key, reviews for owner names
*   Field: Homepage text | Where it comes from: Crawl4AI or HTTP, context.dev under 600 characters | How it's processed: Stripped of nav and boilerplate | What it's used for: Company type prompt, lookalikes, qualifying
*   Field: Company type | Where it comes from: Homepage text | How it's processed: Prompt picks one tag from your list | What it's used for: Segmenting, messaging, scoring
*   Field: Founded date | Where it comes from: Footer, Wayback Machine, WHOIS | How it's processed: Earliest date kept | What it's used for: Size and age
*   Field: Locations | Where it comes from: Locations or franchise page, addresses | How it's processed: Counted, unique addresses kept | What it's used for: Size, proximity
*   Field: Hiring | Where it comes from: Careers page, live job posts | How it's processed: Open roles counted by type | What it's used for: Size, timing
*   Field: Past awards | Where it comes from: USAspending, state and city records | How it's processed: Tagged by contract type, agency and amount | What it's used for: Size, scoring, the perfect contract
*   Field: Competitors | Where it comes from: Award records | How it's processed: Regex match on awardees for the same bids | What it's used for: Scoring, messaging
*   Field: Email pattern | Where it comes from: Verified emails at the domain | How it's processed: Saved at the domain level | What it's used for: Guessing emails for new people
*   Field: Score | Where it comes from: Everything above | How it's processed: Your scoring engine, tested on closed won | What it's used for: Who gets contacted first

Per contact

*   Field: Full name | Where it comes from: LinkedIn pulls, team page, Google review replies, bbb.org, award data, news, Exa | How it's processed: Split into first and last, casing fixed, testimonial names removed | What it's used for: {FIRST_NAME} variable, email guessing
*   Field: Title | Where it comes from: LinkedIn, team page | How it's processed: Regex first, cheap model on the rest | What it's used for: Decision maker, champion or neither
*   Field: LinkedIn URL | Where it comes from: Quick Enrich, AI Ark, HarvestAPI | How it's processed: Stored, blank if they're off LinkedIn | What it's used for: Dedupe, flagging off LinkedIn contacts
*   Field: Email | Where it comes from: Website, Quick Enrich, AI Ark, TryKitt, Clay, pattern guesses | How it's processed: Validated with MillionVerifier, catch alls through Quick Enrich then BounceBan | What it's used for: Sending
*   Field: Email status | Where it comes from: Validation waterfall | How it's processed: Valid, catch all or invalid | What it's used for: Only valid ones go to a campaign
*   Field: Source | Where it comes from: Whichever step found them | How it's processed: Stored per contact | What it's used for: Knowing which sources pay off

### 10. Sending

Make sure your first name variable is there. If it isn't, fall back to {COMPANY_NAME} team, so the email still reads like it was written for them.

The heuristic I use: any variable that enters a campaign must be normalized and grammar checked before approval. That covers first names, company names, custom variables and contract data. A first name in all caps or a company name that still says "SMITH PAVING INC." tells the reader a machine wrote it, so clean the casing, strip the suffix and read a sample of every variable before anything goes live.

### FAQ

****What is TAM mapping?**** TAM mapping is building a list of every company that could buy from you, from several sources, deduped into one row per company, with websites, size, a score and contacts attached.

****Why not pull the whole TAM from one database?**** Every database has holes, and your competitors pull from the same one. Stacking sources like award records, job posts, people search and directories finds companies the database misses.

****How do you find government contractor leads?**** Start with past awardees on USAspending.gov and entity records on SAM.gov, then add state procurement portals and city or county bid results, which are almost never in any database.

****Why go after contacts who aren't on LinkedIn?**** Data not on LinkedIn equals roughly a 3.2x increase in reply rate, because nobody else is emailing those people.

****When should a scrape move from free to paid?**** When the free pull returns under 600 characters of homepage text, which usually means the site loads its text with JavaScript.

Go build the map for your own market, starting with the one source nobody else in your space is pulling.

[![Image 7](https://pbs.twimg.com/media/HV0HSqvW4AAcc52.png)](https://x.com/MitchellKeller_/article/2115855633908138212/media/2115855417225961472)

If you want to learn this and more, come build it with us inside the community: [join Legion on Skool](https://www.skool.com/legion/about).

