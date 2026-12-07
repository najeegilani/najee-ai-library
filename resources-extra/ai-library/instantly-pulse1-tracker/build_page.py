#!/usr/bin/env python3
"""Build site/index.html from entries.json. No network. Safe to rerun."""

from __future__ import annotations

import json
from datetime import datetime, timezone, timedelta
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA_PATH = ROOT / "entries.json"
SITE = ROOT / "site"
OUT = SITE / "index.html"
PKT = timezone(timedelta(hours=5), name="Asia/Karachi")

SENTIMENT_LABEL = {
    "official": "Official",
    "amplifying": "Amplifying the launch",
    "will-try": "Will try it",
    "questioning": "Questioning",
    "promotional": "Promotional",
}

PLATFORM_LABEL = {"x": "X", "linkedin": "LinkedIn", "reddit": "Reddit", "web": "Web"}

PLANNED_DAYS = [
    (0, "2026-11-24", "Launch day"),
    (1, "2026-11-25", "Day 1"),
    (2, "2026-11-26", "Day 2"),
    (3, "2026-11-27", "Day 3"),
    (4, "2026-11-28", "Day 4"),
    (5, "2026-11-29", "Day 5"),
    (6, "2026-11-30", "Day 6"),
    (7, "2026-12-01", "Day 7, trial ends"),
]


def fmt_pkt(iso: str) -> str:
    if not iso:
        return ""
    s = iso.replace("Z", "+00:00")
    dt = datetime.fromisoformat(s)
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    local = dt.astimezone(PKT)
    hour = local.strftime("%I:%M %p").lstrip("0").lower()
    return f"{local.strftime('%-d %B %Y')}, {hour}, Asia/Karachi"


def fmt_date(d: str) -> str:
    dt = datetime.fromisoformat(d)
    return dt.strftime("%-d %B %Y")


def latest_update(data: dict) -> str:
    times = []
    for day in data.get("days") or []:
        if day.get("collected_at_pkt"):
            times.append(day["collected_at_pkt"])
    if not times:
        return ""
    return fmt_pkt(max(times))


def paragraphs(text: str) -> str:
    parts = [p.strip() for p in (text or "").split("\n\n") if p.strip()]
    return "\n".join(f"<p>{escape(p)}</p>" for p in parts)


def quote_html(text: str) -> str:
    parts = [p.strip() for p in (text or "").split("\n\n") if p.strip()]
    if not parts:
        parts = [text or ""]
    return "\n".join(f"<p>{escape(p).replace(chr(10), '<br>')}</p>" for p in parts)


def card_html(entry: dict, show_chart: bool = False) -> str:
    sent = entry.get("sentiment") or "amplifying"
    label = SENTIMENT_LABEL.get(sent, sent)
    platform = PLATFORM_LABEL.get(entry.get("platform"), entry.get("platform") or "")
    handle = entry.get("author_handle") or ""
    name = entry.get("author_name") or handle
    handle_disp = f"@{handle}" if handle else ""
    when = fmt_pkt(entry.get("time_pkt") or entry.get("time_utc") or "")
    kind = entry.get("kind") or ""
    kind_bit = f"{kind} · " if kind and kind != "original" else ""
    claim = entry.get("use_case_or_claim") or ""
    notes = entry.get("notes") or ""
    link = entry.get("link") or "#"
    para_en = entry.get("paraphrase_en")
    extra = ""
    if para_en:
        extra += f'<p class="para-en">English paraphrase: {escape(para_en)}</p>'
    if show_chart and entry.get("has_chart"):
        extra += (
            '<figure class="chart">'
            '<img src="assets/bench-top20.jpg" alt="Bar chart titled Who gets the email? '
            "Positive replies per 1,000 leads in each model's top 20 percent: "
            'PULSE-1 120.8, Jev 115.1, Fable 5.1 110.7, GPT-6-Astra 102.5.">'
            "<figcaption>Chart posted by @vladzima with the launch. The caption on the image says "
            "Instantly ran the blind test on past campaigns, keeping the email copy fixed. "
            "These figures are Instantly's, not an independent test.</figcaption>"
            "</figure>"
        )
    return f"""
<article class="card sent-{escape(sent)}">
  <header class="card-meta">
    <span class="tag">{escape(label)}</span>
    <span class="who"><span class="name">{escape(name)}</span> <span class="handle">{escape(handle_disp)}</span></span>
    <span class="when">{escape(kind_bit)}{escape(platform)} · {escape(when)}</span>
  </header>
  <blockquote>
    {quote_html(entry.get("quote") or "")}
  </blockquote>
  {extra}
  <p class="claim">{escape(claim)}</p>
  {f'<p class="notes">{escape(notes)}</p>' if notes else ''}
  <p class="go"><a href="{escape(link, quote=True)}" rel="noopener noreferrer">Open original post</a></p>
</article>
"""


