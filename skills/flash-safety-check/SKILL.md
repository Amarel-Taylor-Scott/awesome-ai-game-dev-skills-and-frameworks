---
name: flash-safety-check
description: Check films and games for flashes that can harm people with light sensitive epilepsy, and soften them. Use on every video before it is shown to anybody. Formerly flash-safe.
---

# No more than three flashes a second

More can cause seizures (WCAG 2.3.1). It happens without any blinking light: eleven of our own films had it, because a fast camera ran past trees.

1. `python3 frameworks/flash-check/calm.py see FILM.mp4` (needs ffmpeg, numpy, scipy, Pillow)
2. Over 3? Look at that second. In four of eleven there was a real fault behind it. Film it again.
3. A plain fast pan: `calm.py fix IN.mp4 OUT.mp4` pulls light and dark together, only around that second.
4. Put the check into your build, so nobody has to remember it.

This is a careful measurement, not a medical guarantee.
