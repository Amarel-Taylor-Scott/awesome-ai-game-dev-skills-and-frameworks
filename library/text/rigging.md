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

{{projects: animals and rigging}}

### Flat figures

{{projects: flat figures}}
