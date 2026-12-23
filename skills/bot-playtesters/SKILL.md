---
name: bot-playtesters
description: Write a player made of rules that finishes levels, so a program can tell whether a level is possible, how long it takes and where people stumble. Use before making levels in number. Formerly test-player.
---

# A test player

It looks ahead on a copy of the game, tries a handful of plans and takes the best one, as a person does.

Three of them, not one:
- **careful**: sees everything. If it fails, the level is broken.
- **normal**: reacts late, misses a little. Its time is your level's length.
- **clumsy**: late, imprecise, overlooks things. Where it stumbles, people stumble.

What went wrong for us, so it does not for you:
- It only knew short and full jumps. Levels that needed a middle one looked impossible.
- It did not think again after landing.
- When every plan failed it chose the one that failed last, and ran into walls with confidence.
- It must not peek at future luck. Give its copy another seed.

A test player says whether a level is possible. It never says whether it is fun.
