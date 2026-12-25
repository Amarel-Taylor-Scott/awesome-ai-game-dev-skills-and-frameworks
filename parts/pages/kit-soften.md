# Make a flashing film calm

A small black box that repairs a film that flashes too often and leaves the rest alone. It answers yes, no or cannot tell, with one number and an exit code, so a person, a script or a language model can use it. It has to find its own planted faults before it is trusted.

    node kit/kit.mjs soften THING

Take it with everything it needs:

    node parts/parts.mjs take kit-soften my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [kit/tools/soften.mjs](../../kit/tools/soften.mjs) |
| Also needs | ffmpeg |
| License | MIT |

- part of: [A box of yes or no tools](kit.md)

[All parts](../README.md)
