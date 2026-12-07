# Section 12: Run It from Claude Code


### Set up your agent

Lesson id 59ea98a589. Source: https://www.skool.com/legion/classroom/f857ae39?md=16010279318045269a25e09e6a291b67

Outcome: Claude Code runs in your own workspace folder, it has read something for you, and you know the two rules the rest of this module depends on.

**When you're done:** Claude Code runs in your own workspace folder, it has read something for you, and you know the two rules the rest of this module depends on.

**Do this now:** install Claude Code, make a git repo called `my-gtm` (any name works, I use this one), open it in your terminal, and ask Claude Code to list what is in it. Change nothing.

## What you are building

An agent on your computer that reads first and writes only when you say so. Lessons 4 and 5 run it from a brief to a launch-ready draft.

Full walkthrough, setup and what's coming: [the GTM Orchestrator post](#/l/78fa091ef3)

![Your computer holds Claude Code, your workspace folder and the plugin. Your tools stay outside. Keys stay with you and the agent only sees their names. Anything that sends, spends or changes a live tool waits for you.](img/b7b13044/16f0a231a27e4b17bede350c3869d98d.webp)

Your computer holds Claude Code, your workspace folder and the plugin. Your tools stay outside. Keys stay with you and the agent only sees their names. Anything that sends, spends or changes a live tool waits for you.

**Do this:** look at the picture and name the one place a key must never appear: a file in your folder, or the chat.

## The two rules

I put these first because every later lesson hands the agent more reach.

1. **No secret goes in a file or in chat.** The agent refers to a key by name, like `DISCOLIKE_API_KEY`. The value never gets typed into the chat, pasted into a note or saved in a file in your folder. If a step asks you to paste a key into a document, stop. That is the wrong step.
2. **Writes wait for you.** The agent can read your campaign data and your reply stats. Anything that sends, spends money or changes a live tool waits for your yes. You decide when a tool moves from read to write, one tool at a time.

Two privacy lines go with the second rule. On your own machine, strip person and company names, email addresses and phone numbers from reply copies before the agent sees them. Keep client call content on your computer, and use it with your agent only with the client's permission. Never post replies or call content in the community.

**Do this:** open a note called Rules in your workspace and paste both rules as the first two lines.

## Set it up

1. **Install Claude Code.** Follow Anthropic's install instructions for your system, then run `claude --version` to see a version. The first time you run `claude` it asks you to sign in. On Windows, use WSL2 with Ubuntu and run everything in the Ubuntu terminal. The full walkthrough, and the plan to pick, is in [Set up Claude Code](#/l/14e416107b).
2. **Check the tools the plugin needs.** In your terminal, run each of these and see a version number: `node --version` (20 or newer), `python3 --version` (3.11 or newer), `uv --version`, `git --version`, `gh --version`. Docker is only for the tool server in lesson 2: `docker --version`. Skip it for now if you want, because the research and copy steps work without it. Install the other five now. On Linux or WSL, install `gh` from GitHub's own apt repo, not `apt install gh`, because the Ubuntu copy is too old. Run `gh auth login` once.
3. **Make your workspace.** Run `mkdir my-gtm && cd my-gtm && git init`. If you want a private copy online, add `gh repo create my-gtm --private --source=.`. One repo for your agency, one folder inside it per client. The plugin saves its files here, so your work stays yours and has history.
4. **Open Claude Code in it.** `cd my-gtm`, then `claude`.
5. **Run one read-only command.** Type: `List the files in this folder and tell me what is in each one. Change nothing.` You see the list. Then run `git status` in another terminal. It should say nothing changed.What good looks like on a fresh folder: Claude says the folder is empty or holds only the hidden git folder, and `git status` says `nothing to commit, working tree clean`. If `git status` shows changes, stop, look at what it wrote, and post in the community before you go on.

## What good looks like

Weak setup, then Good setup

