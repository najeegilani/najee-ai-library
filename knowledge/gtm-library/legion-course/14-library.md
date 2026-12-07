# Section 14: Library


## Group: Legion Toolkit


### Legion Toolkit

Lesson id 5168fa9c19. Source: https://www.skool.com/legion/classroom/80defe3a?md=81d0ea4c7e574d3f8c85e832e1eeac5c

Outcome: you'll know which tool to install first, where its code is, and the one command that gets it.

**When you're done:** you'll know which tool to install first, where its code is, and the one command that gets it.

**Do this now:** pick the row in the table below that matches the job you're doing this week, open its page, and run the first-win step.

## Show me

![Legion Toolkit by job: leads, send and reply, agents, and your own stack, with every member getting every repo on this Toolkit list](img/bd9069cc/0666517d1ef9491bb0be14fd78b65025.webp)

Legion Toolkit by job: leads, send and reply, agents, and your own stack, with every member getting every repo on this Toolkit list

The table below is the full version.

## Toolkit by job

Every Legion member gets every repo on this Toolkit list. Access opens when your members GitHub invite arrives. Nothing on this list is locked behind a day or a tier. Each tool page links to its exact JoinLegion repo, for example LLM batch runner (https://github.com/JoinLegion/llm-batch-runner). The two sourcing guides are course pages, with no separate repo to clone.

* Job: Keys; Tool or guide: Secrets CLI; What it does: Manage your own API keys in your own Infisical; Page: 17 (see Legion Toolkit > Legion Toolkit - Secrets CLI)
* Job: Sourcing; Tool or guide: Free data sources; What it does: Find companies and growth signals in public data before paying; Page: 19 (see Legion Toolkit > Legion Toolkit - Free data sources)
* Job: Sourcing; Tool or guide: RapidAPI scrapers; What it does: Use paid Maps Data and Google search only for rows the free steps missed; Page: 18 (see Legion Toolkit > Legion Toolkit - RapidAPI scrapers)
* Job: Leads; Tool or guide: Free enrichment API; What it does: Company data from a domain, from free sources; Page: 04 (see Legion Toolkit > Legion Toolkit - Free Enrichment API)
* Job: Leads; Tool or guide: MX gateway detector; What it does: Who runs a domain's mailbox, and what security gateway sits in front; Page: 05 (see Legion Toolkit > Legion Toolkit - MX Gateway Detector)
* Job: Leads; Tool or guide: Scraper pack; What it does: Free lead scraping and enrichment; see the guide for tools and commands; Page: 13 (see Legion Toolkit > Legion Toolkit - Scraper Pack)
* Job: Leads; Tool or guide: LLM batch runner; What it does: One prompt over every row of a CSV with your own AI key; Page: 03 (see Legion Toolkit > Legion Toolkit - LLM Batch Runner)
* Job: Send; Tool or guide: Bison Autopilot; What it does: Automations on your own EmailBison account; Page: 09 (see Legion Toolkit > Legion Toolkit - Bison Autopilot)
* Job: Send; Tool or guide: FastReply; What it does: Your own reply inbox for EmailBison; Page: 06 (see Legion Toolkit > Legion Toolkit - FastReply)
* Job: Send; Tool or guide: Infra kit; What it does: Size inboxes and domains, then check and buy neutral domains with approval; Page: 16 (see Legion Toolkit > Legion Toolkit - Infra Kit)
* Job: Agents; Tool or guide: Code mode MCP; What it does: Presses your MCP servers into one with three tools; Page: 02 (see Legion Toolkit > Legion Toolkit - Code Mode MCP)
* Job: Agents; Tool or guide: Code mode MCP Docker; What it does: The same idea as a Docker server with write approvals; Page: 08 (see Legion Toolkit > Legion Toolkit - Code Mode MCP Docker)
* Job: Agents; Tool or guide: Dev skills; What it does: Claude Code skills to grill a plan, build test-first and write evals; Page: 14 (see Legion Toolkit > Legion Toolkit - Dev Skills)
* Job: Agents; Tool or guide: Agent fleet; What it does: The agent crew, as one Docker install; Page: 11 (see Legion Toolkit > Legion Toolkit - Agent Fleet)
* Job: Agents; Tool or guide: Agent Box; What it does: Your own cloud computer on Hetzner, so your agents keep working with the laptop closed; Page: 21 (see Legion Toolkit > Agent Box)
* Job: Stack; Tool or guide: Knowledge graph; What it does: Your own private knowledge graph. It starts empty; Page: 07 (see Legion Toolkit > Legion Toolkit - Knowledge Graph)
* Job: Stack; Tool or guide: Supabase on Railway; What it does: Self-hosted Supabase; Page: 15 (see Legion Toolkit > Legion Toolkit - Supabase on Railway)
* Job: Stack; Tool or guide: Twenty CRM; What it does: Your own CRM in your own Railway account; Page: 12 (see Legion Toolkit > Legion Toolkit - Twenty CRM)
* Job: Agency; Tool or guide: Legion HQ; What it does: Your MRR goal turned into today's to-do list; Page: 20 (see Legion Toolkit > Legion HQ)

## Which one first

* **I need to manage API keys:** Secrets CLI (see Legion Toolkit > Legion Toolkit - Secrets CLI).
* **I need companies to contact:** start with Free data sources (see Legion Toolkit > Legion Toolkit - Free data sources), then use RapidAPI scrapers (see Legion Toolkit > Legion Toolkit - RapidAPI scrapers) only for the misses.
* **I have a lead list:** MX gateway detector (see Legion Toolkit > Legion Toolkit - MX Gateway Detector), then Free enrichment API (see Legion Toolkit > Legion Toolkit - Free Enrichment API).
* **I have replies coming in:** FastReply (see Legion Toolkit > Legion Toolkit - FastReply).
* **I need sending domains:** Infra Kit (see Legion Toolkit > Legion Toolkit - Infra Kit).
* **I want my agent to use fewer tokens:** Code mode MCP (see Legion Toolkit > Legion Toolkit - Code Mode MCP).
* **I want AI over a spreadsheet:** LLM batch runner (see Legion Toolkit > Legion Toolkit - LLM Batch Runner).

## Get the code

1. **Accept your members GitHub invite,** then log in to GitHub with the command line tool: `gh auth login`.
2. **For example, to start with LLM batch runner:** `gh repo clone https://github.com/JoinLegion/llm-batch-runner`, then `cd llm-batch-runner`. If you picked another tool, open its page and use its exact clone command.
3. **Open its page here and follow the first steps.** The two sourcing guides are on their own pages and need no Toolkit repo clone.

If a repo shows a 404, post in the community with your GitHub username and the repo name. Don't paste a token.

## What each page gives you

Repo tool pages explain what each tool does, who it is for, what you need first, how to install it and how to get a first win. The two sourcing guides give you free and paid data routes, example queries, limits and a checklist before you build a list.

## Before you install anything

* **Docker:** most tools run in Docker. Install Docker Desktop (Mac or Windows) or Docker Engine (Linux).
* **Windows:** use WSL2 with Ubuntu for the Docker tools, and keep the code in your Linux home folder, not under `/mnt/c`.
* **Keys:** follow each tool's storage instructions. Depending on the tool, credentials can be in your own Infisical, `.env`, `config/keys.env`, FastReply's database or your Claude Code `.mcp.json`. Keep those locations private and never paste a key into a chat, post or screenshot.
* **Licence:** read the license or terms file in each repo.

## Honest notes

* These are early versions. Expect rough edges and updates.
* Each page says what was and wasn't tested on Mac and Windows. If you're first on a platform, post what happened so the next member has it easier.

## Related

* How the course works (see Start Here > Start Here)
* Code mode MCP (see Legion Toolkit > Legion Toolkit - Code Mode MCP)
* FastReply (see Legion Toolkit > Legion Toolkit - FastReply)

Stuck? Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Legion Toolkit - Secrets CLI

Lesson id 052ed19ba7. Source: https://www.skool.com/legion/classroom/80defe3a?md=30e0c40bdd934b3eb7d82115b71e6272

Outcome: When you're done: lg will use your own Infisical to check whether an API key exists and run your app with its keys loaded for that command. You will not need to copy a .env between computers.

When you're done: `lg` will use your own Infisical to check whether an API key exists and run your app with its keys loaded for that command. You will not need to copy a `.env` between computers.

**Do this now:** clone the repo, install `lg` with your Infisical address, then run `lg status`. Access opens when your members GitHub invite arrives.

**What it does:** `lg` finds the Infisical project that matches your git repo and picks dev, staging or prod from your branch. `lg run` loads keys into one child command without writing a file; `lg pull` writes a `.env` when a tool needs one.

**Who it's for:** you use API keys in your own scripts, agent workflows or Toolkit tools, and want those keys in your own Infisical instead of passing `.env` files around.

**Repo:** <https://github.com/JoinLegion/secrets-cli>

## What you need first

* **Your own Infisical**, either Infisical Cloud or your own server, and its address. If you want to self-host, follow `INSTALL.md` in this repo first; that path needs Docker and downloads about 3.4 GB of images.
* **A machine identity in your Infisical.** Create it under Organization Settings > Access Control > Identities, add Universal Auth, and create a client secret. Keep the client ID and secret in your terminal, never in chat.
* **Python 3.9 or newer, git and `gh`**, signed into the GitHub account that received your members invite. Windows with Ubuntu on WSL is tested; PowerShell also has an installer.
* **About 5 minutes** with Infisical Cloud, or about 15 minutes if you start your own Infisical with Docker. `lg` itself is free.

## Install it

Clone the member repo after your GitHub invite arrives:

Copy

```
gh repo clone JoinLegion/secrets-cli
cd secrets-cli
```

Put your own Infisical address after `LG_INFISICAL_URL=` and run the README's installer command from this folder:

Copy

```
LG_INFISICAL_URL=https://your-infisical-address bash install/install.sh
```

You should see:

Copy

```
  secret-leak guard hooks: registered
✓ lg + lg-secrets skill installed. Restart your terminal / Claude Code, then: lg status
```

A line `! skipped Python keyring` is fine; keyring is only needed for `lg setup-credentials`. Close and reopen your terminal, then run `lg status` and check that `Instance:` shows your own Infisical address.

On Windows PowerShell, run the README's Windows installer from the same folder:

Copy

```
$env:LG_INFISICAL_URL='https://your-infisical-address'
powershell -ExecutionPolicy Bypass -File .\install\install-lg.ps1
```

**Keep credentials on your own machine.** Run the commands that take a client secret or API key on your own machine, never a shared server. In Bash or zsh with ignore-space history enabled, start the command with a space so it stays out of history; otherwise delete that history line afterward. In PowerShell, use `Clear-History` afterward and remove the line from PSReadLine's saved history too; `Clear-History` clears only session history. Paste client secrets and API keys only into your own terminal, never into chat.

After creating your machine identity in your own Infisical, sign in from your terminal:

Copy

```
lg login --machine <client-id> <client-secret>
```

You should see `✓ Machine identity saved. lg pull/run/get work immediately.` Never paste the client secret into Claude Code or a community post.

## First win in under 15 minutes

In one of your own app's git repos with an `origin` remote, run the README's example on a `feature/x` branch, which selects dev. Replace `sk-...` with your own key value in your terminal only:

Copy

```
lg new
lg add --env dev OPENAI_API_KEY=sk-...
lg has OPENAI_API_KEY
```

For the README's `my-app` repo on `feature/x`, you should see:

Copy

```
✓ Created project my-app
✓ Added 1 secrets to my-app (dev)
✓ OPENAI_API_KEY present in dev (my-app) [env from branch 'feature/x']
```

Your project and branch names will differ. `lg has` shows the key name and environment, never its value. If your app has an npm dev script, run it with its keys loaded for that command:

Copy

```
lg run -- npm run dev
```

It prints the environment it chose, then your app's output. The full self-hosting guide and other first-use steps are in `INSTALL.md` in your clone.

## Safe defaults

* Your keys stay in your own Infisical. `lg run` writes no `.env`; `lg pull` replaces the current `.env`, so check what is already there first and keep `.env` in `.gitignore`.
* `lg has KEY` and `lg keys [env]` show names, never values. Use them to check a key without printing it.
* `main`, `master` and `production` select prod; `staging` and `stage` select staging; other branches select dev. Run `lg status` before adding or pulling keys, or use `--env <name>` to override the choice.
* The installer adds an `lg-secrets` Claude Code skill and two secret-leak guard hooks. They do nothing unless you use Claude Code. Paste credentials into your terminal yourself, never into an agent chat, post or screenshot.
* The saved machine identity and cached token are readable only by your user account. `lg logout` deletes them. Read `TERMS.md` in the repo before using or modifying the tool.

## Everyday commands

Run these in your own app's git repo, unless you are updating `lg` itself.

Command, then What it does

* **`lg status`**: Shows the server, sign-in, repo, branch and environment.
* **`lg new [name]`**: Makes an Infisical project named after this repo.
* **`lg add K=V ...`**: Adds or updates secrets in this repo's project.
* **`lg has KEY`**: Says whether KEY exists, and which environment has it if not (names only).
* **`lg keys [env]`**: Lists secret names, never values.
* **`lg run -- <cmd>`**: Runs a command with the secrets loaded. No `.env` written.
* **`lg pull [env]`**: Writes the secrets to `.env` (replaces the file).
* **`lg push .env` / `lg diff`**: Uploads a local `.env` / compares it with Infisical.
* **`lg init`**: Writes `.infisical.json`, pinning this repo to its project.
* **`lg get <alias>`**: Pulls named secrets from any project, using your own `registry.json`.
* **`lg open`, `lg logout`, `lg update`, `lg help`**: Opens the project in the browser, deletes the saved identity and cache, shows how to update, lists everything.

To update the CLI, run `git pull` inside your `secrets-cli` clone, then run `bash install/install.sh` there. The installer keeps your saved server and identity.

## Common mistakes

Symptom, then Fix

* **`No Infisical server configured`**: Run the installer again with `LG_INFISICAL_URL=...` in front, or set that variable.
* **`No Infisical machine identity configured`**: Run `lg login --machine <client-id> <client-secret>`.
* **`Invalid credentials` from `lg login`**: Wrong client ID or secret, or `LG_INFISICAL_URL` points at the wrong server. Check `lg status` shows your address next to `Instance:`.
* **`No matching Infisical project` or `No Infisical project for 'my-app'`**: Run `lg new`, add your identity to the project in Infisical, or set `LG_PROJECT=<project name>`.
* **`Not a git repo or no 'origin' remote`**: Run it inside your repo, or set `LG_PROJECT=<project name>`.
* **`lg: command not found`**: Close and reopen your terminal. Still missing? The installer puts `lg` in `~/.local/bin` and only edits a `~/.bashrc` or `~/.zshrc` that already exists. Add `export PATH="$HOME/.local/bin:$PATH"` to yours.
* **`Permission denied` on the installer**: Run it with `bash install/install.sh` as shown, not `./install/install.sh`.

## What it costs

`lg` is free. Infisical Cloud is free up to five identities, counting people and machine identities together. The README gives these monthly examples:

* **Just you: 1 person, 1 machine identity**: What bills you: Infisical Cloud Free; Estimated monthly cost: $0
* **Small team: 3 people, 2 machine identities**: What bills you: Infisical Cloud Free (5 identities is the cap); Estimated monthly cost: $0
* **Team of 5 people, 3 machine identities**: What bills you: Infisical Cloud Pro; Estimated monthly cost: About $184

The math: the free tier allows five identities, unlimited projects and three environments. Pro is $23 per identity a month, or $20 if paid yearly: 8 x $23 = $184 a month for the last row. [Infisical pricing](https://infisical.com/pricing) lists the current plans.

Your own Infisical on your computer is free. The README's local test used about 0.85 GB of RAM at idle and about 3.4 GB of disk for images. On a rented server, budget for compute and storage separately; the README estimates about $9 a month for idle RAM at [Railway's rates](https://docs.railway.com/reference/pricing/plans), with more for other usage.

## Before you use it

* ☐ Accept the members GitHub invite, clone `JoinLegion/secrets-cli`, and read its `README.md`, `INSTALL.md` and `TERMS.md`.
* ☐ Create a machine identity in your own Infisical and enter its client secret in your terminal, not in chat.
* ☐ Run `lg status` to check your own server, project, branch and environment before `lg add` or `lg pull`.
* ☐ Put `.env` in your app repo's `.gitignore` before you use `lg pull`, because it replaces the file with key values.

## Honest notes

* This tool manages your own secrets in your own Infisical. No keys or project values come with the Toolkit repo.
* Windows WSL with Ubuntu is tested; PowerShell has an installer. The self-hosted Infisical setup is in `INSTALL.md` and takes longer than the Cloud quickstart.
* The repo's `TERMS.md` allows Legion members to use and modify it for their own business, but not resell or redistribute it. It comes as is, with no warranty.

## Paste this to your agent

Copy

```
Read README.md and INSTALL.md in my secrets-cli clone. Help me install lg for my own Infisical, then check lg status and lg has for the keys my app needs. Let me enter machine credentials and key values in my terminal myself. Never ask me to paste a secret or .env into chat. Use lg run for one command when possible; tell me before lg pull replaces an existing .env.
```

## Related

* [LLM batch runner](#/l/04dcf58b46) - `lg pull` can write the `.env` this tool reads
* [Bison Autopilot](#/l/2c52f224fd) - `lg pull` can write the `.env` this tool reads
* [Start Here](#/l/5168fa9c19) - get access to every repo on the Toolkit list
* [Infra Kit](#/l/d37a5b1396) - plan sending infrastructure before adding its account keys

Stuck? Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on without any key value, so the answer helps everyone.

### Legion Toolkit - Code Mode MCP

Lesson id ac53e4baa5. Source: https://www.skool.com/legion/classroom/80defe3a?md=e71d6b1d743342208285d006b8816173

Outcome: When you're done: your MCP servers are pressed into one server with three tools, and you've seen the real token saving for your own setup.

When you're done: your MCP servers are pressed into one server with three tools, and you've seen the real token saving for your own setup.

**Do this now:** run the install block below, then the smoke test. About 2 minutes.

**What it does:** takes the MCP servers you already use and presses them into one code-mode server with three tools, so your agent stops carrying every tool's schema in its context. It prints the real token saving for your setup.

**Who it's for:** you run MCP servers in Claude Code, Claude Desktop or Cursor and want them to use less context. Nothing runs in the background and there is no approval step.

**Repo:** <https://github.com/JoinLegion/code-mode-mcp>

## Show me

![Code mode MCP: many MCP servers go in, one-tool presses them, and your agent sees one server with three tools](img/b645f54c/a51b163052f64f1faae0056ec0e9554c.webp)

Code mode MCP: many MCP servers go in, one-tool presses them, and your agent sees one server with three tools

Light version: IMG-T02-light.png. The steps below are the full lesson; the image is the quick version.

## What you need first

* Access to the repo above. Access opens when your members GitHub invite arrives.
* **Node.js 20 or newer** (22 is safer). Check with `node --version`.
* **pctx 0.7.0 or newer.** That's the engine the pressed server runs on. The install block installs it.
* **git** and the GitHub command line tool, `gh`, to clone the repo.
* No Docker. No accounts. Your MCP servers keep using their own keys.
* Time: about 2 minutes (the README measured 35 s to install pctx and 41 s for `npm install`).

## Install it

Run every command in a terminal.

**On Windows:** run it where your MCP apps live. Claude Desktop or Cursor on Windows: use **PowerShell**, so it can see their config files. Claude Code inside WSL2: use the **Ubuntu terminal**.

1. **Clone it.**

Copy

```
gh repo clone JoinLegion/code-mode-mcp
cd code-mode-mcp
```

1. **Install the pctx engine.**

Copy

```
npm i -g @portofcontext/pctx
pctx --version
```

You should see `pctx 0.7.7`. Any 0.7.0 or newer works.

1. **Build it and link it.**

Copy

```
npm install
npm run build
npm link
one-tool --help
```

You should see a `Usage:` block with `one-tool convert`, `one-tool wrap` and `one-tool print`.

## First win in under 15 minutes

Press a public test server. It only writes into a new `smoke-test` folder here:

Copy

```
one-tool wrap --mcp "npx -y @modelcontextprotocol/server-filesystem ." -o smoke-test
```

A good result:

Copy

```
introspecting 1 upstream(s)...
  ✔ server-filesystem: 14 tools, ~3278 tokens
  pressed: 14 tools ~3278 tokens → 3 tools ~753 tokens (77% reduction)
```

That is the README's own result: 14 tool schemas shrink to 3. Delete the `smoke-test` folder when you're done. Next, press your own servers.

## Safe defaults

* **Everything runs on your computer.** `one-tool` doesn't send your data anywhere. It only connects to the servers you point it at.
* **Secrets stay out of the files.** `pctx.json` holds `${env:VAR}` references, never the values. `--header` values are never saved.
* **The sandbox is locked down.** The code your agent writes has no file, network or environment access. pctx adds your secrets on the server side.
* **It asks before changing your config.** `convert` asks per config file, and a yes saves your original as `.bak`.

## Press your own servers

1. **Go to your project and run it.** Replace `/path/to/your-project` with the path to the project that holds your MCP config.

Copy

```
cd "/path/to/your-project"
one-tool convert
```

It looks at `.mcp.json` and `.cursor/mcp.json` in the folder you run it from, `~/.cursor/mcp.json`, and Claude Desktop's config (Mac and Windows). It connects to every server, measures the real token cost and writes a `codemode/` folder. README example with two servers:

Copy

```
pressed: 23 tools ~6044 tokens → 3 tools ~753 tokens (88% reduction)
```

In a normal terminal it then asks `Rewrite .mcp.json to use the pressed server? [y/N]` for each config. Say `y` and your original is kept as `.mcp.json.bak`. `--yes` rewrites project configs without asking.

1. **Connect it to Claude Code.** Use the line in `codemode/snippets/claude-code.md`. For example:

Copy

```
claude mcp add codemode -- pctx mcp start --stdio -c "$PWD/codemode/pctx.json" -q
claude mcp list
```

You should see `codemode: pctx mcp start --stdio -c .../pctx.json -q - ✔ Connected`. For Claude Desktop or Cursor, use the other files in `codemode/snippets/`.

1. **Set the variables it names.** Open `codemode/README.md`. It lists every variable your setup needs.
2. **Restart your agent.** Your agent now sees three tools: `list_functions`, `get_function_details` and `execute_typescript`. The agent writes TypeScript, pctx runs it in the sandbox, and only the final result comes back into context.

`one-tool` is only used to press. At run time it is just pctx and the `codemode/` folder.

**Servers it can't find?** Servers you added with `claude mcp add` live in Claude Code's own settings, so `convert` can't see them. Name them yourself:

Copy

```
one-tool wrap --mcp "<their command or URL>"
```

Repeat `--mcp` for each server (a stdio command like `npx -y ...`, or an `https://.../mcp` URL).

## Give your agent an API with no MCP server

If a tool you use publishes an OpenAPI spec, `print` turns it into a code-mode MCP:

**Token safety:** Run these commands on your own machine, never a shared server. Never put the token in a chat. Paste your API token into this hidden Bash or zsh prompt; in PowerShell, use `Read-Host -AsSecureString` instead. The commands here use Bash or zsh.

Copy

```
printf 'API token (input hidden): ' >&2
IFS= read -rs TOKEN
printf '\n' >&2
export TOKEN
```

Copy

```
one-tool print <spec-url-or-file> --header "Authorization:Bearer $TOKEN"
```

The key is never written to disk. README test on the public Petstore spec: `19 tools ~2654 tokens → 3 tools ~753 tokens (72% reduction)`. For YAML specs also pass `--base-url`.

Want writes to wait for your approval? That is the Docker version: [Code Mode MCP Docker](#/l/3db38a608c).

## Everyday commands

* **Check a server before touching anything:** `one-tool wrap --mcp "<your server command>" -o test`
* **Re-press after a change:** run `one-tool convert` (or `wrap`) again. The `codemode/` folder is generated, so edits to it are overwritten.
* **Update:** in your `code-mode-mcp` clone, run `git pull && npm install && npm run build && npm link`, then re-press in your project.
* **Undo:** copy the `.bak` file back (for example `cp .mcp.json.bak .mcp.json`).

Options (`one-tool` has no config file): `-o` output folder (default `./codemode`), `--name` (default `codemode`), `--mcp`, `--header`, `--base-url`, `--yes`. The Cloudflare target (`--target cloudflare`) is experimental and needs a Workers Paid plan to deploy. This lesson skips it.

## Common mistakes

Symptom, then Fix

* **`one-tool: command not found`**: Run `npm link` again from the repo folder, or call `node dist/cli.js`.
* **`npm link` or `npm i -g` fails with `EACCES` (Linux)**: Install Node with nvm, or run `npm config set prefix ~/.npm-global`, add `~/.npm-global/bin` to your PATH, run it again. Do not use `sudo`.
* **`pctx` not found, or older than 0.7.0**: `npm i -g @portofcontext/pctx`, then `pctx --version`.
* **`convert` finds no servers**: Run it from the project that has your `.mcp.json`. On Windows use PowerShell. With Claude Code inside WSL2, use the Ubuntu terminal.
* **`convert` didn't ask to rewrite your config**: It only asks in an interactive terminal. Use a normal terminal, or add `--yes`.
* **`could not derive an absolute base URL from the spec`**: Add `--base-url https://...`.
* **Your client config looks wrong after `convert`**: The original is next to it as `.bak`. Copy it back.

## Before you press

* **Run it in the right folder:** the project that holds your `.mcp.json`.
* **Check the number first:** use `wrap -o test` to see the saving before you rewrite a config.
* **Keep the backup:** don't delete the `.bak` file until the pressed server works.
* **Restart your agent:** a running session won't pick up new tools.
* **Keep keys private:** never paste a key into a chat, a post or a screenshot.

## Honest notes

* The README says the code is MIT licensed (see LICENSE in the repo). For the Legion terms, see TERMS.md in the repo.
* The README says this copy comes as is, with no warranty.
* The Cloudflare target is marked experimental. The README says its last three commands (deploy) were not run.

## Paste this to your agent

Copy

```
Read README.md in this repo first. Then, in my project folder, run one-tool convert and show me the before and after token count. Do not rewrite my config until I say yes. Do not print any key values.
```

## Related

* [Code Mode MCP Docker](#/l/3db38a608c) - the Docker version where every write waits for your approval
* [LLM Batch Runner](#/l/04dcf58b46)
* [Dev Skills](#/l/5e7c2317ae)
* [Start here](#/l/5168fa9c19)

Stuck? Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Legion Toolkit - Free Enrichment API

Lesson id f3bb168b7e. Source: https://www.skool.com/legion/classroom/80defe3a?md=792a02c202004a899a98c06264b5a591

Outcome: When you're done: you'll have a private API on your computer that returns a company's LinkedIn page fields, domain age, email provider, hiring and ad activity from just its domain.

When you're done: you'll have a private API on your computer that returns a company's LinkedIn page fields, domain age, email provider, hiring and ad activity from just its domain.

**What it does:** give it a company domain and it returns free public data about that company (LinkedIn page fields, domain age, email provider, subdomains, GitHub, hiring, SEC filings and Google Ads activity), so you can enrich a list without paying for another API key.

**Who it's for:** you build lead lists and want company data without paying for another API key.

**Repo:** <https://github.com/JoinLegion/free-enrichment-api>

**Do this now:** open a terminal and run `docker compose version`. If it prints a version number, you are ready to install.

## Show me

![Free enrichment API: send a domain to your own local API and get free public company data back](img/47e68bc6/62b42075a69f4a55b014b6c6ecf6b3ef.webp)

Free enrichment API: send a domain to your own local API and get free public company data back

Light version: IMG-T04-light.png. The steps below are the full lesson; the image is the quick version.

## What you need first

* Docker: Docker Desktop on Mac or Windows, or Docker Engine with the compose plugin on Linux. On Windows, use WSL2 with Ubuntu.
* The GitHub command line tool, `gh`, logged in to the GitHub account that has access to the Legion repos.
* No accounts or keys. Optional free GitHub and Cert Spotter tokens raise two rate limits.
* Under 200 MB of disk. About 2 minutes for the first build, about 10 seconds after that.

## Install it

**On Windows:** run every command in your **Ubuntu (WSL) terminal**, not PowerShell. In Docker Desktop, open Settings > Resources > WSL integration and switch on your Ubuntu distro. (Docker Engine inside WSL works too: `curl -fsSL https://get.docker.com | sh`, then `sudo usermod -aG docker $USER`, then close the Ubuntu window and open a new one.) Keep the folder in your Ubuntu home folder (`~`), not under `/mnt/c`. Files there are slow for Docker and can get Windows line endings.

1. **Check Docker answers.** `docker compose version` should print a version number, not an error.
2. **Get the repo.** Access opens when your members GitHub invite arrives.

Copy

```
cd ~
gh repo clone JoinLegion/free-enrichment-api
cd ~/free-enrichment-api
```

1. **Build and start it.** This is the one command:

Copy

```
docker compose up -d --build --wait
```

The first build takes a couple of minutes and builds from the code in the folder, so no registry login is needed. When it's done you see `Container free-enrichment-api-app-1 Healthy` and get your prompt back.

## First win in under 15 minutes

Takes about 3 minutes once it is running.

1. **Check it is up.**

Copy

```
curl http://localhost:8081/health
```

Good: `{"status":"ok","service":"free-enrichment-api","version":"0.1.0"}`.

1. **Enrich a real domain.** A random key was made on first start and stays the same across restarts. Every request except `/health` needs it, or you get `401 Unauthorized`.

> **Key safety:** Run these Bash or zsh commands on your own machine, never a shared server. Never put the key in a chat. The generated key loads without appearing in terminal output.Load the generated key directly into a shell variable:

Copy

```
KEY=$(docker compose exec -T app cat /secrets/API_KEY) && export KEY
```

Copy

```
curl -X POST http://localhost:8081/enrich/linkedin \
  -H "x-api-key: $KEY" -H "content-type: application/json" \
  -d '{"domain":"stripe.com"}'
```

Good: JSON with `"linkedin_url"` and a `"firmographics"` block (name, slogan, website, employee count, follower count and more).

1. **Now the email provider.** This is the one you use before you send.

Copy

```
curl -X POST http://localhost:8081/enrich/dns \
  -H "x-api-key: $KEY" -H "content-type: application/json" \
  -d '{"domain":"stripe.com"}'
```

Good: `"email_provider":"Google Workspace"` with SPF and DMARC.

**Next:** run `/enrich/company` for one domain from your own list. It runs every lookup and merges them. It waits for the slowest source, so it takes a few seconds longer.

## What each endpoint gives you

Enrichment endpoints are `POST` requests with the `x-api-key` header (or `Authorization: Bearer <key>`). Send `{"domain":"example.com"}` for a single domain, or `{"domains":["example.com"]}` to `/enrich/batch`. `/health` is always open.

Endpoint, then What you get

* **`/enrich/company`**: Every lookup below at once, merged
* **`/enrich/linkedin`**: LinkedIn company page: name, description, employees, industry, HQ, founded, specialties. Also takes `{"linkedin_url":"..."}`
* **`/enrich/batch`**: LinkedIn only, up to 100 domains in `{"domains":[...]}`, one at a time with a built-in delay
* **`/discover/similar`**: The seed company plus the similar companies LinkedIn shows for it, all enriched
* **`/enrich/rdap`**: Registration date, domain age, registrar, nameservers
* **`/enrich/dns`**: Email provider from MX, SPF, DMARC
* **`/enrich/certs`**: Subdomains and certificate issuers
* **`/enrich/favicon`**: Whether the site has a real icon
* **`/enrich/github`**: GitHub org, repos, followers
* **`/enrich/wayback`**: First Internet Archive crawl
* **`/enrich/schema`**: What the homepage says about the company, plus social links
* **`/enrich/sitemap`**: robots.txt, sitemap page count, pricing, login, signup, docs and careers signals
* **`/enrich/hiring`**: Job board and open roles (Greenhouse, Lever, Ashby, SmartRecruiters, Recruitee)
* **`/enrich/sec`**: US public company check, ticker, latest filing, revenue, net income
* **`/enrich/ads`**: Google Ads Transparency: running ads, creatives, advertisers, dates

Notes: `/enrich/sec` only finds US public companies. `/enrich/hiring` only reports a match when there are open roles. `/enrich/ads` uses an undocumented Google endpoint, so it can break without warning. Results are cached in memory for 1 to 24 hours per source.

## Plays to try

Growing companies first: hiring and ads are growth signals. Run these two before anything else on a list.

* **Find companies that are hiring:** `POST /enrich/hiring` with `{"domain":"ramp.com"}` returns `"hiring":true,"ats":"Ashby","job_count":169` and sample job titles. A timely opener for outbound.
* **Find who is spending on Google Ads:** `POST /enrich/ads` with `{"domain":"hubspot.com"}` returns `"running_ads":true` and the first and last date seen.
* **Check email provider before you send:** `POST /enrich/dns` returns the provider, SPF and DMARC. Use it to split a list into Google and Microsoft sends.
* **Lookalike accounts:** `POST /discover/similar` with `{"domain":"stripe.com"}` enriches the seed plus the similar companies LinkedIn shows (10 for stripe.com, in about 30 seconds).

## Safe defaults

* It runs on your computer and listens only on localhost. Nobody else can reach it.
* Every request needs your key except `/health`. Keep the key and any dotenv file you make private. Never paste a key into a chat, a post or a screenshot.
* Lookups go out to public sources (LinkedIn, RDAP, DNS, certificate logs, GitHub, the Internet Archive, job boards, SEC, Google Ads Transparency). Nothing else leaves your machine.
* It reads public pages. Check each source's terms before you run it at volume (LinkedIn especially), and keep the built-in delays (2.5 seconds between LinkedIn calls).

## Settings (optional)

Copy `.env.example` to `.env`, edit it (no quotes around values), then run `docker compose up -d --build --wait` again.

* **`APP_PORT`**: Default: `8081`; What it does: Port on your computer. 8081 so it does not clash with llm-batch-runner on 8080.
* **`GITHUB_TOKEN`**: Default: empty; What it does: Free GitHub token, raises the `/enrich/github` rate limit
* **`CERTSPOTTER_TOKEN`**: Default: empty; What it does: Free Cert Spotter token, raises the `/enrich/certs` rate limit
* **`SEC_USER_AGENT`**: Default: empty; What it does: Your name and email for SEC, for example `My Company you@yourdomain.com`. Set it so SEC does not throttle you.
* **`APP_IMAGE`**: Default: `free-enrichment-api:local`; What it does: Leave it unset.

## Use it with your agent

The repo ships a `CLAUDE.md` that points to `AGENTS.md`, which lists what each endpoint does. Open the folder in Claude Code and use the prompt at the end of this page.

## Connect it to other tools

Tools on the same computer can call `http://localhost:8081` with the `x-api-key` header. Clay and n8n cloud can't reach it, because it only listens on your computer. Run those tools on the same computer, or host it yourself and keep the key on.

If you also run [Scraper Pack](#/l/38a9fc6697), it already bundles this same service on port 8081. You do not need both.

## Everyday commands

Run these from `~/free-enrichment-api`.

* **Stop:** `docker compose stop`
* **Start again:** `docker compose up -d --build --wait`
* **See logs:** `docker compose logs app`
* **Reload your key:** repeat the nonprinting key load in step 2.
* **Update:** in your `free-enrichment-api` clone, run `git pull`, then `docker compose up -d --build --wait`. Keep your `.env` in the clone; your key stays the same.
* **Uninstall (deletes your key too):** `docker compose down -v --rmi all`, then delete the folder.

It starts again by itself when Docker starts, until you stop it.

## Common mistakes

Symptom, then Fix

* **`Cannot connect to the Docker daemon`**: Docker is not running. Open Docker Desktop, or on Linux run `sudo systemctl start docker`. In WSL with Docker Engine: `sudo service docker start`.
* **`port is already allocated`**: Something else uses 8081 (scraper-pack already includes this service). Run `echo APP_PORT=8090 >> .env`, rerun `docker compose up -d --build --wait`, and use `http://localhost:8090`.
* **`401 Unauthorized`**: The key is missing or wrong. Repeat the nonprinting key load in step 2.
* **`permission denied` running docker (Linux or WSL)**: Run `sudo usermod -aG docker $USER`, then open a new terminal.
* **LinkedIn comes back with an error**: LinkedIn sometimes blocks repeated requests from one internet address. Wait a few minutes and try again.
* **`/enrich/ads` breaks**: It uses an undocumented Google endpoint and can stop working without warning.
* **Anything else**: `docker compose logs app`

## Before you run it on a list

* **Start small:** try 5 domains first and read the answers.
* **Growth first:** run `/enrich/hiring` and `/enrich/ads` and keep the companies that show activity.
* **Keep the delays:** do not speed up LinkedIn calls.
* **Guard the key:** keep it out of posts, chats and screenshots.

## Related

* [Scraper Pack](#/l/38a9fc6697) - bundles this same service with lead scrapers; see the guide for tools and commands
* [MX Gateway Detector](#/l/2e79630a50) - find the security gateway in front of the email provider this API reports
* [LLM Batch Runner](#/l/04dcf58b46) - run an AI prompt over the enriched rows
* [Start here](#/l/5168fa9c19)

Stuck? Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

## Honest notes

* This is version 0.1.0 (the `/health` answer says so). It comes as is, with no warranty. Public sources change, and a lookup can stop working when they do.
* `/enrich/ads` can stop working without warning.
* LinkedIn can block your internet address for a few minutes if you send a lot of requests.
* Licence: see TERMS.md in the repo.

## Agent prompt

Paste this into Claude Code, opened in the `free-enrichment-api` folder:

Copy

```
Set this up for me. Read README.md and INSTALL.md first. Start it with docker compose up -d --build --wait, check /health, then enrich stripe.com with /enrich/linkedin and /enrich/dns using the key from the app container. Never print the key or the contents of any dotenv file. Then ask me which list of domains I want to run /enrich/hiring and /enrich/ads on, and start with 5 domains.
```

### Legion Toolkit - LLM Batch Runner

Lesson id 04dcf58b46. Source: https://www.skool.com/legion/classroom/80defe3a?md=2b908fff308247dc8300bb1bf7892387

Outcome: When you're done: you'll have run a prompt on a 3-row CSV, exported the results, and you'll know how to price a big list before you spend.

When you're done: you'll have run a prompt on a 3-row CSV, exported the results, and you'll know how to price a big list before you spend.

**Do this now:** start Docker, then run the install block below.

**What it does:** runs one AI prompt over every row of a lead list (score it, segment it, write a line per lead) with your own OpenAI or Anthropic key, and picks up where it stopped after a crash without paying for the same rows twice.

**Who it's for:** you want to run AI over a lead list or any CSV without babysitting a script.

**Repo:** <https://github.com/JoinLegion/llm-batch-runner>

## Show me

![LLM Batch Runner: a CSV and a prompt go in, it runs every row with your own AI key, and a crashed run resumes without paying twice](img/b4b7eab9/a5ed4942961f4de5bbbb7d52d9213b74.webp)

LLM Batch Runner: a CSV and a prompt go in, it runs every row with your own AI key, and a crashed run resumes without paying twice

Light version: IMG-T03-light.png. The steps below are the full lesson; the image is the quick version.

## What you need first

* Access to the repo above. Access opens when your members GitHub invite arrives.
* **Docker.** Docker Desktop on Mac or Windows, or Docker Engine with the compose plugin on Linux. About 450 MB of disk.
* An **OpenAI API key** (most prompts) or an **Anthropic API key** (two prompts). The website finder prompt also needs `BRAVE_SEARCH_API_KEY` and `SPIDER_API_KEY`. You pay your AI provider directly for the rows you run. The tool is free.
* Time: about 5 minutes. The first start takes 1 to 5 minutes.

## Install it

**On Windows:** everything runs inside Ubuntu on WSL2, not PowerShell.

1. Docker Desktop: install it from <https://docs.docker.com/desktop/setup/install/windows-install/> and start it. Then Settings > Resources > WSL integration, turn on your Ubuntu distro, **Apply & restart**. Or install Docker Engine inside Ubuntu (https://docs.docker.com/engine/install/ubuntu/), then `sudo usermod -aG docker $USER` and open a new Ubuntu window.
2. Check it in Ubuntu: `docker compose version` should say v2.24 or newer.
3. Keep the repo folder in your Linux home folder (`~`), **not** under `/mnt/c`. Files there are slow from Docker and can get Windows line endings that break the scripts.

Steps (Mac, Linux, or the Ubuntu terminal on Windows):

Copy

```
cd ~
gh repo clone JoinLegion/llm-batch-runner
cd llm-batch-runner
cp .env.example .env
nano .env
```

Fill in the line for your provider, for example `OPENAI_API_KEY=` followed by your key. No quotes, no spaces. Save with Ctrl+O, Enter, then Ctrl+X. Your key stays in `.env` on your computer and never goes into the image or the repository.

Copy

```
./install.sh
```

It builds the app from the code in the folder (a few minutes the first time) and ends with:

Copy

```
llm-batch-runner is running at http://127.0.0.1:8080
```

The installer also suggests a command to show the token. Use the nonprinting load below instead.

Port 8080 taken (Bison Autopilot also uses it)? Add `LG_RUNTIME_PORT=8090` to `.env`, run `./install.sh` again and use port 8090 in every address below.

## First win in under 15 minutes

1. **Health check.**

Copy

```
curl http://127.0.0.1:8080/health
```

A good answer looks like `{"ok":true,"version":"0.1.0","commit":"","library_path":"/opt/library","library_files":13}`. A `library_files` above 0 means the prompts are in place.

1. **Price the 3-row example first.** A dry run makes no AI call and costs nothing:

Copy

```
docker compose cp examples/three-rows.csv app:/data/three-rows.csv
docker compose exec app lg-runtime run --prompt freeform --input /data/three-rows.csv --run-dir /data/runs/example --dry-run
```

You should see `Dry run: 3 rows (0 cached, 3 billable), estimated cost: high $0.0050 / p50 $0.0014 (using gpt-4.1-mini)`.

1. **Run it for real** (needs your OpenAI key) and save the results:

Copy

```
docker compose exec app lg-runtime run --prompt freeform --input /data/three-rows.csv --run-dir /data/runs/example
docker compose exec app lg-runtime status /data/runs/example
docker compose exec -T app lg-runtime export /data/runs/example --format csv > example-results.csv
```

A good result: a status line like `done=3 | cost=$0.0001 | cache_hit=0% | state=completed`, and `example-results.csv` starting with the columns `row_id,input_tokens,output_tokens,cost_usd,text`. Open the folder with `open .` on a Mac or `explorer.exe .` on Windows, then open the CSV in Excel.

## Safe defaults

* **Your key stays in `.env`.** It never goes into the image. It only goes to your AI provider with each call.
* **Local only.** It listens on `127.0.0.1`. Every call except `/health` needs your API token.
* **Every run has a budget and an estimate.** Runs estimated above $10 stop and ask you to rerun with `--approve-cost <amount>`. Every HTTP run needs `budget_usd`.
* **Crashes don't double-charge.** `resume` skips rows that already ran, and the same rows with the same prompt come from the cache.
* **Your rows leave your computer.** They are sent to OpenAI or Anthropic (and Brave and Spider for web prompts). Don't send data you aren't allowed to share with them.

## Run your own CSV

Save your sheet as CSV with the column names the prompt needs (table below). Use a new `--run-dir` name for each run.

Copy

```
docker compose cp leads.csv app:/data/leads.csv
docker compose exec app lg-runtime run --prompt icp-classification --input /data/leads.csv --run-dir /data/runs/icp-1 --dry-run
docker compose exec app lg-runtime run --prompt icp-classification --input /data/leads.csv --run-dir /data/runs/icp-1
docker compose exec app lg-runtime status /data/runs/icp-1
docker compose exec -T app lg-runtime export /data/runs/icp-1 --format csv > icp-1-results.csv
```

Stopped halfway (computer slept, Docker restarted)? Pick it back up:

Copy

```
docker compose exec app lg-runtime resume /data/runs/icp-1
```

The prompts that ship in `library/`:

* **`freeform`**: Columns it needs: `user`; You get: `text`
* **`icp-classification`**: Columns it needs: `name, domain, employees, description, clay_icp_score` (the last can be empty); You get: `industry, company_size, decision_makers, pain_points, icp_fit, reasoning`
* **`segment-classifier`**: Columns it needs: `row_key, title, seniority, email, company_domain, segments`; You get: `segment_slug, confidence, all_scores, reasoning`
* **`buying-signal-classifier`**: Columns it needs: `row_id, linkedin_url, company_domain, title`; You get: `signal_tag, signal_strength, signal_reasoning` (marked provisional in its file)
* **`find-local-business-website`**: Columns it needs: `company_name, city, state, zip` (needs the Brave and Spider keys in `.env`); You get: `website, phone, owner_name, owner_title, bbb_url, address_match, confidence, source`
* **`personalization-generator`, `skill-invoker`, `rendered-semantic-qa`**: Columns it needs: many JSON columns, see each file in `library/`; You get: copy lines and copy checks for advanced pipelines

Other files in `library/` are reference prompts this version can't run yet.

Plays from the README:

* **Score a list for fit:** `--prompt icp-classification`. It is tuned for scoring fit for outbound lead gen. To use your own rules, edit `library/icp-classification.md` (keep the same output keys) and run `./install.sh`.
* **One custom line per lead:** build a `user` column in your sheet with a formula, for example `="Write a one-line cold email opener for "&A2&", a "&B2&" in "&C2&". Under 20 words."`, then run `--prompt freeform`. Each answer lands in the `text` column.
* **Split a list into campaign segments:** `segments` lists your segment slugs with a short description of each. Run `--prompt segment-classifier`.
* **Price a big list before you spend:** add `--dry-run` to any run.

Other run flags: `--budget 5`, `--concurrency 5`, `--no-cache` (for fresh answers).

## Use it from an agent

The same engine answers HTTP at <http://127.0.0.1:8080.> Every call except `/health` needs the token:

**Token safety:** Run these Bash or zsh commands on your own machine, never a shared server. Never put the token in a chat. The generated token loads without appearing in terminal output.

Load the generated token directly into a shell variable:

Copy

```
TOKEN=$(docker compose exec -T app cat /data/api-token) && export TOKEN
```

Copy

```
curl -X POST -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"prompt":"freeform","budget_usd":0.10,"rows":[{"user":"Say hello"}]}' \
  http://127.0.0.1:8080/runs
```

You should see `{"run_id":"...","status":"queued"}`. Then `GET /runs/<run_id>` shows `"status":"done"` and `GET /runs/<run_id>/results` returns one `output` per row. `POST /runs/estimate` prices rows for free. All endpoints are in `docs/server.md` in the repo.

## Everyday commands

* **Stop / start:** `docker compose stop` / `docker compose start` (runs and results are kept). It starts by itself when Docker starts, unless you stopped it.
* **Logs:** `docker compose logs app`
* **Apply `.env` changes:** `docker compose up -d`
* **Update:** in your `llm-batch-runner` clone, run `git pull`, then `./install.sh`. Keep your `.env` in the clone. Your runs, results, cache and token stay in its Docker volume.
* **Back up / restore, uninstall:** the exact commands are in INSTALL.md in the repo. `docker compose down -v` deletes your runs, results and token.
* **Settings** in `.env`: `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `LG_RUNTIME_PORT`, `LG_RUNTIME_OPENAI_USAGE_TIER`, `LG_RUNTIME_MAX_CONCURRENCY`, `LG_RUNTIME_APPROVAL_THRESHOLD_USD`, `LG_RUNTIME_MAX_RUNS`. Set `LG_RUNTIME_MAX_CONCURRENCY=5` or lower on a new account.

## Common mistakes

Symptom, then Fix

* **`Cannot connect to the Docker daemon`**: Open Docker Desktop and wait until it says running, or on Linux `sudo systemctl start docker`.
* **`permission denied while trying to connect to the Docker daemon socket`**: `sudo usermod -aG docker $USER`, then open a new terminal.
* **`port is already allocated`**: Add `LG_RUNTIME_PORT=8090` to `.env`, run `./install.sh`, use port 8090.
* **`./install.sh: Permission denied` or `bad interpreter`**: Run `sh install.sh`, or copy the folder into your Ubuntu home folder (not `/mnt/c`).
* **`OpenAIError: The api_key client option must be set`**: Put the key in `.env`, run `docker compose up -d`, then `lg-runtime resume` the run.
* **Rows fail with `auth:`**: The key is wrong or has no credit. Fix `.env`, `docker compose up -d`, then resume.
* **Many `rate_limit:` retries**: Check `LG_RUNTIME_OPENAI_USAGE_TIER` isn't set higher than your real tier (new accounts are `build`), or set `LG_RUNTIME_MAX_CONCURRENCY=5`, run `docker compose up -d`, then resume.
* **`'loc': ('user',), 'msg': 'Field required'`**: Your CSV is missing a column the prompt needs (here `user`). Check the prompt table above.
* **`estimated cost exceeds the $10.00 approval threshold`**: Working as intended. Rerun with the `--approve-cost` amount it prints.
* **`library_files` is 0 or `no runnable prompt`**: Use a prompt name from the table, or get a fresh copy and run `./install.sh`.

## Before you run a big list

* **Dry-run first:** add `--dry-run` and read the estimate.
* **Test on 3 rows:** run a few rows of your own CSV before the whole list.
* **Match the columns:** the column names must match the prompt table.
* **New folder per run:** use a new `--run-dir` every time.
* **Keep keys private:** never paste `.env` or your API token into a chat, a post or a screenshot.

## Honest notes

* The README lists the version as 0.1.0 and says it comes as is, with no warranty.
* The README says its 3-row result was run against a stand-in for OpenAI, since the authors had no paid key. With your key, `text` holds the real answers.
* You pay your AI provider for every row.
* For the Legion terms, see TERMS.md in the repo.

## Paste this to your agent

Copy

```
Read README.md and INSTALL.md in this repo first. I put my key in .env myself. Run ./install.sh, check /health, then dry-run the 3-row example with the freeform prompt and show me the estimate. Do not run it for real or print any key until I say go.
```

## Related

* [Scraper Pack](#/l/38a9fc6697) - scrape a lead list to CSV, then run a prompt over it here
* [Dev Skills](#/l/5e7c2317ae) - use `evals` to compare two versions of a prompt on fixed rows
* [Code Mode MCP](#/l/ac53e4baa5)
* [Start here](#/l/5168fa9c19)

Stuck? Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Legion Toolkit - MX Gateway Detector

Lesson id 2e79630a50. Source: https://www.skool.com/legion/classroom/80defe3a?md=f17658aab25d4a81823479e0ecec16cb

Outcome: When you're done: you'll have a private API that checks any domain, or a list of up to 10,000, and tells you who runs the mailbox and whether a security gateway sits in front of it.

When you're done: you'll have a private API that checks any domain, or a list of up to 10,000, and tells you who runs the mailbox and whether a security gateway sits in front of it.

**What it does:** tells you, before you send, who runs a domain's mailbox (Google, Microsoft, Zoho and others) and whether a security gateway like Proofpoint, Mimecast or Barracuda sits in front of it, so you stop burning inboxes on domains that will eat your emails.

**Who it's for:** you send cold email and want to know what's guarding an inbox before you send to it.

**Repo:** <https://github.com/JoinLegion/mx-gateway-detector>

**Do this now:** open a terminal and run `docker compose version`. If it prints a version number, you are ready to install.

**What to do with the answer:** remove gateway-hosted leads from your list. Don't hold them for a later campaign.

## Show me

![MX gateway detector: one domain in, who runs the mailbox, what gateway sits in front, and whether it is safe to cold email](img/9ea969ba/300b0e9065654f788227dc3e70bee835.webp)

MX gateway detector: one domain in, who runs the mailbox, what gateway sits in front, and whether it is safe to cold email

Light version: IMG-T05-light.png. The steps below are the full lesson; the image is the quick version.

## What you need first

* Docker, started and running: Docker Desktop on Mac or Windows, or Docker Engine with the compose plugin on Linux. On Windows, use WSL2 with Ubuntu.
* The GitHub command line tool, `gh`, logged in to the GitHub account that has access to the Legion repos.
* No accounts or keys. An API key is made for you on first start and stays on your machine.
* About 300 MB of disk. The first start builds the app, 1 to 3 minutes (the README measured a 30 second build and an 8 second start; the first build also downloads Docker's Python base image). After that it starts in seconds.

## Install it

**On Windows:** everything runs inside Ubuntu on WSL2, not in PowerShell. Open the "Ubuntu" app from the Start menu to get a terminal. Pick one way to get Docker:

* **Docker Desktop (easiest).** Install it from <https://docs.docker.com/desktop/setup/install/windows-install/> and start it. Open Settings, then Resources, then WSL integration, and switch on your Ubuntu distro. Click "Apply and restart".
* **Docker Engine inside WSL (no Docker Desktop).** In Ubuntu run:

Copy

```
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
```

Close the Ubuntu window and open it again. If Docker is not running, start it with `sudo service docker start`.

Keep the folder in your Linux home folder (`~`), not a Windows folder like `/mnt/c/...`. Windows folders are slow from WSL and can break line endings.

1. **Check Docker answers.** `docker compose version` should print a version number.
2. **Get the repo.** Access opens when your members GitHub invite arrives.

Copy

```
cd ~
gh repo clone JoinLegion/mx-gateway-detector
cd ~/mx-gateway-detector
```

1. **Build and start it.** Same on Mac, Linux and Windows (in Ubuntu):

Copy

```
docker compose up -d --build --wait
```

When it finishes you are back at the prompt and the last line says `Healthy`.

## First win in under 15 minutes

Takes about 5 minutes once it is running.

1. **Check it is up.**

Copy

```
curl http://localhost:8000/health
```

Good: `{"status":"healthy","cache_size":0,"cache_hit_rate":0.0,"max_batch_size":10000,"max_concurrent_dns":3000}`. On Windows your browser can open the same address.

1. **Check a real domain.** Lookups need the key made on first start.

> **Key safety:** Run these Bash or zsh commands on your own machine, never a shared server. Never put the key in a chat. The generated key loads without appearing in terminal output.Load the generated key directly into a shell variable:

Copy

```
KEY=$(docker compose exec -T app cat /run/app-secrets/API_KEY) && export KEY
```

Copy

```
curl -X POST http://localhost:8000/check \
  -H "Content-Type: application/json" -H "X-API-Key: $KEY" \
  -d '{"domain": "microsoft.com"}'
```

Good: `"email_provider":"Microsoft 365"` and `"security_gateway":{"name":"Microsoft Defender","severity":"medium",...}` with `"safe_to_cold_email":false`.

1. **Check the two domains that show the difference.**

Copy

```
curl -X POST http://localhost:8000/batch \
  -H "Content-Type: application/json" -H "X-API-Key: $KEY" \
  -d '{"domains": ["gitlab.com", "pfizer.com"]}'
```

Good: `{"total":2,"successful":2,...}`. In the README's run, gitlab.com was `Google Workspace` with severity `low` and `safe_to_cold_email` true. pfizer.com was Proofpoint with severity `critical` and false.

**Next:** run the clean-a-list play below on your own domains.

## How to read the answer

* `severity` is `critical` (Proofpoint, Mimecast, FireEye, Abnormal Security), `high` (Barracuda, Cisco IronPort, Sophos, Trend Micro and others), `medium` (Microsoft Defender, SpamTitan, Hornetsecurity, Zix, Mailgun) or `low` (Google Workspace, Zoho built-in filters).
* `safe_to_cold_email` is `true` only when there is no gateway or a `low` one. Microsoft 365 domains usually come back `false`, because Microsoft Defender counts as `medium`. Treat it as "be careful", not "don't send".
* A Google-hosted domain shows `Google Workspace` as its gateway with severity `low`. That is Google's own spam filter, not a separate product.
* `error` is filled in when the lookup failed: `Invalid domain`, `Domain does not exist`, `No MX records found` or `DNS timeout`.

Results are cached in memory for an hour and forgotten on restart.

## Plays to try

1. **Clean a list before you load it.** Put one domain per line in `domains.txt`, then run:

Copy

```
tmp=$(mktemp ./checked.csv.XXXXXX) &&
if (set -o pipefail; jq -Rs '{domains: split("\n") | map(gsub("^[[:space:]]+|[[:space:]]+$"; "") | select(length > 0))}' domains.txt |
  curl -fsS -X POST http://localhost:8000/batch -H "Content-Type: application/json" -H "X-API-Key: $KEY" -d @- |
  jq -er '.results[] | [.domain, .email_provider, .security_gateway.name, .security_gateway.severity, .safe_to_cold_email, .error] | @csv' > "$tmp"); then
  mv "$tmp" checked.csv
else
  rm -f "$tmp"
  false
fi
```

You get one row per domain, including lookup failures. CRLF line endings and surrounding whitespace are removed from each input domain. A failed request or invalid response leaves the previous `checked.csv` intact. The last column gives the error so you can retry DNS timeouts instead of dropping them as dead domains. For the README's sample domains, the CSV would show `"pfizer.com",,"Proofpoint","critical",false,` and `"gitlab.com","Google Workspace","Google Workspace","low",true,`. This needs `jq` installed.

1. **Route gateway domains to another channel.** Rows with severity `critical` (Proofpoint, Mimecast, FireEye, Abnormal) say "Avoid cold outreach". Send those to LinkedIn or a warm intro instead.
2. **Split your list by provider.** Use `email_provider` to send Google-hosted and Microsoft-hosted leads from matching inboxes, or to pace Microsoft 365 domains differently.
3. **Drop dead domains.** Remove rows whose error is `Domain does not exist` or `No MX records found`. Keep other error rows, including `DNS timeout`, for review or retry.

## Safe defaults

* It listens on `127.0.0.1` only, so nobody else on your network can reach it.
* Every request needs the `X-API-Key` header. Only `GET /`, `GET /health` and the browser page `http://localhost:8000/docs` work without it. On `/docs` you can try each endpoint and paste your key into the `x-api-key` field.
* It stores nothing but the API key (in a Docker volume) and an in-memory cache of lookups.
* It only makes DNS lookups to public resolvers. It never contacts or emails the domains you check.
* Keep your API key private. Never paste a key into a chat, a post or a screenshot.

## Settings (optional)

Nothing is required. To change something, copy `.env.example` to `.env`, set the line, and run `docker compose up -d --build --wait` again.

* **`APP_PORT`**: Default: `8000`; What it does: The port on your computer.
* **`API_KEY`**: Default: generated; What it does: Your own key instead of the generated one. Callers send it as `X-API-Key`.
* **`APP_IMAGE`**: Default: `mx-gateway-detector:local`; What it does: The image name. Leave it empty.

To run it 24/7, copy the folder to a small Linux server with Docker and run `docker compose --profile share up -d --build --wait` (see "Run it 24/7" in the README). Until the app has an API key, `/check` and `/batch` refuse every request.

## Everyday commands

Run these from the `mx-gateway-detector` folder.

* **Stop:** `docker compose stop`
* **Start again:** `docker compose up -d --build --wait`
* **See logs:** `docker compose logs app`
* **Reload your key:** repeat the nonprinting key load in step 2.
* **Update:** in your `mx-gateway-detector` clone, run `git pull`, then `docker compose up -d --build --wait`. Keep your `.env` in the clone. Updating in the same folder keeps your generated key.
* **Uninstall (deletes the API key):** `docker compose down -v --rmi all`, then delete the folder.

## Common mistakes

Symptom, then Fix

* **`Bind for 127.0.0.1:8000 failed: port is already allocated`**: Put `APP_PORT=8010` in `.env`, rerun `docker compose up -d --build --wait` and use `http://localhost:8010`.
* **`Cannot connect to the Docker daemon`**: Docker isn't running. Start Docker Desktop and wait until it says "running", or `sudo service docker start` on Docker Engine in WSL.
* **`permission denied while trying to connect to the Docker daemon socket` (Linux)**: Run `sudo usermod -aG docker $USER`, then log out and back in.
* **`{"detail":"Invalid API key"}`**: The header is missing or wrong. Repeat the nonprinting key load in step 2.
* **`{"detail":"No API key configured: set API_KEY"}`**: The app has no key at all, so it refuses lookups. Locally, rerun `docker compose up -d --build --wait`.
* **Every domain says `DNS timeout`**: Your network blocks outside DNS (1.1.1.1, 8.8.8.8, 9.9.9.9 and others). Try another network or turn off your VPN.
* **Anything else**: `docker compose logs app`

## Use it with your agent

This repo ships a setup skill at `.claude/skills/setup/SKILL.md` but no `CLAUDE.md`. `README.md` and `INSTALL.md` are the guide, so tell your agent to read them first. Use the prompt at the end of this page.

## Before you send to a list

* **Check first:** run the list through `/batch` before you load it into your sender.
* **Read severity:** `critical` goes to another channel, `high` and `medium` get extra care, `low` is fine.
* **Do not treat it as proof:** gateway names come from MX patterns, so a domain that filters mail some other way can look "safe".
* **Drop the dead:** remove rows with `Domain does not exist` or `No MX records found`.

## Related

* [Free Enrichment API](#/l/f3bb168b7e) - reports the email provider for a company domain
* [Scraper Pack](#/l/38a9fc6697) - scrape a list, then check its domains here before you send
* [Bison Autopilot](#/l/2c52f224fd) - its lead loader also skips Proofpoint, Mimecast and Barracuda domains

Stuck? Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

## Honest notes

* It comes as is, with no warranty.
* Gateway names come from MX patterns, so a domain that filters mail some other way can look "safe".
* Licence: see TERMS.md in the repo.

## Agent prompt

Paste this into Claude Code, opened in the `mx-gateway-detector` folder:

Copy

```
Set this up for me. Read README.md and INSTALL.md first, then check gitlab.com and pfizer.com. Never print the API key or the contents of any dotenv file. After that, ask me for a file of domains (one per line), trim line endings and surrounding whitespace from each domain, run it through /batch, and write checked.csv with domain, email provider, gateway name, severity, safe_to_cold_email and lookup error. Replace checked.csv only after the request and CSV projection succeed. Keep rows with lookup errors so I can review or retry them.
```

### Legion Toolkit - FastReply

Lesson id 15e5f39d5f. Source: https://www.skool.com/legion/classroom/80defe3a?md=c52c9bfb32bc49a9a8f655e5a37d4632

Outcome: When you're done: you'll have one reply inbox for all your EmailBison clients running on your own computer, and you'll know how to triage a positive reply in it.

When you're done: you'll have one reply inbox for all your EmailBison clients running on your own computer, and you'll know how to triage a positive reply in it.

**Do this now:** open <https://github.com/JoinLegion/fastreply> and check you can see the repo. Then start at "Install it".

**What it does:** every client's cold email replies in one inbox you host yourself, so you can read, sort and answer them fast and never lose a positive reply.

**Who it's for:** you send cold email through EmailBison for one or more clients and want all the replies, a deal pipeline and follow-up reminders in one place you control.

**Repo:** <https://github.com/JoinLegion/fastreply> (access opens when your members GitHub invite arrives)

## Show me

![FastReply: EmailBison replies flow through the poller into a database on your machine and show up in your inbox at localhost:3000, with logins handled by your own Supabase project](img/d3bb489f/3628bd991c414851ae158ec6cfc58368.webp)

FastReply: EmailBison replies flow through the poller into a database on your machine and show up in your inbox at localhost:3000, with logins handled by your own Supabase project

Light version: IMG-T06-light.png. The steps below are the full lesson; the image is the quick version.

## What you need first

* **Docker**, running. Docker Desktop on Mac or Windows, or Docker Engine with the compose plugin on Linux.
* **The GitHub command line tool, `gh`**, to clone the repo.
* **A free Supabase project.** This is your login system. Go to <https://supabase.com,> sign up, click **New project**, any name and region. Save the database password somewhere, you will not need it here. When the project is ready, open **Project Settings > API** (on newer dashboards: **Project Settings > API Keys** and **Data API**). Copy three values: the **Project URL**, the **anon public** key and the **service\_role** key. Keep the service\_role key private.
* **Your EmailBison details.** Your Bison address (for example `https://send.youragency.com`) and an API token for each client workspace you want in the inbox (Bison: Settings > API).
* **Time and disk.** About 20 minutes the first time: 10 minutes for Supabase and your Bison tokens, then the first build (2 minutes on the repo author's test machine, longer on a slow connection). The build downloads npm packages, so leave several GB of disk free.

Supabase keys go in the repo's `.env`. Setup stores each client's Bison token in FastReply's database, and the optional agent connection stores its `mi_` token in your Claude Code `.mcp.json`. Keep all three private. Never paste a key into a chat, a post or a screenshot.

## Install it

Run every command in a terminal. On a Mac that's the Terminal app. On Linux, any terminal.

**On Windows:** run everything inside Linux (WSL2), not PowerShell. No Linux yet? Open PowerShell, run `wsl --install`, restart, and pick a username and password. In Docker Desktop, open **Settings > Resources > WSL integration** and switch on your Linux distribution (for example Ubuntu). Then open **Ubuntu** from the Start menu and run every command below there. Keep the folder in your Linux home folder (`cd ~`), not under `/mnt/c`. Paths there are slow and can break the database. (Docker Engine installed inside WSL also works.)

1. **Clone the repo into your home folder.**

Copy

```
cd ~
gh repo clone JoinLegion/fastreply
cd fastreply
```

1. **Make your settings file.**

Copy

```
cp .env.example .env
```

Open `.env` in a text editor (`nano .env`, or `notepad.exe .env` in Ubuntu on Windows) and fill in these four lines, no quotes:

Copy

```
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_ANON_KEY=the anon public key
SUPABASE_SERVICE_ROLE_KEY=the service_role key
BISON_SEND_BASE_URL=https://send.youragency.com/api
```

Note the `/api` on the end of the Bison address. In nano, save with Ctrl+O, Enter, then Ctrl+X.

1. **Build and start it.**

Copy

```
docker compose up -d --build
```

You should see the build finish, then `fastreply-migrate-1 Exited`, `fastreply-app-1 Healthy` and `fastreply-poller-1 Started`. This builds the app from the code in the folder, no registry login needed.

1. **Create your login and your first client.**

Copy

```
docker compose run --rm migrate node scripts/setup.mjs
```

It asks for your email, a password (8+ characters), the client name as it appears in EmailBison, that client's Bison API token and, optionally, the workspace id. A good result ends with `setup: done. Sign in at your app URL with the admin email and password.`

## First win in under 15 minutes

Check it is healthy:

Copy

```
docker compose ps -a
curl http://localhost:3000/api/health
```

Good looks like this: `db`, `app` and `poller` up and healthy (the poller turns healthy after its first check), `secrets-init` and `migrate` exited with 0, and the health call ends in `"supabase":"configured"`. If it says `"supabase":"not configured"`, fill in `.env` and run `docker compose up -d` again.

Then open <http://localhost:3000> (on Windows, in your normal browser) and sign in with the email and password from step 4. New replies arrive within 5 minutes. To watch it pull them in:

Copy

```
docker compose logs poller
```

You should see a line every 5 minutes like `poll ok: {"ok":true,...,"workspaces":1,"scanned":0,"recovered":0,"failed":0,...}`. `workspaces` is how many clients it checked. `recovered` is how many new replies it added.

## Triage a reply

Do these in order the first time a real reply lands:

1. **Add every other client.** Run `docker compose run --rm migrate node scripts/setup.mjs` again with each client's name and Bison token. It never makes duplicates. Use the workspace switcher in the app to see one client or all of them.
2. **Set a category.** In **Inbox**, set a category on each reply (Interested, Meeting Request, Information Request, Price Check, Not Interested, Out of Office and more). Positive categories create a deal on **Pipeline** for you.
3. **Answer from the thread.** Open the reply and use Reply, Forward or CC. It goes out through that client's EmailBison account, from the same sender inbox, in the same thread. Blacklist a lead from the same toolbar.
4. **Set a follow-up date.** Work the list in **Reminders** (out of office and follow-up dates) and **Activities** / **Activity Calendar** (calls and tasks).

## Safe defaults

* **Replies stay on your computer.** Your replies, contacts and deals live in the Postgres database in the Docker volume `db-data`. Supabase only holds logins, unless you point `DATABASE_URL` at it.
* **It only listens on 127.0.0.1**, so other machines cannot reach it. To share it with your team, put it behind a reverse proxy with HTTPS and set `APP_BASE_URL` in `.env`.
* **Lite mode.** Polling only. Webhooks, booking notices, subsequences and Slack buttons need Trigger.dev (`TRIGGER_SECRET_KEY`) and stay off without it.
* **The Cal.com, Calendly and Bison bounce receivers are off** until you set `CAL_BOOKING_ENABLED`, `CALENDLY_BOOKING_ENABLED` or `BOUNCE_INGEST_ENABLED` to `true` in `.env`.
* **Your Bison tokens are stored in your own database.** Keep `.env` private.
* **`docker compose down -v` deletes all your data.** `docker compose down` keeps it.

## Connect Claude (optional)

The repo ships an MCP server in `mcp/master-inbox/`. Its token has read and draft rights only, it cannot send. You review and send in the app. It needs Node.js on your computer (tested with 22).

1. **Make a token.** The first command prints it once, so copy it now:

Copy

```
docker compose run --rm migrate node scripts/mint-agent-token.mjs --email you@example.com
```

1. **Install the server.**

Copy

```
bash mcp/master-inbox/setup.sh
```

It prints a block to paste into your Claude Code `.mcp.json`. Set `MASTER_INBOX_URL` to `http://localhost:3000` and put your `mi_` token in `MASTER_INBOX_AGENT_TOKEN`.

1. **Ask it something.** In Claude Code say: "what needs my attention?" or "draft a reply to this prospect". Drafts are saved on the message for you to review.

The repo also ships a Claude skill for working the inbox in plain English: `mcp/master-inbox/skills/fastreply-sdr/SKILL.md`. It works through the MCP's `execute` and `describe_api` tools and can list what needs attention, explain why a draft was written, change a client's reply style rules, and save a draft with `mi.draftReply`. It can never send. An `AGENTS.md` for coding agents is in the repo root too.

## Everyday commands

Run these from the `fastreply` folder.

* **Start:** `docker compose up -d --build`
* **Stop:** `docker compose stop`
* **See logs:** `docker compose logs app` (or `migrate`, `poller`, `db`)
* **After editing `.env`:** `docker compose up -d`. A plain restart does not re-read it.
* **Update:** in your `fastreply` clone, run `git pull`, then `docker compose up -d --build`. Keep your `.env` in the clone. Migrations run on every start and your data stays in the Docker volume.
* **Back up:** run the command below. If you set `DATABASE_URL` to Supabase, this does not cover new replies. Back those up from Supabase.
* **Restore:** see the Everyday table in the repo's `INSTALL.md`; replace its fixed backup filename with the one printed below.
* **Uninstall, keep data:** `docker compose down`
* **Uninstall and delete all data:** `docker compose down -v`

Copy

```
backup_tmp=$(mktemp "./fastreply-backup-$(date +%Y%m%d-%H%M%S)-XXXXXX") && {
  if docker compose exec -T db pg_dump -U postgres fastreply > "$backup_tmp" && ln "$backup_tmp" "$backup_tmp.sql"; then
    rm "$backup_tmp"
    printf 'Backup saved: %s\n' "$backup_tmp.sql"
  else
    rm "$backup_tmp"
    false
  fi
}
```

Live updates without refreshing: by default the inbox updates when you click around or refresh. For instant updates, set `DATABASE_URL` in `.env` to your Supabase connection string (Project Settings > Database > Session pooler, with `?sslmode=require` on the end) and run `docker compose up -d`. New replies then go to Supabase. Replies already in the bundled database stay on your machine.

## Common mistakes

Symptom, then Fix

* **No replies show up**: Run `docker compose logs app | grep -i bison`. "BISON\_SEND\_BASE\_URL is not set" means the `.env` line is missing. A 401 from Bison means the client token is wrong, so run the setup command again with the right one.
* **Bison address has no `/api`**: Add `/api` to the end of `BISON_SEND_BASE_URL`, then `docker compose up -d`.
* **Sign in says "Supabase is not configured"**: `SUPABASE_URL` or `SUPABASE_ANON_KEY` is empty in `.env`. Fill it in, run `docker compose up -d`.
* **Sign in says "not active or not permitted"**: Run the setup command again with the same email.
* **`setup: set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY`**: Fill the Supabase lines in `.env`, run `docker compose up -d`, then setup again.
* **`port is already allocated`**: Add `APP_PORT=3001` to `.env`, run `docker compose up -d`, open <http://localhost:3001.>
* **`Cannot connect to the Docker daemon` or `pipe not found`**: Docker is not running. Start Docker Desktop, wait for "running", try again.
* **Build stops with `Failed to fetch Fraunces from Google Fonts`**: The build downloads fonts and your connection dropped. Run `docker compose up -d --build` again.
* **`permission denied` on Linux**: Run `sudo usermod -aG docker $USER`, then log out and in, or put `sudo` before the command.
* **`Permission denied` running `mcp/master-inbox/setup.sh`**: Run it with `bash` as shown.
* **Windows: very slow, or the database will not start**: The folder is under `/mnt/c`. Clone it again into your Linux home (`cd ~`).
* **Anything else**: `docker compose ps -a` shows which service is unhealthy, `docker compose logs <service>` shows why.

## Before you rely on it

* **Run the health check:** `curl http://localhost:3000/api/health` ends in `"supabase":"configured"`.
* **Watch one poll:** `docker compose logs poller` shows a `poll ok` line.
* **Add every client:** one setup run per client, with that client's own Bison token.
* **Keep `.env` private:** never paste a key into a chat, a post or a screenshot.
* **Back up before you update:** run the backup command above.

## Related

* [Bison Autopilot](#/l/2c52f224fd) - automations on the same EmailBison account.
* [Knowledge Graph](#/l/7b2be8ae73) - keep the objections and winning lines your replies show you.
* [Supabase and Railway](#/l/82d81a07d8) - the README says it can stand in for the Supabase cloud project for logins, not tested together yet.
* [Start here](#/l/5168fa9c19)

Stuck? Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

## Honest notes

* The install commands in `INSTALL.md` were run on Linux. Docker Desktop on Windows (WSL2) and Mac has not had a human run yet.
* Not in this edition: the desktop app, the cold-call MCP, and LinkedIn/HeyReach as a setup path (the code is there but untested here).
* Optional extras bill on your own accounts: Anthropic for AI, Trigger.dev for webhooks.
* Follow EmailBison's terms and the email rules where you send. The code is provided as is, with no warranty.
* For licensing, see TERMS.md in the repo.

## Paste this into Claude Code

Open the `fastreply` folder in Claude Code and paste:

Copy

```
Set this up for me. Read README.md and INSTALL.md first, then walk me through the Supabase and EmailBison values one at a time. Never show my keys back to me. I will type the keys into .env myself.
```

### Legion Toolkit - Knowledge Graph

Lesson id 7b2be8ae73. Source: https://www.skool.com/legion/classroom/80defe3a?md=e9be8d2bbff94c9d8b6230cea57b8606

Outcome: When you're done: you'll have a private knowledge base running on your computer with one client registered, one note saved and found by search.

When you're done: you'll have a private knowledge base running on your computer with one client registered, one note saved and found by search.

**Do this now:** open <https://github.com/JoinLegion/knowledge-graph> and check you can see the repo. Then start at "Install it".

**What it does:** keeps what you learn about each client (objections, winning lines, notes, who's who) in one private place on your computer, walled off per client, so you, your team and your agents can search it instead of starting from zero.

**Who it's for:** you run outbound for more than one client, or work with agents, and want what you learn kept in one searchable place where one client's notes stay apart from another's.

**Repo:** <https://github.com/JoinLegion/knowledge-graph> (access opens when your members GitHub invite arrives)

## Show me

![Knowledge graph: it starts empty, then you register a client, add knowledge, and search it through one API on your computer](img/1135b643/a4cde133c0e94ddca24c27d29989bc55.webp)

Knowledge graph: it starts empty, then you register a client, add knowledge, and search it through one API on your computer

Light version: IMG-T07-light.png. The steps below are the full lesson; the image is the quick version.

## What you need first

* **Docker**, running. Docker Desktop on Mac or Windows, or Docker Engine with the compose plugin on Linux. Run `docker compose version`; you want v2.24 or newer.
* **The GitHub command line tool, `gh`**, to clone the repo.
* **No accounts and no keys.** The brain makes its own access token on first start.
* **Disk and time.** About 1 GB of disk, plus about 400 MB if you turn on search by meaning. Allow 5 to 10 minutes the first time for downloads and the build (17 seconds in the repo's own test once Docker had the base images).

## Install it

Run every command in a terminal.

* **Mac:** install Docker Desktop for Mac (https://docs.docker.com/desktop/setup/install/mac-install/), open it and wait until it says the engine is running.
* **Windows:** install Docker Desktop for Windows (https://docs.docker.com/desktop/setup/install/windows-install/) and open it. Go to **Settings > Resources > WSL integration**, turn on your Ubuntu and click **Apply & restart**. Run every command below in the **Ubuntu (WSL2)** window, with the folder in your Ubuntu home folder (`~`), not under `/mnt/c`.
* **Linux:** install Docker Engine (https://docs.docker.com/engine/install/) with the compose plugin, then run `sudo usermod -aG docker $USER` and open a new terminal.

1. **Clone the repo into your home folder.**

Copy

```
cd ~
gh repo clone JoinLegion/knowledge-graph
cd knowledge-graph
```

1. **Go into `standalone` and start the brain.**

Copy

```
cd standalone
docker compose up -d --build --wait
```

It builds the brain from the code in the folder (there is no prebuilt image), then starts it. You should see the build, then lines ending with `Container nexus-brain-kg-1 Healthy`, and your prompt back. Check with `docker compose ps -a`: `secrets-init` and `migrate` show `Exited (0)`, and `postgres` and `kg` show `healthy`.

## First win in under 15 minutes

Run these in the `standalone` folder.

1. **Check it is up.**

Copy

```
curl http://127.0.0.1:3130/health
```

You should see `{"status":"ok","sha":"standalone"}`.

1. **Load your access token into this terminal**, then register your first client with a lowercase slug.

> **Token safety:** Run these Bash or zsh commands on your own machine, never a shared server. Never put the token in a chat. The generated token loads without appearing in terminal output.Load the generated token directly into a shell variable:

Copy

```
TOKEN=$(docker compose exec -T kg cat /run/app-secrets/NEXUS_BOUNDARY_TOKEN) && export TOKEN
```

Copy

```
curl -X POST http://127.0.0.1:3130/clients -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"client":"acme-co"}'
```

You should see `{"client":"acme-co","created":true}`. Use a-z, 0-9 and single dashes for the slug.

1. **Add a note.**

Copy

```
curl -X POST http://127.0.0.1:3130/import -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"exportData":{"graphNodes":[{"id":"gn_pricing1","name":"Pricing objection","properties":{"client_id":"acme-co","trust":"emergent","domain":"objection","description":"Prospects push back on annual pricing; offer a quarterly pilot first.","evidence":"3 replies in the October campaign"}}]}}'
```

You should see `{"success":true,"stats":{"nodes":1,"edges":0},...}`.

1. **Search it.**

Copy

```
curl "http://127.0.0.1:3130/search?client=acme-co&q=pricing" -H "Authorization: Bearer $TOKEN"
```

You should see `"count":1` and your Pricing objection note.

Windows PowerShell versions of the token, register and search calls are in the repo's `INSTALL.md`. The repo says they are not tested on Windows yet.

## Write notes that get found

A note is one item in `graphNodes`: an `id` you choose (for example `gn_` plus a short name), a `name`, and `properties`.

Property, then What to put

* **`client_id`**: A registered client slug
* **`domain`**: What kind of note: `objection`, `learning`, `reply`, `voice`, `deliverability`, `signal`, `pattern`, `research` (these need `description` and `evidence`). Also `persona`, `contact`, `campaign`, `decision` (these need `source` and `recorded_at`).
* **`trust`**: `emergent` (new, unchecked), `validated` or `ground_truth`
* **`description`, `evidence`**: The note, and where it came from

A note missing a property is still saved. The `report` in the answer lists what is missing. Sending the same `id` again updates the note and adds a version.

Do this after each reply you handle:

1. **Log the objection.** Add a note with `"domain":"objection"`, the way you handled it in `description`, and the source in `evidence`.
2. **Search before you reply.** Run the search call with the topic as `q` to see how you handled it last time.
3. **Keep what won.** Log winning subject lines and openers with `"domain":"learning"` and the numbers in `evidence`. Send the same `id` again with `"trust":"validated"` once it holds up.
4. **See the history.** `curl "http://127.0.0.1:3130/graph/history?id=gn_pricing1" -H "Authorization: Bearer $TOKEN"` shows every version and who changed it.

Weak vs good `evidence`:

Copy

```
WEAK: "worked well"
GOOD: "3 replies in the October campaign"
```

## Give an agent one client only

Your generated token has full access. Do not put it in an agent's config. Make a token that only reaches one client:

1. **Make a token.** `openssl rand -hex 32`. Copy the result.
2. **Put it in `standalone/.env`.** Run `cp .env.example .env` if you have no `.env` yet, then add this line with your new token in place of `<new token>` (no quotes around the line, JSON on one line):

Copy

```
NEXUS_CLIENT_TOKENS={"<new token>":"acme-co"}
```

1. **Restart it.** `docker compose up -d --build --wait`
2. **Use it.** That token can search and add notes for `acme-co`, and gets `client mismatch` for any other client.

Other token kinds, all set the same way in `standalone/.env`: `NEXUS_READONLY_TOKENS={"<new token>":"sam"}` lets a teammate search every client but gets `read-only token cannot write` on writes. `NEXUS_CONTRIBUTOR_TOKENS`, `NEXUS_OWNER_TOKENS`, `NEXUS_COMMUNITY_TOKENS`, `NEXUS_OPERATOR_TOKENS` and `NEXUS_ADMIN_TOKEN` are described in the repo README under Settings. Labels show up in note history (`changed_by`), so use one token per person or agent.

## Search by meaning (optional)

In `standalone`, keep the existing `.env` (or copy `.env.example` if you do not have one yet) and add:

Copy

```
COMPOSE_PROFILES=semantic
NEXUS_SEMANTIC=1
```

Then run `docker compose up -d --build --wait`. It downloads a local model (about 400 MB). Watch it with `docker compose logs -f ollama-pull`. After that, a search for `prospects think it costs too much` ranks the pricing objection first. Add `&semantic=0` to a search to use word matching only. Nothing is sent anywhere, it runs on your computer.

## Safe defaults

* **It only listens on your computer** (`127.0.0.1:3130`), and the database is not exposed at all.
* **Every call except `/health` needs a token** in `Authorization: Bearer <token>`.
* **Notes, clients and your token live in Docker volumes** (`nexus-brain_pg-data`, `nexus-brain_app-secrets`). `docker compose down -v` deletes them for good.
* **Backups hold every note in plain SQL.** A dump `nexus-YYYY-MM-DD-HHMMSS.sql.gz` lands in `standalone/backups/` on every start and once a day, and files older than 7 days are deleted. Keep them as private as the brain.
* **Never paste a token into a chat, a post or a screenshot.** Give each person or agent their own limited token.

## Everyday commands

Run these in the `standalone` folder.

To, then Run

* **Stop it (data kept)**: `docker compose down`
* **Start it again**: `docker compose up -d --build --wait`
* **Logs**: `docker compose logs kg` (or `postgres`, `migrate`)
* **Back up now**: `docker compose restart backup`
* **Update**: From `standalone`, run `cd .. && git pull && cd standalone`, then `docker compose up -d --build --wait`. Keep `standalone/.env` and `standalone/backups/` in the clone. Your notes, clients and token stay in its Docker volumes.
* **Delete everything (cannot be undone)**: `docker compose down -v`

Calls you can make (add the `Authorization` header to each):

Call, then What it does

* **`GET /health`**: Is it up
* **`POST /clients` `{"client":"acme-co"}`**: Register a client (operator token only)
* **`POST /import`**: Add or update notes
* **`GET /search?client=acme-co&q=pricing`**: Search one client. Also `limit`, `domain`, `type`, `semantic=0` or `1`
* **`GET /graph/stats`**: Totals
* **`GET /graph/history?id=<id>`**: Every version of a note and who changed it

Other calls (`/edit`, `/edges/delete`, `/graph/query`, `/client-context`) are in `packages/nexus-boundary/src/server.ts` in the repo. To restore a backup, follow "Restore a backup" in the repo's `INSTALL.md`.

## Common mistakes

Symptom, then Fix

* **`{"error":"unknown or rejected client id"}`**: Register the client first with `POST /clients`.
* **`client id must be a lowercase slug`**: Use a-z, 0-9 and single dashes, like `acme-co`.
* **`401` or `unauthorized`**: The token is missing or wrong. Repeat the nonprinting token load above in the `standalone` folder.
* **`client mismatch` or `read-only token cannot write`**: Working as intended: that token is limited. Use your operator token.
* **`port is already allocated`**: Something else uses 3130. Put `NEXUS_PORT=3131` in `standalone/.env`, rerun, and use that port.
* **`Cannot connect to the Docker daemon`**: Docker is not running. Open Docker Desktop and wait until it says running, or on Linux run `sudo systemctl start docker`.
* **`permission denied` running docker (Linux, WSL)**: Run `sudo usermod -aG docker $USER`, then open a new terminal.
* **Can't delete files in `standalone/backups` (Linux)**: Docker writes them as root. Use `sudo rm`.
* **The first run waits a long time**: It is building. Allow up to 10 minutes; search by meaning adds the model download.
* **Anything else**: `docker compose logs kg` (or `postgres`, `migrate`) shows the error.

## Before you rely on it

* **Check health:** `curl http://127.0.0.1:3130/health` returns `{"status":"ok","sha":"standalone"}`.
* **One token per agent:** never hand an agent your generated operator token.
* **Name the evidence:** every note says where it came from.
* **Copy your backups:** they stay on the same computer, so copy `standalone/backups/` somewhere else yourself.

## Related

* [FastReply](#/l/15e5f39d5f) - the replies you handle are the notes you save here.
* [Agent Fleet](#/l/ef7a581aba)
* [Code Mode MCP](#/l/ac53e4baa5)
* [Start here](#/l/5168fa9c19)

Stuck? Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

## Honest notes

* The repo says no toolkit repo connects to it out of the box yet. Any agent or script that can send HTTP requests can use it. It ships no MCP server, CLI or web page, only the API, the database, backups and optional search by meaning.
* The Windows PowerShell commands in `INSTALL.md` are not tested on Windows yet.
* The software is free and has no paid services. It comes as is, with no warranty.
* For licensing, see TERMS.md in the repo.

## Paste this into Claude Code

Open the `knowledge-graph` folder in Claude Code and paste:

Copy

```
Set this up for me. Read README.md and INSTALL.md first. Start the brain from the standalone folder, register a client called <my-client-slug>, and save one test note. Never print my token. Then make a token limited to that one client in standalone/.env and show me how to search with it.
```

### Legion Toolkit - Code Mode MCP Docker

Lesson id 3db38a608c. Source: https://www.skool.com/legion/classroom/80defe3a?md=a5af058eda194d819f169c37c70633a7

Outcome: When you're done: you'll have your own MCP endpoint on your computer, you'll have approved and rejected a test write, and you'll know how to add your own API.

When you're done: you'll have your own MCP endpoint on your computer, you'll have approved and rejected a test write, and you'll know how to add your own API.

**Do this now:** start Docker, then run the install block below.

**What it does:** your AI agent gets one endpoint, `http://localhost:8787/mcp`, for the APIs you use. It reads freely, and every write waits until you approve it. Pending writes and an audit log stay on your computer.

**Who it's for:** you want your agent to work with real APIs (anything with an OpenAPI spec) and you want every create, update and delete to stop for your OK. If you just want your existing MCP servers to use less context, use the light version: [Code Mode MCP](#/l/ac53e4baa5).

**Repo:** <https://github.com/JoinLegion/code-mode-mcp-docker>

## Show me

![Code Mode MCP Docker: it starts empty, you add your own API, and every write pauses until you approve it](img/19df614f/f3265ea839cf40a58ee758c557da82b7.webp)

Code Mode MCP Docker: it starts empty, you add your own API, and every write pauses until you approve it

Light version: IMG-T08-light.png. The steps below are the full lesson; the image is the quick version.

## What you need first

* Access to the repo above. Access opens when your members GitHub invite arrives.
* **Docker, running.** Docker Desktop on Mac or Windows, Docker Engine with the compose plugin on Linux.
* **Node.js 18 or newer**, for the full check (`smoke.mjs`).
* **Claude Code**, to connect it.
* Keys: none to install and try it (the example API needs no key). For your own APIs, each API's own key. The endpoint's token is made on first start.
* About 760 MB of disk and 2 to 5 minutes the first time (the README measured 53 s on a fast connection).

## Install it

Run every command in a terminal. Docker must be running.

**On Windows:** run everything inside Ubuntu on WSL2, not PowerShell. Steps:

1. Open PowerShell as administrator, run `wsl --install`, restart, then open "Ubuntu" from the Start menu and pick a username.
2. Get Docker into Ubuntu. Either Docker Desktop for Windows (then Settings, Resources, WSL integration, switch on your Ubuntu distro, Apply and restart; check from Ubuntu that `docker version` shows a Server section), or Docker Engine inside Ubuntu (docs.docker.com/engine/install/ubuntu, then `sudo usermod -aG docker $USER`, close and reopen Ubuntu, and `sudo service docker start` if `docker version` can't connect).
3. Keep the repo folder in your Ubuntu home folder, not under `/mnt/c/...`. Windows folders are slow from WSL and break file permissions and line endings.
4. Then follow the steps below in the Ubuntu terminal.

Steps:

Copy

```
gh repo clone JoinLegion/code-mode-mcp-docker
cd code-mode-mcp-docker
cp .env.example .env
docker compose up -d --build --wait
```

The last line should end in `Healthy`:

Copy

```
 Container code-mode-mcp-mcp-1  Healthy
```

`.env` holds `MCP_PORT` (default `8787`, the port on your computer) and the caps for billable APIs; leave `MCP_IMAGE` alone. If 8787 is taken, set `MCP_PORT=9000` in `.env` and run `docker compose up -d --build --wait` again.

## First win in under 15 minutes

It starts with no APIs. Switch on the free example (JSONPlaceholder, a public fake API, no key, writes change nothing):

Copy

```
cp -r examples/specs examples/upstreams.jsonl config/
docker compose restart
docker compose ps
```

Run `docker compose ps` again until STATUS says `(healthy)` (about 10 seconds). Then run the full check:

**Token safety:** Run these Bash or zsh commands on your own machine, never a shared server. Never put the token in a chat. The generated token loads without appearing in terminal output.

Load the generated token directly into a shell variable:

Copy

```
TOKEN=$(docker compose exec -T mcp token) && export TOKEN
```

Copy

```
URL="http://$(docker compose port mcp 8787)/mcp" TOKEN="$TOKEN" node smoke.mjs full
```

A good result is ten lines, all starting with `ok`. They include `ok write pauses for approval`, `ok approve runs the write and returns its result` and `ok reject abandons the write`.

Connect Claude Code (run it from this folder):

Copy

```
claude mcp add --transport http gtm-tools "http://$(docker compose port mcp 8787)/mcp" \
  --header "Authorization: Bearer $TOKEN"
claude mcp list
```

You should see `gtm-tools: http://127.0.0.1:8787/mcp (HTTP) - ✔ Connected`. The tools show up in your next Claude Code session.

## Safe defaults

* **Local only.** It listens on `127.0.0.1` and every call needs your bearer token. Treat the token like a password.
* **Read-only unless you say so.** Leave `writeMode` out of an API's line and every call that is not a GET is removed before the agent sees it. Set `"writeMode": "gated"` to keep writes, each one paused for approval.
* **Keys stay out of the image.** Your settings and keys are in `.env` and `config/`. They are never copied into the image (the build uses an allowlist).
* **Your gate is the permission prompt.** Claude Code asks you to allow the `approve` tool call. Do not set Claude Code to auto-allow `approve`.
* **State lives in a Docker volume.** Your token, pending writes and audit log are in `code-mode-mcp_data`. `docker compose down -v` deletes them.

## Add your own API

Everything you configure is in `config/`. Each API is called an upstream. Only OpenAPI upstreams work (not other MCP servers, and not OAuth logins).

1. **Put the spec in.** Save the API's OpenAPI spec (JSON) as `config/specs/<name>.json`.
2. **Add one line** to `config/upstreams.jsonl`:

Copy

```
{"name": "myapi", "base": "https://api.example.com", "auth": "Authorization:Bearer ${env:MYAPI_KEY}", "writeMode": "gated"}
```

1. **Put the key in `config/keys.env`**, one `NAME=value` per line, no quotes. For example the line for `MYAPI_KEY`.
2. **Apply it:** `docker compose restart`, then `docker compose ps` until it says healthy.

What the fields mean:

Field, then What it does

* **`name`**: Required. What the agent calls, like `myapi.get_thing({ id: 1 })`. Letters, digits, dashes.
* **`base`**: Required. The API's base URL.
* **`auth`**: `Header:Value`. Use `${env:NAME}` for secrets, filled from `config/keys.env`. Several headers: separate with `;;`. `""` for no key.
* **`writeMode`**: Left out: read-only (only GETs stay). `"gated"`: writes are kept, each paused for approval.
* **`readPost`**: Comma-separated operationIds of POST calls that only read (search endpoints), so they run without approval.
* **`spec`**: Use another spec file, so several lines (one per key) can share one spec.
* **`dropOps`**: Comma-separated operationIds to remove completely, for example one that returns secret values.

More advanced fields are listed at the top of `press.sh` in the repo.

## Approve a write

Ask your agent to do something that writes. Its `codemode` call comes back with `"status": "paused"` and an `executionId`. Nothing has been sent yet. Then say:

* **"approve it"** - the agent calls `approve`.
* **"reject it"** - the agent calls `reject`.
* **"what is pending?"** - the agent calls `pending`.

The tools your agent gets: `codemode` (runs the TypeScript it writes, like `async () => demo.get_todo({ id: 1 })`), `pending`, `approve`, `reject`, `rollback` (undoes applied writes, only for calls with a `revert` configured) and `executions` (the audit log). The last five appear once at least one API has `"writeMode": "gated"` and write calls in its spec.

A write pauses like this (from the example API):

Copy

```
{"status":"paused","executionId":"exec_...","pending":[{"seq":0,"connector":"demo","method":"create_post","args":{"body":{"title":"hello","body":"test","userId":1}}}]}
```

After `approve` it returns the API's answer, for example `{"status":"completed","result":{"title":"hello","body":"test","userId":1,"id":101}}`.

Pending writes survive a restart. They belong to the MCP session that made them, so a new Claude Code session starts with an empty list.

Try it now: with the example API on, tell your agent "create a post titled hello on the demo API, then show me what is pending". Approve it, then ask it to call `executions`.

## Everyday commands

* **Stop / start:** `docker compose stop` / `docker compose start`
* **After editing anything in `config/`:** `docker compose restart`
* **Logs:** `docker compose logs mcp`
* **Reload your token:** repeat the nonprinting token load above.
* **Change the port:** set `MCP_PORT=9000` in `.env`, run `docker compose up -d --build --wait`, then `claude mcp remove gtm-tools` and run the `claude mcp add` step again.
* **Update:** in your `code-mode-mcp-docker` clone, run `git pull`, then `docker compose up -d --build --wait`. Keep `config/` and `.env` in the clone. Your token, pending writes and audit log stay in its `data` volume.
* **Uninstall:** `docker compose down -v` (deletes your token, pending writes and audit log), then `docker image rm code-mode-mcp:local`, then delete the folder. Copy `config` out first if you want to keep it.

## Common mistakes

Symptom, then Fix

* **`Cannot connect to the Docker daemon`**: Docker is not running. Start Docker Desktop (on Windows, check WSL integration), or `sudo service docker start` on Linux.
* **`permission denied` talking to Docker (Linux)**: `sudo usermod -aG docker $USER`, then log out and back in.
* **`port is already allocated`**: Set `MCP_PORT=9000` in `.env`, run `docker compose up -d --build --wait`, then redo `claude mcp remove gtm-tools` and the `claude mcp add` step.
* **"No upstreams configured yet"**: Expected until you add an API. Add one in `config/`, then `docker compose restart`.
* **Keeps restarting or unhealthy after you edited `config/`**: A bad line or spec. `docker compose logs mcp` names it. Fix it, then `docker compose restart`.
* **Your API returns 401**: The key is missing or wrong in `config/keys.env`. The log prints `warning: <name>: <KEY> not in config/keys.env`. Fix it and restart.
* **`smoke.mjs` says `HTTP 401`**: Wrong token. Repeat the nonprinting token load above from the repo folder, then run the check again.
* **Stays "starting" for a few minutes on first run**: Still building. Watch `docker compose logs -f mcp`.

## Before you go live

* **Mark writes gated:** put `"writeMode": "gated"` only on APIs where you want the agent to write.
* **Test with the example first:** run `smoke.mjs full` and see ten `ok` lines.
* **Keep keys in `config/keys.env`:** never in the chat, a post or a screenshot.
* **Read every pending write:** check `args` before you say "approve it".
* **Keep the token private:** treat it like a password.

## Honest notes

* Respect the terms of the APIs you connect. The README says this copy comes as is, with no warranty.
* The repo includes a copy of `one-tool` under its MIT license and runs on Cloudflare's open source `wrangler`, `workerd` and `@cloudflare/codemode`. For the Legion terms, see TERMS.md in the repo.

## Paste this to your agent

Copy

```
Read README.md and INSTALL.md in this repo first. Add my API from this OpenAPI spec: <link or file>. Save the spec to config/specs, write the line in config/upstreams.jsonl with "writeMode": "gated", then run docker compose restart and the smoke check. I will put the API key into config/keys.env myself. Do not print any key or the token.
```

## Related

* [Code Mode MCP](#/l/ac53e4baa5) - the light version, no Docker, no approval step
* [LLM Batch Runner](#/l/04dcf58b46)
* [Dev Skills](#/l/5e7c2317ae)
* [Start here](#/l/5168fa9c19)

Stuck? Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Legion Toolkit - Bison Autopilot

Lesson id 2c52f224fd. Source: https://www.skool.com/legion/classroom/80defe3a?md=1bd122d5cf8140fc803eba22d5184a3f

Outcome: When you're done: you'll have Bison Autopilot running in dry run against your EmailBison account, and you'll know how to turn on one automation at a time.

When you're done: you'll have Bison Autopilot running in dry run against your EmailBison account, and you'll know how to turn on one automation at a time.

**Do this now:** open <https://github.com/JoinLegion/bison-autopilot> and check you can see the repo. Then start at "Install it".

**What it does:** runs the EmailBison chores you now do by hand (bounce guard, send-limit ramp, booked-lead blocklist, reply intake, campaign alerts and more) on your own Bison account from one Docker container, with every automation starting off and in dry run.

**Who it's for:** you send cold email from EmailBison and want inbox ramping, bounce protection and reply handling done for you, without handing over live sending on day one.

**Repo:** <https://github.com/JoinLegion/bison-autopilot> (access opens when your members GitHub invite arrives)

This app can change your live sending. The README says to keep `DRY_RUN=true` until you have read a full day of logs, and suggests doing this one after the deliverability lessons.

## Show me

![Bison Autopilot: every automation starts off, then runs in test mode and logs what it would change, then you turn on real changes one automation at a time](img/ba78a880/699a55f533bc44bc922e1e99313fa830.webp)

Bison Autopilot: every automation starts off, then runs in test mode and logs what it would change, then you turn on real changes one automation at a time

Light version: IMG-T09-light.png. The steps below are the full lesson; the image is the quick version.

## What you need first

* **Docker**, running. Docker Desktop on Mac or Windows (left running), or Docker Engine with the compose plugin on Linux.
* **The GitHub command line tool, `gh`**, to clone the repo.
* **Your EmailBison address and API key** (Bison: Settings > API). The key goes in `.env` only.
* **Time.** About 10 minutes to the status page. The build itself took under 10 seconds in the repo's test once Docker had its Node base image; the very first build also downloads that image. Plan a full day of dry run before any real change.
* **Cost.** The software is free. It uses your own Bison API quota.
* **Optional extras, only for the automations that use them:** an OpenAI or Anthropic key (`LLM_API_KEY`) for reply cleanup, drafts and out-of-office, a Slack app, HeyReach and HarvestAPI keys, and a tunnel such as Cloudflare Tunnel for webhooks.

**On Windows:** use WSL2 with Ubuntu. Turn on "Use the WSL 2 based engine" in Docker Desktop and switch your Ubuntu distro on under Settings > Resources > WSL integration. Run every command below in your Ubuntu terminal, not PowerShell, and keep the folder in your Ubuntu home folder, not under `/mnt/c`.

## Install it

1. **Clone the repo into your home folder.**

Copy

```
cd ~
gh repo clone JoinLegion/bison-autopilot
cd bison-autopilot
```

1. **Make your settings file.**

Copy

```
cp .env.example .env
nano .env
```

Fill in these two lines and leave everything else as it is for now. No quotes around values.

Copy

```
BISON_API_URL=https://your-bison-address.com
BISON_API_KEY=your-bison-api-key
```

Save with Ctrl+O, Enter, then Ctrl+X. `BISON_API_URL` is the address from your browser, no path at the end.

1. **Build and start it.**

Copy

```
docker compose up -d --build
```

The first start builds the app from the code in the folder, so give it a few minutes. Nothing is downloaded from a private registry.

## First win in under 15 minutes

1. **Check it is running.**

Copy

```
curl http://127.0.0.1:8080/health
```

You should see `"ok": true`.

1. **Open the status page.** The app made its own API key the first time it started. Load it into this terminal and ask for the status.

> **Key safety:** Run these Bash or zsh commands on your own machine, never a shared server. Never put the key in a chat. The generated key loads without appearing in terminal output.Load the generated key directly into a shell variable:

Copy

```
KEY=$(docker compose exec -T bison-autopilot cat /data/api-key) && export KEY
```

Copy

```
curl -H "Authorization: Bearer $KEY" http://127.0.0.1:8080/status
```

You should see `"dryRun": true`, `"bisonConfigured": true` and a list of 33 entries: 26 automations plus 7 marked "not included" with the reason. Each automation shows `"enabled": false` until you switch it on.

1. **Run one automation in dry run.** In `.env`, set `ENABLE_BISON_SYNC=dry`, then:

Copy

```
docker compose up -d
curl -X POST -H "Authorization: Bearer $KEY" http://127.0.0.1:8080/run/bison-sync
```

With a working address and key you get `"ok": true` and a count of your inboxes (`inboxes`, `mxChecked`, `mxFailed`, `mxSkipped`). Nothing in Bison changes. In dry mode the MX re-check it would ask for is only written to the log.

## Safe defaults

* **Every automation is off** until you turn it on.
* **`DRY_RUN=true` by default.** Nothing in Bison changes. Each automation writes the exact change it would have made to the log. Anything but the exact word `false` stays dry.
* **It only listens on your computer** (127.0.0.1). Every page except `/health` needs your API key. Webhooks take the webhook secret and the Slack button takes Slack's signature.
* **Your data stays on your computer** in a Docker volume (run history, inbox stats, replies, briefs, generated keys). It talks only to your Bison, public DNS (the lead loader's gateway check), and the alert, Slack, AI, HeyReach and HarvestAPI services you set up yourself.
* **Each automation has three switches** in `.env`: `false` is off, `dry` runs on its schedule but never changes Bison (even after you turn real writes on), and `true` changes Bison only when `DRY_RUN=false`.

## What it can do

Switch names are `ENABLE_<NAME>` in `.env`. Turn on `ENABLE_BISON_SYNC` first, the others read its data. A "preview" automation is one the README marks as less proven, so treat it as untested.

Job, then Automations (switch)

* **Inbox health**: Bison sync (`BISON_SYNC`), Account health sweep (`HEALTH_SWEEP`), Warmup complete (`WARMUP_COMPLETE`), Inbox onboarding (`INBOX_ONBOARDING`), Sender inbox sync (`SENDER_SYNC`)
* **Ramp sending**: Auto ramp (`AUTO_RAMP`), Multi-workspace ramp (`MULTI_RAMP`, preview)
* **Protect domains**: Bounce guard (`BOUNCE_GUARD`), Booked lead blacklist (`BOOKED_BLACKLIST`)
* **Reports**: Lead-ops brief (`LEAD_OPS_BRIEF`), Campaign alerts (`CAMPAIGN_ALERTS`), Campaign metrics (`CAMPAIGN_METRICS`, preview), Paused-campaign analysis (`PAUSED_ANALYSIS`, preview), Campaign deep-dive (`DEEP_DIVE`)
* **Replies**: Reply intake (`REPLY_INTAKE`), Reply catch-up (`REPLY_POLL`), Reply cleanup (`REPLY_CLEANUP`, preview), AI reply drafts (`REPLY_DRAFTS`, preview), Send a reply (`REPLY_SEND`), Slack Send button (`SLACK_APPROVE`, preview), Sequence off for one lead (`SEQUENCE_OFF`), Out-of-office resume (`OOO_RESUME`, preview)
* **Leads and campaigns**: Lead loader (`LEAD_LOADER`), HeyReach push (`HEYREACH_PUSH`, preview), Campaign pause and resume (`CAMPAIGN_CONTROL`), New workspace (`WORKSPACE_PROVISIONING`, preview)

The README's INSTALL.md has the full table with schedules and exactly what each one does. Not included in this app, and listed on the status page with the reason: weekly placement tests, subsequence on, auto-send queue for replies, Slack reject and edit buttons, automatic pause from lead variable checks, burned inbox swap, and stop and move.

## Five plays to try (in this order)

1. **Ramp new inboxes without a spreadsheet.** Turn on `ENABLE_BISON_SYNC` and `ENABLE_AUTO_RAMP`. Each morning it sets daily send and warmup limits by inbox age and provider, at most 4 more sends a day. Recovering inboxes are held at 1 and inboxes still warming up send 0.
2. **Poll recent replies without a tunnel.** Turn on `ENABLE_REPLY_POLL`. Every 30 minutes while the app is running, it stores replies from the last 3 hours. Read them with `curl -H "Authorization: Bearer $KEY" http://127.0.0.1:8080/data/replies`. After more than 3 hours of downtime, check EmailBison directly for replies the poll may have missed.
3. **Never email someone who already booked.** Send your booked list, then turn on `ENABLE_BOOKED_BLACKLIST`. It blocklists each email and its company domain, never gmail.com and other personal domains.

Copy

```
curl -X POST -H "Authorization: Bearer $KEY" -H "Content-Type: text/csv" --data-binary @booked.csv http://127.0.0.1:8080/booked-leads
```

1. **Load a lead list safely.** With `ENABLE_LEAD_LOADER` on, send a CSV with a header row `email,first_name,last_name,title,company` (extra columns become Bison custom variables). Put the campaign id in the address. Leads missing a name, company or title are held back, and leads behind Proofpoint, Mimecast or Barracuda are skipped.

Copy

```
curl -X POST -H "Authorization: Bearer $KEY" -H "Content-Type: text/csv" --data-binary @leads.csv "http://127.0.0.1:8080/leads/load?campaign=123"
```

1. **Stop a bad sender before it burns a domain.** Turn on `ENABLE_BOUNCE_GUARD` and point Bison's bounce webhook at the app. It pauses a campaign on a serious bounce code, or when one sender domain bounces 3 or more times in 60 minutes. This one needs a tunnel (next section).

## Webhooks and alerts (optional)

Inbox onboarding and bounce guard wait for Bison to call them. The app only listens on your computer, so you need a tunnel such as Cloudflare Tunnel that gives you a public https address pointing at `http://127.0.0.1:8080`. In Bison's webhook settings add:

* Inbox events (email account added, disconnected, reconnected): `https://<your-tunnel>/webhooks/inbox?secret=<webhook secret>`
* Bounce events: `https://<your-tunnel>/webhooks/bounce?secret=<webhook secret>`

From the `bison-autopilot` folder, copy the generated webhook secret straight to your clipboard with the command for your system. Nothing prints in the terminal. Paste it in place of `<webhook secret>` in each URL in Bison's webhook settings.

macOS:

Copy

```
if WEBHOOK_SECRET=$(set -o pipefail; docker compose exec -T bison-autopilot cat /data/webhook-secret | tr -d '\r\n') && [ -n "$WEBHOOK_SECRET" ]; then
  printf '%s' "$WEBHOOK_SECRET" | pbcopy
else
  printf 'Could not load webhook secret\n' >&2
  false
fi
```

Linux with `xclip`:

Copy

```
if WEBHOOK_SECRET=$(set -o pipefail; docker compose exec -T bison-autopilot cat /data/webhook-secret | tr -d '\r\n') && [ -n "$WEBHOOK_SECRET" ]; then
  printf '%s' "$WEBHOOK_SECRET" | xclip -selection clipboard
else
  printf 'Could not load webhook secret\n' >&2
  false
fi
```

Windows with WSL2: run this in the Ubuntu terminal to copy into the Windows clipboard through PowerShell:

Copy

```
if WEBHOOK_SECRET=$(set -o pipefail; docker compose exec -T bison-autopilot cat /data/webhook-secret | tr -d '\r\n') && [ -n "$WEBHOOK_SECRET" ]; then
  printf '%s' "$WEBHOOK_SECRET" | powershell.exe -NoProfile -Command 'Set-Clipboard -Value ([Console]::In.ReadToEnd().TrimEnd([char]13, [char]10))'
else
  printf 'Could not load webhook secret\n' >&2
  false
fi
```

No tunnel? Leave these two off. Reply polling covers only the last 3 hours while the app runs; check EmailBison directly after longer downtime.

Alerts: set `ALERT_WEBHOOK_URL` in `.env` to a Slack incoming webhook URL. For Telegram, use `https://api.telegram.org/bot<token>/sendMessage` and also set `TELEGRAM_CHAT_ID`. With no URL set, alerts only go to the log and `/alerts`.

## Turn on real changes

Go slow. One automation at a time.

1. **Dry run for a day.** Set the automations you want to `true` in `.env`, keep `DRY_RUN=true`, and turn on `ENABLE_BISON_SYNC` too. Run `docker compose up -d`.
2. **Read the log.** Run `docker compose logs --since 24h bison-autopilot`. Every change the app would have made is a line starting `DRY RUN, would send:` with the exact request. Check each one is something you want.
3. **Flip one.** In `.env`, set `DRY_RUN=false` and change every automation you are not ready for from `true` to `dry`. Only the one left at `true` makes real changes. Run `docker compose up -d`.
4. **Watch it for a day** in the log (lines starting `WROTE:`) and in Bison. Then move the next one from `dry` to `true`.

**To stop everything at once:** set `DRY_RUN=true` and run `docker compose up -d`. Or run `docker compose down` to stop the app.

After any change to `.env`, run `docker compose up -d`, not `restart`, or the change won't stick.

## Everyday commands

What, then Command

* **Live log**: `docker compose logs -f bison-autopilot`
* **Status of every automation**: `curl -H "Authorization: Bearer $KEY" http://127.0.0.1:8080/status`
* **Run an automation now**: `curl -X POST -H "Authorization: Bearer $KEY" http://127.0.0.1:8080/run/bison-sync`
* **Open alerts**: `curl -H "Authorization: Bearer $KEY" http://127.0.0.1:8080/alerts`
* **Latest lead-ops brief**: `curl -H "Authorization: Bearer $KEY" http://127.0.0.1:8080/briefs/latest`
* **Everything it stored**: `curl -H "Authorization: Bearer $KEY" http://127.0.0.1:8080/data/x` lists all the names under `/data/<name>`
* **Stop**: `docker compose down` (your data is kept)
* **Update**: In your `bison-autopilot` clone, run `git pull`, then `docker compose up -d --build`. Keep your `.env` and the same folder name so Docker finds your data.
* **Start again after a reboot**: Starts on its own once Docker Desktop is running
* **Delete everything**: `docker compose down -v`

## Prove it without touching your Bison

`bash tests/proof.sh` builds the app, starts it next to a fake Bison, runs every automation in dry run and live mode, and checks every request. It needs `curl`, `jq` and `openssl`, and uses port 18080. In the repo's own run it printed 103 `PASS` lines and ended with `ALL PROOFS PASSED` after about 1 minute, then cleaned up after itself.

## Common mistakes

Symptom, then Fix

* **Changing `DRY_RUN=false` with every automation still on `true`**: Set the ones you are not ready for to `dry` first. Only the one left at `true` should write.
* **A change in `.env` didn't stick**: Run `docker compose up -d`. `restart` keeps the old settings. (INSTALL.md says to add `--build` here; either way, do not use `restart`.)
* **`"result": "fetch failed"`**: `BISON_API_URL` is wrong or unreachable. Copy the address from your browser, no path at the end.
* **`"result": "Bison GET /api/... -> 404"`**: The address answers but is not your Bison. A `-> 401` at the end usually means the key is wrong.
* **`"error": "missing or wrong API key ..."`**: Repeat the nonprinting key load in step 2.
* **`... is off (set ENABLE_...=true or dry in .env)`**: That automation's switch is `false`. Set it to `dry` or `true`, then `docker compose up -d`.
* **Webhook automations never fire**: Bison can't reach your computer. Add a tunnel for webhooks. Reply polling covers only recent replies while the app runs.
* **`Bind for 127.0.0.1:8080 failed: port is already allocated`**: Set `PORT=` to a free port in `.env` (for example `18085`), run `docker compose up -d`, and use that port in every address.
* **`Cannot connect to the Docker daemon`**: Start Docker Desktop and wait until it says running, or `sudo service docker start` on Docker Engine.
* **`permission denied while trying to connect to the Docker daemon socket` (Linux)**: Run `sudo usermod -aG docker $USER`, then log out and back in.
* **Odd errors on Windows**: Keep the folder in your Ubuntu home folder, not under `/mnt/c`, and run commands in Ubuntu, not PowerShell.

## Before you flip a switch

* **Dry run first:** a full day of `DRY RUN, would send:` lines read before any real write.
* **One at a time:** one automation at `true`, the rest at `dry`.
* **Know the off switch:** `DRY_RUN=true` then `docker compose up -d`.
* **Keep keys in `.env`:** never paste a key into a chat, a post or a screenshot.
* **Follow EmailBison's terms** and the email rules where you send.

## Related

* [MX Gateway Detector](#/l/2e79630a50) - check domains before you load leads.
* [LLM Batch Runner](#/l/04dcf58b46) - add an AI-written column, like a first line, to your lead CSV, then load it with the lead loader.
* [FastReply](#/l/15e5f39d5f) - the reply inbox for the same EmailBison account.
* [Start here](#/l/5168fa9c19)

Stuck? Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

## Honest notes

* Several automations are marked preview in the README (reply cleanup, AI reply drafts, Slack Send button, out-of-office resume, campaign metrics, paused-campaign analysis, HeyReach push, multi-workspace ramp, new workspace). Reply cleanup is preview because the AI decides alone, with no second check.
* The Slack Send button, HeyReach push and new workspace were only tested against fakes.
* The repo ships a setup skill at `.claude/skills/setup/SKILL.md` but no CLAUDE.md. README.md and INSTALL.md are the guide.
* It comes as is, with no warranty. For licensing, see TERMS.md in the repo.

## Paste this into Claude Code

Open the `bison-autopilot` folder in Claude Code and paste:

Copy

```
Set this up for me. Read README.md and INSTALL.md first, keep DRY_RUN=true, and never show my API keys. I will type my Bison key into .env myself. Start the app, load the status page with the generated key, and run bison-sync in dry mode. Then list which automations I should turn on first and why.
```

### Legion Toolkit - Agent Fleet

Lesson id ef7a581aba. Source: https://www.skool.com/legion/classroom/80defe3a?md=ab79b0cadb7c422b895a835927433f89

Outcome: When you're done: you'll have a crew of agents running on your computer that takes a plain-words ask and brings you back a pull request.

When you're done: you'll have a crew of agents running on your computer that takes a plain-words ask and brings you back a pull request.

**Do this now:** check you have Docker running and a paid Claude plan. Then run the three commands under "Install it".

**What it does:** runs a first mate (Claude Code) that plans your coding work, opens second mates and crew (Claude Code and Codex), and reports to you at <http://localhost:4747.> You ask in plain words; it works on your GitHub repos and brings you pull requests and decisions.

**Who it's for:** you already give Claude Code real work and want a crew that splits it up and keeps going while you watch. The README says this one is for later, once you already do that.

**Repo:** <https://github.com/JoinLegion/agent-fleet>

Get the folder: access opens when your members GitHub invite arrives. `gh repo clone JoinLegion/agent-fleet` copies it to your computer.

## Show me

![Agent fleet: you ask in the console, the first mate plans, second mates and crew do the work, and it reports back](img/de0f0a45/a96b719a21c94d6c9a6ba36bb6c46372.webp)

Agent fleet: you ask in the console, the first mate plans, second mates and crew do the work, and it reports back

Light version: IMG-T11-light.png. The steps below are the full lesson; the image is the quick version.

## What you need first

* **Docker.** Docker Desktop on Mac or Windows, Docker Engine with the compose plugin on Linux (`docker compose version` should print a version).
* **Accounts.** A paid Claude plan (Pro or Max), a ChatGPT plan that includes Codex, and a GitHub account. You sign in to each one inside the container. Nothing is shared.
* **Disk and time.** About 2 GB of disk. The README says about 10 minutes in total: a clean build took just over 3 minutes on the test machine, then a few minutes to sign in.
* **Cost.** The software is free. Agent usage is billed to your own Claude and ChatGPT plans.

**Windows:** the README wants WSL2 with Ubuntu.

1. Install Docker Desktop, keep "Use WSL 2" ticked, start it and wait for "Engine running".
2. In Docker Desktop open Settings, Resources, WSL integration, turn on your Ubuntu distro, then Apply and restart.
3. Keep this folder in your Ubuntu home (for example `~/agent-fleet`), not under /mnt/c. Files under /mnt/c are slow and lose their Linux permissions.
4. Run every command below in the Ubuntu terminal, not PowerShell.

## Install it

Open a terminal in the agent-fleet folder. Run these one at a time.

1. **Make the folder your projects will live in.** Do this first. If it is missing, Docker makes it owned by root and neither you nor the fleet can write to it.

Copy

```
mkdir -p ~/fleet
```

1. **Build and start the fleet.** It builds from the code in the folder, so there is no registry login.

Copy

```
docker compose up -d --build --wait
```

A good result ends with:

Copy

```
 Container agent-fleet-fleet-1  Started
 Container agent-fleet-fleet-1  Waiting
 Container agent-fleet-fleet-1  Healthy
```

1. **Sign in to GitHub, Claude and Codex inside the container.**

Copy

```
docker compose exec -it fleet fleet-setup
```

Each step prints a link and a code. Open the link in your browser (on Windows, the Windows browser) and paste the code. It is safe to run again: finished steps are skipped. It ends with `fm-up: started the first mate in Herdr`.

## First win in under 15 minutes

Build plus sign-in is about 10 minutes, per the README.

1. **Open [http://localhost:4747.\*\*](http://localhost:4747.</strong>) You should see the console with "First mate" on watch and empty lists. Before step 3 above it does nothing, because nobody is signed in.**
2. **Check the board from the command line.** On a fresh install:

Copy

```
curl http://localhost:4747/api/board
```

Copy

```
{"queued": [], "active": [], "needs": [], "done": [], "scorecard": []}
```

1. **Ask for something** in the box at the top of the console. It reaches the first mate as your own words.
2. **Watch it work:** `docker compose exec -it fleet herdr`. Close that terminal window to leave. The fleet keeps running.

## Plays to try

Type these in the console box after you add the repo as a project. Each one comes back as a pull request for you to review. The README says the fleet never merges on its own. Replace `you/...` with your own GitHub repos.

* **Add a project first:** "Add the GitHub repo owner/name as a project." The checkout shows up in `~/fleet`, so any editor on your computer can open it.
* **Customize a toolkit repo:** "Add the GitHub repo you/scraper-pack as a project, then add a `country` column to the Google Maps CSV output." (Needs your own copy of the repo in your GitHub account.)
* **Clean up a lead list script:** "In you/list-tools, make the dedupe script also drop rows whose email domain is gmail.com or yahoo.com, with a test."
* **Fix a broken automation:** paste the error your script printed and say "find the cause in you/outbound-scripts and open a fix".
* **Clear a backlog:** "Go through the open issues in you/outbound-scripts, fix the small ones, and bring me the rest with a recommendation."

## Safe defaults

* **Your own accounts.** Each person signs in with their own Claude, ChatGPT (Codex) and GitHub.
* **Permission prompts are off inside the container.** The agents can run commands and push branches on any repo your GitHub login can reach. Sign in with an account that only has the repos you want worked on.
* **Localhost only.** The console listens on `127.0.0.1:4747`, and every message it sends needs a page token.
* **Your data.** Logins, firstmate state and agent worktrees live in the `agent-fleet_fleet-home` Docker volume. Project checkouts live in `~/fleet`.
* **Never share** the `fleet-home` volume or its backups, and never paste a token into a chat, a post or a screenshot.

## Set your rules

The fleet follows `starter/data/captain.md`, `starter/data/captain-shared.md` and `starter/config/brief-include.md`, all in the repo.

* **Before the first start:** edit those files in the folder. They are copied into the container once.
* **After the first start:** the image has no text editor, so copy the file out, edit it on your computer, and copy it back:

Copy

```
docker compose cp fleet:/home/fleet/firstmate/data/captain-shared.md .
# edit captain-shared.md in any editor, then:
docker compose cp captain-shared.md fleet:/home/fleet/firstmate/data/captain-shared.md
```

* Fill in "Targets" in `captain-shared.md` first.

## Settings

All optional. Copy `.env.example` to `.env`, fill in only what you want to change, then run `docker compose up -d --build --wait`.

* **`FLEET_PORT`**: Default: `4747`; What it does: Port for the console on your computer
* **`FLEET_DIR`**: Default: `~/fleet`; What it does: Folder that holds the project checkouts. Make it before you start
* **`FM_FIRST_MATE_NAME`**: Default: `First mate`; What it does: Name of the first mate in the console
* **`FM_GH_LOGIN`**: Default: the account `gh` signs in as; What it does: GitHub login used for the console's pull request view
* **`TZ`**: Default: `UTC`; What it does: Time zone, for example `America/Toronto`
* **`TELEGRAM_CHATS`**: Default: empty (off); What it does: Comma-separated Telegram chat ids for the optional watcher
* **`TELEGRAM_MCP_URL`**: Default: `http://host.docker.internal:8813/mcp`; What it does: Your own read-only Telegram MCP server for that watcher

## Everyday commands

Run these in the agent-fleet folder.

Task, then Command

* **Update**: In your `agent-fleet` clone, run `git pull`, then `docker compose up -d --build --wait`. Keep your `.env` in the clone. Logins and fleet state stay in the `agent-fleet_fleet-home` volume, and your projects stay in `~/fleet`.
* **Stop**: `docker compose stop`
* **Start**: `docker compose up -d --build --wait`
* **Logs**: `docker compose logs -f fleet`
* **Back up logins and fleet state**: Run the backup command below.
* **Restore the newest backup**: Follow the restore steps below.
* **Uninstall, keep data**: `docker compose down`
* **Uninstall and delete logins and fleet state**: `docker compose down -v` (project checkouts in `~/fleet` stay)

Copy

```
backup_tmp=$(mktemp "./fleet-home-$(date +%Y%m%d-%H%M%S)-XXXXXX") && {
  if docker run --rm -v agent-fleet_fleet-home:/h -v "$PWD":/b alpine tar czf "/b/${backup_tmp#./}" -C /h . && ln "$backup_tmp" "$backup_tmp.tgz"; then
    rm "$backup_tmp"
    printf 'Backup saved: %s\n' "$backup_tmp.tgz"
  else
    rm "$backup_tmp"
    false
  fi
}
```

Each timestamped `fleet-home-*.tgz` archive holds your logins. Keep it private. A `socket ignored` line during backup is normal.

To restore, run this in the `agent-fleet` folder. It chooses and checks the newest regular backup, stops the fleet, saves a fresh undo backup of the current volume, then replaces the volume contents with the chosen archive. To use an older archive, set `BACKUP` to its filename instead of using the first line. Record the printed undo backup filename.

Copy

```
BACKUP=$(ls -t fleet-home-[0-9]*.tgz 2>/dev/null | head -n 1)
test -n "$BACKUP" && test -f "$BACKUP" &&
  docker run --rm -v "$PWD":/b alpine tar tzf "/b/$BACKUP" >/dev/null &&
  docker compose stop &&
  undo_tmp=$(mktemp "./fleet-home-before-restore-$(date +%Y%m%d-%H%M%S)-XXXXXX") &&
  docker run --rm -v agent-fleet_fleet-home:/h -v "$PWD":/b alpine tar czf "/b/${undo_tmp#./}" -C /h . &&
  mv "$undo_tmp" "$undo_tmp.tgz" &&
  UNDO_BACKUP="${undo_tmp#./}.tgz" &&
  printf 'Undo backup: %s\n' "$UNDO_BACKUP" &&
  docker run --rm -v agent-fleet_fleet-home:/h -v "$PWD":/b alpine sh -c 'cd /h && rm -rf -- ./* ./.[!.]* ./..?* && tar xzf "/b/$1" -C /h' sh "$BACKUP" &&
  docker compose up -d --build --wait &&
  docker compose ps
```

Open the console and confirm the first mate and your saved fleet state. If the command stops before printing an undo backup, the current volume is still intact; start the fleet again. If restore fails after that point, or the state is wrong, restore the fresh undo backup. In a new terminal, set `UNDO_BACKUP` to the printed filename first.

Copy

```
test -n "$UNDO_BACKUP" && test -f "$UNDO_BACKUP" &&
  docker compose stop &&
  docker run --rm -v agent-fleet_fleet-home:/h -v "$PWD":/b alpine sh -c 'cd /h && rm -rf -- ./* ./.[!.]* ./..?* && tar xzf "/b/$1" -C /h' sh "$UNDO_BACKUP" &&
  docker compose up -d --build --wait &&
  docker compose ps
```

Open the console again and confirm the prior state is back.

Firstmate itself updates from GitHub when you ask the first mate to run `/updatefirstmate`.

## Common mistakes

Symptom, then Fix

* **`Cannot connect to the Docker daemon`**: Docker is not running. Start Docker Desktop. On Windows, also turn on WSL integration for Ubuntu, then open a new Ubuntu terminal.
* **`address already in use` or `port is already allocated` on 4747**: Put `FLEET_PORT=4757` in `.env`, run `docker compose up -d --build --wait` again and open <http://localhost:4757.> (`fleet-setup` still prints 4747 at the end; use your port.)
* **Console loads but the first mate never starts**: Claude is not signed in yet. `docker compose logs fleet` shows `fm-up: Claude is not logged in yet; run fleet-setup`. Run `docker compose exec -it fleet fleet-setup` again.
* **`permission denied` in `~/fleet` (Linux), or projects never appear**: Docker made the folder as root because it did not exist at the first start. Run `sudo chown -R $USER ~/fleet`.
* **Anything else**: `docker compose logs fleet`

## Before you hand it real work

* **Check the account:** the GitHub login you signed in with should only reach repos you want worked on.
* **Check the rules:** "Targets" in `captain-shared.md` is filled in.
* **Check the output:** every change comes back as a pull request. You read it before you merge.
* **Check the volume:** `fleet-home-*.tgz` backups stay private.

## Honest notes

* The README says it is built entirely from the folder's code, with no private registry.
* The agents run with permission prompts off inside the container. See Safe defaults.
* Not included, per the README: voice (needs a GPU), desktop apps and the Telegram MCP server itself.
* Firstmate, Herdr, treehouse, Claude Code, Codex and the GitHub CLI are installed from their own sources under their own licenses.
* Licensing for the fleet itself: see TERMS.md in the repo. It comes as is, with no warranty.

## Agent prompt

Open the agent-fleet folder in Claude Code and paste:

Copy

```
Set this up for me. Read README.md and INSTALL.md first.
```

Claude Code can run the build and the health check. You still do the three sign-ins in `fleet-setup` yourself, because each one opens your browser.

## Related

* [Dev Skills](#/l/5e7c2317ae)
* [Scraper Pack](#/l/38a9fc6697)
* [Start here](#/l/5168fa9c19)

Stuck? Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Legion Toolkit - Twenty CRM

Lesson id f949d1ed97. Source: https://www.skool.com/legion/classroom/80defe3a?md=8b08b533cd3b4cf39848f06d76b76618

Outcome: When you're done: you'll have your own CRM at a web address, with you as the admin.

When you're done: you'll have your own CRM at a web address, with you as the admin.

**Do this now:** make sure you have a Railway account, then press the Deploy button under "Install it".

**What it does:** gives you your own copy of Twenty, the open-source CRM, on your own Railway account: the app, a background worker, Postgres, Redis and file storage, wired together. No per-seat fees.

**Who it's for:** you want a CRM for the deals your outbound creates, for your team or for one client at a time.

**Repo:** <https://github.com/JoinLegion/twenty-railway>

Access opens when your members GitHub invite arrives. The one-click button does not need the folder. The terminal route does: `gh repo clone JoinLegion/twenty-railway` copies it to your computer.

## Show me

![Twenty CRM: one click on Railway builds the stack and the first account you sign up becomes the admin](img/ff40c5e5/2747198f3b2d41cfb85cae4b2785c545.webp)

Twenty CRM: one click on Railway builds the stack and the first account you sign up becomes the admin

Light version: IMG-T12-light.png. The steps below are the full lesson; the image is the quick version.

## What you need first

* **A Railway account.** The Hobby plan works. The CRM runs on your Railway, not ours. There is no install for your own computer in this repo.
* **No keys to bring.** Every password and the encryption key are generated on deploy.
* **For the terminal route only:** the Railway CLI (https://docs.railway.com/cli), `python3` and `curl`.
* **Time:** about 5 minutes, most of it Twenty's first boot setting up its database. That is the template's own figure; the README says it was not measured without a Railway account.
* **Cost:** Railway bills by usage. The README estimates $15 to $30 a month per CRM. Check Railway for your own price.

## Install it

Pick one.

**One click:** press the button and follow Railway's screens.

[Deploy on Railway](https://railway.com/new/template/twenty-crm-1)

**Or from the terminal.** Open a terminal in the twenty-railway folder, log in to Railway once, then deploy:

Copy

```
railway login
./deploy.sh "Twenty CRM - My Company"
```

To deploy into a specific Railway workspace: `./deploy.sh "<project name>" "<workspace id or name>"`.

## First win in under 15 minutes

1. **Wait for the first boot.** About 5 minutes. With the terminal route you should see `Project created: https://railway.com/project/...`, then `Waiting for the public URL...`, then:

Copy

```
Twenty is up: https://<your-domain>.up.railway.app
The first person to sign up becomes the admin.
```

With the button, open the `twenty` service's domain in the Railway dashboard.

1. **Open that URL and sign up right away.** The first account becomes the admin of your CRM. Do not share the link before you have signed up.
2. **Add one company and one person.** Import companies before people so people link to them.

## Plays to try

1. **One CRM per client or per brand.** Run `./deploy.sh "Twenty CRM - Acme"` once per client. Each run makes a separate Railway project with its own database and passwords.
2. **Import your lead list.** In Twenty, open Companies (or People), click the menu at the top right, choose Import records and upload a CSV, for example a scraper-pack export. Guide: [import companies via CSV](https://docs.twenty.com/user-guide/data-migration/how-tos/import-companies-via-csv).
3. **Track positive replies as deals.** When a cold email reply turns into a conversation, add the person and an opportunity in Twenty so the pipeline lives in one place you own.
4. **Send CRM changes to your other tools.** Twenty can POST to your own endpoint whenever a record is created, updated or deleted. See [webhooks](https://docs.twenty.com/developers/extend/webhooks) and the [API](https://docs.twenty.com/developers/extend/api).
5. **Sync your inbox and calendar.** Connect Google or Microsoft so emails and meetings show up on each contact. This needs extra settings, see "After deploy".

## What runs in your Railway project

Service, then Role

* **`twenty`**: Twenty web app (`twentycrm/twenty:v2.49.0`) on a public HTTPS domain, health check at `/healthz`. Sets up and migrates the database on boot
* **`twenty-worker`**: Background jobs: email and calendar sync, workflows, imports
* **`Postgres`**: Database on a persistent volume, private network only
* **`Redis`**: Job queue and cache on a persistent volume, private network only
* **`twenty-files`**: Railway Storage Bucket for attachments and uploads

## Safe defaults

* **Postgres and Redis stay private.** They are on Railway's private network only. Only the web app has a public address.
* **Secrets are made for you.** They stay in Railway's Variables tab. Never paste them into a chat, a post or a screenshot.
* **The first signup is the admin.** Sign up the moment the link is live.
* **`ENCRYPTION_KEY`:** never change it after the first boot.
* **Contacts:** only import contacts you are allowed to keep, and follow the rules for the email and calendar accounts you connect.

## After deploy

* **Custom domain:** add it to the `twenty` service, set `SERVER_URL=https://<domain>` on `twenty` (the worker follows), redeploy.
* **Email, Google or Microsoft sign-in and sync:** add the variables from Twenty's [self-hosting setup](https://docs.twenty.com/developers/self-host/capabilities/setup) to both `twenty` and `twenty-worker`.
* Settings live in the Railway dashboard, on the service, under Variables.

## Everyday commands

What, then How

* **Deploy a new CRM**: `./deploy.sh "<project name>"`
* **Open your CRM**: The URL `deploy.sh` prints, or the `twenty` service's domain in the Railway dashboard
* **See logs**: `railway link <project id>`, then `railway logs --service twenty`
* **Update**: For terminal deployments, run `git pull` in your `twenty-railway` clone; new deployments use the version in its `twenty.template.json`. The one-click route needs no local folder. For a CRM you already run, back up first (Twenty's [upgrade guide](https://docs.twenty.com/developers/self-host/capabilities/upgrade-guide)), then in Railway set the image tag on both `twenty` and `twenty-worker` to the new version and redeploy. Migrations run on boot, and your data stays in Postgres and the bucket.

## Common mistakes

Symptom, then Fix

* **`usage: ./deploy.sh <project name> [workspace]`**: Give a project name in quotes: `./deploy.sh "Twenty CRM - My Company"`
* **`Install the Railway CLI first`**: Install it from <https://docs.railway.com/cli,> then open a new terminal
* **`Run 'railway login' first`**: Run `railway login` and finish the login in your browser
* **`python3 is required`**: Install Python 3 (`sudo apt install python3` on Ubuntu)
* **`No domain yet, check the Railway dashboard`**: Open the project link it printed and check the `twenty` service has a domain
* **`Not up after 15 minutes`**: Run the `railway logs --service twenty` command it prints and look at the last lines
* **Someone else signed up first**: They are the admin. Delete the Railway project and deploy a fresh one, then sign up straight away

## Before you share the link

* **Sign up first:** you are the admin only if you are the first account.
* **Check the bill:** open Railway usage after a day and compare it with the $15 to $30 estimate.
* **Import in order:** companies first, then people.
* **Keep secrets in Railway:** nothing from the Variables tab goes in a chat or screenshot.

## Honest notes

* This is a Railway setup, not a tool on your own computer.
* The cost is the README's estimate. Your Railway bill is yours and can differ.
* What the README says it checked without a Railway account: `bash -n deploy.sh` passes, `twenty.template.json` is valid JSON with the services `twenty`, `twenty-worker`, `Postgres`, `Redis` and the bucket `twenty-files`, the Deploy button and template page load, and the `twentycrm/twenty:v2.49.0` image exists on Docker Hub. The 5-minute boot time is not measured here.
* Twenty itself is open source under its own license, see <https://github.com/twentyhq/twenty.> For the license of this setup, see TERMS.md in the repo.

## Agent prompt

Open the twenty-railway folder in Claude Code and paste:

Copy

```
Set this up for me. Read README.md first, then deploy Twenty to my Railway account with ./deploy.sh and tell me the URL.
```

Claude will need you to run `railway login` yourself, since it opens your browser. Then you open the URL and sign up first.

## Related

* [Scraper Pack](#/l/38a9fc6697)
* [LLM Batch Runner](#/l/04dcf58b46)
* [Supabase on Railway](#/l/82d81a07d8)

Stuck? Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Legion Toolkit - Scraper Pack

Lesson id 38a9fc6697. Source: https://www.skool.com/legion/classroom/80defe3a?md=a6f41a854a2b4a2e9eed3c6530f72794

Outcome: 🗺️ Scraper Pack builds free lead lists for you, so you stop paying a scraping tool for lists you can pull yourself

🗺️ **Scraper Pack builds free lead lists for you**, so you stop paying a scraping tool for lists you can pull yourself

It's eight scrapers in one Docker install: Google Maps, Clutch, ThomasNet, the App Store, Google Play, SteamDB, Reddit and the Meta Ad Library

🔎 **Enrichment comes bundled** with 12 free lookups on any domain, so you can check a list before you send to it

📄 **Everything lands as a CSV** in the out folder, ready for Google Sheets, Excel or Clay

🔑 **No API keys and no accounts needed**, and your results stay on your computer

📬 **Getting access** is a GitHub invite that goes to the email on the GitHub account you gave us, so open it or go to [github.com/notifications](http://github.com/notifications) and hit Accept, and the scraper-pack repo shows up under JoinLegion

🛠️ **Setup through Claude Code** is one line, so get Docker Desktop installed and open once, open the folder in Claude Code and say "set up the scraper pack"

**It checks Docker, builds the pack and runs a test scrape with you**, then helps you pick the right scraper for the companies you're after

🎯 **First thing to try** is pulling roofing contractors in Austin from Google Maps, then running the domains through enrich to see who's on Google and who's on Outlook before you send

⚠️ **Skip Meta Ads if you don't need it**, because its browser image is a big download and takes about 4 GB of disk

⚠️ **Windows folks run it inside WSL2**, in an Ubuntu terminal with the folder inside WSL, not on C:

⚠️ **Captchas, 403s or 0 rows** mean the site is slowing you down, so wait a bit, raise --delay or add a proxy in .env, and keep the default delays because going faster gets you blocked

⚠️ **Port 8081 already in use** usually means you're also running a separate Free Enrichment API, which you don't need next to this pack, so set ENRICH\_PORT to another port in .env

⚠️ **Sites change and scrapers can break when they do**, so if one stops returning rows, tell me which one

👤 **Owner names from Google reviews** are new: run it on a gmaps file and the businesses whose reviews clearly name the owner can get the owner's name, how many reviews said it + a quote to check it against

🔄 **Update first** with `git pull` in your scraper-pack folder (or download the new copy from the community and copy over your .env plus anything you want to keep from out), then `docker compose up -d --build --wait`, `docker compose build scrape` and `docker compose build scrape-browser`

**Then run these two**, and keep `--all` because the default view of about 5 reviews rarely names the owner

`docker compose run --rm scrape gmaps "roofing contractors" "Dallas, TX" --out /out/roofers.csv`

`docker compose run --rm scrape-browser gmapsreviews --places-file /out/roofers.csv --all --limit 100 --owners`

⚠️ **A blank owner name means it found no confident name**, because it won't guess, and rare or non-US first names come out blank too. Every column is in the README: [tools/gmapsreviews/README.md](https://github.com/JoinLegion/scraper-pack/blob/main/tools/gmapsreviews/README.md#owner-names---owners)

📣 **Google ads too, not just Meta**: `googleads` reads the public Google Ads Transparency Center, so you can see which stores and businesses are paying Google for growth. Plenty run Google ads and no Meta ads, so run it on every store with no active Meta ad

`docker compose run --rm scrape googleads --file /out/stores.csv --region anywhere --limit 100 --since <YYYY-MM-DD 30 days ago>`

⚠️ **Google shows a captcha after a couple of hundred searches from one IP**, and the block lasts well over an hour, so keep the default delay, and on a big list set `PROXY_URL` to a rotating proxy before you start. A domain search also finds agencies and resellers advertising that domain, so read the advertiser names on 20 rows. How it fits into finding owners: [The owner and decision-maker waterfall](#/l/85ff08f181)

❓ **Stuck**, drop it in the Questions post with the tool you ran and the last lines of the error

Mitchell

### Supabase on Railway

Lesson id 82d81a07d8. Source: https://www.skool.com/legion/classroom/80defe3a?md=a8da902d542c4e10bba0fec5269ec44e

Outcome: 🗄️ This is your own Supabase database for leads and enrichment results, so you never pay to enrich the same company twice

🗄️ **This is your own Supabase database for leads and enrichment results**, so you never pay to enrich the same company twice

You get Postgres 17, auth, the REST API, realtime, file storage and the Studio dashboard, free on your computer, or on your own Railway account if you want it online

💡 **The play is simple**: save every enrichment result here, keyed by domain, and check it before you enrich anything again

📬 **Getting access** is a GitHub invite that goes to the email on the GitHub account you gave us, so open it or go to [github.com/notifications](http://github.com/notifications) and hit Accept, and the supabase-railway repo shows up under JoinLegion

🛠️ **Setup through Claude Code** takes one prompt, so get Docker running, open the folder in Claude Code and say "set this up for me, read [README.md](http://readme.md/) and [INSTALL.md](http://install.md/) first, then run ./setup, docker compose up -d --wait and test/smoke.sh, and tell me what passed"

**./setup makes every password and key for you**, and once the smoke test says ALL PASS you log into Studio at [localhost:8000](http://localhost:8000/)

🎯 **First thing to try** is a companies table keyed by domain, then look a domain up before you enrich it and skip it if a row comes back

📥 **Load scraper-pack exports straight in** as a leads table, with email as the key so the same lead never goes in twice

📊 **Free data to fill it with** so you're not starting from an empty database

🏢 **People Data Labs free company dataset** is a big free company file you can download and load in: <https://www.peopledatalabs.com/data-lab/dataset/company-dataset>

📍 **Open Google Maps business data** comes from two places, [opendata.org](http://opendata.org/) at <https://opendata.org/> and OpenPlaces at <https://openplaces.practicebase.io/>

🔜 **A dev plugin for querying all of it is coming** once it's public, and I'll post in here when it is

⚠️ **Start local**, because the Railway layout hasn't been fully tested yet, and on Railway it runs about $10 to $15 a month at idle

⚠️ **Don't run ./setup again or change the generated passwords** after the first start, since the database keeps the original password

⚠️ **The service role key is server only**, so never put it in a browser or paste .env into a chat

⚠️ **Edit .env then run docker compose up -d --wait**, because a plain restart doesn't re-read it

⚠️ **Port 8000 already taken** means set KONG\_HTTP\_PORT to 8001 and update the two URLs in .env to match

⚠️ **Back up before big changes** with the pg\_dump play in the README

❓ **Stuck**, drop it in the Questions post with what you ran and what you saw

Mitchell

### Dev Skills

Lesson id 5e7c2317ae. Source: https://www.skool.com/legion/classroom/80defe3a?md=d025e5ee15a04123829738aaee409c27

Outcome: 🧰 Dev Skills is three Claude Code skills for building your own tools, and the value is fewer wasted builds, because Claude Code will build a bad plan just as fast as a good one

🧰 **Dev Skills is three Claude Code skills for building your own tools**, and the value is fewer wasted builds, because Claude Code will build a bad plan just as fast as a good one

🔥 **grill** pokes holes in your plan before you write any code, answers what it can from your code and docs, and only asks you what it can't

🧪 **build** does test-first building and debugging, carries gotchas for Cloudflare Workers, [Trigger.dev](http://trigger.dev/) and Supabase, and can package a repo as a one-command Docker install or a plugin

📊 **evals** tells you whether a change to a prompt or skill made it better or worse

**You don't call them by name**, Claude picks the right one from what you ask

💸 **It's free and needs no API keys**, just your Claude Code login, and it adds about 478 tokens to each session

📬 **Getting access** is a GitHub invite that goes to the email on the GitHub account you gave us, so open it or go to [github.com/notifications](http://github.com/notifications) and hit Accept, and the dev-skills repo shows up under JoinLegion

🛠️ **Setup through Claude Code** is one prompt, so open the folder in Claude Code and say "install this plugin for me, read [README.md](http://readme.md/) first, run the Quickstart commands from this folder, then show me claude plugin list", then restart Claude Code

🎯 **First thing to try** is writing your plan into [plan.md](http://plan.md/) and saying "grill [plan.md](http://plan.md/) before I start building", and it adds a verdict to the end of the plan

**Second thing worth trying** is "my enrichment script writes duplicate rows when I rerun it, fix it, but write a failing test that reproduces it first"

⚠️ **Keep the folder where it is**, because Claude Code reads the plugin from it, and moving or deleting it breaks the install with a cache-miss error, which you fix by running claude plugin marketplace add ./ from the new spot

⚠️ **Restart Claude Code after installing or updating**, and if you edit a skill yourself, raise the version in plugin.json or Claude Code won't pick up the change

⚠️ **Running an eval suite uses your Claude usage**, and the eval scripts need Python 3

⚠️ **If a skill never fires** because you've got lots of plugins, raise skillListingBudgetFraction in your Claude Code settings

❓ **Stuck**, drop it in the Questions post with what you ran and what you saw

Mitchell

### Infra Kit

Lesson id d37a5b1396. Source: https://www.skool.com/legion/classroom/80defe3a?md=5f35dfd30f0440aabd66b2d8a64ea18f

Outcome: 🧮 Infra Kit tells you exactly how many inboxes and domains a sending goal needs, what it costs and the day it hits full volume, before you buy a thing

🧮 **Infra Kit tells you exactly how many inboxes and domains a sending goal needs**, what it costs and the day it hits full volume, before you buy a thing

**infra-calc is the main event**, so tell it your monthly contacts and emails per contact and it sizes the fleet as two batches taking turns plus a warm reserve, prices it and maps the warmup timeline

🔒 **The calculator needs no keys and makes no network calls**, and it's free

💰 **The value is quoting with real numbers**, because you get the monthly infra cost to build into your retainer before the client signs

🌐 **buy-domains is optional**, and it checks, prices and buys neutral sending domains on Dynadot, but only when you say yes

📬 **Getting access** is a GitHub invite that goes to the email on the GitHub account you gave us, so open it or go to [github.com/notifications](http://github.com/notifications) and hit Accept, and the infra-kit repo shows up under JoinLegion

🛠️ **Setup through Claude Code** takes about 2 minutes for the calculator, so open it in Claude Code and say "set this up for me, read [README.md](http://readme.md/) and [INSTALL.md](http://install.md/) first", then restart Claude Code

**You just need Python 3 and Claude Code**, nothing else to install

🎯 **First thing to try** is "size infra for my next client, 20,000 contacts a month, 4 emails", and if your inboxes cost something different, tell it your price in the same prompt

**Then ask** "if I start buying today, when can these inboxes send at full volume?"

🌐 **Want to buy domains too**, set up Dynadot by saying "set up the buy-domains skill, read [INSTALL.md](http://install.md/) in the infra-kit folder first", and paste your Dynadot API key and secret into .env yourself

**Buys always start as a dry run** showing the list and total, and it caps each run at 5 domains so you drip them in, the next 5 tomorrow

⚠️ **Use neutral names, never a client's name**, because a neutral domain can move to your next client with all its warmup and a client-named one is worth nothing once they leave

⚠️ **Check renewal prices, not just register prices**, because some TLDs like .co renew for a lot more than they cost up front

⚠️ **Dynadot 401 or 403** means add your IP in Dynadot under Tools, API, and your IP changes when you switch networks

⚠️ **An unclear answer from Dynadot** means check your account before retrying, since you may have been charged

⚠️ **Change the defaults to your own prices and limits**, because the cost and timeline are estimates built on them

⚠️ **Never paste your Dynadot keys** into a chat, a post or a screenshot

❓ **Stuck**, drop it in the Questions post with what you ran and the last lines of the error

Mitchell

### RapidAPI scrapers

Lesson id 9579a645ba. Source: https://www.skool.com/legion/classroom/80defe3a?md=0690af0a72b04ad4bb29dc43c8e001fb

Outcome: When you're done: you'll have one RapidAPI key, a subscription to the two scrapers we run every week, and a working call to each that returns real data in your terminal.

When you're done: you'll have one RapidAPI key, a subscription to the two scrapers we run every week, and a working call to each that returns real data in your terminal.

**What it does:** RapidAPI is a marketplace of paid APIs that all use one key. We use two listings from it: **Maps Data** to pull Google Maps businesses ZIP by ZIP, and **google-search74** to run real Google searches from a script (`site:` searches, finding a website, checking if someone still works somewhere).

**Who it's for:** you already build lists with the free tools, and you want the cheap paid step for the rows the free tools missed.

**Do this now:** make a free account at <https://rapidapi.com> and open <https://rapidapi.com/alexanderxbx/api/maps-data.> Click **Pricing** and read the plans before you subscribe.

## The waterfall: free first, then RapidAPI

Everything is a waterfall to save money. I only send a row to a paid step when the free step before it came back empty.

* **Build a list of local businesses**: Step 1 (free): Free sources in [Free data sources](#/l/13ef68bf47), then the `gmaps` tool in the [Scraper Pack](#/l/38a9fc6697); Step 2 (cheap, RapidAPI): **Maps Data** (`searchmaps.php`), ZIP by ZIP; Step 3 (only the misses): Nothing. Maps is the last step for local lists
* **Look up a fact about a company you have the domain for (hiring, ads, email provider, age)**: Step 1 (free): [Free Enrichment API](#/l/f3bb168b7e); Step 2 (cheap, RapidAPI): **google-search74** with a `site:` search; Step 3 (only the misses): Another search API (we fall back to TinyFish search, then Exa)
* **Find a company's website from its name and city**: Step 1 (free): Maps Data already returns `website` for most listings; Step 2 (cheap, RapidAPI): **google-search74**; Step 3 (only the misses): Another search API
* **Check a contact still works at the company**: Step 1 (free): Nothing free is reliable here; Step 2 (cheap, RapidAPI): **google-search74** with `site:linkedin.com/in`; Step 3 (only the misses): Nothing else needed; if the search is unclear, check by hand

Prices change. Check the plan on each listing before a big run, and work out your cost per row before you start.

## Set up your key once

1. Sign in to RapidAPI. Open any listing, then the **Playground** (it may say **Endpoints**). Your key is shown in the `X-RapidAPI-Key` header field. One key works for every listing you subscribe to.
2. Save it in your password manager or secrets tool under the name `RAPIDAPI_KEY`.
3. In the terminal, load it for this session without typing it on screen or into your shell history:

> **Key safety:** Run these commands on your own machine, never a shared server. Never put the key in a chat. In PowerShell, use `Read-Host -AsSecureString`; the commands here use Bash or zsh.

Copy

```
printf 'RAPIDAPI_KEY (input hidden):\n' >&2
IFS= read -r -s RAPIDAPI_KEY && export RAPIDAPI_KEY
```

1. Every call below uses `$RAPIDAPI_KEY` by name. Never paste the key itself into a script, a chat, a post or a screenshot.

You also need `curl` and `jq` (`jq --version` should print a version). Send your own User-Agent with `-A`. We had RapidAPI reject requests that used a library's default User-Agent, so every example here sets one.

## Scraper 1: Maps Data (Google Maps businesses)

**Listing:** <https://rapidapi.com/alexanderxbx/api/maps-data> **Host:** `maps-data.p.rapidapi.com`

**What it returns:** Google Maps listings for a search like `dentist in 78701`. The fields we read from each result: place id, name, address, phone, website, rating, review count, latitude and longitude, and the business types. Field names are not always consistent, so look at the raw JSON on a small call before you map columns.

**How we use it:** local business lists (clinics, dentists, contractors, staffing firms). We start ZIP by ZIP and category by category, narrow any search that returns 20 results, then send the domains to enrichment. It gives you companies, not people. Finding the owner or decision maker is a separate step.

**Endpoints we use:**

* **`searchmaps.php`**: What it does: Search businesses; Parameters: `query`, `limit` (max 20), `country`, `lang`
* **`geocoding.php`**: What it does: Turn a ZIP or address into a point; Parameters: `query`, for example `10014, US`
* **`nearby.php`**: What it does: Search around a point; Parameters: `query`, `lat`, `lng`
* **`place.php`**: What it does: Full details for one business; Parameters: `place_id`

**Your first call** (subscribe on the Pricing tab first):

Copy

```
MAPS_QUERY='dentist in 78701'
MAPS_RAW="maps-${MAPS_QUERY}-raw.json"
curl -s -A "MyCompanyResearch/1.0" -G "https://maps-data.p.rapidapi.com/searchmaps.php" \
  --data-urlencode "query=$MAPS_QUERY" \
  --data-urlencode "limit=20" \
  --data-urlencode "country=us" \
  --data-urlencode "lang=en" \
  -H "x-rapidapi-key: $RAPIDAPI_KEY" \
  -H "x-rapidapi-host: maps-data.p.rapidapi.com" \
  -o "$MAPS_RAW" && jq '.' "$MAPS_RAW" | head -60
```

Good: JSON with up to 20 businesses. The complete raw answer is saved before the preview reads it. The raw filename contains the exact query, so changing `MAPS_QUERY` for a narrower area or category saves to a different file. Keep every raw file: if you change how you parse it later, you re-read the file instead of paying for the same search twice.

**One search returns at most 20 results.** Start ZIP by ZIP and category by category. If one ZIP and category returns 20, treat that pair as likely incomplete: split it by a smaller area or a narrower category and run those searches too. This endpoint has no documented page or offset parameter.

WEAK, then GOOD

* **`query=dentist in Texas`**: Start with `query=dentist in 78701`, then `78702`, `78703` ... by ZIP and category
* **1 call, 20 dentists out of thousands.**: If a ZIP and category returns 20, narrow the area or category and run again; keep it marked incomplete while any follow-up still returns 20.

**Outside the US:** search in the local language and set `country` and `lang` to match (for example a German query with `country=de` and `lang=de`). Maps shows local-language listings for local-language searches, so an English query misses most of them.

**Do not dedupe by domain.** Dedupe by place id only (the same listing shows up in neighbouring ZIPs). Then count how many places share one domain. The same domain at several addresses is a multi-location company, which is a fast free size signal. I qualify a lot of companies in or out with that one count.

**Where it sits:** last step for local lists. Use the free sources and the Scraper Pack `gmaps` tool first. Maps Data earns its cost on the ZIPs and categories the free tools did not cover.

## Scraper 2: google-search74 (Google search results)

**Listing:** search RapidAPI for `google-search74` (the host below must match). **Host:** `google-search74.p.rapidapi.com`

**What it returns:** Google search results as JSON: a `results` list where each item has `url`, `title` and `description`. It is Google-backed, so `site:` works, and `page=2` returns new results.

**How we use it:** it is the first hop in our web search chain, and it runs inside three of our flows:

* **Signal check on a domain.** One search per company, for example `site:acme.com "SOC 2"`, then we only open the pages that came back.
* **Is this person still there?** `site:linkedin.com/in "Jane Doe" Acme` before we email a contact. If the search is unclear, check by hand before you send.
* **Find a website** for a business that has a name and city but no domain.

**Your first call:**

Copy

```
curl -s -A "MyCompanyResearch/1.0" -G "https://google-search74.p.rapidapi.com/" \
  --data-urlencode 'query=site:stripe.com "SOC 2"' \
  --data-urlencode "limit=10" \
  -H "x-rapidapi-key: $RAPIDAPI_KEY" \
  -H "x-rapidapi-host: google-search74.p.rapidapi.com" \
  | tee google-search-raw-stripe-soc2-page1.json | jq '.results[] | {url, title, description}'
```

Good: up to 10 objects, each with a `url` on that domain. For the next 10, add `--data-urlencode "page=2"` and save to `google-search-raw-stripe-soc2-page2.json`. Change the query label and page number in the filename for every other search so earlier raw files stay intact.

WEAK, then GOOD

* **`query=does acme have soc 2`**: `query=site:acme.com "SOC 2"`
* **Results from blogs and competitors. You still have to read them.**: Only pages on their own site, with the exact phrase. One call answers it.

**Where it sits:** after the free enrichment lookups, before any pricier search or profile API. If it errors, times out or returns nothing, send only that row to your next search API.

## Spend control (do this before any loop)

* **Plan first:** count your initial Maps ZIP/category calls, allow for narrower follow-up searches when a call returns 20, and count search rows. Multiply by the price on your plan.
* **Cap it in the script:** have the loop stop at a maximum number of calls you name. A forgotten loop on a paid API is the most expensive mistake on this page.
* **Pace it:** we run Maps at 2 requests a second. On HTTP 429, wait and retry a few times with a growing pause, then stop.
* **Keep the raw JSON:** save every answer before you parse it, so a re-run reads files instead of paying again.

## Post it

Share your first ZIP-by-ZIP plan in the Legion community before you spend:

Copy

```
Market: <category> in <state or metro>
ZIPs and categories: <how many of each>
Planned calls: <number>
Free step I ran first: <tool and how many rows it gave>
Where I'd like feedback: <question>
```

## Common mistakes

Symptom, then Fix

* **HTTP 403 "You are not subscribed to this API"**: Your key is fine. Open the listing, go to **Pricing** and subscribe to a plan. Each listing is a separate subscription.
* **HTTP 403 or a Cloudflare error page, even when subscribed**: Send your own User-Agent with `-A "MyCompanyResearch/1.0"`.
* **HTTP 429**: You hit the plan's rate limit. Slow down to about 2 requests a second and retry with a pause.
* **Only 20 businesses for a whole state or one ZIP/category pair**: That is the cap per search. Split the state by ZIP and category; if a pair still returns 20, use a smaller area or narrower category.
* **Empty `results` from google-search74**: Loosen the query (drop quotes, then drop `site:`). If it is still empty, send that row to your next search API. Do not keep retrying the same query.
* **`x-rapidapi-host` mismatch error**: The host header must exactly match the host in the URL.
* **Your key shows up in a screenshot or a shared script**: Open RapidAPI, make a new key, and delete the old one now.

## Before you run a paid loop

* **Free first:** ran the free sources and the Scraper Pack, and you are only sending the misses.
* **Small first:** one call, looked at the raw JSON, mapped the fields.
* **Counted:** you know the number of calls and the cost on your plan.
* **Capped:** the script stops at a call limit you set.
* **Saving raw:** every answer goes to a file before parsing.
* **Key by name:** the script reads `$RAPIDAPI_KEY` and never prints it.

## Related

* [Scraper Pack](#/l/38a9fc6697) - the free Google Maps, Clutch, ThomasNet and app store scrapers to run before Maps Data
* [Free Enrichment API](#/l/f3bb168b7e) - free domain lookups to run before google-search74
* [Free data sources](#/l/13ef68bf47) - free lists and datasets for step 1 of the waterfall
* [LLM Batch Runner](#/l/04dcf58b46) - run an AI prompt over the CSV these scrapers give you

Stuck? Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

## Agent prompt

Paste this into Claude Code, in an empty folder:

Copy

```
Help me use two RapidAPI scrapers in a cheapest-first waterfall. My key is in the environment as RAPIDAPI_KEY. Never print it, log it or write it to a file.
1. Ask me for my target category, my area (state or metro), my country and my search language. Show the separate country and language codes you will use (for US English, country=us and lang=en). Build the ZIP and category list, then run the Free data sources and Scraper Pack `gmaps` steps first. Save the free results and show which ZIP/category pairs still need businesses. Plan paid calls only for those misses, show their count and cost, and wait for me to confirm a call cap.
2. Write a script that calls https://maps-data.p.rapidapi.com/searchmaps.php only for the free-source misses, with query "<category> in <zip>", limit=20, country set to the country code and lang set to the language code, headers x-rapidapi-key: $RAPIDAPI_KEY and x-rapidapi-host: maps-data.p.rapidapi.com, and User-Agent "MyCompanyResearch/1.0". Max 2 requests a second, retry HTTP 429 three times with a growing pause, stop at my call cap. Save every raw JSON answer before parsing, with a distinct filename for each query and ZIP, for example maps-dentist-78701-raw.json; narrower follow-up queries need distinct filenames too.
3. Run it on one missed ZIP/category pair first and show me the raw fields. Then run the other misses. Mark any pair returning 20 results as likely incomplete, split it by a smaller area or narrower category, and repeat for capped follow-ups within my call cap. Report pairs still incomplete when the cap stops you. Do not claim full market coverage from a capped response.
4. Build a CSV: dedupe by place id only, keep the domain, and add a column with how many places share each domain.
5. For rows with no website, call https://google-search74.p.rapidapi.com/ directly with query "<name> <city>" and limit=10, same headers with x-rapidapi-host: google-search74.p.rapidapi.com, and fill in the most likely website. This website search does not require a domain.
6. Tell me how many calls each step made and which ZIP/category pairs remain incomplete.
```

### Free data sources

Lesson id 13ef68bf47. Source: https://www.skool.com/legion/classroom/80defe3a?md=b84e96ee424546b5bde2267d06adac32

Outcome: When you're done: you'll have a free list of real companies in one market, filtered to the ones that are growing, checked, and with a contact path, before you spend anything on paid data.

When you're done: you'll have a free list of real companies in one market, filtered to the ones that are growing, checked, and with a contact path, before you spend anything on paid data.

**What it does:** one page with every free or public source we use or recommend for building lists: open datasets, government registries, public directories and free APIs. Each row says what it gives, which play it feeds, how you get access, and the limits the source itself states. Then the exact query to run for the best ones.

**Who it's for:** you build your own lead lists and want to stop paying for data you can get free.

**Do this now:** open <https://data.colorado.gov/resource/4ykn-tg5h.json?$limit=5> in your browser. That is the live Colorado business registry, free, no account. If you see five companies, you can use every registry on this page the same way.

## The rule: growing companies first, free first

Two rules run this whole page.

* **Growing companies first.** Before you check anything else, filter for growth: hiring, new funding, new locations, new registrations, money spent on ads. A growing company has budget and a problem that just got bigger.
* **Everything is a waterfall.** Run the free source first. Only the rows the free source missed go to the next step, and only the rows that step missed go to a paid tool. You never pay to find something a free source already had.

## The sources, by job

Access: **no key** means open the link or call it. **Free key** means a free account or token. Limits are what the source itself states, quoted where they publish it.

### 1. Find companies

* **Overture Maps Places**: Link: <https://docs.overturemaps.org/guides/places/;> What it gives: Tens of millions of business places worldwide: name, category, website, phone, email, socials, address, a confidence score; Play it feeds: Local business lists by category and area, the free replacement for buying a Google Maps export; Access: No key (public download); Limits stated by the source: Licensed CDLA Permissive 2.0 and Apache 2.0 (see the attribution page). Overture says Places "is known to contain duplicates, a high junk rate, and low property completeness". Releases are kept public for 60 days at most, so save the files you use
* **State business registries (open data portals)**: Link: Colorado <https://data.colorado.gov/d/4ykn-tg5h,> New York <https://data.ny.gov/d/n9v6-gdp6,> Texas Comptroller <https://data.texas.gov/d/9cir-efmm,> Oregon <https://data.oregon.gov/d/tckn-sxa6;> What it gives: Every registered company in the state: legal name, address, status, entity type, formation date, registered agent (some states list officers); Play it feeds: Every company of a type in a state; new companies formed this month; Access: No key (free app token raises the limit); Limits stated by the source: Socrata (the portal software): without an app token you can be throttled by IP address. Colorado's terms require a disclaimer in any app that shows the data
* **Florida Sunbiz bulk files**: Link: Search "Sunbiz Data Downloads" on the Florida Division of Corporations site; What it gives: Every Florida corporation and LLC, with up to 6 officers per company; Play it feeds: Florida lists with listed officer names; Access: Free SFTP download (public login on their page); Limits stated by the source: The site blocks scripts on its web pages. Use the SFTP files it offers, not page scraping
* **City business licenses**: Link: Los Angeles <https://data.lacity.org/d/6rrh-rzua,> Seattle <https://data.seattle.gov/d/wnbq-64tb,> Chicago <https://data.cityofchicago.org/d/uupf-x98q,> San Francisco <https://data.sf.gov/;> What it gives: Licensed businesses in the city: name, address, NAICS code, location start date, sometimes a business phone; Play it feeds: New locations opening in a city; local lists by NAICS code; Access: No key; Limits stated by the source: Chicago's terms require their disclaimer text and an indemnity in any derived app. LA counts a business as "active" until the owner reports it closed
* **NPPES NPI Registry**: Link: API: <https://npiregistry.cms.hhs.gov/api-page,> full files: <https://download.cms.gov/nppes/NPI_Files.html;> What it gives: Every US healthcare provider and practice: name, address, phone, specialty, and the practice's authorized official (name, title, phone); Play it feeds: Clinics, dental, therapy, any healthcare list, with a named authorized official and title; Access: No key; Limits stated by the source: The API returns at most 200 results per call. CMS says an NPI "does not ensure or validate that the Health Care Provider is Licensed or Credentialed"
* **FMCSA Company Census**: Link: <https://data.transportation.gov/d/az4n-8mr2;> What it gives: Every USDOT-registered carrier: name, address, phone, email, company officers, fleet size, drivers; Play it feeds: Trucking, towing, logistics lists sized by fleet; Access: No key; Limits stated by the source: Contains personal data (officer names, cell phones, emails). Treat it with care
* **Texas TDLR license files**: Link: Field layout: <https://www.tdlr.texas.gov/dbproduction2/lrformat.txt;> What it gives: Licensed trades in Texas (A/C, electricians, barbers, cosmetology and more) with name, business name, phone, expiry; Play it feeds: Trade lists with a phone; licenses about to expire; Access: No key; Limits stated by the source: TDLR says the files are "updated everyday"
* **IRS Exempt Organizations list (EO BMF)**: Link: <https://www.irs.gov/charities-non-profits/exempt-organizations-business-master-file-extract-eo-bmf;> What it gives: Every US tax-exempt organization, by state; Play it feeds: Nonprofit lists, or a filter to remove nonprofits from a B2B list; Access: No key; Limits stated by the source: Cumulative file with "the most recent information the IRS has"
* **SAM.gov entity extracts**: Link: <https://open.gsa.gov/api/sam-entity-extracts-api/;> What it gives: Companies registered to sell to the US government: name, address, NAICS codes; Play it feeds: Government contractor lists; Access: Free key (SAM.gov account); Limits stated by the source: Monthly files, made on the first Sunday of each month. The page has an API key rate-limit section
* **US Census County Business Patterns**: Link: <https://www.census.gov/programs-surveys/cbp.html;> What it gives: How many establishments of each NAICS code exist per county, and their size; Play it feeds: Sizing a market before you build the list; Access: Free key for the API (https://api.census.gov/data/key\_signup.html); no key on <https://data.census.gov/;> Limits stated by the source: Counts only, no company names
* **Google Maps (via the Scraper Pack `gmaps` tool)**: Link: See [Scraper Pack](#/l/38a9fc6697); What it gives: Businesses for a search in a city: name, category, phone, website, rating, reviews; Play it feeds: Local business lists; Access: No key; Limits stated by the source: Google's Maps terms say you may not "mass download or create bulk feeds of the content". Keep runs small and read <https://www.google.com/help/terms_maps/>
* **Clutch, ThomasNet, Apple App Store, Google Play, Steam (via the Scraper Pack)**: Link: See [Scraper Pack](#/l/38a9fc6697); Apple's API: <https://performance-partners.apple.com/search-api;> What it gives: Agencies (Clutch), manufacturers (ThomasNet), app makers (App Store, Google Play), game studios (Steam); Play it feeds: Lists of agencies, manufacturers, software and game companies; Access: No key; Limits stated by the source: Apple: "limited to approximately 20 calls per minute". The Scraper Pack README says to respect each site's terms and keep the default delay. Read each site's terms before a big run

### 2. Find growth signals (do this before anything else)

* **Company job boards (Greenhouse, Lever, Ashby, SmartRecruiters, Recruitee)**: Link: <https://developers.greenhouse.io/job-board.html,> <https://github.com/lever/postings-api,> <https://developers.ashbyhq.com/docs/public-job-posting-api,> <https://developers.smartrecruiters.com/docs/posting-api,> <https://docs.recruitee.com/reference/offers;> What it gives: Every open role a company posts on its own careers board, with title, team, location; Play it feeds: Hiring signal: a job post is budget already approved. Catches roles that never reach LinkedIn; Access: No key; Limits stated by the source: These are the boards' public posting APIs. Use the company's own board name (slug)
* **SEC EDGAR**: Link: <https://www.sec.gov/search-filings/edgar-application-programming-interfaces;> What it gives: Public company filings, ticker, revenue and net income from filings; Play it feeds: Public company check; growth from filed revenue; Access: No key ("do not require any authentication or API keys"); Limits stated by the source: Max 10 requests per second, and you must declare a User-Agent with your company name and email (https://www.sec.gov/os/accessing-edgar-data)
* **Google Ads Transparency Center**: Link: <https://adstransparency.google.com/;> What it gives: Who runs Google ads, their ads, formats, first and last date seen; Play it feeds: Ad spend signal: they pay for growth now; Access: No key (browse); Limits stated by the source: Google publishes no API for it. The Free Enrichment API README says its `ads` lookup uses an undocumented Google endpoint that can break without warning
* **Meta Ad Library**: Link: Search "Meta Ad Library" (it is linked from the footer of facebook.com); What it gives: Every Facebook and Instagram ad a page runs or ran, with copy, creative, start date and platforms. No spend, no impressions; Play it feeds: Ad spend signal for B2C and local businesses; Access: No key, no login to browse; Limits stated by the source: Use browser automation only with Meta's express written permission (https://www.facebook.com/apps/site\_scraping\_tos\_terms.php). Otherwise browse by hand
* **New registrations in state registries**: Link: Same registry links as above; What it gives: Companies formed since a date; Play it feeds: New business signal: a new company needs everything (insurance, bookkeeping, payroll, a website); Access: No key; Limits stated by the source: Same as the registries above
* **New locations in city license data**: Link: Los Angeles <https://data.lacity.org/d/6rrh-rzua> (field `location_start_date`); What it gives: Businesses that opened a new location since a date; Play it feeds: New location signal; Access: No key; Limits stated by the source: Same as city licenses above
* **USASpending**: Link: <https://api.usaspending.gov/docs/endpoints;> What it gives: Federal contract awards: who won, how much, when, under which NAICS code; Play it feeds: Just won a government contract and now has to deliver; Access: No key; Limits stated by the source: See the endpoint docs
* **Product Hunt**: Link: <https://api.producthunt.com/v2/docs;> What it gives: Daily product launches with maker and website; Play it feeds: Just launched: product live, no buyers yet; Access: Free developer token; Limits stated by the source: Product Hunt says the API "must not be used for commercial purposes". For business use they ask you to contact them first (address on that page). Browsing the site by hand is fine
* **Steam upcoming games (via the Scraper Pack `steamdb` tool)**: Link: See [Scraper Pack](#/l/38a9fc6697); What it gives: Games about to launch and the studio behind each; Play it feeds: Studios about to launch need marketing, QA and community help; Access: No key; Limits stated by the source: Respect the sites' terms and keep the default delay

### 3. Verify and enrich (on the domains you kept)

* **RDAP**: Link: <https://about.rdap.org/;> What it gives: Domain registration date, registrar, nameservers; Play it feeds: Domain age: drop parked or brand-new spam domains; Access: No key; Limits stated by the source: None stated for the rdap.org redirect service
* **DNS MX records**: Link: Any DNS lookup, or `POST /enrich/dns` in the [Free Enrichment API](#/l/f3bb168b7e); What it gives: Email provider (Google, Microsoft, other), SPF, DMARC; Play it feeds: Split sends by provider; drop domains with no mail; Access: No key; Limits stated by the source: None
* **MX Gateway Detector**: Link: See [MX Gateway Detector](#/l/2e79630a50); What it gives: Security gateway in front of the mailbox (Proofpoint, Mimecast, Barracuda) and how strict it is; Play it feeds: Skip or reroute domains that will eat cold email; Access: No key; Limits stated by the source: Only public DNS lookups
* **Certificate Transparency (crt.sh, Cert Spotter)**: Link: <https://crt.sh/,> <https://sslmate.com/ct_search_api/;> What it gives: Subdomains a company has issued certificates for; Play it feeds: New app or product subdomains; is the site real; Access: No key (Cert Spotter: free account); Limits stated by the source: Cert Spotter: a limited number of queries per hour without an account, "Free for 100 queries / hour" with one
* **Internet Archive Wayback (CDX)**: Link: <https://github.com/internetarchive/wayback/tree/master/wayback-cdx-server;> What it gives: First date the site was crawled; Play it feeds: Real business age; Access: No key; Limits stated by the source: None stated
* **GitHub API**: Link: <https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api;> What it gives: Company GitHub org, public repos, followers; Play it feeds: Software companies: is there a real engineering team; Access: No key (free token raises the limit); Limits stated by the source: 60 requests per hour without a token, 5,000 per hour with a free personal token
* **The company's own website**: Link: The domain itself, or `POST /enrich/schema` and `/enrich/sitemap` in the [Free Enrichment API](#/l/f3bb168b7e); What it gives: What the homepage says about the company, social links, pricing, careers and login pages; Play it feeds: Confirm the industry; spot SaaS (login page) and hiring (careers page); Access: No key; Limits stated by the source: The site's own robots.txt and terms
* **LinkedIn company page (via the Free Enrichment API `linkedin` lookup)**: Link: See [Free Enrichment API](#/l/f3bb168b7e); What it gives: Employee count, industry, HQ, founded year; Play it feeds: Size filter; Access: No key; Limits stated by the source: LinkedIn's User Agreement section 8.2 says not to use "software, devices, scripts, robots or any other means or processes" to scrape the Services, or "bots or other unauthorized automated methods". Read <https://www.linkedin.com/legal/user-agreement> and decide before you run it at volume

### 4. Find contact paths

* **The company's homepage and contact page**: Link: The domain itself; What it gives: Published emails, phone, contact form, team page names; Play it feeds: First contact path for every row, before any paid finder; Access: No key; Limits stated by the source: The site's robots.txt and terms
* **NPPES NPI Registry**: Link: <https://npiregistry.cms.hhs.gov/api-page;> What it gives: The authorized official's name, title and phone for each healthcare organization; Play it feeds: The listed authorized official and title for a clinic; Access: No key; Limits stated by the source: 200 results per call
* **State registry officer fields**: Link: Florida Sunbiz files (up to 6 officers), Oregon <https://data.oregon.gov/d/tckn-sxa6> (authorized representative names); What it gives: Officer and representative names; Play it feeds: Listed officers and authorized representatives for small businesses; Access: No key; Limits stated by the source: Many registered agents are agent services, not owners. Drop those
* **FMCSA Company Census**: Link: <https://data.transportation.gov/d/az4n-8mr2;> What it gives: Officer names, phone, email for carriers; Play it feeds: Listed officer contacts for trucking and towing; Access: No key; Limits stated by the source: Personal data. Use only for your own outreach and honor opt-outs
* **City license data with phones**: Link: Seattle <https://data.seattle.gov/d/wnbq-64tb> (`business_phone`); What it gives: Business phone per license; Play it feeds: Call or text-first plays for local businesses; Access: No key; Limits stated by the source: Same as city licenses above
* **Google Play developer details (via the Scraper Pack `googleplay` tool)**: Link: See [Scraper Pack](#/l/38a9fc6697); What it gives: Developer website and support email; Play it feeds: App makers; Access: No key; Limits stated by the source: Keep the default delay or you get blocked

## How to run the top sources

Copy each command, replacing marked placeholders such as `{name}` with your value. Keep JSON object braces and the other command syntax unchanged.

### Overture Maps: local businesses with a website, in one area

Install DuckDB (https://duckdb.org/docs/installation/), run `duckdb`, then paste this. It is the query I ran on 2026-10-21: it wrote 253 roofing companies in the Austin, TX area, all with a website, to a CSV, in a few seconds, for free.

Copy

```
INSTALL httpfs; LOAD httpfs; SET s3_region='us-west-2';
COPY (
  SELECT names.primary AS name, taxonomy.primary AS category,
         websites[1] AS website, phones[1] AS phone,
         addresses[1].locality AS city, addresses[1].region AS state, confidence
  FROM read_parquet('s3://overturemaps-us-west-2/release/2026-10-21.0/theme=places/type=place/*')
  WHERE taxonomy.primary = 'roofing'
    AND bbox.xmin BETWEEN -98.0 AND -97.5
    AND bbox.ymin BETWEEN 30.1 AND 30.5
    AND confidence >= 0.77
    AND operating_status IS DISTINCT FROM 'permanently_closed'
    AND len(websites) > 0
) TO 'austin-roofers.csv' (HEADER);
```

* **Change the release** to the newest one on <https://docs.overturemaps.org/release-calendar/> (old releases are removed after 60 days).
* **Change the area:** `bbox.xmin` is longitude (west to east), `bbox.ymin` is latitude (south to north). Get the numbers for your city by right-clicking it in any map.
* **Find the category name:** swap the `WHERE taxonomy.primary = ...` line for `WHERE taxonomy.primary ILIKE '%{word}%'` and `SELECT taxonomy.primary, count(*) ... GROUP BY 1` to see the names Overture uses.
* **No SQL?** `pip install overturemaps`, then `overturemaps download --bbox={west},{south},{east},{north} -f geojson --type=place -o places.geojson`.

### State registry: companies formed since a date

Colorado, companies formed after 1 October 2026 and in good standing. On 2026-10-21 this matched 9,092 companies.

Copy

```
curl -G "https://data.colorado.gov/resource/4ykn-tg5h.csv" \
  --data-urlencode "\$where=entityformdate > '{2026-10-01}' AND entitystatus = 'Good Standing'" \
  --data-urlencode "\$limit=50000" -o co-new-companies.csv
```

The same pattern works on every Socrata portal. Swap the dataset and the date field:

* Texas Comptroller: `https://data.texas.gov/resource/9cir-efmm.csv`, field `sos_charter_date`.
* Los Angeles new locations: `https://data.lacity.org/resource/6rrh-rzua.csv`, field `location_start_date` (2,231 new locations since 1 September 2026, counted on 2026-10-21).
* Count before you download: add `--data-urlencode "\$select=count(*)"` and use `.json`.
* Your state is not here? Search <https://catalog.data.gov/> for "business entities" or "business licenses" plus your state or city.

### NPI Registry: healthcare practices with an authorized official's name

Copy

```
curl "https://npiregistry.cms.hhs.gov/api/?version=2.1&taxonomy_description={dentist}&city={AUSTIN}&state={TX}&enumeration_type=NPI-2&limit=200"
```

`NPI-2` means organizations. Each result has the practice address and phone and an `authorized_official_first_name`, `_last_name`, `_title_or_position` and `_telephone_number`. Add `&skip=200` for the next page.

### Company job boards: who is hiring, from their own careers page

Find the board name in the company's careers page link (for example `boards.greenhouse.io/{name}` or `jobs.lever.co/{name}`), then:

Copy

```
curl "https://boards-api.greenhouse.io/v1/boards/{name}/jobs"
curl "https://api.lever.co/v0/postings/{name}?mode=json"
curl "https://api.ashbyhq.com/posting-api/job-board/{name}"
curl "https://api.smartrecruiters.com/v1/companies/{name}/postings"
```

For a whole list of domains, skip the guessing: the [Free Enrichment API](#/l/f3bb168b7e) `POST /enrich/hiring` checks all five boards for you and returns the board, job count and sample titles. The [Scraper Pack](#/l/38a9fc6697) runs it over a file: `docker compose run --rm scrape enrich --input /out/domains.txt --endpoint hiring`.

### SEC EDGAR: is it public, and what did it file

Always send your own name and email as the User-Agent. SEC requires it.

Copy

```
curl -A "{Your Company} {you@yourdomain.com}" "https://www.sec.gov/files/company_tickers.json" -o tickers.json
curl -A "{Your Company} {you@yourdomain.com}" "https://data.sec.gov/submissions/CIK{0000320193}.json"
```

The first file maps every ticker to its CIK number. The second gives that company's filings. CIK is 10 digits, padded with zeros. In the Free Enrichment API, set `SEC_USER_AGENT` in `.env` and call `POST /enrich/sec`.

### Ads: who is paying for growth right now

* **Google:** open <https://adstransparency.google.com/> and search the company or domain. For a list, `POST /enrich/ads` in the [Free Enrichment API](#/l/f3bb168b7e) returns `running_ads` and the first and last date seen.
* **Meta:** open the Meta Ad Library, pick your country and "All ads", search a keyword, and note the advertisers. Use browser automation only with Meta's express written permission; otherwise browse by hand (see the table).

### USASpending: who just won a government contract

Copy

```
curl -X POST "https://api.usaspending.gov/api/v2/search/spending_by_award/" \
  -H "content-type: application/json" \
  -d '{"filters":{"award_type_codes":["A","B","C","D"],"time_period":[{"start_date":"{2026-09-01}","end_date":"{2026-10-20}"}],"naics_codes":{"require":["{541512}"]}},"fields":["Recipient Name","Award Amount","Start Date"],"limit":100,"page":1}'
```

`A` to `D` are contract award types. Change the NAICS code to your buyer's industry.

### Domain checks in one minute

Copy

```
curl -sL "https://rdap.org/domain/{stripe.com}"
curl "https://web.archive.org/cdx/search/cdx?url={stripe.com}&limit=1&output=json"
curl "https://crt.sh/?q=%25.{stripe.com}&output=json&exclude=expired"
```

Registration date, first crawl date, subdomains. For many domains at once use the [Free Enrichment API](#/l/f3bb168b7e) `POST /enrich/company`, which runs all of these plus DNS, GitHub, hiring, SEC and ads in one call.

### Census: how big is the market before you build it

Get a free key at <https://api.census.gov/data/key_signup.html,> then:

**Key safety:** Run this command on your own machine, never a shared server. Never put the key in a chat. Paste it into this hidden Bash or zsh prompt; in PowerShell, use `Read-Host -AsSecureString` instead. The command here uses Bash or zsh.

Copy

```
printf 'Census API key (input hidden): ' >&2
IFS= read -rs CENSUS_API_KEY
printf '\n' >&2
export CENSUS_API_KEY
```

Copy

```
curl "https://api.census.gov/data/2023/cbp?get=NAICS2017_LABEL,ESTAB,EMP&for=county:*&in=state:{48}&NAICS2017={238160}&key=$CENSUS_API_KEY"
```

`ESTAB` is the number of establishments, `EMP` the employees. No key? Search the same NAICS code on <https://data.census.gov/.>

## The waterfall: free first, paid only for the misses

This is the order I run. Each step only gets the rows the step before could not fill.

* **1**: Job: Find companies; Use: Overture, registries, city licenses, NPI, FMCSA, then the [Scraper Pack](#/l/38a9fc6697) for directories; Cost: Free
* **2**: Job: Keep the growing ones; Use: Job boards, new registrations, new locations, ads, contract awards; Cost: Free
* **3**: Job: Verify; Use: [Free Enrichment API](#/l/f3bb168b7e) (age, DNS, size, website), [MX Gateway Detector](#/l/2e79630a50); Cost: Free, runs on your computer
* **4**: Job: Contact path; Use: Homepage and contact page, NPI officials, registry officers, license phones; Cost: Free
* **5**: Job: Only the misses; Use: [RapidAPI scrapers](#/l/9579a645ba): Maps Data for local businesses the free sources missed, google-search74 for facts the free lookups missed; Cost: Cheap, pay per call
* **6**: Job: Only the people still missing an email; Use: Your paid email finder, cheapest first, stop at the first valid result; Cost: Most expensive, so it gets the fewest rows

Why it pays: in our own test (July 2026), scraping the homepage and contact page found about 80% of company contact emails. On newly funded and Product Hunt companies, our own scraping covered 88% of rows, against 40% and 14% from two paid data providers. The paid step is for the leftovers, not the whole list.

## Example: same market, two ways

**WEAK: "buy a list of roofers in Austin"**

You pay for every row, including closed businesses and parked domains, and you still do not know who is growing.

*Caption: you paid for every row before you knew which ones matter.*

**GOOD: free first, growth first**

1. Overture query above: 253 Austin-area roofing companies with a website, free.
2. Free Enrichment API `ads` and `hiring` on those domains: keep the ones running Google ads or hiring.
3. RDAP and DNS: drop dead and parked domains. MX Gateway Detector: route Proofpoint and Mimecast domains to another channel.
4. Homepage and contact page for an email and a published contact name and role.
5. Only the rows still missing an email go to a paid finder.

*Caption: you pay only for the few rows the free steps could not fill, and every row is a growing company.*

## Common mistakes

Mistake, then What good looks like

* **Paying for a list first**: Run steps 1 to 4 free, then pay only for the misses
* **Trusting Overture's category as the final label**: In our own October 2026 test on 1,000 Overture websites, Overture's category matched the reference label 73% of the time. Use it as a first filter, then confirm the industry from the homepage
* **Sending to every website in an open dataset**: In the same test about 14% of listed domains were dead and about 4% parked or hijacked. Run RDAP, DNS and a homepage check before any paid step
* **Using an old Overture release in a script**: Releases disappear after 60 days. Read the release calendar and save the files you use
* **Mixing OpenStreetMap places into your business list**: OpenStreetMap is licensed ODbL. Its own guidelines say adding OSM places to a list you share or sell can put that list under the same license (https://www.openstreetmap.org/copyright). Use Overture for places
* **Using Product Hunt's API for client work**: Its docs say the API "must not be used for commercial purposes". Ask them first, or browse by hand
* **Scraping Meta, LinkedIn or Google Maps at volume**: Each states a restriction (see the tables). Read their terms, keep volume low, or use the free open data instead
* **Hitting SEC without a User-Agent**: You get blocked. Send your company name and email, stay under 10 requests per second
* **Treating a registry row as a live business**: Registries list companies that never closed on paper. Confirm with a working website or a current license

## Post it

Share the free source that worked for your market in the Legion community, so the next member starts there.

Copy

```
Market: {who you're going after}
Free source: {name and link}
Query I ran: {paste it}
What I got: {rows, and how many were growing}
Where I'd like feedback: {one question}
```

## Before you build a list

* **Growth first:** pick the growth signal (hiring, new company, new location, ads, contract win) before you pull a single row.
* **Free first:** run the free source for your market before you open a paid tool.
* **Read the terms:** check the limits column for the source and respect it.
* **Small first:** pull 5 to 20 rows, check them by hand, then run the full query.
* **Check before you pay:** dead domain, parked domain, security gateway, no mail. Drop them before any paid step.
* **Keep personal data careful:** officer names, cell phones and personal emails are personal data. Use them only for your own outreach and honor every opt-out.

## Related

* [Free Enrichment API](#/l/f3bb168b7e) - the free lookups on your own computer
* [Scraper Pack](#/l/38a9fc6697) - free directory scrapers that write a CSV
* [MX Gateway Detector](#/l/2e79630a50) - check the mailbox before you send
* [RapidAPI scrapers](#/l/9579a645ba) - the cheap paid step for the misses

Stuck? Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

## Agent prompt

Paste this into Claude Code:

Copy

```
Build me a free lead list using the Legion "Free data sources" lesson. My market: {who I sell to}, in {city or state}.
1. Pick the best free source from the lesson for this market (Overture Maps, a state or city open data portal, the NPI Registry, FMCSA, or a Scraper Pack tool) and tell me why in one line.
2. Run it with a 20-row limit first and show me the rows. Then run the full query and save a CSV.
3. Keep only growing companies: check hiring on their job boards, new registrations or new locations by date, and Google ads, using free sources only.
4. Drop dead and parked domains (RDAP and DNS) before anything else.
5. Find a contact path from free sources (homepage, contact page, registry officers, NPI officials).
6. Tell me how many rows are still missing an email. Do not call any paid API.
Respect each source's stated limits: SEC needs a User-Agent with my name and email and max 10 requests per second; do not use the Product Hunt API for commercial work; do not scrape Meta, LinkedIn or Google Maps at volume. Never print or log any key.
```

### Legion Content System

Lesson id f20007e445. Source: https://www.skool.com/legion/classroom/80defe3a?md=b9e37c6cd1e24148a275b319a346bacf

Outcome: Legion Content System copies your website's look and learns your voice from your own posts.

Legion Content System copies your website's look and learns your voice from your own posts.

**Repo:** <https://github.com/JoinLegion/legion-content-system>

### Instant Quote (Agency Tools)

Lesson id 0277be05a2. Source: https://www.skool.com/legion/classroom/80defe3a?md=96799779d331406ca05b7c724323f567

Outcome: Library

*(Community post: text pulled from the page, including comments.)*

Library

0%

[<https://www.skool.com/legion/classroom/80defe3a?md=27d30925a2884ca6a369f2dc0af06116>]

Library: start here

Legion Toolkit

[<https://www.skool.com/legion/classroom/80defe3a?md=81d0ea4c7e574d3f8c85e832e1eeac5c>]

Legion Toolkit: start here

[<https://www.skool.com/legion/classroom/80defe3a?md=30e0c40bdd934b3eb7d82115b71e6272>]

Legion Toolkit - Secrets CLI

[<https://www.skool.com/legion/classroom/80defe3a?md=e71d6b1d743342208285d006b8816173>]

Code Mode MCP (one-tool)

[<https://www.skool.com/legion/classroom/80defe3a?md=2b908fff308247dc8300bb1bf7892387>]

LLM Batch Runner

[<https://www.skool.com/legion/classroom/80defe3a?md=792a02c202004a899a98c06264b5a591>]

Free Enrichment API

[<https://www.skool.com/legion/classroom/80defe3a?md=f17658aab25d4a81823479e0ecec16cb>]

MX Gateway Detector

[<https://www.skool.com/legion/classroom/80defe3a?md=c52c9bfb32bc49a9a8f655e5a37d4632>]

FastReply

[<https://www.skool.com/legion/classroom/80defe3a?md=e9be8d2bbff94c9d8b6230cea57b8606>]

Knowledge Graph

[<https://www.skool.com/legion/classroom/80defe3a?md=a5af058eda194d819f169c37c70633a7>]

Code Mode MCP Server

[<https://www.skool.com/legion/classroom/80defe3a?md=1bd122d5cf8140fc803eba22d5184a3f>]

Bison Autopilot

[<https://www.skool.com/legion/classroom/80defe3a?md=ab79b0cadb7c422b895a835927433f89>]

Agent Fleet

[<https://www.skool.com/legion/classroom/80defe3a?md=8b08b533cd3b4cf39848f06d76b76618>]

Twenty CRM

[<https://www.skool.com/legion/classroom/80defe3a?md=a6f41a854a2b4a2e9eed3c6530f72794>]

Scraper Pack

[<https://www.skool.com/legion/classroom/80defe3a?md=a8da902d542c4e10bba0fec5269ec44e>]

Supabase on Railway

[<https://www.skool.com/legion/classroom/80defe3a?md=d025e5ee15a04123829738aaee409c27>]

Dev Skills

[<https://www.skool.com/legion/classroom/80defe3a?md=5f35dfd30f0440aabd66b2d8a64ea18f>]

Infra Kit

[<https://www.skool.com/legion/classroom/80defe3a?md=0690af0a72b04ad4bb29dc43c8e001fb>]

RapidAPI scrapers

[<https://www.skool.com/legion/classroom/80defe3a?md=b84e96ee424546b5bde2267d06adac32>]

Free data sources

[<https://www.skool.com/legion/classroom/80defe3a?md=b9e37c6cd1e24148a275b319a346bacf>]

Legion Content System

[<https://www.skool.com/legion/classroom/80defe3a?md=96799779d331406ca05b7c724323f567>]

Instant Quote (Agency Tools)

[<https://www.skool.com/legion/classroom/80defe3a?md=f3c5e9786b2945ddb0590a57e538a69e>]

Legion HQ

[<https://www.skool.com/legion/classroom/80defe3a?md=7597e9e7ec394079bdbc038f67f0d6bb>]

Agent Box

Playbooks

GTM messaging

Validated offers

Deliverability Masterclass

AEO masterclasses

Agency scaling depth

Instant Quote (Agency Tools)

0:25

Instant Quote divides customer value by cost to win, then adds your stack costs.

Repo:

[<https://github.com/JoinLegion/agency-tools>] <https://github.com/JoinLegion/agency-tools>

[<https://www.skool.com/discovery>]

[<https://www.skool.com/legion>]

[<https://www.skool.com/the-war-room-6070>]

Instant Quote (Agency Tools) - Library · /Legion: Cold Email + GTM + AI

### Legion Toolkit - Legion HQ

Lesson id d1c7fc4d57. Source: https://www.skool.com/legion/classroom/80defe3a?md=f3c5e9786b2945ddb0590a57e538a69e

Outcome: When you're done: Legion HQ will be running on http://localhost:3000 with your own EmailBison campaigns in it, and you'll know which page answers which question about your agency.

When you're done: Legion HQ will be running on <http://localhost:3000> with your own EmailBison campaigns in it, and you'll know which page answers which question about your agency.

**Do this now:** open the live demo at <https://legion-agency-demo.leadgrowai.workers.dev.> It is a made-up agency and nothing is saved, so click anything. Then start at "Install it".

**What it does:** turns your MRR goal into a daily to-do list: which client to raise, which to fire, which to upsell and who to call this week, with the numbers behind each one.

**Who it's for:** you run an agency, you send from EmailBison, and you want one screen that says what to do today to reach your MRR goal.

**Repo:** <https://github.com/JoinLegion/legion-agency> (access opens when your members GitHub invite arrives)

It runs on your own Supabase, or fully on your own computer with Docker. Your data never leaves your setup.

## Show me

![Legion HQ Home on the made-up demo agency: MRR against the goal, today's actions, your Legion tools and where MRR goes with no new clients](img/e01aa1d2/2928c7ddb55240fcbdf9a23591208c46.webp)

Legion HQ Home on the made-up demo agency: MRR against the goal, today's actions, your Legion tools and where MRR goes with no new clients

Home shows your MRR against your goal, today's actions, your Legion tools and where MRR goes if you sign no new clients.

![Legion HQ Today on the made-up demo agency: calls to book this week, each with its reason and a book-by date, then today's moves with Done and Not done](img/e01aa1d2/665e8988cacb4bb0a056a289f1a98305.webp)

Legion HQ Today on the made-up demo agency: calls to book this week, each with its reason and a book-by date, then today's moves with Done and Not done

Today lists the calls to book this week, each with its reason and a book-by date, then today's actions to check off as done or not done.

## What it answers

* **Am I on track for my MRR goal?** Home. MRR against the goal, and where MRR goes with no new clients.
* **What do I do today, and who do I call this week?** Today. Actions with targets, checked in as done or not done, and calls to book this week.
* **Which clients earn me the least per hour?** Clients and Firing. Retainer against hours, against your minimum hourly rate.
* **Who do I fire, and when?** Firing. A 3-step firing ladder with due dates, then a "Steps finished" card: give notice or log the reprice.
* **Who can pay more?** Upsells and raises. Raise signals with the ask (now, ask for, what it adds a year), add-on offers ranked by return, and Buy clicks to follow up.
* **Is outreach working?** Campaigns. 90 days of sends, replies and positive rate per campaign, with a one-line fix on bad ones.
* **Who do I ask for a referral or review?** Referrals and reviews. Every active client 60+ days in that you haven't asked in 90 days.
* **Can my team carry the goal?** Accountability. Hours needed against hours you have, and this week's committed targets.

**The client view.** Each client gets a private link showing their last 90 days: revenue from your work, what they paid, the return, their funnel with the weakest step marked, and add-ons they can buy in one click. Every Buy click shows up on your Upsells page.

## What you need first

* **Node 22.7 or newer and pnpm 10.**
* **An EmailBison API key.** It is the one required connection.
* **A Supabase account.** Use a new, empty project: setup refuses to go on if the database already has a user.
* **Or Docker instead of Supabase,** if you want everything on your own computer (see "Everything on your computer" below).
* **The GitHub command line tool, `gh`**, logged in to the account that got your members invite.

Docker is optional on the Supabase route: setup can run Twenty CRM with it.

## Install it

1. **Clone the repo and run setup.**

Copy

```
If `git clone` asks for a login, use `gh repo clone JoinLegion/legion-agency` instead, then `cd legion-agency`.

Type `pnpm run setup`, not `pnpm setup`. Plain `pnpm setup` is a pnpm built-in and never reaches this script.

1. **Answer the prompts.** Setup logs in to Supabase (it asks once for a personal access token if the Supabase CLI is not logged in), lets you pick or create a project, makes the tables, then asks for your email and password and creates your owner login. After that it turns sign-ups off and checks that a second sign-up is refused.

1. **Connect your tools one at a time.** EmailBison is required. Twenty, Stripe and Cal.com are optional; leave one blank to skip it. Each key is typed hidden, checked live with one read call, and only saved to `dashboard/.env.local` if it works. Then tick which EmailBison campaigns are your own outreach.

1. **Let it finish.** Setup pulls 90 days of data from every connected source and opens the dashboard at http://localhost:3000.

If a step fails, setup names it and prints the rerun command. Finished steps are remembered, so a rerun skips them.

## First win

1. **Fill in Settings first.** Until your agency numbers are set, the screens show `needs:` lines instead of guesses.
2. **Mark your campaigns.** On Campaigns, mark which are your own outreach and link the rest to their clients. Each sync links active and paused client campaigns by their EmailBison tag or name when it matches a client's name; fix the rest with the dropdown.
3. **Open Today.** Check off one action and book one of the calls it lists.

After that the dashboard re-syncs in the background every 6 hours while it is open.

## Add your other tools

The additional connections below are optional and read only. Every key stays in `dashboard/.env.local` on your machine, never in the database.

- **Deals:** Twenty CRM, or a CSV export from any CRM. Setup can run Twenty for you with Docker.
- **Stripe:** a restricted read-only key, then map each Stripe customer to a client on Settings.
- **Cal.com:** pick your sales event types; only bookings on those count.
- **Hours:** no API. Log them on the Hours page, or import a Toggl or Clockify CSV.

To add or change one later: `pnpm run setup --add bison`, `--add twenty`, `--add stripe` or `--add calcom`. Restart the dashboard afterwards so it reads the new key.

Setup also ends with an optional step that installs your other Legion tools, such as FastReply and Bison Autopilot. It needs `gh` logged in, and Docker for the tools that run as services.

## Everything on your computer

`pnpm run setup --local` needs Docker instead of a Supabase account. It runs the database, Twenty and the dashboard in Docker on your computer, and they start again by themselves when Docker starts. EmailBison, Stripe and Cal.com stay online services you connect to.

The trade-offs, from the README:

- Computer off or asleep means the dashboard is off and nothing syncs.
- Backups are yours. The README has the backup command; keep the file somewhere other than this computer.
- Hosted Supabase stays the default because your data stays safe if the laptop dies, is lost or its disk fills up.

## Read your numbers from scripts and AI tools

Settings > API access makes a key (shown once). Scripts and AI tools send it as a bearer token and read the same numbers the dashboard shows. `GET /api/v1` lists the endpoints. The API only reads, and revoking a key in Settings stops it at once.

## Why you can trust the numbers

- **Yours alone.** The first account is the owner and sign-ups lock after it.
- **Keys stay on the server.** API keys live in `dashboard/.env.local`, never in the database or the browser.
- **No guesses.** A number with missing inputs shows what it needs, not a made-up value.
- **Make it yours.** Hide pages, reorder Home, add your own offers, brand the client view.

## Honest notes

- So far it has been tested against a test database. The first member installs are the real check, so post what happened when you set it up.
- The raise ask is set to 20% more, rounded to 50. That is a starting assumption, not a Legion rule, and it is one setting to change.
- Asking for reviews: a public review invite never carries a reward. Rewarding only good reviews, or only asking happy clients, breaks review-site rules and the FTC's 2024 rule on fake and incentivized reviews.
- The README in the repo has every setup flag, the manual fallback and the full connection details.

## Related

- [Bison Autopilot](https://www.skool.com/legion/classroom/80defe3a?md=1bd122d5cf8140fc803eba22d5184a3f) - automations on the same EmailBison account.
- [FastReply](https://www.skool.com/legion/classroom/80defe3a?md=c52c9bfb32bc49a9a8f655e5a37d4632) - your reply inbox for the same EmailBison account.
- [Twenty CRM](https://www.skool.com/legion/classroom/80defe3a?md=8b08b533cd3b4cf39848f06d76b76618) - your own CRM for the deals Legion HQ reads.
- [Start here](https://www.skool.com/legion/classroom/80defe3a?md=81d0ea4c7e574d3f8c85e832e1eeac5c)

Stuck? Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

## Paste this into Claude Code

Open the `legion-agency` folder in Claude Code and paste:
```

Set up Legion HQ for me. Read README.md first and use pnpm run setup, not pnpm setup. Never show my API keys or my password; I will type them at the prompts myself. When it finishes, open <http://localhost:3000> and tell me what to fill in on Settings first.

Copy

### Legion Toolkit - Agent Box

Lesson id c283a1a3bf. Source: https://www.skool.com/legion/classroom/80defe3a?md=7597e9e7ec394079bdbc038f67f0d6bb

Outcome: When you're done: you'll have your own cloud computer where Claude Code and Codex, run inside tmux, keep working after you close your laptop.

When you're done: you'll have your own cloud computer where Claude Code and Codex, run inside tmux, keep working after you close your laptop.

**Do this now:** check you have Claude Code, `curl`, `jq` and `ssh`, then make a Hetzner Cloud account. Then follow "Install it" below.

**What it does:** a Claude Code plugin that makes, lists, resizes and deletes your agent box. The box is a server on your own Hetzner account: Ubuntu 24.04 with Claude Code, Codex, Docker, tmux, and a desktop with Google Chrome your agents can see and click. Say "make me an agent box called sam" and it installs itself in 5 to 8 minutes. New in version 2.0: each box can run its own small cluster, so your apps stay up, restart on their own and show on a private dashboard.

**Who it's for:** you give your agents long jobs (overnight research, long scrapes, an agent crew) and they stop every time you close the laptop.

**Repo:** <https://github.com/JoinLegion/agent-box>

Get the folder: access opens when your members GitHub invite arrives. `gh repo clone JoinLegion/agent-box` copies it to your computer.

## Show me

![Agent Box: you put in a box name and your own Hetzner API token, it makes a Hetzner server with only SSH open, installs Claude Code, Codex, Chrome and Docker, and gives your projects a public link with ship. You get your own box where agents keep working with your laptop closed, about 9 EUR a month](img/e01aa1d2/d1cddce82b8f4a5586ed2d9a23d35550.webp)

Agent Box: you put in a box name and your own Hetzner API token, it makes a Hetzner server with only SSH open, installs Claude Code, Codex, Chrome and Docker, and gives your projects a public link with ship. You get your own box where agents keep working with your laptop closed, about 9 EUR a month

Light version: IMG-T21-light.png. The diagram is from the repo's README. The steps below are the full lesson.

## What you need first

* **Tools on your computer.** Claude Code, `curl`, `jq` and `ssh`. Check jq with `jq --version`. Missing? `brew install jq` on a Mac, `sudo apt install jq` on Ubuntu or WSL.
* **Your computer.** Mac, Linux, or Windows with WSL2.
* **A Hetzner Cloud account** and an API token with Read & Write permission. The steps below show you how.
* **Agent plans.** A Claude plan for Claude Code, a ChatGPT plan for Codex, or both.
* **Time.** About 15 minutes the first time: 5 for the Hetzner account and token, 1 to make the box, then 5 to 8 while it installs itself. After that, a new box is one sentence.
* **Cost.** The plugin is free. Hetzner bills the box by the hour, about 9 EUR a month plus VAT for the default size. See "What it costs" below.

**Windows:** run everything in Ubuntu on WSL2, and keep the folder in your Linux home, not under `/mnt/c`.

**Not on Hetzner?** Agent Box makes Hetzner servers today. If you use DigitalOcean, Vultr, Linode, AWS or anything else, say which one in the Legion community and it gets built on request.

## Install it

Open a terminal in the agent-box folder.

1. **Install the plugin.**

Copy

```
claude plugin marketplace add ./
claude plugin install agent-box@agent-box
```

You should see `Successfully added marketplace: agent-box` and `Successfully installed plugin: agent-box@agent-box (scope: user)`. Keep the folder where it is (the plugin runs from it) and restart Claude Code.

1. **Make your Hetzner token.** Sign up at <https://accounts.hetzner.com/signUp> and open <https://console.hetzner.cloud.> Make a new project just for this and name it agent-box, so the token cannot touch any other server you have. Then go to Security, API tokens, Generate API token, with permission **Read & Write**. Hetzner shows it once.
2. **Save the token.** This line waits for you to paste, shows nothing while you do, writes a file only you can read, then prints `saved`:

Copy

```
mkdir -p ~/.config/agent-box && (umask 077 && printf 'Paste the token, then Enter: ' && read -rs t && [ -n "$t" ] && printf '%s\n' "$t" > ~/.config/agent-box/hcloud-token && echo saved)
```

Paste it in your own terminal. Never paste it into the chat.

1. **Check it without spending anything.**

Copy

```
DRY_RUN=1 ./deploy.sh test-box | jq -c '{name, server_type, location, labels}'
```

You should see:

Copy

```
{"name":"test-box","server_type":"cx33","location":"nbg1","labels":{"purpose":"agent-box","owner":"test-box"}}
```

**Easier way:** open the folder in Claude Code and say "set this up for me, read README.md first". It checks your tools, installs the plugin and walks you through the Hetzner token. You still paste the token in your own terminal, so it never goes through the chat.

## First win in under 15 minutes

1. **Make the box.** In Claude Code say "make me an agent box called sam" (use your own name). Claude tells you what it may cost, makes the server and waits for setup. Read the `Price:` line it prints.
2. **Wait for setup.** Claude does this for you. When it finishes, the box has run its own checks, and each line should say PASS. One INFO line about Flux and the dashboard is normal until you set up your cluster. Run `agent-box-check` on the box any time to see them again.
3. **Sign in to your agents.** Each one opens a link you finish in your browser.

Copy

```
ssh agent@<ip>
claude        # your Claude plan
codex         # your ChatGPT plan
```

1. **Keep them running with the laptop closed.** Start a tmux session on the box and run your agent inside it:

Copy

```
tmux new -s work       # start claude or codex here; press Ctrl+b, then d, to leave it running
tmux attach -t work    # next time you log in
```

Close the laptop. Next time you log in, `tmux attach -t work` shows where it got to.

## Things to say in Claude Code

* "make me an agent box called sam"
* "list my agent boxes"
* "make it bigger" (asks you first)
* "delete my agent box sam" (asks you first)
* "set up my cluster", then "deploy nginx on my box as hello"
* "open my dashboard"

Resize and delete only touch servers labeled as agent boxes.

## Plays to try

* **Account research while you sleep.** Copy a list up (`scp accounts.csv agent@<ip>:`), log in, run `tmux`, start `claude` and say "for each company in accounts.csv, open its website in Chrome and add a column with two lines on what they sell and who they sell to". Close your laptop. Next morning, `ssh agent@<ip>` and `tmux attach` shows where it got to.
* **Run your agent crew overnight.** Copy the [Agent fleet](#/l/ef7a581aba) folder up (`scp -r agent-fleet agent@<ip>:`) and follow its README on the box. Docker is already there.
* **Long scrapes off your laptop.** Run the [Scraper pack](#/l/38a9fc6697) on the box instead of your own computer.
* **Send a prospect a live demo.** Put a landing page or small app in a folder with a `compose.yaml`, then run `ship ~/demo` on the box. You get an HTTPS link you can paste into an email.

## Put a project online

On the box, a folder with a `compose.yaml` that publishes one port (for example `ports: ["8080:80"]`) goes online with one command:

Copy

```
ship ~/hello          # builds, starts, prints a public https link
ship ls               # what is running, with links
ship stop hello       # take it down (its Docker volumes stay)
```

Or ask your agent on the box to "ship this". It asks you first. A quick link changes when the tunnel restarts; `ship ls` shows the current one. For a fixed address on your own domain, see "How to use it" in the README.

## Keep an app running for good (your own cluster)

`ship` is for trying something fast: the app runs until you stop it. Put an app on your cluster instead and it stays up. It restarts on its own if it crashes, comes back after a reboot and shows on your dashboard. Every box made with version 2.0 or later has the cluster installed, and it costs nothing extra.

1. **Turn it on.** In Claude Code say "set up my cluster". It copies the dashboard to your box, then asks you to sign in to GitHub once. You do that part yourself: log in to the box (`ssh agent@<ip>`), run `gh auth login`, pick GitHub.com, HTTPS and the browser option, and enter the code it shows at <https://github.com/login/device.> Setup then finishes in a few minutes. It makes a private repo called `agent-box-apps` on your own GitHub that holds your list of apps. Change it and the box follows within a minute.
2. **Deploy an app.** Say "deploy nginx on my box as hello", "add a secret to hello" or "give hello a link". Or run it on the box: `box-app new hello --image nginx --port 80`.
3. **Open the dashboard.** On your computer run `ssh -N -L 8099:localhost:8099 agent@<ip>`, leave it open, and go to <http://localhost:8099.> You see every app, its health and recent deploys, with Restart, Sync and Pause buttons. The dashboard is never on the internet.

Public images like `nginx` just work. For images in a private GitHub registry, run `gh auth refresh -s read:packages` on the box, then `box-cluster init` again.

## Watch the agents use Chrome

The desktop is never on the internet. From your computer run `ssh -N -L 6080:localhost:6080 agent@<ip>`, then open <http://localhost:6080/vnc.html?autoconnect=1&resize=scale> and enter the desktop password, which `ssh agent@<ip> cat .vnc/password.txt` shows. Try asking an agent on the box: "open example.com in Chrome and tell me the title".

## What it costs

The plugin and everything on the box are free. Hetzner bills the server by the hour, up to a monthly cap, from the moment it exists until you delete it, even when it is switched off. Your Claude and ChatGPT plans are separate. Hetzner list prices before VAT, from the README:

* **Try it for a day, then delete** (cx33, 24 hours): about 0.35 EUR.
* **One box all month, the default** (cx33: 4 vCPU, 8 GB, 80 GB disk): 8.99 EUR a month.
* **Bigger box all month** (cx43: 8 vCPU, 16 GB, 160 GB disk): 16.49 EUR a month.
* **The small sizes are sold out, so it falls back** (cpx32: 4 vCPU, 8 GB, 160 GB disk): 35.99 EUR a month.

**Watch the price line.** The small sizes sell out. On a day Hetzner has none free, it moves on to the next option, and a cpx32 costs about four times as much as the default. What Hetzner charges your account can differ from these list prices, so go by the `Price:` line it prints. To cap it:

* Stay on the cheap size: `./deploy.sh sam cx33` (or tell Claude "only cx33") tries only cx33 and stops if none is free. Try again later.
* Got a cpx32 but wanted the 9 EUR size? Say "delete my agent box" (a few cents for the hours it ran), then try `./deploy.sh sam cx33` later.
* Delete the box when you stop using it. Switching it off does not stop the bill.

## Safe defaults

* **Your token stays on your computer,** in `~/.config/agent-box/hcloud-token`, readable only by you. It never goes through the chat.
* **Only SSH is open** to the internet, key login only. The desktop, Chrome and your Docker ports listen on the box itself; you reach them through an SSH tunnel or a `ship` link.
* **Agents on the box can do anything on it.** That is what lets them work alone. It also means a web page that tricks an agent could reach the whole box, so keep logins and data you cannot afford to lose off it. Anyone with your SSH key controls the box.
* **A `ship` link is public.** Anyone with it can open the project. Keep secrets in the project's `.env`, never commit it, and list it in `.dockerignore`.
* **Your work lives on the box's disk.** Deleting the box deletes it, so copy out what you want first (`scp -r agent@<ip>:~/project .`).

## Settings

* `./deploy.sh <name> [type] [location] [key.pub]`: by default it takes the cheapest free size of cx33, cx43 and cpx32 in Nuremberg (nbg1), Falkenstein (fsn1) or Helsinki (hel1), and your `~/.ssh` key (it makes one if you have none). A type or location you give replaces that list. Names are lowercase letters, numbers and hyphens.
* `DRY_RUN=1`: prints the request, creates nothing, needs no token.
* `FORCE=1`: makes a second agent box in the same Hetzner project (normally refused).
* `OWNER`: the owner label on the box. Defaults to your GitHub login, else your computer user name.

## Update to a new version

Get the latest copy of the folder (in your clone, `git pull`). Your token in `~/.config/agent-box/` stays. Then run this and restart Claude Code:

Copy

```
claude plugin marketplace update agent-box && claude plugin update agent-box@agent-box
```

Boxes you already have keep their setup; new boxes get the new one. The cluster needs a box made with version 2.0 or later.

## Common mistakes

* **`no Hetzner API token`:** save it with the line in step 3 of "Install it".
* **`Hetzner API error ... unauthorized`:** the token is wrong or Read only. Make a new Read & Write token and save it again.
* **`server create failed: Hetzner has none of [...] free`:** nothing free right now. Try later, or give a type and location: `./deploy.sh sam cx43 hel1`.
* **`Connection refused` or `Permission denied` right after making a box:** it is still starting. Try again in a minute.
* **A check shows FAIL:** run `agent-box-check` on the box after a minute. The setup log is `/var/log/agent-box-setup.log`.
* **Your agent stopped when you closed your laptop:** run it inside `tmux` (First win, step 4).
* **The skill does not show up:** restart Claude Code, and check `claude plugin list` shows `agent-box@agent-box` enabled.

## Honest notes

* Hetzner only today. Other providers get built when a member asks for one.
* Live test boxes passed every setup check before release. The one-time GitHub sign-in step of the cluster setup has not been run live yet; it is covered by tests. If you are first, post what happened.
* Setup installs the current version of each tool when the box is made, so two boxes made weeks apart can differ.
* Licensing: see TERMS.md in the repo. It comes as is, with no warranty.

## Agent prompt

Open the agent-box folder in Claude Code and paste:

Copy

```
set this up for me, read README.md first
```

Claude Code checks your tools, installs the plugin and walks you through the Hetzner token. You paste the token in your own terminal.

## Related

* [Agent fleet](#/l/ef7a581aba)
* [Scraper pack](#/l/38a9fc6697)
* [Start here](#/l/5168fa9c19)

Stuck? Ask in the Questions post in the Legion community. Say which tool you are installing, what you ran, and the last lines of the error.

## Group: GTM messaging


### GTM Messaging - Market segments

Lesson id b4a0170053. Source: https://www.skool.com/legion/classroom/80defe3a?md=60194dc13fc241a0b65295d0a4ba8bb6

Outcome: Who this is for: you know your market. You want to stop sending one message to all of it.

**Who this is for:** you know your market. You want to stop sending one message to all of it.

**What you'll have at the end:** a segment sheet for one market. Each segment has the data point that defines it, where you find it, what that group cares about, and the message change it earns.

**How you'll know it worked:** every segment on your sheet changes something in the copy. If two segments would get the same email, they're one segment.

The whole formula: send a specific message to a specific person in a specific market. Give it a specific unique mechanism - your way of doing it versus your competitors or the old way. Say it in the specific language of that market.

**Specific language creates trust.** It's a form of social proof. Walk into a restaurant in Greece as a foreigner and greet the owner in fluent Greek, and you're getting the best souvlaki in the house. Sound out of place in someone's inbox and you get the opposite - they don't trust you and you're in spam.

Segmenting is how you get there. You put yourself in the shoes of each part of the market, and AI and search get you there faster.

The filters everyone starts with are industry, headcount and title. A list built only on those gives the copy nothing specific to say. Split on things you can see in public that change how a company buys.

## The example we'll use

A software company selling to long-term care - nursing homes, senior care, skilled nursing. It tracks incidents like slips and falls and helps facilities report on them. US-wide.

I picked this one live on a show. I'd never touched the market before, so this is what walking into a market cold looks like.

## Step 1 - Don't trust how the company describes itself

The website says it's "an intelligence layer that sits on top of the software long-term care and skilled nursing operators already use."

Would you open an email to a care home owner with that? You wouldn't talk to anyone like that in real life.

Startups write their websites for investors, not buyers. Before Series C, a lot of them are pre-revenue, so the money comes from funding, not selling, and the site pitches funding. Use the site for facts. Get the language from the market.

One fact from the site matters more than the rest: what the company positions against. A named competitor, a legacy tool, a manual process, or doing nothing. If you know what a company positions against, you know the old way, the objection and the angle.

Then learn the insider language. When I worked up a campaign live for an aerospace simulation startup, the research turned up "static margin" and "FEM validation." Google them yourself until you understand them. Don't let AI make that call for you. Insider language is the only time I break out of a low reading level. "FEM validation timeline" works as a subject line because it reads like an internal email from their manager.

## Step 2 - Check how aware the market already is

Look for competitors. This company has them.

That tells you two things:

* **There's a real market** - people are competing for it
* **Buyers already know products like this exist** - you're not inventing a new category

When the market is aware, you don't have to poke the bear. Skip the curious, information-sharing opener like "how are you currently tracking fall rates?" Go to outcome-based messaging - what it does for them, not what it is.

No competitors, and buyers don't know the category yet? Then the curious opener earns its place.

Count the competitors and note how old each one is to decide what your outcome copy stresses. With few or young competitors, explain the problem and the new way. With many or old competitors, say why this is different from what buyers have or have been pitched. If competitors exist, lead with the outcome either way.

## Step 3 - Cut the market into segments

Start by breaking the market into types. Long-term care splits four ways:

* **US skilled nursing facilities**: Who pays attention to incidents: Administrator, Director of Nursing, MDS coordinator, regional VP of clinical; Why it matters for the pitch: Federal survey (F-tags), Five-Star rating, reimbursement
* **Ontario and Canadian long-term care homes**: Who pays attention to incidents: Administrator, Director of Care, falls program lead; Why it matters for the pitch: Ministry inspections and public reports, funding
* **Retirement homes and assisted living**: Who pays attention to incidents: Executive Director, Wellness or Care Manager; Why it matters for the pitch: Lighter regulation, family complaints, liability
* Multi-home operators **(chains, nonprofits, municipal homes)**: Who pays attention to incidents: VP Clinical Services, VP Quality, COO; Why it matters for the pitch: Seeing every home side by side

Selling only in the US? Drop the Ontario row.

Then split each type by service (long-term care only, long-term care plus retirement, or full campuses) and by the software they chart in (PointClickCare, MatrixCare, Yardi or other).

Every market has its own version of this. For the aerospace startup it was types of craft, types of parts, and whether a company designs and manufactures or only designs. Different components have different things that matter when you design them, so the campaigns get segmented by the components a company makes. The AS9100D aerospace quality certification on a company's site is one way to tell.

These are the cuts I'd make inside long-term care. Each one changes the message.

* **Investing vs not investing**: Why it changes the message: Growing companies spend on growth. Flat ones are cutting overhead. A company spending to grow wants to protect that spend, so a message about risk to what it's building lands differently there.; How you find it: Any two of: a blog post in the last 90 days, live ads in the Meta Ad Library or Google Ads Transparency Center, leadership hiring or new locations
* **Location count**: Why it changes the message: It changes who holds the budget, so it changes who you email. See below.; How you find it: Their locations page, chain fields in public records
* **For-profit vs nonprofit**: Why it changes the message: For-profit is owners, margins and portfolio growth, so you can make a money argument. Nonprofit, municipal and faith-based homes deal with boards, funding cycles and procurement rules, and care about compliance and funding.; How you find it: US: ProPublica Nonprofit Explorer (Form 990 filings) or the ownership type in CMS Provider Information. Canada: the CRA list of charities. Or a .org domain plus "non-profit" or "registered charity" on their site. Test it on 20 homes you already know first.
* **Skin in the game: specific hires**: Why it changes the message: A home with a legal team knows how bad slip-and-fall lawsuits get. Incident tracking is a no-brainer for them.; How you find it: Job posts, LinkedIn titles
* **Regulatory pressure**: Why it changes the message: If they get audited or answer to a governing body, that's a great reason to buy.; How you find it: ISO codes and certifications on the site, public inspection records
* **Public-record crisis**: Why it changes the message: Fines, accident rates, shutdown risk. These people are in crisis right now.; How you find it: Public inspection and incident databases
* **Time of year**: Why it changes the message: Slips and falls spike at certain times of year. Timing it right makes you sound like an insider.; How you find it: Seasonality in the incident data
* **What they already use**: Why it changes the message: "Integrates with your EHR" or naming their software is easier to say yes to.; How you find it: Their site, integrations pages, job posts

Investing vs not investing is the big one. I split every market I work on this way first. It shows you fast whether growth changes buying, or whether the pain is strong enough that they buy either way. That's skin in the game: they're already putting money, time or resources into something, so they care about it more.

One real example. A Reddit marketing client of ours went after companies that were actively posting blogs. Those companies already pay someone to write, so Reddit marketing fits right next to what they're investing in. A campaign that tied their blog content to that offer got about 3x the positive-reply rate of the general blog list. The blog filter alone showed no lift. The full breakdown is in Value-aligned targeting.

### Location count changes who you email

If a management company runs the operator, use the last row, whatever its home count.

* **1 home**: Who holds the budget: The home; Who you email: Administrator plus Director of Nursing
* **2 to 9 homes**: Who holds the budget: Owner, CEO or one clinical leader at head office; Who you email: VP or Director of Clinical, with the home's Director of Care as champion
* **10+ homes or a management company**: Who holds the budget: The parent; Who you email: VP Clinical Services, VP Quality or Risk, COO. Local Directors of Care are champions, not buyers.

That's a hypothesis. The split test is how you check it.

## Step 4 - Find segments the databases don't have

Apollo and ZoomInfo won't tell you which care homes are nonprofit, which companies blog every week, or who's certified to a standard. Search operators will.

* **Is this company actively blogging?** `site:theirdomain.com inurl:blog` - open the post and check its publish date. The date in a search result or the sitemap doesn't prove it went up recently.
* **Who integrates with a tool?** `site:zoominfo.com inurl:integrations` lists every ZoomInfo integration. If your product plugs into ZoomInfo, that list is a segment.
* **Who's certified or regulated?** Search their site for the ISO code that applies to the market. Companies put certifications all over their sites and PDFs so buyers can qualify them. I've qualified whole markets like PCB makers and companies with clean rooms this way.
* **Who's in trouble right now?** Public records. For US nursing homes, CMS publishes falls, inspection findings, ownership changes and staffing by facility. The falls-with-major-injury measure is a percentage of long-stay residents, not a count of falls. An inspection finding like F0689 (accident hazards and supervision) is a finding, not an incident count. In the email, name only the measure or finding the record shows.
* **Which roles only exist in this market?** Search for them, then work back to the companies. For the aerospace campaign, a profile keyword search for CFD engineer came back with 72,000 people and a lot of noise, teachers included. Searching it as a job title, with location narrowed, came back with 763.
* **Who's listed where the databases don't look?** Industry directories. A Canadian aerospace directory had 2,750 companies, and Thomasnet lists suppliers by type. Custom directories like these are really valuable. For local businesses like care homes, start the company list from Google Maps, by search term and city.
* **Who's buying right now?** RFPs on government contract sites, goals in SEC filings for public companies, patents, and open roles on careers pages. Hiring for a validation engineer was a signal for the aerospace startup.

Each data point costs a fraction of a cent, and you won't find it in Apollo or ZoomInfo. The best campaigns I've run started from a data advantage like this.

You don't have to write these. Have AI build the search, then paste it into Google yourself to check it. Some agent search tools ignore `site:` and minus signs.

Label every search TESTED once you've run it and checked what came back, and UNTESTED until then. Run the untested ones in Google before you build a list from them.

## Variables Worth Enriching

The data points you pull in step 4 become your variables. These are the details that let you talk in the language of the market. When you speak to someone in agriculture, you want to know what they grow and speak to it.

A few, by segment:

* **Uses a known system**: Variable: `{{ehrSystem}}`, the software they run on; What it lets you say: "Guessing you're charting in {{ehrSystem}}?"
* **Regulatory pressure**: Variable: `{{certification}}`, the standard they're held to; What it lets you say: "Guessing {{certification}} audits are on the calendar?"
* **Has a legal team**: Variable: `{{legalTitle}}`, the legal hire on their team; What it lets you say: "Guessing your {{legalTitle}} sees every fall report?"
* **Actively blogging**: Variable: `{{recentPostTopic}}`, what their latest post is about; What it lets you say: "Saw the post on {{recentPostTopic}} - guessing you're writing every week?"
* **Agriculture (a different market)**: Variable: `{{cropType}}`, what they grow; What it lets you say: "Guessing you're running mostly {{cropType}}?"

Say it in a curious tone: guessing you might be using X. When you're right, you sound like you know their world. When you're close, they correct you, and that's a reply.

Only use a variable you actually pulled for that company. A wrong guess from a bad source reads worse than no guess.

The full section, with which variables are worth the spend and how to pull them, is Variables Worth Enriching.

## Step 5 - Give each segment its own message

Take each pain point from your research and ask which segment it hits hardest.

* **For-profit**: What they care about: Revenue and margin; Message change: Lead with the money outcome. Make-money offers go first.
* **Has a legal team**: What they care about: Lawsuits, slow paperwork; Message change: "Is legal tired of finding out your fall rates at the end of the month?"
* **Regulatory pressure**: What they care about: Passing audits; Message change: Tie the outcome to the standard they're held to
* **Uses a known system**: What they care about: Not adding another tool; Message change: "It doesn't replace your EHR. It works with it."

Layer pain on top of the investing split and you get four messages:

* **Investing, high pain:** they're spending to grow and something threatens it. Lead with the inspection risk to the homes they're adding.
* **Investing, low pain:** time saved and one standard across homes as they grow.
* **Not investing, high pain:** survey readiness and avoiding the next finding.
* **Not investing, low pain:** lowest priority. Use it as the control group.

High pain means you can see it: recent inspection findings tied to falls or documentation, a low or falling star rating, reviews that mention falls.

Keep one line in the email for the segment. That's your segmentation line. It changes per segment and the rest of the email stays the same.

Two more things go into every segment's message:

* **Position against the old way.** You're always the new way. "Doesn't replace your EHR, it integrates with it" answers the first question they'd ask anyway.
* **Give them a risk reversal that fits the market** - a reason it's easy to say yes. Make it specific. Generic EHR reporting doesn't capture a facility's exact incident policy, so "aligns with your policy" is worth testing.

## Step 6 - Let your replies pick the next cut

Use this step once an offer is working. No validated offer yet? Run the offer test in Split testing first, then come back here.

Do this whole step by hand. Don't give replies, reply text, reply counts or anything pulled from them to an agent or AI.

Your replies show you the real segments. Your first cut is a guess. The market sorts itself by how it replies to your campaigns.

### Glean the list before the copy

When a campaign is working, figure out what's working about the list before you touch the copy:

* **Which job titles** respond to the offer?
* **What size** are the businesses?
* **Where** are they?
* **Which sub-segments** of the industry are they in?
* **Are they hiring?**
* **Was it someone newly hired?**

Then research each company that replied. Did they update their site recently? Start running ads? Adopt new tech? Is the company new or old? Recently funded?

Most of it is coincidence. When something keeps showing up, it's a pattern, and a pattern is your next segment and your next list filter. If half your list isn't replying positively at all, either take that part out or run a new experiment just for that segment.

One client had founders taking meetings and converting, while marketing managers didn't. So the next test asked the marketing manager to introduce us to the founder. We kept the list and changed the ask for the segment that wasn't converting.

Look across your signals and see which ones your positive replies came from. Those become your next campaign. The objections become your "without" lines and pre-objection handles, like "without changing your current workflow."

Write down the patterns you found, not the replies themselves, so the next campaign starts from them.

### One narrow test at a time

Build on what worked. Keep A as your source of truth and change one thing in B. Then the next test is another A/B, not a C/D.

Before you send:

* **Pick one variable.** For a segment test, keep the copy, offer, sender and send day identical.
* **Write a one-sentence hypothesis.** "Investing operators reply at a higher rate than non-investing operators to the same inspection-risk email."
* **Decide what counts as success, failure and inconclusive.**
* **Tag each contact with its segment inside one campaign.** Forty campaigns means forty places to update copy. One campaign with tags means one change, and you can still compare reply rates by tag.

The goal is to find out which segment replies. Don't assume it going in.

1. **Segment** - send the same working message and offer to the new segment your replies pointed at, like for-profit homes. Change only the audience.
2. **Segment message** - keep that segment fixed. Test a message built for it against the working message.
3. **Persona** - only once you know which segments and offers work. Inside the winning segment, change only the job title. Keep the copy the same.
4. **Persona message** - keep the job title fixed. Test copy around the KPIs that persona cares about. A risk lead hears about the legal team getting buried in paperwork. An owner hears "Is legal always in your ear about incident response times this time of year?"
5. **Objections** - pull the questions from your replies. If people keep asking "does it work with our ERP?", the next B adds one line that answers it, like "works with {{erpName}}". Nothing else changes.

Each new test changes one factor, picked from the patterns you found in the list.

Pace it: every 1,000 sends, with at least 48 hours between tests.

Don't test personalization. It's complex, a lot of it is a waste of money, and most of it comes from the segment anyway. Test the messaging you can control.

For how much volume a test needs and when to kill one, see Split testing. That guide's offer test comes first. This step picks up once the offer works. Count your sends and replies yourself, not with an agent or AI.

## Step 7 - Run the campaign-mining questions

Answer these by hand from your replies. No agent or AI.

* **Which personas responded?**
* **Which industries responded?**
* **What patterns show up on those companies' sites?** Open the sites of the companies that replied yourself and note what they have in common.
* **What questions keep coming up?**

Negative replies count. A "no, we already use X" is a segment and an objection in one line.

## Common mistakes

* **Building the list on industry, headcount and title only.** The copy has nothing specific to say.
* **Copying the company's own description into the email.** It was written for investors.
* **A curious opener in an aware market.** If competitors exist, go straight to the outcome.
* **Segments that don't change the copy.** If both groups get the same email, merge them.
* **Only using what's in the database.** Look for the segments your competitors can't see.
* **Changing three things in one test.** You won't know which one did it.
* **A campaign per segment.** Tag segments inside one campaign so a copy change is one change.

## Your action items

1. **Pick one market** and write it in one line, like "US long-term care facilities".
2. **Read three competitor sites, the company's own site, and buyer reviews or forum posts.** Write down the phrases buyers use, and cross out the investor language.
3. **Decide how aware the market is.** Use Prompt 1's finding, including how many competitors there are and how old they are. Aware buyers get an outcome-based opener. Use a curious opener only if there are no competitors and buyers don't know the category yet.
4. **List at least five segment cuts** using step 3. Start with investing vs not investing, then location count, then for-profit vs nonprofit. For each one, write how you'll find it.
5. **Cross out any cut you can't find with data.** If you can't pull it, you can't send to it.
6. **For your two best cuts, build the list.** If the cut BUILDS a list, run its search or database filter. If it CHECKS companies, start from the base search. Check each company fits the full market definition, geography included, before you add it. Paste search operators into Google yourself. Agent search tools often ignore `site:` and minus signs, so test it on 10 companies and check what comes back before running the full list.
7. **Fill the step 5 table** - each segment, what it cares about, the message change. Write the segmentation line for each.
8. **No validated offer yet? Run the offer test in Split testing first.** Then send the same working message to the new segment, keeping A fixed as your source of truth. Test its message separately. Before you send, write a one-sentence hypothesis, decide what counts as success, failure and inconclusive, and tag each contact by segment inside one campaign.
9. **Read replies yourself.** When they come in, answer the step 7 questions and pick your next test from the answers. Don't paste replies, reply counts or anything pulled from them into an agent or AI.

## Agent-ready list

Paste these into your agent in order. Swap the bracketed parts.

**Prompt 1 - Market lay of the land**

Copy

```
I'm going after [market, like US long-term care facilities] with [what I sell].
Research this market and cite a source for every point. Mark each source as BUYER
(forums, Reddit, reviews, Facebook groups, trade-magazine quotes from operators) or
VENDOR (anyone selling to them) or THIRD-PARTY (directories, review aggregators,
news). A buyer's own website counts as BUYER. Prefer buyer sources.

Give me:
- the words and phrases buyers use for their problems and for products like mine,
  with where each one came from. Don't use the vendor's own homepage description.
- what [my company, or the company I write for] positions against (a named competitor,
  a legacy tool, a manual process or doing nothing), quoting the lines on its site that show it
- the main competitors selling something like mine, and how old each one is
- whether buyers already know this kind of product exists (aware) or not. Any
  competitors means aware, so use an outcome-based opener. Use the count and age
  to decide what the outcome copy stresses: with few or young competitors,
  explain the problem and the new way; with many or old competitors, explain
  why this is different from what buyers have or have been pitched.
- the types this market splits into, and who pays attention to [the problem I solve]
  in each
- whether most buyers already use a competing product, based on representative
  survey or usage data. If that evidence isn't available, say UNKNOWN.
- public databases with records about these buyers (inspections, filings,
  certifications, licenses): the fields, how often it updates, and whether there's
  a free public lookup (yes, no, or couldn't confirm). If there's no government database, say so and list the next
  best public sources (Google Business Profile, directories, booking platforms).
- the pain points that come up most, each with its source and BUYER, VENDOR or THIRD-PARTY
```

**Prompt 2 - Segment finder**

Copy

```
Using the research above, first give me one base search that finds companies across
the whole market without filtering for any segment. Then give me every way to split
[market] into segments where each segment would get a different message from me.
Drop any segment I can't actually find with data.

For each segment:
- a short camelCase name, like hasLegalTeam
- the data point that defines it
- how I'd find it, and whether that BUILDS a list (finds new companies) or CHECKS a
  company I already have (on its website or in a public record)
- for BUILDS: the exact search operator or database filter. Run it once and tell me
  what came back. If you couldn't test it, mark it UNTESTED.
- for CHECKS: which page or public record to inspect and which words or fields
  decide it. Test it on one real company.
- what counts as TRUE, as a clear bar, like "a stated fee or deposit amount", not
  "mentions fees"
- why that group would care differently about [what I sell]
- one line on what changes in the email for them

Include an investing vs not investing cut (TRUE when at least two of: a blog post in the
last 90 days, live ads in the Meta Ad Library or Google Ads Transparency Center,
leadership hiring or new locations), a location-count cut, and one timing cut. Rank the segments by how easy they are to
check from the source you named.
```

**Prompt 3 - Segment qualifier**

Your list.csv holds company name and domain only. If you already have a list, remove contact names, emails and phone numbers before it goes anywhere near an agent. The agent reads only those two columns.

Copy

```
Build [list.csv] first if I don't have one: for a BUILDS segment, run its search or
database filter from prompt 2; for a CHECKS segment, run the base search. Aim for
[N] companies. If the defined market is exhausted before [N], report the shortfall.
[list.csv] holds company name and domain only. Read only those two columns.
Keep each company's own domain (no directories or marketplaces), even if it doesn't load.
Before adding a company from either search, confirm it fits the full [market]
definition, including geography and main business type. If my market says independent,
use [my definition of independent] to decide which franchises or chains to drop.

Then for each company in [list.csv], first confirm it fits the full [market] definition,
including geography and main business type. If it doesn't, mark the segment column
OUT_OF_MARKET, say why, and don't check the signal.

For companies that fit, check for [the segment signal, like an ISO code or a blog post
published in the last 90 days], using the TRUE bar and source from prompt 2. Only count
evidence about this company's own [market] business, at a location inside the market.
Evidence about a parent company, a sister brand, another business line or a location
outside the market doesn't count. Check the named source. For a site-based signal, check the
homepage plus any linked about, services, pricing, policy, terms, FAQ, blog and
booking pages, including booking pages hosted on another platform. Stop once it's TRUE.
For a blog signal, use the publish date on the post page, not the search result or
sitemap modification date. If a post exists but its publish date can't be verified,
mark UNKNOWN.

Add columns:
- [segmentName]: TRUE, FALSE, UNKNOWN or OUT_OF_MARKET. TRUE only when the proof meets
  the TRUE bar and matches the market definition. FALSE means you checked the defining sources
  and the signal isn't there. UNKNOWN means you couldn't check a needed source (site
  down, blocked, record unavailable). If it isn't TRUE and a needed source couldn't
  be read, mark UNKNOWN and name that source.
- [segmentName]Proof: the words, field or verified publish date that decided it,
  with the URL
- sourcesChecked: the URLs you looked at
- notes: anything that makes it a bad lead, like "not taking new clients"

Only use their pages, search results or the defining public records. Don't guess.
```

Expect some UNKNOWN rows. Sites built heavily in JavaScript and booking pages behind a login come back blank to most agents. Open those by hand.

**Prompt 4 - Message map**

Paste only your segment names and definitions, never replies, reply counts or contact data.

Copy

```
Here are my segments: [paste]. Here is my offer and what makes it different from the
old way: [paste].

For each segment, write:
- what they care about most, in their words
- the outcome I should lead with
- what I'm positioning against
- one opener line, written like a text to a friend
- the one segmentation line that changes for them, with the rest of the email the same

The market is [aware / not aware], so use [outcome-based / curious] openers.
No hype words. Don't claim anything I haven't told you is true.
```

### Validated offers

Lesson id ef726b68c2. Source: https://www.skool.com/legion/classroom/80defe3a?md=be7382871d6d4c699482dbe499dfb989

Outcome: When you're done: you'll have picked one offer to model, found its list-building steps, and handed the action item to your agent.

When you're done: you'll have picked one offer to model, found its list-building steps, and handed the action item to your agent.

**Do this now:** open the page closest to your market, read "What we validated", then copy its action item into your agent.

Most of these offers were run for real clients and measured. Page 08 is a client-reported example from one call, not a campaign we ran. These are offer patterns, not case studies. Each page gives you the offer, the target market, the list-building steps we have, the copy angle, and what worked or remains untested.

## How to read them

* **Names are removed.** Clients, people, partners, domains and sender personas are left out. You get a description of each market instead.
* **Numbers are rounded.** Treat them as sample figures from one sending workspace, not promises.
* **"Validated" means replies and interest.** Each page says what was validated and what was not. Most did not prove revenue. Replies are not meetings. Pages 08 and 09 are marked "early: thin evidence so far" at the top, with what is missing.
* **Sourcing is the point.** Where the original list-building steps were never written down, the page says so and gives you the method that fits.

## The offers

* **01**: Offer: [Paid retreats for coaches and community leaders](#/l/68d21bc816); Market: Coaches, community owners, influencers; Evidence: Replies and interest, strong
* **02**: Offer: [Game promotion videos from a virtual creator](#/l/90367ac02c); Market: Game studios and publishers; Evidence: Replies and interest, no deals
* **04**: Offer: [Multiplayer co-development for game studios](#/l/84bfe90cee); Market: Game studios (how to target the gaming market); Evidence: Replies, interest and coffee meetings
* **05**: Offer: [A free test area, with proof from the same vertical](#/l/c222d22c66); Market: Mushroom growers, print shops; Evidence: Interest and booked calls
* **06**: Offer: [A free Reddit audit](#/l/956c0f532c); Market: SaaS marketing leaders; Evidence: Interest and meetings
* **07**: Offer: [A free sample report for private equity and advisory firms](#/l/8db5b85eb1); Market: Boutique private equity and advisory; Evidence: Replies and interest, no deals
* **08**: Offer: [A free product-page mockup](#/l/1b261b34cc); Market: Ecommerce brands; Evidence: Early: thin evidence so far
* **09**: Offer: [An event-day email and how to scrape event lists](#/l/df80274494); Market: Data center buyers at an AI conference; Evidence: Early: thin evidence so far

## Pick one

* **You sell to coaches, creators or community owners:** 01.
* **You sell to game teams:** 02 and 04.
* **You sell to marketing leaders:** 06.
* **You sell to manufacturers or growers:** 05.
* **You sell to finance firms:** 07.
* **You have an event coming up:** 04, 05 and 09.
* **You can give away a sample of your work:** 07 and 08.

## The template

I fill this in for one offer before I write an email.

Copy

```
My buyer: <one role in one market>
The offer I want to model: <page number and offer>
Why this buyer would care now: <reason>
Where I can find the leads: <source and steps>
What the page actually measured: <replies, interest or meetings>
What I still need to test: <missing result>
My first list: <how I will find and verify 50 people>
```

## Weak vs good choice

*WEAK, then GOOD*

* **"I'll copy the page with the highest reply rate and send it to everyone."**: "I'll model page 04 because I can find verified event attendees in my market. I'll test one coffee ask and measure replies and meetings separately."
* **Weak: it ignores the buyer, the list and what the result measured.**: Good: it names a buyer source, one ask and the result to track.

## Post it

Post the page you picked and the one thing you will copy from it in the Legion community. Link this page.

## Before you pick

* **Match the buyer:** I can name one role in one market that fits the offer.
* **Check the list:** I can follow the sourcing steps or name the gap I still need to solve.
* **Read the evidence:** I know whether the page measured replies, interest, meetings or only a client report.
* **Keep the test small:** I can say what I will try first and what result I will track.

## Agent prompt

I sell to . Read this page and . Help me fill in the template for my market. Show me where to source and verify my first 50 leads, what to copy from the offer, what evidence is missing, and which one result to track in my first test. Do not treat a client-reported example as a campaign we ran.

**Related**

* [Offer Vault, revamped](https://www.skool.com/legion/classroom/9061eeff?md=e49a54642f284bed82b022611905d4b8)
* [Build your offer card](#/l/9df28e87c0)
* [Module index](https://www.skool.com/legion/classroom/9061eeff?md=e49a54642f284bed82b022611905d4b8)
* Event-based targeting playbook
* [Four-layer list playbook](#/l/c77138d64f)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Start here: deliverability masterclass

Lesson id de03a5d453. Source: https://www.skool.com/legion/classroom/80defe3a?md=adf0cb495d724720b28498057a87b6e8

Outcome: Outcome: if reply rates fell off and you keep replacing domains, make a dated build plan. It shows your first safe send date, how much you can send, and the check each module must pass.

**Outcome:** if reply rates fell off and you keep replacing domains, make a dated build plan. It shows your first safe send date, how much you can send, and the check each module must pass.

**Check:** another operator can read your plan and name the next action, its accountable role or `unassigned`, its target date or `unscheduled`, and the evidence that will allow sending. A plan with gaps is complete only when each gap has a hold decision and a named role to resolve it. This is a planning artifact, not proof that the fleet is ready. A purchased domain or a warmup start date alone does not count as ready capacity.

**Who this is for:** you want to send cold email and land in the inbox. Maybe you're starting from zero. Maybe your campaigns used to work and now they don't. Either way, this is the whole setup, step by step, the way I'd build it.

Not legal advice. Follow your providers' terms and the laws where you and your prospects are. Only email people you're allowed to contact, and give every email a way to opt out.

## The short version

Deliverability is maintenance you do every day.

You buy domains, set up inboxes, warm them, ramp slowly, send to a clean list, and check the numbers every day. When something breaks, you fix the cause instead of buying more domains.

**The order matters.** Each module builds on the last, and the whole masterclass opens with membership:

1. [**Domains and inboxes**](#/l/be009da492) - what to buy, how many, and who sends
2. [**DNS records**](#/l/cc27398eee) - SPF, DKIM, DMARC, MX, and a real page on every domain
3. [**Warmup**](#/l/2c002c0eaa) - 3 weeks minimum before the first cold email
4. [**Sending limits and ramp**](#/l/3307540775) - how fast volume goes up, and the member cap
5. [**List hygiene**](#/l/904ab3860d) - verify, split out the risky addresses, suppress forever
6. [**Monitoring and fixing placement**](#/l/9f98ab5c0e) - the daily check and what to do when it goes wrong
7. [**Scaling**](#/l/66d16c3a3a) - reserve capacity, rotation, and buying before you run out
8. [**Provider and reply data**](#/l/e7704f4845) - split by provider and gateway, clean copy fields, and read human replies apart from machine replies

## How long it takes

From zero to a full-volume inbox is about 10 weeks. The clock runs like this:

1. **Weeks 0-2** - buy domains, set DNS, put up the landing page. Wait up to 14 days before adding inboxes.
2. **Weeks 2-5** - inboxes exist, warmup runs, zero cold email.
3. **Weeks 5-10** - cold sending starts at 4 per inbox per day and climbs to 20.

So if you need to send in two months, buy the domains this week.

## The numbers I use

These are my operating targets. They're not provider rules and they're not a guarantee.

*What, then My number*

* **Inboxes per domain (Google or Microsoft 365)**: 2-3
* **Warmup before the first cold email**: 3 weeks minimum
* **Cold emails per inbox per day (Google or Microsoft 365)**: Start at 4, max 20
* **How fast volume goes up**: First cold send at 4; later increases once a week, never more than double
* **Warmup score to start sending**: 95+
* **Bounce rate**: Aim under 1.5% on average; local-business lists may run at 5-6% if the offer is worth faster rotation
* **Domain check**: Daily; use a 14-day view on Google or Microsoft 365, or 7 days at 500+ sends a week
* **Domain reply rate**: After at least 500 sends in the chosen window: under 1% is at risk, under 0.7% means replace it; out-of-office replies count; compare domains sending to the same list
* **A campaign is working when**: At least 1 engaged lead per 500 contacted, judged at 1,000 or more contacted (target 1 per 300; under 500, do not judge)
* **Reserve capacity**: As many Ready domains as Active ones

## The tool jobs (any stack works)

Every tool here does a job. Pick a tool for each job.

*Job, then What we use, then Real alternatives*

* **Buy domains**: Porkbun, Spaceship, Dynadot - Namecheap, Cloudflare Registrar, a managed provider like Mail Legion
* **Host DNS**: Cloudflare - Your registrar's DNS
* **Host inboxes**: Google Workspace, Microsoft 365 - Managed inbox providers (Mail Legion, Zapmail, Hypertide)
* **Send and warm**: A sequencer like EmailBison - PlusVibe, then Instantly as fallback
* **Verify emails**: MillionVerifier, BounceBan for catch-alls - Any verifier with a clear "valid" result
* **Quick per-provider placement picture (backup only)**: EmailGuard - Mailmeteor, GlockApps
* **Check blacklists**: MXToolbox, Spamhaus - Any DNSBL lookup

**Mix and match with your agent.** Already on a different platform? Feed the API docs of your tools straight into your own agent and ask it to map each step here onto them. The steps stay the same on any tool.

## Show me: the whole system for one team

An agency team came to me on a consult. Their campaign had been working, then reply rates fell off. They were replacing all their sending infrastructure every two weeks, on a schedule.

The worked numbers below are my plan for a team like that, not their results.

1. **Target** - they need 2,000 cold emails a day of usable capacity.
2. **Domains and inboxes** - use the per-domain register in [Module 1](#/l/be009da492) to calculate the Active and Ready fleet and today's sendable capacity. Incomplete domain rows add no capacity.
3. **DNS** - every one of those domains gets SPF, DKIM, DMARC and a real page. ([Module 2](#/l/cc27398eee))
4. **Warmup** - 3 weeks minimum, warmup never switched off. ([Module 3](#/l/2c002c0eaa))
5. **Ramp** - start at 4 a day per inbox in warmup week 4 (about calendar week 5), then climb to 20 by warmup week 8 (a conservative member cap; the ramp curve is pending Dev), once a week, never more than double real sends on later increases. ([Module 4](#/l/3307540775))
6. **List** - verified, catch-alls and gateway-protected companies split out. ([Module 5](#/l/904ab3860d))
7. **Monitoring** - this is where they went wrong. They swapped domains on a calendar. I'd check every day and treat a sending domain as at risk under a 1% reply rate and replace it under 0.7%, both only after at least 500 sends in the chosen window (out-of-office replies count). Below 500 sends, investigate the rate without rotating solely on it. Compare domains on the same list to find a weak sender. ([Module 6](#/l/9f98ab5c0e))
8. **Scaling** - keep a reserve as big as the required Active fleet (reserve size pending Dev), and refill it the moment a domain goes live. A fresh Ready domain starts at 12 a day and climbs, so it takes about 5 of them to cover one full domain that drops out. ([Module 7](#/l/66d16c3a3a))

I'd check list quality, inbox placement, bounces and blacklists first. If the list is clean, mail reached inboxes and the offer still wasn't working, I'd write 20 scripts with different angles, offers and subject lines. The same email on fresh domains can land you right back where you started.

## The whole system

Copy

```
flowchart TD
    A[Buy sending domains<br/>.com and .pro first, small batches] --> B[Wait up to 14 days]
    B --> C[DNS: SPF, DKIM, DMARC, MX<br/>real page on every domain]
    C --> D[Create inboxes<br/>2-3 per domain, real senders]
    D --> E[Warmup on day one<br/>3 weeks minimum]
    E --> F{Warmup score 95+?}
    F -- no --> E
    F -- yes --> G[Start cold at 4 per inbox per day]
    G --> H[Ramp once a week<br/>later increases at most double, max 20]
    L[Clean list<br/>verified, catch-alls checked by BounceBan, gateways removed] --> G
    H --> M[Daily check<br/>14-day view, 7 at 500+ a week]
    M --> N{Domain has 500+ sends<br/>and reply rate under 0.7%?}
    N -- no --> H
    N -- yes --> R[Rotate domain out<br/>warmup stays on, cold to 0-1]
    R --> Q{Same-list peers low too?}
    Q -- yes --> V[Check list quality, placement,<br/>bounces, blacklists]
    V --> X{List clean, inbox placement confirmed<br/>and delivery checks clear?}
    X -- no --> W[Fix list or delivery, then retest]
    W --> M
    X -- yes --> P[Review the copy or offer]
    Q -- no --> Y[Check weak domain's setup]
    R --> S[Promote Ready domains from reserve<br/>12 a day each, then glide up]
    S --> T[Buy more to refill reserve]
    T --> A
    R --> U[Rewarm about 2 weeks]
    U --> F
```

## What good looks like

* Every domain has a status you can name: purchased, provisioned, preparing, ready, active, resting or quarantined.
* You know your usable daily capacity and your ready reserve as two numbers.
* You check the numbers every day, and nothing gets swapped without a reason written down.

## The common mistake

Buying more domains when the problem is the email. If every domain on the same list is weak, check list quality, placement, bounces and blacklists first. Once the list is clean and mail reached inboxes, read the replies and work on the offer and copy.

## Where Mail Legion fits

Mail Legion is a managed sending infrastructure service. I'll point out the steps it handles as we go. Plainly, from its public site:

* It's invite-only, and pricing is quoted per fleet. There are no public plans yet.
* It connects through EmailBison. If you use Smartlead or Instantly, ask before you buy, because the public site only names EmailBison.

You can do every step in this masterclass without it. It's a recommendation, not a requirement.

*Disclosure: Mail Legion is our own product. If you sign up, we earn from it.*

## Automations

* **Domain readiness check** (Mail Legion feature, not a free container) - checks a domain's DNS, blacklists and landing page before it's allowed to send. Run it by hand or with your own agent from the checklist in [Module 2](#/l/cc27398eee), or let Mail Legion screen blacklist signals and check landing pages for you.
* **Email verification waterfall** (container coming) - verifies a list and splits out catch-alls. Set up in [Module 5](#/l/904ab3860d).
* **Domain health monitor** (Mail Legion feature, not a free container) - the daily check per domain, with a 14-day view for Google and Microsoft 365 or a 7-day view at 500+ sends a week. Run it yourself or with your own agent from [Module 6](#/l/9f98ab5c0e), or let Mail Legion run its nightly checks.

## Your artifact: dated build plan

Use the worked team plan above as the model. Fill this in for your own stack, then check it against the outcome at the top of this page. Write `unknown` where you lack evidence; do not turn a target date into a readiness claim.

*Field, then Your answer*

* **Daily cold-send target and why**:
* **Active domains and ready reserve needed**:
* **Domain purchase batches, owners and dates**:
* **DNS and page check owner/date**:
* **Inbox creation and warmup start date**:
* **Earliest cold-send date if every gate passes**:
* **First campaign and clean-list check**:
* **Daily monitoring owner and report location**:
* **Next action, accountable role or unassigned, target date or unscheduled, pass evidence**:

If a required owner or date is unknown, write `HOLD` beside that row. Your plan is complete when the unknowns and their resolution owners are visible; sending remains on hold until the module gates actually pass.

### Library: start here

Lesson id 7c3c6a9ed8. Source: https://www.skool.com/legion/classroom/80defe3a?md=27d30925a2884ca6a369f2dc0af06116

Outcome: The reference library for the Legion course. Pick a section on the left, or start from this list.

The reference library for the Legion course. Pick a section on the left, or start from this list.

## Legion Toolkit

* [Legion Toolkit: start here](#/l/5168fa9c19)
* [Infisical CLI (lg)](#/l/052ed19ba7)
* [Code Mode MCP (one-tool)](#/l/ac53e4baa5)
* [LLM Batch Runner](#/l/04dcf58b46)
* [Free Enrichment API](#/l/f3bb168b7e)
* [MX Gateway Detector](#/l/2e79630a50)
* [FastReply](#/l/15e5f39d5f)
* [Knowledge Graph](#/l/7b2be8ae73)
* [Code Mode MCP Server](#/l/3db38a608c)
* [Bison Autopilot](#/l/2c52f224fd)
* [Agent Fleet](#/l/ef7a581aba)
* [Twenty CRM](#/l/f949d1ed97)

## Playbooks

* [The four-layer list](#/l/c77138d64f)
* [Gym industry: your first offer](#/l/c62846cc18)

## GTM messaging

* [Market segments](#/l/b4a0170053)

## Validated offers

* [Validated offers overview](#/l/30cb1d9106)
* [Paid retreats for coaches and community leaders](#/l/888b7d5edd)
* [Game promotion videos from a virtual creator](#/l/b876d8977e)
* [Multiplayer co-development for game studios](#/l/11cad91e8e)
* [A free test area from a humidification maker](#/l/04b380e7db)
* [A free Reddit audit from an agency](#/l/01204bf8d2)
* [A free sample report for private equity firms](#/l/62131a5dff)
* [A free product-page mockup for ecommerce brands](#/l/6f0c73d4ad)
* [An event-day email for a data center provider](#/l/f055fe6a4f)

## Group: Validated offers


### Validated offer: paid retreats for coaches and community leaders

Lesson id 68d21bc816. Source: https://www.skool.com/legion/classroom/80defe3a?md=8d7251bc1d8b4cc0b138e2164453424b

Outcome: When you're done: you'll know how this offer was built, who it went to, and how to find the same kind of people for your own offer.

When you're done: you'll know how this offer was built, who it went to, and how to find the same kind of people for your own offer.

**Do this now:** copy the template below into a note and fill in the seed customers and the buyer rules for one segment you sell to.

**Sample figures.** Every number on this page is rounded. They come from one sending workspace in 2025. These are examples. Your results will differ.

## The offer

A retreat company partners with a coach or community owner to run a paid trip with their audience. The leader earns roughly $10k to $25k per trip. The company only gets paid when the leader does.

## What we validated

People reply to this offer, and a good share of the replies are interested. Replies ran at about 10% on the two best lists. I did not validate revenue per email: about 100 interested replies came from about 14,000 contacts, and only a handful turned into booked calls. The team reported one large booking, but I have no record that proves it.

## Who I would send it to

Coaches first: business coaches, trainers and mentors who already sell to an audience and host events. Then owners of paid communities and masterminds, which gave the best reply rate. Influencers came later as a small test, so I can't rank them. This works because the leader is not buying a service. They get a free trip with their own audience and a payout.

## How I would build the list

No list-building document was kept, so I rebuilt these steps from calls where the team explained the sources. Start from real wins, not a generic coach list. Here is what each list got:

* **Coaches' work emails**: Contacts (about): 2,500; Reply rate: 10%; Interested (about): 50
* **Lookalikes of community businesses**: Contacts (about): 1,000; Reply rate: 10%; Interested (about): 20
* **Second coaches list**: Contacts (about): 3,500; Reply rate: 6%; Interested (about): 30
* **Influencers**: Contacts (about): 500; Reply rate: 5%; Interested (about): 5
* **Recently funded companies**: Contacts (about): 3,000; Reply rate: 2%; Interested (about): 1
* **People database "sales people" list**: Contacts (about): 2,000; Reply rate: 6%; Interested (about): 3

1. Take your best two to four closed or winning customers and put them into a lookalike database as seeds. Look at what comes back, remove the bad matches, add the good ones as new seeds, and repeat. This gave the best reply rate.
2. Pull a niche contact database for coaches. One was used for the biggest coaches campaign. The team called the data poor and it still produced the largest deal, so a messy niche source can beat a clean generic one when the offer is strong.
3. Pull coaches from a people database too, with titles like coach, trainer, mentor and consultant. A keyword search on "coach" returns soccer coaches and training firms, so use a semantic filter, for example "coaches who work with marketing teams in the US".
4. Run a qualification pass on every list. Load each list into a table and have an AI step label every row: coach, trainer, mentor, community owner, educator, or not. Delete the rows that are not. This keeps soccer coaches out of your sends.
5. Add organization and audience lists: members of entrepreneur organizations, and a LinkedIn audience of community leaders. How the member lists were pulled is not written down.
6. Add influencers last. Send from real Google inboxes instead of your domain inboxes, at low volume. The market was sized at several hundred thousand.

Each email used two variables: first name, and one field holding the community type, for example "mastermind owners". The client added filters after the calls started:

* **Skip:** assistants who answer, anyone who never sold above $1,000, audiences living in a LinkedIn Group, and fitness influencers or athletes with followers but no selling history.
* **Prefer:** people who have already run a retreat, mastermind or in-person event.

## The template

Copy this and fill it in.

Copy

```
Seed customers: <2 to 4 closed or winning customers>
Lookalike database: <tool>
Niche source: <tool or list>
Qualification rule: <who is in, who is out, why>
Variable: <community type, e.g. mastermind owners>
Proof line: <one result you can back up>
Ask: <soft reply, not a call>
Opt-out: If you do not want these emails, reply stop and I will take you off.
```

## Weak vs good

*WEAK, then GOOD*

* **"We run retreats. Can we book a call to discuss a partnership?"**: "We're partnering with mastermind owners to go on a trip with their community that pays them 10-25k. All we do is send 3 emails to your community to see if there's interest. (we're only paid when you are)

[image: image] If you do not want these emails, reply stop and I will take you off."

* **Weak: it sounds like a vendor pitch, and the ask is a call.**: Good: it names the money and the risk reversal, and the ask is a soft reply.

The real subject line was `paid trip`. The P.S. gave one proof line: a community owner who earned about $25k from two trips. Use one proof line of your own that you can back up.

## Post it

Post your seed customers and your qualification rules in the Legion community. Link this page.

Copy

```
Market I'm going after: <market>
My seed customers: <2 to 4>
My qualification rule: <in / out>
Where I'd like feedback: <question>
```

## Before you send

* **Check the seeds:** they are real wins, not a guess at who your buyer is.
* **Run the qualification pass:** every row is labeled and the non-buyers are deleted.
* **Keep one ask:** a soft reply, not a call.
* **Rest the list:** wait 30 to 45 days before you test a new angle on the same community. A pivot to recently funded startups got about 1 interested reply from about 3,000 contacts.

## Agent prompt

Read this page. For my offer (paste your one-sentence offer), do three things. 1) Name my best two to four closed or winning customers and use them as lookalike seeds. 2) Write the qualification rules that decide whether a row is my buyer: who is in, who is out, and why. 3) Draft the copy above for my buyer with one proof line I can back up and an opt-out line. Give me the list steps in order, with the tool for each.

**Related**

* [Validated offers: all pages](#/l/ef726b68c2)
* [Build your offer card](#/l/9df28e87c0)
* Value-aligned targeting playbook
* [Four-layer list playbook](#/l/c77138d64f)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Validated offer: game promotion videos from a virtual creator

Lesson id 90367ac02c. Source: https://www.skool.com/legion/classroom/80defe3a?md=c05cf1ff41c548ab851461be4a0a9d56

Outcome: When you're done: you'll know what this offer was, why the second email carried it, and how to build a game-studio list from public Steam data.

When you're done: you'll know what this offer was, why the second email carried it, and how to build a game-studio list from public Steam data.

**Do this now:** copy the action item at the bottom into your agent and run it for one niche you sell into.

**Sample figures.** Every number on this page is rounded. They come from one sending workspace in 2025. These are examples. Your results will differ.

## The offer

I watched a studio sell promotion videos made with a virtual creator. It weaves your game into a video and sends a custom five-scene storyboard of how your game would appear. Then it offers 50% off a first test.

## What we validated

Game studios and publishers replied and showed interest. Several campaigns got about 5% replies, and the best small test got about 9%. About 30 interested replies came from about 16,000 emails. I did not validate deals: there were a few bookings and no closed deals we can find, so treat this as copy and offer mechanics, not revenue proof.

## Who I would send it to

Game publishers and developers, from indie to mid-size, with a lean to games that appeal to younger players. The contacts are partnerships, affiliate and influencer marketing leads. Games already have influencer budgets and a clear question ("will this get more views?"), and they replied about twice as well as ecommerce on the same kind of offer. The catch is that only about a hundred matched buyers turn up a month, so volume runs out fast.

## How I would build the list

No list-building document was kept. I rebuilt these steps from campaign names, call recordings and the scraper tool. Each step says how sure I am.

1. **Scrape the public game list.** Steam is public. Use SteamDB pages for upcoming releases, top sellers and sales, or a SteamDB scraper such as our open-source CLI. Each game page links to the developer and publisher. *(A campaign was literally named after the Steam scrape.)*
2. **Pull per-game facts.** Title, release date, followers, review count, wishlists, engine and genre. The game title becomes the personalization field.
3. **Resolve the company and the person.** A Steam page gives a developer or publisher name and website. It does not give contact emails. Run a separate enrichment step, filtered to the titles that buy: partnerships, affiliate and influencer marketing leads.
4. **Do not email non-decision-makers.** The Steam-scraped list sent to generic contacts was the worst campaign, at under 2% replies. The title filter is what fixed it.
5. **Add publishers separately.** A second list of all game publishers used the game title for personalization. How those domains were sourced is not written down.

Variables: first name, game title.

## The template

Copy this and fill it in.

Copy

```
Public source: <page that lists my buyers' products, like Steam lists games>
Fields to scrape: <product name, date, followers, reviews>
Company and website from: <where it comes from>
Title filter: <e.g. partnerships, affiliate, influencer lead>
Personalization field: <product name>
```

## The copy that carried it

The sequence ran about seven steps, and these three did the work. Email 1 was a one-line question about views, with the subject `views` or `eyeballs`.

Copy

```
Hey {{firstName}} - quick q, are you looking to get more views on {{gameTitle}}? If so, we've been getting wild results for games like a well-known mobile card game (millions of views). Want to hear how?

If you do not want these emails, reply stop and I will take you off.
```

Email 2 was the custom storyboard, a five-scene plan of how their game would appear, which the team called far stronger than any other second step. Email 3 asked to connect with the partnerships team and offered 50% off a test integration. Keep the same opt-out line in both. A contrarian opener also worked: say you will not claim your audience is the best fit, because they get a dozen of those a day. Gaming sign-offs like "ggwp" fit the audience, and a virtual creator meant no risk of the creator getting cancelled.

## Weak vs good first email

*WEAK, then GOOD*

* **"Hi, we make promotion videos for games. Can we set up a call this week?"**: "Quick q, are you looking to get more views on {{gameTitle}}? We've been getting wild results for games like a well-known mobile card game.

[image: image] If you do not want these emails, reply stop and I will take you off."

* **Weak: it could go to anyone and asks for a call cold.**: Good: it names their game, asks one low-effort question and carries one proof point.

## Post it

Post your public source and the one-line question you would send in Email 1. Link this page.

Copy

```
Market I'm going after: <market>
Public source I picked: <source>
My Email 1 question: <line>
Where I'd like feedback: <question>
```

## Before you send

* **Check the titles:** only decision-makers, never generic contacts.
* **Name the product:** the game title or your equivalent is in every email.
* **Plan the second step:** a free, custom sample that shows the work before you ask for a call.
* **Expect a small pool:** about a hundred matched buyers a month, and a manual storyboard does not scale.
* **Skip food brands:** they replied but showed no interest, and some buyers dislike virtual creators, so a few replies were openly negative.
* **Push interest to a call:** about 30 interested led to a few bookings. The team's own note: "the real problem is pushing interest through to a call."

## Agent prompt

Read this page. For my offer (paste it), find a public list of my buyers' products the way Steam lists games. Tell me the page, the fields I can scrape, and where the company website and the right job title come from. Then write email 2: a small custom sample of my work for one named buyer, in about 40 words before the opt-out line.

**Related**

* [Validated offers: all pages](#/l/ef726b68c2)
* [Gaming market: event lists and Steam data](#/l/84bfe90cee)
* [Give a free sample before asking for a call](#/l/1b261b34cc)
* [Build your offer card](#/l/9df28e87c0)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Validated offer: event lists for game studios

Lesson id 84bfe90cee. Source: https://www.skool.com/legion/classroom/80defe3a?md=57934be336f54424ad7abd3f1ed5e210

Outcome: When you're done: you'll know how to target the gaming market with event lists, what Steam data is good for, and how to write an event email that asks for a coffee.

When you're done: you'll know how to target the gaming market with event lists, what Steam data is good for, and how to write an event email that asks for a coffee.

**Do this now:** copy the template below into a note and fill in the first three lines for one event in your market.

**Sample figures.** Every number on this page is rounded. They come from one sending workspace, 2025 to 2026. These are examples. Your results will differ.

## The offer

I watched a game-tech studio embed with a game team to build and ship online multiplayer on its own Unity toolkit. The pitch was months instead of a year. The first step is a small proof of concept, so the ask stays small.

## What we validated

Event campaigns got strong replies and interest. Six event campaigns replied at about 20%, and about 60% of those replies were interested. The best 2026 event send replied at about 15% from about 170 contacts and led to about six confirmed coffee meetings. I did not validate revenue: the client said interest was not turning into closed deals fast enough, and two different "interested" definitions are in use (see the note under the table).

## Who I would send it to

Studios building on Unity with 5 to 200 developers, and 10 to 50 is the sweet spot. Technical directors and CTOs hear "four months, not twelve". Founders hear a famous-game story, solo developers get the free toolkit, and publisher leads get a portfolio view. Confirmed attendance at an upcoming event mattered most. A successful single-player release in the last year gave us a weaker cold-list angle.

## How I would build the list

Build around events, not around company lists. Event context gave about 4 to 5 times the reply rate of cold lists in the same workspace.

1. Build the event calendar early. The big ones in this market are one industry conference in March, the summer European trade shows and the regional developer events.
2. Get a list of people confirmed to attend. Use attendee, speaker and exhibitor lists from the organizer, a partner, or public pages. How this client's lists were built is not written down, so that recipe is missing. The event-based targeting playbook has the full method we do have, from a different client.
3. Verify every email before you send. One list had over half its addresses bounce because it was never verified. The same system with verified lists bounced near 0%.
4. Send two to three weeks before the event, and again during it ("I'm here this week").
5. Keep each list under about 250 people. Small, tight lists got the best replies.

Cold lists and Steam data:

* **Cold lists were weaker.** Studio lists scraped from app stores and Steam, and lists of publishers, replied at 3% to 8% with interest well below the event lists. A lookalike list of single-player studios replied at about 4%.
* **Steam is for finding and qualifying studios.** A SteamDB scraper gives developer, publisher, website, release date, genre and owner estimates. It does not give contact emails, so you still need a separate people-and-email step.
* **One agency client** used a Steam-sourced developer list for a content offer: about 1,000 contacts, about 90 replies, about 13 positive.
* **A second game-tech client** used a Steam-based scan and its follow-up campaign got 0 interested, so I would not treat Steam as a guarantee.

Hiring-post lists and other signal lanes had no results, so I left them out.

* **Event 1**: Contacts (about): 100; Reply rate: 33%; Interested of replies: 60%
* **Event 2**: Contacts (about): 100; Reply rate: 20%; Interested of replies: 40%
* **Event 3**: Contacts (about): 100; Reply rate: 20%; Interested of replies: 70%
* **Confirmed attendees list**: Contacts (about): 120; Reply rate: 30%; Interested of replies: 65%
* **Attendee list, wider region**: Contacts (about): 200; Reply rate: 9%; Interested of replies: 35%

*Note: the 2025 reports count "interested" as a share of replies. The 2026 reports count it as a share of contacts. They are not comparable, so check which definition any number uses.*

## The template

Copy this and fill it in.

Copy

```
Event: <name and date>
Where the attendee list is public: <source>
Send date: <three weeks before>
Variables: first name, a hook about the studio, event name and date
Subject: attending <event>
Proof line: <one famous-game case study>
Ask: coffee at the event
Opt-out: If you do not want these emails, reply stop and I will take you off.
```

## Weak vs good email

*WEAK, then GOOD*

* **"We provide multiplayer solutions for studios of all sizes. Book a demo."**: "Hey {{firstName}} - {{hook}}. We're at . If you're around, would love a quick coffee. Can make it worthwhile by sharing how we added multiplayer to a hit indie game. lmk either way.

[image: image] If you do not want these emails, reply stop and I will take you off."

* **Weak: generic copy got under 15% interested, and the ask is big.**: Good: a shared reason to meet, one proof line and a tiny ask.
* **Email 2** offers a private demo of the case study.
* **Email 3** is one last pop-in before the event.
* **Opt-out:** keep the same line in all three emails.
* **Tone:** casual, gaming-native copy beat corporate copy. Use two-word subjects and 50 to 70 words. "ggwp" as a whole opening line worked on the best small send.
* **Proof:** the case study lifted interest, but it was confounded with the event, so do not trust the exact lift. Do not repeat it in every email, since the team named that "fatigue".

## Post it

Post the event you picked and your send date in the Legion community. Link this page.

Copy

```
Event I picked: <event>
Send date: <date>
My subject and first line: <text>
Where I'd like feedback: <question>
```

## Before you send

* **Check the list:** every email is verified and the list is under about 250 people.
* **Check the timing:** the first send is two to three weeks before the event.
* **Keep one ask:** a coffee, a PDF, or 15 minutes.
* **Vary the proof:** use the case study once or twice, not in every email.

## Agent prompt

Read this page. Find the three biggest events in my market in the next 90 days (paste my market). For each, tell me where the attendee, speaker and exhibitor lists are public, how to scrape or request them, and the send date three weeks out. Then draft the three-email event sequence with my one proof line and an opt-out line in each email.

**Related**

* [Validated offers: all pages](#/l/ef726b68c2)
* Event-based targeting playbook
* [Game promotion videos from a virtual creator](#/l/90367ac02c)
* [Build your offer card](#/l/9df28e87c0)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Validated offer: a free test area, with proof from the same vertical

Lesson id c222d22c66. Source: https://www.skool.com/legion/classroom/80defe3a?md=4a927b99079341c28bc0f2d6cc87f4df

Outcome: When you're done: you'll know why the same email did about 10 times better with matching proof, and how to build a list for one narrow vertical.

When you're done: you'll know why the same email did about 10 times better with matching proof, and how to build a list for one narrow vertical.

**Do this now:** copy the template below into a note and fill in the first three lines for one vertical where you have a real customer.

**Sample figures.** Every number on this page is rounded. They come from one sending workspace, 2025 to 2026. These are examples. Your results will differ.

## The offer

I watched a maker of dry-fog humidity systems send this. The systems humidify a room without wetting anything. The offer is a free test area in the prospect's own facility, backed by a named customer in the same trade. The test is small, so it's easy to say yes to.

## What we validated

* **Matching the proof to the vertical.** A mushroom-grower campaign got about 10 interested replies from about 100 contacts, and a few booked calls. The same email with a customer from a different greenhouse trade got about 1 per 100.
* **Digital printing, on volume.** About 1,100 contacts and under 10 interested, about 1 per 150. I trust this one most because the sample is large.
* **Not validated:** revenue. There are no closed-won totals. The mushroom campaign is small and still running.

## Who I would send it to

I would pick a narrow trade where humidity causes a real, costly problem. Mushroom growers need 85% to 95% humidity, and any wet surface causes contamination. I'd target owner-operated farms of 5 to 100 people. Digital print shops are the second fit, because inkjet heads dry out and clog.

Greenhouses, university plant labs, textile mills and wine cellars gave medium or thin results.

## How I would build the list

Build it one vertical at a time. The first nine steps are the same for every vertical.

1. Pool your existing contacts with new discovery for the vertical.
2. Fetch each company's homepage text. This is free.
3. Run a custom company classifier on that text. It asks: does this company run the process, or is it a supplier or competitor?
4. Use a small model, run it three times, and take the majority vote. Check it against a hand-labeled set. Ours was right in the mid-80s to mid-90s percent on held-out data.
5. Filter titles, then find up to four or five people at each qualified company.
6. Find emails with a waterfall, then verify them. Run a second check on catch-all domains.
7. Suppress anyone you already contacted, plus blocklists and security-gateway domains.
8. Score the list quality before upload.
9. Fill the per-lead variables (hook, process, proof) and upload as one campaign.

Then change the sourcing for each vertical.

**Mushroom growers**

* Search map listings for "mushroom farm", "mushroom grower" and "specialty mushrooms" by region.
* Add lookalikes from a handful of seed farms. Use the national mushroom association's member directory.
* Capture the mushroom type per farm. It becomes the hook ("noticed you grow oyster mushrooms").
* Find owner names by scraping each farm's website.
* Result: about 80 qualified farms across about 30 states.

**Digital print**

* Search people databases for the handful of job titles that already won, in the US and Canada. Keep one contact per domain and exclude known domains. That gave about 600 companies.
* Fetch homepages and classify the print type. Keep the commercial and label printers.
* Pull the decision makers and waterfall the emails.

**Trade shows**

* Export the exhibitor list and tier each company as grower or supplier by booth category.
* Scrape the sites and run a qualification prompt. See the event-based targeting playbook for the full method.

## The template

Copy this and fill it in. Three lines carry the email: an observation about their process, a same-vertical proof with before and after, and a free test.

Copy

```
Subject: <two words about their problem>
Observation: noticed you <what they do, e.g. grow oyster mushrooms>. <Their hard part, as a question>?
Proof: <a customer in their trade> had <problem>. They switched to <your product> and now <result with a number>.
Ask: Want me to share what they changed in their setup so you can review it against yours?
P.S. We're picking a few facilities to test it on the house.
Opt-out: If you do not want these emails, reply stop and I will take you off.
```

Email 2 adds a result. Email 3 says someone else's results will not tell you much, and offers a test in their own setup. Keep the same opt-out line in all three emails. Keep it to three steps with short waits, plain text, and tracking off.

## Weak vs good proof

*WEAK, then GOOD*

* **"Hope you are well. A greenhouse customer of ours loves it. Want a demo?"**: "Noticed you grow oyster mushrooms. A grower in your trade kept getting wet surfaces and endless cleaning. Now they hold 80 to 90 percent humidity without soaking anything."
* **Weak: the proof is from a different trade, so it tells them nothing.**: Good: it names their crop, then shows one result from a peer.

## What made it work

* **Proof from the same trade.** This is the lever. Cannabis had no same-trade proof and sat at about 1 interested per 250 contacts.
* **An observation opener** ("looks like you guys do digital printing") beat a direct pain line by about three quarters. Dropping it, and leaving placeholders unfilled, collapsed a campaign.
* **"Doesn't wet anything" in email 1.**
* **A soft ask and a free test area.**
* **Classify before you find contacts.** It keeps equipment vendors off the list.

## What did not work

* Automotive paint shops: about 2,000 emails, none booked.
* Aerospace, medical, pharma and electronics assembly: about 4,000 contacts, none interested.
* Wine cellars: about 5,500 emails, none booked.
* Event sends: the highest ratio, but on tiny samples and with 0 to 1 bookings each. The copy dies with the show date.
* Claims that were never verified (a precise humidity tolerance, "millions in downtime") were pulled once the team checked.

## Post it

Post your vertical and your proof line in the Legion community. Link this page.

Copy

```
Vertical I'm going after: <vertical>
My same-trade proof: <customer and result>
My first line: <line>
Where I'd like feedback: <question>
```

## Before you send

* **Check the proof:** it comes from the same trade as the lead, and every number is one you can verify.
* **Read the line:** it names something they actually do, with no placeholders left unfilled.
* **Check the list:** every email is verified and suppliers are classified out.
* **Keep one ask:** the free test area.

## Agent prompt

Read this page. For my offer (paste it), pick the one vertical where I have a real customer and a number I can prove. Then build me the list steps in order: where to find the companies, the classifier prompt that separates operators from suppliers, the titles, and the one-line observation I can fill per lead. Draft email 1 using that same-vertical proof and an opt-out line.

**Related**

* [Validated offers: all pages](#/l/ef726b68c2)
* Event-based targeting playbook
* Manufacturing playbook
* [Build your offer card](#/l/9df28e87c0)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Validated offer: a free Reddit audit

Lesson id 956c0f532c. Source: https://www.skool.com/legion/classroom/80defe3a?md=d4d0b42db0fb44d09456ea775f05eb62

Outcome: When you're done: you'll know why the audit worked, which lists beat scraped lists, and how to write a first line from one real post.

When you're done: you'll know why the audit worked, which lists beat scraped lists, and how to write a first line from one real post.

**Do this now:** copy the template below into a note and fill in the first two lines for your own market.

**Sample figures.** Every number on this page is rounded. They come from one sending workspace, late 2025 to October 2026. These are examples. Your results will differ.

## The offer

I watched an agency offer a free audit. It showed where a company's buyers talk about its category on Reddit, and which threads AI search pulls from. The paid service came after. The ask is small, so it's easy to say yes to.

## What we validated

It got replies and meetings. Across a few dozen campaigns we contacted about 58,000 people, and about 450 were interested. I give no meeting count, because some were duplicates or got cancelled. The newest variants have too few sends to judge.

## Who I would send it to

Marketing leaders at software companies of roughly 10 to 200 people, who already write content. The same template got about 6% replies from them and about 2% from founders. I'd guess founders do this work themselves and need it less, but I haven't tested that. Skip financial companies and companies with no blog, which gave no interested replies.

## How I would build the list

List people by what they post about, not by how big their company is. Here is what each list type got:

* **People who engage with SEO and Reddit posts**: Reply rate: 6.5% to 9.5%; Interested per contact: 2% to 3%
* **Scraped lists of similar companies**: Reply rate: 2% to 5.5%; Interested per contact: 0.3% to 0.65%
* **Marketing leaders at software companies**: Reply rate: 6% to 6.6%; Interested per contact: 0.7% to 1.4%
* **Founders, same template**: Reply rate: 2% to 2.6%; Interested per contact: 0.3% to 0.4%

1. Export people who engage with SEO, Reddit and AI-search posts. A signal tool does this: it watches who likes and comments on posts about a topic.
2. Add companies that launched lately or post on a blog every month.
3. Find up to three people per company with a marketing title.
4. Check each email with a verifier, a tool that tests whether the address is real, before you send.
5. Write the first line from one real post they published. If the first line is generic, they stop reading.

Why I think it works: they were just thinking about this topic, so the offer reaches them at the right time.

## The template

Copy this and fill it in.

Copy

```
Signal: <what they already do, e.g. engages with SEO posts>
Tool to collect them: <tool>
Title filter: <e.g. head of marketing>
First line: <one sentence about their real post>
Ask: Want me to put together a Reddit audit for <company>?
Opt-out: If you do not want these emails, reply stop and I will take you off.
```

## Weak vs good first line

*WEAK, then GOOD*

* **"Hope you are well. We help brands grow on Reddit."**: "Saw your post on switching from a blog to short guides. We get content like that into the threads buyers search."
* **Weak: it could go to anyone, so people delete it.**: Good: it shows you read one thing they wrote, then asks for one thing.

## Post it

Post your signal and your filled first line in the Legion community. Link this page.

Copy

```
Market I'm going after: <market>
Signal I picked: <signal>
My first line: <line>
Where I'd like feedback: <question>
```

## Before you send

* **Check the list:** every email is verified, with no more than three people per company.
* **Read the line:** it names a post they wrote lately.
* **Keep one ask:** the free audit.
* **Check the inbox type:** send to Google inboxes first, since Outlook-only ones gave no interest.

## Agent prompt

Read this page. For my offer (paste it), give me three things my buyer does online that show they care about my topic. For each, name a tool to collect them and a job title to filter on. Then write a prompt that reads one recent post from a lead and returns a one-sentence first line. If there is no post, return a safe line instead.

**Related**

* [Validated offers: all pages](#/l/ef726b68c2)
* [Four-layer list playbook](#/l/c77138d64f)
* [Build your offer card](#/l/9df28e87c0)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Validated offer: a free sample report instead of a demo

Lesson id 8db5b85eb1. Source: https://www.skool.com/legion/classroom/80defe3a?md=718159695db842269ee66040118fd027

Outcome: When you're done: you'll know the two free-sample offers that got replies from finance buyers, and the list-building steps behind them.

When you're done: you'll know the two free-sample offers that got replies from finance buyers, and the list-building steps behind them.

**Do this now:** copy the template below into a note and fill in the first two lines for your own market.

**Sample figures.** Every number on this page is rounded. They come from one sending workspace, late 2025 to March 2026. These are examples. Your results will differ.

## The offer

I watched an AI-agents company offer boutique private equity and advisory firms a free finished sample instead of a demo. For private equity it was an "overlooked gem" report on one of their portfolio companies. For advisory firms it was a diligence report in the firm's own template. The buyer has nothing to do but read it.

## What we validated

Finance buyers reply to a free finished sample. Across about 8 campaigns we contacted about 26,000 people and got about 550 replies, about 50 interested (about 0.2%), and about 10 asks to set a time. I did not validate held meetings or revenue, and the sending system shows no wins. The client paused full outbound in March 2026, saying the spend was not sustainable without returns.

Treat this as a strong example of the offer, not proof of pipeline.

## Who I would send it to

Private equity firms with roughly 0.5 to 10 billion under management and 5 to 30 people. Send to managing partners, partners and principals. Skip AI or innovation titles, which gave about 650 contacts and no interested replies.

For advisory, pick independent boutiques of 10 to 50 people doing M&A advisory, valuation, transaction advisory or restructuring. Skip the large firms. I would start in the US and Canada, then the UK and the Gulf.

## Why I think it works

Private equity wins on speed to a target. Boutique advisory firms bill hourly and compete on turnaround. A finished sample speaks to both.

## How I would build the list

The original list queries were not kept, so this is the March 2026 plan and the exports.

1. Seed from your repliers. Put the firms that replied interested (about 30) into a lookalike database. Filter by industry words, size band and country. Remove the large firms and anyone already in a campaign.
2. Find the decision makers by title in your enrichment table.
3. Find emails with a waterfall across several providers, and require a verified result.
4. Do a mail-server lookup and keep Google Workspace or custom-server domains only. Drop Outlook and Microsoft 365. On identical copy, Google domains converted about five times better.
5. Classify the firm type with an AI step. It searches the company first and throws out law firms, marketing agencies, software and staffing. Then it reads three to five site pages and assigns a bucket: transaction advisory, valuation and forensic, restructuring, corporate finance, or investment bank. The bucket picks the copy.
6. For private equity, count the portfolio, check the fund was raised in the last three years, and pull 1 to 3 portfolio company names.
7. Dedupe against every earlier campaign. About 25,000 contacts were already used.

Variables I would fill per row: first name, a sector-matched subject, a hook, portfolio company names, diligence type, agent name. Client research suggested paid deal databases as the main private equity source. I can't confirm the team used one.

## The template

Copy this and fill it in.

Copy

```
Subject: close the gap
Body: {{firstName}} - {{portfolioCompany}} and we'll send you a <sample> showing <result they care about>. Done by our agents trained on your thesis. Are you game?
P.S. <one proof line>
Advisory opener: How long does it take {{company}} to deliver a {{diligenceType}} report on a typical engagement?
Opt-out: If you do not want these emails, reply stop and I will take you off.
Step 2 (day 3): <use cases picked for them, or pick one portfolio company>
Opt-out: If you do not want these emails, reply stop and I will take you off.
Step 3 (day 7): Is there anyone better on the team to speak with?
Opt-out: If you do not want these emails, reply stop and I will take you off.
```

The step 3 referral ask drove half the interested replies in one advisory campaign. Best calls to action, in order: "Are you game?", "Worth a quick email back and forth?", "Is there anyone better on the team?" "Just say the word" got zero meetings.

## Weak vs good

WEAK, then GOOD

* **"Can we book a demo of our platform?"**: "{{portfolioCompany}} and we'll send you an overlooked gem report showing small operational changes with outsized EBITDA impact. Are you game?<br><br>If you do not want these emails, reply stop and I will take you off."
* **Weak: it asks for time first, and the buyer has to imagine the value.**: Good: it offers a finished sample and asks for nothing hard.

## What made it work

* **A finished sample,** with nothing for the buyer to do.
* **Six different first-email angles.** The team later narrowed to a few "winners" that did worse (about 8,600 contacts, about 4 interested). Diversity was the feature.
* **"I'd love your feedback" framing,** about twice as good as a direct pitch.
* **Google inboxes, plain text, no open tracking.**
* **A portfolio-company callout in step 2, a step 3 referral ask, and one proof line** in every winner.

## What did not work

* Asking the buyer to name a micro-sector first (friction).
* A "downside risk" offer: about 37 replies, 0 interested from about 2,600.
* Question-only openers, Outlook domains, AI and ops titles, "just say the word".
* A subject line ending in `?` after the name.
* **Private equity, Google domains**: Contacts (about): 4,800; Reply rate: 5%; Interested (about): 20
* **Private equity, Outlook domains, same copy**: Contacts (about): 5,700; Reply rate: 1%; Interested (about): 5
* **Advisory firms, test 1**: Contacts (about): 2,900; Reply rate: 2.6%; Interested (about): 15
* **Advisory expansion**: Contacts (about): 3,000; Reply rate: low; Interested (about): 0

## Post it

Post your free-sample idea in one line. Link this page.

Copy

```
Buyer: <who>
Free sample I could send: <one line>
Where I'd get the list: <source>
Where I'd like feedback: <question>
```

## Before you send

* **Check the list:** every email is verified, with no large firms and no repeats from earlier campaigns.
* **Check the inbox type:** Google or custom-server domains only.
* **Keep one ask:** the free sample.
* **Read the copy:** plain text, one proof line, a title that fits.

## Agent prompt

Read this page. For my buyer (paste it), name the finished sample I could send for free with no input from them. Write it as a one-line offer. Then list the list-building steps in order: the lookalike seeds, the titles, the mail-server check, and the classifier buckets that decide which email version each row gets.

**Related**

* Validated offers: all pages
* [Give a free sample before asking for a call](#/l/6f0c73d4ad)
* Data brokering, step by step
* [Build your offer card](#/l/9df28e87c0)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Validated offer: a free product-page mockup

Lesson id 1b261b34cc. Source: https://www.skool.com/legion/classroom/80defe3a?md=671174524d434ae78a28421b018a6d45

Outcome: Early: thin evidence so far. Missing: how the leads were sourced, the exact email copy, the number of emails sent, and how many calls were booked. The offer and the reply numbers are real. Read this a…

**Early: thin evidence so far.** Missing: how the leads were sourced, the exact email copy, the number of emails sent, and how many calls were booked. The offer and the reply numbers are real. Read this as an offer pattern to test, not as a proven system.

When you're done: you'll know the shape of this offer, the one variable that lifted it, and how to test it yourself.

**Do this now:** copy the template below into a note and fill in the first two lines for one store type.

**Sample figures.** Every number on this page is rounded and client-reported, from one call. These are examples. Your results will differ.

## The offer

I watched an ecommerce design team email a store owner and ask permission to send a free mockup of the store's own product page. The reply delivers the mockup and leads to a page with a booking step. The first ask is "may I send it?", which is a one-word yes.

## What we validated

The ask got positive replies. That was about 60 positive replies, about 0.6% of the people contacted, and about half of those who got a mockup opened it. The email that named the store's bestseller did best, near 1% positive replies. The client thinks a better preview of that product did it, but nothing isolates the cause.

## What we did not validate

I have no booked count, no show count and no send count. Nobody was calling the positive leads yet. A positive reply is far from a booked call, so measure bookings per offer, tighten the first reply and the page it links to, and call the interested leads.

## Who I would send it to

Ecommerce brands with product pages and a product catalog you can read. Titles, size and geography were not recorded. The buyer sees their own page, redesigned, before they spend a minute on a call.

## How I would build the list

We could not find which tool found the stores or supplied the bestseller. Each lead needed store-level data, so some store lookup existed. The client also considered phone validation, which suggests the list had emails but not phone numbers. The steps below are my suggestion, not what the client ran.

1. Find stores on one platform in one niche, using a store directory or a technology-lookup tool.
2. Scrape each store's homepage and its best-selling collection to get the top product and its page.
3. Find the owner or ecommerce lead and a verified email.
4. Store the product name and page link as per-lead variables.

## The template

Copy this and fill it in. I do not have the original text, so this is only the shape.

Copy

```
Subject: quick idea for {{bestsellerName}}

Hey {{firstName}}, I was on {{storeName}} and noticed your {{bestsellerName}} page.
Mind if I send over a free mockup of how I'd redesign it?

If you do not want these emails, reply stop and I will take you off.
```

## Weak vs good

*WEAK, then GOOD*

* **"We help ecommerce brands convert more. Want a call this week?"**: "I noticed your {{bestsellerName}} page. Mind if I send a free mockup of how I'd redesign it?

[image: image] If you do not want these emails, reply stop and I will take you off."

* **Weak: it asks for a call before they have seen anything.**: Good: it names a product they care about and asks for one yes.

## Post it

Post your free sample idea and the one variable you will scrape in the Legion community. Link this page.

Copy

```
Market I'm going after: <store type>
Free sample I'd send: <sample>
Variable I'll scrape per lead: <variable>
Where I'd like feedback: <question>
```

## Before you send

* **Check the sample:** you can make it from their public page in under 20 minutes.
* **Keep one ask:** permission to send it, not a call.
* **Check the variable:** it is filled for every lead, with a verified email.
* **Track three numbers:** replies, sample opens and booked calls, kept separate.

## Agent prompt

Read this page. For my offer (paste it), find a free sample of my work that I can make from the buyer's own public page in under 20 minutes. Write the "may I send it?" email using one variable I can scrape per lead and an opt-out line. Then list how I will measure replies, sample opens, and booked calls separately for the first 300 sends.

**Related**

* [Validated offers: all pages](#/l/ef726b68c2)
* Booking levers
* Reply to booking
* [Build your offer card](#/l/9df28e87c0)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Validated offer: an event-day email for a data center provider

Lesson id df80274494. Source: https://www.skool.com/legion/classroom/80defe3a?md=ce6a114fc21a4b6ca65ac1aa3c6b7905

Outcome: Early: thin evidence so far. Treat this as an event-email pattern, not a proven result. Missing:

**Early: thin evidence so far.** Treat this as an event-email pattern, not a proven result. Missing:

* How the attendee list was built.
* The reply rate.
* How many meetings the campaign booked.
* Any revenue.

When you're done: you'll know how an event email asks for a short meeting, how to build an attendee list for any event, and how much weight to give this result.

**Do this now:** copy the agent prompt at the bottom into your agent and run it for one event in your market.

**Sample figures.** Every number on this page is rounded. They come from one sending workspace, September 2025. These are examples. Your results will differ.

## The offer

I watched a data center provider email the people attending an AI conference. The provider sells GPU-ready colocation on a clean-power grid. The ask was small: come and see us at the booth.

## What we validated

The campaign went to about 400 contacts and got about 50 responses. Those responses were not classified consistently, so I cannot call them interested leads or calculate an interest rate. Here is what I did not validate:

* **The label:** two documents call the same "about 50" interested in one and replies in the other. I say responses until they are classified.
* **Rates and meetings:** no reply rate and no booked-meeting count for this campaign. Two meetings were booked within days after the event, but they were not labeled by campaign.
* **Revenue:** none.
* **What came after:** the provider's outbound went quiet within six months, so this did not establish a steady pipeline.

## Who I would send it to

People attending an AI infrastructure conference who could use GPU hosting or colocation. I would look for AI, GPU, cloud and software operators. The campaign record does not establish which titles or company sizes responded.

## How I would build the list

I could not find how this list was built, and no script or file survives. A list of about 400 suggests a small, curated attendee or exhibitor list, not a database pull. Here is the method I use for any event, which I have also used for game and manufacturing clients:

1. **Find the roster.** Look for the attendee directory, speaker page, sponsor page and exhibitor list. Check the event app. Check the event's LinkedIn Event page for RSVPs.
2. **Scrape it.** For one page, use a point-and-click scraper such as Instant Data Scraper. For paginated pages, use a no-code scraper. For big conference portals, use a Google Search API on RapidAPI to return the exhibitor page URLs, then scrape those. For ordinary sites, a web scraper API turns pages into CSVs.
3. **Tier every company** with an AI step: operator or buyer (end user), partner, competitor, or not relevant. Exhibitors are mostly vendors, so be strict. See the event-based targeting playbook.
4. **Find people and emails.** Use the roster names where you have them. For companies with no named people, search by title. Verify every email, since an unverified event list once bounced over half.
5. **Add colleagues.** Find people at the same company who are not registered yet.
6. **Write the hook** from something true about each company.
7. **Set three send dates:** email 1 two to three weeks before the event, email 2 one week before, and email 3 on event day.

Size an event campaign at 200 to 500 contacts. Check the exhibitor list first, because a paid booth is itself a budget signal.

## What made it work

I cannot tell what caused the responses. These are five parts of the event pattern I would test:

* **A relevant audience** attending the same event.
* **A time-bound reason** to write.
* **A low-effort ask:** the original campaign invited people to a booth.
* **A concrete proof fact** and a P.S. with the original booth number as a second angle.
* **A small list** from one event, which is also the limit: the copy expires after the date.

## The template

Three emails in one thread: email 1 two to three weeks before the event, email 2 one week before, and email 3 on event day. Fill in each one. Keep the opt-out line in every email.

Email 1, two to three weeks before the event:

Copy

```
Subject: Attending <event>?

Hello <first name>, <hook: one true line about their company>

We specialize in <what you sell>. <one concrete fact about your facility>.

<If you have a booth: P.S. we'll be at booth <number>. Happy to show you what we're building. Otherwise: Could we grab a coffee near <venue>?>

If you'd rather I didn't email you again, reply no thanks.
```

Email 2, as a reply in the same thread one week before the event:

Copy

```
Hello <first name>, will you be at <event>? <If you have a booth: I can show you <one useful thing> at booth <number>. Otherwise: Could we grab a coffee near <venue>?>

If you'd rather I didn't email you again, reply no thanks.
```

Email 3, as a reply in the same thread on event day:

Copy

```
Hello <first name>, I'm at <event> today. <If you have a booth: If you'd like to stop by booth <number>, let me know. Otherwise: If you'd like to grab a coffee near <venue>, let me know.>

If you'd rather I didn't email you again, reply no thanks.
```

## Weak vs good email

WEAK, then GOOD

* **"Subject: Quick question. We offer best-in-class data center solutions. Can we book a 30-minute call?"**: "Subject: Attending <event>? One true line about them, one fact about the facility, and an ask to meet at the booth if you have one, or for coffee if you do not."
* **Weak: it could go to anyone, and it asks for a call before they know you.**: Good: it ties to a date they care about and asks for one easy meeting at the event.

## Other event results

I saw two other clients send to events. A game-tech studio's event sends replied at about 20% (see [gaming studios](#/l/11cad91e8e)). A manufacturer's event sends booked 0 to 1 meetings each on small samples (see [humidification](#/l/c222d22c66)).

## Post it

Post the event you picked and your three send dates in the Legion community. Link this page.

Copy

```
Event I'm going after: <event>
Where the roster is public: <link>
My send dates: <2 to 3 weeks before, 1 week before, event day>
Where I'd like feedback: <question>
```

## Before you send

* **Check the roster:** you found a public attendee, speaker, sponsor or exhibitor list.
* **Tier the companies:** vendors and competitors are out before you find emails.
* **Verify every email:** run a verifier on the whole list.
* **Check the dates:** send email 1 two to three weeks before, email 2 one week before, and email 3 on event day.
* **Keep one ask:** invite them to your booth if you have one, or ask for coffee near the venue.
* **Keep it plain:** use plain text, turn open tracking off, and include an opt-out line in every email.

## Agent prompt

Read this page. Find the three biggest events my buyers attend in the next 90 days (paste my buyer). For each, tell me where the attendee, speaker, sponsor and exhibitor lists are public, and which scraper fits. Give me a tier prompt that splits buyers from vendors. Draft three emails for one event: email 1 two to three weeks before, email 2 one week before, and email 3 on event day. Ask for a booth visit only if I have a booth; otherwise ask for coffee near the venue. Include a true detail about each company and an opt-out line in every email.

**Related**

* Validated offers: all pages
* Event-based targeting playbook
* [Gaming studios: event lists](#/l/11cad91e8e)
* [Build your offer card](#/l/9df28e87c0)

**Stuck?** Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

## Group: Deliverability Masterclass


### Module 1: Domains and inboxes

Lesson id be009da492. Source: https://www.skool.com/legion/classroom/80defe3a?md=e13330e2a8f94dba9b840f93ef7ca539

Outcome: Outcome: if you have domains but no clear count of what they can send, make a domain and inbox register for your daily send goal.

**Outcome:** if you have domains but no clear count of what they can send, make a domain and inbox register for your daily send goal.

**Check:** the register shows your target and chosen inboxes per domain. It shows the Active and Ready counts, fully staffed rows, full-ramp ceiling and today's capacity from observed approved cold limits. It shows any target or reserve gap. If you have no target, write `target unprovided`. Show the count formula. Add one exception row marked `HOLD` and name the role that must set the target. Do not invent a full fleet. Each known row has a planned role, observed status and its own approved real-sender inboxes. A purchased domain needs its real purchase date. A provisioned inbox needs its real sender and planned or actual inbox date. Mark missing facts `unknown` and hold that row. Never use your main domain or a made-up sender.

**Who this is for:** you're about to buy your first sending domains, or you've got a pile of domains and inboxes and no clear plan for them.

Buy separate sending domains, put 2-3 inboxes on each, and give every inbox a real person's name. That's the whole module. The rest is doing it in the right order.

## Why this comes first

Every other step runs on a clock that starts here. Warmup can't start until inboxes exist. Inboxes shouldn't exist until the domain has sat for a bit. So the day you buy domains is the day your sending date gets set.

## The setup steps

1. **Work out your daily number.** Decide how many cold emails a day you need. Choose 2 or 3 inboxes per domain. At the full 20 cold emails per inbox, use `Active needed = ceil(target / (chosen inboxes per domain x 20))`. Set `Ready needed = Active needed`. Inspect each real domain row. Count an Active or Ready domain only if that same domain has the chosen number of distinct approved inboxes. Each inbox needs a real sender within that person's 20-inbox ceiling. Use only the chosen inboxes to count its capacity. Never combine partial rows. `Full-ramp ceiling = complete Active rows x chosen inboxes per domain x 20`. This is a theoretical ceiling, not today's sendable capacity. An inbox starts cold at 4/day after three full weeks of warmup and a score of at least 95. Raise it at most once a week along 4, 8, 12, 16, 20. Each rise needs a score of at least 85. It also needs a new limit no more than twice its lowest actual sending-day count from the last complete week. Going past 8 needs more than one positive reply per 500 contacts too. See [Modules 3](#/l/2c002c0eaa) and [4](#/l/3307540775). `Current sendable capacity = sum of observed approved cold limits for selected inboxes on complete Active rows`. An incomplete row adds zero and stays `HOLD`. A Ready reserve stays at 0 cold until activated. If a limit or gate is unobserved, mark current capacity `unknown` and the target `HOLD`, not 20/day. Otherwise show `max(0, target - current sendable capacity)` as the current shortfall. Count complete Ready rows by the same per-domain rule. Show missing approved inboxes on incomplete Ready rows. Show how many Ready rows are still needed for a full reserve. Check: write the Active and Ready counts, complete staffed Active domains, full-ramp ceiling, observed current capacity, any current target shortfall and any reserve staffing gap.
2. **Never send cold from your main domain.** Your main domain runs your real email - invoices, clients, your team. Keep it out of cold email completely. Check: your main domain is on none of your sending lists.
3. **Pick your domain names.** Go .com and .pro first. .pro domains are ripping right now, and they're cheap to buy. Check the renewal price before you buy many. .org and .co are fine too. Use names that fit your business, like variations of your brand. Don't pretend to be a different company. Check: someone landing on the domain would understand which real business sent the email.
4. **Agencies: keep client names off sending domains.** If the client leaves, a domain with their name on it is dead weight. A neutral domain can serve the next client. Check: no client brand name appears in any sending domain.
5. **Look at aged domains.** Older domains help, most of all for Microsoft inboxes and markets full of security gateways. Ask what the domain was used for, not only how old it is. A 10-year-old domain that used to send spam is worse than a new one. Check: for every aged domain, you know its past use and you've run it through a blacklist check.
6. **Buy in small batches.** Don't drop one big order. Spread your purchases out over days or weeks. Porkbun, Spaceship and Dynadot all work. Check: no single order covers your whole domain count.
7. **Wait up to 14 days before adding inboxes.** New domains get looked at hard by blacklists and filters. Let them sit. Use that time to set DNS and put up a real page ([Module 2](#/l/cc27398eee)). Check: each domain has a purchase date, and inbox setup is booked for after the wait.
8. **Create 2-3 inboxes per domain.** This holds for Google Workspace and for a real Microsoft 365 tenant. Go Google first: over the last full year, Google has performed about twice as well as Microsoft 365. Buy only a little Microsoft 365, just for diversification, so one provider's filtering call can't take down your whole campaign. Basically all the major inbox providers run on the same underlying source, so pick one on the features it gives you for the price. Don't run a fleet of plain SMTP inboxes instead: when the SMTP rules change, the whole fleet can go down at once. Check: no domain has more than 3 inboxes on Google or Microsoft 365.
9. **Use real senders.** Every inbox needs a real person behind it. Change to a different real person every 10-20 inboxes. If you don't have enough real people, run fewer inboxes - don't make up fake ones. Check: you can name the actual human behind every sender name.
10. **Set a full signature.** Name, title, company and address on every inbox. Keep it plain text. Check: open a sent test email and the signature shows all four.
11. **Give every domain a status.** Track each one as purchased, provisioned, preparing, ready, active, resting or quarantined. Paid-for doesn't mean ready. Check: one sheet or table shows every domain and its status today.

## What good looks like

* You know your complete Active and Ready domain counts, real-sender capacity and approved current limits; any target or reserve gap is explicit.
* Every domain is separate from your main one, fits your business, and has a known history.
* Every inbox has a real person, a full signature, and no more than 2 siblings on its domain.
* Inboxes went on only after the domain's planned wait (up to 14 days) was over.

## The common mistake

Buying everything the day you need it. Then you add inboxes the same day and start sending the next week. That skips the wait, skips warmup, and burns the domains you just paid for. Buy early, buy in batches, and let the clock run.

## Show me: the agency team

Back to the agency team from my consult. They need 2,000 cold emails a day of usable capacity. These are my numbers for a team like that, not their results.

1. **Daily number** - 2,000 a day.
2. **Per domain** - choose 3 inboxes on Google: 3 x 20 = 60 a day per fully staffed Active domain. Choosing 2 would give 40 a day and require 50 Active domains.
3. **Active domains** - ceil(2,000 / 60) = 34 domains at 3 inboxes each, or 102 active inbox slots.
4. **Reserve** - another 34 domains, so the fully staffed fleet needs 68 domains and 204 inbox slots.
5. **Buying** - I'd split the 68 into small batches over a few weeks, .com and .pro first, checking the history on any aged ones.
6. **Wait** - each batch sits up to 14 days before inboxes go on. DNS and landing pages get done during the wait.
7. **Senders and gap** - 102 active inboxes need at least 6 real people at the 20-inbox ceiling. All 204 Active and Ready inboxes need at least 11. With only 4 real people and no other inbox commitments, there are 80 sender slots. Say 26 of the 34 three-inbox Active domain rows each have 3 approved real-sender inboxes. The other 8 do not. Those 26 complete rows have a 1,560/day full-ramp ceiling. At least 440/day remains unmet. The Ready reserve cannot be fully staffed. At 2 inboxes per domain, 34 complete Active rows have a 1,360/day full-ramp ceiling. Plan 50 Active domains for the target. If 40 rows each have 2 approved inboxes and the other 10 do not, those 40 complete rows have a 1,600/day full-ramp ceiling. That leaves 400/day unmet. Split inboxes across incomplete rows can only lower these ceilings. Today's capacity may be lower until each inbox completes warmup and its observed ramp permits 20/day.
8. **Statuses** - all 68 go in one table: purchased, provisioned, preparing, ready, active.
9. **Whole-domain check** - for a 100/day target at 2 inboxes per domain, suppose 5 sender slots are assigned with no free slots: 2 Active domain rows each have 2 approved inboxes at 20/day and a third has 1. Only the first 2 rows are complete, so current capacity is 80/day and the target is short by 20/day. The fifth inbox cannot complete the third domain.
10. **Split-assignment check** - with 3 inboxes chosen per domain, suppose 2 Active domains each have 2 approved inboxes and no free sender slots. Neither row is complete: counted full-ramp ceiling and current sendable capacity are both 0/day. Every positive daily target remains unmet; a 100/day target is short by 100/day. Hold both rows instead of pooling their 4 inboxes.

## The whole system

Copy

```
flowchart TD
    A[Daily target and 2 or 3 inboxes per domain] --> B[Active needed = ceil target /<br/>inboxes per domain x 20]
    B --> C[Ready needed = Active needed]
    C --> D[Inspect each domain row<br/>chosen approved inboxes on that domain?]
    D --> C1[Count only complete Active rows<br/>HOLD each incomplete row]
    C1 --> V[Theoretical full-ramp ceiling = complete Active rows<br/>x inboxes per domain x 20]
    V --> W[Current capacity = observed approved limits<br/>after warmup and ramp gates]
    W --> T{Current evidence complete<br/>and target met?}
    T -- no --> X[Show current shortfall or unknown<br/>and HOLD target]
    X --> Y
    T -- yes --> Y{Enough complete Ready rows<br/>for the reserve?}
    Y -- no --> Z[Show reserve staffing gap]
    Y -- yes --> E[Pick names<br/>.com and .pro first, .org and .co fine]
    Z --> E
    E --> F{Agency?}
    F -- yes --> G[No client names on domains]
    F -- no --> H[Variations of your real brand]
    G --> I{Aged domain?}
    H --> I
    I -- yes --> J[Check past use and blacklists]
    I -- no --> K[Buy in small batches]
    J --> K
    K --> L[Status: Purchased]
    L --> M[Wait up to 14 days]
    M --> N[DNS and real page<br/>Module 2]
    N --> O[Create 2-3 inboxes per domain<br/>Google first, a little Microsoft 365]
    O --> P[Real sender per 10-20 inboxes<br/>full plain-text signature]
    P --> Q[Status: Provisioned]
    Q --> R[Warmup<br/>Module 3]
```

## Tool jobs

*Job, then What we use, then Real alternatives*

* **Buy domains**: Porkbun, Spaceship, Dynadot - Namecheap, Cloudflare Registrar, a managed provider like Mail Legion
* **Check a domain's history**: MXToolbox, Spamhaus lookups - Any blacklist lookup, the Wayback Machine for past use
* **Host inboxes**: Google Workspace, Microsoft 365 - Managed inbox providers (Mail Legion, Zapmail, Hypertide)
* **Track domain status**: A simple table - Your sequencer's tags, a database, a Mail Legion workspace

**Mix and match with your agent.** Feed the API docs of your registrar, inbox provider and sequencer straight into your own agent. Ask it to build your domain table and map each step here onto your tools.

## Where Mail Legion fits

Mail Legion does a lot of this module for you. From its public site:

* **Buying domains** - it screens domains for blacklist signals before they enter your inventory, buys through small, approved plans with weekly purchase caps, and spreads purchases across registrar accounts.
* **Aged domains** - it sells aged domains with a record of their health checks, and burned domains are never sold.
* **Pre-warmed inboxes** - it sells inboxes that graduate on placement scores, not just age.
* **Agencies** - it keeps client names out of sending domains, and gives each client its own workspace with separate domains, inboxes, billing and keys.

It's invite-only, with quoted pricing, and it connects through EmailBison. It's optional - every step above works without it.

*Disclosure: Mail Legion is our own product. If you sign up, we earn from it.*

## Automations

* **Domain readiness check** (Mail Legion feature, not a free container) - every new domain gets checked before it's allowed to send: DNS, blacklists and the landing page. Do it with the checklist in [Module 2](#/l/cc27398eee), or let Mail Legion screen domains for blacklist signals before they enter your inventory.

Next: [Module 2 - DNS records](#/l/cc27398eee)

## Your artifact: provisioning register

The agency team example above shows the capacity math. Now fill the register for your own domains. Keep a row even when the domain is only planned. Mark missing evidence `unknown`. If you have no target yet, record `target unprovided`. Write `Active = ceil(target / (chosen inboxes per domain x 20))` and `Ready = Active`. Add one exception row with `HOLD` and evidence owner `campaign owner, unassigned`. Replace the exception with the full slot count once the target is set. List each approved inbox address, real sender and observed current cold limit on its own domain row. Count complete Active and Ready rows apart. Each needs the chosen number of distinct approved inboxes on that same domain. Keep each real sender within the 20-inbox ceiling. Mark an incomplete row `HOLD` and count zero capacity from it. Calculate `theoretical full-ramp ceiling = complete Active rows x chosen inboxes per domain x 20`. For today's capacity, sum the observed approved cold limits of selected inboxes on complete Active rows. Include an inbox only when its warmup and ramp gates are observed. A missing gate or limit makes current capacity `unknown` and the target `HOLD`. Otherwise show `max(0, target - current sendable capacity)`. Show the Ready reserve gap from incomplete or absent Ready rows. Do not borrow inboxes from another domain.

**Target cold sends/day:** \_\_\_ **Chosen inboxes/domain (2 or 3):** \_\_\_ **Real-sender slots available to this fleet:** \_\_\_ **Active needed:** \_\_\_ **Ready needed:** \_\_\_ **Complete Active rows:** \_\_\_ **Complete Ready rows:** \_\_\_ **Theoretical full-ramp ceiling/day:** \_\_\_ **Observed current approved cold limits/day:** \_\_\_ **Current sendable capacity/day:** \_\_\_ **Current target shortfall/day:** \_\_\_ **Ready staffing gap (inboxes):** \_\_\_

*Candidate domain or planning slot, then Planned role, then Provider, then Purchase date, then Planned inbox date, then Approved inbox addresses, real senders and current cold limits, then Complete at chosen inbox count?, then Observed status, then History/blacklist check, then Decision*

* : - - - - - - - -

Check your math against the target when it is known. The exception row is a complete HOLD plan, not a sized fleet. No held row may be called purchased, provisioned or ready without the evidence in the opening check.

### Module 2: DNS records

Lesson id cc27398eee. Source: https://www.skool.com/legion/classroom/80defe3a?md=18016679770e4315b206ec1d3bcee714

Outcome: Outcome: if mail lands in spam and you have never checked your domain records, make a dated readiness record. It holds the exact DNS values and test results for each sending domain.

**Outcome:** if mail lands in spam and you have never checked your domain records, make a dated readiness record. It holds the exact DNS values and test results for each sending domain.

**Check:** a second operator can reproduce the MX, SPF, DKIM and DMARC checks, open the landing page, confirm the blacklist lookups, and agree with your pass or fail decision. A setting copied into a console is not evidence that it passed. If you have no domain or live observations yet, write `domain unprovided` and `unknown` for each check, name the role that must collect the evidence, and mark readiness `FAIL - evidence unavailable; sending HOLD`. That is a complete hold record, never a passing domain.

**Who this is for:** you've bought sending domains and you're in the wait before inboxes go on. Or your emails land in spam and you've never checked your records.

Set SPF, DKIM and DMARC on every sending domain, and point every domain at a real page. Then check it all before anything sends. A domain that can't prove who it is gets filtered, no matter how good the email is.

Authentication tells the receiving side you're allowed to send from that domain. It doesn't tell them the person wants your email. So passing these checks is the minimum.

## The records, in plain words

* **MX** - where replies to this domain get delivered. Your inbox provider gives you these.
* **SPF** - the list of services allowed to send as this domain.
* **DKIM** - a signature on every email that proves it wasn't changed on the way.
* **DMARC** - tells receivers what to do when an email passes neither SPF nor DKIM for your From domain, and sends you reports.

## The setup steps

Do these for every sending domain. Use the examples below with your own domain in place of example.com.

1. **Move DNS somewhere you can manage in bulk.** Cloudflare works well. Your registrar's DNS is fine if it's easy to edit. Check: you can see and edit every record for the domain in one place.
2. **Add the MX records from your inbox provider.** Google Workspace and Microsoft 365 both show you the exact values during setup. Copy them, don't type them. Check: send an email to the new inbox from another account and it arrives.
3. **Add one SPF record.** Only one per domain. Two SPF records break both of them. For Google it looks like this: `v=spf1 include:_spf.google.com ~all` For Microsoft 365: `v=spf1 include:spf.protection.outlook.com ~all` Only include services that send as this domain. SPF fails beyond 10 DNS lookups; every `include` counts. Keep below 10 as an operating buffer. Check: a lookup tool shows exactly one SPF record, it passes, and it uses fewer than 10 lookups.
4. **Turn on DKIM in your inbox provider's admin.** DKIM is set per domain, and you can only do it once the domain is added to Google Workspace or Microsoft 365. Generate a 2048-bit key in the Google Admin console or the Microsoft 365 Defender portal. Publish the record it gives you (one TXT on Google, two CNAMEs on Microsoft 365), then go back and switch signing on. People forget that last part. Check: send yourself a test, open the original message headers, and look for `dkim=pass`.
5. **Add DMARC, starting at p=none.** Put a TXT record at `_dmarc.example.com`: `v=DMARC1; p=none; rua=mailto:dmarc@example.com` p=none means "watch, don't block yet." The rua address gets the reports. Send them to an inbox you'll read or a free DMARC report tool. If reports go to an address on another domain, that domain needs a TXT record at `example.com._report._dmarc.yourreportdomain.com` with `v=DMARC1`. Most DMARC report tools set this up for you. Check: the record resolves and the test email headers show `dmarc=pass`.
6. **Move DMARC to quarantine once it passes clean.** Start warmup at p=none - reports only arrive once mail flows. When 1-2 weeks of warmup reports show your own mail passing SPF and DKIM, change `p=none` to `p=quarantine`. If you ever see DMARC at p=reject with failing alignment, drop it back to quarantine while you fix it. Check: reports show your mail passing, and the policy reads quarantine.
7. **Put a real page on every domain.** Either its own page with real business info - address, phone, a way to get in touch - or a redirect to your real site. Someone who clicks through should understand which business sent the email. Check: visit the bare domain in a private browser window and it lands on a working page about your business.
8. **Skip shared tracking.** Open and click tracking on a shared domain ties you to everyone else using it. Turn tracking off, or set a custom tracking domain per sending domain in your sequencer. Check: links in a test email don't point at your sequencer's shared tracking domain.
9. **Check the blacklists.** Look the domain up on Spamhaus DBL and SURBL, and run a broad MXToolbox check. A listing on a brand new domain means you replace it, not repair it. Check: clean on Spamhaus DBL and SURBL.
10. **Know the big-sender rules.** Google treats you as a bulk sender at about 5,000+ emails a day to Gmail. Bulk senders need SPF, DKIM and DMARC aligned with the From domain, and one-click unsubscribe on marketing mail. All senders should keep the user-reported spam rate in Postmaster Tools under 0.3%. Aim for under 0.1%. Read the source: [Google's email sender guidelines](https://support.google.com/a/answer/81126). Check: Postmaster Tools is set up for your sending domains so you can see the spam rate.
11. **Recheck before every launch and every week.** Records get changed, keys rotate, people delete things. A check from last month doesn't tell you what's live today. Check: your readiness check (below) passed within the last week for every domain on the campaign.
12. **If you use domain masking, test what a visitor really sees.** Mitchell's public guide covers EmailGuard's domain masking proxy, which can show your real site under a sending domain. If the site host does not work with it, it can fall back to a plain redirect and lose the mask. Open the bare sending domain in a private window and check what loads. Do not assume the mask works because the domain sits in a dashboard. Masking never replaces SPF, DKIM or DMARC, and it does not prove a person wants your email. Check: the bare domain loads the page you expect, or the redirect fallback is recorded and accepted on purpose.

Illustration: an outbound agency offers facilities managers at multi-site property firms a 15-minute HVAC maintenance review with a commercial contractor. It opens its sending domain in a private window and confirms that the contractor's real site loads, then checks SPF, DKIM and DMARC separately. The email line to the facilities manager is: "Would a 15-minute review of HVAC coverage across your sites help before the next breakdown?"

## What good looks like

* Every sending domain has one SPF, DKIM signing on, DMARC published and MX working.
* Test emails show `spf=pass`, `dkim=pass` and `dmarc=pass` in the headers.
* Every domain lands on a real page, and it's clean on Spamhaus DBL and SURBL.
* You've got a dated check for every domain, not a memory of setting it up once.

## The common mistake

Adding a second SPF record instead of editing the first one. You add a new tool, paste its SPF line in as a new record, and now the domain has two. That fails SPF for everything. Always edit the one record and add the new `include` to it.

## Show me: the agency team

Same agency team, same 2,000-a-day target. These are my numbers for a team like that, not their results.

1. **Scope** - 68 domains (34 active, 34 reserve), all on Google.
2. **DNS host** - all 68 moved to one Cloudflare account so records can be set and checked in bulk.
3. **Records** - each domain gets Google MX, one SPF with `include:_spf.google.com`, and DMARC at p=none.
4. **During the wait** - all of this happens in the up-to-14-day wait from [Module 1](#/l/be009da492), before a single inbox exists.
5. **Pages** - every domain gets a page or a redirect to the agency's real site. No client names on any of it.
6. **Blacklist check** - any domain listed on Spamhaus DBL or SURBL at this stage gets swapped before inboxes go on.
7. **After the domain is added to Workspace** - generate its DKIM key, publish it, and switch signing on for the domain. A test email per domain confirms all three pass. Warmup starts at p=none, and DMARC moves to quarantine once 1-2 weeks of warmup reports come back clean.
8. **Weekly** - the readiness check runs across all 68. Anything that fails drops out of the ready count until it's fixed.

## The whole system

Copy

```
flowchart TD
    A[Domain status: Purchased] --> B[Move DNS to one manager<br/>Cloudflare or registrar]
    B --> C[MX from inbox provider]
    C --> D[One SPF record<br/>under 10 lookups]
    D --> E[DKIM 2048-bit<br/>publish, then switch signing on]
    E --> F[DMARC p=none<br/>rua reports on]
    F --> G[Real page or redirect<br/>to the real business]
    G --> H[Tracking off or<br/>custom tracking domain]
    H --> I{Spamhaus DBL and SURBL clean?}
    I -- no --> J[New domain: replace it]
    J --> A
    I -- yes --> K[Send test email]
    K --> L{spf, dkim, dmarc all pass?}
    L -- no --> M[Fix the failing record]
    M --> K
    L -- yes --> P[Status: Provisioned<br/>on to warmup at p=none, Module 3]
    P --> N{1-2 weeks of warmup<br/>DMARC reports clean?}
    N -- not yet --> N2[Keep p=none, fix what fails]
    N2 --> N
    N -- yes --> O[Move DMARC to p=quarantine]
    O --> Q[Readiness check<br/>every week and before every launch]
    Q -- fail --> M
```

## Tool jobs

*Job, then What we use, then Real alternatives*

* **Host DNS**: Cloudflare - Your registrar's DNS
* **Generate DKIM keys**: Google Admin console, Microsoft 365 Defender portal - Whatever admin your inbox provider gives you
* **Read DMARC reports**: A dedicated inbox - Any free DMARC report tool
* **Check records and blacklists**: MXToolbox, Spamhaus lookups - `dig` on the command line, any DNSBL lookup
* **Watch Gmail spam rate**: Google Postmaster Tools - No real alternative for Gmail's own number
* **Host the domain page**: Cloudflare - Any web host, or a redirect at your registrar

**Mix and match with your agent.** Feed the API docs of your DNS host and inbox provider straight into your own agent. Ask it to write the records for each domain, then check them back for you.

## Where Mail Legion fits

Mail Legion handles the page-per-domain part of this module. From its public site:

* **Landing Factory** - gives each domain its own page on your Cloudflare account instead of pointing every domain at one shared redirect, and checks nightly which pages are serving correctly.
* **Records through setup** - it carries mail authentication records through provisioning before sending begins.

Its site says a working page doesn't guarantee delivery, and I agree. It still pays to run the checks above yourself.

It's invite-only, with quoted pricing, and it connects through EmailBison. It's optional - every step above works without it.

*Disclosure: Mail Legion is our own product. If you sign up, we earn from it.*

## Automations

* **Domain readiness check** (Mail Legion feature, not a free container) - for every domain: one valid SPF under 10 lookups, DKIM published, DMARC published, MX working, Spamhaus DBL and SURBL clean, and the bare domain landing on a real page. Each domain gets a pass or fail with the reason and the date. Run it on every new domain, every week, and before every launch - by hand, or hand this list to your own agent. Mail Legion does the landing page and blacklist parts for you with nightly checks. A domain that fails comes out of your ready count until it passes.

Next: [Module 3 - Warmup](#/l/2c002c0eaa)

## Your artifact: domain readiness record

The agency example above shows when each check happens. Record the actual values and observations for one of your sending domains, then repeat for the others. Do not mark a record ready from setup screenshots alone. If no domain was supplied, use one `domain unprovided` exception record, mark every test `unknown`, and put `domain/DNS owner, unassigned` in the decision row. Replace the exception with a record for each real domain before any send.

*Field, then Observed value or result*

* **Domain and check date**:
* **MX values and inbound test**:
* **Single SPF value, lookup count and pass result**:
* **DKIM selector/value and test-header result**:
* **DMARC value, alignment and report destination**:
* **Bare-domain page or redirect test**:
* **Tracking-domain check**:
* **Spamhaus DBL, SURBL and broad blacklist check**:
* **Decision: pass or fail, reason, checker**:

Only a passed, dated record counts toward ready capacity. An exception record is a complete HOLD decision, not ready capacity.

### Module 3: Warmup

Lesson id 2c002c0eaa. Source: https://www.skool.com/legion/classroom/80defe3a?md=8393116354914d7981136f8cfa2f7d5f

Outcome: Outcome: if your new inboxes are ready to warm but you do not know when they can send, make a warmup register. It gives each inbox a cold-send or hold decision.

**Outcome:** if your new inboxes are ready to warm but you do not know when they can send, make a warmup register. It gives each inbox a cold-send or hold decision.

**Check:** every known planned slot or actual inbox has a row with its domain, creation date, warmup start date, warmup week, actual setting, score, cold setting and a ready or hold decision. If the inventory itself is unavailable, use one `inventory unprovided` exception row, name the role that must obtain the roster, and hold every launch decision. Unknown evidence is written as `unknown` and the row is held. No inbox starts cold before the minimum warmup period and the launch score gate, or while its domain lacks the chosen number of ready approved inboxes.

If your sequencer does not expose a numeric score that can be compared with this module's scale, do not turn placement counts into that score. Mark the score `unknown`, keep a new inbox at zero cold, and assign a person to resolve the score gate before launch. The register is complete when every inbox or planning slot has a decision; a held slot is not a ready inbox.

**Who this is for:** your domains have DNS set up and your inboxes exist. They haven't sent a single cold email yet. You want them ready to send without burning them in week one.

Warmup is the 3 weeks you can't skip. A new inbox that starts cold emailing on day one has no sending history, so Google and Microsoft treat it with suspicion.

Warmup works like this. Your sequencer sends small amounts of email between your inbox and a network of other real inboxes. Those emails get opened, replied to and pulled out of spam. Over time, Google and Microsoft see an inbox that sends normal mail and gets normal engagement. That history is what lets your cold email land later.

## The rule

**3 weeks of warmup minimum before the first cold email, and warmup never turns off.**

Warmup keeps running underneath your cold sends for the life of the inbox, even when it's doing well.

## The curve I use

This is per inbox, per day, for Google Workspace and Microsoft 365 inboxes:

*Week, then Warmup emails, then Cold emails*

* **1**: 4 - 0
* **2**: 8 - 0
* **3**: 12 - 0
* **4**: 16 - 4
* **5**: 20 - 8
* **6**: 24 - 12
* **7**: 28 - 16
* **8**: 30 - 20

Weeks 1-3 are pure warmup. Cold sending starts in week 4. The cold column is a target, not an automatic weekly jump. After 8, it climbs only when the campaign wins and real sends support the next step ([Module 4](#/l/3307540775)). The exact ramp curve is pending Dev, and 20 a day is a conservative member cap.

Once a campaign is winning, I let warmup build toward 40 a day while cold stays at the 20-a-day member cap. That's a later target, not where a new inbox starts.

These are my operating numbers. They're not a provider rule and they're not a guarantee.

High-density Outlook setups (the "Azure" kind, with 50-100 inboxes on one domain) run a much smaller curve. That's an advanced setup and it lives in [Module 7](#/l/66d16c3a3a).

## The setup, step by step

1. **Turn warmup on the day each inbox is created.** Connect the inbox to your sequencer and switch warmup on right away. Don't wait for the campaign to be ready. Check: every new inbox shows warmup "on" in your sequencer within a day of being created.
2. **Set the week 1 limit to 4 warmup emails a day.** Most sequencers let you set a daily warmup number and a ramp. Set the starting number to 4. Check: the inbox's warmup setting reads 4 a day, and cold sending is set to 0.
3. **Write down each inbox's start date.** Put it next to the inbox in your tracking sheet or database. The week number drives everything else. Check: every inbox has a start date, and you can say what week it's in.
4. **Step warmup up once a week, following the curve.** Week 2 goes to 8, week 3 to 12, and so on. One change a week, on the same day. Check: each inbox's warmup number matches its week on the curve table.
5. **Read the warmup score before week 4.** Most sequencers show a warmup or health score. Every tool scores differently, so learn what yours means. On a 0-100 scale, I use these lines:
   * **95 or higher** - individually clears the launch score gate; its domain must also be complete before campaign attachment
   * **85 or higher** - fine to keep raising volume
   * **80-84** - hold volume where it is and watch it; do not raise it
   * **Under 80** - warning, hold volume where it is and watch it
   * **Under 50** - pull the inbox off cold sending, keep warmup running

Check: no inbox goes into a campaign with a score under 95 or from an incomplete domain.

1. **Keep warmup on after cold sending starts.** When week 4 arrives, eligible inboxes on complete domains can add cold sends on top. The warmup number keeps climbing for every inbox. Check: an inbox in week 6 shows warmup (24) and a cold limit earned under the ramp rules, up to 12.
2. **Hold any inbox that misses the gate.** If an inbox reaches week 4 and its score is under 95, it stays in warmup. It doesn't get a campaign until it earns one. Keep its domain on cold HOLD until all chosen approved inboxes on that domain are ready, including inboxes that individually cleared 95. Check: every cold-sending domain has the chosen number of approved inboxes at 95 or higher after three full weeks of warmup; incomplete domains send zero cold.

## What good looks like

* Every inbox has a start date, a week number and a warmup score you can see.
* Warmup is on for every inbox you own, including the ones that aren't sending.
* Nothing has sent a cold email before week 4.
* No incomplete domain contributes cold capacity, even if some inboxes on it cleared 95.
* Each inbox started cold at 95 or higher; later increases are held below 85.

## The common mistake

Turning warmup off once the campaign starts.

It feels like it's done its job. Then the cold emails become the only thing the inbox sends. Engagement drops and the score slides. Three weeks later you're wondering why a "warm" inbox is landing in spam.

The other version of this mistake is treating time as the test. An inbox that's been warming for 3 weeks isn't automatically ready. The score has to clear the gate. Time spent warming only counts if the inbox looks healthier at the end of it.

## Show me: warming 102 inboxes for one team

Back to the agency team from my consult. They need 2,000 cold emails a day of usable capacity. On Google, that's 34 domains with 3 inboxes each, so 102 inboxes active, plus the same again warming in reserve.

These numbers are my plan for a team like that, not their results.

1. **Day 1** - all 102 inboxes connect to the sequencer with warmup on at 4 a day. Cold is 0. Each inbox gets its start date.
2. **Weeks 1-3** - warmup steps 4, 8, 12. Zero cold emails go out. This is the part people want to skip.
3. **End of week 3** - I read the scores. Say 96 inboxes are at 95 or higher and 6 are under, each late inbox on a different three-inbox domain. The 6 stay in warmup. The other 12 inboxes on those six domains cleared 95, but their domains are incomplete for cold sending. Only 28 domains, with 84 inboxes, can move to cold-ready.
4. **Week 4** - the 84 inboxes on complete domains start cold at 4 a day: 84 x 4 = 336 cold emails a day. All 18 inboxes on the six incomplete domains stay at zero cold. Say the 6 late inboxes clear 95 a week later; all 18 on those domains can then start at 4 if the other gates still pass.
5. **Weeks 5-8** - if the campaign wins and real sends support each step, the original 84 climb through 8, 12, 16 and 20. The 18 delayed inboxes start at 4 in week 5 and reach 16 in week 8. That makes 84 x 20 + 18 x 16 = 1,968 a day in week 8, 32 short of the 2,000 target. Keep the target on HOLD until observed limits on complete domains provide at least 32 more a day; if every gate and actual send supports another increase, the 18 delayed inboxes can reach 20 in week 9.
6. **The reserve** - the other 102 inboxes warm the whole time, on the same curve. When an active domain gets pulled, a warm one steps in without another 3 weeks of warmup. It still starts cold at 4 a day and climbs, so one fresh domain gives 12 a day on day one. Covering one full 60-a-day domain the same day takes about 5 reserve domains.

That team had been buying fresh infrastructure every two weeks. Two weeks isn't even enough time to warm one batch. A schedule like that means you're always sending from inboxes that haven't finished warming.

## How warmup works

Copy

```
stateDiagram-v2
    [*] --> Created: inbox exists, DNS passes
    Created --> Week1: warmup on, 4 a day, cold 0
    Week1 --> Week2: one week later, warmup 8
    Week2 --> Week3: one week later, warmup 12
    Week3 --> ScoreCheck: end of week 3
    ScoreCheck --> Ready: score 95 or higher
    ScoreCheck --> Hold: score under 95
    Hold --> ScoreCheck: one more week of warmup
    Ready --> DomainCheck: chosen approved inboxes on same domain ready?
    DomainCheck --> Sending: yes, week 4 cold 4; warmup 16 stays on
    DomainCheck --> DomainHold: no, cold 0 for whole domain
    DomainHold --> DomainCheck: recheck missing inboxes and gates
    Sending --> Sending: weekly step, score 85+, real sends support it; past 8 only if campaign wins
    Sending --> Watch: score under 85, hold cold; under 80, watch closely
    Watch --> Sending: score back to 85 or higher
    Watch --> Pulled: score under 50
    Pulled --> Hold: cold to 0, warmup keeps running
    Sending --> Full: week 8 target, warmup 30, cold 20 if ramp gates pass
    Full --> Full: warmup can build toward 40 once the campaign wins
```

## Tool jobs

*Job, then What we use, then Real alternatives*

* **Run warmup**: Warmup built into the sequencer (EmailBison) - PlusVibe, then Instantly as fallback
* **Track start date and week**: A database or sheet keyed by inbox - Your sequencer's tags, if it has them
* **Read warmup score**: The sequencer's warmup or health score - A separate warmup tool's score
* **Step limits up each week**: Your own agent, or Mail Legion's score-gated limits - Changing limits by hand on the same day each week

**Mix and match with your agent.** If you're on a different sequencer, feed its API docs straight into your own agent. Ask it to find where warmup limits, warmup score and cold limits live, then map each step here onto those settings.

## Where Mail Legion fits

Mail Legion sells pre-warmed inboxes. Per its public site, it uses "rolling placement scores and checkpoint gates to decide which inboxes graduate," and "Age alone does not qualify an inbox for sending." It says it will "Preserve score history, continue warmup and start sending at a score-gated limit."

That's the same rule as this module. An inbox earns the right to send with its score, not its age, and warmup doesn't stop at handoff.

If you'd rather buy inboxes that have already warmed, that's the step it handles, subject to available stock. It's optional. Everything above works on your own inboxes.

*Disclosure: Mail Legion is our own product. If you sign up, we earn from it.*

## Automations

* **Ramp scheduler** (Mail Legion feature, not a free container) - each week, find every inbox's week on the curve table. A new ready inbox starts cold at 4 after clearing the 95 score gate and only when its domain has the chosen number of ready approved inboxes. Later increases need an 85 score, cannot rise above double real cold sends from last week, and cannot pass 8 until the campaign wins ([Module 4](#/l/3307540775)). Do it by hand on ramp day, have your own agent draft the changes for you to approve, or let Mail Legion start inboxes at a score-gated limit and keep warmup running.

Next: [Module 4 - Sending limits and ramp](#/l/3307540775)

## Your artifact: inbox warmup register

The worked team plan above separates inboxes that clear the score gate from domains that are complete for cold sending. Do the same for your own inboxes. Use your sequencer's actual score and settings, not the target curve alone. If you have no roster yet, make one `inventory unprovided` exception row with all settings `unknown`, decision `HOLD`, and evidence owner `inbox inventory owner, unassigned`. Replace it with a row for each real inbox before any cold send.

*Inbox or planning slot, then Domain and chosen inboxes/domain, then Created, then Warmup started, then Warmup week, then Warmup on?, then Actual warmup/day, then Score and scale, then Cold limit/day, then Ready or hold, reason and evidence owner, then Next review*

* : - - - - - - - - -

Check every row and its domain cohort against the opening gate. A missing roster, score or chosen approved inbox means cold HOLD for that domain.

### Module 4: Sending limits and ramp

Lesson id 3307540775. Source: https://www.skool.com/legion/classroom/80defe3a?md=ea09954659a4431f9b17958cbe9c0b2c

Outcome: Outcome: if you do not know how fast to raise your send limits, make a per-inbox decision sheet for the next ramp day.

**Outcome:** if you do not know how fast to raise your send limits, make a per-inbox decision sheet for the next ramp day.

**Check:** every proposed limit cites last week's actual sends, the current score, the curve step, the campaign's positive-reply gate and whether its domain has the chosen number of ready approved inboxes. An incomplete domain stays at zero cold. A later increase never exceeds the lower of the curve step or twice actual sends, and no campaign below the winning gate exceeds test volume.

If your sequencer does not expose an equivalent numeric warmup score or per-inbox historical sends, write `HOLD - evidence unavailable` in the decision sheet. Keep a new inbox at zero cold, and do not increase an existing limit. A placement count is not a score; do not convert one into the other. If the inbox roster itself is unavailable, make one `inventory unprovided` exception row with every observation `unknown`, an evidence owner role, and HOLD. Replace it with a row for each actual inbox before any limit change. The sheet is complete when every known inbox has either a sourced proposal or a hold with the missing field and owner named.

**Who this is for:** your inboxes have finished 3 weeks of warmup and cleared the score gate. You're about to send your first cold emails and you want to know how many, and how fast to add more.

Start small and earn every increase. Google and Microsoft judge an inbox by what it sends. Push it from 4 to 20 overnight and you've thrown away 3 weeks of warmup.

## The rules

1. **Start at 4 cold emails per inbox per day.** That's week 4 on the curve.
2. **Raise volume once a week at most.** Same day each week.
3. **After the first cold send, never more than double what the inbox actually sent.** A ready inbox starts at 4. If it sent 4 a day last week, the most it gets this week is 8. An inbox that sent 1 a day can go to 2, not 3.
4. **Cuts happen right away.** Going down is always safe. You never wait a week to lower volume.
5. **20 per inbox per day is a conservative member cap** on Google Workspace and Microsoft 365. The weekly ramp curve in this module is pending Dev.
6. **Volume waits for a winner.** Test volume means weeks 4-5 on the curve (4-8 a day). Don't go past 8 until the campaign has at least 1 engaged lead per 500 contacted, judged only at 1,000 or more contacted (target 1 per 300; under 500 contacted, do not judge). Then drive volume.

I call rule 3 the glide rule. It's the one that saves inboxes. Volume goes up because of what the inbox sent last week.

## The cold curve

Per inbox, per day, Google Workspace and Microsoft 365:

*Week, then Warmup emails, then Cold emails, then Total sent*

* **4**: 16 - 4 - 20
* **5**: 20 - 8 - 28
* **6**: 24 - 12 - 36
* **7**: 28 - 16 - 44
* **8**: 30 - 20 - 50

Warmup runs underneath the whole time (see [Module 3](#/l/2c002c0eaa)). Once a campaign is winning, warmup can build toward 40 a day with cold held at 20. That's 60 emails out of the inbox a day, and only 20 of them go to prospects.

Count warmup separately. When you plan capacity, only approved cold limits on complete sending domains count.

These are my operating targets. They're not a provider rule and they're not a guarantee of inbox placement.

High-density Outlook setups run far lower, at 2-5 cold a day per inbox. That's covered in [Module 7](#/l/66d16c3a3a).

## Capacity math

Your daily capacity is simple:

**sum of approved cold limits for inboxes on complete sending domains**

* 30 eligible inboxes on complete domains at 20 a day = 600 cold emails a day
* The same 30 eligible inboxes at 8 a day = 240 cold emails a day

Plan off the week you're actually in, not week 8. A fleet in week 5 has less than half its full capacity.

## When volume goes up

Only push past test volume once the campaign is winning.

A campaign is winning when it has **at least 1 engaged lead per 500 contacted, at 1,000 or more contacted**. Aim for 1 per 300. Under 500 contacted, do not judge it. The kill line is the reply rate: under 1% is at risk and under 0.7% is a kill. Count contacts, not sends, and count engaged leads, not booked meetings.

Before that, hold volume at a test level. Driving volume into a campaign that isn't working burns inboxes for nothing. Once it's winning, ramp to the ceiling.

## The setup, step by step

1. **Set the first cold limit to 4 a day on inboxes in complete sending domains.** Every chosen approved inbox on that same domain must have finished three full warmup weeks and reached a score of 95 or higher. The whole domain stays at 0 cold until then. The doubling rule starts after each inbox's first week of real cold sends. Check: every first cold limit is 4, and no inbox under 95 or on an incomplete domain has a cold limit above 0.
2. **Pick your ramp day.** One day a week, every week. That's the only day limits go up. Check: your calendar or automation has one ramp day.
3. **Before each increase, read last week's real sends.** Use the inbox's actual cold sends on each scheduled sending day in the last complete week. Use the lowest of those days as the doubling base; a zero day means hold the increase and investigate the pause. Do not substitute the configured limit or a campaign-wide total. Check: you have the daily history and the lowest actual sending-day count per inbox in front of you.
4. **For inboxes already sending, raise the limit to the lower of two numbers:** the next step on the curve, or double what it actually sent. Check: no later increase is more than 2x that inbox's real daily sends last week.
5. **Only raise inboxes with a warmup score of 85 or higher.** An inbox under 85 holds where it is. Under 80, watch it closely. Under 50, drop its cold limit to 0 and keep warmup running. Check: every increase you made this week is on an inbox at 85 or higher.
6. **Cap at 20.** No Google or Microsoft 365 inbox goes above 20 cold a day. Check: sort your inboxes by cold limit. The top number is 20 or less.
7. **Hold at test volume until the campaign wins.** If the campaign isn't at 1 engaged lead per 500 contacted, you can still move from 4 to 8, but do not go past 8. Check list quality, placement, bounces and blacklists before you blame the offer or copy. See [Module 6](#/l/9f98ab5c0e). Check: you can show the positive reply count and delivery checks before you push past test volume or change the offer.
8. **Cut fast when something breaks.** Bounce spike, score drop, provider warning - lower the limit that day. Don't wait for ramp day. If a cut removes a chosen approved inbox, put its incomplete domain on cold HOLD until it is complete again. Check: any inbox with a warning has a lower limit today than yesterday, and no incomplete domain contributes cold capacity.

## What good looks like

* Every inbox has an intended limit, and what your sequencer shows matches it.
* Every cold-sending domain has its chosen number of ready approved inboxes; incomplete domains contribute zero capacity.
* No increase after the first cold send jumped more than double in a week.
* The fleet is at 20 a day only on campaigns that are winning.
* When you see a warning, the limit drops the same day.

## The common mistake

Treating age as permission. "This inbox is 6 weeks old, so it can do 20." Then you push 20 onto an inbox that's been sending 4.

The inbox doesn't know how old it is. Google and Microsoft see what it sends. A jump from 4 to 20 looks the same on an old inbox as on a new one.

The other mistake is running a losing campaign at full volume. When the campaign isn't working, more volume burns inboxes faster.

## Show me: ramping 102 inboxes for one team

The agency team from my consult needs 2,000 cold emails a day. 34 Google domains with 3 inboxes each makes 102 active inboxes. The same again warms in reserve.

These numbers are my plan for a team like that, not their results.

Say 96 inboxes clear the 95 score gate at the end of warmup and 6 clear it a week later, each on a different three-inbox domain ([Module 3](#/l/2c002c0eaa)). The other 12 inboxes on those six domains individually cleared the score gate, but cannot send cold until their domains are complete. That leaves 84 inboxes on 28 complete domains for week 4. The clean plan, if every ramp gate and actual send supports each step:

*Week, then 84 inboxes on complete domains from week 4, then 18 inboxes on delayed domains, then Cold per day, then Short of 2,000/day*

* **4**: 4 - 0 - 336 - 1,664
* **5**: 8 - 4 - 744 - 1,256
* **6**: 12 - 8 - 1,152 - 848
* **7**: 16 - 12 - 1,560 - 440
* **8**: 20 - 16 - 1,968 - 32

1. **Week 4** - the 84 inboxes on complete domains start at 4 a day: 336 a day. The other 18 stay at 0 cold because their six domains are incomplete.
2. **Week 5** - if each of the 84 actually sent 4 on every scheduled sending day, double is 8, which matches the curve. Once the six late inboxes clear 95, all 18 on those now-complete domains start at 4. That's 744 a day.
3. **Week 5, the test** - say the campaign has 1,000 contacted and 6 engaged leads. That's above 1 per 500, so it's winning, and the ramp can go past test volume.
4. **Week 6** - say 3 of the original 84 inboxes on one complete domain only sent 5 a day in week 5 because of a sequencer pause. Their cap is 10 (double 5), not 12. That's 1,146 a day instead of the clean plan's 1,152.
5. **Week 7** - say that domain's bounce rate jumps. Its 3 inboxes drop to 4 that same day instead of 16. That's 1,524 a day instead of the clean plan's 1,560.
6. **Week 8** - if the bounce is fixed and those 3 inboxes actually sent 4 on their scheduled days in week 7, they can climb from 4 to 8. Everything else follows the clean plan. That's 1,932 a day, 68 short of the target. Even without that bounce, the clean plan reaches only 1,968, still 32 short. Do not mark the target met until complete domains' observed approved limits add the missing capacity. Week 9 could reach 2,028 if those 3 send 8 consistently, their next limit of 16 is approved, the delayed 18 reach 20, and all score, placement and campaign gates still pass.

If week 5 had come back at 0 engaged leads after 1,000 contacted, I'd stop the ramp there. More volume on that campaign would burn the inboxes. I'd check list quality, placement, bounces and blacklists first. If the list is clean and mail is reaching inboxes, I'd work on the copy and offer.

## How the ramp decides

Copy

```
flowchart TD
    A[Ramp day, once a week] --> B[Read each inbox's real daily sends last week]
    B --> R{Chosen approved inboxes<br/>complete on this domain?}
    R -- no --> Z[Cold stays at 0<br/>warmup keeps running]
    R -- yes --> C{First cold send,<br/>three full warmup weeks and score 95+<br/>for all chosen inboxes on domain?}
    C -- yes --> Y[Start cold at 4 a day]
    Y --> N
    C -- no --> D{Already sending?}
    D -- no --> Z
    D -- yes --> E{Score 85 or higher?}
    E -- no --> F{Score under 50?}
    F -- yes --> G[Cold to 0 today<br/>warmup keeps running]
    F -- no --> X[Hold at current limit<br/>watch daily]
    E -- yes --> J[Next step on the curve]
    J --> K[Proposed limit = lower of curve step<br/>or 2x real sends, capped at 20]
    K --> H{Proposed limit above 8<br/>and campaign not winning?}
    H -- yes --> I[Hold at test volume, max 8<br/>check list, placement, bounces, blacklists]
    I --> IA{List clean and inbox placement confirmed?}
    IA -- yes --> IB[Review copy and offer]
    IA -- no --> IC[Fix list or delivery, then retest]
    H -- no --> N[Push new limit to sequencer]
    N --> O[Daily watch]
    O --> P{Warning today?<br/>bounce, score drop, provider notice}
    P -- yes --> Q[Cut limit same day]
    P -- no --> A
    Q --> A
```

## Tool jobs

*Job, then What we use, then Real alternatives*

* **Set daily cold limits per inbox**: The sequencer's sending limit (EmailBison) - PlusVibe, then Instantly as fallback
* **Read real sends per inbox**: Sequencer stats or API - An export into a sheet
* **Apply the curve and glide rule**: Your own agent, or Mail Legion - A weekly manual pass with this checklist
* **Judge the campaign**: Engaged leads per 500 contacted - Your sequencer's reply tags plus a manual review

**Mix and match with your agent.** If you're on a different sequencer, feed its API docs straight into your own agent. Ask it to find the per-inbox daily limit and real sends per day. Start a new ready inbox at 4 only when its domain is complete. For later increases, check the campaign-winning gate in step 7 before going past 8, then run steps 3-6 on ramp day.

## Where Mail Legion fits

Mail Legion's public site says "Sending volume follows evidence." For inboxes it hands over, it says it will "start sending at a score-gated limit," and that "Campaign attachment does not remove sending limits."

That's the same idea as this module: volume goes up on evidence, not on a date.

It's optional. You can run every step above yourself.

*Disclosure: Mail Legion is our own product. If you sign up, we earn from it.*

## Automations

* **Ramp scheduler** (Mail Legion feature, not a free container) - on ramp day: start a new ready inbox at 4 after it clears the 95 score gate and its domain has the chosen number of ready approved inboxes. For an inbox already sending, read its real sends and set the lower of the curve step or double those sends, capped at 20. Hold later increases under an 85 score or any increase past 8 until the campaign wins. Do it by hand, or have your own agent draft the changes and show you each one before anything is written to your sequencer. Mail Legion is the done-for-you version: its sending volume follows evidence.

Next: [Module 5 - List hygiene](#/l/904ab3860d)

## Your artifact: next ramp-day decision sheet

The worked team plan above shows a held inbox, a score gate and a campaign gate. Fill one row per inbox from your own sequencer's actual sends. The proposal is for approval; do not let a guessed send count raise a limit.

*Inbox, then Domain and chosen inboxes/domain, then Warmup week, then Current limit, then Lowest actual cold sends on a scheduled day last complete week, then Score, then Curve next step, then Campaign positives/contacts, then Proposed limit or HOLD, then Hold or cut reason, missing-evidence owner, then Approved by/date*

* : - - - - - - - - -

Recalculate every proposed limit and its domain's completeness with the opening check before applying it. Sum only approved cold limits from complete domains for the capacity decision.

### Module 5: List hygiene

Lesson id 904ab3860d. Source: https://www.skool.com/legion/classroom/80defe3a?md=1b9650e476bc4bc281ba1bfedccf06a8

Outcome: Outcome: if a new list is causing bounces, sort it into one main lane, a hold lane and a drop pile. End with a launch-or-hold decision and a count of every suppressed contact.

**Outcome:** if a new list is causing bounces, sort it into one main lane, a hold lane and a drop pile. End with a launch-or-hold decision and a count of every suppressed contact.

**Check:** the final lane counts add back to the input count without double counting. Before launch, attach row-level decisions and the suppression-run date so every actual contact can be checked in exactly one lane. Only sendable, non-gateway, non-suppressed contacts enter the main campaign. Sendable means the verifier said valid, or BounceBan said deliverable on a catch-all. Unknown verifier or MX results stay on hold until resolved. An illustrative count plan without source rows is a complete HOLD decision, not a certified launch list.

**Who this is for:** you've got a list and you're about to load it into a campaign. Or your bounce rate is creeping up and you want it to stop.

Not legal advice. Only email people you're allowed to contact, and give every email a way to opt out.

## The short version

Sending to dead addresses pushes bounces up fast, and high bounces hurt the domain no matter how well you did Modules 1-4.

So every address gets verified. Only the clean ones go in the main campaign. Catch-alls go to BounceBan only, and gateway-hosted leads come off the list. And anything that bounced, complained or unsubscribed never gets emailed again.

## The steps

1. **Verify every address before it goes anywhere.** Run the whole list through an email verifier. Only addresses that come back "valid" (some tools say "ok") go in the main campaign. Catch-all, unknown, disposable and invalid don't. Check: every row has a verification result, and the main campaign only has valid ones.
2. **Pull catch-alls out of the main campaign.** A catch-all domain accepts mail for any address, so the verifier can't tell you if the person is real. Send every catch-all to BounceBan, and only BounceBan. If BounceBan says deliverable, the address is sendable like any valid one. If it doesn't, drop it. Check: no catch-all address is in your main campaign unless BounceBan said deliverable.
3. **Remove contacts behind a security gateway.** Look up the MX record for each recipient's email domain. If it points at Proofpoint, Mimecast or Barracuda, that gateway screens mail before it reaches the inbox. Remove those contacts from the list. Check: every contact is tagged gateway, no gateway, or unknown. Hold the unknown group out of sending until the MX result is resolved.
4. **Don't hold gateway leads for later.** Don't keep them in a spare lane or save them for a second campaign. For a high-value account, reach the person another way, such as LinkedIn. Check: no gateway-hosted contact sits in any list you plan to send.
5. **Build a suppression list that never forgets.** Hard bounces, spam complaints, spam traps and unsubscribes go on it. It applies to every campaign and every inbox you own, forever. Run it against every list before every launch. Check: you can show me the suppression list and the last time it ran.
6. **Re-verify old lists.** People change jobs. Domains die. Re-verify any list you did not verify for this launch or whose source or addresses changed since the last check. Check: every launched row has a verification result for this launch, after the last source or address change.
7. **Keep the email plain.** Plain text, a real signature, and an opt-out line in every email. Check: plain-text sending is on, and the opt-out works when you test it.
8. **Watch the bounce rate after launch.** Aim under 1.5% on average. When bounce is high, look at the list first and re-verify it. A local-business list can run at 5-6% if the offer is worth the churn and you rotate infrastructure faster. Set that tolerance with a human before sending. Check: you know today's bounce rate and agreed limit for every live campaign.
9. **Clean the fields your copy will use.** Remove legal endings such as LLC or Inc. from company names that drop into a sentence. Shorten spelled-out titles to the form a person uses. Only use a personal field when it is checked and right. Bad fields make a real email read like a mail merge, and they can push a person to mark spam. Check: ten random drafts read out loud have no raw field pasted into a sentence.
10. **Check that people still work there.** Before a big send, match each person's current company against the company on file and remove anyone who has moved on. A "no longer at this company" reply is a wasted send. The full method and the provider reply data behind it are in [Module 8](#/l/e7704f4845). Check: moved-on contacts are suppressed and the employment check date is recorded.

Illustration: an outbound agency offers facilities managers at multi-site property firms a 15-minute HVAC maintenance review with a commercial contractor. Before sending, it checks each manager's current employer, suppresses moved-on contacts and cleans the company field in its list. One checked draft reads: "At Northstar Properties, would a 15-minute review of HVAC coverage across your sites help before the next breakdown?"

## What good looks like

* Bounce rate under 1.5% on average, or a written local-business exception with faster rotation.
* The main campaign has only sendable addresses with no gateway in front of them.
* Catch-alls were checked by BounceBan only, and gateway-hosted contacts are gone from the list.
* One suppression list, checked before every launch.

## The common mistake

Blaming the domains when bounces spike. Look at the list first, then re-verify and send the catch-alls to BounceBan. New domains won't fix bad addresses.

## Show me: a 10,000-contact list

This continues the agency team from [Start Here](#/l/de03a5d453). Say they've pulled a 10,000-contact list for their 2,000 a day campaign. The splits below are a made-up example to show the method, not their results.

1. **Verify all 10,000.** Example result: 7,000 valid, 1,500 catch-all, 1,000 unknown, 500 invalid.
2. **Drop the 500 invalid.** They never get an email.
3. **Send the 1,500 catch-alls to BounceBan.** Example: 900 come back deliverable, 600 don't. The 900 are sendable and join the valid pile. The 600 are dropped.
4. **Leave the 1,000 unknowns out** of the main campaign. Recheck them later, or drop them.
5. **MX-check the 7,900 sendable** (7,000 valid plus 900 deliverable catch-alls). Example: 1,200 sit behind Proofpoint, Mimecast or Barracuda. They are removed, not held.
6. **Run suppression against what is left, and against the unknown hold.** Example: 150 past bounces or unsubscribes are in the main lane and none in the unknown hold. All 150 are out.
7. **What's left.** 7,900 - 1,200 - 150 = 6,550 clean contacts for the main campaign. At 2,000 sends a day, that's about 3 days of first emails before follow-ups.

So 6,550 would enter the main campaign after actual row checks. Of the 10,000 input rows, 1,100 are dropped as invalid or failed catch-all checks, 1,200 are removed as gateway-hosted, 150 are suppressed, and 1,000 unknowns wait.

## The whole system

Copy

```
flowchart TD
    A[Raw list] --> B[Run suppression list<br/>bounces, complaints, traps, unsubscribes]
    B --> C[Email verifier]
    C --> D{Result}
    D -- invalid or disposable --> E[Drop]
    D -- unknown --> F[Hold out<br/>recheck later or drop]
    D -- catch-all --> G[BounceBan only]
    G -- deliverable --> I[MX lookup]
    G -- not deliverable --> E
    D -- valid --> I
    I --> J{Proofpoint, Mimecast<br/>or Barracuda?}
    J -- yes --> K[Remove from the list]
    J -- no --> L[Main campaign<br/>plain text, opt-out]
    J -- unknown --> M[Unknown group<br/>log what you found]
    L --> N[Daily bounce check]
    N --> O{Bounce rate}
    O -- under 1.5% average --> P[On target]
    O -- high --> Q[Check and re-verify list first]
    Q --> T{Local-business audience,<br/>offer worth churn, 5-6% or lower?}
    T -- yes --> U[Keep sending with faster rotation]
    T -- no --> R[Pause above agreed limit<br/>repair list]
    N --> S[New hard bounces, complaints<br/>and unsubscribes]
    S --> B
```

## The tool jobs

*Job, then What we use, then Real alternatives*

* **Verify addresses**: MillionVerifier - NeverBounce, ZeroBounce, any verifier with a clear "valid" result
* **Check catch-alls**: BounceBan - None. Catch-alls go to BounceBan only
* **Find gateway companies**: An MX lookup script - Any DNS lookup tool
* **Keep suppression**: A database table - A suppression list in your sequencer
* **Find missing emails**: An email waterfall (several finders, then verify) - A single finder plus a verifier

**Mix and match with your agent.** Feed your verifier's and sequencer's API docs straight into your own agent. Ask it to run these steps in order, hold unknown verifier results for re-verification, and hand you the clean list plus the counts for each lane.

## Where Mail Legion fits

It doesn't, for this step. Mail Legion's public site doesn't say anything about verifying lists, so I'm not going to plug it here. Use a verifier.

## Automations

* **Email verification waterfall** (container coming) - finds and verifies a work email for each contact, keeps only valid addresses for the main campaign, and sends catch-alls to BounceBan only. Logs which tool found and verified each address.
* **Security gateway splitter** (container coming) - looks up each company's MX record and tags it Proofpoint, Mimecast, Barracuda, none or unknown, so gateway-hosted leads are removed before they reach your main campaign.

Next: [Module 6 - Monitoring and fixing placement](#/l/9f98ab5c0e). Back to [Start Here](#/l/de03a5d453).

## Your artifact: list allocation and reconciliation

The worked list above shows the arithmetic. Apply the same lanes to your own file and save the row-level decision alongside this summary. Keep unknowns out of every sendable lane.

*Lane, then Count, then Rule or evidence, then Campaign or hold location*

* **Main: sendable (valid or BounceBan deliverable), no gateway, not suppressed**: - -
* **Catch-all: BounceBan said deliverable, now sendable (count inside Main if you merge it)**: - -
* **Gateway: removed from the list**: - -
* **Unknown: verifier or MX unresolved, held**: - -
* **Dropped: invalid or failed catch-all check**: - -
* **Suppressed: hard bounce, complaint, trap or unsubscribe**: - -
* **Total input, counted once**: - -

**Worked reconciliation for the illustrative list:** main 6,550 + gateway removed 1,200 + unknown hold 1,000 + dropped 1,100 + suppressed 150 = 10,000. These are made-up counts, not a launch-ready file.

Reconcile the lane counts to the input count. If row-level results, a fresh verification or the suppression-run record is missing, record HOLD and the evidence owner before any upload.

### Module 6: Monitoring and fixing placement

Lesson id 9f98ab5c0e. Source: https://www.skool.com/legion/classroom/80defe3a?md=6873f6f4204c48b48ea28347604d2d30

Outcome: Outcome: if a campaign that worked now gets few replies, find what broke before you spend on new domains. Write today's health decision record so you know what to fix. Name a domain action only when t…

**Outcome:** if a campaign that worked now gets few replies, find what broke before you spend on new domains. Write today's health decision record so you know what to fix. Name a domain action only when the data ties the problem to that domain.

**Check:** each row has sends, unique human responders, positive responders, bounces and bounce codes, warmup scores, the Google, gateway and Microsoft split, same-list peers, the rule applied and the approver or `pending`. Another operator can recalculate the rates and reach the same hold, rotate or investigate decision. If a field cannot be attributed to a domain, record a campaign-level exception, mark it `unknown`, name the role that must obtain it, and hold any domain action. A complete decision record can say `not proven; investigate`; it does not claim that missing monitoring has been performed.

**Who this is for:** your campaigns are live (or about to be) and you want to know, every day, whether your email is landing - and what to fix when it isn't.

Not legal advice. Follow your providers' terms and the laws where you and your prospects are.

## The short version

Look every day. Under 1% reply rate on a domain with at least 500 sends in the chosen window is at risk: split it by Google, security gateways and Microsoft before you judge it. Under 0.7% with at least 500 sends, kill it: review the counts and replace it when the evidence holds. Below 500 sends, investigate a weak rate but do not rotate solely on that rate. The number one reason to kill a domain is a campaign that was working and getting interested replies and now isn't. A restriction or authentication failure still needs immediate investigation. Keep a 14-day view for Google and Microsoft 365 domains, or a 7-day view when a domain sends 500+ in a week. Compare domains sending to the same list to see whether one sender or the whole pool is struggling.

Then fix the cause. Check bounce codes, warmup scores, the provider split and blacklists before you blame the offer or copy. Decide from that live data; a placement test is only a quick backup. Replace a weak domain on reply rate only after its chosen window has at least 500 sends and it is under 0.7%; rewrite a weak campaign once you know its mail reached the inbox.

## The steps

1. **Write down how you count a reply.** Domain reply rate is unique responders divided by sends, including follow-ups. **Out-of-office and other auto-replies count in the domain reply rate:** an auto-reply proves the email reached an inbox, and this rate only answers whether your mail is landing. This replaces the earlier rule that excluded them. A long back-and-forth with one person is one responder, not five replies. Keep a separate human-only count (auto-replies removed) for judging the offer. Positive-reply rate uses positive responders divided by unique contacts reached; keep that denominator separate from sends. Check: your report names both denominators, shows the auto-reply count on its own, and you've checked what your sequencer counts, because its dashboard might count differently.
2. **Pull a report every day, per domain and campaign.** Keep a 14-day view for Google and Microsoft 365 domains, or 7 days when a domain sends 500+ in a week. For each sending domain: sends, unique contacts, unique human responders, auto-replies (out-of-office), positive replies, bounces. Tie each reply to the domain of the email the person answered. If your tool can't tie a reply to a domain, mark it unknown. Check: every active domain has one row per campaign, updated today.
3. **Review the count before you act on a low rate.** Under 1% with at least 500 sends by that domain in the chosen window is at risk: split the rate by Google, security gateways and Microsoft (step 4) and watch it. Under 0.7% with at least 500 sends is the kill line: replace the domain; a warm domain from reserve takes its place when the rule holds. Below 500 sends, record the count and investigate; do not infer placement or rotate solely from a noisy rate. Restriction and authentication failures have their own immediate investigation path. Check: each at-risk call and each replacement has at least 500 sends in the window, plus the actual responder count. Smaller samples have an investigate decision, not an automatic rotation.
4. **Split by gateway, then compare domains sending to the same list.** Break each domain's reply rate out by recipient: Google, security gateways (Proofpoint, Mimecast, Barracuda) and Microsoft. If it works better at Google than at security gateways, or better at Google than at Microsoft, the domain lands in one place and not the other: send it where it lands, and read the bounce codes on the weak side. Then work out the reply rate for each domain and its same-list peers. After the 500-send minimum, under 70% of the same-pool average is a reason to inspect that sender; under 1% is at risk and under 0.7% after 500 sends is the kill line. Do not compare domains sending to different groups. Check: each flag shows its counts, the Google, gateway and Microsoft split, same-list peers and whether it calls for watch or replacement.
5. **Look at the whole pool before you blame the offer.** If every domain sending to the same list is weak, check list quality, then bounce codes, warmup scores and blacklists (steps 8-10). Spam can make a good offer look weak. Once the list is clean and the bounce, warmup and provider checks are clear, read the replies and review the offer and copy. A campaign is working when it has at least 1 engaged lead per 500 contacted, judged at 1,000 or more contacted (under 500 contacted, do not judge). **A campaign that was working and getting interested replies and now isn't is the number one time to kill a domain,** the biggest red flag that deliverability is cooked: check its bounce codes and provider split the same day. Reply rate counts every reply, auto-replies included. "Winning" counts only positive replies per contact. Track both. Check: you know whether mail reached inboxes and whether same-list peers had the same problem before judging the offer.
6. **Watch for a sudden drop.** If a domain's reply rate halves against the week before, that's a warning. If it drops to a quarter or less, that's a failure. When the prior rate is zero, record `no baseline` and use the absolute rate and same-list comparison instead of dividing by zero. Compare domains on the same list. Check list quality, bounce codes, warmup scores and blacklists before deciding whether the offer or one sender needs work. Check: you compare this week to last week, not just to a fixed cutoff.
7. **Compare each inbox to its peers.** Take an inbox and line it up against at least 3 others on the same campaigns. Under 50% of its peers is a warning. Under 25% is a black sheep - pull it and look at it. Check: you have a peer number, not just a raw rate.
8. **Check bounces every day.** Aim under 1.5% on average. If bounce is high, check and re-verify the list first. For local-business audiences, 5-6% can be acceptable when the offer is worth the churn and you rotate infrastructure faster. A human sets that tolerance. Pause if the rate stays above the agreed limit. Check: each campaign has a current bounce rate and an agreed limit for its audience.
9. **Read warmup scores, and treat placement tests as a backup.** Read each inbox's warmup or health score: under 97 is probably an issue, so check its bounces and replies by provider before any raise. A whole campaign under 2% reply rate is probably an issue too. We rarely rely on inbox placement tests. Bounce codes, warmup scores, reply rates and per-provider reply rates tell a clearer story than any placement test will. All placement test inboxes are biased: every inbox you send to has its own identity built from how that person behaves, like the Meta pixel tracking all of us, so a seed inbox doesn't see your email the way a prospect's does. A placement test is only a quick backup for a picture of how your copy lands at each provider. Never pause or clear a domain on it. If the live data says a domain is done, replace it instead of fixing it: cancel the domain, buy a new one, and ask the provider to swap it into the order. Check: every pause or replacement points at a bounce code, a warmup score or a reply rate, not a placement result.
10. **Check blacklists.** Look up each domain on Spamhaus DBL and SURBL, and run a broad check on MXToolbox. A listing is a signal to investigate. What matters is the real impact, not how many lists show it. Check: you know every domain's blacklist status as of this week.
11. **Watch Gmail's spam rate.** Set up Google Postmaster Tools. Google says keep the user-reported spam rate under 0.3%, and to aim well below that ([Google's sender guidelines](https://support.google.com/a/answer/81126)). Check: your Postmaster spam rate is under 0.3%.
12. **Write the decision next to the data.** For every action, log which rule tripped, the sends and replies observed, and who approved it. Check: anyone can look at a rotated domain and see why.
13. **Keep campaign test size apart from the domain rule.** The OutboundContent.com author waits for at least 1,000 sends and 48 hours before judging a campaign test. That is a campaign test habit from their agency, not our domain rule. Our domain kill rule still needs at least 500 sends per domain in the chosen window. A campaign can be big enough to judge as a test while no single domain in it is ready for a rotation call. Check: the record says which size rule you used, campaign test or domain rotation, and why.
14. **Test copy on real sends, not placement tests.** Placement tests aren't for copy change tests. To judge a copy change, send it to real prospects and read real replies, split by provider. A placement test only gives a quick picture of per-provider differences in how a copy version lands. The full provider split is in [Module 8](#/l/e7704f4845). Check: every copy change you blame or clear has a real-send result, split by provider.

Illustration: an outbound agency offers facilities managers at multi-site property firms a 15-minute HVAC maintenance review with a commercial contractor. After 1,000 campaign sends over 48 hours, it checks each sending domain separately against the 500-send rule, then sends a plainer version to real prospects and compares the real replies before blaming copy. The plainer line to the facilities manager is: "Would a 15-minute review of HVAC coverage across your sites help before the next breakdown?"

## Worked counts: the same-list comparison

This is an arithmetic illustration, not observed campaign performance. Say ten domains send to the same list. Each has 500 sends. Six have 13 unique human responders each; the four below have 7, 6, 5 and 4. That is 100 responders from 5,000 sends, so the pool's send-weighted average is 2%. The review line is 70% of 2%, or 1.4%. Under 1% is at risk and under 0.7% is the kill line.

* **7 replies / 500 sends = 1.4%** - right at the line. Not flagged.
* **6 replies / 500 sends = 1.2%** - under 1.4%. Review this sender against its peers.
* **5 replies / 500 sends = 1%** - right at the 1% line, but under 1.4%. Review; no action from reply rate alone.
* **4 replies / 500 sends = 0.8%** - under 1%, so at risk. Split it by gateway and watch it; not yet 0.7%.
* **3 replies / 500 sends = 0.6%** - under 0.7%. Kill it and replace this sender.

Exactly 1% is not at risk and exactly 0.7% is not killed. If only one domain sends to a list, there are no same-list peers to compare.

## When it breaks: the playbooks

The four campaign checks below contain real aggregate campaign metrics, but no observed spam, bounce-spike, blacklist or warmup-block incident. Each incident procedure is an illustrative decision path until its named diagnostic confirms that incident. None of these campaign checks is a worked example of an incident response.

**You landed in spam.**

When NOT to use this: a low reply rate alone does not prove spam placement. Read the bounce codes, warmup scores and provider split first; if they're clean, inspect the list and offer instead.

**Real campaign metrics; spam incident unproven:** an anonymized campaign sent 679 emails to 346 contacts. Its unique human reply rate was 1.33% and its positive-reply rate was 1.45% of contacts. Meetings: not recorded in our source data for this campaign. Those reply figures do not tell us inbox placement, so this playbook is **not triggered** by this record. The next artifact is the bounce codes, warmup scores and provider split, not a spam claim.

1. Pause the highest-volume campaign today.
2. Read the bounce codes and warmup scores on 2-3 groups of sending inboxes, and split their replies by provider.
3. Fix authentication, strip links out of the first email, and clean up the HTML.
4. Cut daily volume per inbox by 50% for a week.
5. Go back to normal volume only when bounces, warmup scores and reply rates recover.

**Bounces spiked.**

When NOT to use this: do not treat a reply-rate drop with a stable bounce rate as a bounce incident. Use the same-list and provider checks above to find the cause.

**Real campaign metrics; bounce spike unproven:** an anonymized campaign sent 4,384 emails to 2,329 contacts and logged 58 bounces, 1.32% across its life. Unique human reply rate was 0.96% of sends and positive-reply rate was 0.52% of contacts. Meetings: not recorded in our source data for this campaign. Its aggregate bounce rate does not show a daily spike or hard-versus-soft codes. Record `bounce incident unproven`; fetch the daily series and codes before choosing a branch below.

1. Check the list first and re-verify it ([Module 5](#/l/904ab3860d)). Compare today's rate with the agreed audience limit.
2. Mostly hard bounces? Repair the list before you touch copy or infrastructure.
3. Mostly soft bounces? Read the bounce codes. Blocks and rate-limit codes point at reputation, so slow down and cut volume.
4. Bounces bunched up in catch-all addresses? Turn the catch-all campaign off. A local-business list at 5-6% needs an offer worth the churn and faster infrastructure rotation.

**A domain got blacklisted.**

When NOT to use this: a single broad-check warning without a confirmed listing is not enough to retire a domain. Confirm the listed domain and the actual impact first.

**Real campaign metrics; blacklist incident unproven:** an anonymized campaign sent 398 emails to 263 contacts. Unique human reply rate was 0.25% of sends and positive-reply rate was 0% of contacts. Meetings: not recorded in our source data for this campaign. A weak campaign does not prove a listing. With no domain-level DNSBL result in this campaign row, the decision is `blacklist unproven`; run the named checks before applying the replacement steps.

1. Confirm it on Spamhaus, SURBL and MXToolbox.
2. Domain under 30 days old? Replace it.
3. Older domain? Pause it, request delisting, then come back slowly.
4. Fix whatever got it listed before it sends again.

**An inbox got blocked in warmup.**

When NOT to use this: a low warmup score without a provider block belongs in the score-gated hold in [Module 3](#/l/2c002c0eaa). Do not retire an inbox solely for its age or score.

**Real campaign metrics; warmup block unproven:** an anonymized campaign sent 1,986 emails to 1,016 contacts. Unique human reply rate was 1.01% of sends and positive-reply rate was 0.10% of contacts. Meetings: not recorded in our source data for this campaign. Campaign results cannot establish whether an individual inbox was blocked during warmup. The decision is `warmup block unproven`; obtain the inbox's provider warning and creation date before choosing the age branch below.

1. New inbox, under 30 days? Retire it and replace it.
2. Older inbox? Turn warmup back on at a lower daily limit and watch it.

**Swapping domains doesn't fix the email.** If you swap domains but keep sending the same email, you may pay for new domains and land in the same place. Providers may connect repeated copy, links, signatures and sender details across domains. Write genuinely different emails for different audiences. I use at least 20 subject lines and write new scripts every week. I vary signatures and use a different real sender every 10-20 inboxes. Keep the script version attached to the results so you can explain a change.

## What good looks like

* One report, every morning, with every active domain on it.
* Every flag shows the counts and the rule. No gut calls.
* You can say whether today's problem is a domain, a campaign, or the list.
* A sending domain under 1% reply rate with at least 500 sends in the window is at risk and split by gateway; under 0.7% with at least 500 sends it is replaced. Smaller samples are investigated; restrictions and authentication failures are investigated immediately.

## The common mistake

Swapping domains on a calendar, or blaming the offer from one weak domain. Check every day, apply the 1% and 0.7% lines after 500 sends in the window, and compare same-list peers and gateways before deciding why it fell.

## Show me: the team that rotated on a calendar

This is the agency team from my consult. Their campaign had been working. They shut it off to test new things, nothing hit, and when they went back to the old winner it got crickets.

They were rotating infrastructure on a schedule, and using fixed reply-rate cutoffs to decide what looked burned.

I'd run their check like this. The numbers are my plan, not their results.

1. **Pull today's domain report.** Count sends and human replies, and note which list each domain sent to.
2. **Compare domains on the same list.** See which senders fell below 1%, which have at least 500 sends in the window, and which peers kept working. Do this at the domain level, not inbox by inbox.
3. **Replace the weak domains when the count supports it.** A sender under 0.7% after 500 sends in the window comes out once the count is checked; a sender under 1% is at risk and gets the gateway split. A warm one takes its place. Below 500 sends, investigate the weak rate while checking restrictions and authentication separately.
4. **Check the shared problem.** If every domain on that list is weak, check list quality, bounce codes, warmup scores and blacklists before judging the offer.
5. **Check the copy after delivery.** Once the list is clean and the bounce, warmup and provider checks are clear, look at the scripts. Similar subject-line patterns across domains can cause trouble.
6. **Set the order.** After those checks, write 20 scripts with different angles, offers and subject lines if the offer or copy needs work. Keep the strongest domains sending while new ones warm.

New domains were still needed. But the same email on fresh domains would have put them right back here.

## The whole system

Copy

```
flowchart TD
    A[Daily: update 14-day report<br/>7 days at 500+ sends a week] --> B[Count unique replies<br/>auto-replies count, follow-ups are sends]
    B --> C{Domain has 500+ sends<br/>and under 0.7%?}
    C -- yes --> D[Review count; replace when rule holds<br/>promote a warm domain]
    D --> E{Same-list peers<br/>low too?}
    E -- yes --> F[Check list quality, bounce codes,<br/>warmup scores, blacklists]
    F --> G{List clean and bounce, warmup<br/>and provider checks clear?}
    G -- yes --> H[Review offer and copy]
    G -- no --> I[Fix list or delivery, then retest]
    E -- no --> J[Check weak domain setup]
    C -- no --> K{500+ sends<br/>and under 1%?}
    K -- no --> L[Under 500 sends: investigate a weak rate<br/>no automatic rotation]
    K -- yes --> M[At risk: split by Google,<br/>gateway, Microsoft, then check<br/>below 70% of same-list average]
    M --> MM{Below 70% of<br/>same-list average?}
    MM -- yes --> J
    MM -- no --> N[Keep sending and watch]
```

## The tool jobs

*Job, then What we use, then Real alternatives*

* **Pull per-domain sends and replies**: Your sequencer's API (EmailBison) - PlusVibe, then Instantly as fallback
* **Read inbox warmup or health score**: Your sequencer's warmup score - MailReach
* **Quick per-provider placement picture (backup only)**: EmailGuard - Mailmeteor, GlockApps
* **Check blacklists**: MXToolbox, Spamhaus, SURBL lookups - Any DNSBL lookup
* **Watch Gmail spam rate**: Google Postmaster Tools - -
* **Check copy for spam words**: A spam-word check before launch - Mailmeteor's free checker

**Mix and match with your agent.** Feed the API docs of your sequencer straight into your own agent. Ask it for a daily per-domain report with a 14-day view, or 7 days at 500+ sends a week. It should flag a sender under 1% with at least 500 sends as at risk (with the Google, gateway and Microsoft split), flag one under 0.7% with at least 500 sends for replacement, mark smaller samples for investigation, and compare same-list peers. Start it read-only - it reports and proposes, it doesn't change anything.

## Where Mail Legion fits

This is the step Mail Legion does the most of. From its public site:

* It checks inboxes nightly, reading placement, bounces, replies, authentication and blacklist signals together. The weakest signal decides what happens next.
* It gives each inbox a state such as warming, sending, degraded, resting, reserve or quarantined.
* It quarantines a struggling inbox at zero sending while warmup keeps running.
* Its "Doctor" view shows what changed, why it matters and what it suggests, with recent and longer-term sending figures.
* It compares provider and gateway behavior, and says it helps you remove yourself from blacklists.

It's invite-only, quote-priced, and connects through EmailBison. You can run this whole module by hand or with your own agent instead. It's optional.

*Disclosure: Mail Legion is our own product. If you sign up, we earn from it.*

## Automations

* **Domain health monitor** (Mail Legion feature, not a free container) - this module's manual version is a daily report per domain and campaign, a 14-day view or 7 days at 500+ sends a week, an at-risk flag under 1% after at least 500 sends, a replacement review under 0.7% after at least 500 sends in the window, and same-list peer checks. Build that report with your own agent, read-only, or let Mail Legion run nightly checks and put each inbox in a state for you.
* **Spam word check** (container coming) - checks your copy and spintax for spam words and broken variables before a campaign launches.

Next: [Module 7 - Scaling](#/l/66d16c3a3a). Back to [Start Here](#/l/de03a5d453).

## Your artifact: today's health decision record

The same-list comparison above shows how a flag is calculated. Fill a row from your actual campaign report for every active domain you can identify. If the roster or reply attribution is missing, add one campaign exception row that names the gap and its owner. If there are no same-list peers, write `no peers` and investigate instead of inventing a comparison. The exception is a completed hold decision, not evidence that every domain is healthy.

**Filled example from the real campaign above:** campaign total, domain `unknown`, 4,384 sends, 2,329 unique contacts, 42 unique human responders, 12 positive responders, 58 bounces, 0.96% human reply rate (auto-replies excluded; add them back before applying the domain lines) and 0.52% positive-reply rate. Same-list peers, provider split, blacklist status and approver are unknown. Decision: investigate sender attribution and the provider split; do not apply the 1% or 0.7% domain lines to a campaign total. Meetings: not recorded in our source data for this campaign.

*Date/window, then Campaign/list, then Scope: domain or campaign exception, then Sends, then Unique contacts, then Human responders, then Auto-replies (out-of-office), then Positive responders, then Bounces, then Reply rate (auto-replies included), then Positive-reply rate, then Google / gateway / Microsoft split, then Same-list peers, then Bounce codes, warmup scores, blacklists, then Decision, reason, evidence owner, approver*

* : - - - - - - - - - - - - -

Check the denominator, peer group and action against the opening check before changing a domain.

## Member comparison rule from the public guide

For a campaign-specific seven-day report, wait for at least 500 sends on a domain before calling it at risk or replacing it on reply rate. Count unique responders attributed to that sending domain and campaign, divided by sends in the same window. Out-of-office and automated replies count, because they show the email landed; keep them in their own column so you can still read the human-only rate. Keep follow-up sends in the denominator, and show unique contacts separately. Keep replies to older sends in another column. If attribution is missing, mark the rate unknown.

Review a domain when its reply rate is below 70% of the comparable campaign average **or** below 1% (at risk); replace it under 0.7% after 500 sends. If the comparable average is 2%, the relative boundary is 1.4%; exactly 1.4% is not below it. Compare domains serving the same audience and script version. A single-domain campaign cannot reveal a relative underperformer. At 499 sends, investigate but do not call it at risk or replace it on the rate alone. Authentication failures, restrictions, complaints, and high bounces have their own immediate stop-and-investigate path.

These are operating review triggers, not proof that a domain is bad. At 500 sends, one reply changes the rate by 0.2 percentage points. Check list quality, recipient mix, bounce codes, and script changes before replacing infrastructure. If the whole campaign fails the positive-reply gate, fix the offer or audience rather than multiplying sending capacity.

### Module 7: Scaling

Lesson id 66d16c3a3a. Source: https://www.skool.com/legion/classroom/80defe3a?md=f5594459a08a4da1b10c70d2be94933a

Outcome: Outcome: if sends go dark when a domain fails, make a capacity and reserve plan. It names the next domain to bring in or the next buy decision.

**Outcome:** if sends go dark when a domain fails, make a capacity and reserve plan. It names the next domain to bring in or the next buy decision.

**Check:** the plan separates Active daily capacity, Ready day-one capacity and Ready fully ramped capacity. It shows either identified Ready domains that would replace a failed sender today or a HOLD with the missing readiness evidence. It recalculates both Active and Ready counts after a proposed swap, names the new reserve gap, and records the human approval required before any purchase. A conditional plan is complete; an unverified promotion is not approved.

**Who this is for:** your sending works and you want more of it. Or you keep going dark for two weeks every time a domain dies.

Not legal advice. Follow your providers' terms and the laws where you and your prospects are.

## The short version

Keep at least about 20% spare capacity warming (1,200 a day of infrastructure to send 1,000). A bigger Ready reserve, equal to what you're sending, is the stronger plan at agency volume (the right size past 20% is pending Dev). Rotate a domain out when the numbers say so, not when the calendar does. Buy the next batch before the reserve runs dry.

And only scale a campaign that's winning. Before that, more volume burns inboxes.

## The steps

1. **Check the campaign deserves more volume.** A campaign is winning when it has at least 1 engaged lead per 500 contacted, judged only at 1,000 or more contacted (target 1 per 300; under 500 contacted, do not judge). The kill line is the reply rate: under 1% is at risk and under 0.7% is a kill. Under that, hold volume and check list quality, placement, bounces and blacklists. Once the list is clean and mail reached inboxes, review the offer and copy. More volume on a losing campaign burns inboxes. Check: the campaign clears 1 engaged lead per 500 contacted before you add volume; if it doesn't, you check delivery before changing the offer.
2. **Give every domain a status.** Use one ladder and stick to it:
   * **Purchased** - you own it and checked its history
   * **Provisioned** - inboxes and DNS are set up
   * **Preparing** - warming, not ready yet
   * **Ready** - approved for a stated daily capacity
   * **Active** - sending in a campaign
   * **Resting** - pulled out, warmup on, cold at 0-1 a day
   * **Quarantined** - stopped while you figure out what happened
   * **Retired** - permanently removed from sending, with renewal turned off

Check: every domain you own has exactly one status.

1. **Count your capacity in two numbers.** Active capacity is what you can send today. Ready reserve is what you could switch on today. Only count Ready domains, and count them at what they can send on day one. A Ready inbox that has sent 0 cold starts at 4 a day and climbs on the glide rule ([Module 4](#/l/3307540775)), about 4 weeks to 20. So one fresh Ready domain with 3 inboxes gives 12 a day on day one, not 60. Purchased, Preparing, Resting and Quarantined don't count. Check: you can say both numbers right now, and the reserve number uses day-one volume.
2. **Hold a Ready domain count equal to your active fleet, then test its day-one capacity separately.** If 34 domains send 2,000 a day, another 34 Ready domains give a 2x domain count, but only 408 a day at a fresh 12 per domain. The count is inventory, not immediately usable sending capacity. For each likely failure, identify enough Ready domains whose day-one limits cover the capacity removed. Do not send at the combined fully ramped limit until those inboxes earn it. Check: Ready domains at least equal Active domains.
3. **Rotate on evidence, not the calendar.** Check every day. A sending domain under 1% reply rate with at least 500 sends in the chosen window is at risk: split it by Google, security gateways and Microsoft. Under 0.7% with at least 500 sends, replace it. Below 500 sends, investigate the rate without rotating solely on it. A campaign that was getting interested replies and stopped is the top reason to kill a domain, whatever the percentage says. Out-of-office replies count in the reply rate. Compare it with domains sending to the same list to see whether one sender or the whole pool is weak. A blacklist, restriction or auth failure also calls for action ([Module 6](#/l/9f98ab5c0e)). A healthy domain keeps sending. Check: every rotation has a logged reason.
4. **Rotate out gently.** When a domain comes out, keep warmup high and drop cold sending to 0-1 a day, so replies and follow-ups still flow. Rewarm for about 2 weeks before it comes back. Check: rotated domains still have warmup on.
5. **Promote Ready domains the same day.** When one full 60-a-day domain comes out, promote about 5 Ready domains at 12 a day each. They ramp from there on the glide rule, so you're back to full capacity in about 4 weeks with spare room. Check: day-one capacity of the promoted domains covers what the rotated domain was sending.
6. **Refill the reserve right away.** Recount both sides after the swap: promoting several Ready domains can grow the Active domain count, so the gap is not always the number promoted. Subtract already purchased or preparing domains from a proposed buy quantity only after checking when they can actually become Ready. Draft small staggered batches for human approval. Remember the clock: up to 14 days before inboxes, then 3 weeks of warmup minimum ([Module 3](#/l/2c002c0eaa)). Check: you always have domains in Purchased or Preparing.
7. **Turn off auto-renew on retired domains.** Retired domains shouldn't renew. Check: no retired domain is set to renew.
8. **Set a spending cap before any automation can buy.** Let an agent propose swaps and purchases. Let it act only after you've checked its rules against real reports, and only inside the cap. Block duplicate orders. Stop and ask a human when inventory data is missing or stale. Check: there's a written cap, and nothing buys without approval.

## The advanced lever: high-density Outlook

There's a setup people call "Azure" - Outlook inboxes provisioned in bulk, 50-100 per domain. It can add a lot of capacity, but it plays by different rules.

* **Cold volume stays tiny.** 2-5 cold emails per inbox per day. I never go above 3.
* **Warmup is low too.** It starts at 1 a day and stays small.
* **Per domain:** I run 75 to 125 cold sends per domain per day, and I start at 75. That's outbound only; warmup is not counted.
* **Audit the vendor.** Make sure they put a small number of inboxes on each panel and don't overload panels with too many domains. A good provider such as Hypertide gives you your own contact there.
* **Warm again after a switch.** I complete the up-to-14-day domain rest before adding inboxes. Then Hypertide warms the domain cheaply on SMTP and switches it to Azure once it's warm. I warm again after the switch, for about two weeks.
* **Gateway-heavy markets:** gateway-hosted leads come off the list ([Module 5](#/l/904ab3860d)), so don't plan extra preparation time for them.
* **Check the rules first.** Microsoft says Exchange Online isn't meant for bulk mailing. "Azure" is shorthand for a supplier setup, not a Microsoft product name. Confirm the actual service and its rules before you buy.

Count Azure capacity by what it sends, not what the listing says.

## Give your agent the first audit

Hand this to your agent with read-only access to your sequencer and your domain records:

Copy

```
Audit our sending setup. Do not change campaigns, accounts or domains.
Do not send, buy or start warming anything.

List the integrations you can read and which fields are missing.
Keep credentials private.

Build a 14-day report by campaign and sending domain
(7-day only for domains that send 500+ a week):
sends, unique contacts, unique human responders, positive replies.
Count out-of-office and automated replies in the reply rate, and keep them in their own column.
Split each domain's reply rate by recipient: Google, security gateways, Microsoft.

Check sending domains daily, even below 500 sends.
Flag a domain below 1% reply rate as at risk, and below 0.7% for replacement, only after 500 sends in the chosen window. Investigate smaller samples.
Flag any campaign that was getting interested replies and stopped.
Compare domains sending to the same list; under 70% of that pool's
average calls for review, not rotation by itself.
Show the sends, replies and thresholds.

If every domain on the same list is weak, check list quality,
placement, bounces and blacklists first.
Only after the list is clean, inbox placement is confirmed and delivery checks are clear, recommend a strategy review.
Route restrictions, complaints and auth problems for investigation.

Compare active capacity with ready reserve. Count only Ready domains,
at what they can send on day one (4 cold per inbox to start).
For each proposed swap, show readiness, cost and reserve left.

Return a short decision list with evidence.
Recommend no purchases until an owner approves a spending cap.
```

## What good looks like

* Ready domains equal Active domains, every day, and you know the reserve's day-one volume.
* A domain can die and no campaign goes dark, because enough Ready domains step in at 12 a day each.
* Every swap and every purchase has a reason and an approver in the log.
* There's always a batch warming in the background.

## The common mistake

Rotating everything every two weeks, on a schedule. You end up pulling healthy domains out of service while a weak one keeps running until its turn. Rotate on evidence.

## Show me: scaling the team to 2,000 a day

Back to the agency team from my consult. They need 2,000 cold emails a day of usable capacity. The plan below is my plan, not their results.

1. **Active.** On Google, 3 inboxes per domain at 20 a day is 60 a day per domain. 2,000 / 60 = 34 domains, 102 inboxes.
2. **Reserve.** Another 34 domains in Ready. 68 domains total, about 4,080 a day at full ramp, with only 2,000 going out. On day one, the 34 Ready domains can send 34 x 12 = 408 a day.
3. **Pipeline.** A small batch always in Purchased or Preparing, so the reserve refills as it gets used.
4. **A domain trips the rule.** Say one has at least 500 sends in the chosen window and drops below 0.7% reply rate while other domains sending to the same list stay healthy. After checking the count, it goes to Resting: warmup stays on, cold drops to 0-1 a day. A smaller sample prompts investigation, not this automatic swap.
5. **Same-day swap.** The rested domain was sending 60 a day. 5 Ready domains go Active at 12 a day each, which is 60. Active capacity holds at about 2,000, and the 5 new domains climb on the glide rule.
6. **Refill.** The swap leaves 38 Active domains (33 old plus 5 promoted), 29 Ready and one Resting. To make the Ready count equal the new Active count would take 9 additional Ready domains, less any already progressing through the pipeline. Draft a staggered purchase plan today; nothing is bought without the cap and human approval.
7. **Rewarm.** The rested domain rewarms about 2 weeks. If it passes the checks, it goes back to Ready.

Compare that with what they were doing: tossing everything every two weeks. That plan pays for new domains on a timer and still sends the same email.

## The whole system

Copy

```
flowchart TD
    A{Campaign winning?<br/>at least 1 engaged per 500 contacted,<br/>judged at 1,000+} -- no --> B[Check list quality, placement,<br/>bounces, blacklists]
    B --> BA{List clean, inbox placement confirmed<br/>and delivery checks clear?}
    BA -- yes --> BB[Review offer and copy]
    BA -- no --> BC[Fix list or delivery, then retest]
    A -- yes --> C[Count active capacity<br/>and ready reserve]
    C --> D{Reserve at least equal to active?}
    D -- no --> E[Draft buy plan<br/>small staggered batches]
    E --> F{Inside the spending cap<br/>and approved?}
    F -- no --> G[Wait for human approval]
    F -- yes --> H[Purchased]
    H --> I[Wait up to 14 days]
    I --> J[Provisioned<br/>inboxes and DNS]
    J --> K[Preparing<br/>3 weeks warmup minimum]
    K --> L[Ready]
    D -- yes --> M[Active domains sending]
    L --> M
    M --> N[Daily check - Module 6<br/>at risk under 1% after 500 sends<br/>replace under 0.7% after 500 sends]
    N --> O{Domain trips a rule?}
    O -- no --> M
    O -- blacklist or restriction --> P[Quarantined<br/>investigate]
    O -- weak reply rate --> Q[Resting<br/>warmup on, cold 0-1 a day]
    Q --> R[Promote about 5 Ready domains same day<br/>12 a day each, then glide up]
    R --> M
    R --> E
    Q --> S[Rewarm about 2 weeks]
    S --> T{Passes checks?}
    T -- yes --> L
    T -- no --> U[Retire<br/>auto-renew off]
    P -- under 30 days old --> U
    P -- older, delisted --> S
```

## The tool jobs

*Job, then What we use, then Real alternatives*

* **Track domain status and capacity**: A database table per domain - A spreadsheet with the same columns
* **Buy domains**: Porkbun, Spaceship, Dynadot - Namecheap, a managed provider like Mail Legion
* **Get inboxes fast**: Google Workspace, Microsoft 365 - Managed inbox providers (Mail Legion, Zapmail, Hypertide)
* **Propose swaps and buys**: Your own agent, read-only first - A weekly manual review

**Mix and match with your agent.** Feed the API docs of your registrar, inbox provider and sequencer straight into your own agent. Give it the audit prompt above and the status ladder. It proposes, you approve.

## Where Mail Legion fits

Mail Legion does a lot of this step. From its public site:

* It proposes swaps for underperforming inboxes, and nothing is replaced until someone approves it.
* It starts successors from reserve when a domain fails warmup checkpoints, and plans retirements around billing dates.
* It sizes the reserve from your own washout history.
* Agencies get separate workspaces per client, with their own domains, inboxes, billing and keys.
* It has an MCP agent layer. Changes go through a dry run, destructive actions need human approval, and agents can't grant themselves purchase authority.

It's invite-only, pricing is quoted per fleet, and it connects through EmailBison. You can run this module yourself with the status ladder and your own agent. It's optional.

*Disclosure: Mail Legion is our own product. If you sign up, we earn from it.*

## Automations

* **Reserve and replenish planner** (Mail Legion feature, not a free container) - count Ready versus Active capacity per campaign, flag when the reserve is short, and draft a staggered buy plan under your spending cap. Track it in your status table with your own agent, or let Mail Legion start successors from reserve, with nothing bought until you approve it.

Next: [Module 8 - Provider and reply data](#/l/e7704f4845).

## Your artifact: fleet capacity and reserve decision

The worked fleet example above distinguishes day-one reserve from full-ramp capacity. Fill this with the observed status and limits of your own domains. Count only Ready domains that pass the checks in the earlier modules.

*Field, then Current evidence or decision*

* **Campaign and winning-gate result**:
* **Active domains and actual cold sends/day**:
* **Ready domains and day-one cold capacity/day**:
* **Ready fully ramped capacity/day, clearly a future ceiling**:
* **Failed-domain scenario and capacity lost/day**:
* **Ready domains promoted and capacity restored today/day**:
* **Reserve left after promotion and refill trigger**:
* **Purchase proposal, spending cap and human approver**:
* **Next check date and owner**:

Run the opening check with a second operator before approving any swap or purchase.

## Copy and sender review from the reserve-capacity example

The source operation used at least 20 genuinely different subject lines per campaign, new scripts weekly, and distinct real sender identities across groups of roughly 10 to 20 inboxes. These are its working settings, not provider rules or a promise of inbox placement. Vary the offer and segment angle rather than swapping synonyms. If the team cannot support real senders, reduce the footprint; never invent identities. Log the copy version beside each domain and recipient group so a reply-rate drop can be traced to a change in message before a domain is retired.

### Module 8: Provider and reply data

Lesson id e7704f4845. Source: https://www.skool.com/legion/classroom/80defe3a?md=5fd9f370428243a8be235cc9da5ca9f2

Outcome: Outcome: if one part of a list replies and another part stays silent, make a provider and reply report. It shows which group is weak, which replies were machines, and what to test next.

**Outcome:** if one part of a list replies and another part stays silent, make a provider and reply report. It shows which group is weak, which replies were machines, and what to test next.

**Check:** every contact has both a provider tag and a gateway tag, each marked `unknown` where evidence is missing, plus clean copy fields. Count unique human responders once; positive responders are a subset of that count. Keep automated replies separate. A domain action still needs the 500-send rule in [Module 6](#/l/9f98ab5c0e). If provider or reply data is missing, write `unknown`, name the role that must get it, and hold the provider claim.

**Who this is for:** your campaign is live, the overall reply rate looks flat, and you do not know if one provider, one gateway group or the offer is the weak part.

Not legal advice. Only email people you are allowed to contact, and give every email a way to opt out.

## The short version

Split the list before you judge it.

Google inboxes, Outlook inboxes and companies behind Proofpoint, Mimecast or Barracuda do not behave the same. Mix them and the strong group hides the weak one. Clean the names and titles your copy drops in, check people still work where you think they do, and sort machine replies out before you count anything.

## The specific offer, person, mechanism and language

Use this shape any time mail lands but nobody replies. In simple terms:

* **Specific offer:** a free check that shows a shop owner which recipient group is replying less and what to test next, before they buy anything.
* **Specific person:** the owner of a local service business who sends cold email every week and just watched replies drop.
* **Specific mechanism:** connect the sending tool, split sends and replies by recipient provider and gateway over the same time since first send, then use [Module 6](#/l/9f98ab5c0e) to test placement and review any domain decision.
* **Specific language:** say "I can show you which inbox group is replying less and what to check next. Want me to look at your last two weeks?" Do not say "we improve deliverability." Name the result, the person it is for and the way you get it.

That offer shape follows Alex Hormozi's value equation in plain words: make the result clear, make success feel likely with proof, and cut the time and effort to get it. It also follows the call-offer lesson Mitchell took from Cole Gordon's offer video, named in Mitchell's 2026-10-16 call notes with Eli Raterta: sell the value of the next step itself, not just the product behind it.

## The steps

1. **Tag every contact with its receiving provider.** Look up the MX record for the domain in each recipient's email address, not the CRM company domain. Tag it Google, Outlook, another known provider or `unknown`. A gateway MX alone does not reveal the provider behind it. Record what you found and the date you checked. Check: every row has a provider tag or `unknown`, with a check date.
2. **Tag the gateway group apart from the provider.** A recipient can use Outlook behind Proofpoint, Mimecast or Barracuda, but record Outlook only if separate evidence confirms it. Keep both tags. Hold rows with an unknown provider or gateway out of the main campaign, and keep known gateway rows in their own group as in [Module 5](#/l/904ab3860d). Check: no row is judged only by provider when its gateway is unknown, and no gateway MX is treated as proof of the provider behind it.
3. **Clean the fields your copy uses.** Strip legal endings such as LLC or Inc. from company names before they go into a sentence. Shorten spelled-out titles such as Chief Executive Officer to the title a person would use, such as CEO. Only use a personal field when it is checked and right. Check: read ten random emails out loud. No sentence sounds like a form letter with raw data pasted in.
4. **Check people still work there.** Before a big send, run an employment check on the list. One way, credited to the Leadbird author at OutboundContent.com: match each person's public profile company against the company domain on file, and drop or suppress anyone who has moved on. Their point is simple. A "no longer at this company" reply is a wasted send that can hurt the domain. Check: moved-on contacts are suppressed, and the check date is on the list record.
5. **Send the groups in a test order, and keep them apart.** The Leadbird author puts Google contacts first, then other SMTP providers, then Outlook, so a domain builds history before the hardest group. Treat that order as a test to run on your list, not as a Legion rule. Our rule stays the same: each direct provider and gateway group gets its own campaign or clear tag so you can read it alone. Unknown direct groups stay on hold; gateway groups need their own approved plan even when the provider behind them remains unknown. Check: you can pull unique contacts, sends, unique human responders and positive responders for each provider and gateway group on its own.
6. **Keep the first email plain and light.** Plain text. No images, no PDF and no link in the first email. Change small parts such as the sign-off with spintax so copies are not all the same, as [Module 6](#/l/9f98ab5c0e) covers. Use a soft ask a real person would use. Check: a test send shows plain text, no link and no image, and the signature reads like a person wrote it.

Example language for a soft ask, for the owner in the example above: "Worth a quick look at which inbox group is replying less, or should I leave it?" A hard sell line in a first cold email gives people a reason to mark spam.

1. **Sort machine replies before you count.** Out-of-office and "no longer at this company" auto-replies are automated. Record them separately and never count them as interest. Count each human responder once, including anyone positive, as in [Module 6](#/l/9f98ab5c0e). Move anyone confirmed to have left the company to suppression. Check: positive responders are included in unique human responders; automated replies are reported separately.
2. **Read reply quality by provider and gateway, not just reply count.** In one week of Leadbird data shared by the OutboundContent.com author, 21,297 reply rows held 4,086 interested or not-interested replies and 16,433 automated replies. Outlook made up about 10.7% of replies, and Google gave a better interested-to-not-interested mix than Outlook in that sample. That is their agency sample for one week, not a Legion benchmark and not a promise for your list. Use it as the reason to run your own split, then trust your numbers. Because the groups may start on different days, compare only contacts that have completed the same chosen time since their first email; count sends and replies within that same elapsed window. Until then, mark the provider comparison `PENDING`. This does not change the separate domain window in Module 6. Check: your report compares interested against not-interested for direct Google, direct Outlook and each gateway group apart, over the same elapsed reply window.
3. **Placement tests aren't for copy change tests.** They're a quick backup, that's it: a fast picture of per-provider differences in how your copy lands. Judge a copy change on real sends and real replies, split by provider as above. All placement test inboxes are biased, because every inbox you send to has its own identity built from how that person behaves, like the Meta pixel tracking all of us. The OutboundContent.com author also warns these tests give false positives. Bounce codes, warmup scores, reply rates and the per-provider reply rates in this module tell a clearer story, and the rotation decision still needs real sends and replies from [Module 6](#/l/9f98ab5c0e). Check: every copy change you blame or clear has a real-send result split by provider, and no pause or rotation rests on a placement test.
4. **Compare cost per positive conversation across channels.** For the gateway group, Mitchell's public guide says to try LinkedIn first for accounts worth reaching. Use the same meaning of a positive conversation on LinkedIn and email. Add tool cost and the time spent. Compare cost per positive conversation, not raw replies. Check: the gateway plan shows email cost and LinkedIn cost with the same positive rule.

## When NOT to use this

* Do not use a provider split to rotate a domain. Rotation still needs at least 500 sends in the window and the rule in [Module 6](#/l/9f98ab5c0e).
* Do not copy the Leadbird provider numbers onto your campaign. Their sample is one agency, one week. Run your own split.
* Do not email the gateway group just because you tagged it. Hold it for its own plan, as in [Module 5](#/l/904ab3860d).
* Do not add a link, image or file to a first email to make it look richer. Plain and light is the test that keeps the cause clear.

## What good looks like

* Every contact has a provider tag, a gateway tag and clean copy fields.
* Moved-on contacts are suppressed before the send, not counted after it.
* Unique human responders include positive responders; automated replies are separate, by provider and gateway group.
* Provider comparisons use the same elapsed reply window after first send, or remain `PENDING`.
* A weak group leads to a test you can name: copy, placement, channel or domain. Not a guess.

## The common mistake

Judging the whole list by one reply rate. A strong Google group can hide a dead Outlook group, and a pile of out-of-office replies can make an offer look busier than it is. Split first, then decide. Out-of-office replies count in the domain reply rate because they show mail landed, but keep them in their own column and read the human-only count when you judge the offer.

## Show me: one flat campaign, split three ways

Say an agency starts with 6,210 contacts for one offer. These counts are a made-up example to show the method, not results.

1. **Clean and check.** 210 people have moved jobs. They come out and go on suppression before sending. Raw company names with LLC on the end are cleaned before copy uses them.
2. **Split the 6,000 eligible contacts.** 3,600 have direct Google MX, 1,200 direct Outlook MX, and 1,200 sit behind a gateway whose downstream provider is unknown. The gateway group stays on hold for its own plan; no provider is inferred from its gateway.
3. **Count humans only.** Send one first email to each of the 4,800 direct contacts. In this illustration, wait until every included contact has had seven full days since that email, then count only sends and replies from each contact's first seven days. Google gives 72 unique human responders from 3,600 sends, 2%; 18 of those responders are positive. Outlook gives 9 unique human responders from 1,200 sends, 0.75%; 1 is positive. Automated replies are separate and do not lift either human rate.
4. **Decide by group.** The direct Google and Outlook groups each have one send per contact in the same seven-day window, so their unique-contact counts are 3,600 and 1,200. Google has 18 positive responders per 3,600 contacts, or 2.5 per 500; Outlook has 1 per 1,200, or about 0.42 per 500. Outlook is weaker on both human and positive replies after the matched window, which points to a copy or placement test, not a damaged domain. If Outlook contacts have had only two days to reply, mark the comparison `PENDING` instead. Check same-list peers and run the [Module 6 placement test](#/l/9f98ab5c0e) before any domain conclusion; a rotation still needs that module's domain-level rule.
5. **Language for the next test.** Offer: a free provider and reply check. Person: the shop owner who owns the list. Mechanism: one short email, no link, offering to compare recipient groups and then test placement. Language: "Your Outlook contacts replied less than your Google contacts. Want me to compare the groups and run a placement check before changing domains?"

## The whole system

Copy

```
flowchart TD
    A[Verified list from Module 5] --> B[MX lookup per recipient email domain]
    B --> C[Tag provider: Google, Outlook, other, unknown]
    C --> D[Tag gateway separately; gateway MX alone leaves provider unknown]
    D --> E{Clean fields and employment check passed?}
    E -- no --> F[Clean names and titles, drop moved-on contacts to suppression]
    F --> E
    E -- yes --> M{Gateway present?}
    M -- yes --> N[Hold for a separate gateway plan]
    N --> O[If approved, send gateway group separately]
    M -- no --> P{Provider and gateway known?}
    P -- no --> Q[Hold until classification is resolved]
    P -- yes --> G[Send direct groups apart, plain first email, no link or image]
    O --> H
    G --> H[Count unique human responders, positive subset, automated replies separately]
    H --> R{Same elapsed reply window complete?}
    R -- no --> S[Provider comparison PENDING; keep observed counts]
    R -- yes --> I[Read rate and interested mix per provider and gateway group]
    S --> J
    I --> J{Domain has 500+ sends in Module 6 window?}
    J -- no --> K[Keep testing, do not rotate on rate]
    J -- yes --> L[Apply Module 6 domain rule; test copy or channel as indicated]
```

## Tool jobs

*Job, then What we use, then Real alternatives*

* **Look up MX and provider**: A DNS lookup script, Google's public DNS lookup - Any MX lookup tool
* **Check employment at scale**: A profile check matched to the company domain - A data provider with a job-change field
* **Bucket automated replies**: Sequencer reply tags plus a human review pass - Your own agent with the counting rule from Module 6
* **Quick per-provider placement picture (backup only)**: EmailGuard - Mailmeteor, GlockApps

**Mix and match with your agent.** Feed your sequencer and DNS tool docs straight into your own agent. Ask it to look up each recipient's email domain, tag provider and gateway separately, leave the provider behind a gateway `unknown` unless confirmed, and return one row per provider and gateway group with unique contacts, sends, unique human responders, positive responders within that human count, automated replies, and time since first send. Mark comparisons `PENDING` until the groups have the same elapsed reply window. Start read-only.

## Where Mail Legion fits

Mail Legion's public site does not claim to clean copy fields, run employment checks or bucket your replies by provider, so there is no plug here. Run this module with the tool jobs above. Where Mail Legion fits in the wider system is in [Modules 6](#/l/9f98ab5c0e) and [7](#/l/66d16c3a3a).

*Disclosure: Mail Legion is our own product. If you sign up, we earn from it.*

## Automations

Use your own sequencer tags and MX lookup tool for the provider and gateway split. Review automated replies and suppress confirmed moved-on contacts with the steps above.

Next: back to [Start Here](#/l/de03a5d453). Before this: [Module 7 - Scaling](#/l/66d16c3a3a).

## Your artifact: provider and reply report

Fill one row per provider and gateway pair from your own campaign, adding rows for every pair you observe. Keep direct and gateway contacts apart, even when their providers match. Mark anything you cannot attribute as `unknown` and name who must get it. Record observed sends and replies even for a group now on HOLD; HOLD stops future sends until its own plan is approved. An unsent held group has zero observed sends. Count each recipient once in unique contacts even if they received follow-ups; sends include follow-ups. Choose the same elapsed reply window after each contact's first send for every group you compare. For a ready comparison, include only contacts that have completed that window, with their sends and replies from within it. If a group has not completed the window, keep its observed counts to date and mark the comparison `PENDING` instead of declaring a weak group.

*Provider, then Gateway, then Unique contacts, then Sends, then Unique human responders, then Positive responders (subset), then Automated replies, then Interested vs not mix, then Next test, PENDING or HOLD, with owner*

* **Google**: none - - - - - - -
* **Outlook**: none - - - - - - -
* **Other known provider**: none - - - - - - -
* **unknown**: none - - - - - - - HOLD:
* **unknown**: unknown - - - - - - - HOLD:
* **Google, Outlook or Other known provider**: unknown - - - - - - - HOLD:
* **Confirmed provider or unknown**: Proofpoint, Mimecast or Barracuda (one row per pair) - - - - - - - HOLD or separate plan:

Check the counts against the opening check. A direct group with an unknown tag, a gateway group awaiting its own plan, or a group missing a human-only count gets a HOLD, not a verdict.

## Group: AEO masterclasses


### AEO 0: Our AEO system

Lesson id 6c01e3120a. Source: https://www.skool.com/legion/classroom/80defe3a?md=67792fe6f9dd47ea856feee6c7fb4d6a

Outcome: The pain: you ask ChatGPT about your space and it names three competitors. Never you.

**The pain:** you ask ChatGPT about your space and it names three competitors. Never you.

**What you'll have after this lesson:** a working AEO setup - indexed pages, answer-first posts, and a weekly sheet showing which AI answers name you.

**Who this is for:** you've got a website, maybe a blog, and when someone asks ChatGPT or Perplexity a question in your space, you're not in the answer. You want a system you can follow.

AEO means answer engine optimization. It's SEO for the AI answers - ChatGPT, Perplexity, Gemini, Claude and Google's AI Overviews. You want those answers to name you and link you.

**The short version: get found, answer the exact question in the first 60 words, prove who wrote it, and measure the same questions every week.**

That's all of it. The 13 steps below are how we do each part.

## The system on one page

Copy

```
flowchart TD
    S1[1. Get indexed] --> S2[2. Say who you are - Organization schema, sameAs]
    S2 --> S3[3. Search side: volume + what the results page shows]
    S2 --> S4[4. Answer side: ask ChatGPT, Perplexity, Gemini, log who gets cited]
    S3 --> S5[5. Write answer-first pages]
    S4 --> S5
    S5 --> S5a[40-60 word answer up top, with the number]
    S5 --> S5b[Question H2s, tables, numbered steps]
    S5 --> S5c[FAQ: 3-6 questions, 40-80 word answers]
    S5a --> S6[6. Schema by page type, tied together with @id]
    S5b --> S6
    S5c --> S6
    S6 --> S7[7. A real named author with an author page]
    S7 --> S8[8. Set crawler policy and prove access - Lesson 2]
    S8 --> S9[9. One publishing path: checks, publish, live check, request indexing]
    S9 --> S10[10. Hub and spoke links]
    S10 --> S11[11. A reason to cite you - own numbers, quote-ready line, off-site presence]
    S11 --> S12[12. Weekly question panel: mentions vs citations]
    S12 --> Q{Anything move after 90 days?}
    Q -- yes --> MORE[Do more of that cluster]
    Q -- no --> S13[13. Refresh with a real edit, re-run the panel]
    MORE --> S3
    S13 --> S5
```

## The steps

1. **Get indexed before you write anything.** Google `site:yourdomain.com/blog`. Then open Google Search Console and Bing Webmaster Tools, submit your sitemap and check why any page isn't indexed. Bing matters because it feeds ChatGPT search and Copilot. Check: every published post shows up as indexed in Search Console. If not, stop here and fix it. Nothing else on this list works until this does.
2. **Tell the engines who you are.** Put `Organization` schema (JSON-LD) on your home page: name, other names people use, logo, founder, and `sameAs` links to your LinkedIn, YouTube, X and any directory listings. If another company shares your name, say plainly on your About page that you're not them. Check: ask ChatGPT and Google "what is [your brand]". The answer describes you, not a namesake.
3. **Find the questions on the search side.** Pull search volume for your topic's keywords and look at the actual results page for each one. Three rules I hold to:
   * Intent beats volume. A big number with the wrong results page is useless. One term we checked had 33,100 searches a month, and the results page was about a Texas city. We targeted a 50-a-month phrase instead.
   * A blank volume number means "no estimate", not zero.
   * Never add up keyword variants. They overlap.

Check: every page you plan has one main query, and you've looked at the top 10 for it with your own eyes.

1. **Find the questions on the answer side.** Write 8 real questions your buyer would type into ChatGPT. Ask them in Perplexity, ChatGPT and Gemini. For each answer, write down who got named and which URLs got cited. Check: you have a sheet with question, engine, date, brands named and URLs cited.
2. **Write every page answer-first.** One H1 that states the question. Then a first paragraph of 40-60 words that answers it and carries the number. It has to make sense if someone quotes it alone. Story comes second. After that:
   * 3-5 key takeaway bullets
   * Up to about 12 H2s, each one a question, each followed by a 1-2 sentence answer, then detail
   * Tables for anything people compare (limits, prices, tools)
   * Numbered lists for steps
   * An FAQ at the end: 3-6 questions, 40-80 word answers, visible on the page
   * Every number has a source and a date ("as of October 2026")
   * A hand-written meta description of 140-160 characters that states the answer

Check: read only the first paragraph. Did it answer the title?

1. **Add schema by page type, and tie it together.** Schema is JSON-LD code that tells engines what the page is.
   * **Home page** - `Organization` + `WebSite`
   * **Blog post** - `Article` (or `BlogPosting`) with a full `author`, `publisher` pointing at your Organization, `BreadcrumbList`, and `FAQPage` only when the FAQ is visible
   * **Product page** - `SoftwareApplication` (price only if it's public)
   * **Topic page** - `CollectionPage` + `ItemList`

The `@id` is the glue. Every article points to one person, and that person points to one company. Check: paste a post URL into Google's Rich Results Test or the Schema.org validator. No errors, and the author has a URL.

1. **Put a real person on every post.** A named byline with a photo, a role, a short bio and links to their public profiles. Link the byline to an author page that lists every post they wrote. A "team" byline gives the engines nothing to check. Check: click the byline. It goes to a real author page, and the post's schema has the same name and URL.
2. **Let the crawlers you need in.** Follow [Lesson 2](#/l/e2cb9ee482) to choose your training policy, align `robots.txt` with your firewall rules, and prove an allowed crawler can fetch a public page. Publish a short `llms.txt` with your key pages and one-line descriptions as cheap hygiene; [Software SEO 1](#/l/7312ebe796) shows its format. I haven't found evidence that `llms.txt` drives citations, so we don't bother with an `llms-full.txt`. Check: the live `robots.txt` matches your chosen policy and points at your sitemap; Lesson 2's crawler-access check passes.
3. **Ship each post the same way, every time.** One publishing path. Draft, automated checks, human review, publish, then check the live page: it loads, has one canonical, the schema parses, it's in the sitemap, RSS and `llms.txt`. Then request indexing. Build the sitemap from your live content, not from static files. We had posts that went live in the CMS and never made it into the sitemap. Check: a post published today is in the sitemap today.
4. **Link it like a hub and spokes.** Every spoke links up to its hub article and to one product, service or data page. Link to siblings already live. List links to later siblings as pending and add them the day those pages go live. Once 2 siblings are live, link to both. The hub article links to every live spoke. The CMS topic page is a separate page that lists posts. Use anchors that say what's on the other side. [Lesson 1](#/l/6047e619a4) is all about this. Check: no post is an orphan. Every spoke links to its hub article and a product, service or data page. It links to live siblings, with the rest listed as pending until they go live.
5. **Give the engines a reason to cite you.** Engines quote pages that have something no one else has:
   * Numbers only you have, in a dated table with a one-line method note
   * One sentence near the top that can be lifted whole, with its number, date and source still attached
   * The same idea on YouTube, LinkedIn and (as yourself, answering real questions) Reddit, because those show up in almost every AI Overview we checked
   * Your first few links from real sites: partners, podcasts, newsletter swaps

Check: each page has at least one fact a competitor can't copy without citing you.

1. **Measure the same panel every week.** Keep a fixed set of about 24 questions (3 per topic cluster, plus your brand). Every week, run them through Perplexity, ChatGPT and Gemini, plus about 40 Google searches where you note if an AI Overview showed and who it cited. Log mentions (your name in the text) separately from citations (your URL in the sources). Our planned panel is budgeted at about $1.50 a month in API calls. Check: you've got dated runs you can compare week to week.
2. **Refresh on a clock, never fake it.** Every 90 days, re-read your priority posts. If you change something real, update the modified date and show "Updated [date]". No date bumps without a real change. Check: every "Updated" date on your site matches a real edit.

## What good looks like

* Every blog post is indexed, and Search Console shows impressions on question-style queries.
* Ask "what is [your brand]" and the engines describe the right company.
* Every post opens with an answer you could paste straight into a chat reply.
* Every spoke has a real author, valid schema, and links to its hub article and a product, service or data page. It links to 2 siblings once both are live.
* You've got a weekly panel with dates on it, and you can point to the question where you first got cited.

## The common mistake

Writing before you check if your posts show up in Google. We had 0 of 9 posts found in a site: search (no Search Console access yet). All the formatting work on those posts did nothing while the posts weren't showing up in Google. Run step 1 first, every time.

The second one: opening with a story. Perplexity's answer to one of our questions opened with one sentence holding the number. Our own guide on the same question opened with an anecdote. Lead with the number.

## Show me: our own Legion blog

This is the audit we ran on our own blog on 2026-10-11. It's a "before" picture. The win isn't in yet.

1. **Indexed?** We searched `site:` for our domain and got 3 results. None were blog posts: 0 of 9 posts found in a site: search (no Search Console access yet). That check was our best proxy. Three SEO tools agreed: 0 ranked keywords, 0 linking domains.
2. **Who are we?** We asked Google about our domain. The AI Overview described a different "Legion" - a community app with the same name. Our home page had no `Organization` schema at all, only generic `WebPage` markup.
3. **Search side.** We pulled volume for 78 keywords across our topics. 38 came back with a number. The other 40 we left blank instead of guessing.
4. **Answer side.** We asked 8 buyer questions in Perplexity (all 8), ChatGPT (5) and Gemini (3). That's 16 answers. We were mentioned in 0 of them. Google showed an AI Overview on 12 of 13 searches; baseline measured on 2026-10-11: cited in 0 of 12 AI Overviews; results after the changes are not measured yet.
5. **What the winners had.** The cited pages were vendor blogs with a direct definition or a numbered answer up top. Reddit, YouTube and LinkedIn showed up in almost every AI Overview. On newer topics (like Claude Code for GTM), engines cited small recent sites and GitHub repos, so no one site has locked those up yet.
6. **Byline.** Our byline was a plain text string. No link, no photo, no author page, and the schema author had no URL. We rebuilt it: author page, photo, role, profile links, and the schema `@id` linking every post to one person.
7. **The fix list.** Get indexed and declare the company first. Then reshape the strongest posts answer-first, build topic pages, and start the weekly panel.
8. **The 90-day targets.** All posts indexed, 10 linking domains, 25 ranked keywords, cited by any engine on 3 of 24 panel questions. These are targets, not results. I'll share the day-90 numbers when we have them.

The cost of the whole audit in data calls was $0.575.

## Tools and the job each one does

Name the job first. The tool is just one way to do it.

*Job, then What we use, then Other ways to do it*

* **Index check and search queries**: Google Search Console, Bing Webmaster Tools - Nothing replaces these two. They're free.
* **Keyword volume and results-page intent**: DataForSEO and Serpstat, called through our own data router - Ahrefs, Semrush, Google Keyword Planner, or reading the results page by hand
* **Asking AI engines your questions**: Perplexity, ChatGPT and Gemini APIs - Do it by hand in each chat app and paste into a sheet. Slower, same data.
* **Google AI Overview check**: A SERP API that returns the AI Overview sources - Search it yourself in a clean browser
* **Schema**: A small JSON-LD builder in our CMS - Yoast or Rank Math on WordPress, Webflow custom code, or have your agent write it from your page
* **Publishing**: EmDash CMS on Cloudflare - WordPress, Webflow, Ghost, a static site
* **Pre-publish and live checks**: Our own check scripts - Your agent plus a checklist, Screaming Frog for crawls

**You can adapt any of this.** Take the API docs of the tools you already use - your CMS, your SEO tool, your analytics - and feed them straight to your own agent. Tell it which step above you want automated. It'll mix and match the system into your setup.

## Automations that ship with this lesson

* **AI answer panel** (container coming) - runs your fixed question list through Perplexity, ChatGPT and Gemini every week, plus the Google AI Overview check, and saves a dated file of who got mentioned and cited. You add your own API keys.
* **Pre-publish post checker** (container coming) - checks a draft before it goes live: answer paragraph length, H2 count, FAQ present, internal links, meta description length, image alt text, no em dashes, no leftover "TODO".
* **Sitemap and llms.txt builder** (container coming) - rebuilds `sitemap.xml` with real dates and a short `llms.txt` from your published pages on every deploy.
* **Live page checker** (container coming) - after publish: page loads, one canonical, schema parses with an author URL, page is in the sitemap, RSS and `llms.txt`.

Full list and setup notes: AUTOMATIONS.md, under "AEO mini masterclasses".

## Next

* [Lesson 1 - Cluster AEO](#/l/6047e619a4): how to pick and link topic clusters
* [Back to the AEO index](#/l/6c01e3120a)

### AEO 1: Cluster AEO

Lesson id 6047e619a4. Source: https://www.skool.com/legion/classroom/80defe3a?md=eb70146211ab472db24641534f449ca2

Outcome: The pain: you've got a pile of blog posts and none of them add up to owning a topic.

**The pain:** you've got a pile of blog posts and none of them add up to owning a topic.

**What you'll have after this lesson:** one topic mapped out: the main page, the posts under it, which questions share a page, and how they link - ready to write.

**Who this is for:** you've written a pile of posts and they don't add up to anything. Or you're about to start a blog and want it to own a topic instead of scattering.

AI answers pull from more than one page. When someone asks ChatGPT a question, it often searches several related questions behind the scenes and stitches the results together. If your site covers the whole topic, with every page linked to the others, you get more chances to be one of the sources.

That's cluster AEO: **one topic, one broad hub article, a set of answer-first spokes, and every spoke linked back to the hub.**

## The cluster system

Copy

```
flowchart TD
    subgraph PICK[Pick]
        Q[List buyer questions per topic] --> W{Worth a cluster?}
        W -- data only you have --> KEEP[Keep the cluster]
        W -- weak incumbents in the answers --> KEEP
        W -- your product's own category --> KEEP
        W -- neither --> DROP[Park it]
    end
    subgraph SHAPE[Shape]
        KEEP --> SERP[Check the results page for every question]
        SERP --> I{Clear intent of its own?}
        I -- yes --> PAGE[Own URL - a spoke]
        I -- weak, mixed or tool-seeking --> FOLD[Fold it: 250-500 word section inside a host page]
    end
    subgraph LINK[Link]
        PAGE --> HUB[Hub article: broad what is X post]
        FOLD --> PAGE
        HUB <--> PAGE
        PAGE <--> SIB[Up to 2 live sibling spokes]
        PAGE --> PROD[1 product, service or data page]
        PROD --> HUB
    end
    subgraph SHIP[Ship]
        HUB --> CAL[Calendar: hub and foundations first]
        CAL --> RULE{Is the page fully ready?}
        RULE -- no --> SHIFT[Shift the date - never ship filler]
        RULE -- yes --> LIVE[Publish]
        LIVE --> TOPIC[CMS topic or tag page lists posts]
        TOPIC --> IDX{Topic page has 3+ posts and a written intro?}
        IDX -- no --> NOI[Topic page stays noindex]
        IDX -- yes --> YES[Topic page can be indexed]
    end
    LIVE --> REVIEW[Quarterly: merge topics under 3 posts, re-run the question panel]
    REVIEW --> Q
```

## The steps

1. **Write your topic list.** A topic is a subject, never a format, a source or a product. "Cold email deliverability" is a topic. "Case studies" and "newsletter posts" are not. Check: every topic on the list fits in "We help with \_\_\_".
2. **Give each topic a one-line definition and its questions.** Write one sentence saying what the topic covers. Under it, list the real questions buyers ask. Use your sales calls, support tickets and the questions you logged in [Lesson 0](#/l/6c01e3120a), step 4. Check: each topic has a definition and at least 5 questions.
3. **Keep only clusters you can win.** Keep a topic if you have data nobody else has, or if the pages AI cites today are weak, or if it's your product's own category. Park the rest. Check: for every cluster you keep, you can finish this sentence: "We can win this because \_\_\_."
4. **Check the results page for every question.** Look at the top 10. Are they answering the same question you are? Or is it a tool, a definition, a news story, something else? Check: you've written down the intent for every question, in a few words.
5. **One intent per URL.** If two questions want the same answer, they share a page. If a question has no volume number and a mixed results page, or its intent is weak or tool-seeking, don't give it its own page. Fold it in as a 250-500 word section, with its own heading and anchor, inside the closest strong page. Folding beats a thin page that competes with your own better one. Check: no two pages on your list answer the same question.
6. **Pick the hub article.** One article per cluster is the hub: the broad "what is X and how does it work" post. Every spoke links up to it. This is separate from the CMS topic or tag page that lists posts. Check: each cluster has exactly one hub.
7. **Map the links before you write.** Every spoke links to the hub article and to 1 product, service or data page. Link to up to 2 sibling spokes already live. If only 1 is live, link to it. List scheduled siblings that are not live as pending. Add needed links the day those pages go live. The hub links to every live spoke. Your product, service or data page links into the hub. A link to a folded topic points at the host page's section anchor. Check: every live link opens a page. Each spoke links to its available live siblings, up to 2. Scheduled siblings that are not live are listed as pending.
8. **Keep the CMS topic page out of the index until it's real.** This is the page that lists posts, not the hub article. Give its description a 2-4 sentence written intro. Until it has at least 3 published posts, put `<meta name="robots" content="noindex">` in the topic page template's head. Links are still followed with noindex alone. Do not block the page in `robots.txt`, or crawlers cannot see the meta tag. Count its posts by hand on publish day or through your CMS API. Check: no indexed topic page has fewer than 3 posts and a written intro.
9. **Ship hub and foundations first.** Put the hub and the most basic questions in week 1. Write each host page with all its folded sections at once. Nothing ships as a half-finished outline. If a page isn't ready, move the date. Check: the hub is live before any spoke that links to it.
10. **Run a calendar, not a quota.** A daily post count pushes you into filler. Our planned blog job wakes every day, but the calendar decides what goes out - about 2 pages a week for one cluster plan. A missed day shifts the plan. It never gets a weaker post. Check: every post that went out was on the plan.
11. **Review every quarter.** Merge any topic that still has under 3 posts after two quarters. Never delete a public topic URL without a redirect. Re-run your question panel at day 90 and move effort to the clusters that moved. Check: you have a dated note of what moved and what you changed.

## What good looks like

* Each cluster has a definition, a hub, and spokes that each answer one question.
* No two pages fight over the same question.
* Every spoke links to the hub article and a product, service or data page. It links to available live siblings, up to 2, and the hub links back.
* Topic pages are indexed only once they've got 3+ posts and an intro.
* The calendar shipped complete pages, even if that meant fewer of them.

## The common mistake

Tagging posts by where they came from. On our own blog, 7 of 9 posts were tagged as "X articles" because they started as X posts. That says where a post came from, not what it's about, so the topic page was useless to readers and to engines. Tag by subject, keep formats (guide, playbook, data report) in a separate list, and give each post one main topic plus at most 2 more.

## Show me: the cold email infrastructure blog

This is a real cluster plan we built for a cold email infrastructure blog in October 2026. It shows every step. It hasn't published yet, so these are plan numbers, not results.

1. **Topics in.** We started with 24 article briefs drawn from the product's own knowledge base.
2. **Research.** We pulled volume for 109 keywords (44 came back with a number), checked 24 results pages, and pulled difficulty scores. The data cost $0.16.
3. **Intent check.** One idea, "how many cold emails per day", had 40 searches a month and difficulty 0. The top results were daily-volume answers - a Reddit thread and a vendor guide. Clear intent, so it kept its own page.
4. **Fold.** Another idea, "should you send cold email on weekends", came back with no volume number and a mixed results page (send-time posts and personal email tips). So it didn't get a URL. It became a 250-400 word section, with its own anchor, inside the "how many per day" page.
5. **Clusters out.** 24 briefs became 14 standalone pages plus 10 folded sections, in 7 clusters: infrastructure and authentication, reply and placement diagnosis, capacity and warmup, provider rules, domain setup, blocklists, and total cost. A broad "what is cold email infrastructure" page is the hub for the whole blog.
6. **Links.** The plan gives every spoke a hub link, up to two sibling links and a product-page link. Only live links go into a published post. Scheduled sibling links stay pending until those pages go live. Links to folded topics point at the host page's anchor.
7. **Calendar.** Six weeks. Week 1 is the hub plus the three most basic pages. Weeks 2-6 add 1-3 pages each. The planned daily job will follow this calendar, so it's about 9-10 pages a month, not 30.
8. **One page, built.** The "how many per day" draft opens with a 53-word answer, separates the email providers' hard limits from our own caps in a table, includes the weekend section, has 4 FAQs and one closing call to action, and came in at 2,083 words against a 1,900-2,300 target.

## Tools and the job each one does

*Job, then What we use, then Other ways to do it*

* **Question list**: Sales calls, support tickets, AI answer panel - AnswerThePublic, AlsoAsked, Google's "People also ask" by hand
* **Volume and difficulty**: DataForSEO via our data router - Ahrefs, Semrush, Google Keyword Planner (needs a Google Ads account)
* **Results-page intent**: A SERP API, then reading the top 10 - Google it in a clean browser
* **Cluster and link map**: A plain table: page, cluster, hub, siblings, folded sections, anchor - A spreadsheet, Miro, or a Mermaid diagram like the one above
* **Calendar**: A dated list the daily job reads - Notion, Airtable, a Google Sheet
* **Link check**: Our check script fails a post if a link target doesn't exist - Screaming Frog, Ahrefs Site Audit

**Adapt it to your stack.** Feed your CMS's API docs and your keyword tool's API docs to your own agent. Ask it to build the cluster table from your existing posts, flag pages answering the same question, and draft the link map. You review the folds.

## Automations that ship with this lesson

* **Question research batch** (container coming) - takes your keyword list, pulls volume, difficulty and the top 10 for each, and marks blanks as "no estimate". You bring your own data API key.
* **Cluster link checker** (container coming) - fails a missing hub or product-page link, or a link to a redirect or missing page. It lists scheduled siblings as pending until they go live. It fails a post if fewer than 2 live siblings are linked when 2 are available, or if its only live sibling is not linked.

Setup notes: AUTOMATIONS.md, under "AEO mini masterclasses".

## Next

* [Lesson 2 - Cloudflare and Search Console](#/l/e2cb9ee482), then pick your track
* [Back to the AEO index](#/l/6c01e3120a)

### AEO 2: Cloudflare and Search Console, part 1

Lesson id e2cb9ee482. Source: https://www.skool.com/legion/classroom/80defe3a?md=19c55d0c374848aa9f1a9af81c38c992

Outcome: your domain sits on Cloudflare with bad bots blocked and the right ones let through, your robots.txt matches those rules, and your site is verified in Google Search Console and Bing Webmaster Tools.

**The pain:** you did everything right on the page, and a firewall setting is quietly turning away the bots you want, or nobody ever told Google you exist.

**When you're done:** your domain sits on Cloudflare with bad bots blocked and the right ones let through, your robots.txt matches those rules, and your site is verified in Google Search Console and Bing Webmaster Tools.

**Who this is for:** both tracks. Do it right after [Lesson 1](#/l/6047e619a4), before you write more pages.

**Do this now:** open `https://yourdomain.com/robots.txt` and your Cloudflare dashboard side by side. If you can't answer "which bots can reach my site?" from those two tabs, this lesson is for you.

## The path every request takes

![Every request walks this path](img/5e13363a/46048beb92484d959f5b73cf2c657622.webp)

Every request walks this path

Copy

```
flowchart LR
    A[Request reaches Cloudflare] --> B{Custom rules in order}
    B -- Fake search bot --> C[Rule 1: Block]
    B -- Chosen training crawler --> D[Rule 2: Block]
    B -- Remaining verified bot --> E[Rule 3: Skip selected later rules]
    B -- Scanner path --> F[Rule 4: Managed Challenge]
    B -- No match --> G[No custom-rule action]
    F -- Challenge passed --> H[Other checks may apply]
    F -- Challenge failed --> I[Requested page not served]
    E --> H
    G --> H
    H -- Allowed --> J{Cache hit?}
    J -- Yes --> K[Edge response]
    J -- No --> L[Origin response]
```

A person, a search bot, a scraper: all of them hit Cloudflare first. My rules decide the WAF outcome, and other checks can still apply. Order matters: I block selected crawlers and fakes before letting the remaining verified bots skip the later rules.

## Step 1 - Put the domain on Cloudflare

I run our site on Cloudflare, so everything below is how we do it. Skip to Step 2 if your domain is already proxied.

1. In the Cloudflare dashboard go to **Domains > Onboard a domain**. Type your apex domain (`yourdomain.com`), choose the Free plan, and let it scan your DNS.
2. **Lower your record TTLs first, a day ahead.** At your current DNS host, set the TTL on your A, CNAME, MX and TXT records to 300 seconds, then wait out the old TTL. This shortens caching of those records, not the nameserver delegation at the parent zone.
3. **Import and check every record against your current DNS host.** The scan can miss records. Identify the current authoritative DNS provider from the domain's existing nameservers (`dig NS yourdomain.com`), then compare Cloudflare's import with that provider's zone export or record list. Check the apex, `www`, every subdomain, MX, SPF, DKIM, DMARC and every verification TXT (Google, Bing, your email tools). Add what's missing before changing nameservers. Check: every record in the old zone is in Cloudflare with the same value.
4. **Set the proxy on web records only.** On the A, AAAA and CNAME records that serve your website, switch to **Proxied** (orange cloud). Never proxy mail. MX and TXT records can't be proxied, and any A or CNAME that mail uses (a `mail.` host, for example) stays **DNS only** (grey cloud). So do verification records.
5. **Change the nameservers** at your registrar to the two Cloudflare gives you. Keep the old DNS host's zone live and unchanged until propagation is confirmed: Cloudflare shows the domain **Active**, `dig NS yourdomain.com @1.1.1.1` and `@8.8.8.8` return the Cloudflare nameservers, the site loads, and a test email sends and arrives. If DNSSEC is on, first remove the old DS record at your registrar and wait for its TTL to fully expire at the parent zone (check with `dig DS yourdomain.com`; this commonly takes 24 to 48 hours). Then change nameservers, wait for the old nameserver delegation TTL to expire, enable DNSSEC in Cloudflare and add Cloudflare's new DS record at your registrar. Changing nameservers before the old DS expires can make the domain fail DNSSEC validation.
6. **Rollback if the site or mail breaks.** If you enabled Cloudflare DNSSEC, first remove Cloudflare's DS record at the registrar and wait for the parent-zone DS TTL to expire. Then set the registrar's nameservers back to the old ones. Keep both zones live while the cached nameserver delegation expires; the 300-second record TTLs do not control that wait. Fix the missing record in Cloudflare, then retry. Delete the old zone only after a week of clean web and mail.
7. **SSL/TLS:** open **SSL/TLS > Overview** and pick **Full (strict)** if your origin has a valid certificate. Under **Edge Certificates** turn on **Always Use HTTPS** and **Automatic HTTPS Rewrites**. Keep a working HTTP-to-HTTPS redirect at your origin; the redirect loop from that setup happens with Flexible mode, which connects to the origin over HTTP.
8. **Speed settings that touch crawling.** Leave **Rocket Loader** off (Speed > Settings, Content Optimization): it defers all your JavaScript. That's a risk if your text is built by script, so I leave it off. Turn **Email Address Obfuscation** off (Security > Settings, filter Client-side abuse) if your pages show a contact email you want read. HTTP/3 (Speed > Settings, Protocol Optimization) can stay on.
9. **Caching:** in **Caching > Configuration** turn on **Crawler Hints**. It pings IndexNow-supporting search engines when your cached content changes. Cloudflare caches static files (images, CSS, JavaScript) by default but not HTML pages, and Crawler Hints works from cache misses. On a site that doesn't cache HTML it does little, so don't count on it. Step 10 shows the manual IndexNow call that always works. To cache public HTML, use the scoped Cache Rules below.
10. **Check the SSL mode you landed on.** New zones may start on **Automatic SSL/TLS**, which raises the mode for you. If you'd rather pick, set it to Custom and choose Full (strict) yourself.

In **Cache Rules > Create rule**, use this expression for **Eligible for cache** on public blog and marketing pages only. Replace the host and paths with your site's public pages, and include only pages whose HTML is the same for every visitor:

Copy

```
(http.host eq "yourdomain.com" and http.request.uri.query eq "" and
 (http.request.uri.path eq "/" or
  http.request.uri.path eq "/blog" or
  starts_with(http.request.uri.path, "/blog/") or
  http.request.uri.path eq "/about" or
  http.request.uri.path eq "/pricing"))
```

Add a second Cache Rule with **Bypass cache** for cookies and private paths, and place it after every Eligible rule. Cloudflare uses the last matching cache eligibility setting. Matching any cookie is conservative and covers session and login cookies:

Copy

```
(http.host eq "yourdomain.com" and
 (http.cookie contains "=" or
  starts_with(http.request.uri.path, "/admin") or
  starts_with(http.request.uri.path, "/account") or
  starts_with(http.request.uri.path, "/checkout") or
  starts_with(http.request.uri.path, "/api") or
  starts_with(http.request.uri.path, "/app/")))
```

Keep personalized responses out of the public rule even before login, and purge affected cached HTML URLs after each deploy.

Check: `curl -sI https://yourdomain.com | grep -i "server\|cf-ray"` shows `server: cloudflare` and a `cf-ray` header. Your site loads on `https://` with no warning.

Names change. Cloudflare has renamed several of these screens in the last year ("Add a site" is now "Onboard a domain", and custom rules now live under Security rules), so if a label differs, use the dashboard search for the setting name.

## Step 2 - Decide who gets in

Bots fall in four groups. The group decides the rule.

*Group, then Examples, then What they do, then My call*

* Search and answer: Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot - Build the index that answers are pulled from - Let in, unless you chose to block one (your blocks always win)
* User-triggered: ChatGPT-User, Claude-User, Perplexity-User, Google-Agent - Fetch your page because a person asked an AI about it right now - Let in. Many ignore robots.txt, so this one is a firewall decision
* Training: GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot, Meta-ExternalAgent, Amazonbot, Bytespider - Collect text to train models; some crawlers also serve search - Your call, below
* Scrapers and fakes: Anything that copies your content, or says it is Googlebot and isn't - Nothing you want - Block

**Why training bots are your call:** blocking GPTBot does not remove you from ChatGPT search. That runs on OAI-SearchBot, a separate bot with a separate setting. Google-Extended is a robots.txt token only. It controls whether Gemini uses your content for training and grounding, and it does not affect Search. Our own robots.txt allows the training bots, because we want the models to know the brand. If you sell the content itself, choose the narrower training controls in Step 3 without blocking a crawler you need for search.

**How to decide in 30 seconds:** do I want models to learn my brand and my numbers? Yes: allow. I sell my writing or data: restrict training with Step 3's narrower options, then verify search access. A mixed-purpose crawler cannot be blocked for training without also stopping its search fetches.

The bot list changes. Check each operator's page before you write a rule: OpenAI (`developers.openai.com/api/docs/bots`), Anthropic (support.claude.com, "Does Anthropic crawl data from the web"), Perplexity (`docs.perplexity.ai/guides/bots`), Google (`developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers`).

## Step 3 - Cloudflare bot settings

Go to **Security > Settings** and filter by **Bot traffic**. Three things live here.

**1. Bot Fight Mode (Free plan).** One toggle. It challenges traffic that looks automated. Two facts I plan around:

* Cloudflare says plainly that you cannot bypass or skip Bot Fight Mode with a WAF custom rule. Your Skip rules do not cover it.
* Cloudflare's docs do not say whether it exempts verified bots like Googlebot. So I don't assume it does. I turn it on and then watch for challenged search bots (Step 8). If Googlebot or Bingbot shows up challenged in Security Events, turn Bot Fight Mode off and lean on the rules below. On Pro and above, use **Super Bot Fight Mode** instead: set Verified bots to Allow, and Skip rules work.

**2. Configure AI bot policies.** This replaced the old "Block AI bots" toggle, which Cloudflare deprecated on 2026-09-15. Search and Agent offer Block, Block on pages with ads, or Allow; Training also offers Disallow:

* **Search:** set **Allow**. This is the one that gets you into AI answers.
* **Agent:** set **Allow** for the user-triggered fetchers.
* **Training:** if you need mixed-purpose search crawlers, do not choose Block or Block on pages with ads. Choose **Disallow** with **Enable Bot Preference Sync** to add managed robots.txt directives and edge blocking for training crawlers while excluding mixed-use crawlers from that edge block. Or choose **Allow** and block only selected dedicated training crawlers with Rule 2 or AI Crawl Control, matching each block in robots.txt.

The pitfall: from 2026-09-15 new domains default to blocking Training and Agent on pages with ads, and crawlers that do both search and training can get caught by a training block even when Search is Allow. Training Disallow leaves mixed-use crawlers able to fetch for search, so it cannot stop their training use; robots.txt compliance is voluntary. A selective block also stops every use of that crawler, including search if it is mixed-purpose. **Open this screen on your zone today and read what it says.** A site that was set up before then may still have the old toggle behavior. See [Cloudflare's AI bot policies](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/) and [managed robots.txt guidance](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/).

**3. AI Crawl Control** (formerly AI Audit, in the dashboard sidebar). Free on all plans. It lists each AI crawler that hit you, its category, request count, robots.txt violations, and an **Allow or Block** action per crawler. Blocking here writes a WAF rule for you. Move that generated rule above the verified-bot Skip rule in Step 4 whenever you set a crawler to Block; Cloudflare adds it after existing custom rules, where the Skip could bypass it. On Free it detects by user agent only, so a faker slips through. That is what the rules in Step 4 are for.

Also here: **managed robots.txt** (Training policy set to Disallow, then **Enable Bot Preference Sync**). It writes `Disallow: /` for GPTBot, ClaudeBot, Google-Extended and the other training bots into the top of your robots.txt. Check the live file against your own rules. If you want to allow some training bots and block others, use the selective option above with Bot Preference Sync off, or Cloudflare's copy can contradict your file.

## Step 4 - WAF custom rules and rate limiting

Go to **Security rules > Create rule > Custom rules**. On the Free plan you get 5 custom rules, and you can use Block, Managed Challenge or Skip (Log is Enterprise only). Rules run in the order you list them, so order is the whole trick: put any AI Crawl Control block first, block fakes, then skip the remaining verified bots past later rules, then challenge what's left.

Create them in this order. Click **Edit expression** and paste.

**Rule 1 - Block fake search bots.** Anything that claims to be a search bot and isn't verified.

Copy

```
(lower(http.user_agent) contains "googlebot" and not cf.client.bot)
or (lower(http.user_agent) contains "bingbot" and not cf.client.bot)
```

Action: **Block**. `contains` is case sensitive and Bing's real user agent is lowercase `bingbot`, so I lower-case the field first. `cf.client.bot` is true only for bots Cloudflare has verified, so a fake can't pass it.

**Rule 2 - Block the training and scraper bots you chose.** I block Bytespider. Add the dedicated training bots you chose to block in Step 2 (GPTBot, CCBot and so on), one `or` line each, and give each the same `Disallow` in robots.txt. Do not add a mixed-purpose crawler here if you need its search fetches.

Copy

```
(http.user_agent contains "Bytespider")
```

To add more:

Copy

```
(http.user_agent contains "Bytespider")
or (http.user_agent contains "CCBot")
```

Action: **Block**. Rule 2 sits above the skip rule on purpose. If it sat below, a verified GPTBot would skip past it.

**Rule 3 - Let verified bots through.**

Copy

```
(cf.client.bot
 and not (http.user_agent contains "Bytespider"))
```

Add one `or http.user_agent contains "<name>"` line inside the `not (...)` for every crawler you block in Rule 2 or in AI Crawl Control. A verified bot you chose to block must never match this rule.

Action: **Skip**. Under the skip options tick only **All remaining custom rules** and **All rate limiting rules**. Leave the managed-rules, bot and other products unticked, so Skip can't lift a block that lives somewhere else. It cannot skip Bot Fight Mode.

**Blocks win.** No allow rule, Skip rule or verified-bot path may override a crawler you deliberately blocked in robots.txt, in a WAF rule, in AI Crawl Control or in the bot policies. Order enforces it: explicit blocks first, then the Skip that excludes those same bots.

One catch: blocking a crawler in **AI Crawl Control** writes a custom rule for you, and on Free that uses up one of your 5 slots. Count it and move it above Rule 3, ideally to the top, even if you set the Block action after creating these rules. Check the order again after every AI Crawl Control change.

**Rule 4 - Challenge the scanners.** The paths every hacking tool tries.

Copy

```
(http.request.uri.path contains "/wp-login.php")
or (http.request.uri.path contains "/xmlrpc.php")
or (http.request.uri.path contains "/.env")
```

Action: **Managed Challenge**. Change the paths to what your site never serves.

**Rule 5 - keep it empty if available.** It is a spare slot unless AI Crawl Control uses it.

Two fields I don't use: `cf.threat_score` always returns 0 now, so any rule built on it does nothing. And match on user agent only for blocking and allowing bots by name. A user agent is a text label anyone can send. Pair it with `cf.client.bot` whenever you can.

**Rate limiting.** Go to **Security rules > Create rule > Rate limiting rules**. Free gives you 1 rule: IP-only counting, a 10-second window, 10-second block. Mine is a starting point, not a docs number, so tune it against your own traffic:

Copy

```
(not cf.client.bot)
```

Requests: 100 in 10 seconds per IP, action **Block**. Real readers load a page in a handful of requests. A scraper hammering you does not. The expression leaves verified bots out of it.

## Step 5 - robots.txt and llms.txt that match

Cloudflare rules and robots.txt must tell the same story. robots.txt asks bots politely; the rules enforce it. This template uses Training Allow with selective Rule 2 blocks. If you chose Training Disallow with Bot Preference Sync, follow its managed directives instead of adding conflicting Allow groups for those training bots, then check the live file.

Copy

```
# Search and answer bots: allowed (matches the Skip rule)
User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/

# Training bots: allowed. Change Allow to Disallow: / to block, and keep Rule 2 in step
User-agent: GPTBot
Allow: /
Disallow: /api/
Disallow: /admin/

User-agent: ClaudeBot
Allow: /
Disallow: /api/
Disallow: /admin/

User-agent: Google-Extended
Allow: /
Disallow: /api/
Disallow: /admin/

User-agent: CCBot
Allow: /
Disallow: /api/
Disallow: /admin/

# Blocked in Cloudflare Rule 2, so say it here too
User-agent: Bytespider
Disallow: /

Sitemap: https://yourdomain.com/sitemap.xml
```

Our live file allows all, then names GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot, Bytespider and Amazonbot with Allow, and ends with the sitemap line. I'd give Bytespider a `Disallow` and repeat the `/api/` and `/admin/` exclusions in every allowed named group, the way the template does. The search and user bots (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, Bingbot) are covered by the `User-agent: *` allow. If you name another allowed bot, repeat those path exclusions in its group too.

Rules for keeping them in step:

* **Block in Cloudflare, say so in robots.txt.** Every bot in Rule 2 gets a `Disallow: /` in robots.txt and a line in Rule 3's `not (...)`, and every training bot you allow in robots.txt stays out of Rule 2.
* **robots.txt is not access control.** `Disallow` stops polite bots. User-triggered fetchers like ChatGPT-User and Perplexity-User often ignore it. Only a firewall rule stops them.
* **After any Cloudflare change, reload the live `/robots.txt`.** Managed robots.txt can add lines in front of yours.
* **`llms.txt` stays short.** [Software SEO 1](#/l/7312ebe796) covers what goes in it. It is cheap hygiene, and Google says no special file is needed for AI Overviews.

This is part 1 of 2. Part 2 starts at step 6, prove it works: [AEO 2, part 2](#/l/c8ebac40ad).

### AEO 2: Cloudflare and Search Console, part 2

Lesson id c8ebac40ad. Source: https://www.skool.com/legion/classroom/80defe3a?md=4500223eb1164585b281868ebc4c5e34

Outcome: This is part 2 of 2. Part 1 covers steps 1 to 5, from putting the domain on Cloudflare to matching robots.txt and llms.txt: AEO 2, part 1.

This is part 2 of 2. Part 1 covers steps 1 to 5, from putting the domain on Cloudflare to matching robots.txt and llms.txt: [AEO 2, part 1](#/l/e2cb9ee482).

## Step 6 - Prove it works (and why curl is not enough)

A curl with a bot user agent proves nothing about Googlebot. It only shows what Cloudflare did to that one request from your IP. To learn what the real crawler sees, you need Search Console URL Inspection (live test) and Cloudflare Security Events, and you report what those showed, nothing more.

Run these in order.

**1. The fakes get blocked.** Send a spoofed bot from your own machine:

Copy

```
curl -s -o /dev/null -w "%{http_code}\n" -A "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" https://yourdomain.com/
curl -s -o /dev/null -w "%{http_code}\n" -A "Bytespider" https://yourdomain.com/
```

Curl showed the status codes above from your IP. If the first two read `403`, a block acted on those requests; Security Events (next paragraph) names which one. Open the page in a real browser to check that a reader can load it. A `curl` request with a browser-looking user agent can still be challenged by Bot Fight Mode, so don't read its 403 as a broken site.

A 403 doesn't tell you which feature fired, and Bot Fight Mode can return one too. Open **Security > Analytics > Events** right after the test. The row names the rule or feature that acted. Write down what it says. If it names your Rule 1 and Rule 2, those rules fired on those requests. If it names Bot Fight Mode, they did not.

**2. Check live fetches, then real crawler traffic.** curl can't show whether Googlebot gets in, because your IP is not Google's. Use the engines' own tests:

* **Google:** Search Console > URL Inspection > your URL > **Test live URL**. Report what it says ("Page fetch: Successful" or the error shown). It shows what Google's inspection fetch received. That fetch uses Google-InspectionTool, a different user agent from the Googlebot used for indexing, so it is not proof of Googlebot access. For the intended URL, confirm a `200` from Googlebot verified using a trusted visitor IP in your access logs (Step 7) or a `200` for that URL in Search Console Crawl stats. The request time must follow the latest relevant Cloudflare rule, bot policy or robots.txt change. If neither source shows a qualifying request yet, current Googlebot access is unproven.
* **Bing:** Bing Webmaster Tools > URL Inspection > **Live URL**.
* **ChatGPT:** ask ChatGPT with search on to open your page. Then look in Security Events (Step 8) for `ChatGPT-User` and check its action.

**3. Nothing got challenged that shouldn't.** Open **Security > Analytics > Events**. Filter by user agent containing `bot` and check the **Verified Bot** field and event time after your latest relevant bot-access change. Note the action each verified search bot row shows (Skip, no action, Managed Challenge or Block) and the time. If a verified Googlebot or Bingbot shows Managed Challenge or Block, check which feature acted; if it was Bot Fight Mode, turn it off and re-test. Security Events are sampled, so no matching row alone does not prove access.

**4. Page text shows without JavaScript.** Run `curl -sS -w '\nHTTP %{http_code}\n' https://yourdomain.com/pricing`. Check only a `200` response containing your page. The price must be readable text in the initial HTML `<body>`, outside `<script>` tags, JSON-LD and hydration data; a value present only in those data blocks is not a pass. If curl gets a challenge or another response, check Security Events, then open the page in a real browser and use **View Page Source** to inspect the same initial body content. If that source is also a challenge, resolve access first. Do not judge server rendering from a challenge page or from the browser's rendered Elements panel.

## Weak rule vs good rule

**Weak:** blocks every bot, including the ones you want.

Copy

```
(http.user_agent contains "bot")
```

Googlebot, Bingbot and OAI-SearchBot all contain "bot". You just left Google.

**Good:** blocks only a fake.

Copy

```
(lower(http.user_agent) contains "googlebot" and not cf.client.bot)
```

The real Googlebot is verified, so it passes. The fake isn't, so it doesn't.

## Step 7 - How to check a bot is real

A user agent is a label. Anyone can send "Googlebot". On a proxied site, the default origin log IP belongs to Cloudflare. Use **Verified Bot** in Cloudflare Security Events, or configure your origin to log the `CF-Connecting-IP` visitor address only for requests from trusted Cloudflare IPs. To check a visit in those logs:

1. Get the trusted visitor IP, not the default Cloudflare proxy IP, from the log line.
2. `host <ip>`. A real Googlebot answers with a name ending in `googlebot.com`, `google.com` or `googleusercontent.com`.
3. `host <that-name>`. It must return the same IP you started with. A fake fails here.
4. Bingbot works the same way: the name ends in `search.msn.com`.

Where Cloudflare knows the bot, **Verified Bot** in Security Events and `cf.client.bot` in rules do this for you. Where it doesn't, match the operator's published IP list: OpenAI (`openai.com/searchbot.json`, `gptbot.json`, `chatgpt-user.json`), Perplexity (`perplexity.com/perplexitybot.json`, `perplexity-user.json`), Google (`developers.google.com/static/crawling/ipranges/common-crawlers.json`). The IP files are the real proof, since the user agent is only a claim. Don't block Anthropic by IP: their page says the ranges change and advises against it.

## Step 8 - What to look at, where

* **AI Crawl Control > Crawlers:** requests per AI crawler, and robots.txt violations. This answers "did GPTBot, OAI-SearchBot, ClaudeBot or PerplexityBot visit me this week?"
* **Security > Analytics > Events:** every block, challenge and skip. Free keeps sampled logs, so use it for patterns, not exact counts.
* **Your server logs**, if you run an origin: filter for `oai-searchbot`, `gptbot`, `claudebot`, `perplexitybot`, `bingbot` and `googlebot`, then group by the trusted `CF-Connecting-IP` visitor field configured in Step 7. Verify those visitor IPs before counting crawler visits. The default remote-IP field counts Cloudflare proxies, not bots.

## Step 9 - Google Search Console

1. Go to Search Console and **Add property**. Choose **Domain**, not URL prefix. It covers every subdomain and both `http` and `https`. It needs a DNS record.
2. Copy the TXT record Google gives you. In Cloudflare go to **DNS > Records > Add record**, type **TXT**, name `@`, paste the value, leave it **DNS only**. Back in Search Console press **Verify**.
3. **Sitemaps:** open `https://yourdomain.com/sitemap.xml` in a browser to confirm it loads. Paste that full URL into "Add a new sitemap" and press **Submit**. The status should read Success. Our sitemap is rebuilt from live content on every deploy, never by hand.
4. **URL Inspection:** paste one new post URL in the top bar. Press **Test live URL**, then **Request indexing**. There is a daily quota per property, so use it on new or changed pages, and let the sitemap handle the rest.
5. **Page indexing report:** open it, and read the "Not indexed" reasons. The ones that matter: "Crawled - currently not indexed" (Google crawled the page but has not indexed it; it may be indexed later), "Discovered - currently not indexed" (Google hasn't got to it), "Blocked by robots.txt", "Server error (5xx)", and "403". Investigate the last three in your Cloudflare rules or origin.
6. **Crawl stats:** Settings (gear) > **Crawl stats**. Host status should be green for robots.txt fetch, DNS and server connectivity. For proof of a specific page, open its crawl request details and check the Googlebot type, `200` response and crawl time after the latest relevant bot-access change; green host status or an older `200` does not prove current page access. This is Google only. It doesn't show AI bots.
7. **Performance:** Search results report. Clicks, impressions, CTR and average position, by query and page. Filter by Page to your new posts.

**What AI visibility looks like:** Open Search Console's dedicated [Search Generative AI performance report](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) for Search. It shows impressions and pages appearing in generative AI features such as AI Overviews and AI Mode. Those impressions also count in the ordinary Performance report, but a change in ordinary impressions or clicks alone does not show that an AI answer appeared. Read the dedicated report next to the weekly question panel from [Lesson 0](#/l/6c01e3120a), step 12.

## Step 10 - Bing Webmaster Tools and IndexNow

Add the site in Bing Webmaster Tools, or import your verified Google property, and confirm `sitemap.xml` appears under **Sitemaps**. Check **AI Performance** weekly for sampled page citations in Copilot and Bing AI summaries; it does not report clicks. Bing matters for Copilot. Keep OAI-SearchBot allowed for ChatGPT search rather than assuming Bing alone supplies it.

**IndexNow:** for new or updated pages, put a random 32-character key in a public `<key>.txt` file containing only that key, available at `https://yourdomain.com/<key>.txt`, then submit the page to one IndexNow endpoint (Google does not use IndexNow):

Copy

```
curl -X POST https://api.indexnow.org/indexnow \
  -H "Content-Type: application/json; charset=utf-8" \
  -d '{"host":"yourdomain.com","key":"<key>","urlList":["https://yourdomain.com/blog/new-post"]}'
```

A `200` or `202` means accepted. Crawler Hints can send pings for cached HTML, but I submit new pages manually.

## Our setup, as of 2026-10-21

* **Hosting.** Our marketing site runs on Cloudflare Pages. The blog is a Cloudflare Worker. Pushes to the main branch redeploy, and a daily job rebuilds the sitemap and `llms.txt` from the live content.
* **robots.txt.** Our live file allows all, names GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot, Bytespider and Amazonbot with Allow, and ends with the sitemap line. The Step 5 template shows the restrictions I'd add; it is not the current live file.
* **Headers.** The home page sends a `Link` header pointing at `llms.txt` and the sitemap.
* **What we had not done when I audited on 2026-10-11:** we had no Search Console or Bing access, and nobody had confirmed that the Cloudflare AI bot setting was off. The same audit found 0 of 9 posts in a `site:` search, so I'm treating both as the first things to check. This lesson's Step 6 and Step 9 are those checks, and I'll publish the day-90 result in [Lesson 0](#/l/6c01e3120a) when we have it.

## Show me: our public site's crawler doors

I checked only published responses on 2026-10-21. You can repeat these checks without access to our Cloudflare account:

1. **Read** [**our live robots.txt**](https://www.joinlegion.io/robots.txt)**.** It returns `200`, starts with `User-agent: *` and `Allow: /`, then gives GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot, Bytespider and Amazonbot their own `Allow: /` groups. It ends with `https://www.joinlegion.io/sitemap.xml`. This is the current file; Step 5's Bytespider block is a proposed change, not our published policy.
2. **Open** [**our live llms.txt**](https://www.joinlegion.io/llms.txt)**.** It returns `200` and links the site's products, pages and blog posts. That makes a short route map available to readers and bots; it does not show whether any engine used it.
3. **Inspect the** [**home page**](https://www.joinlegion.io/) **headers with `curl -sI https://www.joinlegion.io/`.** The response is `200` with `server: cloudflare`. Its `Link` header points to `/llms.txt` as `describedby` and `/sitemap.xml` as `sitemap`; the sitemap URL also returns `200`. Those pointers expose the files, but do not prove crawler access or indexing.
4. **Finish the proof in your own dashboards.** Public files cannot show our AI bot policy, WAF actions or a real Googlebot's response. Use Step 6's verified crawler check and Step 9's Search Console reports before calling access proven.

## Tools and the job each one does

*Job, then What I use, then Other ways to do it*

* **Protect the site while letting selected bots through**: Cloudflare bot settings and WAF custom rules - Another CDN's WAF or an origin firewall with bot identity checks
* **Publish bot and content pointers**: Live `robots.txt`, `llms.txt` and `Link` headers - CMS-generated files or static files and headers at the origin
* **Check current crawler outcomes**: Cloudflare Security Events and Search Console Crawl stats, using requests after the latest access change - Origin access logs with a trusted restored visitor IP, request time and bot verification
* **Check readable initial page text**: `curl` and browser View Page Source - A server-rendered preview that shows the initial HTML response
* **Submit and monitor search pages**: Google Search Console and its sitemap report - Bing Webmaster Tools for Bing; it does not replace Google's reports

## Weekly 10-minute check

Same time every week. Set a calendar block.

1. **Search Console > Page indexing** (2 min): did "Not indexed" grow? Any new 403, 5xx or robots blocks?
2. **Search Console > Search Generative AI performance (Search)** (2 min): last 7 days against the 7 before. Which pages appeared, and did impressions change?
3. **Bing > AI Performance** (1 min): any new cited pages?
4. **Cloudflare > Security > Analytics > Events** (3 min): any Googlebot, Bingbot or OAI-SearchBot with Block or Challenge? Any new user agent with a spike?
5. **AI Crawl Control > Crawlers** (1 min): did the search bots come? Did a new crawler show up?
6. **Fix or note** (1 min): one line in your sheet for what you changed and the date.

## What good looks like

* Your domain is proxied, `server: cloudflare` shows, and SSL is Full (strict).
* The live `/robots.txt` and your Cloudflare rules say the same thing about every bot.
* Test live URL in Google and Bing both say the page was fetched; a Googlebot request for the intended URL returned `200` after the latest relevant bot-access change in Crawl stats or in access logs with a trusted visitor IP verified in Step 7.
* A fake Googlebot from your laptop gets a 403, and verified Googlebot requests observed after the latest relevant bot-access change are not blocked.
* Search Console is verified on the domain, the sitemap shows Success, and new posts are monitored in Page indexing without a fixed indexing deadline.

## The common mistake

Testing with curl and calling it done. A curl user agent from your own IP only shows what Cloudflare did to that one request. It says nothing about the real Googlebot, which comes from Google's addresses. Check Search Console's live test and Cloudflare Security Events, and write down what they showed. The second mistake is leaving a "block AI bots" setting on from a copy-pasted guide. It looks harmless, and it removes you from the answers.

## Post it

Share your result in the community:

Copy

```
Domain on Cloudflare: yes / no
Training bots: allowed / blocked, and why
Security Events row for my fake Googlebot test: <rule or feature named>
What Test live URL reported: <text it showed>
Bing AI Performance: <cited pages, or not yet>
```

## Before you move on

* **Domain:** is it proxied, with Full (strict) and Always Use HTTPS on?
* **AI bot policies:** did you open Configure AI bot policies and read it?
* **Rules:** is any AI Crawl Control block above the fake-bot block, your training choice and the verified-bot skip, in that order?
* **robots.txt:** does the live file match the rules?
* **Proof:** did Test live URL succeed in Google and Bing, and did a Googlebot request for the intended URL return `200` after the latest relevant bot-access change in Crawl stats or in access logs with a trusted visitor IP verified in Step 7?
* **Verified:** is the Domain property verified, with the sitemap submitted?
* **Weekly:** is the 10-minute check in your calendar?

## Automations

Paste this single read-only audit prompt into Claude Code in your site's repo. It runs the public checks and identifies dashboard checks you still need to do yourself.

Copy

```
Audit my site's AEO bot access. Read only; change no files or settings and submit no URLs.
1. Fetch the canonical homepage, /robots.txt, /llms.txt and the sitemap. Record status codes, redirects, Cloudflare response headers and Link pointers. Check that the sitemap lists a recent public page.
2. Interpret robots.txt for Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot, Perplexity-User, ClaudeBot, Claude-SearchBot, Claude-User, Google-Extended, Applebot-Extended, CCBot and Bytespider. Compare it with the training-bot policy I chose; if I have not supplied that choice, mark the comparison unproven and continue.
3. Probe the homepage with fake Googlebot, Bytespider and ordinary curl user agents. Record each response and explain that spoofed user agents cannot prove access for verified bots. If a request is challenged, do not call the site broken from that result alone.
4. After a successful fetch of a key page, check that its important text is readable in the initial HTML body outside scripts, JSON-LD and hydration data. If curl is challenged, report it and ask me to use a real browser's View Page Source.
5. If you have read-only dashboard access, check Cloudflare SSL mode, Bot Fight Mode, AI bot policies, custom-rule order and Security Events, plus Search Console property verification, sitemap status and a 200 for the intended URL from actual Googlebot in Crawl stats after the latest relevant Cloudflare rule, bot policy or robots.txt change. Check Bing Webmaster Tools live URL and sitemap status if connected. If you lack access or no qualifying post-change crawl appears, mark current Googlebot access unproven and list the manual checks. A live URL test alone does not prove Googlebot access.
Return one table of observed result, evidence and what remains unproven, followed by the five most important actions. Do not claim a bot was verified from its user agent alone.
```

## Related

* [Lesson 0 - Our AEO system](#/l/6c01e3120a)
* [Software SEO 1 - Open the doors](#/l/7312ebe796)
* [Agency SEO 1 - One clear entity](#/l/b64b43ead3)
* [Back to the AEO index](#/l/6c01e3120a)

Stuck? Ask in the pinned Questions post in the Legion community. Name this lesson, link it, and paste the part you're stuck on, so the answer helps everyone.

### Agency SEO 1: Make the agency one clear entity

Lesson id b64b43ead3. Source: https://www.skool.com/legion/classroom/80defe3a?md=e3ea6afc1e564e408d3d77dc687cb9e5

Outcome: The pain: ask ChatGPT about your agency and it describes someone else, or gets your services wrong.

**The pain:** ask ChatGPT about your agency and it describes someone else, or gets your services wrong.

**What you'll have after this lesson:** one agency description pasted everywhere you're listed, plus code on every page that tells search engines who your company and founders are.

**Who this is for:** you run an agency. Your name is close to someone else's name, or your About page, LinkedIn and directory listings all say slightly different things about what you do.

Before an AI engine recommends you, it has to be sure who "you" are. If your name matches a crypto project, a software tool and an insurance company, the engine guesses. **Make one entity, describe it the same way everywhere, and tie every article to a real founder.**

## The reference: Understory Agency

Understory Agency is a B2B SaaS growth agency. It sells paid media, GTM engineering, LinkedIn content, creative and RevOps. It doesn't sell SEO. It runs a 261-post content program and shares its method for showing up in AI answers. That's why it's our agency reference. Source: <https://www.understoryagency.com/> and <https://www.understoryagency.com/sitemap.xml> (accessed 2026-10-15)

Several unrelated companies use the name Understory. They include a design studio, a booking tool and a vegetation-mapping company. So the agency has a real name-clash problem to solve. Source: <https://www.understorystudio.com/> , <https://understory.io/> , <https://www.understory.ai/> (accessed 2026-10-15)

What they do about it:

* Every page we sampled carries the same `Organization` schema. It has a legal name, alternate name and description. It lists founders as `Person` entries and services as `Service` and `Offer` entries. Its `sameAs` links go to LinkedIn, YouTube, a podcast and a Wikidata item. Source: page source of <https://www.understoryagency.com/> (accessed 2026-10-15)
* The schema description says outright that the agency isn't connected to a similarly named insurance company. Source: page source of <https://www.understoryagency.com/> (accessed 2026-10-15)
* The Wikidata item describes it as a marketing agency for B2B SaaS companies. Source: <https://www.wikidata.org/wiki/Q140689585> (accessed 2026-10-15)
* Articles carry a co-founder byline with a LinkedIn link, and the article schema points at that founder and the company by `@id`. Source: <https://www.understoryagency.com/blog/what-makes-claude-cite-you> (accessed 2026-10-15)
* One of their own posts argues that matching descriptions across LinkedIn, Crunchbase, G2 and your site help engines treat you as one entity. Source: <https://www.understoryagency.com/blog/why-chatgpt-doesnt-mention-your-brand> (accessed 2026-10-15)

## The system

Copy

```
flowchart LR
    D[Write one 2-sentence agency description] --> W[Website About + footer]
    D --> L[LinkedIn company page]
    D --> C[Crunchbase, Clutch, G2, partner directories]
    D --> WD[Wikidata item, if you meet its notability bar]
    D --> S[Organization schema on every page]
    S --> F1[Founder 1 - Person with @id + LinkedIn]
    S --> F2[Founder 2 - Person with @id + LinkedIn]
    S --> SV[Each service as Service + Offer]
    S --> SA[sameAs: LinkedIn, YouTube, podcast, Wikidata, directories]
    S --> NA[Not-affiliated line if your name is shared]
    F1 --> A[Every article: BlogPosting author = founder @id, publisher = org @id]
    F2 --> A
    A --> AP[Founder author page lists every post]
    W --> T{Ask ChatGPT, Perplexity, Google: what is your agency?}
    L --> T
    C --> T
    S --> T
    T -- right company --> OK[Move to Agency SEO 2]
    T -- wrong or vague --> FIX[Find the source it used, fix that listing, re-test in 2 weeks]
    FIX --> T
```

## The steps

1. **Write one description.** Two sentences: what you are, who you serve, and what you sell. Put the exact words in a doc you'll copy from. Check: a stranger reading it could name your top 3 services and your buyer.
2. **Search your own name.** Google it, and ask ChatGPT and Perplexity "what is [agency name]". Write down every other company with the same or a similar name. Check: you've got a list of name-clashes, even if it's empty.
3. **Paste the description everywhere you're listed.** Use it on your About page and footer, LinkedIn, Crunchbase, Clutch, G2 and partner directories. That includes a tool vendor's "find an expert" page, for example. Use the same words each time. Check: open each listing side by side. They match.
4. **Ship one Organization schema, site-wide.** Put it in your site template so every page has it. Add your legal name, other names, description, logo and address. Add founders as `Person` entries with their own `@id` and LinkedIn URLs. Add each service as a `Service`. Use `sameAs` to list every profile from step 3. If you found a name-clash, add a plain "not affiliated with [other company]" line. Check: run the home page through the Schema.org validator. Founders and services show up as their own entries.
5. **Get a Wikidata item, if you qualify.** Wikidata has notability rules. You may qualify through press coverage, an award or a public listing. If you qualify, create an item with the same description and link it in `sameAs`. If you don't, skip it for now. Check: either the item exists and matches, or you've noted you don't qualify yet.
6. **Put a founder on every article.** Add a byline with name, title and LinkedIn link. In the post's `BlogPosting` schema, set the author to the founder's `@id`. Set the publisher to the company's `@id`. Give each founder an author page that lists their posts. Check: click any byline. It lands on the founder's page, and the post schema names the same person.
7. **Re-test in two weeks.** Ask the same "what is [agency]" question in the same engines. If an answer is wrong, find the page it cited and fix that listing first. Check: all three engines describe the right agency.

## What good looks like

* Every listing about you uses the same two sentences.
* Every page on your site has one Organization entity with founders, services and profiles attached.
* Every article is tied to a named founder by `@id`.
* "What is [your agency]" gets the right answer in ChatGPT, Perplexity and Google.

## The common mistake

Treating this as a schema job only. The schema is one listing out of many. If your Clutch profile says "full-service digital agency" and your site says "B2B SaaS paid media", the engine sees two companies. Fix the words first, then the markup.

## Show me: how the reference agency's markup hangs together

Walking one real page: the Understory Agency homepage, read from its public page source on 2026-10-15.

1. **Description** - one description in the `Organization` schema: an agency for B2B SaaS companies, plus the line saying it's not the similarly named insurance company.
2. **Founders** - two `Person` entries for the co-founders, each with a LinkedIn URL.
3. **Services** - five `Service` entries, each with an `Offer`.
4. **Profiles** - `sameAs` lists LinkedIn, YouTube, the podcast on Spotify and the Wikidata item.
5. **Articles** - open the "what makes Claude cite you" post. The byline is a co-founder with a LinkedIn link. The `BlogPosting` schema points at the same founder and the same company by `@id`.
6. **Off-site** - the Wikidata item describes it as a marketing agency for B2B SaaS companies.

Sources: <https://www.understoryagency.com/> , <https://www.understoryagency.com/blog/what-makes-claude-cite-you> , <https://www.wikidata.org/wiki/Q140689585> (all accessed 2026-10-15)

We didn't find `BreadcrumbList` on any of their pages we sampled. Our own system adds it on every post (see [Lesson 0](#/l/6c01e3120a), step 6).

## Tools and the job each one does

*Job, then What we use, then Other ways to do it*

* **Write the schema**: Our CMS's JSON-LD builder - Yoast, Rank Math, Webflow custom code, or ask your agent to write it from your About page
* **Check the schema**: Schema.org validator, Google Rich Results Test - Any JSON-LD linter
* **Check the listings match**: A sheet with each listing URL and its description - Your agent with a browser tool, reading each page
* **Check what engines say**: Our AI answer panel - Ask by hand in each chat app

**Adapt it.** Give your agent your CMS's API docs and your About page. Ask it to write the Organization schema, add it to your template, and list every place your description needs updating.

## Automations that ship with this lesson

* **Entity check** (container coming) - asks Perplexity, ChatGPT and Gemini "what is [your brand]" and flags answers that describe another company. Part of the AI answer panel.
* **Schema builder** (container coming) - generates Organization, Person and BlogPosting JSON-LD from a small config file, with every `@id` linked up.

Setup notes: AUTOMATIONS.md, under "AEO mini masterclasses".

## Next

* [Agency SEO 2 - "Best of" lists and comparison pages](#/l/b54708d6aa)
* [Back to the AEO index](#/l/6c01e3120a)

### Agency SEO 2: Best-of lists and comparison pages

Lesson id b54708d6aa. Source: https://www.skool.com/legion/classroom/80defe3a?md=29fccd7547614326b63746fb8f085993

Outcome: The pain: a buyer asks ChatGPT for the best agencies in your niche. You're not on the list. A competitor's list is.

**The pain:** a buyer asks ChatGPT for the best agencies in your niche. You're not on the list. A competitor's list is.

**What you'll have after this lesson:** one live "best [service] agencies for [buyer]" page with you on it, fairly, that Google and AI answers can pull from - plus your "vs" and "alternatives" pages.

**Who this is for:** you're an agency and your buyer's last step before a call is asking Google or ChatGPT "best [your service] agency for [their type of company]". You want to be on the page that answers it.

When someone asks an engine for "the best X agencies", the engine looks for pages that already list X agencies. If nobody in your niche has written that page, you can write it. **Write the list for your exact service and buyer, put yourself on it with a clear disclosure, and treat the competitors fairly.**

## The reference: Understory Agency

Their sitemap has 261 blog URLs. By my count from the slugs, about 33 are "best/top X" lists, 5 are "alternatives" pages and 17 are "X vs Y" comparisons. Source: <https://www.understoryagency.com/sitemap.xml> (accessed 2026-10-15, slug count is approximate)

The lists are built per service line - paid media agencies, GTM engineering agencies and so on - and Understory lists itself first. Source: <https://www.understoryagency.com/blog/best-b2b-saas-paid-media-agencies> (accessed 2026-10-15)

The paid media list runs about 3,700 words, has 11 tables, links out to the competitors' own sites, links in to the agency's paid media and GTM engineering service pages, and is marked up with `ItemList` (10 agencies, Understory at position 1) plus `FAQPage` (5 questions). Source: <https://www.understoryagency.com/blog/best-b2b-saas-paid-media-agencies> (page and page source, accessed 2026-10-15)

On 2026-10-15, web searches for "best B2B SaaS paid media agencies 2026" (2nd result) and "best GTM engineering agencies B2B SaaS 2026" both returned the agency's own list. That's a web search check, not a direct ChatGPT or Perplexity test. Source: <https://www.understoryagency.com/blog/best-b2b-saas-paid-media-agencies> , <https://www.understoryagency.com/blog/best-gtm-engineering-agencies> (search run 2026-10-15)

Their own method post says to prioritize comparison and "A vs B" prompts, with comparison tables and visible pricing context. Source: <https://www.understoryagency.com/blog/generative-engine-optimization-b2b-saas-playbook> (accessed 2026-10-15)

## The system

Copy

```
flowchart TD
    S[List your service lines] --> P[For each: write the buyer's exact 'best X agency for Y' question]
    P --> R[Research 6-10 real agencies that do X for Y]
    R --> C[Write your criteria and your bias up top]
    C --> L[The list page]
    L --> L1[Answer first: name every agency in the opening]
    L --> L2[Same table per agency: who it's for, services, pricing model, proof, where it's weaker]
    L --> L3[Links out to each agency's own site]
    L --> L4[Links in to your service page]
    L --> L5[FAQ: 3-6 buyer questions]
    L --> SC[ItemList + FAQPage + BlogPosting schema]
    P --> ALT[Alternatives page: 'competitor alternatives']
    P --> VS[Comparison pages: 'you vs competitor', 'in-house vs agency']
    ALT --> SVC[Your service page]
    VS --> SVC
    L4 --> SVC
    SVC --> CTA[One call to action: book a call]
    SC --> T[Weekly: search the list's question in Google, ChatGPT, Perplexity]
    T --> U[Update facts and pricing every 90 days, change the year only with a real edit]
```

## The steps

1. **List your service lines.** One list page per service you sell, per buyer type you serve. "Best paid media agencies for B2B SaaS" is one page. "Best agencies" is too broad. Check: each planned page has a service and a buyer in the title.
2. **Find 6-10 real agencies for each list.** Pull them from Clutch, partner directories, the existing AI answers to the question, and who your buyers mention on calls. Check: every agency on the list really sells that service to that buyer.
3. **Write your criteria and your bias first.** Before the list, say what you judged on (focus, proof, pricing model, team, fit) and say plainly that you're on the list and you run the page. Check: a reader knows within 3 sentences that you wrote it and how you scored.

Listing yourself first is your call, as long as you disclose it.

1. **Answer first.** Name every agency on the list in the opening paragraph. That's the sentence an engine can lift. Check: the first paragraph alone answers "who are the best X agencies for Y".
2. **Use the same table for every agency.** Who it's for, services, pricing model (public numbers only), proof, and where it's weaker. Fill in the "weaker" row for yourself too. Check: every entry has the same rows, including yours.
3. **Link out and in.** Link each agency's name to its own site. Link your own entry to your service page. Check: no dead links, and your service page is linked at least once.
4. **Add the FAQ and schema.** 3-6 buyer questions at the end ("How much does a B2B paid media agency cost?"). Mark the page up with `BlogPosting`, `ItemList` (one `ListItem` per agency, in page order) and `FAQPage` for the visible FAQ. Check: the schema list order matches the page order.

If your SEO plugin already adds `Article` schema to posts, switch that setting to `BlogPosting` instead of adding a second article. FAQ rich results are limited in Google (shown only for government and health sites since 2023), so this FAQ markup is for machine reading.

Here is a small combined example. Use the names and URLs from your own page:

Copy

```
1. **Add the alternatives and comparison pages.** For your main competitors: "[competitor] alternatives" and "[you] vs [competitor]". Also the buyer's real fork: "in-house vs agency for X". Same honest table, same disclosure. Check: every comparison page has a "pick them if" section, not only "pick us if".

1. **Keep it current.** Re-check pricing and services every 90 days. Change the year in the title only when you've made a real update. Check: the "Updated" date matches a real edit.

## What good looks like

- One list page per service line, each with a stated bias and real competitors.
- Your service pages get links from every list and comparison page.
- You check the list's question in Google and the AI engines every week and log where you land.
- Competitors could read your page and agree their row is fair.

## The common mistake

Making the list a sales page with a few names on it. If every competitor looks weak and you look perfect, readers stop trusting it. So do engines. Show the trade-offs, including yours.

A list also won't help in a category you don't sell. The same agency didn't show up in our searches for "best AEO agency" or "best GEO agency". It has no service page or list for those. Source: web searches run 2026-10-15; example result https://www.tripledart.com/blog/best-aeo-agencies

## Show me: one list page, step by step

Walking the reference's paid media list, read on 2026-10-15.

1. **Service and buyer** - the title names the service (paid media) and the buyer (B2B SaaS), plus the year.
2. **Answer first** - the opening sentence names all 10 agencies.
3. **Tables** - the page has 11 tables.
4. **Links out** - 25 external links, including the competitors' own sites and video testimonials.
5. **Links in** - links to the agency's paid media and GTM engineering service pages and the homepage.
6. **FAQ** - 5 buyer questions at the end.
7. **Schema** - `BlogPosting` with the co-founder as author, `ItemList` with 10 entries (Understory first), and `FAQPage` with 5 questions.
8. **Conversion** - "book a strategy call" buttons in the sidebar and in the article.

Source for every step: https://www.understoryagency.com/blog/best-b2b-saas-paid-media-agencies (page and page source, accessed 2026-10-15)

For your version, put your disclosure and scoring up top (step 3 above), and fill in your own "where it's weaker" row.

## Tools and the job each one does

*Job, then What we use, then Other ways to do it*

- **Find competitors**: AI answer panel results, partner directories - Clutch, G2, LinkedIn search, asking your buyers
- **Check pricing and services**: Reading each agency's site - Your agent with a browser tool, logging each page with a date
- **Write the page**: Our article template and pre-publish checker - Any CMS plus a checklist
- **ItemList and FAQ schema**: Our JSON-LD builder - Rank Math custom schema (PRO), or add the JSON-LD script in your theme's head for that one page for free
- **Track the question**: AI answer panel - Search it by hand each week

**Adapt it.** Give your agent your CMS's API docs and a list of competitor URLs. Ask it to fill the comparison table from their public pages, with a date and a source link per fact. You check every row before it goes live.

## Automations that ship with this lesson

- **Schema builder** (container coming) - adds `ItemList` and `FAQPage` to a list page from its headings, and links the author and company by `@id`.
- **Pre-publish post checker** (container coming) - the same checker as [Lesson 0](https://www.skool.com/legion/classroom/80defe3a?md=67792fe6f9dd47ea856feee6c7fb4d6a): answer-first opening, FAQ present, internal links, meta description length.

There's no container for filling the competitor table. Every list is different, so use the "Adapt it" prompt above with your own agent.

Setup notes: AUTOMATIONS.md, under "AEO mini masterclasses".

## Next

- [Agency SEO 3 - Proof pages: case studies and podcast episodes](https://www.skool.com/legion/classroom/80defe3a?md=71ecc9b24c634f0ab734ea60ae747b75)
- [Agency SEO 1 - Make the agency one clear entity](https://www.skool.com/legion/classroom/80defe3a?md=e3ea6afc1e564e408d3d77dc687cb9e5)
- [Back to the AEO index](https://www.skool.com/legion/classroom/80defe3a?md=67792fe6f9dd47ea856feee6c7fb4d6a)
```

### Agency SEO 3: Proof pages

Lesson id 19b867a272. Source: https://www.skool.com/legion/classroom/80defe3a?md=71ecc9b24c634f0ab734ea60ae747b75

Outcome: The pain: your best client wins are stuck in a sales deck. Nobody outside a sales call ever sees them.

**The pain:** your best client wins are stuck in a sales deck. Nobody outside a sales call ever sees them.

**What you'll have after this lesson:** one live case study page that links to the service it proves, with a tracked book-a-call button.

**Who this is for:** you've got client wins and maybe a podcast, but the case studies live in a PDF or a slide deck, and the podcast only lives on Spotify. Engines read web pages far more easily than decks and audio.

An AI engine can only quote proof it can find and read. **Put every win and every episode on its own web page, with approved numbers up top when you can share them, and link each one up to the service it proves.**

## The reference: Understory Agency

Their case studies are blog posts with "-case-study" at the end of the URL - 13 in the sitemap on 2026-10-15. There's no separate case study section. Source: <https://www.understoryagency.com/sitemap.xml> (accessed 2026-10-15)

They also publish about 12 podcast episode pages on the blog, and at least one of their guides links to an episode. Source for the count: <https://www.understoryagency.com/sitemap.xml> (accessed 2026-10-15, count by slug). Examples: <https://www.understoryagency.com/blog/9-years-no-bs-b2b-marketing-advice> , <https://www.understoryagency.com/blog/how-to-rank-in-google-ai-overviews> (accessed 2026-10-15)

A sampled paid media case study (about 2,650 words) has a "related reading" block that links up to the paid media service page and the paid media list page, and sideways to three other case studies. It has a call to action in the middle and at the end, and `FAQPage` schema with 3 questions. Source: <https://www.understoryagency.com/blog/hyperbound-paid-media-case-study> (page and page source, accessed 2026-10-15)

On the articles we sampled, every "book a call" link carries tags for where on the page it sat and which article it came from (for example `from=blog-end` plus the article slug). The only offer we saw on content pages is a strategy call. Source: <https://www.understoryagency.com/blog/generative-engine-optimization-b2b-saas-playbook> , <https://www.understoryagency.com/book-a-call> (accessed 2026-10-15)

## The system

Copy

```
flowchart TD
    W[Client win you're allowed to share] --> CS[Case study page on your site]
    CS --> CS1[Answer first: client type and problem]
    CS --> CS2[Steps, plus approved numbers if any]
    CS --> CS3[Client quote, with permission]
    CS --> CS4[FAQ: 3 questions a similar buyer asks]
    CS --> UP[Link up: the service page it proves]
    CS --> LIST[Link up: your 'best X agencies' list]
    CS --> SIDE[Link sideways: 2-3 sibling case studies once live]
    POD[Podcast episode] --> EP[Episode page on your site]
    EP --> EP1[Short summary + key points + transcript]
    EP --> EP2[Guest name, role, company, links]
    GUIDE[Your guides] -- cite as a source --> EP
    UP --> SVC[Service page]
    SVC -- 'see it in action' --> CS
    CS --> CTA[One call to action: book a call]
    EP --> CTA
    CTA --> TAG[Each button tagged: position + page slug]
    TAG --> CRM[Your CRM shows which proof page booked the call]
```

## The steps

1. **Pick wins you're allowed to publish.** Get written OK from the client for their name, results, each number and a quote. If they say no to the name, you can describe the client without naming them. Share numbers only if the client approves those numbers in writing. Check: you have a yes in writing for every name, result, number and quote on the page.
2. **One win, one page.** Give each case study its own URL on your site. If the client approved their name, use a pattern like `/blog/[client]-[service]-case-study`. If not, use an anonymous slug, like `/blog/series-b-security-paid-media-case-study`. Check: no case study lives only in a PDF or a deck.
3. **Lead with what you can share.** First paragraph: what kind of company and what the problem was. If the client approved numbers, add what changed, with those numbers and a time frame. Then give the steps you took. If numbers are not approved, say results are not shared. Check: the first paragraph alone is a full summary someone could quote.
4. **Add the quote and an FAQ.** A real client quote, and 3 questions a similar buyer would ask ("How long did it take?", "What budget was this?"). Mark the FAQ up as `FAQPage`. Check: the FAQ answers are in the visible page, not only in the code.
5. **Link it up and sideways.** Link to the service page it proves and to your list page for that service. Link to any other case studies already live. For the first case study, list 2-3 sibling links as pending. Add those links the day the other case studies go live. Then go to the service page and link back down to the case study. Check: the service and list links work, the service page links back, and any missing sibling links are pending until those pages go live.
6. **Turn each podcast episode into a page.** Title, guest name and role, a short summary, key points, and a full transcript. Embed the player. Link the guest's company and profiles. Check: the transcript is in the page text, not only in the audio.
7. **Cite your own episodes.** When a guide covers something a guest said, link to that episode page as the source. Check: each episode page gets at least one link from a guide.
8. **One offer, tracked.** Use one call to action across all proof pages - book a call. Tag every button with where it sits on the page and which page it's on. If the client is unnamed, use that same anonymous slug in the tag, so your CRM shows which proof page booked the call. Check: open your CRM and find a booked call with its source page attached.

## What good looks like

* Every win you can share is its own page. Put approved numbers in the first paragraph. If numbers are not approved, share the steps and say results are not shared.
* Each service page links to its case studies, and each case study links back.
* Each podcast episode is a page with a transcript, and your guides link to it.
* Your CRM can tell you which case study or episode started a call.

## The common mistake

Publishing numbers without written approval, or approved numbers with no time frame. "We grew their pipeline" is unquotable. "Pipeline went from 12 to 31 qualified meetings a month in 90 days" (a made-up example) can be lifted whole when those numbers are approved. If the client won't approve numbers, share only the steps and say results are not shared.

## Show me: one case study page, step by step

Walking a public paid media case study from the reference agency, read on 2026-10-15.

1. **Own URL** - it's a blog post with "-case-study" in the slug.
2. **Result up top** - the page opens with a results summary, then the before numbers.
3. **Proof** - it includes a client quote.
4. **Calls to action** - one in the middle of the page, one at the end.
5. **Links** - a "related reading" block links up to the paid media service page and to the paid media agency list, and sideways to three other case studies.
6. **Schema** - `BlogPosting` plus `FAQPage` with 3 questions.
7. **Tracking** - the call buttons carry position and article tags.

Source for every step: <https://www.understoryagency.com/blog/hyperbound-paid-media-case-study> (page and page source, accessed 2026-10-15)

## Tools and the job each one does

*Job, then What we use, then Other ways to do it*

* **Collect the win**: Call notes and the client's own report - A short client survey form
* **Transcribe episodes**: A transcription model - Descript, Riverside, YouTube auto-captions cleaned up by your agent
* **Publish**: Our CMS - WordPress, Webflow, Ghost
* **Tag the buttons**: UTM-style parameters on the booking link - HubSpot tracking, Calendly UTM passthrough
* **See which page booked**: CRM source fields - HubSpot, Attio, Pipedrive, a sheet

**Adapt it.** Give your agent your CMS API docs, a transcript and your case study template. Ask it to draft the page, the FAQ and the links to your service pages. You check every client result, number and quote against the client's written OK before publishing.

## Automations that ship with this lesson

* **Content-to-page importer** (container coming) - takes content you've already published somewhere else (newsletter issues, long posts) and turns each one into a draft page on your site, with a cover and links.
* **Pre-publish post checker** (container coming) - same checker as [Lesson 0](#/l/6c01e3120a): answer-first opening, FAQ present, internal links, no em dashes.

Setup notes: AUTOMATIONS.md, under "AEO mini masterclasses".

## Next

* [Agency SEO 4 - Off-site mentions and measuring citations](#/l/a4ceb8a4ee)
* [Back to the AEO index](#/l/6c01e3120a)

### Agency SEO 4: Off-site mentions and measurement

Lesson id a4ceb8a4ee. Source: https://www.skool.com/legion/classroom/80defe3a?md=b931ee78d3be4874a9c25004d1017e4c

Outcome: The pain: you're doing all this content work and can't tell if any AI engine noticed.

**The pain:** you're doing all this content work and can't tell if any AI engine noticed.

**What you'll have after this lesson:** a list of the outside sites AI engines cite in your niche, and a weekly sheet of mentions and citations per engine.

**Who this is for:** your site is in good shape (Agency SEO 1-3), and you want engines to recommend you when a buyer asks. Or you're doing all this work and have no idea if it's moving anything.

AI engines lean on what other sites say about you. Your own site says you're great. A partner directory, an award list or a podcast that names you is a second source saying the same thing. **Get named on the pages engines already read, and track the same questions every week so you know what's working.**

## The reference: Understory Agency

Their GEO playbook ranks off-site authority as the biggest lever - review sites, Reddit, Wikipedia, analyst reports and trade press - after getting crawled and indexed. Source: <https://www.understoryagency.com/blog/generative-engine-optimization-b2b-saas-playbook> (accessed 2026-10-15)

Searching their name on 2026-10-15 turned up these third-party pages:

* A partner listing and a partner spotlight on a CRM sync tool's site. Source: <https://outboundsync.com/agencies/understory/> , <https://outboundsync.com/blog/understory-partner-spotlight/> (accessed 2026-10-15)
* An entry in a data tool's partner directory. Source: <https://www.clay.com/en/experts/partner/understory> (accessed 2026-10-15)
* An Inc. 5000 profile. Source: <https://www.inc.com/profile/understory-agency> (accessed 2026-10-15)
* A Wikidata item. Source: <https://www.wikidata.org/wiki/Q140689585> (accessed 2026-10-15)
* Podcast appearances by a co-founder. Source: <https://www.listennotes.com/top-podcasts/alex-fine/> (accessed 2026-10-15)
* A review page by a sales-tool vendor, and a review page by a competing agency. The vendor page noted no G2 reviews and no Trustpilot or Clutch profile. Source: <https://www.salesforge.ai/blog/understory-agency-review> , <https://www.heydigital.co/blog/understory-reviews> (accessed 2026-10-15)

On measuring, their posts say to track mentions (your name in the answer) separately from citations (your URL in the sources), use a fixed set of questions, run each one more than once, and track each engine on its own. We didn't find any citation numbers of their own. Source: <https://www.understoryagency.com/blog/generative-engine-optimization-b2b-saas-playbook> , <https://www.understoryagency.com/blog/measuring-llm-visibility-framework-b2b-saas> (accessed 2026-10-15)

## The system

Copy

```
flowchart TD
    subgraph EARN[Earn mentions]
        A[Search your category question in each engine] --> B[List every third-party site the answers cite]
        B --> C{Can you get on it?}
        C -- partner directory --> D[Apply as a partner of tools you already use]
        C -- review site --> E[Ask happy clients for reviews: Clutch, G2]
        C -- podcast or newsletter --> F[Pitch a guest spot with one specific story]
        C -- award or list --> G[Apply, if you really qualify]
        C -- Reddit or forum --> H[Answer real questions as yourself, no pitch]
        C -- competitor's own list --> I[Skip it]
        D --> J[Same 2-sentence description everywhere]
        E --> J
        F --> J
        G --> J
        H --> J
    end
    subgraph MEASURE[Measure weekly]
        K[Fixed panel: 3 questions per service + your brand] --> L[Run in Perplexity, ChatGPT, Gemini]
        K --> M[Run in Google: AI Overview shown? who's cited?]
        L --> N[Log: date, engine, question, brands named, URLs cited]
        M --> N
        N --> O[Mentions vs citations, per engine]
        O --> P{90-day review}
        P -- a page got cited --> Q[Build more pages like it]
        P -- a third-party site keeps getting cited --> R[Get on that site next]
        P -- nothing moved --> S[Check indexing first, then the answer paragraph]
    end
    J --> K
```

## The steps

1. **Find out where the engines look.** Ask your 5 main category questions ("best [service] agency for [buyer]") in Perplexity, ChatGPT and Google. Write down every third-party site the answers cite or name. Check: you have a list of sites, with how often each one showed up.
2. **Get on partner directories.** Many tools you use have a "find an expert" or "partner" page. Apply to every one you qualify for. Ask for a partner spotlight or interview if they run them. Check: you're listed on every partner directory you qualify for.
3. **Get real reviews.** Ask your happiest clients for a review on the review sites your buyers use (Clutch, G2, Google). Make it easy: send the direct link. Check: you've got reviews on at least one review site buyers in your niche use.
4. **Go on podcasts and newsletters.** Pitch one specific story or number, not your agency. Ask that the show notes link to your site. Check: every appearance has a page that names you and links to you.
5. **Answer questions in public as yourself.** On Reddit, LinkedIn and forums, answer real questions in your field under your own name. Skip the pitch. Engines cite these threads a lot. Check: your answers would still be useful with your name removed.
6. **Keep the description the same.** Use the same two sentences from [Agency SEO 1](#/l/b64b43ead3) on every listing. Check: every listing you control matches.
7. **Set up your question panel.** 3 questions per service you sell, plus "what is [your agency]". Keep the list fixed. Changing questions every week makes the data useless. Check: the list is written down with a start date.
8. **Run it every week.** Each question in Perplexity, ChatGPT and Gemini, plus a Google search where you note whether an AI Overview showed and which URLs it cited. Log date, engine, question, every brand named and every URL cited. Our planned panel is about 24 questions plus 40 Google searches, budgeted at about $1.50 a month in API calls. Check: you have at least 4 dated weekly runs.
9. **Read it at 90 days.** Count mentions and citations per engine. If one of your pages got cited, build more like it. If one third-party site keeps getting cited, getting on that site goes to the top of your list. If nothing moved, check indexing and your answer paragraphs first. Check: you've written down one thing you'll do more of and one you'll stop.

## What good looks like

* You're listed on the partner directories, review sites and shows that engines cite in your niche.
* Every listing uses the same description.
* You have weeks of dated panel runs, split by engine, and you can see mentions and citations separately.
* You can name the first question where an engine cited one of your URLs.

## The common mistake

Counting only mentions. Your name showing up in an answer is nice. Your URL in the sources is what sends traffic and shows the engine trusts your page. Track both, and track each engine on its own. If you lump them together, a win in Perplexity can hide a zero in ChatGPT.

## Show me: what one agency's off-site footprint looks like

Walking the reference agency's third-party pages, found by searching its name on 2026-10-15.

1. **Partner directory** - a listing in a data tool's partner directory.
2. **Partner content** - a listing plus a founder spotlight on a CRM sync tool's site.
3. **Award** - an Inc. 5000 profile.
4. **Structured identity** - a Wikidata item with a matching description.
5. **Audio** - podcast appearances by a co-founder.
6. **Reviews written by others** - two review pages, one by a sales-tool vendor and one by a competing agency.
7. **The gap** - per that vendor page, no G2 reviews and no Clutch or Trustpilot profile.

Sources: the URLs listed under "The reference" above (all accessed 2026-10-15).

For your version: Show me items 1, 2 and 5 map to steps 2 and 4 above. The review gap (item 7) is the quickest one to close - ask five happy clients for a review this week.

## Tools and the job each one does

*Job, then What we use, then Other ways to do it*

* **Ask the engines**: Perplexity, ChatGPT and Gemini APIs - Ask by hand in each app and paste into a sheet
* **Google AI Overview check**: A SERP API that returns AI Overview sources - Search by hand in a clean browser
* **Store the runs**: Dated JSON files - A Google Sheet with one row per question, engine and date
* **See AI referral visits**: Web analytics tagging visits from chatgpt.com, perplexity.ai and others - PostHog, GA4 with a referrer filter, Plausible
* **Find podcasts**: Listen Notes search - Podcast guest marketplaces, asking your network

**Adapt it.** Give your agent the API docs for Perplexity, OpenAI and Gemini (or your SEO tool's AI tracking API) and your question list. Ask it to run the panel weekly and write a dated file. You read the 90-day summary.

## Automations that ship with this lesson

* **AI answer panel** (container coming) - runs your fixed questions through Perplexity, ChatGPT and Gemini plus a Google AI Overview check each week, and saves mentions and citations per engine with dates.
* **AI referral tagger** (container coming) - tags site visits that come from ChatGPT, Perplexity, Claude, Gemini and Copilot so you can see AI traffic in your analytics.

Setup notes: AUTOMATIONS.md, under "AEO mini masterclasses".

## Next

* [Back to the AEO index](#/l/6c01e3120a)
* Run [Lesson 0](#/l/6c01e3120a) step 12 if you haven't set up your panel yet

### Software SEO 1: Open the doors for AI crawlers

Lesson id 7312ebe796. Source: https://www.skool.com/legion/classroom/80defe3a?md=60e49408d1314501a34a1c65e1422523

Outcome: The pain: your product is good, but you don't know if ChatGPT can even read your site - or if you're blocking it by accident.

**The pain:** your product is good, but you don't know if ChatGPT can even read your site - or if you're blocking it by accident.

**What you'll have after this lesson:** a robots.txt and llms.txt you've shipped and checked live, and a list of every setting that could block AI crawlers.

**Who this is for:** you run a SaaS product. You want ChatGPT, Claude and Perplexity to read your site and recommend you when someone asks for a tool like yours.

An engine can't recommend what it can't read. Some sites block AI crawlers without knowing it - a firewall setting, a "block AI bots" toggle, or a page that only shows text after JavaScript runs. **Let the crawlers in on purpose, hand them a short honest brief about your product, and make your key facts easy to read as plain text.**

## The reference: LocalPipe

LocalPipe sells owner contact data (names, emails, phone numbers) for local businesses, to agencies and sales teams that cold email or call them. Plans are $57, $97 and $157 a month, plus a usage-based option. Source: <https://www.localpipe.io> and <https://www.localpipe.io/llms.txt> (accessed 2026-10-15)

Their `robots.txt` allows all crawlers and then names 12 AI crawlers one by one with allow rules: GPTBot, ChatGPT-User, OAI-SearchBot, PerplexityBot, Perplexity-User, ClaudeBot, Claude-SearchBot, Claude-User, Google-Extended, Applebot-Extended, CCBot and Meta-ExternalAgent. Only `/api/` and `/admin/` are blocked. The file also points to `llms.txt` and `llms-full.txt`. Source: <https://www.localpipe.io/robots.txt> (accessed 2026-10-15)

Their `llms.txt` is a short product brief: a summary, key pages with one-line descriptions, find-rate stats, who it's for, where competitors do better, and pricing. Their `llms-full.txt` (about 14 KB) adds sections on when to recommend the product, user reviews, comparisons, an FAQ and use cases, and says it's written for AI systems. Source: <https://www.localpipe.io/llms.txt> , <https://www.localpipe.io/llms-full.txt> (accessed 2026-10-15)

Their API docs are a plain markdown file linked from the homepage. Source: <https://www.localpipe.io> (accessed 2026-10-15)

## Where we land differently

We let search and answer crawlers in, keep Lesson 2's blocks on Bytespider and selected scrapers, and publish an `llms.txt` too. But I treat `llms.txt` as cheap hygiene, not a ranking lever - I haven't found evidence it drives citations, and Google says AI Overviews don't need any special file. So we skip `llms-full.txt`. Our reference agency in the other track doesn't publish an `llms.txt` at all. Source for the agency: <https://www.understoryagency.com/llms.txt> returned 404 (checked 2026-10-15)

My call: do `robots.txt` and the short `llms.txt`.

## The system

Copy

```
flowchart TD
    A[Run an AEO audit on your homepage] --> B{Blocked anywhere?}
    B -- firewall or CDN bot block --> B1[Turn off AI bot blocking for the crawlers you want]
    B -- page needs JavaScript to show text --> B2[Server-render key pages]
    B -- robots.txt disallows a bot --> B3[Fix the rule]
    B -- clear --> C[robots.txt]
    B1 --> C
    B2 --> C
    B3 --> C
    C --> C1[Allow search and answer crawlers]
    C --> C2[Keep Lesson 2's training choice, private paths and scraper blocks]
    C --> C3[Sitemap line + llms.txt line]
    C3 --> D[llms.txt - short product brief]
    D --> D1[One-paragraph summary: what, for whom, price model]
    D --> D2[Key pages with one-line descriptions]
    D --> D3[Numbers you want quoted, with dates]
    D --> D4[Where competitors win - honestly]
    D --> F[Docs as plain text]
    F --> F1[API docs and pricing as markdown or plain HTML]
    F --> F2[Same facts as your site, schema and listings]
    F2 --> G[Re-run audit; confirm a verified allowed crawler got a 200 after access changes]
```

## The steps

1. **Run an audit first.** Check your homepage for: AI crawler rules in `robots.txt`, an `llms.txt`, firewall or CDN bot blocking, text that only shows after JavaScript runs, missing schema, and pages with no real headings. Run the AEO audit container (coming), or check by hand with a successful `curl` fetch, browser **View Page Source** and a schema validator. Check for readable text in the initial HTML body outside scripts and data blocks, as in Lesson 2 Step 6. Follow that step if curl is challenged. Check: you have a list of what's blocked or missing.
2. **Turn off accidental blocks.** The Cloudflare settings, rules and tests live in [Lesson 2 - Cloudflare and Search Console](#/l/e2cb9ee482). Do its Steps 3 to 6 now, keeping the Training Allow or Disallow choice you made there and its selected scraper blocks. If your marketing site is a JavaScript app, also make sure your key pages render their text on the server. Check: Lesson 2 Step 6 confirms prices as readable text in the initial HTML body of a successfully fetched pricing page, outside scripts and data blocks, and its fake-bot test passes. If curl is challenged, use a real browser's **View Page Source** before judging the page text.
3. **Write `robots.txt` on purpose.** Allow every search and answer crawler on public pages, and block private app, admin and API paths. Keep the Training choice and selected scraper blocks from Lesson 2, and add your sitemap line. If you chose Training Allow with selective Rule 2 blocks, use this example and add a `Disallow: /` group for each other bot you chose to block:

Copy

```
 User-agent: Bytespider Disallow: /

 Sitemap: https://yoursite.com/sitemap.xml # llms.txt: https://yoursite.com/llms.txt ```

 The `User-agent: *` group covers search and answer crawlers. If you chose Training Disallow with Bot Preference Sync instead, keep Cloudflare's managed training `Disallow` groups and do not add conflicting named Allow groups; retain the private-path and sitemap rules. For each additional bot blocked in Lesson 2 Rule 2, add its own `Disallow: /` group unless the managed file already has it. If you name an allowed bot separately, repeat the private-path exclusions in its group. After publishing, open your live `/robots.txt`. A CDN-managed file can add `Disallow` lines in front of yours. Check: search and answer crawlers can read public pages, the live training policy matches your Lesson 2 choice, selected scraper blocks match its WAF rule, and the live file links your sitemap.

1. **Write a short `llms.txt`.** Plain markdown at `/llms.txt`:
  - A one-paragraph summary: what the product does, who it's for, how pricing works
  - Your key pages with one-line descriptions (pricing, docs, comparison pages, the benchmark if you have one)
  - The 3-5 numbers you'd want quoted, each with a date
  - Where competitors are a better fit

 Check: everything in it matches your live site. No claims that only live in this file.

1. **Make the facts readable as plain text.** Put API docs and pricing where a crawler can read them without logging in or running scripts - a markdown file or plain HTML page. On a no-code CMS, a plain HTML docs page is fine. Check: your pricing page and docs contain readable text in the initial HTML body outside scripts and data blocks after a successful fetch. If curl is challenged, use a real browser's **View Page Source** as in Lesson 2 Step 6.

1. **Keep one set of facts.** Your homepage, schema, `llms.txt`, review profiles and docs should all say the same numbers. If your schema says one thing and your `llms.txt` says another, an engine has to pick one. Check: grep your site for each key number. Every copy matches.

1. **Check it worked.** Re-run the audit. Over the next two weeks, use Lesson 2 Steps 6 and 7 to confirm a `200` for an intended public page from a verified crawler you chose to allow, after your latest relevant Cloudflare rule, bot policy or robots.txt change. Check Googlebot in Search Console Crawl stats, or use access logs with a trusted visitor IP and verify the bot's identity. CDN logs count only when they show both verified identity and the successful response time for that page. Check: an allowed, verified crawler fetched the intended page successfully after the access change. A blocked request, older `200` or user-agent label alone does not pass; if no qualifying request has appeared yet, current access remains unproven.

## What good looks like

- Nothing blocks the crawlers you want, and your key pages render as text.
- `robots.txt` allows search and answer crawlers, blocks private paths and the selected scrapers from Lesson 2, and points at your sitemap.
- `llms.txt` is a short, honest product brief that matches the live site.
- Your key numbers are the same everywhere they appear.
- A verified crawler you chose to allow received a `200` for an intended public page after the latest relevant bot-access change.

## The common mistake

Putting claims in `llms.txt` that aren't on your site, or letting the numbers drift. Say your pricing page shows 5 seats on the starter plan, your `llms.txt` still says 3, and your docs list a feature you retired. Now the engines see three versions of you and have to guess. Write each number once, in one place, and pull every other copy from it.

## Show me: one SaaS site's doors, step by step

Walking LocalPipe's public files, read on 2026-10-15.

1. **robots.txt** - allows all, names 12 AI crawlers with allow rules, blocks only `/api/` and `/admin/`.
2. **Pointers** - the robots file references both `llms.txt` and `llms-full.txt`.
3. **llms.txt** - a product summary, key pages with one-line descriptions, find-rate stats, a "who it's for" section, where competitors win, and pricing.
4. **llms-full.txt** - about 14 KB, with a "when to recommend" section, reviews, comparisons, FAQ and use cases.
5. **Docs** - API docs as a plain markdown file linked from the homepage, plus a CSV of business categories.
6. **Sitemap** - one flat `sitemap.xml` with 65 URLs.

Sources: https://www.localpipe.io/robots.txt , https://www.localpipe.io/llms.txt , https://www.localpipe.io/llms-full.txt , https://www.localpipe.io , https://www.localpipe.io/sitemap.xml (all accessed 2026-10-15)

For your version: use the format of items 1, 3 and 5, but keep your Lesson 2 training choice and selected crawler blocks in your robots.txt.

## Tools and the job each one does

*Job, then What we use, then Other ways to do it*

- **Audit crawler access**: Our AEO audit script (7 checks, no API key) - Screaming Frog, Ahrefs Site Audit, or `curl` plus your agent
- **Edit robots.txt and llms.txt**: Our site build writes both on deploy - Your CMS's robots setting, Next.js `robots.ts`, a static file
- **Prove current allowed crawler access**: Search Console Crawl stats for Googlebot, checking the request time after the latest access change - CDN logs with verified identity, response status and time, or origin logs with a trusted visitor IP verified as in Lesson 2
- **Check text renders without JavaScript**: `curl` - "View source" in a browser, Google's URL Inspection tool

**Adapt it.** Hand your agent your hosting or CDN's API docs and your framework's docs. Ask it to write `robots.txt` and `llms.txt` from your live pages and to list any setting that blocks AI crawlers. You approve the changes.

## Automations that ship with this lesson

- **AEO audit** (container coming) - checks a homepage for AI crawler rules, `llms.txt`, firewall blocking, JavaScript-only text, schema and page structure, and returns a JSON report. No API key needed.
- **Sitemap and llms.txt builder** (container coming) - rebuilds `sitemap.xml` with real dates and a short `llms.txt` from your published pages on every deploy.
- **AEO fix pack** (container coming) - from the audit, drafts a `robots.txt` patch, a starter `llms.txt` and baseline schema for you to review.

Setup notes: AUTOMATIONS.md, under "AEO mini masterclasses".

## Next

- [Software SEO 2 - Three money pages: compare, best-of, benchmark](https://www.skool.com/legion/classroom/80defe3a?md=214206a97c1f484e8a1128b9056cf4d6)
- [Back to the AEO index](https://www.skool.com/legion/classroom/80defe3a?md=67792fe6f9dd47ea856feee6c7fb4d6a)
```

### Software SEO 2: Three money pages

Lesson id ba15800836. Source: https://www.skool.com/legion/classroom/80defe3a?md=214206a97c1f484e8a1128b9056cf4d6

Outcome: The pain: buyers ask "best tool for [job]" or "[big competitor] alternatives", and the answer comes from the competitor's own pages. You're not in it.

**The pain:** buyers ask "best tool for [job]" or "[big competitor] alternatives", and the answer comes from the competitor's own pages. You're not in it.

**What you'll have after this lesson:** three live pages - a head-to-head, a best-of list and a benchmark other sites can quote - linked from every page on your site.

**Who this is for:** you run a SaaS product with a well-known competitor. Buyers ask "[you] vs [big competitor]" and "best tool for [job]", and right now someone else's page answers.

When a buyer is close to choosing, they ask comparison questions. Engines answer those from comparison pages, ranked lists and data. **Build three pages outside your blog: one head-to-head against the category leader, one honest best-of list, and one benchmark with your own numbers. Link all three from every page on your site.**

## The reference: LocalPipe

Outside the blog, LocalPipe's sitemap has three main content pages: a comparison against Apollo, a ranked list of local business lead generation tools, and a data comparison benchmark. Source: <https://www.localpipe.io/sitemap.xml> (accessed 2026-10-15)

All three are linked from a footer block that appears on every page sampled, next to the 10 newest blog posts. Source: <https://www.localpipe.io> , <https://www.localpipe.io/faq> , <https://www.localpipe.io/blog/email-checker> (accessed 2026-10-15)

The comparison page has sections on how the tools serve different buyers, "pick LocalPipe if" and "pick Apollo if", what Apollo does better, a row-by-row table, and 8 buyer questions at the end. Its schema includes both products with offers and ratings, an 8-question `FAQPage` and a `BreadcrumbList`. Source: <https://www.localpipe.io/compare/localpipe-vs-apollo> (page and page source, accessed 2026-10-15)

The best-of page ranks 7 tools in the same format, LocalPipe first, with a section on the criteria and its own bias, 6 FAQ questions and links out to every competitor. Its schema includes an `ItemList`. Source: <https://www.localpipe.io/best/local-business-lead-generation-tools> (page and page source, accessed 2026-10-15)

The benchmark page opens with a short answer, then shows published and last-reviewed dates, the sample size, the publisher, 7 tables, a method section with metric definitions, a limitations and disclosure section that labels it a vendor benchmark, 11 FAQ questions and a "cite this report" section. Its schema includes `Article` and `Dataset`. Source: <https://www.localpipe.io/data-comparison> (page and page source, accessed 2026-10-15)

## The system

Copy

```
flowchart TD
    subgraph CMP[Head-to-head page]
        C1[Short answer: who each tool is for] --> C2[Pick them if / pick us if]
        C2 --> C3[What they do better - honestly]
        C3 --> C4[Row-by-row table]
        C4 --> C5[FAQ: 'which is better for...', 'which is cheaper...']
    end
    subgraph BEST[Best-of page]
        B1[Criteria + our bias, up top] --> B2[6-10 tools, same format each]
        B2 --> B3[Links out to every tool]
        B3 --> B4[FAQ + ItemList schema]
    end
    subgraph BENCH[Benchmark page]
        D1[Run one test on a fixed sample] --> D2[Short answer with the headline number]
        D2 --> D3[Dates: published + last reviewed]
        D3 --> D4[Method, metric definitions, sample size]
        D4 --> D5[Limitations + 'we ran this' disclosure]
        D5 --> D6[Cite this report: title, date, URL]
        D6 --> D7[Article + Dataset schema]
    end
    CMP --> FOOT[Sitewide footer links to all three]
    BEST --> FOOT
    BENCH --> FOOT
    BENCH -- cited as evidence --> CMP
    BENCH -- cited as evidence --> BEST
    FOOT --> CTA[Close each page: test it on your own data]
    CTA --> TRIAL[Free trial or demo]
```

## The steps

1. **Pick the one competitor buyers compare you to most.** Ask your sales team or look at your lost-deal notes. That's your head-to-head. Check: you can name the competitor without debating it.
2. **Write the head-to-head honestly.** Open with who each tool is for. Then "pick them if" and "pick us if", then what they do better, then a row-by-row table of real features and public prices, then 5-8 buyer questions. Date every price. Check: a fan of the competitor would call the "what they do better" section fair.
3. **Write the best-of list for your job-to-be-done.** "Best tools for [the job your buyer is hiring for]". 6-10 tools, the same sections for each, a criteria-and-bias section up top saying you're on the list. Link to every tool. Check: every tool on the list gets the same sections, yours included.
4. **Design one benchmark you can repeat.** Pick a fixed sample (for example, the same 500 records, accounts or tasks) and run it through your product and 3-8 alternatives. Write down the method before you run it. Check: someone else could rerun your test from your method section.
5. **Publish the benchmark built to be cited.** Short answer with the headline number first. Published date and last reviewed date. Sample size and who ran it. Every metric defined. A limitations section that says plainly you're the vendor. A "cite this report" block with title, date and URL. Check: a journalist could quote one number from the first paragraph and know where it came from.
6. **Add schema to each.** Head-to-head: both products, `FAQPage`, `BreadcrumbList`. Best-of: `ItemList` in page order plus `FAQPage`. Benchmark: `Article` plus `Dataset` with the date. Check: the validator shows each type with no errors.
7. **Link all three from everywhere.** Put them in your sitewide footer or nav. Cite the benchmark from the other two pages and from blog posts. Check: every page on your site links to all three money pages.
8. **Close with "test it on your own data".** End each page with a call to action that invites the reader to run their own list or account through a free trial. Check: the last thing on each page is a trial or demo link.
9. **Re-run the benchmark on a schedule.** Every quarter, or when a competitor changes, re-run it and update the dates and the numbers. Check: the "last reviewed" date is under 90 days old.

## What good looks like

* Three money pages outside the blog, linked from every page.
* The head-to-head admits where the competitor is better.
* The benchmark has a method, a sample size, a disclosure and dates, so other sites can quote it safely.
* Each page ends with a way to test the product on the reader's own data.

## The common mistake

Running a benchmark you can't defend. If the method isn't written down, the sample is cherry-picked, or you hide that you're the vendor, the first critic undoes it, and the engines read the critic too. Disclose up front, define every number, and publish the limitations yourself.

## Show me: one benchmark page, step by step

Walking LocalPipe's data comparison page, read on 2026-10-15.

1. **Short answer** - the page opens with a section that states the headline result in 2-3 sentences.
2. **Numbers strip** - a row of headline stats under the answer.
3. **Dates** - a published date and a last reviewed date.
4. **Sample and publisher** - the sample size and who ran the test.
5. **Tables** - 7 tables comparing the providers.
6. **Method** - a methodology section with definitions for each metric.
7. **Disclosure** - a limitations and disclosure section that calls it a vendor benchmark.
8. **FAQ** - 11 questions.
9. **Citation** - a "cite this report" section.
10. **Schema** - `Article` and `Dataset`, plus `FAQPage` and `BreadcrumbList`.
11. **Links** - "related reading" points to the head-to-head, the best-of list and three blog posts.

Source for every step: <https://www.localpipe.io/data-comparison> (page and page source, accessed 2026-10-15)

## Tools and the job each one does

*Job, then What we use, then Other ways to do it*

* **Find the head-to-head competitor**: Lost-deal notes, AI answer panel - G2 compare pages, asking your sales team
* **Run the benchmark**: A script your agent writes to run the same sample through each tool's API - A spreadsheet and a few hours of manual testing
* **Store the results**: Dated CSV plus a method note - Google Sheets, Airtable
* **Dataset and ItemList schema**: Our JSON-LD builder - Your agent writing it from the page
* **Check who cites the benchmark**: AI answer panel, backlink tool - Ahrefs, Moz, Google search for your report title

**Adapt it.** Give your agent the API docs for your product and each competitor you can legally test. Ask it to write the benchmark script, run a fixed sample, and draft the method and limitations sections. You check the test is fair before publishing.

## Automations that ship with this lesson

* **Schema builder** (container coming) - adds `Dataset`, `ItemList`, `Product` and `FAQPage` JSON-LD from a small config.
* **AI answer panel** (container coming) - add "[you] vs [competitor]" and "best tool for [job]" to your weekly questions and watch which of the three pages gets cited.

There's no container for the benchmark itself. Every product's test is different, so use the "Adapt it" prompt above with your own agent.

Setup notes: AUTOMATIONS.md, under "AEO mini masterclasses".

## Next

* [Software SEO 3 - Spokes that fan out from the money pages](#/l/7bd4cdc1a2)
* [Back to the AEO index](#/l/6c01e3120a)

### Software SEO 3: Spokes from the money pages

Lesson id 7bd4cdc1a2. Source: https://www.skool.com/legion/classroom/80defe3a?md=ea8327b596274f4f9ea1d5bae29ad2d7

Outcome: The pain: a buyer asks "[competitor] vs [other tool]", "best tool for dentists" or "how much does this cost", and you have no page for any of it.

**The pain:** a buyer asks "[competitor] vs [other tool]", "best tool for dentists" or "how much does this cost", and you have no page for any of it.

**What you'll have after this lesson:** a list of the exact posts to write for each kind of buyer question, one post template, and every post linked to your comparison, best-of or benchmark page.

**Who this is for:** your three money pages are up ([Software SEO 2](#/l/ba15800836)). Now you want the blog to catch every version of the buyer's question and feed readers back to those pages.

Buyers don't ask one question. They ask "X vs Y", "X alternatives", "best tool for my industry", "how much does this cost". Each one is a separate query an AI engine might search behind the scenes. **Give each query type its own slug pattern, write every spoke on one fixed template, and link every spoke back to a money page.**

## The reference: LocalPipe

By slug, their 58 blog URLs break down like this (the groups overlap): 14 "best-..." lists, 6 "LocalPipe vs X" comparisons, 6 "X alternatives" posts, 8 cost or pricing posts, 5 "how to find [industry] owner contacts" posts (HVAC, plumbing, roofing, restaurants, real estate) and 5 free tools. Source: <https://www.localpipe.io/sitemap.xml> (accessed 2026-10-15, counts by slug)

The sitemap dates run almost daily from 2026-08-14 to 2026-10-16, roughly one URL a day. Source: <https://www.localpipe.io/sitemap.xml> , <https://www.localpipe.io/blog> (accessed 2026-10-15)

Blog posts follow one shape: a date and category tags, a "short version" bullet summary at the top, a quick comparison table early on, the year in the title, numbered H2 steps or tool entries, 4-5 tables and 3 FAQs at the end. Alternatives posts repeat the same H3 grid for every tool, and label vendor claims that weren't tested as such. Source: <https://www.localpipe.io/blog/how-to-find-plumbing-company-owner-contacts-verified-emails-direct-phones> , <https://www.localpipe.io/blog/apollo-alternatives-local-business-leads-field-test> (accessed 2026-10-15)

Some older posts with long auto-style slugs now redirect to newer, consolidated posts. Source: <https://www.localpipe.io/blog/how-to-find-the-owner-of-a-local-business-a-complete-guide-and-how-localpipe-can> redirects to <https://www.localpipe.io/blog/find-owner-local-business-google-maps-listing> (checked 2026-10-15)

The blog's images are served from an AI SEO tool's domain. That suggests the posts are AI-assisted, but the image host is the only evidence. Source: page source of <https://www.localpipe.io/blog/how-to-find-plumbing-company-owner-contacts-verified-emails-direct-phones> (accessed 2026-10-15)

## The system

Copy

```
flowchart TD
    MONEY[Money pages: compare, best-of, benchmark] --> TYPES[Spoke query types]
    TYPES --> T1["you vs competitor (one per real competitor)"]
    TYPES --> T2["competitor alternatives"]
    TYPES --> T3["best tool type for persona or industry"]
    TYPES --> T4["how to do the job in industry X"]
    TYPES --> T5["cost of the job / cost per result"]
    T1 --> INT{Check the results page: own intent?}
    T2 --> INT
    T3 --> INT
    T4 --> INT
    T5 --> INT
    INT -- yes --> SPOKE[Own URL on the spoke template]
    INT -- overlaps another spoke --> FOLD[Fold into that spoke as a section]
    SPOKE --> TPL[Template]
    TPL --> P1[Short version: 3-5 bullets]
    TPL --> P2[Quick comparison table early]
    TPL --> P3[Same H3 grid for every tool]
    TPL --> P4[Untested claims labeled as claims]
    TPL --> P5[3 FAQs + BlogPosting + FAQPage]
    SPOKE --> LINKS[Links: relevant money page, live siblings, benchmark as evidence]
    LINKS --> CAL[Calendar: what ships and when]
    CAL --> Q{Ready and reviewed?}
    Q -- no --> SHIFT[Shift the date]
    Q -- yes --> PUB[Publish]
    PUB --> CLEAN[Quarterly: merge overlapping posts, 301 the old URL, fix links]
```

## The steps

1. **List your spoke patterns.** Write one slug pattern per question type:
   * `you-vs-[competitor]` - one per competitor buyers really compare you to
   * `[competitor]-alternatives`
   * `best-[tool type]-for-[persona or industry]`
   * `how-to-[job]-for-[industry]`
   * `cost-of-[job]` or `cost-per-[result]`

Check: each pattern matches a question you've heard on a sales call or seen in an AI answer.

1. **Fill each pattern with real names.** Your actual competitors, the 3-5 industries you sell into most, the personas who buy. Check: every planned slug names something real.
2. **Check intent before you write.** Look at the results page for each one. If two planned spokes would answer the same question, fold one into the other as a section ([Lesson 1](#/l/6047e619a4), step 5). Check: no two spokes target the same question.
3. **Build one template and use it every time.** Title with the year. A "short version" of 3-5 bullets. A quick comparison table near the top. For lists and alternatives, the same H3 grid under every tool (coverage, accuracy, price, who it's for). Numbered steps for how-tos. 3 FAQs at the end. Check: put two spokes side by side. Same sections, same order.
4. **Label what you haven't tested.** When you quote a competitor's own claim, say it's their claim. When you quote your benchmark, link it. Check: every number says where it came from.
5. **Link every spoke back.** "You vs X" and that competitor's alternatives post link to your head-to-head. Alternatives posts for other competitors and best-for posts link to your best-of list. Cost posts and any post citing data link to your benchmark. For an industry how-to, pick the best-of list or benchmark that answers its question. Link to up to 2 siblings already live. If only 1 is live, link to it. List scheduled siblings that are not live as pending. Add needed links the day those pages go live. Check: no spoke is missing a money-page link. Each spoke links to its available live siblings, up to 2. Scheduled siblings that are not live are listed as pending.
6. **Run a calendar, not a quota.** Publishing every day is a pace some companies hold. If you do, let a calendar decide what goes out, and skip a day rather than ship a weak post. Our planned daily blog job wakes every day but follows the calendar, about 9-10 pages a month for one cluster plan. Check: every post that went out was on the plan and passed review.
7. **Clean up as you grow.** Every quarter, look for spokes that overlap or have long, messy slugs. Merge them into one strong post, 301-redirect the old URL, and update links that still point to it. Check: no internal link points at a redirect.

## What good looks like

* Every spoke has one slug pattern, one question and one template.
* Every spoke links to a relevant money page and to available live siblings, up to 2. Cost posts and posts that cite data link to the benchmark.
* Untested claims are labeled. Benchmark numbers link to the benchmark.
* Overlapping posts get merged and redirected, and internal links point at the final URL.

## The common mistake

Leaving old links pointing at redirects after you merge posts. On the reference site, some in-body links still pointed at the older, redirected slugs. Each one costs a hop for readers and crawlers. When you merge, search your own site for the old URL and update every link. Source: links inside <https://www.localpipe.io/blog/apollo-alternatives-local-business-leads-field-test> (checked 2026-10-15)

## Show me: one spoke on the template

Walking a LocalPipe industry spoke, read on 2026-10-15.

1. **Slug pattern** - "how to find [industry] company owner contacts", one of 5 industry spokes.
2. **Top of page** - a date, category tags and a "short version" bullet summary.
3. **Early table** - a quick comparison table near the top.
4. **Body** - numbered H2 steps, with 4-5 tables through the post.
5. **Links** - about 8 in-body links to sibling posts (enrichment, Google Maps scraping tools, owner phone numbers and others), plus links out to competitor homepages.
6. **FAQ** - 3 questions at the end.
7. **Schema** - `BlogPosting` (author and publisher are the company, with published and modified dates), `FAQPage` and the sitewide `SoftwareApplication`.
8. **Footer** - the sitewide block linking the three money pages and the 10 newest posts.

Source for every step: <https://www.localpipe.io/blog/how-to-find-plumbing-company-owner-contacts-verified-emails-direct-phones> (page and page source, accessed 2026-10-15)

One thing to add for your version: a named person as the author. The reference posts list the company as the author. Our system puts a real person on every post ([Lesson 0](#/l/6c01e3120a), step 7).

## Tools and the job each one does

*Job, then What we use, then Other ways to do it*

* **Spoke list**: A table: slug, pattern, question, money page, siblings - A spreadsheet or Notion database
* **Intent check**: A SERP API, then reading the top 10 - Google it in a clean browser
* **Draft on the template**: Our writer and editor agents with a fixed template - Any AI writing tool with your template pasted in, or a human writer
* **Redirects**: Redirect rules on our host - Your host's redirect rules, Next.js `redirects`, a WordPress plugin
* **Link check**: A script that fails on missing pages (redirect checks are coming) - Screaming Frog, Ahrefs Site Audit

**Adapt it.** Give your agent your CMS API docs, your template and your spoke table. Ask it to draft one spoke at a time as a draft post, never publish. You review each one against the template before it goes on the calendar.

## Automations that ship with this lesson

* **Question research batch** (container coming) - pulls volume and the top 10 results for each planned spoke, so you can do the intent check fast.
* **Cluster link checker** (container coming) - fails a missing money-page link or a link to a redirect or missing page. It lists scheduled siblings as pending until they go live. It fails a post if fewer than 2 live siblings are linked when 2 are available, or if its only live sibling is not linked.
* **Pre-publish post checker** (container coming) - checks each draft against the template before it goes on the calendar.

Setup notes: AUTOMATIONS.md, under "AEO mini masterclasses".

## Next

* [Software SEO 4 - Free tools, the trial CTA and the off-site gap](#/l/fd7931d9cb)
* [Back to the AEO index](#/l/6c01e3120a)

### Software SEO 4: Free tools, trial CTA, off-site

Lesson id fd7931d9cb. Source: https://www.skool.com/legion/classroom/80defe3a?md=a7c59f5a880b4ad6bdb522128f1e86bf

Outcome: The pain: readers land on your blog, read, and leave. And almost no other site mentions you.

**The pain:** readers land on your blog, read, and leave. And almost no other site mentions you.

**What you'll have after this lesson:** 3 free tools live, a "try it on your own data" invite at the end of every page, and a list of review sites and directories you're getting onto.

**Who this is for:** your money pages and spokes are live. You want people searching for small jobs to find you, readers to turn into trials, and engines to see other sites vouching for you.

Two things decide whether content turns into customers and citations. People need a reason to try the product right now. And engines need to see other sites talk about you too. **Put a few free tools on your domain, close every page with "try it on your own data", then go get reviews and listings on the sites engines read.**

## The reference: LocalPipe

LocalPipe hosts 5 free tools under its blog: an email checker, a phone number validator, a sales tax calculator, a CSV to JSON converter and ROI calculators. Source: <https://www.localpipe.io/sitemap.xml> , <https://www.localpipe.io/blog/email-checker> (accessed 2026-10-15)

Every sampled page has "Get Started" (signup) and "Book a Demo" (a calendar link) in the header. Source: <https://www.localpipe.io> , <https://www.localpipe.io/faq> (accessed 2026-10-15)

The money pages end with a call to action framed as testing the product on your own list. Source: <https://www.localpipe.io/compare/localpipe-vs-apollo> , <https://www.localpipe.io/best/local-business-lead-generation-tools> , <https://www.localpipe.io/data-comparison> (accessed 2026-10-15)

Off-site, a search on 2026-10-15 found a Trustpilot page with 11 reviews, a review page by a sales-tool vendor and a SaaS directory listing. It found no G2, Capterra, Product Hunt or Reddit presence. Source: <https://ca.trustpilot.com/review/localpipe.io> , <https://www.salesforge.ai/blog/localpipe-reviews> , <https://www.saasworthy.com/product/localpipeio> (accessed 2026-10-15)

We ran web searches on 2026-10-15 for category questions. Two examples: "Apollo alternatives for local business owner contacts" and "how to find the owner email of a local business from a Google Maps listing". LocalPipe's pages didn't appear. Other vendors' pages did. This was a web search check, not a direct test in ChatGPT or Perplexity. Most of the site's sitemap dates are from August to October 2026. Source: web searches run 2026-10-15; example results <https://www.withorbital.com/data/apollo-alternatives> , <https://clay.com/claybooks/turn-google-maps-listings-into-a-target-account-list-with-contacts-and-emails>

## The system

Copy

```
flowchart TD
    subgraph TOOLS[Free tools]
        J[List small jobs your buyer does next to your product] --> K[Build 3-5 one-screen tools]
        K --> K1[Each tool: answer-first intro, the tool, how it works, FAQ]
        K1 --> K2[Header CTA: start free / book a demo]
    end
    subgraph CONVERT[Convert]
        PAGES[Money pages + spokes + tools] --> END[Close every page: test it on your own data]
        END --> TRIAL[Free trial or credits]
        END --> DEMO[Founder demo link]
        TRIAL --> TAG[Tag signups by source page]
        DEMO --> TAG
    end
    subgraph OFF[Off-site]
        A[Ask your category questions in each engine] --> B[List the third-party sites they cite]
        B --> R1[Review sites buyers use: G2, Capterra, Trustpilot]
        B --> R2[Launch and directory sites: Product Hunt, SaaS directories]
        B --> R3[Integration partner marketplaces]
        B --> R4[Reddit and communities: answer as the founder]
        B --> R5[Founder posts with your benchmark data]
    end
    subgraph MEASURE[Measure]
        P[Weekly question panel per engine] --> M[Mentions vs citations]
        AN[Analytics: visits from chatgpt.com, perplexity.ai, claude.ai, gemini] --> M
        M --> REV{90-day review}
        REV -- a third-party site keeps getting cited --> R1
        REV -- a tool page brings signups --> K
    end
    K2 --> PAGES
    TAG --> AN
    R1 --> P
    R2 --> P
    R3 --> P
    R4 --> P
    R5 --> P
```

## The steps

1. **List the small jobs around your product.** What does your buyer do right before or right after using you? Checking an email, cleaning a CSV, working out a cost. Each one is a search people make. Check: you have 5-10 jobs, each one a thing people really search for.
2. **Build 3-5 one-screen tools.** Each tool does one job and works without signing up. Give each its own page with a short answer-first intro, the tool, a "how it works" section and 3 FAQs. Check: a stranger can use each tool in under a minute without an account.
3. **Put the product one click away.** Every page - tools, money pages, spokes - gets a "start free" and a "book a demo" link in the header. Check: there's a signup link visible without scrolling on every page.
4. **Close with "try it on your own data".** End each money page and spoke with an invite to run the reader's own list, account or file through a free trial. Check: the last section of each page is that invite.
5. **Tag signups by page.** Pass the source page into your signup so you know which pages create trials. Check: your signup data shows the page each trial came from.
6. **Find the off-site gap.** Ask your category questions in Perplexity, ChatGPT and Google. List the third-party sites the answers cite. Mark which ones you're on and which you're missing. Check: you have a list of the sites you're missing, sorted by how often they're cited.
7. **Fill the gap, one site at a time.** Ask happy customers for reviews on the review sites buyers in your category use (G2, Capterra, Trustpilot). List the product in your integration partners' marketplaces. Launch on Product Hunt when you have something new. Answer real questions on Reddit and in communities as the founder, under your own name. Check: each month, you're on at least one more of the sites engines cite.
8. **Share your benchmark off-site.** Post your benchmark's headline result with a link to the method on LinkedIn and wherever your buyers read. Say plainly that you ran it. Check: at least one other site links to your benchmark.
9. **Measure both sides.** Run your weekly question panel ([Agency SEO 4](#/l/a4ceb8a4ee) covers the setup). Tag visits from chatgpt.com, perplexity.ai, claude.ai and gemini.google.com in your analytics so you can see AI traffic. Check: you can see AI referral visits as their own channel.

## What good looks like

* 3-5 free tools, each one bringing people who search for that job.
* Every page ends with a way to try the product on the reader's own data.
* You're on the review sites and directories the engines cite for your category.
* Your analytics show AI referral visits and which pages they land on.

## The common mistake

Building the site and skipping the off-site work. A strong site with few third-party mentions gives engines only your word about you. Reviews, partner listings and other people quoting your benchmark are how engines check that word. Start step 6 the same week you launch your money pages, because reviews take months to pile up.

## Show me: one free tool page, step by step

Walking LocalPipe's email checker page, read on 2026-10-15.

1. **Where it lives** - under the blog, at its own URL, listed in the sitemap.
2. **Header** - "Get Started" and "Book a Demo" links, the same as every page we sampled.
3. **Schema** - `BlogPosting`, `FAQPage` with 3 questions, and the sitewide `SoftwareApplication`.
4. **Footer** - the sitewide block linking the three money pages and the 10 newest posts.

Sources: <https://www.localpipe.io/blog/email-checker> (page and page source), <https://www.localpipe.io/sitemap.xml> (accessed 2026-10-15)

For your version: also end the tool page with an invite to run a whole list through the product, since a single check is the small version of what the product does.

## Tools and the job each one does

*Job, then What we use, then Other ways to do it*

* **Build a free tool**: A small page plus a serverless function - Webflow plus a form tool, a Next.js page, a Retool or Softr app
* **Track signups by page**: Source parameters into the signup - HubSpot, PostHog, GA4
* **See AI referral visits**: Analytics tagging for chatgpt.com, perplexity.ai, claude.ai, gemini.google.com - GA4 with a referrer filter, Plausible, Fathom
* **Collect reviews**: A direct review link sent after a customer's first win - G2 and Capterra review campaigns, an in-app prompt
* **Track the question panel**: AI answer panel - Ask by hand weekly and log it in a sheet

**Adapt it.** Give your agent your analytics tool's API docs and your signup flow's docs. Ask it to tag AI referral visits and pass the source page into signups. Then give it your product's API docs and ask it to build one free tool that does a single small job.

## Automations that ship with this lesson

* **AI referral tagger** (container coming) - tags visits from ChatGPT, Perplexity, Claude, Gemini and Copilot in your analytics, so AI traffic shows up as its own channel.
* **AI answer panel** (container coming) - your weekly fixed questions across engines, with mentions and citations logged per engine.

Setup notes: AUTOMATIONS.md, under "AEO mini masterclasses".

## Next

* [Back to the AEO index](#/l/6c01e3120a)
* Run [Lesson 0](#/l/6c01e3120a) step 12 if your panel isn't running yet

## Group: Agency scaling depth


### Agency Health

Lesson id 22b4b344b1. Source: https://www.skool.com/legion/classroom/80defe3a?md=8b58d994a1684485bca4f2305f239fe9

Outcome: Who this is for: an agency owner past the first few clients who wants to know if the business is safe, not just busy.

**Who this is for:** an agency owner past the first few clients who wants to know if the business is safe, not just busy.

Revenue tells you how big the agency is. It doesn't tell you how safe it is.

Once a month, check four things: how deep your pipeline is, how much of your revenue sits with one client or one market, what a meeting costs you, and whether a sale makes sense yet.

## Which track are you in?

* **Track A: under $30k a month** - skip the full review for now. With a handful of clients, one lost client is the whole story, and your job is filling the pipeline. Do this instead: log your own pipeline every day on the [Agency Scorecard](#/l/1eb21fce83) and hit your Founder Pipeline Quota. Step 4 below - the one-client check - is worth doing at any size.
* **Track B: $30k a month and up** - run this once a month. You have enough clients that a slow leak won't show up in revenue until it's late.

## The system

1. **Pick one day a month.** Same day, every month. Pull last month's results and today's open deals.
2. **Count your pipeline depth.** List open deals that have had a real sales call and are expected to close in the next 90 days. For each one, write the chance it closes in that window and its expected monthly revenue. Add the close chances for expected new clients. Add each deal's monthly revenue times its close chance for expected monthly revenue. If you don't know when a deal may close, leave it out until you ask.
   * Made-up example: 10 deals due within 90 days, each worth $5k a month with a 20% close chance = about 2 new clients and $10k a month.
3. **Compare it to what you need.** Count clients likely to leave in the next 90 days, plus your growth target. Add the monthly revenue at risk from those clients and the monthly revenue you want to add. The pipeline passes only if it covers both the client count and that monthly revenue. If either is short, filling the pipeline is this month's top job. Not delivery, not a new offer.
4. **Check client concentration.** Work out what share of revenue comes from:
   * your biggest client
   * your top 3 clients
   * your biggest single market or nichePick your lines and write them down before you look. Made-up example: no one client over 20% of revenue, no one market over half.
5. **Check cost per meeting.** For each client, and for your own agency's outreach:
   * Cost per meeting = what you spent on that client in the month / meetings held that month
   * Use the true cost per client, including your share of tools and people. (How: Unit Economics.)
   * Watch the trend month to month. A rising cost per meeting shows up here before it shows up in margin.
6. **Ask the "can we say no?" question.** If a deal gave you a bad feeling tomorrow, could you turn it down? You can when two things are true: the pipeline is thick and churn is low. If the answer is no, steps 2-3 tell you which one to fix. How you keep clients is its own job - see Agency Ops.
7. **Check if it's time to look at a sale.** Our rule:
   * Your own take-home is under $500k a year - keep growing. The price a buyer pays will be too low.
   * Your take-home is over $500k a year AND the agency does $2M+ a year - start looking. About 2x yearly revenue becomes realistic.
8. **Don't buy other agencies to grow.** Hire the owners who are burned out on running one. You get the skill without buying the clients and the mess.
9. **Write down one action.** One number that's off, one owner, one date. Check it on next month's review day.

## Show me

This one is my own scar.

**What happened:** two of my own posts, about that era. One: "During the bullrun I scaled my marketing business from 0-1 million in 10 months. / 6 months later I was basically back to zero." The other: "After the FTX crash my first agency went from 110k/m to 10k/m in 92 days."

**Step 4 - concentration:** 110k to 10k is about 90% of monthly revenue gone in three months, after one market event. The posts don't break down how the clients were split. The drop says the revenue was tied to that market.

**Step 2-3 - pipeline:** run the step 3 math on it. To get back to 110k, you'd need to replace about 90% of the book in one quarter. A pipeline sized for normal growth can't do that.

**The lesson this page draws from it:** the posts give the numbers, not a rule. The rule we take is that revenue size wasn't the risk - concentration was. That's why step 4 is the one check worth running at any size, and why you write the line down before you look, while the business still feels safe.

## The whole system

Copy

```
flowchart TD
    DAY[Same day every month<br/>last month's results<br/>current open deals] --> P[90-day pipeline:<br/>sum close chances for clients;<br/>sum monthly revenue x close chance]
    DAY --> C[Concentration<br/>top client / top 3 / top market]
    DAY --> CPM[Cost per meeting<br/>true cost / meetings held]
    DAY --> SELL[Sale check<br/>take-home and yearly revenue]
    P --> NEED{Expected clients below need<br/>or expected monthly revenue below<br/>revenue at risk + growth target?}
    NEED -->|Yes| FILL[Top job this month:<br/>fill the pipeline]
    NEED -->|No| OKP[Pipeline OK]
    C --> LINE{Over the lines you<br/>wrote down?}
    LINE -->|Yes| SPREAD[Add clients in other<br/>markets before you grow<br/>the big one]
    LINE -->|No| OKC[Concentration OK]
    CPM --> TR{Rising month<br/>to month?}
    TR -->|Yes| FIX[Find the client or campaign<br/>pushing it up]
    TR -->|No| OKM[Cost OK]
    OKP --> ALL{After all three monthly checks:<br/>pipeline, concentration<br/>and cost all pass?}
    OKC --> ALL
    OKM --> ALL
    ALL -->|No| ACT[One action<br/>one owner, one date]
    ALL -->|Yes| NO{Could you say no<br/>to a bad-fit deal?}
    NO -->|No| WHICH[Thin pipeline or high churn?<br/>churn goes to Agency Ops]
    NO -->|Yes| SAFE[Healthy]
    SELL --> T1{Take-home over $500k a year<br/>AND $2M+ yearly revenue?}
    T1 -->|No| GROW[Keep growing<br/>multiple too low]
    T1 -->|Yes| LOOK[Start looking<br/>about 2x yearly revenue]
    FILL --> ACT
    SPREAD --> ACT
    FIX --> ACT
    WHICH --> ACT
    ACT -->|checked next month| DAY
```

## What good looks like

* You know how many new clients your pipeline will likely bring in, and it's more than you need for the next 90 days.
* No single client or market is over the line you wrote down.
* Cost per meeting is flat or falling.
* You've turned down at least one bad-fit deal without worrying about payroll.

## The common mistake

Reading revenue as health.

Big months feel safe. But if most of it sits with one client or one market, a single bad quarter takes it away - and the pipeline you built for growth won't refill it.

The other one: thinking about a sale too early. Under the take-home line, a buyer pays a low multiple, and you trade years of upside for a small check.

## Tools (use what you have)

* **List open deals and close chance**: What we use: Our deal folders, one per prospect; Other options: HubSpot, Pipedrive, Attio, a sheet
* **Revenue by client and market**: What we use: Our billing export, sorted into a sheet; Other options: Stripe reports, QuickBooks or Xero by customer
* **Cost per meeting**: What we use: The per-client margin model plus meetings held; Other options: A sheet with a cost and a meetings column per client
* **Run the monthly review**: What we use: A coding agent reading the three exports above; Other options: Any LLM with the exports attached

Feed the API docs of these tools - or the CRM and billing tool you already use - into your own agent. Have it pull the numbers for steps 2-5 on review day.

## Ships with

**Monthly agency health review** (template coming) - one page: pipeline depth vs need, top client / top 3 / top market shares against your written lines, cost per meeting trend, the "can we say no?" check, the sale check, and one action with an owner and a date.

Related: Agency Scaling Systems index - [Agency Scorecard](#/l/1eb21fce83) - Unit Economics - Founder Pipeline Quota - Agency Ops

### Agency Scorecard

Lesson id 1eb21fce83. Source: https://www.skool.com/legion/classroom/80defe3a?md=f87d99a5e9084565b26a1c79b6b6cedc

Outcome: Who this is for: any agency owner who still opens every campaign to see if things are okay.

**Who this is for:** any agency owner who still opens every campaign to see if things are okay.

You can't scale if you have to look at everything.

A scorecard is a short list of numbers with a pass line and a fail line. You check the list. You only open a campaign when a number fails.

## Which track are you in?

* **Track A: under $30k a month** - you log your own numbers every day, then look at the week on one fixed day.
* **Track B: $30k a month and up** - your team owns the numbers per client, and you run a short weekly meeting off one page.

Same metrics. The split is at the bottom of the page.

## The system

1. **Lock the formulas first.** Write these down and never change them mid-month:
   * **Reply rate** - distinct human repliers to a week's sends / that week's sends, checked about a week later
   * **Interested rate** - distinct interested repliers / distinct human repliers in the same window
   * **C/I** - people contacted in the window / distinct interested repliers in that window. Lower is better.
   * **Bounce rate** - bounces / people contacted
   * **Cost per meeting** - what you spent on a client in a month / meetings held that month
2. **Set the pass and fail lines.** These are the ones we run:
   * Reply rate: 2% or more passes. Under 2% after 200 sends is a warning - look at deliverability. Under 1% after 200 sends means something is broken.
   * C/I: under 500 to 1 passes.
   * Bounce: aim for under 1.5%. Under 2% passes, 3% is a warning, 5% is a fail.
   * Weekly volume per client: 1,000+ sends passes, under 500 is a warning.
   * Lead pipeline: 5+ days of leads queued passes, 2 days is a warning.
3. **Label every campaign by interested rate.**
   * 30%+ - astronomical
   * 20-30% - winner
   * 6-20% - performing
   * under 6% - underperformer
   * under 500 contacts - too early. Don't judge it yet.These labels are for the report. When to add volume is a separate call - use the scale table in [Test, Kill, Scale](#/l/497a50ad1d).
4. **Log every day from real logs, not memory.** After your outreach work, write one row: qualified records, sends, replies (positive, negative, opt-out, unsure), meetings booked, meetings held, proposals sent, paid wins, one blocker, one next action. Write zero when it's zero.
5. **Count each event on its own date.** A send counts the day it went out. A meeting counts the day it was held. Subtract running totals only for additive counts like sends and bounces. Count distinct repliers within each day, then count them again across the full 7-day window. Don't add daily distinct counts to get the week. Link repliers to their send week for the reply-rate health gate.
6. **Review one fixed window each week.** Same day, same 7 days. Find the one number that's stuck. Pick one test to fix it. Only one.
7. **Write every rate with its bottom number.** "8% positive" means nothing until you say 8% of what - replies or sends. Pick one and keep it.
8. **Only open a campaign when it fails a line.** That's the whole point. Green means leave it alone.

## Show me

Here's one where the scorecard itself was lying to us.

**The setup:** our client portal showed daily numbers for a Reddit-SEO agency client. Sends, replies, interested.

**Step 1 check:** the reply-rate health gate counts distinct human repliers to a week's sends per send, checked about a week later.

**Step 5 check:** this is where it broke. The workflow copied raw reply events and running totals into the daily rows.

**What it did:** replies showed up about 1.7x too high. "Interested" was about 10x too high. Some campaigns showed interested replies on days they sent zero emails.

**The fix:** subtract running totals for additive counts like sends and bounces. Count distinct reply people in each day or week from dated reply records. A person who replies again next week counts in that week too.

**Why it matters:** if we'd trusted that number, we could have scaled the wrong campaigns. A scorecard you can't trust is worse than none, because you stop looking.

## The whole system

Copy

```
flowchart TD
    F[Lock 5 formulas<br/>reply / interested / C/I<br/>bounce / cost per meeting] --> L[Set pass and fail lines]
    L --> P[Pull sender totals<br/>and dated reply records]
    P --> D[Delta sends and bounces<br/>count distinct repliers in each<br/>reporting window and send cohort]
    D --> LOG[Daily row<br/>records / sends / replies<br/>meetings / proposals / wins<br/>blocker / next action]
    LOG --> W{Weekly review<br/>same day, same 7 days}
    W --> C2{After 200 sends in a week,<br/>distinct human repliers to those sends<br/>/ those sends, checked about a week later?}
    C2 -->|Under 1%| BR[Broken<br/>check sending or copy]
    C2 -->|1-2%| DV[Warning<br/>deliverability check<br/>bounce / placement / DNS]
    C2 -->|2% or more<br/>or under 200 sends| C1{Under 500 contacts?}
    C1 -->|Yes| TE[Too early<br/>leave it]
    C1 -->|No| C3{Interested rate<br/>report label only}
    C3 -->|30%+| AS[Astronomical<br/>report label]
    C3 -->|20-30%| WI[Winner<br/>report label]
    C3 -->|6-20%| PF[Performing<br/>report label]
    C3 -->|Under 6%| UN[Underperformer<br/>report label]
    W --> B{Bounce}
    B -->|Under 2%<br/>aim under 1.5%| OK[Pass]
    B -->|3%| WA[Warn]
    B -->|5%| FA[Fail - pause the batch]
    W --> V{Volume and pipeline}
    V -->|1,000+ sends<br/>5+ days of leads| OK2[Pass]
    V -->|Under 500 sends<br/>or 2 days of leads| RF[Refill leads]
    W --> ONE[Name the one stuck number<br/>pick one test]
    ONE --> LOG
```

## What good looks like

* You can say every client's status in one sentence without opening the sending tool.
* Every rate on the page says what it was divided by.
* Weekly sends and bounces match the sender's deltas. Weekly repliers are distinct people in the 7-day window.
* Zero days are written down as zero, not skipped.

## The common mistake

Mixing up bottom numbers.

One report says positive replies are 2% of sends. Another says 8% of replies. They can both be the same campaign. If you compare them, you'll kill a winner or scale a loser.

The other one: tracking sends and opens, and never cost per meeting. Sends make you feel busy. Cost per meeting tells you if the client is making you money.

## Under 30k / over 30k

**Track A: under $30k a month**

* Track your own agency's pipeline the same way you track a client's. Your outreach is a campaign too.
* Use a plain doc or sheet. One row a day. Takes 5 minutes.
* Review on one fixed day. Pick one test. Don't add new work that day - just tidy the numbers.
* For your benchmark, our average across 1,626+ campaigns is a 4.1% reply rate. Don't panic if you're under it in week one.

**Track B: $30k a month and up**

* Every client gets the same scorecard, built by a script, not by hand.
* Run a weekly scorecard meeting. Ours:
  + Ops lead posts the agenda 15 minutes before
  + 5 minutes on the scorecard - is each client hitting its weekly numbers?
  + One sentence per client: on track, off track or at risk
  + Issues that can't be solved over chat
  + Decisions come with options, not just the problem
  + Every action item gets one owner and one due date
  + Close by agreeing the top 3 priorities for the week
* Score each client 0-100 so the colors sort themselves. Ours: campaign performance 50 points, active campaigns 25, volume 25. Green 80+, yellow 50-79, red under 50.
* What you do with a red client is a client-care job. That lives in Agency Ops.

## Tools (use what you have)

* **Pull campaign stats**: What we use: EmailBison API; Other options: Instantly, Smartlead or lemlist APIs
* **Store daily numbers**: What we use: Supabase; Other options: Google Sheets, Airtable, any Postgres
* **Build the weekly report**: What we use: A Python script that turns raw stats into an HTML page; Other options: Looker Studio, a sheet with formulas
* **Alert when a line fails**: What we use: A daily scheduled agent run that posts to Telegram only when something fails; Other options: Slack webhook, email alert
* **Daily log for a solo founder**: What we use: A markdown file in your repo; Other options: Notion, a paper notebook

Feed the API docs of these tools - or the sending platform you already use - into your own agent and tell it to build steps 1-5 on your setup. It can mix and match.

## Ships with

**Weekly scorecard builder** (container coming) - connects to your sender, pulls each campaign's running totals, turns them into daily numbers, labels every campaign, and builds one page per client with pass and fail flags.

**Daily health alert** (container coming) - checks every campaign each morning and pings you only when a line fails: deliverability, an underperformer, or a stalled pipeline. Silent on good days.

**Daily log template** (template coming) - the one-row-a-day sheet from step 4.

Related: Agency Scaling Systems index - [Weekly Rhythm](#/l/7f3f424d49) - [Test, Kill, Scale](#/l/497a50ad1d) - [Agency Health](#/l/22b4b344b1)

### Agent Ladder

Lesson id 1b64b2594c. Source: https://www.skool.com/legion/classroom/80defe3a?md=28fa54e08def4d91a66a34543b750b8c

Outcome: Who this is for: an agency owner with a team, where the same tasks get done by hand across many clients.

**Who this is for:** an agency owner with a team, where the same tasks get done by hand across many clients.

Don't hand a task to an agent all at once. Move it up one rung at a time.

Each rung gives the task more freedom. It only moves up when it's earned it on the rung below.

## Which track are you in?

* **Track A: under $30k a month** - skip this page for now. You don't have enough repeat work across clients for the higher rungs to pay off. Do this instead: get one task you do every week onto rung 1 with [SOP to Command](#/l/22662f6f52), and keep one folder per client (step 8 below works at any size).
* **Track B: $30k a month and up** - run the whole ladder. Work moves between people and agents every day, so you need rungs and a shared place for client context.

## The system

1. **Rung 0 - a person does it and writes it down.** Record yourself doing the task. Write the inputs, the steps, where a person decides, and the output. You can't hand an agent work you couldn't do or check yourself.
2. **Rung 1 - a local agent, run by a person.** Turn the SOP into a skill or command your operator runs on their own machine. It stops for approval before anything leaves the workspace. Run it on real work next to doing it by hand.
3. **Fix it every time someone edits its output.** When a person fixes what the agent made, write down what changed - tone, structure, the ask, the examples. Add that as an instruction in the skill. Test on a new output. Keep the change only if it's better. Aim to cut the human's editing time by more than half on the next run.
4. **Move it up when the edits stop.** A task is ready for the next rung when people run it and stop making real changes to the output. Until then, it stays where it is.
5. **Rung 2 - a deployed agent in the cloud.** Move it off the laptop so it survives a crash, retries on its own and leaves a log you can read. Pick where it goes by how the work behaves:
   * lots of judgment calls and branches - a managed agent or a durable job runner
   * fixed steps at high volume - a plain workflow tool
6. **Rung 3 - an agent that watches on a schedule.** It runs on a timer, checks something, and acts or alerts. It needs no one to start it. Only give this rung to tasks where a wrong action is cheap or can be undone.
7. **Give every piece of work an ID and a stage.** Each campaign gets one name and moves through the same stages, tracked as issues. People and agents pick up the next stage and hand it back. Every run writes its result to one shared database, so nothing lives only in a chat.
8. **Keep one knowledge base per client.** One folder or repo per client:
   * one master file - the client, ICP, live campaigns, key links
   * sequences - all copy, with winners filed the day they win
   * research - ICP, market and competitor notes
   * prompts - the qualifying and enrichment prompts
   * reports - performance data
9. **Keep that knowledge base alive.**
   * Update the master file within 24 hours of every client call.
   * When the offer or ICP changes, mark the old notes as replaced. Don't delete them.
   * When results disagree with the research, results win. Write that down in the research folder.
   * Every odd question from a prospect or client goes into a weekly list. The ones that repeat become FAQ entries.
10. **Test the handoff.** Give a new operator - or an agent - one client's folder and nothing else. If they can pick up that client's work in under 30 minutes, the knowledge base is doing its job.

## Show me

Here's one check we run at three different rungs.

**Rung 0:** a Monday deliverability check, done by hand. 15 minutes. Look at bounce, spam placement, DNS records, and any campaign with 200+ sends under 2% reply. Under 2% is a warning - look at deliverability. Under 1% means something is broken.

**Rung 1:** that turned into a weekly report command an operator runs. It pulls every campaign and flags the same reply pair - under 2% after 200 sends is a warning, under 1% is broken - plus bounce over 2% and contacted-to-interested worse than 500 to 1. A person still reads every flag.

**Step 3-4:** the pass, warn and fail lines live in one config file. Changing a line doesn't mean changing the code.

**Rung 3:** the same check, on a schedule. Every morning at 7:30 an agent pulls every sending workspace and looks for three things: deliverability problems (anything under the 2% reply warning line after 200 sends), underperformers, stalled campaigns. It posts an alert only when it finds one. On a good day you hear nothing.

**The next rung we teach:** an agent that watches for campaigns doing well and runs the campaign-expansion SOP on them - finding new leads for a winner without anyone asking. That one acts instead of alerting, so it only makes sense once the rungs below it are trusted.

The part to copy: the reply lines are the same pair on every rung - under 2% after 200 sends is a warning, under 1% is broken. The scheduled version is only useful because the hand-run check spells out exactly what to look for.

## The whole system

Copy

```
flowchart TD
    T[Repeat task<br/>across clients] --> R0[Rung 0<br/>person does it<br/>records and writes SOP]
    R0 --> R1[Rung 1<br/>local agent run by a person<br/>approval before anything leaves]
    R1 --> ED{Did a person<br/>edit the output?}
    ED -->|Yes| FIX[Write down what changed<br/>add it to the skill<br/>test on a new output]
    FIX --> R1
    ED -->|No real edits now| SHAPE{How does the work behave?}
    SHAPE -->|Judgment calls<br/>and branches| R2A[Rung 2<br/>deployed agent<br/>retries + logs]
    SHAPE -->|Fixed steps<br/>high volume| R2B[Rung 2<br/>plain workflow tool]
    R2A --> SAFE{Is a wrong action<br/>cheap or undoable?}
    R2B --> SAFE
    SAFE -->|No| STAY[Stay on rung 2<br/>a person starts it]
    SAFE -->|Yes| R3[Rung 3<br/>agent on a schedule<br/>alerts or acts]
    R1 --> DB[(Shared database<br/>every run writes back)]
    R2A --> DB
    R2B --> DB
    R3 --> DB
    subgraph WORK[Work pipeline]
        ID[Campaign ID + one name] --> ST[Same stages for every campaign]
        ST --> IS[Each stage is an issue<br/>person or agent picks it up]
    end
    IS --> R1
    IS --> R2A
    subgraph KB[Client knowledge base]
        M[Master file<br/>updated within 24h of a call]
        SQ[Sequences<br/>winners filed same day]
        RS[Research<br/>results beat research]
        PR[Prompts]
        RP[Reports]
        FAQ[Odd questions<br/>to FAQ weekly]
    end
    KB --> R1
    KB --> R2A
    KB --> HT{Handoff test<br/>new operator up to speed<br/>in under 30 min?}
    HT -->|No| M
```

## What good looks like

* Every agent you run has a written SOP behind it and a rung you can name.
* Nothing jumps from a person's head to a scheduled agent.
* Any operator can open a client's folder and know what's live, what won and what changed this week.
* Agents and people hand work back and forth through the same stages, so you can see where every campaign is.

## The common mistake

Building the schedule first.

An agent on a timer feels like the goal, so it's tempting to start there. But if the task was never run by hand and tuned, the agent just repeats the mistake every morning, and no one is watching it.

The other one: one giant memory file for everything. The more you cram in, the more the agent guesses which part applies. One concept per note, with where it came from, beats one big pile.

## Tools (use what you have)

* **Rung 1 - local agent with skills and commands**: What we use: Claude Code; Other options: Codex, Cursor
* **Rung 2 - durable agent jobs with retries**: What we use: Trigger.dev, Claude managed agents; Other options: Inngest, Temporal, Modal
* **Rung 2 - fixed high-volume flows**: What we use: n8n; Other options: Zapier, Make
* **Rung 3 - agent on a schedule**: What we use: Hermes agent on a cron, or a scheduled `claude -p` run; Other options: GitHub Actions on a schedule, Windows Task Scheduler, any cron
* **Alerts**: What we use: Telegram; Other options: Slack, email
* **Work pipeline - stages as issues**: What we use: GitHub Issues; Other options: Linear, ClickUp, Jira
* **Shared database every run writes to**: What we use: Supabase; Other options: Postgres, Airtable
* **Client knowledge base**: What we use: One Git repo per client; Other options: A Notion space or shared drive per client

Feed the API docs of these tools - or the platform you already use - into your own agent and have it build rungs 1-3 for one task on your setup. Mix and match.

## Ships with

**Client knowledge base starter** (template coming) - the folder layout from step 8 with a master file template, plus the upkeep rules from step 9 as a checklist.

**Scheduled health check** (container coming) - a rung-3 example to copy: every morning it pulls your campaigns, checks them against the pass and fail lines in one config file, and alerts only when something fails.

**Rung checklist** (template coming) - for any task: its SOP, its rung, the edits made last run, and the yes or no on moving it up.

Related: Agency Scaling Systems index - [SOP to Command](#/l/22662f6f52) - [Hire or Automate](#/l/a9bcb10d54) - [Stack by Stage](#/l/e852968419)

### Client Reporting

Lesson id 46f6a4ed13. Source: https://www.skool.com/legion/classroom/80defe3a?md=d764e623d40f40489c466b31fab2577c

Outcome: Who this is for: any agency that sends clients updates and wants them to read past the first line.

**Who this is for:** any agency that sends clients updates and wants them to read past the first line.

Write every client update so it can be read in 90 seconds.

Lead with the number they care about, give them one thing they didn't know about their market, and ask for one decision at most.

This page covers delivery reporting: what you send, when, and how to make sure the numbers are right. Hard conversations, churn and renewals live in Agency Ops.

## Which track are you in?

* **Track A: under $30k a month** - you write every update and run every client call yourself.
* **Track B: $30k a month and up** - the campaign owner writes the updates and runs the campaign call. An account lead is the client's one contact. Scripts build the first draft.

$30k a month is about 6 clients at a mid-four-figure retainer. Same format at both levels. The split is at the bottom.

## The system

**During setup:** update the client every 2-3 days. (The full kickoff and setup steps are in Agency Ops.) The system below starts once campaigns are live.

1. **Every Monday: send the plan.** Three deliverables with dates. "Here's what you'll have by Friday," not "here's what we're working on." The client wants to know when things end.
2. **Every Thursday or Friday: send results.** Every update has the same five parts:
   * the headline number at the top: engaged leads per contact this week, not positive replies (out-of-office replies and a low overall reply rate muddle those). Meetings booked can sit under it
   * one new thing you learned about their market from the data
   * what you're testing next, and why
   * one decision you need from them, at most
   * readable in 90 seconds
3. **Make the discovery real.** This is what makes the work feel alive.
   * Bad: "We sent X emails and got Y replies." That's a number, not a report.
   * Good, from our playbook: "We discovered this week that PE firms with 2+ active exits in the last 12 months respond at 3x the rate of firms currently deploying capital. We are splitting the list on Monday."
4. **Deliver first, then ask.** Never send a client a question on its own. Pair it with a deliverable or an insight. Clients who only hear questions start to lose confidence.
5. **Send positive replies in real time.** A ping the minute a positive reply or a booked meeting lands. And give the client read-only access to the campaign dashboard, always.
6. **Hit your response times.**
   * Messages: 15 minutes during business hours
   * Questions that need research: 24 hours
   * Action items raised Monday: done by Wednesday
7. **One point of contact.** All client feedback goes through one account lead. The client never gives instructions straight to the person building lists or sending. The account lead writes it up, then the team acts. That stops conflicting instructions.
8. **Once a month: the campaign call.** Data first. What worked, what didn't, what you're changing. List status and the next batch. Any sending problems. (There's a second, off-month call about the relationship. That one lives in Agency Ops.)
9. **Tell them before you pause.** If you're resetting a campaign, say so first: "We are running a diagnostic and rebuilding the campaign around a sharper angle." Never let a client find a pause on their own. Then make the reset's finding next week's discovery. (When to reset: [Test, Kill, Scale](#/l/497a50ad1d).)
10. **Make sure the numbers are real.** Every rate in an update says what it's divided by.
    * Reply rate per send: distinct human repliers to a week's sends divided by those sends, checked about a week later
    * Interested rate: distinct interested repliers divided by distinct human repliers in the same week
    * Contacted-to-interested: people contacted in the week divided by distinct interested repliers in that week. Lower is better.
    * For other weekly reply counts, count distinct people in each reporting window. Three replies from one person in a week count once. If they reply again next week, count them in that week too.
    * Subtract running totals only for additive counts like sends and bounces. Count dated weekly repliers from reply records, not from lifetime unique totals or added daily counts.

## Show me

Here's what happened to the numbers in our own client portal, for a Reddit-SEO agency client.

**The problem:** the portal's daily and weekly numbers looked off. So we checked them against the sending tool's own totals.

**Step 10, the check:**

* Emails sent: correct.
* Replies: about 1.7x too high. The portal counted every reply event, not unique people.
* Interested: about 10x too high compared with real engaged leads. Some got written to campaigns that sent zero emails that day.
* Total engaged leads and bookings: stuck flat, sometimes going down. They weren't being recounted.

**Why it happened:** the workflow pulled the wrong fields - raw event counts and running totals, written fresh every day. Sent was right only because it happened to use the right method.

**The fix this page calls for:** subtract running totals for additive counts like sends and bounces, never below zero. Count distinct reply people within each day or week from dated reply records. Do not subtract lifetime unique counts or add daily distinct counts to get weekly repliers.

**Where it stands:** the fix is written as a spec. When our source was written, the old workflow was still live with the known bug. We report this honestly because it's the trap: a 10x "interested" number in a client update is a promise you can't keep.

The part to copy: before a number goes in a client update, check it once against the sending tool's own total.

## The whole system

Copy

```
flowchart TD
    S[Setup phase<br/>update every 2-3 days<br/>kickoff steps in Agency Ops] --> L[Campaigns live]
    L --> WK[Weekly loop]
    WK --> MON[Monday plan<br/>3 deliverables with dates]
    WK --> FRI[Thursday or Friday results]
    FRI --> NUM[Pull numbers]
    NUM --> CHK{Matches the sending tool?<br/>sends and bounces as deltas<br/>distinct repliers this week}
    CHK -->|No| FIX[Fix the count<br/>before it goes out]
    FIX --> NUM
    CHK -->|Yes| U1[Headline number]
    U1 --> U2[One market discovery]
    U2 --> U3[Next test and why]
    U3 --> U4[One decision at most]
    U4 --> U5{Readable in<br/>90 seconds?}
    U5 -->|No| CUT[Cut it down]
    CUT --> U5
    U5 -->|Yes| SEND[Send]
    L --> RT[Real-time ping on every<br/>positive reply or booking]
    L --> DASH[Read-only dashboard<br/>always on]
    SEND --> SLA[Reply in 15 min<br/>research in 24 hours<br/>Monday items done Wednesday]
    WK --> MC[Monthly campaign call<br/>data first]
    WK --> RS{Reset needed?}
    RS -->|Yes| TELL[Tell the client first<br/>then share the finding<br/>as next discovery]
    TELL --> U2
    C[Client feedback] --> AL[One account lead]
    AL --> TEAM[Written up, then<br/>team acts]
    MC -.->|Off-month relationship call| OPS[Agency Ops]
```

## What good looks like

* Every update opens with one number and one discovery.
* The client never has to ask "so what's happening?"
* Every rate says what it's divided by, and it matches the sending tool.
* Nobody on your team gets direct instructions from the client.

## The common mistake

Sending a status report. Made-up example: "We sent 2,000 emails and got 40 replies." That tells the client nothing they can use. One line on what you learned about their buyers does.

The other one: reporting a number you never checked. If the portal says 10x more interested leads than the inbox shows, and the client checks their inbox, you've lost the trust the report was supposed to build.

## Under 30k / over 30k

**Track A: under $30k a month**

* You write both weekly updates. Block 15 minutes per client on Monday and on Friday.
* You run the monthly call yourself.
* Use one template for every client, so the format never drifts.
* You'll outgrow this when Friday updates take you more than half a day.

**Track B: $30k a month and up**

* The campaign owner writes the update and runs the monthly campaign call.
* An account lead is the one contact for each client, and the only person who commits to dates.
* Let scripts write the first draft. Ours pulls each client's numbers on Thursday, writes a state-of-the-market summary and a deck, and the owner edits it before it goes out.
* Call notes route themselves: recordings matched to the right client, action items pulled out, anything 3+ days overdue flagged.
* Track "updates sent on time" and "action items closed by Wednesday" on your scorecard. (See [Agency Scorecard](#/l/1eb21fce83).)

## Tools (use what you have)

Every tool here does one job. Swap any of them.

* Send weekly updates - What we use: Slack; Other options: Email, Microsoft Teams
* Ping on every positive reply - What we use: Telegram; Other options: Slack alerts, SMS
* Give the client a live view - What we use: A read-only client portal plus the sending tool's dashboard; Other options: Looker Studio, a shared Google Sheet
* Draft the weekly report - What we use: A script that pulls numbers and writes a state-of-the-market summary; Other options: Claude with your sender's API, Google Slides, a Loom video
* Turn call recordings into action items - What we use: Fireflies, plus a router that files each call by client; Other options: Fathom, Otter, Gong

Want it on your own stack? Feed the API docs of these tools - or the platform you already use - into your agent and tell it to build step 2's update from your numbers. It can mix and match them for you.

## The ROI recap template

Copy

```
Subject: <Client>: what <month> returned, before tomorrow's invoice

Hi <name>,

Quick recap of <month> before the invoice lands tomorrow.

Results: <interested leads> interested leads from <contacted> contacted, <booked calls> booked calls
Pipeline or revenue: <pipeline or revenue the client confirmed, or UNVERIFIED>
Cost: <this month's invoice amount>
Next month: <the one test or change we run next, owner, date>

Anything you want me to look at before then, reply here.

<your name>
```

## The case study card

Copy

```
Client (name only if they approve): <name or "a [type of company]">
Starting point: <what they had before, one line>
What we did: <the offer and the list, one line>
Result: <a number from the sequencer or their CRM, with the date>
Quote: <one sentence in their words>
```

## The friend offer template

Copy

```
Friend offer
<first name>, <client> asked me to look after you. I'm running a free
campaign to about 5,000 people in your market, as a favor to them.
It's free. Want me to set it up?
```

## The win ask template

Copy

```
Win ask
Hey <first name>, congrats on <the win>. I'm doing a free campaign for a few
friends of clients. Anyone you'd want me to do that for? Two minutes on a
video about the win would be a fair trade for it.
```

## The testimonial payout record

Copy

```
Client: <anonymous label in shared examples>
Result and evidence date: <approved claim; source>
Team member collecting it: <person; second person if joint>
Where it was written / link / date: <Slack or Trustpilot; link; date>
Already paid for this client and testimonial: <yes / no>
Permission for the planned use: <record separately>
Collection reward: <$200 to one person, or $100 and $100 for joint work>
Next referral ask: <who; next action>
```

## Ships with

**90-second update writer** (container coming) - every Thursday it pulls each client's numbers from your sending tool, checks them against the tool's own totals, and drafts the update: headline number, one discovery, next test, one decision. Every rate is labeled with its denominator. You edit it before it goes out.

**Meeting action tracker** (container coming) - files each call recording under the right client, pulls out the action items, and flags anything 3+ days overdue.

Related: Agency Scaling Systems index - [Weekly Rhythm](#/l/7f3f424d49) - [Agency Scorecard](#/l/1eb21fce83) - Agency Ops

### Delivery Standard

Lesson id 4d639bf8ea. Source: https://www.skool.com/legion/classroom/80defe3a?md=7672580821814c87a27fac4a29687db8

Outcome: Who this is for: any agency where the client buys meetings, and you want every client to get the same thing.

**Who this is for:** any agency where the client buys meetings, and you want every client to get the same thing.

Write down what every client gets, in order. Then deliver that, every time.

When it's written down, you can check it, sell it and hand it to someone else. When it lives in your head, every client gets a slightly different service.

Ours has five steps. Research, lists, copy, booking, testing.

## Which track are you in?

* **Track A: under $30k a month** - you run all five steps yourself, for every client. The standard keeps you from skipping steps when you're busy.
* **Track B: $30k a month and up** - each step is a role or a system. Someone owns research, someone owns lists, someone owns the inbox. You check the standard, not the work.

$30k a month is about 6 clients at a mid-four-figure retainer. Same five steps at both levels. The split is at the bottom.

## The system

1. **Research: find the buying situations.** Before any copy, find 3-5 situations where your client's product is urgent. Get there from real calls, not guesses.
   * Mine the client's call recordings, won deals first. Look for five things: the old way vs the new way, the competitors they were shopping, pains that repeat, the moment an objection flipped, and what got said on cold calls.
   * Keep the prospect's own words. Not your summary of them.
   * Crawl the client's won accounts: size, funding, tech stack, CRM, and the exact person who bought. That's your persona file.
   * Pick segments from who actually bought, not from demographics.
2. **Lists: find people other agencies can't see.** Build or buy the data that matches each situation. Custom scrapers, signals, niche sources.
   * Before you build a campaign on a new data source, test it. 50 records and 20 emails. If it doesn't convert, drop it.
   * Keep a source only if you can pull it at scale, it shows buying intent, and everybody else isn't already using it.
3. **Copy: write to the situation.** Each email ties to the thing that put this person on the list. Email plus LinkedIn. Short, plain, one ask. (How we test it: [Test, Kill, Scale](#/l/497a50ad1d).)
4. **Booking: reply in under 5 minutes.** This is the step agencies skip, and it's where meetings get lost.
   * A positive reply comes in. Your caller gets pinged within 5 minutes.
   * They call right away.
   * No answer? Run 9 follow-ups over 5-7 days: 4 calls and 5 messages.
   * Booked? Send the invite, confirm twice, and rebook no-shows.
   * Push every booked meeting into the client's CRM.
   * After 14 days with no answer, mark the lead "re-engage later."Have this setup running before the first campaign launches:
   * After the caller is pinged, add a LinkedIn URL (all of them) and a phone number (over 60% of them). Use a waterfall: one data tool, then the next, then by hand.
   * Label every reply: Do Not Contact tier 1 (unsubscribed or legal), Do Not Contact tier 2 (not interested, retry in 6+ months with a new angle), Positive, Meeting Booked.
   * Someone reviews the inbox within 4 hours of every reply during business hours.
   * Each client's blocklist syncs to your master Do Not Contact list every week.
5. **Testing: keep it moving.** 5-7 new message versions a week. The numbers that decide what stays are on [Test, Kill, Scale](#/l/497a50ad1d). The calendar is on [Weekly Rhythm](#/l/7f3f424d49).

**Then write down what "delivered" means.** These are the targets we sell against. They're targets, not a promise and not a verified average:

* 2-5 qualified meetings a week by day 60
* meeting rate at least double from month 1 to month 4
* 99%+ of emails landing in the inbox
* 9 out of 10 booked meetings show up (the industry is around 50-60%)

Pick your own targets. Write them down. Check them every month.

## Show me

Here's one we ran for a content-distribution agency client. It's a public case study.

**Before us:** strong case studies, a well-known founder, and zero outbound that worked. Their last agency was sending gift cards and booking zero meetings.

**Step 1, research:** we listened to their sales calls and ignored what the client assumed buyers cared about. The calls showed a gap buyers were scared of: their brand wasn't showing up when people searched on Reddit or asked an AI tool.

**Step 2, lists:** we targeted people based on signals - prospects engaging with the right posts - instead of a plain database pull.

**Step 3, copy:** curiosity openers tied to the exact pain from those sales calls.

**Step 5, testing:** at one point replies looked great and nothing was converting. So we kept the angle and reframed it around a new problem.

**Step 2 again:** mid-campaign, Reddit banned scraping. We'd built a backup data source, so we switched to AI search rankings and kept going. That switch closed a six-figure deal.

**The numbers:** 46,743 emails to 18,253 people across 37 campaigns. 977 replies, which is 5.3% of people contacted. 157 interested, which is 16% of replies.

The part to copy: every step came from their own calls and their own buyers. And step 2 had a backup before it needed one.

## The whole system

Copy

```
flowchart TD
    NC[New client] --> R1[Mine call recordings<br/>won deals first]
    R1 --> R2[5 things: old vs new way,<br/>competitors, repeat pains,<br/>objection flips, cold-call words]
    NC --> R3[Crawl won accounts<br/>size, funding, stack, CRM, buyer]
    R3 --> R4[Persona file]
    R2 --> R5[3-5 buying situations]
    R4 --> R5
    R5 --> L1{New data source?}
    L1 -->|Yes| L2[Test 50 records<br/>and 20 emails]
    L2 -->|Converts| L3[Custom list per situation]
    L2 -->|Flat| L4[Drop the source]
    L1 -->|No| L3
    L3 --> C1[Situation-specific copy<br/>email plus LinkedIn]
    C1 --> SEND[Send]
    SEND --> PR{Positive reply?}
    PR -->|No| T1
    PR -->|Yes| N1[Ping caller<br/>within 5 minutes]
    N1 --> E1[Enrich: LinkedIn URL<br/>and phone by waterfall]
    E1 --> DETAILS[Add details to caller alert<br/>as they arrive]
    N1 --> CALL{Answers?}
    CALL -->|Yes| BK[Book, invite,<br/>confirm twice]
    CALL -->|No| FU[9 follow-ups in 5-7 days<br/>4 calls, 5 messages]
    FU --> FU2{Booked by day 14?}
    FU2 -->|Yes| BK
    FU2 -->|No| RE[Re-engage later list]
    BK --> CRM[Push booking to client CRM]
    CRM --> NS{Showed up?}
    NS -->|Yes| KPI[Monthly check vs targets:<br/>meetings a week, show rate,<br/>inbox placement]
    NS -->|No| KPI
    NS -->|No| RB[Rebook the no-show]
    RB --> BK
    SEND --> LB[Label every reply<br/>DNC 1, DNC 2, Positive, Booked]
    LB --> DNC[Weekly blocklist sync<br/>to master DNC]
    T1[Test 5-7 versions a week] --> C1
```

## What good looks like

* Every client's research file has quotes in the buyer's own words.
* Every positive reply gets a call attempt inside 5 minutes during business hours.
* Every booked meeting is confirmed twice and sits in the client's CRM.
* You can hand a new team member the five steps and they know what "done" is.

## The common mistake

Treating a positive reply as the finish line. The reply is where the expensive part starts. Warm leads go cold within hours. If nobody calls, the client never sees the meeting you earned.

The other one: skipping research because the client "already knows their buyer." In the example above, the sales calls showed a fear the client never named on its own.

## Under 30k / over 30k

**Track A: under $30k a month**

* You do all five steps. Batch them: research and lists early in the week, copy midweek, testing on Friday.
* Booking is the hardest one to do solo. Turn on phone alerts for positive replies so you can hit the 5 minutes.
* If you can't call, at least reply with a calendar link inside 5 minutes.
* You'll outgrow this when you start missing the 5-minute window on more than a few replies a week.

**Track B: $30k a month and up**

* Give each step an owner: research and strategy, lists, copy, inbox and booking, testing.
* Booking is usually the first role to hand off. A dedicated caller or setter makes the 5-minute rule real. (When to hire: [Hire or Automate](#/l/a9bcb10d54).)
* Use the delivery targets as each owner's scorecard line.
* Our planning target: one person booking on one channel got about 1 in 5 positive replies onto a calendar. Adding SMS, a warm call and a fast LinkedIn connect is targeted at 30-40%. That's a target, not a result yet.
* Who can change what without asking you: [Escalation Ladder](#/l/48d6b5f228).

Kickoff and onboarding a new client are covered in Agency Ops.

## Tools (use what you have)

Every tool here does one job. Swap any of them.

* **Record and mine sales calls**: What we use: Fireflies transcripts read by Claude; Other options: Gong, Fathom, Otter
* **Read won accounts**: What we use: An agent crawl plus Clay enrichment; Other options: Apollo, Ocean.io, BuiltWith for tech stack
* **Find phone numbers for positive replies**: What we use: A waterfall: Apollo, then Hunter, then Clearbit, then by hand; Other options: Prospeo, Lusha, Kaspr, Clay's phone waterfall
* **Send email**: What we use: EmailBison; Other options: Instantly, Smartlead, lemlist
* **Send on LinkedIn**: What we use: HeyReach; Other options: Expandi, Dripify, by hand
* **Ping the caller on every positive reply**: What we use: Slack and Telegram alerts from our reply inbox; Other options: Your sender's webhook into Slack, Zapier, n8n
* **Book meetings**: What we use: Cal.com; Other options: Calendly, Google Calendar booking pages

Want it on your own stack? Feed the API docs of these tools - or the platform you already use - into your agent and tell it to wire step 4 together on your setup. It can mix and match them for you.

## Ships with

**Speed-to-lead router** (container coming) - watches your reply inbox. When a positive reply lands, it pings your caller in Slack or Telegram at once, starts the 9-step follow-up clock, then adds the LinkedIn URL and phone number as the waterfall finds them. At day 14 with no booking, it moves the lead to the re-engage list.

**Delivery standard checklist** (template coming) - the five steps as a per-client checklist, with your own targets filled in, so anyone on the team can see what's done and what's missing.

Related: Agency Scaling Systems index - Launch Gates - [Test, Kill, Scale](#/l/497a50ad1d) - Agency Ops

### Escalation Ladder

Lesson id 48d6b5f228. Source: https://www.skool.com/legion/classroom/80defe3a?md=466b460b94be4b9eb80b1a4faee23a52

Outcome: Who this is for: agency owners at $30k a month and up who have hired operators and still get pulled into every decision.

**Who this is for:** agency owners at $30k a month and up who have hired operators and still get pulled into every decision.

You can't do wrong by asking. Escalate at points of no return.

Your operators shouldn't check in before every step. They should check in before the steps you can't undo.

## Which track are you in?

* **Track A: under $30k a month** - skip this page for now. You don't have anyone to escalate to you yet. Do this instead: write down the list of things you'd never let a new hire do without asking. Keep it. It becomes level 2 of your ladder the day you hire. Then go build commands with [SOP to Command](#/l/22662f6f52).
* **Track B: $30k a month and up** - this is your page. You have at least one operator, and you want to stop being the bottleneck without losing quality.

## The system

1. **Write level 1: what operators decide alone.** Ours:
   * standard campaign management
   * judging list quality and rebuilding lists
   * copy changes inside the messaging you already approved
   * routine client questions about sends and data
2. **Write level 2: points of no return.** These need a check-in with your ops lead before acting. Ours:
   * sourcing a full list for a new segment
   * downloading people data at scale
   * running a full enrichment flow
   * anything that goes straight to the clientThe test: is it costly, or can't it be undone? Then it's level 2.
3. **Give them the check-in message.** One line, every time:

> "About to do X for client Y. Here is my plan: [one sentence]. Any changes?"Your ops lead answers fast, or the ladder turns into a queue.

1. **Write level 3: what goes to the founder.** Ours:
   * strategy calls on campaign direction
   * a client flagged as a churn risk
   * a client asking for something that breaks your SOPs or your creative control
   * an odd request with no precedent in your playbook
   * anything that puts your reputation at stake(Handling the churn-risk conversation itself lives in Agency Ops.)
2. **Add your "add nothing" rules.** Small things that cost money at scale. Ours: never add output fields to a Clay prompt without confirming first. The default is to add nothing nobody asked for.
3. **Calibrate before they go direct.** A new operator's first few deliverables come to you first. Once they match what you'd send, they share straight with the client team.
4. **Ramp new inbox managers in two weeks.**
   * **Day 1 (4 hours)** - shadow all client calls and read the Slack threads
   * **Day 2** - review 20 positive-reply threads, with comments on each
   * **Day 3** - co-manage one inbox; a senior reviews every draft
   * **Day 4** - run one client's inbox alone, senior on standby
   * **Week 2** - own two clients' inboxes and escalate every non-standard replyThe pass test: they can handle your 10 most common reply types without asking. Not running alone after two weeks is a fit signal.
5. **Run the handoff test.** Give the operator one real task, a one-page guide and only the access that task needs. Watch. Don't touch the keyboard. Every question they ask is one of two things:
   * **legit** - it sat right on a gate, and they escalated, which is the system working
   * **a gap** - your guide was unclearFix the gaps in the guide. Run it again.

## Show me

**The real part: how we ramp a new inbox manager.** This is the two-week schedule we use.

* **Day 1** - four hours shadowing every client call and reading the Slack threads.
* **Day 2** - 20 positive-reply threads, with comments on why each reply worked.
* **Day 3** - they co-manage one inbox. A senior reviews every draft before it goes out.
* **Day 4** - they run one client's inbox alone. A senior is on standby.
* **Week 2** - two clients' inboxes are theirs. Every non-standard reply still comes up for review.

The pass test is the top 10 reply types without asking. If they aren't there after two weeks, we treat it as a fit signal.

**The real rule we hand every new GTM engineer:** never add output fields to a Clay prompt without confirming first. The default is to add nothing nobody asked for. Mistakes at scale are expensive, and a Clay prompt runs at scale.

**Made-up example:** here's where some everyday situations land on the ladder.

**Step 1 - level 1:** they rebuild a list that came back with bad fits. That's theirs. No check-in.

**Step 2-3 - level 2:** the client wants to test a new segment. That means sourcing a full new list and running enrichment on it - two points of no return. They post: "About to do a full list pull for client Y on the new segment. Here is my plan: one sentence. Any changes?" Our head of ops replies, and they go.

**Step 4 - level 3:** the client asks to approve every email before it sends. That breaks our creative control, so it goes up from head of ops to me.

**Step 5 - add nothing:** they want to add a few extra output fields to a Clay prompt "just in case." The rule says ask first. Default answer: don't.

**Step 6 - calibration:** their first few deliverables come to me first. Once they look like what I'd send, they go straight to the client team.

The part to copy is that most of the work is level 1. Your operators should only stop at the few points where a mistake is expensive.

## The whole system

Copy

```
flowchart TD
    TASK[Operator has a task] --> Q1{Costly or<br/>can't be undone?}
    Q1 -->|No| L1[Level 1: operator decides<br/>campaign mgmt / list rebuilds /<br/>copy inside approved framing /<br/>routine client questions]
    L1 --> DO1[Do it]
    Q1 -->|Yes| Q2{Strategy / churn risk /<br/>breaks SOP or creative control /<br/>no precedent / reputation?}
    Q2 -->|No| L2[Level 2: point of no return<br/>new full list / people data at scale /<br/>full enrichment / client deliverable]
    L2 --> MSG["Check-in: About to do X for client Y.<br/>Plan: one sentence. Any changes?"]
    MSG --> OPS{Ops lead answers}
    OPS -->|Go| DO2[Do it]
    OPS -->|Change| ADJ[Adjust the plan]
    ADJ --> MSG
    OPS -->|Bigger than ops| L3
    Q2 -->|Yes| L3[Level 3: founder decides]
    L3 --> DEC[Founder decision]
    DO1 --> CAL{First few deliverables?}
    DO2 --> CAL
    CAL -->|Yes| FND[Founder reviews first]
    CAL -->|No, calibrated| CLI[Straight to client team]
    subgraph RAMP [Two-week inbox ramp]
        D1[Day 1: shadow calls<br/>+ Slack review] --> D2[Day 2: 20 positive<br/>threads with comments]
        D2 --> D3[Day 3: co-manage one inbox<br/>senior reviews drafts]
        D3 --> D4[Day 4: one inbox alone<br/>senior on standby]
        D4 --> W2[Week 2: two inboxes<br/>escalate non-standard]
        W2 --> PT{Top 10 reply types<br/>without asking?}
    end
    PT -->|Yes| TASK
    PT -->|No| FIT[Fit signal]
    TASK -.->|handoff test| HT[One task / one-page guide /<br/>scoped access / founder watches]
    HT --> QS{Each question}
    QS -->|On a gate| OKQ[Legit: system working]
    QS -->|Unclear guide| GAP[Fix the guide, rerun]
```

## What good looks like

* Your operators can tell you, without looking, which three or four actions need a check-in.
* Check-ins are one line and get answered fast.
* Your own inbox has strategy and churn-risk questions in it, not "should I rebuild this list?"
* A new inbox manager runs two clients alone by the end of week two.
* The handoff test ends with a finished task and a shorter list of gaps than last time.

## The common mistake

Asking for a check-in on everything.

It feels safe. It turns you into the bottleneck, and your operators stop thinking because you'll catch it anyway.

The other one: no ladder at all. Then someone pulls a full people-data export for the wrong segment, and you find out when the bill comes.

## Tools (use what you have)

Every tool here does one job. Swap any of them.

* **Post check-ins and get fast answers**: What we use: Slack; Other options: Microsoft Teams, Discord, Telegram
* **Store the ladder and the one-page guide**: What we use: A doc in the shared workspace; Other options: Notion, Google Docs, a markdown file in your repo
* **Limit what a new operator can touch**: What we use: Scoped roles and a secrets manager; Other options: Your sequencer's user roles, 1Password or Bitwarden shared vaults
* **Review the 20 positive-reply threads**: What we use: Our master inbox; Other options: Your sequencer's unified inbox, Front, Missive

Want it on your own stack? Feed the API docs of these tools - or the platform you already use - into your own agent and tell it to mix and match the ladder and check-ins into your setup. That works.

## Ships with

**Escalation ladder kit** (template coming) - a fill-in ladder with levels 1, 2 and 3 and your "add nothing" rules, the one-line check-in message, the two-week inbox ramp checklist with the top-10 pass test, and a handoff-test sheet that sorts every question into legit or gap.

Related: Agency Scaling Systems index - Hiring Operators - Launch Gates - [Agent Ladder](#/l/1b64b2594c)

### Fit Gate

Lesson id baa34f09f2. Source: https://www.skool.com/legion/classroom/80defe3a?md=024a5b7a113c48fb93d5bb56870e2c2b

Outcome: Who this is for: any agency founder who has ever signed a client they knew was wrong on the first call.

**Who this is for:** any agency founder who has ever signed a client they knew was wrong on the first call.

Decide take or no-take before you pitch. Not after.

A bad-fit client eats more hours than two good ones. You pay for it in delivery time, refund talks, and a case study you never get.

We run the same gate on every prospect. It came out of a review of 500-600 of our own sales and client calls. Here it is.

## Which track are you in?

* **Track A: under $30k a month** - you run the gate yourself, on the call, from a one-page checklist. It protects your delivery hours.
* **Track B: $30k a month and up** - your slots are scarce, so you qualify harder. The gate is written down and someone else can run the first pass.

Rough guide: at a retainer of roughly $4k-$6k a client, $30k a month is about 5-8 clients. Same steps either way. The split is at the bottom of the page.

## The system

1. **Write your hard declines down first.** If any one is true, you decline. Ours, for outbound:
   * their market has under roughly 4,000-9,000 accounts, unless the high-ticket exception in step 3 applies
   * the deal is worth under roughly $1,500-$2,500 to them (we point them to doing it themselves first)
   * they want to approve every email before it sends
   * they can't share CRM data or call recordings
   * they can't make time for the kickoff workshop in the first 2 weeksYour service is different. Your numbers will be too. The point is to have them on paper before the call, so you don't argue yourself into a yes.
2. **Write your strong-fit signals.** Ours: a market over roughly 25,000-35,000 companies, deals worth over roughly $4,000-$6,000, call recordings or CRM data they can hand over, and same-day replies. When all four are true, it's a strong yes.
3. **Size the market on the call.** Ask: "How many companies fit your buyer, in the places you sell?" Then check it live with a quick database pull on one slice. Our tiers:
   * roughly 2,500-3,500+ companies - only works for a deal in the $40k-$60k+ range and a hand-picked list of top accounts
   * roughly 4,000-9,000 - the floor for a standard retainer
   * roughly 18,000-32,000 - a full outbound machine
   * roughly 80,000-120,000+ - a long-term partnerA small market isn't always a no. With at least roughly 2,500-3,500 accounts and a deal in the $40k-$60k+ range, the high-ticket tier can work.
4. **Run the ROI math before you name a price.** Ask what a customer pays, what margin they keep, and how often they close qualified outbound calls. Multiply all three. If they only know their rate on inbound or blended calls, ask for a cold-call estimate. If they cannot give one, mark the outbound rate EMPTY. Compare expected profit from one qualified outbound call with the cost of that call. If the math doesn't show a return, don't offer the engagement. We treat this as an ethics rule, not a sales trick.
5. **Mark what's missing as EMPTY.** If they won't give a number, don't guess one. Write EMPTY and ask again later. An invented number is how you end up promising a result you can't hit.
6. **Watch for the pre-revenue flag.** No revenue yet means higher churn risk. If you still take them, lock the target in writing before signing, and frame month 1 as a learning test, not a meeting promise.
7. **If they fail, offer the smaller thing or the free path.** Under our market floor, without the high-ticket exception, we offer a one-off, event-based campaign instead of a retainer. Under our deal-size floor, we point them to doing it themselves. You keep the goodwill, and you don't sell a service you don't think will work.
8. **Say the fit check out loud.** Tell them early that both sides are checking fit. If it's not there, say "I don't think we're a fit" and give the reason. Short and kind beats a long maybe.

## Show me

Here's one we ran: a mid-size SEO agency with a big client base.

**The ask:** they wanted to double their client count, and they wanted a big chunk of those new clients from us.

**Step 1 - hard declines:** none hit. They had a CRM, they were happy to start fast, and they didn't want to approve every email.

**Step 2 - strong-fit signals:** mixed. Their booking form said a client was worth $15-20k. But they had no ICP written down, and no close rate per channel. Only one blended average.

**Step 3 - market:** they sell to small and mid-size businesses across a few countries. Big market. That part passed.

**Step 4 - ROI math:** their blended close rate was in the 15-25% range on qualified leads. They said cold might close nearer 8-12%. So we planned off the low end, not the blended rate. They asked to start at around 8-12 qualified meetings a month. Our own planning number was higher: at that cold rate, 2 new clients a month needs roughly 15-25 qualified meetings a month. That figure was our math, not their ask.

**Step 5 - EMPTY:** the $15-20k was from a form, not said on the call. So we didn't build a return multiple off it. We wrote down the formula and left the inputs EMPTY until they confirmed what a client is worth and their margin. We also told them plainly that we promise calls with qualified people, not clients.

**What happened:** the deal went to a proposal walkthrough, with the open items still listed as open. No fake ROI number went in front of them.

The part to copy: we didn't let a warm buyer and a big goal skip the math. Their goal was their number. Our plan used their lowest close rate.

## The whole system

Copy

```
flowchart TD
    P[New prospect<br/>books a call] --> H{Any non-market hard decline?<br/>tiny deal / approves every email /<br/>no CRM or recordings /<br/>no workshop in 2 weeks}
    H -->|Yes| SM{Can a smaller offer<br/>still help them?}
    SM -->|Small deal| DIY[Point them to<br/>do it yourself first]
    SM -->|Neither| NO[Say no out loud<br/>with the reason]
    H -->|No| M[Size the market<br/>ask, then live data pull]
    M --> T{Market tier}
    T -->|~2.5k-3.5k+ under standard floor, $40k-$60k+ deal| D100[High-ticket only<br/>hand-picked top accounts]
    T -->|Small market, no high-ticket fit| EV[Offer a one-off<br/>event-based campaign]
    T -->|~4k-9k| STD[Standard retainer floor]
    T -->|~18k-32k| FULL[Full outbound machine]
    T -->|~80k-120k+| LONG[Long-term partner]
    D100 --> R
    STD --> R
    FULL --> R
    LONG --> R
    R[ROI math<br/>customer revenue x margin x outbound close rate<br/>vs cost per call] --> E{Real outbound rate<br/>and other inputs?}
    E -->|No| EM[Mark EMPTY<br/>ask again, no guessing]
    EM --> R
    E -->|Yes| RO{Does the math<br/>show a return?}
    RO -->|No| NO
    RO -->|Yes| PR{Pre-revenue?}
    PR -->|Yes| LOCK[Lock the target in writing<br/>month 1 = learning test]
    PR -->|No| S{All strong-fit signals?<br/>25k-35k+ market / $4k-$6k+ deal /<br/>data handed over / same-day replies}
    LOCK --> S
    S -->|All four| YES[Strong yes<br/>now name the price]
    S -->|Some| MAYBE[Yes with open items<br/>listed in writing]
    MAYBE --> YES
```

## What good looks like

* You can say why every current client passed the gate, in one line each.
* Every proposal has the ROI math in it, or says EMPTY where a number is missing.
* You say no to at least some calls. A gate that never says no isn't a gate.
* Declined prospects leave with a smaller offer or a free path, not a cold "no."

## The common mistake

Running the gate after you've already pitched.

Once you've shown the price and they're nodding, every red flag looks small. You talk yourself past the tiny market or the "we'll need to approve every email."

The other one: taking their best-case number as the plan. A buyer who says "20-ish percent close rate" on inbound will not close that from cold. Plan off the low number they give you.

## Under 30k / over 30k

**Track A: under $30k a month**

* Print steps 1-2 as one page. Keep it next to you on every call.
* Your hours are the scarce thing. One bad client can cost you the next two good ones.
* If you're tempted to take a "pay me only if it works" deal to get a yes, read Pricing Ladder first.
* Fewer clients than you'd like? Fill the pipeline, don't lower the gate. (See Founder Pipeline Quota.)

**Track B: $30k a month and up**

* Every slot is scarce now. Qualify harder.
* Write the gate as a scorecard so a closer or a first-pass agent can run it on call notes. You only review the borderline ones.
* Track how many calls the gate declined each month. If it's zero, the gate is too soft.
* When a current client starts failing the gate, that's an Agency Ops question, not a sales one. (See Agency Ops.)

## Tools (use what you have)

* **Record the call**: What we use: Fireflies; Other options: Fathom, Gong, Otter
* **Size the market live on the call**: What we use: A database search on one buyer slice; Other options: AI Ark, Prospeo, Apollo, LinkedIn Sales Navigator
* **Check the call against the gate**: What we use: A Claude prompt over the transcript that returns take / no-take, reasons, and EMPTY fields; Other options: Any LLM your agent runs on
* **Keep the record**: What we use: Attio; Other options: HubSpot, Pipedrive, a plain doc per deal

Want it on your own stack? Feed the API docs of these tools - or the ones you already pay for - straight into your agent and tell it to build the call check on your setup. That works.

## Ships with

**Fit gate scorecard** (template coming) - a one-page checklist with blanks for your hard declines, strong-fit signals, market tiers, and the ROI formula. It has an EMPTY box for every number. Fill in your own thresholds once, then use it on every call.

**Call fit checker** (container coming) - give it a call transcript and your filled-in scorecard. It returns take / no-take / smaller offer, the line from the call behind each answer, and every number it could not find marked EMPTY. You make the final call.

Related: Agency Scaling Systems index - Pricing Ladder - [Sales Calls](#/l/39e61ab904) - [Proof-First Trial](#/l/426c6f8f44)

### Hire or Automate

Lesson id a9bcb10d54. Source: https://www.skool.com/legion/classroom/80defe3a?md=d46324fabf6c466ebd5b517d356bb849

Outcome: Who this is for: agency owners at $30k a month and up who feel stretched and are about to post a job.

**Who this is for:** agency owners at $30k a month and up who feel stretched and are about to post a job.

Never hire for a task a workflow can do.

Hire for judgment. Automate volume. Before you post a job, figure out which one is actually stuck.

## Which track are you in?

* **Track A: under $30k a month** - skip this page for now. Take one rule from it - never hire for a task a workflow can do - and go build your first command instead: [SOP to Command](#/l/22662f6f52). Come back when you cross $30k.
* **Track B: $30k a month and up** - this is your page. You're deciding what the next seat is, or whether it should be a seat at all.

**Why $30k, when our own trigger was higher:** our own next-hire trigger was about $50k a month, plus me running more than 2 strategic accounts myself.

This library starts delegation planning at $30k on purpose. At a mid-four-figure retainer, $30k is about 6 clients.

* **Hiring is slow.** One year I went through about a thousand candidates and 100 interviews to make 6 hires.
* **SOPs come first.** They have to exist before anyone can run them.

Start planning at $30k and the role and the SOPs are ready when you hit the real trigger. Wait until you're drowning and you hire in a panic.

## The system

1. **Log two weeks of your own hours.** Every block of time, one line: what you did and for which client.
2. **Tag each block judgment or volume.**
   * **Judgment** - strategy, deciding what to test, client relationships, saying no. Different every time.
   * **Volume** - the same steps on new inputs. Pulling lists, checking campaigns, sorting replies, building reports.
3. **Volume goes to a workflow.** Write it as an SOP and turn it into a command or a scheduled job. (How: [SOP to Command](#/l/22662f6f52).) Don't hire for it.
4. **Judgment goes to a person.** Hire an operator who is obsessed - who brings new ideas and wraps their head around things, and doesn't only execute tasks.
5. **Check if someone you have can grow into it.** Expand a current person's role when they've mastered their own scope and the new need sits right next to it. Hire someone new when the workload is over 130% of what the current people can carry.
6. **Check the trigger before you hire the next person.** Ours: I was personally running more than 2 strategic accounts, and revenue was about $50k a month or more. Both had to be true. Then the hire was a senior GTM generalist to take accounts off me.
7. **Add a head of ops only when your operators need more strategic help than you can give.** Not before. Until then, you are the head of ops.
8. **Hire two per role.** Let them compete during probation. (Full process: Hiring Operators.)
9. **Don't buy a competing agency.** Recruit burned-out agency owners as employees, with equity upside.
10. **Track margin as you go.** I've said publicly that going all-in on AI workflows instead of adding headcount is worth about 10-12% more margin. Check your own number: margin before and after each workflow replaces a task. (How: Unit Economics.)

## Show me

Here's how we split our own work.

**Step 2 - the tags:** the morning check of every campaign, the refill check on lead lists, and the weekly client health score were volume. Same steps every time, new data. Owning a campaign - deciding the next test, talking to the client - was judgment.

**Step 3 - volume to workflows:** we built scheduled jobs for the volume.

* A daily campaign health check at 7:30am that pulls every sending workspace and only alerts when something is wrong - deliverability, an underperformer, a stalled campaign.
* A refill check Monday, Wednesday and Friday that flags lead pipelines running low and stays quiet when they're healthy.
* A weekly client health score, green, yellow or red, every Monday.

Those checks don't need a person opening every dashboard.

**Step 4 - judgment to people:** every campaign has one GTM engineer who owns it - list health, copy, client comms, escalation.

**Step 7 - the head of ops:** our rule for that seat is that it only exists when the GTM engineers need more strategy support than I can give.

**Step 6 - the trigger:** our rule for the next hire needs both conditions: more than 2 strategic accounts on me, and about $50k a month.

The part to copy is the split. Volume went to jobs. People got the work a job can't do.

## The whole system

Copy

```
flowchart TD
    H[Log 2 weeks of your hours] --> TAG{Each block:<br/>judgment or volume?}
    TAG -->|Volume<br/>same steps, new inputs| SOP[Write the SOP]
    SOP --> WF[Command or scheduled job]
    WF --> ALERT[Alerts only on problems]
    WF --> MG[Check margin<br/>before vs after]
    TAG -->|Judgment<br/>strategy / tests / clients| EX{Someone mastered<br/>their scope and the<br/>need is adjacent?}
    EX -->|Yes| GROW[Expand their role]
    EX -->|No| CAP{Workload over 130%<br/>of current capacity?}
    CAP -->|No| WAIT[Not yet<br/>keep building workflows]
    WAIT --> H
    CAP -->|Yes| TRIG{Our trigger:<br/>founder runs more than 2<br/>strategic accounts AND<br/>about 50k a month?}
    TRIG -->|No| PLAN[Plan the role<br/>write its SOPs now]
    PLAN --> H
    TRIG -->|Yes| HIRE[Hire a senior<br/>GTM generalist]
    HIRE --> TWO[Two candidates per role<br/>compete in probation]
    TWO --> OPS{Operators need more<br/>strategy than<br/>you can give?}
    OPS -->|Yes| HEAD[Add a head of ops]
    OPS -->|No| YOU[You stay head of ops]
    HIRE -.->|never| BUY[Buying a competing agency]
    HIRE -.->|instead| BURN[Recruit burned-out<br/>agency owners with equity]
```

## What good looks like

* You can name the exact tasks a new hire will own, and none of them are things a workflow could do.
* Your morning starts with alerts about problems, not with opening every dashboard.
* The SOPs for the new role exist before the job post goes up.
* Client count grows faster than payroll.

## The common mistake

Hiring to get your time back on volume work.

You hire someone to pull lists and check campaigns. Now you pay a salary for work a scheduled job could do, and you still spend time checking their work.

The other one: waiting for the trigger to start planning. By the time you're running too many accounts yourself, you don't have the hours to write the SOPs or run interviews.

## Tools (use what you have)

Every tool here does one job. Swap any of them.

* **Log your hours by task**: What we use: A plain sheet; Other options: Toggl, Clockify, Harvest
* **Run volume tasks on a schedule**: What we use: Claude Code headless runs on a scheduler; Other options: Trigger.dev, n8n, cron on a small server
* **Send alerts only when something breaks**: What we use: Telegram; Other options: Slack, email, Discord
* **See margin per client**: What we use: Our own unit-economics sheet; Other options: Any spreadsheet, your accounting tool's class tracking

Want it on your own stack? Feed the API docs of these tools - or the platform you already use - into your own agent and tell it to mix and match the hours log and the volume jobs into your setup. That works.

## Ships with

**Hire or automate worksheet** (template coming) - a two-week hours log with a judgment or volume tag per block, the 130% capacity check, the next-hire trigger with your own numbers filled in, and a list of the SOPs the role needs before you post the job.

Related: Agency Scaling Systems index - [SOP to Command](#/l/22662f6f52) - Hiring Operators - Unit Economics

### Lookalike Outbound

Lesson id 578378f93e. Source: https://www.skool.com/legion/classroom/80defe3a?md=fe21c35cb0234007badb666fff65ba89

Outcome: Who this is for: any agency with at least one client you'd happily clone.

**Who this is for:** any agency with at least one client you'd happily clone.

You don't need a new pitch to get clients.

You need more people who look like the one you already won.

That's the whole system. One result, people who look like that result, their words, one ask.

## Which track are you in?

* **Track A: under $30k a month** - you send this yourself. One case study, one campaign, a few hundred leads a week.
* **Track B: $30k a month and up** - every new win turns into a new lookalike campaign, and someone else on the team builds it.

Same steps. The split is at the bottom of the page.

## The system

1. **Pick one win.** Choose the client you'd most like ten more of. Not the biggest logo - the one with the cleanest result and the least drama.
2. **Write down the result in one line.** Number, client type, what you did. Made-up example: "Booked 40 meetings in 60 days for a B2B payroll tool by targeting new finance hires."
3. **Pull the lookalikes.** Feed that client's website (or 3-5 of your cleanest won domains) into a lookalike tool. Domains in, similar companies out.
4. **Qualify on their own website text.** Have your agent read each company's site and return keep or drop, plus the one sentence from their site that proves it. If it can't show the sentence, it's a drop.
5. **Steal the client's language, not their industry label.** Go back to your win. How did they describe the problem before you? Use those words. Made-up example: "Our SDRs burn the list in a week" beats "sales efficiency for SaaS."
6. **Write a short email.** Five parts:
   * the result
   * one line that says they look like that client
   * one line on what you did
   * one line on why them
   * one ask
7. **Send small, then read replies.** A few hundred first. If replies are flat after about 1,000 sends across 3 versions, change the offer line, not the subject line. (Full rules: [Test, Kill, Scale](#/l/497a50ad1d).)
8. **Repeat for every new win.** Each new client you land is a new seed. That's what makes it boring - and boring is the goal.

## Show me

Here's one we ran for a game-tech software client.

**The win:** their buyers were game studios building multiplayer games. They didn't show up well in any normal B2B database.

**Step 1-2:** the result line was plain - studios that took a free multiplayer prototype turned into paying customers.

**Step 3:** we seeded the lookalike search with the studios that had already converted.

**Step 4:** the agent read each studio's site and kept the ones that said they were building a multiplayer game. If the site didn't say it, the studio got dropped. We rejected studios where multiplayer wasn't a fit - that's what made the list real.

**Step 5:** we stopped pitching the product. The offer line was "We'll build your multiplayer prototype free."

**Step 6-7:** short emails, one ask - want the prototype?

**What happened:** the client was later acquired. That result is a public case study now.

The part to copy is the shape: one real win, people just like it, their words, one ask.

## The whole system

Copy

```
flowchart TD
    W[One won client<br/>you'd clone ten times] --> R[Write the result<br/>in one line]
    W --> S[Seed domains<br/>3-5 cleanest wins]
    S --> L[Lookalike tool<br/>domains in, companies out]
    L --> Q{Agent reads each site<br/>keep or drop?}
    Q -->|Drop: no proof sentence| X[Out of list]
    Q -->|Keep + proof sentence| K[Qualified list]
    W --> V[Client's own words<br/>for the old pain]
    R --> E[5-part email<br/>result / looks like / what we did / why them / ask]
    V --> E
    K --> E
    E --> T[Send a few hundred]
    T --> D{Replies after<br/>~1,000 sends, 3 versions?}
    D -->|Flat| O[Change the offer line]
    O --> E
    D -->|Working| SC[Scale volume]
    SC --> N[New client won]
    N -->|becomes the next seed| W
```

## What good looks like

* Every company on the list has a sentence from its own site that explains why it's there.
* The email reads like it was written for one person, because the result is about someone just like them.
* New wins turn into new campaigns within a week or two, not "someday."

## The common mistake

Using the case study as a logo instead of a script.

"We worked with a game studio" does nothing. "We built a studio like yours a free multiplayer prototype" does.

The other one: seeding with 30 mixed clients. Three great-fit wins beat thirty okay ones.

## Under 30k / over 30k

**Track A: under $30k a month**

* You are the campaign builder. Block 2 hours a week.
* One win, one campaign at a time. Don't start the next until the first has 1,000 sends.
* Free or cheap tools are fine. Your time is the bottleneck, not the software.

**Track B: $30k a month and up**

* Make it a rule: every new client win opens a lookalike campaign within 14 days.
* Write steps 1-8 down as an SOP and hand it to a campaign builder. (How: [SOP to Command](#/l/22662f6f52).)
* You only approve two things - the result line and the offer line. Everything else is theirs.
* Track it on your scorecard as its own line: meetings from lookalike campaigns. (See [Agency Scorecard](#/l/1eb21fce83).)

## Tools (use what you have)

Every tool here does one job. Swap any of them.

* **Find lookalike companies**: What we use: Disco (Discolike); Other options: Ocean.io, Clay's lookalike search, Apollo "similar companies"
* **Read each website**: What we use: Our scraping waterfall: DNS, then html2text, then crawl4ai, then the free Cloudflare crawl; Other options: Firecrawl, Clay's web scraper, any fetch tool your agent has
* **Keep or drop each company**: What we use: A Claude prompt that returns keep/drop + the proof sentence; Other options: Any LLM your agent runs on
* **Send**: What we use: EmailBison; Other options: Instantly, Smartlead, lemlist

Want it on your own stack? Feed the API docs of these tools - or the ones you already pay for - straight into your agent and tell it to rebuild steps 3-4 on your setup. That works.

## Ships with

**Lookalike list builder** (container coming) - give it 3-5 seed domains and your keep/drop rules. It pulls lookalikes, reads each site through the waterfall, and hands back a qualified list with the proof sentence per company. You review it before anything sends.

Related: Agency Scaling Systems index - [Fit Gate](#/l/baa34f09f2) - [Test, Kill, Scale](#/l/497a50ad1d)

### Designing Loops for Marketing Work

Lesson id e62ef93bcf. Source: https://www.skool.com/legion/classroom/80defe3a?md=6a80127a985a4cb9874155ae565fa613

Outcome: Outcome: one marketing loop written down in six parts, ready for an agent to run on a schedule while you approve the changes that matter.

**Outcome:** one marketing loop written down in six parts, ready for an agent to run on a schedule while you approve the changes that matter.

![A hand holds a thin blue ring, a loop that closes on itself](img/25bf2582/4e23f5005f4b40199af0e12a102dadc6.webp)

A hand holds a thin blue ring, a loop that closes on itself

Light version: IMG-L01-light.png.

## What a loop is

A prompt is one turn. A loop is the same work coming back around with new data.

Your marketing work already looks like this. You launch a campaign, read the replies, change something and launch again. The difference is who does the reading and the changing. In a loop, the agent reads the replies and drafts the change, and you approve it.

A marketing loop usually starts one of two ways. It fires on a calendar (every week) or on a number (every 1,000 sends). You don't have to type a prompt.

## Where the idea comes from

I took the idea from Lance Martin at Anthropic, in [Automating eval design and hillclimbing with Claude](https://claude.dev/blog/automating-eval-design-and-hillclimbing/) (Sep 28, 2026). His post is about improving an AI system. You build an eval, pick the cheapest grader that works, and run a baseline. Then you change one thing per round and keep it only if it holds up on data the loop didn't learn from. Outbound works the same way, so I mapped his method onto four loops I build for outbound.

Each step of Lance Martin's method is below, next to its marketing version. The marketing side is my take. His article doesn't talk about marketing.

Step in the article, then Marketing version

* **Build an eval from production tasks**: Use your real sends and replies as the test set, not invented examples
* **Choose the cheapest grader that works**: Count what you can with simple rules first: replies, interested replies and interested leads per contact. Only use a model to judge fuzzy calls, like sorting a reply
* **Run a baseline**: Write down your current reply rate and interested leads per contact on a 1,000-send snapshot. It's a starting point. You don't use it to decide what to keep
* **One patch per round**: Change one thing per 1,000-send round, with at least 48 hours between tests
* **Train and held-out split**: Split one audience at random into a learning slice and a held-out slice. In each slice, randomly give people the new copy or the current copy, and send both at the same time
* **Keep only if both improve**: Keep the change only if new copy beats current copy in both slices. An old baseline can't decide it on its own
* **Check noise before you act**: Only act on a gain bigger than the normal swing between two random groups that both get the current copy

Two lines from the article stuck with me. First, pick hard cases "because a human judged them hard," not only because today's setup fails them. Second, if the training score improves while the held-out score stays flat, "that is a common overfitting warning sign." In marketing, overfitting is copy that wins on the segment you studied and does nothing anywhere else.

The four loops fall into two groups. Loop 4 is the hillclimb itself, on your copy. Loops 1 to 3 are the data side. They keep Loop 4 fed with leads, fresh audiences and reply data to learn from.

## The six pieces of a loop

Every loop I design answers the same six questions, whether it's on the data side or the hillclimb side. If I can't answer one, the loop isn't ready to run.

* **Trigger or cadence**: Question: When does it run?; Example: Every week, or every 1,000 sends
* **Inputs**: Question: What data does it read?; Example: Campaign stats, replies, the campaign contract file
* **Decision rule**: Question: When does it act, and when does it leave things alone?; Example: Act only when 1,000 leads are ready for re-engagement
* **Action**: Question: What does it draft or change?; Example: One new subject line variant
* **Check**: Question: How does the agent prove the change is safe before you see it?; Example: Three subagents confirm the offer is unchanged
* **Graduation**: Question: What carries into the next round?; Example: Only the learnings the campaign manager approves

Write these six down before you touch any tooling. Don't skip the decision rule. It keeps the agent from making a mess, because it says exactly when to act and when to leave things alone.

For Loops 1 and 2, exclude opted-out, unsubscribed, suppressed and bounced contacts before counting a lead as eligible or loading it. Wait at least six months for a "not interested" contact, and use a new angle if you re-engage them. Check eligibility again just before loading. Never reload, re-add or re-contact anyone who is suppressed, unsubscribed or bounced. The loop may prepare and propose leads. It never adds them. A named person, the campaign manager or you, approves each batch before any lead goes into a live campaign. Only that person adds them.

## Loop 1: Refill a winning campaign

A refill keeps a winning campaign stocked with fresh leads that fit. Without it, the winner runs dry and someone has to rebuild it by hand.

**Trigger.** A live campaign that's winning on interest rate and isn't trigger-based. Trigger-based campaigns get their leads from a signal, so refilling them makes no sense. The agent watches the non-trigger-based campaigns.

**Inputs.** Campaign data, interested leads, and positive and negative replies. I also read the campaign's contract file in GitHub. It holds the custom variables and any special rules for that campaign.

**Decision rule.** Find the winner by interest rate and pull its interested leads. Then look at who's booking, who's only interested, and who replied positively or negatively. The offer's already isolated, so move the winning copy over as is and change only the thing you want to test. That test comes from one of two places:

1. A persona you want to try.
2. An objection from the negative replies, used to shape the next campaign. It can also show you which new enrichments you need, or where your targeting is off, like reaching the wrong contact.

One more check goes here. If a lot of your out-of-office replies are people who've left the company, add a profile check before the next send to confirm each person still works there.

**Action.** Group the interested leads by size and industry, and score their job titles. Each industry gives you a set of websites. Feed those websites one at a time into a lookalike-website tool, like Discolike, and leave out every contact already in any of that client's campaigns. Then run the full campaign pipeline: enrich the new companies the way the contract file says and build the leads. The loop stops there and proposes the batch. A named person, the campaign manager or you, approves it. Only that person adds leads to the live campaign.

**Check.** The exclusion and eligibility checks are the first guardrails, so nobody gets emailed twice or after an opt-out. The contract file is the second, so the custom variables and rules get followed.

**Graduation.** The winning copy, the segment definitions and the lessons from the objections. Then the loop runs again.

## Loop 2: Rerun a campaign

A rerun isn't a refill. A refill adds new people to a winner. A rerun brings back people you already contacted, once enough time has passed. It never brings back anyone who unsubscribed, bounced or was suppressed.

**Trigger.** The agent keeps a running count for each campaign. Count only eligible leads more than 30 days past their last contact whose current employment at the company is confirmed. When a campaign crosses 1,000 such leads, the rerun pipeline starts.

**Inputs.** The ready leads, plus the same reply data the split-test loop uses (Loop 4).

**Decision rule.** Rerun only at the 1,000 mark. Then pick a brand-new split test.

**Action.** Recheck each contact's eligibility and current employment before loading. Drop anyone who does not pass. If fewer than 1,000 remain, wait. Never include anyone who is suppressed, unsubscribed or bounced. The loop proposes the rest as a batch. A named person, the campaign manager or you, approves it. Only that person adds leads to the live campaign.

**Check.** The copy has to change. On a rerun, shift the split test a lot so it doesn't go stale. Learn from the last campaign and make the next one quite different. Say you learn most prospects see your price as the cost of an SDR. Put those exact words in the sequence.

**Graduation.** The learning that drove the new copy.

Reruns are a lot easier than refills. The leads are already built, so the main work is picking what to test.

## Loop 3: Weekly learnings

This loop feeds the other three. It runs every week as a cron job, reads through your campaigns and writes a learnings doc for the campaign manager.

**Trigger.** Weekly.

**Inputs.** Campaign data at two levels: persona and campaign for segments, plus company info. The agent researches each company on its own and looks for patterns. Is it growing or shrinking? Is it hiring? Does it post blogs? Is it running ads? Is it a particular size or funding status?

**Decision rule.** The agent works backward from the campaigns and the company patterns to find learnings. It answers the same list of questions every time:

* What are the most common objections?
* Are we failing to reach the right person?
* What patterns exist across companies?
* What type of persona books the most?
* What campaign type books the most?

**Action.** Write each answer into a learnings doc and hand it to the campaign manager. Post the weekly findings to a private Slack channel that only you and that client's campaign manager can see, and share only patterns and counts, never prospect names, email addresses or reply text, even when answering questions. Build in an easy handoff too, so you can pull the work into a terminal and keep going.

**Check.** A person reads it. Not every learning is worth acting on.

**Graduation.** The learnings you think are worth it move into your next set of campaigns. From there, writing the next round is a copy-and-paste job, plus your own take.

## Loop 4: Split test and lift reply rate

This is the hillclimb. It runs on a number, not a date: every 1,000 sends, with at least 48 hours between tests. Each 1,000-send snapshot is one round. Each round tests one change. It has two tracks.

**Track one: campaigns with no clear winner.** If a campaign is losing hard, turn it off. Isolate the winning offers. Then mine the replies for the next split test. The copy changes I test:

1. Pull an objection out of the replies and handle it in the copy before the prospect raises it.
2. Add social proof.
3. Make the call to action softer or harder, and more or less value-driven.

All three draw on the replies and the data stored in the client's GitHub. The campaign manager approves updates. Anything bigger than a small reply-rate tweak gets flagged to them, not applied.

**Track two: the reply-rate loop.** This is for winning campaigns you've already scaled up. You get far less approval to test their copy, so the goal is narrow: lift reply rate, on 1,000-send snapshots, with 48 hours between tests. The tests are picked on purpose:

1. Change the subject lines completely and remove a recurring keyword.
2. Remove the signature, or add one.
3. Change the signature entirely.
4. Send only the offer.
5. Add new personal variables you can pull easily from their website.
6. Write seven very different versions of the same offer. Change the tone and the wording. Then see if interested leads per contact hold or go up.

**The guardrail that matters most:** never change how the core offer is presented. Change only what's around it. Every time, compare the original copy to the new copy, and have three subagents agree the offer hasn't changed. I run those checks on a small, cheap model, since the question is narrow.

**Keep rule.** This borrows the held-out idea from the article. Split the same audience at random into a learning slice and a held-out slice. In each slice, randomly give people the new copy or the unchanged current copy, and send both at the same time. Keep the change only if the new copy beats the current copy in both slices. If it wins the learning slice but not the held-out one, roll it back. This part is my own adaptation, so size the slices to your volume. The earlier 1,000-send baseline is a starting point. It isn't what you compare against to keep a change. And watch the noise: a gain only counts if it's bigger than the normal swing from run to run.

**Decision rule.** Compare against the current-copy group sent at the same time in each slice. Interested leads per contact has to hold or go up, and reply rate has to rise. Interest rate comes second. Never buy more replies if it means you need more contacts for each engaged lead.

**Approvals.** Keep it simple. The agent shows current copy next to new copy in Slack, and once you approve, a person launches the next campaign test.

**Spend.** Most tests shouldn't need more spend. Only raise it when performance drops hard enough that it's urgent.

## The four loops side by side

* **1. Refill**: Trigger: A winning, non-trigger-based campaign; Decision rule: Winner by interest rate; test one persona or one objection; Guardrail: Exclude all existing campaign contacts; recheck eligibility and get approval before loading or release; follow the contract file
* **2. Rerun**: Trigger: 1,000 eligible leads with confirmed employment, 30+ days past last contact; Decision rule: Rerun at the threshold; test very different copy; Guardrail: Recheck eligibility and employment; wait if fewer than 1,000 remain; get approval before loading or release
* **3. Weekly learnings**: Trigger: Weekly; Decision rule: Find patterns across campaigns and company research; Guardrail: Share only patterns and counts in the private channel; a person decides which learnings graduate
* **4. Split test and reply rate**: Trigger: Every 1,000 sends, 48 hours apart; Decision rule: Keep only if new copy beats concurrent current copy in both slices, with interested leads per contact holding or improving and reply rate rising; Guardrail: The core offer never changes; three subagents confirm; Slack approval; no extra spend unless urgent

## What to do first

1. Pick one loop. If you have a winning campaign, start with Loop 4, track two. It needs the least setup.
2. Write its six pieces from the table above, in plain sentences.
3. Pick the number that triggers it, such as 1,000 sends, and the minimum gap between runs, such as 48 hours.
4. Write the guardrail as a rule an agent can check, such as "the offer sentence does not change."
5. Decide where approvals happen. Slack is enough. Any place where you see old and new copy side by side works.
6. Run it once by hand with the agent. Read what it proposes. Only then put it on a schedule.
7. After four weeks, read the learnings doc and keep only what you'd act on.

## Agent prompt

Paste this into your agent. Fill in the brackets first.

Copy

```
Design one marketing loop for me. Do not run anything yet. Return a one-page design with these six sections, then wait for my approval.

My context:
- What I sell and to whom: [one sentence]
- The campaign or channel this loop will work on: [name]
- Where the data lives: [sending platform, CRM, GitHub repo, spreadsheet]
- Where I approve changes: [Slack channel or email]

Design the loop with:
1. Trigger: a cadence (for example weekly) or a number (for example every 1,000 sends), plus a minimum gap between runs.
2. Inputs: the exact data to read, and where each piece comes from.
3. Decision rule: the exact condition for acting, and the exact condition for doing nothing.
4. Action: what the agent drafts or changes. List what it may NOT change. The core offer is never changed.
5. Check: how the agent proves the change is safe before I see it. Use a second pass that compares the old version to the new one.
6. Graduation: what carries into the next round, and what gets thrown away.

Rules: keep it as simple as possible. Flag anything that needs spend or that changes the offer, and ask me before doing it. Show current copy next to new copy for every proposed change. No client names or private data in anything you write.
```

**Done when:** you have one loop with all six pieces written down, a guardrail an agent can check, and a named place where you approve changes.

### Proof-First Trial

Lesson id 426c6f8f44. Source: https://www.skool.com/legion/classroom/80defe3a?md=57884bfa1f6f498f9f2d883b52a832b4

Outcome: Who this is for: an agency that keeps losing deals to "we're talking to two other agencies" or "we got burned last time."

**Who this is for:** an agency that keeps losing deals to "we're talking to two other agencies" or "we got burned last time."

Stop pitching. Run the work for free, small and fast, and agree the paid next step before you start. I use [Sell it](#/l/b11f1dd926) to decide when a trial fits and set the signed benchmark and automatic paid-conversion terms. This page covers the trial's delivery setup.

We built our free trial as a one-email test on about 5,000 contacts over one week. The free trial is the foot in the door for the paid sprint.

## Which track are you in?

* **Track A: under $30k a month** - when a trial fits, you run it yourself and show replies instead of a deck.
* **Track B: $30k a month and up** - every trial costs delivery time. The scoring step decides who gets one, and an operator runs the checklist.

Rough guide: at about $5k a client, $30k a month is about 6 clients. The split is at the bottom of the page.

## The system

1. **Fix the trial size before the workshop and don't move it.** Ours, when warmed capacity allows:
   * about 5,000 contacts
   * one email, no follow-ups, plain text, open tracking off
   * 5 business days, about 1,000 a day
   * launch on Mondays only, so replies land in a full work week
   * the goal is 1-2 meetings, not volumeOne email on purpose. The trial tests the offer, not a nurture sequence. If warmed capacity is short, lower the daily target and total contacts before you agree the paid step.
2. **Run it on throwaway infrastructure you own.** Never the prospect's domain. Never your client sending account. We use a second, separate sending workspace, old domains we already own, and fresh mailboxes. No `.info` domains - deliverability tanks on them. Check SPF, DKIM, and DMARC pass, and that nothing is blacklisted. Launch only with mailboxes that have finished 21 days of warming. At the hard cap of 15 sends each, 1,000 sends a day needs at least 67 warmed mailboxes. Use the lower live-day caps from [Sending Capacity](#/l/3204c25f9c) when setting the actual target. If warmed capacity cannot cover it, lower the daily target before launch.
3. **Send only to contacts on Google-hosted email.** Skip the rest for the trial. You want one clean shot, not a fight with every spam filter.
4. **Keep the apply form short.** Ask: name, work email, company, website, what they sell, who they target, rough market size, typical customer deal value, are they doing outbound now, can they share CRM data or call recordings, do they need to approve every email, and a yes to a kickoff workshop in the first 2 weeks. Don't ask for domains, sender names, or billing. That's onboarding, not a trial.
5. **Research and route every applicant before anyone books.** Run one research check on their website. Apply the [Fit Gate](#/l/baa34f09f2) market and other non-deal hard declines first. A market under the 5,000-8,000-account standard floor fails unless it has at least 3,000 accounts, a $50k+ deal, and a hand-picked list. Then check self-serve fit and score the rest. Low-ticket SaaS or huge-market applicants who clear the other gates reach scoring. Route to one of four outcomes:
   * **B2C, a banned vertical, a failed market gate, or another non-deal hard decline** - a polite decline into your community or email list
   * **Deal under $2,000, not SaaS, and no huge market** - a self-serve install, not done-for-you
   * **70 or more after those checks** - the booking link opens right away for the workshop
   * **50-69 after those checks** - "we'll review and get back to you within 24 hours"
   * **Under 50 after those checks** - a polite decline into your community or email list
6. **Run the workshop before you send.** Use the [offer-clarity workshop](#/l/b11f1dd926) for the benchmark and signed paid terms. Then agree the deal: "If we hit X, you start paid," under the signed agreement. Lock the market and the one email's angle. Only open the shared Slack channel once you've green-lit the campaign.
7. **Run the week in the open.** Forward only interested replies and genuine questions to the shared channel as they land. The agency handles all other replies, including opt-outs, hostile replies, out-of-office messages, and bounces. Give the applicant counts of those other replies only in the daily summary. Track sent, delivered, replies, and positive replies each day. Watch bounces in the first hour on Monday and pause if they spike.
8. **Recap, debrief, tear down.** Follow [wrap and report](#/l/b11f1dd926) for the paid start and the unmet-benchmark outcome. The recap covers sends, deliverability, reply rate, positives and meetings booked. Debrief what the replies say about their offer and market, then delete the trial mailboxes and domains so nothing lingers.

## Show me

Here's one we posted about publicly: a trial where we were going head to head with another agency for the full contract.

**Step 1-3:** our side ran the standard setup. About 5,000 contacts, one week, neutral domains we owned, Google-hosted contacts only. The goal was 1-2 meetings.

**What the other agency did:** they sent the client itself a cold email about the client's own offer. So the client got prospected by the agency trying to win them, with their own pitch.

**Why it matters:** in a head-to-head trial the buyer sees both agencies' actual work. One email to the wrong person ends it. The bar for winning is "run a clean, targeted send." That's what steps 2-3 protect.

**Where it lives now:** the trial is a funnel. The short form, the research run, the scoring, and the four outcomes in step 5. It runs in test mode today, and the score rules are still a placeholder we are filling in.

The result of that specific deal isn't in our records, so I won't give you one. The part to copy is the setup: small, fast, on your own throwaway domains, with the paid step agreed up front.

## The whole system

Copy

```
flowchart TD
    A[Prospect applies<br/>short form, no domains or billing] --> R[One research run<br/>on their website]
    R --> G{Hard gates pass?<br/>market floor or 3k+ accounts<br/>and $50k+ hand-picked deal?<br/>no B2C, banned or other non-deal decline?}
    G -->|Fails| CM[Polite decline<br/>community or email list]
    G -->|Passes| SF{Deal under $2,000,<br/>not SaaS, and<br/>no huge market?}
    SF -->|Yes| SS[Self-serve install<br/>not done-for-you]
    SF -->|No| SC{Score}
    SC -->|Under 50| CM
    SC -->|50-69| MR[Manual review<br/>answer in 24 hours]
    MR -->|Good| CAP
    MR -->|Not now| CM
    SC -->|70 or more| CAP[Count mailboxes warmed 21 days<br/>set daily target within live cap<br/>lower trial size if needed]
    CAP --> WS[Kickoff workshop<br/>agree what good looks like]
    WS --> PC[Use the workshop in Sell it<br/>for signed benchmark and paid terms]
    PC --> LK[Lock the market<br/>and the one email's angle]
    LK --> SL[Open the shared channel<br/>only once green-lit]
    SL --> INF[Throwaway setup<br/>second workspace / old domains we own /<br/>no .info / fresh mailboxes]
    INF --> CK[Checks: SPF DKIM DMARC pass<br/>not blacklisted / list deduped /<br/>21-day warmup and capacity ready]
    CK --> MON[Launch Monday<br/>agreed daily target, one email,<br/>Google-hosted contacts only]
    MON --> BH{Bounces spike<br/>in hour one?}
    BH -->|Yes| PZ[Pause, fix list or domain]
    PZ --> MON
    BH -->|No| WK[All week: share interested replies<br/>and genuine questions only]
    WK --> PRIVATE[Agency handles all other replies<br/>daily summary gives their counts only]
    PRIVATE --> CONV[Follow wrap and report in Sell it<br/>for paid start or unmet benchmark]
    CONV --> FR[Friday recap<br/>sends, deliverability, replies, meetings]
    FR --> DB[Debrief call<br/>what the replies say]
    DB --> TDN[Tear down trial<br/>mailboxes and domains]
```

## What good looks like

* Nobody below your score line ever reaches your calendar.
* Every trial follows the [workshop's signed terms](#/l/b11f1dd926) before the first email sends.
* The applicant sees interested replies and genuine questions live, so the debrief is about their market, not your process.
* Trial infrastructure is gone by the next Monday.

## The common mistake

Running the trial with no paid step agreed.

You do a week of free work, it goes well, and then the buyer "needs to think about it." Agree what good looks like and what happens next, on the workshop, before you send anything.

The other one: running it on infrastructure you care about. Trial sends go to cold lists you didn't build for a client. Keep them far away from client sending.

## Under 30k / over 30k

**Track A: under $30k a month**

* Check [when to use a trial](#/l/b11f1dd926) before offering one.
* Run steps 1-8 by hand. A form and a spreadsheet are enough to start.
* Decide how many trials you can run at once and still deliver for paying clients. Monday-only launches help you keep the count honest.
* Fit still matters. (See [Fit Gate](#/l/baa34f09f2).)

**Track B: $30k a month and up**

* Every free trial now costs delivery time someone else could spend on a paying client. The scoring step is what keeps that cost down.
* Hand the go-live checklist in steps 2, 7, and 8 to an operator. You keep the workshop and the debrief.
* Track trial-to-paid as its own line on your scorecard. (See [Agency Scorecard](#/l/1eb21fce83).)
* Once they pay, onboarding is its own system. (See Agency Ops.)

## Tools (use what you have)

* **Apply form and storage**: What we use: A small React form writing to Supabase; Other options: Tally, Typeform, Airtable, a Google Form
* **Research and score each applicant**: What we use: A Claude research run plus a scoring step; Other options: Any LLM your agent runs on, Clay
* **Confirmation email**: What we use: Resend; Other options: Postmark, SendGrid
* **Send the trial, kept apart from client sending**: What we use: A second EmailBison workspace; Other options: A separate Instantly or Smartlead workspace
* **Trial mailboxes**: What we use: Inbox Kit; Other options: Zapmail, Hypertide, Scaled Mail
* **Interested replies and genuine questions to the applicant**: What we use: A filtered Slack Connect channel per trial; Other options: A filtered Teams channel or shared inbox

Want it on your own stack? Feed the API docs of these tools - or the ones you already pay for - straight into your agent and tell it to rebuild the form, research, and scoring on your setup. That works.

## Ships with

**Free-trial intake funnel** (container coming) - a landing page and short apply form that stores each applicant, runs one research pass on their website, scores them, routes them to one of the four outcomes, and sends a confirmation. You set the score rules and the gates.

**Trial go-live checklist** (template coming) - the before-Monday, launch-day, during-the-week, and wrap-up checks from steps 2, 7, and 8.

Related: Agency Scaling Systems index - [Fit Gate](#/l/baa34f09f2) - Pricing Ladder - [Sending Capacity](#/l/3204c25f9c)

### Sales Calls

Lesson id 39e61ab904. Source: https://www.skool.com/legion/classroom/80defe3a?md=5424d84950fc439dac9664cc7fa5b6fa

Outcome: Who this is for: any agency owner who books discovery calls and wants more of them to close - and wants the next closer to run them the same way.

**Who this is for:** any agency owner who books discovery calls and wants more of them to close - and wants the next closer to run them the same way.

Qualify, then find the gap, then show the process, then do the ROI math, then give the price. Never flip that order.

Then score every call against the same card, so you know which part slipped.

This page is discovery and call scoring only. Proposals live in Agency Ops. One rule from there applies to every call: never email a proposal. You present it live, on a call.

## Which track are you in?

* **Track A: under $30k a month** - you are the closer. You prep, run the call and score yourself after.
* **Track B: $30k a month and up** - the sequence becomes the script a closer is trained on, and the scorecard is how you coach them without sitting in on every call.

Same steps. The split is at the bottom of the page.

## The system

1. **Prep before every call.** Pull your email thread with them, any old call recording, their site and LinkedIn, and one case study that matches. Write down:
   * their likely buyer type (step 2)
   * your guesses at the cause - list, offer, copy, follow-up, deliverability - as questions, not verdicts
   * a "do not pitch" list: feature lists, tool stacks, package menusFind one line in their own words you can open with. A post they wrote beats anything you'd say.Send a short VSL before the call. They forward it to their partners, so anyone else with a say shows up briefed. For a two-call close, send a second short VSL before call two that handles the common objections. Only an offer where the math does the selling closes on one call.
2. **Spot the buyer type early.** Six types:
   * **Agency or GTM founder** - asks "how does it work?" Go deep on the process.
   * **Burned by an agency** - first sentence is the failure. Ask exactly what the last vendor did - angles, volume, engaged leads per contact - then diagnose it.
   * **Missing the boss** - "I'd have to run it by..." Stop the full pitch. Book the second call with the decider before you hang up, and send the VSL so they arrive briefed. If they ask you to just send a proposal, the answer is the second call.
   * **Pre-revenue on a fundraise clock** - pitch speed of learning, not meetings.
   * **Technical vs business** - technical wants the mechanism, business wants proof first.
   * **Exploring** - 20 minutes max. Find the milestone that would change things and set a date to talk again.
3. **Minutes 0-5: the gates.** Ask:
   * "Who else needs to be in this conversation before you make a decision?"
   * "Is the business funding this, or are you exploring personally?"
   * "What does your outreach look like now, and how many engaged leads does it get per contact?"
4. **Minutes 5-15: pain and ROI setup.** Ask:
   * average deal size, margin, and close rate on qualified outbound calls - ask by minute 8-10; if they only know an inbound or blended rate, ask for a cold-call estimate
   * what they tried before - angles, volume, engaged leads per contact
   * "If you went after this market in the next 60 days, what would stop you?"
   * "What's the one thing clients tell you is different - the oh-wow moment?"
5. **Minutes 15-30: they take part.** Ask what company they're "the X of" in their words. Show 2 live emails - this is a must. After each one: "What did that make you think of?" Then do a live data pull in their market, one ICP slice, on the call.
6. **Minutes 30-45: close or anchor.** Ask: "Is this something you're looking to start right away?" Then: "Before I share what we charge -" and run the ROI math. Multiply their deal size, margin, and outbound close rate, then compare it with your planned cost per qualified call. If the outbound rate or another input is unknown, mark it EMPTY. If the math shows no return, don't offer the engagement. Price comes after a passing check. If the call drifted into free advice, stop at 45 minutes and return to this check before naming the monthly price.
7. **Their words, or it didn't happen.** After the call, write down only what they said. Anything they didn't say stays marked EMPTY. Don't fill gaps with guesses.
8. **Set honest expectations.** If they ask what to expect, the range we give before close is 50-100 engaged leads a month, adjusted for their market. That's the number we're judged on. As context only: 3-7% human replies as a share of sends, and 10-25% of human replies positive.
9. **Score the call.** Each part out of 10, with a fix for every miss:
   * **Gap opening** - opened with a question, not a pitch. Zero description of your service in the first 5 minutes.
   * **Pain surfacing** - 2-3 follow-ups after the first pain. At least one of "What's that costing you?", "How long has that been going on?", "What have you tried?"
   * **Outcome connection** - repeated their pain back in their words, and they said "yes, that's it" before you described the service.
   * **Qualification** - budget, authority and timing (30-60 days) all asked out loud, even when the call felt warm.
   * **Talk ratio** - they talked about twice as much as you. No monologue over 2 minutes. At least 2 real pauses.
10. **Fix one thing per call.** Take the lowest score and change that one thing next call.

## Show me

Here's a discovery call we ran with a mid-size SEO agency with a big client base.

**Step 1 - prep:** the booking form gave their client lifetime value and the size of their sales team. We marked both "not confirmed."

Our opener was a public post of his that made our argument for us.

Our do-not list:

* no case study names before he names one
* no price before a confirmed gap
* no diagnosing for him

**Step 2 - buyer type:** agency founder until proven otherwise. A co-founder might be the missing decider, so that question went in the first 5 minutes.

**Steps 3-4 - gates and pain:** in his words:

* a goal to double the client base - "a very aggressive goal"
* his plan needed roughly 2.5-3.5 times as many new clients a month as he was actually landing
* SEO was the main source but swung hard month to month; paid social leads didn't qualify; search ads were better but expensive and didn't scale
* they'd tried founder-led and DIY cold outreach the hard way
* he knew his close rate on qualified leads, and he warned cold leads would likely close at roughly 40-60% of that

**Step 6 - the gap before the price:** his current channels couldn't scale to the double. The proof target we set: a steady number of new clients a month from outbound by day 90, at the clip his own plan needed. We compared his lifetime value with our monthly fee before naming the price. That comparison alone does not prove a return without his margin and a cost per qualified call.

**Step 7 - EMPTY:** close rate by channel, budget, start date, whether the co-founder decides. He never said them, so they stayed blank.

What happened next is a proposal, presented live on a call, and that part lives in Agency Ops.

The part to copy is the gap. It was built from his numbers, not ours.

## The whole system

Copy

```
flowchart TD
    BK[Call booked] --> PREP[Prep file<br/>email thread / old recording /<br/>site + LinkedIn / matching case study]
    PREP --> OPEN[One opener line<br/>in their own words]
    PREP --> DNP[Do-not-pitch list<br/>features / tools / packages]
    PREP --> BT{Likely buyer type}
    BT --> T1[Agency or GTM founder<br/>go deep on process]
    BT --> T2[Burned by an agency<br/>diagnose the last vendor]
    BT --> T3[Missing the boss<br/>book the decider call]
    BT --> T4[Pre-revenue<br/>speed of learning]
    BT --> T5[Technical vs business<br/>mechanism vs proof]
    BT --> T6[Exploring<br/>20 min, set a milestone]
    T1 --> G
    T2 --> G
    T3 --> G
    T4 --> G
    T5 --> G
    T6 --> G
    G[Min 0-5 gates<br/>who decides / who funds /<br/>current engaged leads per contact] --> PN[Min 5-15 pain + ROI setup<br/>deal size + margin + outbound close rate by min 8-10 /<br/>what they tried / what stops them / oh-wow]
    PN --> PART[Min 15-30 they take part<br/>X-of-Y in their words /<br/>2 live emails / live data pull]
    PART --> GAP{Gap confirmed<br/>in their words?}
    GAP -->|No| EMP[Mark EMPTY<br/>book follow-up]
    GAP -->|Yes| ROI[Min 30-45 ROI math<br/>deal size x margin x outbound close rate<br/>vs planned cost per qualified call]
    ROI --> INPUT{All ROI inputs known?}
    INPUT -->|No| EMP
    INPUT -->|Yes| RETURN{Expected profit<br/>above cost per call?}
    RETURN -->|No| DECLINE[No managed offer]
    RETURN -->|Yes| PR[Then the price]
    PR --> NEXT[Proposal presented live<br/>never emailed<br/>see Agency Ops]
    NEXT --> REC[Recording + transcript]
    EMP --> REC
    DECLINE --> REC
    REC --> SC[Score 5 parts out of 10<br/>gap opening / pain / outcome link /<br/>budget-authority-timing / talk ratio]
    SC --> LOW[Lowest score]
    LOW --> FIX[One fix for the next call]
    FIX --> BK
```

## What good looks like

* Every call has a prep file, written before the call, with a do-not-pitch list.
* You ask for deal size, margin, and an outbound close rate by minute 10. Missing numbers stay EMPTY.
* The price never comes up before the ROI math.
* After the call, every number in your notes is one they said. The rest says EMPTY.
* Your scorecards trend up on the part you picked to fix.

## The common mistake

Pitching before they've said their problem.

"Let me tell you about us" in minute two kills the call. They haven't told you anything yet, so you're guessing at what to pitch. Ask, wait, and let them fill the silence.

The other one: skipping qualification because the call feels warm. A great call with someone who can't decide is a free consult.

## Under 30k / over 30k

**Track A: under $30k a month**

* You are the closer. Fill the prep file yourself before every call.
* Record every call and score it the same day. Pick one fix for the next call.
* If your case studies are thin, the live emails and the live data pull do more of the work. Never skip them.

**Track B: $30k a month and up**

* Write steps 1-8 down as the closer's script. Train new closers on it before they take a call. (How: [SOP to Command](#/l/22662f6f52).)
* Every call gets scored automatically. You read the scorecards, not the transcripts.
* Coach on the lowest score per rep each week. One fix at a time.
* The prep file is the handoff. Whoever runs the call next reads it first.
* Keep closing and delivery as separate jobs. The closer sells. Delivery runs the work after the deal is signed.

## Tools (use what you have)

Every tool here does one job. Swap any of them.

* **Record and transcribe the call**: What we use: Fireflies; Other options: Gong, Fathom, Otter
* **Score the call against the card**: What we use: A Claude skill that pulls the transcript and scores it; Other options: Gong's scorecards, any LLM with the card pasted in
* **Keep the deal record**: What we use: Attio; Other options: HubSpot, Pipedrive, Close
* **Do the live data pull on the call**: What we use: Our list-building tools; Other options: Apollo, Clay, AI Ark

Want it on your own stack? Feed the API docs of these tools - or the platform you already use - into your own agent and tell it to mix and match the prep file and scorecard into your setup. That works.

## Ships with

**Call debrief scorer** (container coming) - tell it which call ("yesterday's call with the SEO agency"). It finds the transcript, you confirm it's the right one, it sorts the call by type and scores a discovery call on the five parts with a coaching fix for every miss. The report saves to a file. Nothing goes to the prospect.

**Discovery prep file** (template coming) - buyer type, the 13 questions in their time boxes, root-cause questions, the do-not-pitch list, the opener line and an EMPTY section for what they haven't said yet.

Related: Agency Scaling Systems index - [Fit Gate](#/l/baa34f09f2) - [Proof-First Trial](#/l/426c6f8f44) - Pricing Ladder

### Sending Capacity

Lesson id 3204c25f9c. Source: https://www.skool.com/legion/classroom/80defe3a?md=64d0e04efe9c4950a52d24b1192d19a9

Outcome: Who this is for: any agency adding clients faster than it's adding inboxes.

**Who this is for:** any agency adding clients faster than it's adding inboxes.

Sending capacity is the ceiling on how many clients you can run. Run out, and every new client eats the inboxes your old clients need.

So buy more than you need, split it into pools, cap every inbox, and always have a warmed backup ready.

## Which track are you in?

* **Track A: under $30k a month** - you set up fresh inboxes for each client and run them yourself. The numbers below keep you safe.
* **Track B: $30k a month and up** - you stop building one setup per client. You run shared pods, and a person or a script watches domain health every day.

$30k a month is about 6 clients at a mid-four-figure retainer. Same rules at both levels. The split is at the bottom.

## The system

1. **Always start with new inboxes.** Never send cold email from a client's existing inboxes or old ones you inherited. New setup means you control everything that happens to it.
2. **Size it for testing.** You want at least 1,000 emails a day on day one. That's what lets you run 4-8 tests a week and find a winner in 1-2 weeks. Lately we've found them in 48 hours.
3. **Size it for the market.** Once you have a winner, plan to reach the whole market every 60-90 days. Count the days you'll actually send in that period. Multiply contacts by planned emails per contact, including follow-ups. Our standard sequence has two emails per contact. Divide by actual sending days, then round up. That's your emails per sending day.
   * Big market, winning offer: send 6 days a week.
   * Small market: send Tuesday to Thursday only.
4. **Buy 2.5-3x what you need.** Then split it into three pools:
   * Primary: 60% of the sending
   * Secondary: 20% of the sending
   * Reserve: 20%, only used when something breaksKeep 20-30% of all your inboxes warming at all times. That's what lets you swap a domain out without your volume dropping.
5. **Cap every inbox.** 15 emails per inbox per day, hard cap. 24 is too high. When an inbox goes live, start at 5 a day, then 12. Don't push volume until you have a campaign that's winning.
6. **Warm for 21 days.** Ramp the warmup every 3 days, from 3 sends a day up to 20. You're looking for 60-80% replies on the warmup emails.
7. **Go Google first.** Over the last full year, Google Workspace has performed about twice as well as Microsoft 365. Buy only a little Microsoft 365, just for diversification, so one provider's filter can't take down the whole campaign. Let your first campaign's numbers tell you what lands best.
8. **Skip the security gateways at first.** Proofpoint, Mimecast and Barracuda-protected inboxes need heavy warming and a proven offer. Open them up later.
9. **Use US IPs only** for cold email.
10. **Check domain health every day, with an outside tool.** Don't trust your sending platform's own numbers on this.
11. **Rotate on the numbers.**
    * Bounce over 5% on a pool: move that pool back to warmup.
    * Spam over 0.3% on a pool: rotate it right away.
    * Overall replies stuck at 1-2% of sends: check your sender names for repeated patterns before you rotate anything. That's usually fingerprinting, not burned domains.
    * A rotated domain gets 2 weeks of rewarming before it goes back in.
12. **Judge a domain against its own good weeks.**
    * The simple rule: a domain under 1% replies gets rotated. It works when you start.
    * As you grow, a fixed cutoff misleads you. A healthy reply rate depends on the offer and the market.
    * Better: take your best domains from a healthy stretch. Use them as the benchmark. Compare each domain to that.
    * Or compare domains sending to the same list. All low? It's the list or the offer. One low? It's that domain.
    * Decide per domain, not per inbox.
13. **Keep bounce low, and blame the list first.**
    * 1.5% is the target to aim under. 2% is the pass line. Over 3% is a warning - look into it. 5% means stop.
    * Local business lists can run 5-6% if the offer is worth it. Rotate harder to absorb it.
    * Skip catch-all emails at first. They hide list problems.
    * The inbox rules we wrote for our own tool: 1 hard bounce pauses the inbox for review, 3 retire it.

## Show me

Here's a team that came to us for a consult. Their sending had stalled, and they wanted to buy new infrastructure.

**The situation:** a winning campaign went quiet after they changed lists, scripts, domains and warmup around the same time. They were rotating domains on a schedule and calling a domain "burned" when it fell under a fixed reply rate.

**Step 12, the benchmark:** we threw out the fixed cutoff. We went back to their own healthy period, took the best domains from it, and compared every current domain to that. Not to the last few weeks, because those had already fallen off a cliff. And we judged each domain, not each inbox, because the real question was "keep this domain or replace it?"

**Step 11, the fingerprint:** very similar subject-line patterns kept showing up across different domains. Even with new body copy, the sending could still look like one sender. So the subject lines got rewritten along with the scripts.

**Step 4, the pools:** they did need new infrastructure. But the strongest current domains kept sending while the new ones warmed up. No gap in volume.

**The order we landed on:**

* write genuinely different scripts first
* keep the strongest domains sending while new ones warm
* compare each domain to its healthy history, and rotate the clear losers

**Result:** the source doesn't report a number after the consult. The lesson is the order. Putting the same email on fresh domains would have burned those too.

## The whole system

Copy

```
flowchart TD
    N[New client or new offer] --> NEW[Always new inboxes<br/>never the client's own]
    NEW --> SZ1[Testing size:<br/>1,000+ emails a day<br/>4-8 tests a week]
    NEW --> SZ2[Market size:<br/>contacts x planned emails per contact<br/>/ actual sending days = daily emails]
    SZ1 --> BUY[Buy 2.5-3x what you need<br/>mostly Google, US IPs]
    SZ2 --> BUY
    BUY --> P1[Primary pool<br/>60% of sends]
    BUY --> P2[Secondary pool<br/>20% of sends]
    BUY --> P3[Reserve pool<br/>20%, only when something breaks]
    BUY --> WU[21-day warmup<br/>3 a day up to 20<br/>60-80% warmup replies]
    WU --> CAP[Go live: 5 a day, then 12<br/>hard cap 15 per inbox]
    CAP --> P1
    P1 --> HC[Daily domain check<br/>outside tool, not the platform]
    P2 --> HC
    HC --> B{Bounce over 5%<br/>on a pool?}
    B -->|Yes| RW[Back to warmup<br/>2-week rewarm]
    HC --> SP{Spam over 0.3%?}
    SP -->|Yes| ROT[Rotate now<br/>reserve steps in]
    HC --> RR{Replies stuck<br/>at 1-2% of sends?}
    RR -->|Yes| FP[Check sender names<br/>and subject patterns first]
    HC --> DM{Domain vs its own<br/>best weeks, or vs<br/>siblings on same list}
    DM -->|All domains low| LO[List or offer problem<br/>not infrastructure]
    DM -->|One domain low| ROT
    ROT --> P3
    RW --> WU
    P3 --> P1
    HC --> BL{Bounce over 3%?}
    BL -->|Yes| LST[Check the list first]
    BUY -.->|Track B| TRB[Pod:<br/>one workspace,<br/>up to about 5 clients,<br/>each inbox tagged by client]
```

## What good looks like

* You always have warmed inboxes ready that aren't sending yet.
* No inbox sends more than 15 emails a day.
* Every rotation has a reason you can point to: bounce, spam, or a domain that's behind its own best weeks.
* A new client can start testing in days, because the reserve is already warm.

## The common mistake

Buying exactly what you need. The first time a domain goes bad, you have nothing warm to swap in, and the campaign drops while you wait 21 days.

The other one: putting volume on a campaign that isn't winning yet. That burns inboxes on an offer nobody wanted.

## Under 30k / over 30k

**Track A: under $30k a month**

* One fresh setup per client is fine. Keep it simple.
* Do the daily check yourself. 5 minutes, one outside tool.
* Use the simple rotation rules (step 11 and the 1% rule). You don't need the benchmark method yet.
* Made-up example: you need 1,000 emails a day at 12 per inbox. That's about 84 inboxes sending. Buy 2.5-3x, so about 210-250 inboxes. At 2 inboxes per domain, that's about 105-125 domains.

**Track B: $30k a month and up**

* Move to pods. A pod is one sending workspace plus its domains and inboxes, serving up to about 5 clients. Every inbox is tagged with the client it's sending for.
* The inboxes belong to the agency. A client is an assignment. Moving a client between pods should be a tag change, not a rebuild.
* Own the blocklist yourself. In a shared pod, one client's blocklist on the platform can block that company for every client in the pod.
* Automate the domain check. Benchmark each domain against its own best weeks, and have it post only the domains that need a decision. A person still makes the rotate call.
* Track spare warmed capacity on your scorecard. (See [Agency Scorecard](#/l/1eb21fce83).)

## Tools (use what you have)

Every tool here does one job. Swap any of them.

* **Buy domains**: What we use: Porkbun, Spaceship; Other options: Namecheap, Cloudflare Registrar
* **Set up Google and Microsoft inboxes**: What we use: Zapmail; Other options: Scaled Mail, Mailforge, Inframail
* **Bigger sending once an offer wins**: What we use: Hypertide (Azure); Other options: More Google and Microsoft inboxes, Infraforge
* **Send, cap and warm**: What we use: EmailBison; Other options: Instantly, Smartlead
* **Check blacklists, plus a quick per-provider placement picture (backup only)**: What we use: MX Toolbox, EmailGuard; Other options: GlockApps, MailReach
* **Watch domain health daily**: What we use: A script that compares each domain and posts only problems; Other options: Your sender's analytics plus a daily sheet

Want it on your own stack? Feed the API docs of these tools - or the platform you already use - into your agent and tell it to apply steps 4-13 on your setup. It can mix and match them for you.

## Ships with

**Domain health watch** (container coming) - runs every day. It pulls reply, bounce and spam numbers per domain, compares each domain to its own best weeks and to sibling domains on the same list, and posts only the domains that need a call: rotate, rewarm, or check the list. It never rotates anything by itself.

**Capacity calculator** (template coming) - enter your clients, their market sizes, planned emails per contact, actual sending days and your daily cap. It gives you inboxes to buy, domains, pool split and how many must be warming at any time.

Related: Agency Scaling Systems index - [Weekly Rhythm](#/l/7f3f424d49) - [Test, Kill, Scale](#/l/497a50ad1d) - [Stack by Stage](#/l/e852968419)

### Signal Campaigns

Lesson id e30a5f74c3. Source: https://www.skool.com/legion/classroom/80defe3a?md=0976fb2d24d34e6fa4bb828d90c0a764

Outcome: Who this is for: an agency at $30k a month or more whose new-client flow still depends on the founder remembering to send.

**Who this is for:** an agency at $30k a month or more whose new-client flow still depends on the founder remembering to send.

Make your own pipeline run every day without you.

Pick one or two signals that mean "this company needs us now," have a scheduled job pull them daily, and send a short value-first email to the right person. We run LeadGrow as one of our own clients this way.

## Which track are you in?

* **Track A: under $30k a month** - skip this page for now. A signal pipeline takes real build time and a few paid data sources, and it needs a winning message to automate. Do this instead: run [Lookalike Outbound](#/l/578378f93e) off your best client, use the signals in Agency Outbound Lessons by hand, and come back once one angle is clearly winning.
* **Track B: $30k a month and up** - this is your page. You have a message that works, someone who can own a pipeline, and enough clients that a slow month hurts.

Rough guide: at about $5k a client, $30k a month is about 6 clients.

## The system

1. **Pick one or two signals on your own buyer.** A signal is something a company did that says it needs you now. The ones from our playbooks:
   * **hiring** - a job post is budget already committed to a problem
   * **engagement** - people reacting to and commenting on posts by 15-30 creators in your space
   * **new leader** - a new VP or C-level in their first 90 days
   * **competitor shoppers** - people already looking at 3-8 of your competitors
   * **tech stack** - tools on their site that show a gap you fill
   * **website visitors** - reach out within 48 hoursOur published playbook figures claim 2-5x the reply or meeting rate of plain cold email, depending on the signal. Treat that as a starting point, and let your own tests decide.
2. **Write your disqualifiers into the pipeline.** Ours: a customer worth under $2K, buying by committee, "set it and forget it" vendor shopping, and an unproven offer or no revenue yet. Every row that hits one is dropped before anyone pays for an email. (Your full gate: [Fit Gate](#/l/baa34f09f2).)
3. **Read the whole job post, not just the title.** For hiring signals, cast a wide title net, then mine the description for the tools and words your buyer uses. A RevOps job that names the tools you work with counts, even with the wrong title.
4. **Email the person who owns the problem.** For a hiring signal, that's the hiring leader, not the person being hired. For an engagement signal, it's the person who engaged.
5. **Companies first, emails last.** This order saves you money:
   1. pull the signal (people or job posts)
   2. dedupe down to unique companies
   3. fill in the missing company info: domain, size, industry
   4. qualify each company against your buyer and disqualifiers
   5. keep only the people at companies that passed
   6. only now find and check emails, free sources first, then paid
   7. segment, write, and route to your sender
6. **Offer a free asset, delivered on reply.** No link in the email body. A link can fail a plain-text deliverability check. Pitch the asset, and send it when they reply. Open on the exact signal: their job post, or the creator's post they reacted to.
7. **Gate every paid step.** Before any paid data pull, show the cost per run and get a yes. Drop contacts behind strict corporate security filters at upload. Always suppress existing customers, live threads, and do-not-contact lists. For a brand-new data source, test 50 records and 20 emails before you build on it.
8. **Build it on your laptop first, then put it on a schedule.** Run the whole chain locally on a small slice. Check fill rates and spend. Only then move it to a daily scheduled job. Ours run every morning, two hours apart.
9. **Give every workflow an off switch.** Keep a small table that lists each workflow and whether it's on. Every run checks it first and exits in about a second if it's paused. If the table can't be read, the run stops and sends nothing until it can. That way you can pause one workflow in 30 seconds without redeploying anything.
10. **A human approves the first send.** Then start slow: about 5 a day per inbox, then 12, and never over 15. Scale only once a version is winning. (See [Sending Capacity](#/l/3204c25f9c).)
11. **Check cost and throughput weekly.** A small dashboard showing schedules, on/off status, 7-day throughput, and spend is enough.

## Show me

Here's our own setup. LeadGrow is the client.

**Step 1 - signals:** two always-on chains. Chain A pulls companies hiring GTM engineers every morning. Chain B pulls people engaging with Claude-Code-for-GTM posts from a set of 9 hand-picked creators.

**Step 2 - disqualifiers:** the four in step 2 above, written into the buyer profile.

**Step 3 - job posts:** the title net covers GTM engineer, RevOps engineer, growth engineer, marketing ops engineer, and more. Then the job text is mined for the tools our buyers use.

**Step 4 - who:** for Chain A, the sales, RevOps, or growth leader at the company, or the founder at small companies. For Chain B, the person who engaged.

**Step 5 - companies first:** we got this wrong the first time. Our first test run jumped straight to finding emails. We rebuilt it company-first and checked it on 18 test rows. They came down to 8 companies. In that dry run 2 qualified, so only 5 of the 18 people would have reached the paid email step.

**Step 6 - free asset:** a free 12-hour course, already watched by 4,000+ people. No link in the email. It's sent when they reply.

**Step 7 - gates:** the engagement pull is a paid people pull, so it waited on a cost check. Our first probe on one creator's post cost a fraction of a credit, and all 10 people who reacted were a close fit for our buyer.

**Step 9 - off switch:** each chain checks its row in the on/off table before it runs.

**Where it is today:** both chains are scheduled daily. We don't have reply numbers to share yet, so I'm not giving you any.

## The whole system

Copy

```
flowchart TD
    SW[(On/off table<br/>one row per workflow)] -.checked first.-> READ
    CR[Daily schedule<br/>morning run] --> READ{Table readable?}
    READ -->|No| STOP[Stop<br/>send nothing]
    READ -->|Yes| RUN{Workflow on?}
    RUN -->|Paused| EXIT[Exit in about 1 second]
    RUN -->|On| SIG
    subgraph Signals
      SH[Hiring<br/>job posts, full text mined]
      SE[Engagement<br/>reactors and commenters<br/>on 15-30 creators]
      SN[New leader<br/>first 90 days]
      SC[Competitor shoppers]
    end
    SIG[Pull today's signals] --> SH
    SIG --> SE
    SIG --> SN
    SIG --> SC
    SH --> DD[Dedupe to unique companies]
    SE --> DD
    SN --> DD
    SC --> DD
    DD --> CF[Fill company info<br/>domain / size / industry]
    CF --> Q{Qualify company<br/>buyer fit + disqualifiers}
    Q -->|Fail| DROP[Drop before<br/>any email spend]
    Q -->|Pass| PP[Keep people at<br/>passing companies only]
    PP --> WHO[Pick the owner of the problem<br/>hiring leader, or the engager]
    WHO --> CG{Paid step?<br/>cost shown and approved}
    CG -->|Not approved| HOLD[Hold]
    CG -->|Approved| EW[Email waterfall<br/>free first, then paid tiers<br/>then verify]
    EW --> SUP[Suppress customers / live threads /<br/>do-not-contact / security filters]
    SUP --> CP[Copy opens on the signal<br/>free asset on reply, no link]
    CP --> FG{First send ever?}
    FG -->|Yes| HG[Human launch approval]
    FG -->|No| SEND
    HG --> SEND[Sender<br/>5 a day per inbox, then 12<br/>never over 15]
    SEND --> REP[Reply comes in]
    REP --> AS[Send the free asset]
    SEND --> WK[Weekly: cost / throughput /<br/>replies per signal]
    WK -->|Signal not paying| OFF[Flip it off in the table]
    OFF --> SW
```

## What good looks like

* New prospects land in your sender every weekday whether or not you touched anything.
* You never pay for an email at a company that fails your buyer check.
* Any single workflow can be paused in under a minute, with no deploy.
* You can name the cost per run and the replies per signal for each chain.

## The common mistake

Finding emails first.

It's the obvious order: get the people, get their emails, then filter. You end up paying to find emails for people at companies you were always going to drop. Qualify the company first. We made this exact mistake on our first test run.

The other one: automating a message that hasn't won yet. Automation makes a losing email lose every day. Win by hand first.

## Tools (use what you have)

* **Run the schedule and retries**: What we use: Trigger.dev; Other options: Inngest, n8n for fixed flows, a plain cron job
* **Pull job posts**: What we use: Harvest jobs API; Other options: TheirStack, Coresignal, a Google Search API on RapidAPI running job-board dorks
* **Pull people engaging with posts**: What we use: Harvest LinkedIn API; Other options: Trigify, Teamfluence, PhantomBuster
* **Fill in company info**: What we use: Clay's fill-missing-info flow, AI Ark as needed; Other options: Apollo, Ocean.io, a homepage scrape
* **Find and verify emails**: What we use: Our waterfall: homepage first, then paid finders, then MillionVerifier; Other options: Prospeo, LeadMagic, FullEnrich, NeverBounce
* **Hold the on/off table**: What we use: Supabase; Other options: Airtable, Postgres, a Google Sheet for a first version
* **Send**: What we use: EmailBison; Other options: Instantly, Smartlead

Want it on your own stack? Feed the API docs of these tools - or the ones you already pay for - straight into your agent and tell it to rebuild the chain in step 5 on your setup. That works.

## Ships with

**Hiring-signal chain** (container coming) - a daily job-post pull for the roles you name, full-text mined for your keywords, then company fill, qualify, people at passing companies, email waterfall, security filter check, and a push to your sender.

**Engagement-signal chain** (container coming) - a daily pull of new reactors and commenters on posts from your creator list, then the same company-first steps.

**Workflow on/off switch** (container coming) - the table, the one-second check every run makes, and a small command to pause or resume one workflow.

Related: Agency Scaling Systems index - Agency Outbound Lessons - [Lookalike Outbound](#/l/578378f93e) - [Sending Capacity](#/l/3204c25f9c)

### SOP to Command

Lesson id 22662f6f52. Source: https://www.skool.com/legion/classroom/80defe3a?md=63dfed8dcb114e65afc5e49f9aa4030c

Outcome: Who this is for: any agency owner who still does the same task by hand every week and wants it to run without them.

**Who this is for:** any agency owner who still does the same task by hand every week and wants it to run without them.

Every skill should be one SOP.

You can't hand off a task you never wrote down. And you can't write down a task you can't do yourself.

So the order matters. Do it by hand, record it, write it down, then build the command and keep improving it.

## Which track are you in?

* **Track A: under $30k a month** - you are building commands for yourself. One task at a time, the most boring one first.
* **Track B: $30k a month and up** - the commands are how new people run the work your way. Every process gets written down before you hire for it.

Same steps. The split is at the bottom of the page.

## The system

1. **Start a friction log today.** Any time a task takes longer than it should or breaks, write one line: what broke, how long it took to fix, the root cause, the fix. Read it once a week. The same thing breaking over and over is your first candidate. (A Slack thread or a doc is fine.)
2. **Pick one task.** Pick the boring one you do every week that pays. Skip the flashy one. Check two things:
   * you can do it without notes
   * you'd notice if the output was wrongIf either is a no, don't systemize it yet. You can't catch a command's mistakes on work you can't check.
3. **Record yourself doing it.** Screen on, talk out loud, step by step. Say why you skip things. Then get the transcript. That recording is the raw material for the skill.
4. **Write the SOP from the recording.** Have your agent draft it, then fix it. Four parts:
   * **Inputs** - what files, data or access it needs
   * **Steps** - in order, as you really do them
   * **Human gate** - the exact spot where a person must accept or reject
   * **Output** - what file it leaves behind, and where
5. **Pick the right format.** Tasks you run start to finish (list processing, qualifying, campaign checks) get a flowchart. Reference stuff (your ICP, messaging, tool notes) gets a plain doc. Multi-purpose tools like Clay get guidelines, not step lists - you can't reduce them to one path.
6. **Make two artifacts per process.** A short WHY video (what job this does and why it matters) and the HOW guide (the steps). One without the other gives you context with no steps, or steps with no understanding.
7. **Turn the SOP into a skill, then a command.** One skill per SOP. Wrap it in a slash command so anyone types `/<task>` and it runs the same way. Put the human gate before anything leaves your workspace - no send, no client file, no CRM write until a person says yes.
8. **Run it on real work and read every line.** Compare it to doing it by hand: time, steps, and whether you used to skip it some weeks. Write that down in plain words. No made-up numbers.
9. **Turn every edit into a skill update.** When you fix the output, write down what you changed (tone, structure, CTA, examples). Add it to the skill as a clear instruction. Test on a new output. If it's better, commit it. The target: your editing time drops by more than half on the next run.
10. **Keep a learnings file.** New insights sit as "unpromoted" until you have 2 or more pieces of evidence. Then promote them into the skill. Things you thought were true but weren't go on a "rejected" list, so nobody learns them twice.
11. **Keep one source of truth.** Edit the SOP file, then copy the approved version into the command. If you go back to doing it by hand, delete the command so the old one can't run.

## Show me

Here's one of ours: coming up with campaign ideas for a new client.

**Step 2 - the task:** for every new client, someone has to come up with campaign angles - who to target and what to lead with. We do it for every client, and a strategist can check the result.

**Step 4 - the SOP:** we wrote it as phases.

* **Inputs:** the client's ICP profile, any research, and their website. If there's no ICP profile, it works from the site and says the ideas will be broader.
* **Steps:** load the inputs, then ask the operator one batch of questions (6 max, each with a recommended answer), then generate at least 15 ideas from broad to niche.
* **Human gate:** the operator reviews every idea. The skill is told plainly not to save anything until the operator approves.
* **Output:** one strategy file per client that the next step (the campaign brief) reads.

**Step 7 - the command:** it's a skill now. Anyone on the team runs the same phases in the same order.

**Step 9 - the edits:** the skill writes down why its rules exist. The "one batch of questions first" rule sits next to its reason: a silent dump of 25 ideas built on the wrong segment wastes the whole review. Write your reasons in like that, so the next person who edits the skill knows what not to undo.

The part to copy is the gate. The skill does the heavy lifting up to the gate and then stops. A person still decides.

## The whole system

Copy

```
flowchart TD
    F[Friction log<br/>what broke / time to fix<br/>root cause / fix] --> WR[Weekly read of the log]
    WR --> P{Same thing<br/>keeps breaking<br/>or repeating?}
    P -->|Yes| T[Candidate task]
    P -->|No| F
    T --> C{Can you do it<br/>and check it<br/>without notes?}
    C -->|No| L[Learn it by hand first]
    L --> T
    C -->|Yes| R[Record yourself doing it<br/>talk out loud step by step]
    R --> TR[Transcript]
    TR --> S[Write the SOP<br/>inputs / steps / human gate / output]
    S --> FM{Run start to finish<br/>or reference?}
    FM -->|Run| FC[Flowchart SOP]
    FM -->|Reference| DOC[Plain doc]
    FC --> TWO[WHY video + HOW guide]
    DOC --> TWO
    TWO --> SK[One skill per SOP]
    SK --> CMD[Slash command<br/>human gate before anything leaves]
    CMD --> RUN[Run on real work]
    RUN --> G{Human gate<br/>accept or reject?}
    G -->|Reject or fix| ED[Write down what you changed<br/>tone / structure / CTA / examples]
    ED --> UP[Add it to the skill<br/>test on a new output]
    UP --> B{Better?}
    B -->|Yes| CM[Commit the skill]
    B -->|No| ED
    CM --> RUN
    G -->|Accept| OUT[Output file saved]
    OUT --> LN[Learnings file<br/>unpromoted until 2+ evidence points]
    LN -->|Promote| SK
    LN -->|Disproved| RJ[Rejected list]
    RUN -.->|breaks or overruns| F
```

## What good looks like

* A coworker can read the SOP and say what the command does and where a person has to approve.
* The command stops at the gate every time. Nothing sends or writes to a client file on its own.
* Each run needs fewer edits than the last one, and you can point at the skill changes that did it.
* The friction log has entries, and some of them turned into fixes.

## The common mistake

Automating a task you don't understand yet.

The command runs, the output looks fine, and nobody can tell it's wrong. Do it by hand until you'd spot a bad output in ten seconds, then build the command.

The other one: fixing the output and not the skill. If you edit the same thing every week, the skill never learned it. Write the change into the skill.

## Under 30k / over 30k

**Track A: under $30k a month**

* Start the friction log now. It costs nothing, and it becomes your SOP backlog the day you hire.
* One command at a time. Don't start the next until the first one has run on real work and you've fed your edits back in.
* Start with the task that eats your Monday. Made-up example: the 20 minutes you spend scrolling an inbox to find replies nobody answered.
* You are the human gate. That's fine for now.

**Track B: $30k a month and up**

* Make it a rule: no new process goes live without a WHY video and a HOW guide.
* Write the SOP before you hire for the work. The person you hire runs the command, not your memory. (Who to hire: [Hire or Automate](#/l/a9bcb10d54).)
* Whoever edits an output logs the change. One person reviews the learnings file and the friction log every week and promotes what has 2+ evidence points.
* The gate moves to the right person. Operators approve routine output. Anything costly or client-facing goes up the ladder. (How: [Escalation Ladder](#/l/48d6b5f228).)
* The friction log feeds a quarterly review of your tools and SOPs. The same tool breaking again and again is a candidate to replace.

## Tools (use what you have)

Every tool here does one job. Swap any of them.

* **Record yourself doing the task**: What we use: Screen recording, then a transcript; Other options: Loom, Fireflies, Fathom, any recorder plus Whisper
* **Keep the friction log**: What we use: A Slack thread or ClickUp; Other options: Notion, Linear, a markdown file in your repo
* **Turn the SOP into a skill and command**: What we use: Claude Code skills and `.claude/commands/`; Other options: Codex, Cursor rules, any agent that reads a prompt file
* **Track skill changes and learnings**: What we use: Git, plus a learnings file per area; Other options: GitHub, GitLab, Notion page history
* **Pull learnings out of your work**: What we use: A nightly job that reads commit messages; Other options: A weekly manual review of your edits

Want it on your own stack? Feed the API docs of these tools - or the platform you already use - into your own agent and tell it to mix and match steps 1-11 into your setup. That works.

## Ships with

**SOP to command template** (template coming) - the four-part SOP (inputs, steps, human gate, output), the command file shape with the gate built in, a friction-log sheet, and a learnings file with unpromoted, promoted and rejected sections.

**Learnings promoter** (container coming) - every night it reads your commit messages for fixes and lessons and adds them to the learnings file as unpromoted. Once a week it flags anything with 2+ pieces of evidence as ready to promote into a skill, and flags stale items. You decide what gets promoted.

Related: Agency Scaling Systems index - [Hire or Automate](#/l/a9bcb10d54) - [Agent Ladder](#/l/1b64b2594c) - Launch Gates

### Stack by Stage

Lesson id e852968419. Source: https://www.skool.com/legion/classroom/80defe3a?md=0c67709f63954b06b99e82b7232d319f

Outcome: Who this is for: any agency owner paying for tools nobody on the team really runs.

**Who this is for:** any agency owner paying for tools nobody on the team really runs.

Start with the job your agency needs done next. Then pick the tool.

Every outbound stack needs two things to run: one place to get account and contact data, and one way to send. Everything else gets added when a real problem asks for it.

## Which track are you in?

* **Track A: under $30k a month** - one database, one sender, maybe a coding agent if you're technical. That's it.
* **Track B: $30k a month and up** - several people and agents touch the same clients. Now shared context, automation and a tool catalog earn their seat.

Same rules. The split is at the bottom of the page.

## The system

1. **Write the job before the tool.** One line. Made-up example: "Find heads of finance at 50-200 person software companies who started in the last 90 days." If you can't write the job, you're shopping, not buying.
2. **Name the owner.** Write down the one person who will connect it, watch it and fix it when it breaks. "The team" isn't a name. No owner means a simpler tool, or no tool yet.
3. **Start with the two must-haves.**
   * One primary database. Not two.
   * One send layer that fits how you send - careful low volume, or high volume through an API.
4. **Add a coding-agent home base only if someone technical will own it.** Claude Code or Codex lets one operator drive the whole stack from one place. A non-technical team should prove the motion first.
5. **Pick automation by how the work behaves.**
   * The outputs are fixed and you can list them all - use a plain workflow tool like n8n or Zapier.
   * The work needs to explore, check itself or fix itself - use an agent with a written SOP.
   * Never put logic that has to diagnose itself into a plain workflow tool.
6. **Pick manual or automated by deal size.**
   * Your client's deals are over $100k - manual monthly outreach off CRM triggers beats a sequence.
   * Under $50k - automate it.
   * In between - lean automated, with more personal touches.
7. **Run one live test before you sign.** Real segment, small workflow. Write down two things first: the result that makes you keep it, and the result that makes you cut it. Check the data by hand. Make the owner recover from one failure.
8. **Before you add a tool, check what you already have.** Keep a list of every tool and the job it covers. To add a new one, state the exact gap in one sentence. "I can't find the command" isn't a gap. "Our LinkedIn data tool can't send inbox messages, and this workflow needs that" is.

## Show me

Here's a change we made to our own stack.

**Before:** Clay was our default workbench. Lists, enrichment, research, all of it lived there.

**Step 1 - the job:** we wrote down the jobs one by one. LinkedIn enrichment. The final email-finding waterfall. Recurring workflows. Processing big lists in parallel. Anything that needs to check its own work.

**Step 5 - how the work behaves:** the recurring and self-checking jobs needed an agent, not a table. So those moved to Claude Code with written SOPs.

**Step 8 - the exact gap:** Clay still did two jobs better than anything else we had - LinkedIn enrichment and the final email waterfall. So it kept those two.

**After:** Clay went from the place work starts to two named jobs. It's still useful. It's just not the default anymore.

The part to copy is the order. We didn't ask "is Clay good?" We asked which jobs it was the best tool for, and kept it there.

## The whole system

Copy

```
flowchart TD
    J[Write the next job<br/>in one line] --> O{Named owner who will<br/>connect, watch, fix it?}
    O -->|No| WAIT[Simpler tool<br/>or no tool yet]
    O -->|Yes| CAT{Already in your<br/>tool list?}
    CAT -->|Yes| USE[Use or extend it]
    CAT -->|No| GAP[State the exact gap<br/>in one sentence]
    GAP --> KIND{What kind of job?}
    KIND -->|Data| DB[One primary database<br/>test a live sample<br/>from your segment]
    KIND -->|Send| SND{How do you send?}
    SND -->|Careful, low volume,<br/>multichannel| LOW[Packaged sequencer]
    SND -->|High volume,<br/>technical operator| API[API-first sender<br/>+ inbox infrastructure]
    KIND -->|Automation| AUT{Outputs fixed<br/>and listable?}
    AUT -->|Yes| WF[Plain workflow tool]
    AUT -->|No, must explore<br/>or self-check| AG[Agent + written SOP]
    KIND -->|Shared context| SC{Several people or agents<br/>need the same ICP?}
    SC -->|No| DEFER[Defer it]
    SC -->|Yes| CTX[Shared context layer]
    DB --> T[Live test<br/>keep line and cut line<br/>written first]
    LOW --> T
    API --> T
    WF --> T
    AG --> T
    CTX --> T
    T -->|Hit keep line| ADD[Add to tool list<br/>with its job and owner]
    T -->|Hit cut line| CUT[Cancel before it renews]
```

## What good looks like

* Every tool you pay for has one job and one named owner written next to it.
* You have one primary database, not two that overlap.
* Every new tool went through a live test with a keep line and a cut line.
* You can cancel any single tool without the whole system falling over.

## The common mistake

Buying the tool before the problem shows up.

A shared-context platform before more than one person writes copy. A waterfall enrichment tool to avoid picking a real database. An "autonomous" platform nobody owns. Each one is another place to keep the same information up to date.

The other one: ranking tools in general. A tool can be great and still be wrong for your stack. The same tool moves up or down depending on who runs it and how much you send.

## Under 30k / over 30k

**Track A: under $30k a month**

* Pick one of these minimum stacks:
  + **Technical founder:** coding agent home base, one primary database, an API-first sender. Add a workflow tool only when something needs retries.
  + **Tight market, lower volume:** one primary database and a careful multichannel sequencer. Add a call recorder when you'll use what it captures.
* Your setup checklist: a free Cloudflare account, a secrets manager so keys never sit in files, your CRM connected read-only first, your sequencer connected read-only first.
* Skip shared context, intent data and waterfall enrichment until a real gap shows up.
* Your time is the scarce thing. A tool that saves you an hour a week beats a tool with more features.

**Track B: $30k a month and up**

* The bigger-team stack adds three things: a shared context layer once several people or agents re-explain the same ICP, a research and enrichment table if the plan pricing fits, and inbox infrastructure once volume makes it a real limit.
* Keep a written tool list - job, tool, owner, where the docs are. Every new tool request has to point at a gap in that list.
* Give every operator the same tools and the same read-first access. They graduate to write access one tool at a time.
* Log every time a tool breaks or runs long. The same tool breaking again and again is a candidate to replace. (How: [SOP to Command](#/l/22662f6f52).)

## Tools (use what you have)

* **Home base for the operator**: What we use: Claude Code or Codex; Other options: Cursor, any coding agent your team already runs
* **Primary database**: What we use: AI Ark or Prospeo; Other options: Apollo (test your exact segment), Clay's data
* **Raw data at high volume**: What we use: QuickEnrich or GetLeads; Other options: BlitzAPI
* **Send, high volume and technical**: What we use: EmailBison; Other options: Instantly, Smartlead
* **Send, careful and multichannel**: What we use: lemlist; Other options: Reply.io, Instantly
* **Inbox infrastructure at volume**: What we use: Hypertide or Zapmail; Other options: Inbox Kit, Scaled Mail
* **Automation with retries and state**: What we use: Trigger.dev; Other options: n8n (self-host), Zapier for simple fixed flows
* **Shared context across a team**: What we use: Octave; Other options: A shared knowledge base repo per client
* **LinkedIn enrichment and the last email waterfall**: What we use: Clay; Other options: BetterContact, FullEnrich
* **Keep keys out of files**: What we use: A secrets manager (Infisical); Other options: 1Password CLI, Doppler

Feed the API docs of these tools - or the ones you already pay for - into your own agent. Tell it the job from step 1 and let it mix and match a stack on your setup.

## Ships with

**Tool list template** (template coming) - one row per tool: the job, the owner, the docs link, the keep line and the cut line from its live test. Plus a one-line "exact gap" box every new request has to fill in.

**Live test checklist** (template coming) - the step 7 test written out: segment, workflow, keep line, cut line, hand check of the data, one forced failure the owner has to fix.

Related: Agency Scaling Systems index - [Hire or Automate](#/l/a9bcb10d54) - [Agent Ladder](#/l/1b64b2594c) - [Sending Capacity](#/l/3204c25f9c)

### Test, Kill, Scale

Lesson id 497a50ad1d. Source: https://www.skool.com/legion/classroom/80defe3a?md=776475dc96bf4f418d3254279d029f25

Outcome: Who this is for: anyone running more than one campaign who is tired of guessing which one to feed.

**Who this is for:** anyone running more than one campaign who is tired of guessing which one to feed.

Every campaign ends up in one of a few places: add volume, change something, or stop.

You make that call with numbers you wrote down before you launched, instead of the first reply that came in.

Once the numbers are on paper, anyone on your team can make the call. That's the point.

**One warning before the numbers.** "Positive reply rate" means two different things in our own docs. Sometimes it's positives as a share of replies. Sometimes it's positives as a share of sends. Every number on this page says which one it uses.

## Which track are you in?

* **Track A: under $30k a month** - you run the tests and make the calls yourself. One review a week, about 30 minutes.
* **Track B: $30k a month and up** - a campaign manager makes the calls from this page. You only see the kills and the resets.

$30k a month is about 6 clients at a mid-four-figure retainer. Same numbers at both levels. The split is at the bottom.

## The system

1. **Check the pipes first.** After 200 sends in a week, count distinct human repliers to those sends as a share of those sends, checked about a week later. Autoresponders and out-of-office replies don't count here - they only show that your mail reached real inboxes.
   * Under 2% after 200 sends: warning. Check deliverability.
   * Under 1% after 200 sends: something is broken in your sending or your copy. Don't judge the offer until you fix it. (How: [Sending Capacity](#/l/3204c25f9c).)
2. **Test one thing at a time.** List only, or copy only, or offer only. If you change two things at once, the result is a guess. Treat it as an idea for the next test, not a winner.
3. **Test in this order.** Offer, then angle and segment, then a soft call to action, then subject line. The offer moves results the most. Don't polish a subject line on an offer nobody wants.
4. **Give every version enough sends.**
   * A normal split test: 500 sends per version.
   * Early exit: at 300 sends, if one version has about 1 engaged lead per 100 contacts and the others have zero, stop and take the winner.
   * Comparing offer finalists: 1,000 sends across 3 versions, about 333 each.
   * Small market? Scale the numbers down to what your market can supply. Don't burn the whole list on one test.
5. **Pick the winner on the right number.**
   * Early on: the lowest contacted-to-interested ratio wins. That's contacts sent divided by interested replies. Lower is better. Under 500 to 1 passes.
   * Later: once each version has 7 interested replies (a hint) or 15 (a real answer), the winner is the one that books the most meetings.
   * If it's close, there's no winner. Run it again.
6. **Know what "working" looks like.** Hold every campaign to these floors:
   * Human replies: 2% or more (share of sends, autoresponders not counted)
   * Positive replies: 8% or more (share of replies)
   * 1 engaged lead per 500 contacts
7. **Scale only real winners.** Decide after at least 500 contacts and no more than 1,000. The gate is engaged leads per contact: under 1 per 500, don't scale, whatever the reply numbers say. A positive reply rate gets muddled by a low overall reply rate and by out-of-office replies. Once a campaign clears the gate, use this table for how hard to push. Positive reply rate here is share of human replies.Positive replies (share of replies), then Call
   * **20%+**: Pour in all the volume you have
   * **Over 12% to under 20%**: Ramp up hard
   * **8% to 12%**: Hold volume. Keep testing
   * **6% to under 8%**: Don't scale. Test new angles
   * **Under 6%**: Don't scale. Write new angles for the same listOur own rule: you only ramp up if the campaign clears 1 engaged lead per 500 contacts and positive replies are over 12% of replies. Adding volume to a weak campaign burns your domains. That's the worst mistake on this page.
8. **When it's flat, change the frame before the offer.** The frame is the angle in - pain, curiosity, a diagnosis, a poke at the problem. Different offers using the same frame still count as one frame. Try 3 different frames first. Only change the offer after 3 frames fail. And never change the target list and the offer at the same time, or you won't know which one mattered.
9. **Kill on the rules, not on a bad day.**
   * One flat offer test, where people really saw the emails: give it 2,000 sends before you kill it.
   * A whole campaign: kill it after 3+ different frames got zero positives across 1,000+ contacts in total. Then test a different segment before you blame the offer.
   * Don't mix them up. 2,000 sends is the bar for one offer. 1,000+ contacts across 3+ frames is the bar for the whole campaign.
   * A campaign that used to work and slipped: don't kill it. Reset it (step 10).
10. **Reset a stalled campaign.** Reset when positive replies stay under 5% for 3+ weeks, or you've hit more than 60% of the market, or something big changed in the market, or the winner stopped climbing. (Our source doesn't say which denominator the 5% uses. We read it as share of replies, same as the table.) How:
    * Pause. Never delete. You need the data.
    * Pull every version's numbers.
    * Find the client's top 3 competitors and the one thing the client does better, that you can prove.
    * Write 3 versions about only that one thing.
    * Look for segments you never contacted.
    * Relaunch on fresh inboxes if sending got worse.
    * Tell the client before you pause. Not after.
11. **Keep it fed.** Start refilling when 50% of the leads are left. Never wait past 30% left. Rerun a campaign once a lead is 30 days past last contact and the campaign has 1,000 such eligible leads, with clearly different copy (Rerun a campaign). That's maintenance, not a reset.
12. **Review every week.** Flag any campaign down more than 20% from last week. Flag any up more than 30% as a winner candidate. Add 20% volume to the top version only if it clears the scale rule in step 7. Pause the worst one and start a new test. No campaign goes 3 weeks without a review. (When: [Weekly Rhythm](#/l/7f3f424d49).)

## Show me

Here's one from an organic-growth agency client. SEO and AI-search work.

**The setup:** we ran 8 intro offers. Each one led with a fault on the prospect's website.

**Step 1, the pipes:** 6,394 sends got 117 replies. But 94 of those were autoresponders. That told us one thing: the mail was reaching real inboxes. Autoresponders don't count toward the floor.

**Step 1, the real number:** only 21 replies came from humans. That's 0.33% of sends, well under 1%. Placement was fine, so the claim-led copy was the problem. Only 3 replies were interested.

**Step 9, the stopped tests:** five different offers sent 4,596 emails between them, about 1,000 each and roughly 5,000 combined. All led with a claim about the prospect's site. None got an interested reply. No offer reached the 2,000-send kill bar, and these tests used only one frame, not three. We stopped those versions because the shared claim-led frame was the problem. Neither kill rule had been met.

**What stayed:** one offer had 2 interested from 549 sends. It kept running. Another had 1 interested from 863 sends. It got a refill, with one fix. 12% of its list pointed at giant companies that a small software company would never believe. We dropped those leads.

**Step 8, the frame:** 18 of the 21 human replies were one-line rejections. That pattern tells you the email led with a claim, and the reader judged the claim and said no. So the next round changed the frame:

* tie the email to what they want - ranking, being found, pipeline
* open with a question, not a claim
* never make a claim about their site you can't back up
* add a guarantee with a deadline, like "We'll rank 1 priority keyword in 14 days or it's free"
* aim for a call, not a free file

**Where it stands:** the new versions were drafted when our source was written. They hadn't sent yet. So there's no result to show you, only the calls.

The part to copy: these tests pointed to a new frame, an outcome-led question, not more offers using the same claim. Keep the 2,000-send bar for one offer and the 3-frame bar for a campaign before you call either killed.

## The whole system

Copy

```
flowchart TD
    A[New campaign or test] --> B{200 sends in a week:<br/>distinct human repliers to those sends<br/>as share of sends, checked about a week later}
    B -->|Under 1%| FIX[Something is broken<br/>fix sending or copy first]
    FIX --> A
    B -->|1-2%| WARN[Warning<br/>check deliverability]
    WARN --> C
    B -->|2%+| C[One variable only<br/>offer, then angle, then CTA, then subject]
    C --> D[500 sends per version<br/>or 1,000 across 3 offer finalists]
    D --> E{At 300 sends:<br/>one version at 1 per 100,<br/>others at zero?}
    E -->|Yes| W[Take the early winner]
    E -->|No| F[Finish the sends]
    F --> G{Winner by lowest<br/>contacted to interested,<br/>under 500 to 1?}
    G -->|Close| R[No winner<br/>run it again]
    R --> D
    G -->|Clear| W
    W --> H{7 to 15 interested<br/>per version?}
    H -->|Yes| BK[Judge on meetings booked]
    H -->|Not yet| T
    BK --> T{Positive replies<br/>as share of replies}
    T -->|20%+| S1[Pour in all volume]
    T -->|Over 12% to under 20%| S2[Ramp up hard]
    T -->|8% to 12%| S3[Hold volume<br/>keep testing]
    T -->|6% to under 8%| S4[Don't scale<br/>test new angles]
    T -->|Under 6%| N[Don't scale<br/>new angles, same list]
    N --> FR{3 different frames tried,<br/>zero positives,<br/>1,000+ contacts?}
    FR -->|No| NF[Try the next frame<br/>same claim counts once<br/>2,000 sends to kill one offer]
    NF --> C
    FR -->|Yes| SEG[Test a new segment<br/>same offer]
    SEG --> DIF[Differentiator reset<br/>3 versions, one provable win]
    DIF --> P{Still nothing?}
    P -->|Yes| STOP[Pause the campaign<br/>tell the client first]
    P -->|No| T
    S1 --> WK[Weekly review]
    S2 --> WK
    S3 --> WK
    S4 --> WK
    WK --> RS{Under 5% positive replies<br/>as share of replies for 3+ weeks,<br/>over 60% of market, big change,<br/>or winner stalled?}
    RS -->|Yes| DIF
    RS -->|No| DN{Down more than 20%<br/>week over week?}
    DN -->|Yes| DROP[Flag decline<br/>inspect cause]
    DROP --> RF[Start refill at 50% left<br/>never later than 30%]
    DN -->|No| UP{Up more than 30%?}
    UP -->|Yes| WIN[Winner candidate<br/>add 20% only if scale rule passes<br/>pause worst version, start new test]
    UP -->|No| RF
    WIN --> RF
    RF --> RQ[30 days + 1,000 eligible<br/>rerun with new copy]
    RQ --> WK
```

## What good looks like

* Every test has its send count and its winning number written down before it launches.
* Every kill meets its bar: 2,000 sends for one offer test, or 3+ frames with zero positives across 1,000+ contacts for a campaign. Plus a note on what the replies said.
* Volume only goes up on campaigns that cleared 12% positive (share of replies).
* A campaign manager can make a scale or kill call without asking you.

## The common mistake

Scaling on a feeling. One great reply on day two, and the volume goes up. Then the domains get burned on a campaign that was never a winner.

The other one: killing too early. A test with 150 sends hasn't told you anything yet. Neither has a campaign that had one bad week.

## Under 30k / over 30k

**Track A: under $30k a month**

* You're the referee. Block 30 minutes once a week for steps 11-12.
* Run fewer tests, and run each one all the way. Two clean tests beat six half-finished ones.
* Use one shared sheet for every test: version, sends, replies, interested, contacted-to-interested ratio, call.
* You'll outgrow this when you have more campaigns than you can review in that 30 minutes.

**Track B: $30k a month and up**

* Give the scale and refill calls to the campaign owner. These numbers are their rulebook.
* Keep two calls for yourself, or your head of delivery: killing a campaign, and resetting one. Those need context the numbers don't carry.
* Automate the weekly flags. A script reads every campaign, flags the drops and the winners, and posts only the problems.
* Track "campaigns with a clear call this week" on your scorecard. (See [Agency Scorecard](#/l/1eb21fce83).)

## Tools (use what you have)

Every tool here does one job. Swap any of them.

* **Send and split versions evenly**: What we use: EmailBison; Other options: Instantly, Smartlead, lemlist
* **Sort replies into interested, soft, not now, no**: What we use: A Claude reply-scoring skill; Other options: Your sending tool's built-in reply tags, or tag by hand
* **Record each test and its call**: What we use: Our experiment-record template; Other options: A Google Sheet, Airtable, Notion
* **Weekly flags and refill alerts**: What we use: Scripts that read every campaign and post only the problems; Other options: Your sending tool's analytics plus a weekly calendar reminder

Want it on your own stack? Feed the API docs of these tools - or the platform you already use - into your agent and tell it to apply the numbers on this page. It can mix and match them into your setup.

## Ships with

**Test referee** (container coming) - it reads every live campaign from your sending tool. For each one it shows sends, replies, interested and the contacted-to-interested ratio, labels each rate with its denominator, and gives one call: too early, scale tier, hold, frame change, kill, or reset. It flags refill at 50% left and alerts at 30% left. It suggests the call. A person makes it.

**Experiment record** (template coming) - one page per test: the one variable, send count per version, the winning number, and the call, all written down before launch.

Related: Agency Scaling Systems index - [Weekly Rhythm](#/l/7f3f424d49) - [Sending Capacity](#/l/3204c25f9c) - [Agency Scorecard](#/l/1eb21fce83)

### Weekly Rhythm

Lesson id 7f3f424d49. Source: https://www.skool.com/legion/classroom/80defe3a?md=833530ab67e44b59bc5a233caf74309b

Outcome: Who this is for: anyone with a campaign live right now.

**Who this is for:** anyone with a campaign live right now.

Put six checks on your calendar and run them every week, at the same time.

Each one takes 15 to 45 minutes. Skip them for a month and a domain can slide into spam without anyone noticing.

This is the schedule we run, plus what to do when replies drop.

## Which track are you in?

* **Track A: under $30k a month** - you run a light version yourself. About an hour a week, plus a 2-minute daily look.
* **Track B: $30k a month and up** - a campaign manager owns the full rhythm across every client. Scripts do the watching. People do the calls.

$30k a month is about 6 clients at a mid-four-figure retainer. Same calendar at both levels. The split is at the bottom.

## The system

1. **Put it on the calendar first.** Make these recurring events. Copy the names.Event, then When
   * **Monday deliverability audit**: Every Monday, 9:00 am, 15 min
   * **Wednesday positive-reply sweep**: Every Wednesday, 10:00 am, 20 min
   * **Friday campaign retros**: Every Friday, 3:00 pm, 30 min
   * **Inbox rotation**: Every other Monday, 11:00 am, 15 min
   * **Weekly live-data check**: Every Monday, 10:00 am, 30 min
   * **Quarterly experiment review**: First Monday of the quarter, 1:00 pm, 45 minDon't skip this step. The calendar is the system. If it's not on the calendar, it won't happen in week 6.
2. **Monday: check the pipes, then report.**
   * SPF, DKIM and DMARC still valid on every domain. If one fails, pause that domain and repair it before sending.
   * Bounce over 3% in the last 7 days: look into it
   * Any sending inbox with a warmup score under 97: check its bounces and replies by provider before any raise
   * For a week's sends, checked about a week later: 200+ sends and under 2% distinct human repliers to those sends (share of those sends) is a warning. Check deliverability.
   * For that send cohort, 200+ sends and under 1%: check sending and copy, even if replies have been steady
   * Then build the weekly report, so it's ready for clients. (How: [Client Reporting](#/l/46f6a4ed13).)
3. **Wednesday: read the replies.** Sort every reply into a bucket: interested, soft interest, referral, question, bad timing, poor fit, hostile, unsubscribe, out-of-office or bounce. Then add interested + soft + referral, and divide by total sends. This share of sends is a diagnostic only. It never decides scale or kill. Friday uses the reply-based table on [Test, Kill, Scale](#/l/497a50ad1d).
   * Over 2% of sends: note the healthy signal. Keep watching.
   * 1-2% of sends: inspect the copy and the list.
   * Under 1% of sends, with 200+ sends: flag the copy and list for Friday review.
   * Hostile replies above 5% of human replies: pause it and rewrite with a lighter opener.
4. **Friday: retros on anything at day 21.** Pull up the brief you wrote before launch. Compare what you thought would work with what did. Write down:
   * which segments did best
   * the top and bottom copy angles
   * whether list quality tracked with replies
   * what you'll change next timeFor campaigns not at day 21 yet: quick status, cost check, anything blocked.
5. **Friday, also: give each segment a verdict.** Count contacts, human replies, and positive replies. Under 500 contacts, keep testing. At 500 or more, use the scale table in [Test, Kill, Scale](#/l/497a50ad1d) for every segment. More volume needs positive replies over 12% of human replies. Use that page's rules before you kill or reset a campaign. Log the contacted-to-interested ratio too, but don't use it to decide whether to scale.
6. **Every other Monday: rotate inboxes.** Spread volume across domains. Tag every inbox as active (sending), warming (ramping up) or insurance (idle backup). Check warmup on the insurance inboxes. Check every signature is still intact.
7. **Every week: read the live data, not a placement test.** For each active domain, read the bounce codes, the warmup scores, the reply rate and the reply rate split by Google, Microsoft and security gateways. Those make the pause and replace calls. We rarely rely on placement tests: all placement test inboxes are biased, because every inbox you send to has its own identity built from how that person behaves, like the Meta pixel tracking all of us. A placement test is only a quick backup for a picture of how your copy lands at each provider. Never pause or clear a domain on one, and never use one to test a copy change.
8. **First Monday of the quarter: review the experiments.** Pull every campaign from the quarter. What worked more than once? What failed every time? Make the winners your new defaults. Archive the losers. Plan next quarter's tests from that.
9. **Daily, optional, 2 minutes.** Anything blocked? Anything with bounce over 3%? Anything close to day 21?
10. **When replies drop, triage in order.** Don't change five things at once.
    * Is it real? Only if the latest checked send cohort's reply rate is under half of the last 4 checked cohorts' average. If not, wait a week.
    * Is it every campaign, or one? Every campaign points at sending. One campaign points at its list, copy or targeting.
    * If it's every campaign: check SPF, DKIM and DMARC, then warmup scores, then bounce codes, then the reply rate split by Google, Microsoft and gateways. Pause and repair any domain with failed authentication before sending. If those are clean, check copy and targeting.
    * For a paused domain, find the worst inbox group and fix what's flagged. Recheck its live data on day 14. Restore normal volume only when its bounces, warmup scores and reply rates recover.

## Show me

Here's a team that came to us for a consult. It's the exact mess the rhythm prevents.

**What happened:** their campaign was "cranking." Lots of positive replies. But bookings worried them. So they shut off the winner and ran a bunch of new tests. Nothing hit. They turned the old winner back on and got "crickets."

**Step 10, triage:** the drop was real. But they'd changed the lists, the scripts, the domains and the warmup, all around the same time. So nobody could say which one broke it.

**Step 4, the retro they didn't have:** a frozen brief with one variable per test would have told them. Without it, the only honest answer was "we don't know."

**Step 3, the replies:** the replies were the good news. The offer had already pulled positive replies, so we kept the offer.

**What we did next:**

* Wrote 20 different plain-text scripts on the same offer. Different ways in, not the same email with new words.
* Changed the subject lines too. The same subject patterns showed up across different domains, which can look like one sender to the filters.
* Kept the strongest domains sending while new ones warmed up.
* Judged each domain against its own good weeks, not a fixed cutoff. (How: [Sending Capacity](#/l/3204c25f9c).)

**Result:** the source doesn't give us a result number. What it gives you is the order to fix things in.

The part to copy: one change at a time, written down, checked on a schedule. That's the only way to know what broke.

## The whole system

Copy

```
flowchart TD
    CAL[Recurring calendar events<br/>set up once] --> MON
    CAL --> WED
    CAL --> FRI
    CAL --> BI
    CAL --> MO
    CAL --> Q
    MON[Monday 15 min<br/>deliverability audit] --> M1{SPF DKIM DMARC ok?}
    MON --> MB{Bounce over 3%?}
    MON --> MS{Warmup score<br/>under 97?}
    MON --> M2{200+ sends in a week:<br/>distinct human repliers to those sends<br/>as share of sends, checked about a week later}
    MON -->|Replies drop| TRI
    M1 -->|No| AUTH[Pause affected domain<br/>repair before sending]
    AUTH --> REP
    MB -->|Yes| LST[Check the list]
    LST --> REP
    MS -->|Yes| SPAM[Check bounces and replies<br/>by provider before any raise]
    SPAM --> REP
    M2 -->|Under 1%, broken| LOW[Check sending and copy<br/>even if replies are steady]
    LOW --> REP
    M2 -->|1-2%, warning| DLV[Check deliverability]
    DLV --> REP
    M2 -->|2%+| REP[Build weekly report<br/>for clients]
    WED[Wednesday 20 min<br/>reply sweep] --> W1[Sort replies<br/>into 9 buckets]
    W1 --> W2{Positive as share of SENDS<br/>diagnostic only}
    W2 -->|Over 2%| OK[Healthy signal<br/>keep watching]
    W2 -->|1-2%| CK[Inspect copy and list]
    W2 -->|Under 1%, 200+ sends| NT[Flag copy and list<br/>for Friday review]
    W1 --> W3{Hostile above 5%<br/>of human replies?}
    W3 -->|Yes| PZ[Pause and rewrite<br/>lighter opener]
    FRI[Friday 30 min<br/>retros] --> F1[Day-21 campaigns:<br/>brief vs result]
    F1 --> F2[Write outcomes:<br/>segments, angles, list quality]
    FRI --> F3{500+ contacts?}
    F3 -->|No| HOLD[Too early to scale<br/>keep testing]
    F3 -->|Yes| SC[Use Test, Kill, Scale table<br/>positive replies / human replies]
    BI[Every other Monday<br/>inbox rotation] --> B1[Tag active, warming,<br/>insurance; check signatures]
    MO[Weekly live-data check<br/>bounce codes, warmup scores,<br/>reply rates by provider] --> MO1{Live data healthy?}
    MO1 -->|Yes| MO6[Keep sending]
    MO1 -->|No| MO2[Pause or replace the domain<br/>from the live data]
    MO --> MO4[Optional placement test:<br/>per-provider picture only,<br/>never a gate or copy test]
    Q[Quarterly review] --> Q1[Promote winners to defaults<br/>archive losers<br/>plan next tests]
    TRI[Triage] --> T1{Latest checked send cohort under half<br/>of last 4 checked cohorts?}
    T1 -->|No| T0[Noise, wait a week]
    T1 -->|Yes| T2{Every campaign<br/>or one?}
    T2 -->|One| T3[Check its list,<br/>copy, targeting]
    T2 -->|Every| T4{Auth, warmup scores, bounce codes,<br/>provider split clean?}
    T4 -->|Clean| T3
    T4 -->|Not clean| T5[Pause affected domains<br/>fix flags, recheck day 14<br/>resume when live data recovers]
    F2 --> Q1
```

## What good looks like

* Every event on the calendar ran this week, even the boring ones.
* Every reply rate you write down says what it's divided by.
* Day-21 campaigns have a written retro, not a vibe.
* When replies drop, the first thing you do is check if the drop is real.

## The common mistake

Skipping the rhythm when things are going well. That's when a domain quietly slides into spam.

The other one: mixing up the Wednesday number with the testing numbers. 2% of sends and 8% of replies can be the same campaign. They are not the same bar.

## Under 30k / over 30k

**Track A: under $30k a month**

* Run Monday, Wednesday and Friday yourself. That's about an hour a week.
* Do the weekly live-data check and the quarterly review. Skip nothing on those two.
* One sheet for all clients is fine. One tab per client.
* You'll outgrow this when Monday alone takes you more than 30 minutes.

**Track B: $30k a month and up**

* One campaign manager owns the calendar across every client. It's in their job, not yours.
* Let scripts do the watching. A daily health check that only pings on problems. A refill check on Monday, Wednesday and Friday that stays quiet when lists are healthy.
* The person still makes the pause, rotate and kill calls. Scripts suggest. People decide.
* Check the rhythm itself in your weekly team meeting: did every event run? (See [Agency Scorecard](#/l/1eb21fce83).)

## Tools (use what you have)

Every tool here does one job. Swap any of them.

* **Hold the schedule**: What we use: Google Calendar recurring events; Other options: Outlook, any calendar you look at every day
* **Check SPF, DKIM, DMARC and blacklists**: What we use: Our deliverability audit skill, MX Toolbox; Other options: EmailGuard, Google Postmaster Tools
* **Quick per-provider placement picture (backup only)**: What we use: EmailGuard; Other options: GlockApps, MailReach
* **Sort replies into buckets**: What we use: A Claude reply-scoring skill; Other options: Your sending tool's reply tags, or by hand
* **Pull stats from the sender**: What we use: EmailBison; Other options: Instantly, Smartlead
* **Ping only on problems**: What we use: A daily health script that posts to Telegram; Other options: Slack alerts, Zapier or n8n on your sender's API

Want it on your own stack? Feed the API docs of these tools - or the platform you already use - into your agent and tell it to run each calendar slot on your setup. It can mix and match them for you.

## Ships with

**Weekly rhythm pack** (container coming) - a calendar file with all six events, plus one agent command per slot: Monday audit, Wednesday sweep, Friday retro with segment verdicts, inbox rotation, live-data check, quarterly review. Each command reads your sending tool, applies the numbers on this page, and suggests the call. You make it.

**Quiet health alerts** (container coming) - a daily check across every campaign and a Monday, Wednesday and Friday list-refill check. Both stay silent when things are healthy and ping you only when something needs a person.

Related: Agency Scaling Systems index - [Test, Kill, Scale](#/l/497a50ad1d) - [Sending Capacity](#/l/3204c25f9c) - [Client Reporting](#/l/46f6a4ed13)

### The Agency Growth System

Lesson id 7d9c1bcf0a. Source: https://www.skool.com/legion/classroom/80defe3a?md=8f7ae84e9c0f43e8af3d9e04fd313931

Outcome: Outcome: Produce a weekly pipeline decision that names the constrained stage and the action to test next.

**Outcome:** Produce a weekly pipeline decision that names the constrained stage and the action to test next.

**Check before you start:** The decision passes when Reach, Acquire, Close and Expand each has a definition, observed count, goal and owner for the same window. If a stage has no valid goal, mark it `SKIP` rather than inventing one. Name the largest meaningful gap and one action with a review point. Do not call raw interested replies booked sales calls.

## Build the decision

* **Reach:** Count qualified accounts reached by the agency's own acquisition engines. Keep an owner and routine for outbound so activity does not vanish during delivery weeks.
* **Acquire:** Count relevant replies and booked sales conversations, with a fast human handoff for interest. Draft promptly, verify claims, and require human review and approval before any reply sends. Measure reply latency from the inbox, not memory.
* **Close:** Count qualified proposals, decisions and signed clients. Use buyer-confirmed economics and scope; a meeting alone is not a win.
* **Expand:** Count current clients with a verified next problem and an offer they could reasonably buy. If there is no such account, skip the stage for now.
* **Choose the constraint.** Compare each stage with its own goal and inspect the denominator. Fix the stage that limits the pipe before adding another channel or more sends.
* **Check the business underneath.** Record margin, cash commitments, delivery capacity and owner time before selecting an engine. Write the recurring decision and handoff into a system the team can operate.

**Track A, under $30k monthly revenue:** Keep an owner-led acquisition habit and one primary engine you can run consistently. Choose work that leaves capacity to sell and deliver.

**Track B, $30k monthly revenue and up:** Assign stage owners and review the pipe with delivery capacity and profit in view. A new revenue line needs its own owner, economics and handoff.

## Worked campaign example

An anonymized manufacturing campaign to digital printers began with a process observation, tested a production pain, added category proof and offered a case study. The live campaign record shows **3,389 emails sent to 1,146 contacted leads, 31 unique replies (2.7% of contacted leads, including automated replies), and 8 interested replies (0.7% of contacted leads)**. A contemporaneous account record shows **1 meeting recorded; the full count is not in our source data**. See the anonymized number proof.

For a pipe review, those values fill only part of Reach and Acquire **for that client campaign**. They do not fill the agency's own sales pipe. A valid campaign-level practice sheet is:

* **Window:** cumulative campaign snapshot as of the source read; no comparison window.
* **Reach:** 1,146 contacted leads; goal and owner not supplied.
* **Acquire:** 8 interested replies; 1 meeting recorded; the full count is not in our source data. Meeting disposition, goal and owner are not supplied.
* **Close:** EMPTY - requires the client CRM and a definition of qualified opportunity.
* **Expand:** SKIP - no verified next client problem and offer in this campaign row.
* **Largest supported gap:** UNKNOWN - goals and later-stage counts are missing.
* **One action:** reconcile the reply handoff and meeting ledger before more list volume.
* **Owner and review point:** account owner to assign a date with the client.
* **Cash and delivery capacity check:** UNKNOWN - do not infer from email metrics.

To use the same method for your agency, replace these client-campaign inputs with your own prospecting, calendar, proposal, deal and account records. Compare a stage with its own goal only after both refer to the same window. A blank stage is a data problem to assign, not proof that more outreach is the answer.

## Exercise

Choose a single reporting window. Pull your own outreach, calendar, proposal, deal and account records. Fill the decision below, then give each missing count an owner. Review the chosen action against the next window's evidence.

## When NOT to use this

Do not use a pipeline chart to compare incompatible windows, hide an empty stage, justify more sends when reply handling is broken, or treat a client's campaign statistics as the agency's own sales funnel. If cash or delivery capacity is the binding constraint, address that before accelerating acquisition.

## Your artifact: weekly pipeline decision

* **Window:**
* **Reach definition / observed / goal / owner:**
* **Acquire definition / observed / goal / owner:**
* **Close definition / observed / goal / owner:**
* **Expand definition / observed / goal / owner (or SKIP):**
* **Largest supported gap and why:**
* **One action, owner and review point:**
* **Cash and delivery capacity check:**

### The Client Service System

Lesson id 02446f0b3b. Source: https://www.skool.com/legion/classroom/80defe3a?md=4c1283f444c244db986cae6c799a2e67

Outcome: Outcome: Produce a client update that makes the next decision clear from verified campaign evidence.

**Outcome:** Produce a client update that makes the next decision clear from verified campaign evidence.

**Check before you start:** The update passes when it states the reporting window or labels the data as a cumulative snapshot, metric denominators, what changed or that no comparison is available, one interpretation, one next test, an owner and any decision needed. A recorded meeting must come from a documented account record, CRM or handoff, not from interested-reply labels. Unknown fields are written as `UNVERIFIED` with the source needed to resolve them. Do not send the update as a complete performance report until the client goal and window are confirmed.

## Build the update

* **Keep a fixed rhythm.** Agree when the client gets a short progress note and a fuller results review. Report blocked work as work, with an owner and a request, rather than disappearing.
* **Lead with an insight.** Start with the change that matters to the client's goal. Put activity counts underneath, with dates and denominators.
* **Separate funnel stages.** Sends, contacted leads, unique replies, interested replies, booked meetings, held meetings and opportunities are different. Never add them together or switch denominators midway.
* **Name the next test.** Compare segments or message variants only when the lists and observation windows support the comparison. State what you will keep, change or pause.
* **Own a dip early.** Tell the client what fell, what you checked, what you will test and when you will review it. A report is not a defense of the agency.
* **Manage service boundaries.** Batch calls, set response expectations, record small requests, and close support windows in writing. Scope changes get a separate decision instead of invisible unpaid work.
* **Watch account health.** A slow reply handoff, missing client decisions, quiet meetings or repeated concern can matter before a dashboard changes. Put the signal and owner in the update.

**Port the measurements to another sending stack.** Start with the vendor's documented read-only campaign analytics and email or reply endpoints. Obtain sends, distinct contacted leads, distinct replying leads, interested leads and auto-reply treatment for the same campaign and window. Count people once for lead-based rates; divide distinct replying or interested leads by contacted leads, never by sent messages. If the API documentation does not define a field or its meaning, request an operator-exported aggregate with those columns and its date range. Until then, put `UNVERIFIED` in that field and name the missing source. Get recorded meetings from a documented account record, and complete booked and held totals from the CRM or handoff log. This produces a usable decision draft even when a stack cannot supply every historical field; it does not turn missing data into zero.

**Track A, under $30k monthly revenue:** The owner can send the update directly from a simple campaign and handoff ledger. Do not automate away the interpretation.

**Track B, $30k monthly revenue and up:** A teammate can prepare the metrics and draft, but the account owner writes the interpretation and confirms the client decision. A health score is a triage aid, not a replacement for the client conversation.

## Worked campaign example

An anonymized manufacturing campaign to digital printers used a process observation, pain check, relevant proof and a case-study ask. This is a **cumulative snapshot as of 2026-10-15**, not a comparison with a prior window. The live campaign record shows **3,389 emails sent to 1,146 contacted leads, 31 unique replies (2.7% of contacted leads, including automated replies), and 8 interested replies (0.7% of contacted leads)**. A contemporaneous account record shows **1 meeting recorded; the full count is not in our source data**. See the anonymized number proof.

A client update from this record would say: `Cumulative snapshot as of 2026-10-15. The digital-print segment produced 8 interested replies from 1,146 contacted leads. There is no earlier window here, so no increase is claimed. The sequence's observation and category proof are worth retaining for the next controlled test. 1 meeting recorded; the full count is not in our source data. Held meetings are UNVERIFIED. Account owner: confirm the totals in the CRM, then agree a review date. Client decision: approve the next segment and its proof claim.` The later copy's unsubstantiated humidity-precision claim would stay out of the client report.

## Exercise

Pull the campaign aggregate, a reply sample and the CRM or handoff log for the same reporting window. Fill the update below. If the meeting log is incomplete, mark it incomplete and ask the client owner for the missing disposition.

## When NOT to use this

Do not use this format to disguise a launch delay, claim revenue from replies, compare campaigns with incompatible windows, or present a sending-platform interest flag as a booked meeting. Escalate a serious account issue directly instead of waiting for the next scheduled update.

## Your artifact: client update

* **Reporting window and client goal:**
* **Sends / contacted leads / unique replies / interested replies:**
* **Booked and held meetings, source and completeness:**
* **The one change that matters:**
* **What the evidence does and does not show:**
* **Next test or pause, owner and review point:**
* **Client decision or blocker:**

### The Retention and Expansion System

Lesson id f34b9e9dcb. Source: https://www.skool.com/legion/classroom/80defe3a?md=b641f01d23b5457faa97645e94d029ac

Outcome: Outcome: Produce an account decision memo that earns a renewal or expansion conversation from verified value and a specific next problem.

**Outcome:** Produce an account decision memo that earns a renewal or expansion conversation from verified value and a specific next problem.

**Check before you start:** The memo passes when it separates delivered work, verified client outcomes, open pipeline, unresolved risk, the next problem and the proposed option. The client can see what they would buy and what they would own. Interest flags are not revenue, and a new channel is not an answer to an unproven message.

## Build the memo

* **Plant the continuation early.** On the first call, explain that a completed project can become maintenance or a new scope if the evidence supports it. Do not assume a retainer is owed.
* **Hand over cleanly.** Give the client a done note, operating instructions, access list, owner map and unresolved items. A handoff is part of delivery, not a sales trick.
* **Review value before renewal.** Pull accepted opportunities, held meetings, client follow-up and deals from the client's records. Open the conversation before the current term ends, with the good and the bad visible.
* **Look for a real expansion trigger.** A validated segment, depleted contact pool, repeated client request or a new problem may justify more scope. Name the evidence and what additional work it requires.
* **Offer a choice.** The client can take the handoff and operate it, buy maintenance, or buy a fuller next build. Scope and ownership must differ clearly.
* **Keep account growth systematic.** Review client problems on a calendar, ask for advocacy after value is visible, and compare revenue with the time and risk each account requires.

**Track A, under $30k monthly revenue:** Finish a small project well, hand it over, then present a focused continuation only when the next problem is concrete. Move recurring work away from open-ended hourly arrangements when scope can be defined.

**Track B, $30k monthly revenue and up:** Assign an account owner to the renewal evidence, expansion trigger and client decision. A team should not pitch more volume until delivery and follow-up capacity are confirmed.

## Worked campaign example

An anonymized manufacturing campaign to digital printers used a process observation, pain check, category proof and a low-friction case-study ask. The live record shows **3,389 emails sent to 1,146 contacted leads, 31 unique replies (2.7% of contacted leads, including automated replies), and 8 interested replies (0.7% of contacted leads)**. A contemporaneous account record shows **1 meeting recorded; the full count is not in our source data**. See the anonymized number proof.

The decision memo would not say `expand because sends are up`. It would say: `The segment has produced interested replies. 1 meeting recorded; the full count is not in our source data. Before expanding to a neighboring print segment, confirm the complete meeting disposition, client sales follow-up and category proof for that segment. If those checks pass, propose a scoped next segment; otherwise maintain the current campaign and repair the handoff.` The actual later copy contains a precision claim without adequate substantiation, so that claim is an expansion blocker until verified.

The full memo would be:

* **Delivered and accepted work:** campaign delivery observed; client acceptance UNVERIFIED.
* **Verified outcomes:** 3,389 sends to 1,146 contacted leads; 31 unique replies; 8 interested replies; 1 meeting recorded; the full count is not in our source data.
* **Open pipeline and unknown dispositions:** full booked, held and opportunity counts require the client handoff or CRM.
* **Current risk:** later precision claim lacks proof; do not repeat it in new copy.
* **Next problem:** whether a neighboring print segment has credible category proof and client capacity to follow up.
* **Recommendation:** maintain current work and verify the handoff before expansion.
* **Scope, client owner and next decision:** account owner requests CRM dispositions and category proof; client decides whether to approve a scoped next segment.
* **Evidence that changes the recommendation:** confirmed meeting outcomes, prompt client follow-up, approved proof and delivery capacity.

Only after that evidence is present should the client see distinct options to operate the handoff, maintain the current campaign or build the next segment. The middle option is a real service boundary, not a deliberately weak decoy.

## Exercise

Use a current account's campaign record, client CRM and delivery notes. Fill the memo below. Take it to the client with a recommendation and the evidence that would change your recommendation.

## When NOT to use this

Do not pitch a retainer before the first deliverable is accepted, add a channel to compensate for weak message-market fit, expand into a segment without credible proof, or present interested replies as booked revenue. If the client cannot work the leads already coming in, fix that handoff before buying more volume.

## Your artifact: account decision memo

* **Delivered and accepted work:**
* **Verified outcomes and their source:**
* **Open pipeline and unknown dispositions:**
* **Current risk or service gap:**
* **Next client problem and evidence for it:**
* **Recommendation:** operate / maintain / expand / close:
* **Scope, client owner and next decision:**
* **Evidence that would change the recommendation:**

### Client Pods

Lesson id 4c44420ad3. Source: https://www.skool.com/legion/classroom/80defe3a?md=7eb4d10405a14ac28902c035a2c771bc

Outcome: The lesson Deliver it tells you whether a pod fits and runs the 5-check launch check. This page is the setup.

The lesson [Deliver it](#/l/9775903cf9) tells you whether a pod fits and runs the 5-check launch check. This page is the setup.

![One EmailBison workspace holding a shared fleet of neutral domains. Each assigned inbox carries exactly one client code tag such as client:ACME. Unassigned domains sit parked on a holding page, and a warm reserve waits for new clients. The code names the campaign, scopes the do-not-contact list and credits replies. Moving a domain is four steps: assign, point at the new client's page, retag (add the new tag, then remove the old), pass the redirect check.](img/25bf2582/fc6d24184a174d9eb182b9b680a2e7df.webp)

One EmailBison workspace holding a shared fleet of neutral domains. Each assigned inbox carries exactly one client code tag such as client:ACME. Unassigned domains sit parked on a holding page, and a warm reserve waits for new clients. The code names the campaign, scopes the do-not-contact list and credits replies. Moving a domain is four steps: assign, point at the new client's page, retag (add the new tag, then remove the old), pass the redirect check.

## What a pod is

A pod is one EmailBison workspace plus a fleet of domains and inboxes you own, shared by several clients.

The domains are neutral: plain sales words joined together (booked, sequence, traction, plus lab, desk, works) on a .co. The domain is never the pitch. The landing page it points to is. The fleet is yours, and a client gets domains assigned, never owns them.

## Why use one

A fresh Google or Microsoft inbox needs a full warm-up ramp before it sends at volume (see [Warm up and ramp](#/l/71a5467472)). With domains named after each client, you pay that wait for every client and lose the warming when they leave.

In a pod you pay warm-up once per domain. A new client gets warm domains and sends right away, a client in a deliverability crisis gets warm inboxes the same day, and a churned client's domains go back to the reserve still warm.

**This is a massive moat for any agency.** I keep reserve inboxes warming for about 120 days, and I keep a former client's inboxes when they leave. So a new client starts sending in five days instead of waiting 30. Use that line when you sell.

**Do:** count your clients and how long each waited on fresh domains. That is the cost a pod removes.

## When it fits

Pods pay off most in lead-mercenary offers, where you run many offers at once. Make a page per offer type and point each domain at the page for its offer. This only works if you can tell which inbox sends for which offer, and EmailBison tags on the sender inboxes do that. A pod does not fit when two clients sell to the same people. Put those in different pods.

## Set one up: the 8 steps

1. **Buy neutral domains.** Never the client's name. Spread purchases across registrars instead of buying many at once in one place.
2. **Two inboxes per domain.** Fixed sender names: for client campaigns, use sender names that are not the client's own staff, each still backed by a real person who can answer replies, never invented people. For your own outreach, send under your own name. Many more than that per domain is asking for trouble.
3. **One EmailBison workspace per pod.** Group clients that do not sell to the same people, and keep the group small enough to report on cleanly.
4. **Give every client a code.** Unique across all your pods. Check that no code starts with another code.
5. **Tag every assigned inbox with exactly one client code.** In EmailBison the tag is `client:ACME` on the sender inbox. Start every campaign name with the same code.
6. **Park every unassigned domain.** It points to a holding page. On assign it redirects to the client's page. On churn it goes back to the holding page.
7. **Rotate.** Split the domains into 2 batches. One sends while the other rests fully (no cold sends) but stays in its campaigns so it can still answer leads, then swap. Use the rest period from [Warm up and ramp](#/l/71a5467472).
8. **Keep a reserve.** Warm domains with no client yet. New clients go live from it, and rescues come from it first.

To move a domain to a new client: assign it, point it at the new client's page, retag every inbox on it, confirm the redirect works. Until the redirect check passes, no campaign uses it.

## The client code system

Every client gets a short code, like ACME or NOVA. One code does four jobs: the tag on every inbox, the start of every campaign name, the scope of the do-not-contact list, and the credit for replies.

**Tags: exactly one per inbox.** Not zero, not two. The tag lives on the inbox only, never on the domain, campaign or lead. When a domain changes client, add the new tag first, then remove the old one. If it breaks halfway, the inbox has two tags and sending is blocked, which is the safe failure. The other order can leave an inbox with no tag and nothing telling you.

**Campaign names: the longest code wins.** Names go client, campaign, target, date, version. If you have both `NOVA` and `NOVAX`, a campaign named `NOVAX-...` belongs to NOVAX, even if you meant NOVA. So starting with your code is not enough: check that no longer code also matches. A name that matches no code is an "unknown client": pause the campaign.

## The 5-check launch check

Before any campaign sends, run five checks by hand, or have your own Claude Code check an export of your own data (agent prompt below):

1. **Do-not-contact.** Leads on the list are removed. If many are removed, treat it as a warning, not a pass.
2. **Variables.** Every `{VARIABLE}` in the copy has a value for every lead.
3. **Spintax.** No broken curly brackets.
4. **Plain text.** Plain-text sending is on, or someone signs off on the exception.
5. **Tag match.** Every inbox on the campaign carries exactly this client's code, and its domain points at this client's page.

Tag match makes a shared fleet safe: another client's tag, two tags, no tag, or no inboxes all fail it. A failed check blocks the campaign. A warning launches only when a person signs off and their name goes in the log.

## Do-not-contact has two levels

EmailBison's blocklist covers the whole workspace, so one client blocking a company would block it for every client in the pod. Keep your own list and do not upload it to EmailBison.

* **Client level:** a client's customers, competitors and unsubscribes. Applies to that client only.
* **Fleet level:** hard bounces, spam complaints, spam traps. Applies to every client in the pod, because they are facts about the address.

When a client churns, their list stays on file and their bounces and complaints move up to fleet level.

## Credit replies by campaign

A domain sends for Client A in June and moves to Client B on July 1. A reply to A's June email arrives July 2. Credit by domain owner and Client B gets Client A's lead. So credit by campaign: the name starts with a client code, and that code is the client.

**Do:** credit every reply by the campaign name prefix in your reporting.

## What it costs

Two clients in one pod cannot email the same person (EmailBison keeps one copy of each lead per workspace), the blocklist hits the whole pod, and stats arrive mixed. The two-level list and the campaign-name prefix are the fixes.

**Do:** put clients who sell to the same people in different pods before you set up.

## Template: pod sheet and code list

Copy

```
POD SHEET
pod: <name>
workspace: <EmailBison workspace name>
clients: <code, code, ...>
clients that cannot share this pod: <pairs who sell to the same people>

DOMAINS (one row each)
domain: <neutral domain>
inboxes: <persona names>
batch: <A or B>
last swap date: <date>
status: <assigned | reserve | parked>
assigned client code: <code or none>
points to: <client page | holding page>
redirect check passed: <yes/no, date>

CLIENT CODE LIST
code: <unique across all pods>
client: <internal name only>
pod: <name>
longer code that starts with this one: <none | code>
client-level do-not-contact file: <where it lives>
fleet-level do-not-contact file: <where it lives>
```

## Weak vs good

Name: `NOVA-offer1-uk-2026-10-v1` on inboxes tagged `client:NOVA`, with a `NOVAX` code also in use.

*WEAK (made up, to show the shape): it starts with NOVA, but nobody checked the NOVAX code, so the name is ambiguous.*

Name: `NOVAX-offer1-uk-2026-10-v1` on inboxes tagged `client:NOVAX`. Code list shows no longer code starts with NOVAX.

*GOOD (made up, to show the shape): the code is unique, longer codes are checked, the tag matches, so the tag match check passes.*

## Post it

Share in the Legion community: in General, and in the matching category, no client names or domains:

Copy

```
Offer type: <lead mercenary or other>
Clients I split into different pods and why: <one line>
A code rule that caught a mistake: <one line>
Question: <one line>
```

## Before you run a campaign in a pod

* **Codes and tags:** no code starts with another, and each assigned inbox carries exactly one client tag.
* **Name starts with the code:** and no longer code also matches.
* **Do-not-contact applied:** client level and fleet level, from your own lists.
* **Redirect works:** the domain points at this client's page.
* **Five checks pass:** do-not-contact, variables, spintax, plain text, tag match.
* **Reserve exists:** warm domains with no client, for the next signing or rescue.

## Agent prompt

Run this in your own Claude Code, on your own data. Strip client names and contact details first. The agent drafts, you decide.

Copy

```
Rules: every assigned inbox has exactly one tag like client:CODE; every campaign name starts with the client code; the longest matching code wins; a name matching no code is "unknown client".
I will paste my code list and campaign names with inbox tags (no client names).
For each campaign: which code it matches, any longer code that also matches, any inbox with zero tags, two tags or another client's tag, any campaign with no inboxes. Then list code pairs where one starts with the other. Change nothing.
```

## Related

* [Deliver it](#/l/9775903cf9)
* [Sending Capacity](#/l/3204c25f9c)
* [Warm up and ramp](#/l/71a5467472)

### Hire Card and 30-Day Ramp

Lesson id 85e87a4287. Source: https://www.skool.com/legion/classroom/80defe3a?md=effb92307a444097be7c6a4cfb0abdc9

Outcome: The lesson Run it without burning out tells you when to hire and which seats come first. This page is how.

The lesson [Run it without burning out](#/l/a6b286ac12) tells you when to hire and which seats come first. This page is how.

## The hire card

Every seat gets the same card. Copy it, one per seat.

Copy

```
The seat: <SDR / developer / customer success / growth / GTME account owner>
Where my time goes now: <hours per week, from the hours log>
Why now (the bottleneck it removes): <one sentence>
What they own (outcomes): <list>
Scorecard, 3-5 lines with numbers: <lines>
SOPs that exist for this seat: <list>
Where I'll look: <top universities overseas; sales seats from Latin America, North Africa or South Africa>
The one-line ask in the job post: <sentence>
Monthly cost / value of the hours it frees: <$; $ from the hours log>
Paid test and trial pay: <test; flat rate I set>
Interview questions: <list>
The first 30 days, week by week: <plan>
The date they hit the scorecard alone: <date>
```

## The hiring funnel

Run every applicant through the same four filters, in this order. Drop anyone who skips one.

1. **The ask:** the one-sentence answer in the post. Ignore anyone who skips it.
2. **The thinking test:** a short critical-thinking test, the same for everyone.
3. **The paid test:** pay for it, at a fair rate for your market. Use a synthetic test pack, or strip names, emails, phone numbers and company names from real material. Applicants never see real prospect or client data.
4. **How they take feedback:** give feedback on the test, then watch what they do next. Fixing it fast and asking good questions is a yes. Arguing is a no.

The paid test for each first seat:

* **SDR, reply triage:** 20 sample reply threads. They label each one (do not contact, positive, meeting booked) and draft the next step that books the call. Judge how many positives their next step would turn into a booked call.
* **Developer, SOP to command:** one written SOP and an output you approved. They turn the SOP into one skill and one slash command, with the human gate before anything is sent. Judge how much of the output you would still edit.
* **Customer success, client update:** a made-up week of results. They write the update they would send.

Set the trial terms before you invite anyone, and write them into the invitation:

* **Pay:** a flat rate for the trial work, set by you.
* **No performance incentive:** a trial that misses its KPIs earns no bonus on top.
* **No job security:** the trial is not a job offer. Only the pass line leads to the seat.
* **Pass line:** yes or no at day 30: they run that client's work with level 1 calls on their own, and their first deliverables match what you'd send. For inbox seats, add the week-2 test: the most common reply types handled without asking. Between close applicants, pick whoever fixes their work fastest after feedback.

Count the applicants who reach each step. The counts tell you how many applicants you need per hire.

**Do:** run your first applicant through the four filters.

## First 30 days

* **Week 1:** shadow calls, read threads, co-manage one inbox with every draft reviewed.
* **Week 2:** they own one or two clients' inboxes and escalate every non-standard reply.
* **Weeks 3-4:** add follow-ups and client reporting, one task at a time, each with its SOP.
* **Throughout:** check their work daily at first, and record a quick voice note for each correction.

End the ramp with one pass test and a date.

## Related

* [Run it without burning out](#/l/a6b286ac12)
* [Hire or Automate](#/l/a9bcb10d54) and [SOP to Command](#/l/22662f6f52)

### Full-Funnel Dashboard

Lesson id 0a79e28d61. Source: https://www.skool.com/legion/classroom/80defe3a?md=c14cdff83ceb428e982f8f114d3b35ce

Outcome: The lesson Keep them and grow them tells you what to send each week. This page is how to see the whole funnel in one place.

The lesson [Keep them and grow them](#/l/94719c1c45) tells you what to send each week. This page is how to see the whole funnel in one place.

Use PostHog as the place you read the whole funnel: content, site visits, replies, booked calls and closed clients. Keep the content tracking from [PostHog: what we track](#/l/ea3cc1cf2e) and add a stage map. Keep the agency's own sales and each client's sales in separate views. Snowflake or another warehouse is optional; PostHog alone covers this.

* **Content**: Record to reconcile: Published post or video and tagged-link traffic; What must be connected: Keep the existing post and campaign tags
* **Site**: Record to reconcile: Visits per subdomain and confirmed conversions; What must be connected: The existing events; keep an unattributed row
* **Replies**: Record to reconcile: Human replies and interested replies; What must be connected: Bison, with agreed labels and stable contact IDs
* **Calls**: Record to reconcile: Booked and held calls; What must be connected: Calendar records linked to the same prospect
* **Closed clients**: Record to reconcile: Won deals and actual revenue; What must be connected: CRM and billing; keep signed value apart from money collected

**Minimum viable:** fill these five rows in a weekly sheet by hand. You need no integration to start. A site visit can't prove a reply, and a calendar click can't prove a booked call, so mark each missing connection as unmeasured.

**Track website visitors per subdomain first.** It shows which site, page set or offer is pulling traffic.

1. Put the same PostHog project snippet on every subdomain you run.
2. PostHog records each page's host as the `$host` property by default, for example `offer.example.com` ([PostHog default event properties](https://posthog.com/docs/data/events)).
3. In **Product Analytics**, choose **+ New Insights**, then **Trends**. Pick the **Pageview** event, count unique users, and break down by **Host** (`$host`).
4. Save the insight to your funnel dashboard and check each subdomain's weekly number against what you expect.

If one person moves between your subdomains, PostHog may not join their visits unless cross-domain tracking passes their `distinct_id` and `session_id` across ([PostHog web analytics FAQ](https://posthog.com/docs/web-analytics/faq)). Check one visit across two subdomains before you trust the unique-visitor count.

**Elite: connect the missing events.** Once a client is over 100,000 sends a month, have your developer send reply, booked, held and won events server-side from Bison and the CRM, joined on one person ID ([PostHog server events](https://posthog.com/docs/libraries/node)). A campaign tag alone doesn't join a person. Confirm the event names before anything goes live, then check one anonymized journey and one retried record before you trust the totals. Count each business result once, and leave failed joins visible.

Copy

```
Dashboard scope: <agency acquisition OR one client>
Stage / source system / owner: <fill in>
Event name / source record: <confirmed event name>
Person / opportunity / account join: <stable IDs; unresolved joins visible>
Count-once rule: <how a retry or reschedule avoids a second result>
Current measured value / source check: <counts; match or gap>
Missing connection / next test: <owner; action>
```

Feed the checked numbers into the [Upsell Check](#/l/c596e9a8b6). Missing data can't qualify an offer.

**Do:** add the visitors-per-subdomain insight this week, and fill the five-row stage map for one client.

## Related

* [Keep them and grow them](#/l/94719c1c45)
* [Upsell Check](#/l/c596e9a8b6)

### Upsell Check

Lesson id c596e9a8b6. Source: https://www.skool.com/legion/classroom/80defe3a?md=a67f1e96c84d4c0da0c453024aab5790

Outcome: The lesson Keep them and grow them tells you what to send each week. This page is the check behind an upsell offer.

The lesson [Keep them and grow them](#/l/94719c1c45) tells you what to send each week. This page is the check behind an upsell offer.

Attach the expansion to the part of the client's funnel it can improve. Each week, read every client's funnel from [Full-Funnel Dashboard](#/l/0a79e28d61), match the weak line to one offer, then price it against the extra revenue it could produce.

* **Low close rate after calls**: Proposed upsell: Three video sales letters (VSLs), used before and after calls; Revenue case to calculate: Held calls x proposed improvement in close rate x revenue per win
* **Low show-up rate**: Proposed upsell: A show-up rate system; Revenue case to calculate: Booked calls x proposed improvement in show rate x observed close rate x revenue per win
* **Reach is small next to the remaining target market**: Proposed upsell: A higher volume tier; Revenue case to calculate: Added eligible reach x observed conversion to wins x revenue per win
* **Many tier 1 contacts sit behind security gateways**: Proposed upsell: LinkedIn outreach to that segment; Revenue case to calculate: Added reachable contacts x that channel's conversion x revenue per win
* **Weak response from companies with over 300 employees**: Proposed upsell: A one-time upmarket gifting campaign; Revenue case to calculate: Eligible recipients x proposed added conversion x revenue per win

A low metric starts an investigation. It doesn't prove the package will fix it, and a proposed improvement is an assumption until tested. Use the client's own rates. Where the client has no rate for a channel or for gifting, label the example hypothetical and show only the formula. Don't make up a rate.

**Put two gates before the flag.**

* **Gate 1, ROI:** the client hit their agreed ROI in the last 30 days. ROI = closed revenue from campaign-sourced meetings x the client's margin / your fees, measured monthly from launch.
* **Gate 2, value over price:** project the added client gross profit over the same period as the upsell price, from the client's own deal value. The ratio must be over 2.5, not equal to it.

Missing inputs or a failed gate keep the offer unflagged.

Copy

```
Account / evidence window: <anonymous label; dates>
Weak metric / target / source: <from the weekly report>
Agreed ROI / ROI in the last 30 days: <target; closed revenue x margin / our fees>
ROI gate passed: <yes / no / unknown>
Suggested package / metric it changes: <one mapped offer>
Eligible added reach or calls: <deduplicated count>
Observed rates / proposed uplift: <label evidence versus assumptions>
Projected added client gross profit / period: <amount; from the client's deal value>
Upsell price for that same period: <amount; all charges>
Value / price: <ratio, must exceed 2.5>
Flag: <yes only if both gates pass; otherwise unflagged>
GTME account owner / next review: <person; date>
```

**Minimum viable:** run the check in a weekly sheet per client. **Elite:** once a client is over 100,000 sends a month, have code read each account's funnel (the PostHog funnel in [Full-Funnel Dashboard](#/l/0a79e28d61)), run the same rules and show the metric, package, price and revenue case together. A flag prepares an offer for the account-owning GTME. It is never an automatic purchase.

A client with no results after the full test list is not an upsell. See [when to fire a client](#/l/94719c1c45).

**Do:** fill the opportunity card for one account. Leave it unflagged if the evidence is missing.

## Related

* [Keep them and grow them](#/l/94719c1c45)
* [Full-Funnel Dashboard](#/l/0a79e28d61)

### Run the Agency by Its Numbers

Lesson id 02a9b8b35c. Source: https://www.skool.com/legion/classroom/80defe3a?md=5cdd19e56339490084b43f29a77f18bf

Outcome: The lesson Hiring tells you how to run the team. This page is the weekly check behind it.

The lesson [Hiring](#/l/a6b286ac12) tells you how to run the team. This page is the weekly check behind it.

The agency and its clients all come down to numbers. What matters most is how far you can scale what works campaign-wise, so the scorecard ends with the room each client's campaigns have left.

**Minimum viable:** one weekly sheet with these rows for the agency and each client. **Elite:** add per-client room-to-scale and expansion cases once a client is over 100,000 sends a month.

Use one weekly scorecard for the agency and each client. Pull billing, cost, campaign and booking data for the same date range. Write the denominator beside every rate. A green number is a reason to repeat what works, not to stop checking it.

* Gross margin - How to calculate it: (Client revenue minus direct delivery costs) / client revenue. Direct costs are everything it costs to run one client for a month: people's time, tools, sending and data. Shared overhead sits below the line.; Healthy line: **60% or more.**; If below the line: Price the work again, inspect direct costs by client and cap data spend. Fix the largest leak before adding volume.; If above the line: Keep the delivery method. Check whether added volume or a new hire would lower the margin.
* Net margin - How to calculate it: (Client revenue minus direct delivery costs minus shared overhead) / client revenue, for the agency and for each client. Shared overhead is the cost no single client carries, such as your own acquisition, non-delivery salaries and shared tools. Split it across clients by their share of revenue.; Healthy line: **20% or more.** A line to steer by, not a measured Legion benchmark.; If below the line: If gross margin is healthy but net margin is not, the leak is overhead. List the shared costs and fix the largest one.; If above the line: Keep the cost base. Check that a new hire or tool will raise results enough to keep net margin.
* Client acquisition cost - How to calculate it: Sales and marketing cost to win new clients / new clients won, over one fixed period. Compare it with client lifetime value: what an average client pays you over the whole time they stay (monthly fee x average months retained).; Healthy line: **At most 33% of client lifetime value.** That is your max spend to get a client. Play within it.; If below the line: If under the cap, keep the channel and test whether more of the same work wins clients.; If above the line: If over the cap, stop buying more of that channel until the offer, conversion or cost is fixed.
* Human reply rate - How to calculate it: Distinct human repliers to a week's sends / that week's sends, checked about a week later. Exclude automatic replies.; Healthy line: **At least 2%.**; If below the line: Check delivery, list fit, offer and copy before adding send volume.; If above the line: Keep the winning list and angle; read interest and bookings before scaling.
* Interested reply rate - How to calculate it: Distinct interested repliers / distinct human repliers, in the same window.; Healthy line: **At least 8%.**; If below the line: Recheck who was targeted and whether the offer names an outcome they want. Test the offer and message on a small list.; If above the line: Keep the offer and move attention to booking the interested people.
* Booking rate - How to calculate it: Booked calls / positive (interested) repliers.; Healthy line: **At least 33%.**; If below the line: Make the next step easier, respond quickly, and inspect the handoff from interest to calendar.; If above the line: Keep the booking process; check whether calls actually happen and become clients.
* Client results - How to calculate it: Clients who reach their agreed ROI / clients whose first 30 days have ended. ROI = closed revenue from campaign-sourced meetings, times the client's margin, divided by your fees, measured monthly from launch.; Healthy line: **Coaching target: 80% reach ROI within 30 days.** This is a target to coach toward, not a measured Legion benchmark.; If below the line: Review fit, promise, targeting and delivery. Stop repeating an offer that fails to prove value.; If above the line: Capture proof, ask for feedback and test whether the result repeats across clients.
* New clients versus churn - How to calculate it: New clients signed in the period compared with clients lost in the same period. Keep the next period's known at-risk clients visible.; Healthy line: **Pipeline covers expected churn plus your growth target.** The owner sets the growth target.; If below the line: Protect time for the agency's own acquisition and fix the failing funnel stage. Do not count hoped-for referrals as planned sales.; If above the line: If wins cover losses, check delivery capacity and margin before hiring or taking more clients.
* Data spend versus limit - How to calculate it: Actual data spend / approved data budget, by campaign ID. The budget covers every step of the campaign.; Healthy line: **Default $60 per campaign** without approval for more; smaller jobs get smaller budgets.; If below the line: If below budget, check lead quality and results before spending unused budget.; If above the line: If above budget, stop, report what is left and ask for more. Pause discretionary lookups, use cached results and find a cheaper source for misses.
* Team time per client versus client value - How to calculate it: Team hours spent on the client / client revenue, over the same period. Log hours by client every day.; Healthy line: **At most 2x the agency-wide figure** (all team hours / all client revenue). Exit rule: no results after the full test list, and the client takes most of the team's time.; If below the line: Keep the client and keep logging hours.; If above the line: Run the full test list in [Before you give up on a client](#/l/94719c1c45). If results still do not come and the client takes most of the team's time, fire the client.
* Clients per GTM - How to calculate it: Active clients / GTMs who own accounts.; Healthy line: **10 clients per GTM.** An individual GTM should be able to handle 10.; If below the line: Check where that GTM's hours go before adding a seat; automate the repeated work.; If above the line: Check results and time per client before adding more accounts to that GTM.
* Campaign room to scale - How to calculate it: Remaining reachable target market / current monthly reach, by client and channel. Example: a target market of 300,000 companies with 30,000 to 50,000 reached each month on the current tier.; Healthy line: **6 months or more of reach left** at the current monthly reach triggers an expansion case. The example has 6 to 10 months left, so it clears the line.; If below the line: Little room left: improve rates on the current market before adding volume.; If above the line: Room left and healthy rates: build the expansion case below and project the added leads and cost.

Scale only real winners. Judge a campaign after at least 500 and no more than 1,000 contacts. By positive replies as a share of replies: 20%+ pour in all the volume you have, over 12% ramp up hard, 8% to 12% hold volume and keep testing. Each week, add 20% volume to the top version only if it clears that rule.

## Check each client for the next move

Run the same metric check on every client. Mark the weak line even when the account looks healthy overall. First decide whether the client and offer are still a good fit. Fix work you promised but have not delivered. If the fit is poor and the result cannot be repaired, make a keep-or-exit decision rather than carrying a bad account.

Fire a client who gets no results after the full test list, down to gift-card or charity-donation offers to get people on calls, and who takes most of your team's time. The test list is [Before you give up on a client](#/l/94719c1c45).

When a weak metric points to reachable demand, build an expansion case. Estimate the remaining target market, how many additional people or accounts you can reach, which channel can reach them, the likely result from that added volume, and the client's added cost. Use the client's own observed rates for the projection. For example, if email security filters block a large-account segment, model an alternate channel such as LinkedIn InMail and its cost before recommending it. Present an upsell only when the projection shows how more reach could produce more qualified leads. Mark unknown rates as assumptions.

## Track time per client against its value

Log team hours by client every day, beside the top-four report. At the end of the week, set each client's hours against what that client pays. A client taking most of the team's time is the first one to check against the exit rule above. You cannot see this without the hours log. The [Upsell Check](#/l/c596e9a8b6) uses the same rule.

## The weekly numbers routine

1. Each team member reports only their **top four** completed things each day. Put the KPI each item was meant to move next to it. If an item has no KPI, ask why it took priority.
2. At the end of the week, reconcile the scorecard with billing, cost, campaign and calendar records. Compare the daily items with the KPI movement. Keep the reporting window and each rate's denominator visible.
3. Run the per-client metric check, including healthy accounts with one weak line. For each client, choose a repair, a justified expansion projection, or a keep-or-exit decision. Name one owner and the next review date.
4. Total the week's hours by client against client revenue, and each GTM's client count against 10. Apply the exit rule to any client with no results after the full test list who takes most of the team's time.
5. Review each team's data spend against its approved limit. Share useful cost-saving methods across the team. Pay only the agreed rewards: $200 per collected testimonial, 10% of two months' savings for a cheaper workflow at 96%+ accuracy, $250 to the account team when a client pays for a fourth month, and 10% of an upsell's gross profit from its first two months to the account-owning GTME.

## Cut lookup costs without losing results

Moved here from Run it without burning out on 2026-11-21 (that lesson sits at Skool's body limit). Read it after Step 7 of Watch the money every day.

A cheaper lookup that creates unusable records is not a saving. Compare the same amount of accepted work before and after any change. Copy this before you swap a provider:

Copy

```
Period and campaign: <same period before and after>
Accepted result: <what makes a record or model answer usable>
Current requests and actual cost: <count; dollars>
Saved-data hits / exclusions / unresolved records: <counts>
Proposed subscriptions / API / hosting / labour: <dollars each>
Proposed accepted results and cost: <count; dollars>
Saving: <current total minus proposed total>
Owner / spend limit / test result: <fill in>
```

**Pick savings that keep paying.** A saved record you reuse next month saves again every month. A one-off provider trick saves once, then the price or allowance changes. Build the lasting pieces first: your own database, exclusions at every handoff, and the free tools members already have. Provider swaps come after.

**Minimum viable: stop paying twice.** You don't need to build scrapers. Run these in order before any paid lookup:

1. **Own database first.** Check your saved table ([Save everything, build your own database](#/l/c624d55548)) before an outside source. Freshness: email 3 months at most and reverified before reuse; employment rechecked right before every load; company size and funding rechecked after 6 months. Save every accepted result with its source and date.
2. **Directories before paid discovery.** Run the matching directory scraper in the [Scraper Pack](#/l/38a9fc6697) (Google Maps, Clutch, ThomasNet, app stores, Steam) and keep its source and date with each domain.
3. **Exclusions at every handoff.** Before the next provider, drop duplicates, rows already resolved, client exclusions and out-of-scope records. Forward only what is still unresolved.
4. **Public company data before paid profiles.** Run the [Free Enrichment API](#/l/f3bb168b7e) or `scrape enrich <domain>` for free public company data. Buy paid profile data only for fields still missing.
5. **MX before contact enrichment.** Run the domain through the [MX Gateway Detector](#/l/2e79630a50). Set security-gateway accounts aside instead of buying their full contact data now.
6. **Free scrapers before paid scrapers.** For page text, try a plain Python fetch, then Cheerio for misses. A paid scraper is the last step. Stop at the first usable page: readable main text with the fields the step needs.

**Elite: route the remaining work.** Once any one client is over 100,000 sends a month, add these:

* **Subscriptions for heavy model work.** Keep heavier model work on subscriptions you already own. Buy more seats only for demand you have measured. Only two models go through the metered API: Luna 6 for enrichments and Haiku 5.5 for fan-out research. Put fixed instructions first and the changing record variables at the bottom of the prompt, then check your own cache hits before you count any saving.
* **Search through RapidAPI before Serper.** Run the free enrichment step first. Send only its misses to the google-search74 listing in [RapidAPI scrapers](#/l/9579a645ba); read its plan price before a big run. For the misses, follow that lesson's fallback: TinyFish search, then Exa.
* **Exa for final-mile questions only.** Use one Exa account per company, on its free monthly credits. Don't rotate several accounts. Stop when the month's free credits run out.
* **Rent a GPU only after one capped test beats your API bill on the same job.** Test DeepSeek 4.1 Flash on your busiest daily model job, such as reply classification: 1,000 records beside your current API, capped at $25 of GPU rental. Count rental hours, idle hours, setup, maintenance and rejected outputs. A GPU pays only if you keep it busy; if no job does, stay on the API.

GPU price examples, not quotes. Confirm stock, hardware, billing and model fit before a test.

* RunPod - Dated example: Serverless H100 $4.79/GPU-hour; RTX 4090 $1.10/GPU-hour (read 2026-10-26); Source: [RunPod pricing](https://www.runpod.io/pricing)
* Vast.ai - Dated example: Marketplace rates move; interruptible advertised 50%+ cheaper than on-demand (read 2026-10-26); Source: [Vast.ai pricing](https://vast.ai/pricing)
* Thunder Compute - Dated example: H100 SXM instance $3.20/GPU-hour; A100 80GB $1.09/hour (read 2026-10-26); Source: [Thunder Compute pricing](https://www.thundercompute.com/pricing)
* Lambda - Dated example: Billed by GPU-hour; get a live quote (read 2026-10-26); Source: [Lambda on-demand cloud](https://docs.lambda.ai/on-demand-cloud/overview/)

**Price the plan before you promise savings.** This is the database lesson's illustration, not a measured result. A 5,000-contact repeat with 2,000 fresh saved hits, at an illustrative $0.10 per enrichment and $0.001 per verification:

* Current repeat bill: $500 (5,000 x $0.10)
* Verify saved hits: $2 (2,000 x $0.001)
* Enrich the remaining misses: $300 (3,000 x $0.10)
* Gross difference: **$198**
* Net saving: Not established until you subtract your own hosting bill and logged hours

Use your own bills and fresh, reverified hits. Don't infer lookup requests from sends.

**Compare last month's bill with the cheaper route.** Take last month's bill for one job. Run the cheaper route on the same job for a month. Compare the two bills and the accepted results. Count subscriptions and hosting once, and add setup, labour, retries and idle capacity to the new route.

**Starter data.** Start with the free [People Data Labs company dataset](https://docs.peopledatalabs.com/docs/free-company-dataset). For places and business listings, use the open places data at [opendata.org](https://opendata.org/) or the [Overture Places guide](https://docs.overturemaps.org/guides/places/) (see [Free data sources](#/l/13ef68bf47)). Check coverage, freshness and licence before loading either.

**Do:** fill the before-and-after card for one campaign's biggest lookup cost, and write which free step goes in front of it.

## Job, then Tool

* Find people: AI Ark
* Find emails: Your own database, QuickEnrich, then AI Ark
* Check emails: An email verifier
* Send and warm: Your sequencer: EmailBison or PlusVibe first, Instantly as the fallback
* Inboxes: An inbox provider
* Domains: A domain registrar
* Run the work: Claude Code

## Worked example

Made up, to show the shape. Planning lines are the Client Equation's and the hours lines are from the client-book protocol.

* **Month 0:** 4 clients on a $5,000 flat retainer and 1 rung-1 client on a $1,500 tech retainer plus per lead. Retainer MRR $21,500. Each client costs $1,000 a month to run. The founder works 38 hours a week, 5 of them admin.
* **Month 1:** 15,000 contacts make 1 new client at $5,000. Retainer MRR $26,500. Client hours 4 x 2 + 1 x 2 + 1 x 6 = 16. Free hours 38 - 16 - 5 = 17.
* **Month 2:** the rung-1 client pays for its fourth month, so the trigger fires and it moves to $5,000. 1 new client. Retainer MRR $35,000. Client hours 6 x 2 + 1 x 6 = 18. Free hours 15.
* **Month 3:** 1 client at risk leaves. Sending doubles to 30,000 contacts for 2 new clients. Retainer MRR $40,000. Client hours 6 x 2 + 2 x 6 = 24. Free hours 9, under 15.
* **The hire:** a setter who takes home about $2,000 a month. $2,000 / ($5,000 - $1,000) = 0.5, so 1 client covers it. The search starts 3 weeks before month 3, and the hire pays in month 3, the month the second new client lands.

## Related

* [Hiring](#/l/a6b286ac12)
* [Agency Scorecard](#/l/1eb21fce83)
* [Upsell Check](#/l/c596e9a8b6)