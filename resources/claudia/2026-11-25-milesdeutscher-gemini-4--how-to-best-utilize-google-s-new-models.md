# Gemini 4: How to Best Utilize Google's New Models (FULL GUIDE)

By Miles Deutscher (@milesdeutscher), Tue Nov 24 19:03:02 +0000 2026
Source: https://x.com/milesdeutscher/status/2125304199554719954


Google is officially back in the AI race. Over the past month, they've released 4 new models, and each one is insane.

In today's guide, we'll run through the best use cases for Hydrogen, Neon, Carbon, and Argon by Google. 

Pro tip: feed this entire article to your Gemini agents. 

Here are the most useful capabilities and workflows you can try yourself (+ prompts attached).

[embed: DIVIDER]

## I. Intro to the Model Lineup 

Google started with Argon and has since added three models:

→ Gemini 4 Argon: Your model for basic coding + research. It's the original Gemini 4 flagship.

→ Gemini 4 Carbon: Designed for the hardest, long-running tasks (think Gemini's Fable) 

→ Gemini 4 Hydrogen: Fast enough for daily use, but still capable of coding, reading files, and following multistep instructions. Free users can access it through Gemini's task mode.

→ Gemini 4 Neon: Built for writing, spreadsheets, and agentic work. Think "practical daily model." 

Interesting note: Hydrogen scored slightly above Argon on one intelligence index when tested at High thinking.

[embed: MEDIA]

[embed: DIVIDER]

## II. Neon for Docs 

One of Gemini's coolest use cases is its ability to handle mass context.

i.e., you can dump 100+ pages of docs, and have it sort/query through.

Example: You have three months of bills, payment receipts, and accounting tasks. Gemini can sort through everything.


Prompt:

```
Compare the attached bills, receipts, and rate notice.

Create a table for each month showing usage, unit rates, fixed fees, taxes, payments, and total charges.

Calculate what changed and separate higher usage from rate increases.

For every discrepancy, cite the document and page. Flag anything you cannot verify.

End with three specific questions to ask the provider. Don't assume an error without evidence.
```



[embed: MEDIA]

[embed: DIVIDER]

## III. Custom Tooling with Hydrogen

Hydrogen is a beast for building custom tooling inside Antigravity. 

You can start with prototypes in Gemini Canvas. 

For example, if you need a registration landing page with a working form and a mobile-friendly layout, Hydrogen works perfectly.

If you don’t know which model to use for which task, try Auto.

Use this prompt on Gemini Canvas:

```
Build an interactive event registration page.

Include a name and email form, three ticket options, clear error messages, and a layout that works on mobile.

Use sample data. Do not connect payments or send submissions anywhere.

Show a confirmation summary after a valid submission.

Review the code for empty fields, invalid emails, and narrow screens. Give me a short checklist to test in the preview.
```

Open the preview, try the form yourself, and ask Gemini to fix whatever fails.

[embed: MEDIA]

[embed: DIVIDER]

## IV. Argon for Coding/Security/Debugging

Let's say you've built a website, but some features aren't working properly. Instead of checking every file yourself, Argon is perfect for investigating the codebase and fixing the entire project. 

Open your project in Google Antigravity with Gemini 4 Argon selected, then try this prompt:

```
Review my entire project and identify bugs, broken features, and conflicting code.

Trace each issue to its source, including related files and dependencies.

Prioritize the five most important problems.

Fix what you can verify, add tests for the changes, and run them.
Show me what you changed, what passed, and what still needs attention.

Don't deploy anything without my approval.

```



[embed: MEDIA]

[embed: DIVIDER]

## V. Carbon for Business / Creative Work

I like to think of Carbon as the "creative" model. 

You can use it for business tasks, strategy, planning, etc.

For example, if you're planning to expand your business, you could give it your financial projections, customer data, operating costs, and proposed expansion budget.

Instead of relying on your original estimates, ask Carbon to test whether the plan still makes sense under different conditions using the prompt below:

```
Review my business expansion plan using the attached financial projections, customer data, and cost estimates.

Check the calculations and identify assumptions that aren't supported by the data.

Build three scenarios: optimistic, realistic, and pessimistic.
For each, estimate revenue, operating costs, cash flow, and the break-even point.

Identify the biggest financial risks and what could cause the expansion to fail.

Give me a recommendation based on the available evidence, with supporting calculations.

Flag missing information instead of inventing figures.
```

Note: Gemini 4 Carbon is currently available alone to Ultra Plan subscribers.

[embed: MEDIA]

[embed: DIVIDER]

## VI. Model Stacking

A very underrated workflow is model stacking.

For example, in Google Antigravity, Orchestrator can let Carbon or Neon plan and review a job while Hydrogen handles much of the implementation. 

Select Orchestrator from the model picker and give it a project with a clear result.

For work that needs several agents, you can also use /swarm to split a project between subagent workers.

[embed: MEDIA]

[embed: DIVIDER]

## VII. Which Model Should You Use? (TL;DR)

Hydrogen: quick, everyday tasks. Fast, cheap, and free to try.

Neon: research, analysis, and complex coding. The best all-rounder.

Carbon: the hardest, longest problems. The most powerful, but the slowest.

My rule: start with Hydrogen, move up to Neon when you need more, and save Carbon for the really tough stuff.

[embed: MEDIA]

[embed: DIVIDER]

## Final Thoughts

If you made it this far, thank you for reading.

For more AI content like this and practical guides, be sure to follow me here: @aiedge_.

Every week I break down the latest AI tools and workflows.

And if you want more guides like this straight to your inbox, join the free AI Edge newsletter. Each issue covers the tools, prompts, and workflows that are actually worth your time.

[embed: MEDIA]

