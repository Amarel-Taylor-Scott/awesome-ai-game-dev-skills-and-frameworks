---
name: border-factory
description: Make frames for pages, cards, posters, films and prints from code, in any size, with corners that really close. Use when something needs a border, a frame, a certificate look, a title card or a print edge, or when many matching ones are needed.
---

# Borders that close

    node factories/factory.mjs make borders --n 12 --w 1080 --h 1350 --out out/borders
    node factories/factory.mjs parts borders
    node factories/factory.mjs make borders --n 4 --motif lantern --mood night --world starter/world.json

Open `out/borders/index.html`. Every border is an SVG that can be printed at any size.

1. **Work out the repeats, do not hope for them.** The length of a side is divided by the pattern, rounded to a whole number, and the rest is spread over all of them. More than 18 of 100 stretch is refused.
2. The corner is a thing of its own. Patterns that meet in a corner by accident look like an accident.
3. Patterns that touch (rope, wave, vine) and patterns that stand alone (star, leaf, paw) follow other rules. The factory knows which is which.
4. At least 55 of 100 of the area stays free. A border is the servant.
5. One color for the pattern, one for its shadow, one for the light. Take them from the world.
6. A new motif is one line in `borders.mjs`: a drawing between -50 and 50.

`--clear 1` leaves the ground out, to lay it over a film or a photo.
