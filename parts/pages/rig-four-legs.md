# A walk for anything on four legs

![A walk for anything on four legs](../pictures/rig-four-legs.jpg)

Gives the joints of four legs for any speed, from a slow walk to a gallop. A foot on the ground stays where it is, measured to a thousandth of a body length, so nothing slides. Only numbers come out, so it fits any engine. Bodies for fox, wolf, dog, bear, deer, horse, cat, badger and elephant.

    import {walker,BODIES} from './rigs/four-legs.mjs'; const p=walker(BODIES.deer).pose({distance,pace,time})

Take it with everything it needs:

    node parts/parts.mjs take rig-four-legs my-folder

| | |
|---|---|
| Kind | rig |
| Where it lies | [parts/rigs/four-legs.mjs](../rigs/four-legs.mjs) |
| Also needs | nothing |
| License | MIT |

- works with: [A tail that hangs and swings](rig-tail.md)
- works with: [Blinking, ears and glances](rig-face.md)
- works with: [Animals that stroll, freeze, flee and look back](animal-moods.md)

[All parts](../README.md)
