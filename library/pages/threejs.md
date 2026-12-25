# three.js: what we use, and what else there is

[Every add-on file with one line about it](../pages/threejs-files.md) is a page of its own.

## The files of ours that draw with it

All public, all plain modules without a build step:

| File | What it does |
|---|---|
| [looks.mjs](../../parts/looks/looks.mjs) | seventeen styles in one pass over the finished picture |
| [recipes.mjs](../../parts/looks/recipes.mjs) | turns a small text into a style. [325 are written](../../parts/looks/BOOK.md) |
| [textures.mjs](../../parts/textures/textures.mjs) | fourteen surfaces without a seam, with bumps, without a file |
| [show.mjs](../../parts/show/show.mjs) | a whole small scene: ground, trees, animal, light |
| [four rigs](rigging.md) | walk, tail, face, wheels |
| [fox.mjs](https://github.com/Amarel-Taylor-Scott/teleion-fox-games/blob/main/src/fox.mjs) | our fox: rings of skin around bones, one body for many animals |
| [view.mjs](https://github.com/Amarel-Taylor-Scott/teleion-fox-games/blob/main/src/view.mjs) | draws a world out of data. It knows no animal by name |
| [effects.mjs](https://github.com/Amarel-Taylor-Scott/teleion-fox-games/blob/main/src/effects.mjs) | warnings on the ground, bees, steam, lightning, hearts |
| [rays.mjs](https://github.com/Amarel-Taylor-Scott/teleion-fox-games/blob/main/src/rays.mjs) | beams between lamps and mirrors, with dust in them |
| [signs.mjs](https://github.com/Amarel-Taylor-Scott/teleion-fox-games/blob/main/src/signs.mjs) | a sign over every way in, so one sees what is behind it |

## The add-ons we really import

| Add-on | For |
|---|---|
| `utils/BufferGeometryUtils.js` | joins what stands still into one piece. The biggest gain in speed we had |
| `postprocessing/Pass.js` | one rectangle over the whole picture: every style is built on it |
| `postprocessing/EffectComposer.js`, `UnrealBloomPass.js` | glow |
| `loaders/GLTFLoader.js` | animals and things from files |
| `loaders/FontLoader.js` | letters with depth |
| `tsl/display/BloomNode.js`, `SSGINode.js` | glow and bounced light on the newer WebGPU |

## Lessons

- A picture is a function of the time and nothing else. Then any moment can be drawn alone, and a film is the same every time.
- Things that stand still belong together in one mesh. Things that move and are alike belong into one `InstancedMesh`.
- If you draw into a picture of your own with smoothing and sRGB, set its `internalFormat` to `'RGBA8'`. Without it the copy was refused silently, and all we got was black.
- A mesh with painted corners loses its colors when it is joined with others that have none.
- Chrome without a window draws with the processor unless you say otherwise. Print the name of the card before you measure.
- Pictures side by side find more faults than numbers do.

## Projects

### The core and its forms

| Project | What for | License | Stars | Changed | Used by us |
|---|---|---|---|---|---|
| [mrdoob/three.js](https://github.com/mrdoob/three.js) | the 3D library under all our games and films | MIT | 122,572 | 2026-12-24 | yes |
| [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | three.js written as React parts | MIT | 34,644 | 2026-12-08 |  |
| [pmndrs/drei](https://github.com/pmndrs/drei) | ready helpers for React scenes: cameras, controls, text, loaders | MIT | 10,336 | 2026-12-08 |  |
| [pmndrs/drei-vanilla](https://github.com/pmndrs/drei-vanilla) | the same kind of helpers without React | MIT | 626 | 2026-02-20 |  |
| [Tresjs/tres](https://github.com/Tresjs/tres) | three.js written as Vue parts | MIT | 3,805 | 2026-12-22 |  |
| [pmndrs/three-stdlib](https://github.com/pmndrs/three-stdlib) | the example files of three.js as a package of their own | MIT | 864 | 2026-06-26 |  |
| [three-types/three-ts-types](https://github.com/three-types/three-ts-types) | types for TypeScript | none given | 306 | 2026-12-24 |  |
| [agargaro/three.ez](https://github.com/agargaro/three.ez) | events, drag and drop, less typing | MIT | 374 | 2025-10-02 |  |
| [aframevr/aframe](https://github.com/aframevr/aframe) | three.js scenes written as HTML tags | MIT | 17,753 | 2026-07-13 | yes |
| [markaren/threepp](https://github.com/markaren/threepp) | the same way of thinking in C++ | MIT | 1,304 | 2026-12-24 |  |

### Speed

| Project | What for | License | Stars | Changed | Used by us |
|---|---|---|---|---|---|
| [gkjohnson/three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh) | finds what a ray or a body touches, very fast | MIT | 3,674 | 2026-12-16 |  |
| [utsuboco/r3f-perf](https://github.com/utsuboco/r3f-perf) | shows what a scene costs while it runs | MIT | 785 | 2024-12-20 |  |
| [zeux/meshoptimizer](https://github.com/zeux/meshoptimizer) | makes meshes smaller and quicker to draw | MIT | 9,659 | 2026-12-23 |  |
| [google/draco](https://github.com/google/draco) | packs 3D shapes very small | Apache-2.0 | 7,599 | 2026-12-02 |  |
| [StrandedKitty/three-csm](https://github.com/StrandedKitty/three-csm) | sharp sun shadows over large land | MIT | 346 | 2023-12-11 |  |

### Light and picture

| Project | What for | License | Stars | Changed | Used by us |
|---|---|---|---|---|---|
| [pmndrs/postprocessing](https://github.com/pmndrs/postprocessing) | glow, depth of field, color, in one pass | Zlib | 3,162 | 2026-12-23 |  |
| [gkjohnson/three-gpu-pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer) | true light for stills and films | MIT | 2,218 | 2026-12-25 | yes |
| [erichlof/THREE.js-PathTracing-Renderer](https://github.com/erichlof/THREE.js-PathTracing-Renderer) | true light, live, for small scenes | CC0-1.0 | 2,278 | 2026-11-18 |  |
| [0beqz/realism-effects](https://github.com/0beqz/realism-effects) | bounced light and motion blur | MIT | 1,769 | 2024-02-04 |  |
| [OmarShehata/webgl-outlines](https://github.com/OmarShehata/webgl-outlines) | clean outlines around 3D things | MIT | 418 | 2022-12-09 |  |
| [KodyJKing/hello-threejs](https://github.com/KodyJKing/hello-threejs) | 3D that looks like pixel art, with clean edges | none given | 454 | 2024-10-06 |  |
| [niccolofanton/dithering-shader](https://github.com/niccolofanton/dithering-shader) | ordered dots as a last pass | MIT | 302 | 2026-09-20 |  |

### Shaders

| Project | What for | License | Stars | Changed | Used by us |
|---|---|---|---|---|---|
| [FarazzShaikh/THREE-CustomShaderMaterial](https://github.com/FarazzShaikh/THREE-CustomShaderMaterial) | add your own shader to a standard material | MIT | 1,385 | 2025-10-12 |  |
| [boytchev/tsl-textures](https://github.com/boytchev/tsl-textures) | surfaces worked out by code in the newer shader language of three.js | MIT | 300 | 2026-12-11 |  |
| [gokayfem/glsl-studies](https://github.com/gokayfem/glsl-studies) | a thousand small shader studies to learn from | MIT | 2,337 | 2026-12-14 |  |
| [lettier/3d-game-shaders-for-beginners](https://github.com/lettier/3d-game-shaders-for-beginners) | the classic effects explained step by step | none given | 20,265 | 2023-06-25 |  |
| [patriciogonzalezvivo/thebookofshaders](https://github.com/patriciogonzalezvivo/thebookofshaders) | the book most people learn shaders from | own terms, read them | 7,117 | 2026-02-28 |  |
| [paper-design/shaders](https://github.com/paper-design/shaders) | moving backgrounds without any other library | Apache-2.0 | 4,281 | 2026-12-18 |  |
| [patriciogonzalezvivo/glslViewer](https://github.com/patriciogonzalezvivo/glslViewer) | runs a shader from the command line | BSD-3-Clause | 5,376 | 2026-12-24 |  |

### Particles

| Project | What for | License | Stars | Changed | Used by us |
|---|---|---|---|---|---|
| [Alchemist0823/three.quarks](https://github.com/Alchemist0823/three.quarks) | particle effects with an editor | MIT | 1,533 | 2026-11-18 |  |
| [creativelifeform/three-nebula](https://github.com/creativelifeform/three-nebula) | particle system, set up as data | MIT | 1,264 | 2026-10-22 |  |
| [dgreenheck/threejs-particle-fluids](https://github.com/dgreenheck/threejs-particle-fluids) | fluid made of particles | MIT | 375 | 2026-09-28 |  |

### Cameras and control

| Project | What for | License | Stars | Changed | Used by us |
|---|---|---|---|---|---|
| [yomotsu/camera-controls](https://github.com/yomotsu/camera-controls) | a camera that moves softly between views | MIT | 2,484 | 2026-10-21 |  |
| [hh-hang/three-player-controller](https://github.com/hh-hang/three-player-controller) | walking and jumping in first and third person | MIT | 337 | 2026-10-30 |  |
| [sirioberati/ai-filmmaking-camera-control-seedance-2-5](https://github.com/sirioberati/ai-filmmaking-camera-control-seedance-2-5) | block a camera move in three.js before a film | MIT | 850 | 2026-11-07 |  |

### Text and menus

| Project | What for | License | Stars | Changed | Used by us |
|---|---|---|---|---|---|
| [pmndrs/uikit](https://github.com/pmndrs/uikit) | menus inside a 3D scene | own terms, read them | 3,285 | 2026-12-11 |  |
| [felixmariotto/three-mesh-ui](https://github.com/felixmariotto/three-mesh-ui) | menus for headsets | MIT | 1,482 | 2023-12-03 |  |
| [vasturiano/three-spritetext](https://github.com/vasturiano/three-spritetext) | names that float above things | MIT | 376 | 2025-06-30 |  |

### Places from photos and maps

| Project | What for | License | Stars | Changed | Used by us |
|---|---|---|---|---|---|
| [sparkjsdev/spark](https://github.com/sparkjsdev/spark) | shows photographed places made of soft points | MIT | 4,187 | 2026-12-24 |  |
| [mkkellogg/GaussianSplats3D](https://github.com/mkkellogg/GaussianSplats3D) | the same, older and simple | MIT | 3,006 | 2025-10-19 |  |
| [NASA-AMMOS/3DTilesRendererJS](https://github.com/NASA-AMMOS/3DTilesRendererJS) | shows whole cities and planets in pieces | Apache-2.0 | 2,592 | 2026-12-15 |  |
| [takram-design-engineering/three-geospatial](https://github.com/takram-design-engineering/three-geospatial) | real sky and clouds over a real Earth | MIT | 1,826 | 2026-05-27 | yes |

### Worlds, plants, weather

| Project | What for | License | Stars | Changed | Used by us |
|---|---|---|---|---|---|
| [dgreenheck/ez-tree](https://github.com/dgreenheck/ez-tree) | grows trees from settings | MIT | 1,876 | 2026-07-16 |  |
| [IceCreamYou/THREE.Terrain](https://github.com/IceCreamYou/THREE.Terrain) | makes hills, with many ways to shape them | MIT | 942 | 2026-12-24 |  |
| [ZyFou/ProceduralTerrains](https://github.com/ZyFou/ProceduralTerrains) | land as a tile, an endless world or a planet | MIT | 792 | 2026-12-21 |  |
| [dgreenheck/threejs-procedural-planets](https://github.com/dgreenheck/threejs-procedural-planets) | planets from numbers | MIT | 309 | 2025-02-03 |  |
| [majidmanzarpour/threejs-procedural-dungeon](https://github.com/majidmanzarpour/threejs-procedural-dungeon) | the same dungeon for the same seed | MIT | 561 | 2026-07-05 |  |
| [brunosimon/infinite-world](https://github.com/brunosimon/infinite-world) | an endless land with grass, day and night | none given | 647 | 2023-02-05 |  |
| [IanCadle/Ultra-Water](https://github.com/IanCadle/Ultra-Water) | an ocean with breakers and foam | MIT | 753 | 2026-11-02 |  |
| [owenyuwono/poseidon](https://github.com/owenyuwono/poseidon) | an ocean on the newer WebGPU | MIT | 331 | 2026-08-20 |  |
| [jeantimex/threejs-water](https://github.com/jeantimex/threejs-water) | a small pool with true reflections | own terms, read them | 279 | 2026-09-07 |  |
| [Token-Gremlin/natural-disasters](https://github.com/Token-Gremlin/natural-disasters) | storms and waves, all by code | MIT | 322 | 2026-09-01 |  |
| [StarKnightt/jungle-trail](https://github.com/StarKnightt/jungle-trail) | a jungle without a single picture file | MIT | 332 | 2026-12-06 |  |
| [StarKnightt/golden-line](https://github.com/StarKnightt/golden-line) | an endless train ride into the evening | MIT | 449 | 2026-12-22 |  |
| [sloemo01/diorama](https://github.com/sloemo01/diorama) | a code kit for detailed little worlds | MIT | 849 | 2026-11-16 |  |
| [Kenton-GMI/sakura-crossing](https://github.com/Kenton-GMI/sakura-crossing) | a whole neighborhood on a tiny planet | MIT | 580 | 2026-07-29 |  |
| [SahilK-027/Elemental-Serenity](https://github.com/SahilK-027/Elemental-Serenity) | one small scene that changes with the seasons | MIT | 285 | 2026-06-17 |  |
| [LanLou123/Webgl-Erosion](https://github.com/LanLou123/Webgl-Erosion) | rain that carves the land while you watch | MIT | 318 | 2024-04-20 |  |
| [Auburn/FastNoiseLite](https://github.com/Auburn/FastNoiseLite) | the noise behind hills and clouds, in many languages | MIT | 3,680 | 2026-10-17 |  |
| [nylki/lindenmayer](https://github.com/nylki/lindenmayer) | plants from short rules | MIT | 211 | 2025-06-17 |  |
| [mxgmn/WaveFunctionCollapse](https://github.com/mxgmn/WaveFunctionCollapse) | endless villages from one small example | own terms, read them | 25,660 | 2026-10-15 |  |
| [princeton-vl/infinigen](https://github.com/princeton-vl/infinigen) | whole landscapes by rules, for stills | BSD-3-Clause | 7,671 | 2026-12-09 |  |
| [HungryProton/scatter](https://github.com/HungryProton/scatter) | rules for spreading trees so that it looks natural | MIT | 3,067 | 2026-09-27 |  |
| [Zylann/godot_voxel](https://github.com/Zylann/godot_voxel) | ground that can be dug | MIT | 4,513 | 2026-12-11 |  |
| [nvkelso/natural-earth-vector](https://github.com/nvkelso/natural-earth-vector) | the true map of the world, public domain | own terms, read them | 2,326 | 2024-04-22 | yes |

---
*Written by `node library/library.mjs pages` from [text](../text) and [data](../data). Change those, not this page.*
