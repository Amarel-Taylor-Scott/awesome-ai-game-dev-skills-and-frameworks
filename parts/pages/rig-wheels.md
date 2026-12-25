# Wheels, springs and leaning

A motorcycle, a car or a sled on any ground. Wheels roll as far as the road goes, the front one steers, the frame sinks into its springs, tips with the slope, and a motorcycle leans into the bend by the right angle for its speed.

    import {wheels} from './rigs/wheels.mjs'; const v=wheels({track:0}); v.step(dt,{speed,turn,ground})

Take it with everything it needs:

    node parts/parts.mjs take rig-wheels my-folder

| | |
|---|---|
| Kind | rig |
| Where it lies | [parts/rigs/wheels.mjs](../rigs/wheels.mjs) |
| Also needs | nothing |
| License | MIT |

[All parts](../README.md)
