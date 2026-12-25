# Is it too heavy?

A small black box that measures files, pictures and page folders against a limit. It answers yes, no or cannot tell, with one number and an exit code, so a person, a script or a language model can use it. It has to find its own planted faults before it is trusted.

    node kit/kit.mjs weighs THING

Take it with everything it needs:

    node parts/parts.mjs take kit-weighs my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [kit/tools/weighs.mjs](../../kit/tools/weighs.mjs) |
| Also needs | nothing |
| License | MIT |

- part of: [A box of yes or no tools](kit.md)

[All parts](../README.md)
