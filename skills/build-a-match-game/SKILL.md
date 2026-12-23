---
name: build-a-match-game
description: Build a three in a row game with cascades, special pieces, goals and turn based duels. Use for match three, puzzle or versus board games. Formerly match-game.
---

# A match game

Start from [match-rows/rules.mjs](../../frameworks/match-rows/rules.mjs). It has a board, five special pieces, falling, goals, a bot and duels, without a picture.

- The picture plays a list of events: swap, clear, fall, new, mix. After every move it compares itself with the rules. Ours never disagreed, because we asked.
- Give each piece its own outline. Color alone shuts people out.
- A duel on one shared board needs no luck of the draw: both see the same. Two moves each, one more for four in a row, never more than two extra.
- Test fairness: every animal against every other, many times, and look at who wins.
- Judge a level sixteen times with other pieces falling. One lucky try proves nothing.
- A lost level ends with what was missing, said kindly, and a different fall next time.
