# Does the film flash?

A small black box that says whether a film flashes more often than three times a second. It answers yes, no or cannot tell, with one number and an exit code, so a person, a script or a language model can use it. It has to find its own planted faults before it is trusted.

    node kit/kit.mjs flash THING

Take it with everything it needs:

    node parts/parts.mjs take kit-flash my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [kit/tools/flash.mjs](../../kit/tools/flash.mjs) |
| Also needs | ffmpeg |
| License | MIT |

- part of: [A box of yes or no tools](kit.md)

[All parts](../README.md)
