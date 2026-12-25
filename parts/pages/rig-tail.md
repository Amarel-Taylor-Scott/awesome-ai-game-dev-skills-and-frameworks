# A tail that hangs and swings

![A tail that hangs and swings](../pictures/rig-tail.jpg)

A chain that hangs on one point and follows it: a tail, a scarf, a rope or long ears. It bends, swings, feels wind and lies on the ground. It gives the same result at 30, 60 and 144 pictures a second.

    import {chain} from './rigs/tail.mjs'; const t=chain({links:7}); t.step(dt,{at,back,ground:0})

Take it with everything it needs:

    node parts/parts.mjs take rig-tail my-folder

| | |
|---|---|
| Kind | rig |
| Where it lies | [parts/rigs/tail.mjs](../rigs/tail.mjs) |
| Also needs | nothing |
| License | MIT |

[All parts](../README.md)
