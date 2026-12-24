---
name: consistency-check
description: Hold texts, plans and whole series against one page of truth: names, places, numbers, colors, who has what, who knows what, who is where. Use before publishing an episode, letter, page or product, and whenever several people or models write in one world.
---

# One page of truth

    node factories/factory.mjs check starter/world.json letters/*.txt episodes.json

Ends with 0 when nothing contradicts, with 1 when something does. Each finding has a line and a way to repair it.

The page of truth is `world.json`. Beside names, places and colors it can say:

    "numbers": {"lands": 9},
    "never": ["Christmas"],
    "people": [{"name": "Oda", "is": "an owl", "never": ["sleeps at night"]}]

A series is a list of events, one line each:

    [{"ep":1,"who":"Pim","does":"take","what":"the key"},
     {"ep":2,"who":"Pim","does":"give","what":"the key","to":"Oda","place":"The Harbor"}]

`does`: go, take, give, lose, use, learn, tell, need, die. Then it finds who uses what they do not have, who tells what they cannot know, who is in two places, who comes back from the dead, and what was planted and forgotten.

1. Write the events down before the scenes. It takes five minutes for an episode.
2. NO is a contradiction. A question mark is only a remark.
3. If the story is right and the page is wrong, change the page, and check everything again.

It reads letters and numbers. Whether somebody acts out of character, only a reader can say.
