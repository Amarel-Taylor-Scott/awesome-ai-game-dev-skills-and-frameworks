---
name: sound-of-the-ground
description: Choose and make footsteps, hooves and paws that fit the ground, from free recordings or from code, for games and films. Use when characters walk on snow, leaves, wood, water or stone and all of it sounds the same.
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
7. **Then let somebody hear it. That was our mistake.** All eleven differed, and our test was happy. An open listening model called them a drum machine, a metronome and a laser, and named the right ground once in eleven. Free recordings (CC0, for example bigsoundbank.com), cut into single steps, came to four of eight, and in six of eight it heard somebody walking.

So: use real steps where it should sound real. Take these worked out ones for toys, signs, cartoons and tests, or while a file is still loading. Ask each page for its licence, and write it down beside the sound.
