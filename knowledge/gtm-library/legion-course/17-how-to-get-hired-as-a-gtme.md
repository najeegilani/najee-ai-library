# Section 17: How to Get Hired as a GTME


### What a GTM engineer does and what we hire for

Lesson id 2143fa8d4b. Source: https://www.skool.com/legion/classroom/6f83a56a?md=3dbd46bbd1b8401caabbc2c6231a522c

Outcome: you'll have a two-sentence answer to "what does a GTM engineer do?", a score on the three things we screen for, and the first project you'll build.

**When you're done:** you'll have a two-sentence answer to "what does a GTM engineer do?", a score on the three things we screen for, and the first project you'll build.

**Do this now:** write your answer to "what does a GTM engineer do?" in two sentences without using the word Clay. Keep it. You'll check it at the end.

## The job in one example

Say a sales team researches accounts by hand, a few dozen a week. A GTM engineer builds a system that researches thousands, checks its own work, and hands the team a list they can send. (Illustrative numbers.)

GTM means go-to-market. You use software, data, AI and automation so sales and marketing run better. You need a terminal, GitHub and a working idea of what an API is. Add first-principles thinking and taste, meaning you can tell when output is bad.

Here you direct AI agents and check their work, and a person approves at each checkpoint.

**Do this:** open a terminal and run `git --version`. If it prints a version, rung 1 is started. If not, install git before lesson 2.

## What the market asks for

We read 33 real GTM engineer posts on October 19, 2026. These skills showed up most:

* APIs, webhooks, integrations: 29 of 33 (88%)
* Clay: 19 (58%)
* Salesforce: 19 (58%)
* AI and LLMs: 19 (58%)
* SQL: 17 (52%)
* n8n, Zapier, Make or Workato: 15 (45%)
* Python: 14 (42%)
* JavaScript or TypeScript: 14 (42%)

APIs are close to required. Clay is a tool, and tools change, so learn to move a workflow between tools.

**Do this:** circle the three skills on this list you can't yet prove. They go in your rung plan below.

## What we screen for

We test how you think and how fast you fix your own mistakes.

1. **Can you build it?** Connect two tools with an API, clean a list, write a little SQL or Python, get an AI step to give the same answer twice.
2. **Do you know what it's for?** Say why a system makes money. One ICP decision you made and why. One copy angle tied to a real pain.
3. **Do you ship and fix?** Launch a first version fast, then fix it after feedback without arguing.

## The path we put candidates through

This is our real path for an operator or GTM engineer seat.

1. **A one-line ask in the job post.** We ask for one ICP decision you made and why, and one thing you changed when it didn't work. It shows how you think before we talk.
2. **A 30-minute screen.** We look for early-stage startup experience, a reason this job matters to you now, and proof you teach yourself (a side project, a bootcamp).
3. **Two questions.** "What communities do you spend time in?" Then "Are any of them related to this role?" It shows whether you care about the work or just the job.
4. **The thinking test.** Describe one ICP decision, one copy angle tied to a pain, and what you changed when something didn't work. Real detail on all three or you don't move on.
5. **The work sample.** A paid list build in Apollo on a sample ICP, using made-up prospects. The first try is supposed to be rough. We give feedback, then watch the next 15 to 30 minutes. Do you name fixes and start on them, or get defensive? That is the real signal.
6. **Two hires per seat.** We hire two and see who learns faster in the first 30 days.

In one year, it took about a thousand candidates and 100 interviews to make six hires. That's the funnel you're entering.

**Do this:** write your answers to step 1's ask now: one ICP decision you made and why, and one thing you changed when it didn't work. You'll reuse them in lessons 9 and 10.

![Our hiring path from a thousand candidates to six hires: the one-line ask, 30 minute screen, communities question, thinking test, work sample, two hires](img/c8078d77/bc5e11d4de4549bb8cf6cd64d25a2648.webp)

Our hiring path from a thousand candidates to six hires: the one-line ask, 30 minute screen, communities question, thinking test, work sample, two hires

## Where you are on the ladder

Pick the highest rung where you can point to something you built.

* **1. Literacy**: What it is: Terminal, files, GitHub, what an API is; Proof: A public repo with a README
* **2. Lists and data**: What it is: ICP, segments, enrichment from more than one source; Proof: A list with a source for every fact
* **3. Automation**: What it is: APIs, webhooks, a workflow that runs without you; Proof: A workflow with a stop before anything sends
* **4. Code and AI**: What it is: SQL or Python, AI steps, tests of how often they're right; Proof: A tested step with a score
* **5. Systems and revenue**: What it is: Own a loop from signal to reply, measured in pipeline; Proof: A case study with a system map and a number

**Do this:** mark your rung in your notes. Skipping rungs is the common mistake.

## Which project to build first

If your gap is, then Build first

