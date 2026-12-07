# Nyxera's Blueprint: Sketch to 3D House

Source post: https://x.com/Nyxera0x/status/2125236477667758136 (by Nyxera, @Nyxera0x)
Article: "How I Turn Any Sketch Into a 3D House You Can Walk Through"
Free skill repo: https://github.com/Nyxera0x/blueprint
Video: videos/2026-11-24-nyxera-blueprint-apartment.mp4
Saved: 2026-11-24

## Post text

I'm honestly a little mad this didn't exist when I was in design school.

I just wanted a rough sketch of how to furnish a 3-bedroom apartment and what Claude Opus 5.5 handed back I still can't put into words.

all it had was one floor plan from a sales brochure, 90.73 m², and it worked so well that I packed the whole process into a free Claude skill called blueprint.

what came back:

> Claude traced every wall off the plan's grey fill at 86 pixels to a metre, measured from the scale bar
> its automatic pass put doors across the middle of rooms, so it read every door again on a metre grid
> the sofa, the beds, the kitchen and the wardrobes are built as code from the plan's own symbols
> every wall block and floor tile is its own object in Blender, so the apartment builds itself up on top of the brochure
> the camera circles the dollhouse, drops in as the ceiling closes and walks from the living room to the kitchen
> 738 frames and 3 hours of rendering on one GPU

this is the first one where I could picture actually living in the place.

the skill and every prompt are in the article below 👇

## Article


I gave Claude Code a pen sketch. It built the house on top of the drawing from 2,444 parts, every board, tatami mat and shoji strip its own object, then walked me inside. Below: the free skill, every prompt and every fix.

Every AI render I tried gave me a pretty picture of a house that doesn't exist. Ask for one wall to move and you get a different house.

So I stopped asking for pictures. I asked Claude Code to build the house the way a carpenter would: footings, posts, beams, rafters, every floor board, every tatami mat, every strip of wood in every shoji. In Blender, as code.

The input was a pen sketch: 14 by 14 metres, a courtyard with a maple in the middle. Claude read the numbers off it, built 2,444 parts and filmed them landing on the paper.

Then I ran it on 2 more houses with 2 other kinds of input.

![image 1](assets/nyxera-blueprint/img01.jpg)

At the end there's a free Claude Code skill with all 3 houses inside, and every prompt is below.

---

## What You're Building

One Blender script per house and a film made from it. 6 parts:

- The numbers. The input read into rooms, walls, openings and furniture, in metres.

- The look. 3 or 4 reference images that fix the materials, the light and the furniture.

- The house. Every part a separate object, tagged with its stage: foundation, frame, floors, walls, shoji, interior, roof, garden.

- The stills. Rendered next to the references until nothing differs.

- The film. It opens on the input itself, builds the house on top of it, brings it to life and walks inside.

- The sound. A sound on every part that lands, and music cut so its swell hits the reveal.

---

## What You Need

- Claude Code on any plan that includes it. I ran everything on Opus 5.5.

- Blender 4.2 or newer. Free. I used 5.2.

- A graphics card helps. Mine is an RTX 2060 SUPER with 8 GB, and Step 9 is how it fits.

- Python 3 and ffmpeg. Claude Code installs both if you ask.

- Optional: an ElevenLabs key for the music. Without it you get the sound effects alone.

---

## Step 1. Install the Skill

```
npx skills add Nyxera0x/blueprint -g -a claude-code
```

Then fetch the free materials once:

```
python ~/.claude/skills/blueprint/houses/courtyard/fetch_assets.py
```

Open Claude Code and type /blueprint.

---

## Step 2. Get the Input

If you have a sketch, a plan or a photo of one, skip this. I didn't, so the sketch came from an image model:

```
/blueprint Write me an image prompt for [a hand-drawn floor plan of a single-storey Japanese courtyard house, 14 x 14 m, a 7 x 7 m courtyard with a maple]. Black pen on off-white paper, shot straight down on a desk. Dimension lines with numbers, room labels in English capitals, sliding doors drawn on the courtyard side. Sparse, like an architect's quick sketch.
```

A photo of your own napkin works the same way.

---

## Step 3. Read It Into Numbers

```
/blueprint Read this plan into numbers before you build anything: [the sketch].
1. Find the scale. Trust the dimension labels over the pixels.
2. List every room with its corners in metres, every wall with its thickness, every door and window with its width and height.
3. List the furniture the drawing shows and where it stands.
4. Tell me what doesn't add up.
```

The drawing wasn't square. The image model drew the same 14 metres 745 pixels wide and 670 pixels tall. Claude went with the labels and built a true 14 by 14.

For the apartment it traced the walls off the plan's grey fill, at 86 pixels to a metre from the scale bar. The doors it read by hand on a metre grid. The automatic pass had put doors across the middle of rooms.

---

## Step 4. Pin the Look

```
Write 3 image prompts for the finished house, one per view I'll render: [high over one corner], [inside the tatami room looking out at the maple], [along the veranda after rain]. The same materials in all 3: [charred cedar, pale plaster, a dark standing-seam roof, tatami, washi, wet stone, a red maple on moss].
```

