# Najee Gilani design system, v0

- `DESIGN.md` is the source of truth (YAML tokens, rules, Do's and Don'ts).
- `TASTE.md` says what to reach for and what is banned. `COPY.md` covers words.
- `mediums/` has per-medium rules. Only `web.md` is written so far.
- `tokens.css` and `tokens.json` are generated. Run `node scripts/tokens.mjs` after editing DESIGN.md.
- `examples/landing-library/` is the numbered element library. Open `index.html` through any static server.
- `node scripts/render.mjs` takes screenshots at 1440, 768 and 390. `node scripts/critic.mjs` runs the automated checks and writes `critic-report.md`.
- `feedback-log.md` collects Najee's keep, kill and change notes by section number.
- `PUBLISH.md` has the prepared publish command. It has not been run.

Setup: `npm install` (installs playwright-core and yaml). The scripts use the headless Chromium at `/workspace/al-teaser/chrome-headless-shell/...`, or set `CHROME_PATH`.