* **Can you build it**: [Project 3: tech stack segment](#/l/9181682243) or [project 2: warm leads](#/l/ad69ab568d)
* **Do you know what it's for**: [Project 4: buyer language brief](#/l/0460ad48c5)
* **Do you check your own work**: [Project 1: research process you can trust](#/l/953c79a940)
* **Can you run agents safely**: [Project 5: agent loop that checks itself](#/l/4e3e4ba809)

Do two, not all five. Two done well beat five started.

## Weak vs good

WEAK, then GOOD

* **"A GTM engineer is someone who knows Clay and Zapier and does automation for sales."**: "A GTM engineer builds systems that find the right companies and people, checks the data and the AI, and hands a sales team something they can send. I'm on rung 2. My gap is proving I check my work, so I'm building the research project first."
* ***A tool list. Nothing I can test.***: *A job, a rung and a plan.*

## Worked example: scoring one post

Take a post that asks for "build signal-based outbound, clean up our CRM, APIs and Python". Score it against what you can show: signals, partly (a list script, no scheduled job). CRM, no. APIs, yes (two in the warm leads project). Python, yes. Your first project is the gap: something that runs on a trigger. That one pass tells you what to build.

## Common mistakes

* **Treating the job as "knows Clay".** The tool shows up in a bit over half the posts. APIs show up in almost all of them.
* **Hiding what broke.** We ask about failures on purpose.
* **Only big-company experience, nothing you taught yourself.** If that's you, a side project fixes it.

## Run it with your tools

1. Open Legion's [free hiring signals list](https://www.joinlegion.io/free-signals/hiring) and pick five GTM engineer posts.
2. Open Claude Code in a new folder. Save each post as its own text file, and write one more file listing what you've built so far.
3. Paste the agent prompt below.
4. Open each post yourself and check every "I can prove it" mark. Example of the output you want (invented): `post-2 | APIs and webhooks | partly | my warm leads script calls two APIs, no webhook`.

**Your deliverable:** your two-sentence job description, your rung, a yes/partly/no on each of the three checks with the project behind it, and the two projects you'll build.

## Agent prompt

Copy

```
You are my honest career coach for a GTM engineer job search. I'm going to paste five job posts and a list of what I've built.
1. For each post, list the skills asked for. Mark each: I can prove it today, partly, or no. Cite what I built, or say "no proof".
2. Place me on the five rungs. Do not be generous. If I cannot point to an artifact, I'm one rung lower.
3. Score me yes, partly or no on: can I build it, do I know what it's for, do I ship and fix.
4. Recommend two of the five portfolio projects and say which gap each fills.
5. Do not invent experience for me. Ask when you do not know.
```

## Post it

Post this in General, and in the matching category if there is one, to get feedback.

Copy

```
My two-sentence job description: <text>
My rung: <1 to 5>
Biggest gap: <build / what it's for / ship and fix>
First project: <which>
```

## Before you move on

* **No tool names in your definition:** it describes the job
* **A rung with proof:** an artifact, not a certificate
* **Two projects picked:** not five

## Related

* [Build a research process you can trust](#/l/953c79a940)
* [Write it up so a hiring manager gets it in 30 seconds](#/l/2227f4ec2d)
* [Set up Claude Code and your toolkit access](#/l/14e416107b)
* [The module index](https://www.skool.com/legion/classroom/6f83a56a)
* The full course map

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Build a research process you can trust

Lesson id 953c79a940. Source: https://www.skool.com/legion/classroom/6f83a56a?md=ff6114f38ff747d5847c16b3458f148a

Outcome: you'll have one research process that you tested against answers you already know, with the score written down.

**When you're done:** you'll have one research process that you tested against answers you already know, with the score written down.

**Do this now:** pick one fact you wish an agent could find for any company ("who are their competitors", "are they hiring sales", "what tools do they run"). Write it as one sentence. That is your goal sentence.

## Why this is project 1

Hiring managers want one number from you: how often your AI research is right. This project produces it.

**Do this:** pick one company you know well, and write the three facts you'd expect a research step to find about it.

## What you're using

[research-process-builder](https://github.com/LeadGrowGTM/research-process-builder) is a public repo. Every file named in this lesson is in that repo. It has two layers.

1. **Process files.** Plain markdown recipes, one folder per process under `processes/`, for example `processes/find-competitors/process.md`. You can paste one into any agent, or drop it in `.claude/skills/` and ask "research [company] using the find-competitors process".
2. **The builder skill.** `SKILL.md` walks you through building a new process. It asks seven questions: your goal sentence, what a good result looks like, a few companies where you know the answer, an accuracy target (the default is 90%), sample companies across big and small, whether the fact changes over time, and where it will run.

The rule I care about is in the README: a process becomes approved only when it scores 90% or better against known answers **and** a human reviews it. One key is not enough.

**Do this:** clone the repo and open `SKILL.md` and one folder under `processes/`.

## Get it

Copy

```
git clone https://github.com/LeadGrowGTM/research-process-builder
```

The process files need no install. For the scored loops, `python scripts/gt_evaluator.py --help` and `python scripts/pattern_tester.py --help` show the options, and `--dry-run` shows what would run without spending. Cost per company is total spend divided by companies tested; the loops keep a spend ledger, read it.

## The steps

1. **Write the goal sentence.** One fact, one company at a time. "Find the three closest competitors of a company" works. "Research the company" does not.
2. **Pick 6 to 10 test companies.** Mix sizes: a few well-known ones, a few mid-size, a few tiny. The repo calls these tiers. Tiny companies are where processes break.
3. **Write the answers first.** For 3 to 5 of them, write down what the right answer is before you run anything. This is your ground truth. Keep it in a separate file and never paste it into the prompt.
4. **Generate 15 to 20 candidate search patterns.** For example `"<company>" alternatives site:g2.com` or `"<company>" vs`. The builder skill does this with you.
5. **Test and score each pattern.** Score quality 1 to 5 and consistency 1 to 5. The repo's rule: a pattern is **primary** at 4 and 4, **enrichment** at 4 and 3, and **killed** at quality 2 or below.
6. **Compute accuracy.** Primary patterns (4 and 4 or better) plus enrichment patterns, divided by all patterns tested, times 100. Use the repo's formula in `SKILL.md`. Also check the plain version: of the companies where you knew the answer, how many did the process find?
7. **Iterate, up to three rounds.** Simple goals take one round, hard ones two or three. Write "was X%, now Y%" after each round.
8. **Run your holdout once.** Keep 3 or 4 test companies you never looked at while tuning. Run them at the end. This is the number you quote.
9. **Add your review note.** One paragraph: what you checked by hand and what you still don't trust.

## What a real run looks like

These numbers are from the repo's own reports, so you can see the shape before you build yours.

* The news enrichment scored **0.974 on the development set and 0.997 on the holdout** with the best model. The smallest model scored 0.669 and 0.606. A mid-size one scored 0.887 and 1.000 for less than half the cost. Try the cheap model first and move up only when the score tells you to. Check your plan's rate and write down the cost per company.
* Run the same prompt twice at temperature 0 and the score still moves. The repo saw 0.887 then 0.869 and puts the run-to-run spread at about **0.03**. So a result within 0.03 of your line is noise. Do not celebrate a 0.91.
* The same model and the same prompts scored **0.306** on news events with one search provider and **0.976** with another. The only change was the search. That is why you test the search step, not just the prompt.

![A weak research claim next to a research claim with its test: companies tested, answers known, score, cost, what broke](img/c8078d77/4337c645957f433380f1937d89131385.webp)

A weak research claim next to a research claim with its test: companies tested, answers known, score, cost, what broke

## The template

Copy this into your case study.

Copy

```
Goal sentence: <one fact for one company>
Test set: <N> companies, <n> tiny, <n> mid-size, <n> large
Known answers written first: <N>
Rounds: <1 to 3>, accuracy <X%> -> <Y%>
Holdout (never tuned on): <N> companies, <score>
Cost per company: <$>
Killed patterns: <list, with why>
What broke: <one thing, and the fix>
Human review: <what I checked by hand>
```

## Weak vs good

WEAK, then GOOD (example)

* **"Built an AI research agent that finds competitors for any company."**: "Competitor finder. 10 companies, 6 for tuning and 4 held out. Tuning went 71% to 90% in two rounds. Holdout 87%. About $0.03 a company. Failed on 2 tiny companies with no review pages, so it now says 'not enough evidence' instead of guessing."
* ***No number. I can't tell if it works.***: *One number, one limit, and a fix. I trust the rest.*

The good example uses invented numbers, for teaching.

## Common mistakes

* **Tuning on your test set.** If you adjust until the test companies pass, the score means nothing. Keep a holdout.
* **Only testing famous companies.** They pass every time. Add tiny ones.
* **Trusting one run.** Run it twice. If the score moves more than 0.03, say so.
* **Skipping the human step.** The score gets you to review. It does not replace it.

## Run it with your tools

If you use Claude Code, put the research-process-builder repo's `SKILL.md` where Claude can load it and say: "Build a research process for <goal sentence> using this skill. Stop after each checkpoint and ask me." The skill has five checkpoints (goal, patterns, test results, iteration results, preview). Answer each one yourself.

Run the free path first: the process files in your agent. Move to the paid scored loops only when the free run shows the idea works. They need `--allow-paid`, and `--dry-run` shows what would run without spending. The repo needs an OpenAI key and a search key for the paid loops. The process files alone run in any agent you already have.

**Your deliverable:** one process file, a test table of 6 to 10 companies, a holdout score, the cost per company, and the filled-in template above.

## Agent prompt

Copy

```
You are helping me build portfolio project 1: a research process I can prove.
My goal sentence: <sentence>
1. Ask me for 6 to 10 test companies across large, mid-size and tiny. Do not choose them for me.
2. Ask me to write the correct answer for 3 to 5 of them before you run anything. Keep those answers in a separate file. Never include them in a prompt.
3. Propose 15 to 20 search patterns. Score each one quality 1 to 5 and consistency 1 to 5. Show me every output, not only the score.
4. Mark primary (4 and 4), enrichment (4 and 3), killed (quality 2 or lower). Show accuracy as passed over tested.
5. Stop after each round and ask me what I saw. Max 3 rounds.
6. Run the holdout once at the end. Then run the same prompt a second time and tell me the difference between the two runs. If it is within 0.03, call any result near my accuracy line noise.
7. Fill the template. Do not invent a number. Say "not measured" for anything I did not test.
Ask before any paid call.
```

## Post it

Post this in General, and in the matching category if there is one, to get feedback.

Share your goal sentence and your holdout score in the community.

Copy

```
Goal sentence: <one fact>
Companies tested: <N>
Holdout score: <X%>
What broke: <one line>
Where I'd like feedback: <one line>
```

## Before you call it done

* **Answers first:** the known answers were written before the first run
* **Holdout used once:** you did not tune on it
* **Cost written down:** per company, not per month
* **One failure shown:** the case study says what broke

## Related

* [What a GTM engineer does and what we hire for](#/l/2143fa8d4b)
* [Build a warm leads list](#/l/ad69ab568d)
* [Write it up so a hiring manager gets it in 30 seconds](#/l/2227f4ec2d)
* [Research your market by hand](#/l/5a9350afb5)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Build a warm leads list from a competitor's audience

Lesson id ad69ab568d. Source: https://www.skool.com/legion/classroom/6f83a56a?md=12336dcc050e4f02bd6a0c88bac8cc28

Outcome: you'll have a ranked list of people who already engage with your market, scored against your ICP, with the cost of the run written down.

**When you're done:** you'll have a ranked list of people who already engage with your market, scored against your ICP, with the cost of the run written down.

**Do this now:** write your ICP in five lines: job titles, industries, company size, countries, and one sentence on the pain you solve. You'll save it in the linkedin-warm-leads repo's ICP file in steps 3 and 4.

## Why this is project 2

A warm list is people who fit your ICP and already engage with your market. This project turns one competitor-founder profile into a ranked list and a cost.

**Do this:** open LinkedIn and pick one profile whose audience is your buyer. Copy its URL into your notes.

## What you're using

[linkedin-warm-leads](https://github.com/LeadGrowGTM/linkedin-warm-leads) is a public repo. Every file named in this lesson is in that repo, or is made by it. You point it at one LinkedIn profile and it:

1. collects the people who reacted to or commented on recent posts
2. scores each one against your ICP (1 to 5 fit) and by how much they engaged (high, medium, low intent)
3. writes `ranked_engagers.csv`

It needs Python 3.11 or newer. The core run needs an Apify token and an OpenAI key. A run costs a few dollars. The scraper bills per item, so check your plan's rate and ask the repo for an estimate before you run. A run of 8 posts is around 1,200 items. The scoring step costs far less than the scrape.

## The steps

1. **Pick a source profile.** Choose someone whose audience is your buyer, not a celebrity. A founder or operator in your niche, posting weekly. Prefer a profile whose audience works at growing companies. You'll confirm it in step 5. If the people you find work at stalled companies, the list is cold however warm the engagement.
2. **Install and set your ICP.**

Copy

```
git clone https://github.com/LeadGrowGTM/linkedin-warm-leads
cd linkedin-warm-leads
pip install -r requirements.txt
cp .env.example .env     # put your keys in, never in the repo
python setup_icp.py
```

`setup_icp.py` asks about eight questions and writes `icp.yaml`. You can write it by hand instead. That skips the OpenAI polish step, so the words stay yours.

1. **Run it on one profile.**

Copy

```
python run.py --profile <linkedin-profile-url> --slug myrun --icp icp.yaml
```

Defaults pull 100 reactions and 50 comments per post, from the last month. It takes 2 to 5 minutes. Output lands in `output/myrun/`: `engagers.json`, `recipient_icp.json` and `ranked_engagers.csv`.

1. **Read the top 10 by hand.** Do the headlines match your ICP? The scoring prompt is told to be "honest and stingy": most people on a viral post are not buyers and should score 1 or 2. If your top 10 look wrong, fix `icp.yaml` and run again.
2. **Apply the growth filter.** For every row scored 4 or 5, up to your top 20, check one growth signal per company: open sales or GTM roles on their careers page, headcount up over the last year on LinkedIn, a funding round in the last 12 months, or a new location. Drop any with none. Write down how many you dropped.
3. **Find emails, cheapest first.** This is a waterfall: never pay for what a cheaper step already found. The repo has one email step (`src/email_enrich.py`, which marks each row `sendable` when the address is verified deliverable). Put the cheaper sources in front of it yourself: our own database first, then QuickEnrich, then AI Ark, verifying after each. If a finder is out of credits, skip it and continue. Do not guess addresses from a pattern. Record how many each step found and what each cost.
4. **Stop before sending.** Do not push to a sequencer in this project. Your case study shows the list and the gate, not a blast.

Weekly version: copy `targets.example.txt` to `targets.txt`, list 2 to 5 profiles, and run `/weekly-sweep` in Claude Code. It confirms scope and estimated spend first, runs one profile at a time, and skips anyone it has seen before.

![The warm leads flow: one profile in, engagers collected, scored against your ICP, growth filter, email waterfall, a list you stop and read](img/c8078d77/6d6f5d456bd14e16a4652785e4c346e5.webp)

The warm leads flow: one profile in, engagers collected, scored against your ICP, growth filter, email waterfall, a list you stop and read

## What to record

The repo's score is `icp_fit` times a bonus for engagement count times an intent weight (high 1.0, medium 0.6, low 0.3). Likes, empathy and entertainment reactions are low intent. Interest, praise and appreciation reactions are medium.

Track these, because they are your proof:

* items collected and cost of the run
* how many scored `icp_fit` 4 or 5
* how many of those you checked passed the growth filter
* emails found at each step of your waterfall, and cost per email
* rows you would send, and the one thing that made you drop the rest

## Weak vs good

WEAK, then GOOD

* **"Scraped 3,000 LinkedIn engagers and enriched them with AI."**: "One founder profile, 8 posts, about 1,200 items, $2.10. 31 scored 4 or 5 on my ICP. I checked the top 20 and 12 showed a growth signal. Emails for 7 found free, 3 more through the paid step. Stopped at 10 rows and read each one."
* ***Volume, no filter, no cost.***: *Every step has a count. I can see where it narrowed and why.*

The example numbers above are invented to show the shape. Use your own.

## Common mistakes

* **Treating likes as interest.** A like is one tap. Weight comments and repeat engagement.
* **A vague ICP.** "B2B" scores everyone a 3. Name titles and a size range.
* **Skipping the read.** Open the top 10. If you would not email them, the score is wrong.
* **Pushing to a sequencer.** Not in a portfolio project. Never use a real company's list in public.

## Run it with your tools

If Apify isn't an option, the README names a free follower-export tool whose CSV you can feed into the same scoring. If you run this in Claude Code, `CLAUDE.md` in the repo tells the agent to confirm with you before each step. Keep that.

**Your deliverable:** the ranked list the repo writes (sample data only, no real people in public), a one-page note with the counts above, your waterfall order with cost per step, and your ICP file.

## Agent prompt

Copy

```
You are helping me build portfolio project 2 with linkedin-warm-leads.
My ICP is in the repo's ICP file. My source profile is <url>.
1. Check my ICP file has titles, industries, company_size, geos and a one-sentence summary. Ask me for anything missing.
2. Tell me the estimated Apify cost before you run. Wait for my yes.
3. Run one profile. Show me the top 10 rows and ask if they look right.
4. For the rows scored 4 or 5 (top 20 at most), check one growth signal per company (open GTM roles, headcount growth, funding in 12 months, new location). Tell me which you dropped and why.
5. Plan an email waterfall, free sources first, paid lookup last. Show the order and what each step cost. Only send misses to the next step.
6. Write the counts: items, cost, fit 4 or 5, passed growth, emails found per step.
7. Do not push or send anything. Use sample data in anything I will publish.
```

## Post it

Post this in General, and in the matching category if there is one, to get feedback.

**Post it:** share your counts and what you'd change.

Copy

```
Source profile (type, not name): <who they are>
My ICP in one line: <line>
Items collected / cost: <N / $>
Fit 4 or 5: <N>, passed growth: <N>
Where I'd like feedback: <one line>
```

## Before you call it done

* **ICP written down:** five lines, not "B2B"
* **Top 10 read by hand:** you would email them
* **Growth checked:** you dropped some
* **Waterfall counted:** each step has a number
* **Nothing sent:** the case study shows a gate

## Related

* [Build a research process you can trust](#/l/953c79a940)
* [Build a tech stack segment](#/l/9181682243)
* [Find the roles and the people](#/l/82781ab527)
* [The four-layer list](https://www.skool.com/legion/classroom/d7d98a18?md=b3cb0baa64b246d3ba396b87409d74a7)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Build a tech stack segment for free

Lesson id 9181682243. Source: https://www.skool.com/legion/classroom/6f83a56a?md=e644f885bbee47f0b4d8cf1dc21dabef

Outcome: you'll have a list segmented by the tools each company uses, with a hit rate and a hand-checked accuracy number.

**When you're done:** you'll have a list segmented by the tools each company uses, with a hit rate and a hand-checked accuracy number.

**Do this now:** write down one tool that tells you a company is a buyer. Example: a company running an outbound sequencer probably cares about email. That tool is your segment signal.

## Why this is project 3

Tech stack is a checkable signal, and a free scan beats a paid lookup on every row it can answer. Cheapest source first, paid only for the misses.

**Do this:** list 25 company domains in a spreadsheet, one per row. You scan them in the steps below.

## What you're using

[techsight-cli](https://github.com/LeadGrowGTM/techsight-cli) is a public Python tool (every file named here is in that repo) (3.10 or newer, no API keys). Give it domains or a CSV and it fills in a Tech Stack column from the website, DNS records, headers, cookies and certificates.

Copy

```
pip install -e ".[dev]"
techsight scan hubspot.com
techsight scan hubspot.com -j
techsight enrich -i leads.csv -o leads-enriched.csv
```

It knows about 7,500 technologies. It trusts a match more when two independent kinds of signal agree, and the default confidence floor is 95. A match from page HTML alone is capped at 50%, so with the default floor it never passes by itself.

## The steps

1. **Start from growing companies.** Your input list should already be filtered to companies that are growing: open roles, headcount up, a funding round in the last 12 months, a new office. Free tools run on volume, but a stack on a stalled company is a wasted row. Say how you got the list (see [Find the roles and the people](#/l/82781ab527)).
2. **Make a CSV with a `Website` or `domain` column.** The tool finds columns called `domain`, `website`, `company domain` or `url`, and adds `Tech Stack` if there is none. 100 to 300 rows is plenty.
3. **Scan three domains by hand first.** `techsight scan <domain>`. Open each site yourself and check whether what it found is true. If it's wrong, you have found out before running 300.
4. **Run the enrich.**

Copy

```
techsight enrich -i leads.csv -o leads-enriched.csv --domain-col "Website"
```

`--mode lite` is homepage plus DNS and takes about 0.15 seconds a domain. `--mode deep` adds ten subpages and takes about 0.35. Start with lite and re-run only the empty rows in deep. The tool doesn't do this for you, so it's two runs. That is your waterfall inside the tool. 5. **Set the confidence floor on purpose.** 95 is strict. `-c 70` returns more, with more mistakes. Pick one, and write down why. 6. **Measure your own accuracy.** Take 25 rows at random. For each, check by hand whether the tool's answer is right, and whether a tool it missed is actually there. The repo has no accuracy figure. Yours is the one that counts. 7. **Segment.** Filter to rows with your signal tool. That is segment one. Rows with a competitor of that tool is segment two. Rows with neither stay out. 8. **Pay only for the misses.** If you want the rows that came back empty, this is where a paid tech-stack lookup earns its place. Pick any that charges per row and has a free trial or pay as you go plan, price 10 rows first and write the cost per row. Send only the empty rows. Write down the share you did not have to pay for.

![The tech stack waterfall: free scan on every domain, deep scan on the empty ones, paid lookup only on what is still empty, then a hand check of 25 rows](img/c8078d77/e5b71c68b3744cd4954e131f53bce6fc.webp)

The tech stack waterfall: free scan on every domain, deep scan on the empty ones, paid lookup only on what is still empty, then a hand check of 25 rows

## What to record

* rows scanned, rows with a non-empty Tech Stack (your hit rate)
* time for the batch (the repo measured about 1,600 domains a minute in lite mode at 200 workers, and about 1,440 at 50)
* confidence floor you picked and why
* hand-check result: of 25 rows, how many right, how many missed
* segment sizes, and the rows you sent to the paid step

## Weak vs good

WEAK, then GOOD

* **"Enriched 5,000 companies with tech stack data using a custom tool."**: "300 growing companies. Free lite scan found a stack on 211 (70%). Deep scan found 38 more. 51 empty rows went to a paid lookup. Hand check of 25: 22 right, 2 missed a tool, 1 wrong. Segment: 64 companies using the signal tool."
* ***No hit rate, no check. I can't tell if I should trust the segment.***: *The free path did most of it, and the error rate is known.*

Numbers are an example. Use yours.

## Common mistakes

* **Trusting a match from HTML alone.** The tool caps it at 50% for a reason.
* **Lowering the floor to get more rows.** More rows with more errors is a worse segment.
* **Not reading a failure.** If the certificate service is down, subdomain detection quietly does nothing (the techsight-cli repo's `AGENTS.md` says so). A thin result may be a failed check, not an empty company.
* **Too many workers.** Above about 300, DNS starts rate limiting and your hit rate drops. 200 is the sweet spot the repo found.

## Run it with your tools

In Claude Code, give the agent the repo and the CSV and ask for the three-domain hand check first. If you build lists in a spreadsheet or table tool, run the same logic there: a free column first, a paid column only on rows where the free one is empty.

**Your deliverable:** an enriched CSV (sample companies only), the hit rate, your 25-row accuracy check, the confidence floor you chose and the segment sizes.

## Agent prompt

Copy

```
You are helping me build portfolio project 3 with techsight-cli.
My input is leads.csv with a Website column. My segment signal is <tool>.
1. Confirm every company in the file is growing. Ask me what growth signal I used. If I have none, stop.
2. Run techsight scan on three domains and show me the output. Tell me what I should check by hand before we run the batch.
3. Run enrich in lite mode, then deep mode only on empty rows. Report rows scanned, hit rate for each pass, and time.
4. Pick 25 random rows. List the domain and what techsight found. I will check each. Compute accuracy from my answers, not yours.
5. Build segment 1 (uses <tool>) and segment 2 (uses a competitor). Show counts.
6. List the rows still empty. Tell me the cost to send only those to a paid source. Do not call one.
```

## Post it

Post this in General, and in the matching category if there is one, to get feedback.

Copy

```
List source and growth filter: <one line>
Rows / hit rate: <N / %>
Hand check (25 rows): <right / missed / wrong>
Segment size: <N>
Where I'd like feedback: <one line>
```

## Before you call it done

* **Growth first:** the list was filtered before the scan
* **Hand check done:** an accuracy number you measured
* **Floor chosen:** 95 or lower, with a reason
* **Waterfall shown:** free, then deep, then paid on misses only

## Related

* [Build a warm leads list](#/l/ad69ab568d)
* [Build a buyer language brief](#/l/0460ad48c5)
* [Find the roles and the people](#/l/82781ab527)
* [Build your list](https://www.skool.com/legion/classroom/d7d98a18)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Build a buyer language brief from Reddit

Lesson id 0460ad48c5. Source: https://www.skool.com/legion/classroom/6f83a56a?md=b070d86befe0424c9acea05504e83d2c

Outcome: you'll have a one-page brief of the exact words your buyer uses, with five copy lines that each trace to a real thread.

**When you're done:** you'll have a one-page brief of the exact words your buyer uses, with five copy lines that each trace to a real thread.

**Do this now:** write the problem your market complains about in one sentence, the way they'd say it at 11pm. Not the way a marketer would.

## Why this is project 4

Copy that uses the buyer's own words gets read. This project pulls those words from public threads and keeps the source link.

**Do this:** write your buyer's problem the way they'd say it at 11pm, in one sentence.

## What you're using

[reddit-find](https://github.com/LeadGrowGTM/reddit-find) is a free public Python tool, no keys needed. It does the fetching. You and your AI do the analysis. It has four commands: `search`, `fetch`, `post` and `discover`.

Copy

```
pip install reddit-find
reddit-find search "b2b cold email" -s sales --titles-only --max-age-days 90 -o scan.md
reddit-find post <full-reddit-post-url> -o post.md
```

Pass the subreddits yourself with `-s`, or use `reddit-find discover` to find them. You do not need a search key.

## The steps

1. **Name your market and three subreddits where its people complain.** Use `reddit-find discover "<topic>"` to find them, or the cluster table in the README.
2. **Scan titles only (pass one).** Run `search` with `--titles-only`. In 5 to 10 seconds you get a table: score, comments, date, title, link. This is cheap on purpose.
3. **Mark each title HIGH or SKIP.** The repo's rule: HIGH is a pain, venting or comparison title with more than 50 upvotes or more than 30 comments. SKIP is memes, off-topic and self-promotion. Keep about 8 HIGH threads, which is the `--top-threads` default.
4. **Fetch the full threads (pass two).** Use `post <url>` on each thread you chose. (`fetch` picks threads by its own ranking, so you lose your HIGH or SKIP pick.) A full fetch on 40 posts takes over 80 seconds because Reddit rate limits, so only spend it on HIGH threads.
5. **Check the dates.** `search` looks back 1825 days by default and `fetch` looks back 365. Pass `--max-age-days 90` for recent pain. Stale pain gives stale copy.
6. **Pull the words.** Read the posts and top comments. Copy, word for word, into a table: the pain phrase, the objection, the tool they complain about, and a trigger event, for example "after our third bounce" (made-up example).
7. **Turn five into copy lines.** One line each, using the buyer's words, with the thread link beside it.
8. **Write the limit.** Reddit speaks for people who post. Say who is missing.

![From scan to copy: titles scan, HIGH or SKIP, full threads, verbatim phrases, five copy lines each with its thread](img/c8078d77/67d8b17e4ffc485e89c1040209e57d2b.webp)

From scan to copy: titles scan, HIGH or SKIP, full threads, verbatim phrases, five copy lines each with its thread

## The template

Copy

```
Market: <who>
Subreddits: <three>
Threads scanned: <N>, marked HIGH: <N>, read in full: <N>
Window: <days>

Phrase (verbatim) | Type (pain / objection / tool complaint / trigger) | Thread | Date
------------------+----------------------------------------------------+--------+-----
<quote>           | <type>                                             | <link> | <date>

Copy line 1: <line using their words>   Source: <thread>
... five lines

Who is missing from this data: <one line>
```

## Weak vs good

WEAK, then GOOD

* **Copy: "Are you struggling to scale your outbound efficiently?" Source: none.**: Copy: "Sent 5,000 emails, got 3 meetings?" Source: the repo README's own example thread.
* ***Sounds like every ad. No evidence anyone says it.***: *Their sentence, their number, a link I can open.*

That quote is the README's own example. Yours must be real, linked and dated.

## Common mistakes

* **Reading titles and stopping.** The comments are where the objections live.
* **A thin result taken as an empty topic.** The tool returns nothing on any error and gives up after one retry when Reddit rate limits it. Run again later before you conclude there is no data.
* **Quoting a person.** Use the phrase, link the thread, never put a username in a public page.
* **Treating Reddit as your whole market.** It is one slice. Check one phrase against a call, a review site or a customer.

## Run it with your tools

Install the Claude Code skill with the one-line installer in the README (it puts the reddit-find skill in your Claude Code skills folder). The skill's default numbers are out of date, so use the numbers in this lesson. Then ask: "Run reddit-find on <topic> in these three subreddits. Show me the title table first. Do not fetch comments until I pick the threads." Keep the human pick.

**Your deliverable:** the filled template, five copy lines with sources, and the filters you used (window, minimum score).

## Agent prompt

Copy

```
You are helping me build portfolio project 4 with reddit-find.
My market: <who>. Their problem: <sentence>.
1. Suggest three subreddits with discover. Show me; I choose.
2. Run a titles-only scan. Show the table. Mark each HIGH (pain, venting or comparison with 50+ upvotes or 30+ comments) or SKIP. Explain each SKIP in a few words.
3. After I pick threads, fetch them. Report the dates. Warn me if any are older than a year.
4. Extract only verbatim phrases into the table: pain, objection, tool complaint, trigger. Never paraphrase. Never include usernames.
5. Write five copy lines that use those exact words, each with its thread link.
6. Tell me who is not represented in this data.
7. If a fetch returned nothing, say it may be a rate limit, not an empty topic.
```

## Post it

Post this in General, and in the matching category if there is one, to get feedback.

Copy

```
Market: <who>
Threads read: <N>
Best phrase I found (verbatim): <quote>
The copy line it became: <line>
Where I'd like feedback: <one line>
```

## Before you call it done

* **Verbatim:** every phrase is word for word
* **Linked:** every copy line has a thread and a date
* **Recent:** nothing older than your window unless you say so
* **Limit stated:** who is missing

## Related

* [Build a tech stack segment](#/l/9181682243)
* [Build an agent loop that checks itself](#/l/4e3e4ba809)
* [Write it up so a hiring manager gets it in 30 seconds](#/l/2227f4ec2d)
* [Write the copy](https://www.skool.com/legion/classroom/39acafba)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Build an agent loop that checks itself

Lesson id 4e3e4ba809. Source: https://www.skool.com/legion/classroom/6f83a56a?md=17d5719799ec469aaa8c1378e8f32bbc

Outcome: you'll have one small task finished by an agent loop, with a score sheet showing what a second agent caught that the first one missed.

**When you're done:** you'll have one small task finished by an agent loop, with a score sheet showing what a second agent caught that the first one missed.

**Do this now:** pick one small, checkable task in a repo you own, such as "write a README that lets a stranger run this tool in 5 minutes". Write three things a good result must have. Those are your rubric.

## Why this is project 5

One agent builds, a second agent that can't see the builder's notes grades the result, and you approve twice. It is the shape the loop-engineer repo uses.

**Do this:** run `git --version`, `gh --version` and `bun --version` and note which fail. You'll install those first.

## What you're using

[loop-engineer](https://github.com/LeadGrowGTM/loop-engineer) is a public Claude Code plugin.

Copy

```
/plugin marketplace add LeadGrowGTM/loop-engineer
/plugin install loop-engineer@loop-engineer
```

Restart Claude Code, open your repo, and run `/loop-engineer:setup-harness`. It creates the folders and files, and runs a smoke test.

Be honest with yourself about setup. It needs Bun, git, an authenticated `gh`, `no-mistakes`, `tasks-axi` (Node 20 or newer) and `treehouse`. Some are pinned to exact versions in the loop-engineer repo's dependencies doc, and `/loop-engineer:setup-harness` installs the grill skill. On Linux you also need PowerShell 7. The repo says a live cloud Claude Code session isn't proven to work. This is the project with the most setup of the five. If you hit a missing tool the run stops on purpose. There is no shortcut around the gates.

## The roles

* **Planner**: Job: Writes the brief and plan from your goal; Boundary: Read, glob and write only
* **Maker**: Job: Does the work, phase by phase; Boundary: Does not score its own work
* **Prover**: Job: Runs the live thing and reports works or broken; Boundary: The Checker does the scoring
* **Checker**: Job: Scores each rubric line out of 5 with file and line evidence; Boundary: No Bash, no view of the Maker's reasoning
* **Shipper**: Job: Pushes only after your explicit yes; Boundary: Never merges

The Checker has read, glob and write tools only. That is the point. It scores the artifact as delivered, not as intended, and the repo tells it to take the lower score when unsure.

**Do this:** write which of these roles you will play, and which you hand to the agents.

## The steps

1. **Author the goal.** Run `/write-goal-prompt` and answer its questions. State the task, the three rubric lines, and the pass score.
2. **Start the run.** Hand the goal prompt to the agent in Claude Code; it calls the lifecycle for you (`start`, `record-grill`, `validate`, `finish`, `audit`). You answer the grill and approve the gates. After every start there is a required grill: an agent attacks your plan and asks what is unclear. Answer it, even for a clear task.
3. **Approve the plan.** Read the plan. The pass score is written into the plan the plugin creates. Only scope you approved enters the build. New scope waits for new approval.
4. **Let it build.** Work happens in its own worktree on a branch named `wt/<task-id>`, so your main branch is untouched.
5. **Read the proof.** The Prover must show real command output ("47 passed, 0 failed"), not "tests pass".
6. **Read the score sheet.** The cycle log the plugin writes has each dimension out of 5 with evidence. The loop repeats up to 3 cycles until it passes, or stops if the last three scores are within 0.1 of each other (a plateau).
7. **Approve shipping separately.** A pass does not authorize a push. You say yes once to ship; it runs the `no-mistakes` pipeline once, opens a PR, and never merges.
8. **Write down what the Checker caught.** Pick one dimension that scored low in cycle one and what changed. That is your case study.

![The loop: you write the goal and rubric, the maker builds in its own branch, the checker scores with evidence, you approve each gate, ship opens a pull request and never merges](img/c8078d77/7d69ecfc88d949afa25b5ef156a978a7.webp)

The loop: you write the goal and rubric, the maker builds in its own branch, the checker scores with evidence, you approve each gate, ship opens a pull request and never merges

## What you'll find in your repo

The loop-engineer plugin creates a folder for each goal in your repo with the brief, the plan, a progress log, the cycle log, a run record and the grill record. The cycle log is your proof.

## Weak vs good

WEAK, then GOOD

* **"Built an autonomous agent system that ships code."**: "Task: README for a CSV tool. Rubric: runs in 5 minutes, covers errors, no unexplained jargon. Cycle 1 scored 3.0. Checker found step 4 used a flag that does not exist. Cycle 2 scored 4.7 (example numbers). I approved the plan and the push separately. PR opened, not merged."
* ***No rubric, no score, no approval. It could have been luck.***: *A number moved because a separate agent found a real flaw.*

The example is invented to show the shape. Use your own run.

## Common mistakes

* **A fuzzy rubric.** "Good quality" can't be scored. "A stranger runs it in 5 minutes" can.
* **A big first task.** Pick one you could finish in an afternoon. The loop is the lesson, not the task.
* **Approving ship because it passed.** Passing and shipping are two separate yeses.
* **Skipping the grill.** It is where you find out your goal was unclear.

## Run it with your tools

Not on this stack? The idea carries to any agent: one that builds, a separate one that grades against a written rubric with no access to the first one's notes, and you in between. Draw it, write the rubric, run two sessions by hand, and show the score sheet. The plugin makes it repeatable; the idea is what the hiring manager is buying.

**Your deliverable:** your cycle log (or your hand-made score sheet), the rubric, what the Checker caught, and the PR link.

## Agent prompt

Copy

```
You are helping me plan portfolio project 5 with loop-engineer.
My repo: <path>. My task: <one sentence>.
1. Ask me for three things a good result must have. Rewrite each so a stranger could score it 1 to 5. Show me.
2. Check my machine for the required tools and versions. List what is missing. Do not install anything without asking.
3. Draft the goal prompt. Stop and wait for my approval before starting.
4. After the run, summarize the cycle log: score per dimension per cycle, the weakest dimension, what changed, and what the Checker caught that the Maker missed.
5. Never ship or merge. Ask me for a separate yes to ship.
6. Do not invent costs or run times. Say "not measured" for anything I did not record.
```

## Post it

Post this in General, and in the matching category if there is one, to get feedback.

Copy

```
Task: <one sentence>
Rubric (3 lines): <lines>
Cycle 1 score / final score: <X / Y>
What the checker caught: <one line>
Where I'd like feedback: <one line>
```

## Before you call it done

* **Rubric is scoreable:** a stranger could grade it
* **Two yeses:** one for the plan, one for shipping
* **Real proof:** command output, not claims
* **Not merged by the loop:** you or your team merges

## Related

* [Build a buyer language brief](#/l/0460ad48c5)
* [Write it up so a hiring manager gets it in 30 seconds](#/l/2227f4ec2d)
* One agent before a swarm
* Launch one change through a gated command

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Write it up so a hiring manager gets it in 30 seconds

Lesson id 2227f4ec2d. Source: https://www.skool.com/legion/classroom/6f83a56a?md=e06cf2aa6c624b93bd0644799e8ef0b5

Outcome: you'll have a one-page portfolio with two case studies and a 2-minute walkthrough video, and a friend will be able to say what you do after 30 seconds on it.

**When you're done:** you'll have a one-page portfolio with two case studies and a 2-minute walkthrough video, and a friend will be able to say what you do after 30 seconds on it.

**Do this now:** open a blank doc and write one sentence: "I'm a GTM engineer. I build <kind of system> for <kind of team>." That is your headline.

## Why 30 seconds

When I hire, a lot of people apply. A link I can open and read fast beats a long CV. Treat 30 seconds as your target for the reader.

**Do this:** hand your best project's notes to one friend, set a 30-second timer, and ask what you do.

## The page, top to bottom

Build it in this order. Each part is one section.

1. **Headline.** Your one sentence. If it helps, add one line on where you came from (sales, recruiting, ops). "Started on a sales floor, not in a CS program" answers a question before it's asked.
2. **What you want.** Role, location, remote or not. One line.
3. **How to reach you.** A booking link, email and LinkedIn. Repeat it in the footer.
4. **Three or four numbers you can defend.** Real counts only: "2 projects shipped", "cost $0.03 a company", "tested on 10 companies". If you don't have business numbers yet, use honest build numbers. Never invent one.
5. **One moving piece.** A 2-minute screen recording of a project running. One is enough.
6. **Tools as plain text.** Only the ones you've built with.
7. **Your projects.** Two or three cards. Each is one line and a link to its case study.
8. **One map.** A single diagram: signals in, your systems in the middle, where the work lands. Mermaid is free.
9. **Career, newest first.** Two to four results per job.

## The case study

One page per project. Same headings every time so a reader learns the shape once.

Copy

```
[Project name] - [status: finished / half-built / draft]
Built with: <tools as text>

The problem: <one sentence in a sales team's words>
What I built: <3 to 5 steps, one line each>
The map: <diagram>
How I know it works: <the number: score, hit rate, cost, count>
What broke: <one thing, and the fix>
What I'd do with more time: <one line>
Try it: <repo or demo link>
```

The "How I know it works" line is the one that gets read. Pull it from the project you built:

* [Research process](#/l/953c79a940): the holdout score and cost per company
* [Warm leads](#/l/ad69ab568d): items collected, cost, how many scored fit 4 or 5, how many passed your growth filter
* [Tech stack segment](#/l/9181682243): hit rate and your 25-row accuracy check
* [Buyer language](#/l/0460ad48c5): threads read, five phrases and the copy lines with sources
* [Agent loop](#/l/4e3e4ba809): the score before and after the checker, and what it caught

Label unfinished work as unfinished. Mark your half-built systems and say what didn't ship. It makes the finished ones easier to believe.

![A skills-list write-up next to a case study that has a job, a number and a failure](img/c8078d77/70eecb4694e4418eb33b67ef1cee0afd.webp)

A skills-list write-up next to a case study that has a job, a number and a failure

## Rules for what goes public

* **No client data, ever.** Use public data or clearly fake sample data.
* **No client or employer names without written permission.** Round or label the numbers if you must.
* **Never publish a real person's email or name from a scraped list.**
* **No keys, tokens or internal addresses in screenshots.** Look at every screenshot before you post it.

## Record the walkthrough

Two minutes, one project. Say it in this order: the problem, what you built, the number, what broke. Open with the result, not "hi, my name is". Show the screen, not your face. Upload it unlisted and link it from the case study.

## Weak vs good

WEAK, then GOOD

* **"Passionate GTM engineer with expertise in AI, automation, Clay, n8n, Zapier, Python, SQL and more. Built many workflows."**: "I'm a GTM engineer. I build research and list systems that check themselves. Competitor finder: 10 companies, 84% on a holdout I never tuned on, $0.04 a company. Broke on tiny companies, so it now says 'not enough evidence' instead of guessing."
* ***A skills list. Nothing I can open.***: *A job, a number and a failure, in 30 seconds.*

The good example is made up (84% and $0.04 are invented) to show the shape. Yours has your numbers.

## Common mistakes

* **A tool tour.** "Connected A to B to C" says what you clicked, not what problem you solved.
* **A pile of projects.** Two good ones beat eight thin ones.
* **No failure.** A page with no "what broke" reads as untested.
* **Burying the number.** It goes in the first lines of the case study, not the last.

## Run it with your tools

1. Make a public GitHub repo called `portfolio`.
2. Add one markdown file per case study, using the template above.
3. In the repo's Settings, open Pages and deploy from the main branch. That URL is your portfolio link.
4. Record the walkthrough with Loom or your computer's screen recorder, and upload it as unlisted.
5. Ask your agent to turn each project's notes into the template, then you cut every sentence that doesn't help a stranger decide. A public repo with a README is also your rung 1 proof from lesson 1.

**Your deliverable:** a live link to your portfolio page with two case studies, one walkthrough video, and your contact row.

## Agent prompt

Copy

```
You are my editor. I'm giving you my notes for a portfolio project.
1. Fill this template exactly: problem, what I built (3 to 5 steps), how I know it works (one number), what broke, what I'd do with more time, try it link.
2. Use only facts in my notes. If a number is missing, write "needs a number" and ask me. Never invent one.
3. Cut every sentence a stranger would not need. No hype, no adjectives like robust or seamless.
4. Remove client names, real people's names and emails, tokens and internal addresses. List what you removed.
5. Then write my headline in one sentence and a 4-line walkthrough script: problem, build, number, what broke.
```

## Post it

Post this in General, and in the matching category if there is one, to get feedback.

Copy

```
My portfolio link: <link>
Headline: <one sentence>
The number I lead with: <number>
Ask a stranger: what do I do, after 30 seconds? Their answer: <text>
```

## Before you send it to anyone

* **30-second test:** a friend says what you do without help
* **Every number defended:** you can explain how you got it
* **What broke is on every page**
* **Scrubbed:** no client data, no tokens, no real people's details

## Related

* [Build a research process you can trust](#/l/953c79a940)
* [Build an agent loop that checks itself](#/l/4e3e4ba809)
* [Find the roles and the people](#/l/82781ab527)
* The Getting hired track

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Find the roles and the people

Lesson id 82781ab527. Source: https://www.skool.com/legion/classroom/6f83a56a?md=ce910cd28a6f46439f51ef5af5951c86

Outcome: you'll have 20 companies you'd work for, each with a growth signal, the person who owns the problem, and a way to reach them.

**When you're done:** you'll have 20 companies you'd work for, each with a growth signal, the person who owns the problem, and a way to reach them.

**Do this now:** open Legion's [free hiring signals list](https://www.joinlegion.io/free-signals/hiring) and the [jobs page](https://www.joinlegion.io/jobs). Copy 40 companies into a sheet. You'll cut to 20.

## The job search is outbound, and you're the offer

A job hunt is a campaign: build a list, send proof, follow up once, track replies. The list is 20 rows, so read every one.

When I checked on October 19, 2026, the hiring list showed 392 GTM engineering and systems posts. A company posting that role is spending on how it sells.

**Do this:** make a sheet with the tracker columns below and paste in 40 companies.

## Growth comes first

If nothing else, go after growing companies. A company that is hiring, adding headcount, newly funded or opening a location has budget and a reason to hire you. A shrinking one doesn't.

Check one signal per company and write it down:

* **Hiring:** open sales, GTM or ops roles on their careers page, still live
* **Headcount up:** their employee count on LinkedIn is higher than a year ago
* **Funding:** a round in the last 12 months
* **New location or product:** announced in the last 6 months

No signal, drop it. This is how you get from 40 to 20.

**Do this:** add a Growth signal column to your sheet and fill it for every company before you score anything.

## The steps

1. **Collect 40.** Start with the hiring list and jobs page. Add companies from the directories method in [Find the directory for your market](#/l/cc369f51a6). Search for GTM roles with the dorks from [Turn Google into a list database](#/l/70d79dbb4f).
2. **Confirm each post is live.** Open the link. Save the URL, the title and the date you checked. Posts go stale fast.
3. **Check the growth signal.** One per company, with the date and where you saw it.
4. **Score what you want.** Team, stage, market, pay, and how much you'd learn. Be honest about what you're optimizing for. Score 1 to 5 each, add them, keep the top 20.
5. **Find the person who owns the problem.** Not whoever posted the job. For a GTM engineer seat it is usually the head of growth, RevOps, sales or GTM engineering. Search the company's team page, then LinkedIn. If you only have one person, use [reverse-engineer a market from one person](#/l/ecf2004590) to find the others.
6. **Check they still work there.** Open their LinkedIn profile and confirm the current title and a post from the last 90 days.
7. **Find a reachable email, cheapest first.** Run it as a waterfall and stop at the first hit:
   1. an address already public: their company site, a post, a talk page, a GitHub profile
   2. our own database, if you have access, then the email finders QuickEnrich and AI Ark in that order. Verify after each. If a finder is out of credits, skip it and continue
   3. stop. Do not guess addresses from a pattern. These are the same kinds of steps taught in [Build your list](https://www.skool.com/legion/classroom/d7d98a18): free first, paid for what's left At 20 rows this is a few minutes by hand. The logic is the same one our campaigns use for thousands.
8. **Log it.** One row per company in the tracker below.

![The job search list: 40 companies in, live post check, growth filter, scored to 20, the person who owns the problem, email waterfall](img/c8078d77/c3bb1d79d2124019beeef7c121a03274.webp)

The job search list: 40 companies in, live post check, growth filter, scored to 20, the person who owns the problem, email waterfall

## How we do it for ourselves

We run the same chain on ourselves: a daily pull of companies hiring GTM roles, company fill, qualify, find people, email waterfall, mail-host check, then an operator approves before anything sends. You're doing the manual version.

**Do this:** after each step above, write the count that survived in your tracker.

## The tracker

Copy this into a sheet.

Copy

```
Company | Post link + date checked | Growth signal + date | Score (1-5 x 5) |
Hiring manager (title, not just name) | Still there? | Email + how found |
Artifact I'll build | Sent (date) | Follow-up (date) | Reply
```

## Weak vs good

WEAK, then GOOD

* **"Applied to 150 jobs on a job board with the same resume."**: "20 companies. Each one has a live post (checked Oct 19), one growth signal, and the head of growth named. Emails: 4 found public, 9 from our database or QuickEnrich, 4 from AI Ark, 3 no email so I use LinkedIn." (invented numbers)
* ***A pile. No reason any of them is on the list.***: *Short, checked and reachable. I know why each is there.*

The numbers are an example. Use yours.

## Common mistakes

* **A list of 200.** You can't look at 200. Keep a short list you've really looked at.
* **A stale post.** If the role closed a month ago, you're writing to nobody.
* **Writing to the recruiter only.** Add the hiring manager. Apply in the portal as well.
* **Paying first.** The paid lookup is for rows the free steps missed.

## Run it with your tools

There is no member tool for this step, so it's manual in Claude Code with web search. Have an agent do the collecting and the live-post check while you do the scoring and the choosing. Give it the 40 and ask for the growth signal with a source link for each. Open every link yourself before you trust it.

**Your deliverable:** your tracker with 20 rows, each with a live post, a growth signal, a named hiring manager and an email or another way to reach them.

## Agent prompt

Copy

```
You are helping me build a 20-company job-search list for a GTM engineer role.
Here are 40 companies with post links: <paste>.
1. Open each post link. Mark live or closed with the date. Drop closed ones.
2. For each remaining company, find ONE growth signal (open GTM roles, headcount growth over a year, a funding round in the last 12 months, a new location) and give the source link and date. If none, mark "no signal".
3. Score each on the five things I told you I want: <team, stage, market, pay, learning>. Ask me if you do not know my priorities.
4. Keep the top 20 and show me the table. I will choose.
5. For each, find the title of the person who likely owns the problem, and a public source for their current role.
6. Suggest the cheapest way to reach them: public email first, then our own database, QuickEnrich and AI Ark, verifying after each and skipping any finder that is out of credits. No pattern guessing.
Do not send anything. Do not guess an email. Say "not found" when you cannot find one.
```

## Post it

Post this in General, and in the matching category if there is one, to get feedback.

Copy

```
Companies on my list: 20
How many had a live post / a growth signal: <N / N>
Emails found public / own database or QuickEnrich / AI Ark: <N / N / N>
Where I'd like feedback: <one line>
```

## Before you move on

* **Live check:** you opened every post
* **Growth signal:** each row has one, with a date
* **A named owner:** the title and a current source
* **Cheapest first:** paid only for misses

## Related

* [Write it up so a hiring manager gets it in 30 seconds](#/l/2227f4ec2d)
* [The outreach and the take-home](#/l/2cd684888b)
* [Turn Google into a list database](#/l/70d79dbb4f)
* [The four-layer list](https://www.skool.com/legion/classroom/d7d98a18?md=b3cb0baa64b246d3ba396b87409d74a7)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### The outreach and the take-home

Lesson id 2cd684888b. Source: https://www.skool.com/legion/classroom/6f83a56a?md=7c58fc117f534397aef74f3efaa4686f

Outcome: you'll have a note and a one-page proof of work ready for your top company, and a plan for the take-home if one comes.

**When you're done:** you'll have a note and a one-page proof of work ready for your top company, and a plan for the take-home if one comes.

**Do this now:** pick the one company from your list where you'd most like the job. Write the one problem you think their GTM team has right now, in one sentence.

## Proof beats a resume

Send the person hiring one short thing that answers "if this person started tomorrow, what would they do?"

For a GTM engineer the proof is a tiny build, because the job is building.

**Do this:** write the one problem their team has right now, in one sentence, from their job post. Quote their words.

## The proof-of-work artifact

A tiny version of the job, for one company. Keep it to one page.

1. **Read their post for the pain.** Say it asks for "signal-based outbound" and "a cleaner CRM".
2. **Build the small thing.** Use one of your projects. Start from growth: with the method from [Find the roles and the people](#/l/82781ab527), pick 20 accounts that look like their likely buyers and are hiring or newly funded. Add a tech stack column free first ([tech stack segment](#/l/9181682243)). Name one person at each, found free first and paid only for misses. Write one honest first line per row, from something true about the account.
3. **Stop there. Send nothing to their prospects.** Never email a company's customers or leads with your artifact. Build it, show the hiring manager, stop.
4. **Write one page.** What you built, how, the number (for example "20 accounts, 14 with a growth signal, 3 minutes a row by hand"), what you'd do in your first 30 days, and a link to your portfolio.
5. **Use public or sample data only.** Never a client's list.

## The note

Short. Your job is to get the page opened. Use the same rules as the copy lessons: open with something true about them ([Open with a line that is true about them](#/l/6429766c47)), make one clear ask ([Make one clear ask](#/l/ac1ac96843)), and cut every claim you can't trace ([Cut every claim you cannot trace](#/l/9106a0230d)).

Example note, written for teaching. Use your own real numbers. Keep it under 90 words.

Copy

```
Subject: <role>: I mapped 20 of your likely accounts

Hi <first name>,

Saw the <role> post. You're asking for <their pain, in their words>.
I built a small version: 20 accounts that look like your buyers, which
are growing, and one person and one honest first line for each. It's one page.

<link to the one-page artifact>

Happy to walk you through it in 15 minutes. I've also applied in the portal.

<your name>
<portfolio link>
```

Apply in the portal too. The note is an extra, not a replacement.

![The outreach timeline: proof of work built, note sent to the hiring manager, applied in the portal, one follow-up with something new a week later, then stop](img/c8078d77/fff965c2ee4e449281f37ef6fec34eb6.webp)

The outreach timeline: proof of work built, note sent to the hiring manager, applied in the portal, one follow-up with something new a week later, then stop

## Follow up once

A week later, send one follow-up that adds something new: a thing you learned about them, a number, a new section on your page. Then stop. If they don't reply, go to the next company and come back in a month with a new artifact.

## The take-home or work sample

Most loops run a screen, a take-home or work sample, a review where you defend your choices, and a final. Only 5 of the 33 posts we read described their process, so ask.

Here's how ours is scored, so you know what's behind the curtain:

* **It's a list build in Apollo.** A sample ICP and made-up prospects. It's paid. The same test goes to every candidate.
* **The first try is supposed to be rough.** We don't judge it.
* **We give feedback, then we watch for 15 to 30 minutes.** Do you name what to improve and start fixing, or defend the first version? We treat this as the real signal: how fast you course-correct.
* **We hire two people per seat.** The stronger one retrains the other before anyone is moved down.

How to handle any take-home:

1. **Ask before you start.** How is it scored, who reviews it, what's the time limit, is it paid?
2. **Keep to the time.** If they say 3 hours, stop at 3 and say what you'd do with more.
3. **Show your thinking.** A short note: what you tried, what you dropped and why, what you'd check next.
4. **Check your own work.** Count your rows in and out. Say which you trust least.
5. **When feedback arrives, fix fast.** Say "I'll change X" and do it. Don't argue the first version.
6. **Use the waterfall.** If the task needs enrichment, show the cheapest-first order and the cost logic.

Practice once on yourself. Write a sample ICP, build a 50-row list in 90 minutes, ask a friend for feedback, and time how long it takes you to fix.

## Weak vs good

WEAK, then GOOD

* **"Hi, I'm very interested in the GTM engineer role and have attached my resume. I would love to chat."**: "Saw the GTM engineer post. You're hiring for signal-based outbound. I built a 20-account list with a growth signal and a first line for each, one page. Happy to walk you through it. Applied in the portal too."
* ***Says nothing I can check. Goes in the pile.***: *Something I can open in 30 seconds, built for us.*

## Common mistakes

* **Emailing their prospects.** Never. It puts their relationships at risk, and you won't be hired for it.
* **A 12-page deck.** One page.
* **Following up three times.** Once, with something new.
* **Starting a take-home with no questions.** Ask how it's scored first.
* **Arguing with feedback.** The fix speed is the thing being graded.

## Run it with your tools

Have your agent draft the one-pager from your notes and the company's post, then you cut it to one page and check every number. Keep a copy of what you sent in your tracker.

**Your deliverable:** your one-page artifact and your note for your top company, plus your three questions to ask about any take-home.

## Agent prompt

Copy

```
You are helping me write a proof-of-work note for the <role> at <company>.
Their post says: <paste post>.
1. List the two problems the post implies. Quote the words they used.
2. Using only the project notes I paste, draft a one-page artifact: what I built, how, one number, what I would do in the first 30 days.
3. Draft the note in under 90 words, no adjectives like passionate or excited. Open with something true about them. One ask.
4. List every number and claim and where it came from. Flag any with no source.
5. Remind me: apply in the portal too, and never send the artifact to their customers or leads.
Do not invent experience or numbers. Do not send anything.
```

## Post it

Post this in General, and in the matching category if there is one, to get feedback.

Copy

```
Company type and role: <type, role>
The artifact in one line: <line>
Note sent (date) / follow-up (date): <dates>
Where I'd like feedback: <one line>
```

## Before you send

* **One page:** they can open it in 30 seconds
* **Public or sample data:** nothing from a client
* **One ask:** a 15-minute walk-through
* **Portal too:** applied in the official way
* **Once:** one follow-up, then stop

## Related

* [Find the roles and the people](#/l/82781ab527)
* [Interviews and your first 30 days](#/l/fa707065e7)
* [Make one clear ask](#/l/ac1ac96843)
* [Write it up so a hiring manager gets it in 30 seconds](#/l/2227f4ec2d)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Interviews and your first 30 days

Lesson id fa707065e7. Source: https://www.skool.com/legion/classroom/6f83a56a?md=0c1225f3381b4966b53753b5c0284882

Outcome: you'll have a prepared answer for each question a GTM team asks, and a clear picture of what the first 30 days look like so you can say what you'd do on day one.

**When you're done:** you'll have a prepared answer for each question a GTM team asks, and a clear picture of what the first 30 days look like so you can say what you'd do on day one.

**Do this now:** write the story of your best project in four lines. You'll use it in almost every answer.

Copy

```
Problem: <one line>
Built: <what you made, with the tool>
Number: <result, with the date>
Broke: <what failed and what you changed>
```

## What an interview loop looks like

A loop usually runs an intro call, a hiring manager call, a take-home or work sample, a review where you defend choices, and a final. Only 5 of the 33 posts we read described their process; in those the intro was 15 to 30 minutes and the one true take-home took a few hours. Ours starts with a 30-minute screen, then a thinking test (one ICP decision, one copy angle tied to a pain, what you changed), then a list-build work sample. Everyone gets the same test.

**Do this:** fill the four-line story template above, then time yourself saying it in 60 seconds.

## The questions and how to answer them

Questions 2, 3, 4, 5, 9 and 10 are ones we ask. The rest are common in the loops I read.

1. **"Walk me through something you built."** Use your four-line story. Start with the number. Name the guardrail you're proudest of and what broke.
2. **"Tell me about an ICP decision you made, and why."** One decision, the data behind it, and what it ruled out. "I narrowed to companies hiring a first sales leader because they had a budget and a deadline."
3. **"Tell me about a copy angle you tied to a real pain."** Name the pain in the buyer's own words and where you found it. The [buyer language project](#/l/0460ad48c5) is your evidence.
4. **"What did you change when it didn't work?"** The most important one. Say what the data showed, what you changed, and what happened next. A story with no failure sounds untested.
5. **"What's something you tried with AI that failed? What did you do next?"** We listen for what you did next, not the failure.
6. **"Reply rates dropped 30% last month. What do you check?"** Form hypotheses in order: delivery (are the emails landing), the list (did the segment change), then the copy. An agent can suggest causes, but you decide which to test. Don't start by rewriting emails.
7. **"How would you double pipeline without adding headcount?"** Pick one signal, one system and one number you'd watch.
8. **"What would you never automate?"** Approval before sending, opt-outs, anything that touches a customer, anything that spends money without a cap.
9. **"What communities do you spend time in?"** Name real ones, and what you got from them. Then say how they connect to this work.
10. **"Tell me about a time you taught someone how to do something."** We ask this of people who might lead a team one day.

![Six things the ten questions test: can you build it, do you know what it's for, do you check your work, do you fix fast, do you know where the stop goes, do you learn from people](img/c8078d77/cf92cf647f8d48ec9d3c8c25196d71ab.webp)

Six things the ten questions test: can you build it, do you know what it's for, do you check your work, do you fix fast, do you know where the stop goes, do you learn from people

## Ask your own questions

Ask these in every loop. The answers tell you whether to take the job.

* What does a good first 30 days look like, and how is it scored?
* How do agents and people split the work, and where does a human approve?
* What did the last person in this seat get wrong, and what happened?
* How do you decide what to automate and what stays a person's call?

**Do this:** copy these four questions into your notes and add one about the team you're talking to.

## The first 30 days

This is the plan on our team for a GTM engineer. Use it to know what to ask for and what to expect.

* **Week 1:** one small experiment campaign, end to end, on your own, on the company's own offer, using the team's campaign setup. Not a client. No campaign launched by the end of week 1 is the first warning sign.
* **Week 2:** you explain the reason behind every strategy, in the same message as the strategy. You get feedback or "run with it". More cheap tests.
* **Week 3:** you take the easiest, best-documented client. Your first deliverables go to the lead first. Once they match what the lead would send, they go direct.
* **Week 4:** you run that client alone. When something an agent drafts is wrong, you log an issue with an example of good, and have the AI ask you about 20 questions to fill the gaps before it proposes a fix.

**The pass line at day 30:** you run that client's campaigns making the routine calls on your own, and your first deliverables matched what your lead would send. Yes or no.

**Do this:** write what you'd do in week 1 at your top company, in five lines, using one of your projects.

## How the work is run

We run campaigns with agents and a staged workflow. This is how a team like ours works, so you know what you're walking into. You direct the agents. The stages go brief, research, strategy, copy, then the list (discover, qualify, find people, email waterfall, segment), then apply the copy, QA and launch. Three rules carry the whole thing:

1. **A human gates the spend.** The email step is a waterfall: cheapest source first, only the misses go to the next paid one. Paid steps show a cost plan first. Finding people needs an explicit yes after the provider, cost, domain count and title filters are stated. Any ceiling is a hard cap.
2. **Checkpoints belong to the operator.** The agents surface them. They never fill them in. When the run stops at a checkpoint, you read it, decide, and resume.
3. **Launch needs the words.** A campaign launches only on an explicit approval, and "I've launched" only permits checking. Observe the sender's real state; don't trust a claim.

The decision ladder is simple. **Level 1**, you decide alone: routine campaign management, rebuilding a list, copy changes inside approved messaging. **Level 2**, check in first: sourcing a full list for a new segment, downloading people data at scale, running a full enrichment flow, anything going straight to a client. The check-in line is one sentence: "About to do X for client Y. Here is my plan: one sentence. Any changes?" **Level 3**, the lead (on our team, the founder) decides: strategy, churn risk, anything touching reputation.

Never add a paid output field to an enrichment or AI step without confirming. The default is to add nothing nobody asked for.

![The first 30 days in four weeks: one experiment campaign, explain every strategy, take the easiest client with deliverables checked, run it alone; the pass line at day 30](img/c8078d77/a8cf1969f2ba435180eb1739e4f1e78a.webp)

The first 30 days in four weeks: one experiment campaign, explain every strategy, take the easiest client with deliverables checked, run it alone; the pass line at day 30

**Do this:** write your own version of the check-in line for one task you'd do in week 1: "About to do X for Y. Here is my plan: one sentence. Any changes?"

## What we look at when it isn't working

If someone misses the scorecard we ask four things first: did they know what to do, can they do it, was there a deadline, was anything blocking them. If any failed, that's on us. Ask for the same checks.

How we read results: interested leads per contact is the number one metric, not reply rate. Under 500 contacted, don't judge. A winner has at least 1 engaged lead per 500 contacted at 1,000 or more contacted, and we aim for 1 per 300. The exact kill percentages are pending Napoleon.

**Do this:** write "interested leads per contact, judged at 1,000 or more" on a card and put it where you'll see it in your first week.

## Weak vs good

WEAK, then GOOD

* **Q: "What did you change when it didn't work?" A: "I'm a fast learner and always iterate."**: A: "My first list had 11% bounces. I checked the sources and found one directory was stale. I cut it, re-verified, and the next batch bounced 2%. Now I check the source's date before I use it."
* ***No event, no number, no change.***: *A failure, a fix and a rule.*

The example is invented. Use your own.

## Common mistakes

* **Reading answers from a script.** Use your own projects and your own words.
* **No failure story.** We always ask for one.
* **Saying you'd automate everything.** Say where the stop goes.
* **Not asking how day 30 is scored.** You should know the pass line before you start.

## Run it with your tools

Practice out loud. Paste your four-line story and the ten questions into an agent and ask it to play a skeptical hiring manager, one question at a time, with a follow-up on every answer. After each answer, ask it which part was vague.

**Your deliverable:** your four-line project story, written answers to questions 2, 4 and 6, your four questions to ask them, and your own day-one plan.

## Agent prompt

Copy

```
You are a skeptical GTM hiring manager interviewing me for a GTM engineer seat. I'll paste my four-line project story.
1. Ask me one question at a time from this list: walk me through something you built; an ICP decision and why; a copy angle tied to a real pain; what you changed when it didn't work; something you tried with AI that failed; reply rates dropped 30%, what do you check; what would you never automate.
2. After each answer, ask one follow-up that probes the weakest claim.
3. After the round, tell me which answer was vaguest and why. Quote the words.
4. Then write my plan for day one in five lines, using my projects.
Do not praise. Do not invent experience. Say "unclear" when I did not give you enough.
```

## Post it

Post this in General, and in the matching category if there is one, to get feedback.

Copy

```
The question I find hardest: <question>
My answer in two lines: <text>
My four-line story: <problem / built / number / broke>
Where I'd like feedback: <one line>
```

## Before the interview

* **Four-line story ready:** the number comes first
* **A failure story:** with what you changed
* **Metric learned:** interested leads per contact, judged at 1,000 or more
* **Your questions written:** at least four
* **A day-one plan:** five lines, in your own words

## Related

* [The outreach and the take-home](#/l/2cd684888b)
* [What a GTM engineer does and what we hire for](#/l/2143fa8d4b)
* [Run it from Claude Code](https://www.skool.com/legion/classroom/f857ae39)
* [Replies to booked calls](https://www.skool.com/legion/classroom/60ddfad2)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.