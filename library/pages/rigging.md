# Rigging: how things get bones, and how they move

A rig is a set of points that move, with a shape hung on them. There are four ways, and we use the first three.

| Way | Good for | What it costs |
|---|---|---|
| **Worked out from the ground** | four legs, wheels, tails, anything that must run on a phone | a few lines, no files |
| **Recorded people, worn by animals** | animals that walk upright, sit, dance and point | recordings, and care with short legs |
| **Finished animals with their own movements** | birds, insects, herds in the back | model files, and reading each license |
| **Bones put in by a machine** | a model you found or made that has none | a graphics card, and corrections by hand. We have not tried it |

## 1. Worked out from the ground

These four are ready to take. They are only numbers, so they fit any engine:

| Rig | What is special about it |
|---|---|
| [four-legs](../../parts/rigs/four-legs.mjs) | A foot on the ground moves back exactly as fast as the body goes forward, so it cannot slide. Walk becomes gallop without a jump |
| [tail](../../parts/rigs/tail.mjs) | A chain that hangs on one point. Also for scarves, ropes, long ears. The same on a slow and on a fast computer |
| [face](../../parts/rigs/face.mjs) | Blinks, turns an ear, looks around, breathes. This makes a still animal alive |
| [wheels](../../parts/rigs/wheels.mjs) | They roll as far as the road goes. A motorcycle leans into the bend and sinks into its springs |

```sh
node parts/parts.mjs take rig-four-legs my-game/walk
```

**The order of work for a walking animal**

1. Where is the ground, and how far did the body move since the last picture?
2. Which feet are down? At a walk mostly three, at a gallop sometimes none.
3. Feet that are down stay where they are. Feet in the air go to where they will land.
4. Hip and foot are known now. The knee follows from two lengths and one triangle.
5. The body sinks and tilts by what the feet do. The head stays calmer than the body.
6. Last, everything that lags behind: tail, ears, scarf.

**What makes an animal look like one**

- The head turns first, the body follows.
- Starting takes longer than stopping.
- Fright is three things: freeze, go, look back.
- A hop is push, arc and landing, not a sine wave.
- No two animals share a rhythm. A small number from the name of each one is enough.

**What went wrong for us**

- A quarter of the leg's length had to be stretched at full speed, because the step was longer than the leg. Now the step ends where the leg ends.
- The tail swung differently at 30 and at 60 pictures a second. It now has its own clock with 120 steps a second.
- Stills hide all of this: feet that slide, knees that flip, heads that jump. Look at the movement, or measure how far a planted foot travels. It should be nothing.

## 2. Recorded people, worn by animals

Our film animals stand upright. Their movement was recorded from people:

