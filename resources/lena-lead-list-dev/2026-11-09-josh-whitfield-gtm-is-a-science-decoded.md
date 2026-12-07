# Decoded: "GTM Is a Science" (Josh Whitfield), shared by Mitchell Keller

Sources
- Mitchell Keller's post (9 Nov 2026): https://x.com/MitchellKeller_/status/2119819786091683913
- Josh Whitfield's X Article it quotes: https://x.com/joshwhitfieldai/status/2119817928480616923
- Related Josh articles: Nov 7 (judging 15,000+ companies) https://x.com/joshwhitfieldai/status/2119082127702835368 and Nov 8 (counting what you own before sourcing) https://x.com/joshwhitfieldai/status/2119451860297986221
- Decoded for Najee (intermediate GTM / cold email) by Claudia, 9 Nov 2026.

## What Mitchell said
Mitchell's takeaway: give this article to your AI agent and ask "How can I Jevmax my go-to-market based on this?" ("Jevmax" is his own coined word. He posts a lot about a tool called Jev, so it reads as "max out your setup the Jev way"; he does not define it in this post). He calls it a really good tutorial, and plugs "Open Gateway" as a place to get very cheap AI models for this kind of decision work. His post has no image of its own; the visuals are inside Josh's article.

## The big idea in one paragraph
Josh's argument: deciding who gets a cold email should be a written, testable process, not "the AI thought it looked good." Every company on a list ends up in exactly one of three places: EMAIL it, send it to a HUMAN to decide, or DROP it. Each decision is saved with a reason, a time, and which version of the rules made it. Cheap checks run first, the AI only answers simple yes/no fact questions with proof, anything uncertain goes to a person, and you measure (not guess) how much to trust the AI.

## Jargon, explained
- GTM (go-to-market): everything you do to find and win customers.
- Clay: a spreadsheet-like tool that pulls company and contact data and runs AI on each row. Josh's team runs everything in Clay workflows.
- Qualification: deciding if a company is a good target before you email it.
- Suppression list: companies you must not email (current clients, already in a campaign, opted out). He once checked against 69,793 domains already being emailed.
- Hard rule: a simple yes/no check that needs no AI, like country, company size, banned industry, or a working website.
- Confidence score: how sure the AI says it is, from 0 to 1 (0.91 = 91% sure).
- Confidence floor: the lowest AI confidence you'll accept without a human checking. You measure it, you don't pick it.
- Hedge words: words like "likely", "probably", "seems", "can be inferred". If the AI uses them, it is guessing. His team bans 21 of them.
- Evidence check: a step that rejects any AI answer that doesn't quote a real page as proof.
- Reason code: a short label for why something happened, like "suppressed" or "review:below_floor".
- Rule version: a label like "fit-v3.2" on every decision, so you know which rules judged which company.
- Schema: a fixed format every decision is saved in, so everything can be counted later.
- Domain burn: emailing wrong-fit people hurts your sending domain's reputation, so future emails land in spam more.
- Catch-all email: a company address setup that accepts any address, so you can't tell if the person is real. Josh holds these instead of sending.
- Lower bound: "at least X". Use it when a count is partial.

## Why yes/no (two buckets) fails
With only "send" or "skip", a company the AI rates 0.71 gets emailed and one at 0.69 gets thrown away, even though they're basically the same. Two problems follow:
1. False yeses get emailed. They look right on paper but aren't. They don't reply, they hurt the domain, and they make your client look sloppy.
2. False nos disappear. Nobody ever sees them, so nobody learns the rules were too strict.
A third bucket (human review) fixes both. Uncertain companies go to a person, and the person's call is saved next to the AI's. Those edge cases are exactly what teach you to improve the rules. "The edge cases are where the money is."

## The routing rules, in order (first one that matches wins)
1. On the suppression list or already in a campaign: DROP.
2. Fails a hard rule (wrong country, size, industry, dead website): DROP.
3. Missing info needed to decide (like no domain or employee count): HUMAN. Unknown means a person decides.
4. AI says "no" on a must-have question, confidently, with proof: DROP.
5. AI says "yes" on every must-have question, all above the floor, each with its own proof, and no hedge words: EMAIL.
6. Anything else (low confidence, conflicting answers, "unclear", parent and subsidiary disagree): HUMAN.
Notes: "Email" means eligible, not sent. You still need to find the person and verify the address. "Drop" only means dropped from this campaign under this rule version. The record stays and can be judged again later.

## Rules before AI
Run cheap, certain checks first, then let the AI read only what survives. Rules are exact, cheaper and faster, and easy to audit. His order: (1) is the record complete enough, (2) suppression check, (3) hard rules, (4) AI yes/no questions, (5) evidence check, (6) route to email, human or drop. On one 24-step Clay workflow, a fit score of 7 out of 10 wasn't enough on its own; every point needed its own proof.

