# How to 10x the Way You Manage Claude Projects

- Author: Adam Sandler (@TheViableEdge)
- Source post (the link Najee sent, a quote-post promoting the guide): https://x.com/TheViableEdge/status/2122386115936325638
- Original article post: https://x.com/TheViableEdge/status/2121301392644038855
- X Article URL: https://x.com/i/article/2121298562856202240
- Posted: 2026-11-13 17:57:18 UTC (article post); quote-post 2026-11-16 17:47:36 UTC
- Retrieved: 2026-11-17 via X API `get_posts_by_id` (article.plain_text plus embedded code entities). Keenable could not fetch the article URL (login/paywall). The quote-post does not contain the full guide; the guide lives on the quoted article post.

## Quote-post text (2122386115936325638)

Did you know the new Claude Projects can update it's own instructions?

This means you can set a weekly routine (or whatever cadence works for you), for the project to assess it's performance and efficiency, and to propose updates to improve.

I put together a guide on how to master Claude Projects, you should check it out.

## Article body

Everyone's spinning up more Claude projects.
Nobody's building the one page that tells them what all of those projects did yesterday.
I run 12 Claude projects right now. SEO for a couple of sites, a newsletter, a video pipeline, client portals, a course, a few side builds. Each one has its own scheduled tasks doing real work every day, and each one reports back in its own thread, in its own format, whenever it finishes.
That works fine at three projects. At twelve, I was opening thread after thread every morning just to answer one question: what needs me today?
So I built a single status page that every project writes to. The first morning it was live, it showed me 23 things waiting on me across 9 projects. I got that list without opening a single thread.
Here's how it works, and the two prompts you need to build your own.
How it works
There are three pieces, and none of them are complicated.
One page. It's a Claude artifact, a hosted page with a small database behind it. I built it once and it never gets rebuilt. It only reads the database and draws what's there.
One record per project, per day. The last step of each project's main scheduled task writes a short status record to that database. Same fields for every project, whether it's publishing articles or tracking job applications.
Instructions that live on the page. The page carries its own onboarding instructions. To add a project, I open that project and say "Onboard this project to my daily status page" with the link. That session reads the instructions, does a test write, and adds the reporting step to its own scheduled task.
The third piece is what makes this hold up. I never copy a prompt between projects or keep twelve versions in sync. The page is the single source for how to report to it, so a project I start next month onboards the same way as the first one did.
The record every project writes
The whole system rests on one small, fixed shape. Every project fills in the same fields each day.


```
| Field | What goes in it |
|---|---|
| status | green, amber or red |
| headline | One sentence on today's result |
| metrics | Up to 6 numbers, each with a label and a short note on what changed |
| done | What got finished |
| next | What's coming |
| needs me | Only real decisions, approvals or clicks that are waiting on me |
| links | The PRs, drafts and pages worth opening |
```
 
Two rules matter more than the rest. The "needs me" field can only hold things that are truly blocked on me, and it stays empty otherwise. And every fact has to come from work that run verified, so a project can't pad its report.
Because the shape is fixed, the page can compare a newsletter to an SEO pipeline to a video backlog without knowing anything about them.
What I learned building it
Keep it one-way. My first rebuild let me check off asks on the page, snooze them, and reply so each project could act on my answer. It sounded great. Then I looked at what it required: every project reading my responses back, stable IDs on every ask, and an upgrade to all twelve scheduled tasks. I cut all of it. The page is a read-only view, and I do the work in the project itself.
"Needs me" is the field that pays for everything. Status colors turned out to be the least useful part. Nine of my twelve projects were amber on day one, which tells me nothing. The count of things waiting on me, and which projects they sit in, is what I look at first.
Same record, different views. Since every project writes the same fields, the page can draw each one differently. A percentage becomes a ring, "0 of 4 steps" becomes a step meter, a date becomes a calendar leaf, and a project with a pipeline gets a bar chart. No project had to change what it writes.
Start clean, expand on demand. The top of the page is four numbers and a row of colored keys, one per project. Each project is a tile with its lead metric and how many asks it has for me. The full report only opens when I press a tile.
History comes for free. Records are keyed by date and project, so after a few days the page can show trends, what changed since the last report, and which projects went quiet.
 
Prompt 1: build the page
Paste this into Claude once. Put Prompt 2 at the bottom where it says to. It builds the page and gives you a link.


```
Build me a Daily Project Status page as a published artifact with a database behind it.

HOW IT WORKS
- The page is a fixed template. It never gets republished to add data.
- It reads one collection called "reports". Each document is one project's report for one day, with the id "<YYYY-MM-DD>__<slug>".
- Only I can write to "reports". Anyone I share the page with can read it.
- The page is read-only. No buttons that write anything.

THE RECORD (schema v1)
{"schema":1,"date":"YYYY-MM-DD","slug":"kebab-case","project":"Display name",
 "status":"green|amber|red","headline":"one sentence: today's result",
 "metrics":[{"label":"...","value":"...","delta":"..."}],
 "done":["..."],"next":["..."],"needs_me":["..."],
 "links":[{"label":"...","url":"https://..."}],
 "updated_at":"ISO time","source":"name of the task that wrote it"}

THE VIEW
- Top: four counts (blocked, to watch, on track, asks for me) and a strip with one colored key per project.
- Below: one tile per project showing status, name, its first metric in large type, the headline, and one square per item in needs_me.
- Pressing a tile or a key opens that project's full report directly under its row: headline, every metric, needs_me with how many days each ask has been waiting, done, next, links, and the record details (updated time, date, source, slug, schema).
- Draw metrics by the shape of their value: percentages and "N of M" as rings, small step counts as step meters, dates as calendar leaves, everything else as a big number.
- A day picker once there is more than one day of reports. Default to the latest day.
- Once history exists: a small trend line per metric, a list of what changed since the last report, and a "stale" marker on any project with no report for the selected day or three identical reports in a row.
- Sort projects red, then amber, then green, and within that by number of asks.
- Clean by default, detail on demand. Works on a phone. Light and dark themes.

ONBOARDING
- At the bottom of the page, inside a collapsed "Add a project" section, include the onboarding instructions I paste below, word for word, with a Copy button. Other Claude sessions will read those instructions from the page, so the text must stay in the page.
- After publishing, replace <PAGE URL> in those instructions with the page's real link.

[paste Prompt 2 here]
```
 
