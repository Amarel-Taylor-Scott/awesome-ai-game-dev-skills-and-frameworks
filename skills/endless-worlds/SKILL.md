---
name: endless-worlds
description: Build an endless world with lands, roads, villages and errands that is the same for everybody who types the same word. Use for driving, riding, flying or walking games, and when a world must not have holes, flooded roads or unreachable places.
---

# A world from one word

    node frameworks/endless-ride/terminal.mjs fox     # a map in the terminal
    node kit/kit.mjs endless fox                      # is it whole?

1. **Everything is a function of the word and the place.** Never keep a list of what was built. Then one can drive a thousand kilometers and come back.
2. Lands: two slow waves of noise, warm and wet. Every land says where it likes to be. Mix the neighbors, or there are hard borders.
3. Roads first, hills second. The ground follows the road near it. Otherwise roads climb walls and end in lakes.
4. Villages sit where roads meet. An errand is a way through that net, so it always has an answer.
5. Leave the road free: no tree and no house may touch it. Test it.
6. A rider made of rules takes three letters through ten worlds before a person does.
7. Something solid costs time and then lets go. Ours stuck to trees forever, head on. The test "how much of the way was off the road" found it.

To make it yours, change `frameworks/endless-ride/lands.mjs`. The starter does that from `world.json`.