## How to write questions for an AI agent
Agents get the yes/no questions; humans get the ambiguity. A good question:
1. Asks one fact ("Do they sell to IT teams?", not "Are they a good fit?").
2. Can be answered from something you can point to (a page, job post, product listing).
3. Has fixed answers: yes, no, or unclear. Always allow "unclear", or the AI will invent a yes.
4. Requires a quote and the link it came from.
5. Is tagged must-have or nice-to-have before you run it.
Bad questions are opinions ("Are they innovative?", "Would they benefit from outbound?"). Those go to humans or the trash.
His prompt template tells the AI: check ONE fact, answer only yes/no/unclear, quote the exact sentence and URL, don't guess from the name or industry, don't use hedge words, give a 0 to 1 confidence, return JSON.

## What always goes to a human
- Confusing identity (parent vs subsidiary, shared domain, mid-rebrand).
- Conflicting evidence.
- Anything about relationships (existing or former client, partner, a client's competitor).
- High-stakes accounts, where one bad email costs more than the whole campaign.
- Reading replies (soft no vs real objection).
The reviewer gets a card: company, why it was sent to them, the AI's answers with proof links, and three buttons: EMAIL, DROP, or RULE IS WRONG. That last button is how the rules get better.

## The decision record (schema)
Every decision saves the same fields. The five that matter most: rule_version, decided_at (time), outcome, reason_code, decided_by (machine or human). "Without those five you have opinions, not data."
The router itself is one formula in Clay (he also gives a Google Sheets version) that applies the six rules above.

## How to pick your confidence floor (the measuring part)
1. Run the workflow on a few hundred companies with routing switched off.
2. Group results by confidence: 0.90 to 1.00, 0.80 to 0.89, 0.70 to 0.79, 0.60 to 0.69.
3. Pull at least 30 random companies from each group.
4. A person checks each one without looking at the AI's answer first.
5. Work out accuracy per group (right divided by checked).
6. Decide your target BEFORE looking (for example, right 90% of the time).
7. Your floor is the bottom of the lowest group that still hits the target. Below it goes to a human.
His example (example numbers, not real results): 0.90+ was 96.7% right, 0.80s 92%, 0.70s 82%, 0.60s 67.5%. With a 90% target, the floor is 0.80. The 0.70s go to humans even though most are right; you pay a reviewer to catch the 9 wrong out of 50.
Rules: check each group separately; under 30 checks means no verdict yet; re-check when rules or campaign change, or monthly. He won't share his own floor because it only fits his rules and lists.

## Log every decision
Every decision writes one row. If a human overrides, that's a second row, never an overwrite. The gap between machine and human is your error rate: if reviewers keep approving "below floor" companies, your floor is too high; if they keep pressing "rule is wrong" on the same rule, fix that rule. Put the rule version on every row so you don't blend two experiments ("that's not science, that's soup"). He gives SQL queries to count outcomes, top reasons for human review, and how often humans disagreed with the AI.

## Honest numbers and honest status
- If a run is partial, say "at least". His own receipts: at least 15,000 companies judged (Nov 7 article) and 155,833 leads built, not sent, and not meetings (Nov 8 article).
- Five different states, never mixed up: Drafted, Tested, Scheduled, Uploaded, Sent. An agent only says "done" when it can show proof of that exact state. "Blocked" is not done: say what's blocked and why, and stop.

## Pass your own bar before sending
The router decides who's eligible, not whether the email is good. A person reads sample emails with real names filled in. If a name is missing, a curly brace shows, or the personal line doesn't fit the company, the campaign stays paused. An AI can pre-sort samples by pretending to be the recipient and answering 4 questions (all fields filled? first line true and specific? small ask? would I reply, even "not now"?), with PASS or HOLD. The AI sorts; the human decides.

## What it costs
Human review takes time (higher floor, bigger pile). Hand-checks are boring. Strict proof rules lose some good companies to review. Logging means bigger logs and checks after every batch. Three buckets make your "emailed" number look smaller but truer. The cheap shortcut is cheaper on day one and very expensive the day a client's biggest customer gets a cold email.

## Start here (his first-week plan, as given)
- Day 1: write hard rules as a list, and must-have questions as yes/no/unclear questions, tagged must-have or nice-to-have.
- Day 1: set up the decision record fields (rule_version, decided_at, outcome, reason_code, decided_by) before anything runs.
- Day 2: put rules before the AI: suppression and hard rules first, AI questions only on survivors, evidence check after the AI.
(The article text available to me ends here.)

## What this means for Najee
- For Upwork lead-gen or cold email clients, this is a sellable, premium angle: "I don't just scrape and blast. Every lead is checked, proven, and logged."
- When Lena builds lists, the same three-bucket idea applies: email, review, drop, with a reason on each.
- The "agent only says done with a receipt" rule matches how his bots should report.