I generated the 3 images and gave them back. From here on they decide every material, every lamp and every cushion.

---

## Step 5. Build It Like a Carpenter

```
Build the house in Blender as one Python script. Every part is its own object: [footings, sills, joists, posts, plates, tie beams, rafters, roof strips, cladding boards, floor boards, tatami mats with their black edging, shoji frames with every kumiko strip, glass doors, furniture, garden stones].
Tag every part with its stage so a film can fly them in by stage and count them.
Use free CC0 materials and plants from Poly Haven.
Build the 4 wings with one function: address each by its side and (u, v), so the roof's hips and valleys fall on the diagonals.
```

![image 2](assets/nyxera-blueprint/img02.jpg)

Every tatami mat is a box turned to its own direction, so the weave turns with it. Every shoji is a frame, a sheet of washi and 8 kumiko strips. The roof is 4 wings, one function.

---

## Step 6. Render It Next to the References

```
Render each view at 960x540 and 32 samples. Put the reference next to it and list what differs: proportions, materials, light, what's missing, what pokes through. Fix the list and render again. Stop when the list is empty.
```

![image 3](assets/nyxera-blueprint/img03.jpg)

6 rounds of drafts. What came up:

- The light curve. AgX turned the villa's sunset beige. Khronos PBR Neutral kept the orange.

- The view. 3 posts stood in the middle of the tatami room's opening. Claude took them out and let one beam span 5.4 m.

- The cliff. Rocks from the cliff face showed through the bottom of the villa's pool.

- The roof. Tie beams poked 5 cm through the metal and showed as dots from above.

![image 4](assets/nyxera-blueprint/img04.jpg)

---

## Step 7. Pick the Light

My first version was blue hour, like the references. It came out gloomy. One flag switches the whole scene:

```
Add a --look flag. [dusk] keeps the references' blue hour. [day] is a bright day after rain: a pale sky with clouds, a low sun from the south-east, wet boards, the room lights at half. Render both from the same camera.
```

![image 5](assets/nyxera-blueprint/img05.jpg)

---

## Step 8. Film It Building Itself

```
Open the film on the input: [the sketch] as a plane on the desk, mapped so its plan is the real 14 x 14 m, seen straight down through a 200 mm lens so the first frame is the photo.
- the camera spirals down while the lens shortens: the plan keeps its size and the perspective opens
- the parts fly in by stage onto the paper in white clay, each stage flashing its own colour as it lands: [foundation, frame, floors, walls, shoji, interior, roof, garden]
- a counter in the corner counts every part
- then a wave runs out from [the maple]: paper to hillside, clay to real materials, the sky to [day], the lights on
- a slow hold, a dive over the roof into the court, in through the open glass, then turn round to the garden and pull back to the seat
Never face a blank wall up close. Write timeline.json with every landing.
```

The first cut walked into the tatami room facing the back wall. For half a second the whole screen was plaster. Now the camera turns round in the opening and backs into the room.

---

## Step 9. Make It Fit an 8 GB Card

The first frame with motion blur died: out of GPU memory.

```
Find what eats the memory. List the meshes by polygon count and the textures by size, then fix the biggest ones for the film only.
```

32 million polygons in the scene, 30 million of them in 9 conifers from Poly Haven. Claude decimated them 8 times for the film and kept the full trees for the stills. The bevels made Cycles treat every flying part as a deforming mesh and store every vertex per blur step, so it baked them into the meshes before keying anything. The peak fell to 5.5 GB.

Over the desk a frame takes 3.5 seconds. Inside the house, 20 to 50, at 64 samples.

---

## Step 10. Score It

```
Score it from timeline.json: [stone knocks for the footings, hollow wood for the posts and beams, paper for every sheet of washi, thin metal for each roof strip, a rustle as the maple grows, rain arriving with the wave]. Get a music track from ElevenLabs with its sections cut to the film's beats, find its swell and offset it onto the wave. Master to -14 LUFS.
```

1,335 sounds in 24 seconds. The track's swell came out at 14.0 seconds and the wave starts at 13.4, so the music starts 0.65 seconds in.

---

## Bonus. Swap the House

```
/blueprint Same pipeline for [this floor plan from a sales brochure]. Trace the walls from the plan's fill at its scale bar, read the doors and windows on a metre grid, build the furniture from the plan's symbols. The film: a dollhouse view, then walk through [the living room to the kitchen].
```

---

Everything ships inside the skill, free and open source:

- The 3 houses with every line of code, from the sketch, the references and the plan to the finished film.

- A breakdown of each one: how it was read, built, lit and filmed, and what broke on the way.

- The film and sound pipeline: the build on the input, the wave, the dive inside, the score on the film's clock.

- The method for your own house: hand it a sketch, a plan or 3 images and type /blueprint.

github.com/Nyxera0x/blueprint


## Notes for Vera
- Named reference "Nyxera's Blueprint". Use only when Najee asks for it by that name.
- Method: read a sketch/plan into numbers, pin the look with 3-4 reference images, build every part as a separate Blender object via code, render beside references, film it building itself on top of the input, score it with a sound on every landing part.