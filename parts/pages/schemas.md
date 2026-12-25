# Written shapes for 21 kinds of game files

Says whether a data file has the shape its tool expects, in whole sentences: which field is missing, which word is a typing mistake, which entry is wrong. Worlds, conversations, prices, controls, shot lists, reviews, skills and more, as JSON Schema 2020-12, each with an example.

    node frameworks/schema-check/check.mjs FILE

Take it with everything it needs:

    node parts/parts.mjs take schemas my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [frameworks/schema-check/check.mjs](../../frameworks/schema-check/check.mjs) |
| Also needs | nothing |
| License | MIT |

[All parts](../README.md)
