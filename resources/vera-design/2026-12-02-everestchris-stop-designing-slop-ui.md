# Chris's Stop Designing Slop UI

Source (what Najee sent): https://x.com/everestchris6/status/2128132931738886162 (Chris, @everestchris6, verified blue. Profile describes him as Founder of https://atonomi.ai. 28,510 followers when saved.)
Owner: Vera · Design
Use case: When you want to stop an agent from producing the same default UI, by briefing it with real component libraries and visual references, writing a style.md, reviewing each section against the reference, and saving approved sections into your own library.
Images: `/home/box/resource-library/vera-design/2026-12-02-everestchris-stop-designing-slop-ui-images/` (also copied to `/home/box/ai-library/2026-12-02-everestchris-stop-designing-slop-ui-images/` and `/home/box/design-library/2026-12-02-everestchris-stop-designing-slop-ui-images/`)

Vera should apply this resource only when Najee asks for it by the name "Chris's Stop Designing Slop UI", not as a default.

This is a different post from [Chris's AI Video Editing Guide](/home/box/resource-library/vera-design/2026-11-24-everestchris-ai-video-editing-guide.md). That earlier save is a six-slide video-editing guide. This one is a seven-slide UI workflow.

Posted time (Asia/Karachi): 2 Dec 2026 at 7:23 PM PKT (2 Dec 2026 14:23:24 UTC). Saved 2 Dec 2026 at about 11:16 PM Asia/Karachi.

Engagement when saved (X API, 2 Dec 2026 about 11:15 PM PKT): 11,698 views, 213 likes, 7 reposts, 3 replies, 295 bookmarks, 0 quotes.

The post has no X article and no note/long-form text. The full written body is the short line below. The t.co link at the end of the API text is not a separate article: https://t.co/PdmRspedOW is the first photo on this same post. It redirected (HTTP 301 then 307) to the post and returned HTTP 200 on 2 Dec 2026 about 11:14 PM PKT. The source post URL also returned HTTP 200. His profile link for atonomi.ai resolved to https://atonomi.ai/ with HTTP 200. http://atonomi.ai returned HTTP 500 from this box.

## Post text, kept as posted

The trailing media URL from the API text is omitted here and described above.

how to stop your agent from designing slop ui:

## How the method works (from the seven slides, not added)

The teaching is in the 7-image carousel (each 2160×3840). Every slide has a title, a short subtitle, a worked example, a handwritten caption, and an "agent prompt" to copy. Prompts below are transcribed exactly, including lowercase, punctuation, and his placeholders in square brackets.

### 1/7. stop your agent from designing slop

Subtitle: give it real components and a reference to match.

The diagram shows three vague prompts ("a landing page", "a saas dashboard", "a portfolio") feeding one "agent" that has "no components" on one side and "no reference" on the other. The result is a generic layout wireframe. Caption: "every request returns the same default layout." Blue note: "start every build with this brief."

Agent prompt:

> you are my frontend designer. build every screen from real components and real references, and only show me work that matches the reference. project: [landing page / app / dashboard / 3d scene] . content and assets: [copy, logo, images] . references: [3 links or screenshots, or one site to match] .

### 2/7. build from existing components

Subtitle: source each component from an established library.

The slide shows example UI labeled with library names: a "Changelog" card (stageshow), a December 2026 calendar (ui.shadcn.com), a multiple-choice prompt (beautifului.dev), a short compose box (beui.dev), and a four-digit code input (rareui.com). Caption: "the agent fetches each component's source code."

Agent prompt:

> fetch the component lists from [ui.shadcn.com, beui.dev, rareui.com, beautifului.dev, transitions.dev, stageshow] . for each section of my page, shortlist the 2 components that fit best and explain why. never rewrite a component that a library already provides, and wait for my selection before you build.

The prompt names "stageshow" with no domain. On 2 Dec 2026 about 11:15 PM PKT, the named sites were checked from this box: https://ui.shadcn.com, https://beui.dev, and https://transitions.dev returned HTTP 200. https://beautifului.dev redirected to https://www.beautifului.dev/ and returned HTTP 200. https://rareui.com returned HTTP 403 (this fetch was blocked; that is not evidence the site does not exist). Because the slide does not give a domain for stageshow, both https://stageshow.dev and https://stageshow.com were checked and both returned HTTP 200; this file does not pick one as his.

### 3/7. define your visual style

Subtitle: write one style file from your chosen references.

A style.md file is shown as a login screen split down the middle, with defaults on the left replaced by his values on the right. The labeled tokens on the example are: corner radius "pill", field fill #e5f1fe, and accent color #1a6ae0. Caption: "every default value is replaced with yours."

Agent prompt:

> my 3 references: [links or screenshots] . write style.md with the exact fonts, type sizes, spacing, colors, corner radius, shadows and motion they use, and add a list of banned patterns: [purple gradients, emoji icons, three cards in a row, a hero with two buttons, glowing orbs] . before placing any component, replace every default value with the values in style.md.

### 4/7. use a website as your reference

Subtitle: rebuild your page one section at a time.

The worked example is a "Daybook" marketing page (headline: "Put your team's week on autopilot") with four callouts for exact values the agent should record:

1. launch chip: radius 15, #d3dff0 border
2. headline switch: radius 23, #1a6ae0 fill
3. email field: radius 26, #d3dff0 border
4. focus block: radius 8, #1a6ae0 fill

Caption: "the agent records the exact values of each component." Daybook is the example reference site on the slide, not a link in the post.

Agent prompt:

> reference site: [url] . capture it at desktop, tablet and phone widths and record its fonts, type scale, spacing, colors, grid and motion. save these values as style.md, then rebuild my page one section at a time with my own content and assets, never their logo, copy or images.

### 5/7. add an automated review loop

Subtitle: revise each section until it matches the reference.

The example is a "halyard hero" review loop against Daybook, shown at "round 7 of 8". Each round has scores out of 10 for type, spacing, color and layout, plus a short fix note. The scores and notes on the slide are:

- round 1: type 4, spacing 4, color 3, layout 4. "repaint with the reference tokens: a pure white page, #1a6ae0 on both buttons"
- round 2: type 7, spacing 6, color 7, layout 5. "put the pr list, wires and changelog card inside one white window"
- round 3: type 8, spacing 8, color 9, layout 7. "cut the headline to about 35 characters so it sets as two compact centred lines"
- round 4: type 8, spacing 8, color 7, layout 8. "turn the entries halyard drafted into inset radius 8 blocks of solid #1a6ae0"
- round 5: type 7, spacing 8, color 9, layout 8. "scale the product screen down to the reference's sizes"
- round 6: type 9, spacing 8, color 9, layout 7. "reorder the sidebar prs so each note's prs sit on adjacent rows"
- round 7: type 8, spacing 8, color 8, layout 7. "stack every column's notes from the top on daybook's 52px rows"

The prompt also scores motion, which is not shown as a chip in this example card. Halyard is the product being rebuilt in the example.

Agent prompt:

> capture each section at desktop and phone widths beside the reference. a fresh reviewer scores it 1 to 10 on type, spacing, color, layout and motion, and lists 5 patterns it shares with a default ai-built page. fix the lowest score and every item on that list, then review again. stop when every score is 8 or higher and the list is empty, or after 8 rounds, and report what still doesn't match.

### 6/7. apply the review loop to three.js

Subtitle: provide a 3d reference and review it the same way.

A dotted globe with flight paths is split: "reference" on the left, "three.js build, round 1" on the right. Round 1 scores: shape 8, materials 9, lighting 10, scale 10, motion 9. Caption: "the build passed review in round 1."

Agent prompt:

> 3d reference: [image, video frame or url] . build it in three.js with react three fiber, drei and postprocessing, then render it from the reference's camera angle and place both side by side. a fresh reviewer scores shape, materials, lighting, scale and motion. fix the lowest score and render again until every score is 8 or higher, then confirm it runs smoothly on a phone.

### 7/7. save every approved section

Subtitle: sections that pass review go into your library.

Two approved sections are shown in `/library`: `/library/hero` (a Halyard changelog landing page, "You already wrote the changelog") and `/library/globe` (the globe scene with the line "Merged in San Francisco, read in Tokyo by morning."). Caption: "over time, the library becomes your own design system."

Agent prompt:

> save every section that passes review to /library with its code, its style.md and a screenshot. on each new build, search /library first and only use outside libraries when nothing there fits.

## Media files

| File | What | Source |
| --- | --- | --- |
| `00-brief.jpg` | Slide 1/7, 2160×3840. Title, the "no components / no reference" diagram, and the opening agent brief. | https://pbs.twimg.com/media/HYilmFZa8AAAY5y.jpg?name=orig |
| `01-existing-components.jpg` | Slide 2/7, 2160×3840. Example components from named libraries, plus the fetch-and-shortlist prompt. | https://pbs.twimg.com/media/HYilmXGbQAAQcbl.jpg?name=orig |
| `02-visual-style.jpg` | Slide 3/7, 2160×3840. A style.md login mock with pill radius, field fill #e5f1fe, and accent #1a6ae0, plus the style.md prompt. | https://pbs.twimg.com/media/HYilmovaUAA_A9O.jpg?name=orig |
| `03-website-reference.jpg` | Slide 4/7, 2160×3840. The Daybook reference page with four measured component values, plus the rebuild-from-a-site prompt. | https://pbs.twimg.com/media/HYilm5ZbsAA6bMK.jpg?name=orig |
| `04-review-loop.jpg` | Slide 5/7, 2160×3840. The Halyard hero review loop against Daybook through round 7 of 8, plus the scoring prompt. | https://pbs.twimg.com/media/HYilnKuacAA1LS8.jpg?name=orig |
| `05-threejs.jpg` | Slide 6/7, 2160×3840. Side-by-side globe reference and three.js build, with round 1 scores, plus the 3d review prompt. | https://pbs.twimg.com/media/HYilnfIbMAAcWqe.jpg?name=orig |
| `06-library.jpg` | Slide 7/7, 2160×3840. Approved `/library/hero` and `/library/globe` sections, plus the save-to-library prompt. | https://pbs.twimg.com/media/HYilnzvaoAE06ML.jpg?name=orig |

Nothing was liked, bookmarked, replied to, or posted on X.
