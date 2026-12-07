# Chris's AI Motion Design Guide

- **Source:** https://x.com/everestchris6/status/2128895427709952172
- **Author:** Chris (@everestchris6)
- **Posted:** 4 Dec 2026, 9:53 PM (Asia/Karachi)
- **Saved:** 5 Dec 2026 (Asia/Karachi)
- **Owner bot:** Vera · Design
- **Use case:** When you want an agent to build high-quality motion graphics (launch films, product promos) from real references, motion rules, storyboard approval, and blind review instead of generic AI defaults.

Post text: "how to make high quality motion design with ai:" plus 8 slides (saved in `2026-12-05-everestchris-ai-motion-design-images/`).

## 1. High-quality motion design with AI agents
A setup built on real references and blind review. Every motion follows a rule (entrances ease out, arrivals are staggered, progress eases in and out). Outcome: a motion rules file that replaces the agent's defaults, a blind review that tests each component against real work, and a library of approved components the agent builds from.

## 2. Why AI-generated motion looks generic
Without a reference, an agent falls back on defaults (only the text animates). A professional launch film builds a full composition around the prompt. A video can pass every check and still look generic. Claude and Codex both support this workflow; Claude Opus gives the strongest results.

## 3. Study real references frame by frame
An agent learns motion from frames, not descriptions. Choose references for how they move.
> Agent prompt: study this reference before you plan anything: [video file or link]. pull every frame, then make one overview sheet and a dense sheet around every transition. write a timeline of what is on screen, what moves and how it arrives and leaves, then why it works as a short list of rules. study only: never copy its footage, logos, layout or music. if a moment is too fast to read, say so and pull more frames.

## 4. Convert the analysis into motion rules
Store them in a file the agent reads before every video. Examples: hard cuts, no fades; one lead element moves first; camera motion pans across. Each rule cites the moment it came from.
> Agent prompt: turn your reference notes into a motion rules file. write one rule per line, each with the reference moment it came from. cover how things enter, how they leave, how the camera moves and how cuts land on sound. add a banned list of the default moves you must never use. if two references disagree, say so and ask me which one to follow.

## 5. Approve the storyboard before building
Choose a direction, then review one still per scene: setup (establishes the task), process (shows work in progress), payoff (delivers the result). Most review notes concern story and pacing.
> Agent prompt: plan the video before you animate anything. give me a few storyboard directions to pick from, each as a table: time, what is on screen, what the moment is for and how it leaves. mock one still per scene as a contact sheet and show me before anything moves. if the story does not read with the sound off, fix the storyboard first.

## 6. Build each component in code
Test each one on its own before it joins the video; each enters at its own cue (stat cards count up, lines draw on, bars grow in sequence). Every value is driven by one timeline.
> Agent prompt: build the storyboard i approved as html on one paused timeline, with every value a function of time. hyperframes and remotion both work, and so does plain code. use three.js only where something is physical or spatial. build each component on its own test page and render a proof before it joins the film. if a step can't be done, say so.

## 7. Run a blind review on every component
A fresh critic compares it against the reference and names the gap. It passes when the critic can't tell them apart.
> Agent prompt: run a blind review on [piece]. put my frame beside the real reference in one image, sides chosen at random. send it to a fresh critic and ask which side is the recreation and what the largest gap is. fix that gap and send a new render to a new critic. stop when it can't tell, or when two rounds disagree, and tell me which.

## 8. Measure the final cut, then review it
Scripts measure what a critic cannot see: safe area, static holds (you confirm they are intentional). Approved components go into your library.
> Agent prompt: check the full cut before i see it. measure frozen stretches, repeated frames, text contrast and text outside the safe area on every frame. land every sound on the frame of the picture event it belongs to. send the cut to a cold critic that only gets the brief, and ask what the story is with the sound off. list what you measured and what you only looked at, and never call an unmeasured thing a pass.
