# Storyline factory

Makes stories of seven beats for films of 45 seconds to 10 minutes. It throws away a story in which something is planted and never used, or somebody is saved by something nobody saw before.

    node factories/factory.mjs make storylines --n 12 --out out

Take it with everything it needs:

    node parts/parts.mjs take storyline-factory my-folder

| | |
|---|---|
| Kind | storyline |
| Where it lies | [factories/storylines.mjs](../../factories/storylines.mjs) |
| Also needs | nothing |
| License | MIT |

- needs: [The engine behind the factories](factory-engine.md)

[All parts](../README.md)
