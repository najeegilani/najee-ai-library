# Maciej HyperFrames Workflow
Workflow name: "Maciej HyperFrames Workflow". Use it only when Najee names it. It is separate from the other video references (Naomi Metzger Vox-style reels, Andrey storyboarding, Louise de Sadeleer's Grok Bot guide, the motion-graphics-guide skill) and does not replace them.

Source video: HyperFrames: Full Tutorial for Beginners (Maciej Dziuba)
Source: https://x.com/MaciejDziuba0/status/2123392873345224830 (posted 2026-11-19, about 45 min). He reposted it on 2026-11-20 saying "there's a lot to learn even if you're advanced".
Video (720p): /home/box/design-library/videos/2026-11-19-maciej-dziuba-hyperframes-full-tutorial-720p.mp4
Notes come from an AI watch-through. Tool names were heard by ear: "Cloudroom" is the spelling given, so check it before using it.

## Chapters
- 00:00 Why AI edits look like slop: no setup and no memory
- 06:00 What HyperFrames is: the agent writes HTML/GSAP, HyperFrames renders it frame by frame to MP4
- 07:00 Install and setup (one folder per video project, the agent environment points at that folder, Opus 5.5 on high effort)
- 09:32 First prompt: stills first
- 11:18 Revising in the HyperFrames Studio app
- 14:21 Assets: real logos and 3D models instead of emojis
- 21:48 Built-in effects and custom ones (CRT style, for example)
- 24:44 References that teach format and style
- 25:18 Skills
- 27:09 Memory: an Obsidian vault of rules
- 29:59 Your clone: voice clone and avatar for placeholders or pick-ups
- 32:11 Subagents building graphics in parallel
- 35:37 Cloud agents and content factories

## Prompts he uses
- Install: "Install HyperFrames and the HyperFrames Studio app from hyperframes.heygen.com and set everything up for me."
- First edit: "This is my intro: a few minutes of me talking to camera. Read my Agentic Editing vault, then add motion graphic visuals that show what I'm saying, one idea at a time. Crop my face into the bottom right while a visual is on screen. Create stills first. Use the Ali Abdaal style."
- Saving rules: "Go through every revision I made to the intro project in the HyperFrames app: my notes to Framey and my own edits. Save the ones that should apply to every video as rules in the right note of my vault. Show me the rules first."

## Workflow
1. Drop the raw footage into the agent chat.
2. Have the agent read the rules vault, apply a named style, and make stills first so you can check the layout without waiting on a render.
3. The agent writes HTML/GSAP, then opens HyperFrames Studio.
4. Review it like Frame.io: highlight elements or a stretch of the timeline, draw, drop in images, and leave short comments (he dictates them with Superwhisper). The agent edits only the code lines involved.
5. Turn the revisions into permanent vault rules.
6. Export from Studio, choosing 1080p or 4K and the frame rate.

## His skills
agentic-editing (opens the vault), video-analysis (Gemini checks every render before he sees it), premiere-pro-mcp (puts graphics on the Premiere timeline), reverse-video (rebuilds an existing video as editable code), style-preview (renders the same video in several styles side by side), create-style (turns a video he likes into a reusable style prompt).

## Rules and warnings
- Agents are bad designers by default. Always give them format (cuts, pacing, layout) and style (look, colors, fonts) through reference videos, Pinterest pins among them.
- Avoid emojis and flat generic shapes. Use real logos, clean sans-serif fonts and real 3D objects.
- No static hard cuts for graphics. Assets should morph, slide or flow into each other.
- Cutting rules: never clip the end of a word, and prefer a clean cut to an audio fade.
- Named styles: Ali Abdaal, and Kallaway (3D tilted cards with cyan and green accents).
- Run an AI check on every render before a human sees it.

## Advanced
- Orchestrator plus subagents: one agent reads the timeline markers and starts a subagent per marker, so the graphics get built in parallel.
- Cloud loops: the vault is synced to GitHub so cloud agents can use it, for example a 7am news video, or a new YouTube upload that gets cut into Shorts automatically.

## Tools named
HyperFrames and HyperFrames Studio (hyperframes.heygen.com), Opus 5.5, Gemini, Codex, Iconify, Sketchfab, Tripo (image to 3D), LottieFiles, Epidemic Sound, ElevenLabs, HeyGen, Superwhisper, Buffer, Premiere Pro, Obsidian, GitHub, Pinterest. His site is editingevolution.com.
