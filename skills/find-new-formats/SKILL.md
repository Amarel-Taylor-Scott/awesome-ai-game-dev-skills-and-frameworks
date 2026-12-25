---
name: find-new-formats
description: Find and test new kinds of films, posts or episodes that can come back every week, with data instead of advice. Use for "what should our channel make", when all films look alike, or before starting a series.
---

# Find new formats

A format is not a topic. It is the reason to stay, and it works with many topics.

1. **Look at what is.** Take the lists of films of 20 or more channels: title, length, views. Then:

       node frameworks/formats/shapes.mjs films.json

   Each film is measured against the usual one of its own channel. What helps has to hold on channels the program has not looked at.
2. **Expect little.** We tried 27 shapes on 7,401 films of 34 channels that tell true stories. Two helped on unseen channels: "what happened" or "what if", and "the most of something". One hurt: films of 1 to 4 minutes. Questions, capitals, numbers and mysteries did not hold.
3. **Put new ones together:**

       node factories/factory.mjs make formats --n 12

4. **Say the one reason to stay** in one sentence. If you need two, you have two formats.
5. **Make three episodes** before you judge, with the same length and the same time of day. One episode tells you about its topic, not about its format.
6. **Compare with your own usual film**, by how many are still there at the end. Keep it if two of three do better. Tell the factory what won with `learn`.

With 27 shapes, one can pass by luck. Treat a winner as a good guess that your own three episodes have to confirm.
