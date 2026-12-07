# Section 18: Agent-Native Systems


### Start here: going multiplayer is the next layer

Lesson id 448591f02f. Source: https://www.skool.com/legion/classroom/a0f21cfe?md=71f38ac6ba4340468a1ac829b7dc13c7

Outcome: you know the order to set up your clients, skills, agents, keys and pipelines so a team, not just you, can run the same system.

**When you're done:** you know the order to set up your clients, skills, agents, keys and pipelines so a team, not just you, can run the same system.

**Do this now:** write down which of the five steps in part 1 you already have. Start the lessons after this one at the first step you are missing.

## Part 1. Going multiplayer is the next layer

You can be AI native on your own. One person, one Claude Code, a pile of skills on your laptop.

That breaks the day a second person touches the work. Now two people are working from two different setups, and you have to keep the work consistent anyway.

**Going multiplayer is the setup that lets your whole team, and all your agents, work the same way on every client.**

Get your data into one place first - a Supabase, so you reuse data you already paid for.

Then set up the rest in this order:

1. Every client in git - one repo per client
2. Your skills in one plugin - so the whole team runs the same playbook
3. A first mate - one main agent that runs the others
4. Your keys in one vault - scoped per person and per client
5. Pipelines - the same steps for every campaign, with a hard check at the end

After that, two habits keep making it better. Review every session, and hill climb the skills that are bad.

Haven't run one agent loop yet? Start with "Level 3 - Take It Multiplayer (Weeks 09-12)". These write-ups come after that, when you're running real client work across a team.

## Part 2. Put every client in git

Step one is git. If your clients aren't in git yet, start there.

**Give every client its own repo, and every client can get its own agent.**

One repo is one client. So you can have one smart, dedicated agent per client, and it only ever works on that client.

Git also gives you time travel.

Say you approve an experiment for a client, like going after the founder persona. Next week you compare the new week to the old week, and the results went down. With git, the experiment is one version and the old way is the version before it. If an experiment fails, you roll back.

That's what keeps agent work from getting messy:

* Client work stays split up - one client's change can't mess up your other clients
* Client work can go back in time - make a mistake on a client, go back
* Work moves between people - everything you do on your computer can now show up on your partner's computer

That last one is the multiplayer part. You both check in and check out the same information, per client.

You also get control. You can set rules so certain files can't change without your approval. Maybe the company file. Maybe the ICP. Changes show up as pull requests, and you approve them.

## Part 3. Ship your skills as one plugin

A plugin is a group of skills, agents and scripts. It can even hold your MCPs. Every tool has a different name for it, but it's the same idea.

**Once your clients are in git, your first move as a team is to wrap everyone's skills into one plugin.**

Get rid of the duplicate skills that fight with each other.

Every client repo gets the plugin. Clients don't get their own special skills, and nothing gets copied over by hand.

The reason is updates. Say your team finds a better way to build Google Maps lists, one that gets 30% more email coverage. Without a plugin, you go update every client by hand. With a plugin, you update the one repo that ships it, and every client gets the new version.

The plugin is also what keeps work the same across your team.

You own the skills, the agents and the way things get done. When you hire someone, their Claude Code inherits your way of doing things. What goes into a client repo shows up as a pull request. Once they understand the system and what data is allowed where, they can own it too.

### Two rules I'd keep

* Keep fulfillment and building apart - my plugin fulfills, and my Trigger.dev builds for enrichment and signals live in a whole other checkout
* Keep dev skills out of client repos - your grill-me or Superpowers skills are bloat in a client repo, and bloat makes agents use the wrong skill

### One plugin or a few

I keep one plugin for every client. An average skill is about 40 tokens. If four skills are different across clients, that's 160 tokens, and I'm not making and versioning a whole new plugin for that. If your client types are far apart, like local business clients, you can split. Make that call for yourself.

### Your MCPs go in too

Set up your own Code Mode MCP. It's about a day of work, and you get all your tools in one surface that takes about 400 tokens and goes wherever you go. Setup is in "Legion Toolkit - Code Mode MCP (one-tool)".

### Go deeper

