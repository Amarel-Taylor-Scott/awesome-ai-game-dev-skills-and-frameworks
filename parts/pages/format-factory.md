# Format factory

Puts together new kinds of films: what an episode is about, why one stays, from where one looks, who speaks, what viewers answer and what binds the episodes. It leaves out what cannot work, such as reading aloud against a clock, and every card ends with a test.

    node factories/factory.mjs make formats --n 12

Take it with everything it needs:

    node parts/parts.mjs take format-factory my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [factories/formats.mjs](../../factories/formats.mjs) |
| Also needs | nothing |
| License | MIT |

- needs: [The engine behind the factories](factory-engine.md)
- works with: [Factory for openings and endings](opening-factory.md)

[All parts](../README.md)
