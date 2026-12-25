---
name: controls-for-everybody
description: Plan and check what a player can do with keys, fingers and a gamepad from one file. Use when a game gets a new action, comes to phones, or needs keys that can be changed.
---

# Controls for everybody

    node frameworks/schema-check/check.mjs example controls > controls.json
    node frameworks/controls/controls.mjs check controls.json
    node frameworks/controls/controls.mjs help controls.json

1. List **actions**, not keys: jump, duck, yes. The game asks `C.now('jump')` and never knows which finger it was.
2. Every action that one needs has a key and a finger. A gamepad is good to have.
3. Let the player change keys. `remap` says which other action already has the key, and changes nothing until that is solved.
4. Everything needed should lie on one side of the keyboard. Many people play with one hand.
5. The help page is made from the same file, so it cannot tell something old.

What breaks, and is handled in `controls.mjs`:
- Somebody changes the window while a key is down. The key stays down for ever.
- A press between two steps of the game is lost, or counts twice.
- The player types a name, and the animal jumps.
- Tab is used for the bag, and people without a mouse are stuck.

We tried it with real touches in Chromium. We have not tried a real gamepad, Safari or Firefox. Then hand it to somebody who has never seen the game, and say nothing.
