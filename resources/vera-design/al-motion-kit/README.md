# Actual Leverage motion kit (approved components)

These components come from the approved 20 s Actual Leverage Cold Email Course ad (9:16, 1080x1920, 30 fps), built 2026-12-05.
Brand: VibeMarketer's Anthropic Spec. Cream #FAF9F5, ink #141413, terracotta fills #D97757, terracotta text #7F3A1F, Lora for headlines and captions, JetBrains Mono for code, domains and numbers. The film uses no Poppins. The Poppins files in `fonts/` are unused leftovers.
Final film: `/workspace/al-course-ad/final/al-course-ad-9x16.mp4`. Do not publish this source. Only the MP4 renders can be shared.

## What is in `example/film/lib.js`
Every value is a pure function of `t`, so `seek(t)` is deterministic. It uses no clocks, no CSS transitions and no Math.random.
- `E`: eases. `expo` (0.16,1,0.3,1) for entrances, `inout` (0.65,0,0.35,1) for moves, `ein` (0.6,0,0.9,0.35) for exits, `sine` for ambient motion, `lin` for progress fills only.
- `spring(t)`: the closed-form pop spring, k 200, c 15.8, m 0.7. The damping ratio is 0.67, which gives about 6% overshoot.
- `Ink(svg, {pts, seed, amp, boil, width})`: a hand-inked stroke. It uses seeded wobble plus a 1.2 px boil that is re-seeded every 4 frames. `show(t, a, b)` draws only the a..b slice of its length, so one call covers draw-on, retract and travelling segments. `at(f)` gives the point at a fraction of the length, for dots that ride the tip.
- `Headline(parent, {lines, top, size, ...})`: masked line rise. Each line takes 0.6 s with expo.out, 0.09 s apart. The exit takes 0.3 s with ease-in, 0.06 s apart. Tag `unit/min/words` so `checks/holds.py` can measure the reading hold.
- `rise(el, t, tin, tout)`: a card enters 90 px up with expo.out in 0.8 s and a 1.5% scale settle. It leaves 80 px down with ease-in in 0.3 s.
- `typeWords` and `wrapWords`: a word-by-word typewriter for mono email text.

## Components in `example/film/index.html` (one per beat)
- B1/B2 is the ink ceiling and the S-curve rise with a hero dot riding the tip. On the hit, the dot pops with a spring and the ceiling flexes 6 px as a damped sine.
- B3 is the email card with a typewriter and a per-line ink underline, measured after `document.fonts.ready`. The card morphs into the next card.
- B4 is a stack of domain cards with a pop-in dot on each. An ink redirect line runs into the main-domain card, and the hero dot travels on an arc to the next beat.
- B5 is a ring: the track draws, then a linear progress arc runs with a dot at the tip. The ring hands off by shrinking along an arc into node 1 of the map.
- B6 is the vertical course map. The nodes pop when the drawing line reaches them, the return line closes the loop at the hero moment, and a small pulse wave follows.
- B7 is the end lockup. A title rise is followed by a hand-inked underline sized to the title, then the byline. The hold keeps only the camera push and the ink boil.

## Pipeline (run from `example/`)
1. Edit times in `timeline.json`, then run `python3 build_timeline.py`. This writes the `timeline.js` the film reads.
2. Stills: `python3 render.py stills drafts/x 0 4 16`. Video: `python3 render.py video out.mp4`. These use Playwright with `/usr/bin/google-chrome` and libx264 crf 16.
3. Review: run `./contact-sheet.sh out.mp4 frames` and then `./contact-sheet.sh out.mp4 frames 8.2 8.9 0.05` to scrub a transition.
4. Checks: `python3 checks/holds.py` measures reading holds and the text safe band from the DOM on every frame. `python3 checks/video_checks.py final.mp4` checks:
   - duration and frame count
   - identical-frame runs and freezedetect
   - the 60 px edge band
   - text contrast measured from the pixels
   - LUFS, true peak and clipping
5. Audio: `audio/mix.py` builds the mix. It ducks the music bed -7 dB under each ink stroke, places the strokes at `timeline.json` `sfx` times, normalises to -14 LUFS and limits true peak to -2 dBFS before the AAC encode.

## Lessons baked in (do not relearn)
- Never put `will-change: transform` on text spans. It made a seek after a jump render differently from a cold seek.
- Groups must be hidden with `display:none`. A child with `visibility: visible` (an ink path) shows through a parent set to `visibility: hidden`.
- A headline that replaces another in the same place starts 0.3 s after the old one starts its exit. Otherwise the two read as a strikethrough.
- Read the underline line boxes by grouping `getClientRects()` by bottom. Word spans otherwise produce one dash per word.
- Keep ink and dots 60 px clear of the edge, including the 1.5% push. The redirect line sits at x 82.
