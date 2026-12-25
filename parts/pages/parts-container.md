# All parts in one container

Every part of this collection in one small container: a page to try them, a search, a picture address for every texture, and each part as a folder of its own to take away. It needs no network once it is built.

    docker build -t game-parts -f parts/Dockerfile . && docker run --rm -p 8080:8080 game-parts

Take it with everything it needs:

    node parts/parts.mjs take parts-container my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [parts/parts.mjs](../parts.mjs) |
| Also needs | nothing |
| License | MIT |

- works with: [A box of yes or no tools](kit.md)
- works with: [Looks: one 3D scene in seventeen art styles](looks.md)

[All parts](../README.md)
