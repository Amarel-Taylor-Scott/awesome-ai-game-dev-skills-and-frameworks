# Is the film loud enough?

A small black box that measures loudness and peaks of a film or a sound. It answers yes, no or cannot tell, with one number and an exit code, so a person, a script or a language model can use it. It has to find its own planted faults before it is trusted.

    node kit/kit.mjs loud THING

Take it with everything it needs:

    node parts/parts.mjs take kit-loud my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [kit/tools/loud.mjs](../../kit/tools/loud.mjs) |
| Also needs | ffmpeg |
| License | MIT |

- part of: [A box of yes or no tools](kit.md)

[All parts](../README.md)
