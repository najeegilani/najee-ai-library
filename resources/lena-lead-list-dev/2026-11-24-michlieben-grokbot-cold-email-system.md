# How to Automate Cold Email With Grok Bot (The Exact System Behind 70,000 Emails)

Source: https://x.com/MichLieben/status/2124915013093867707 (by @MichLieben, Michel Lieben, ColdIQ)
Saved: 2026-11-24


I recently interviewed a lead gen agency owner whose killer Grok Bot setup has already sent 70,000 emails. So I broke down his entire system in this article below. You can literally paste this into Grok bot and it will set the whole thing up for you. 

The entire setup comes down to 5 Grok Bots: 1 lead, plus 4 workers that build the list, launch the campaign, answer the replies and update the CRM (your customer database).

You bring the idea, and they run it on a schedule.

A practical way to start is to show your bots the clients you've already helped, so they know what a good fit looks like. Then check the first 20 leads yourself before anything goes out.

Splitting the work this way leaves you with the strategy and the ideas. A small agency, co-founded by one of ColdIQ's first employees, runs its outbound like this. In about 60 days, Grok Bot executed 25 campaigns with 70,000 emails sent, and the agency closed 3 deals with it, already.

---

## Start with 1 lead and 4 workers

A worker finishes a task, like building a list or answering a reply. A lead looks at everything that's happening and tells you what's working. It also trains new bots.

You'll see a lot of posts about talking to a single chief of staff bot. The agency says that works for a small number of bots, maybe under 20. They're preparing for 30, 40 or maybe 50, so they split the team early:

- The GTM lead (go-to-market: how you find and win customers) covers campaigns, replies and content.

- The operations lead covers list checks, the CRM, client reports, the client assistant and meeting briefs.

![image 1](assets/michlieben-coldemail/img01.jpg)

A small team can work with 1 lead.

According to the Grok Bot docs, all your bots share 1 computer, so every bot can see the files and signed-in sessions on it.

---

## The 5 parts of a cold email team