1. Take a recording from [Quaternius](https://quaternius.com) (CC0) or [CMU](http://mocap.cs.cmu.edu) (free, also in things you sell).
2. Reduce it to 23 points: hips, spine, chest, neck, head, and for each side shoulder, elbow, wrist, hand, hip, knee, ankle, toes, plus one point that says where the face looks.
3. Put all recordings onto one body with fixed lengths, 30 pictures a second. Now any two can be mixed.
4. After mixing two movements, give arms and legs their true length again. Otherwise they shrink in the middle.
5. Shorten legs and arms for the animal, and lift or lower the body so that the feet stay on the floor.
6. Reaching is done last: the hand goes to the cup, the elbow follows.
7. Ears, tail and clothes follow with a delay.

A head is a list of soft balls and rods that melt into each other. A mouth is one hinge, opened by the loudness of the voice. Fur is the same skin drawn fourteen times, a little further out each time, with holes between the hairs.

## 3. Finished animals

| Source | What we found |
|---|---|
| [animaJS](https://github.com/maxliebscher/animaJS) | the best footfalls we saw. Walks, flights and swimming, fitted to films of real animals |
| [threejs-procedural-animals](https://github.com/majidmanzarpour/threejs-procedural-animals) | real looking fur. At its highest setting about 4.5 million triangles for each animal and 6 to 28 seconds to build: for films, not for phones |
| [Mesh2Motion](https://github.com/Mesh2Motion/mesh2motion-app) | birds with bones and clips, and a page that puts bones into your own model |

## 4. More projects

| Project | What for | License | Stars | Changed | Used by us |
|---|---|---|---|---|---|
| [maxliebscher/animaJS](https://github.com/maxliebscher/animaJS) | hundreds of animals with real footfalls, for three.js | MIT | 182 | 2026-12-25 | yes |
| [majidmanzarpour/threejs-procedural-animals](https://github.com/majidmanzarpour/threejs-procedural-animals) | 24 kinds of furry animals from code. Films only: about 4.5 million triangles each | MIT | 96 | 2026-10-02 | yes |
| [xr843/insect-world](https://github.com/xr843/insect-world) | 63 insects, every body worked out by code | MIT | 826 | 2026-10-17 | yes |
| [Mesh2Motion/mesh2motion-app](https://github.com/Mesh2Motion/mesh2motion-app) | gives a model bones and motion in the browser | own terms, read them | 3,972 | 2026-11-29 | yes |
| [PabloMesquida/three-procedural-locomotion](https://github.com/PabloMesquida/three-procedural-locomotion) | walks, climbs stairs and touches walls without recorded motion | MIT | 24 | 2026-12-21 |  |
| [lo-th/fullik](https://github.com/lo-th/fullik) | arms and legs that reach for a point | MIT | 481 | 2026-12-18 |  |
| [gkjohnson/closed-chain-ik-js](https://github.com/gkjohnson/closed-chain-ik-js) | the same for machines whose parts form a ring | Apache-2.0 | 336 | 2026-12-06 |  |
| [pixiv/three-vrm](https://github.com/pixiv/three-vrm) | loads avatars with faces and swinging hair | MIT | 2,413 | 2026-12-22 |  |
| [ch-bas/rocketbox-threejs](https://github.com/ch-bas/rocketbox-threejs) | 115 rigged people, ready for three.js | MIT | 142 | 2026-12-24 |  |
| [bandinopla/three-mediapipe-rig](https://github.com/bandinopla/three-mediapipe-rig) | a camera moves a figure, live | none given | 148 | 2026-04-10 |  |
| [google-ai-edge/mediapipe](https://github.com/google-ai-edge/mediapipe) | reads body, hand and face from a normal camera | Apache-2.0 | 38,321 | 2026-12-24 |  |
| [thomasdavis/posers](https://github.com/thomasdavis/posers) | moves written as small programs that overlap | none given | 4 | 2026-01-04 |  |
| [Vaei/StylizedDynamics](https://github.com/Vaei/StylizedDynamics) | tails, ears and coats that lag behind and settle | none given | 6 | 2026-08-16 |  |
| [VAST-AI-Research/UniRig](https://github.com/VAST-AI-Research/UniRig) | puts bones into a model by itself, animals too | MIT | 2,824 | 2026-06-04 |  |
| [VAST-AI-Research/SkinTokens](https://github.com/VAST-AI-Research/SkinTokens) | the next step of the same idea | MIT | 924 | 2026-05-12 |  |
| [Seed3D/Puppeteer](https://github.com/Seed3D/Puppeteer) | bones and motion for a finished model | Apache-2.0 | 490 | 2025-09-19 |  |
| [freemocap/freemocap](https://github.com/freemocap/freemocap) | motion capture with ordinary cameras | AGPL-3.0 | 11,156 | 2026-12-24 |  |
| [zju3dv/EasyMocap](https://github.com/zju3dv/EasyMocap) | motion capture for research | own terms, read them | 5,026 | 2026-09-15 |  |
| [patch-gg/anymove](https://github.com/patch-gg/anymove) | motion of any creature out of one film | Apache-2.0 | 828 | 2026-11-13 |  |
| [MaxLiu22/Motion2MixamoRig](https://github.com/MaxLiu22/Motion2MixamoRig) | motion from a film onto a common skeleton | Apache-2.0 | 2,354 | 2026-10-24 |  |
| [guillaumeblanc/ozz-animation](https://github.com/guillaumeblanc/ozz-animation) | plays bone animation fast, in C++ | own terms, read them | 3,487 | 2026-08-01 |  |
| [electronicarts/dem-bones](https://github.com/electronicarts/dem-bones) | turns a moving mesh into bones | own terms, read them | 1,028 | 2025-01-17 |  |
| [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) | how to rig and film in Blender, written for agents | MIT | 7,413 | 2026-12-23 |  |
| [jpbouza/BlenRig](https://github.com/jpbouza/BlenRig) | a full body rig for Blender | GPL-3.0 | 199 | 2026-11-16 |  |
| [igelbox/blender-retarget](https://github.com/igelbox/blender-retarget) | moves a motion from one skeleton to another | MIT | 155 | 2022-05-10 |  |

### Flat figures

| Project | What for | License | Stars | Changed | Used by us |
|---|---|---|---|---|---|
| [EsotericSoftware/spine-runtimes](https://github.com/EsotericSoftware/spine-runtimes) | plays the most common 2D bone format | own terms, read them | 5,419 | 2026-12-24 |  |
| [DragonBones/DragonBonesJS](https://github.com/DragonBones/DragonBonesJS) | plays 2D bone drawings without a paid editor | MIT | 870 | 2026-12-12 |  |
| [Inochi2D/inochi-creator](https://github.com/Inochi2D/inochi-creator) | flat figures that breathe and blink | BSD-2-Clause | 1,296 | 2025-06-16 |  |
| [RxLaboratory/Duik](https://github.com/RxLaboratory/Duik) | rigging inside After Effects | GPL-3.0 | 410 | 2026-11-05 |  |
| [zeikar/iki](https://github.com/zeikar/iki) | a drawing that talks and blinks in a page | MIT | 136 | 2026-12-25 |  |
| [jaisurya-dev-art/rigby2d](https://github.com/jaisurya-dev-art/rigby2d) | bones for a layered drawing, with mouth and film | Apache-2.0 | 712 | 2026-12-24 |  |
| [aseprite/aseprite](https://github.com/aseprite/aseprite) | the usual program for pixel figures | none given | 41,793 | 2026-12-23 |  |
| [Orama-Interactive/Pixelorama](https://github.com/Orama-Interactive/Pixelorama) | a free pixel program | MIT | 11,566 | 2026-12-24 |  |
| [piskelapp/piskel](https://github.com/piskelapp/piskel) | pixel figures in the browser | Apache-2.0 | 13,102 | 2026-12-22 |  |
| [rive-app/rive-wasm](https://github.com/rive-app/rive-wasm) | plays interactive drawings in a page | MIT | 1,084 | 2026-12-25 |  |
| [airbnb/lottie-web](https://github.com/airbnb/lottie-web) | plays motion drawings from one small file | MIT | 33,388 | 2025-09-01 | yes |

---
*Written by `node library/library.mjs pages` from [text](../text) and [data](../data). Change those, not this page.*
