---
name: build-a-runner-game
description: Build a trail runner whose levels are lists of patterns, with obstacles that stay fair at every speed. Use for endless runners, trail games or auto scrolling platformers. Formerly runner-game.
---

# A runner

Start from [runner/rules.mjs](../../frameworks/runner/rules.mjs).

- A level is a list of patterns: `["logs", tight, many, side]`. People and engines can both write that.
- Every distance is a part of the speed. Then a pattern is fair at 9 meters a second and at 14.
- A pattern says what it teaches and what must be known before. Then no level asks for something nobody has shown.
- Forgive: a jump a moment too early or too late still counts. Edges are kinder than they look.
- A fire every third of the way. Nobody runs the first minute twice.
- Mirror an old trail and give it another light: a new trail every day, already proven.
- New obstacle? It must stop somebody who does nothing, and let through somebody who does the right thing. Both are tests.
