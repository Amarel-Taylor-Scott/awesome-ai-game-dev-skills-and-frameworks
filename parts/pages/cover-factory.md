# Cover factory

Makes covers for films, posts and shop pages and refuses those whose words cannot be read when the cover is as small as a stamp.

    node factories/factory.mjs make thumbnails --n 12 --size reel

Take it with everything it needs:

    node parts/parts.mjs take cover-factory my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [factories/thumbnails.mjs](../../factories/thumbnails.mjs) |
| Also needs | nothing |
| License | MIT |

- needs: [The engine behind the factories](factory-engine.md)

[All parts](../README.md)
