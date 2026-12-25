# Quest factory

Makes quests with two locks, a helper and a turn, and walks through every order in which a player could do them. A quest in which one could get stuck, or carries something nobody needs, is thrown away.

    node factories/factory.mjs make quests --n 12 --world world.json

Take it with everything it needs:

    node parts/parts.mjs take quest-factory my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [factories/quests.mjs](../../factories/quests.mjs) |
| Also needs | nothing |
| License | MIT |

- needs: [The engine behind the factories](factory-engine.md)

[All parts](../README.md)
