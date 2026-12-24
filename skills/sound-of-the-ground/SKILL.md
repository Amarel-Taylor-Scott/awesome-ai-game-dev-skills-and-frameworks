---
name: sound-of-the-ground
description: Make footsteps, hooves and paws that fit the ground, from code and without recordings, for games and films. Use when characters walk on snow, leaves, wood, water or stone and all of it sounds the same.
---

# Snow is not wood

    node frameworks/ground-sounds/cli.mjs snow snow.wav
    node frameworks/ground-sounds/cli.mjs --at steps.json film-steps.wav

In a browser: `new Feet(audioContext, output).play('leaves', {loud: .4})`.

1. Ask what happens under the foot, not what it sounds like. Leaves are many small things that break. Water is bubbles, and their pitch rises. Wood rings. Snow sticks and slips.
2. Eleven grounds: grass, earth, leaves, snow, sand, mud, water, wood, stone, gravel, ice. A new one is one line.
3. Weight changes loudness. A kit is .2, a fox .6, a bear 1.
4. Never play the same take twice in a row. Left and right foot lie a little apart.
5. In films take the moments from the animation (`--at`), never by hand.
6. **Measure that they differ.** Our test takes new steps and has a program guess the ground. It has to be right 95 times in 100.
7. Then listen. The measurement says that they are different, not that they are good. Nobody has judged ours by ear yet.