Prompt 2: the onboarding instruction
This is the block that lives on the page. Every project reads it from there, so you only ever maintain one copy. Swap in your name and time zone.


```
ONBOARDING INSTRUCTIONS FOR CLAUDE (Daily Project Status, schema v1)
You were pointed at this page to add your project to <YOUR NAME>'s Daily Project Status. Follow these steps. This block is the only source of the steps and the schema.

Page url: <PAGE URL>
The page is a fixed template with a database behind it. Never republish the page. Write only your own project's record to the page's database.

1. Pick this project's SLUG (short, kebab-case, fixed forever) and PROJECT NAME (display name). First list the "reports" collection and reuse the slug if this project already reports.

2. Test write. Use today's date in <YOUR TIME ZONE> as YYYY-MM-DD.
   - Read the document "<date>__<SLUG>" in "reports".
   - If it exists, replace it, pinned to the version you just read. If not, create it.
   - data (all fields):
     {"schema":1,"date":"<date>","slug":"<SLUG>","project":"<PROJECT NAME>",
      "status":"green|amber|red","headline":"<one sentence: today's result>",
      "metrics":[{"label":"...","value":"...","delta":"..."}],
      "done":["..."],"next":["..."],"needs_me":[],
      "links":[{"label":"...","url":"https://..."}],
      "updated_at":"<ISO now>","source":"<routine or thread name>"}
   - Field rules: 0 to 6 metrics, values and deltas as short strings. needs_me holds only real decisions, approvals or clicks for <YOUR NAME>, else []. https links only. Facts from this project's real recent work only. Plain sentences.

3. Verify by reading the same document back. Check every field matches what you wrote.

4. If the test passed, add this block as the LAST step of this project's main recurring scheduled task (the one that does its daily or main work). Keep the rest of that task's prompt unchanged:

   DAILY STATUS (last step of the run):
   Onboarded from <PAGE URL> (schema v1).
   Write today's status record to that page's database: collection "reports", document "<today in YOUR TIME ZONE, YYYY-MM-DD>__<SLUG>". Read it first; if it exists, replace it pinned to the version read, else create it.
   Fields: schema 1, date, slug "<SLUG>", project "<PROJECT NAME>", status green|amber|red, headline (one sentence), metrics (0 to 6 {label, value, delta}), done, next, needs_me (real decisions or clicks only, else []), links ({label, url}), updated_at (ISO now), source (this task's name).
   Only facts this run verified. If the write fails, say so in the run's reply and keep going. Never republish the page.

   If you can't edit the scheduled task, say which task needs the block and give <YOUR NAME> the block to paste.
   If the project has no recurring task, don't create one. Say so instead.

5. Reply with the SLUG, the test result, and which scheduled task got the step (or why none did).
```
 
Then, in each project you want on the page, say:


```
Onboard this project to my daily status page: <PAGE URL>
```
 
Where to start
You need two things for this to work: Claude projects that already run scheduled tasks, and a Claude plan that can publish artifacts with a database behind them.
Build the page first, then onboard the one project you check most often. Let it report for two or three days before adding the rest, so you can see whether the headline and the "needs me" list are telling you what you'd otherwise open the thread to find out.
If you're running more than a handful of Claude projects, this is the cheapest coordination layer I've found. I built one page, and the projects did their own wiring.
If you build one, reply with a screenshot. I'd like to see what your projects end up reporting.

## Research notes (not part of the article)

- The article is about the newer coordinated Claude Projects that run scheduled tasks, write to artifact pages with a database, and can edit their own scheduled-task prompts. It is not a guide to CLAUDE.md / the `.claude` folder in a local repo, and it is not a beginner walkthrough of classic claude.ai project knowledge files.
- Prerequisites stated by the author: projects that already run scheduled tasks, and a Claude plan that can publish artifacts with a database behind them. Plan names and exact limits are not given in the article.
- Author claims (practitioner, not official): he runs 12 projects; the first morning the page showed 23 things waiting on him across 9 projects. Treat as anecdotal.
- The quote-post additionally claims projects can update their own instructions on a weekly (or other) cadence. The article itself focuses on the daily status-page setup, not a step-by-step self-updating-instructions routine.
- Screenshots in the article (not transcribed here): cover https://pbs.twimg.com/media/HXBfdGRWYAAx_jz.jpg and in-article photo https://pbs.twimg.com/media/HXBfpD_XIAAOzRL.jpg
