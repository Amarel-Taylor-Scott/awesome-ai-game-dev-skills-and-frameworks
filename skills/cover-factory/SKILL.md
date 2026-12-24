---
name: cover-factory
description: Make thumbnails and covers for YouTube, reels, links and shops that can be read as small as a stamp. Use for every film, episode, post or product that needs a cover, and to try several before choosing.
---

# Covers one can read as a stamp

    node factories/factory.mjs make thumbnails --size youtube --words words.json --picture fox.png --tag "Episode 3" --out out/covers
    node factories/factory.mjs make thumbnails --size reel --n 9

`words.json`: `{"question":"...","number":"...","secret":"...","rule":"...","before":"..."}`. Five ways to begin, five words at most each.

What is refused, by the factory and not by taste:

- letters lower than 9 dots when the cover is as small as in a list
- more than five words, or a small word alone in a line
- words over the thing one should look at
- words under the clock of YouTube or the buttons of a reel
- words and ground that are too much alike (contrast under 4.5)

Then:

1. **One thing to look at.** A face that wants something is best.
2. Do not say what the picture says already.
3. Make nine, look at them small, side by side with covers of others. Keep two and let viewers decide.
4. The cover promises. The film has to keep it.

After a while tell the factory what worked: one line for each cover in `votes.jsonl`, `{"choice":{...},"good":true}`, then `factory.mjs learn thumbnails votes.jsonl`. Good pairs come more often, one choice in five stays free.
