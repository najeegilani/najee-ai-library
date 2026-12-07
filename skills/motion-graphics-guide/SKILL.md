---
name: motion-graphics-guide
description: >-
  Use when making motion graphic videos or ads with code or AI agents
  (HTML/GSAP/HyperFrames, canvas, Remotion) and you need taste rules, timing
  numbers, a render pipeline and a frame-by-frame review loop.
---
# Motion graphics guide

A taste guide for short motion graphic films built in code: ads, launch clips, loops, title cards.
It is not a brand system. Bring your own palette, fonts and copy; this file tells you how things
should move, how long they should take, and how to check your own work before calling it done.

Every number here is a default. Deviate on purpose, never by accident.

## 1. Before any code: the director's brief

Write these down first (in the project folder, not in your head):

1. **Promise in one sentence.** What should a muted viewer be able to say after one watch?
2. **Personality.** Pick ONE archetype (table below) and use it for 90% of the film.
3. **Hero object.** One shape or element that persists and transforms across scenes. Persistent
   objects that change role read as designed; cuts between unrelated scenes read as assembled.
4. **Hero moment.** One peak per film (a flood, a reveal, the logo). Build to it, do not spend it early.
5. **States with timestamps.** 4 to 6 states, each a sentence ("0.0 s: empty inbox with one blinking row").
6. **Layer list.** Primary (what the eye follows), secondary (30 to 50% amplitude, reacts 50 to 100 ms
   later), ambient (10 to 20% amplitude, slow, never demands attention).

| Archetype | Durations | Signature ease | Overshoot | Squash/stretch |
|---|---|---|---|---|
| Premium | 350 to 600 ms | cubic-bezier(0.4, 0, 0.2, 1) | 0% | never |
| Corporate / clean | 200 to 400 ms | cubic-bezier(0.2, 0, 0, 1) | 0 to 3% | no |
| Playful | 150 to 300 ms | back.out(1.7) | 10 to 20% | on impacts |
| Energetic | 100 to 250 ms | expo.out | 15 to 30% | exaggerated |

A brand motion identity is three constants: one signature ease (used by 80% of moves), a duration
palette of three values (quick / standard / slow), and one entrance pattern.

## 2. Time lives in a beat grid (timeline.json)

- Pick a grid even when the film is silent: 120 BPM = 0.5 s per beat, 2.0 s per bar. A 15 s film is
  30 beats / 7.5 bars. Scene changes land on beats; big changes land on bar lines.
- Put every beat in `timeline.json` as named timestamps in seconds, grouped by scene. Code reads
  times from it; never hardcode a start time inside an animation. Offsets relative to a beat
  (`s2.in + 0.08`) are fine. Retiming the film = editing one file.

```json
{ "fps": 60, "duration": 15, "bpm": 120,
  "s1": { "in": 0.0, "hook": 0.5, "out": 3.0 },
  "s2": { "in": 2.75, "hit": 4.0, "out": 6.5 },
  "end": { "in": 12.5, "settled": 13.2 } }
```

- **Shape of a 15 s ad:** hook visible in frame 0 and moving by 0.3 s; something new every 2 to 4 s;
  hero moment around 60 to 75% of the runtime; end card settled by about 13 s and held at least 1.5 s.
- **Overlap scenes.** The next scene starts drawing 0.2 to 0.4 s before the previous one has fully
  left. A gap of empty frames reads as "loading".
- Leave 100 to 200 ms of stillness after a resolution before the next motion starts. Nothing else
  should be frozen: even holds keep a micro drift (a few px/s) or a breathing accent.

## 3. Timing tables

**Duration by element** (at 1920x1080; distance and size push these up):

| Element | Duration |
|---|---|
| Micro feedback, cursor click, toggle | 120 to 180 ms |
| Icon or chip swap | 150 to 250 ms |
| Card / panel enter | 250 to 400 ms |
| Word or line reveal (masked rise) | 500 to 800 ms per line incl. stagger |
| Scene transition / flood | 400 to 700 ms |
| Dramatic reveal, logo resolve | 600 to 1200 ms |
| Ambient loop (breathing, drift) | 2 to 20 s per cycle |

**Distance scales duration:** 100 px = 1.0x, 200 px = 1.3x, 400 px = 1.6x, full frame = 1.8 to 2.0x.
No single move travels more than 1/3 of the frame without a keyframe, direction change or arc.

**Exits are faster:** exit = 50 to 75% of the matching entrance, and uses an ease-in.

**Reading holds** (the most common failure in 15 s ads is text that flashes by):

