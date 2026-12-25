# Is anything private in it?

A small black box that finds keys, mail addresses and home folders before something is published. It answers yes, no or cannot tell, with one number and an exit code, so a person, a script or a language model can use it. It has to find its own planted faults before it is trusted.

    node kit/kit.mjs private THING

Take it with everything it needs:

    node parts/parts.mjs take kit-private my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [kit/tools/private.mjs](../../kit/tools/private.mjs) |
| Also needs | nothing |
| License | MIT |

- part of: [A box of yes or no tools](kit.md)

[All parts](../README.md)
