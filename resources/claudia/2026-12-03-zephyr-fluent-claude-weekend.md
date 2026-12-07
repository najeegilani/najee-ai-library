# Zephyr's Fluent in Claude Weekend

Source (what Najee sent): https://x.com/Zephyr_hg/status/2128166566089179448 (Zephyr, @Zephyr_hg, verified blue. The profile gives no other name. 67,295 followers when saved. Profile bio: "Most people use 10% of AI. I'll show you the other 90: features you already pay for, setups I've tested, and what to ignore. One short email a day ↓" His profile link, https://t.co/orOCj0qZAc, resolved to https://zephyr-hq.com/subscribe?utm_source=x&utm_medium=bio. A direct curl of that page returned HTTP 403. A keenable fetch on 3 Dec 2026 about 11:07 AM Asia/Karachi returned the page: a free daily email signup that claims "13,000+ readers · Free forever." That reader count is his claim, unverified here.)
Owner: Claudia
Use case: When you want a weekend plan for getting fluent in today's Claude: write instructions and clean memory, set up one project with your real files, add one skill, connect two apps with risky tools on ask, schedule a cloud task, pick a model-and-effort default, and leave one long job running.
Images: `/home/box/resource-library/claudia/2026-12-03-zephyr-fluent-claude-weekend-images/` (also copied to `/home/box/ai-library/2026-12-03-zephyr-fluent-claude-weekend-images/`)

Claudia should apply this resource only when Najee asks for it by the name "Zephyr's Fluent in Claude Weekend", not as a default.