| Text | Minimum settled hold |
|---|---|
| 1 to 3 words | 1.0 s |
| Longer phrase | 1.0 s + 0.25 s per word beyond three |
| Final message / end card | 2.0 s ideal, 1.5 s absolute floor |
| Captions | 0.7 s minimum, at most 17 characters per second |

Text does not move while it is meant to be read (a 1 to 2% scale drift is fine).

## 4. Easing

Directional rule: entrances decelerate (ease-out), exits accelerate (ease-in), moves between two
on-screen states use ease-in-out, ambient loops use sine. **Linear is only for continuous motion**
(rotation, drift, progress fills, grain). Anything that starts or stops gets a curve.

| Name | cubic-bezier | GSAP equivalent | Use for |
|---|---|---|---|
| Expo out | (0.16, 1, 0.3, 1) | `expo.out` | entrances, reveals, arrivals (house default) |
| Quart out | (0.25, 1, 0.5, 1) | `power3.out` | text rises, cards |
| Cubic out | (0.33, 1, 0.68, 1) | `power2.out` | small secondary moves |
| MD3 standard | (0.2, 0, 0, 1) | CustomEase "0.2,0,0,1" | clean UI moves |
| MD3 emphasized | (0.05, 0.7, 0.1, 1) | CustomEase | punchy entrances |
| Ease in (exit) | (0.6, 0, 0.9, 0.35) | `power3.in` (close) | exits: leave fast, do not linger |
| MD3 accelerate | (0.3, 0, 1, 1) | `power2.in` (close) | dismissals |
| In-out | (0.65, 0, 0.35, 1) | `power3.inOut` | flips, docks, morphs, camera moves |
| Premium in-out | (0.4, 0, 0.2, 1) | `power2.inOut` (close) | slow elegant moves |
| Sine in-out | (0.37, 0, 0.63, 1) | `sine.inOut` | breathing, floating, ambient |
| Land / overshoot | (0.55, 0, 0.2, 1.12) | CustomEase | a value that climbs and lands |
| Back out | (0.175, 0.885, 0.32, 1.275) | `back.out(1.7)` | playful pop, use sparingly |

GSAP power names: power1 = quad, power2 = cubic, power3 = quart, power4 = quint. Prefer built-in
names; use `CustomEase.create("std", "0.2,0,0,1")` only when a curve has no built-in match.

**Springs** for anything that should feel physical (UI, objects, dots). Bezier tweens for type and
camera. Keep damping ratio at or above 0.7 for premium/clean work; cartoon bounce looks cheap.

| Feel | stiffness / damping / mass | Use |
|---|---|---|
| Snappy UI | 320 / 30 / 1 | toggles, chips |
| Default settle | 140 / 14 / 0.8 | general elements entering |
| Heavy, calm | 120 to 240 / 18 to 24 / 1 | big panels, type, logos |
| Pop | 200 to 230 / 9 to 11 / 0.7 | badges, success dots |
| Elastic accent | 200 / 8 / 1 | one hero moment per film, not more |

Closed-form underdamped spring (deterministic, seekable), for target 1 from 0:
`x(t) = 1 - e^(-z*w*t) * (cos(wd*t) + (z/sqrt(1-z*z)) * sin(wd*t))`, with `w = sqrt(k/m)`,
`z = c / (2*sqrt(k*m))`, `wd = w*sqrt(1-z*z)`. A value with several targets is a sum of one spring
per change. Return exact 0 and 1 at the ends so `if (p > 0)` guards do not fire early.

**Overshoot budget:** premium 0%, feedback 2 to 5%, success 5 to 10%, celebration 15 to 25%.
Over 25% reads as broken.

## 5. Choreography and stagger

- **One focal point per frame.** One primary action per beat. If two things compete, one waits.
- **Attention budget:** at most 2 to 3 elements in active motion at once (ambient does not count).
  With 3+ elements, no more than a third are moving at any moment.
- **Lead with the hero:** it gets the biggest displacement and the strongest ease; supporting
  elements are smaller in every dimension and follow 50 to 150 ms later.
- **One origin:** elements in a group enter from the same direction or a shared point. Motion from
  a trigger radiates outward: closer elements first.
- **Same ease family within a group;** vary start times, not curves. The last item may get a small
  overshoot as punctuation.
- **Counter-motion:** hero moves right, background drifts left at 20 to 30% speed. Hero scales up,
  shadow or surroundings compress 10 to 20%.
- **Depth through speed:** foreground 1.0x, midground 0.5x, background 0.2x displacement.

