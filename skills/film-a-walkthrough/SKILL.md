---
name: film-a-walkthrough
description: Let a browser game play itself and film it, picture by picture, with subtitles. Use for walkthroughs, trailers, daily clips and to see what a player sees.
---

# A game that plays itself, on film

    python3 frameworks/walkthrough/walkthrough.py GAME PLAN.json look.jpg look
    python3 frameworks/walkthrough/walkthrough.py GAME PLAN.json film.mp4 film

1. **Player.** A small file that is asked before every picture and answers with keys, a finger, or words. Begin from `frameworks/walkthrough/players/ride.js`.
2. **Plan.** Shots with `skip` (played, not filmed), `secs` and `until` (stop when it has happened). Begin from `plans/ride.json`.
3. **Look.** Three small pictures of every shot. Repair, look again.
4. **Film**, then `node kit/kit.mjs flash film.mp4` and watch it once, whole.

What went wrong for us:
- The first touch was not in the middle, so the bike rode beside the road for the whole film.
- The number that should have caught it read a field that did not exist and said 0. A check that has never said no is not a check.
- A perfect player is dull. Let it react a little late.
- It has no sound. Lay music under it afterwards.

The whole way, with the camera for each kind of game: [library/pages/walkthroughs.md](../../library/pages/walkthroughs.md)
