# Proposed outline: Claude Projects, beginner to pro

This is a proposed content outline only. No page has been built. It assumes a reader who knows almost nothing about the feature, and it has to stay honest about a product that is mid-rollout in November 2026.

The ViableEdge article is a pro-level playbook for the new Projects beta (scheduled tasks plus a status artifact). It is not the right starting point for a beginner, and it is not a CLAUDE.md tutorial. The outline starts with the difference, teaches classic Projects so the reader can get value today, then covers the new beta, then the article's method.

## 0. First, three things called "Projects"

A short, plain section at the top, with a simple comparison. This has to come before any how-to, because official docs and Twitter threads use the same word for different products.

1. Classic claude.ai Projects: a workspace at claude.ai/projects with chats, a knowledge base, and project instructions. Available on all plans (free accounts: five projects max).
2. The new Projects beta: one conversation at claude.ai/code where Claude coordinates parallel cloud threads, with Overview, Library, scheduled tasks, and project memory. Public beta on Pro, Max, and Ultra, rolling out gradually. Not on Team or Enterprise yet. This is what the ViableEdge article is about.
3. Claude Code local setup: `CLAUDE.md` and the `.claude` folder in a repo or home directory. Standing rules for the coding agent. Not a claude.ai workspace.

How to tell which one you have, including the waitlist (https://claude.com/form/projects), and the fact that Anthropic has started moving some existing classic projects to the new version for some Pro, Max, and Ultra users.

## 1. Beginner: classic Projects

Goal: create one useful project and trust it.

1. When a project is worth it, versus a regular chat. A project is for work you will return to, with rules and files that should not be pasted every time.
2. Create a project at claude.ai/projects. Name and description are for you. In the classic product, Claude does not see them.
3. Write project instructions in plain language: the job, the tone, where facts should come from, and what to do when a fact is missing (ask, do not guess).
4. Add knowledge files. Upload only what Claude cannot already know (your docs, examples, style rules). Do not upload passwords, API keys, or other secrets.
5. Start a chat inside the project. Context does not carry from one chat to another unless it lives in the knowledge base or instructions.
6. Memory in a project: each project has its own. How "Use account memory" works, and how to turn memory off for a single chat from the "+" menu before the first message.
7. Everyday housekeeping: star a project, move an existing chat into one, archive versus delete. You must unarchive before you can delete.
8. Plan note, without extra numbers: free accounts can create at most five projects. Sharing is a later, Team/Enterprise topic.

A short "your first project" walk-through could use a concrete example (for example a writing or research workspace), without inventing results.

## 2. Intermediate: make the workspace reliable

1. Sharper instructions: the job, the sources, the "never" list, and one or two examples of a good answer. Keep account-wide instructions for things that should be true in every chat, and project instructions for this domain only.
2. Knowledge hygiene: one project per repeating job or domain. Replace a file when it changes; do not leave old and new versions side by side. Point the instructions at specific file names when two documents could conflict.
3. What happens when the knowledge base gets large. On paid plans, Claude can automatically switch to RAG and search the files instead of loading everything. Official wording is "up to 10x." No exact token threshold is published, so the page should not invent one. RAG is not a manual switch.
4. Skills versus project knowledge versus account instructions. Skills are procedures that load when needed and work across Claude. Project knowledge is standing background for chats in that project.
5. Memory discipline: when to keep project memory separate from account memory.
6. Sharing, only for Team and Enterprise, and only if an admin has left it on. Can view versus Can edit. Archiving does not remove members.
7. When to continue a long chat and when to start a fresh one inside the same project.

Flag, in this section, that one official personalization article says project instructions are "paid plans only," while the create-and-manage article describes them without that limit. The page should not pretend this is settled.

## 3. The new Projects beta

For readers on Pro, Max, or Ultra who can already see Projects at claude.ai/code, or who want to know what they are waiting for.

1. What changed: one coordinating conversation, parallel threads, Overview (what finished, which PRs are ready, what is waiting on you), Library, scheduled tasks.
2. Create a project: name, optional goal (this time Claude does use the goal), repositories, files, or Drive folders.
3. GitHub requirements, stated as official prerequisites: github.com only, push access, Claude GitHub App. Not GitHub Enterprise Server, GitLab, or Bitbucket.
4. Standing context: project instructions (official cap: 16,000 characters), project memory (`MEMORY.md`), and what you may ask Claude to remember or forget.
5. What a new cloud thread actually inherits: project files, instructions, memory, root `CLAUDE.md` from added repos, account connectors. What it does not inherit from a repo: `.claude/skills/`, `.mcp.json`, and most `.claude/settings.json` items.
6. Usage honesty: threads use your normal plan limits and use them faster in parallel. Official cap: 500 new threads per day across projects. Pro users hit limits sooner on project-heavy days.
7. What you cannot do yet: share a new-version project with another person; use it on Team or Enterprise. This is the opposite of classic Team sharing, so it needs a clear warning.
8. Pause, archive, and delete: what stops, and the fact that delete cannot be undone (GitHub branches and PRs stay).

## 4. Pro: the ViableEdge status-page method

This section is for someone who already has the new beta, already runs scheduled tasks, and wants one place to see what needs them. It should walk through the article's idea, include the two prompts with credit, and flag the documentation gap.

1. Prerequisites, in the author's words: projects that already run scheduled tasks, and a plan that can publish an artifact with a database behind it. Then the official gap: public artifacts docs still say an artifact has no backend, while custom-artifact help and Anthropic's own GitHub issues describe a database capability. Do not invent plan names or size limits.
2. Build one page once. It only reads the database. Do not republish the page to add data.
3. One record per project per day, same fields for every project: status, headline, metrics, done, next, needs me, links.
4. Keep "needs me" strict: only real decisions, approvals, or clicks. Keep the page read-only. Do the work in the project, not on the status page.
5. Put the onboarding instructions on the page, then add a project by pasting "Onboard this project to my daily status page" plus the link. The project wires its own scheduled task.
6. Start with the one project you check most often. Let it report for two or three days before onboarding the rest.
7. What the quote-post adds: a project can also be asked, on a weekly or other cadence, to review its own instructions and propose updates. The article itself does not include a full prompt for that routine, so the page should not invent one.

Credit: Adam Sandler, @TheViableEdge, with links to the article post and the quote-post.

## 5. If you also use Claude Code in a repo

A short optional section, so local setup is not confused with Projects.

1. What `CLAUDE.md` is for, where it lives (project, user, local, managed policy), and how auto memory differs.
2. When a local Claude Code session is the better tool (work that needs your machine), and when a cloud Project thread is the better tool (work that should keep going after you close the laptop).
3. If you add a repo to a new-version Project, root `CLAUDE.md` can come along. Repo skills and `.claude/settings.json` do not, unless you use the workarounds in the official docs.

## 6. Limits, rollout, and things official pages do not settle

A compact reference the reader can skim, with "plan-dependent" and "possibly outdated" labels, and no invented stats.

- Free: five classic projects max.
- RAG: paid plans, automatic, "up to 10x."
- Sharing: classic Team/Enterprise only. New beta: not shareable, and not on Team/Enterprise yet.
- New beta instruction cap: 16,000 characters. Thread cap: 500 new threads per day.
- Library upload caps from official new-Projects docs, if that section is shown.
- Open questions listed in research.md.

## What the page should not do

- Do not treat the ViableEdge article as official Anthropic documentation.
- Do not invent token counts, file-size caps, or ROI. If a number is only in a third-party blog, say so or leave it out.
- Do not collapse classic Projects, the new beta, and `CLAUDE.md` into one feature.
- Do not promise the reader they already have the new version.