[image 2: https://pbs.twimg.com/media/HXz6TAbbUAE6Fq9.jpg]

## 1. The GTM lead: 1 view of the week

Its job: tell you what worked and what to scale.

It reads the cold email campaigns in Instantly (the platform that sends the emails), the LinkedIn campaigns and the newsletter replies. It tracks who answered and which call to action works best, then gives the team a full view of the week.

```plaintext
You are my GTM lead. Every Friday, read all my Instantly campaigns and
LinkedIn campaigns. For each one, report:
- how many people we contacted and how many replied
- who replied, and to which message
- which call to action worked best
Tell me what to scale and what to pause.
Do not launch or send anything without my approval.
```

---

## 2. The list: judged against your past clients

Its job: mark every company as a fit or a miss.

It's easy to fall into the trap of targeting on filters and assume any VP of Sales at a B2B SaaS company must be a fit. The agency's list validator reads what each company offers and who it sells to, then compares both with the brands they've worked with. That finds more lookalikes than standard filters. It's one of their most used bots.

To define a fit, they filled in a form of about 3 pages on everyone they'd worked with, and it became their first ICP (ideal customer profile). Here are its main questions as a card you can fill in per client:

```plaintext
CLIENT CARD
Who they are:
What we did for them:
Why they bought:
Who they sell to:
The sales filters that describe them:
```

Then give the bot its job:

```plaintext
You are my list validator. Read every client card first.
For each company, find what it offers and who it sells to.
Compare both with the cards and add 3 columns:
FIT or NO FIT, the closest client card, and why.
Mark anything you can't confirm as CHECK.
```

Another bot uses the ColdIQ MCP (the connection that gives your bot ColdIQ's data tools) to pull the people who engage with their LinkedIn posts, and checks them for fit too.

As the co-founder says, you'll get a "so you engaged with this post" message at least once a day. The agency leaves the like out of its message. The like only tells them the person is interested in the topic:

```plaintext
Hey [first name], we're running a webinar about [topic].
You might be interested in it, and I thought you'd be a fit.
```

---

## 3. The campaign: 8 steps and 1 sign-off

Its job: create the campaign, add the leads and run it.

The offer comes first. A seed-stage company may never have tried outbound, so the agency pitches the idea of testing it. Its other offer is a full outbound system.

```plaintext
You are my campaign manager. Follow these steps and stop at 7.
1. Match the offer to the audience and the signal
   (a sign the company may need us now, such as an open job)
2. Find companies with the ColdIQ MCP, LinkedIn job search or Apollo
3. Remove duplicates, competitors and current clients
4. Keep the companies the list validator marks FIT, then show me the
   first 20
5. Find the emails with Prospeo or ColdIQ
6. Draft the copy for me to rework
7. Load everything into Instantly as a draft, and wait for my sign-off
   on the list, the copy and the sending settings
8. Launch
```

At the lead cap in Instantly, the agency's bot takes out the people who didn't reply and saves them on its computer, ready to be added back and re-engaged. That saves the agency from buying more leads.

---

## 4. The replies: 1 channel, answered fast

Its job: read every answer and respond.

Each reply lands in a reply channel with the name, the campaign, the inbox and a suggested answer. It includes details too: one prospect copied 2 marketing colleagues, and the agency reads that as a sign they might be considering it.

Replies that don't need a list go out in under 1 minute.

```plaintext
You are my reply bot. Post every Instantly reply in this channel with the
name, the campaign, the inbox and a drafted answer.
Tell me if a colleague was added in copy.
Wait for my OK before you send.
```

The last line is an extra safety step for a first team.

---

## 5. The CRM: the lead nobody logged

Its job: keep the CRM complete.

Sometimes a lead comes into Instantly and never ends up in the CRM. This bot spots it and adds the person with all the details. Its creator calls it probably the biggest time saver they've ever built, with a caveat: expect about the reliability of a salesperson updating the CRM.

You can also ask it for everyone who fits a persona and attended a webinar.

I think it could also refresh the data weekly or monthly, so your reps aren't prospecting off wrong records. The agency has done something similar. By their estimate, maybe 10% or 20% of contacts that are 6 months to a year old have changed jobs, depending on the industry. They suggest an unlimited database, so you don't pay per row:

```plaintext
You are my CRM bot. Add anyone who replied in Instantly and is missing
from the CRM. For contacts older than 6 months, check their job:
STILL AT THE COMPANY     leave the record alone
MOVED TO A NEW COMPANY   update the record
2 JOBS, 2 EMAILS         check LinkedIn and keep the record
```

---

## Promise what your bots can deliver today

One of our best-performing plays was offering free leads. I think we first ran it for recruitment agencies. I told people I'd already built the list, and I hadn't.

The replies flooded in, and I wasn't building the lists fast enough. People had said yes, and they were annoyed because I seemed to be ignoring them. With Grok Bot, they'd have had their list and it would have taken me no time.

The agency runs the same play, fully automated:

![image 3](assets/michlieben-coldemail/img03.jpg)

1. The campaign manager sends the offer.

1. The prospect says yes.

1. The reply bot asks the ColdIQ MCP for companies that show a signal.

1. It uploads them to a Google Sheet.

1. It answers the email with the link.

The opening email looks something like this:

```plaintext
Hi [first name], saw you target [electrical contractors].
If I showed you all the [electrical contractors] actively hiring for
[what you solve] today, would it be worth sending over?
```

Once someone says yes, a list of about 25 companies can go out in under 10 minutes. A very niche ICP can take longer, because the MCP needs time to find enough companies with signals. A couple of prospects wrote back shocked at the speed.

At first they attached a CSV, and a lot of organizations have rules about opening attachments. So the full list now goes as a Google Sheet link, with examples in plain text for anyone who can't open links either:

```plaintext
Here are 3 examples:
[Company 1], hiring [role]
[Company 2], hiring [role]
[Company 3], hiring [role]
The full sheet is here: [Google Sheet link]
```

Automate the delivery first. You can make much bigger promises in the cold email once you know Grok Bot handles the work after the reply.

---

## Train it like a new hire

[TWEET: {"entityKey": "96b94b0f-6606-4583-ae81-b61fcace145d", "tweetId": "2122771386456551516"}]

For a specific task, like checking a Google Sheet:

- Show it. The co-founder would record the task once or twice. In Grok Bot this is Teach a task, when it's enabled for you: open the bot's computer view and do the task once in the browser. It records up to 10 minutes without the microphone and drafts a skill (saved instructions) for you to review.

- Explain it. Then comes a voice note with the data to look for and what has to be correct.

The GTM bots are a lot more difficult:

- Feed it. The co-founder has 3 years of cold email knowledge to put in, plus emails that worked for clients. There are plenty of public guides too.

- Correct it. At the start, some campaigns went out with no first name. The bot got a voice note about its mistakes, and they refined it over about 3 weeks.

- Give it a checklist. Their bot now has its own, plus full context on what's good and bad.

---

## Check every list twice

[image 4: https://pbs.twimg.com/media/HXz7ioFbAAEBOSD.jpg]

The bot checks that the list makes sense, then a person checks the first 20 by hand.

The co-founder has 1 more line for any list that comes from Grok Bot or Claude Code:

```plaintext
Remove all the mistakes you made.
```

They say you'd be shocked how many mistakes it made, and they don't know why that happens.

Confirm this before every launch:

- Every lead has a first name.

- Duplicates, competitors and current clients are gone.

- You've checked the first 20 leads.

My advice when an agent loads a campaign into Instantly: keep it in draft mode, and read the list, the copy and the sending settings yourself before launch.

---

## Keep a person on the copy

Grok Bot drafts copy for their campaigns so they can see what it comes up with and train it, even when they don't use it. In their experience, AI emails say too much, run long and aren't truly relevant. Their advice is to train the bot as much as you can, use it for ideas and keep the creative thinking for yourself.

They believe the best outbound nowadays is creative. It tells people either something they didn't know was possible or that you're going to make them more money.

They also see room for a genuine question about someone's TAM (total addressable market): "We think there's roughly 80,000 people in your TAM. Why are you not emailing them every 3 months?"

---

## The "do what you want" test: 20 sign-ups in 6 days

Once, for a webinar invite, they connected Grok Bot to Valley, a LinkedIn outreach tool, and gave it this prompt:

> Do what you want. Just make sure you maximize the volume.

Within 6 days, with nobody touching anything, it had brought 20 webinar sign-ups, all from brands that fit their ICP.

Some messages were completely off. One jumped between personalization points until it made no sense, and the prospect sent a very funny reply. The co-founder admitted AI wrote it, and they ended up laughing about it together.

Most messages were short and good, close to this:

```plaintext
[One line about a post they published]
I'm hosting a few founders at a private session on [date].
Would you be open to a seat?
```

They felt fine trying it on a webinar invite, because it's hard to upset anyone with one. The bot also had context on what had worked through email.

Their takeaway: train the bot on what works first, because messages like the bad one take forever to refine.

---

## Let replies choose the next 1,000 leads

The agency's pipeline moves with the replies:

[image 5: https://pbs.twimg.com/media/HXz70dDbsAA_L2R.jpg]

Say 100 contractors get the email and 1 of them replies. The bot finds 1,000 more contractors and adds them to the campaign. The GTM lead also pulls other campaigns that are still in testing, to commit fully to the winners.

Here's a version for your campaign manager:

```plaintext
When a campaign gets 1 reply per 100 people emailed, find 1,000 more
people with the same profile. Run steps 3 to 5, then wait for my OK
before you add them.
```

---

## Put the week on a clock

![image 6](assets/michlieben-coldemail/img06.jpg)

The agency's bots run on routines (jobs on a schedule or after an event):

```plaintext
EVERY DAY, 9:00 A.M.   new leads are added
EVERY TUESDAY          2 new campaigns launch, completely different
                       from the live ones
EVERY FRIDAY           a report on everything that happened and worked
```

Replies are posted in the reply channel as they come in.

For a first team, keep the sign-off from step 7 in the Tuesday routine. The Grok Bot docs say a background approval expires after 30 minutes, and the bot skips the action. A test run does real work, so use safe inputs.

---

## Build it in this order

[TWEET: {"entityKey": "7b94fc59-752a-42a1-a1d1-5bc2c228ec61", "tweetId": "2123159537016533493"}]

This order gets the delivery ready before the first email goes out.

Step 1. The GTM lead. Paste the prompt. In the desktop app, open Connect apps and choose "Add a custom connector" for Instantly and the ColdIQ MCP. Connect your LinkedIn tool too.

Step 2. The list. Fill in your client cards. Give the list validator a test list and check the first 20.

Step 3. The campaign. Prepare 1 offer for 1 audience, and stop at step 7.

Step 4. The replies. Connect Google Sheets, build the free list flow and say yes to your own offer from your own inbox. Launch once the sheet comes back right.

Step 5. The CRM and the clock. Connect your CRM, paste the CRM prompt and add the routines.

You can also start from a template in the Grok Bot marketplace, which gives you the bot's setup.

[TWEET: {"entityKey": "f2e71d47-a730-4d2a-8c7d-0cb4cef824a7", "tweetId": "2093379758306504935"}]

---

## 2 mistakes to avoid

The first one was mine, and the agency avoids the second one.

The empty promise. The offer goes out before you can deliver it.

The 18-signal email. With that many signals stacked up, the message can get completely lost in the sauce.

---

## What the agency got back

```plaintext
GTM LEAD    1 view of every channel, every week
LIST        lookalikes of past clients, first 20 checked by a person
CAMPAIGN    25 campaigns and 70,000 emails
REPLIES     under 1 minute, and a list can take under 10
CRM         the leads nobody logged, and the contacts who moved
RESULT      13 deals in the deal stage and 3 closed, across all channels
```

The co-founder sums up what AI can run today. The ColdIQ MCP covers list building, and a platform like Instantly covers sending and sells you the inboxes. Copywriting is what AI hasn't been able to automate fully yet. That checks out for me.

To reproduce these plays, connect the ColdIQ MCP to Grok Bot and tell it what you want to build.

P.S. You get up to 1,450 free ColdIQ credits when you sign up at coldiq.com.