---
name: describe-your-data
description: Give every data file of a game a written shape, so that people, programs and models can write it without breaking it. Use when a file is read by a tool, written by a model, or changed by more than one person.
---

# Describe your data

A level, a world or a list of prices in a file is a promise between the one who writes and the one who reads. Write the promise down.

    node frameworks/schema-check/check.mjs guess my.json
    node frameworks/schema-check/check.mjs my.json talk
    node frameworks/schema-check/check.mjs example talk

1. Look at [schemas/](../../schemas/README.md) first. 21 kinds of files are described there, each with an example.
2. For a new kind, begin with a real file that works, not with an idea. Write down only what the reading program needs.
3. Every field gets one sentence. A model that has to write the file reads exactly these sentences.
4. Say what is **not** allowed. With `"additionalProperties": false`, a typing mistake like `tuch` is found instead of ignored.
5. Then hold all the files you already have against it. If a good file fails, the schema is wrong, not the file.
6. A schema knows shapes, not sense. That a door leads nowhere has to be found by a second check, like the one in `frameworks/talk`.

What happened to us:
- Our first schema demanded a question for viewers in every series. Two of our sixty series ask nothing, on purpose. Holding it against real files showed that at once.
- We compared our checker with a well known one on 1,575 files, most of them broken on purpose. They agreed on all. Do that with any checker you write yourself.
