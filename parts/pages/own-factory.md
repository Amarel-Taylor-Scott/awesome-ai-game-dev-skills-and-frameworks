# A factory of your own, without code

Write one text file with slots, options and sentences, and it becomes a factory with rules, checks and no copies. A doctor reads the file first and names options that can never be chosen, slots nobody uses and words that lead nowhere.

    node factories/factory.mjs new my.json

Take it with everything it needs:

    node parts/parts.mjs take own-factory my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [factories/own.mjs](../../factories/own.mjs) |
| Also needs | nothing |
| License | MIT |

- needs: [The engine behind the factories](factory-engine.md)

[All parts](../README.md)
