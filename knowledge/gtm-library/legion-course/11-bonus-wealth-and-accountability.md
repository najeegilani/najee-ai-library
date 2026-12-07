# Section 11: Bonus Wealth and Accountability


### Look at your money every day

Lesson id 67bb49daa3. Source: https://www.skool.com/legion/classroom/03aa739b?md=1696977502e443ebbacba4080be25c1d

Outcome: with a read-only finance key, read your agent's morning money note, then log money_checked. With no finance key, review your accounts yourself, then log money_checked.

**When you're done:** with a read-only finance key, read your agent's morning money note, then log `money_checked`. With no finance key, review your accounts yourself, then log `money_checked`.

**Do this now:** make one read-only key for the system where most of your money lands. If clients pay you through Stripe, start there.

## Think of it like this

Your balance is a fuel gauge. Check it daily and you spot a leak early.

## Why every day

I track every expense daily. Seeing my profit helps me decide what to invest in.

My tracker, Wealth Command, reads bank alerts, values investments and flags expected income that hasn't landed.

Your agent can do the core of that check every morning: money in, money out, cash on hand and invoices that are past due.

![Your money, read every morning: finance systems, read-only keys, a private wealth project, and the five things the morning note shows](img/cf2a3000/daff3df63be84e24849bbf658708e0cb.webp)

Your money, read every morning: finance systems, read-only keys, a private wealth project, and the five things the morning note shows

## Step 1: make a wealth project

Keep one money folder separate from client work.

* `matrix.csv` and your notes on how you want the agent to behave
* `data/` for money notes and logs, listed in `.gitignore` so it never gets committed
* Your keys in environment variables, never in a project file

See the kit's `privacy-rules.md`.

## Step 2: connect read-only

Make a read-only key per system so the agent cannot move money.

