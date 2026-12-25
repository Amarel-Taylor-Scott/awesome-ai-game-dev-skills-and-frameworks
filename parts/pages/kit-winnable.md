# Can the level be won?

A small black box that lets a test player try a level and says whether it can be finished. It answers yes, no or cannot tell, with one number and an exit code, so a person, a script or a language model can use it. It has to find its own planted faults before it is trusted.

    node kit/kit.mjs winnable THING

Take it with everything it needs:

    node parts/parts.mjs take kit-winnable my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [kit/tools/winnable.mjs](../../kit/tools/winnable.mjs) |
| Also needs | nothing |
| License | MIT |

- part of: [A box of yes or no tools](kit.md)

[All parts](../README.md)