| Stagger | Delay per item | Total budget | Use |
|---|---|---|---|
| Letters | 20 to 35 ms | under 400 ms | kinetic headlines |
| Words | 55 to 90 ms | under 500 ms | headline reveal |
| Chips, list rows, cards | 60 to 120 ms | under 600 ms | UI lists |
| Grid / dots / rings | 20 to 60 ms (center-out or wave) | under 500 ms | fields, data viz |

Total stagger stays under 500 ms for anything the viewer must read at once. GSAP:
`stagger: { each: 0.06, from: "start" }` or `{ amount: 0.4, from: "center" }`.

## 6. Typography in motion

- **Two families, three at most:** a display face and a UI sans; optional mono for small labels.
  Load fonts locally (woff2 or system) so the render is offline and repeatable. Set the font
  yourself; the browser default sans is an instant "AI made this" tell.
- **Size for a phone:** on a 1080 p canvas, headline 110 to 160 px, secondary line 48 to 72 px,
  smallest readable label 28 px. Test: shrink a frame to 360 px wide; the key message still reads.
- Display type: tracking -0.02 to -0.04 em, line-height 0.95 to 1.05. Small uppercase labels:
  tracking +0.12 to +0.24 em, muted color; they are decoration, anything important goes big.
- **One accent per line.** A single word in the accent color carries the point. If every word is
  accented, none is.
- **Masked rise:** each word sits in an `overflow: hidden` wrapper and rises from `translateY(105%)`
  with expo.out over 0.6 to 0.8 s, 55 to 90 ms per word, optional 2 to 4 degree tilt that settles to 0.
- **Swaps:** outgoing text exits (ease-in, 0.25 to 0.35 s) before or while incoming text enters with a
  separate clock. Never let two lines occupy the same spot at mid-opacity.
- Never scale a rasterized or blurred copy of text; animate the live text. No motion blur on text that
  is meant to be read.
- Every title on one line where possible. Safe margin: keep text 100 to 120 px from the frame edge
  on 16:9 (60 px absolute minimum).

## 7. Transitions

Every transition is motivated by something already on screen. No generic wipes, no random spins.

| Transition | Recipe |
|---|---|
| Object handoff | The element leaving scene A becomes the element in scene B (a button becomes a card, a dot becomes a node). Preserve position and velocity through the change. |
| Flood / iris | A shape grows from a source object and must clear the farthest corner: radius = hypot to the farthest corner x 1.05, in 0.3 to 0.45 s, expo.in then out. Then it can contract into the next object. |
| Match cut | Cut at peak velocity; direction and speed match on both sides; scale keeps the sign of its change. |
| Camera push | One transform on a container: keys `[t, zoom, x, y]`, eased segments, zoom interpolated in log space. Never zoom in then out back to back. |
| Masked wipe | clip-path or mask moving along the direction of travel of the outgoing element, 0.35 to 0.5 s. |

Exit and entrance overlap by 100 to 150 ms and share an ease family. The next shot enters already
moving in the exit's direction.

## 8. Motion blur

- Blur is for fast moves only: anything travelling more than roughly one element width per frame.
- **Targeted blur:** add it to the 1 to 3 slam moves (a flood, a whip, a dot shooting across). Derive
  it from velocity, `v = x(t) - x(t - 1/fps)`, as a directional stretch or a few ghost copies at
  decreasing opacity. Never blur text that is meant to be read.
- **Subframe blur (optional, expensive):** render 4 to 8 subframes per output frame spread over half the
  frame interval (180 degree shutter) and blend (`ffmpeg tmix`). 4 subframes on a fast move ghosts;
  use 6 to 8 there, 1 for static frames. Never blend across a hard cut.

## 9. Texture and the ambient layer

Nothing is dead still. Pick one or two, not all:
- Breathing: scale 0.98 to 1.02 or opacity 0.8 to 1.0, sine, 2 to 4 s per cycle (over 5% demands attention).
- Drift: a dot grid or background shifting 2 to 6 px/s, linear.
- Float: y +/- 5 to 15 px, sine, 3 to 5 s, with different periods per element so they never sync.
- Grain overlay at about 8 to 10% opacity, reseeded every 2 frames from a seeded PRNG.

Total ambient energy stays under 20% of the primary motion.

## 10. Banned defaults ("AI motion" tells)

- Linear easing on anything that starts or stops.
- Everything fading in at once, or every element using the same duration.
- Opacity-only entrances for important content (pair opacity with position, scale or a mask).
- Moving rainbow or purple-blue gradients, glows, lens flares, glassy chrome, particle bursts,
  confetti, emoji, gratuitous 3D flips, generic wipes and spins.
