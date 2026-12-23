---
name: port-a-game
description: Bring a finished game to another place, such as a terminal, a flat picture, a phone or another engine, without changing its rules. Use when rules and drawing are separate, or when they should become so.
---

# Same rules, other picture

    node frameworks/match-rows/terminal.mjs           # the match game in a terminal
    node frameworks/endless-ride/terminal.mjs amber   # the endless world as a map

1. Rules in one file: no drawing, no clock, no sound, chance only from a seed. If that is not so yet, do it first.
2. The port may read the state and send moves. Nothing else. If it needs to change a rule, it is another game.
3. Write the plainest port first, in letters. It takes about thirty lines and shows at once what the rules forgot to tell.
4. Play the same moves in both. The state must be the same at the end, number for number.
5. Then make it good for the new place: a thumb is not a mouse, a terminal has no hover.

We drew the same endless world in 3D, from above, and in letters. The rules file is one and the same.
