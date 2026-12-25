# Take the flashes out of a film

Finds places in a film that flash more than three times a second, which can harm people, and softens exactly those places.

    python3 frameworks/flash-check/calm.py fix in.mp4 out.mp4

Take it with everything it needs:

    node parts/parts.mjs take calm-flashes my-folder

| | |
|---|---|
| Kind | tool |
| Where it lies | [frameworks/flash-check/calm.py](../../frameworks/flash-check/calm.py) |
| Also needs | ffmpeg |
| License | MIT |

[All parts](../README.md)
