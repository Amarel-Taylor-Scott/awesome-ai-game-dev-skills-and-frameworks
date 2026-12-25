# Clay with thumb prints, a texture that repeats without a seam

![Clay with thumb prints, a texture that repeats without a seam](../pictures/texture-clay.jpg)

Clay with thumb prints as a square picture that repeats in every direction with no visible seam. It is worked out by a short program, so there is no picture file to load. Any size, any seed, any three colors, and a matching normal map. Made for clay animation looks, with rings like thumb prints.

    import {tile,png} from './textures/textures.mjs'; const t=tile('clay',{size:256,seed:1})

Take it with everything it needs:

    node parts/parts.mjs take texture-clay my-folder

| | |
|---|---|
| Kind | texture |
| Where it lies | [parts/textures/textures.mjs](../textures/textures.mjs) |
| Also needs | nothing |
| License | MIT |

- works with: [Normal maps from any picture](texture-normal-map.md)

[All parts](../README.md)