def day_section(planned: tuple, by_date: dict) -> str:
    num, date, label = planned
    day = by_date.get(date)
    title = f"Day {num}: {label}" if num else f"Day 0: {label}"
    heading = f"{title} · {fmt_date(date)}"
    if not day:
        return f"""
<section class="day pending" id="day-{num}">
  <h2>{escape(heading)}</h2>
  <p class="empty">No entries yet. The next collection is due around 9 pm, Asia/Karachi.</p>
</section>
"""
    featured = [e for e in day.get("entries") or [] if e.get("include_on_page")]
    counts = day.get("counts") or {}
    themes = day.get("themes") or []
    theme_html = ""
    if themes:
        items = "\n".join(f"<li>{escape(t)}</li>" for t in themes)
        theme_html = f"<h3>Themes today</h3><ul class=\"themes\">{items}</ul>"
    meaning = ""
    if day.get("meaning_for_cold_email"):
        meaning += (
            "<h3>What this means for cold email</h3>"
            f"<p>{escape(day['meaning_for_cold_email'])}</p>"
        )
    if day.get("meaning_for_najee"):
        meaning += (
            "<h3>What this means for a freelance offer</h3>"
            f"<p>{escape(day['meaning_for_najee'])}</p>"
        )
    coverage = day.get("search_coverage") or {}
    cov_bits = []
    if coverage.get("linkedin") is not None:
        cov_bits.append("<strong>LinkedIn.</strong> " + escape(coverage["linkedin"]))
    if coverage.get("reddit") is not None:
        cov_bits.append("<strong>Reddit.</strong> " + escape(coverage["reddit"]))
    if coverage.get("web") is not None:
        cov_bits.append("<strong>Web.</strong> " + escape(coverage["web"]))
    cov_html = "".join(f"<p>{b}</p>" for b in cov_bits)
    cards = "\n".join(card_html(e, show_chart=bool(e.get("has_chart"))) for e in featured)
    count_line = (
        f"{counts.get('relevant_third_party_x', 0)} relevant third-party posts found on X. "
        f"{counts.get('featured_on_page', 0)} are shown below, including the official launch post. "
        f"LinkedIn {counts.get('linkedin', 0)}, Reddit {counts.get('reddit', 0)}, "
        f"independent web writeups {counts.get('web', 0)}."
    )
    collected = ""
    if day.get("collected_at_pkt"):
        collected = f'<p class="when-collected">Collected {escape(fmt_pkt(day["collected_at_pkt"]))}. {escape(day.get("collection_window") or "")}</p>'
    return f"""
<section class="day" id="day-{num}">
  <h2>{escape(heading)}</h2>
  {collected}
  <p class="count-line">{escape(count_line)}</p>
  <div class="synthesis">
    {paragraphs(day.get("synthesis") or "")}
  </div>
  {theme_html}
  {meaning}
  <div class="coverage">
    {cov_html}
  </div>
  <div class="cards">
    {cards}
  </div>
</section>
"""


def wrapup_section(data: dict) -> str:
    wrap = data.get("wrapup")
    if not wrap:
        return """
<section class="wrapup" id="wrap-up">
  <h2>7-day wrap-up</h2>
  <p class="empty">This section will be filled after the 1 December 2026 collection, once the free-trial window has closed and a full week of public reaction is in.</p>
</section>
"""
    return f"""
<section class="wrapup" id="wrap-up">
  <h2>7-day wrap-up</h2>
  {paragraphs(wrap if isinstance(wrap, str) else wrap.get("body") or "")}
</section>
"""


