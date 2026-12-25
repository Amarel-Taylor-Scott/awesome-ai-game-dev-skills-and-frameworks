---
name: look-it-up-first
description: Search what is already known here (styles, ideas, situations, games, projects, profiles, three.js files, free assets) before you invent or build. Use before starting anything new.
---

# Look it up first

    node library/library.mjs find "fur"
    node library/library.mjs find water --only projects,files --n 20

1. Search here. If it is one of our parts, take it: `node parts/parts.mjs take ID FOLDER`.
2. Nothing here? Search outside: `node frameworks/scout/scout.mjs find "..." --free`
3. Before you use something by others, open its page and read the license. "None given" means you may look, not copy.
4. Something good that was missing? One line in `library/data`, then `node library/library.mjs pages`. Write what it is good for in your own words, and `yes` only if you really used it.

What went wrong for us: we searched the web for twelve tools and had all twelve on our lists already. What was missing was trying them.