- Centered title on a gradient as the whole idea.
- Default system fonts; more than three families; more than one accent color.
- Text moving while it should be read; text flashing for under 1 s.
- More than one focal point per frame; corner labels, frame borders, watermark-like captions.
- Cartoon bounce (damping ratio under 0.5) outside a single hero moment.
- Empty or black frame 0 (autoplay feeds use it as the thumbnail).
- Content inside the 60 px edge band unless it is intentionally cropped.
- Invented numbers, stats, logos or features. Anything illustrative is labeled as such or left out.
- Em dashes and en dashes in on-screen copy (use a period, comma or colon).

## 11. The deterministic film (HTML + seek)

The film is one HTML page whose every pixel is a pure function of time.

- Expose `window.seek = (t) => {...}` (seconds) and set `window.__ready = true` after
  `document.fonts.ready` and image loads. No CSS transitions or keyframes, no `setTimeout`,
  no `requestAnimationFrame` clock, no `Date`, no `Math.random` (use a seeded PRNG such as
  mulberry32). No state carried between frames: seeking 7.3 then 2.1 must equal seeking 2.1 cold.
- Simulate anything stateful once at load into arrays; `seek(t)` only reads them.
- Animate `transform` and `opacity`. Avoid animating width, height, top, left, margin. Use
  `will-change: transform` only on elements that actually move.
- Give every layer an explicit `z-index`. Canvas 2D is fine for fields of hundreds of dots.
- **With GSAP:** build one `gsap.timeline({ paused: true })` using the position parameter (third
  argument) with times read from `timeline.json`, then `seek = t => tl.totalTime(t, false)`.
  GSAP may skip a redraw when asked for the same time twice: `tl.totalTime(t + 0.001); tl.totalTime(t)`.
  `from()`/`fromTo()` render immediately; set `immediateRender: false` on later tweens of the same property.
- **With HyperFrames:** register the paused timeline on `window.__timelines["<composition-id>"]`, put
  `data-composition-id`, `data-start`, `data-duration` on the root, and use `hyperframes lint`,
  `hyperframes snapshot` and `hyperframes render -f 60 -q high -o out.mp4`. Check the generated
  output with ffprobe like any other render.
- Chromium flags that keep reruns identical: `--font-render-hinting=none --force-color-profile=srgb
  --disable-threaded-animation --run-all-compositor-stages-before-draw --hide-scrollbars`.
- After each `seek(t)` wait two animation frames before the screenshot when you use DOM layout.

