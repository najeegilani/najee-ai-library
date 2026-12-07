# Claude Projects research notes

Retrieved 17 November 2026, Asia/Karachi (UTC+5). Research only. No instructional page has been built or published.

Facts below are taken from the cited pages. Anything plan-dependent, in flux, or disputed is marked. Practitioner numbers that are not in official docs are not treated as facts.

## What the source article is actually about

Najee called this "the claude code projects" article. The piece is not a guide to `CLAUDE.md` or the `.claude` folder in a local repo.

It is about the newer coordinated Claude Projects: a project that already runs scheduled tasks, can edit its own scheduled-task prompts, and can write to a published Claude artifact that has a database behind it. Official documentation for that product lives under the Claude Code docs at [Let Claude coordinate ongoing work with Projects](https://code.claude.com/docs/en/claude-projects). Anthropic's help center also describes this as "the new version of projects (beta)," rolling out first through Claude Code.

The article is a practitioner playbook for a daily status page, not a beginner walkthrough of classic claude.ai project knowledge files.

Full text and both prompts: `/workspace/claude-projects/source-article.md`

- Author: Adam Sandler, @TheViableEdge
- Guide post: https://x.com/TheViableEdge/status/2121301392644038855
- X Article: https://x.com/i/article/2121298562856202240
- Quote-post Najee sent: https://x.com/TheViableEdge/status/2122386115936325638
- Article post time: 13 November 2026, 10:57 PM Asia/Karachi (17:57:18 UTC)
- Quote-post time: 16 November 2026, 10:47 PM Asia/Karachi (17:47:36 UTC)

Main points in the article:

- The author says he runs 12 Claude projects (SEO, a newsletter, a video pipeline, client portals, a course, side builds). Anecdotal.
- Each project reports in its own thread and format. At that scale he was opening threads every morning just to learn what needed him.
- He built one Claude artifact page with a small database. Each project's main scheduled task writes one status record per day (same fields for every project).
- The page holds its own onboarding instructions. He adds a project by opening it and saying "Onboard this project to my daily status page" plus the link. That session does a test write and appends a reporting step to the scheduled task. He does not keep twelve copies of the prompt in sync.
- Record fields: status (green, amber, or red), headline, up to 6 metrics, done, next, needs me, links.
- He cut a two-way design (checking off asks on the page). The page is read-only. He does the work in the project itself.
- He found "needs me" more useful than status colors (he says 9 of 12 projects were amber on day one). Anecdotal.
- History comes for free because records are keyed by date and project.
- Prerequisites he states: projects that already run scheduled tasks, and a Claude plan that can publish artifacts with a database behind them. He does not name a plan or a limit.
- The quote-post also says projects can update their own instructions on a weekly (or other) cadence. The article itself does not walk through that self-review routine. It focuses on the status page.

## Three things people currently call "Projects"

These are easy to mix up. Official pages use the word "project" for all three.

### 1. Classic claude.ai Projects

A workspace at [claude.ai/projects](https://claude.ai/projects) with its own chats, a knowledge base, and project instructions. This is the feature most older tutorials describe.

### 2. The new version of Projects (beta)

Documented at [code.claude.com/docs/en/claude-projects](https://code.claude.com/docs/en/claude-projects). A project is one ongoing conversation. Claude breaks work into parallel threads, usually cloud sessions of Claude Code. There is an Overview pane, a Library, scheduled tasks, project instructions, and project memory. This is what the ViableEdge article is about. Anthropic is also starting to move some existing classic projects to this version for some Pro, Max, and Ultra users.

### 3. Claude Code local project setup (not the same product)

`CLAUDE.md`, `.claude/`, and auto memory in a repo or home directory. This is how the Claude Code coding agent loads standing rules for a codebase. Official page: [How Claude remembers your project](https://code.claude.com/docs/en/claude-md).

## Official resources

### A. What are projects?

- URL: https://support.claude.com/en/articles/9517075-what-are-projects
- Published (as reported by Keenable): 30 October 2026
- Classic definition: self-contained workspaces with their own chat histories and knowledge bases.
- Available to all users, including free Claude accounts. Free users can create a maximum of five projects.
- Notes that a new version of projects is now in beta, rolling out in stages starting with Claude Code. Some existing projects for some Pro, Max, and Ultra users have already been moved. "Nothing is lost or deleted in the move." If a project was used in the last 30 days, Anthropic says it will email before the move.
- Who has the new version: "select Pro, Max, and Ultra subscribers who use Claude Code, and some Pro, Max, and Ultra users whose existing projects we’ve moved." Chat, Cowork, Team, and Enterprise "will follow." Waitlist: https://claude.com/form/projects
- New version usage: "Projects draw from your plan's usage like any other use of Claude, and running several threads at once uses it faster."
- The rest of the article still describes the current (classic) version: knowledge files, project instructions, RAG on paid plans, sharing on Team and Enterprise only.

### B. How can I create and manage projects?

- URL: https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects
- Published: 6 November 2026, 18:06 UTC (11:06 PM Asia/Karachi)
- Create at [claude.ai/projects](https://claude.ai/projects), "+ New Project."
- Name and description: "note that Claude will not have access to these details." (This is the classic product. The new version has a "goal" that Claude does use. Do not treat this as true of both.)
- Team or Enterprise visibility at create time: private, or share with the broader organization where admins allow it.
- Enterprise project tags (beta) may be required. Tag names and values are visible to the whole organization. Related: https://support.claude.com/en/articles/18251257-track-spend-by-project-with-tags
- Knowledge lives on the right of the project page. Uploads are used across all chats in that project.
- "Context is not shared across chats within a project unless the information is added into the project knowledge base."
- Set project instructions from "Set project instructions," then save.
- Sharing steps and roles (Team/Enterprise): Can view, Can edit. Creators can remove access.
- Projects page tabs: "Your projects," "Organization," "Shared with you."
- You can star, archive, unarchive, and delete projects. You cannot delete an archived project until you unarchive it. Archiving does not reset sharing permissions.
- You can move a standalone chat into a project ("Add to project"), or move or remove chats later.
- Memory is on by default for Free, Pro, Max, and Ultra on web, Claude Desktop, and Claude Mobile. On Team and Enterprise, owners control whether memory is available.
- Each project has its own memory. In a project, Claude uses that project's memory plus your memory from chats outside projects, but not memory from other projects. New memory is saved to the project. If memory is on, Claude can also reference it in chats outside projects. To keep a project's memory fully separate, turn off "Use account memory" under Memory on the project's page.
- You can turn memory off for a single chat (inside or outside a project) in the "+" menu before the first message. A project chat started that way does not use or add to the project's memory.

### C. RAG for projects

- URL: https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects
- Published (Keenable): 30 October 2026
- Paid plans only: Pro, Max, Ultra, Team, and Enterprise.
- When project knowledge approaches or exceeds context window limits, Claude automatically enables RAG and uses a project knowledge search tool instead of loading all content at once.
- Official wording: expands capacity "by up to 10x." No exact token threshold or context-window size is given on this page.
- If knowledge later drops below the threshold, Claude can switch back to in-context processing. Users cannot manually toggle RAG.
- Page says you can "Upload documents, images, and other files as usual," but does not list exact file types or sizes.

### D. Project visibility and sharing

- URL: https://support.claude.com/en/articles/9519189-manage-project-visibility-and-sharing
- Published: 6 November 2026
- Sharing is available on Team or Enterprise plans, and only if admins have left it on.
- Can view: see contents, knowledge, and instructions, and chat, but cannot edit the project.
- Can edit: modify instructions and knowledge, update member settings, add project tags (beta) on Enterprise, and contribute.
- Sharing a project with a group requires an Enterprise plan and is in beta.
- Owners can turn off project sharing for the organization. On Enterprise, they can also turn it off for specific roles. Turning off "Share projects" also turns off "Public projects."
- Important contrast with the new beta: official new-Projects docs say a project belongs to one user and cannot be shared with another user. Classic sharing rules do not automatically apply to the beta. Plan-dependent and in flux.

### E. Personalization: project instructions vs account instructions

- URL: https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features
- Published (Keenable): 23 October 2026
- Account-wide "Instructions for Claude" apply to all conversations.
- Project instructions apply only to chats inside that project.
- Skills are task-specific and load when relevant.
- This page also says "Projects are available to all users, including those with free Claude accounts. Free users can create a maximum of five projects." Later it says "Use project instructions when you need specific guidance or context for a particular project (paid plans only)."
- DISAGREEMENT: that "paid plans only" parenthetical conflicts with the create-and-manage article, which describes setting project instructions with no paid-only limit, and with the same page's own "all users" sentence. Matt Espo's guide (resource J below) also flags this. Do not state as fact that free accounts lack project instructions until Anthropic clarifies.

### F. Skills vs Projects

- URL: https://support.claude.com/en/articles/12512176-what-are-skills
- Published (Keenable): 30 October 2026
- Quote: "Projects provide static background knowledge that's always loaded when you start chats within them. Skills provide specialized procedures that activate dynamically when needed and work everywhere across Claude."
- Custom instructions "apply broadly to all your conversations." Skills are task-specific.
- Skills are available on Free, Pro, Max, Ultra, Team, and Enterprise. Organization-provisioned skills and skill scanning are Team and Enterprise.

### G. The new version of Projects (beta)

- URL: https://code.claude.com/docs/en/claude-projects
- Also served at https://docs.anthropic.com/en/docs/claude-code/claude-projects
- Published (Keenable live fetch): 16 November 2026
- Public beta on Pro, Max, and Ultra, rolling out gradually. "Projects aren’t offered on Team or Enterprise plans yet."
- UI: sidebar at [claude.ai/code](https://claude.ai/code) or the Code tab of the desktop app, sometimes under "More." If missing, join the waitlist: https://claude.com/form/projects
- A project is one ongoing conversation. Claude starts a thread per task. Threads are usually cloud sessions and keep going after you close your laptop. A thread can also run on your computer through Remote Control, but only while that computer is awake.
- Create from scratch (name required; optional goal, GitHub repos, files, folders, Google Drive folders) or from an existing cloud session ("Continue in project").
- GitHub prerequisites: github.com only (not GitHub Enterprise Server, GitLab, or Bitbucket), push access, Claude GitHub App installed. Org installs may need an owner. SAML SSO may need a separate authorize step.
- Project instructions: up to 16,000 characters. Sent to each new thread and to Claude in the project conversation. You can also ask Claude to change them. Changes to instructions, repositories, plugins, and environment reach new threads, not threads already running.
- Project memory: notes Claude keeps, stored as files. Cloud threads read the index file `MEMORY.md` at start. Separate from machine-level auto memory and from repository `CLAUDE.md` files.
- Library: files and folders you added, plus files threads produced. Upload limits stated in the docs: up to 1,000 files and 2 GB at a time; a single file up to 480 MB; up to 10 folders and Google Drive folders combined. Hidden files and `node_modules` are excluded. Uploads are copies.
- Scheduled tasks created from a project run as threads in that project and appear under Scheduled tasks.
- What every cloud thread starts with: the project's repositories and files, plus its instructions and memory; the `CLAUDE.md` in each of the project's repositories (root; subdirectory and path-specific rules are not loaded); connectors on the claude.ai account; a cloud environment.
- What cloud threads do not pick up from a repo: skills under `.claude/skills/`, agents and commands under `.claude/`, MCP servers in `.mcp.json`, plugins, permission rules, hooks, and `env` in `.claude/settings.json`.
- Enforced limit: 500 new threads per day across projects. Work can exceed plan limits only if usage credits are on. Pro users "will hit usage limits sooner on days they run a project." Cache lifetime on Pro, Max, and Ultra within plan limits: 1 hour.
- A thread belongs to one project and cannot be moved or copied.
- "The project belongs to one user; projects and threads cannot be shared with another user, and thread transcripts lack the share option."
- Pause stops running threads, the conversation, scheduled tasks, and incoming messages. Archive hides the project and stops running work. Delete permanently removes the project, threads, memory, files, and scheduled tasks. GitHub branches and PRs are not deleted.
- Two local threads in one folder can overwrite each other. Uncommitted sandbox changes can be lost if a sandbox cannot resume.

### H. CLAUDE.md and local Claude Code memory

- URL: https://code.claude.com/docs/en/claude-md
- Published (Keenable): 12 November 2026
- You write `CLAUDE.md` files. Claude writes auto memory.
- Locations: managed policy (`/etc/claude-code/CLAUDE.md` on Linux, plus macOS and Windows policy paths), user `~/.claude/CLAUDE.md`, project `./CLAUDE.md` or `./.claude/CLAUDE.md` (or `AGENTS.md` in some setups), local `./CLAUDE.local.md` (usually gitignored).
- CLAUDE.md is targeted under 200 lines, with a hard skip at 4 MiB. Auto memory loads the first 200 lines or 25KB of `MEMORY.md`.
- This is repo/user/org configuration for the coding agent. It is not a claude.ai Project workspace. In the new Projects beta, a repo `CLAUDE.md` is one of the things a cloud thread can pick up.

### I. Artifacts, and the "database behind the page" gap

- Official Claude Code artifacts page: https://code.claude.com/docs/en/artifacts (same family as https://docs.anthropic.com/en/docs/claude-code/artifacts). Live fetch dated 17 November 2026.
- An artifact is "a live, interactive web page" published to a private URL on claude.ai. Availability stated there: Pro, Max, Ultra, Team, and Enterprise.
- That same page also says: "An artifact is a capture of work: one self-contained page with no backend, so it can’t serve multiple routes." And under constraints: "An artifact is a static page. It can’t authenticate viewers itself."
- Custom artifacts help (https://support.anthropic.com/en/articles/11649427 and related Academy pages) tells users they can ask Claude to "Save what people enter, so your team works together in one artifact."
- Claude Data (https://support.claude.com/en/articles/17454700-get-started-with-claude-data, published 13 November 2026) is a different feature: dashboards and stories from a connected warehouse or app. Available on Pro, Max, Ultra, Team, and Enterprise. It is not the collection/document store described in the ViableEdge prompts.
- Anthropic's own Claude Code GitHub issues discuss an artifact "db" capability (collections, documents, `read_db` / `write_db`), for example https://github.com/anthropics/claude-code/issues/94426 (15 September 2026) and https://github.com/anthropics/claude-code/issues/92969. That matches the article's "published artifact with a database behind it" more closely than Claude Data does.
- DISAGREEMENT / GAP: the public artifacts docs still describe artifacts as having no backend, while the article, custom-artifact help, and official-repo issues assume a database capability. I did not find a clear official help article that states plan names or limits for that database. Do not invent them. The article's prerequisite ("a Claude plan that can publish artifacts with a database") should be presented as the author's requirement, with this documentation gap flagged.

Related scheduled-task docs (for the article's other prerequisite):

- https://docs.anthropic.com/en/docs/claude-code/web-scheduled-tasks (cloud scheduled tasks; also referred to as routines)
- https://docs.anthropic.com/en/docs/claude-code/desktop-scheduled-tasks
- https://docs.anthropic.com/en/docs/claude-code/scheduled-tasks (includes local `.claude/scheduled_tasks.json` in some setups; that is a different, local mechanism)

## Practitioner guides (unofficial)

### J. How to Use Claude Projects (2026 Update)

- URL: https://espo.ai/resources/claude-projects-guide (also reached as https://mattespo.ai/resources/claude-projects-guide)
- Date: October 2026 (Keenable published date 28 October 2026)
- Author: Matt Espo (from the site; the page itself is a bit light on a byline)
- Useful, cautious advice: start in regular chat if you are new; one project per repeating job, not per topic; name and description are for you (Claude cannot see them, which matches official classic-project docs); upload the files you would otherwise paste every time; keep instructions to the job, where facts come from, and what to do when a fact is missing; turn off "Use account memory" to keep a project separate; replace files when something changes rather than stacking old versions.
- Correctly notes official facts: every plan has projects, free accounts max five, RAG on paid plans "up to 10x," and that Anthropic help pages disagree on whether free accounts get project instructions.
- Practitioner-only claims to verify before teaching as fact: each file up to 30MB; you can add as many files as fit in the context window; in private projects you can add Google Docs that stay synced with Drive. I did not independently confirm those on official pages in this pass.
- The guide mentions the new version rollout but is still mostly about classic projects. Some UI steps may already be stale for accounts that have been moved.

### K. How to Use Claude Projects: Complete Guide

- URL: https://likeone.ai/blog/how-to-use-claude-projects-complete-guide/
- Date: 30 May 2026
- Author not clearly named in the extract.
- Some instruction-writing advice is still sensible (role, format, constraints, point at specific files, one domain per project, do not upload credentials).
- Treat numbers as possibly outdated or unsourced:
  - "up to 200K tokens of project knowledge (roughly 150,000 words)" is not stated on the official RAG article, which instead says paid plans can expand "up to 10x" when you near the (unpublished) context limit.
  - "Images and binary files are not supported" conflicts with the official RAG article's "documents, images, and other files."
  - Framing Projects as a Pro-only feature conflicts with official "all users, including free, max five."
- Do not use this page as a source for limits.

Other practitioner URLs seen in search, not fully fetched in this pass (do not cite as verified): https://betterwithclaude.com/blog/claude-projects-guide, https://tracklineacademy.com/blog/claude-projects-guide.html, https://likeone.ai/blog/claude-projects-custom-instructions-knowledge-files-guide, https://kindatechnical.com/claude-ai/projects-persistent-context-for-long-running-work.html

## Plan snapshot (as of 17 November 2026)

Mark every row as possibly outdated quickly, because the new version is mid-rollout.

- Classic Projects: all plans. Free: maximum five projects.
- Classic project instructions: described for project users in the create article. One personalization article has a conflicting "paid plans only" note. Unclear for free.
- RAG for large knowledge: paid plans only (Pro, Max, Ultra, Team, Enterprise). "Up to 10x." No official token number found.
- Classic sharing: Team and Enterprise only, subject to admin controls. Group sharing is Enterprise beta.
- Memory: default on for Free, Pro, Max, Ultra on web, Desktop, and Mobile. Team and Enterprise: owners decide.
- New Projects beta: Pro, Max, Ultra only, gradual rollout. Not on Team or Enterprise yet. Not shareable with another user. 16,000-character instructions. 500 new threads per day across projects. Library upload caps as in resource G.
- Artifacts (published pages): official availability Pro, Max, Ultra, Team, Enterprise. Database-behind-the-page capability: not clearly documented with plan limits.
- Skills: all plans, with extra org features on Team and Enterprise.

## Open questions to keep visible on the eventual page

- Which version does the reader actually have? Classic, new beta, or a moved classic project.
- Do free accounts get project instructions? Official pages disagree.
- Exact knowledge-size thresholds and file-type lists for classic projects (official pages are vague; do not invent 200K or 30MB).
- Whether artifact databases are generally available, and on which plans.
- When Team and Enterprise will get the new version, and whether sharing will exist there.
