# Felix's Chief Design Engineer Guide

Source: https://x.com/felixleezd/status/2126009136550949009 (Felix Lee, @felixleezd). Posted 26 Nov 2026 at 17:44 UTC (10:44 PM Asia/Karachi). As fetched on 27 Nov 2026, about 332 likes, 30 replies, 25 reposts, 885 bookmarks, and 33,321 views.
Full guide (X article): https://x.com/i/article/2125700440226738176
Article title: How to turn your Grok Bot into a world-class designer
Saved: 27 Nov 2026 for Najee. Owner: Vera · Design.
Use case: When you want to set up a Grok Bot as a chief design engineer that finds the sharpest drop-off in your product data, writes the ticket, designs three options, and waits for your approval before anything ships.
Images and video: `/home/box/design-library/2026-11-27-felixleezd-images/` (copy at `/home/box/resource-library/vera-design/2026-11-27-felixleezd-images/`)

Felix Lee is founder and CEO of ADPList, a mentorship platform. The product numbers in this guide are from that product. Author site: https://felixlee.dev

Parent post text, kept as posted:

> I don't use Figma anymore.
>
> Grok bot is our chief design engineer. Here's a short guide to how my chief design engineer works. Ask @bot to read this post and set up yours!
>
> Full guide: https://x.com/i/article/2125700440226738176

Cover image: `00-cover.jpg` (1792×717).

He also published a reusable Grok Bot template, "Chief Design Engineer by Felix", at https://x.ai/bot/1SnvqJd1RMwYsWdwh8kYI. The template page describes it as a weekly product design partner for founders: it finds the sharpest Amplitude drop-off, files a first-principles Linear ticket with three annotated Paper designs, recommends one, never hands it to engineering until you approve, and checks the result 14 days after it ships.

## Key takeaways

- Felix says he no longer uses Figma. Grok Bot is his chief design engineer (he also calls it Chief Design Officer in the article). It finds the problem, writes it up, and designs options. He still approves every design before anything ships or goes to another bot.
- He reports shipping 100 design experiments with it. A process that used to take two weeks from problem statement to design is now waiting for him every morning. After one update the bot found and shipped, he says platform engagement grew 22% and traffic grew 10%. Those figures are his claims about ADPList; they are not independently checked here.
- Design work is a five-part loop: notice a problem, frame it, explore options, decide, and check whether it worked. Only deciding needs him (taste, and someone who answers for the result). The other four are diligence a bot can do every week.
- He uses Jeff Bezos's two-way door / one-way door split. Designing three options is a two-way door, so the bot does that without asking. Handing a design to engineering is closer to one-way, so it is a hard gate: nothing reaches engineering or another bot until he approves in chat.
- The example problem: of everyone who viewed a mentor profile in 30 days, 94.6% left without opening the booking sheet. Of those who did open it, about 70% finished. So the booking flow was fine; the entry was broken. That turned "redesign booking" (weeks) into "fix the entry" (days).
- The written loop is included in full below, with tool names left as placeholders: check 14-day readouts first, question the requirement, pull one sharpest cliff from analytics, write one ticket (problem, evidence, delete/keep/simplify), design three options in the design tool with exactly one marked RECOMMENDED, then wait for a yes. If there is no real cliff and no readout is due, stay quiet.
- What he still does: taste, and telling the bot when a design is meh. Each correction becomes a standing rule so the same mistake does not come back.
- Already on Grok Bot: add the template, then connect your own analytics, tracker and design tool. His stack in the article is Amplitude, Linear and Paper. He also links a $30/month referral (2 weeks free): https://grok.com/refer/bot?code=AVSQDE294XXV. That is his referral; Najee is already on Grok Bot.

## Full article text

Kept as posted, including Felix's wording and typos. Media is noted where it appears. Embedded posts are summarized after the text they sit next to.

I don't use Figma anymore.

Grok Bot is our chief design engineer - it fully runs our design + engineering to production. This is the full guide to what it does and how it thinks:

Embedded post, lauren (@poteto), 18 Nov 2026, 21:00 UTC (19 Nov 2026, 2:00 AM Asia/Karachi): https://x.com/poteto/status/2123159537016533493

> I think a lot of people aren't using Grok Bot to its full potential, because knowing how to automate things is actually quite a difficult skill to learn. I wrote this post to break down how I approach automating anything with Grok Bot! https://x.com/i/article/2122921713864171520

The linked article title is "Automate Anything with Grok Bot". The full article was not saved with this resource.

Story time,

