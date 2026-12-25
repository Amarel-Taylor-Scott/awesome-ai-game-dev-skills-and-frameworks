# Factory for openings and endings

Plans the first two seconds and the last three of a short film, as a time line and as a page that plays it. The first picture is never dark or empty.

    node factories/factory.mjs make openings --n 12

Take it with everything it needs:

    node parts/parts.mjs take opening-factory my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [factories/openings.mjs](../../factories/openings.mjs) |
| Also needs | nothing |
| License | MIT |

- needs: [The engine behind the factories](factory-engine.md)

[All parts](../README.md)