* **Claude Code opened in your Downloads or home folder**: Opened in `my-gtm`, a folder that only holds your outbound work
* **A key file sitting next to your notes**: No key file in the folder. [Lesson 2](#/l/7eb0d53b19) shows how setup handles your keys. Until then, don't create one
* **"Fix my campaigns" with every tool connected**: One read-only ask first, then one tool at a time

## Post it

Share your setup in the [Legion community](https://www.skool.com/legion).

Copy

```
Lesson: Set up your agent (<link>)
My OS and terminal: <e.g. Ubuntu on WSL2>
Versions: node <x>, python <x>, docker <yes/no>
First read-only ask: <what I asked>
Where I got stuck: <one line, or "nowhere">
```

## Before you move on

* **Folder:** Claude Code opens in `my-gtm`, not a system folder.
* **Versions:** the five tools print a version. Docker is optional for now.
* **Nothing changed:** `git status` is clean after your read-only ask.
* **No key files:** run `ls -a` in `my-gtm` and see no key file. You have not pasted a key into the chat.

## Agent prompt

Once Claude Code opens in `my-gtm`, paste this to check your setup.

Copy

```
Check my agent setup in this folder, one step at a time. Change nothing.
Two rules for this session and every later one:
- No secret goes in a file or in chat. Refer to a key by name, like
  DISCOLIKE_API_KEY. If a step asks me to paste a key into a document, stop.
  That is the wrong step.
- Writes wait for me. You can read my campaign data and my reply stats.
  Anything that sends, spends money or changes a live tool waits for my yes.
  I decide when a tool moves from read to write, one tool at a time.
  Strip person and company names, email addresses and phone numbers from
  reply copies before you see them. Keep client call content on my
  computer, use it with you only with the client's permission, and never
  post replies or call content in the community.
1. Run claude --version, node --version (20 or newer), python3 --version
   (3.11 or newer), uv --version, git --version and gh --version. Tell me
   which are missing or too old. Docker is optional for now. On Linux or WSL,
   gh comes from GitHub's own apt repo, not apt install gh. Tell me to run
   gh auth login once.
2. Check that this folder (my-gtm, or whatever I named it) is a git repo
   that only holds my outbound work, not my Downloads or home folder. On
   Windows, check that I am running in WSL2 with Ubuntu, in the Ubuntu
   terminal.
3. List the files in this folder and tell me what is in each one.
4. Tell me to run git status in another terminal. It should say nothing
   changed. If it shows changes, stop, tell me what was written, and tell me
   to post in the community before I go on.
5. Run ls -a and tell me whether any key file is in the folder. Don't create
   one.
6. Remind me to open a note called Rules and paste both rules as its first
   two lines.
Use no em dashes.
```

## Related

* [Set up Claude Code](#/l/14e416107b): the plan and the first install
* [Install the plugin and run setup](#/l/7eb0d53b19) (next)
* [Let an agent do the safe fixes](#/l/95294914b2): the rule for what it may do alone

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Install the plugin and run setup](#/l/7eb0d53b19)

### Install the plugin and run setup

Lesson id 7eb0d53b19. Source: https://www.skool.com/legion/classroom/f857ae39?md=633267f3e94f4b4ea480ef4120850534

Outcome: the gtm-orchestrator plugin is installed, the setup skill has connected the tools you use (or told you which it skipped), and your workspace has a record of what is connected.

**When you're done:** the gtm-orchestrator plugin is installed, the setup skill has connected the tools you use (or told you which it skipped), and your workspace has a record of what is connected.

**Do this now:** run the install commands below, restart Claude Code, then type `/gtm-orchestrator:setup`.

**Before you start:** you did [Set up your agent](#/l/59ea98a589), so you have Claude Code, node, python, uv, git and gh, and a workspace folder called `my-gtm`.

## What the plugin is

It is the same set of skills we run our own campaigns with, packaged for you: research, offers, strategy, copy, people-find, spam checks and the weekly rhythm. The scraper and list-pull tools come as a separate install, covered in [lesson 6](#/l/f9ac69482d). The plugin also ships a set of rules and hooks that stop the agent at the points where you decide. It never sends, launches or pays without your word.

Full walkthrough, setup and what's coming: [the GTM Orchestrator post](#/l/78fa091ef3)

![Install in four moves: clone the plugin, add it as a marketplace, install it, restart Claude Code. Then run setup, answer one batched question round, and check /mcp.](img/f09d2607/ebd18860a2ec4fe29bbd2daf78263ee3.webp)

Install in four moves: clone the plugin, add it as a marketplace, install it, restart Claude Code. Then run setup, answer one batched question round, and check /mcp.

**What is available today and what is coming.** The plugin comes from a private Legion repo. If you cannot clone it yet, access is not settled for you; the by-hand versions in the earlier modules still work. The Code Mode tool server (the small server that lets your agent call your sending platform and your CRM) opens day 0 in your Toolkit. The Legion knowledge connection is still being finished and I will not promise a date. Setup works without either. It tells you what it skipped and why.

**Do this:** run the three commands in the next section.

## Install it

Install it in a folder just for client work, with your other plugins turned off there.

1. **Clone it.**

Copy

```
gh repo clone JoinLegion/gtm-orchestrator ~/plugins/gtm-orchestrator
```

1. **Install the Python packages.** You should see "Installed 12 packages".

Copy

```
uv venv ~/plugins/gtm-orchestrator/.venv
uv pip install --python ~/plugins/gtm-orchestrator/.venv/bin/python -r ~/plugins/gtm-orchestrator/requirements.txt
```

1. **Open your client work folder.** Run this in your terminal:

Copy

```
mkdir -p ~/my-gtm && cd ~/my-gtm
```

1. **Add it and install it in this folder only.** The --scope project part keeps it out of your other projects.

Copy

```
claude plugin marketplace add --scope project ~/plugins/gtm-orchestrator
claude plugin install gtm-orchestrator@gtm-orchestrator --scope project
```

1. **Turn off your other plugins in this folder.** Run claude plugin list. For each other plugin, run claude plugin disable <its name> --scope local. They stay on in your other projects. Skills and rules in your global ~/.claude folder still load everywhere, so keep that folder light.
2. **Start Claude Code with the packages on.** Close Claude Code if it is open. Run these in my-gtm each time you start it:

Copy

```
source ~/plugins/gtm-orchestrator/.venv/bin/activate
claude
```

1. **Check it loaded.** Type /plugin. gtm-orchestrator shows as enabled and your other plugins are off in this folder. Type / and you see commands that start with gtm-orchestrator:.

To update later: `git pull` inside `~/plugins/gtm-orchestrator`, then `/plugin marketplace update gtm-orchestrator`.

## Run setup

Fill this in first, so you can answer the question round in one reply:

Copy

```
Sending platform: <name>
CRM: <name, or none>
List and enrichment providers: <names>
AI keys my scripts use: <names, or none>
Search and scraping tools: <names, or none>
Other MCP servers I already use: <names, or none>
```

Then type `/gtm-orchestrator:setup`. I made it ask before every step because the one time an agent writes a key into a file is the time you regret it. It works in this order. Nothing is installed or written without asking.

1. **Preflight.** A read-only status card: Claude Code version, node, python, uv, docker, gh, your secrets manager, whether the tool server answers, whether the Legion knowledge connection answers. Each missing piece links to its toolkit page. It does not install them for you.
2. **One question round.** Up to six questions in one message, each with a recommended answer, so you can reply "yes to all". It asks about your sending platform, your CRM, your list and enrichment providers, the AI keys your scripts use, your search and scraping tools, and any other MCP servers you already use.
3. **Each tool, in order of how many skills it unlocks:**
   1. **API docs.** For tools in its catalog it knows where the vendor's API description lives. For any other tool you give it a docs link, a downloaded spec or pasted pages. It writes a small spec covering only the calls the skills use. **Reads first. Writes are left out unless you opt in.** You see the list of calls and confirm.
   2. **Your key.** The key never enters the chat. The skill prints the exact command for you to run in your own terminal, with the key name and a blank for the value. It then checks the key exists by name only.
   3. **Add the tool** to your tool server as one new row, read-only by default. A write mode is set only for your sending platform and CRM, and only when you ask for it. Every write still pauses for your approval.
   4. **Restart the server** with your keys injected from your secrets manager, so setup writes no key file. Two honest notes: the keys are visible on your own machine through `docker inspect`, and the restart has to recreate the container (not just restart it) or it keeps the old keys.
   5. **Prove it with one cheap read.** An account lookup, or a list with a limit of 1. Never a billed call. Pass means `connected` with a timestamp. Fail shows the log line for the bad row and retries once.
4. **Legion knowledge.** If the connection answers, it runs one search to prove it. If not, it points you to the token page, tells you to store the token in your secrets manager, and prints the exact command to start Claude Code with it. I will update this lesson when the token page opens.
5. **The record.** It writes `gtm-tools.yaml` in your workspace and prints a table of what you unlocked. Then it offers your first real task.

Run `/gtm-orchestrator:setup check` any time. It repeats the preflight and the proof, and other skills use the same check to find out which tools you have.

## What the record looks like

This is an example, not yours. It holds the tool, what it does, its status, when it was proven and the skills it unlocks. It never holds a key value.

Copy

```
- tool: sending-platform
  capability: sending
  status: connected
  verified_at: 2026-10-21T14:02:00Z
  unlocks: [cold-email-weekly-rhythm]
- tool: discolike
  capability: enrichment
  status: connected
  verified_at: 2026-10-21T14:09:00Z
  unlocks: [discolike, icp-prompt-builder]
- tool: people-finder
  capability: enrichment
  status: skipped
  unlocks: [people-find]
```

**Do this:** after setup, open the record file in your workspace and match each line to a tool you connected.

## When something is missing

* **The tool server (no Docker, or not open to you yet)**: What still works: Research, offers, strategy, copy and spam checks, and local scripts that use your keys; What setup tells you: Sending-platform and CRM steps become hand-backs: it writes the CSV or the sequence file and the exact steps to do in the tool's own screen
* **Your secrets manager**: What still works: Everything, with keys in your shell environment; What setup tells you: Flags it as the weaker option and links the toolkit page
* **The Legion knowledge token**: What still works: Everything; What setup tells you: Skills skip the proven-pattern lookup and say so once per session
* **One provider**: What still works: The skills that do not need it; What setup tells you: Names the skipped steps. Paid pulls are never attempted without your yes
* **A tool with no usable API docs**: What still works: That tool through its own screen; What setup tells you: Records it as `manual`

**Do this:** find your own row in the table. If a tool is missing, note which step it turns into a hand-off.

## Weak and good

Weak, then Good

* **The key pasted into the chat so "it can just connect"**: The key name only. The value goes in your own terminal
* **A tool marked connected with no time on it**: Connected, with a timestamp from a real read
* **A billed call used as the proof**: A lookup, or a list with a limit of 1
* **A failed tool quietly left out**: Marked skipped, with the reason, so you know what is off

If a key gets pasted into the chat by mistake, treat it as leaked: revoke it at the vendor, make a new one, and store the new one the way setup shows.

## Check it works

1. `/mcp` lists `legion-knowledge` (it may show as `plugin:gtm-orchestrator:legion-knowledge`). `gtm-tools` appears once your tool server is registered. Either may show failed for now, and the plugin keeps working.
2. `/gtm-orchestrator:setup check` prints each tool as connected, skipped or failed, with the reason.
3. Open `gtm-tools.yaml` and search it for anything that looks like a key. Nothing should.

## Post it

Copy

```
Lesson: Install the plugin and run setup (<link>)
Tools I connected: <names only, no keys>
Tools it skipped, and the reason it gave: <one line each>
/mcp shows: <gtm-tools yes/no, legion-knowledge yes/no>
Where I got stuck: <one line, or "nowhere">
```

## Before you run it on a real client

* **Keys:** none typed into chat, none in a file, none in `gtm-tools.yaml`.
* **Read-only:** every tool is read-only unless you opted in to writes on purpose.
* **Proof:** every connected tool has a timestamp from a real read.
* **Skips:** you know which steps in [lesson 4](#/l/f6311d27a2) and [lesson 5](#/l/47cc36b9aa) turn into a hand-off for each skipped tool.

## Paste this to check yourself

Copy

```
Run /gtm-orchestrator:setup check and tell me, tool by tool, what is connected, what is skipped and why. Then open gtm-tools.yaml and tell me whether anything in it looks like a key.
```

## Related

* [Set up your agent](#/l/59ea98a589) (before this)
* [Let an agent do the safe fixes](#/l/95294914b2) (next): what it may do alone
* [Set up the tools and inboxes](https://www.skool.com/legion/classroom/0df0d814): your sending platform and inboxes
* [Your knowledge base](#/l/529ff8dee2): the Legion knowledge connection and your own
* [How GTM Orchestrator works, part 1](#/l/a9d338cef0): the whole plugin top to bottom
* [Flag an issue](#/l/705c31ded2): when setup or a skill does not behave

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Let an agent do the safe fixes](#/l/95294914b2)

### Let an agent do the safe fixes

Lesson id 95294914b2. Source: https://www.skool.com/legion/classroom/f857ae39?md=89237abb5fb64f1a802e8779eccb322c

Outcome: your agent knows which fixes it can make on its own, tells you after with a way to undo them, and you know where the plugin stops it before you ever have to.

**When you're done:** your agent knows which fixes it can make on its own, tells you after with a way to undo them, and you know where the plugin stops it before you ever have to.

**Do this now:** paste the four tests below into your project's CLAUDE.md.

## Think of it like this

A point guard doesn't ask the coach before calling a timeout when the other team goes on a run. It costs little, and it stops the bleeding. But the point guard doesn't trade players or rewrite the playbook. Those calls go to the coach.

## The four tests

An agent can fix something on its own, then tell you, only when all four are true:

1. **It's free.** No paid credits, no list spend.
2. **It's undone in one click.**
3. **It doesn't start or widen sending.**
4. **It messages nobody.** No lead, no client.

Anything that fails one test waits for you.

![Who does the fix: the agent pauses, detaches, removes bounced leads, suppresses unsubscribes and diagnoses; launching, resuming, adding leads, changing copy, raising limits, turning warmup off, replying and buying wait for you](img/f09d2607/da287b93e744468fade7589413440fe1.webp)

Who does the fix: the agent pauses, detaches, removes bounced leads, suppresses unsubscribes and diagnoses; launching, resuming, adding leads, changing copy, raising limits, turning warmup off, replying and buying wait for you

## Why let it act

When we looked at approval requests that never got answered, most of them were pauses and inbox removals. Those are exactly the fixes that protect a domain and undo in one click. Waiting for a tap on those is the expensive choice: the campaign keeps bouncing while the request sits there.

## The check is code, not judgment

Don't let the agent decide a fix is safe. Have it write, or use, a small script that runs these checks right before the fix:

1. **Recheck the live numbers and guards.** For a rate-based pause, require at least 100 sends in the last 7 days and a bounce rate over the campaign's pause line right now (5%, or 6% for a hot local list). Check that no person paused or resumed this campaign in the last 7 days and that this would be no more than its third pause today.
2. **If any check fails, ask you instead.** The worst case is the same as today.
3. **Read it back.** Did the campaign really pause?
4. **Report it with an undo.** One message: what it did, the numbers it checked, and how to reverse it.

## The stops the plugin already builds in

You don't have to write these. They ship with the plugin, and [lesson 4](#/l/f6311d27a2) and [lesson 5](#/l/47cc36b9aa) walk you through each one in the flow. I wrote them in because the agent is fast and I am not always watching.

* **Every question round**: What the plugin does: Asks everything in one message, six questions at most, with its recommended answer on each; What you do: Answer "yes to all" or change the ones you disagree with
* **Picking the campaign**: What the plugin does: Writes 15 to 25 ideas, then waits; What you do: Approve one idea and its name
* **Any paid people pull**: What the plugin does: Refuses until you say yes for that pull, in that turn. It first states the provider, the cost, the number of companies and the title filters; What you do: Read the four lines, then say yes or no. "Continue" does not count
* **Launch**: What the plugin does: Stops at launch-ready. Your approval is single-use, tied to this session and this campaign, and expires after an hour. It then re-reads the live state itself instead of trusting your words. Saying "I've launched" only triggers a check, not a launch; What you do: Put the approval words on their own line, and name the campaign if several are open. Say them only when you mean it

**A small change after launch**, on a campaign you already launched, needs no new approval only when five things are identical before and after, read back from your sending platform: who is contacted, daily volume, sending identity, the copy that ships, and the schedule. Exceptions: unsubscribes and compliance suppressions, swapping a failed sender on the same domain, and a typo fix that restores the approved copy. It reports these after. Anything else is not small. Stop and ask, and an unchanged resume still needs the receipt.

## Copy this into CLAUDE.md

Copy

```
## Safe fixes
You may make a fix without asking only if all four are true:
1. It's free (no credits, no list spend).
2. It can be undone in one click.
3. It doesn't start or widen sending.
4. It sends nothing to a lead or client.
Before a rate-based pause, recheck at least 100 sends in the last 7 days and
a bounce rate over this campaign's pause line (5%, or 6% for a hot local list).
Do not auto-pause if I paused or resumed this campaign in the last 7 days or
if it has already been paused 3 times today. Recheck these guards immediately
before the write. If any check fails, ask me instead.
After the fix, read it back, then tell me what you did, the numbers, and how to undo it.
Launching, resuming, adding leads, changing copy, raising limits, turning warmup off, replying to anyone and anything paid always wait for me.
Never type, print or save a secret. Refer to keys by name.
```

## Weak and good

*Weak, then good*

* **"Handle deliverability for me." The agent decides what is safe**: The agent runs the same script, passes four tests, and tells me after with an undo
* **It pauses a campaign on one bad hour**: It pauses only with 100+ sends in 7 days and a bounce rate over the line right now
* **It adds fresh leads to a winner to "help"**: That waits for me, every time

## Paste this to your agent

Copy

```
Read the Safe fixes block in CLAUDE.md. Write me the small check script that runs the four tests and the 100-sends bounce guard right before a pause. Show me the script and what it prints on a campaign that fails a test. Do not run any fix.
```

An example shape (made-up numbers): a campaign sat at a 6.2% bounce rate with 180 sends in 7 days. It passed all four tests and the guard, so it paused, read the pause back and reported the numbers and the undo. The same week a copy tweak failed test 4 and waited for me.

## Post it

Share your four tests in the [Legion community](https://www.skool.com/legion).

Copy

```
Lesson: Let an agent do the safe fixes (<link>)
My pause line: <e.g. 5% bounce>
One fix I let it make alone: <one line>
One I keep for myself: <one line>
```

## Before you let it act

* **Four tests:** pasted into CLAUDE.md, not just remembered.
* **Check in code:** the guards run right before the write, not earlier.
* **Undo:** every fix comes with how to reverse it.
* **Small change:** you know the five things that must match before and after.

## Related

* [Install the plugin and run setup](#/l/7eb0d53b19) (before this)
* [Run the flow: brief to approved idea](#/l/f6311d27a2) (next)
* [Protect your sending on autopilot](#/l/59b4bc287e): the guardrails it runs
* [Check reply rates every day](#/l/a4061dd805): the weekly check

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Run the flow: brief to approved idea](#/l/f6311d27a2)

### Run the flow: from a brief to one approved campaign idea

Lesson id f6311d27a2. Source: https://www.skool.com/legion/classroom/f857ae39?md=e7793c86c0a940f19917b25a4a4fef87

Outcome: you have a company profile, fresh research, an offer and one approved campaign idea saved in your workspace, with every stop answered by you.

**When you're done:** you have a company profile, fresh research, an offer and one approved campaign idea saved in your workspace, with every stop answered by you.

**Do this now:** copy the brief template below into a note and fill it in for one client or one segment of your own. One segment. Notes from two segments in one run turn to mush.

## The flow, in the order I run it

This is how we run a campaign today. The plugin names each stage after the skill that does it. Each stage writes a file the next one reads, so you can stop and come back.

![The flow from a brief to a launch-ready campaign: stage 1 icp-onboarding, 2 do-gtm-research, 3 offer-workshop, 4 campaign-strategy, then 5 to 10 in the next lesson. You approve at the idea, the paid pull and the launch.](img/f09d2607/6e2f5c908af34c6eab1b10d4f3c4bcac.webp)

The flow from a brief to a launch-ready campaign: stage 1 icp-onboarding, 2 do-gtm-research, 3 offer-workshop, 4 campaign-strategy, then 5 to 10 in the next lesson. You approve at the idea, the paid pull and the launch.

Lesson 5 covers stages 5 to 10. Here you do stages 1 to 4. Every file named in these two lessons (`company.md`, `campaign-strategy.yaml`, `brief.md`, `people.csv`) is written by the gtm-orchestrator plugin into your own workspace folder as it runs. You do not download them or make them yourself.

**Do this:** go to your brief template and fill the first three lines.

## Your brief

One page, in your own words. The skills ask for these anyway, so having them written saves a round.

Copy

```
Client or my own agency: <name, in your private repo only>
Website: <url>
Segment I'm going after: <one segment>
Why growing: <the signal that says these companies are growing: hiring, new locations, new funding, more ads>
My offer in one line: <from your offer card, or your Path B sentence>
Proof I can show: <real results, or "none yet">
Who owns this problem at the buyer: <the job title, not the company>
What I will not say: <claims I can't back>
```

A filled one, from the course's own example:

Copy

```
Segment I'm going after: vitamin and supplement brands in the US and Canada
Why growing: new SKUs posted in the last 90 days, hiring in operations
My offer in one line: We're speaking with vitamin and supplement brands looking for new manufacturing partners in the US and Canada.
Who owns this problem at the buyer: the person who owns sourcing, not the founder's assistant
Proof I can show: none yet
What I will not say: that we guarantee a number of meetings
Website: <their site>
```

Why the "who owns this" line: on one real manufacturer campaign, the biggest reply type was "wrong person", 24 of 80 reply messages. The company filter held. The contact did not. Name the owner of the problem now, and stage 7 (people-find) in the next lesson uses it. (Source: [Offers that worked](#/l/2284f516ff).)

**Do this:** fill every line for one segment before you type any slash command.

## Stage 1: icp-onboarding

**What it does:** builds one file, `company.md`, from your website, any account or CRM exports you give it, call transcripts and a short interview. Every fact keeps its source. Anything it could not find stays marked unknown, not guessed. A line in `company.md` looks like this: `Average deal size: unknown [source: not on site, ask client]`.

**Run it:** setup from the last lesson comes first, because it creates your client folder. Then type `/` and pick icp-onboarding from the list. It will not start from a plain sentence, so use the slash command. Give it the website first. It scrapes the site, then asks you the rest in rounds of up to six questions, each with a recommended answer.

**Your stop:** read the file it writes. Fix any line that is wrong. It is the base every later stage reads.

## Stage 2: do-gtm-research

**What it does:** a 12-step research chain for the segment. It writes one file per step and a playbook, and tracks which steps are out of date. Quick mode runs 5 steps when you are in a hurry. It reads `company.md` first, and refuses to run without it.

**Run it:** tell it the growth signal from your brief, so the pain-qualified segment is built on growing companies. Before it spends anything it prints the plan, so confirm the steps. It checks in after each research step. `/gtm-orchestrator:research` checks if your research is fresh and never blocks. If it is missing or older than 90 days, run `/gtm-orchestrator:research-chain` to build it. To get real buyer language, run `voice-of-market` as well, for example "run voice-of-market for supplement brand sourcing managers". It pulls the exact words people use on public forums, so your copy sounds like them.

**Your stop:** read the pain-qualified segment and the messaging notes. Mark each line a fact you can point to or a guess, the same as in [Research your market by hand](#/l/5a9350afb5).

## Stage 3: offer-workshop

**What it does:** turns what you do into 3 to 5 named, time-bound offer cards a cold reader can say yes to. Not "we do X". "Here is the X Sprint, 14 days, one outcome." It asks up to five intake questions (skipping any `company.md` already answers) and writes the cards to an offers file in your client folder. Then it checks each card for new revenue, a risk-free guarantee and done-for-you wording. When you accept a card, it adds a short offer and proof summary to `company.md`.

**Run it:** tell it the segment and paste your offer card or Path B sentence. It uses them to answer intake questions, so it does not start from zero.

**Your stop:** pick the one card you will use. Cut any proof or guarantee you can't show.

## Stage 4: campaign-strategy

**What it does:** writes 15 to 25 campaign ideas for the segment from `company.md` and the research, saves them in `campaign-strategy.yaml`, and stops. It first asks one round to confirm direction: which segment to weight, which offer angle, how many ideas, anything off the table. Then you answer one more round: which idea, and what to call the campaign.

One idea in the file looks like this:

Copy

```
- name: New-SKU supplement brands
  targeting_level: segment
  list_filters: [posted new products in the last 90 days, hiring in operations]
  value_prop: A second US/Canada manufacturer for brands outgrowing their first
```

**Run it:** `/gtm-orchestrator:campaign-strategy <client>`.

**Your stop, the first big one:** pick one idea and its short name. Reject any idea that does not name its growth signal. Nothing else moves until you do. If you have no warmed inboxes or no list yet, it pauses here and your idea keeps.

## What good looks like

Weak idea, then Good idea

* **"Supplement brands" (no growth signal, no owner)**: "Supplement brands that posted new products in the last 90 days and hire in operations"
* **Picked because the list is easy to build**: Picked because the research names a real, current pain
* **The offer changes in every idea**: One offer, two or three ways to reach the segment

Weak: a list, not a reason. Good: names the segment, the growth signal and the pain.

A growing company is the first filter. If the idea does not say how you know they are growing, send it back.

**How to find the signal:** open the company's careers page or LinkedIn jobs (open roles in the buyer's function), the new-products or locations page (anything added in the last 90 days), a funding news search, and the Meta Ad Library (are they running ads right now). One hit is enough to keep a company in.

## Post it

Share your approved idea in the [Legion community](https://www.skool.com/legion).

Copy

```
Lesson: Run the flow, brief to approved idea (<link>)
Segment: <one line>
The growth signal I'm filtering on: <hiring / new location / funding / ads>
My offer line: <one line>
Idea I approved, and one I rejected and why: <two lines>
```

## Before you approve the idea

* **One segment:** the brief names one.
* **Facts vs guesses:** every research line is marked.
* **Growth:** the idea says how you know they're growing.
* **Owner:** the brief names who owns the problem at the buyer.

## Paste this to your agent

Copy

```
Read my brief. Run research, then offer-workshop, then campaign-strategy, in that order (I have already run icp-onboarding as a slash command). Stop after each stage and show me the file it wrote. Do not pick an idea for me.
```

## Related

* [Let an agent do the safe fixes](#/l/95294914b2) (before this)
* [Run the flow: from the list to launch-ready](#/l/47cc36b9aa) (next)
* [Build your offer card](#/l/9df28e87c0) and [Research your market](https://www.skool.com/legion/classroom/be222f99): the by-hand versions of stages 3 and 2

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Run the flow: from the list to launch-ready](#/l/47cc36b9aa)

### Run the flow: from the list to launch-ready

Lesson id 47cc36b9aa. Source: https://www.skool.com/legion/classroom/f857ae39?md=3ccb11a394664ab7b85993c16e500b54

Outcome: you have a qualified list of growing companies, the right person at each, an approved 2-email sequence that passed the spam check, and a plan for one test. Nothing has been sent.

**When you're done:** you have a qualified list of growing companies, the right person at each, an approved 2-email sequence that passed the spam check, and a plan for one test. Nothing has been sent.

**Do this now:** open the approved idea from [lesson 4](#/l/f6311d27a2). Write the growth signal for your segment at the top of a note. Every stage below filters on it first.

![Stages 5 to 10 with the stops: the list is sampled before it is scaled, the qualification prompt needs two clean rounds, people-find needs your yes with the cost shown, copy is two confirm rounds, and the flow ends at launch-ready.](img/f09d2607/8c2343087dc5457db74fa5733a1cef46.webp)

Stages 5 to 10 with the stops: the list is sampled before it is scaled, the qualification prompt needs two clean rounds, people-find needs your yes with the cost shown, copy is two confirm rounds, and the flow ends at launch-ready.

## Two rules I apply to every stage

**Growing companies first.** If nothing else, go after companies that are growing. A growing company is hiring, opening locations, raising money or spending more on ads. It has budget and a reason to change. Put the growth signal into the list filter before size, industry or title.

**Everything is a waterfall.** Run the cheapest source first. Only the rows it misses go to the next source, which costs more. Never send the whole list to the expensive source.

**Do this:** write your growth signal at the top of a note now, and name your cheapest list source below it.

## Stage 5: source the list

**What it does:** finds companies in your segment and writes them to a clean list. The order, cheapest first:

1. **Free and public.** Directories, trade-show exhibitor lists, association member lists and Google Maps, using the scrapers plugin (a separate install from the main plugin, see [lesson 2](#/l/7eb0d53b19); `directory-sourcing`, `google-maps-list-builder`, `web-scraper`) and the dorks from [module 5](https://www.skool.com/legion/classroom/d7d98a18). `list-normalizer` cleans the output.
2. **DiscoLike for what free sources miss.** It searches crawled business websites. You combine four levers in one search: a plain-English description of who they are, up to 10 example domains, phrases their homepage says, and a sub-industry. A count with a phrase, country or sub-industry is free.

**The growth filter, step by step.** Put the signal in the homepage phrases. For hiring, homepage phrases like "now hiring" or "join our team". For new locations, "new location" or "now open". For a stronger hiring signal, use the hiring playbook in `gtm-playbooks` on the rows you already have. It picks the right signal recipe for you (funding, hiring, new in role, ad library, tech stack) and returns one merge field you can drop into email 1. `last30days-gtm` pulls Meta and LinkedIn ad-library evidence for the last 90 days so you can see who is spending on ads. It shows a preview first, and the live run costs money, so say yes to the budget.

**Your stop:** DiscoLike runs a sample of 50 first, with its variance setting on MEDIUM. You qualify the sample by eye. It changes one lever per round, never two. It scales only after you approve a bigger pull and its spend.

## Stage 6: icp-prompt-builder

**What it does:** builds the prompt that decides which companies on your list are a fit. It tunes it on batches of 10 companies, not 5,000. You read the results and correct them. Each round it shows you the full current prompt so you see what changed.

**Your stop:** the loop ends only after two rounds in a row with zero corrections from you. One correction resets the count. It never approves itself.

**Why 10:** small enough to eyeball. Thirty at once feels faster and hides the errors.

## Stage 7: people-find

**What it does:** finds up to 5 qualifying people at each company and stops at 5. The waterfall, cheapest first: your own saved contacts, then QuickEnrich, then AI Ark, each only for the companies the one before left short. If a finder is out of credits, it skips that finder and continues. Titles come from a default list that excludes intern, junior and assistant roles. Verify after each finder, with your own verifier. Send catch-all addresses to BounceBan only. Deliverable means sendable. Check what each provider charges on your own account before you say yes. The order is the point: the cheaper source first, and only the misses move down to the next one.

**Use your brief.** Give it the job title that owns the problem. On the manufacturer campaign, 24 of 80 reply messages were "wrong person" ([the numbers](#/l/2284f516ff)) because the contact did not own the problem. Put the owner's title in the filter, not just the company.

**Over 5,000 companies:** it switches to a no-decision-maker campaign. It takes one person per company, any current employee, and the first email opens with "wasn't sure if I should contact you about this." That mode accepts more wrong-person replies on purpose. Below 5,000 companies, stay with the owner's title.

**Your stop, the hard one:** it will not run a paid pull until you say yes this turn. Before you answer, it shows the provider, the estimated credits, the number of companies and the title filters. "Continue" and "next step" do not count as a yes. Script runs also need the flag `--i-authorize-people-find` on the command and `GTM_AUTHORIZE_PEOPLE_FIND=1` set for that run only, never globally.

## Stage 8: campaign-copywriting

**What it does:** writes the sequence in two confirm rounds, not one question at a time.

* **Round 1:** audience, core pain, value angle, proof point and which merge fields to use. You answer four numbered questions.
* **Round 2:** the opener and the body. It shows three complete openers with a recommendation, and a default for each body choice. An example answer: "2, and yes to all defaults".

**Output:** Email 1 on day 0 with three variants and subject options, then a short Email 2 in the same thread (the skill's default gap is 3 days). Every merge field uses double braces in capitals, like `{{COMPANY}}`, and ships with a fallback. No em dashes. A number needs a source in your `company.md` or your proof folder, or it is cut. **No proof on file means no proof claims**, including "in my experience". It runs a copy lint and shows the result.

**Let the AI draft first.** Give it your research, your sales call notes and two or three good emails you like. It drafts, you edit for truth. Its default is two emails. For people who replied and went quiet, follow up 8 times in 20 days, plus 3 calls and texts if you can, using the slots in [Write the follow-ups](#/l/c2a4cb3229).

## Stage 9: spintax-spam-check

**What it does:** takes your approved email as the control. It adds spintax so each send varies, but it never changes what the email says. It runs a plain-text spam gate, checks every combination for broken grammar or variables, and runs a reading-level check. Your approved copy is the ground truth. Variation is allowed. Drifting from the meaning is not.

**Your stop:** read three random combinations in full before you accept them.

## Stage 10: experiment-design

**What it does:** writes the test plan. Run many copy variants in the first cycle, keep the offer and list fixed, and shift the copy hard on a rerun. It sets the minimum sample, the success line up front, and a day-21 read.

**Launch-ready.** The flow ends here with files in your workspace: the list, the sequence, the experiment plan. It never uploads, launches or sends without your word. If your tool server is connected, any write to your sending platform pauses until you approve it, and that approval works once. If it is not connected, the plugin writes the list file, the sequence file and the exact steps for your sending platform's own screen. Before the first launch follow [Launch and keep sending](https://www.skool.com/legion/classroom/e6875b42).

## Weak and good

Weak, then Good

* **Whole list to the paid finder**: Own contacts first, then QuickEnrich, then AI Ark; only the misses move down
* **Filter by industry and headcount**: Filter by a growth signal first, then fit
* **"Make the copy better"**: Two confirm rounds, the control kept, every claim traced
* **Tests list and offer together**: Offer and list fixed, many copy variants, a sample size, a day-21 read

## Post it

Copy

```
Lesson: Run the flow, list to launch-ready (<link>)
Segment and growth signal: <one line>
List: <rows from free sources / rows from DiscoLike>
People pull approved: <providers, companies, estimated cost>
Sequence: <words in Email 1 / Email 2>
Where I got stuck: <one line, or "nowhere">
```

## Before you launch

* **Growth first:** every row has the growth signal that put it on the list.
* **Waterfall:** you can say which source found each row and what it cost.
* **Paid pull:** you said yes to a shown cost, not "continue".
* **Verified:** every address was verified before it counted as sendable.
* **Copy:** every claim traces, fallbacks exist, spam check passed. Verbs are true: "we helped" for a result, "we can" for a capability.
* **Test:** offer and list fixed, copy varied, a day-21 read on your calendar.

## Paste this to your agent

Copy

```
Run stages 5 to 10 for my approved idea. Filter on the growth signal first. Cheapest source first, and only misses go to the next one. Stop and ask before any paid pull.
```

## Related

* [Run the flow: from a brief to one approved campaign idea](#/l/f6311d27a2) (before this)
* [The skills and commands you'll use most](#/l/f9ac69482d) (next)
* [Build your list](https://www.skool.com/legion/classroom/d7d98a18) and [Write the copy](https://www.skool.com/legion/classroom/39acafba): the by-hand versions
* [Launch and keep sending](https://www.skool.com/legion/classroom/e6875b42): what happens after launch-ready

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [The skills and commands you'll use most](#/l/f9ac69482d)

### The skills and commands you'll use most

Lesson id f9ac69482d. Source: https://www.skool.com/legion/classroom/f857ae39?md=d5086baefbc64abfb5b521c8283d6ea0

Outcome: you have a one-page cheat sheet in your workspace so you never have to remember a skill name, and you know which plugin each one comes from.

**When you're done:** you have a one-page cheat sheet in your workspace so you never have to remember a skill name, and you know which plugin each one comes from.

**Do this now:** copy the block under "Copy this into your cheatsheet" into a plain text note in your workspace folder, so Claude Code can read it too. Name it whatever you like.

![What to type: each command, the file it writes, and the one place it stops for you.](img/f09d2607/81a28d12f0f44e53bdad73ab8c3fb37d.webp)

What to type: each command, the file it writes, and the one place it stops for you.

I type the command, not the plan. Each one stops in one place, and that stop is where you read before you say yes.

Full walkthrough, setup and what's coming: [the GTM Orchestrator post](#/l/78fa091ef3)

## Commands

Type `/` in Claude Code and the plugin's commands start with `gtm-orchestrator:`.

* **`/gtm-orchestrator:setup`**: What it does: Connects your tools, one read-only proof each, writes `gtm-tools.yaml`; It stops for you when: You must run the key command in your own terminal
* **`/gtm-orchestrator:setup check`**: What it does: Re-runs the preflight and the proofs, prints connected, skipped or failed; It stops for you when: Never. It only reads
* **`/gtm-orchestrator:research`**: What it does: Checks if your client's research is fresh. Warns, never blocks; It stops for you when: Never. It only reads
* **`/gtm-orchestrator:research-chain`**: What it does: Rebuilds the research when it is missing or older than 90 days; It stops for you when: It does not stop. Full is 12 steps, "quick" is 5. Re-run only a stale step when you can
* **`/gtm-orchestrator:campaign-strategy <client>`**: What it does: 15 to 25 campaign ideas, then waits; It stops for you when: You approve one idea and its name
* **`/gtm-orchestrator:briefing`**: What it does: Pulls `company.md`, research and the approved strategy into one `brief.md`, then hands off to copywriting; It stops for you when: Read `brief.md` before copy starts. It is your last planning check
* **`/gtm-orchestrator:lead-reply`**: What it does: Drafts the reply to a positive response in the client's voice; It stops for you when: It never sends. You paste it

**Do this:** type `/` in Claude Code and confirm you see these commands. If one is missing, run `/gtm-orchestrator:setup check`.

## Skills you will use most, by job

Say the skill's name in plain words: "run people-find for the Acme segment, and ask me before any paid pull". It also fires when your words match what it is for.

* **Know the client**: Skill: `icp-onboarding`; Reads: Website, exports, transcripts; Writes: `company.md`
* **Research**: Skill: `do-gtm-research`, `voice-of-market`, `last30days-gtm`; Reads: `company.md` (and your keywords or subreddits for `voice-of-market`); Writes: Research files, a playbook, buyer phrases, an evidence pack
* **Offer**: Skill: `offer-workshop`; Reads: `company.md`, research; Writes: Named offer cards
* **Strategy**: Skill: `campaign-strategy`; Reads: `company.md`, research; Writes: `campaign-strategy.yaml`
* **Signal recipe**: Skill: `gtm-playbooks`; Reads: Your campaign idea; Writes: Nothing. It gives you the signal and the merge-field recipe
* **Find companies**: Skill: `discolike`, plus the scrapers plugin; Reads: Your spec; Writes: A normalized list
* **Qualify**: Skill: `icp-prompt-builder`; Reads: A batch of 10; Writes: A locked qualification prompt
* **Find people**: Skill: `people-find`; Reads: Your list, titles; Writes: `people.csv`, gaps file
* **Write**: Skill: `campaign-copywriting`, `1to1-copy`; Reads: `company.md`, research, strategy; Writes: Sequence, or one-to-one copy per lead
* **Check**: Skill: `spintax-spam-check`; Reads: Approved copy; Writes: A checked, varied sequence
* **Test**: Skill: `experiment-design`; Reads: Hypothesis; Writes: A test plan
* **Run weekly**: Skill: `cold-email-weekly-rhythm`; Reads: Your stats; Writes: The day's checklist, or a fix path when deliverability breaks
* **Set up and ask**: Skill: `member-setup`, `legion-knowledge`; Reads: Your tools, the knowledge base; Writes: `gtm-tools.yaml`, sourced answers

**Do this:** pick the next job on your list and say its skill name to your agent.

## The scrapers plugin

List-sourcing lives in a second plugin, `gtm-scrapers`: `web-scraper`, `web-scraping`, `google-maps-list-builder`, `directory-sourcing` and `list-normalizer`. It installs the same way as the first one (see [lesson 2](#/l/7eb0d53b19)), from its own repo, then run `uv sync` for its command-line tools. Use it for the free first step of the waterfall in [lesson 5](#/l/47cc36b9aa).

**Do this:** install `gtm-scrapers` the same way as in lesson 2, then run `uv sync` in its folder.

## The rules and hooks that run quietly

You don't call these. They fire on their own.

* **Question rounds:** one message, six questions at most, a recommended answer on each.
* **People-find rules card:** reminds the agent that no paid pull runs without your yes.
* **Launch gate:** nothing launches without your explicit, single-use approval.
* **Variable format and reading level:** merge fields in double braces and capitals, copy at a plain reading level.
* **Data retention:** the plugin keeps only the personal data a run needs, and deletes the rest.
* **Session log:** a local file of what ran. It stays on your machine.

**Do this:** start a new session and ask your agent: "What rules did you read at the start of this session?" Check it names the paid-pull rule.

## Keep it current

1. `git pull` inside `~/plugins/gtm-orchestrator`.
2. `/plugin marketplace update gtm-orchestrator`.
3. For `gtm-scrapers`: `git pull && uv sync` in its folder, then `/plugin marketplace update gtm-scrapers`.
4. Restart Claude Code, then run `/gtm-orchestrator:setup check`.

## Copy this into your cheatsheet

Copy

```
# My GTM cheat sheet
Start a client:      icp-onboarding -> do-gtm-research -> offer-workshop -> campaign-strategy
Build the list:      discolike or scrapers -> icp-prompt-builder -> people-find (I approve the cost)
Write and check:     campaign-copywriting -> spintax-spam-check -> experiment-design
Commands:            setup check | research | research-chain | campaign-strategy <client> | briefing | lead-reply
Weekly:              cold-email-weekly-rhythm
Ask the knowledge:   legion-knowledge (search, plays_for, consult, navigate - all read-only)
Check my tools:      /gtm-orchestrator:setup check
Rule: keys by name only. Writes and paid pulls wait for me.
```

## Weak and good

Weak, then Good

* **"Do my outbound"**: "Run do-gtm-research quick mode for the Acme segment"
* **Re-running the whole chain every time**: Re-running only the stale step
* **Never updating the plugin**: Pull and update weekly, then run setup check

A typical run: `/gtm-orchestrator:research`, then `research-chain` in quick mode, then `campaign-strategy`. Files written, in order: the research files, then `campaign-strategy.yaml`. I read each one before I typed the next.

## Post it

Copy

```
Lesson: The skills and commands you'll use most (<link>)
The three I used this week: <names>
One I skipped, and why: <one line>
Where I got stuck: <one line, or "nowhere">
```

## Before you rely on it

* **Names:** your cheat sheet matches what `/` shows in your install.
* **Both plugins:** installed, current, restarted.
* **Check:** `/gtm-orchestrator:setup check` shows each tool as connected or skipped with a reason, and nothing failed.

## Related

* [Run the flow: from the list to launch-ready](#/l/47cc36b9aa) (before this)
* [Your knowledge base](#/l/529ff8dee2) (next)
* [Install the plugin and run setup](#/l/7eb0d53b19): the install

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Your knowledge base](#/l/529ff8dee2)

### One agent loop before a swarm

Lesson id 46e04eb86c. Source: https://www.skool.com/legion/classroom/f857ae39?md=9bbc7621619a410b9836da9fb24f700d

Outcome: one loop runs every week, reads your campaign data, writes a draft of what to do next, and stops for you.

**When you're done:** one loop runs every week, reads your campaign data, writes a draft of what to do next, and stops for you.

**Do this now:** write the six pieces of one weekly loop in plain sentences (below), then run it once by hand with your agent.

## The rule

**One agent. Its results come back to you as drafts, never as actions. Every fact cites where it came from.** Give it a standing instruction: "Work only on the files I point you to, produce drafts and not sends, and cite where each fact came from." Prove the whole cycle with one agent. Only then add more, because each agent you add is another loop you have to trust.

![One loop, six pieces: a weekly trigger, inputs from your stats, a decision rule, a draft action, a check, and what graduates. The loop ends at a draft you approve.](img/f09d2607/a0066fe359da4601812935c93a32626e.webp)

One loop, six pieces: a weekly trigger, inputs from your stats, a decision rule, a draft action, a check, and what graduates. The loop ends at a draft you approve.

**Do this:** paste the standing instruction into your CLAUDE.md.

## The six pieces of a loop

A prompt is one turn. A loop is the same work coming back around with new data. Answer these six before you touch any tooling. If you can't answer one, the loop isn't ready.

* **Trigger**: Question: When does it run?; Example: Every Friday afternoon
* **Inputs**: Question: What does it read?; Example: Campaign stats and redacted local replies from the last 7 days
* **Decision rule**: Question: When does it act, and when does it leave things alone?; Example: Act on a change past your alert line, otherwise say "nothing to do"
* **Action**: Question: What does it draft?; Example: One short report and one suggested change
* **Check**: Question: How does it prove the draft is safe?; Example: A second pass compares old and new copy and confirms the offer did not change
* **Graduation**: Question: What carries into the next round?; Example: Only what you approve

The decision rule is the one people skip. It stops the agent making a mess, because it says exactly when to leave things alone.

**Do this:** write one sentence for each of the six pieces, in a note.

## Where the plugin fits

The `cold-email-weekly-rhythm` skill already holds the cadence we run, so your loop does not start from nothing:

* **Monday**: What: Deliverability audit and the weekly report; Calendar slot: 9:00
* **Wednesday**: What: Positive-reply sweep: read replies and stats for active campaigns, review replies by hand; Calendar slot: 12:00
* **Friday**: What: Campaign retrospectives: day-21 read against your frozen brief, plus mid-flight checks; Calendar slot: 15:00
* **Every other Monday**: What: Inbox rotation; Calendar slot: 15 minutes, set a time
* **First of the month**: What: Spam placement test, a quick per-provider picture only, never a pause call; Calendar slot: 30 minutes, set a time
* **First Monday of a quarter**: What: Experiment review; Calendar slot: 45 minutes, set a time

It is a playbook, not an automatic schedule. Put each line on your own calendar slot first and run it by hand. Then decide how you want it triggered on your own scheduler. With your tool server connected it reads stats through it. Without it, export the stats and give it the file. Don't name any other tool server in your prompts: say "your tool server" or point it at the export file.

Your alert line is interested leads per contact, the number I watch first. Under 500 contacted, do not judge. A winner is 1,000 or more contacted with at least 1 engaged reply per 500 (my target is 1 per 300). The kill line is the reply rate: under 1% is at risk and under 0.7% is a kill, so the loop flags and you decide. The daily numbers are in [Check reply rates every day](#/l/a4061dd805).

**Do this:** put the Friday line on your calendar for this week, with a set time.

## Four loop designs

* **Refill:** keep a winning, non-trigger-based campaign stocked with fresh, eligible leads. The loop proposes leads and you approve each batch before anything loads.
* **Rerun:** once more than 1,000 leads sit 30+ days since contact, draft very different copy for them. Check first that the contacts still work where you reached them.
* **Weekly learnings:** the agent proposes hypotheses from patterns across campaigns and writes them down. You decide what is true. Who engages and who books, by persona and by company. Which objections repeat. A person decides which learnings carry on.
* **Split test:** many variants in the first cycle, then shift the copy hard on a rerun, about every 1,000 sends, with at least 48 hours between tests. It never changes how the core offer is presented. Before you see a draft, three small subagents each compare old and new copy and confirm the offer sentence is unchanged.

For any loop that loads leads: exclude anyone unsubscribed, suppressed, opted out or bounced, recheck eligibility right before loading, and never let the loop add a lead itself.

**Do this:** pick one design and write its name at the top of your six-piece note.

## Your first loop: weekly learnings

On your own machine, strip person and company names, email addresses and phone numbers from local reply copies before the agent receives them. Do not give it direct access to raw reply bodies. Keep client call content on your machine and use it with your agent only with the client's permission. Never post replies or call content.

Paste this into your agent after filling the brackets:

Copy

```
Design one marketing loop for me. Do not run anything yet. Return a one-page design with six sections, then wait for my approval.

My context:
- What I sell and to whom: [one sentence]
- The campaign this loop will work on: [name]
- Where the campaign stats and redacted local replies live: [locations]
- Where I approve changes: [place]

Sections: Trigger (weekly, plus a minimum gap), Inputs, Decision rule (when to act, when to do nothing), Action (what it drafts; the core offer is never changed), Check, Graduation.

Keep it as simple as possible. Show current copy next to new copy for every proposed change. Ask my approval before editing campaigns, importing contacts or sending. Cite the source of every fact.
```

Run it once by hand and read what it proposes. Only then set it on your own scheduler. For redaction, I run a small local script that replaces names, emails and phone numbers before the agent sees a reply copy. After four weeks, read what it wrote and keep only what you would act on.

## Weak and good

Weak loop, then Good loop

* **"Check my campaigns and fix what's wrong"**: Weekly trigger, named inputs, an alert line, a draft, a stop
* **Changes copy, list and offer together**: Copy varies, the offer stays fixed, 48 hours apart
* **Saves what it learned as fact**: Proposes claims; you promote them ([Your knowledge base](#/l/529ff8dee2))
* **Adds leads itself**: Proposes leads; you approve the batch

## When a swarm is worth it

When one agent is not enough, run the whole crew from one install.

A coordinator agent that plans and hands work to other agents is a later step, and access is not settled yet, so I am not pointing you to a tool for it.

Use the same shape when you add a coordinator: one owner per domain, a coordinator that routes and reports, approval before anything sends, spends, publishes, deletes or changes a live system, and a read-only test before any live trigger.

A worked weekly-learnings sample (an example shape with made-up numbers, use your own): "Booked calls came from facilities managers, not owners (4 of 5). Three of the 11 engaged replies asked about lead time. Proposed: test a lead-time line in Email 1. Source: reply tally week 42." I read it, kept the first line, cut the third.

**Do this:** do not add a second agent yet. Come back after four weeks of reading your loop's drafts.

## Post it

Copy

```
Lesson: One agent loop before a swarm (<link>)
My loop: <weekly learnings / refill / rerun / split test>
Trigger and alert line: <e.g. Friday; 1,000 contacted with fewer than 1 engaged per 500>
What the first draft said: <one line>
What I kept, and what I cut: <one line each>
```

## Before you schedule it

* **Six pieces:** all six written in plain sentences.
* **Draft only:** it proposes, you decide.
* **Sources:** every fact in the draft cites where it came from.
* **Privacy:** it only sees redacted reply copies.
* **Four weeks:** you read what it wrote before adding a second agent.

## Related

* [Your knowledge base](#/l/529ff8dee2) (before this)
* [Let an agent do the safe fixes](#/l/95294914b2): what a loop may do without asking
* [How GTM Orchestrator works, part 1](#/l/a9d338cef0) (next): the whole plugin, top to bottom
* [Check reply rates every day](#/l/a4061dd805): the numbers it reads
* [Feed the next campaign](#/l/1e8bde2499): where the learnings go

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [How GTM Orchestrator works, part 1](#/l/a9d338cef0)

### How GTM Orchestrator works, part 1: get it, the flow, your client folder

Lesson id a9d338cef0. Source: https://www.skool.com/legion/classroom/f857ae39?md=63ec81cc338b430a89fb842065b1fc9e

Outcome: you can say what the plugin is made of, where to get it, what it does at each stage from brief to launch-ready, and why it lives inside one folder per client.

**When you're done:** you can say what the plugin is made of, where to get it, what it does at each stage from brief to launch-ready, and why it lives inside one folder per client.

**Do this now:** read the two marks below, then look at the architecture picture and name, out loud, the three things that stop the agent.

## How I mark every part

I am going to explain the whole machine, including the parts we run internally that are not in your install. So every section carries one of two marks, and I will not blur them:

* **In the plugin:** it is in the member plugin. You install it, you can use it.
* **How we run it:** this is how we run campaigns ourselves. I explain it fully because it shows you why the plugin is built the way it is. It is not part of the member plugin, and I am not promising when or if it will be.
* **Coming:** it is being finished and I will not give a date.

If what you see in your install does not match a mark, that is worth an issue. [Flag an issue](#/l/705c31ded2) shows how.

**Do this:** when you read a part, write its mark next to it in a note: in the plugin, how we run it, or coming.

## Where you get it

**In the plugin.** The plugin is a private Legion repo. The install is three commands and a restart, in [Install the plugin and run setup](#/l/7eb0d53b19). Scrapers are a second, separate install. Updating is `git pull` plus a marketplace update, in [The skills and commands you'll use most](#/l/f9ac69482d).

Full walkthrough, setup and what's coming: [the GTM Orchestrator post](#/l/78fa091ef3)

**Do this:** run the three install commands from lesson 2 if you have not yet.

## What is inside it

![Everything the plugin touches: you, Claude Code, the plugin with its skills, rules and hooks, your client project folder, your tool server, the Legion knowledge connection and your provider accounts. Writes, spends and launches pass through hooks that wait for you.](img/f09d2607/a518ed3547444672b5070a37b57d0bc8.webp)

Everything the plugin touches: you, Claude Code, the plugin with its skills, rules and hooks, your client project folder, your tool server, the Legion knowledge connection and your provider accounts. Writes, spends and launches pass through hooks that wait for you.

Read the picture from the middle. Claude Code runs on your computer. The plugin gives it four kinds of thing:

* **Skills**: What it is: Playbooks the agent follows for one job; Example: `icp-onboarding`, `people-find`, `campaign-copywriting`; Mark: In the plugin
* **Commands**: What it is: Things you type with a slash; Example: `/gtm-orchestrator:setup`, `/gtm-orchestrator:research`; Mark: In the plugin
* **Rules**: What it is: Standing instructions the agent reads every session; Example: One question round at a time, no paid pull without your yes; Mark: In the plugin
* **Hooks**: What it is: Small programs that run on their own at set moments and can say no; Example: Block a launch without a receipt, freeze an approved brief; Mark: In the plugin, a subset. The full set is in [part 2](#/l/ac8ca1fce6)

The difference between a rule and a hook is the whole design. A rule is a request: the agent should do this. A hook is a lock: the action does not happen unless the condition is true. I put the money, sending and launch steps behind hooks because I do not trust an agent's good intentions with them, and neither should you.

**Outside the plugin, on purpose:**

* **Your tool server** connects your sending platform and CRM. Every write to them pauses for your yes. It opens day 0 in your Toolkit.
* **The Legion knowledge connection** is read-only lookups of proven plays. **Coming**, no date. Details in [Your knowledge base](#/l/529ff8dee2).
* **Your provider accounts** (list finders, people finders, verifiers) stay yours. The agent only ever sees the key's name. Setup, in lesson 2, shows how a key reaches the tool without touching a file or the chat.

**Do this:** type `/` and list the commands your install shows. Compare against the table above.

## The whole flow

![The flow from a brief to a launch-ready campaign in nine steps. The plugin stops at your approval of the idea, the two clean qualification rounds, the paid people pull and the copy rounds, and then stops at launch-ready.](img/f09d2607/5b5d2921b6914f62b812c0c4662313f3.webp)

The flow from a brief to a launch-ready campaign in nine steps. The plugin stops at your approval of the idea, the two clean qualification rounds, the paid people pull and the copy rounds, and then stops at launch-ready.

**In the plugin.** Each box is a skill. Each writes a file the next one reads, so you can stop on any day and come back. This is a short version of lessons 4 and 5, so here is only what the picture adds:

1. **Know the client** builds the client profile from the website, any exports and your call notes. Facts keep their source. Unknown stays unknown.
2. **Research** runs the research chain and tells you which steps are out of date. It reads the profile first and refuses to run without it.
3. **Offer** turns what you do into a few named offer cards.
4. **Pick the idea** writes 15 to 25 campaign ideas and stops. **You approve one idea and its name.** This is the first stop.
5. **Source the list** puts the growth signal first (hiring, new locations, new funding, rising ad spend), and uses the cheapest source first. Only misses go to the next source.
6. **Qualify** tunes a prompt on batches of 10 until you make no corrections two rounds in a row.
7. **Find the people** is the money step. It states provider, cost, number of companies and title filters, and waits for your yes.
8. **Copy and checks** writes two rounds of copy with you, checks spam and grammar, and plans one test.
9. **Launch-ready** is where the plugin stops. Nothing is uploaded, launched or sent without your own words.

Where this differs from how I run it: internally, a task tracker walks fifteen tasks behind these nine boxes and a launch has its own receipt. That is the next lesson.

**Do this:** write the nine boxes as a checklist at the top of one client's notes.

## Why you install it inside each client project

**In the plugin: the folder convention. How we run it: the contract, ledger and task list live in the same folder.** One project per client. The plugin saves its files in the folder you are in when you start Claude Code, so I start it in the client's folder every time.

![One folder per client: your workspace holds a folder for each client. Inside one client folder sit the profile, the research, the strategy and a campaigns folder with the brief, lists and a session log. How we run it, the contract, spend ledger and task list sit here too.](img/f09d2607/075e78822a9843d5a98954ad01f46c06.webp)

One folder per client: your workspace holds a folder for each client. Inside one client folder sit the profile, the research, the strategy and a campaigns folder with the brief, lists and a session log. How we run it, the contract, spend ledger and task list sit here too.

Why that matters, in four plain reasons:

1. **The profile is read first.** Every skill starts from that client's profile, so facts are never asked twice and never come from another client.
2. **Budget and history stay with the client.** Spend records and the log of what ran sit beside the work they belong to. When someone asks "what did we spend on this one?" the answer is in the folder.
3. **Approvals cannot cross over.** A launch approval is tied to one campaign in one session. It cannot cover the client next door.
4. **The hooks read the folder you are in.** The session log, the brief freeze and the rules cards look at where you are. Open Claude Code in the wrong folder and they do the wrong thing, or nothing.

What to do: one workspace folder, one subfolder per client, start Claude Code inside the client's subfolder, never in the parent. If you serve one client, you still do it, because the second one is coming.

**Do this:** inside your workspace run `mkdir <client-name>` for each client, then `cd <client-name>` and start Claude Code inside the one you are working on.

## Weak and good

Weak, then Good

* **One folder for every client, notes mixed together**: One folder per client, Claude Code started inside it
* **Starting Claude Code in your home folder "just to check something"**: Starting it in the client folder, every time
* **Believing a rule is a lock**: Knowing rules ask, hooks refuse
* **Assuming every box in the pictures ships**: Reading the mark on each part

## Post it

Copy

```
Lesson: How GTM Orchestrator works, part 1 (<link>)
The three things that stop the agent, in my words: <three lines>
My client folder layout: <workspace folder, then client folders>
A part I thought was in the plugin and is not: <one line, or "none">
```

## Before you move on

* **Marks:** you can name one part marked "in the plugin" and one marked "how we run it".
* **Folder:** Claude Code opens inside a single client's folder.
* **Rule vs hook:** you can say which one refuses.

## Agent prompt

Paste this into Claude Code after the plugin is installed.

Copy

```
Check my GTM Orchestrator install and client folders against part 1 of How
GTM Orchestrator works, one step at a time. Change nothing until I say yes.
Each part carries a mark: in the plugin, how we run it, or coming. Treat only
"in the plugin" parts as installed. Every write to my sending platform or
CRM through my tool server pauses for my yes, and you only ever see a key's
name, never its value.
1. Tell me which folder you started in. You should be inside one client's
   subfolder of my workspace, never the parent and never my home folder. If
   not, stop and tell me to cd into the client's folder and start Claude Code
   there.
2. Ask me whether I have run the three install commands from Install the
   plugin and run setup. If not, tell me to run them first.
3. Tell me to type / and list the commands my install shows. Compare them
   with the lesson's table: skills such as icp-onboarding, people-find and
   campaign-copywriting, and commands such as /gtm-orchestrator:setup and
   /gtm-orchestrator:research. If what I see does not match a mark, tell me
   it is worth an issue, filed the way Flag an issue shows.
4. Ask me for my clients. With my yes, run mkdir <client-name> in my
   workspace for each one that has no folder: one workspace folder, one
   subfolder per client, even if I serve one client.
5. With my yes, write the nine boxes as a checklist at the top of this
   client's notes:
   1 Know the client: facts keep their source, unknown stays unknown.
   2 Research: reads the profile first and refuses to run without it.
   3 Offer: a few named offer cards.
   4 Pick the idea: 15 to 25 ideas, then I approve one idea and its name.
   5 Source the list: growth signal first, cheapest source first, only misses
     go to the next source.
   6 Qualify: batches of 10 until I make no corrections two rounds in a row.
   7 Find the people: states provider, cost, number of companies and title
     filters, and waits for my yes.
   8 Copy and checks: two rounds of copy, spam and grammar checks, one test.
   9 Launch-ready: nothing is uploaded, launched or sent without my own words.
6. Ask me to name, in my own words, the three things that stop the agent, and
   to say which one refuses: a rule asks, a hook refuses.
Use no em dashes.
```

## Related

* [One agent loop before a swarm](#/l/46e04eb86c) (before this)
* [How GTM Orchestrator works, part 2](#/l/ac8ca1fce6) (next): contracts, budgets, the task graph, gates and hooks
* [Install the plugin and run setup](#/l/7eb0d53b19): the install
* [Flag an issue](#/l/705c31ded2): when what you see does not match what I said

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [How GTM Orchestrator works, part 2](#/l/ac8ca1fce6)

### Your knowledge base

Lesson id 529ff8dee2. Source: https://www.skool.com/legion/classroom/f857ae39?md=dcdd2631d6864eba95774d303cdd8cd9

Outcome: you have five sourced claims of your own saved where your agent can find them, and you know how to ask the Legion knowledge connection for a proven play once it is live for you.

**When you're done:** you have five sourced claims of your own saved where your agent can find them, and you know how to ask the Legion knowledge connection for a proven play once it is live for you.

**Do this now:** open your last ten replies and write down one thing they taught you about your market, in one sentence. Keep it. You will turn it into a claim below.

![Two knowledge bases: Legion's is read-only and comes to you through six tools; yours starts empty, you write to it, and each claim moves from emergent to validated to ground truth only after you check it.](img/f09d2607/3923c91f3f924146af31a6b462126829.webp)

Two knowledge bases: Legion's is read-only and comes to you through six tools; yours starts empty, you write to it, and each claim moves from emergent to validated to ground truth only after you check it.

## Two knowledge bases, two jobs

**Legion's:** read-only, curated by us. Your plugin connects to it as `legion-knowledge`. You ask, it answers with sources. **Yours:** private, on your computer, starts empty. The agent starts every session with no memory, so without yours last week's lesson is gone.

**Do this:** write your one-sentence lesson from the "Do this now" box into a note. It becomes claim one below.

## What is available today and what is coming

Your own knowledge base is a day-30 toolkit install. It has an API, a database and backups. It does not come with an MCP server, so you reach it through scripts or calls your agent makes with a token that only reaches one client. The Legion connection is coming and does not answer members yet, and I will not give a date. It ships inside the plugin, and it will answer once your member token is live. Your Legion member token is different from the one-client token for your own base. If `/mcp` shows it failed, the plugin keeps working and skills skip the lookup and say so. Until it answers, the by-hand steps in modules 3 and 5 stand in.

**Do this:** run `/mcp` now and note whether `legion-knowledge` shows connected or failed. Put the answer in your Post it.

## The Legion tools

Six tools, all read-only. Say what you want in plain words and the legion-knowledge skill picks the call.

* **`navigate`**: Use it when: You do not have an id yet. Tasks: `choose_data_source`, `understand_expert_method`, `infer_pain`, `build_pvp`, `find_play`, `find_recipe`; Example ask: "Find a recipe for a hiring signal from a public source"
* **`search`**: Use it when: You know your words; Example ask: "Search for how to read a funding signal"
* **`get`**: Use it when: A call returned an id and you want the whole record; Example ask: "Open that record"
* **`traverse`**: Use it when: You want what connects to it, one hop or two; Example ask: "What is next to this signal?"
* **`plays_for`**: Use it when: You know which fields you can supply and want plays that fit; Example ask: "Plays I can run with company name, careers page and headcount"
* **`consult`**: Use it when: You want how our experts think about a question; Example ask: "How do the experts handle a wrong-person reply?"

**Use it for the growth rule.** The recipe categories are `hiring`, `funding`, `tech_stack`, `ads`, `compliance_filings`, `permits_licences`, `procurement`, `reviews`, `web_changes`, `people_moves` and `other`. Ask `navigate` with `find_recipe` and one category to see how to find that growth signal. Each recipe has a status, `specified`, `run_once` or `measured`. Read that before you lean on it.

Rules of the road: the agent handles the release id it returns on the first call. Pains are inferred, not facts. Read the sources it cites. Store your token in your secrets manager, never paste it into the chat. I check this list myself before I lean on a recipe.

**Do this:** when it is live for you, ask: "Find a recipe for a hiring signal from a public source" and note the release id it returns.

## Your own: what a claim looks like

A useful claim is:

* **Atomic.** One claim, not a paragraph.
* **Scoped.** Where it applies. "In the manufacturer list I ran in October", not "everywhere".
* **Sourced.** Where it came from: a reply thread, a call note, a test. No source? Write "unknown" and keep it at the lowest trust.
* **Reviewed by you before the agent leans on it.** A wrong note gets repeated every time an agent reads it. New claims go in as a proposal. You promote the ones you checked.

Trust marks: **emergent** (a proposal), **validated** (you checked it), **ground truth** (you would bet on it).

**Do this:** check your first claim against all four bullets before you write the next four.

## A real claim

On one manufacturer campaign, the biggest reply type was "wrong person": 24 of 80 reply messages. As a claim:

Copy

```
Claim: Contacts chosen by company, not by who owns the problem, produce wrong-person replies.
Scope: manufacturer campaign, mid-October 2026, 2,329 contacted.
Source: reply tally, 24 of 80 reply messages were wrong person.
Trust: emergent (I counted once, one campaign)
Used for: people-find title filter
```

I save every lesson like this the same day. Now write five of your own in a plain text note in your workspace, using the same five lines. Use only what you saw in your replies, calls or tests. Do not invent a number you did not measure.

**Do this:** write five claims in your plain text note using the five lines above.

## Get them into the knowledge base

1. Install the knowledge base from the toolkit page and register one client. Follow its steps exactly.
2. Create a token for that client only. Never give your agent the operator token.
3. Ask the agent to write each claim as a note with its scope, source and trust, and to read back what it saved.
4. Search for one claim by a word in it. If it does not come back, the note did not save.
5. The calls behind this, from the toolkit page, with a made-up client: `POST /clients` to register `acme-test`, `POST /import` to save a claim, `GET /search?q=wrong+person` to find it again. Your agent makes them with the one-client token.
6. Nothing enforces "propose", so check the trust column after every save. Tell the agent, in your CLAUDE.md, to search the knowledge base first, to cite the claim it used, and to propose new claims rather than saving them as validated.

## Weak and good

Weak claim, then Good claim

* **"Short emails work better"**: "First emails of 50 to 90 words got more replies than 130+ words on my list, in two tests" (an example shape, use your own numbers)
* **No source**: Source named, or "unknown" with low trust
* **Saved as ground truth the day you thought of it**: Saved as emergent, promoted after you check

## Post it

Copy

```
Lesson: Your knowledge base (<link>)
One Legion call I ran (or "not live for me yet"): <tool and what I asked>
One claim I saved: <the claim, scope and source>
Trust I gave it, and why: <one line>
```

## Before you save

* **Source:** every claim names where it came from.
* **Scope:** every claim says where it applies.
* **Trust:** new claims start emergent.
* **Token:** the one-client token, kept out of chat and files.

## Agent prompt

Paste this into Claude Code in your workspace, with your last ten replies to hand.

Copy

```
Help me write and save five claims of my own, one step at a time.
1. Tell me to run /mcp and tell you whether legion-knowledge shows connected
   or failed. If it failed, keep going and skip the Legion lookup, and say so.
   Until it answers, the by-hand steps in modules 3 and 5 stand in.
2. Ask me for one thing my last ten replies taught me about my market, in one
   sentence. That is claim one.
3. Write each claim in five lines: Claim, Scope, Source, Trust, Used for.
   A claim is atomic (one claim, not a paragraph), scoped (where it applies,
   not "everywhere"), sourced (a reply thread, a call note, a test) and
   reviewed by me before you lean on it. No source: write "unknown" and keep
   it at the lowest trust. New claims start emergent. Use only what I saw in
   my replies, calls or tests. Do not invent a number I did not measure.
4. Check claim one against all four with me before you write the next four.
   Then save all five in a plain text note in my workspace.
5. Once I have installed the knowledge base from the toolkit page (following
   its steps exactly) and registered one client: use only a token for that
   one client, never the operator token. I store it in my secrets manager.
   Refer to it by name. Never ask me to paste it into the chat, never print
   it, and never write it into a file in my folder. Write each claim as a
   note with its scope, source and trust, and read back what you saved. Then
   search for each claim by a word in it. If it does not come back, the note
   did not save. Nothing enforces "propose", so check the trust column after
   every save.
6. Show me lines for my CLAUDE.md that tell you to search the knowledge base
   first, cite the claim you used, and propose new claims rather than saving
   them as validated.
7. Once legion-knowledge answers me: say what I want in plain words, keep the
   release id it returns on the first call, treat pains as inferred, not
   facts, cite the sources it gives so I can read them, and tell me each
   recipe's status
   (specified, run_once or measured) before we lean on it. I check it myself
   first. My Legion token stays in my secrets manager too, never in the
   chat.
Use no em dashes.
```

## Related

* [The skills and commands you'll use most](#/l/f9ac69482d) (before this)
* [One agent loop before a swarm](#/l/46e04eb86c) (next)
* [Research your market](https://www.skool.com/legion/classroom/be222f99): where claims from research come from
* [Replies to booked calls](https://www.skool.com/legion/classroom/60ddfad2): the replies you will mine

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [One agent loop before a swarm](#/l/46e04eb86c)

### How GTM Orchestrator works, part 2: contracts, budgets, the task graph, gates and hooks

Lesson id ac8ca1fce6. Source: https://www.skool.com/legion/classroom/f857ae39?md=092abdfc11f84995b06f823d673b7ef7

Outcome: you can explain what stops an agent from spending, widening a list or launching on its own, which of those protections are in your plugin, and which are how we run campaigns ourselves.

**When you're done:** you can explain what stops an agent from spending, widening a list or launching on its own, which of those protections are in your plugin, and which are how we run campaigns ourselves.

**Do this now:** write down the one thing you would be most afraid an agent did without asking. By the end of this lesson, find the lock that stops it.

Marks are the same as in [part 1](#/l/a9d338cef0): **In the plugin**, **How we run it**, **Coming**. I give dates for none of them.

Full walkthrough, setup and what's coming: [the GTM Orchestrator post](#/l/78fa091ef3)

## The campaign contract

**How we run it.** The contract is not in the member plugin today.

Internally, every campaign has one contract written the moment I approve the idea and its name. It holds who we contact (the segments), the offer angle, the merge fields, which paid enrichments are allowed, and the spend ceiling.

![How we run it: the contract goes from idea to written to frozen to running to launched. Re-running with different content is refused. A change is something I do on purpose. After launch a change is a revision that reopens only the affected tasks.](img/f09d2607/5fe1e392d511456bb03b9e87839c6784.webp)

How we run it: the contract goes from idea to written to frozen to running to launched. Re-running with different content is refused. A change is something I do on purpose. After launch a change is a revision that reopens only the affected tasks.

**Why it is frozen.** An agent working on its own gets creative. It widens a list because that "helps", it adds a paid enrichment because it is "useful", it spends a little over because the answer was close. None of that is malice. All of it is drift. The contract is the yardstick every gate compares against, so the answer to "can I run this paid step?" is never a feeling. It is a check against what I approved.

How freezing works in plain terms: when the contract is written, an unchangeable copy is saved with a fingerprint. If anything tries to write a different contract for the same campaign, it is refused rather than overwritten. To change it I edit it on purpose and state the new number myself. After a launch, a change becomes a revision on its own branch that reopens only the tasks it touches.

**What is in the plugin instead.** The brief. Once a campaign exists, the plugin's guard hook (`campaign-guardrail.mjs`) refuses edits to its `brief.md`, because an existing brief means the campaign was already approved. The agent cannot quietly rewrite what you approved.

A **brief** says what you decided. A **contract** says what you decided and what the machine is allowed to do about it. If you are not on the internal system, write your own one-page contract in the brief: segment, offer line, allowed paid sources, spend limit. The agent reads it, and you hold it to it.

**Do this:** add four lines to your brief now: segment, offer line, allowed paid sources, spend limit.

## Budget controls

![Nothing paid runs until the money question is answered. The plugin states provider, cost, companies and title filters. You say yes this turn. Cheapest source first. Every spend is written to a ledger. How we run it adds a per-campaign ceiling and a dry run.](img/f09d2607/f23c9e1e11c1411f8cde9eae1a3a431d.webp)

Nothing paid runs until the money question is answered. The plugin states provider, cost, companies and title filters. You say yes this turn. Cheapest source first. Every spend is written to a ledger. How we run it adds a per-campaign ceiling and a dry run.

**In the plugin:**

1. **The paid-pull rule and its hook.** `rules-card-people.mjs` prints the paid-pull rule at the start of every session and every sub-agent, so the agent cannot forget it. Before any paid people pull it must state provider, estimated cost, number of companies and title filters, then wait for your explicit yes in that same turn. "Continue" does not count.
2. **Belt and suspenders for scripts.** A script that does a paid pull also needs a flag on the command and `GTM_AUTHORIZE_PEOPLE_FIND=1` set for that one run, never globally.
3. **The cost waterfall.** Cheapest source first, and only the rows it misses go to the next source. For people it is two steps: the first finder, then the second only for companies the first left short. Never send the whole list to the expensive source. Each step is a separate cost you can see, so I say "cost per waterfall step" and not one total.
4. **The spend ledger.** Every paid call is appended to a local record as it happens, and the record can be added up at any time. This is how a script you ran by hand still shows up in the total. The plugin ships this ledger code.
5. **Your tool server pauses every write** until you approve it. It opens day 0 in your Toolkit.

**How we run it:**

1. **A per-campaign ceiling** in the contract. It is per campaign, not per run. A paid call that would push the total over the ceiling is refused before anything is recorded. Exactly at the ceiling passes.
2. **A one-time cost check** before the first paid call of a run. It also checks that the named enrichment is on the contract's allowed list. An empty allowed list approves nothing.
3. **A stop and an acknowledgement.** If either check fails, the run stops and asks me. My yes covers that exact call only. If the projected spend, the ceiling or the enrichment changes, the yes resets.
4. **A dry run** shows the plan with provider, units, filters and estimated cost, and any attempt to spend during it is blocked.
5. **The agent can never raise a ceiling.** A higher number exists only once I state it.

If you want the ceiling without the machinery, write it in your brief and put it in your CLAUDE.md as a rule: "Never run a paid step that would take total spend past this number. Ask me." The ledger gives you the total to check against.

**Do this:** paste into your CLAUDE.md: "Never run a paid step that would take total spend past <your number>. Ask me first."

## The task graph and its dependencies

![How we run it: nine groups of the fifteen tasks in a chain, each blocked by the one before. Strategy, copy, people and launch wait for my confirmation, the others advance on a passing check or tell me.](img/f09d2607/618674541e0d4d8c8a6c446921a06079.webp)

How we run it: nine groups of the fifteen tasks in a chain, each blocked by the one before. Strategy, copy, people and launch wait for my confirmation, the others advance on a passing check or tell me.

**How we run it.** The task tracker (we call it Task Axi) is not in the member plugin today. It is a plain-text backlog kept with each campaign. It tracks work items and holds, never agents, and it survives a restart or a long session because it lives on disk and in git, not in the chat.

At the start of a campaign it creates fifteen tasks. Each is **blocked by the one before**, so exactly one is ready at a time, and the tracker's "ready" list shows the frontier. A task cannot start until the one it depends on is complete, and it has a status: ready, in flight, completed, held for a decision, or blocked by its dependency.

Each task has a gate mode:

* **Auto**: What happens: Advances when its check passes; Where I use it: Company information, filters, email checks
* **Notify**: What happens: Advances and tells me what it found; Where I use it: Sourcing the list, qualification, creating the campaign in the sending platform
* **Confirm**: What happens: Stops until I say go; Where I use it: The idea, the copy direction, the paid people pull, a failed list grade, the launch

The chain, in the order it runs: strategy, copy, source the list, company information, deterministic filters, ICP qualification, people filters, find people, missing-people escalation, employment validation, email waterfall, campaign enrichments, final list checks, create the campaign, launch.

Honest caveat. When I last documented it, this fifteen-task flow was built and tested but had not yet been run on a live campaign. Treat it as a design I am proving, not a promise that it is flawless.

**What you do without it.** The same order exists as a checklist in your own notes. The nine stops in [lesson 5](#/l/47cc36b9aa) are the confirm gates. Write the nine steps at the top of each client's notes and tick them. A checklist you tick is a task graph with one worker.

**Do this:** copy the nine steps from lesson 5 into a checklist file for your next campaign and tick them as you go.

## Review gates and launch receipts

**In the plugin, a rewritten version of the launch gate and its receipt.**

1. You type `launch approved` on its own line. Not mid-sentence. If more than one campaign is open, say which one: `launch approved for <client>/<campaign>`.
2. A hook that reads your real prompt issues a **receipt**. The receipt is tied to this session, this campaign and every campaign id in your sending platform that it should cover. It expires after one hour.
3. The launch command is only allowed if a receipt exists. The guard hook marks it used before the launch runs. **Single use**: a failed or interrupted launch needs a fresh `launch approved`.
4. If the guard cannot read campaign state, it says no.
5. After a launch, the agent re-reads every campaign id from the sending platform and calls it done only when all report live. "I've launched" never issues a receipt. It only starts verification.
6. The agent can never create or edit the receipt by hand. Your words are an authorization. Only what it observes in the platform is proof.

Two things to know. First, the gate fires on writes through the tool server, and it expects that server to be registered under the fixed name `gtm-tools`. A server registered under another name would skip the gate, so setup uses that name. Second, **a small change** on a campaign that already launched (same audience, volume, sending identity, copy and schedule, read back unchanged) needs no new approval. It is reported after.

Other review gates in the plugin: the spam and grammar check on your copy, a reading-level check, and a completeness floor so a list with missing key fields does not get uploaded. The list-quality scorecard that blocks an F is **how we run it**.

**Do this:** when you are launch-ready, type `launch approved` on its own line, naming the campaign. Test the refusal first: ask for a launch with no approval and watch it stop.

## The hooks, all of them

Hooks are small programs that run at fixed moments (session start, before a tool runs, after it runs, when you press enter, when a turn ends). Here is each one and what it protects.

* **`rules-card-people.mjs`**: When it runs: Session and sub-agent start; What it protects: The paid-pull rule is always in front of the agent; Mark: In the plugin
* **`rules-card-launch.mjs`**: When it runs: Session and sub-agent start; What it protects: The launch rule is always in front of the agent; Mark: In the plugin
* **`campaign-guardrail.mjs`**: When it runs: Before a tool runs; What it protects: Frozen brief, launch needs a receipt; Mark: In the plugin
* **`campaign-state.mjs`**: When it runs: When you press enter; What it protects: Turns your `launch approved` into a receipt; Mark: In the plugin
* **`campaign-launch-authorization.mjs`**: When it runs: Library for the two above; What it protects: Issues and consumes receipts: session-bound, single use, one hour; Mark: In the plugin
* **`campaign-edit-recorder.mjs`**: When it runs: After a tool runs; What it protects: Records which campaign files were edited. Never blocks; Mark: In the plugin
* **`campaign-session-log.mjs`**: When it runs: End of a turn; What it protects: Appends a line per turn to a local log of what ran; Mark: In the plugin
* **`plugin-readonly.mjs`**: When it runs: Before a tool runs; What it protects: Stops edits to the plugin's own files in your project; Mark: In the plugin
* **`ruff-on-edit.mjs`**: When it runs: After a tool runs; What it protects: Lints Python the agent edits, informational; Mark: In the plugin, optional
* **`skill-usage-ledger.mjs`**: When it runs: After a tool runs; What it protects: A local file of which skills ran. Never leaves your machine; Mark: In the plugin, with a disclosure
* **Error ledger**: When it runs: End of a turn; What it protects: Publishes errors to our issue tracker; Mark: How we run it
* **Merge guard**: When it runs: Before a merge; What it protects: Our own pull-request checks; Mark: How we run it
* **Status bar (two hooks)**: When it runs: Session start and after tool runs; What it protects: Shows the task tracker's frontier; Mark: How we run it

What a hook can do, so you do not over-trust it: it can allow, deny or add context. It cannot read your mind. If a hook is not installed, or the tool server is registered under a different name, the protection is off and nothing tells you loudly. That is why setup ends with a check.

**Do this:** run `/hooks` in Claude Code and tick each hook in the table that shows up in your install.

## Weak and good

Weak, then Good

* **"The agent knows not to overspend"**: A paid-pull rule, a hook that shows it, a ledger you can read
* **Editing the brief after approval**: The guard refuses it. A change is a deliberate edit that you note
* **A launch because you said "go ahead" mid-sentence**: `launch approved` on its own line, a receipt, then a read-back
* **Believing a gate works without testing it**: Trying a launch with no receipt once, on purpose, and watching it refuse

## Post it

Copy

```
Lesson: How GTM Orchestrator works, part 2 (<link>)
The lock I found for my biggest fear: <the hook or rule and what it does>
My spend limit and where it is written: <number, file or CLAUDE.md>
One gate I tested on purpose: <what I tried, what happened>
```

## Before you rely on it

* **Paid pull:** you have seen the rule appear and refuse a paid step without your yes.
* **Ledger:** you know where the spend record lives and can add it up.
* **Brief:** editing an existing brief is refused.
* **Launch:** you tried it with no receipt and it refused.
* **Marks:** nothing you rely on is a "how we run it" part.

## Agent prompt

Paste this into Claude Code in the client's folder, before your next campaign.

Copy

```
Set up my own locks from part 2 of How GTM Orchestrator works, one step at a
time. Show me each change before you make it. Nothing I rely on may be a
"how we run it" part; only "in the plugin" parts are installed.
1. Ask me for the one thing I would be most afraid an agent did without
   asking. At the end, name the lock in this lesson that stops it.
2. Add four lines to my brief: segment, offer line, allowed paid sources,
   spend limit. If the plugin's guard refuses the edit because the campaign
   already exists, do not work around it. Tell me, and I make the change on
   purpose.
3. Add this to my CLAUDE.md with my number: "Never run a paid step that would
   take total spend past <my number>. Ask me first." You can never raise
   that number. A higher one exists only once I state it.
4. The paid-pull rule: before any paid people pull, state the provider,
   estimated cost, number of companies and title filters, then wait for my
   explicit yes in that same turn. "Continue" does not count. A script that
   does a paid pull also needs its flag on the command and
   GTM_AUTHORIZE_PEOPLE_FIND=1 set for that one run, never globally.
   Cheapest source first, and only the rows it misses go to the next source.
   Never send the whole list to the expensive source. Tell me the cost per
   waterfall step, not one total. My tool server pauses every write until I
   approve it. My copy goes through the plugin's spam and grammar check and
   reading-level check, and a list with missing key fields does not get
   uploaded.
5. Tell me where the spend ledger lives and add it up.
6. Copy the nine steps from Run the flow: from the list to launch-ready into
   a checklist file for my next campaign, so I can tick them as I go.
7. Tell me to run /hooks and tick each hook in the lesson's table that shows
   up in my install. If a hook is missing, or the tool server is not
   registered as gtm-tools, tell me that protection is off.
8. Tell me to check that the paid-pull rule appears and refuses a paid step
   without my yes, and that editing an existing brief is refused. Then tell
   me to test the launch refusal: I ask for a launch with no approval
   and we watch it stop. Never create or edit a receipt yourself. A launch
   needs me to type launch approved on its own line, naming the campaign if
   more than one is open. The receipt is tied to this session, this campaign
   and every campaign id in my sending platform that it should cover,
   expires after one hour and is single use: a failed or interrupted launch
   needs a fresh launch approved. If campaign state cannot be read, the
   answer is no. After a launch, re-read every campaign id from the sending
   platform and call it done only when all report live. "I've launched"
   only starts verification. A small change on a launched campaign (same
   audience, volume, sending identity, copy and schedule, read back
   unchanged) needs no new approval and is reported after.
Use no em dashes.
```

## Related

* [How GTM Orchestrator works, part 1](#/l/a9d338cef0) (before this)
* [Flag an issue](#/l/705c31ded2) (next)
* [Let an agent do the safe fixes](#/l/95294914b2): the four tests and the small-change rule
* [Run the flow: from the list to launch-ready](#/l/47cc36b9aa): the paid pull and the launch in the flow

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Flag an issue](#/l/705c31ded2)

### Flag an issue

Lesson id 705c31ded2. Source: https://www.skool.com/legion/classroom/f857ae39?md=43416c58186a40f2991c3de94c4f2c48

Outcome: you can report a problem with the plugin in a way that someone can fix without asking you three follow-up questions, and without leaking a key or a client's data.

**When you're done:** you can report a problem with the plugin in a way that someone can fix without asking you three follow-up questions, and without leaking a key or a client's data.

**Do this now:** next time something looks wrong, stop and run the three checks below before you type a word of the report.

## Where it goes

**Pending.** The place for plugin problems is the issues page of the plugin's repository, the same private repo you cloned the plugin from. I am confirming it is switched on for members, so until I say so, post it in the pinned Questions post in the [Legion community](https://www.skool.com/legion) with the template below, and I will move it over. When the issues page is on, I will replace this paragraph and the template stays the same.

**Do this:** open the pinned Questions post in the Legion community and bookmark it.

## Three checks before you report

1. **Is it up to date?** `git pull` inside the plugin folder, `/plugin marketplace update gtm-orchestrator`, restart Claude Code. Many problems are already fixed.
2. **What does setup say?** Run `/gtm-orchestrator:setup check`. A tool shown as skipped or failed is the answer to half of all reports.
3. **Does it happen twice?** Run the same thing again in a fresh session. If it only happened once, say so, it is still worth a report, but say so.

## What to include

A good report has six things. The first three get it fixed fast.

1. **What you did,** in order, as the commands or the words you typed.
2. **What you expected.**
3. **What happened instead,** the exact message if there was one.
4. **Which part:** the skill or command name, and the mark from [part 1](#/l/a9d338cef0) if you think it is a part that should be in the plugin and is not.
5. **Your setup:** plugin version, Claude Code version (`claude --version`), your operating system, and what `/gtm-orchestrator:setup check` printed, tool by tool.
6. **What you already tried.Do this:** copy the template below into a note and keep it open while you reproduce the problem.

## What to leave out

* **No keys, tokens or passwords.** If a key appears in what you paste, replace it with `<key>` and rotate it if it went anywhere public.
* **No client or lead data.** Replace person and company names, email addresses and phone numbers with placeholders. A report does not need a real name to show a bug.
* **No full transcripts.** Paste the few lines around the problem.
* **No screenshots with account pages in them.** Crop to the error.

**Do this:** search your draft for `key`, `@` and any company or person name, and replace each with a placeholder.

## The template

Copy this. Fill it in. It is the same whether it goes to the issues page or the community post.

Copy

```
Title: <the part, and the symptom, in one line>

What I did:
1. <step>
2. <step>

What I expected: <one line>

What happened: <one line, then the exact message in a code block>

Which part: <skill, command or hook name>
Plugin version: <x>   Claude Code: <x>   OS: <x>
Setup check: <tool: connected / skipped / failed, one per line>

Tried already: <one line>
Happens: <every time / sometimes / once>
Redacted: yes (no keys, no names, no emails)
```

## A weak report and a good one

Weak, then Good

* **"people-find is broken"**: "people-find stopped after 40 of 120 companies with 'rate limited'; second provider was skipped. Setup check: first finder connected, second skipped"
* **Pastes a full transcript with real emails in it**: Pastes six lines and replaces names with placeholders
* **No version**: Plugin version, Claude Code version, OS
* **"Can you add X?" mixed into a bug**: Two reports: one bug, one request

If it is a request, not a bug, start the title with `Request:` and say what you are trying to do, not just the feature you imagine.

## Post it

Use the template above. Link your report here so the next person can find it.

Copy

```
Lesson: Flag an issue (<link>)
My report: <link or title>
What I left out on purpose: <one line>
```

## Before you send it

* **Up to date:** you pulled and restarted first.
* **Reproduced:** it happened again or you said it did not.
* **Redacted:** no keys, names, emails or phone numbers anywhere in it.
* **Complete:** the six parts are all there.

## Agent prompt

Paste this into Claude Code when something in the plugin looks wrong. Post nothing yourself.

Copy

```
Help me report a plugin problem. Draft it for me to post. Post or send
nothing.
1. Before a word of the report, run the three checks with me:
   - Up to date: git pull inside the plugin folder, then tell me to run
     /plugin marketplace update gtm-orchestrator and restart Claude Code.
   - Setup: tell me to run /gtm-orchestrator:setup check and paste what it
     printed, tool by tool.
   - Twice: tell me to run the same thing again in a fresh session. If it
     happened only once, the report says so.
2. Ask me for the six parts: what I did, in order, as the commands or words
   I typed; what I expected; what happened instead, with the exact message;
   which part (skill, command or hook name, and its mark from part 1 if I
   think it should be in the plugin and is not); my setup (plugin version,
   claude --version, my operating system, the setup check tool by tool);
   and what I already tried.
3. Fill the template from this lesson with my answers. Title: the part and
   the symptom in one line. If it is a request, not a bug, start the title
   with "Request:", say what I am trying to do, and keep it out of the bug
   report.
4. Leave out keys, tokens and passwords. If a key appears in what I paste,
   replace it with <key> and tell me to rotate it if it went anywhere
   public. Replace person and company names, email addresses and phone
   numbers with placeholders. Keep only the few lines around the problem,
   not a full transcript. Remind me to crop any screenshot to the error,
   with no account pages in it.
5. Search the draft for "key", "@" and any company or person name, and
   replace each with a placeholder. Then show me the draft.
6. Until the issues page is switched on for members, it goes in the pinned
   Questions post in the Legion community.
Use no em dashes.
```

## Related

* [How GTM Orchestrator works, part 2](#/l/ac8ca1fce6) (before this)
* [Install the plugin and run setup](#/l/7eb0d53b19): the setup check
* [Connect the Legion MCP](#/l/0fa6df66bc) (next)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Connect the Legion MCP](#/l/0fa6df66bc)

### Connect the Legion MCP

Lesson id 0fa6df66bc. Source: https://www.skool.com/legion/classroom/f857ae39?md=495a72d77c584339b6a26b0b8364ffa8

Outcome: your Claude Code is connected to the Legion Knowledge server with your own token, /mcp shows it connected, and one read-only call has come back with sources.

**When you're done:** your Claude Code is connected to the Legion Knowledge server with your own token, `/mcp` shows it connected, and one read-only call has come back with sources.

**Do this now:** open [knowledge.joinlegion.io/connect](https://knowledge.joinlegion.io/connect) in your browser and keep the tab open. You will come back to it in step 1.

## What it is, in one paragraph

The Legion MCP is a server that gives your agent a searchable knowledge graph of how to find and use growth signals, how experts think about a problem, and which plays fit the data you have. It is read-only. Your agent asks, it answers with sources, and it never writes to anything of yours. It is separate from your own private knowledge base in [Your knowledge base](#/l/529ff8dee2): that one starts empty and you fill it. This one is ours, and it comes filled.

## What is live today and what is coming

**Live when I checked on 2026-10-23:** the connect page loads, and the server at `https://knowledge.joinlegion.io/mcp` answers and refuses any call that has no token. That is the right behavior.

**Not confirmed:** the email step. I did not submit the form, because submitting it sends a real email. If you submit your email and the page says **Member connections are not ready yet. Please try again later**, link delivery is switched off for now. That is the part still coming, and I will not give a date. Everything else in this lesson works the moment your link arrives.

**Coming, not in this lesson:** an `/ask-mitch` tool that answers from my own lessons and posts, and a daily refresh of what the server knows. Neither is live. If you run `tools/list` and do not see them, that is why.

**Do this:** note in your Post it whether the page let you send a link or told you to try later.

## Who gets a token

Paid Legion members. The server checks your Skool membership every time you connect, not once. Three things to know:

* **One token per person.** Asking for a new one cancels the old one when you reveal the new one.
* **If you cancel your membership,** access ends about five days after your next payment would have been due, not five days after you click cancel.
* **Free or lapsed members** do not get a link. The page says the same thing to everyone, so it never tells a stranger who is a member.

## Step 1: ask for your link

1. On the connect page, enter the email address on your Skool membership. A different email will not match.
2. Click **Send my link**. You see the same message whether or not the address matched. If you are a paid member, a link arrives from `knowledge@joinlegion.io`.
3. Open the email. **The link works for ten minutes and once.** An email scanner or a second click can burn it, so open it yourself, in your own browser, and do the next step straight away.
4. You can ask again. Asking again replaces the pending link.

Limits: five requests per email address per hour. If it never arrives, check spam, then ask once more. The email contains a link, never the token itself.

**Do this:** request the link now and open it within ten minutes.

## Step 2: reveal the token once, and store it

1. On the link page, click **Reveal my token**. Your token appears **once**.
2. Copy it into your secrets manager now. If you closed the tab without saving it, go back to step 1. A new token replaces the old one.
3. Store it under the name `LEGION_KNOWLEDGE_TOKEN`. That is the name the server and the plugin expect.

**Treat the token like a password.** Never paste it into a chat with your agent, a Skool post, a screenshot, a repo or a shared doc. If you do, request a new link at once: revealing a new token cancels the leaked one. In your Post it, write "token stored", never the token.

**Do this:** save the token as `LEGION_KNOWLEDGE_TOKEN` in your secrets manager.

## Step 3: add it to Claude Code

The server address is:

Copy

```
https://knowledge.joinlegion.io/mcp
```

If you installed the gtm-orchestrator plugin in [Install the plugin and run setup](#/l/7eb0d53b19), it already knows this address and reads your token from `LEGION_KNOWLEDGE_TOKEN`. Put the variable where your plugin reads secrets, restart Claude Code, and skip to step 4.

If you are not using the plugin, add the server by hand. In a terminal, with the variable set in that terminal:

Copy

```
claude mcp add --transport http legion-knowledge https://knowledge.joinlegion.io/mcp --header "Authorization: Bearer $LEGION_KNOWLEDGE_TOKEN"
```

That is Claude Code's standard way to add a remote server that needs a bearer token. Other agents have their own setting for it; all of them need the same two things, the address above and your token sent as a bearer token.

Do not type the token into the command by hand where it ends up in your shell history. Load it from your secrets manager into the variable first, then run the command.

**Do this:** add the server, then restart Claude Code in your workspace folder.

## Step 4: prove it works

1. In Claude Code, type `/mcp`. `legion-knowledge` should show as connected. If it shows failed, see the table below.
2. Ask in plain words:

Copy

```
Use the Legion knowledge server to list the experts in the current release, with their topics, and tell me the release id.
```

1. The agent should call `list_experts` and answer with a list and a release id. Write the release id in your Post it. It names the exact published version your answers came from.

* **`/mcp` says failed, or the error says 401**: What it means: The server refused the token. The same answer covers a missing token, a mistyped one, a replaced one, or no current paid membership, so it never tells a stranger which; What to do: Check `LEGION_KNOWLEDGE_TOKEN` is set in the terminal that started Claude Code. If you asked for a newer link since, the old token is dead: reveal a fresh one. If it still fails, check the Skool email you used and ask in the Questions post.
* **429, "rate limit exceeded"**: What it means: You or your agent called it too fast; What to do: Wait the number of seconds it gives. Ask for fewer calls at once.
* **503, "request unavailable"**: What it means: The server could not check your access just then; What to do: Try again in a minute.
* **The page says Member connections are not ready yet**: What it means: Link delivery is off; What to do: Try again later. The by-hand steps in modules 2 to 6 still work.
* **`list_experts` works but a search comes back empty**: What it means: The release does not cover your topic; What to do: That is an honest answer, not a bug. See [Get the most out of the Legion MCP](#/l/4d96a2646c).

**Do this:** run the `list_experts` prompt and write the release id in your Post it.

## Post it

Copy

```
Lesson: Connect the Legion MCP (<link>)
Did the connect page send me a link, or say try later: <which>
/mcp shows legion-knowledge as: <connected or failed>
Release id from list_experts: <id>, or "not connected yet"
Token stored in my secrets manager: <yes>
```

## Before you move on

* **Token:** stored under `LEGION_KNOWLEDGE_TOKEN`, never pasted into a chat.
* **Connected:** `/mcp` shows `legion-knowledge` connected.
* **Proof:** you have a release id from a real call.
* **Read-only:** you know this server cannot change anything of yours.

## Agent prompt

Paste this into Claude Code once your token is stored. Steps 1 and 2 happen in your browser and your secrets manager, not in the chat.

Copy

```
Help me connect the Legion MCP, one step at a time.
Never ask me for the token and never print it. If I paste it into this chat,
stop and tell me to request a new link at once, because revealing a new
token cancels the leaked one.
1. Ask me whether I requested my link on the connect page with the email on
   my Skool membership and opened it myself within ten minutes (it works
   once). Limit: five requests per email address per hour. If it never
   arrived, check spam, then ask once more. If the page said "Member
   connections are not ready yet", link
   delivery is off: tell me to try again later, and that the by-hand steps
   in modules 2 to 6 still work. Stop there.
2. Ask me whether I revealed the token and stored it in my secrets manager
   under LEGION_KNOWLEDGE_TOKEN. If I closed the tab without saving it, I go
   back to step 1.
3. If I use the gtm-orchestrator plugin, it already knows the address and
   reads LEGION_KNOWLEDGE_TOKEN: tell me to put the variable where my plugin
   reads secrets and restart Claude Code. If not, tell me to load the token
   from my secrets manager into the variable in a terminal first, then run:
   claude mcp add --transport http legion-knowledge
   https://knowledge.joinlegion.io/mcp --header "Authorization: Bearer
   $LEGION_KNOWLEDGE_TOKEN"
   Never type the token into the command by hand. Then restart Claude Code
   in my workspace folder.
4. Tell me to type /mcp. legion-knowledge should show connected.
5. Use the Legion knowledge server to list the experts in the current
   release, with their topics, and tell me the release id.
6. If it fails, use the lesson's table: failed or 401, check
   LEGION_KNOWLEDGE_TOKEN is set in the terminal that started Claude Code,
   reveal a fresh token if I asked for a newer link since, then check the
   Skool email I used and ask in the Questions post. 429, wait the seconds
   it gives and make fewer calls at once. 503, try again in a minute. An
   empty search when list_experts works is an honest answer, not a bug.
7. Write my Post it lines for me to fill: link sent or try later, /mcp
   status, the release id, and "token stored", never the token.
Use no em dashes.
```

## Related

* [Your knowledge base](#/l/529ff8dee2): the private one you fill, and the Legion tools in short
* [Install the plugin and run setup](#/l/7eb0d53b19): where the plugin reads the same token
* [Get the most out of the Legion MCP](#/l/4d96a2646c) (next)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, with the token removed, so the answer helps everyone.

Next: [Get the most out of the Legion MCP](#/l/4d96a2646c)

### Get the most out of the Legion MCP

Lesson id 4d96a2646c. Source: https://www.skool.com/legion/classroom/f857ae39?md=11665c484cc74836b4ceb3df9cf8a493

Outcome: you have run the Legion MCP on four real jobs (copy, research, a list and a reply), you know which of the seven tools your agent is calling, and you have saved one sourced claim from it.

**When you're done:** you have run the Legion MCP on four real jobs (copy, research, a list and a reply), you know which of the seven tools your agent is calling, and you have saved one sourced claim from it.

**Do this now:** check `/mcp` still shows `legion-knowledge` connected. If not, finish [Connect the Legion MCP](#/l/0fa6df66bc) first.

## What it is good for, and what it is not

**Good for:** finding how an expert method works, which public data shows a growth signal, which plays fit the fields you have, and what several experts say about a question, with sources you can open.

**Not good for:** facts about your market, your list or your replies. It does not know them. It holds our knowledge and the experts' recorded positions. You bring the facts.

**The habit that gets the most out of it:** ask it a question with your own facts in the prompt, make it cite, then test the answer on your data. The server gives you a starting point and a source, never a verdict.

**Do this:** write one sentence in your notes: "The Legion MCP knows X. I bring Y." Fill in X and Y.

## The seven tools in plain words

You never have to name a tool. Say what you want and your agent picks the call. But knowing the tools tells you what to ask for, and which one to blame when an answer is thin. All seven only read.

* **`list_experts`**: It is for: Who is in the current release, their topics, and how many verified excerpts each has; Ask it like this: "Who is covered on pricing and offers?"
* **`consult`**: It is for: A question for the expert panel. Returns each relevant expert's recorded stance, short linked quotes, where experts agree or disagree, which experts have no coverage, and any recipes or plays that apply; Ask it like this: "How do the experts approach a cold offer for a low-trust market?"
* **`search`**: It is for: Your own words, across the whole graph. Can filter by kind (a play, a signal, a pain, a recipe, a quote, and so on) or by one expert; Ask it like this: "Search for how to detect a company that is hiring for the role we sell to"
* **`get`**: It is for: The full record behind an id a call returned. Layers L0 to L4 run from the short overview to the source card; Ask it like this: "Open that record, and show me the source it cites"
* **`traverse`**: It is for: What is connected to a record, one or two hops: a signal to its pain to the play that addresses it; Ask it like this: "What does this signal connect to?"
* **`navigate`**: It is for: An entry point when you have no id yet. Six tasks: `choose_data_source`, `understand_expert_method`, `infer_pain`, `build_pvp`, `find_play`, `find_recipe`; Ask it like this: "Find a recipe for a funding signal from a public source"
* **`plays_for`**: It is for: Plays that fit the fields you can supply. Tells you which fields you are still missing; Ask it like this: "I have company name, careers page and headcount. Which plays can I run?"

Two things to know about what comes back:

* **The release id.** The first call returns the id of the published version you are reading. Your agent should reuse it on every later call so the whole conversation reads one consistent version. Ask it to tell you the id.
* **Sources.** Answers about an expert carry a record id and a public link or locator. If a claim has no source, do not use it.

**Do this:** ask your agent "Which Legion tool did you just use, and what release id?" after any answer, to see the habit.

## Four jobs, with prompts

Paste these, then replace the angle brackets with your own facts. Each prompt does three things on purpose: it gives the server your facts, it asks for sources, and it tells the agent what to do when the server has nothing.

### 1. Copy: pull a proven angle before you draft

Copy

```
I am writing the first email for <segment> selling <offer in one line>. Use the Legion knowledge server. Ask consult how the experts approach an offer like this, then give me:
1. The two or three angles they recorded, each with its source link and release id.
2. Where they disagree, and what that means for my segment.
3. Which one you would test first and why.
Do not write the email yet. If the server has no expert coverage of this, say so and stop.
```

Then write the email in [Write the copy](https://www.skool.com/legion/classroom/39acafba) with the angle you chose. The server picks the angle. It does not write your email, and it knows nothing about your offer until you tell it.

### 2. Research: find the growth signal and how to read it

Copy

```
My segment is <segment>. Use the Legion knowledge server. Use navigate with find_recipe for the category that fits <hiring, funding, tech_stack, ads, compliance_filings, permits_licences, procurement, reviews, web_changes or people_moves>. For each recipe, tell me the source type (public, vendor or member_subscription), its verification status, and the fields it needs. Then traverse one hop to the pain it implies. Mark every pain as inferred, not fact.
```

Read the verification status before you lean on a recipe. It runs `specified_not_run` (written, never run), `ran_once` or `measured`. A recipe that was never run is a hypothesis.

### 3. Lists: match plays to the fields you have

Copy

```
These are the fields I can get for every company in my list: <field names from your CSV>. My segment is <segment>. Use plays_for with those fields. Show me each play, its readiness, and the fields I am missing. Then tell me the cheapest missing field to add and where a public source for it is.
```

`plays_for` returns one of three readiness states: ready to evaluate, missing inputs, or incomplete chain. It also always says `signal_satisfied: unknown`. That is deliberate: **having a field does not prove the signal is true for a company.** Test the play on 20 rows by hand before you run it on a list. It is the same rule as [stress-testing your offer on 100 companies](#/l/e97cc7df69): small batch by hand first.

### 4. Replies: see how the experts handle the objection you actually got

Copy

```
My prospect replied: "<paste the reply with names and company removed>". Use the Legion knowledge server. Ask consult how the experts approach this kind of objection. Give me their recorded stances with links, say which experts have no coverage, and then draft three short replies in my voice that apply the most-agreed stance. Mark which parts come from the server and which are your own drafting.
```

Remove the prospect's name, email and company before you paste any reply. The server does not need them and you should not send them. Read the reply yourself before you send anything. Your agent drafts, you send. Nothing in this server sends.

**Do this:** run all four prompts once with your own segment and write the release id from each in your Post it.

## Three thinking prompts that are built in

The server ships these three thinking prompts, so you get them with no install. In Claude Code they appear when you type `/` as `/mcp__<server-name>__<prompt>`. Type `/mcp` to see your server's name.

Prompt, then What it does

* **`brainstorm`**: You give it a problem. It consults a panel of up to three experts, sets their recorded positions against each other, pressure-tests your plan, and ends with a cited synthesis and three next steps
* **`teach`**: You name a concept. It teaches it one short step at a time, with an example from your goal, a question for you to answer, and sources after each step
* **`swarm`**: Like `brainstorm`, but each expert's evidence is reviewed separately by its own subagent, so one expert's view does not bleed into another's. If your client cannot isolate subagents it says so and runs a labelled one-after-another review instead

When to use which: `brainstorm` for a decision ("do I cut my offer or my list first?"), `teach` for a concept you do not know yet, and `swarm` when you want to see each expert's case unmixed. They add no data. They only tell your model how to use the tools.

The server also ships two prompts for running your own agency, Scale Me and the weekly rhythm. They are below.

**Connected before these two came out?** Type `/mcp` in Claude Code and reconnect `legion-knowledge` so the new commands appear. Not connected yet? Do [Connect the Legion MCP](#/l/0fa6df66bc) first. Both commands come through that connection, so there is nothing new to install for them.

**You never type the long names.** Type `/scale` or `/weekly` and pick the command from the list. Claude Code adds the `mcp__legion-knowledge__` part to every MCP command itself.

## Scale Me: name the one thing holding your agency back

Scale Me looks at where your agency is right now: your clients, your revenue, the hours you put into your own marketing, your team, and your stage on the scaling roadmap. Then it names the one thing holding you back and gives you today's actions.

Every action names the Legion rule behind it. Where an expert has a recorded position, you get the expert source (Alex Hormozi, Cole Gordon), and you get my own take on each area it flags, when I have one on record. Treat it as accountability: it tells you what to do today, and you do it.

How to run it:

1. Type `/mcp__legion-knowledge__scale-me` with nothing after it and answer its questions.
2. For a deeper pass on one area, add the area after it: `/mcp__legion-knowledge__scale-me upsell`. The areas are `upsell`, `fire`, `referrals`, `accountability` and `week` (your weekly review).

Use nicknames for clients (Client A, Client B), never their names.

**Do this:** run Scale Me once with nothing after it and write the bottleneck it names in your Post it.

## The weekly rhythm: Scale Me on autopilot for the week

The weekly rhythm is Scale Me's sister. It reads most of your numbers from your Legion HQ agency dashboard and asks only for what the dashboard cannot see, like meetings booked and whether someone calls your engaged leads. Each morning it proposes up to 3 quick wins, saves the ones you approve on your machine, and checks on them the next morning: done, still doing, or drop.

It works down the same order every day and stops at 3 wins:

1. **A client win jumps the queue.** A first closed deal, a record day or good feedback means a case study call, a post, a lookalike campaign into that client's market and a referral ask, all the same day.
2. **Money moves due today.** Upsells, raises, and a fire step whose day has come.
3. **Your own marketing.** Your hours this week against the 15-hour floor, and whether your own campaigns are live.
4. **The day's theme:**
   * Monday: company health and client health, then last week's wins.
   * Tuesday: off-track clients, turnarounds and the fire ladder.
   * Wednesday: upsells.
   * Thursday: referrals and case studies.
   * Friday: your own pipeline. If you are early stage, Dream 100 outreach.

Two upsells it flags for you:

* **More volume.** A client whose whole market is not covered every 30 to 45 days gets more volume, once they are booking the leads already coming in.
* **A caller.** A client booking under a third of its engaged leads, with nobody calling those leads, gets a caller.

Client health uses the Legion scorecard: a 2% reply rate, 1 engaged lead per 500 contacted, and a third of engaged leads booked. Good clients get made great before bad clients get made average. Every blocker comes with the Legion lesson, post or call recording that unblocks it, or a plain note when nothing in Legion covers it yet.

How to set it up:

1. Install [Legion HQ](#/l/d1c7fc4d57), the agency dashboard (<https://github.com/JoinLegion/legion-agency>; access opens with your members GitHub invite). Clone it and run `pnpm i && pnpm run setup`. Let it sync.
2. In the dashboard, go to Settings > API access and make a key. It is shown once.
3. Save it as `LEGION_HQ_KEY` in your shell. If your dashboard runs anywhere other than port 3000 on this computer, also set `LEGION_HQ_URL` to its address. The agent never prints the key.
4. Each morning, type `/mcp__legion-knowledge__weekly-rhythm`.

**No dashboard yet?** It still works. It asks you for the numbers and makes "finish dashboard setup" one of the day's wins.

**Your client data stays on your machine.** Only nicknames (Client A, Client B) and totals go to Legion.

**Do this:** run the weekly rhythm tomorrow morning, approve at least one win, and run it again the morning after to check it off.

## Make it a weekly habit

* **Before a campaign:** one `consult` on the angle and one `navigate` for the signal.
* **When a reply surprises you:** the reply prompt above.
* **When a play fails:** ask `search` for the pain and `traverse` for what else connects to it.
* **Save what held up.** When an answer survives your test, write it as a claim in your own knowledge base with its source and the release id, and mark it emergent. The format is in [Your knowledge base](#/l/529ff8dee2). That is how a one-off lookup becomes something your agent knows next week.

**Do this:** save one claim from today's answers in the five-line format, with the release id as part of the source.

## Limits, so you do not get burned

* **It answers only from the published release.** If the release has no coverage, you get "not covered", not a guess. That is the design. Ask `list_experts` what is in it.
* **It never infers a position.** Where it has no recorded view for an expert, it says so. Do not let your agent fill the gap with what it thinks the expert would say.
* **Plays are candidates.** A play with all its fields present is ready to test, not proven. `signal_satisfied` is always unknown.
* **Recipes are not equal.** `specified_not_run` means nobody has run it yet.
* **Pains are inferred.** Treat them as hypotheses to check in your replies.
* **Quotes are short and linked.** It gives paraphrase plus short excerpts, not transcripts. Open the link for the rest.
* **It does not know your market, your list or your numbers.** You supply those, in the prompt.
* **One token per member, read-only.** Your agent cannot use it to change anything. Do not share your token with a teammate: they request their own link.
* **Same question, different wording, different result.** Search is by meaning and by words. If an answer is thin, rephrase it with the words your market uses and try again.
* **Coming, not live:** `/ask-mitch`, a tool that answers from my own lessons and posts, and a daily refresh of the knowledge. If your `tools/list` does not show them, they are not in your release yet.

## Post it

Copy

```
Lesson: Get the most out of the Legion MCP (<link>)
Release id: <id>
The job I ran: <copy, research, list or reply>
What the server gave me: <one line, with the source link>
What I tested it against: <your data, in one line>
One claim I saved: <the claim and its source>
The bottleneck Scale Me named: <one line>
```

## Before you move on

* **Four jobs:** you ran one prompt for each, with your own facts.
* **Sources:** every answer you kept has a source link and a release id.
* **Tested:** you checked at least one play or angle against your own rows or replies.
* **Gaps:** you noticed where the server said "not covered" and did not fill it in.
* **Claim:** one result is saved in your own knowledge base as emergent.

## Related

* [Connect the Legion MCP](#/l/0fa6df66bc) (before this)
* [Your knowledge base](#/l/529ff8dee2): where your saved claims live
* [The skills and commands you'll use most](#/l/f9ac69482d): the `legion-knowledge` skill that picks these calls for you
* [Write the copy](https://www.skool.com/legion/classroom/39acafba), [Build your list](https://www.skool.com/legion/classroom/d7d98a18) and [Replies to booked calls](https://www.skool.com/legion/classroom/60ddfad2): where each job's output goes

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, with the token removed, so the answer helps everyone.

Next: [Run your free tools on Boat](#/l/9007f09ab8)

### Run your free tools on Boat

Lesson id 9007f09ab8. Source: https://www.skool.com/legion/classroom/f857ae39?md=8b3c3b31a16a41ab8f6269e75e4c1a1e

Outcome: you have a cloud Linux box running Claude Code and one free Legion tool, you can stop it and bring it back, and you know what it costs before you start it.

**When you're done:** you have a cloud Linux box running Claude Code and one free Legion tool, you can stop it and bring it back, and you know what it costs before you start it.

**Do this now:** open [Boat's pricing page](https://docs.boat.dev/pricing.md) in a tab. Every price in this lesson is Boat's, read on 2026-10-23, and Boat can change them. Check them there before you enter a card.

## Why a cloud box at all

Your laptop sleeps, loses wifi, and has other things to do. Some of the work in this course is long: a prompt run over a few thousand CSV rows, a scrape, a weekly loop that reads your stats. Boat gives you a plain Linux computer in the cloud that you reach by terminal. You put Claude Code and the tools on it once, start it when you have work, and stop it when you do not.

**The tools are free. Boat is not.** The Legion Toolkit costs nothing. Boat charges for the time its computer runs, and its first plan asks for a card. This lesson shows how to keep that bill small, and when it is zero.

**Be honest about what has been tested.** We piloted Boat with a Claude Code based agent crew and tested stop, resume and cost on it. I have not logged in to Claude Code on a box as a member would; the steps below follow Boat's docs. I have **not** run every toolkit tool on Boat. The toolkit tools are Docker apps for Linux, and a Boat box is an Ubuntu machine with Docker already on it, so they should run. If one does not, post what happened.

**Do this:** decide which job you want the box for. One job. A batch run over a CSV is the easiest first one.

## What it costs, before you start

From Boat's pricing page, read 2026-10-23:

* **`small`**: Per hour: $0.018; CPU: 2 vCPU; RAM: 4 GB; Disk: 12 GB
* **`default`**: Per hour: $0.036; CPU: 4 vCPU; RAM: 8 GB; Disk: 50 GB
* **You pay per second, only while the box runs.** A stopped box costs no machine time.
* **A plan is not a fee.** The $20 a month plan gives $20 of box time back: 555 hours of `default`.
* **Boat's own worked examples:** one `default` box, 8 hours a day for 22 days, is 176 hours, about $6.34, covered by the $20 plan. One `default` box running 24 hours a day all month is about $26.

**The free trial** (Boat's free-trial page): 7 days, then Stripe charges the plan. **A card is required. There is no free tier without one.** The trial gives 25 hours of compute in total, 2 boxes at once, only `small` and `default` sizes, a 2-hour limit on how long a box may run before it stops itself, and you cannot save snapshots. Stop and resume do not reset the 25 hours.

**How to keep it free or cheap:**

1. **Use the trial for your first test, and cancel it on the Billing tab if you do not want to continue.** Boat says a cancel before the trial ends charges nothing. Do it the same day if you only want to try it. A cancelled trial does not come back: Boat gives one trial, and you would have to subscribe to use it again.
2. **Start with `small`** for light work. Use `default` when a job is slow.
3. **Stop the box when the job is done.** Do not leave it running overnight on an idea.
4. **Leave auto-refill off.** Then spend cannot pass your balance.
5. **Do not turn on the "AI credentials proxy" in the trial.** It costs $1 for each day it is on. That is 27.8 trial hours, which uses up the whole 25-hour allowance, and turning it off the same day does not refund the day.
6. **Look before you leave:** `boat limits` shows your balance and hours left, and `boat usage <id>` shows what one box cost.

**Do this:** write down your ceiling for this month in dollars before you create the account.

## Step 1: make the account and install the CLI

1. Install Boat's command line tool. On Mac or Linux (or WSL on Windows) run Boat's installer, from their [quickstart](https://docs.boat.dev/quickstart.md):

Copy

```
curl -fsSL https://boat.dev/install | sh
```

On Windows without WSL, the same page gives a PowerShell line.

1. The installer opens your browser to sign in (GitHub, Google or an email code), then opens checkout for the plan and trial. **This is where you enter a card.** Read what it says before you confirm.
2. **Open a new terminal.** The installer adds a shell function that only a new terminal loads.
3. Check it: `boat status`.

**Do this:** install the CLI and run `boat status`.

## Step 2: start a small box with none of your account secrets

Copy

```
boat new --type small --ttl 7200 --no-env
```

* `--type small` is the cheap size.
* `--ttl 7200` stops the box by itself after 2 hours, the most the trial allows. It also caps your spend if you forget.
* `--no-env` keeps your Boat account's stored secrets off the box. By default a new box receives them. You want to choose what goes on it.

It prints a box id that starts with `bx_`. Write it in a note. Check the box:

Copy

```
boat info <id>
```

**Do this:** create the box and keep its id.

## Step 3: get in and log in to Claude Code

Copy

```
boat ssh <id>
```

`boat ssh` makes the key, trusts the right host key for you and opens a shell. Claude Code is already installed on the box. Start it and sign in with **your own** Claude account, the same one you use on your computer:

Copy

```
claude
```

Follow the login prompt. Then type the test from [Set up your agent](#/l/59ea98a589): "List the files in this folder, then tell me what you can do here in two sentences."

**Why sign in yourself instead of letting Boat connect it:** Boat can also connect your Claude subscription for every box from its dashboard, and then run prompts with `boat prompt`. That puts your login on every box for anyone with a shell on it. For your first box, signing in on the box yourself keeps you in control. If you do use Boat's dashboard connection, note Boat's warning: its default environment setting "Safe for third parties" withholds your secrets, so a prompt can fail with `provider_not_configured` until you change it.

**Do this:** log in and get one answer from Claude Code on the box.

## Step 4: put one free tool on it

Everything here is the same as on your computer.

1. **Log in to GitHub on the box:** `gh auth login`, and use the device code option so you finish the login in your own browser. You need the Legion org invite from [Set up Claude Code and your toolkit access](#/l/14e416107b).
2. **Clone one tool.** For example, the LLM batch runner:

Copy

```
gh repo clone JoinLegion/llm-batch-runner
cd llm-batch-runner
```

1. **Follow that tool's page** in the [Legion Toolkit](#/l/5168fa9c19). Skip the Docker Desktop and WSL parts: the box is already Linux and has Docker.
2. **Open a tmux session before a long job:** `tmux new -s work`. If your link drops, the job survives and `tmux attach -t work` takes you back. (tmux does not survive a stop. See step 6.)
3. **Put only the keys this job needs on the box.** Keep them in a file only you can read, or in your own secrets manager. Never paste a key into the chat with Claude Code. Do not copy your whole `.env` over.

**Which tools suit Boat:** the ones you start, let finish and stop: the [LLM batch runner](#/l/04dcf58b46), the [scraper pack](#/l/38a9fc6697), the [MX gateway detector](#/l/2e79630a50) and the [free enrichment API](#/l/f3bb168b7e). **Tools that run all the time** ([Bison Autopilot](#/l/2c52f224fd), [FastReply](#/l/15e5f39d5f)) only work while the box runs, so they mean an always-on box at about $26 a month for `default` or about $13 for `small` (24 hours at the per-hour prices above). That is a real cost. Decide it on purpose.

**Do this:** clone one tool and run its first-win step.

**Next:** [Run your free tools on Boat, part 2](#/l/8fb5af0d94)

### Run your free tools on Boat, part 2

Lesson id 8fb5af0d94. Source: https://www.skool.com/legion/classroom/f857ae39?md=d34e791780ce4b3585f0ba20e5139d6b

Outcome: Part 2 of 2. Part 1 was Run your free tools on Boat: the account, the box, and getting a tool on it.

**Part 2 of 2.** Part 1 was [Run your free tools on Boat](#/l/9007f09ab8): the account, the box, and getting a tool on it.

## Step 5: keep it running as long as the job needs

By default a box stops by itself **1 hour after it starts or resumes**. The timer counts from the start, not from your last keystroke, and it will stop the box in the middle of your command.

* **See the deadline**: Command: `boat info <id>`; Plan needed: any
* **Two more hours**: Command: `boat extend <id> --hours 2`; Plan needed: trial allows 2 hours at most
* **12 hours from now**: Command: `boat extend <id> --hours 12`; Plan needed: paid
* **No auto-stop**: Command: `boat extend <id> --no-auto-stop`; Plan needed: paid

Boat says a running agent prompt pushes the deadline out by one auto-stop period. That is about prompts you run with `boat prompt`. Do not count on it for a Claude Code session you opened over SSH. Set the time yourself.

**No auto-stop is how a $13 box becomes a forgotten $13.** Use it only for a job that must not be interrupted, and put the stop on your calendar.

**Do this:** run `boat info <id>` and read the deadline.

## Step 6: stop it and bring it back

Copy

```
boat stop <id>
boat resume <id>
boat ssh <id>
```

A stop saves the disk, removes the machine and ends the charge. Boat saves the disk every minute while the box runs and once more at stop. A resume gives the same box a **new machine** in a few seconds.

After a resume, then Back?

* **Your files in `/home/user`, the cloned tools, Docker named volumes**: Yes
* **A system service you enabled**: Yes, it starts again by itself
* **Claude Code, tmux, a job you started by hand, a running container**: No. Start it again
* **`/tmp` and cache folders**: No

What to do after a resume:

1. `boat ssh <id>`. It handles the new host key for you. **If you use a plain SSH setting of your own, it breaks:** every resume gives the box a new machine with a new address, port and host key, so a saved entry times out or refuses.
2. `claude --continue` in your project folder picks the last conversation back up. Your history lives in your home folder, which survived.
3. For a Docker tool, run `docker compose ps`, then `docker compose up -d` in its folder. I did not test whether your containers come back on their own, so check.

**Do this:** stop the box, resume it, reconnect and run `claude --continue`.

## Gotchas we found, so you do not

* **The restore window.** For a short time after a resume, your home folder is still being restored, and a file read can stall with no timeout. It was 5 to 6 seconds on two of our resumes, and about 6 minutes on one, when Boat's snapshot store returned errors for one piece. If a command hangs right after a resume, wait a minute and try again before you assume it is broken. Do not start a long job in the first minute.
* **Timers need a running box.** A box that is stopped runs nothing. A cron job, a weekly loop or a scheduled script inside the box does not fire while it is stopped. And the auto-stop timer restarts at every resume, so a box you resumed for a short check stops itself an hour later, even if you scheduled something for two hours later. If a job must run at a set time, the box has to be running then, which means resuming it first or keeping it on. Plan for that, or run the job by hand when you resume.
* **A stopped box keeps its disk for 14 days.** Then Boat deletes the data and the box can no longer resume. Boat emails you on day 11. If you only use the box now and then, save the results off the box, or save a snapshot (paid plans only, 10 included, $1.70 a month for each one after that).
* **The default setting hides your keys.** If you let Boat connect your accounts, the default environment is "Safe for third parties" and withholds all your secrets. A tool that needs a key then fails in a way that looks like a bug.
* **The boxes are in the EU.** Boat says sandboxes run in Germany, Finland and France, and snapshot copies can be stored outside the EU. Do not put a list that your own terms or your clients' rules keep out of the EU on it. When in doubt, test with a small sample of your own data.
* **It is a computer other people run.** Put on it what the job needs and no more. When you are done, copy the results off and delete the box with `boat delete <id> --yes`. Deleting is permanent, so check the id first.

## Post it

Copy

```
Lesson: Run your free tools on Boat (<link>)
Size and plan I used: <small or default, trial or paid>
The tool I ran on it: <name> and whether its first-win step worked
After a resume I had to restart: <what>
What it cost, from boat usage: <number>
```

## Before you leave the box on

* **Ceiling:** you wrote a dollar limit before you made the account.
* **Timer:** you know when this box stops by itself.
* **Stop:** you stopped the box when the job finished.
* **Secrets:** nothing on the box that the job did not need.
* **Trial:** you either upgraded on purpose or cancelled before day 7.

## Agent prompt

Paste this into Claude Code on your own computer before you make a Boat account. It walks you through the box. You enter the card, sign in and pay yourself.

Copy

```
Walk me through running one free Legion tool on a Boat box, one step at a
time. Run each boat command only after I say yes, and show me what it
printed. Never enter a card, change my plan, turn on auto-refill or the AI
credentials proxy, or delete anything without my yes for that exact step.
Never ask me to paste a key into this chat, and if I start to, stop me: a
key never goes in the chat with Claude Code.
1. Tell me to check Boat's pricing page first: every price in the lesson is
   Boat's, read on 2026-10-23, and Boat can change them. Ask me for one job
   for the box (a batch run over a CSV is the easiest first one) and my
   dollar ceiling for this month, written down before I create the account.
2. Remind me of the trial terms from the lesson: 7 days, then Stripe charges
   the plan; a card is required; 25 hours of compute in total, 2 boxes at
   once, small and default sizes only, a 2-hour limit per run, no
   snapshots; stop and resume do not reset the 25 hours. If I only want to
   try it, cancel on the Billing tab the same day. A cancelled trial does
   not come back. Leave auto-refill off. Do not turn on the AI credentials
   proxy in the trial.
3. Tell me to run Boat's installer from their quickstart, read the checkout
   before I confirm, open a new terminal, then run boat status.
4. Start a small box: boat new --type small --ttl 7200 --no-env. Start with
   small for light work and use default when a job is slow. --no-env keeps my
   Boat account's stored secrets off the box. Write the box id that starts
   with bx_ in a note, then run boat info <id>.
5. Tell me to run boat ssh <id>, start claude and sign in with my own Claude
   account, not Boat's dashboard connection, which puts my login on every
   box for anyone with a shell on it. Then type: "List the files in this
   folder, then tell me what you can do here in two sentences." If I use
   Boat's dashboard connection instead, its default "Safe for third parties"
   setting withholds my secrets, so a prompt or tool can fail with
   provider_not_configured until I change that setting.
6. On the box: gh auth login with the device code option (I need the Legion
   org invite), clone one tool, for example gh repo clone
   JoinLegion/llm-batch-runner, and follow that tool's page in the Legion
   Toolkit, skipping the Docker Desktop and WSL parts, and run its first-win
   step. Open tmux new -s work before a long job. tmux does not survive a
   stop. Put only the keys this job needs on the box, in a file only I can
   read or in my secrets manager. Do not copy my whole .env over. Tools that
   run all the time only work while the box runs, so they mean an always-on
   box. Ask me to decide that on purpose.
7. A box stops by itself 1 hour after it starts or resumes, counted from the
   start, even mid-command. Read the deadline with boat info <id>. The trial
   allows boat extend <id> --hours 2 at most. Use --no-auto-stop only on a
   paid plan, for a job that must not be interrupted, with the stop on my
   calendar. Do not count on boat prompt pushing the deadline out for an SSH
   session: I set the time myself.
8. When the job is done: boat stop <id>. After a resume the box is a new
   machine: my files in /home/user, cloned tools and Docker named volumes
   come back, but Claude Code, tmux, a job I started by hand, a running
   container, /tmp and cache folders do not. Use boat ssh, not a plain SSH
   setting of my own, which breaks on every resume. Do not leave it running
   overnight on an idea. Then boat resume <id>, boat ssh <id>, claude
   --continue in my project folder, and for a Docker tool docker compose ps,
   then docker compose up -d in its folder. If a command hangs right after a
   resume, wait a minute and try again. Do not start a long job in the first
   minute.
9. Tell me: a stopped box runs nothing, so no cron job or loop fires. If a
   job must run at a set time, the box has to be running then: resume it
   first or keep it on, or run the job by hand when I resume. A
   stopped box keeps its disk for 14 days, then Boat deletes it, so save
   results off the box; boxes run in Germany, Finland and France and
   snapshot copies can be stored outside the EU, so no list my terms or my
   clients' rules keep out of the EU goes on it, and when in doubt I test
   with a small sample of my own data. When I am done, copy the results off,
   check the id, and only then boat delete <id> --yes. It is permanent.
10. Run boat limits and boat usage <id> and tell me what it cost against my
   ceiling. I either upgrade on purpose or cancel before day 7.
Use no em dashes.
```

## Related

* [Set up your agent](#/l/59ea98a589): Claude Code on your own computer first
* [Install the plugin and run setup](#/l/7eb0d53b19): the same plugin install works on the box
* [Legion Toolkit start page](#/l/5168fa9c19): every free tool and its install steps
* [Connect the Legion MCP](#/l/0fa6df66bc): add your token on the box if you want the knowledge server there
* Boat's own pages: [Quickstart](https://docs.boat.dev/quickstart.md), [Pricing](https://docs.boat.dev/pricing.md), [Free trial](https://docs.boat.dev/free-trial.md), [Keep a sandbox running](https://docs.boat.dev/long-running-tasks.md)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, with keys and tokens removed, so the answer helps everyone.

Next: [Advanced](https://www.skool.com/legion/classroom/dc433b6d) or [Bonus: wealth and accountability](https://www.skool.com/legion/classroom/03aa739b), both optional

### Choose a classification setup

Lesson id 2936a90fae. Source: https://www.skool.com/legion/classroom/f857ae39?md=411a48522f63428b8a7e8d96f01c7cbe

Outcome: Cleaner lists help you target the right prospects, earn more positive replies and bookings at lower cost, and give clients results that make them want to stay.

Cleaner lists help you target the right prospects, earn more positive replies and bookings at lower cost, and give clients results that make them want to stay.

For simple classification, start with a decision model. If the job can run overnight, a smaller open-source model may be useful. Test quality on labeled examples before running the full list, so you can check that the setup is sorting prospects correctly.

**Related:** [Use the cheapest model that gets it right](#/l/d6d7c43096).

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

## Group: Set up your agent


### GTM Orchestrator: how the plugin works, how to set up a client, and what's coming

Lesson id 78fa091ef3. Source: https://www.skool.com/legion/gtm-orchestrator-how-the-plugin-works-how-to-set-up-a-client-and-whats-coming

Outcome: Mitchell Keller

*(Community post: text pulled from the page, including comments.)*

[<https://www.skool.com/@mitchell-keller-8126?g=legion>]

[<https://www.skool.com/@mitchell-keller-8126?g=legion>]

Mitchell Keller

🚀

26d (edited) •

[<https://www.skool.com/legion?c=355c104599a449abb919cf72e4d16e64>] 💎 Value

GTM Orchestrator: how the plugin works, how to set up a client, and what's coming

🎯 GTM Orchestrator takes a client from their website to a paused cold email campaign, all inside Claude Code. It's the same set of skills we run our own campaigns with

🎥 The video shows one of the simple systems

🛑 Nothing sends, launches or costs you money until you say so. Save this post, the setup steps are below

⚙️ HOW IT WORKS

1️⃣ You give it the client's website, any notes you have, and your own tool keys

2️⃣ It writes the client profile, then runs 12 research steps on their market

3️⃣ It gives you 15 to 25 campaign ideas and recommends one. You pick

4️⃣ It writes a 2 email sequence, then checks it for spam words and broken variables

5️⃣ It builds the list. First the companies that fit, then up to 5 decision makers per company, but only after you say yes to the cost

6️⃣ It grades the list. If the grade finds problems, the list can't be uploaded until you fix them

7️⃣ It uploads the campaign to EmailBison as paused. On Instantly or Smartlead? It writes the import files instead, or a CSV

8️⃣ It launches only when you type "launch approved". That works once, for one campaign, and runs out after an hour

✅ WHAT YOU NEED FIRST

💻 A Mac, Linux, or Windows with WSL2

🤖 Claude Code on a Pro or Max plan, or an API key

🐍 Python 3.11 or newer with uv, Node 20 or newer, plus git and gh

🔑 Your Legion GitHub invite accepted, then run gh auth login. The plugin lives in a private Legion repo

🐳 Docker and the Secrets CLI from the Toolkit. You only need these when you connect your own tools

💸 The plugin is free. Claude Code and the tools you connect bill you on your own plans

🧱 CONTEXT ISOLATION

⚠️ Read this before you install. Your own Claude setup changes how this plugin runs. Your other skills, rules and plugins load right next to it, and they can pull it off track

📁 So install it into its own project folder that's just for client work, and keep your other stuff out of that folder. Steps 3 to 5 below show you how

🛠️ HOW TO SET UP A CLIENT

1️⃣ Get the code: gh repo clone JoinLegion/gtm-orchestrator ~/plugins/gtm-orchestrator

2️⃣ Install the Python packages. Run these two lines, and you should see "Installed 12 packages":

uv venv ~/plugins/gtm-orchestrator/.venv

uv pip install --python ~/plugins/gtm-orchestrator/.venv/bin/python -r ~/plugins/gtm-orchestrator/requirements.txt

3️⃣ Make your client work folder and go into it: mkdir -p ~/my-gtm && cd ~/my-gtm

4️⃣ Install the plugin into this folder only. The --scope project part keeps it out of your other projects:

claude plugin marketplace add --scope project ~/plugins/gtm-orchestrator

claude plugin install gtm-orchestrator@gtm-orchestrator --scope project

5️⃣ Turn off your other plugins in this folder. Run claude plugin list, then for each one you don't need here run claude plugin disable <its name> --scope local. They stay on in your other projects. Skills and rules in your global ~/.claude folder still load everywhere, so keep that folder light

6️⃣ Start Claude Code with the packages on. Run source ~/plugins/gtm-orchestrator/.venv/bin/activate and then claude. Do this every time you start it

7️⃣ Type /gtm-orchestrator:setup. When it asks, reply "I own the copy and strategy". Then tell it your sending platform, CRM and data tools. It gives you the exact command to add each key in your own terminal, so never paste a key into the chat

8️⃣ Onboard the client. Type /gtm-orchestrator:icp-onboarding and give it their website or your call notes. You get clients/<client>/company.md

9️⃣ Ask "what's next for <client>?" and it shows you which steps are done and which skill runs next

🧪 Want to run the spam check from the video? Do steps 1 and 2, then copy the two commands from Quickstart step 3 in the repo's README

🔜 WHAT'S COMING

🕷️ A scrapers plugin for crawling client websites. It's not out yet, so for now Claude reads the site with its own web fetch

🖥️ A local dashboard that holds everything in one place. That one's coming in the next week or so

👉 NEXT STEP

📚 Read how it works, start to finish:

[<https://www.skool.com/legion/classroom/f857ae39?md=63ec81cc338b430a89fb842065b1fc9e&utm_campaign=skool_link_post&utm_content=5bb076b6d6254fb2a3f0e4347bbe47a8>] <https://www.skool.com/legion/classroom/f857ae39?md=63ec81cc338b430a89fb842065b1fc9e>

🛠️ New to Claude Code? Set it up first:

[<https://www.skool.com/legion/classroom/75c3bfee?md=ed7b7c4a301e4b3ca0a15b55c5a01d7e&utm_campaign=skool_link_post&utm_content=5bb076b6d6254fb2a3f0e4347bbe47a8>] <https://www.skool.com/legion/classroom/75c3bfee?md=ed7b7c4a301e4b3ca0a15b55c5a01d7e>

💬 Can't clone the repo? Comment your GitHub username and the repo name (never a token) and we'll sort your access. Got it running? Drop your first client's next step in the comments

0:30

legion-gtm-how-it-works.pdf

PDF • 179kb

[<https://www.skool.com/@tomas-butora-8464?g=legion>]

[<https://www.skool.com/@tomas-butora-8464?g=legion>]

Tomas Butora

• 26d

Can't clone the repo yet. GitHub username: tomas-butora, repo: JoinLegion/gtm-orchestrator. I'm an active member of the JoinLegion org but the repo returns 404 and there's no pending invite.

[<https://www.skool.com/@mitchell-keller-8126?g=legion>]

[<https://www.skool.com/@mitchell-keller-8126?g=legion>]

Mitchell Keller

🚀

• 26d

[<https://www.skool.com/@2257dc3f1f244eb3820ddb7867e005a9?g=legion>] @Tomas Butora

CC

[<https://www.skool.com/@b64197593a814746964b27526295e1a8?g=legion>] @Charles Del Rosario

[<https://www.skool.com/@charles-del-rosario-5484?g=legion>]

[<https://www.skool.com/@charles-del-rosario-5484?g=legion>]

Charles Del Rosario

• 26d

[<https://www.skool.com/@2257dc3f1f244eb3820ddb7867e005a9?g=legion>] @Tomas Butora

try again! should be good now

[<https://www.skool.com/@martin-saetre-1241?g=legion>]

[<https://www.skool.com/@martin-saetre-1241?g=legion>]

Martin Saetre

• 26d

[<https://www.skool.com/@b64197593a814746964b27526295e1a8?g=legion>] @Charles Del Rosario

GitHub username: limeberry-martin

Repo: JoinLegion/gtm-orchestrator

I’ve accepted the invitation and can open the private repo in my browser. However, accessing it through the ChatGPT/Codex GitHub connector returns 404.

Does Legion support using this plugin directly in Codex, and is there a recommended installation method? If connector access is supported, does the ChatGPT Codex Connector need approval on your organization?

[<https://www.skool.com/@charles-del-rosario-5484?g=legion>]

[<https://www.skool.com/@charles-del-rosario-5484?g=legion>]

Charles Del Rosario

• 26d

[<https://www.skool.com/@786bca773ff44d76b1e2e0a0383ee29b?g=legion>] @Martin Saetre

yes, it works in codex. use the codex cli, not the chatgpt connector. The connector is a gh app that isn't installed on our org, which is why you get a 404, and we're keeping it that way for now.

First repull updates from main, I shipped an update for codex users.

then do:

gh auth login

gh auth setup-git

codex plugin marketplace add JoinLegion/gtm-orchestrator

codex plugin add gtm-orchestrator@gtm-orchestrator

Then open codex in your client folder, type /hooks and press t to trust all. Codex skips the plugin's safety hooks until you do this. The rest is in the README's new "Use it in Codex" section (version 1.9.2).

In Codex, use the member-setup skill instead of /gtm-orchestrator:setup. The 8 specialist agents only run in Claude Code.

[<https://www.skool.com/@martin-saetre-1241?g=legion>]

[<https://www.skool.com/@martin-saetre-1241?g=legion>]

Martin Saetre

• 25d

[<https://www.skool.com/@b64197593a814746964b27526295e1a8?g=legion>] @Charles Del Rosario

Thank you mate

Jump to latest comment

[<https://www.skool.com/legion>] /Legion: Cold Email + GTM + AI

skool.com/legion

Become a GTM Engineer and get clients with cold email + AI. The tools, offers and campaigns behind millions in revenue.

[<https://www.skool.com/legion/how-to-extract-value-from-legion?utm_campaign=skool_link_sidebar_links&utm_content=5bb076b6d6254fb2a3f0e4347bbe47a8>] Start Here

[<https://www.skool.com/legion/classroom?utm_campaign=skool_link_sidebar_links&utm_content=5bb076b6d6254fb2a3f0e4347bbe47a8>] Classroom

[<https://www.skool.com/legion/questions-ask-here?utm_campaign=skool_link_sidebar_links&utm_content=5bb076b6d6254fb2a3f0e4347bbe47a8>] Ask a Question

[<https://www.skool.com/legion/-/members>]

Members

[<https://www.skool.com/legion/-/members?t=online>]

Online

[<https://www.skool.com/legion/-/members?t=admin>]

Admins

[<https://www.skool.com/@rayen-manita-8873?g=legion>]

Settings

Leaderboard (30-day)

[<https://www.skool.com/@max-pidvalnyi-6380?g=legion>]

[<https://www.skool.com/@max-pidvalnyi-6380?g=legion>]

Max Pidvalnyi

+35

[<https://www.skool.com/@lohit-boruah-6120?g=legion>]

[<https://www.skool.com/@lohit-boruah-6120?g=legion>]

Lohit Boruah

+33

[<https://www.skool.com/@diego-armas-5670?g=legion>]

[<https://www.skool.com/@diego-armas-5670?g=legion>]

Diego Armas

+30

[<https://www.skool.com/@safouan-chbabi-5034?g=legion>]

[<https://www.skool.com/@safouan-chbabi-5034?g=legion>]

Safouan Chbabi

+28

[<https://www.skool.com/@martin-saetre-1241?g=legion>]

[<https://www.skool.com/@martin-saetre-1241?g=legion>]

Martin Saetre

+28

See all leaderboards

[<https://www.skool.com/signup?utm_source=skooldotcom&utm_medium=website&utm_content=powered_by_skool&utm_campaign=signup_skool_logo_link>]

Powered by

[<https://www.skool.com/discovery>]

[<https://www.skool.com/legion>]

[<https://www.skool.com/the-war-room-6070>]

## Group: Campaign automation


### Run campaign management in the background

Lesson id d12a36591d. Source: https://www.skool.com/legion/classroom/f857ae39?md=592c49ef5c1b4aa0a1952daf6faa5078

Outcome: you'll have a campaign-ops folder separate from your build work, Bison Autopilot running in dry run against your EmailBison account, and one scheduled agent that reads it every morning and writes you …

**When you're done:** you'll have a campaign-ops folder separate from your build work, Bison Autopilot running in dry run against your EmailBison account, and one scheduled agent that reads it every morning and writes you a single note.

**Do this now:** make a new folder called `campaign-ops` outside the folder where you build lists and write copy. Everything in this lesson lives there.

## Why a separate workspace

**Campaign management is a background job.** I don't want it in the same chat where I'm building a list, because then I only look at campaigns when I happen to be in that chat, and the context fills with bounce counts while I'm trying to write copy. Infra and campaign management each get their own workspace and their own agent on a cron. I rarely talk to them. They run, they write down what they saw, and they ask me only when a decision is mine.

**The split is chores versus judgment.** Pausing a campaign on a hard bounce, ramping send limits by inbox age and catching every reply are chores with fixed rules, so code runs them on a schedule. Reading why reply rate fell is judgment, so that is the agent's job, and the agent reads what the code already collected instead of calling the API itself.

## Step 1: let Bison Autopilot run the chores

[Bison Autopilot](https://github.com/JoinLegion/bison-autopilot) is the member download for this. It is one Docker container with 26 EmailBison automations, and every one of them starts off and in dry run, so nothing in your Bison changes until you switch it on. Unzip it into `campaign-ops/bison-autopilot` and follow its README to the status page.

The ones I'd switch to `dry` first, with the schedule each already runs on:

* **Bison sync**: Runs: 6am and 6pm New York; What you get: Every inbox and its stats in one place. Turn it on first, the rest read it.
* **Campaign alerts**: Runs: Hourly 8am to 4pm New York, weekdays; What you get: One digest of high bounces, low replies, winners and nearly finished campaigns. Read-only.
* **Campaign deep-dive**: Runs: 7:30am New York daily; What you get: The first 4 emails per campaign with sends, replies, bounces and interested per step. Read-only.
* **Lead-ops brief**: Runs: Mon and Thu 8am Toronto; What you get: Which campaigns run out of leads soon and which have too many. Read-only.
* **Reply catch-up**: Runs: Every 30 minutes; What you get: Every reply from the last 3 hours, stored, without a tunnel. Read-only.

**Read a full day of the dry-run log before any real write.** Then turn on writes one automation at a time, as its INSTALL.md says. The deliverability guardrails these map to are in [Protect your sending on autopilot](#/l/59b4bc287e).

## Step 2: give the agent its watch list

The agent compares, it doesn't fetch. These are the rules I hand it, from how I manage deliverability over time:

* **Reply rate is the number one signal.** Track it daily, at 7 days and at 30 days, per domain and per inbox.
* **Down on one campaign only:** it is likely a copy issue. Vary the plain-text weight and patterns, add spintax and rotate subject lines.
* **Down across all domains and campaigns:** triage. Read the bounce codes first. Blacklist codes mean apply for removal. Catch-alls are always validated before they send, so if the bounces still come only from catch-all addresses, turn off the catch-all campaigns, because they may be harming all of your deliverability. Then compare reply rate by ESP, because a domain that does badly to Outlook can still do well to Google.
* **A domain under 0.7% reply rate:** replace it. Keep roughly twice the infrastructure you need so you can rotate ([Rotate and keep 2x](#/l/9909206dc7)).

The daily, 7-day and 30-day method itself is in [Check reply rates every day](#/l/a4061dd805).

## Step 3: schedule the agent

Save the agent prompt below as `campaign-ops/daily.md`. Then save this short script as `campaign-ops/ap.sh` and run `chmod +x ap.sh`. It loads the Autopilot key itself and only ever makes a GET, so the key never goes into the chat:

Copy

```
#!/bin/sh
# ap.sh /path : read-only GET from Bison Autopilot
KEY=$(docker compose -f bison-autopilot/compose.yaml exec -T bison-autopilot cat /data/api-key)
curl -s -H "Authorization: Bearer $KEY" "http://127.0.0.1:8080$1"
```

**Give the agent the script, not the key.** Claude Code refuses a command it can't check before it runs, and a `curl` that expands `$KEY` is one, so an agent handed the key in its environment reads nothing. Then add one cron line, which lets the agent run `ap.sh`, read files and write files, nothing else:

Copy

```
mkdir -p ~/campaign-ops/logs ~/campaign-ops/notes
# crontab -e, then add (7:45am, after the 7:30 deep-dive)
45 7 * * * cd ~/campaign-ops && claude -p "$(cat daily.md)" --allowedTools "Bash(./ap.sh:*)" "Read" "Write" >> logs/daily.log 2>&1
```

Run the same command once by hand first and read the note it writes. If it is not specific, fix the prompt, not the schedule. Cron runs with a short PATH, so if the log says `claude` or `docker` is not found, use the full path from `which claude` and `which docker`.

**My own setup** runs this on my custom LG Runtime, which also carries each campaign's budget and state ([Budget every campaign](#/l/80f720c5a1)). The cron line above is the member version of the same idea.

## The note it writes

The format is inside the prompt too, because the agent only sees `daily.md`, never this lesson.

Copy

```
Date: <date>
Needs my decision: <campaign, what changed, the two options, the agent's pick>
Watching: <campaign or domain, the number, the window, the rule it is near>
Done by Autopilot (dry or live): <pauses, ramps, blocklists, from the log>
Leads running out in 7 days: <campaigns from the lead-ops brief>
Nothing to do: <yes or no>
```

## Agent prompt

Copy

```
You are my campaign-ops agent for EmailBison. You run on a schedule and I rarely talk to you.
Read Bison Autopilot only through ./ap.sh <path>, for example ./ap.sh /status.
Never look for the key. Never call EmailBison directly.
Never pause, resume, launch or change a campaign, inbox or lead.

Every run:
1. Read /status, /alerts, /briefs/latest and /data/campaign-deep-dive.
2. For each campaign and domain, compare reply rate today, over 7 days and over 30 days.
3. Apply my watch list: a drop on one campaign is copy; a drop across all domains is triage
   (bounce codes first, then reply rate by ESP); bounces only from validated catch-alls mean
   recommend turning off the catch-all campaigns; a domain under 0.7% reply rate is a replacement candidate.
4. Before you recommend anything, check decisions.md for a programmed answer and cite it.
5. Write notes/<date>.md in exactly this format, leading with what needs my decision:
   Date: <date>
   Needs my decision: <campaign, what changed, the two options, your pick>
   Watching: <campaign or domain, the number, the window, the rule it is near>
   Done by Autopilot (dry or live): <pauses, ramps, blocklists, from the log>
   Leads running out in 7 days: <campaigns from the lead-ops brief>
   Nothing to do: <yes or no>
6. If nothing needs me, write "Nothing to do: yes" and stop.

Show where every number came from. If a source is missing or empty, say so instead of guessing.
```

## Before you schedule it

* **Check the folder:** campaign-ops is its own folder, not your list-building one.
* **Check the mode:** every Autopilot automation is `dry` until you've read a day of its log.
* **Check the key:** only `ap.sh` loads it, and the agent never sees it.
* **Check the reach:** the agent can run `ap.sh`, read decisions.md and write notes, nothing else.
* **Check the note:** one manual run produced a note with numbers and sources in it.

## Related

* [Program your decisions once](#/l/e45fd9fa86) (next)
* [Protect your sending on autopilot](#/l/59b4bc287e)
* [Run it without burning out](#/l/a6b286ac12)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Program your decisions once

Lesson id e45fd9fa86. Source: https://www.skool.com/legion/classroom/f857ae39?md=7e191d50e1f44d9bb9c25c99be5f5efe

Outcome: you'll have a decisions.md in your campaign-ops folder with my starter decisions in it, and a small agent your other agents ask before they make a judgment call.

**When you're done:** you'll have a `decisions.md` in your campaign-ops folder with my starter decisions in it, and a small agent your other agents ask before they make a judgment call.

**Do this now:** write down the last three questions an agent or a teammate asked you about a campaign. Those are your first three entries.

## Why decisions get written down

**There's nuance that goes into building campaigns.** Titles to include and exclude, judgment calls based on list type, what to do when data is a little lower than expected, when to try to find more data with RapidAPI Google Search, when to try sending to general email addresses. If those answers live in my head, every agent asks me, or worse, guesses. A background agent ([lesson 1](#/l/d12a36591d)) can only run without me if it can look the answer up.

**The fix is one file and one small agent.** The file holds every decision I've already made, each with its reason. The agent is lightweight: it only reads that file and hands the matching decision back, word for word, to whichever agent asked. If nothing matches, it says so, and that question comes to me once, gets answered, and goes into the file.

**Some of these belong in skills too.** A decision that only ever applies inside one skill, such as the DiscoLike rules, should also sit in that skill's reference files. The decisions file is where agents look first, whatever they're doing.

## Step 1: start the file with my decisions

Copy this into `campaign-ops/decisions.md`. Change any line you disagree with, and keep the reason, because the reason is what lets an agent apply it to a case the line doesn't name.

Copy

```
# Decisions

## Data and validation
- Catch-alls: always validate them. At this stage catch-alls are always worth validating.
- Catch-all bounces: if validated catch-alls still drive the bounces, turn off the catch-all campaigns.
- Emails: upload only valid emails, with validation receipts. Catch-alls only with catch-all validation receipts.
- Security gateways: flag them, then remove them or put them in a separate campaign with many more warm domains and inboxes.

## Sources
- AI Ark vs DiscoLike: AI Ark for information we want from LinkedIn. DiscoLike for the rest of the internet.
- DiscoLike: for lookalikes of highly specific target accounts when no public-facing directory or database exists,
  and for expansion, because it holds a lot of businesses that are not on LinkedIn.
- Google Maps: any list targeting local businesses, meaning a physical location they operate out of
  (logistics and transportation, manufacturing, home services, commercial services), or any list that needs
  Maps data (reviews, category, a specific geography). Also to expand a list once LinkedIn and directories are
  exhausted, especially in a niche category.
- Websites: we need websites. Without one we are cooked. A company LinkedIn usually gives you the website.
  With a company name plus one anchor (address, city, industry, service), search for it with RapidAPI Google Search.
- Hiring data: always filter out staffing companies.

## Building the list
- Keywords over industries. Industries are mostly for exclusions.
- Keyword trade-off: if a keyword adds 500 companies but drops good-to-bad from 70% to 60% in the 100-company
  sample, it is borderline not worth it. Coverage that makes filtering much harder is not a win.
- Each new vendor pull excludes the previous vendor's list, so we never pay for the same company twice.
- Worth enriching: anything that shows a company is actively spending money. Hiring at all, ads on LinkedIn,
  Google or Meta, expansion or new offices or products, recent funding, many recent hires, notable partnerships.

## People
- Start finding people only when the account is qualified, or the qualification prompt is over 95% accurate
  after annealing.
- At least 1 contactable person per qualified account. On average we want to reach 5 people per team.
- Accounts still empty: expand filters, mostly by excluding useless seniorities. The ask is who the best person
  to speak to is. Still nobody: source general emails from their website.
- Perfect contact, LinkedIn only: enrich a personal email only for a campaign we know is winning.
- Extremely low coverage on the first pull: pull all employees of 2 to 3 companies and reverse engineer
  the titles, headlines and keywords. Markets segment themselves.
- Over 1,000 contacts in a persona tier: split the campaign by tier. Otherwise tag the persona tier as a
  standard upload variable.

## Launch
- No launch without a qualification prompt that has hit its accuracy benchmark.
- Titles: majority tier 1. Tier 2 and 3 only where a company had no valid tier 1 contact.
- Copy: spintax and spam checked, and a separate grammar check scores the variants 98%+.
- Variables: never empty, never a generic placeholder. No first name: fall back to "there".
- Upload size and money variables (employee count, funding, revenue) at launch time.

## Running
- Reply rate down on one campaign only: treat it as copy.
- No replies from Outlook or non-Google domains: try ultra-short messages for those domains.
- A domain under 0.7% reply rate: replace it.
```

## Step 2: add the decisions agent

Save this as `campaign-ops/.claude/agents/decisions.md`. It runs on the smallest model and can only read, which is what keeps it cheap enough to ask on every judgment call.

Copy

```
---
name: decisions
description: Answers "what do we do when..." for other agents from decisions.md. Use before any campaign judgment call.
tools: Read, Grep
model: haiku
---
You answer one question from decisions.md in this folder. You change nothing.
1. Find every line in decisions.md that applies to the question.
2. Return those lines word for word, each with its line number.
3. If none applies, return exactly: NO PROGRAMMED DECISION, then the question in one line.
Never invent a decision. Never soften or merge two lines into a new rule.
```

**Then tell every other agent to use it.** Add one line to the folder's `CLAUDE.md`: *Before any campaign judgment call, ask the decisions agent. On NO PROGRAMMED DECISION, stop and put the question in today's note.*

## Step 3: close the loop every week

Read the week's NO PROGRAMMED DECISION questions from your notes. Answer each one, add it to `decisions.md` with its reason, and the same question never reaches you again.

## Worked example

**WEAK** "List came back thin. I'll just try some more sources."

*No rule, so the agent spends on whatever it thinks of first.*

**PROGRAMMED** "Coverage on the first pull is low. decisions.md line 36: pull all employees of 2 to 3 companies and reverse engineer the titles. Doing that before any new source."

*It names the line, so you can check it and change the rule instead of arguing with the agent.*

## Before you rely on it

* **Check the reasons:** every decision you added says why, in one line.
* **Check the reach:** the decisions agent has Read and Grep only.
* **Check the miss path:** ask it something the file doesn't cover and confirm it says NO PROGRAMMED DECISION.
* **Check the habit:** the questions it couldn't answer this week are now in the file.

## Related

* [Budget every campaign](#/l/80f720c5a1) (next)
* [Run campaign management in the background](#/l/d12a36591d) (before this)
* [Split out catch-alls and security gateways](#/l/a21c220fbb)
* [Forks in the road](#/l/e97cc7df69)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Budget every campaign

Lesson id 80f720c5a1. Source: https://www.skool.com/legion/classroom/f857ae39?md=ca227e69b9a148e49c99370f5a7ab229

Outcome: every campaign you run has an ID and a ceiling, the agent stops when the money runs out, and you've seen a cost projection before approving a run.

**When you're done:** every campaign you run has an ID and a ceiling, the agent stops when the money runs out, and you've seen a cost projection before approving a run.

**Do this now:** pick your next campaign and write its ID and its ceiling in one line. If you don't know what ceiling to pick, use $60.

**The goal is simple:** use the cheapest model that gets the thing right, give every campaign a budget, and make sure the team can't accidentally spend past it. This lesson is the budget. The model is [the next lesson](#/l/d6d7c43096).

## 1. Budget before you automate

### Every campaign gets a ceiling

* **Set the limit first.** I build budgeting into my agentic workflows before giving agents room to run. I don't want to hand off a goal and wake up to an $8,000 bill.
* **Start with a defined allowance.** My default is a $60 campaign budget without approval for more. Smaller jobs get smaller budgets.
* **Stop when funds run out.** The agent needs to explain what's left and ask for more. I've had it stop with $0.28 remaining.

### One campaign, one running budget

* **Assign a campaign ID.** I attach the budget to that ID and carry it through the entire workflow.
* **Count every stage.** Another tool call, subagent or pipeline step doesn't get a fresh allowance.
* **Keep state and spending connected.** SQLite tracks what's been done and where tasks stand. My custom LG Runtime handles the budget.
* **Check spending during execution.** I want cumulative costs checked as tools run, rather than finding out what happened after the campaign is finished.

### The member version

My LG Runtime is my own setup. In the [Go to Market Orchestrator plugin](https://github.com/JoinLegion/gtm-orchestrator), the same job is done per campaign folder. Put the ceiling in the campaign's `contract.yaml`:

Copy

```
spend_ceiling_usd: 60
```

The plugin ships a spend ledger and a spend guard. Every cost on the ledger counts toward one campaign total, and the guard refuses a paid call that would take that total past the ceiling, so a subagent can't start from zero. The plugin's paid spam and reading-level checks already run through the guard. For anything else you or your agent run by hand, put the cost on the same ledger and read the total before the next paid step:

Copy

```
cd ~/plugins/gtm-orchestrator
PYTHONPATH=lib .venv/bin/python -m gtm_lite.spend_ledger append --campaign-dir <campaign folder> --stage enrich --provider <tool> --cost-usd 4.20 --note "hand-run lookup"
PYTHONPATH=lib .venv/bin/python -m gtm_lite.spend_ledger show --campaign-dir <campaign folder>
```

`show` prints the campaign total and where each dollar was recorded. Paid people lookups also need your yes every time, whatever the ceiling.

## 2. Control access across the team

### Permissions and budgets do different jobs

* **Centralize secrets.** I use Infisical to manage which people and projects can access which keys. Members get the same with the [Secrets CLI](https://github.com/JoinLegion/secrets-cli) on their own Infisical.
* **Update credentials centrally.** I don't want environment files passed around the team every time we add a tool.
* **Cover tools outside the MCP.** New CLIs and other services still need permissioned access.
* **Keep budget enforcement separate.** Secret management controls access. My runtime controls what the workflow is allowed to spend.

### Close the routes around your controls

* **Remove unmanaged access.** Direct provider keys sitting in old environment files can let people bypass the intended workflow.
* **Make usage attributable.** I want to know who used a paid resource, for which client, and for which campaign.
* **Check what limits actually do.** An alert is useful, but if I need spending to stop, I need an enforced limit.
* **Track campaign economics.** Knowing what each person or tool spent is useful. I also need the total cost of the campaign across everyone and everything involved.

## 3. Forecast the work before approving it

### Use the prices you actually pay

* **Know the unit costs.** My runtime uses tool pricing, credit costs, subscription tiers and negotiated deals.
* **Estimate before launch.** If I'm processing 9,000 companies, I want a cost projection before approving the run.
* **Enforce the approved amount.** An estimate helps me decide. The runtime keeps the work within the budget afterward.

### Make the budget influence the plan

* **Choose affordable sources.** If paid discovery eats the allowance, the agent should consider free directories or another approach.
* **Reserve money for validation.** Finding contacts means very little if there's no budget left to check them.
* **Package repeatable methods.** I want reusable qualification components with known costs, including structured checks that don't need an AI call for every step.
* **Escalate deliberately.** If the job genuinely needs more money, explain why and ask.

**I've seen a constrained agent** work through government sites and directories to turn a tiny initial list into roughly 1,700 validated contacts. The budget pushed it to be more resourceful.

## The forecast template

Copy

```
Campaign ID: <id>
Ceiling: <$60 unless approved>
Records to process: <count>
Per stage: <stage, tool, unit cost you actually pay, records, cost>
Held back for validation: <amount>
Projected total: <amount>
Over the ceiling? <no, or why it needs more and what it buys>
```

## Agent prompt

Copy

```
Before you run anything for campaign <id>, read its contract.yaml ceiling and the spend ledger.
Fill in the forecast template using the unit costs I actually pay (ask me for any you don't know,
never guess a price). Hold money back for email validation. If the projection is over the ceiling,
first look for free directories or a cheaper source, then show me the cheaper plan and the full one.
Do not start until I approve a number. While running, check cumulative spend after every paid step,
and stop with what's left and what you'd do next when the money runs out.
```

## Before you approve a run

* **Check the ID:** the campaign has one, and every stage uses it.
* **Check the ceiling:** it is written down, and it is $60 unless you approved more.
* **Check the forecast:** it uses your prices and holds money back for validation.
* **Check the keys:** they come from your secrets manager, not an old `.env`.
* **Check the stop:** when the money runs out, the agent explains what's left and asks.

## Related

* [Use the cheapest model that gets it right](#/l/d6d7c43096) (next)
* [Program your decisions once](#/l/e45fd9fa86) (before this)
* [Run it without burning out](#/l/a6b286ac12)
* [Run the email waterfall](#/l/5d7c9f74b8)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Use the cheapest model that gets it right

Lesson id d6d7c43096. Source: https://www.skool.com/legion/classroom/f857ae39?md=9f58de2610854a7a873dbe88b4d45558

Outcome: one step in your campaign workflow has a scored test set, a baseline, and the cheapest model and prompt that still meet its quality target, and you have a date to audit the rest.

**When you're done:** one step in your campaign workflow has a scored test set, a baseline, and the cheapest model and prompt that still meet its quality target, and you have a date to audit the rest.

**Do this now:** pick the one AI step you run most, usually company qualification, and pull 50 real inputs you already know the right answer for.

**The target stays the same:** the cheapest model and workflow that get the thing right. Budgets ([the last lesson](#/l/80f720c5a1)) stop overspending. This is how the same work costs less.

## 1. Define "right" before comparing prices

* **Set a quality target.** I need to know what a correct qualification, useful research result or acceptable email looks like.
* **Test the real task.** Basic B2B classification, account research and copy generation don't automatically need the same model.
* **Inspect the inputs.** What did we scrape? What research did we collect? Does the model have enough evidence to make the decision?
* **Measure the full result.** A lower token price isn't a saving if the workflow creates more retries, cleanup or human review.
* **Use stronger models when needed.** If the cheaper option can't reliably meet the requirement, it isn't the right choice.

## 2. Hill-climb toward a better cost-quality result

* **Establish a baseline.** Start with representative tasks and a way to score whether the output is right.
* **Inspect the failures.** Understand what went wrong before changing the prompt or model settings.
* **Change one thing at a time.** Test an improvement, measure its effect, and keep it only if it helps the objective.
* **Hold quality steady while reducing cost.** Compare model choice, effort and prompt changes against the quality requirement.
* **Keep unseen test cases.** Better results on examples used for tuning don't prove the workflow improved generally.
* **Stop when gains aren't meaningful.** Don't keep spending on changes that are smaller than the evaluation's noise.

Claude's own guide walks the method: [Automating eval design and hillclimbing](https://claude.dev/blog/automating-eval-design-and-hillclimbing/).

**When the output itself needs to get better,** I use one prompt. Imagine the current output is a 3/10. What would it take to get to a 7/10 and a 10/10? Based on the context of the task, identify the most relevant dimensions to evaluate the work against, and use those dimensions to work up the chain. Repeat 3 to 4 times, aiming for 7/10 first, then 10/10, and stop when improvements have diminishing returns. Subagents with clear context windows should handle the review.

## 3. Cut avoidable token spend

### Structure prompts for caching

* **Shared instructions first.** I keep reusable instructions at the beginning of the prompt.
* **Prospect details last.** Custom variables and research go at the bottom.
* **Keep the prefix stable.** The more shared content stays unchanged, the more opportunity there is for caching.
* **Check actual usage.** I don't assume caching works just because someone says it's enabled. Auto-compaction doesn't prove it either.
* **Consider execution options.** Lower-cost routes such as Flex, where appropriate, sit alongside model selection and prompt design.

### Generate only what needs generating

* **Enrich variables first.** I usually put researched variables into controlled copy rather than generate a new email from scratch every time.
* **Use generation where it earns its place.** One-to-one AI copy makes sense when the research varies enough that the system needs to decide which facts to use.
* **Keep simple work simple.** If a structured method gets the thing right, I don't need to turn it into an open-ended reasoning task.

## 4. Make efficiency part of the team's job

### Reward savings that preserve quality

* **Own the economics.** I expect GTM engineers to think about the cost of what they build, alongside whether it runs.
* **Compare approaches.** Test non-AI methods, lower-cost models and stronger models against the same quality standard.
* **Pay for demonstrated improvements.** An incentive I'd use: get a lower-cost qualification workflow to 96%+ accuracy and earn 10% of the savings from its first two months.
* **Protect the output.** Cutting the bill by making the result worse doesn't count.

### Review choices regularly

* **Audit model usage.** Every two weeks or monthly, list what's actually running and compare it with newer options.
* **Flag replacements for testing.** Don't leave workflows on an expensive old choice because nobody revisited it.
* **Audit tools by their job.** Give me the tool, what it's for and the main work it spends money on.
* **Question the method too.** Sometimes the answer is a cheaper supplier. Sometimes it's a simpler workflow or removing the need for that tool altogether.

## The system I'm aiming for

* The team knows which resources it can access.
* Every campaign has an approved budget.
* Spending stays attached to the work across every stage.
* Agents can choose their approach within those limits.
* More spending requires approval.
* Model and workflow choices are tested against real quality requirements.

That's how I give agents autonomy without giving the business an open-ended bill.

## The test card

Copy

```
Step: <for example, company qualification>
Right means: <the answer and the evidence it must cite>
Quality target: <for example, 96%+ on held-out cases>
Tuning set: <count>   Held-out set: <count, never used for tuning>
Baseline: <model, effort, prompt version, accuracy, cost per 1,000 rows>
Change tried: <one change>   Result: <accuracy, cost per 1,000 rows>   Kept? <yes or no>
Next audit: <date, two weeks or a month out>
```

## Agent prompt

Copy

```
Hill-climb this step of my campaign workflow: <step>. My quality target is <target>.
1. Split my labelled cases into a tuning set and a held-out set. Never tune on the held-out set.
2. Run the current model and prompt on the tuning set. Score it and price it per 1,000 rows.
3. Read every failure and tell me why it failed before you change anything.
4. Change one thing at a time: a cheaper model, lower effort, or one prompt edit. Keep it only if
   the score holds at the target and the cost drops.
5. Put shared instructions first and per-row details last, and report the cached tokens you actually saw.
6. Stop when the gain is smaller than the noise between two runs of the same setup.
7. Confirm the winner on the held-out set and fill in my test card.
```

## Before you switch models

* **Check the target:** "right" was written down before any price was compared.
* **Check the held-out set:** the winner was confirmed on cases it never tuned on.
* **Check the full cost:** retries, cleanup and review are counted, not only tokens.
* **Check the cache:** you saw cached tokens in real usage.
* **Check the date:** the next model audit is in your calendar.

## Related

* [Keep every record, with a retention line per provider](#/l/2e38114f73) (next)
* [Budget every campaign](#/l/80f720c5a1) (before this)
* [Forks in the road](#/l/e97cc7df69)
* [Run it without burning out](#/l/a6b286ac12)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Keep every record

Lesson id 2e38114f73. Source: https://www.skool.com/legion/classroom/f857ae39?md=8cef07da78e3431891a33de04c903c8f

Outcome: your campaign-ops folder has a retention rule every agent follows and a provider retention map, one row per data provider you pay, that your skills point to.

**When you're done:** your campaign-ops folder has a retention rule every agent follows and a provider retention map, one row per data provider you pay, that your skills point to.

**Do this now:** list every data provider you pulled from in the last 30 days, one per line. That list is the first column of your map.

## Why retention is a decision, not a cleanup

**Data is the expensive part.** Parsing, filtering and summarizing are free and can be redone any time. A provider response you paid for, a page that has since changed, or a reply thread can't always be fetched again. So when an agent deletes a source to tidy up, it turns a free re-derivation into a paid re-fetch, and sometimes into one you can never repeat.

**Agents tidy by default.** A background agent ([lesson 1](#/l/d12a36591d)) that "cleans up" a folder or rewrites a CSV with the rejected rows removed is doing what it thinks you want. The rule has to be written down before it runs.

## Step 1: adopt the retention rule

The [Go to Market Orchestrator plugin](https://github.com/JoinLegion/gtm-orchestrator) ships this as `rules/data-retention.md`, and its campaign skills work to it. The clauses:

* **Keep everything in full.** Raw provider responses, every enrichment field (not only the ones the current copy uses), rejected rows with their error, uploaded rows exactly as sent, Bison readbacks and reply bodies.
* **Rows change status, they are never removed.** A lead that fails qualification or bounces keeps its row and gains a status.
* **Derive alongside.** A Bison upload file is a new file next to the source. The source keeps every column.
* **A summary never replaces its source.** Keep the page after you score it.
* **Move, never delete.** A file that must go moves to `archive/<yyyy-mm-dd>-<slug>/`.
* **No expiry.** A shorter horizon exists only when you write one down for one client. A client's deletion request is your decision, recorded in `decisions.md` and run by you, never by an agent.

Using the plugin, you already have it. Without the plugin, copy those six lines into your campaign-ops `CLAUDE.md`. How to turn what you keep into your own database is in [Save everything: build your own database](#/l/c624d55548).

## Step 2: write the provider retention map

**The rule says keep. The map says what each provider lets you keep.** Every provider has its own terms on storing, reusing and reselling what you pulled, and they differ. I want that written once, in its own file, with a reference to it inside every skill that pulls from that provider, so the agent reads the line before it stores anything.

Save this as `campaign-ops/provider-retention.md` and fill one row per provider from that provider's own terms. Don't fill a row from memory or from another member's map, because terms change.

Copy

```
# Provider retention map

| Provider | What we pull | Where the raw response lives | What their terms allow us to store and reuse | How long we keep it | Terms checked on |
|---|---|---|---|---|---|
| <AI Ark> | <company and people records> | <campaign folder / step> | <from their terms page> | <indefinite, or the limit> | <date> |
| <DiscoLike> | | | | | |
| <Google Maps scraper> | | | | | |
| <email finder> | | | | | |
| <email validator> | | | | | |
| <EmailBison readbacks and replies> | | | | | |
```

**Then point your skills at it.** In each skill that pulls from a provider, add one line to its reference files: *Before storing data from <provider>, read its row in provider-retention.md.*

## Agent prompt

Copy

```
Build my provider retention map. Read every skill and script in this folder and list each data
provider they call. For each one, find that provider's current terms page and fill one row of
provider-retention.md: what we pull, where the raw response is saved, what the terms say about
storing and reusing it (quote the line and link the page), how long we keep it, and today's date.
If you can't find a provider's terms, write NOT FOUND in that row. Never guess a term.
Then add a one-line reference to provider-retention.md in each skill that calls that provider.
Delete nothing. Move nothing.
```

## Before you trust it

* **Check the rule:** every agent in campaign-ops is told rows change status and nothing is deleted.
* **Check the map:** every provider you paid in 30 days has a row with a quoted term and a date.
* **Check the skills:** each one that pulls data points to its provider's row.
* **Check the gaps:** every NOT FOUND row has an owner and a date to fill it.

## Related

* [Run campaign management in the background](#/l/d12a36591d) (back to the start)
* [Use the cheapest model that gets it right](#/l/d6d7c43096) (before this)
* [Save everything: build your own database](#/l/c624d55548)
* [Program your decisions once](#/l/e45fd9fa86)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Put your campaign loops on a schedule

Lesson id 0e8bd4576e. Source: https://www.skool.com/legion/classroom/f857ae39?md=84d9cfadcf0d4f848e090c8a2a44236a

Outcome: you'll know which of your campaign loops to schedule first, what each one reads and waits for you on, and which repo to pull for each instead of building it yourself.

**When you're done:** you'll know which of your campaign loops to schedule first, what each one reads and waits for you on, and which repo to pull for each instead of building it yourself.

A winning campaign doesn't stop because the copy got worse, it stops because it ran out of people.

So the first loop worth putting on a clock watches for that - every day it reads which campaigns are winning and how many usable leads each has left, and when a winner is down to half, it starts building the next batch.

Nobody types a prompt - you get a proposed batch, and you say yes or no before a single lead goes in.

That's what I mean by a production loop, and there are four of them - they come before every other job in this lesson.

**If a job below ships in the GitHub we gave you, pull it - don't rebuild it.**

**Do this now:** pull [bison-autopilot](https://github.com/JoinLegion/bison-autopilot), run the lead-ops brief or the campaign deep-dive in dry run, and read what it found. Both are read-only and feed the loops below.

[Run campaign management in the background](#/l/d12a36591d) sets up the campaign-ops folder and Bison Autopilot in dry run - do that first. [Cron jobs: make work happen in the background](#/l/0b99585753) covers the four rules every scheduled job follows.

Designing Loops for Marketing Work walks through each loop step by step.

This lesson is what each one looks like once it's running on a schedule, and where you get it.

## The four production loops

### 1. Refill a winning campaign

* Runs - every day in our design, before sending starts
* Why that often - you want a winner getting new leads before it runs dry, so the batch gets planned once it's down to half its usable leads or ten sending days of runway
* Reads - every running campaign that isn't trigger-based, its interested leads per contact, the leads it has left, the websites of the companies that got interested, and the campaign's contract
* Writes - a proposed batch of lookalike companies built from those websites, leaving out every past contact for that client and carrying over the original campaign's variables
* You approve - every paid contact pull and every lead load into the live campaign
* Eligibility - leave out opted-out, unsubscribed, suppressed and bounced contacts, wait six months after a "not interested" reply, and recheck before loading
* Stops - a winning campaign going quiet, or the same people getting emailed twice

In your GitHub - not shipped as one scheduled job yet, so pull the parts:

* [bison-autopilot](https://github.com/JoinLegion/bison-autopilot) - the lead-ops brief runs Monday and Thursday at 8am Eastern and lists which campaigns will run out of leads soon and which are winning, and it's read-only
* [gtm-orchestrator](https://github.com/JoinLegion/gtm-orchestrator) - the `discolike` skill finds lookalike companies from seed domains, and `campaign-pipeline` builds the campaign and waits for you to type `launch approved`
* [bison-autopilot](https://github.com/JoinLegion/bison-autopilot) - the lead loader runs every 15 minutes and adds the leads you send it, holding back any row missing a name, company, title or a variable the copy uses

### 2. Rerun after 1,000 eligible leads

* Runs - every week, checking a running count for each campaign
* Why that often - a lead's ready again once 30 days pass since their last email, and once one campaign has 1,000 of them, a rerun starts
* Reads - each campaign's past contacts, their last-contact date, and a check that they still work at the company we emailed
* Writes - a rerun proposal with the people who passed, plus a new split test pulled from the last round's replies - and the copy should change a lot, so it doesn't go stale
* Eligibility - 30 days and still at the company aren't enough on their own. Leave out opted-out, unsubscribed, suppressed and bounced contacts, wait six months after a "not interested" reply, and recheck before loading
* You approve - loading the batch and the new test
* Stops - rerunning people who left the company, or sending the same copy to the same list again

In your GitHub - not shipped yet, so run it by hand from the steps in Designing Loops for Marketing Work.

### 3. Weekly campaign learnings

* Runs - weekly
* Why that often - this loop feeds the other three
* Reads - every campaign's engagement and bookings by persona, by segment and by company, the replies, and research on each company that engaged (growing or shrinking, hiring, blogging, running ads, size, funding)
* Writes - a learnings doc for the campaign manager covering the objections that repeat, whether we're reaching the right person, and which persona and campaign type book the most
* You approve - which learnings carry into the next campaigns
* Stops - writing the next round of campaigns without knowing what the last round taught you

In your GitHub - not shipped as a scheduled job yet, so pull the closest thing:

* [gtm-orchestrator](https://github.com/JoinLegion/gtm-orchestrator) - the `cold-email-weekly-rhythm` skill gives you the Monday weekly report (rates and reply categories per campaign), Friday campaign retros and Friday lead intelligence (a verdict per vertical, with interested-reply excerpts), but it's a playbook you put on your own calendar, not a job that runs itself

### 4. The 1,000-send split test

* Runs - every 1,000 sends, with at least 48 hours between tests
* Why that often - it runs on a number, not a date, so each 1,000-send snapshot is one round and each round tests one change
* Reads - each campaign's sends, replies, interested leads per contact, and the reply text
* Writes - track 1 is for campaigns with no clear winner - turn off the ones losing hard, keep the winning offer, and test an objection, social proof or a softer or harder CTA. Track 2 is for scaled winners - raise reply rate without touching the offer by testing subject lines, signatures or tone, and before a track 2 test goes out, three separate agent checks compare old copy to new to make sure the offer didn't change. You get current copy next to new copy
* You approve - any copy change past a simple tweak, and any spend increase
* Stops - picking a winner off too little data, or a reply-rate win that quietly costs you interested leads

In your GitHub - not shipped as a scheduled job yet, so pull the parts:

* [gtm-orchestrator](https://github.com/JoinLegion/gtm-orchestrator) - the `experiment-design` skill sets up single-change tests and the sample size each one needs
* [bison-autopilot](https://github.com/JoinLegion/bison-autopilot) - the campaign deep-dive runs at 7:30am Eastern every day and saves the sends, replies, bounces and interested leads for each step and variant, and it's read-only

On all four loops the scheduled job only reads, ranks, prepares and flags - loading the leads, changing the copy and approving any spend stay with you.

## The other jobs you can have

These keep the campaigns healthy underneath the loops, and every one in this table ships in a repo you can pull today.

Each bison-autopilot automation starts off and in dry run, so you turn them on one at a time.

* **Bison sync - copies your inboxes and their stats, and asks Bison to re-check MX records**: When it runs: 6am and 6pm Eastern; In your GitHub: [bison-autopilot](https://github.com/JoinLegion/bison-autopilot), ready
* **Bounce guard - pauses a campaign on a serious bounce code, or when one sender domain bounces 3 or more times in 60 minutes**: When it runs: When Bison sends the bounce; In your GitHub: [bison-autopilot](https://github.com/JoinLegion/bison-autopilot), ready
* **Account health sweep - tags inboxes over 5 percent bounces in 7 days, and flags inboxes under 1 percent replies after 25 sends**: When it runs: 8am UTC daily; In your GitHub: [bison-autopilot](https://github.com/JoinLegion/bison-autopilot), ready
* **Warmup complete and auto ramp - takes the warming tag off after 21 days, then raises send limits by at most 4 a day**: When it runs: 9am and 9:30am UTC daily; In your GitHub: [bison-autopilot](https://github.com/JoinLegion/bison-autopilot), ready
* **Sender inbox sync - keeps your list of sending inboxes current**: When it runs: Hourly; In your GitHub: [bison-autopilot](https://github.com/JoinLegion/bison-autopilot), ready
* **Booked-lead blacklist - blacklists the booked leads you send it, and their company domain, so no campaign emails them again**: When it runs: Midnight Eastern; In your GitHub: [bison-autopilot](https://github.com/JoinLegion/bison-autopilot), ready
* **Campaign alerts - scores every active campaign for high bounces, low replies, winners and nearly finished, then sends one digest, and never pauses anything**: When it runs: Hourly, 8am to 4pm Eastern, weekdays; In your GitHub: [bison-autopilot](https://github.com/JoinLegion/bison-autopilot), ready
* **Reply intake and reply catch-up - stores every reply, and catches the ones the webhook missed**: When it runs: Live, plus every 30 minutes; In your GitHub: [bison-autopilot](https://github.com/JoinLegion/bison-autopilot), ready
* **Reply poller - pulls every client's replies into one inbox where you set a category on each**: When it runs: Every 5 minutes; In your GitHub: [fastreply](https://github.com/JoinLegion/fastreply)
* **Reply cleanup - an AI reads new replies, blacklists unsubscribes and adds the right person when someone says "talk to Jane"**: When it runs: Every 5 minutes; In your GitHub: [bison-autopilot](https://github.com/JoinLegion/bison-autopilot), preview
* **AI reply drafts - drafts an answer to each new reply, with a Send button in Slack if you set it up**: When it runs: Every 5 minutes; In your GitHub: [bison-autopilot](https://github.com/JoinLegion/bison-autopilot), preview
* **Out-of-office resume - once you mark a reply as out of office, they get the emails they had left the day after they're back**: When it runs: Hourly, 9am to 4pm Eastern, weekdays; In your GitHub: [bison-autopilot](https://github.com/JoinLegion/bison-autopilot), preview
* **Campaign metrics and paused-campaign analysis - daily snapshots, and which paused campaigns deserve a restart**: When it runs: Every 2 hours on weekdays; In your GitHub: [bison-autopilot](https://github.com/JoinLegion/bison-autopilot), preview

We run more than this, and these aren't in your GitHub yet:

* Reply scoring - we run it automatically, and the closest you can pull today is reply cleanup (preview), or setting categories by hand in fastreply
* Our signal jobs - funding rounds, product launches and hiring sweeps, plus the dashboard that watches them, and while the [scraper-pack](https://github.com/JoinLegion/scraper-pack) has `hiring` and `sec` lookups you can run on demand, there's nothing on a schedule
* LinkedIn engagers and warm leads - we scrape the people engaging with watched profiles, then score them against the ICP. Both repos (linkedin-engagements, linkedin-warm-leads) live outside your GitHub today, and the engagers scraper needs a data-collection workflow that isn't included
* Inbox placement tests - bison-autopilot leaves these out because Bison has no API to start them
* Domain blacklist checks and inbox batch rotation
* Our reply tone and style refresh, data checks, invoice and tool cost sync, and model credit check

How to set any of these up is in the toolkit lessons - [Bison Autopilot](#/l/2c52f224fd), [FastReply](#/l/15e5f39d5f) and Build a warm leads list.

If you want an agent loop that checks its own work before it reaches you, pull [loop-engineer](https://github.com/LeadGrowGTM/loop-engineer) from Build an agent loop that checks itself.

## Weak and good

Weak, then Good

* **Rebuilding a bounce guard from scratch**: Pulling bison-autopilot and turning bounce guard on after a day of dry run
* **Scheduling every job at once**: Refill and the split test first, then the jobs that protect them
* **A loop that loads leads on its own**: A loop that proposes the batch and waits for your yes
* **"The refill job runs every day," when only its parts ship**: Saying exactly what ships, what's a playbook, and what you run by hand

## Paste this into your agent

Copy

```
Help me put my cold email loops on a schedule. Start with the four production loops: refill a winning campaign, rerun after 1,000 eligible leads, weekly campaign learnings, and the 1,000-send split test with at least 48 hours between tests. For each one, tell me how often it should run and why, what it reads, what it writes or flags, and what must wait for my approval: every lead load, every copy change past a simple tweak, and any spend. Then check the repos I already have before you build anything: JoinLegion/bison-autopilot, JoinLegion/gtm-orchestrator, JoinLegion/fastreply. For each job, say whether a repo already does it and which part. Use the repo instead of rebuilding it. Mark anything no repo covers as "run by hand for now." Start every automation in dry run, and don't schedule or turn on anything until I approve.
```

## Related

* [Run campaign management in the background](#/l/d12a36591d)
* [Budget every campaign](#/l/80f720c5a1)
* [Production-level agent loops](#/l/a1504a653a)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.