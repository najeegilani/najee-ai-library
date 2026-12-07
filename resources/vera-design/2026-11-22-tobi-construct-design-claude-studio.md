# How to Make Claude Design Like a Real Studio (Tobi, @tobiadonadon_)

Source: https://x.com/tobiadonadon_/status/2124269680122638822 (posted 21 Nov 2026)
Saved: 22 Nov 2026 for Najee. Shared with Vera.

## Key takeaways
- Slop is every choice left on the default. Give the model real references to look at.
- Know the four default AI looks: paper edition (serif headline, one italic accent word, mono labels), launch page (black, purple glow, tilted screenshot), dashboard (four KPI cards with sparklines), dark dev tool. If a page shares three features with one, go back to the idea.
- Pick one signature move: an interaction someone would describe to a friend. Fade-up on scroll or hover lift doesn't count.
- Swap test: put a competitor's logo on the page. If nothing feels off, the idea never made it onto the page.
- Watch the overcorrection: "don't be generic" yields the studio portfolio (off-white, giant headline, numbered mono labels, header clock). Aim for specific, not just minimal.
- Construct Design: Tobi's library of 223 hand-made designs (36 heroes, 37 iPhone screens, 150 components) inside his paid community, with an MCP (search_designs, design_guide, get_design). Library: https://www.tobiadonadon.com/projects/construct/design . Setup line was a code block that didn't export. Not connected; access likely needs his community.

## Full text
claude can build almost anything now. ask it for a landing page and you have one in a minute.
the catch is you get the same landing page every time.
same serif headline.
same one word in italic, in orange.
same tiny mono labels on top saying "now booking".
same "lisbon / new york" in the corner.
 
slop usually isn't ugly. it's just every choice left on the default.
a model does that when it has nothing to look at. the safest font, the safest layout, the safest colour.
so i gave it something to look at.
What It Is
it's called Construct Design. It's a library inside my community; 223 designs, all live, all made by hand so they don't look like AI:
36 website heroes
37 iphone app screens
150 components (buttons, cards, sliders, widgets and so on)
each one started from an idea instead of a template. a brand studio where a light shows the colour photo hidden inside a black silhouette. a phone assistant with a glass orb that picks up before the second ring. a portfolio built like a page from someone's notebook, where you can pick the polaroids up.
 
 
How Claude Uses It
the library comes with an MCP. you connect it once:
 
then you ask claude the way you normally would: "build the hero for my studio, use construct design".
behind the scenes it does three things:
search_designs finds the design whose idea fits your ask (it reads the descriptions, not just the names)
design_guide reads how to design that kind of thing: process, type, colour, layout, motion, review
get_design pulls the real code, and claude writes the file into your project
 
it works in claude code, claude, cursor, codex and vs code.
The Part That Actually Matters
the designs save you time. the guide is what actually changes how claude designs.
it's the method from my two design skills (app designer pro and web designer pro), cut down so the model reads it while it builds. three ideas from it worth taking even if you never use the library:
1. know the four default looks. generated pages almost always land in one of them: the paper edition (a serif headline with one word in italic and in the accent colour, mono labels everywhere, the one above), the launch page (black, purple glow, tilted screenshot), the dashboard (four KPI cards with sparklines) and the dark dev tool. if your page shares three features with one of them, go back to the idea.
2. pick one signature move. one interaction someone would actually describe to a friend. fade-up on scroll doesn't count, and neither does a hover lift.
3. try the swap test. put a competitor's logo on your page. if nothing feels off, your idea never made it onto the page.
watch for the overcorrection too. tell a model "don't be generic" and you get the studio portfolio: off-white, giant headline, numbered mono labels, a clock in the header. aim for specific. minimal is only one way to get there.
 
How To Start
open the library and pick what you like, connect the MCP with one line, then ask for what you're building and add "use construct design". it finds the design, reads the guide and writes the file.
here's the library: https://www.tobiadonadon.com/projects/construct/design
