# Najee's AI Library Export (7 Dec 2026)

Everything saved by Najee's Grok Bot team, packaged so any other agent can read it. All plain text and images. No passwords, API keys, or logins are in here.

## How to use it with another agent

Tell the agent: "Read README.md, then INDEX.md. Use the resource whose name I give you."

- **Claude Projects**: create a Project, upload this whole folder (or the zip) as project knowledge, and paste the contents of `bots/<name>.md` into the Project instructions if you want that bot's personality.
- **Claude Code**: put this folder somewhere on your computer, open Claude Code inside it, and say "read README.md and INDEX.md first".
- **Antigravity**: open this folder as your workspace. Same first message as above.
- **Hermes**: point its knowledge base or working folder at this folder, then give it the same first message.

If the agent cannot take a whole folder, give it `INDEX.md` plus only the files you need.

## Folder layout

| Folder | What is in it |
| --- | --- |
| `INDEX.md` | The master list of all 91 saved resources: name, owner bot, one-line use case, source link, and the file path. Start here. |
| `resources/` | The main library, grouped by the bot that owned each item (`claudia`, `paris-copy`, `vera-design`, `lena-lead-list-dev`, `hale-health`, `iris`, `get-hired-2027`). Includes images and assets. Its own `INDEX.md` is the original. |
| `resources-extra/` | Extra saved items that only existed in the older `ai-library` folder. Exact duplicates of `resources/` were left out. |
| `skills/` | Your custom skills (SKILL.md plus helper scripts): design system roadmap, distill anyone, Kev's unslop checklist, motion graphics guide, socratic tutor. |
| `bots/` | One file per bot with its name and full instructions. Paste into any agent to rebuild that bot. |
| `canvas/` | Your Resource Library Page exported as a table, plus its original link and source. |
| `knowledge/` | Reference libraries: copy desk (brand, competitors, swipe file), outbound playbooks, the GTM library and Legion course, Stella's style notes, the design system, car notes, and more. |
| `notes/` | Your work product: research reports, cold email guides, offers and copy, money guides, lead notes, the Claude Projects guides, advisory notes. |
| `memory/` | `about-najee.md`: the facts the agents remembered about you. |

Large videos (about 380 MB, 9 files) are not in the zip or the GitHub repo. They live in the `videos/` folder in Google Drive only.

In Google Drive, the most useful files (README, INDEX, bots, skills, canvas, memory, and each resource's main write-up) are uploaded loose so you can open them directly. Skill files there are named `<skill-name>-SKILL.md`. Images, assets, `knowledge/` and `notes/` are inside the two zip files in the same folder (Drive limits uploads to 100 MB, so the package is split into part 1 and part 2). Unzip both into one folder to get the full tree.

## The naming rule

Every resource has a short name and a one-line use case, for example "Wizard's No-Proof First Clients: when you want offer structures and a proof-question script for signing your first cold email clients with zero case studies." Ask an agent for a resource by that exact name and it can find the file through `INDEX.md`.

## Notes

- Images and other binary assets for resources/ are in the Google Drive export zips (Najee AI Library Export 2026-12-07).
- File paths in `INDEX.md` are relative to this folder. The originals lived under `/home/box/` on the Grok Bot box.
- The Resource Library Page link in `canvas/` only opens inside Grok Bot. The table export has the same content.
- Some resources are third-party articles saved from X and YouTube. They belong to their authors. Keep this repo private.
