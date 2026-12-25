---
name: quests-without-dead-ends
description: Design quests and puzzles with keys, doors and helpers, and prove by playing every order that nobody can get stuck. Use for adventure games, escape rooms and any chain of tasks with things that are used up.
---

# Quests without dead ends

Players do things in the order you did not think of. One key that fits two doors is enough to end somebody's evening.

1. Write each step as: what must have happened, what one needs, what one gets, what is used up.
2. Let a program play every order. From every point it can reach, the end must still be reachable:

       node factories/factory.mjs make quests --n 12

   `walk(steps)` in `factories/quests.mjs` takes your own steps as well.
3. Something is found and never needed? Take it out, or players will carry it to the end and feel cheated.
4. Something is needed twice? Say so when it is used the first time, and do not take it away.
5. At least one part should be open in its order. A single line is a list of errands.
6. End with something that stays different in the world: a lit window, an open path, a name.

The proof says that one can finish. Whether one wants to, only a player can tell.
