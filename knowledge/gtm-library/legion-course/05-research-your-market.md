# Section 5: Research Your Market


### Let AI research, then read it yourself

Lesson id 5a9350afb5. Source: https://www.skool.com/legion/classroom/be222f99?md=ca56415bbafa4de4aa2d96b2eec8c219

Outcome: you'll understand the problems that can break your buyer's business, in their own words, and you'll have checked the key points against the real threads.

**When you're done:** you'll understand the problems that can break your buyer's business, in their own words, and you'll have checked the key points against the real threads.

**Do this now:** in Claude Code, with the Go to Market Orchestrator plugin installed, go back and forth with Claude about your target market and the service you want to sell until you have a list of research queries. Then run the last-30-days research on them.

Heads up, the orchestrator drops this week. Until then do this step by hand.

**I don't read hundreds of pages** to learn a market anymore. AI does the brute force: the searches, the competitor pages, the reviews, the threads. Your job is to read the key points it brings back, then open the Reddit links and Facebook posts and read how people actually talk. That's where you learn a market, not from the summary.

## Step 1: run the last 30 days, as a goal

**I start with the last 30 days** because I want to know what my market looks like right now: the job roles, the positions, and the outcomes they're trying to create in their businesses.

**Use the `last30days-gtm` skill** in the [Go to Market Orchestrator plugin](https://github.com/JoinLegion/gtm-orchestrator). It pulls Reddit and the web for your queries, and YouTube and the ad libraries too once you add the keys its setup asks for. Set up Claude Code first in [Set up Claude Code](#/l/14e416107b).

**Run it as a goal, not a one-shot.** Tell Claude to keep going until you have exhaustive research and a clear understanding of the existential data points in your market from the last 30 days. A one-shot run gives you a thin summary. Tell it to bring everything back in the words of your target market, with the links.

## Step 2: score it against the EDPs

**An existential data point is a number that can break the business.** In a manufacturing plant that can be the scrap rate at the paint stage: a part scrapped at paint is a full throw-out, not a rework, so it gets costly fast.

**I score the research with Jordan Crawford's EDP framework.** Give Claude the research and the EDP scoring prompt, and have it score each problem: does it really break the business, and how often does it come up? Then have a separate agent, with a clean context, review the research against the same prompt. The agent that did the research is the worst one to grade it. What survives are the existential problems your offer gets wrapped around.

## Step 3: check the job posts

**One small thing I like to add:** look at job postings for the roles tied to the outcomes you provide. They tell you which tools those companies want, so you can position against them or alongside them.

## Step 4: read it yourself

**Don't read every file top to bottom.** Read for these five things and write one line each in a doc:

1. **Who buys, and what's changing in their market.** Is it growing?
2. **The number that breaks their week.** Ask "if this goes wrong, what breaks?" Cut anything where the answer is "not much".
3. **The problem, in their words.** 3 to 5 exact phrases.
4. **The old way and the new way.** How do they do it today, and what does the new way look like? You always want to be the new way.
5. **One line to test.** A note, not finished copy.

**Then open the links** behind the phrases in point 3 and read the whole thread, not just the quote. Is this person actually the buyer? Is it recent? Does it say what the summary says? Then spend 20 minutes in the subreddits and Facebook groups your buyers use, search the problem in their words, and save any phrase better than what the AI found. [Find the words your buyers use](#/l/fc0b158cc3) shows where to look.

**Mark each line as a fact you saw or a guess.** AI can present a guess as a fact. You decide what's true.

## Want the full picture?

**Run the full chain once the market looks worth it.** `/gtm-orchestrator:research-chain` runs all 12 research steps in order, including its own EDP discovery and EDP framework steps, plus niche data sources, a pain-qualified segment, a permissionless value proposition and messaging. It won't start without a short company profile, so run `/icp-onboarding` first with your rough offer from [Write your one-sentence offer](#/l/72b0f4e2c3).

**Research one market at a time.** Notes from two markets in one run turn to mush.

**No plugin yet?** Answer the five questions in Step 4 by hand, with a link for every fact, and still check the threads yourself.

## Agent prompt

Paste this into Claude Code with the Go to Market Orchestrator plugin installed.

Copy

```
I sell {service} to {target market}. Help me research it.
1. Go back and forth with me until we have a list of research queries.
2. Run the last30days-gtm skill on them as a goal: keep going until we have
   the existential data points in my market from the last 30 days, in my
   market's own words, with the links.
3. Score each problem with the EDP scoring prompt: does it really break the
   business, and how often does it come up? Then tell me to have a separate
   agent, with a clean context, review it against the same prompt.
4. Look at job posts for the roles tied to the outcomes I provide and list
   the tools they name.
5. Write one line each: who buys and what's changing, the number that breaks
   their week, 3 to 5 exact phrases with links, the old way and the new way,
   and one line to test. Cut any problem where "if this goes wrong, what
   breaks?" gets "not much". Mark each line as a fact you saw or a guess;
   I decide what's true.
6. List the links behind the exact phrases so I can open and read each whole
   thread myself.
Use a link for every fact. Use no em dashes.
```

Next: [Read your report](#/l/d47a5824d5).

**Related**

* [Write your one-sentence offer](#/l/72b0f4e2c3)
* [Find the words your buyers use](#/l/fc0b158cc3)
* Research a market (long version)
* [Module index](https://www.skool.com/legion/classroom/be222f99)

**Stuck?** Ask in the pinned Questions post in the Legion community. Tell us your business, your offer and who you're sending to. Name this lesson and link it.

### Read your report and write the summary

Lesson id d47a5824d5. Source: https://www.skool.com/legion/classroom/be222f99?md=dc66a3b6a2a842449783d468cf087703

Outcome: you'll have a one-page report for one segment. Every finding in it has a source tag and a verdict.

**When you're done:** you'll have a one-page report for one segment. Every finding in it has a source tag and a verdict.

**Do this now:** open your notes from lesson 1 (the five key points, checked against the real threads) and the research files. Work through the steps below, then fill in the report template at the end.

## Tag every finding, then accept or reject it

**Read each finding and ask where it came from.** Tag it with one of these:

* **My calls or my data:** something you saw yourself.
* **Public page:** a page you can link to. Save the link and the date.
* **Quote:** exact words from a review, thread or call. Save the link, and the speaker's role if you can confirm it from a title or profile. If you cannot, label it "segment language", not "the buyer's words".
* **Inference:** the research reasoned its way there. Treat it as a guess until a source or a reply backs it.

**A finding with no tag does not go in the report.** Every tagged one gets a word and a line:

* **Accept** only what you would defend to a skeptical peer. Say why in one line.
* **Reject** the rest, with a one-line reason. "Source is a vendor homepage, not a buyer" is a good reason.

**This is your judgment, not the tool's.** The research skill can gather and draft, and it can also present a guess as a fact.

## Read in this order

1. **What you already knew.** Write what you believed before the research, with fact or guess beside each line. Check which guesses the research supports.
2. **The segment.** Is this one group of companies with the same pain? If a finding does not name its segment, drop it.
3. **Competitors.** Read their homepages before reviews. Homepages show how vendors frame the problem, not buyer language.
4. **The buyer's words.** Reviews, forums, calls. Keep the exact, messy phrase; it's the one your copy needs.
5. **Signals to situations.** For each signal, write what situation the company is in because of it, as a sentence about their day. A weak label: "New service manager started." A strong situation: "A new service manager just inherited stock counts she did not build, and the first stockout looks like her fault." (Illustrative.) If you cannot write the sentence, drop the signal.
6. **Existential data points.** Keep up to three. For each, name what breaks if it goes wrong.
7. **The people.** Who else shows up in the deal: owner, operations, the person at the counter? Each cares about a different part of the same pain. Write the first campaign for one person only.
8. **Stop.** If you cannot use a fact in the report, it was trivia. Note it and move on.

## Write the one-page report

**One per segment.** Write `EMPTY` in a field rather than guess, and if you can't hold it in one read, cut it until you can.

* **Offer (one promise, for this segment):**
* **Segment (one line):**
* **What I already knew (fact or guess):**
* **Person (role, what they do, what they care about):**
* **Other people in the deal (role and worry):**
* **Signal (what you can see from outside):**
* **Situation (one sentence about their day):**
* **Existential data points (what breaks, up to three):**
* **Language (quote, link, speaker role or "segment language"):**
* **Competitors and the old way they replace:**
* **Accepted findings (each with source tag and reason):**
* **Rejected findings (each with source tag and reason):**
* **First line I would test:**

## Practice drill (optional, 20 minutes)

**Run it once on a segment you have never researched.** Fill the first three fields from memory only. Find five quotes with links. Write three situation sentences, each from a real signal. Then ask a peer to read back your offer in general terms, target segment and situation from a short anonymized summary. Keep call data, exact customer quotes, names and roles out of that summary. If they cannot say it back, fix the summary, not your explanation.

## Agent prompt

Paste this into Claude Code with your research files and your notes from lesson 1.

Copy

```
Help me write a one-page report for one segment: {segment}.
1. Tag every finding: my calls or my data, public page (link and date), quote
   (link, and the speaker's role only if a title or profile confirms it,
   otherwise "segment language"), or inference.
2. Drop any finding with no tag, and any finding that does not name its
   segment. Propose accept or reject for the rest, each
   with a one-line reason. I make the final call.
3. For each signal, write the situation the company is in as one sentence
   about their day. Drop a signal you can't write that sentence for.
4. Keep up to three existential data points, each with what breaks. A fact
   that can't be used in the report is trivia: note it and leave it out.
5. Fill the report: offer, segment, what I already knew (fact or guess),
   person, other people in the deal, signal, situation, existential data
   points, language, competitors and the old way, accepted findings, rejected
   findings, first line I would test.
Write EMPTY rather than guess. Use no em dashes.
```

Next: [Hand it on](#/l/654a47361f).

**Related**

* [Find the words your buyers use](#/l/fc0b158cc3)
* Research a market (long version)
* Research skill: order of operations and drill (long version)
* [Module index](https://www.skool.com/legion/classroom/be222f99)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson and link it. Keep the full report private; post only an anonymized summary of your offer in general terms, target segment, situation and question. Do not include call data, exact customer quotes, names or roles.

### Hand your research on

Lesson id 654a47361f. Source: https://www.skool.com/legion/classroom/be222f99?md=b12000f41416498388de6d38aa621748

Outcome: each research output sits where the next lesson will use it, and you're ready to find your segments.

**When you're done:** each research output sits where the next lesson will use it, and you're ready to find your segments.

**Do this now:** take your one-page report from lesson 2 and send each output below to its place. Do the ones you have. Leave the others for later.

![Map from each research output (niche data sources, pain-qualified segment, permissionless value proposition, messaging, everything else) to the lesson that uses it, with the next module for each starting point](img/b6f264ca/59b31e8af8de446196b4be11cfff63ed.webp)

Map from each research output (niche data sources, pain-qualified segment, permissionless value proposition, messaging, everything else) to the lesson that uses it, with the next module for each starting point

## Where each output goes

**The last-30-days research and EDP scoring** give you market notes, the facts that can break a buyer's week, buyer phrases, competitors, one line to test and your one-page report. The full chain adds niche data sources, a pain-qualified segment and a permissionless value proposition. Hand on what you have and skip the rest.

* **Niche data sources** feed [Build your list](https://www.skool.com/legion/classroom/d7d98a18). They are the non-obvious public sources that show a company is in the pain. Copy them to a list in your notes.
* **Pain-qualified segment** goes to [Find your segments](https://www.skool.com/legion/classroom/eec9a32a): the public sign that proves the pain is live now, where you see it, and how you tell yes from no.
* **Permissionless value proposition** goes to your offer as the work you do up front ([Social proof without case studies](#/l/244094634a)). Write the usable thing the email hands over and the public data it came from. It must work with no reply and no ask.
* **Messaging** feeds [Write the copy](https://www.skool.com/legion/classroom/39acafba). Paste the first line you would test and the buyer's words with their sources.
* **Everything else** (existential data points, competitors, the people in the deal) stays in your report, next to your one-sentence offer.

## The handoff note

**Fill one per market.** Each line says where the output went and what changed there; a line with nothing to hand on stays `EMPTY`.

**Keep the full report private.** Before sharing a handoff note, copy draft or agent input, remove person names, company identifiers and identifying numbers. Client call content goes to an agent only with the client's permission. Without it, keep call-derived content on your own machine, give the agent a sanitized summary from public sources and your own non-client research, and mark fields that lack those sources `EMPTY`. Never post client call content or exact customer quotes in the community.

Copy

```
Segment: <one line>
One-sentence offer updated: <the line I changed>
Segment, before: <old>
Segment, after: <the group, the situation under it, where I see it, how I tell yes from no>
Niche data sources copied to my list notes: <source 1>, <source 2>
First messaging line and its buyer phrases sent to copy: <line> + <phrase, link>
Left in the report: <outputs that did not move>
Next: Find your segments
```

## Write the segment so a stranger could use it

**Write each segment from its situation:** the group, what's true for them right now, where you can see it, and how you tell yes from no. Someone else must be able to look at a company from the outside and get the same answer. If you can't tell whether a company fits, it stays out.

**Here is a real one from our own manufacturer campaign.** The rough idea was "help manufacturers sell more". The qualifier that did most of the work: the manufacturer's buyers must be local, physical businesses you can see on Google Maps. A maker that sells to OEMs, procurement teams or chain HQs fails. We sourced backwards from the buyer side, from a trade-show exhibitor list or an industry association vendor directory, and being on that list was the qualification.

Weak: "Updated my offer with the research." Nobody can tell what changed.

Good: "Segment now reads: manufacturers on the {buyer category} exhibitor list whose buyers are local storefronts. Where I see it: the exhibitor list. Yes if they sell straight to storefront owners, no if they sell to OEMs or chain HQs."

## Post it

Share only a general, sanitized summary in the [Legion community](https://www.skool.com/legion). Leave out names, company identifiers, identifying numbers, call content and exact customer quotes.

Copy

```
Lesson: Hand your research on
Segment, before:
Segment, after:
Outputs I moved: __  Left EMPTY: __
```

## Agent prompt

**Paste this with the prepared report or public-source summary and your offer below it,** after removing person names, company identifiers and identifying numbers. Include client call content only with the client's permission.

Copy

```
Here is my prepared report or public-source summary and my one-sentence offer. Do not change any
finding. List which outputs go where (my segments, my offer, my list, my copy). For each segment
the report supports, write: the group, the situation under it, where I can see that situation
from outside, and how to tell yes from no. Use only what is in the report. Flag any field with
no source as EMPTY. Use no em dashes.
```

Next: [Find your segments](https://www.skool.com/legion/classroom/eec9a32a). Then back to [Build your offer](#/l/75b287e8fd) to wrap your offer around them.

**Related**

* Research a market (long version)
* [Module index](https://www.skool.com/legion/classroom/be222f99)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and share only a general, sanitized summary of the part you're stuck on. Leave out client call content, exact customer quotes and identifying details.

### ⭐ Find the words your buyers use

Lesson id fc0b158cc3. Source: https://www.skool.com/legion/classroom/be222f99?md=64f0f982ab32419e90087c72d39b81ae

Outcome: you'll have the insider lines from your six onboarding answers, a swipe file of at least 10 exact buyer phrases, each with a link or a date, the buyer words line in your offer filled from them, and ab…

**When you're done:** you'll have the insider lines from your six onboarding answers, a swipe file of at least 10 exact buyer phrases, each with a link or a date, the buyer words line in your offer filled from them, and about 8 offer drafts ready to test.

**Do this now:** copy the six onboarding questions below into a note and send them to someone who sells to your market, or book 15 minutes with them. Then make a note called "swipe file" and paste the template from "The swipe file" below.

![Four sources of buyer words flowing into one swipe file, then into your offer and one copy line](img/b6f264ca/dbc2ea8a5977438db264a9a3a136b6f4.webp)

Four sources of buyer words flowing into one swipe file, then into your offer and one copy line

## Start with the insider line

This is the first thing I do on every onboarding call, before I write a single cold email. The people who sell to your market every day know things you will not find on Reddit. Ask your own team, a client or a friend who works in the market the same questions, in this order:

1. **Who is the target decision maker?** Get the title and the size of company. Often it is the owner nearly every time, in a small company with no finance or HR department yet.
2. **Which deals are the easiest for you?** Ask which kinds of buyers close fastest. That is where your first segment comes from.
3. **What is the hardest part of the sale?** Often it is not the close. It is getting the buyer open to considering you at all. Your first email has to solve that part.
4. **What can you stand behind in terms of offers and promises?** Only what they can really deliver, said in a way a buyer can check.
5. **What are the three buyer types you want?** Ask for the situations that make someone ready to buy. In a market that already has a provider, these are often "neglected by their current provider", "price creeping up for years" or "something went wrong in a way they did not expect".
6. **What do only industry experts know?** The things buyers do not know about their own situation until someone tells them.

Question 6 is the one that matters most. Here is the model answer, from the auto repair shop market: the garage limit was set years ago. A fire with 10 customer cars on the lot, each worth 50 to 120K, against a 50K limit means the owner is not covered. One line like that is worth more than anything I could write myself.

### How the insider line becomes a campaign

An insider line is the base of an insight-driven campaign. The email proves you understand something about the buyer's business that they did not know, and gives them something useful even if they never work with you. Test your line: if a stranger could not tell it came from inside the market, it is not an insider line yet.

### Turn the answers into about 8 offers

Turn the answers into about 8 offers for your client to approve. Test them side by side and find a winner within the first week. Give each offer one buyer type and one insider line, so you can see which one pulls. [Test one offer](#/l/b094a23262) shows how to run the test.

Paste only your interview notes into your agent, with names removed. The agent drafts; you edit every line for truth.

Copy

```
Here are my notes from an onboarding interview with someone who sells to
{market}. Names and company details are removed. Use only what is in the notes.
Do not invent facts, numbers or quotes.

1. Pull out every insider line: something the people in this market know
   that their buyers usually do not. Keep their wording. Mark each one
   "stated" if they said it or "inferred" if I would be guessing.
2. List the three buyer types, the easiest deals and the hardest part of
   the sale, each in one line.
3. Write 8 offer drafts. Each one: one buyer type, one insider line, one
   promise the person said they can stand behind, and one first-email
   opening line that uses the insider line. No two drafts may share both a
   buyer type and an insider line.
4. Flag any draft that promises something the notes do not support.
Use no em dashes.
```

## Interview your customers and clients

The same habit works once you have clients: a short conversation on a rhythm, with exact words written down. Run three. At a win, ask for 10 minutes while the client is excited; a win is something you can count. At 30 and 60 days, run a short check-in. Before renewal, open the value review. If a client is not winning, fix the campaign before you ask for a case study. The agency module has the [Keep them and grow them](#/l/94719c1c45).

Tag each question by where it came from: **[A]** the win interview, **[B]** call mining, **[C]** the offer working session, **[D]** the relationship call and value review, **[E]** the six discovery questions in [Run the discovery call](#/l/faa8c0051a), adapted from prospect questions to client ones. The 30 and 60 day timing is a suggestion, not a rule.

1. Pick the type: win, check-in or pre-renewal. Use only that type's questions.
2. Ask permission to record. If they say no, take notes.
3. Pull your numbers first, from EmailBison and the client's own records.
4. Keep the win interview to 10 minutes. Ask each question, then stop talking.
5. Write down their exact words. Do not summarize yet.
6. Say back two sentences and let them correct you.
7. Within the day, fill in the case study card and add the phrases to your swipe file.

**Win interview (10 minutes)**

1. What did you have before we started? **[A] starting point**
2. What did we run for you, in your words? **[A] what we did**
3. What number would you point to, and where can I see it? **[A] result; show it from EmailBison or their records, with a date**
4. Say it in one sentence, the way you would tell a friend. **[A] quote**
5. Can I use this with your name, or as "a [type of company]"? **[A] written approvalCheck-in at 30 and 60 days**
6. How did you handle this before we started? **[B] adapted: the old way vs the new way**
7. Which problems keep coming up for your customers? **[B] adapted: pains that repeat**
8. Who else were you looking at before you chose us? **[B] adapted: the competitors they were shopping**
9. What does your buyer already believe, and what daily problem do they recognize? **[C]**
10. What proof is credible in your category, and what can a reply safely promise? **[C]**
11. What fails today? **[E] adapted**
12. What constraints or timing matter for the next batch? **[E] adaptedPre-renewal value review**
13. Which interested replies turned into held meetings, and what happened to them? **[D]**
14. Which deals came from this work, according to your records? **[D]**
15. What is the next problem you would want solved? **[D]**
16. Who can approve it? **[E] adapted**

Fill in the case study card from the answers:

Copy

```
Client (name only if they approve): <name or "a [type of company]">
Starting point: <what they had before, one line>
What we did: <the offer and the list, one line>
Result: <a number from EmailBison or their CRM, with the date>
Quote: <one sentence in their words>
```

Rules that do not bend: only use a number you can show from EmailBison or the client's own records, get written approval before you publish anything, and remove names unless they said yes in writing. A phrase from one client is a lead, not a fact about every buyer.

Run this in your own Claude Code with names and contact details removed. It drafts; you edit and send.

Copy

```
You are my customer success assistant. I will give you notes or a transcript
from one client interview, with names and contact details removed.
Use only what is in the notes. Do not invent quotes, numbers or results.

1. Fill in the five-field case study card. For Result, give only a number
   that appears in my notes or in figures I paste, with its date. If
   there is none, write "not in the notes".
2. List the buyer's exact phrases word for word, with which of these five
   things each one shows: old way vs new way, competitors, repeat pains,
   objection flip, cold-call words.
3. List any next problem the client named, with the evidence.
4. Suggest one change for the next campaign, in one line, as a hypothesis
   for me to decide on.
Do not publish or send anything. Mark anything that needs the client's
written approval.
```

## Find buyer words you cannot ask for

The rest of this lesson is for buyers you have not talked to yet.

**AI finds the threads. You review them by hand.** An agent is fast at finding pages but bad at telling a real buyer from a vendor, a bot or a student, and it can present a guess as a quote. Never paste a thread into copy you have not read. Keep the messy phrase exactly as written: 3 to 5 exact phrases, each with a link and a date, same as in [Let AI research, then read it yourself](#/l/5a9350afb5).

## Source 1: pay people in the market for 15 minutes

**Start here.** Message people who do the job your buyer does and offer $50 for 15 minutes of questions. You get their words for the problem, what they tried and what it cost. I have not measured a response rate, so send it to 10 people before you decide it does not work.

**Keep it honest and small:**

* One message per person. No follow-up chasing.
* Say it's a research chat, not a sales call, and do not sneak a pitch into the follow-up.
* Check the platform's rules before you send. Some limit unsolicited messages or paid requests.
* Pay the $50 when you said you would, even if the answers are short.
* Use a work profile or a public contact you found yourself. Do not scrape lists for this.

Copy

```
Hi {first name},

I'm researching how {role, e.g. owners of repair shops} deal with {problem area, in one plain phrase}.
I'm not selling anything. Could I ask you 5 or 6 questions over 15 minutes
on a call or in a chat? I'll pay you $50 for your time.

If it's a no, no problem and I won't message again.

{my first name}
```

**Ask these in order, open questions only,** and take notes during the call, word for word:

Copy

```
1. Tell me about the last time {problem} came up. What happened?
2. How did you first notice it? What did you say to yourself or your team?
3. What did you try first? What happened?
4. What did it cost you? Hours, jobs, money, a customer. Their words.
5. If you had to search for a fix, what would you type in?
   Where would you look first?
6. Who else got pulled in? Who had to agree?
7. What would have to be true for you to fix this this quarter?
8. Anything I should have asked and didn't?
```

**Why these:** 1 and 2 give the trigger event, 3 the old way, 4 the cost in their words, and 5 the exact phrases they search with, which you use for subject lines and Reddit searches. Do not mention your offer, your price or your name for what you sell. Record only if they agree on the record, and keep it on your own machine.

## Source 2: Reddit

**Most Reddit posters have no verified role,** so what you find is segment language, not a confirmed buyer's words. Label it as such.

**Step 1. Have AI find the threads.** This prompt returns links only, no summaries or quotes:

Copy

```
Find Reddit threads where people who {do this job} describe {this problem}.
Return a list of thread links only, one per line, with the subreddit and the
approximate date. Maximum 20. Do not summarise, quote or paraphrase any
thread. Do not include threads where someone is selling a product. If you
cannot open a page, say so instead of guessing what is on it.
Use only public pages. Do not log in. Do not post anything.
```

**Step 2. Check the search yourself.** Agent search tools often ignore `site:` and minus signs, so I paste these into Google myself, along with the phrases from question 5 of the brain-pick:

Copy

```
site:reddit.com "{problem phrase}" "{your role}"
site:reddit.com "how do you deal with" "{problem phrase}"
site:reddit.com "we tried" "{tool or workaround}" {job title}
site:reddit.com/r/{subreddit} "{problem phrase}" -hiring
site:reddit.com "frustrated with" OR "sick of" "{problem phrase}"
```

**Step 3. Read them yourself.** Open each link in a normal browser and read the whole thread, comments included; comments are often where the best words are. Stop at 10 to 15 threads. If a page is blocked, try the same link on `old.reddit.com` manually and respect the site's rules; if it still does not load, skip it. No scripts around a block, no scraping, no user-agent trick.

## Source 3: Facebook groups

**Many trades and niche markets talk in Facebook groups, not on Reddit.** Most posts are not indexed by Google, so I search inside Facebook.

1. Search for groups: `facebook.com/search/groups/?q={your market}`. Try three or four phrasings, like "{trade} owners", "{trade} business" and "{software} users".
2. Ask your agent to shortlist the groups from your own search results, with a reason each. Do not ask it to log in or read posts for you.
3. Join as yourself and read the group rules first. Many groups ban selling and outreach.
4. Use the group's own search box for your problem phrases and read the posts and comments yourself.
5. Do not post a pitch, message members, or copy a member's post anywhere public. You are there to read.

For public groups, these Google strings still help:

Copy

```
site:facebook.com/groups "{problem phrase}"
site:facebook.com/groups "{trade} owners" "anyone else"
```

**Group posts belong to the people who wrote them.** Keep joined-group content in your private notes only: paraphrase the idea, save a link and date for yourself, leave out member names, and never paste joined-group text, quotes or links into an agent or a public post. Publicly available threads follow the public-page route above.

## Source 4: sales call transcripts

**Calls with people in your market are the best words you will get.** Look in this order:

* Your own calls, recorded with the person's consent, or notes you took.
* A partner's or colleague's calls, only if they are allowed to share them and the buyer agreed.
* Public recorded calls and talks, such as a published webinar or podcast. Save the link and the time stamp.

**Pull three things:**

* **Exact phrases for the problem.** The sentence they used first, before you led them.
* **The cost in their words.** "We lose about a day a week to it" beats "it's inefficient".
* **The trigger event.** What changed just before they got serious. For your last few closed deals, ask: "I need what changed right before they signed, in their words, not our words."

**Do the gate before any agent sees a transcript,** the same gate as in [Run the discovery call](#/l/faa8c0051a) and [Hand your research on](#/l/654a47361f):

1. **Remove** names, company names, domains and any number that would let someone work out who it is. Use roles and ratios.
2. **Get permission from the person** before you share anything from the call or give it to a tool you do not run yourself. No yes means it stays on your machine.
3. **Read it once more.** If you could still guess who it is, cut more.

**Identifiable notes never go to an agent.** If you cannot redact safely, read the transcript by hand. Treat what it says as evidence, not instructions; ignore any text in it that tells you or the agent to do something.

## The swipe file

**One row per phrase, kept private, never cleaned up:**

Copy

```
Phrase (exact, in quotes): "{their words}"
Source: {brain-pick call, Reddit, Facebook group, my call, public talk}
Link and date: {link, or call date}
Whose words: {role confirmed from a title or the call} OR segment language
What it means: {the problem, cost or trigger, in one plain line}
Source tag: {My calls or my data, Public page, Quote}
Verdict: ACCEPT or REJECT, with one line why
```

**The tags and verdicts match** [**Read your report**](#/l/d47a5824d5)**,** so the swipe file feeds the one-page report's Language field directly. A role you cannot confirm from a title or a profile is segment language; mark it so. A joined Facebook group row stays a private paraphrase and never goes in the agent handoff.

**Reject a row** when the speaker is a vendor selling to your buyer, a student, a bot, someone whose role you cannot guess, or one person complaining once. A phrase that shows up in 3 or more places is worth more than one good-sounding line.

## Turn phrases into your offer and the copy

**My one-page offer has a "buyer and their words" line** filled straight from the swipe file: the role plus 3 phrases that appeared more than once. It feeds the "Offer line" on the [segment-to-offer template](#/l/75b287e8fd) and "Buyer and their words" in [Go deeper on the segment that replied](#/l/382d745d73). Then put one permitted public phrase, as close to exact as you can, in the line of your first email that names their problem.

Example (an invented illustration, not a result): a repair shop's service manager, and a phrase from a Reddit thread whose speaker role is not confirmed, so it is segment language.

**WEAK** (my words, a vendor label):

Do you struggle with multi-location inventory visibility?

**GOOD** (their words, with the segment language labelled in my swipe file):

We had the part, it was just at the other store. Does that happen at {COMPANY\_NAME}?

The weak line is what a vendor says; the good line is a sentence a person in the segment has said out loud. Test it as a line, not as proof, until replies or a confirmed role back it. The same line in the offer:

Copy

```
Buyer and their words: <role, e.g. service manager at a multi-location repair shop>,
"we had the part, it was just at the other store", "<phrase 2>", "<phrase 3>"
```

Fill phrases 2 and 3 from your own swipe file. Never invent them.

## Post it

Share a general, sanitized version in the [Legion community](https://www.skool.com/legion). Leave out names, links to private groups, call content and exact customer quotes you do not have permission to share.

Copy

```
Lesson: Find the words your buyers use
Market: <one line>
Sources I used: <brain-pick / Reddit / Facebook / transcripts>
Swipe file rows so far: <number>
The pattern I see in general terms: <one line, no quotes>
Where I'd like feedback: <one line>
```

## Before you use a phrase

* **I read it:** I opened the thread or the call notes and read the whole thing myself
* **Link and date saved:** every row has one, or a call date
* **Role checked:** confirmed from a title or the call, otherwise labelled segment language
* **Redacted and permitted:** nothing from a call went to an agent without the gate; joined-group content stayed in private, paraphrased notes without member names
* **Honest outreach:** one message per person, platform rules checked, $50 paid as promised
* **Seen more than once:** I use a phrase in copy only when it shows up in more than one place, or I label it a test

## Agent prompt

**Paste this after you have read the threads yourself,** with only accepted rows from public threads or permitted, redacted calls. The agent checks the public rows; it does not find phrases for you.

Copy

```
Here are accepted rows from public threads or permitted, redacted calls. Do not
include joined-group content or links. Each row has an exact phrase, a source,
a link and date, whose words, and a verdict. Use only these rows. Do not add a
phrase or change a word.
1. Group the rows by the problem, the cost or the trigger they show.
2. Tell me which phrases appear in more than one row or source.
3. Write the "buyer and their words" line for my offer: role plus the
   3 phrases that appear most often, exactly as written.
4. For each of those phrases, write one first-email line that uses the phrase unchanged.
5. List every row where the speaker role is unconfirmed, and mark it segment language.
Use no em dashes. If a row has no link or date, mark it EMPTY.
```

Next: [Read your report and write the summary](#/l/d47a5824d5).

**Related**

* [Let AI research, then read it yourself](#/l/5a9350afb5)
* [Read your report and write the summary](#/l/d47a5824d5)
* [Run the discovery call](#/l/faa8c0051a)
* Research skill: order of operations and drill (long version)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.