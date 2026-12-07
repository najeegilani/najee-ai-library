# Elisa's Grok Bot Video Editing Playbook (longform + Reels)

Source: Elisa (@eeelistar), "I let Grok Bot edit my videos", posted 22 Nov 2026
https://x.com/eeelistar/status/2124557119051473244
Video (720p copy, 18:43): /home/box/design-library/videos/2026-11-23-elisa-grokbot-video-editing.mp4
Saved for Najee 2026-11-23. Notes taken from a full watch of the video. Verbatim rule text was read off the screen, so a few lines may be imperfect (marked "unclear"). Treat the numbers as her claims.

## Use case
How to have Grok Bot edit talking-head YouTube guides and Instagram Reels end to end: get the footage in, apply editing rules, set the animation style, compile, review, export and schedule. Use it as Vera's reference process for Najee's video and reel work.

## Claimed results
- Her post claims 390K+ views across YouTube and X in 28 days, +1,134 YouTube subscribers and +788 X followers.
- In the video she claims 131,604 views in 28 days (+192%) from 6 longform videos, +1,134 subscribers in 90 days and 3,235 watch hours (+350%).
- Output went from 1 to 3 videos a week. She films in the morning and posts the same evening. Before this she paid human editors $1,000+ a month and waited days.

## LONGFORM (YouTube)

### Step 1: Footage in Drive
- Make one main Drive folder named after the video, and drop the raw 4K camera footage (DJI Osmo) into it.
- Make one sub-folder per chapter or section, holding that section's screenshots (.png) and screen recordings (.mp4/.mov).
- The bot reads the transcript, works out which media it needs, fetches it and sorts it into the chapter folders.
- Anything missing or hard to fetch becomes an animation later.

### Step 2: Editing rules
- She said these out loud. Put something on screen every 5 to 10 seconds. Leave no dead pauses, and cut the breaths.
- Her SKILL.md rules, read off the screen:
  - Other style: personal-story and lifestyle-proof Reels use the clean white minimal style, which lives in a separate skill.
  - Preview first: until she explicitly approves, render only 1080p previews. Render the lossless/4K master and upload it to Drive only after approval.
  - Stills before renders (to save usage): when she asks for an edit, don't re-render the whole video. Render only the changed frames as stills (a few key frames, before/after when useful), batch the edits and send them for approval. Render the full preview only once she approves the look or asks for the final export.
  - Money in captions: write "$1.5M", not "1.5M dollars".
  - No music. No compressed deliverables. The master is lossless (h264 -qp 0 + ALAC/PCM). The review/4K copies are at a CRF value that was unclear on screen, or ProRes HQ.
  - Pacing: cutting words or sentences midway is allowed. No dead pause over about 0.35 s (enforced by a QA check). Never cover the face. Keep important content inside the IG safe zone (y 380-1650, x < 950).
  - Visuals: use HUD overlays sparingly. No inverted numbers. No multipliers over 2x (unclear). Never modify real UI without explicit approval, even when a source exists. No faked screenshots: use the real UI or a faithful rebuild of a real screenshot. Use placeholders like name@example.com, never real credentials.
  - When an app comes up, show accurately how to get it and what it costs, if the speaker mentions it or the user asks.
  - A visual from frame 0 and a new one every 3 to 5 s. Keep talking-head-only stretches under about 6 s. No text-only title cards. No unedited media.
  - Full-bleed only on 2 or 3 early emphasis beats, and only when the media fully replaces the frame for 1 to 2 s. Otherwise use floating cards (partly unclear).
  - Ranked visual choice: product screens and evidence first (including log-ins and proof), then floating cards and recordings. Nothing goes over her face.
  - Colour (locked): keep her clean Osmo look, which is bright and soft with natural skin and clear detail. Don't over-saturate. No LUTs, teal/orange looks, crushed shadows, grain, vignettes or fake shallow depth of field. Any colour tweak needs a still first.
  - Use British spelling unless she asks otherwise.

