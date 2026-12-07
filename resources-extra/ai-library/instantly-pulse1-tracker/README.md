# Instantly PULSE-1: 7-day field report

Public-reaction log for Instantly's PULSE-1 launch. Built for Najee. Times are in Asia/Karachi.

- Live URL: https://onyx-cosmos-5mzn.here.now/
- Slug: `onyx-cosmos-5mzn`
- Always republish to that same slug so the URL does not change.
- Official launch post: https://x.com/InstantlyAI/status/2125288554951520645
- Official try link in that post: https://refer.instantly.ai/PULSE-1
- Free trial window, per Instantly: until 1 December 2026
- Routine: daily at about 9 pm Asia/Karachi, 25 November through 1 December 2026

This folder is the source of truth. The here.now page is a published view of it.

## Files

- `entries.json`: all logged posts and each day's synthesis. Edit this first.
- `build_page.py`: rebuilds `site/index.html` from `entries.json`.
- `site/`: the only folder that gets published. It contains `index.html` and `assets/`.
- `raw/`: original research dumps and the benchmark chart image. Do not publish this folder.
- `publish_site.sh`: wrapper that rebuilds the page and publishes `site/` to the same slug.

Do not put API keys, claim tokens, or `~/.herenow/credentials` in this folder. Do not print them. The here.now publish script reads credentials from the environment or from the standard credentials file on the box. If a `.herenow/state.json` file appears after a publish, treat it as internal cache and do not share it.

## How to add a day

1. Read this README and `entries.json` before searching, so you do not invent posts or duplicate ones already logged.
2. Collect only real, public posts, each with a working link. Never invent quotes, numbers, or handles.
3. Search at least:
   - X: `PULSE-1` / `Pulse-1` plus Instantly, replies in conversation `2125288554951520645`, and quote tweets of the launch post. Start from the newest post already in `entries.json` so you only pick up new ones.
   - LinkedIn: Keenable `search_web_pages` with `site: linkedin.com`, recent posts about Instantly PULSE-1.
   - Reddit and the open web: same tool, last 2 to 3 days. Skip Instantly's own marketing site unless a new official claim or doc matters for context.
4. Skip Instantly's own marketing and pure referral or affiliate pitches unless something in them is genuinely notable (a new number, a changed claim, a concession). Official posts can be filed with `"sentiment": "official"` and usually `include_on_page: false`, except when a new claim needs to be visible.
5. For each new post, append an object to that day's `entries` array in `entries.json`. Required fields:

   - `id`: stable id, such as `x-` plus the post id, or `linkedin-` plus a unique suffix
   - `date`: `YYYY-MM-DD` in Asia/Karachi
   - `time_utc` and `time_pkt`
   - `platform`: `x`, `linkedin`, `reddit`, or `web`
   - `author_handle`, `author_name`, `link`
   - `quote`: the author's words, not a rewrite. Keep their spelling.
   - `sentiment`: `official`, `amplifying`, `will-try`, `questioning`, or `promotional`
   - `use_case_or_claim`: one or two sentences on what they say they are doing, or what claim they repeat
   - `include_on_page`: true for posts that add evidence, a question, a planned test, or a new use case. False for duplicates, low-substance hype, and promo.
   - `notes`: source caveats (vendor claim restated, no results yet, and so on)

   If the post is not in English, keep the original `quote` and add `paraphrase_en`, clearly labelled as a paraphrase.
6. Add a new object to the `days` array if this calendar date is not there yet:

   - Day 0 is 24 November 2026 (launch day, already filed)
   - Day 1 is 25 November, through Day 7 on 1 December 2026
   - Include `day`, `date`, `label`, `collected_at_pkt`, `collection_window`, `search_coverage`, `counts`, `synthesis`, `themes`, `meaning_for_cold_email`, `meaning_for_najee`, and `entries`

   The synthesis must say, honestly, what is still only Instantly's test versus what is a real campaign result. Do not treat 2.2x, or the top-20% chart figures (PULSE-1 120.8, Jev 115.1, Fable 5.1 110.7, GPT-6-Astra 102.5 positive replies per 1,000 leads), as independently verified unless a later source actually verifies them.
7. Follow-ups worth checking every day, if they post:
   - https://x.com/krinza/status/2125290197034402016 (promised A/B test)
   - People who said they would run a campaign this week, including @iamlukethedev, @shiri_shh, @Denche2005, @unfairdotso
   - Instantly's answers, if any, to @vladzima (does the ranking change when only the offer changes?) and @KI_Vater (what did the winning leads have in common?)
8. On Day 7 (1 December 2026), also fill `wrapup` in `entries.json` with a 7-day summary: overall sentiment, which claims held up, what actually changed in the cold email conversation, and what it means for a freelance offer. The page already has an empty wrap-up section waiting for this.
9. Rebuild and republish, then verify the live URL.

## Rebuild and republish to the same URL

From this directory:

```bash
python3 /home/box/ai-library/instantly-pulse1-tracker/build_page.py
```

Then publish only the `site/` folder, with the slug flag, so the URL stays the same:

```bash
/home/box/ai-library/instantly-pulse1-tracker/publish_site.sh
```

That wrapper finds the here.now `publish.sh` from the installed skill and runs the equivalent of:

```bash
<path-to-here-now-skill>/scripts/publish.sh /home/box/ai-library/instantly-pulse1-tracker/site --slug onyx-cosmos-5mzn --client cursor --title "Instantly PULSE-1: 7-day field report"
```

Do not publish the parent folder. Do not pass an API key on the command line.

If the wrapper or skill path is missing, locate `scripts/publish.sh` under the here-now skill (plugin cache `here_now/*/skills/here-now/scripts/publish.sh`) and run the command above with that path.

After publishing, confirm:

1. The script reports the same slug, `onyx-cosmos-5mzn`, and a URL of https://onyx-cosmos-5mzn.here.now/
2. `curl -sS -o /dev/null -w "%{http_code}" https://onyx-cosmos-5mzn.here.now/` returns `200`
3. The live HTML includes the new day's heading and at least one new post link

If publishing fails because there is no saved here.now API key or a sign-in is required, stop and report that. Do not create a short-lived anonymous site as a substitute, because the URL and permanence would change.

## Writing rules

- No em dashes or en dashes in anything we write (page copy, synthesis, notes). Quoted posts keep the author's original characters.
- Do not invent. If a platform has no new posts, say so.
- Keep the page simple and data-first. Do not add decorative stat-card grids or purple glow.
- The page title stays `Instantly PULSE-1: 7-day field report`.
