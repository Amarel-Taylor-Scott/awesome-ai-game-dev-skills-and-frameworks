# Normal maps from any picture

![Normal maps from any picture](../pictures/texture-normal-map.jpg)

Turns a texture into the matching normal map, so that light rolls over bumps that are not really there. It reads how light each point is and keeps the seams closed.

    import {bumps} from './textures/textures.mjs'; const n=bumps(t,{strong:2})

Take it with everything it needs:

    node parts/parts.mjs take texture-normal-map my-folder

| | |
|---|---|
| Kind | texture |
| Where it lies | [parts/textures/textures.mjs](../textures/textures.mjs) |
| Also needs | nothing |
| License | MIT |

[All parts](../README.md)
