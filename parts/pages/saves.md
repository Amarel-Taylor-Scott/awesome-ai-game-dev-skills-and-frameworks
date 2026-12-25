# Saved games that survive

Stores what a player has done in two places in turn, notices damage, brings old versions up to date step by step and never overwrites a newer one. It also makes a code that can be copied to another device. A dozen ways to break it are tried in its own test.

    import {Saves} from './frameworks/saves/saves.mjs'

Take it with everything it needs:

    node parts/parts.mjs take saves my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [frameworks/saves/saves.mjs](../../frameworks/saves/saves.mjs) |
| Also needs | nothing |
| License | MIT |

- works with: [Written shapes for 21 kinds of game files](schemas.md)

[All parts](../README.md)
