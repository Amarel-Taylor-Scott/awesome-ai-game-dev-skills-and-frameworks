# Animals that stroll, freeze, flee and look back

How animals move when nobody steers them. A walk wanders and pauses, the head turns before the body, fright is freeze, then run, then look back. A hop is push, arc and landing. No two animals share a rhythm.

    import {gait} from './modules/moods.mjs'; gait(animal,{x,z,speed,why:'flee'},dt,{Move:{walk:1.2,run:6,turn:3,hop:0}},random)

Take it with everything it needs:

    node parts/parts.mjs take animal-moods my-folder

| | |
|---|---|
| Kind | module |
| Where it lies | [parts/modules/moods.mjs](../modules/moods.mjs) |
| Also needs | nothing |
| License | MIT |

- works with: [A walk for anything on four legs](rig-four-legs.md)

[All parts](../README.md)
