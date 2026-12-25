---
name: saves-that-survive
description: Store what a player has done so that a crash, a full disk or a new version never destroys it. Use when a game remembers anything, and before the shape of saved data changes.
---

# Saves that survive

Losing what somebody did is the one fault players do not forgive.

    node frameworks/saves/saves.mjs prove
    node frameworks/saves/saves.mjs check save.json

1. Write in turns into two places. If the power goes in the middle, the other one is whole.
2. Put a version into the file from the first day. For every change, write one small step from the old shape to the new one, and keep all the steps for ever.
3. Keep a saved game of every version you ever published, and load all of them in your tests.
4. A game from a newer version is never overwritten. Neither is one whose update failed.
5. `save` answers whether it worked. Show it when it did not. Do not stop the game.
6. Browsers can throw away what a site stores. Give people a code they can copy: `S.code(data)`.
7. The fingerprint finds damage. It does not stop cheating, and in a game for one person nobody has to.

What happened to us: we first claimed that one is never more than one save behind. The test said no. If the newest save is damaged three times in a row, one is three behind. What really holds is smaller and enough: the last whole save always comes back. Write down what holds, then let a test try to break it.