**Render pipeline** (see `render-seek.mjs` in this skill's folder):
1. Stills: one frame per state, then one frame per beat (`node render-seek.mjs stills 0 0.5 1 ...`).
2. Draft: 30 fps, 960x540, crf 23, to judge rhythm, not sharpness.
3. Master: 60 fps 1920x1080, frames piped as PNG into ffmpeg:
   `-c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -color_range tv -colorspace bt709 -movflags +faststart -an`.
   Check: `ffprobe` duration equals the brief exactly and the frame count equals fps x duration.

## 12. The review loop (mandatory)

You cannot watch the film, but you can look at frames. Never report a film as done without having
opened contact sheets of the current render.

1. **Render** (stills or draft, later the master).
2. **Sheet it** with `contact-sheet.sh` from this skill's folder:
   - `./contact-sheet.sh final.mp4 frames` writes `frames/sheet.jpg` (one tile every 0.5 s, timestamped),
     `frames/phone.jpg` (1 fps at 360 px wide, the readability test), `frames/end.jpg` (last 2.5 s) and
     full-resolution PNGs at each beat.
   - To scrub a transition: `./contact-sheet.sh final.mp4 frames 3.0 4.0 0.1` (start, end, step).
3. **Look** at every sheet image (open it; do not guess from code).
4. **Score 1 to 10** each: hook in the first 2 s, readability at 360 px, motion quality, variety
   (something new every 2 to 4 s), composition, accuracy of copy, end card hold. Then run the checklist.
5. **Write the 3 worst problems with timestamps** and a measurable fix for each
   ("3.40 s: headline and chip overlap; delay chip by 0.2 s").
6. **Fix, re-render, re-sheet.** Only claim a fix you have re-rendered and looked at. Repeat until every
   score is 8 or higher and a full pass finds nothing. Typically 2 to 4 rounds.
   Be a harsh motion director, not a proud author. If you can, have a separate read-only reviewer judge.

**Checklist**

Composition: one focal point per frame; no unintended overlap, especially where an exiting and an
entering element share space; safe margins respected; frame 0 is a real image; nothing clipped by a
mask or the frame unless intended.

Type: key message legible at 360 px wide; text not moving during its hold; holds meet the table in
section 3; no em or en dashes on screen; no invented numbers or claims.

Timing: scenes overlap, no dead or empty frames; exits faster than entrances; stagger totals within
budget; end card settled and held at least 1.5 s; final duration exact.

Consistency: one accent color that marks the point; the hero object looks the same everywhere it
appears; one personality throughout.

**The 12 principles, as review questions**

| Principle | Ask of every scene |
|---|---|
| 1. Squash and stretch | Do fast impacts deform slightly (about 1.2 x 0.8, preserving volume, 2 to 4 frames) or is it skipped on purpose for a premium feel? |
| 2. Anticipation | Do big moves get a 100 to 200 ms wind-up of 10 to 20% in the opposite direction? |
| 3. Staging | Is there exactly one thing to look at; are non-hero elements dimmed to 40 to 60%? |
| 4. Straight ahead vs pose to pose | Are UI/type moves planned pose to pose and only ambient fields generative? |
| 5. Follow through, overlap | Do children trail parents by 50 to 150 ms and settle after them? |
| 6. Slow in, slow out | Any linear start or stop? Entrances ease-out, exits ease-in? |
| 7. Arcs | Do travelling objects curve (10 to 20 px midpoint offset) unless mechanical by design? |
| 8. Secondary action | Does something react at 30 to 50% amplitude 50 to 100 ms after each primary hit? |
| 9. Timing | Do durations match the tables; heavier things slower; exits faster? |
| 10. Exaggeration | Is overshoot within the personality budget, used most at the hero moment? |
| 11. Solid drawing | Do shapes keep proportions, radii and stroke weights consistent through transforms? |
| 12. Appeal | Would this still feel good on the 100th view? Anything jerky, abrupt or uniform? |

**Quick diagnosis**

| Symptom | Likely fix |
|---|---|
| Robotic | Add easing and arcs; offset start and stop times by 50 to 150 ms |
| Too slow | Cut durations to the table; ease-out instead of in-out; trim anticipation |
| Jarring | Add a 50 to 100 ms settle; wind-up before large moves |
| Cheap, flat | Add secondary and ambient layers; small overshoot; follow-through |
| Distracting | Fewer simultaneous moves; smaller amplitude; one hero per moment |
| Stutters on export | Something uses a real clock or CSS transition; make it a pure function of t |

## 13. Delivery check

- `ffprobe -v error -show_entries format=duration:stream=width,height,r_frame_rate,nb_frames -of default=nw=1 final.mp4`
  matches the brief (for example 15.000 s, 1920x1080, 60/1, 900 frames).
- Final contact sheet, phone sheet and end-card frames saved next to the video.
- One true sentence describing what the film shows, with no claims the frames do not support.

## Helpers in this skill's folder

- `contact-sheet.sh`: contact sheet, phone-width sheet, end-hold strip, beat frames and scrub strips via ffmpeg.
- `render-seek.mjs`: Puppeteer harness that calls `window.seek(t)` per frame and pipes PNGs to ffmpeg
  (stills, draft and master modes). Set `CHROME` to a Chromium or chrome-headless-shell binary.

Copy both into the project folder before starting.

## Sources and credits

Synthesized from these MIT-licensed projects (numbers and rules adapted, wording rewritten):

- LottieFiles, motion-design-skill: https://github.com/LottieFiles/motion-design-skill
  (MIT, Copyright (c) 2025 LottieFiles). Personality archetypes, duration and easing tables,
  1/3 rules, stagger budgets, the UI-adapted 12 principles, quality checklist, troubleshooting.
- whaleyxbt, claude-motion: https://github.com/whaleyxbt/claude-motion
  (MIT, Copyright (c) 2026 whaleyxbt). timeline.json beat approach, spring table, reading holds,
  typography and continuity rules, anti-patterns, the contact-sheet review loop.
- Howseen AI (Raphael Aubry), claude-motion-design: https://github.com/howseen-ai/claude-motion-design
  (MIT, Copyright (c) 2026 Howseen AI). seek(t) HTML engine, render pipeline and Chromium flags,
  floods, targeted and subframe motion blur, anti "AI motion" rules, critique scoring loop.
- GreenSock, gsap-skills: https://github.com/greensock/gsap-skills
  (MIT, Copyright (c) 2026 GreenSock). GSAP timeline, position parameter, eases, stagger and
  performance specifics only.

The MIT License requires that the copyright notice and permission notice be included with copies or
substantial portions of the software. This guide is an original synthesis; the full license texts are
in each source repository.