In February, I wrote the Claude Code guide for designers. 1.2M views - so wild! That guide was about building the thing yourself.

(Link in the article: "Claude Code guide for designers" → https://x.com/felixleezd/status/2018728056249254377, X article titled "Claude Code Guide for Designers", posted 3 Feb 2026. The full February guide was not saved with this resource.)

... In reality, the number of people who started after that was even lower. That bracket talks a lot about humans taking action. So if you do, you are already in the top 0.01%.

This one is about something I did not expect to write: not doing it yourself. Don't hire any designers (yet). I set up one bot on @bot, gave it a title, and handed it the design work that used to take 2x designers (+ weeks): finding the problem, writing it up, and designing the options.

Last week, our Bot (Chief Design Officer) dug through our data, found two design flaws, and shipped an update. Since shipping, our platform engagement grew 22%, and traffic grew 10%.

I've now shipped 100 design experiments with it. What took two weeks from problem statement to design is waiting for me EVERY morning.

Same person, different tool (again).

This is not a setup guide. There is almost nothing to set up, and you don't need to code. It is a guide to what you can hand over, and to how the bot reasons while it does the work. If you only take one thing from it: the design is the easy part to automate. The thinking before the design is realm where good designers is suppose to provide.

I even made this into a Bot Template below.

### What is Grok Bot?

Grok Bot is an AI teammate with its own computer. You don't open it, ask a question, and close it. You give it a job, connect the tools you already use, and it keeps doing that job on a schedule. It messages you when it needs a decision.

Unlike Claude Code, which writes code when you ask. Grok Bot is like a teammate using Claude Code/Cursor.

@poteto, who works on Grok Bot, describes automation as two things: a goal and a process. "The goal is what you want at the end." The process is how you get there.

Most people hand a bot the process and forget the goal.

Embedded post, John Bai (@johnbai), 11 Nov 2026, 21:18 UTC (12 Nov 2026, 2:18 AM Asia/Karachi): https://x.com/johnbai/status/2120627170393645081

> This has fundamentally changed how our team works.
>
> We’re moving from everyone having their own AI assistant to entire teams working with the same bots. Really excited to finally get this into people’s hands.
>
> Try it out and let us know what you think!

### A different way to think about design work

One idea first. It's the reason any of this works.

Design work is a loop with five parts: notice a problem, frame it, explore options, decide, and check whether it worked.

Only one of those five needs you. Deciding. It needs taste, and it needs someone who answers for the result.

The other four are diligence. Reading every funnel weekly. Writing the problem down with the real numbers. Designing three versions instead of one. Going back two weeks later to see what happened. I know how to do all of it. I just never did it every week; it takes way too much time.

A bot can do this weekly. That is the whole advantage of being a more consistent employee.

Jeff Bezos has a useful way to sort decisions: two-way doors and one-way doors. A two-way door you can walk back through. A one-way door you can't. Designing three options is a two-way door. If they're bad, you delete them. So the bot walks through those without asking me. Handing a design to engineering is much closer to one-way. People's time gets spent, and users see the result.

Everything below follows from that split. The bot does the diligence. I keep the one decision.

Embedded post, Felix Lee (@felixleezd), 27 Oct 2026, 18:56 UTC (11:56 PM Asia/Karachi): https://x.com/felixleezd/status/2115155579488583948

This earlier post is a shorter version of the same claim. In it he says the bot does not ship for him; he still approves every design, but it does basically everything else. Last week it dug through their data, found two design flaws, and shipped an update. Since shipping: platform engagement grew by +22%, traffic quickly grew by 10%. He lists the weekly work: turn drop-offs in analytics into one design for him to approve on @paper; study the best apps to see what's working; write up every idea in @linear with the problem and the fix; tell him when a design is good enough so he doesn't overpolish it; wait for his pick before anything ships. "It's not magic. some designs are meh and I tell it so. I just pick one."

Here is what that looks like in practice, using one real problem from our product.

### 1. The data-informed hypothesis

The loop starts in our analytics, not in a design file.

The bot reads our funnels and looks for the sharpest drop-off. I call it a cliff: the single step where the most people leave. It is told to bring back one problem, not a list. A list of ten problems is a report. One problem is a decision I can make.

This is what it found. Of everyone who viewed a mentor profile in 30 days, 94.6% left without ever opening the booking sheet.

Image: `01-funnel-cliff.png` (656×424). A funnel screenshot of that drop-off.

I have looked at that funnel many times. I knew it leaked. What I had never done is sit down, pull the exact numbers, and write them where the team could see them. The bot did, because that is its job and it has no other.

### 2. It questions the requirement before it designs anything (first principles thinking)

This is the part I'd want you to notice.

A weaker process would see that number and start redesigning the booking flow. The bot is told to do something else first: question the requirement. For the flow that is leaking, it names why each step exists, and it checks that the drop is real. Not a tracking gap. Not bot traffic. Not tiny volume.

Then it found the second number. Of the people who do open the booking sheet, about 70% finish.

So the booking flow is fine. The entry is broken. People aren't failing to book. They are never starting.

That one observation changes the whole project. It turns "redesign booking" (weeks) into "fix the entry" (days). Half of bad design work is a good solution to a problem that wasn't real, and no amount of craft in the design file fixes that. The order matters: question the requirement, then delete, then simplify. Design comes after all three.

### 3. Scoping the problem + PRD

Next, it writes a Linear ticket that anyone can understand: the problem in simple language, evidence, the requirement check, and then three lists. What to delete. What to keep. What to simplify.

Image: `02-linear-ticket.jpg` (1312×256). Screenshot of that ticket structure.

Delete comes first on purpose. The cheapest fix is usually removing something, and designers (me included) reach for adding. Making the bot argue for less before it argues for more is the most useful constraint I gave it.

### 4. Fully automating high-fidelity design (hello Paper, bye Figma)

Then it opens @Paper and designs. Not wireframes, and not a description of a design. Real screens, in our colors and our components, because it reads our existing files first and matches them.

This is the bot building all three options, sped up six times. Nobody is touching the canvas.

Video: `03-paper-design-options.mp4` (about 39.5 seconds, 1722×1080). Preview still: `03-paper-design-preview.jpg`.

Three options, A, B and C. Each opens with a "Deletes:" line naming what it removes. Each carries a short note explaining the reasoning. And exactly one is marked as recommended.

Image: `04-three-options-paper.jpg` (3000×972). Caption in the article: "full high fidelity prototype by Grok Bot on Paper".

That last rule matters more than it looks. A bot that hands you three equal options has done half the job and handed the hard half back. I want an opinion I can disagree with.

### 5. The human in the loop layer

The designs go back into the ticket, and the bot messages me once with its recommendation and the reason.

Image: `05-approval-in-chat.jpg` (1248×948). Caption in the article: "Grok Bot asks for permission and compare the designs and explains why."

Then it stops. Nothing reaches engineering, and nothing goes to any other bot, until I approve in chat. This is the one-way door from earlier, and it is written into the bot as a hard gate.

Image: `06-trusting-your-grok-bot.jpg` (1920×1080). Caption in the article: "trusting your Grok Bot".

When I say yes, it rewrites the ticket for the approved design only, records why the other two were rejected so nobody proposes them again next month, and hands the work to our engineering bot.

My whole contribution is usually one word. The word is the job.

### 6. It comes back to check its own work

Fourteen days after a design ships, the bot re-reads the same funnel over the same window and tells me in one line whether it worked.

This is the step every team means to do. It is also the easiest one to skip, because by then you are three projects further on. Without it you don't know whether you are improving the product or only changing it. A bot doesn't get bored of last month's project.

### The instruction behind all of it

There is no trick underneath this. It is one written brief, the kind designers already know how to write. This is the loop my bot runs, with our names taken out.

> Run the product design loop for [product].
>
> 0. Check readouts first. For any design that shipped 14 days ago, re-read the same funnel over the same window. Post before and after on the ticket. Tell me in one line whether it worked.
>
> 1. Question the requirement. For the flow that is leaking, name who owns each step and why the step exists. Confirm the drop is real: not a tracking gap, not bot traffic, not tiny volume.
>
> 2. Pull the sharpest cliff from [analytics tool], production data only. One problem. Note the metric, the segment and the time window.
>
> 3. Write one ticket in [tracker] with: the problem in plain language, an evidence table with exact counts and conversion, the requirement check from step 1, and what to delete, what to keep, what to simplify.
>
> 4. Design three options, A, B and C, in [design tool]. Each one opens with a "Deletes:" line naming what it removes. Each artboard carries a visible note explaining why. Exactly one is labeled RECOMMENDED, with the reason. Embed the chart and all three screenshots in the ticket.
>
> 5. Recommend exactly one. Send it to me in chat for approval, on that day only.
>
> HARD GATE: never assign engineering, and never hand off to another bot, until I approve that design in chat. After I say yes, rewrite the ticket for the approved design only and add "Readout due:" 14 days after it ships.
>
> If there is no real cliff and no readout is due, stay quiet.

The last line is my favorite. A bot that reports every day when nothing has changed teaches you to ignore it.

### What you influence

Taste. The bot matches our style because our style already exists. But don't just hide behind the refuge of taste and craft.

Some designs are meh, and I tell it so. Each correction becomes a standing rule it remembers, so the same mistake doesn't come back!

That's a much smaller job than the one before.

### Try it yourself

Two ways in.

Already on Grok Bot? Add my Chief Design Engineer template, then connect your own analytics, tracker and design tool: https://x.ai/bot/1SnvqJd1RMwYsWdwh8kYI

Image: `07-template-card.jpg` (1560×784). A card for the "Chief Design Engineer" template.

Not on Grok Bot yet? It's $30 a month, and my referral link gives you your first 2 weeks free: https://grok.com/refer/bot?code=AVSQDE294XXV

(It's a referral, so I get a free usage reset if you stay.)

Embedded post, Felix Lee (@felixleezd), 28 Oct 2026, 02:31 UTC (7:31 AM Asia/Karachi): https://x.com/felixleezd/status/2115270179311825383

> I shipped 100 design experiments with Chief Design Engineer, which has real impact on our workflow.
>
> It cuts a two weeks process to a 24 hour process by the next morning, from a problem statement to design.
>
> This is the full workflow demo:

That post includes a workflow demo video (not re-downloaded here; it is attached to the October 28 post, not to this article).

Final thought... In Feb, I wrote that I used to feel like half a builder. Then I learned to build, and found the next bottleneck. It was me. There were always more problems in the data than hours to look at them.

Now something looks every day. I just pick one.

It's time to hire your first bot as a designer.

Thank you for reading.

🔖 Bookmark this to come back again

🔄 If you find this helpful, repost it and tell me what title you gave your bot. Because more builders should have one.

## Media inventory

All files live in `/home/box/design-library/2026-11-27-felixleezd-images/`.

| File | What it is | Source |
| --- | --- | --- |
| `00-cover.jpg` | Article cover, 1792×717 | https://pbs.twimg.com/media/HYCT8IGasAAzsuE.jpg?name=orig |
| `01-funnel-cliff.png` | Funnel cliff (94.6% drop), 656×424 | https://pbs.twimg.com/media/HYAi3fSbYAAUDTN.png?name=orig |
| `02-linear-ticket.jpg` | Linear ticket structure, 1312×256 | https://pbs.twimg.com/media/HYB1ovIa0AAPywq.jpg?name=orig |
| `03-paper-design-options.mp4` | Bot designing three Paper options, ~39.5s, 1722×1080 | https://video.twimg.com/amplify_video/2125834578011262976/vid/avc1/1722x1080/c8TaW0IcudreomBC.mp4?tag=29 |
| `03-paper-design-preview.jpg` | Video preview still | https://pbs.twimg.com/amplify_video_thumb/2125834578011262976/img/c3748Wqp6zBQZlC0.jpg |
| `04-three-options-paper.jpg` | Three high-fidelity Paper options, 3000×972 | https://pbs.twimg.com/media/HYB1dfGaEAAbujS.jpg?name=orig |
| `05-approval-in-chat.jpg` | Bot asks for approval and compares designs, 1248×948 | https://pbs.twimg.com/media/HYB1sHIakAAs3xX.jpg?name=orig |
| `06-trusting-your-grok-bot.jpg` | "trusting your Grok Bot", 1920×1080 | https://pbs.twimg.com/media/HYAjCa2aIAAMevV.jpg?name=orig |
| `07-template-card.jpg` | Chief Design Engineer template card, 1560×784 | https://pbs.twimg.com/media/HYAjD9ba8AAZY6U.jpg?name=orig |

## How Vera would use it

Apply this only when Najee asks for it by the name **Felix's Chief Design Engineer Guide**.

The useful part is the weekly loop and the hard gate, not a new visual style. If Najee wants a design bot that behaves this way: one problem (the sharpest cliff), question the requirement before designing, write a ticket that starts with what to delete, design three options with exactly one recommended, wait for his yes, then check the same metric 14 days later. Stay quiet when there is no real cliff and no readout due.

The template at https://x.ai/bot/1SnvqJd1RMwYsWdwh8kYI is Felix's starting point. His tools are Amplitude, Linear and Paper. Swap in whatever analytics, tracker and design tool Najee actually uses. Keep the approval gate: never hand a design to engineering or another bot until he says yes in chat.
