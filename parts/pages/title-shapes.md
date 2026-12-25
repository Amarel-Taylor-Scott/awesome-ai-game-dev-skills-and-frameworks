# Which kinds of titles really do better

Takes lists of films with titles, lengths and views, compares each film with the usual one of its own channel, finds what goes together with more views, and tests it on channels it has not looked at. Most rules people repeat do not pass, and it says so.

    node frameworks/formats/shapes.mjs films.json

Take it with everything it needs:

    node parts/parts.mjs take title-shapes my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [frameworks/formats/shapes.mjs](../../frameworks/formats/shapes.mjs) |
| Also needs | nothing |
| License | MIT |

[All parts](../README.md)
