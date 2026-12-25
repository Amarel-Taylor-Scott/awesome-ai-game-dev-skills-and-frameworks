# Is it quick?

A small black box that measures how long a command takes and compares it with a limit. It answers yes, no or cannot tell, with one number and an exit code, so a person, a script or a language model can use it. It has to find its own planted faults before it is trusted.

    node kit/kit.mjs quick THING

Take it with everything it needs:

    node parts/parts.mjs take kit-quick my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [kit/tools/quick.mjs](../../kit/tools/quick.mjs) |
| Also needs | nothing |
| License | MIT |

- part of: [A box of yes or no tools](kit.md)

[All parts](../README.md)
