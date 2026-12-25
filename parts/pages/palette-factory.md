# Color factory

Makes sets of six colors for a whole world: paper, ink, light, two accents and ground. Text can be read on each, and the main colors stay apart for the three kinds of color blindness, worked out by a published model of the eye.

    node factories/factory.mjs make palettes --n 12

Take it with everything it needs:

    node parts/parts.mjs take palette-factory my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [factories/palettes.mjs](../../factories/palettes.mjs) |
| Also needs | nothing |
| License | MIT |

- needs: [The engine behind the factories](factory-engine.md)

[All parts](../README.md)