### Step 3: Animation style
- Build a brand animation skill. She used Claude Design connected to GitHub, which reads her brand skill: cream, orange, black and grey-brown colours, with Inter Tight and Bodoni Moda type. Name the style plainly (for example, modern or sketched).
- Feed in references and have AI extract them into a markdown skill file. Generate a few animations, pick a favourite, and use it as the template for every future animation.
- Save the approved renders to a Drive folder called "Animation references" (.mov).
- Keep separate animation skills for each format, for example guide-animations.md and vlog-animations.md.

### Step 4: Compile in SpaceCut
- SpaceCut is a third-party editing web app ($12 a month) connected to Grok Bot through a connector (MCP). She puts her total at about $212 a month, against $150-300 per video for a human editor.
- Grok Bot passes the rules in ("an animation every 5-10 s", "cut every pause"), and SpaceCut's timeline shows the cuts, animations and titles.
- Why she uses it: on its own, Grok Bot cut clumsily (mid-sentence, leaving pauses). Her fix was "Train on the transcript. Read it and make sure you're cutting based on that." SpaceCut ships with a video-editing skill built by a professional editor (Theo, 7+ years), so its cuts are cleaner from the start.

### Step 5: Add media
- The bot checks the whole Drive and places every screenshot, recording and pre-made animation on the timeline.
- It generates new on-style animations to fill any gaps. Results get better the more videos it edits under the same rules.

### Step 6: Fix media before rendering
- Make all screen-recording windows the same size.
- Rebuild low-res social screenshots (for example, X posts) natively in 4K, because they look bad on TVs.
- Blur emails, phone numbers and names (her example: "Blur the email and phone number").
- Upscale 720p webcam footage to 4K and crop out empty space.

### Step 7: Review V1 (most important, to avoid slop)
- Watch V1 in Frame.io and leave timestamped comments ("00:02:14 Add screenshot here", "00:05:37 Add animation here", "00:08:02 Change this logo").
- It usually takes one round. Her worst ever was 15.

### Step 8: Upload the final
- Once approved, download it from Frame.io and upload it to YouTube.

## SHORT FORM (Reels), all inside Grok Bot with no SpaceCut

### Step 1: Drive structure and Clipper Bot
- Folder path: Reels / week folder (e.g. "04/11 Reels") / one folder per video named after its title, holding the raw .MOV plus .png/.mp4 media.
- A dedicated Grok Bot she calls Clipper Bot finds the media and edits by following its skill.md.
- Build that skill over time by giving it reference videos and saying exactly what you like about each one.

### Step 2: Screenshots, not renders
- Usage costs money: once you hit 100%, top-ups get expensive, and full renders burn usage.
- Ask for still options instead, e.g. "Give me different options for the title font", which comes back as a grid of options A-F. Pick one.
- Give feedback by voice (voice chat or Whisper Flow). Long, detailed spoken feedback works better and is faster than typing.

### Step 3: Render only to check motion
- Ask for a 720p preview only when you need to see movement. Render 4K only after the preview is approved.
- For advanced motion, have the bot find animation frameworks on GitHub. She names Remotion Agent Skills and remotion-video-skill, installed through the bot's terminal (e.g. `npx remotion skills add`).
- Warning: never put every format's rules in one master skill.md. The bot mixes them up and overwrites rules, for example by applying vlog rules to a guide. Keep a separate file per format (youtube-guide.md, vlog-reel.md, podcast-clip.md).

## Schedule or post
- Connect a scheduler such as Metricool through a connector, or have the bot log into the scheduler on its own computer.
- She writes captions herself by preference, but the bot can handle it end to end.

## Takeaways for Najee's setup (Vera)
- Match his existing rules: stills before full renders, low-res previews before any 4K, and nothing published without his approval.
- Keep one skill file per format rather than a master file.
- SpaceCut, Frame.io and Metricool are not connected for Najee. They would be new tools and new spend, so ask him before signing up.
