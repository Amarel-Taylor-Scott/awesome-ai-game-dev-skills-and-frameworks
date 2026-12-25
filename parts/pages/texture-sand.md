# Sand with ripples, a texture that repeats without a seam

![Sand with ripples, a texture that repeats without a seam](../pictures/texture-sand.jpg)

Sand with ripples as a square picture that repeats in every direction with no visible seam. It is worked out by a short program, so there is no picture file to load. Any size, any seed, any three colors, and a matching normal map. Made for deserts and beaches.

    import {tile,png} from './textures/textures.mjs'; const t=tile('sand',{size:256,seed:1})

Take it with everything it needs:

    node parts/parts.mjs take texture-sand my-folder

| | |
|---|---|
| Kind | texture |
| Where it lies | [parts/textures/textures.mjs](../textures/textures.mjs) |
| Also needs | nothing |
| License | MIT |

- works with: [Normal maps from any picture](texture-normal-map.md)

[All parts](../README.md)
