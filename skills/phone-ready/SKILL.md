---
name: phone-ready
description: Make a browser game installable on phones, playable with a thumb and without a network. Use before calling anything a mobile game.
---

# Ready for the phone

- Upright first. The board or the hero in the middle, buttons where a thumb is, nothing important under the notch.
- Touch targets of 44 pixels and more. Tap, pull and hold are enough.
- `app.webmanifest`, two icons, and a service worker: [offline.mjs](../../frameworks/offline/offline.mjs) finds every file a game needs by following its imports.
- With a network the newest files win. Stored ones are only for when nothing answers. Otherwise people play last month's game.
- Sound starts after the first touch, and stops when the page is hidden.
- Test at 390 by 844, at 780 by 360 lying down, and with the network switched off.
- A real phone in a real hand finds what none of this finds.

App stores come later: they need developer accounts, a wrapper, privacy forms and somebody who answers reviews.