The bigger case for plugins over client-specific code is in [Why we ship plugins, not client-specific code](#/l/cd29e21178). To install ours, see "Plugin Downloads and Install".

## Part 4. Review every session

The most important thing you do after a session is a session log review.

At the end of a session, you'll notice what slowed you down. One time my Email Bison upload got stuck on variable differences. Another time my campaign naming didn't match my upload script, so I had to go back and forth fixing it.

It could be anything. Tell Claude: "Go through all of the session logs for this session."

This is why every client gets its own project. When you're in a session, you're only in that client and the campaign you just built, so the review only looks at that.

Then:

1. Find the fix - a grill-me skill at your user level can ask you how you'd want it done next time
2. Flag it as an issue in GitHub
3. Tag your teammate to review it
4. Ship it into the plugin

**The fix doesn't get stuck in one client, because it goes into the plugin.**

One person's lesson turns into value for the whole team, on every client and every launch.

Do that after every session and your campaigns get into a loop that keeps making them better.

## Part 5. Hill climb the skills that are bad

Your first version of a skill should be the way you already do the work. That's your SOP, written down.

**Hill climbing does a lot of the rest, and it's how skills get good.**

Hill climbing means you give the agent a benchmark and let it run experiments to hit it.

Take list building. You build a list yourself in AI Ark and get coverage and accuracy you're happy with. Give the agent that list, so it can see the number of companies and how accurate the first 300 are. The whole data set is even better.

Then tell it to hill climb the skill. It tries a bunch of experiments with how the skill runs, how the scripts run and how filters get picked. The goal is to match your benchmark, or find more target people at the same quality or higher.

Each of those runs is its own session.

The hard part is designing the eval loop, so start from what Claude published. The method is in "How we made claude.ai 3x faster in two weeks" (https://claude.dev/blog/how-we-made-claude-ai-faster/). The tool for running evals on your own plugin is claude plugin eval (https://code.claude.com/docs/en/plugin-evals).

I did this on Free Signals at joinlegion.io. I had expensive tools and cheap tools. I asked for a hill climb that lets the cheap tools learn from the expensive ones.

The agent came back with Exa as the benchmark, since Exa covers a lot more ground for a lot more money, and turned Exa's searches into experiments on the cheap tools. Now the cheap tools get 80% more coverage. Not all the way up to Exa, but 80% more.

Use the same loop to test your own skills on speed, quality and consistency. [What hill-climbing taught us](#/l/eac702709e) adds our own results from the copy skills.

## Part 6. Turn your don'ts into hooks, and lock up your keys

Any problem you run into should become something deterministic - something that stops it the same way every time.

Blowing a budget, leaking a secret, you name it. Don't fix it with a "don't" in your CLAUDE.md, your AGENTS.md or your skills.

**The don'ts that would wreck you need to be hooks or scripts.**

A hook blocks the action. The agent tries the bad thing, the hook pops it in the mug, and it course corrects.

### Lock up your keys

You know the scramble. You have access to a tool but this repo doesn't, or this agent doesn't, or your partner has the API key. So you check Bitwarden, then NordPass, then dig through Telegram.

Set up Infisical instead. It's free. Your secrets sit behind a CLI your agents can use, and you scope it by project and by machine:

* A new GTM teammate - gets everything the GTM plugin needs, and not your Stripe API key
* A client - gets only its own Email Bison key, for its own workspace

Install steps are in "Legion Toolkit - Infisical CLI (lg)" and "Deep Dive 00 - Minimum Setup to Run GTM From Claude Code". Locking down what a teammate can do is in "Week 11 Build - Authenticated Private Deployment and Teammate Access".

## Part 7. Run a first mate, so agents bring you decisions

Do you end up waiting on Claude Code before you can give it more to do? That's a big problem, and a first mate fixes it.

Your main agent should be a first mate. It takes in what you say, hands the work to sub-agents and reports back. It just talks to you.

For that to work, each sub-agent owns one job. List builder, copywriter, researcher, strategist. The main agent in the repo, the one your CLAUDE.md or AGENTS.md sets up, just tells them what to do.

That's the first stage of agent leverage.

The next stage flips it. You stop telling agents what to do, and they bring you decisions in one place. That can be Slack, Telegram or email.

Each client agent can run on a schedule. Once a week it tells you which campaigns are performing, which domains are getting bounces, and which job titles and departments reply the most. You approve an experiment, and it goes back to that client's agent.

When my client work has an issue, it shows up in Telegram: "Hey man, we're seeing a downtrend week over week. Here's the actions I think I should take. Do you approve?" I tell it a couple of changes and to get to work, and a couple hours later it comes back with what's going on.

**That's how you do a ton of client work at once, because it runs in the background.**

I've got agents running in the background all day, and I never have to think about them, because there's budget control and safety nets based on limits I set.

Keep the context small while you do it. Each client gets its own repo with its own sub-agents.

How to build the first mate itself, with workers, a work queue and budgets, is in [Make your agent a manager, not a doer](#/l/7304eadad7), [Keep your work in a queue](#/l/70b638b4df) and [Budget money, quota and attention](#/l/47f94f611c).

## Part 8. Build one pipeline every campaign runs through

Once your keys, projects and plugin are under control, you're ready for pipelines. Some people call them state machines. I call them pipelines because "state machine" sounds annoying.

Think of your work as a factory line where agents hand work to agents. That's all an "agent factory" is - a set of pipelines that work with each other.

A pipeline is a path with checkpoints. Each checkpoint has to be done before work moves down the line.

Under the path, you set fixed rules for what can run at the same time. You might be happy with your first 300 companies and start annealing (tuning) a qualification prompt, while a sub-agent is still figuring out the copy.

At the end you want a hard check, because agents make mistakes sometimes. Mine is a list scorecard. Agents check every possible thing that could go wrong at a campaign launch and report back to me with the scorecard.

My system in a nutshell: strategy, copy, everything else agents, list scorecard, launch.

**As long as the agents stay inside the pipeline's budget, I decide the strategy and the copy and then I only check the scorecard.**

If they need more budget, they bring me evidence for why.

Mine is a 15-task pipeline for list building. I'm not going to push it on you. Decide what yours needs.

### Keep the state in SQLite

SQLite controls the state of the pipeline. Picture your CSV moving down the line, with SQLite keeping it up to date and tracking where it is.

When you come back, the agent checks one spot. Steps one, two and three are done, they passed their checks, and it's ready to keep going.

Be smart about what has to be true. Something like: we ran a qualification prompt that's at least 95% accurate. SQLite stores that the prompt ran. So when you come back after a weekend and ask "did we run that prompt?", you never get "I don't know, boss." You get back to work.

Hooks block the stupid stuff, and SQLite keeps track of what's done.

### What it looks like once it's running

Recently we went after a brand new market, South America, for a long-time client. My system knows that client so well in GitHub that it didn't ask me anything.

It ran the whole machine, found 20 contacts and had spent $4 of a $50 budget. Then it worked for two hours. It tried to scrape 40 directories, got 22, and they were all South American government sites I'd never heard of. For only another $4, it went from 20 contacts to 1,700 valid ones.

It gave me the list scorecard, I hit approve, and that campaign hit about a 25% positive reply rate. All I said was "let's try South America."

It only gets that good for clients you've had a while, not on your first go. You need defined parameters in your ICP scoring that get better over time.

Budgets and status tracking for the agents themselves are in [Budget money, quota and attention](#/l/47f94f611c) and [Write state down so a restart is a non-event](#/l/97409953ab).

## Agent prompt

Paste this into Claude Code in your workspace to find where to start.

Copy

```
Check which of the five going-multiplayer steps I already have. Read only.
Change nothing, install nothing, and never print a key.
First: is my data in one place, a Supabase, so I reuse data I already paid
for? Then, in this order:
1. Every client in git: one repo per client.
2. My skills in one plugin, in every client repo: no client-specific skills,
   nothing copied over by hand, no duplicate skills that fight, fulfillment
   kept apart from building, and no dev skills in client repos.
3. A first mate: one main agent that runs the others, with each sub-agent
   owning one job.
4. My keys in one vault, scoped per person and per client.
5. Pipelines: the same steps for every campaign, with a hard check at the
   end. Agents stay inside the pipeline's budget; if they need more, they
   bring me evidence for why.
Also check: are the don'ts that would wreck me (blowing a budget, leaking a
secret) hooks or scripts, not a "don't" in CLAUDE.md, AGENTS.md or a skill?
And do I review every session (find the fix, flag it as a GitHub issue, tag
a teammate, ship it into the plugin) and hill climb the skills that are
bad?
For each, tell me have, partly or missing, and what you saw. Ask me where
you can't see. Then name the first missing step: I start the lessons after
this one there. If I haven't run one agent loop yet, tell me to start with
Level 3 - Take It Multiplayer (Weeks 09-12) first.
Use no em dashes.
```

## Where this goes next

The lessons after this one build the manager, the queue, the state files, the budget, the decision layer, the review page and the plugin in detail. Start with [Make your agent a manager, not a doer](#/l/7304eadad7).

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Make your agent a manager, not a doer](#/l/7304eadad7)

### Build an AI-native agency: whiteboard session

Lesson id 39063852e3. Source: https://www.skool.com/legion/classroom/a0f21cfe?md=88bc3b4009b54aa7ae171a652005d5f7

Outcome: I drew the whole AI-native agency system on a whiteboard. It's 50 minutes on how to build an agency that can run at a 70%+ margin.

I drew the whole AI-native agency system on a whiteboard. It's 50 minutes on how to build an agency that can run at a 70%+ margin.

It shows how one go-to-market engineer on your team runs 10, 20, 30 clients, and how work done in one place gets used everywhere else.

When you're done: you can name the three layers and say which one you're on.

Do this now: watch layer 1, then check your own setup against it. You want one repo per client, with your tools and skills delivered into each one.

## In the video

* 0:30 The three problems: budget, tools and context
* 2:38 Layer 1: get your work into GitHub
* 12:41 Layer 2: working context and forever context
* 30:36 Layer 3: AI does good things without you asking
* 43:56 The next level: a founder brain for each person on your team
* 45:47 Recap

Two short stretches are blurred, at 13:22 and 25:36. I clicked into the wrong browser tab both times. Nothing from the lesson is missing.

The written version of this setup is "Start here: going multiplayer", the first lesson in this course.

## Transcript

Lightly cleaned from the recording's own transcript: filler and repeated false starts removed, wording kept. Times mark where each part starts in the video.

All right, today I'm gonna teach you how to build an AI-native agency that can run at a 70-plus percent margin. And if you're not looking to run an agency or you're not running a cold email agency, it'll still be relevant. Because this is probably the most important skill set you can deliver to any business that you would join as a marketing engineer, co-founder, C-suite, you name it. So first we need to establish what AI native looks and there's a few problems that need to be solved.

### 0:30 The three problems: budget, tools and context

So the first problem we have to solve is how do we control budget across the organization? The second thing we need to solve is how do we distribute our tools across our organization and keep them up to date? Without tool bloat. And then the third thing that we're gonna have to solve for in order to build a proper AI-native agency is how do we control context? I've spent a lot of time on these problems, so I'm excited to go through them with you. But what we're gonna do is we're gonna start with the toolset that's required to make it happen, and then we're gonna work our way down from there. And I'm going to, tool pill you. Throughout this conversation, while highlighting why I've settled on these tools to make it happen. The end state of a system like this is that you have a consistent place to deliver your tools to, and you have a consistent place that learns over time across all your clients as well as your internal motions.

And what this enables for the most part at least if you don't deliver it to your clients, is a true AI-native marketing flywheel, which is something I've described probably about 8 months ago at this point. And now we're here. This is exactly where I thought AI would head. And so in this video, I'm gonna go into detail on that. So, what do we need to begin with? Well, to begin with, what we're gonna need is to get our work in GitHub.

### 2:38 Layer 1: get your work into GitHub

We're going to need GitHub. And now, what does GitHub do? GitHub controls the state of context and tools. So if you're familiar with Clay's functions and how it makes it so that you can change one thing to change many things. That is what GitHub is for. And so GitHub can control a few things, but most importantly, it creates time travel. So the same way that you can go backwards in a Google document is the same way that you can go backwards in GitHub. However, you can go backwards in a much more controlled manner, and you can do it across the entire-imagine your entire Google Drive was stateful. And backed up every single time. And so what it creates is a bunch of beautiful checkpoints as you go. So that if you have a change from yourself or one of your team members and it's really bad, right, really sad change, you can just go back to when things were good and they were happy.

That's the most important thing with GitHub. What you need to understand with GitHub is that you should not create a big mono repo. There's a lot of influencers out there trying to tell you to do this. This is going to make it truly impossible to control state. If you have your company context and your client context inside of one repository, you are going to hate yourself in a very short period of time. And this is not scalable, no matter how many other go-to-market agency owners, which you may have seen, will try to tell you that this is true. I highly doubt this is how they're operating internally, and if they are, they're making a massive mistake themselves. So what happens? What ends up in GitHub? Inside GitHub, you're going to have different buckets. Okay, and the buckets you're going to have are going to be things like company context.

You're also going to have your internal tooling. Think scrapers. Think scrapers, scripts, skills. But I put skills here. No, scrapers, scripts, dashboards. And things of that nature. So if you have multiple businesses like me, which I shouldn't, but I do, you'll want separate ones. And you want separate ones per client so that you don't pollute things. The next thing you're going to want to have-by the way, if you already have this stuff, skip forward in the video because it just-I'm just gonna go from lowest level of complexity and then up the ladder until we have autonomy with our AI agent systems. So scrapers, scripts, dashboards, really, it's-it goes as deep down the rabbit hole as you want to for like we have, dev. Like anything you see in the GitHub is mostly internal tooling. And then next to internal tooling, we have, this is what I would call, yeah, this is what I would call like skills, systems, agents, state machines.

So like the dev skill plugin is like a bit of a different one because I view like development skills as a tool in the themselves, but like actual knowledge work skills, they end up in a plugin and they're their own special secret sauce is the way I would describe them. So this is going to be your unique way of doing things. Now, why do we want these separate? The reason we want these separate is because if you put tooling inside of company context or skills inside of company context and clients inside of company, the same company context, your skills are now tailoring themselves to too many different things Different companies, different clients need very niche things. Your systems of improvement all of a sudden break. You create a new campaign, that campaign shows up with issues inside of GitHub while another campaign is running for another client.

It's really hard to control state and control context. So what you want to do is deliver context where it's easiest to deliver it, which means every time you make a new client repo, you deliver your skills to the client. You deliver your tools to the client repo. I really hope this is this is making sense. I really hope I can make this not look so ridiculous. There we go. You should be delivering tools, skills, and systems into your client context. Well, when you go to do that workflow, there's gonna be a series of steps. And for each company, those series of steps, like the ICP, right, the copy. They're all going to be different, including where stuff goes, like where do you launch the campaign? It's gonna be like a different API. And so by delivering things to each context, you can begin to tailor the skills within that context to the client at hand by having a setup system, a tool setup, a skill setup.

So your onboarding should create this and deliver your tools and skills to it each time. That'll make every client a breeze, by the way. You can get going with campaigns in 24, 48 hours, like you name it. It becomes stupid simple. Why is this so important? You do a session log review, and when you do that session log review, Okay, when you do that session log review, you can ask to upgrade the tool and the skill and the system centrally And then distribute it to all your clients through one update. It's like that Clay Functions thing I mentioned. So this would be-you are in layer 1 of becoming AI native. If you get this done, you're ahead of probably 80% of agencies at this point, I would say, because people are getting this down pat now. Let's go to layer 2.

### 12:41 Layer 2: working context and forever context

So what makes this system better? Well, you want to be able to control short-term and long-term context is what's gonna happen next. So the next layer of this is to begin to make it easier to control your tooling, easier to control your skills, and easier to control your company context. You don't want just anyone to be able to change context, change tooling, change skills. So we're gonna call this Layer 2. And what happens in layer 2 is short-term, call it layer 2 short-term. So how do we begin to control context once the system starts to grow without having to think about it too much? Cause that sucks. Well, when you go to work on a company, because everything is in this one space. Go to market, client, whatever. And you're gonna make sure you open that file path. So Claude sits in that project, your AI sits in that project and knows to spin up workers in that project.

How do you make sure everything knows to align with that project? Well, you're gonna need a few precursor systems to make this work. And I'm gonna write them down for you. Precursors to making Layer 2 work: client IDs, client IDs, Infisical hosted on a VPS next to free. And you need to make your skills, systems, and tools into marketplaces. These are the 3 things that you're gonna get your AI to do with you. First off, why do we want client IDs? We want to have client IDs because client IDs will make it so that we can control what we're working on and what we're working with. If you create a good client ID system, then you can have all the API keys stored in Infisical connected to just that client ID. You can give permissioned access to all these API keys. You can even permission their access to only be accessible when you're in certain projects actively working, which means that you can make it so this client ID only works if you're in the correct company context.

So you create that client ID, you isolate the context, and you also get to give employee IDs and machine IDs. So, if you're interested in Groqbot, Hermes agent, or any hosted system that sits as a layer over top of everyone, maybe sits in Slack, which is gonna be the next layer that we'll get to, this, as a hint, is very important because if you have client IDs, and you put all your client IDs in a Supabase, a table Your client ID can now hold everything. About a client, which I'm sure this is something you are already doing. But if you hold everything about a client, right, and your agent reads, right, a Slack or an email, right, imagine this is client 1, Slack, email, you name it. It can now confidently begin to take action with isolated context and memory, which gets us into short-term context versus long-term context. You do not want all of your work to sync with GitHub because GitHub is slow.

You also do not want all of your work local because then how do you share work with your team? How do you take it multiplayer? So this is layer 1 of multiplayer AI native. Layer 2 of multiplayer AI native requires, in addition, 3 things. And the things that matter for this are in Infisical for sure. But how do we get to an upgraded version of this? So we're gonna call it upgrading, upgrade baby. Well, let's just copy and paste all this to make it faster. You want to have agent memory. So the agent memory GitHub is a, is a localized memory system that inside of the GitHub with Legion, we have turned into an online memory system. And this memory system controls context through client IDs, Infisical, and through GitHub and through who's using it. So if you're working on a client, right, if you're working on a client, you're gonna want to have read and write for client memory.

You may want to store work to SQL database. So AI-native project management. Or you can use something like Paperclip or Plane or really it doesn't matter too much. Whatever has enough throughput for you. It doesn't get this nonsense about, I was doing research or I was like all of these emergent ideas and systems. I was, I was testing out this workflow. We're not gonna use it. You don't want that stuff to end up in long, what I call like long-term memory, like the frozen memory of Git. You just want that stuff in agent memory. So as you're working on it, working memory. Across your team, across your agents, across your systems. It's hosted in a nice cloud for anyone to access. And what goes hand in hand with this memory-remember I said like tooling systems, like you need to deliver it to the right places-well, what goes hand in hand with this memory is going to be something called a Code Mode MCP.

A Code Mode MCP lets your agent-and it's being delivered now, it's something that was created by Cloudflare. It's being delivered to a lot of agent systems natively, but what it does is it makes it so that all of your tools-by the way, the reason you deliver tools to the right places is so you don't get context bloat. So you only want your go-to-market tooling inside of your client context. If you do a big monorepo, you're gonna end up with like content skills, development skills, tools, da, 100 different things that are just filling up your context window and making your agent do bad work. So a Code Mode MCP puts all of your tools a script away. So what it does is it lists things, right, as something that you can call a script to see, right, to reduce token cost. So it doesn't have to go sicko digging through little bits of context on every little thing.

Or every little tool, it can just call a script on the tool it needs, see the context from the MCP, and then run things from there. So that it's not seeing all of the stuff, it's just seeing the stuff that it needs,. What you want to do is you want to stick agent memory with some hooks inside the Code Mode MCP. If you don't know what hooks are, It's how you make AI do deterministic things. But to get AI-native work working great, you want stuff like this if you want to do it at scale. So agent memory, why do you want it? It makes it so that you don't run into those situations where you're you switch a thread or your computer shuts off or you start working on a different computer on the same task. It will remember where you were. A log of what's happening, decisions, tasks. That's what tasks-axi is in the repos that I've shared with you. This is able to be done through SQLite.

It's able to be done through Supabase, SQL databases, if you want it online and shareable with your team. This just makes it so that a model knows what happened and what is happening and what should happen in the future It's just project management for agents. Code Mode MCP, that's gonna make it so that you can save context. Put agent memory together. With tools, build skills inside of MCP, update one place to update all places. And you can have budget control built in to MCP based on who's using it. So if you put all of your tools and skills inside of an MCP, you can control who gets access with in Infisical and client IDs and machine IDs, how much access they get, and whether or not they can read and write or just write to things. So for instance, I do not want my team reading to my company or writing to my company context or writing to my social media systems.

So you want read-only modes, and you don't want to be able to write to another client's context or memory when you're working on one client. So you want it to be permissioned around the client ID as the client ID gets injected. And all of this gets injected through hooks. So, you have your Code Mode MCP, you have your agent memory, which, by the way, can exist inside of the Code Mode MCP, and you host it all on a VPS. A VPS will make it so that, and it can be your own computer that you just leave on all the time, but if you put it on a VPS like Hetzner, You will be able to turn off your computer. Things accessible in Slack, things accessible everywhere, all the time. So now you've reached level 2, which is you can use your agent systems. Without them breaking down over time. And so, this will make it so you can do work without context bloat.

You can have a system that learns and remembers things over time, especially through working memory. And you can have permission systems to make it so that when things get upgraded, for instance, your team does a session log review, or if it's in the VPS, you can have these automated with a something called a backpass system that will go through everything, update the learnings, and then deliver you a report for you to approve to add to a client's GitHub, for instance. The way I would recommend updating the GitHub. Agent memory equals like working memory and more, don't get me wrong. But what enters GitHub? What enters GitHub? And projects, only real changes. Fireflies scripts, things like this. Really important, by the way, maybe in a client repo, you only want access to those Fireflies scripts Or those transcripts from those calls. Or you only want access to their CRM, only want access to their sequencer instance.

That's all coordinated through employee IDs and machine IDs through Infisical. And then you have skills, systems, and tools that are packaged up into marketplaces that become plugins so that your team can just install them in one line. And update them in one line. So that when you have these improvements from truths, from campaign data, from failures, plus pull requests You might let your team do pull requests. You can improve things over time. And if you keep things in agent memory and SQLite, you can begin to do something that I would define as like level 4. But we'll talk about it quickly. And evals are just did this change make a good impact or a bad one. And you do these through things like LangFuse, or you can set up your own evals. But once you have systems of evaluation, this is when you can have things like long-running agents. You create systems of proof and systems of checking that are deterministic, and that's when you can have agents loop on a task for hours or days.

Let's go to level 3. So you've set up this system.

### 30:36 Layer 3: AI does good things without you asking

Now you have a system that everyone in your team can talk to that has the same context, that has a ground truth that is controlled by you or trusted members of your team, like a head of go-to-market And context gets better over time. You can have like a hunt similar playbook skill that does like a read permission from like EmailBison data or Instantly data and grabs it all Across clients. And so you're beginning to make it so. One person's work makes everyone's work better. And by the way, you want to have like budget control on APIs per identity, which will happen through a hook that tracks and counts tool usage to a joint database. So you got all that, you got all that, you're getting better over time, everyone's rocking. What's the next layer? The next layer is systems start to take action without you. Your AI starts to do good things without you.

Okay, this system of controlling context through injectable IDs is how you get to this. So this is where you take action with isolated context and memory. In layer 3, or level 3, as AI starts to do good things without you asking. This is when you have a Groqbot-style or Hermes-style agent that sits as a unified system on a VPS, virtual private server. And it knows, and it sits in places where it can pick up tasks. So this is when you can start to have agentic automations that trigger based on certain things and then take action, right, in a more free-flowing way. You're gonna have a series of triggers. You have a series of triggers. That let agents confidently take action. And this is where a lot of systems thinking comes in. So what I would implore you to do is to think about in like as narrowly defined a context as possible throughout your day, what are the small things that require very little checking from you in order to get a good outcome.

So that wouldn't be things like writing or writing copy. Or anything of the sort. And so, when a-let's layer out the triggers, sorry. The triggers that are gonna exist here. Are going to be a few-fold. Cron job, Chronos, time, a job that happens at a certain time. You're gonna have things that happen reactionary, so this would be a something triggers it. And then there's gonna be things that just happen, and it is triggered, but it's not reacting to something specific. How do we make it happen? Where does it happen? So this would happen by putting your agent in Slack with your clients, Slack with clients. Clients in a read-only capacity where it provides things for you to approve. So what's happening here? Agents are taking action without you. AI starts to do good things without you and not just ask to do things. It's not hey, should I do this?

It's I noticed this. It's an A-player. Like AI becomes an A-player. Instead of "should I do this?" It's, I saw this, I did this, thoughts. Here's what I'm looking at doing. And the closer it gets to being a true A-player, the more it's yeah, great job. And so Slack sits within a client chat in a read-only capacity. It also reviews client calls, right, in a read-only capacity, all controlled by client IDs. So imagine you're on a client call or you're in the Slack channel and a client gives feedback on a lead. And now all of a sudden that feedback on the lead can be read, absorbed, considered by the agent. And just like assume the client is always right. You would give it a decision-making process to be good with. And the more of your context and your skillset for campaign management specifically, the better it will be able to take action.

So it might be able to notice that, for instance, a variable, right, variable is wrong in a campaign, or it's not coming through correctly, and it would be able to update that. It might be able to notice that a client is going to be out of office, and so it changes their calendar. It might be able to notice that a client gave feedback on specific copy over the call and create a new split test. These are the types of emergent things that start to happen. And in addition to this, what tends to happen for my legacy clients at my old agency is that a client call will happen. So a client call will happen, the agent will isolate context, then it will create slices, GitHub issues with the campaign ID, which very important also campaign IDs. So what campaign's being talked about at any given time. Super valuable campaign IDs that are like plain language names that people would say or share in a chat.

And so that campaign ID can show up in the Slack notification and that isolates context even better. Client call will happen. Agent will isolate context and that will create GitHub issues with the campaign ID. So this is like your super company-wide agent. I like to call mine Churchill. This is like a first mate. This is your steward. And so he will see this. And you'll create GitHub issues. And then what will happen is whatever, if an agent is online, right, it will have a cron job that says check for issues or trigger on issues And it will just start working on the campaign. No matter when it happens, it'll just start working on the campaign and we'll get as far as it can go based on my rule set of what it's allowed to do and what approval gates it needs to pass. And oftentimes it just does the whole thing on its own and gets results. And the reason it gets results, and this isn't like if it needs to build like a completely net new campaign, like new market, new offer, new positioning, whatever.

This is for when the offer is known and you're just adapting it to different industries, different markets, different seasons, different Like these are smaller. Changes, obviously. But it can go after new segments. Like humidification in manufacturing, the offer is ultimately quite similar. It can just go buck wild. It truly can. This is how you get agents that do work without you asking for work. And all of this, by the way, guys, All of this is a system of how do I reduce the number of decisions and actions I must make in a day. And the reason they do that is because they believe that there's only a certain number of decisions that we can make in a day. That's why I went so AI native. If you do this correctly, you can reduce both the number of decisions you need to make and the number of decisions that your team needs to make in a given day.

What happened here, man? Come back, baby, come back. And that is important because what is really happening is that this OG VPS is becoming the founders' brain with a couple things mixed in, but the OG VPS is becoming your founder's brain What you can do from here as the next level, which is a level I'm halfway to. And I won't be able to work on as much anymore. But the next level is how do you repeat this founder brain. across your teammates?

### 43:56 The next level: a founder brain for each person on your team

So you can have your developer. Your CTO, your product person, all have brains and workers that control really complex context across the board. So if we need to have cross-department coordination, we can do that with a VPS that is that leader's brain Because we're isolating context so much. Where agents have like a messaging board where they can coordinate around some of these complex topics and the steward can distribute Everything it needs to know. And then it can just have a list of agents that it interacts with and interfaces with for different things. So it knows that there's gonna be an agent that's dedicated to: Right, this repo that I can spin up a worker inside this client repo with this client's ID and agent memory and these tools, and they can go to town. And if there is, we can give additional context based on the client complaint, and we can do more with it.

So to recap, the TLDR is you need to start storing your tools, skills, and systems inside of GitHub.

### 45:47 Recap

Once you get your skills, tools, and systems inside of GitHub, you're gonna want to do things like adding state machines to your work, which again, on my YouTube you'll be able to find a video about that. I will also put that in the community with some additional context in the form of writing because It's a short video. From there, you want to Add a Code Mode MCP and shove your tools in it. Those skills that are on repeat that you don't you want across all repos. They can be shipped to your team through a Code Mode MCP. Once you get your chief of staff on a VPS, a Hermes agent, whatever, can pick up unfinished work and finish it over the weekend It could have an entire system dedicated to pushing work forward when people go home or when people are on vacation to make sure things get done. From there, you would graduate to work starts to happen without you.

You have an A-player. Your decisions and your state machines get so strong that campaign work can happen in the background without you. Like we are having a bounce rate issue right here, but what I'm noticing is that upon analysis that it's because we're not delivering to security gateways. I'm going to go ahead and spin up an order of mission inboxes. And then you get truly sicko, where everyone has an agent, everyone has a VPS that's always online, and agents can start to coordinate across each other as well. We only have this happening in isolation between our go-to-market systems and our development systems. Go to market systems, and development systems. Work and code live harmoniously together. And tools as code that all learn together, work off each other. And overall, that makes it so that everyone on your team has an easy time becoming AI native without creating their own skills and systems.

From scratch every single time. You can deliver them to every new team member. And what that means is that your team member training is as simple as, dude, go open up the Code Mode MCP and just start asking these questions Ask our history. Now, of course, the risk of this is that people can get access to a lot of data, so make sure you have good controls But yeah, if you have questions after this video, please share them in the chat. Obviously these are very emergent ideas and emergent concepts, but this is what I've settled on. And this seems to blow even very high-level technical people away and high-level operators, even people becoming agent-native because of how well Charles and I have been able to simplify this system over time and make it just this is not a lot of steps It's not a lot of steps towards becoming AI-native. But again, study state machines, study how to use Claude hooks, study how to make an agent prove itself to you, and you'll have a lot of long-running great work, and you'll be able to do crazy stupid days, like I do these days.

### Make your agent a manager, not a doer

Lesson id 7304eadad7. Source: https://www.skool.com/legion/classroom/a0f21cfe?md=5becaa4a88c9492db310a499a9f1d562

Outcome: you have a standing instruction that turns your main agent into a manager, plus one written worker instruction (a contract) you can hand to a fresh agent.

**When you're done:** you have a standing instruction that turns your main agent into a manager, plus one written worker instruction (a contract) you can hand to a fresh agent.

**Do this now:** pick one task you gave your agent this week that took more than ten minutes. Write down what you told it. That is your first instruction file.

## Think of it like this

A head chef does not cook every plate. They write the ticket, put one cook on the station, check the plate before it leaves and tell the front of house when it is ready. The chef's attention is what limits the kitchen, so they spend it on decisions.

## What I run

Napoleon is the agent that manages my GTM operations. It writes the instructions, hands the work to other agents and checks what comes back. This is the setup as it runs on October 22, 2026.

Napoleon is a "second mate": a Claude Code session that stays open for a long time and owns one area, GTM operations and the code for our GTM orchestrator. It reports to a main "first mate" agent, and the first mate reports to me.

* Napoleon never does project work. It doesn't edit a project repo, write campaign copy or pull a list.
* For every job, it writes instructions, launches a worker into its own isolated copy of the repo, watches it, makes the calls the worker can't make, and reports the result up the chain.
* Workers are throwaway. Each gets one task, one isolated git worktree (a separate copy of the repo) and one instruction file.
* When the work lands (the PR merges or the report gets written), the worker and its copy get cleaned up. Cleanup refuses to run if anything hasn't landed yet.

There are two kinds of workers.

* **Ship**: Produces: A code change; Ends in: A PR
* **Scout**: Produces: Knowledge; Ends in: A report file, never a PR

Investigating goes to a scout. Building goes to a ship. A scout's findings are evidence, not permission to build.

Workers never talk to me. Everything goes worker, then Napoleon, then the first mate, then me. That way there's one voice that answers to me for the work, and I'm not getting project-managed by a swarm of agents.

The manager's own context is the thing you can't waste. Reading lots of files, research and building all get handed off, so Napoleon spends its context on decisions, putting the pieces together and checking the work.

## The instruction file is a contract

Every worker starts from an instruction file generated with the same shape every time:

* **Intent:** my exact words, not widened. The reviewer treats this as the acceptance criteria, so the manager never pumps it up.
* **Spec:** one goal, only the build steps the ask needs, and a clear off-limits list (for example: no live client sends, no secret values, a spend cap).
* **Setup and rules:** a check that it's in an isolated copy (stop if it launched in the main checkout), how to report status, and when to stop and ask.
* **Definition of done:** for a ship, the PR goes through the validation pipeline. For a scout, a report that stands on its own with the commands it actually ran and what they printed.

Anything I didn't ask for, like a general cleanup or extra hardening, gets written down as follow-up work. It doesn't get added to the job.

## Weak and good

Weak, then Good

* **"Fix the campaign copy"**: An instruction with intent, one goal, off-limits and a definition of done
* **The manager edits the files "just this once"**: The manager writes the instruction and a worker edits
* **Believing "done" because the worker said so**: Inspecting the artifact and the checks first
* **Workers messaging you directly**: Workers report to the manager only

## Paste this into your agent

Copy

```
You are the manager of this workstream, not the doer. For every task: write a self-contained instruction (goal, acceptance criteria, files it may change, what is off-limits, how to prove it is done), give it to a worker in an isolated copy of the repo, and supervise. You decide only what the worker cannot. Workers never address me directly; you report outcomes to me in plain language with links. Never call a task done on a worker's say-so: inspect the artifact and the checks first.
```

Then ask it to write the instruction file for the task you picked above. Read it before anything runs.

## Where this fits

This picks up where [One agent before a swarm](#/l/46e04eb86c) stops: prove one loop with one agent first, then add the manager and workers. In [the next lesson](#/l/70b638b4df) the manager's to-do list leaves the chat and moves into a queue.

## Why this is the next layer

On a call with an agency founder I described the first stage of leverage like this: "every one of your main agents should be a first mate." and "They coordinate the work across sub-agents, and they just talk to you." The second stage is that you stop telling agents what to do at all: "They deliver you decisions in one landscape that can be slack, telegram, email, you name it".

One agent you talk to is AI native. A manager that coordinates specialists, and a team that shares the same system, is the layer after it.

## Related

* [One agent before a swarm](#/l/46e04eb86c): the single-agent rule this lesson builds on
* Build an agent loop that checks itself: the planner, maker and checker split for one build task

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Keep your work in a queue](#/l/70b638b4df)

### Keep your work in a queue, not in the chat

Lesson id 70b638b4df. Source: https://www.skool.com/legion/classroom/a0f21cfe?md=b134161b5127491590b2cd294395c22f

Outcome: you have a backlog your agent writes to, with one real job filed before it started and closed when it landed.

**When you're done:** you have a backlog your agent writes to, with one real job filed before it started and closed when it landed.

**Do this now:** list every job your agent has open right now. If any of them exist only in a chat window, that is the problem this lesson fixes.

## Why a queue

A chat is memory that rots. Close the window, hit a context limit or restart the machine and the list of what is running is gone. In my setup all work lives in a durable backlog, never in chat memory.

[tasks-axi](https://github.com/kunchenguid/tasks-axi) is a free, public command line tool for this. It edits a plain markdown backlog file in place, so the markdown stays the source of truth and you can read it yourself. Output is compact, so your agent spends almost nothing reading it.

## The rules I run

All the work lives in a backlog that sticks around between sessions. It never lives in chat memory.

* Every job gets filed as an item before it's sent out. The launch script won't start work the backlog doesn't know about, and it moves the item to In flight by itself.
* Cleanup moves the item to Done. After every cleanup the queue gets checked again for items whose blockers or date gates have cleared.
* Each item has notes that record how it gets delivered, how it gets merged, and every decision made, with the reason.
* The notes hold IDs that don't go stale, like PR links and report paths, instead of copied state that rots.
* If more work turns up mid-task, it gets filed as its own item. It doesn't get quietly folded in.

## Try it

Your agent can run it with nothing installed (Node 20 or newer):

Copy

```
npx -y tasks-axi
```

Commands from its own help: `add`, `list`, `show`, `start`, `done`, `block`, `hold`, `ready`. Dependencies use `block <id> --by <other-id>`, and `ready` lists what can be dispatched now. A `hold` records a decision that is waiting on a human.

## Weak and good

Weak, then Good

* **"I'll remember to check the list builder"**: Item filed before the worker launches
* **Notes copied from the pull request into the backlog**: The pull request link, and the decision with its reason
* **A bonus cleanup folded into the current task**: A new item for the cleanup

## Paste this into your agent

Copy

```
Keep a durable task queue outside this conversation. File every job before you start it, with a one-line title, the repo, and a note recording decisions and their reasons. Move it through Queued -> In flight -> Done only by actual events (worker launched, work landed). After each completion, re-check the queue for work whose blockers have cleared. Anything you discover but were not asked to do becomes a new item, not extra scope.
```

## Where this fits

The manager from [lesson 1](#/l/7304eadad7) files here before it launches a worker. The queue is also the first of the state files in [lesson 3](#/l/97409953ab). The plugin has its own task graph inside one campaign ([How GTM Orchestrator works, part 2](#/l/ac8ca1fce6)); this lesson is the general backlog around it.

## Related

* [Make your agent a manager, not a doer](#/l/7304eadad7)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Write state down so a restart is a non-event](#/l/97409953ab)

### Write state down so a restart is a non-event

Lesson id 97409953ab. Source: https://www.skool.com/legion/classroom/a0f21cfe?md=134e3c42603f4c6994c08ce7670d6fab

Outcome: you have a status file shape, a keyed-decision rule and a steering inbox, and you can restart your agent and watch it rebuild its picture from files.

**When you're done:** you have a status file shape, a keyed-decision rule and a steering inbox, and you can restart your agent and watch it rebuild its picture from files.

**Do this now:** ask your agent what it is working on, then close the session, open a new one and ask again. Whatever the second answer is missing is state you have not written down.

## The principle

Nothing important lives only in the chat. If the agent restarts, nothing gets lost.

**Status.** Each worker writes one-line updates to its own status file: `working`, `paused` (waiting on purpose, with what will clear it), `blocked` (needs help), `needs-decision` (needs a call from the manager or me), `done`, `failed`. Every new line wakes up the manager. Workers only report when the phase changes, so they don't flood it.

**Decisions have keys.** A decision opened with a key stays open until a `resolved` line with that same key shows up. A later "working" or "done" doesn't close it. The manager sends its answer with the key, so the answer itself closes the record.

**Inboxes steer a worker.** The manager drops numbered message files into the worker's inbox. The worker handles them in order and moves each one into `handled/`. The move is the "got it." If a message doesn't get moved, the manager pings it again, and after a while it flags the worker as stuck.

**Requests from the first mate carry a tracking ID.** Every one of them gets a reply with that ID (working, done or blocked), even when the request says no reply is needed.

**Wake-ups go into a queue saved to disk.** The manager empties it at the start of every turn that handles a wake-up and only marks an event handled after it has dealt with it. If something interrupts it, the events come back instead of getting lost.

**The memory files have a budget.** The preference and learnings files that load at the start of every session have a token budget. If they go over, an alert goes off and they get trimmed.

## Why files, and why git

On a call with an agency founder I said git "makes it so client work is segmented right. Each client gets their own git." Because the state is in files under git, you can also roll back: "if an experiment fails, you just roll back". The same files let a second person pick up the work, which is what makes it multiplayer.

For campaign state I also keep one small database that records which steps have passed, so after a weekend the agent checks one place instead of guessing: "it just has to check one spot." Plain files do the same job for smaller setups.

## Try it

1. Create a `state/` folder in your workspace.
2. Give each worker one status file. One line per event, in the form `state [at=<unix time>]: short reason`.
3. Give each worker one inbox folder with a `handled/` folder inside it.
4. Tell the manager to rebuild its picture from these files at the start of every session.

## Weak and good

Weak, then Good

* **"I told it in the chat"**: A numbered inbox file, moved to `handled/` when read
* **A decision answered by a later "done"**: A `resolved` line with the same key
* **A status line per step**: A status line per phase change
* **A preference file that only grows**: A file with a token budget and an alert

## Paste this into your agent

Copy

```
Treat files as the source of truth, not this conversation. Each worker appends one-line status events (working, paused with what clears it, blocked, needs-decision with a key, done, failed). A keyed decision stays open until a resolved line with the same key exists. Steer workers through numbered inbox files they acknowledge by moving to handled/. On restart, rebuild your picture from these files before doing anything new.
```

## Where this fits

This is the general version of a pattern the plugin uses inside one campaign: a frozen brief and a single-use launch receipt ([How GTM Orchestrator works, part 2](#/l/ac8ca1fce6)). The queue from [lesson 2](#/l/70b638b4df) is the first state file; [lesson 4](#/l/47f94f611c) puts a cap on what workers may spend.

## Related

* [Keep your work in a queue, not in the chat](#/l/70b638b4df)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Budget money, quota and attention](#/l/47f94f611c)

### Budget money, quota and attention

Lesson id 47f94f611c. Source: https://www.skool.com/legion/classroom/a0f21cfe?md=46ecf2c0942d46c5974b844cb119056b

Outcome: every instruction you write has a spend cap, and your agent knows what to do inside it, at it and past it.

**When you're done:** every instruction you write has a spend cap, and your agent knows what to do inside it, at it and past it.

**Do this now:** look at the last three things you asked your agent to run. For each, write the most it was allowed to spend. If you cannot, that is the gap.

## Three budgets, not one

* **Money**: What it is: Provider calls and model usage; The rule: A cap in every brief that can spend
* **Model quota**: What it is: How much of each model plan is left; The rule: Route work so no plan runs dry
* **Attention**: What it is: Yours; The rule: Interrupted only for what needs you

## Money

Every brief that can spend money states a cap, like "under $10 for this test" or "$30 model usage". These are examples from my briefs, not benchmarks. If a step would go over, the worker stops with `needs-decision` and the price.

Spending inside a cap I already approved doesn't need another ask. The worker runs it and reports the cost after. Only a new number, or raising the cap, comes to me.

The code guards paid calls too. Paid steps check an approval flag before they call any provider. New scorers estimate the worst-case cost before each call, refuse if it could go over budget, and record the real cost after, even when the response gets rejected.

A real example from a campaign into a market we had never worked: the agent reported it had spent about $4 of a $50 budget for that campaign, finished the list inside the budget and handed me a scorecard to approve. And when a pipeline needs more: "If they need a new budget approval, they give me evidence for why they need it, and they justify it". (From a call with an agency founder.)

## Model quota

A dispatch config matches each kind of work to a model setup:

* execution-only work goes to cheap, low-effort models across several providers, so the quota gets spread around,
* scraping goes to the model that doesn't give up,
* hard engineering goes to the strongest model.

A quota checker ranks the options by how much headroom each one has left. There's also a cap on how many workers run at once. Right now it's 4, because quota is tight this week. It moves with the quota, so treat the number as temporary.

## Attention

I am only interrupted for a review, a merge, a credential or a real decision. Routine progress, retries and automatic fixes are never surfaced.

## Weak and good

Weak, then Good

* **"Be careful with spend"**: "$10 cap. Stop and bring me the price if a step would pass it"
* **Asking permission for in-budget spend**: Acting, then reporting the cost
* **One top-tier model for everything**: Cheap model for execution, strongest for design and debugging
* **A cap that exists only in the prompt**: A code check before every paid call

## Paste this into your agent

Copy

```
Every task that can spend money states a cap in its instructions. Inside the cap, act and report the cost afterwards; never ask for permission for in-budget spend. If a step would exceed the cap, stop and bring me the price and options. Route cheap, well-defined execution to cheap models and save the strongest model for hard design or debugging. Interrupt me only for reviews, merges, credentials or real decisions.
```

## Where this fits

The plugin's own per-campaign spend ceiling is covered in [How GTM Orchestrator works, part 2](#/l/ac8ca1fce6). This lesson is the budget around your whole agent system. [Lesson 5](#/l/d4792a2c9b) says who decides when a cap is hit.

## Related

* [Write state down so a restart is a non-event](#/l/97409953ab)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Add a governance and decision layer](#/l/d4792a2c9b)

### Add a governance and decision layer

Lesson id d4792a2c9b. Source: https://www.skool.com/legion/classroom/a0f21cfe?md=6693251f55e34d6c9e0cbfc4dbdbb4e9

Outcome: you have a hard-rules list, an escalation format and a classification step your manager runs before acting.

**When you're done:** you have a hard-rules list, an escalation format and a classification step your manager runs before acting.

**Do this now:** write down three things your agent must never do without your explicit word. Those are your first hard rules.

## The ladder

Authority is spelled out in layers. The manager decides what it can and only brings me what it has to.

**1. Hard rules.** These never get loosened because it would be easier.

* Never merge without my clear go-ahead.
* Never make a live change a client would see (pausing, launching, changing leads, limits or sequences).
* Never throw away work that hasn't landed.
* Never print or store secret values.
* Client data never goes to outside models or web searches.
* When the org is frozen, every worker obeys it until it's lifted.

**2. The validation pipeline does the checking.** Ships go through an automated pipeline: review, tests, docs, push, PR, CI, a live-validation step and a risk assessment. "Ready" means a risk rating of Medium or lower. Green checks alone aren't enough. We don't stack manual review gates on top.

**3. The manager decides review findings.** When the pipeline raises a question, the worker never answers its own finding. The manager decides, based on the intent I already agreed to: fix defects that are in scope, pick the smallest fix that works, say no to expansions nobody asked for, and if the same kind of finding keeps coming back, stop adding layers. Every decision and its reason goes into the task note.

**4. A scripted escalation test and a list of categories decide what comes to me:** spend, live-client, deploy or publish, legal or public, login or billing, security, and destructive. Those become a "captain hold".

**5. An escalation has a shape.** The manager gives me the original requirement, the exact choice, the smallest alternative, what happens with each one, and what it recommends.

**6. A completion gate.** An investigation isn't finished until every open call it found for me is either filed as a hold or explicitly cleared. My answers get recorded in my actual words.

**7. One override rule.** A current, clear, specific instruction from me beats a standing rule, but only for exactly what I said. It never gets stretched or carried over to something else.

From a call with an agency founder, the rule I give for anything that must never happen: "Any problem should become something deterministic." A not-to-do written in a prompt is a request. A hook or a script that blocks it is a rule. Put your hard rules where the agent cannot talk its way past them.

## How it talks to me

* Every reply starts with the result, what it means and the next decision, in my words. Inside stuff like queues, worktrees and status labels gets translated or left out.
* Every PR mention has its full URL, and every file has its full absolute path.
* The last message of a turn has everything important in it, because it might be the only thing I read.
* Reports tell the truth. Failures get said plainly with the evidence, and the agent names its own mistakes, like calling a PR ready on green checks when its risk was still High.

## Weak and good

Weak, then Good

* **A worker answers its own pipeline finding**: The manager decides from the accepted intent and logs why
* **"Should I do this?"**: The requirement, the choice, the smallest alternative, consequences, a recommendation
* **"Go ahead" read as permission for everything**: The override applies to its exact scope only
* **Green checks called ready**: Ready means risk Medium or lower

## Paste this into your agent

Copy

```
Before acting, classify: can I decide this from the accepted intent, or does it need the human? Decide in-scope fixes yourself and log the choice and reason. Escalate only spend beyond an approved cap, live customer-facing changes, publishing or deploying, legal or public statements, logins and billing, security, and anything destructive. When you escalate, give: the original requirement, the exact choice, the smallest acceptable alternative, the consequence of each, and your recommendation. Never merge, publish, or delete without the human's explicit word.
```

## Where this fits

[Lesson 3](#/l/97409953ab) gives the keyed `needs-decision` line an escalation travels on. For gates on a single campaign step, see [Let an agent do the safe fixes](#/l/95294914b2). A planned decision tally that feeds back into how work is routed, an idea from OpenRig, is in [lesson 6](#/l/4c3b68b0f4). It informs a human call and never changes a rule on its own.

## Related

* [Budget money, quota and attention](#/l/47f94f611c)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Ideas from OpenRig](#/l/4c3b68b0f4)

### Ideas from OpenRig

Lesson id 4c3b68b0f4. Source: https://www.skool.com/legion/classroom/a0f21cfe?md=fa97736ac09e42ef835c9add5d1bb151

Outcome: you can name the three ways most agent setups fail, and you have one number to measure the fix for each.

**When you're done:** you can name the three ways most agent setups fail, and you have one number to measure the fix for each.

**Do this now:** ask your agent to list every place your work, decisions and reports are recorded. If the answer takes more than a minute or lives in your head, gap one below is yours.

## What OpenRig is

OpenRig is an open-source project that runs coding agents as persistent teams, which it calls "rigs". Each agent has a role and a stable address, and the human talks to one lead agent rather than to every worker. I took five ideas from its video, "How My AI Civilization Actually Works" ([watch it on YouTube](https://www.youtube.com/watch?v=CYRJDTcTKhQ), 30 minutes).

The lesson is not "install OpenRig". Most agent setups fail the same three ways: agents cannot see what already exists, messages are untyped prose, and decisions never feed back into how work is routed. Fix them in that order, and measure each fix with one number.

## The five ideas

1. **Persistent, addressed teams.** Agents keep a role and an address across sessions. You talk to the lead, and the lead talks to the team.
2. **Agents rebuild what already exists.** They do not know what they do not know, so search alone does not save them. The video's fix is a shared map.
3. **A shared map.** Named things, named links between them, stable addresses, and a wide shallow overview before any detail.
4. **Knowledge earns trust in stages.** Raw notes, then observations, then insights, then settled canon, each carrying its evidence.
5. **Lessons stay with the seat that earned them.** Short stories kept by the role, so the next agent in that role starts smarter.

## Where our setup already matches

These are running today and are taught in earlier lessons:

* One manager agent per domain that delegates and never does the hands-on work itself ([lesson 1](#/l/7304eadad7)).
* A durable work queue that tracks work items, never agents ([lesson 2](#/l/70b638b4df)).
* Messages between the manager and workers are written down first and only then "rung" like a doorbell. A message counts as received only when the worker files it as handled ([lesson 3](#/l/97409953ab)).
* Decisions that belong to a human are ordinary queue items held for that human, closed only with the human's exact words ([lesson 5](#/l/d4792a2c9b)).
* Every worker launch records why that model and runtime were chosen.

## The three gaps it exposed

1. **No single index.** The pieces live in many places, so a new agent cannot see the whole map.
2. **Untyped messages.** All coordination goes through the centre, one task at a time. There is no team-to-team addressing, and a handoff, a question and a nudge all look like plain prose.
3. **Decisions go nowhere.** Decisions are recorded, but nothing joins a decision to what happened afterwards, so routing improves only when a person remembers.

## What I implement next

**Planned. Nothing below is built yet.** In this order:

1. **A one-page map** of nine things (project, work item, task, agent, sub-manager, decision, human call, artifact, outcome) and eight links between them. Each link names the real record that proves it. The number: of the 20 newest finished items, how many link to their report, PR or decision without searching.
2. **Typed messages** on the existing message channel: request, reply, handoff, broadcast, blocker, decision. Each type states what counts as "received" and what closes it. A handoff only counts as done when the handed-off file actually exists. The pilot is 10 handoffs between two workers on one project. The number: the share of messages handled before the first reminder.
3. **A decision tally that improves routing.** Four weeks, at most 10 tasks a week, counted by hand: for each kind of worker launch, how often the result needed a human ruling. Every new human call carries two extra lines, what was checked and what success looks like. No rules change until the tally shows a named pattern, and any rule change is itself a human call. The loop never edits its own settings.
4. **Scheduled jobs on a small cloud box,** each with a wake-up time, its own session log and an address in the form `task@team`. The model and account live in configuration, never in the name. A finished worker can be "asked" later by reading its report and session log instead of waking it. This step waits on my review of the latest OpenRig update.

One rule across all four: keep a step only if its number moves. A number that stays flat for two reads sends the step back to plain convention.

## Try it now

You can do the cheap version of step 1 today. Make one page that lists your projects, your work items, where each one's report or PR lives, and which decisions led to them. Then count how many of your 20 newest finished items you can trace to their record without searching.

## Weak and good

Weak, then Good

* **"Install the framework"**: Fix the failure you actually have, then measure it
* **A handoff written as a paragraph**: A typed handoff that closes when the file exists
* **Changing routing rules when it feels right**: A hand tally first, and a human call to change a rule
* **A step kept because it sounded good**: A step kept only because its number moved

## Paste this into your agent

Copy

```
Review how my agent setup records work. Do not change anything. Tell me, with the file or record that proves each answer: (1) is there one index of my projects, work items, decisions and reports, and can a new agent find a finished item's report, PR or decision without searching; (2) do my messages between agents have types (request, reply, handoff, blocker, decision) with a stated rule for what counts as received and what closes each; (3) are my decisions joined to what happened afterwards. For each gap, propose one change and the single number that would show it worked. Wait for my approval before changing anything.
```

## Where this fits

The tally in step 3 is a feedback loop on the decision layer in [lesson 5](#/l/d4792a2c9b); it only informs a human call and never changes a rule on its own.

## Related

* [Add a governance and decision layer](#/l/d4792a2c9b)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Lavish: where your team reviews the work](#/l/ed41b89053)

### Lavish: where your team reviews the work

Lesson id ed41b89053. Source: https://www.skool.com/legion/classroom/a0f21cfe?md=aa70e3ad685f443aa1b0630adfd45144

Outcome: your agent shows you a campaign report as a page you can mark up, and your marks go back to the agent as instructions.

**When you're done:** your agent shows you a campaign report as a page you can mark up, and your marks go back to the agent as instructions.

**Do this now:** think of the last time you told an agent "change that bit" from a screenshot. Lavish replaces that loop.

## The human layer

Lessons 1 to 5 keep the humans out of the routine. Lavish is where they come back in. The agent writes a rich HTML page (a plan, a comparison, a report, a campaign review). You open it, point at the exact element or select the exact text, write what to change, and send it. The agent receives your marks and addresses them.

[Lavish](https://github.com/kunchenguid/lavish-axi) is a free, open-source (MIT license) command line tool (`lavish-axi`). From its own docs:

* **Local-first.** It opens the HTML file in a local browser. The core feedback loop needs no cloud.
* **Annotate and send.** You mark elements and selected text and queue prompts. The agent waits for your feedback with `lavish-axi poll <file>` and answers with `lavish-axi reply`.
* **Export.** `lavish-axi export <file>` writes one portable HTML file that opens without Lavish running.
* **Sharing is opt-in and third party.** `lavish-axi share` publishes the page on ht-ml.app, a hosting service that is not part of Lavish. Shares are public by default; `--private` puts a password on them. Do not share anything with client data in it.

Your agent can run it with nothing installed: `npx -y lavish-axi --help`.

## Reviewing campaign work as a team

Lavish runs its own small local web server. Its host, port, allowed hostnames and link host are configurable, so a team can run it on a shared machine instead of a laptop. Everyone who opens the same review page can add feedback, which gives you cross-team review on exact campaign items.

Two cautions, from Lavish's own docs and our reading of them:

* **It does not appear to include user accounts.** Put it behind your own private network or access layer (a VPN, a zero-trust tunnel or similar), not on the open internet.
* **Treat the share option as publishing.** Public links can be opened by anyone who has them.

What it is good for in campaign work: the agent writes a page (a campaign plan, copy variants, a lead-list sample, a comparison), opens it in Lavish, and a person reviews it in the browser. Copy, sequences and targeting are easier to judge on a page than in chat. Feedback lands as structured prompts the agent acts on, not a thread someone has to retype. The decision stays with the human: the agent proposes, the person marks up, the agent revises.

**How we use it today:** our manager agents open plans, reports and review pages in Lavish instead of pasting long text into chat. The human decides on the page and the decision flows back to the agent.

## Weak and good

Weak, then Good

* **"Change the second paragraph" in chat**: The paragraph selected, the change written on it
* **A screenshot with arrows**: A page the agent can act on, with your marks attached
* **Sharing a page with client data on a public link**: Keeping client data local, exporting only what is generic

## Paste this into your agent

Copy

```
When a result is easier to understand visually (a plan, a comparison, a campaign report), build it as one HTML page and open it for me with lavish-axi instead of describing it in chat. Wait for my feedback with lavish-axi poll, address every mark I make, and reply with what you changed. Never share a page outside my machine unless I ask, and never put client data in a shared page.
```

## Where this fits

This is the human end of the decision layer in [lesson 5](#/l/d4792a2c9b): an escalation can be a page you review instead of a wall of chat. Build a voice file your agents write from is a good input for the pages your agent writes.

## Related

* [Add a governance and decision layer](#/l/d4792a2c9b)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Why we ship plugins, not client-specific code](#/l/cd29e21178)

### Why we ship plugins, not client-specific code

Lesson id cd29e21178. Source: https://www.skool.com/legion/classroom/a0f21cfe?md=0622e119ac9949aea26e4a56ab367bce

Outcome: you can say what belongs in your shared plugin and what belongs in a client workspace, and you have a rule that stops a one-off from sneaking into a client folder.

**When you're done:** you can say what belongs in your shared plugin and what belongs in a client workspace, and you have a rule that stops a one-off from sneaking into a client folder.

**Do this now:** find one script or prompt that lives inside a single client's folder and does something any client would need. That is a capability stuck in the wrong place.

## How we split it

All of our GTM capability lives in one shared plugin: the GTM orchestrator, which is the skills, commands, hooks and scripts. Each client gets its own separate workspace repo that only holds that client's data, campaigns and results. Workers change the plugin through PRs. They never copy logic into a client's workspace.

## Why

* **One fix makes every campaign better.** Say we find a bug while running one client, like a wrong verification step or a weak copy rule. We fix it once in the plugin, and every client gets the fix on their next run.
* **Evals and ratchets only get set up once.** The plugin's evals, score floors that only ever go up, and the validation pipeline all run against the shared plugin. So quality gains stack up instead of getting re-earned for every client. (More in [lesson 9](#/l/eac702709e).)
* **Client data stays separate.** Lead lists, copy, replies and bookings only live in that client's workspace. The plugin stays generic and has no client names or data in it. That's what makes it safe to package a public version of the plugin for other people to install.
* **The manager stays small.** Because the how-to lives in versioned skills, the manager can tell a worker "run the campaign pipeline for this workspace" instead of explaining the whole process every time.

## It takes discipline

A skill can't hard-code one client's settings. Anything client-specific gets read from the workspace: its config, ICP, offer and outcome files. When it feels like you need a one-off, ask what general capability the plugin is missing.

## From the call

In my own words, from a call with an agency founder: "Plugins can automatically be updated across client repos." And on a team: "if you control things through a plugin, and you hire more people. This is what enables you keeping work consistent across team members." A learning from one person's session goes back into the plugin and "becomes a like value for the whole team. For every client for every launch."

Keep building separate from running: "you really want to separate development work from fulfillment work, and that goes for your skills as well." Client workspaces get the plugin, not every experimental skill you own.

## Weak and good

Weak, then Good

* **A copy script saved inside one client's folder**: A skill in the plugin that reads that client's files
* **Fixing the bug in the client where you saw it**: Fixing the skill, then adding a test so it cannot regress
* **A client's name in a skill**: A config value read from the workspace
* **Rebuilding the same procedure per client**: One skill, many workspaces

## Paste this into your agent

Copy

```
Build capabilities as reusable skills in one shared plugin, never as one-off scripts inside a single customer's folder. Keep each customer's data, settings and outcomes in that customer's own workspace and have the skills read them from there. When you fix something for one customer, fix it in the shared skill so every customer benefits, and add a test or eval so the fix cannot silently regress.
```

## Where this fits

The install side of this (one folder per client, with the plugin inside it) is covered in [How GTM Orchestrator works, part 1](#/l/a9d338cef0). This lesson is the reason behind it. Use [lesson 1](#/l/7304eadad7) to keep the manager's instructions short because the skills carry the procedure.

## Related

* [Make your agent a manager, not a doer](#/l/7304eadad7)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [What hill-climbing taught us](#/l/eac702709e)

### What hill-climbing taught us

Lesson id eac702709e. Source: https://www.skool.com/legion/classroom/a0f21cfe?md=4c60f1b39ecd479783b0f1063368b3af

Outcome: you have an eval plan for one of your skills: rule-based checks first, a with-and-without comparison, a score floor that only goes up, and a rule for when to trust the results.

**When you're done:** you have an eval plan for one of your skills: rule-based checks first, a with-and-without comparison, a score floor that only goes up, and a rule for when to trust the results.

**Do this now:** pick one skill of yours and list every rule it already states (banned phrases, formats, lengths). Each one is a check you can grade with a script.

## What we did

This is the first round on our two copywriting skills (campaign copy and one-to-one copy). We used Anthropic's official `claude plugin eval`, run locally with `--no-publish`. What we found:

* **Deterministic graders first.** Most checks are plain rules a script can grade with certainty: banned phrases ("bumping this", "circling back", "happy to"), banned asks, no em dashes or exclamation marks, merge-variable format, well-formed spintax, word-count limits, a follow-up present. An AI judge is used only for the one fuzzy "quality" check.
* **Measure with and without the plugin.** We ran 10 cases, 3 runs each, in both arms. With the skills, the average score was 0.43 higher than the bare model. One lint case scored 1.00 with the skill and 0.72 without. The "does the right skill fire" cases scored 1.00 against 0.00. The whole two-arm baseline cost $4.79.
* **Prove the test can fail.** A deliberately broken copy of the skill (wrong variable format, "circling back" and "happy to" required) failed four graders. The real skill passed 3 of 3 runs. A grader that never fails proves nothing.
* **Ratchet.** Each case's floor is set to today's score and can only go up, so a later edit that makes copy worse fails the check.
* **The evals found a bug in our own skill.** The one-to-one copy skill's default follow-up line ("Worth a 15-minute call") breaks its own banned-asks rule and failed in 6 of 6 runs. Rule-based checks surface contradictions inside long skill files that a human reviewer misses.
* **Outcome gold is humbling.** We tested the graders against 65 real winner-versus-loser campaign pairs, ranked by interested replies. Only one rule showed any separation (a first email at or under 75 words), and only weakly. Rule checks keep copy clean. They do not predict replies. Changes meant to drive replies still need a live A/B.

**More results are coming later.** This is the first round, the baseline. Results from the hill-climb rounds themselves are not in yet. We will add them here when they are.

## The hill-climb loop

1. Fix the failing rule in the skill text.
2. Rerun the cheap lint-only cases (about $1.70 and 2 minutes per iteration).
3. Rerun the full two-arm baseline ($4.79) to confirm nothing else dropped.

We estimate the first four fixes at $6 to $8 in total. These costs are what we paid on our own skills, not a quote for yours.

On a call with an agency founder, I put the reason for doing this in one line: "that's how you make skills actually good. It has to be done through hill climbing." Your first version of a skill is your own process written down. Hill climbing does a lot of the rest.

## Weak and good

Weak, then Good

* **"The skill seems better now"**: The same cases, with and without the skill, scored
* **A test that has never failed**: A deliberately broken skill that the test catches
* **Scores that can drift down**: A floor per case that only goes up
* **"Clean copy will get replies"**: Clean copy, checked against live results before any claim

## Paste this into your agent

Copy

```
Build an eval suite for one of your skills before you try to improve it. Start with deterministic graders for every rule the skill already states (banned phrases, formats, lengths), and use an AI judge only for what a rule cannot check. Run every case with and without the skill so you can see what the skill adds. Prove each grader can fail by running a deliberately broken version. Set each case's floor to its current score and only ever raise it. Then change one thing in the skill at a time, rerun the cheap cases, and keep the change only if no floor drops. Do not claim rule scores predict real-world results unless you have checked them against real outcomes.
```

## Where this fits

This is why [lesson 8](#/l/cd29e21178) puts skills in one plugin: you only have to earn the score once. The method, and the tool for running evals on your own plugin, are linked in part 5 of [the start-here lesson](#/l/448591f02f).

## Related

* [Why we ship plugins, not client-specific code](#/l/cd29e21178)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Cron jobs: make work happen in the background

Lesson id 0b99585753. Source: https://www.skool.com/legion/classroom/a0f21cfe?md=b73b1f65a7a0460f9c772a13b66721a4

Outcome: you have one background job that runs on a schedule with a spend cap, a stop condition, a written result per run, and a rule for when it may wake you.

**When you're done:** you have one background job that runs on a schedule with a spend cap, a stop condition, a written result per run, and a rule for when it may wake you.

**Do this now:** write down one thing you do by hand every day or week that needs no judgment, such as checking replies, reading a dashboard or tidying a list. That is your first job.

## Why this is the next layer

Up to now an agent worked when you typed. The queue in [lesson 2](#/l/70b638b4df) and the state files in [lesson 3](#/l/97409953ab) make the work survive a restart. Background jobs are what make it start without you. The risk flips with it: a job that runs while nobody watches can also spend, post or break something while nobody watches. So the schedule is the easy part. The rules around it are the lesson.

## The ways we run work with nobody typing

* **Scheduled jobs**: What it is: Plain cron, or a Trigger.dev schedule, runs a script at a fixed interval; Where we use it: The newsletter content jobs in module 13: a poller every 30 minutes, an eligibility sweeper every 30 minutes, a stop-reply check every minute
* **Claude Code routines**: What it is: `/schedule` creates, lists and runs scheduled cloud agents on a cron schedule, including a one-time run at a set time; Where we use it: A recurring check you want an agent, not a script, to do
* **Self-paced loops**: What it is: `/loop` repeats a prompt on an interval, or, if you leave the interval out, lets the agent choose when to run next; Where we use it: Watching something while you work: a deploy, a queue of pull requests
* **An always-on supervisor**: What it is: A small watcher that sleeps on the fleet and wakes the agent only when something needs it; Where we use it: How my first mate runs: `bin/fm-watch.sh` in the Firstmate repo

Pick by what the work needs. A fixed script with no judgment belongs in a scheduled job, because code is cheaper and steadier than a model. Work that needs reading and a decision belongs in a routine or loop. Many things at once, with a human who should be bothered rarely, belongs under a supervisor.

## What to schedule

Schedule work that is repeatable, reversible and checkable. In the content jobs that means reading new posts, deciding eligibility with a rule, and writing a metrics snapshot. Leave scheduled anything that publishes, sends or spends past a cap you did not set. In that module the writes sit behind a switch (`X_WRITES_ENABLED`) that stays off for a day of dry run, so you read a day of logs before anything goes out.

When a scheduled agent has to call your tools, give it the one-surface setup from "Legion Toolkit - Code Mode MCP (one-tool)" instead of wiring each tool in again. The setup is in that lesson.

## The always-on supervisor

My first mate does not poll in a loop of its own. A bash watcher, `bin/fm-watch.sh`, sleeps on the fleet and classifies each wake in bash. Code answers what code can answer. The model gets woken only when something is actionable.

* **Heartbeat.** A periodic check when nothing has happened. The base is 600 seconds and it backs off to a cap of 7200 while the fleet is idle. A heartbeat with no change is absorbed and never reaches the model.
* **Benign wakes are absorbed.** Routine polling, a worker that is provably still working, and a declared wait are logged and skipped, with no queue row and no model turn.
* **Actionable wakes go to a durable queue.** They are written to `state/.wake-queue` on disk, so a crash or restart does not lose them. This is the same rule as [lesson 3](#/l/97409953ab).
* **Stuck work is caught by time.** A worker that goes quiet with no declared reason is flagged as stale, and one that keeps going stale is flagged again with a count, so the alarms that matter are not drowned.
* **A wait is declared, not guessed.** A worker that is waiting on something external writes `paused:` with what will clear it, and the watcher re-surfaces it on a long cadence instead of every poll.
* **Idle work starts itself, inside limits.** On the heartbeat, an idle sweep can start prepared, reversible tasks toward numeric targets such as open pull requests. It starts a batch only when no ordinary worker is live and model quota is above 15 percent, takes at most three tasks, and only runs a task whose brief carries the "never merge, deploy, spend money, contact a client" boundary. It writes one status line per start.

The full design is in the Firstmate repo's `docs/architecture.md`. You do not need to build all of it. Take the shape: sleep cheap, classify in code, wake the model for actionable things only, and keep the queue on disk.

## Four rules for every background job

1. **A spend cap.** The [budget rule from lesson 4](#/l/47f94f611c), applied per job. In the content jobs, when X says the spend cap is hit the job fails on purpose, because an early version swallowed that error and nothing worked for four hours while it looked fine.
2. **A stop condition.** What makes it halt and wait for you, and a way to turn it all off. In the content jobs that is cancelling a cycle for one post, or turning the schedules off in the Trigger.dev dashboard for everything. Write the off switch before the on switch.
3. **A result per run.** Every run leaves a line in a status file or log: what it did, what it spent, whether it finished. A job you cannot read the history of is a job you cannot trust. This is [lesson 3](#/l/97409953ab) applied to a schedule.
4. **Wake a human only when needed.** Use the ladder from [lesson 5](#/l/d4792a2c9b). Routine results are written down and not sent. A real decision, a spend past the cap, or a failure that needs you becomes one message with the choice and a recommendation. A job that messages you on every run will be muted, and then it cannot warn you about the one that matters.

## Weak and good

Weak, then Good

* **"Run this every hour"**: "Run every hour. Cap at $5 a day. Stop and tell me if a run would pass it"
* **A job with no off switch**: The off switch written and tested before the schedule is turned on
* **A schedule that publishes on day one**: A dry run for a day, then writes turned on
* **A message on every run**: A line in the result file, a message only for a decision
* **A job that swallows its own errors**: A job that fails loudly on money problems

## Paste this into your agent

Copy

```
Help me set up one background job. First ask me what it does, how often it should run, and whether it can spend, post or send anything. Then write down, before you schedule anything: (1) the most it may spend per run and per day, (2) the condition that makes it stop and wait for me, and the exact way to turn it off, (3) the file or log line it writes after every run: what it did, what it cost, and whether it finished, and (4) the only cases where it may message me, each as one message with the choice and your recommendation. Pick the lightest way to schedule it: a plain script on cron for work that needs no judgment, a scheduled routine or a loop for work that needs reading, a supervisor only if there are many jobs. Start it in dry run. Show me one dry-run result before turning on any write.
```

## Where this fits

This is the schedule around the rest of the module: the [queue](#/l/70b638b4df) says what is waiting, [state](#/l/97409953ab) says where it left off, [budgets](#/l/47f94f611c) say how much it can spend, and [governance](#/l/d4792a2c9b) says when it can wake you. [Lesson 11](#/l/a1504a653a) is how you decide a loop is safe enough to schedule at all.

## Related

* [Why we ship plugins, not client-specific code](#/l/cd29e21178)
* How we grew the newsletter with content jobs

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

Next: [Production-level agent loops](#/l/a1504a653a)

### Production-level agent loops

Lesson id a1504a653a. Source: https://www.skool.com/legion/classroom/a0f21cfe?md=e2c867fe119b47ebb614f70176e45a28

Outcome: you can look at any agent loop and say what is missing before you would trust it on a real campaign, and you have a checklist to add it.

**When you're done:** you can look at any agent loop and say what is missing before you would trust it on a real campaign, and you have a checklist to add it.

**Do this now:** take the loop you built in module 14, or the last thing your agent did end to end. Write down who checked it and whether that was the same agent that did the work. If the answer is "the same one", that is the gap.

## Demo versus production

A demo loop works once, while you watch. A production loop works on the fortieth run, while you are asleep, and tells you honestly when it did not. The model is the same. What differs is the structure around it. This lesson names the parts and links the lessons that go deep on each one, so nothing here repeats them.

## Part 1. A pipeline that gates the work

Anything that ships goes through the same gated pipeline, every time. Ours is `no-mistakes`: intent, rebase, review, test, document, lint, push, pull request, then CI. Each step either passes or stops for a decision. Two rules matter most:

* **Green is not enough.** "Ready" is a risk rating, not only passing checks, as in [lesson 5](#/l/d4792a2c9b).
* **The worker never answers its own finding.** When the pipeline raises a question about the user's intent, it goes up the ladder. The agent that made the change does not get to wave it through.

## Part 2. Separate the roles

The loop splits into four roles, and the split is the point. These are the real harness agents:

* **Planner**: Does: Turns a goal into a brief and a plan with a scoring rubric; Boundary: Writes only those two files; does no task work
* **Maker**: Does: Does the work phase by phase, runs a mechanical gate after each, commits, and records proof; Boundary: Never logs a phase complete if its gate failed
* **Prover**: Does: Runs the live thing once and returns `works` or `broken` with pasted output; Boundary: One attempt; does not start the app itself; does not score
* **Checker**: Does: Scores each rubric line out of 5 with file and line evidence; Boundary: Reads final artifacts only

The loop-engineer walkthrough is the member-sized version of these roles. It also adds a shipper that pushes only after your explicit yes and never merges.

## Part 3. Check in a fresh context

The checker did not do the work and has not seen how the maker reasoned. It must not read the maker's progress notes, because a checker that anchors on the maker's self-assessment is an echo. It scores the artifact as delivered, not as intended, and takes the lower score when unsure. A missing file scores 1. A claim like "looks complete" is not evidence. A line number is.

This is also why the maker's proof is pasted command output, such as "47 passed, 0 failed", and never "tests pass".

## Part 4. Bound the loop

A loop that can run forever will. Production loops have three bounds:

* **A cycle limit.** The loop-engineer plugin runs up to 3 cycles.
* **Plateau detection.** If the last three scores are within 0.1 of each other, the checker returns `PLATEAU`: keep the best result and stop. More iterations are not buying anything.
* **A budget.** Every cycle spends. Apply the [cap from lesson 4](#/l/47f94f611c) to the whole loop, not only to a call.

## Part 5. Make a restart safe

A production loop can be killed at any point and restarted without losing or doubling work. That comes from [lesson 3](#/l/97409953ab): status in files, keyed decisions that stay open until closed, numbered inboxes, a wake queue on disk. If your loop keeps its place only in the chat, it is a demo.

## Part 6. Put a floor under quality

A loop that is "better" by feel can quietly get worse. [Lesson 9](#/l/eac702709e) gives you the floor: deterministic checks, a with-and-without comparison, and a score per case that only goes up. A change that lowers a floor does not ship. That is what lets you edit the loop's skills without fear.

The agents in a loop call their tools through the same one-surface setup from "Legion Toolkit - Code Mode MCP (one-tool)", so every role gets the same tools without repeated setup. The setup is in that lesson.

## Part 7. Schedule it last

Only after the parts above, put the loop on a schedule, using the four rules in [lesson 10](#/l/0b99585753): a cap, a stop condition, a result per run and a rule for waking you. The one-agent habits that come before all of this are in [One agent before a swarm](#/l/46e04eb86c).

For the campaign loops we put on a schedule, see [Put your campaign loops on a schedule](#/l/0e8bd4576e).

## A checklist

Question, then Where it comes from

* **Does everything that ships pass one gated pipeline?**: Part 1
* **Is the checker a different agent from the maker?**: Part 2
* **Can the checker see only the final artifacts?**: Part 3
* **Is there a cycle limit and a plateau rule?**: Part 4
* **Can you kill it mid-run and resume?**: Part 5
* **Is there a score floor that only goes up?**: Part 6
* **Does every scheduled run have a cap, a stop and a result line?**: Part 7

## Weak and good

Weak, then Good

* **The agent checks its own work**: A separate checker scores against a rubric with evidence
* **"It passed the tests"**: Pasted command output from a prover, then a scored rubric
* **Loop until it looks good**: Up to 3 cycles, stop at a plateau
* **Quality changes by feel**: A floor per case that only goes up
* **A loop that must not be interrupted**: A loop that restarts from files

## Paste this into your agent

Copy

```
Audit this agent loop for production readiness: <describe or link the loop>. Check it against seven questions and answer each with evidence from the loop itself, not from what it intends: (1) does everything that ships pass one gated pipeline, and does the worker never answer its own findings, (2) is the checker a different agent from the maker, (3) can the checker see only final artifacts and not the maker's notes, (4) is there a cycle limit and a plateau rule, (5) can it be killed mid-run and resumed from files, (6) is there a score floor per case that only goes up, (7) does each scheduled run have a spend cap, a stop condition and a result line. List the missing parts in order of risk, and propose the smallest change for each. Do not change anything until I approve.
```

## Where this fits

This lesson ties the module together: the [manager and workers](#/l/7304eadad7), the [queue](#/l/70b638b4df), [state](#/l/97409953ab), [budgets](#/l/47f94f611c) and the [decision layer](#/l/d4792a2c9b) are the parts, and this is the test of whether they add up to something you can leave running.

## Related

* [What hill-climbing taught us](#/l/eac702709e)
* [Cron jobs: make work happen in the background](#/l/0b99585753)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### A client build: write the contract, get the data meticulous

Lesson id 0355895da5. Source: https://www.skool.com/legion/classroom/a0f21cfe?md=423604aaca1a4fc29621beb0fc905156

Outcome: you have a one-page campaign contract for a campaign you want to run, and a plan for the data behind it that you can test against what has already booked.

**When you're done:** you have a one-page campaign contract for a campaign you want to run, and a plan for the data behind it that you can test against what has already booked.

**Do this now:** write down your last three booked meetings and, for each, what made them reach out or say yes: the signal, the offer, the list. That is the data your next campaign is matched against.

## The setup

This is a worked example from a client build, with every identifying detail left out. The goal was a steady stream of booked meetings with far less manual work. The starting point was familiar: a founder running campaigns largely by hand, digging through results to find what was working, and noticing bounce problems late. It is what a good solo operator looks like before the system exists.

Two things were missing. Nothing was written down that defined what a campaign had to contain before it ran. And the data was not trusted, because nobody could say which signals had actually led to meetings. The rest of this lesson is those two fixes, in order.

## Fix 1. Write the campaign contract first

A contract is a short file, agreed before anything runs, that every later step reads and none can quietly change. In the gtm-orchestrator plugin it is `contract.yaml`, and its real fields are:

Field, then What it holds

* **`client_slug`, `campaign_slug`**: Which client and which campaign
* **`brief`**: The approved strategy, as a path or a short summary
* **`segments`**: The audience slices the campaign targets
* **`offer_angle`**: The one offer the campaign makes
* **`variable_list`**: The merge variables the copy needs, filled in by the copy step
* **`required_enrichments`**: The data lookups needed to fill those variables
* **`spend_ceiling_usd`**: The most the campaign may spend; the plugin sets a default
* **`bison_workspace`**: Which sending workspace it uses
* **`created_at`**: When it was created

Read it as the budget lesson ([lesson 4](#/l/47f94f611c)) and the state lesson ([lesson 3](#/l/97409953ab)) in one file. The contract is also what lets a worker refuse: an enrichment that is not in `required_enrichments` stops for a confirmation, and so does spend that would pass the ceiling. One honest caveat: the plugin's own docs mark the full 15-task contract as built and tested but not yet exercised on a live campaign. Treat it as the design to copy, not a proven result.

On the call I put the relationship in one line: "the campaign contract is this times all your steps" (second call, 24:16 to 24:19). In another place I used it as a rule for the copy: "inside the campaign contract, you want to make sure everyone fills this variable" (second call, 43:13), with a fallback variable so no lead goes out with a blank. A contract is where a rule like that lives.

**Do this:** write a contract for one campaign with these fields. Fill every one. Leave `variable_list` and `required_enrichments` empty if you do not know yet, and say so.

## Fix 2. Make the data meticulous

The advice has four parts. The first three are what we told the client to build, not a finished system.

**1. Validate signals against what actually booked.** Before scaling, find which signals were present for the meetings that happened. As I put it: "step one, qualify which signals are booking calls" (second call, 19:16). Then work from the signal, not only the person: "we actually don't just work off the people who booked, we work off the signal that booked them" (second call, 19:43). That means matching rules built from historical booked, advanced and closed opportunities, with the closed ones first, because they carry the most information.

**2. Tag the universe, then filter it.** Signals get tagged to the kinds of company they are relevant to, every day. The whole market is then filtered through those tags and the campaign contract, so a company that meets the contract is opted in on its own. This is the "multi step filter" idea: narrow a huge list to the few thousand that match the signal.

**3. Force uniform outputs.** Wherever a model gives an answer that a later step relies on, define the structure it must follow. "You need to establish a JSON structure that the prompt needs to meet" (second call, 24:00). The reason is to feed rules, not people: "you're just making it so the AI can give you consistent, manageable answers that can now feed deterministic systems" (second call, 24:56). This is the same idea as [lesson 5](#/l/d4792a2c9b): turn a problem into something deterministic. And a note I gave on tooling: starting with a connected tool is often temporary, until you can make the step deterministic (second call, 22:15).

**4. Record performance over time and let it raise the alert.** Keep a database of sending history, so a trend is visible and not a feeling. "If you notice a downtrend in performance that's statistically significant, that's going to be grounds for a trigger. And you want an agent to receive that trigger" (first call, 14:32 to 14:45). The sign to watch is not the overall reply rate. "Positive reply rates going down" is the telltale sign of a deliverability problem, because "reply rates may go down naturally as copy becomes a little bit more stale" (second call, 6:39 to 6:45). When the trigger fires, the agent can look at the copy and draft new experiments for you to approve, and bounce trouble leads to rotating the affected domains. The foundation is always the sending system, "because it informs everything else downstream" (first call, 15:05).

**Do this:** pick the one number you would want an alert on, and write the rule: what drops, by how much, over how long, and what the agent does when it fires. Hand it to the [cron lesson's rules](#/l/0b99585753): a cap, a stop condition and a result line.

## What to take from it

* Write the contract before the campaign runs, and let the contract be the thing a worker can refuse on.
* Match targeting to history, not to a guess. Closed deals first.
* Make every model output that a rule depends on follow a fixed structure.
* Keep the history. An alert you did not have to remember to check is worth more than a dashboard.

For the loop that runs all of this safely, see [production-level agent loops](#/l/a1504a653a).

## Weak and good

Weak, then Good

* **Start the campaign, adjust as it runs**: A contract with offer, variables, enrichments and a spend ceiling agreed first
* **"Target companies like our best customers"**: Signals matched to the opportunities that booked, advanced and closed
* **Free-text model answers feeding a filter**: A fixed JSON structure the answer must meet
* **Check reply rate when you remember**: A performance history with an alert on positive replies falling
* **Rotate domains by hand when you notice**: A rule that flags bounces and proposes the rotation

## Paste this into your agent

Copy

```
Help me write a campaign contract before I run anything. Ask me for: the client and campaign names, the approved brief, the segments, the one offer angle, and the most the campaign may spend. Then write a contract file with exactly these fields: client_slug, campaign_slug, brief, segments, offer_angle, variable_list, required_enrichments, spend_ceiling_usd, sending workspace, created_at. Leave variable_list and required_enrichments empty until the copy exists, and say so. Next, look at my booked, advanced and closed opportunities and list the signals that were present for each, closed first. Do not invent signals I have not shown you. Define the JSON structure any model answer must follow before a filter uses it. Finally, propose one performance alert on positive reply rate (not reply rate alone) over time, the action the agent takes when it fires, and who is told. Stop and wait for my approval before building anything.
```

## Where this fits

This lesson is the worked example for the whole module. The [queue](#/l/70b638b4df) holds the tasks, the [budget lesson](#/l/47f94f611c) sets the ceiling the contract carries, and [production-level loops](#/l/a1504a653a) says whether the loop that runs it can be trusted.

## Related

* [Run it from Claude Code](https://www.skool.com/legion/classroom/f857ae39)
* [Cron jobs: make work happen in the background](#/l/0b99585753)

**Stuck?** Ask in the pinned Questions post in the [Legion community](https://www.skool.com/legion). Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.