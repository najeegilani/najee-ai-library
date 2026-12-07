# Section 9: Launch and Keep Sending


### Set up your sequencer before the first send

Lesson id b8971bbecc. Source: https://www.skool.com/legion/classroom/e6875b42?md=9030779dcc0b45f18cea0fdb38102217

Outcome: your first campaign has every setting below saved, your rendered emails have been read, and your copy has passed a spam check.

**When you're done:** your first campaign has every setting below saved, your rendered emails have been read, and your copy has passed a spam check.

**Do this now:** load your copy from [Write the copy](https://www.skool.com/legion/classroom/39acafba) and your list into your first campaign in the sequencer. Then go down the settings below, one row at a time.

## Think of it like this

Shared tracking is like sharing one license plate with every other driver on your sequencer. One of them speeds and you all get pulled over. Turn tracking off, or get your own plate with a custom tracking domain for each sending domain.

## The settings

![The campaign settings I use: tracking off or a custom tracking domain for each sending domain, plain text, full signature, opt-out line, ramp limit, warmup on, a "there" fallback, the variable format, a campaign split, and a 9am to 6pm sending window in the recipient's time zone on all 7 days](img/85442e2f/fc391b52c079484eab71af49ca8d03d1.webp)

The campaign settings I use: tracking off or a custom tracking domain for each sending domain, plain text, full signature, opt-out line, ramp limit, warmup on, a "there" fallback, the variable format, a campaign split, and a 9am to 6pm sending window in the recipient's time zone on all 7 days

Download the checklist: campaign-settings-example.csv

**Which sequencer:** I run Bison and PlusVibe first, with Instantly as the fallback. The steps in this course assume EmailBison. Other tools work, but you will have to find the same settings under different names.

**Daily limit:** 20 a day per inbox is a conservative member cap, not a platform limit. Start low and step up with the ramp in [Warm up and ramp](#/l/71a5467472). The exact ramp curve is pending Dev.

**Sending window:** send 9am to 6pm in the recipient's time zone. If your sequencer can schedule by each lead's time zone, use that. If it can't, split campaigns by region: an EU campaign and a North American one at minimum, and East coast and West coast campaigns when you send coast to coast.

**Sending days:** if the offer is good, send all 7 days (the 7-day sending rule). That goes double for local service business owners, who often work on their projects on weekends.

**Sequence:** load the two-email cold sequence you wrote: Email 1 on day 0, Email 2 threaded under it at +3 days. People who reply and then go quiet leave the sequence. Follow up with them 8 times in 20 days, plus 3 calls and texts if you can ([lesson 8.4](#/l/b9711431d6)).

**Test several versions at once:** in your first cycle, load many variants of the opener, the ask and the subject line, not one. Write subjects that read like an internal email. Split the list evenly across them so every variant gets a fair read. When you rerun, shift the copy hard, not a word or two ([Monitor reply rates](#/l/a4061dd805) covers when to judge).

## Variables can never be empty

A variable is a field that fills in per person, like `{{FIRST_NAME}}` or `{{COMPANY_NAME}}`.

* **Clean them first:** "Northwind Ops" in the sentence, not "NORTHWIND OPS, LLC"
* **Give every one a fallback:** no first name means "Hi there", never "Hi ,". The fallback is the rule, so a missing field never drops the contact and never sends a blank
* **Match your sequencer's format:** EmailBison variables are capitals and underscores inside single curly braces, like `{FIRST_NAME}`. If you draft with `{{FIRST_NAME}}`, change it to `{FIRST_NAME}` before you upload.

## Read what actually goes out

Don't read your template. Read the rendered emails, with the variables filled in.

Open 10 at random and read them out loud. Check each one for:

* a blank or generic variable ("Hi ," or "your company")
* a stale or wrong fact about that business
* a contact who should have been suppressed

If one sounds like a mail merge, fix the field, not the email. Remove any contact that fails, and write down how many you removed and why. Zero removals on a real list usually means you didn't look.

## Split campaigns by who receives them

Run separate campaigns for people on Google and on Outlook. Mix them and one weak group hides inside the overall rate. Remove anyone behind a security gateway; they never go in a campaign.

**The fork in the road:** every contact goes into exactly one campaign. The rule is where their mail lands: Google or Outlook. ([how to think in forks](#/l/e97cc7df69): module 5, Build your list)

If Outlook recipients aren't replying, I try ultra-short emails in that one campaign. How to spot gateways is in [catch-alls and security gateways](#/l/a21c220fbb).

## Spam check before launch

Run the copy you wrote in [Write the copy](https://www.skool.com/legion/classroom/39acafba) through a spam-word check before any email goes out. Add spintax too, which means a few versions of each line, so no two sends are the same.

The cold email launch kit has both as Claude Code skills. Install steps are in its README.

## Related

* [Warm up and ramp](#/l/71a5467472): the three weeks that open this module
* [Write the copy](https://www.skool.com/legion/classroom/39acafba): where the emails you're loading came from
* [Build your list](https://www.skool.com/legion/classroom/d7d98a18) (module 5): where the list came from
* [Build your offer](https://www.skool.com/legion/classroom/9061eeff) (module 2): where your variables come from

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Split out catch-alls and security gateways](#/l/a21c220fbb)

### Split out catch-alls and security gateways before you send

Lesson id a21c220fbb. Source: https://www.skool.com/legion/classroom/e6875b42?md=f874d282c00745e9850bf7a4ffa66c72

Outcome: every contact on your list sits in exactly one lane. Only the safe lane goes into your main campaign, and you know which lanes go later from their own domains.

**When you're done:** every contact on your list sits in exactly one lane. Only the safe lane goes into your main campaign, and you know which lanes go later from their own domains.

**Do this now:** take the list from [Build your list](https://www.skool.com/legion/classroom/d7d98a18), run it through MillionVerifier and count how many come back "valid", "catch-all", "invalid" and "unknown". Then send the catch-alls and the gateway addresses to BounceBan.

## Think of it like this

A catch-all is a mailroom that signs for every package, even for people who left years ago. A gateway is a security desk in the lobby that opens every envelope before it goes upstairs. Both only get in if a checker vouches for them, and the gateway gets its own delivery van.

## Two kinds of risky email

**A catch-all** accepts mail for any address, so your verifier can't say "valid" and says "catch-all" instead.

**A security gateway** like Proofpoint, Mimecast or Barracuda screens mail before it reaches the inbox. Gateway addresses bounce more and can hurt your sending, so they never go in your main campaign. They go later, from separate domains.

**A personal email** like Gmail or Yahoo isn't a work inbox, so I split them out before they drag down the main campaign.

## Sort the list into lanes

![Suppress first, then verify, split out personal emails, look up the MX and run every catch-all and gateway address through BounceBan. Five lanes: main campaign, gateways later from separate domains or LinkedIn, personal emails in their own campaign, drop, and hold](img/7157b8c1/3ae4913d5103441bb028269fa67052cd.webp)

Suppress first, then verify, split out personal emails, look up the MX and run every catch-all and gateway address through BounceBan. Five lanes: main campaign, gateways later from separate domains or LinkedIn, personal emails in their own campaign, drop, and hold

1. **Run suppression first.** I remove prior unsubscribes, complaints, spam traps and hard bounces from every lane before launch, so a suppressed contact never enters a sending campaign.
2. **Verify every remaining email with MillionVerifier.** "Valid" goes on to the MX check. Guessed addresses go through it too, each guess verified before the next, with the patterns for your list type in the guess step of the email waterfall. We use Reoon and MillionVerifier for these, check each vendor's current terms first, and one vendor's terms forbid it ([the email waterfall](#/l/5d7c9f74b8)).
3. **Split out personal emails.** Gmail, Yahoo, Hotmail, Outlook.com, iCloud and the like go to their own lane.
4. **Look up each MX record** to see who sits behind a gateway. Hold unresolved MX results until you have checked them.
5. **Run every catch-all and every gateway address through BounceBan.** Deliverable means sendable: a deliverable catch-all goes into the main campaign like a valid address, and a deliverable gateway address goes to the gateway lane. Anything else is dropped. The [email stop rules](#/l/5d7c9f74b8) say the same about catch-alls.
6. **Drop invalids and anything BounceBan says is undeliverable.** Hold unknown verifier results until resolved.

**The fork in the road:** every contact goes down exactly one lane, decided by suppression first, then the verifier result, the email domain, the MX record and the BounceBan check. ([how to think in forks](#/l/e97cc7df69): module 5, Build your list)

## How to spot a gateway

Paste the company's domain into the [MXToolbox MX lookup](https://mxtoolbox.com/SuperTool.aspx?action=mx). If the mail servers are on the gateway's own domain, like `mimecast.com`, there's a gateway in front.

![MXToolbox MX lookup for mimecast.com: both mail servers end in mimecast.com](img/7157b8c1/bd1740baf1fb40a6bd9f1bd2565d777a.webp)

MXToolbox MX lookup for mimecast.com: both mail servers end in mimecast.com

For a whole list, the MX Gateway Detector in the Legion Toolkit checks every domain for you.

## What I do with each lane

* **Gateway contacts:** they go out later, from separate domains, so a bounce there never touches your main domains. Or route them to LinkedIn, and for a high-value account, LinkedIn first.
* **At scale, size the gateway domains to the gateway share.** If 40% of your list sits behind gateways, I make 40% of my inboxes pre-warmed and dedicated to sending to those gateways, so that traffic stays off the main senders. Gateway contacts you can't verify go straight into LinkedIn campaigns, as your first priority there.
* **Catch-alls:** only the BounceBan-deliverable ones send, in the same campaign as valid addresses. If bounces bunch up on them, I stop sending to catch-alls before it hurts the others.
* **Personal emails:** their own campaign, and only once the main campaign is winning.
* **Bounce rate:** keep it under 1.5% on average. Local-business lists can run 5-6% if the offer is worth rotating domains faster.

## Bounces show list quality

Bounce rate is bounced divided by contacted. Here are four LeadGrow campaigns, read the same way:

* Directory-built list for a manufacturer campaign, qualifier checked per company: 2.49%
* Post-engager list for an agency offer: 1.54%
* Database pull of lenders by industry and headcount, re-sent with a new angle: 3.49%
* Third-party intent-data list (174 of 2,783 contacted): 6.25%

**The intent-data list bounced at more than twice the rate** of the manufacturer list. Different lists, offers and dates, so it isn't a controlled test, but it's why I treat a high bounce rate as a list problem first and read bounces on the first small batch, before the list's problem becomes your domain's.

## Not sure means not ready

**Every lane and every check** is either yes with a result you can point to, or it isn't ready. "I think the verifier ran" is not ready, and one "not sure" holds the whole launch until you've checked it.

![Example: 10 made-up contacts with suppression status, verifier result, BounceBan check, mail server and lane, including one gateway address held for later and one personal email](img/7157b8c1/279d1d5f79744567b404ac1be7ce941d.webp)

Example: 10 made-up contacts with suppression status, verifier result, BounceBan check, mail server and lane, including one gateway address held for later and one personal email

Download the example: list-lanes-example.csv

**Post it:** share your lane counts in the [Legion community](https://www.skool.com/legion).

Copy

```
Lesson: Split out catch-alls and gateways (<link>)
Market: <who the list is>
List size: <number>
Valid / catch-all / invalid / unknown: <numbers>
Gateway contacts (for later): <number>
Personal emails split out: <number>
What surprised me: <one line>
```

## Agent prompt

Paste this into Claude Code with your list and its verifier results.

Copy

```
Sort every contact on my list into exactly one lane, in this order:
1. Remove prior unsubscribes, complaints, spam traps and hard bounces.
2. Read each MillionVerifier result: valid, catch-all, invalid or unknown.
3. Split personal emails (Gmail, Yahoo, Hotmail, Outlook.com, iCloud and the
   like) into their own lane. It sends in its own campaign only once the
   main campaign is winning.
4. Look up each domain's MX record. Mail servers on a gateway's own domain,
   like mimecast.com, mean the gateway lane. Hold unresolved MX results.
5. Send every catch-all and gateway address to BounceBan. A deliverable
   catch-all joins the main campaign. A deliverable gateway address goes to
   the gateway lane, which goes out later from separate domains. Drop
   everything else from email. Gateway contacts I can't verify go to
   LinkedIn instead.
6. Drop invalids. Hold unknowns until resolved.
Give me the count per lane and fill in the share template. Any check without a
result I can point to is "not ready". Don't load or send anything. Use no em
dashes.
```

## Related

* [Pick and set up your sequencer](#/l/70f7e2b265) (module 1): one campaign per lane
* [Check reply rates every day](#/l/a4061dd805): what to do when bounces bunch up after launch
* [Deliverability masterclass, list hygiene](#/l/904ab3860d): suppression lists and job-change checks
* [Build your list](https://www.skool.com/legion/classroom/d7d98a18) (module 5): building the list in the first place
* [The email waterfall and stop rules](#/l/5d7c9f74b8) (module 10): the same catch-all rule at the finder step

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Protect your sending on autopilot](#/l/59b4bc287e)

### Protect your sending on autopilot

Lesson id 59b4bc287e. Source: https://www.skool.com/legion/classroom/e6875b42?md=4e6ec77366fa4f3f9b7ddd6b46f42b6d

Outcome: your first campaign has passed the launch checklist, you've said yes to it yourself, and you know which guardrails your sequencer already runs, which you'll check by hand and which you'll hand to an a…

**When you're done:** your first campaign has passed the launch checklist, you've said yes to it yourself, and you know which guardrails your sequencer already runs, which you'll check by hand and which you'll hand to an agent.

**Do this now:** run your first campaign through the launch checklist below. Then download guardrails.csv and mark each row "my sequencer does it", "my agent does it" or "I do it".

**TL;DR:** your infra plugin gives you these systems. On EmailBison, [bison-autopilot](https://github.com/JoinLegion/bison-autopilot) runs the bounce guard, the inbox health sweep and the campaign alerts in the background, as part of your [infra agent](#/l/6a3dfe97e9). Below is what they check. The one thing that stays yours is the yes before launch.

## Think of it like this

A spotter at the gym grabs the bar the second you stall and never adds weight. Guardrails stop or narrow sending, and they never start it.

**Replies stay with you.** The agent can handle sending controls, but you review replies and use the local row ID to add an opt-out, hostile reply, or clear no to the blocklist (suppression list) in every sender workspace you use, so the person can never be emailed again.

## The launch checklist

**This is the single gate:** nothing goes live until every line passes.

* Every email is verified, and re-verified if the check is over 30 days old.
* Catch-alls and gateway addresses went to BounceBan and only the deliverable ones stay. Gateway addresses and personal emails sit in their own lanes, not the main campaign ([Split out catch-alls](#/l/a21c220fbb)).
* Every sender is connected, has a warmup score of 95+, and is on no blocklist. Attach an inbox to any campaign only at 95+.
* No more than 5 contacts per company.
* Every campaign setting is saved, the rendered emails are read and the copy passed its spam check ([Pick and set up your sequencer](#/l/70f7e2b265)).
* The shared daily cap is set for every inbox across all campaigns (below).
* You've read this list and said yes.

If any line is "not sure", the answer is "not ready". Fix it first.

**Nothing sends without you.** The agent and the sequencer prepare and watch, and the switch is yours to turn on.

### Set the daily cap before you turn it on

**Set the campaign's daily limit before the switch, not after.** Each inbox follows its ramp across every campaign that uses it, and its shared daily cap counts every cold send and follow-up together. A resting inbox sends zero cold emails, so it takes no new contacts and sends no follow-ups, but it stays in its campaigns so it can still answer leads.

1. For each inbox, read this week's daily send limit ([Warm up and ramp](#/l/71a5467472)) and all campaigns using it. Count cold sends and follow-ups already made today, unsent follow-ups due today and new sends already scheduled in those campaigns.
2. Subtract those sends from that inbox's limit. Add only the remaining slots assigned to this campaign to find its new-contact capacity. If follow-ups alone use the slots, or the inbox is resting, enroll no new contacts there today.
3. Set each campaign's daily send limit so its sends already made, due follow-ups, scheduled new sends and any additional new sends fit the allocations from its inboxes. Then check that, across all campaigns, planned cold sends and follow-ups from each inbox never exceed that inbox's limit. Raise limits only on ramp day and recalculate every inbox's shared capacity first.

**Send a small first batch,** read the bounce rate, and only then let it run ([Check reply rates every day](#/l/a4061dd805)).

To have an agent do that arithmetic, paste this:

Copy

```
Check my launch cap for [campaign]. For each inbox it uses, read its shared daily limit and every campaign sharing it. Subtract cold sends and follow-ups already made today, unsent follow-ups due today and new sends already scheduled across those campaigns. Show the remaining slots by inbox, the slots assigned to this campaign and its due follow-ups, then tell me the safe number of new contacts I can enroll today. A resting inbox sends zero cold emails and gets zero new contacts, but stays in its campaigns so it can still answer leads. Check that every campaign limit fits those assignments and that all planned cold sends and follow-ups from each inbox stay within its limit. If any limit, assignment or due follow-up count is missing, stop and ask me. Never start or resume a send.
```

## The guardrails

![The guardrails I run: daily detach below 50, hold active inboxes at 50-94 with no new attachments or limit increase, attach to any campaign only at 95+, plus bounce, domain, domain reply rate, quiet-campaign, health score and operator-run reply suppression](img/a7cb24fd/bab49a1293d44d38bd16e8e3aacab041.webp)

The guardrails I run: daily detach below 50, hold active inboxes at 50-94 with no new attachments or limit increase, attach to any campaign only at 95+, plus bounce, domain, domain reply rate, quiet-campaign, health score and operator-run reply suppression

**Warmup between 50 and 94?** Keep an active inbox on its existing campaigns at its existing limit, but don't attach it to another campaign or raise that limit ([Warm up and ramp](#/l/71a5467472)). Attaching waits for 95+. The daily sender check still detaches below 50.

**Reply-rate guardrails are yours, not the agent's.** A domain under 1% on 500+ sends is at risk, under 0.7% on 500+ sends you replace it, a campaign that was getting interested replies and stopped is the top kill signal, and an inbox health score under 97 means check its bounces and replies by provider before any raise ([the live-data check I run](#/l/a4061dd805)). Out-of-office replies count in that reply rate.

**Bounce rate here** means bounced sends divided by sends over the last 7 days. The 5% line only counts once a campaign has 100+ sends in that window, so one bad lead can't pause it.

## The hourly bounce check

![The hourly bounce check: skip under 100 sends, pause over the 5% line, then detach one bad inbox or read the bounce codes](img/a7cb24fd/7c6401a3a16d403e8d50448a96554e76.webp)

The hourly bounce check: skip under 100 sends, pause over the 5% line, then detach one bad inbox or read the bounce codes

**Run it every hour, weekends too.** A spike on Friday night shouldn't burn a domain until Monday.

**The fork in the road:** every hour, every campaign keeps sending or pauses. ([how to think in forks](#/l/e97cc7df69): module 5, Build your list)

**An agent may pause your campaigns on its own** when this check trips. One habit keeps it honest: after every pause or detach, check the campaign really shows the change.

## Codes that pause at once

Some bounces don't wait for 5%. Pause on the first one of these:

* **Microsoft:** 5.7.708, 5.7.705, 5.7.501, 5.7.502 (your sending IP or tenant is blocked)
* **Gmail:** 5.7.24 to 5.7.30 and 5.7.40 (SPF, DKIM, DMARC or PTR failed)

Fix the cause ([Check your DNS records](#/l/7cf9917790)) before you resume.

**Coming back from rest:** a rested inbox goes back on campaigns only once its warmup score is 95+, with warmup on the whole time it rested ([Rotate every 2 weeks](#/l/9909206dc7)).

**Let the system run it:** if you send through EmailBison, [bison-autopilot](https://github.com/JoinLegion/bison-autopilot) runs these for you. Its bounce guard pauses a campaign on a serious bounce code, or when one domain bounces 3 or more times in an hour. Its health sweep tags an inbox over 5% bounces in 7 days and flags one under 1% replies. Every automation starts off and in dry run: read a day of what it would have done, then turn them on one at a time. Check its ramp against [Warm up and ramp](#/l/71a5467472), because its default ramp goes by inbox age. Other sequencers don't have it, so run the checks above by hand.

## Related

* [Split out catch-alls and gateways](#/l/a21c220fbb) (before this)
* [Check reply rates every day](#/l/a4061dd805) (next): the other half of watching your sending

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Check reply rates every day](#/l/a4061dd805)

### Check reply rates every day, per domain and per inbox

Lesson id a4061dd805. Source: https://www.skool.com/legion/classroom/e6875b42?md=44147f14eee04e0788260489e35c4f5e

Outcome: an agent checks reply rates for you every day and flags what drops. You know what to do when it flags one, and how to judge whether a campaign is working.

**When you're done:** an agent checks reply rates for you every day and flags what drops. You know what to do when it flags one, and how to judge whether a campaign is working.

**Do this now:** now that your campaign is live, turn on the reply-rate alerts below. No toolkit yet? Set up the view by hand, even if it's a spreadsheet.

**TL;DR:** your agent watches reply rates per domain, per inbox and per campaign, and tells you when something drops. Your job is to read the flag and make the call.

## Think of it like this

Read it like a box score. One shooter going cold is a bad night for him; the whole team going cold all week means the game plan is wrong. Find where the drop is before you change anything.

## Let the agent watch it

On EmailBison, [bison-autopilot](https://github.com/JoinLegion/bison-autopilot) runs two read-only checks you turn on in its settings:

* **Health sweep,** every morning: flags any inbox under 1% replies once it has 25 or more sends (an early inbox flag; judge the domain on the 1% and 0.7% lines below)
* **Campaign alerts,** every hour on weekdays: scores each live campaign for high bounces, low replies, winners and nearly finished, and sends one digest to your Slack channel

These belong to the infra agent from [Set up your inboxes](#/l/6a3dfe97e9). If you're not on EmailBison, run the daily check below by hand.

## Two numbers, two jobs

**Interested leads per contact is the number one metric.** It tells you whether the campaign works: of the people you contacted, how many said they were interested. Reply rate can't, because a reply can be "no" or "stop".

**Reply rate is the daily health check on your domains:** whether your emails are landing and being read.

**Reply rate = people who replied / emails sent**, follow-ups included. **Out-of-office and other auto-replies count here.** An auto-reply proves your email reached an inbox, and this number only answers one question: is it landing? A long thread with one person counts once. Interested leads per contact still counts real people only.

### When to judge a campaign

Count contacts, not sends. Every contacted person counts once.

* **Under 500 contacted: do not judge.** Not the copy, not the list, not the offer. Keep sending.
* **At 1,000 or more contacted, with at least 1 interested lead per 500 contacted: that is a winner.** Our target is 1 per 300.
* **Below that line at 1,000 or more:** the angle or the list needs work. The kill line is the reply rate: under 1% is at risk and under 0.7% is a kill. Do not stop a campaign on a hunch.

The bands apply per campaign, so do not mix Google and Outlook in one count.

### Test many variants early

**In your first cycle, run many variants** of the opener, ask and subject line at the same time, each on an equal slice of the list. Write subjects that read like an internal email. When a variant clears the bands above, keep it and write new variants to beat it. On a rerun, shift the copy hard. Messages wear out faster than markets do.

## The daily check (by hand, or what your agent reads)

Track three windows for every domain and every inbox: today, the last 7 days and the last 30 days.

![Example daily check for five made-up domains: 30-day sends, today's, 7-day and 30-day reply rate, and the decision](img/060ace32/118c12d6629b414d9de813989b8f528e.webp)

Example daily check for five made-up domains: 30-day sends, today's, 7-day and 30-day reply rate, and the decision

Download the example: reply-rates-example.csv

How I read it:

* **7-day under the 30-day:** something changed this week. Find out what.
* **Under 1% with 500+ sends: at risk.** Mine is under 1%, so for me that is the watch line. Split it by gateway (below) before you decide anything.
* **Under 0.7% with 500+ sends: kill it.** Replace the domain. See [Rotate and keep 2x](#/l/9909206dc7).
* **Under 500 sends:** too few to judge. Investigate, but don't replace yet.

**The fork in the road:** every day, each domain is kept, watched or replaced, on the 1% line, the 0.7% line and the 500-send minimum. ([how to think in forks](#/l/e97cc7df69): module 5, Build your list)

## The number one time to kill a domain

**A campaign was working and getting interested replies, and now it isn't.** That is the biggest red flag that deliverability is cooked. It beats any percentage on the table. Interested replies falling off while the copy and the list are unchanged means your email stopped landing. Run the live-data check below the same day.

## Split by gateway before you judge

A domain's reply rate is an average over everyone you send to, so split it before you read it. Break the rate out by where the recipient's mail lives: Google, Microsoft, and [security gateways](#/l/a21c220fbb) like Proofpoint, Mimecast or Barracuda.

* **Better at Google than at security gateways:** the domain is fine at the open door and blocked at the security desk. Send less to gateways from this domain.
* **Better at Google than at Microsoft:** a Microsoft placement problem. Read the Microsoft bounce codes. A quick placement test on Outlook inboxes can add a picture of how the copy lands there, as a backup only.
* **Microsoft flagged the domain:** swap that sending domain right away. Once Microsoft flags a domain it never recovers, so don't wait for it to come back.
* **Low everywhere:** the domain itself is the problem. Use the 1% and 0.7% lines above.

## When it drops, find where

![Reply rate dropped: one campaign with others on the same provider holding means fix the copy, all domains means triage and compare Google, gateways and Microsoft, one domain under 1% on 500+ sends is at risk and under 0.7% on 500+ sends means replace it, and a campaign that was getting interested replies and stopped is the top kill signal](img/060ace32/556058111fdb41ae9d1396a302f8d625.webp)

Reply rate dropped: one campaign with others on the same provider holding means fix the copy, all domains means triage and compare Google, gateways and Microsoft, one domain under 1% on 500+ sends is at risk and under 0.7% on 500+ sends means replace it, and a campaign that was getting interested replies and stopped is the top kill signal

**One campaign:** it's the copy. Shift the wording and layout hard, not a word or two. Add more spintax and rotate subject lines. If it's only your Microsoft (or only your Google, or only your gateway) campaign that dropped, treat it like an all-domain drop below.

**All domains:** read the bounce codes. Blacklist codes mean ask for removal, and I'd automate that: a browser-use agent can file the removal request for each domain for roughly a cent a run, plus some Claude spend. Bounces bunched in catch-alls mean turn that campaign off. Then compare each domain's reply rate for Google recipients, security gateways and Microsoft recipients. If it lands with one and not the others, point it at the one where it lands.

## Is it the domain, the list or the offer?

**You decide this, not an AI.** If you use an agent here, ask it for hypotheses and the check that would settle each one, then read the check and pick the cause yourself.

**Same-pool comparison.** Compare one domain against the other domains sending to the same pool of contacts, on the same list:

* **Every domain on that list is low:** check the list, its bounce codes and the provider split before you judge the offer.
* **One domain is low and its siblings on the same list are fine:** that domain's infrastructure is the problem. Check it against the 1% and 0.7% lines above.

**The spam diagnostic.** When a campaign hits spam, fix delivery and confirm people could actually see the email before you read replies as a verdict on the offer.

* **Positive replies, but landing in spam:** a fingerprinting or infrastructure problem. The offer is working where it gets seen. Look at your repeated sender names, subject lines and copy ([Rotate and keep 2x](#/l/9909206dc7)).
* **No positive replies after you've confirmed the emails reached inboxes:** look at the offer.
* **Spam or unknown exposure:** repair and verify delivery first. Silence can't tell you anything about the offer yet.

## The live-data check I run

Run it when a domain goes under 1%, when a working campaign goes quiet, and once a week anyway. We rarely rely on inbox placement tests. Bounce codes, warmup scores, reply rates and reply rates per provider tell you a clearer story than any placement test will.

1. **Whole campaign under 2% reply rate: probably an issue.** Count the campaign, out-of-office included.
2. **Inbox health score under 97: probably an issue.** Read the warmup score your sequencer gives each inbox, and check that inbox's bounces and replies before you raise its limit.
3. **Read the bounce codes.** Hard bounces point at the list. Block and rate-limit codes point at reputation.
4. **Split the reply rate by provider** (above). That tells you where the domain lands and where it doesn't.
5. **Replace, don't fix.** When the live data says a domain is done, cancel it, buy a new one, and ask your provider to swap it into the order. Spare infrastructure makes this a same-day move: [Rotate and keep 2x](#/l/9909206dc7) covers the 20% I keep warming.

**Placement tests are a quick backup, that's it.** All placement test inboxes are biased. Every inbox you send to has its own identity, built from how that person behaves, like the Meta pixel tracking all of us, so a seed inbox doesn't see your email the way your buyer's inbox does. Use a test (EmailGuard is the one we use) only for a fast picture of how your copy lands at each provider. Never pause or clear a domain on it, and never use it to test a copy change. Real sends and real replies do both.

## Post your numbers

**Post it:** share your first two weeks of numbers in the [Legion community](https://www.skool.com/legion), and compare with other members.

Copy

```
Lesson: Check reply rates every day (<link>)
Market and offer: <one line>
Domains sending: <number>
Sends in the last 30 days: <number>
Reply rate, 7-day / 30-day: <numbers>
What I'm changing next: <one line>
```

## Keep a list of your spam words

**Every time a spam check flags a word or phrase,** add it to your own list. Check against that list for free first, and only pay for a checker when it passes. Over time you may drop the paid one.

The cold email launch kit includes the weekly check I run and the spam-check skill.

## Related

* [Protect your sending on autopilot](#/l/59b4bc287e) (before this): the first-batch read and the hourly check
* [Rotate domains and keep 2x](#/l/9909206dc7) (next)
* Deliverability masterclass, monitoring: live-data monitoring and bounce-spike playbooks

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Rotate your domains every 2 weeks and keep 2x what you need](#/l/9909206dc7)

### Rotate every 2 weeks and keep 2x

Lesson id 9909206dc7. Source: https://www.skool.com/legion/classroom/e6875b42?md=4469c80191b441879fe89b11765819ad

Outcome: your domains are split into two batches with a swap date on the calendar, and you know when to buy more.

**When you're done:** your domains are split into two batches with a swap date on the calendar, and you know when to buy more.

**Below the scale line, skip this.** Under 1,000 inboxes and 100,000 sends a month per client, run one sending batch with no A and B rotation, and keep a few spare domains warming. Everything below is the at-scale version.

**Do this now:** split your domains into batch A and batch B. Put "swap batches" on your calendar every other Monday.

## Think of it like this

You don't play your starters all 48 minutes; you rotate the bench so everyone lasts the whole season. A resting domain is a sub on the bench: still in the game to answer anyone who talks to you, but not taking shots.

## Keep about 2x

**I keep about twice the domains and inboxes I need to send.** Half send, half rest.

**On top of that, I keep about 20% extra capacity just warming, forever.** To send 1,000 a day, batch A has 1,000 a day of capacity, batch B has another 1,000 resting, and the extra 200 never sends cold: 2,200 a day of total capacity. These spare domains never join a campaign, so over time they become your own stockpile of aged domains. When a domain burns or a new client signs, you pull one that's already old instead of starting a new clock. The [infra-kit](https://github.com/JoinLegion/infra-kit) calculator builds this in: 2 batches that take turns, plus a 10% warm reserve by default. Ask it for 20%, which is what I run.

**That's why you bought a reserve** in [Buy your domains](#/l/642fe50eef). If you skipped it, buy it now. A new domain needs up to 14 days plus 3 weeks of warmup before it sends.

## Swap every 2 weeks

**I rotate every 2 weeks, even when nothing is wrong.** It's the simplest thing I do for inbox lifespan, and it roughly doubles it.

![Once both batches are live, they swap every 2 weeks: while one sends, the other rests with zero cold email, still in its campaigns to answer leads, warmup on](img/211f0096/ad172b421d454d33963c07452157945b.webp)

Once both batches are live, they swap every 2 weeks: while one sends, the other rests with zero cold email, still in its campaigns to answer leads, warmup on

**Resting doesn't mean off.** Keep warmup high, and let the inbox send zero cold emails: no new contacts and no follow-ups. Leave it in its campaigns so it can still answer leads who reply to it.

**Coming back from rest:** a rested inbox goes straight back to its old daily limit, with no re-ramp, as long as warmup stayed on the whole time and its score is 95+. If it slipped under 95, it stays resting until it's back.

![Example rotation plan for ten made-up domains: new batch B warms at zero, ramps from four on its first swap, then returns at its old limit after resting](img/211f0096/8177593296ee4345862ca2da5cd48c4f.webp)

Example rotation plan for ten made-up domains: new batch B warms at zero, ramps from four on its first swap, then returns at its old limit after resting

**A new reserve batch has no old limit yet,** so on its first swap it ramps from 4 like any new inbox, and capacity dips for those 2 weeks. I keep inboxes at 15 cold sends a day or under. Keep a campaign at 10 when it is not doing well; raise above 15 only as an experiment on a campaign doing exceptionally well. Google sending domains stay at or below 100 cold sends per domain per day. Microsoft has a different per-domain limit; do not apply the Google limit to it.

Download the example: rotation-plan-example.csv

**The fork in the road:** every 2 weeks, each batch sends or rests, a domain under 1% is at risk, and a domain under 0.7% after 500 sends leaves for good. ([how to think in forks](#/l/e97cc7df69): module 5, Build your list)

## Replace what's burned

**If a domain is under a 0.7% reply rate after 500+ sends, replace it** ([how to read that](#/l/a4061dd805)). Under 1% on 500+ sends is at risk: split it by Google, gateway and Microsoft first. If a campaign that was getting interested replies goes quiet, that is the number one reason to kill a domain. **Replace, don't fix:** cancel the domain, buy a new one, and ask your provider to swap it into the order. I pull replacements from the warm stockpile first, then buy more the same way as in [Buy your domains](#/l/642fe50eef) and [Set up your inboxes](#/l/6a3dfe97e9), and warm them myself.

**Inbox providers:** we use Zapmail. We've also been working with another provider on an open-source infra platform, and we're getting great results.

**Sending for clients?** Run rotation inside the [client pod system](#/l/4c44420ad3): one pool of neutral domains shared by several clients, moved between them as clients come and go, with the same warm stockpile behind it.

## Still stuck in spam?

**Check what's repeated across your domains:** the sender names, alias brands, subject lines and copy. Use a mix of senders and aliases, and keep your company name off almost all sending domains. A few company-name domains are fine; anonymized is what we run, as in [Buy your domains](#/l/642fe50eef).

**If your offer can't avoid spam words, give people a reason to reply.** A P.S. like "reply with feedback and I'll donate to a charity of your choice" works. Real conversations are what build an inbox's reputation.

## Related

* [Check reply rates every day](#/l/a4061dd805) (before this)
* [Protect your sending on autopilot](#/l/59b4bc287e): the guardrails that run while you rotate
* [Buy your sending domains](#/l/642fe50eef): the reserve math
* [Client pods](#/l/4c44420ad3): rotation across several clients
* Deliverability masterclass, scaling: the long version of reserve planning

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Replies to booked calls](https://www.skool.com/legion/classroom/60ddfad2)