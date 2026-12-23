---
name: black-box-tools
description: Turn checks and measurements into small commands that answer yes, no or cannot tell plus one number, and keep a graph of what each one measures and how far to trust it. Use when a project has many loose test scripts, or when a program or small model has to judge films, levels, pictures, sounds or folders.
---

# A tool is a box with one light

    node kit/kit.mjs judge film.mp4
    node kit/kit.mjs winnable level.json      # ends with 0 yes, 1 no, 2 cannot tell
    node kit/kit.mjs same -- node game.mjs    # does it answer the same three times?

1. One question for each tool. Two questions are two tools.
2. Three answers: yes, no, cannot tell. "Cannot tell" is never counted as yes. A missing program is "cannot tell".
3. One number with its unit, and one short sentence that says where to look.
4. **Every tool brings its own samples:** good ones, and ones with a planted fault. `kit prove` runs them. A tool that never saw a fault has no strength.
5. Strength is careful: six of six right gives 79 of 100, not 100. More samples raise it.
6. The graph links things, tools and qualities. `kit way film calm` finds the strongest way, `kit gaps` says what nobody measures.
7. A repair is a tool too. It is proved by the tool that judges it.

To add one, copy a file in `kit/tools/`. It is found by itself.

What went wrong for us: four of our first fourteen tools failed their own samples. Three of the samples were wrong, one of them only on another computer, and one repair was too gentle. Without samples nobody would have known.

Planted faults show that a tool sees that kind of fault. They do not show that it sees all others. Fun, beauty and sound need people.
