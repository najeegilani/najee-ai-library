# Microsoft's AI Agents for Beginners

Source (what Najee sent): https://x.com/Cyb3rMik3/status/2128236649200894015 (Michalis Michalos, @Cyb3rMik3, verified blue. The X display name is stylized as ᴍɪᴄʜᴀʟɪs ᴍɪᴄʜᴀʟᴏs. 4,026 followers when saved. Location on the profile: Greece. Profile bio: "Regional Threat Protection Tech Lead @Microsoft | Former Microsoft MVP | Father 👭/Husband👫/🍷&⌚️ enthousiast/Explorer ✈️ |  Views my own." His profile link, https://t.co/1XmI16llBu, resolved to https://michalos.net, which redirected to https://www.michalos.net/. On 3 Dec 2026 about 2:24 PM Asia/Karachi, https://michalos.net, https://www.michalos.net/, and https://www.michalos.net/about/ all returned HTTP 200. The about page identifies him as Michalis Michalos, a Senior Cloud Solution Architect and Europe South Threat Protection Lead at Microsoft, a former Microsoft MVP, and previously a cybersecurity manager at Alpha Bank and a cybersecurity professional at PCCW Global. Those titles are from his own site and X bio, which do not use the same wording, and they were not independently verified here. The about page also lists LinkedIn, https://www.linkedin.com/in/mmihalos/, and GitHub, https://github.com/cyb3rmik3. A HEAD request to the LinkedIn URL returned HTTP 405, which is common for LinkedIn. The GitHub profile returned HTTP 200.)
Course (the linked material): https://github.com/microsoft/ai-agents-for-beginners (also https://aka.ms/ai-agents-beginners, which resolved to the same repo)
Owner: Claudia
Use case: When you want a free, official Microsoft 18-lesson course on building AI Agents, covering design patterns, tool use, RAG, multi-agent systems, MCP, memory, computer use, local agents, and security, with Python samples in Microsoft Agent Framework.
Images: `/home/box/resource-library/claudia/2026-12-03-cyb3rmik3-ai-agents-for-beginners-images/` (also copied to `/home/box/ai-library/2026-12-03-cyb3rmik3-ai-agents-for-beginners-images/`)

Claudia should apply this resource only when Najee asks for it by the name "Microsoft's AI Agents for Beginners", not as a default.

