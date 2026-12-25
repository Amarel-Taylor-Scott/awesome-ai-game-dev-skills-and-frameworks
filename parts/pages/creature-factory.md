# Animal factory

Draws animals nobody has seen before, each with a name and a habit. The legs stand where the walking rig puts them, and the numbers for the walk come with the picture, so the same animal can run in a game.

    node factories/factory.mjs make creatures --n 12

Take it with everything it needs:

    node parts/parts.mjs take creature-factory my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [factories/creatures.mjs](../../factories/creatures.mjs) |
| Also needs | nothing |
| License | MIT |

- needs: [The engine behind the factories](factory-engine.md)
- needs: [A walk for anything on four legs](rig-four-legs.md)
- needs: [Color factory](palette-factory.md)

[All parts](../README.md)
