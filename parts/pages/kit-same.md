# Does it give the same answer twice?

A small black box that runs a command several times and compares what comes out. It answers yes, no or cannot tell, with one number and an exit code, so a person, a script or a language model can use it. It has to find its own planted faults before it is trusted.

    node kit/kit.mjs same THING

Take it with everything it needs:

    node parts/parts.mjs take kit-same my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [kit/tools/same.mjs](../../kit/tools/same.mjs) |
| Also needs | nothing |
| License | MIT |

- part of: [A box of yes or no tools](kit.md)

[All parts](../README.md)