This is a different post from [Zephyr's Six AI Businesses for 2027](/home/box/resource-library/claudia/2026-11-26-zephyr-6-ai-businesses-2027.md). That earlier save is his list of six underserved AI service businesses. This one is a later X article that rebuilds his May "get fluent in Claude in one weekend" guide for how Claude works now.

Posted time (Asia/Karachi): 2 Dec 2026 at 9:37 PM PKT (2 Dec 2026 16:37:03 UTC). Saved 3 Dec 2026 at about 11:07 AM Asia/Karachi.

Engagement when saved (X API, 3 Dec 2026 about 11:06 AM PKT): 1,905 views, 29 likes, 0 reposts, 0 replies, 58 bookmarks, 0 quotes.

The post body in the API is only the attached X article URL. The teaching is in that article, titled "Get Fluent In Claude In One Weekend: 7 Setups Rebuilt For The New Claude" (article id 2128166560292651008). The t.co link in the API text, https://t.co/TezoD4uswM, expands to https://x.com/i/article/2128166560292651008. On 3 Dec 2026 about 11:07 AM PKT, that article URL redirected to X's login/onboarding page (final HTTP 200), and the API's entities.urls listed status 404 for the unwound article URL. The source post URL returned HTTP 200. The full body below was taken from the X API's `article.plain_text` and cross-checked against a keenable fetch of the post page. The two matched. Section titles are shown as headings. Three standalone example prompts are shown as quotes.

The article cites a first version of the guide that "has passed 340,000 views since May." That view count is his claim, unverified here. Product and UI details (the "new Claude experience," model names, scheduled tasks, Dispatch being retired, and a 9 Dec default for a Team/Enterprise project type) are reported as he describes them in this post, not independently verified.

The article ends with a paid pitch for his course, Claude Mastery, at https://zephyrhq.gumroad.com/l/ClaudeMastery?utm_source=x&utm_medium=article&utm_campaign=zephyr-fluent-weekend-1202. The Gumroad listing returned HTTP 200 on 3 Dec 2026 about 11:07 AM Asia/Karachi. It priced the course at $297 USD, one-time, with lifetime access, 12 modules (about 35,000 words), and no refunds. The $20 to $200 figures on that page refer to Claude subscription prices, not the course. That listing is noted here as context, not as a recommendation.

Cover image: `00-cover.jpg` (3000×1200). Sepia illustration, no title text. A person seen from behind stands at a long wooden cabinet with seven open drawers, pipes linking the drawers above. A sunrise window is on the left and a night window with a crescent moon is on the right. The drawers hold, from left to right: gears, a small mechanical assembly, a balance scale, stacked rings, a stack of paper, a key, and another stack of paper.

The API returned only this cover image. The keenable fetch of the post page had no other in-article images.

## Post text, kept as posted

The trailing article URL from the API text is omitted here and described above. There is no other post text.

## Article text, kept as published

You've been told getting good at Claude takes months of courses and a new feature to chase every couple of weeks. It doesn't. It takes 7 setups and about a weekend, and the first version of this guide has passed 340,000 views since May.

But Claude has changed a lot since May. Chat and Cowork are turning into one conversation, scheduled tasks run in the cloud with your laptop shut, memory is now a list of topics you can open and edit, and the models all have new names. A few of my original 7 would send you to the wrong place now, so I rebuilt every one of them for how Claude works today.

Here they are, each with the first job I'd give it.

### Before You Start

I'm assuming you're on a paid plan, Pro or above, because scheduled tasks and Opus aren't on Free.

Anthropic is also rolling out what it calls the new Claude experience. You don't pick Chat or Cowork anymore, you just ask, and Claude works out whether it's a quick answer or a bigger task. If your message box still shows the Chat and Cowork options, you don't have it yet. Everything below still works, a couple of buttons are just in a different place, and I'll say where.

### 1. Tell Claude Who You Are, Once

In May this was a CLAUDE md file, and if you work in Claude Code it still is. If you don't, it's Instructions for Claude, in Settings > Your Claude (or Settings > Account in the older layout), and it applies to every conversation.

Write 5 to 8 lines. What you do, who you do it for, how you like your answers (short, plain words, no bullet points unless you ask, and so on), and the one thing it keeps getting wrong for you.

Then open your memory, in the same place, with Manage next to Your memory. Claude now keeps it as separate topics, and you can edit or delete any of them. First job: read every topic and delete anything that isn't true anymore. An old fact sitting in there works like a rule Claude keeps following, and I think this is the most useful part of the whole first setup.

### 2. One Project With Your Real Files

Pick the one area of work you come back to most and make a Project for it. Put in the files Claude would otherwise ask you for every time, past examples of the work and whatever describes the people you do it for. Then write a few lines of project instructions on what good looks like.

What changed here is memory. Each project now has its own, and Claude uses it alongside your general memory but not the memory of your other projects. If you want a project sealed off completely, for a client say, turn off Use account memory on the project's page.

First job: ask it for a piece of work you did last week, from scratch, and compare the two. Whatever it got wrong is what I'd want to put in the instructions.

If you're on a Team or Enterprise plan you'll also see a new kind of project in beta, where one conversation hands pieces of the work out to threads that run at the same time. On eligible Team plans it starts turning on by default on December 9. To learn the setups, a classic project is all you need, and both kinds sit in the same list.

### 3. One Skill For The Thing You Keep Explaining

Keep this one small and personal. A skill is a set of instructions Claude loads only when the task matches, so it's for the thing you want done the same way every time, like how you want your meeting notes written up, or the check you run before you send anything.

The easiest way in now is to ask Claude to use its skill-creator skill and build it with you, then read what it wrote and fix it. Your skills live under Customize > Skills, and you can call one yourself by typing / in the message box. They need Code execution and file creation turned on, in Settings > Capabilities.

First job: the task where you keep correcting Claude with the same sentence. That sentence is the start of the skill, and it's the one I'd want to write first.

### 4. Two Connectors, With The Risky Tools On Ask

Go to Customize > Connectors and pick the two apps you open most, Gmail and Google Drive, Slack and Notion and so on. Two is enough to stop you pasting things into the chat, and that's what I want from them.

Since May, connectors do more than read. Claude can send a file to an app you've connected, or save one from it (in beta, rolling out on Pro, Max and Ultra). So I'd set any tool that sends or deletes to Always ask, and then Claude checks with you before each use.

First job: ask for something you'd normally go digging for.

> Find the last proposal I sent and tell me what I promised in it, with dates.

### 5. One Scheduled Task That Runs Without You

This setup changed more than any other. Scheduled tasks now run in the cloud, so they keep going when your computer is asleep or the app is closed, and they're on every paid plan.

In the new experience you just describe it in any conversation, Claude asks a couple of questions, shows you what it's going to schedule, and you click Schedule. In the older layout it's Scheduled in the left sidebar, then New task.

> Every weekday at 8 AM, read my new email and tell me which messages need an answer from me today, and why.

Two things I'd know before you set it up. If you point the task at a folder on your computer, it only runs while your computer is awake and Claude Desktop is open. And if one of its connector tools is on Always ask, the task can sit waiting for you or finish without that tool, so give a scheduled task only the tools it can use without asking.

If you built one through Dispatch earlier in the year, open Scheduled and check it's still running. Dispatch is being retired, and tasks from it that still live on your computer stop when it turns off for your account.

### 6. A Model And Effort Default

The names all moved. In the model menu next to the send button you'll now see Haiku 5.5 and Sonnet 5.5, and on paid plans Opus 5.5 and Fable 5.2. There's also a second setting in that menu, effort, which controls how much thinking Claude puts into each answer.

My default is Sonnet 5.5 at its default effort for normal work, Opus 5.5 when the job is hard and I care about the answer, and Haiku 5.5 for quick sorting and short rewrites. On Pro, Fable runs on usage credits you pay for on top of the plan, and on Max it's included up to half your weekly limit, so I'd keep it for the few jobs nothing else gets right.

I feel like this one trips a lot of people up: on the 5.5 models you can't switch thinking off. If you want faster answers on easy work, drop the effort to Low or Medium instead. Higher effort uses up your limits faster.

First job: run one real task on two models side by side, and if you can't tell the answers apart, keep the cheaper one as your default.

### 7. One Long Job You Walk Away From

In May this was the /goal command in Claude Code, and it's still there: you set a condition and Claude keeps working across turns until it's met. But you don't need Claude Code for a long job anymore. In the new experience you describe the outcome, and bigger tasks keep running in the cloud after you close your laptop. And you can check in on it and answer its questions from your phone.

There's a permission setting in the message box. Auto lets Claude keep going without stopping at each step, and Manual makes it ask before it acts. For anything that sends messages or changes files that matter, I'd use Manual, or at least stay close and check what it does.

First job: the research piece you've been putting off. Give it the outcome you want and the files it should work from, then add this at the end:

> When you're done, tell me in plain words what you did and what you skipped, with the reason, and flag anything you weren't sure about.

That last line is where you find the shortcut it took, before you build anything on top of the result.

### How I'd Split The Two Days

Day one is setups 1 to 4. I'd do them first because they're all about deciding what Claude should know about you and what it can reach, and you'll change your answers as you go anyway.

Day two is 5 to 7, the ones that run without you, and in my experience they work a lot better once the first four are in place. None of them is a big build. The time goes into deciding what to write, not into clicking.

### What I'd Leave For Later

Since May there's also been Claude Duet, artifacts you can install as apps, a monthly recap, Claude Meetings for teams, and so on. Honestly some of it is really good, but I wouldn't touch any of it until the 7 above are running on your real work. Chasing the newest thing is exactly how you end up with a lot of features you tried once and nothing that runs.

### Where This Leaves Me

The setups themselves aren't hard, and honestly they never were. Where I see people get stuck is that they build them on a test task and then go back to a blank chat for the real work. The 7 only pay off when they sit under the work you actually do every week, and that's the point where one person can hand Claude whole parts of the week and get them back done.

### Where To Start

If you want the long version of all this, model choice, Projects, connectors, Skills, memory and Cowork, in order and with workflows you can copy into your own setup, that's [Claude Mastery](https://zephyrhq.gumroad.com/l/ClaudeMastery?utm_source=x&utm_medium=article&utm_campaign=zephyr-fluent-weekend-1202), my course on Claude from the first setting to the jobs that run without you.

[Get Claude Mastery here →](https://zephyrhq.gumroad.com/l/ClaudeMastery?utm_source=x&utm_medium=article&utm_campaign=zephyr-fluent-weekend-1202)

