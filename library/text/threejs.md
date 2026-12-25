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

{{projects: three.js: the core}}

### Speed

{{projects: three.js: speed}}

### Light and picture

{{projects: three.js: light and picture}}

### Shaders

{{projects: three.js: shaders}}

### Particles

{{projects: three.js: particles}}

### Cameras and control

{{projects: three.js: control}}

### Text and menus

{{projects: three.js: text and menus}}

### Places from photos and maps

{{projects: three.js: scanned places}}

### Worlds, plants, weather

{{projects: worlds and weather}}
