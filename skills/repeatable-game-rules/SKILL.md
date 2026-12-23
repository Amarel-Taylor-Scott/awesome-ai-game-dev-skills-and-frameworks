---
name: repeatable-game-rules
description: Build game rules that never draw, never read the clock and never use chance without a seed, so they can be tested, replayed, judged and run on a server. Use at the start of any game, or when bugs cannot be repeated. Formerly deterministic-core.
---

# A core that always gives the same answer

- Rules in one file, picture in another. The rules do not import the picture.
- Fixed steps, for example 60 a second. The picture may be late, the rules never are.
- Every random number comes from a seed that is stored with the level.
- Input is a small object: `{x, jump, duck}` or `swap(a, b)`. A player, a test and a server give the same one.
- The rules give back **what happened** as a list of events. Sound, sparks and points hang on events, not on guesses.
- `copy()` must be cheap. Then a test player can look ahead.

Proof: play the same input twice and compare the ends. Put that into a test on the first day.

Two examples to read: [match-rows](../../frameworks/match-rows/rules.mjs) and [runner](../../frameworks/runner/rules.mjs).
