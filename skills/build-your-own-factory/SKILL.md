---
name: build-your-own-factory
description: Turn a list of parts into a generator with rules and checks, out of one text file and without code. Use when you need fifty names, scenes, tasks, menus or small stories that fit together and are not copies.
---

# Build your own factory

1. Begin with the example and change it:

       node factories/factory.mjs new my.json
       node factories/factory.mjs doctor my.json
       node factories/factory.mjs make my.json --n 12

2. A **slot** is a question ("who?"), an **option** is an answer. Four slots with five options are better than one with fifty.
3. Write each `say` so that it fits into every sentence that has its slot in brackets. Read three results aloud.
4. Rules live with the option that has them. `needs` names what must have been chosen above it, `not` names what spoils it. A list inside `needs` means "one of these".
5. The order of the slots matters: an option can only need what stands above it. The doctor says which options can never be chosen. We made that mistake ourselves, and a test found it.
6. Put into `rules` what a reader would stumble over: too many words, a word you never want to see.
7. Make 30, throw away none, and read them all. Repair the part, not the result.

When it has to draw, count or prove something, copy `factories/quests.mjs`. It is the same thing with three small functions: make, check, render.