![One read-only key per system: Stripe restricted key, Wise personal API token if it's offered read-only, Airwallex scoped API key, Ramp developer app with read scopes, and where to make each](img/cf2a3000/b27d01826d614cb18b26b8c490f46079.webp)

One read-only key per system: Stripe restricted key, Wise personal API token if it's offered read-only, Airwallex scoped API key, Ramp developer app with read scopes, and where to make each

Find the steps in the kit's `finance-connections.md`.

**The fork in the road:** does the vendor give you a read-only key? Yes: connect it. No: don't hand the agent a full-access key. Review that system yourself, on its site or from a CSV you export into `data/`. The agent doesn't read it. ([how to think in forks](#/l/e97cc7df69): module 5, Build your list)

No finance key at all? The morning check-in writes no note. It asks you to review your accounts yourself, and your confirmed review counts the same as a read note.

## Step 3: the first money check

With a read-only finance key, ask your agent for today's money note: money in and out, cash, past-due invoices and failed connections. Read the note, then log `money_checked`.

With no finance key, review your accounts yourself instead, then log `money_checked`.

Put past-due, unrecognised or stale items first. [Lesson 2](#/l/ea884295f9) schedules it.

## Post it

**Post it:** tell the [Legion community](https://www.skool.com/legion) what you connected. Never post amounts.

Copy

```
Lesson: Look at your money every day (<link>)
Systems I connected: <names>
One I couldn't connect read-only: <name, or none>
What the first check flagged: <one line, no numbers>
```

## Agent prompt

Paste this into Claude Code inside your wealth project, after you make your read-only keys.

Copy

```
Set up my daily money check, one step at a time. You can never move money.
Keys live in environment variables, never in a project file, and never in
this chat. Never print a key.
1. Check this wealth project is a money folder kept separate from client
   work, with matrix.csv and my notes on how you should behave, and a data/
   folder listed in .gitignore so it never gets committed. Show me what is
   missing before you add it. Follow the kit's privacy-rules.md.
2. For each system where my money lands, ask me whether the vendor gives a
   read-only key (steps in the kit's finance-connections.md). Yes: I connect
   it. No: do not take a full-access key. I review that system myself, on
   its site or from a CSV I export into data/, and you do not read it.
3. With a read-only finance key: give me today's money note. Money in and
   out, cash, past-due invoices and failed connections. Put past-due,
   unrecognised or stale items first. After I read it, log money_checked.
4. With no finance key: write no note. Ask me to review my accounts myself,
   and log money_checked only after I confirm I did.
5. Fill my Post it with the systems I connected, any I couldn't connect
   read-only, and what the first check flagged in one line with no numbers.
   Never put amounts in it.
Use no em dashes.
```

## Related

* [Get a morning check-in](#/l/ea884295f9) (next)
* [Start here](https://www.skool.com/legion/classroom/75c3bfee) (module 0): the bare-minimum tool stack your money pays for
* Legion perks: check member discounts before you pay for a tool

**Stuck?** Use the [Questions post](#/l/f8cddb70d1) (module 0, Start here). Name this lesson and never paste a key.

### Get a morning check-in that tells you what's falling behind

Lesson id ea884295f9. Source: https://www.skool.com/legion/classroom/03aa739b?md=e8e826dd3e954391af39619c404663d6

Outcome: your morning agent scores the matrix and shows what's falling behind and working.

**When you're done:** your morning agent scores the matrix and shows what's falling behind and working.

**Do this now:** download the kit and set realistic targets in `matrices/wealth-matrix.csv`.

## Think of it like this

A good trainer opens your log. Your wealth agent does the same with the matrix.

## Why it runs before anything else

Wealth work rarely feels urgent, so client work wins. Put contracts, portfolio work, case studies, videos and content in front of you each morning.

## The accountability matrix

Each matrix row has a target, completion rule and flag.

![The accountability matrix: eight wealth-producing activities, each with a target, what counts as done, a count for its scoring window, a status chip and what the agent flags](img/e977b703/2594efdae4e543058f363c4ffed49d47.webp)

The accountability matrix: eight wealth-producing activities, each with a target, what counts as done, a count for its scoring window, a status chip and what the agent flags

Download it: wealth-matrix.csv

**Count it only if you can link to it.** A live case study counts; work in progress doesn't.

Set your own targets. Keep the outbound floor: 1 interested person per 500 unique people contacted in seven completed days (our target is 1 per 300, and under 500 contacted you don't judge the number yet), counting each person once even if they receive follow-ups. Each morning, you type the count of distinct interested people from that same seven-day contacted set and run the kit against a send export with globally unique person IDs. The scheduled check-in cannot supply that count for you; without today's manual entry and the export, the outbound row says No data rather than using send counts.

**The fork:** rows score on track, behind, stalled or below the floor. Stalled comes first. ([how to think in forks](#/l/e97cc7df69): module 5, Build your list)

## What lands every morning

![A morning check-in: case study stalled, outbound below the floor, money check and proposals behind; contracts, investing, videos and posts doing well](img/e977b703/6f71c5ca4204425883890a638ee9c21f.webp)

A morning check-in: case study stalled, outbound below the floor, money check and proposals behind; contracts, investing, videos and posts doing well

Kit output on a made-up week with a current unique-person snapshot. With repeat sends, use the kit's ID-level export and type the distinct interested count before trusting the outbound flag. Start with the case study, then the list and offer.

## Set it up

1. Copy `skills/wealth-agent` from the kit into `~/.claude/skills/`.
2. Put your matrix in the wealth project from [lesson 1](#/l/67bb49daa3).
3. Log completed work with the agent or `log_event.py video_posted --prop url=<link>`. Until lesson 3 (Bonus, week 7), events go to `data/activity-log.csv`.
4. Schedule `morning-prompt.txt` locally with Claude desktop or the kit's cron line.
5. Read the money note and check-in before email. With no finance key, review your accounts yourself instead. Then log `money_checked` from your wealth project, or tell your agent you did. Do the top flag first.

The money row scores the seven completed days before today, from yesterday through the six days before it, because today's review happens after the morning run.

Follow the kit's `SETUP-CHECKLIST.md`.

## Post it

**Post it:** share your matrix in the [Legion community](https://www.skool.com/legion) for target feedback.

Copy

```
Lesson: Morning check-in (<link>)
My rows: <activity: target per window>
What counts as done on my hardest row: <one line>
What the agent flagged first: <one line>
```

## Agent prompt

Paste this into Claude Code inside your wealth project, after you download the kit.

Copy

```
Set up my morning check-in from the wealth kit, following its
SETUP-CHECKLIST.md, one step at a time.
1. Help me set realistic targets in matrices/wealth-matrix.csv. Each row has
   a target, a completion rule and a flag. Count an item only if I can link
   to it: a live case study counts, work in progress doesn't. Keep the
   outbound floor: 1 interested person per 500 unique people contacted in
   seven completed days (target 1 per 300). Under 500 contacted, don't judge
   it yet. Count each person once even if they receive follow-ups.
2. Copy skills/wealth-agent from the kit into ~/.claude/skills/ and put my
   matrix in my wealth project.
3. Log completed work with log_event.py video_posted --prop url=<link> or
   when I tell you. Until lesson 3, events go to data/activity-log.csv.
4. Help me schedule morning-prompt.txt locally with Claude desktop or the
   kit's cron line.
5. Each morning, I type the count of distinct interested people from that
   same seven-day contacted set, and you run the kit against a send export
   with globally unique person IDs. You cannot supply that count. Without
   today's entry and the export, the outbound row says No data, never a
   score from send counts. With repeat sends, use the kit's ID-level export,
   and I type the distinct interested count before we trust the outbound
   flag.
6. Score each row on track, behind, stalled or below the floor. Stalled
   comes first. The money row scores the seven completed days before today.
7. Before email, I read the money note and check-in. With no finance key, I
   review my accounts myself. Log money_checked only after that. Then tell
   me the top flag to do first: start with the case study, then the list
   and offer.
Use no em dashes.
```

## Related

* [Look at your money every day](#/l/67bb49daa3) (before this)
* Put every number in one place (Bonus, week 7)
* Job seekers can follow the Getting Hired track, with a worked portfolio example. The matrix idea is the same; set your own targets.
* [Research your market](https://www.skool.com/legion/classroom/be222f99)

**Stuck?** Use the [Questions post](#/l/f8cddb70d1) (module 0, Start here) and name this lesson.

### Put every number in one place

Lesson id a7b1035185. Source: https://www.skool.com/legion/classroom/03aa739b?md=71b9969edf224c9a9809dd3b545d96e7

Outcome: your activity, sequencer and money checks reach one PostHog project for the morning check-in.

**When you're done:** your activity, sequencer and money checks reach one PostHog project for the morning check-in.

**Do this now:** make a PostHog project and note its US or EU region.

## Think of it like this

Your car puts speed, fuel and temperature on one dashboard. PostHog does that for your activity.

## Why one place

The agent reads one project to see what's falling behind and working.

![Every number in one place: you, your sequencer and your money check write events to PostHog, and the morning check-in reads it to say what's falling behind and what's doing well](img/cf2a3000/a9bfecdd4c4845eab8cb48de44b7ccb5.webp)

Every number in one place: you, your sequencer and your money check write events to PostHog, and the morning check-in reads it to say what's falling behind and what's doing well

## The setup guide

**1. Two keys, two jobs.**

* **Project API key** (`phc_`): sends events; find it in project settings.
* **Personal API key** (`phx_`): reads events; create it in Personal API keys with Query Read only. Keep it secret.

The first 1,000,000 product events a month are free. This check-in sends up to two daily events, plus your activity.

**2. Test the write key.** Set the kit README's environment variables, then from your wealth project:

Copy

```
python3 ~/.claude/skills/wealth-agent/scripts/log_event.py setup_verified --posthog
```

Find `setup_verified` in PostHog. Log `money_checked` only after reading the note or reviewing your accounts yourself.

**3. Add your sequencer.** Export send events with globally unique internal `person_id` and `sent_at` columns into your local `data/` folder. Each morning, manually count distinct interested people from the contacted set in the seven completed days through yesterday and type that count as `<count>` when you run `unique_contacts.py --sends data/send-events.csv --interested-7d=<count>`. If the scheduled check-in already ran, run it again after entering today's count; it cannot infer that number. The script counts each contacted person once, even if they received follow-ups, and logs both counts without sending IDs to PostHog. A lifetime send counter cannot give that distinct-person denominator. If your sequencer supplies only aggregate counters, use the kit's baseline and difference method for send activity; the floor stays No data until you can export person-level sends. A same-day pull leaves the snapshot unchanged; a longer gap or counter drop resets it without an event, and the check-in says why.

EmailBison and PlusVibe keys can do more than read. If you won't share one, log yesterday's aggregate activity counts yourself; they do not score the floor. See `posthog-and-sequencer.md`.

**4. Switch and import your existing log.** From your wealth project, run:

Copy

```
python3 ~/.claude/skills/wealth-agent/scripts/backfill_events.py
python3 ~/.claude/skills/wealth-agent/scripts/accountability_check.py --matrix matrix.csv --auto
```

The import keeps original dates and skips previously sent rows. The check-in reads PostHog; key failures produce errors, not stale CSV scores.

The kit uses its current seven-day distinct-person count for the floor. Aggregate send counts remain activity data. If the export or stable IDs are missing, the scorer shows No data instead of a false below-floor flag.

**The fork:** at least 1 interested person per 500 unique people contacted in seven completed days means outbound is doing well, and 1 per 300 is our target. Under 500 contacted, don't judge it yet. Below the floor after that, check your list and offer. ([how to think in forks](#/l/e97cc7df69): module 5, Build your list)

**Never send amounts to PostHog.** Keep balances in your wealth project.

## How your numbers are counted

Daily counts mean events that happened on that date, not running totals. Count a record on the day it first qualifies, a send on the day it went out, and each later stage (reply, booked call, paid win) on its own event date. Keep sends as an activity count. For the seven completed days through yesterday, the kit deduplicates send events by stable person ID: an initial email and eight follow-ups to one person contribute one contacted person, not nine. Supply the seven-day interested count only for people in that contacted set, with each person counted once. If IDs are missing, the floor is No data rather than a send-based score.

## Post it

**Post it:** share your first week's outbound numbers in the [Legion community](https://www.skool.com/legion).

Copy

```
Lesson: Put every number in one place (<link>)
Sequencer: <name>
Unique people contacted, last 7 days: <number or unknown>
Unique interested people from that contacted set, last 7 days: <number>
Per 500 unique people: <number or unknown>
What I'm changing next: <one line>
```

## Agent prompt

Paste this into Claude Code inside your wealth project, after you make a PostHog project and note its US or EU region.

Copy

```
Connect my numbers to one PostHog project for the morning check-in, one step
at a time. Never send amounts to PostHog; balances stay in my wealth
project. Keys live in environment variables. Never ask me to paste one here
and never print one.
1. Check I have two keys: the project API key (phc_) to send events, and a
   personal API key (phx_) with Query Read only, to read them. The personal
   key stays secret.
2. With the kit README's environment variables set, run from my wealth
   project: python3 ~/.claude/skills/wealth-agent/scripts/log_event.py
   setup_verified --posthog Tell me to find setup_verified in PostHog.
3. Sequencer: I export send events with globally unique internal person_id
   and sent_at columns into data/. Each morning I count distinct interested
   people from the contacted set in the seven completed days through
   yesterday and give you that count. Then run unique_contacts.py --sends
   data/send-events.csv --interested-7d=<count>. You cannot infer that
   number. The script counts each contacted person once, even if they
   received follow-ups: an initial email and eight follow-ups to one person
   are one contacted person, not nine. A lifetime send counter cannot give
   that distinct-person denominator. Keep sends as an activity count. If the
   scheduled check-in already ran, run it again after I enter
   today's count. If my sequencer supplies only aggregate counters, use the
   kit's baseline and difference method for send activity, and the floor
   stays No data until I can export person-level sends. If I won't share an
   EmailBison or PlusVibe key, I log yesterday's aggregate activity counts
   myself; they do not score the floor.
4. Run backfill_events.py, then accountability_check.py --matrix matrix.csv
   --auto, from my wealth project. Key failures produce errors, not stale
   CSV scores.
5. Log money_checked only after I read the note or review my accounts
   myself.
6. Read the floor: at least 1 interested person per 500 unique people
   contacted in seven completed days is doing well, and 1 per 300 is the
   target. Under 500 contacted, don't judge it yet. Below the floor after
   that, tell me to check my list and offer. If the export or stable IDs are
   missing, the floor is No data, not a send-based score or a below-floor
   flag.
7. Count events on the date they happened, not running totals: a record on
   the day it first qualifies, a send on the day it went out, and each later
   stage on its own event date.
Use no em dashes.
```

## Related

* [Get a morning check-in](#/l/ea884295f9) (before this)
* [Check reply rates every day](#/l/a4061dd805) (module 7, Launch and keep sending healthy)
* [Bare-minimum tool stack, in Start here](https://www.skool.com/legion/classroom/75c3bfee) (module 0)

**Stuck?** Use the [Questions post](#/l/f8cddb70d1) (module 0, Start here). Name this lesson; never paste a key.