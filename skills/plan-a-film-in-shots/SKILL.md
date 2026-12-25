---
name: plan-a-film-in-shots
description: Plan a short film, trailer or cutscene as a list of shots, and check the timing before anything is drawn. Use when a film is ordered, or when a finished one feels rushed or empty.
---

# Plan a film in shots

    node frameworks/schema-check/check.mjs example shots > shots.json
    node frameworks/shots/shots.mjs check shots.json
    node frameworks/shots/shots.mjs board shots.json board.svg
    node frameworks/shots/shots.mjs subtitles shots.json > film.srt

1. Each shot answers **why**: what would be missing without it? If you cannot say, take it out. That is free now and costs a day later.
2. What matters at the end is seen at the beginning: `plants` and `pays`. The check finds a match that is never lit.
3. People say calmly about 2.7 words a second. The check does the sum, for the voice and for words on the picture.
4. Do not let people hear one text and read another.
5. Change where the camera stands. Three close shots in a row feel like one.
6. Look at the board as a whole, small, from across the room. Then read only the spoken lines aloud, with a clock.
7. Is it a film of a game that plays itself? `shots.mjs plan` makes the plan for [film-a-walkthrough](../film-a-walkthrough/SKILL.md).

What happened to us: our weakest trailer had good pictures and no reason for their order. Its reviewers all asked for the same thing: one letter, one obstacle, one door. A list with a "why" would have told us before the first picture.

The speeds are our working numbers for calm English. Measure your own voice.
