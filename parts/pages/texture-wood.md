# Wood grain, a texture that repeats without a seam

![Wood grain, a texture that repeats without a seam](../pictures/texture-wood.jpg)

Wood grain as a square picture that repeats in every direction with no visible seam. It is worked out by a short program, so there is no picture file to load. Any size, any seed, any three colors, and a matching normal map. Made for tables, toys and doors.

    import {tile,png} from './textures/textures.mjs'; const t=tile('wood',{size:256,seed:1})

Take it with everything it needs:

    node parts/parts.mjs take texture-wood my-folder

| | |
|---|---|
| Kind | texture |
| Where it lies | [parts/textures/textures.mjs](../textures/textures.mjs) |
| Also needs | nothing |
| License | MIT |

- works with: [Normal maps from any picture](texture-normal-map.md)

[All parts](../README.md)
