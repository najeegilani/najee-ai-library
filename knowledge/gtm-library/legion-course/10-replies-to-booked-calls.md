# Section 10: Replies to Booked Calls


## Group: Handle every reply


### Put every reply in one inbox

Lesson id 38b16ce7ad. Source: https://www.skool.com/legion/classroom/60ddfad2?md=9703bd66b282464baf41c79a1a8c5620

Outcome: every reply from every sender lands in one place, the sequence stops for anyone who replies, and your first 20 replies carry a tag.

**When you're done:** every reply from every sender lands in one place, the sequence stops for anyone who replies, and your first 20 replies carry a tag.

**Do this now:** put every reply in FastReply (or your sequencer's unified inbox if you don't send from Bison), switch on stop-on-reply, then tag your first 20 replies "human" or "automatic".

![The four steps every reply goes through: lands in a sender inbox, joins one unified inbox, stop on reply, tag human or automatic with the time](img/be8c48ab/5019ded630484b8483bf63c25cc9c69b.webp)

The four steps every reply goes through: lands in a sender inbox, joins one unified inbox, stop on reply, tag human or automatic with the time

Start this once your first campaign has sent, because nothing here works before replies exist.

## Why one inbox

**You send from several inboxes** ([Set up your inboxes](#/l/6a3dfe97e9)), often across several clients. A reply lands in the one that sent the email, so a warm reply can sit a day in an inbox you forgot to open. Your sending tool also counts out-of-office notes as replies. You'll fix that count in [lesson 2](#/l/f32f8f1f6d).

## Turn it on

**I send from Bison** and every reply goes into FastReply, our reply inbox. You get it in your toolkit. If you send from Bison, set it up before your first reply lands. I'd rather spend 20 minutes on setup than lose one warm reply in an inbox nobody opened.

1. **Install FastReply.** Follow the FastReply install guide. The code is in the [JoinLegion fastreply repo](https://github.com/JoinLegion/fastreply). It takes about 20 minutes the first time, and a free Supabase project is enough. Or open the folder in Claude Code and say "Set this up for me."
2. **Add every client.** Run the setup script once per client, with that client's Bison API token. Every sender inbox in that workspace now lands in one place. FastReply pulls new replies about every 5 minutes.
3. **Switch on stop on reply** in Bison, or pause the lead by hand when they answer. Anyone who replies comes off the automated sequence. From here you answer by hand.
4. **Tag the 20 oldest replies** human or automatic. Automatic means an out-of-office note, a bounce notice or a "this mailbox is not monitored" message. Fewer than 20 replies? Tag what you have and tag new ones as they land.

**Every reply lands as "Open Response"** until you pick a category, so you can always see what nobody has read yet.

**Not on Bison?** FastReply is built for Bison. On another sequencer, open its unified inbox (some tools call it a master inbox), connect every sender inbox, and do steps 3 and 4 there.

## What's switched off at first

**FastReply starts in lite mode,** which means polling only. Slack alerts, booking notices and the bounce receiver stay off until you add Trigger.dev. You'll turn on the Slack alert in [Answer a positive reply in five minutes](#/l/b9711431d6). Your replies stay in the database on your own machine. Supabase only handles logins, unless you point the database at it ([lesson 5](#/l/1b0bfc9b1e)).

**One honest note:** nobody has run the member copy against a real Bison account yet. **After you try it:** post in the community whether it worked. If you want your own agent to read the inbox, the install guide covers the optional agent connector. Its token can read and save drafts, never send.

## The tag sheet

Sorting by meaning is the next lesson. Tag human or automatic first so out-of-office notes stay out of your numbers. Keep one row per person, not per message, in a sheet or your CRM:

Copy

```
person | sender inbox | reply received (date, time) | tag: human / automatic | one-line note
```

Write down the time each reply landed. You'll need it in [Answer a positive reply in five minutes](#/l/b9711431d6).

## Report the human count, not the tool's

In our manufacturer test the tool said 110 unique replies and 12 interested out of 2,329 contacted. A human-sorted log counted 54 prospects with a real reply and 11 engaged. The pulls were about 15 hours apart while the campaign was live, so treat the gap as a lesson in counting, not an exact rate. **Do this now:** report your human count.

## What to do when a lead was already stopped

If stop-on-reply stopped a lead who was only an out-of-office, look up how to resume a stopped lead in your own tool's docs and resume them. If your tool can't resume, don't re-add them, because re-adding can restart the sequence and repeat email one. Put their return date in your calendar and send one short hand-written note then.

## Tag with an agent, then check it

An agent can pre-sort. You still read the tags. Remove person and company names, addresses, phone numbers and signatures before you paste. If the remaining text identifies someone, keep it in your inbox and tag it by hand.

Copy

```
Tag each reply below as HUMAN or AUTOMATIC. Automatic means an out-of-office
note, a bounce notice or a "this mailbox is not monitored" message.
Use only the text I paste. If you are unsure, write UNSURE.
For each: the tag and the exact words that decided it. Do not draft replies.
Replies: {paste redacted replies}
```

## Post it

Share your counts in the [Legion community](https://www.skool.com/legion). Remove names and addresses first.

Copy

```
Replies the tool shows: <...>
Tagged human: <...>
Tagged automatic: <...>
Senders connected to the inbox: <...>
```

## Related

* [Monitor reply rates](#/l/a4061dd805): the daily number that tells you replies are arriving
* [Launch and keep sending: index](https://www.skool.com/legion/classroom/e6875b42)

Next: [Sort every reply into six buckets](#/l/f32f8f1f6d)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### ⭐ Sort every reply into six buckets

Lesson id f32f8f1f6d. Source: https://www.skool.com/legion/classroom/60ddfad2?md=360325c104ea42c5b3c800153ab642c6

Outcome: every reply you have sits in one of six buckets, each bucket has the move we make on it, and your reply count and engaged count come from your own log.

**When you're done:** every reply you have sits in one of six buckets, each bucket has the move we make on it, and your reply count and engaged count come from your own log.

**Do this now:** make a sheet with one row per reply: the reply, its bucket, how sure you are and what you'll do. Sort every reply you have into the six buckets below.

## What real replies look like

**Most replies are not a yes.** Here is how replies broke down across our own sending and three client campaigns. A person sorted every one.

* **Our own outbound:** About 36% of replies were out-of-office notes and a few more were other auto-replies. Only about 5% were positive: a question, a price check, interest, a meeting request or a booked call.
* **Three client campaigns:** the biggest piles were not interested, unsubscribes and wrong person. Interested replies, information requests, booked meetings, "not now, later" and meeting requests were much smaller.

**So the "no" replies and the tracking replies** are most of your inbox. Handle them fast and keep your time for the 5% that matter.

## The six buckets, and what we do with each

* **1. Positive**: What it sounds like: "Interested", "let's talk", a booked or moved meeting; What we do: Answer fast. [Lesson 4](#/l/b9711431d6).
* **2. Question**: What it sounds like: Asks for information, a price or an asset; What we do: Answer it short and honest first, then ask if a quick chat is worth it.
* **3. Not now**: What it sounds like: "Circle back next quarter"; What we do: Agree, log the date they named, pause, and come back then.
* **4. Not interested**: What it sounds like: "Not a priority", "not a fit"; What we do: A polite exit. If they gave no reason, ask one question about why. On a campaign you expect a lot from, answer the objection once.
* **5. Opt-out**: What it sounds like: "Remove me", "stop", "take me off your list"; What we do: Blocklist them everywhere, then send the short removal note below.
* **6. Tracking only**: What it sounds like: Out of office, wrong person or left the company, auto-replies, someone pitching you their product, spam; What we do: No sales reply. Log it and route it. [Lesson 3](#/l/93c1333a66).

Anything angry, legal, "how did you get my email?" or about a complaint is not a seventh bucket. It overrides every bucket and gets handled first. See [lesson 3](#/l/93c1333a66).

## Not interested: ask why, once

**When someone says no and gives no reason** ("not interested", "pass", "not a fit"), we ask one question to learn why. Make it about something from your email, not a generic "was it timing?":

Copy

```
Totally get it {first name}. Out of curiosity, is {the specific thing from your email}
not a priority for you, or is it more about timing?
```

**If they already told you why,** thank them and close. Their reasons are your best copy research, so write each one on the row.

**Then add the address to the blocklist** (suppression list) in every sender workspace you use, and stop the sequence. Don't pitch.

**Handle the objection when the campaign is worth it.** On a campaign you expect a lot from, a "we already have someone for that" is worth one honest answer. Agree first, take away the switching pain, and offer a side-by-side look instead of a switch. The objection template has the wording. One answer, then let it go.

## Opt-out: remove them, and show them how to stop the rest

**We add the address to the blocklist** in every sender workspace, then send one short note. Most people who ask to be removed are tired of cold email in general, so we tell them how to get off the big data providers too. This is our template, word for word:

Copy

```
Appreciate the reply {first name}. I'll keep you off the list.

If you'd like to avoid outreach in general, you can also get removed from some of the biggest data providers here:

Apollo: https://joindeleteme.com/blog/apollo-opt-out-guide/
ZoomInfo: https://privacyrequest.zoominfo.com/remove/verify

Take care :)

-{your name}
```

**Use it only when they asked to be removed.** Our reply lead kept these links on every removal request and took them out of almost every plain "no thanks" reply. A plain no gets the polite exit from bucket 4 instead. If the person is angry, send only "Got it. Off the list." and nothing else.

## The label people mix up most

**Not interested and opt-out look alike.** In our own correction data it was the most common mix-up. Most often our AI called a plain no an unsubscribe, and a person had to fix it. The rule we use:

* They said "remove", "stop", "take me off" or "unsubscribe": **opt-out**.
* They said no, not now or not a fit: **not interested**.
* A one-word reply that isn't clear: read the email it answers before you pick.

## Count from your log, not your tool

**Your sequencer counts every inbound message,** auto-replies included. In one manufacturer campaign its stats said 110 unique replies and 12 interested out of 2,329 contacted. Our log counted 54 prospects with a human-sorted reply and 11 engaged. Another 16 prospects had only replies that a tool had flagged as out of office and nobody had checked. The two pulls came about 15 hours apart while the campaign was live. Report the log: 54 and 11. Recount once the 16 are sorted.

Define "engaged" once, so two people get the same number:

Copy

```
Engaged prospect: a person you tagged Positive, Question, or a hand-off to a named colleague
Counted against: everyone you contacted (that is your interested leads per contact)
Window: launch to today
Leave out: auto-replies (including out-of-office), bounces, anything unsorted
Source: your reply sheet, not the tool's stats
```

Interested leads per contact is the number one metric. Judge a campaign by it, using the bands in [Check reply rates every day](#/l/a4061dd805): under 500 contacted do not judge, and a winner has at least 1 engaged per 500 contacted at 1,000 or more contacted, with 1 per 300 as the target. Do not divide by the people who replied. That makes a small campaign with a few replies look great.

Add one line to each positive reply naming what caused it (a situation, a proof point or the touch that landed), so you know what to repeat.

## Related

* [Put every reply in one inbox](#/l/38b16ce7ad) (before this)
* [Monitor reply rates](#/l/a4061dd805): the daily check on reply rate, built on the same count rule

Next: [Handle wrong person, out of office and unsubscribes](#/l/93c1333a66)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Handle wrong person, out of office and unsubscribes

Lesson id 93c1333a66. Source: https://www.skool.com/legion/classroom/60ddfad2?md=ff97137c2e4b41d28d412d118068bace

Outcome: you have three written routing rules, and any opt-out, out-of-office or wrong-person reply gets the right handling in under a minute.

**When you're done:** you have three written routing rules, and any opt-out, out-of-office or wrong-person reply gets the right handling in under a minute.

**Do this now:** write three rules in your reply sheet, one each for opt-out, out of office and wrong person, using the versions below.

## The order every reply runs

1. **Read what they mean**, and note how sure you are.
2. **Opt-out?** Suppress, send the removal note, and stop. No selling, not even a soft line.
3. **Safety issue?** Flag it for your review and stop.
4. **Otherwise pick a route** and draft the reply.
5. **Read the draft yourself.** Nothing sends until you've read it.

An opt-out or safety case wins even when the same message also asks a question.

## Rule 1: opt-out

"Take me off your list", "STOP", "remove me". Add the address to the blocklist (suppression list) in every sender workspace you use, so the person can never be emailed again. Then send only the short removal note from [lesson 2](#/l/f32f8f1f6d), with the links to get off Apollo and ZoomInfo. No selling. Answering an opt-out as a lead breaks trust and provider rules at once.

Safety cases are angry, legal, "how did you get my email?", or anything about a minor or a complaint. Stop the sequence. If they asked a plain question, such as where you got their data, answer only that, after review, then blocklist the address in every sender workspace. For other safety cases, blocklist the address now.

## Rule 2: out of office

Out of office is not a reply, so it gets no route. Log the return date. We follow up 2 days after they're back, or in a week if they gave no date. If your tool's stop-on-reply already stopped them, look up how to resume a stopped lead in your tool's docs. If it can't, don't re-add them: that can restart the sequence and repeat email one. Send one short, hand-written follow-up after their return date instead.

**Make re-engaging out-of-office replies an automation.** Everyone should have one: every logged return date becomes a reminder, set for 2 days after they're back, to send that hand-written follow-up.

## Rule 3: wrong person

"Not my area, talk to our sales VP." Stop the sequence for the person who replied. Check the named person against your exclusion list and your suppression list. If they pass, send one short email by hand that says who pointed you there. Don't drop them into the live sequence, because it can't mention the referral. If nobody is named, close it. Don't write back to someone who has left the company. Mark that contact as gone in your list so you never pay to find them again.

Log every wrong-person reply. It is a list signal, not a copy problem. In the manufacturer test, 24 wrong-person messages plus one named-colleague referral made this the biggest bucket at 25 of 80 messages, which pointed at who the list reached, not at what the email said. A rising wrong-person bucket sends you back to [Build your list](https://www.skool.com/legion/classroom/d7d98a18).

## Make wrong-person replies work for you

Put a short last step in the sequence, as a threaded two-liner: "Is there someone better on the team to talk to about this?" In one M&A campaign this step brought in about half of all interested replies. It gives the wrong person an easy way to pass you on, and the referral is the warm intro the first two emails could not get.

## Optional: hand the sort to an agent

Once [Claude Code is set up](#/l/14e416107b), you can have an agent draft replies in this order. On your own machine, strip person and company names, email addresses and phone numbers from local reply copies before the agent receives them. Keep a local row ID so you can apply any suppression yourself. Keep client call content on your own machine and use it with your agent only with the client's permission; never post replies or call content. The stop stays with you:

Copy

```
For each reply: read what they mean and tell me how sure you are. If it is an
opt-out or clear no, flag its local row ID for me to add its address to the blocklist (suppression list) in every sender workspace I use, so the person can never be emailed again. Stop. If there is a safety issue, flag it for me and
stop. Otherwise pick a route (acknowledge, answer, schedule or hand off to me).
A clear yes gets a call offer. A maybe gets a soft reply with no calendar link.
Draft the reply and wait. Nothing sends until I approve it. If you are not sure
how to classify a reply, hand it to me instead of guessing.
```

## Related

* [Sort every reply into six buckets](#/l/f32f8f1f6d) (before this)
* [How to think in forks](#/l/e97cc7df69): the fork to take when a bucket points at the list

Next: [Answer a positive reply in five minutes](#/l/b9711431d6)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Answer a positive reply in five minutes

Lesson id b9711431d6. Source: https://www.skool.com/legion/classroom/60ddfad2?md=cd6b80a154c546de8e66d1734c2c1397

Outcome: you've answered a positive reply inside five minutes, using a booking link only for a clear yes.

**When you're done:** you've answered a positive reply inside five minutes, using a booking link only for a clear yes.

**Do this now:** turn on the Slack alert below, then reply to your next positive reply within 5 minutes. Answer what they asked and make one small ask. Add your booking link only if they clearly said yes to a call.

## Get pinged in Slack first

**You can't answer in five minutes** if you only see a reply when you open the inbox. Set up a Slack alert so a positive reply finds you.

**In FastReply** ([lesson 1](#/l/38b16ce7ad)), the alert needs Trigger.dev, the same add-on that turns on booking notices. Add these settings to FastReply's settings file:

Copy

```
TRIGGER_SECRET_KEY, TRIGGER_PROJECT_REF      your Trigger.dev project
SLACK_BOT_TOKEN, SLACK_SIGNING_SECRET        your Slack app
ENGAGED_LEADS_SLACK_CHANNEL                  the channel that gets the alert
ENGAGED_LEADS_TRIGGER=true                   switches the alert on
```

**Restart FastReply,** put one test reply in the Interested category and check the card lands in the channel. Each lead gets one thread. Later replies and bookings for that lead post into it.

**Know what fires it.** The alert goes out when a reply is put in a positive category: interested, meeting request, a question, a price check, a referral, not now, booked or moved. Out-of-office notes and no's never ping you. Working for clients? Give each client a channel, so they see their own wins.

**Not on Bison?** Use your sequencer's own Slack integration or reply webhook, and point it at one channel.

**Do this now:** set up the alert and send yourself a test.

## Confirm it is real first

Read a positive reply twice before you answer it. Real interest has a detail in it: their timeline, a specific person, a question about how it works. "Great email!" with nothing else is polite, not interest. That rule comes from one worked example, not a measured test, so check it against your own replies.

## What to send

Match the ask to the intent.

* **A clear yes:** answer anything they asked, then make one small ask and give the link. One ask per email.
* **A maybe or "tell me more":** answer first. A calendar link pushed at a maybe reads as a pivot and cools the thread. Stay soft one beat longer than feels efficient, then offer the small next step.
* **A question:** answer it short and honest before you ask for time.

Keep the ask small. In the manufacturer test, the follow-up used a 5-minute cell call rather than a video meeting. A short video is an alternative for a separate email, not a second offer in this reply. For a clear yes, put the one-line reason for the call in the body and check the booking link yourself, on your phone.

For a reply that clearly says yes to a call:

Copy

```
Thanks for the reply. [One line answering their question.]
Here's my calendar to choose a 5-minute call: [link].
```

Bring only minimal context into the call: their situation in one line and the angle that landed. Nothing sensitive.

Faster replies and a stronger CTA can turn more positive replies into booked calls and revenue. When those calls lead to results, clients have a reason to stay. Keep the CTA that is already producing positive replies, and describe the value of the call in terms of the outcome the prospect wants in your first reply. Review the objections that prevent a booking, then address them in your replies and in the campaign before they come up.

## What the numbers say

Small samples, so signals and not benchmarks. A med spa test: 9 prospects replied, 5 engaged, 4 booked. The manufacturer campaign: 11 engaged prospects and 1 booked call.

## Send what they asked for first

If they said yes to receiving something, send it first. I build a funnel around it with a VSL and an exit pop-up to book a call. Frame the call as a valuable walkthrough of that thing. Do not treat a yes to a sample as a yes to a call.

## Call a positive within the hour

A warm reply means they are at their computer with their phone nearby. If you have their number and may call, the library has a call script and a text follow-up: call a warm replier right away and add a text follow-up. Call positives within the hour when you have their number and may call. For a yes to a call, reply in minutes with one line on what the call gets them, a screenshot of the page and the booking link. Thanks to our friends at [BuzzLead](https://buzzlead.io/) for the call script.

## If they go quiet

Someone who replied and went quiet is still a lead: follow up 8 times in 20 days, plus 3 calls and texts if you can.

Don't send "just bumping this" or the same link again. Each follow-up carries something new: a specific change, an answer to the objection they gave, one useful fact, or an easier next step. Call or text when you have their number, and say who you are and what you wrote. Stop the moment they say no, opt out or point you to someone else ([lesson 3](#/l/93c1333a66)).

## Related

* [Handle wrong person, out of office and unsubscribes](#/l/93c1333a66) (before this)
* [Build your offer](https://www.skool.com/legion/classroom/9061eeff): the offer your call to action has to match

Next: [Give every booked call a home](#/l/1b0bfc9b1e)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Turn the asset into a booked walkthrough

Lesson id cd4201c769. Source: https://www.skool.com/legion/classroom/60ddfad2?md=6923aa6d9ab046f5a41ff7cbaeda75e2

Outcome: you'll have turned a yes to the asset into one link that gives them the thing first and then offers a short walkthrough call, without treating their yes to a sample like it was a yes to a call

**When you're done:** you'll have turned a yes to the asset into one link that gives them the thing first and then offers a short walkthrough call, without treating their yes to a sample like it was a yes to a call

**Do this now:** open the [live example](https://joinlegion.github.io/landing-page-example/) and click `#exit`, `#side` and `?teardown=1` once each so you can see how the page behaves. Then fork or clone the [public repo](https://github.com/JoinLegion/landing-page-example) and swap the fictional Rivet Bench / Northline numbers for your own brand and proof you can actually stand behind

## Why this page exists

In [Answer a positive reply in five minutes](#/l/b9711431d6) I said if they said yes to receiving something, send it first, then build a funnel around it with a VSL and an exit pop-up and frame the call as a walkthrough of that thing. A yes to a sample is not a yes to a call

This lesson is that funnel, built out as a page you can click through and copy

A positive reply is warm attention, it's not a booked meeting yet, so if your first reply just dumps a calendar link a lot of that warmth dies. And if you send the asset as a PDF with no page around it, they grab the file and leave

Here's the page's job:

1. Give them what they asked for, ungated
2. Put a little trust on the page so the walkthrough feels backed
3. Offer a short call as help with the thing they already have
4. Catch the people who bounce without booking

One link only, everything you made for them lives on that one page

## Open the example

Live page: [joinlegion.github.io/landing-page-example](http://joinlegion.github.io/landing-page-example)

Code: [github.com/JoinLegion/landing-page-example](http://github.com/JoinLegion/landing-page-example)

This is an unofficial teaching mockup. The sender brand is Rivet Bench (fictional) and the prospect is Jordan at Northline Manufacturing, who said yes to an ops benchmark

**Every number, review, and case-study outcome on the page is illustrative.** Do not ship those figures on a live client page

A few URL helpers that make clicking around way easier:

* `?teardown=1` turns on the why-notes behind each section (same as the "Show the teardown" toggle)
* `#exit` opens the exit-intent popup so you can preview it without leaving
* `#side` forces a right-side outcome / review slide-in
* `?first=Sam&company=Halden%20Fabrication` (and the other tokens in `prospect.json`) personalizes the page

You can also just open `index.html` locally if you want, there's no build step

## Walk the page top to bottom

**Disclaimer banner.** Makes it clear this is a teaching mockup and not a real client page

**Top offer banner.** Offers a walkthrough of a lookalike case-study outcome for their company, basically "see how a shop like {lookalike} {outcome}. Walkthrough for {company}." The same offer shows up again in the exit popup

**Hero + name on the page.** Their first name and company sit up top so the page feels like it was made for them, which is the whole point of sending one personalized link

**Short VSL stub.** A 2-minute placeholder before the asset. On a live page you'd replace it with a real embed that covers why the benchmark matters, what the 3 steps are and what you'll cover on the walkthrough

**Upper proof strip.** A little social proof near the top with every chip labeled illustrative, because you want the walkthrough offer to feel backed before they scroll down to the asset

**Ungated asset.** The ops benchmark table with no email form in front of it. They already said yes to the sample so don't ask for their email again

**Walkthrough CTA under the asset.** "Want a walkthrough… grab 15 min." It's framed as help with the thing they already have and not a new pitch. The calendar embed is a stub in the demo, so drop yours in when you ship

**Mid-page case studies + reviews.** More illustrative proof after the gift, so the proof is backing the walkthrough instead of the download

**Outcomes + FAQ.** Three results they can feel, plus objections written the way people actually reply ("is this a sales call", "we tried a consultant", timing, cost, "can my ops lead just run the sheet"). Mine your own reply tags for the live copy

**Heavy bottom proof.** More case-study outcomes and reviews before the last ask, and same rule here, every chip stays labeled until you have permissioned proof

**Closer CTA.** The last walkthrough ask, still personalized to their company

**Right-side slide-ins.** These rotate case-study outcomes and reviews and they're dismissible. On desktop they dock on the right and on mobile it's a compact bottom-right chip. Preview with `#side`

**Exit-intent popup.** Same walkthrough offer as the top banner with a booking stub. Desktop triggers on mouse-leave and mobile uses back or a fast scroll-up, and it only shows once per prospect. Preview with `#exit`

**Thanks page (**`thanks.html`**).** After they book, send them somewhere useful like a prep video and case studies to steal. The demo has a stub version

## What has to be true for this to book

These are the same four checks I'd run on any booking page:

1. **Offer / message match.** The page continues the email they already said yes to, same asset and same promise, no bait and switch
2. **Credible proof.** Something on the page that isn't just you talking. If you don't have case studies yet, use the lighter patterns in [Social proof without case studies](#/l/244094634a) and keep teaching examples labeled
3. **Clear CTA, low friction.** One walkthrough ask, no second email gate, and the calendar sits one click under the asset
4. **Calendar handoff.** The booking lands somewhere you'll actually see it, and the next lesson covers exactly that: [Give every booked call a home](#/l/1b0bfc9b1e)

## Adapt it to your offer

1. Fork or clone [JoinLegion/landing-page-example](https://github.com/JoinLegion/landing-page-example)
2. Replace Rivet Bench with your brand
3. Swap the fictional lookalike, outcome and asset for ones you can stand behind
4. Keep every teaching example labeled until you have real permissioned proof, and never paste the demo's "11 days to 3" style numbers onto a live page as if they were audited
5. Drop your real calendar embed in where the stub sits
6. Personalize from your CRM or outbound tool with the query params in `prospect.json`
7. Optional: paste a PostHog snippet where `index.html` comments it, so you know who clicked, scrolled, saw the exit popup and hit book

Host it cheap on Cloudflare Pages, a Worker, GitHub Pages like the demo, or Hetzner, pin it to a subdomain and put that one link in your first reply

## Measure, then change one thing

You can only improve what you can see, so at minimum track:

* pageview (with prospect id or email hash on the URL)
* scroll depth
* VSL play
* exit popup shown
* booking click

Then run one-variable tests. A few options I'd start with are banner copy vs the under-asset CTA, the exit popup on vs off, or a proof strip near the top vs a heavier stack at the bottom

Just don't change five things in one week and then try to guess which one moved your book rate

## Related

* [Answer a positive reply in five minutes](#/l/b9711431d6) (before this): send what they asked for first, Slack ping, small ask
* [Give every booked call a home](#/l/1b0bfc9b1e) (next): where the booking lands after they click
* [Social proof without case studies](#/l/244094634a): proof patterns for when you don't have a case study yet
* Live example: [landing-page-example](https://joinlegion.github.io/landing-page-example/)
* Repo: [JoinLegion/landing-page-example](https://github.com/JoinLegion/landing-page-example)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion) and name this lesson, link it and paste the part you're stuck on so the answer helps everyone

## Group: Booked call to signed client


### Give every booked call a home

Lesson id 1b0bfc9b1e. Source: https://www.skool.com/legion/classroom/60ddfad2?md=08384133eb4a46b0830ea950ba491667

Outcome: your CRM has the stages from booked call to onboarding, and your first booked call is in it with the context you'll need.

**When you're done:** your CRM has the stages from booked call to onboarding, and your first booked call is in it with the context you'll need.

**Do this now:** set up the stages below in your CRM and add your first booked call as a record.

**A booked call needs a home.** One click puts your own Twenty CRM, from your toolkit, on Railway, so every deal and note lives somewhere you own. It is the only one-click deploy in the toolkit today. Already on another CRM or a sheet? Use it. The stages are what matter.

## The stages

Make one record per person, not one per email. Use these stages in order:

1. **Booked.** A real calendar event exists. A link click or a "sounds good" is not booked.
2. **Held.** The call happened.
3. **No-show.** They didn't join. Send one short, kind reschedule note. No reply, move them to a limited follow-up and then close it.
4. **Proposal sent.** Only for bigger deals. Smaller ones go straight to paid on the call ([lesson 7](#/l/65085ef4a5)).
5. **Signed, unpaid.** An agreement signed but the money not in.
6. **Paid.** Payment confirmed in your provider.
7. **Onboarding.** Kickoff is sent.
8. **Closed.** Lost, no fit or done.

A reschedule keeps the same record with a new date. It is not a second booking.

## Log everything in your own Supabase

**You might set up a CRM for every client.** That's fine. They can have 20 CRMs. But keep your own log too: every meeting request, every booking, reschedule and no-show, everything, in one Supabase database you own. Client CRMs come and go. Your log stays, and it's how you see across every campaign which offers book calls.

1. **Get a database.** Use the self-hosted [Supabase on Railway](https://github.com/JoinLegion/supabase-railway) from your toolkit, or a free Supabase project. It's the same database you use to [save everything](#/l/c624d55548).
2. **Point FastReply at it.** FastReply keeps replies, deals and bookings in a database on your own machine. To keep them in Supabase instead, set its database address to your Supabase connection string (Project Settings, Database, Session pooler, with `?sslmode=require` on the end). New entries go to Supabase from then on; old ones stay where they were. The FastReply install guide has the step.
3. **One row per event.** Person, client, campaign, the reply bucket it came from, what happened (requested, booked, rescheduled, no-show, held) and the date.

**Do this now:** log your first booked call in Supabase as well as in the CRM.

## What goes on each record

* The person, the campaign and the reply bucket they came from ([lesson 2](#/l/f32f8f1f6d)).
* The situation in one line and the angle that landed. That is the whole context you carry into the call.
* The calendar event date and who owns the next step.

Never store card numbers or passwords.

## Replies are not meetings

A dashboard can show 57 positive replies while the booked-call field sits empty. In the booking review a LeadGrow team did on an ecommerce campaign, the count that mattered was missing: calendar events. Count a booked call only from a real event, one person once. Your booking rate is the unique positive people who booked, divided by the unique positive people.

## Share the win

When a call books, post it in General, and post it again in the category that matches what you want feedback on, for example Offers and Copy. Say what you sent, who it went to in general terms, and the one thing you want a second opinion on. Leave out names, company identifiers and amounts.

## Related

* [Answer a positive reply in five minutes](#/l/b9711431d6) (before this)

Next: [Run the discovery call](#/l/faa8c0051a)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Run the discovery call

Lesson id faa8c0051a. Source: https://www.skool.com/legion/classroom/60ddfad2?md=a5e0195808b84bbc9e92ae87fc9040cf

Outcome: your client has a one-page discovery call guide from you, and they've agreed to record every discovery call and send you the recording.

**When you're done:** your client has a one-page discovery call guide from you, and they've agreed to record every discovery call and send you the recording.

**Do this now:** send your client the guide below, and ask them to record their discovery calls and send each recording to you.

## Who runs the call

**Most of the time it's not you.** You book the meeting, and your client runs the discovery call. So you don't need a sales course, you need a short guide your client can use and a way to hear how the calls go.

**If you sell your own service,** you run your own calls. The same guide works for you.

## The rule that matters most: get the recordings

**Get your clients to record their discovery calls** and send them to you. Every one.

**A recording tells you what the booked calls are really like.** Did the person match the list? Did the angle from the email come up? What did they push back on? Without it, you only hear "the leads were bad" or "great call". With it, you can fix the list and the copy.

1. Ask for it at kickoff. Make it part of how you work together, not a favor.
2. Use any recorder that gives a transcript. The client tells the buyer the call is recorded, and follows their local rules.
3. Read the transcript within a day. Write one line: what the buyer said about the problem, in their words.
4. Feed it into the next campaign ([lesson 8](#/l/1e8bde2499)).

**Do this now:** add "record discovery calls and send them to us" to your client kickoff.

## The guide to give your client

Copy this and send it.

Copy

```
Before the call (5 minutes)
- Read the booking note: their situation in one line and the email angle that landed.
- Find one line in their own words to open with (their reply, or a post they wrote).
- Don't name a price before you've found a real problem.

On the call: six questions, one follow-up each
1. What fails today?               Follow-up: How long has that been going on?
2. How do you handle it now?       Follow-up: What have you tried before?
3. What does it cost you?          Follow-up: Hours, deals or money, in their words.
4. What would a useful first project be?  Follow-up: If we did one thing in month one, what is it?
5. Who else decides?               Ask this in the first five minutes.
6. What would stop you in the next 60 days?

Before you hang up
- Say it back in two sentences and let them correct you.
- Decide: fit, no fit, or another call (with the person who decides).
- Book one next step with a date.

Record the call and send the recording to {your name}.
```

## What to look for in a recording

**When a recording comes in,** check five things about what the campaign set up:

* **Opening:** did the call start with a question, not a pitch?
* **The problem:** did the buyer say what fails today, in their words?
* **The angle:** did the reason they replied come up, and was it real?
* **Who decides:** was it asked, and was the decider on the call?
* **Talk time:** did the buyer talk more than your client?

**If the same gap shows up in three recordings,** tell your client once, with one example.

## Keep recordings private

**A recording is the buyer's words,** not yours to share. Keep it on your own machine or your client's drive. Before any part of it goes into an AI tool you don't run yourself, or into the community, remove the person's name, the company, the domain and any number that would tell someone who it is. If you can't remove enough, keep it out.

## Post it

Share what you learned, not the call, in the Legion community.

Copy

```
Campaign angle, in one line: <...>
What buyers said about the problem (no names): <...>
What I'm changing in the next campaign: <...>
```

## Related

* [Give every booked call a home](#/l/1b0bfc9b1e) (before this)
* [Answer a positive reply in five minutes](#/l/b9711431d6)
* [Build your offer](https://www.skool.com/legion/classroom/9061eeff): what you check fit against

Next: [From the call to a signed client](#/l/65085ef4a5)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### From the call to a signed client

Lesson id 65085ef4a5. Source: https://www.skool.com/legion/classroom/60ddfad2?md=93fac2fdf0b84e8c89e6d317a92f0c6f

Outcome: every call has a short VSL sent ahead of it, you ask for payment on the call by default, you never email a proposal, you can run onboarding live, and you know what counts as signed and what counts as …

**When you're done:** every call has a short VSL sent ahead of it, you ask for payment on the call by default, you never email a proposal, you can run onboarding live, and you know what counts as signed and what counts as paid.

**Do this now:** set up a payment link you can send while you're still on the call, and write the one line you'll use to ask for it.

## Before every call: a short VSL

Send a short VSL (a video sales letter, a few minutes of you on screen) before every call. The prospect forwards it to their partners, so whoever else has a say shows up to the call already briefed. Send it with the calendar confirmation.

* **What's in it:** the problem you found in their market, the offer in one line, how it works, and what happens on the call.
* **Two-call close:** most deals take two calls. Before call two, send a second short VSL that handles the common objections, so the second call starts past them. Only an offer where the math does the selling closes on one call.
* **Where the objections come from:** the ones you hear on calls and in replies. List the top five and answer each one in the second VSL.

**Do this now:** record the first VSL for your current offer. Keep it short enough that a partner who wasn't on the email watches it to the end.

## One-call close for local verticals

With local offers like commercial cleaning, landscaping or roofing, you should be able to do one-call closes. If second calls and closing calls are your bottleneck, this is the kit:

1. **An instant quote generator.** It scrapes the local data around their area, creates an instant quote, and makes projections from your campaign data for the other clients you run in the same vertical. Build it per market.
2. **A two-minute VSL before every call,** so they enter the call knowing everything, including all your social proof.
3. **A one-pager** that gets them up to speed on the questions normally asked on the first call. Pull those questions from your call recordings.

Repeat the kit for each vertical as you scale into it.

## Send the first half of discovery before the call

This works for any offer, not only local ones. If your first call walks them through what you're seeing in their market, why you reached out, the signals you'd track and example companies showing those signals, put that in a PDF and email it before the call. It's discovery material, not a proposal; the proposal still only happens live. Your agent can draft it. At the bottom, add a three-question form: "If you answer the three questions on this form, I'll be able to [outcome] on the call." Answers tell you they read it, which shows you whether the PDF is working, and you get the details you need to crush the call. I once prepped a 22-page document for a call with a VP at a large data center company. She went through it, and she closed within 10 minutes on the call.

**Do this now:** write down the questions you hear on every first call, and answer them on one page.

## Get paid on the call

**Do your best to get payment on the call.** Especially when it's a small amount, so you can just get started. Every day between "yes" and "paid" is a day the deal can cool off. The trade-off is a little awkwardness asking for money while you're still talking. I'll take that over a week of chasing an invoice.

1. **Have the link ready before the call.** A payment link or invoice from your own payment provider, for your standard first package.
2. **Ask once the fit is clear.** "Sounds like a fit. I can send the link now and we get started today. Does that work?"
3. **Send it while you're still talking.** Stay on while they pay. Check your provider shows the payment before you call it paid.
4. **If they have time, onboard right there.** Go through the kickoff questions below live on the same call. You leave the call with a paid client and everything you need to start.

**A bigger deal,** or a buyer who needs sign-off from someone else, gets a proposal instead, presented live on a call. Never send a proposal in an email. That path is below.

![Four handoffs from scope to payment, with signed-unpaid kept as its own stage until the receipt is checked](img/e1c48de5/686f81fac58a44608ec9f4d4939d1fe4.webp)

Four handoffs from scope to payment, with signed-unpaid kept as its own stage until the receipt is checked

## When you need a proposal

For a bigger deal there are four handoffs: scope, proposal, signature, payment. Each gets a checkbox in your CRM record.

**Never email a proposal.** A proposal sent by email gets forwarded without you, read without context, and answered with silence. You are not sharing a proposal ever again without being live on a call. If they say "send me a proposal" or "I'll talk to my team", book the call where you walk them and their team through it, and send the VSL ahead of it.

### Scope

Turn the problem from [discovery](#/l/faa8c0051a) into a deliverable you can observe. Write what you'll deliver, what's excluded, what you need from them, who is responsible for what, the timeline and how you'll both agree it's done. **Do this now:** walk the buyer through the scope on the call and ask them to confirm it addresses their priority.

### Proposal

Build it from the confirmed scope. Use the single outcome from your [one-sentence offer](#/l/72b0f4e2c3), tied to their situation. Include:

* the scope version, deliverables and exclusions
* acceptance, timeline and responsibilities
* the price and the **payment step**: how and when they pay, and what starts when they do
* the next approval step

**Share the risk.** Sharing the risk and free introductory offers are allowed, and often the best proposal. You might tie part of your fee to results, or do a small first piece free so they see the work before they pay. It shows you believe your own offer. Offer only what you can honestly deliver and can afford to give away, and write it into the scope like any other term.

Read the facts and terms yourself before the call. Present it live, screen shared, with everyone who signs off on the call. If they ask for changes, update the scope and the proposal together and walk them through the new version on a call. Never add something in chat that isn't written down.

### Register your company first

Get your company registered before you sign the first client, not before you send. Before that first signature you want a clean site, your real name and LinkedIn, a proper way to take payment and a simple contract.

### Signature

Use your usual agreement process, reviewed for your business where you need to. Both sides approve the same final version. A verbal yes is not an executed agreement. AI can draft a checklist for you. It can't approve terms or sign for you. Mark Signature done in your record only when both sides have signed the same version.

### Payment

Invoice through your own payment provider. Check the provider's receipt before you mark anything paid, and never from an email saying it was sent. Record the reference and date, never card details. **Signed, unpaid is its own stage in your CRM.** It isn't a win. If payment is late or fails, message the buyer with the next step and hold any work that depends on it.

## Onboarding

**If they have time, do it live** on the call where they paid. These are the questions I ask on every onboarding call before I write a single cold email:

1. Who is actually the target decision maker?
2. Which deals are the easiest for you?
3. What's the hardest part of the sale?
4. What offers or promises can you stand behind?
5. Which three buyer types do you want most?
6. What do you know as an industry expert that nobody else would? One line like that is worth more than anything I could write myself.

**Then I turn the answers into about 8 offers** for them to approve, test them side by side, and look for a winner in the first week.

**If there's no time on the call,** send a kickoff note instead: what you need from them, how they grant access, the first milestone and the review date. Use least-privilege invitations and never ask for passwords. Carry the approved scope into your delivery brief so anyone on the team sees what was sold. Put the check-ins for the first two weeks in your calendar.

## A proposal template

Copy this. Fill every line from the confirmed scope, not from memory of the call. You present it live; it is never the body of an email.

Copy

```
Proposal v1 - {buyer} - {date}
Problem (their words, from discovery):
Outcome: {the single outcome from my one-sentence offer, tied to their situation}
Scope v1: deliverables:
Excluded:
Needed from you: {inputs, access, who}
Responsibilities: me / you
Timeline and review date:
Acceptance: {how we both agree it is done}
Price:
Payment step: {how and when you pay, and what starts when you do}
Next approval step: {who signs, by when}
```

## Weak vs good

**WEAK** (the handoff drops):

Sounds great, I'll email the proposal tonight so you can look it over with your team. Payment whenever suits. We can start Monday.

**GOOD** (every handoff has a checkbox):

(Live, screen shared, with their partner on the call.) This is proposal v1. It covers {deliverable}, excludes {exclusion}, and needs {input} from you by {date}. Payment is {how and when}, and work starts once it clears. Does this look right to both of you? Then sign v1 now and I'll send the invoice while we're on.

Caption: the weak one emails the proposal, starts work on a verbal yes and leaves payment open. The good one is presented live to everyone who signs off and names what's covered, what starts when, and which version is signed.

## What we really do after a signature

This is how we work after payment. Copy it into your own onboarding.

1. **Kickoff brief.** After payment I send the next-steps note, or ask it live on the call, and collect an intake: the buyer's words, the ideal account, exclusions, proof they approve, claims that need evidence, who handles interested replies, and who owns access. Anything unanswered stays visible as BLOCKED or UNASSIGNED. A missing item blocks only the work that needs it.
2. **Kickoff gate.** I confirm scope, client contacts, billing, the access request and the date of the working session. If a gate fails, it gets an owner and a date, and I do not launch.
3. **Weekly client update.** The draft is built from sourced funnel counts and flags a missing meeting disposition. I write the interpretation, the next test and the decision myself.

Track each client through the stages from [lesson 5](#/l/1b0bfc9b1e). In the toolkit inbox, FastReply, the pipeline and activities sit beside the replies. The one-click CRM kit today is Twenty CRM, in module 9.

## Check your proposal with an agent

Remove person and company names first, then paste only the buyer's permitted problem phrasing and your own scope checklist. Keep price, payment terms and other buyer-specific terms out unless the buyer agreed to share them with the agent. If they did not agree, check those fields yourself before you present it.

Copy

```
Check this proposal against the confirmed scope. Use only the text I paste.
Scope notes: {paste permitted buyer phrasing and my scope checklist, no names}
Proposal: {paste only the proposed problem, scope and outcome phrasing; buyer-specific terms only with permission}
List: (1) any promise not in the scope, (2) any missing field from: problem,
outcome, deliverables, exclusions, inputs, responsibilities, timeline,
acceptance, and, only if shared with permission, price, payment step and next approval step,
(3) any outcome I
guarantee that I don't control. Skin-in-the-game terms and free introductory offers I
wrote on purpose are fine, so list them separately. Do not rewrite it. Do not sign or approve.
Mark any field I withheld for privacy as NOT PROVIDED so I can check it myself.
Use no em dashes.
```

## Post it

Share how you ask for payment, not the buyer or the price, in the Legion community.

Copy

```
The problem it solves, in one line: <...>
My line to ask for payment on the call: <...>
What I excluded: <...>
Where I'd like feedback: <...>
```

## Related

* [Run the discovery call](#/l/faa8c0051a) (before this)
* [Give every booked call a home](#/l/1b0bfc9b1e): the stages this lesson moves each record through

Next: [Feed the next campaign](#/l/1e8bde2499)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Feed the next campaign

Lesson id 1e8bde2499. Source: https://www.skool.com/legion/classroom/60ddfad2?md=e4cb435259c5482483c88fb1cb417d94

Outcome: you've run the prompt over your last campaign and written the variants the next one tests.

**When you're done:** you've run the prompt over your last campaign and written the variants the next one tests.

**Do this now:** strip person and company names, email addresses and phone numbers from your last campaign's replies before giving local copies to your agent. Do the same for client call notes or transcripts, and use them only with the client's permission. Run the prompt below on your own machine, then write down the hypotheses it gives you and pick what to test yourself. Never post the replies or transcripts.

## Think of it like this

A farmer saves seed from the best plants. Your replies are the harvest. The campaign that earned them tells you what to plant next.

## The loop

1. **Separate responses.** Interested replies, objections and people who never answered. Keep each redacted reply next to the message it got using a local row ID, not a name. Leave auto-replies out of the evidence.
2. **Research the interested companies.** Read their public sites yourself and give the agent only the patterns and public sources it needs. Compare any pattern with the rest of the list before you call it a segment. A pattern among booked calls is a hypothesis, not proof of a sale.
3. **Name the buying situations.** A founder selling alone and a manager keeping a sales team busy have different problems.
4. **Handle recurring objections early.** Count them. Answer in the next sequence only if you can deliver.
5. **Write the next experiment.** Write many variants, not one. Build them around the message that earned interest on similar accounts, and shift the copy hard on a rerun, because a message wears out faster than a market does.

## Check in order before you blame the copy

If results were thin, walk this order and stop at the first fail: delivery, then list, then offer and proof, then copy. A bounce rate of 6.25% stops everything at delivery, whatever the replies say ([Monitor reply rates](#/l/a4061dd805)). A rising wrong-person bucket points at the list. In one LeadGrow test, a new angle on a weak list did not rescue it. You make that call, not an AI. An agent can list hypotheses and the checks that would settle each, and you decide the cause. Use [Build your offer](https://www.skool.com/legion/classroom/9061eeff) if the fix is the offer.

## The prompt

Copy

```
Help design my next campaign experiment. Use only the redacted local replies,
campaign messages and permitted client call notes or transcripts I give you.
Do not fetch raw conversation bodies from my sequencer or CRM. Ask for missing
aggregate campaign metrics or public research sources. Keep these records on
my machine with this agent; never post them.
Gather my offer and what call owners learned that transcripts missed.
Separate interested replies, objection replies, and unanswered outreach.
Use the public company research I provide, checking current sites and, where
useful, historical Wayback pages. Verify current facts. Compare observed patterns
with the rest of the audience before proposing a new segment.
Find relevant industry change and direct buyer pain language from public
forums or reviews. Keep source links and context. Propose one specific
message per segment based on a capability we actually have.
Identify recurring objections we can honestly answer earlier. Suggest a
new angle only for eligible remaining leads. Exclude unsubscribed,
suppressed, and bounced contacts.
Give hypotheses, not verdicts: do not diagnose the cause for me. Show evidence, assumptions, a success check, and what would change the plan.
Ask my approval before editing campaigns, importing contacts, or sending.
```

Write the result as one line per variant: who, what message, why it should matter, what would prove it wrong, the send window and who approves launch. Keep only redacted replies attached to the local experiment so the next cycle starts from evidence.

## What's next

Replies don't have to be run by hand forever. Once [Claude Code is set up](#/l/14e416107b), an agent can do the safe parts. [Advanced](https://www.skool.com/legion/classroom/dc433b6d) maximises the data behind your next list.

## Related

* [From the call to a signed client](#/l/65085ef4a5) (before this)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and describe the problem without pasting replies or transcripts.