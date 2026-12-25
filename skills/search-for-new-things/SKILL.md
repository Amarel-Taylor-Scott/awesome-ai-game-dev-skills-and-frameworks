---
name: search-for-new-things
description: Find new tools, libraries, sounds, pictures and papers in many open places at once, with their licenses, and only try what fits. Use when somebody asks "is there something for this", before building a tool, or to watch a subject.
---

# Search for new things

1. Say what the thing should do, in three or four plain words. Not the name you expect.
2. Ask everywhere at once:

       node frameworks/scout/scout.mjs find "stop motion rig" --free --days 365

3. Read who did **not** answer. "Nothing found" is only true for the places that spoke.
4. Trust the license, not the star count. `unclear` means no until you have read the page. A package can hold sounds or pictures under another license than its code.
5. Look inside before you run anything. Unpack it into an empty folder, read what it starts, and never let it run beside your keys.
6. Try the best two on one small real task, each for the same short time. Write one sentence on why you keep it or let it go. That sentence saves the next person an hour.

To watch a subject, write one topic a line and ask every week. Only new things are shown:

    node frameworks/scout/scout.mjs watch topics.txt --free

A new place to search is one line in `PLACES`: where to ask, and how to read the answer.

The number in front of a find is for sorting. It does not say that the thing is good.