This is not already in the library. The X post itself is one sentence plus a link. Michalis did not write the course. It is Microsoft's official open-source course, MIT licensed, described on GitHub as "18 Lessons to Get Started Building AI Agents." This is a different resource from [Codez's T3 Code Agent Teams Course](/home/box/resource-library/claudia/2026-11-23-0xcodez-t3-code-agent-teams-course.md), [Erwin's Multi-Agent Orchestrator from Scratch](/home/box/resource-library/claudia/2026-12-03-erwinwu-multi-agent-orchestrator.md), and [Anthropic Academy Course Ranking](/home/box/resource-library/claudia/2026-11-20-anthropic-academy-course-ranking.md). Those earlier saves cover a T3 Code product course, an architecture reading of orchestration tools, and a ranked Anthropic Academy catalog. This one is Microsoft's own beginner curriculum, built around Microsoft Agent Framework and Microsoft Foundry.

Posted time (Asia/Karachi): 3 Dec 2026 at 2:15 AM PKT (2 Dec 2026 21:15:32 UTC). Saved 3 Dec 2026 at about 2:25 PM Asia/Karachi.

Engagement when saved (X API, 3 Dec 2026 about 2:22 PM PKT): 11,213 views, 267 likes, 27 reposts, 2 replies, 286 bookmarks, 1 quote.

The API returned no article, no note_tweet, and no attached media. The post text, kept as posted, is:

A course teaching everything you need to know to start building AI Agents

The t.co link in that post, https://t.co/IyV17brCIS, expands to https://github.com/microsoft/ai-agents-for-beginners. On 3 Dec 2026 about 2:22 PM PKT, the source post URL and the GitHub repo both returned HTTP 200.

The course material below was taken from the repo README, [Course Setup](https://github.com/microsoft/ai-agents-for-beginners/blob/main/00-course-setup/README.md), [Study Guide](https://github.com/microsoft/ai-agents-for-beginners/blob/main/STUDY_GUIDE.md), [Changelog](https://github.com/microsoft/ai-agents-for-beginners/blob/main/CHANGELOG.md), and `requirements.txt`, fetched from the `main` branch on 3 Dec 2026 about 2:23 PM to 2:24 PM Asia/Karachi. The 18 lesson READMEs were not copied in full. Use the official lesson links.

The X post and the course contain no paid pitch and no checkout link. The GitHub repo is free and MIT licensed. The course does not list dollar prices. The main hands-on path requires an Azure subscription, a Microsoft Foundry project, and a deployed model (the setup example is `gpt-5-mini`), so running the notebooks may incur Azure charges that are not stated in the course. MiniMax and Novita AI are optional third-party APIs; their prices were also not listed in the course. Foundry Local is described in the study guide as a way to run models on-device with no cloud and no API keys.

## Course cover

`00-repo-thumbnail.png` (2400×1350). Official README thumbnail from `images/repo-thumbnailv3.png`. The post itself had no attached images.

## Repo facts when saved

From the GitHub API on 3 Dec 2026 about 2:24 PM Asia/Karachi:

- https://github.com/microsoft/ai-agents-for-beginners
- Description: "18 Lessons to Get Started Building AI Agents"
- License: MIT
- Default branch: `main`
- Stars: 81,624. Forks: 26,695. Watchers (subscribers): 599. Open issues: 3.
- Created: 28 Nov 2024 at 3:42 PM PKT (28 Nov 2024 10:42:52 UTC).
- Last push when saved: 3 Dec 2026 at 11:25 AM PKT (3 Dec 2026 06:25:39 UTC).
- Homepage field: https://aka.ms/ai-agents-beginners, which resolved to the same repo (HTTP 200).

The earlier GitHub HTML page fetch showed 81,622 stars, 2 fewer than the API count a few minutes later. Both are point-in-time figures.

## What the course is

Microsoft's stated tagline, which is also the entire text of Michalis's post, is: "A course teaching everything you need to know to start building AI Agents."

The README says the course covers the fundamentals of building AI Agents, and that each lesson covers its own topic, so you can start wherever you like. If this is your first time building with generative AI models, it points to the related [Generative AI For Beginners](https://aka.ms/genai-beginners) course (21 lessons). That aka.ms link resolved to https://github.com/microsoft/generative-ai-for-beginners/tree/main?WT.mc_id=academic-105485-koreyst (HTTP 200).

Each lesson includes:

- A written lesson in the lesson README, and a short video (lessons 01 through 13; lessons 14 through 18 had no video link in the lesson table when saved)
- Python code samples using Microsoft Agent Framework with Microsoft Foundry
- Links to extra resources

The study guide says the code samples use Microsoft Agent Framework (MAF) and target the Azure OpenAI Responses API, which it calls the recommended API going forward. You connect either through a Microsoft Foundry project (`FoundryChatClient`) or to Azure OpenAI directly (`OpenAIChatClient`). The setup README says all Python notebooks are labelled `*-python-agent-framework.ipynb`. There are also .NET samples for some lessons.

The course has translations maintained with [Co-op Translator](https://github.com/Azure/co-op-translator) (HTTP 200). The README warns that 50+ language translations significantly increase the download size, and that a full clone with history can be large (it says about 3 GB). It recommends a sparse checkout that excludes `translations` and `translated_images`, or a shallow clone. Those size figures are the course's own, not re-measured here.

Help is pointed to the [Microsoft Foundry Discord](https://aka.ms/ai-agents/discord), which resolved to https://discord.com/invite/kzRShWzttr (HTTP 200). The README also badges https://discord.com/invite/ATgtXmAS5D, which returned HTTP 200.

## What you need to run the code

From the Course Setup README:

- Python 3.12 or later, ideally in a virtual environment, then `pip install -r requirements.txt`
- Azure CLI, from https://aka.ms/installazurecli (HTTP 200; it resolved to a download host at azurecliprod.blob.core.windows.net/install)
- An Azure subscription, for access to Microsoft Foundry and Microsoft Foundry Agent Service
- A Microsoft Foundry project with a deployed model, for example `gpt-5-mini`, created at https://ai.azure.com (HTTP 200). The setup says a hub is not required.
- For .NET samples: .NET 10 SDK or later (https://dotnet.microsoft.com/download/dotnet/10.0 returned HTTP 200)

Most notebooks authenticate with `az login` through `AzureCliCredential` or `DefaultAzureCredential`, so they do not need API keys in `.env`. The two required environment variables for most lessons are:

- `AZURE_AI_PROJECT_ENDPOINT`
- `AZURE_AI_MODEL_DEPLOYMENT_NAME` (example: `gpt-5-mini`)

Optional extras, still from the setup guide:

- Azure AI Search for lessons 5 and 16, if you want a real index instead of the in-memory knowledge base those notebooks already run with. The Lesson 16 notebook still uses key-based auth when you point it at Azure AI Search (`AZURE_SEARCH_SERVICE_ENDPOINT` and `AZURE_SEARCH_API_KEY`). The guide says keyless Entra ID is the better pattern for your own production code.
- Direct Azure OpenAI variables for some notebooks in lessons 6 and 8 (`AZURE_OPENAI_ENDPOINT`, `AZURE_OPENAI_DEPLOYMENT`, and an optional API key). The setup says these samples previously used GitHub Models, which is deprecated and does not support the Responses API. The study guide adds that GitHub Models is retiring in July 2026.
- `BING_CONNECTION_ID` if you run the Lesson 8 Bing grounding workflow.
- MiniMax, as a drop-in OpenAI-compatible option for samples that use `OpenAIChatClient`, when `MINIMAX_API_KEY` is set. The guide lists models such as `MiniMax-M3`, and a default base URL of `https://api.minimax.io/v1`. It links [MiniMax](https://platform.minimaxi.com/), which on this save redirected to https://platform.minimax.cn/ (HTTP 307 then a final page). A bare GET of `https://api.minimax.io/v1` returned HTTP 404, which is expected for an API root, not evidence the service is down. The guide says model names and availability can change.
- Novita AI, as another OpenAI-compatible option (example models include `moonshotai/kimi-k3`). The current samples do not automatically read `NOVITA_*` variables; you have to pass them when constructing `OpenAIChatClient`. https://novita.ai/llm-api resolved to https://novita.ai/models/llm (HTTP 200). The key-management URL redirected to a login page.
- Foundry Local, to run models on your own machine with no cloud. Install via `winget install Microsoft.FoundryLocal` or `brew install foundrylocal`. The study guide calls this ideal for offline or cost-free experimentation. The setup notes that Foundry Local exposes an OpenAI-compatible Chat Completions endpoint, not the full Responses API. https://foundrylocal.ai resolved to https://www.foundrylocal.ai/ (HTTP 200). Lesson 17 uses Foundry Local with Qwen.

Pinned Python packages include `agent-framework-core==1.10.0` and matching 1.10.x Foundry and OpenAI packages, plus `mcp[cli]<2`, `openai>=1.108.1`, `foundry-local-sdk>=2.0.1,<3`, and security-related packages for Lesson 18.

## The 18 lessons

Official lesson table from the README, with video links checked on 3 Dec 2026 about 2:24 PM PKT (all 13 video URLs returned HTTP 200). Extra-learning links in the table mostly go to https://aka.ms/ai-agents-beginners/collection, which resolved to https://learn.microsoft.com/en-us/collections/7801c8tkj3x730 (HTTP 200). The one-line "what you learn" text is from the study guide.

| Lesson | What you learn, from the study guide | Text | Video |
| --- | --- | --- | --- |
| 01. Intro to AI Agents and Agent Use Cases | What makes an agent different from a basic chatbot. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/01-intro-to-ai-agents/README.md) | [Video](https://youtu.be/3zgm60bXmQk) |
| 02. Exploring AI Agentic Frameworks | How frameworks help with models, tools, state, and workflows. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/02-explore-agentic-frameworks/README.md) | [Video](https://youtu.be/ODwF-EZo_O8) |
| 03. Understanding AI Agentic Design Patterns | Common patterns for designing agent behavior. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/03-agentic-design-patterns/README.md) | [Video](https://youtu.be/m9lM8qqoOEA) |
| 04. Tool Use Design Pattern | How agents call tools to get data or take action. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/04-tool-use/README.md) | [Video](https://youtu.be/vieRiPRx-gI) |
| 05. Agentic RAG | How retrieval grounds agent answers in documents or data. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/05-agentic-rag/README.md) | [Video](https://youtu.be/WcjAARvdL7I) |
| 06. Building Trustworthy AI Agents | How to add guardrails, oversight, and safer behavior. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/06-building-trustworthy-agents/README.md) | [Video](https://youtu.be/iZKkMEGBCUQ) |
| 07. Planning Design Pattern | How agents break larger goals into smaller steps. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/07-planning-design/README.md) | [Video](https://youtu.be/kPfJ2BrBCMY) |
| 08. Multi-Agent Design Pattern | When to split work across specialized agents. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/08-multi-agent/README.md) | [Video](https://youtu.be/V6HpE9hZEx0) |
| 09. Metacognition Design Pattern | How agents can review and improve their own output. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/09-metacognition/README.md) | [Video](https://youtu.be/His9R6gw6Ec) |
| 10. AI Agents in Production | What changes when an agent moves from demo to production. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/10-ai-agents-production/README.md) | [Video](https://youtu.be/l4TP6IyJxmQ) |
| 11. Using Agentic Protocols (MCP, A2A and NLWeb) | How protocols connect agents to tools and other agents. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/11-agentic-protocols/README.md) | [Video](https://youtu.be/X-Dh9R3Opn8) |
| 12. Context Engineering for AI Agents | How to select, trim, isolate, and manage context. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/12-context-engineering/README.md) | [Video](https://youtu.be/F5zqRV7gEag) |
| 13. Managing Agentic Memory | How agents can save useful information across interactions. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/13-agent-memory/README.md) | [Video](https://youtu.be/QrYbHesIxpw) |
| 14. Exploring Microsoft Agent Framework | Framework-specific building blocks for agents and workflows, plus hosting LangChain/LangGraph agents on Microsoft Foundry. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/14-microsoft-agent-framework/README.md) | No video listed |
| 15. Building Computer Use Agents (CUA) | How agents can interact with browser or UI surfaces, including examples like Microsoft Project Opal. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/15-browser-use/README.md) | No video listed. Extra link: [browser-use Playwright docs](https://docs.browser-use.com/examples/templates/playwright-integration) (HTTP 200; resolved to the Playwright section of the docs) |
| 16. Deploying Scalable Agents | How to take an agent from prototype to a scalable, observable production deployment on Microsoft Foundry. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/16-deploying-scalable-agents/README.md) | No video listed. Extra link: [Foundry Agents overview](https://learn.microsoft.com/azure/ai-foundry/agents/overview) (HTTP 200) |
| 17. Creating Local AI Agents | How to build local-first agents that run entirely on your machine with Foundry Local and Qwen. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/17-creating-local-ai-agents/README.md) | No video listed. Extra link: [Foundry Local](https://learn.microsoft.com/azure/ai-foundry/foundry-local/) (HTTP 200) |
| 18. Securing AI Agents | How to make agent actions more auditable and tamper-evident. | [README](https://github.com/microsoft/ai-agents-for-beginners/blob/main/18-securing-ai-agents/README.md) | No video listed |

The study guide's suggested first path is: read Course Setup, complete lessons 01 through 06 in order, keep one small demo idea in mind, and after each lesson ask what the agent can do now that it could not do before. Its running example is a course-helper agent that finds lessons, summarizes what to read, and gives a short practice task. If you are new to agents, it says not to skip lessons 01 through 06.

Other suggested paths from the study guide:

- Build an agent that uses tools: start at 04, then 05, 07, 14
- Build a RAG-based agent: start at 05, then 04, 06, 12
- Design multi-step workflows: start at 07, then 08, 09, 14
- Understand multi-agent systems: start at 08, then 07, 09, 11
- Prepare agents for production: start at 06 and 10, then 12, 13, 16, 18
- Deploy and scale agents on Foundry: start at 10 and 16, then 06, 13, 18
- Build local or offline-first agents: start at 17, then 04, 05, 11
- Explore protocols and browser automation: start at 11 and 15, then 10, 18

The suggested capstone is a small agent that helps a learner navigate this repository: accept a topic, find the most relevant lessons, summarize what to read first, suggest one hands-on task, and show which files or links were used. A stretch version adds memory of a preferred language, a short plan, a self-check, tool-call logs, and confirmation before browser or UI automation.

The repo also ships smoke-test catalogs under `tests/` for deployable agents in lessons 01, 04, 05, and 16, wired to the [AI Smoke Test](https://github.com/marketplace/actions/ai-smoke-test) GitHub Action (HTTP 200).

## Recent course changes worth knowing

The changelog's latest dated entry is 2 Dec 2026, the same UTC calendar day as Michalis's post. It updates Lesson 02 with a Microsoft agent-types overview, switches service wording to Microsoft Foundry Agent Service (formerly Azure AI Agent Service), and notes that Foundry declarative workflows (preview) retired on 1 December 2026. It says sources were checked on 2 December 2026, and that code samples were unchanged in that particular update.

An earlier 14 July 2026 entry says the course moved off deprecated `gpt-4.1` / `gpt-4.1-mini` models to `gpt-5-mini`, with those older models given a published retirement date of 14 October 2026. Those dates and deprecations are from the changelog, not re-checked against Azure's official retirement pages here.

## Link notes

These official short links still work, but two of them land on older Learn URLs rather than current "Foundry" paths:

- https://aka.ms/ai-agents-beginners/ai-foundry resolved to https://learn.microsoft.com/en-us/azure/ai-studio/what-is-ai-studio (HTTP 200)
- https://aka.ms/ai-agents-beginners/ai-agent-service resolved to https://learn.microsoft.com/en-us/azure/ai-services/agents/ (HTTP 200)
- https://learn.microsoft.com/agent-framework/overview/ resolved to the current English overview (HTTP 200)

The GitHub fork link redirected to a GitHub login page, which is expected when you are not signed in.

## Other official Microsoft courses listed on the same README

The README also badges related Microsoft beginner courses, including MCP for Beginners, Edge AI for Beginners, AZD for Beginners, LangChain / LangChain.js / LangChain4j for Beginners, and several Generative AI, ML, data science, and Copilot courses. Those were not fetched in full for this save.