def top_summary(data: dict) -> str:
    days = data.get("days") or []
    if not days:
        return "<p>No days logged yet.</p>"
    # Use latest day's synthesis plus running totals
    latest = days[-1]
    total_posts = 0
    platforms = {"x": 0, "linkedin": 0, "reddit": 0, "web": 0}
    for d in days:
        for e in d.get("entries") or []:
            if e.get("author_handle") == "InstantlyAI":
                continue
            if e.get("sentiment") == "promotional":
                continue
            total_posts += 1
            plat = e.get("platform") or "web"
            platforms[plat] = platforms.get(plat, 0) + 1
    first = days[0]
    bits = []
    bits.append(
        f"So far this log covers day {latest.get('day', 0)} of 7, with "
        f"{total_posts} relevant third-party posts filed "
        f"(X {platforms.get('x', 0)}, LinkedIn {platforms.get('linkedin', 0)}, "
        f"Reddit {platforms.get('reddit', 0)}, web {platforms.get('web', 0)})."
    )
    if first.get("synthesis"):
        bits.append(first["synthesis"] if latest is first else (latest.get("synthesis") or first["synthesis"]))
    # For day 0 only, the first synthesis is the top summary. For later days, add a short overall line if present.
    overall = data.get("overall_summary")
    body = "\n\n".join([overall] + bits if overall else bits)
    # Avoid duplicating the full day-0 synthesis twice on the page when only day 0 exists.
    if len(days) == 1:
        body = (
            "Launch-night reading, not a field test. "
            "Almost every public post in the first 20 minutes restates Instantly's own claims. "
            "The idea catching on is that cold email is a targeting problem: rank the list, leave the copy alone. "
            "The 2.2x headline is Instantly's retrospective test against an unranked list. "
            "The same vendor chart shows a much smaller gap in each model's top 20% of leads "
            "(120.8 positive replies per 1,000 for PULSE-1, 115.1 for Jev, 110.7 for Fable 5.1, 102.5 for GPT-6-Astra). "
            "A few people said they will try it this week because it is free until 1 December, including one planned A/B test. "
            "The sharpest questions are whether the ranking changes if you change only the offer, and what the winning leads had in common. "
            "No independent LinkedIn, Reddit, or blog writeups showed up on launch night."
        )
    themes = first.get("themes") or []
    theme_html = ""
    if themes:
        theme_html = "<ul class=\"themes\">" + "".join(f"<li>{escape(t)}</li>" for t in themes) + "</ul>"
    najee = first.get("meaning_for_najee") or ""
    cold = first.get("meaning_for_cold_email") or ""
    return f"""
<div class="summary-prose">
  {paragraphs(body)}
</div>
<h3>Themes so far</h3>
{theme_html}
<h3>For cold email</h3>
<p>{escape(cold)}</p>
<h3>For Najee's offer</h3>
<p>{escape(najee)}</p>
"""


CSS = """
:root {
  --paper: #f3efe6;
  --ink: #1c1915;
  --muted: #5c574e;
  --rule: #d4cfc4;
  --card: #fbf8f2;
  --link: #1f4a63;
  --official: #1c1915;
  --amplifying: #3d5a6c;
  --will-try: #2d5a3d;
  --questioning: #8b3d2f;
  --promotional: #6b5a3a;
}
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; background: var(--paper); color: var(--ink); }
body {
  font-family: "IBM Plex Sans", "Segoe UI", sans-serif;
  font-size: 17px;
  line-height: 1.55;
}
a { color: var(--link); text-underline-offset: 2px; }
a:hover { color: var(--ink); }
.wrap { max-width: 760px; margin: 0 auto; padding: 28px 20px 80px; }
header.site {
  border-bottom: 2px solid var(--ink);
  padding-bottom: 20px;
  margin-bottom: 28px;
}
p.kicker {
  font-family: "IBM Plex Mono", ui-monospace, monospace;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  margin: 0 0 8px;
}
h1 {
  font-family: "Source Serif 4", Georgia, serif;
  font-weight: 600;
  font-size: 2.05rem;
  line-height: 1.15;
  margin: 0 0 8px;
  letter-spacing: -0.02em;
}
.sub { margin: 0 0 12px; color: var(--muted); }
.updated {
  font-family: "IBM Plex Mono", ui-monospace, monospace;
  font-size: 12.5px;
  color: var(--muted);
  margin: 0;
}
nav.toc { margin: 18px 0 0; font-size: 14px; }
nav.toc a { margin-right: 12px; }
section { margin: 36px 0; }
h2 {
  font-family: "Source Serif 4", Georgia, serif;
  font-size: 1.45rem;
  font-weight: 600;
  margin: 0 0 12px;
  padding-top: 8px;
  border-top: 1px solid var(--rule);
}
h3 {
  font-family: "Source Serif 4", Georgia, serif;
  font-size: 1.12rem;
  font-weight: 600;
  margin: 22px 0 8px;
}
.lede p:first-child { font-size: 1.08rem; }
ul.themes { margin: 0 0 16px; padding-left: 1.15em; }
ul.themes li { margin: 0 0 6px; }
.count-line, .when-collected, .empty, .notes, .claim, .para-en, figcaption {
  color: var(--muted);
  font-size: 14.5px;
}
.when-collected { font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 12.5px; }
.synthesis p { margin: 0 0 12px; }
.coverage { margin: 16px 0 24px; }
.coverage p { font-size: 14.5px; color: var(--muted); margin: 0 0 8px; }
.cards { display: flex; flex-direction: column; gap: 16px; }
.card {
  background: var(--card);
  border: 1px solid var(--rule);
  border-left-width: 4px;
  padding: 16px 16px 14px;
}
.sent-official { border-left-color: var(--official); }
.sent-amplifying { border-left-color: var(--amplifying); }
.sent-will-try { border-left-color: var(--will-try); }
.sent-questioning { border-left-color: var(--questioning); }
.sent-promotional { border-left-color: var(--promotional); }
.card-meta { display: flex; flex-direction: column; gap: 4px; margin-bottom: 10px; }
.tag {
  font-family: "IBM Plex Mono", ui-monospace, monospace;
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
}
.who .name { font-weight: 600; }
.who .handle { color: var(--muted); }
.when { font-size: 13px; color: var(--muted); }
blockquote { margin: 0 0 10px; }
blockquote p { margin: 0 0 8px; }
blockquote p:last-child { margin-bottom: 0; }
.claim { margin: 8px 0 6px; }
.notes { margin: 0 0 8px; }
.go { margin: 8px 0 0; font-size: 14.5px; }
.chart { margin: 14px 0 8px; }
.chart img { width: 100%; height: auto; display: block; border: 1px solid var(--rule); background: #fff; }
figcaption { margin-top: 8px; }
footer.site {
  margin-top: 48px;
  padding-top: 16px;
  border-top: 1px solid var(--rule);
  color: var(--muted);
  font-size: 13.5px;
}
.pending .empty, .wrapup .empty { margin-top: 0; }
@media (max-width: 600px) {
  body { font-size: 16px; }
  h1 { font-size: 1.7rem; }
  .wrap { padding: 22px 16px 64px; }
}
"""


