# Keys, fingers and gamepad from one file

One file lists what a player can do. The keyboard, touch and a gamepad read it, players can change their keys, and the help page is made from it. A check finds two actions on one key, actions a finger cannot do, and keys that belong to the browser.

    import {Controls} from './frameworks/controls/controls.mjs'

Take it with everything it needs:

    node parts/parts.mjs take controls my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [frameworks/controls/controls.mjs](../../frameworks/controls/controls.mjs) |
| Also needs | nothing |
| License | MIT |

- works with: [Written shapes for 21 kinds of game files](schemas.md)

[All parts](../README.md)