def build(data: dict) -> str:
    meta = data.get("meta") or {}
    title = meta.get("title") or "Instantly PULSE-1: 7-day field report"
    subtitle = meta.get("subtitle") or ""
    updated = latest_update(data)
    launch = meta.get("launch_post") or ""
    trial = meta.get("trial_ends") or "2026-12-01"
    url = meta.get("url") or ""
    by_date = {}
    for d in data.get("days") or []:
        if d.get("date"):
            by_date[d["date"]] = d
    day_html = "\n".join(day_section(p, by_date) for p in PLANNED_DAYS)
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{escape(title)}</title>
  <meta name="description" content="{escape(subtitle)}">
  <link rel="canonical" href="{escape(url, quote=True)}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:ital,wght@0,400;0,600;1,400&family=Source+Serif+4:opsz,wght@8..60,600&display=swap" rel="stylesheet">
  <style>
{CSS}
  </style>
</head>
<body>
  <div class="wrap">
    <header class="site">
      <p class="kicker">Field report · 24 November to 1 December 2026</p>
      <h1>{escape(title)}</h1>
      <p class="sub">{escape(subtitle)}</p>
      <p class="updated">Last updated {escape(updated)}. Times are in Asia/Karachi. Official trial window ends {escape(fmt_date(trial))}.</p>
      <nav class="toc">
        <a href="#summary">Summary</a>
        <a href="#day-0">Day 0</a>
        <a href="#day-1">Later days</a>
        <a href="#wrap-up">Wrap-up</a>
        <a href="{escape(launch, quote=True)}" rel="noopener noreferrer">Launch post</a>
      </nav>
    </header>

    <section class="lede" id="summary">
      <h2>Summary so far</h2>
      {top_summary(data)}
    </section>

    {day_html}

    {wrapup_section(data)}

    <footer class="site">
      <p>This is a public-reaction log, not an Instantly product page and not an endorsement. Quotes are from public posts, kept in the authors' own words. Official performance claims, including 2.2x more positive replies and the top-20% benchmark figures, come from Instantly or from people restating Instantly's test. They have not been independently verified here.</p>
      <p>Source launch post: <a href="{escape(launch, quote=True)}" rel="noopener noreferrer">{escape(launch)}</a>. Official try link in that post: <a href="https://refer.instantly.ai/PULSE-1" rel="noopener noreferrer">refer.instantly.ai/PULSE-1</a>.</p>
    </footer>
  </div>
</body>
</html>
"""


def main() -> None:
    data = json.loads(DATA_PATH.read_text())
    SITE.mkdir(parents=True, exist_ok=True)
    html = build(data)
    if "—" in html or "–" in html:
        raise SystemExit("error: em dash or en dash found in generated HTML")
    OUT.write_text(html)
    print(f"wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
