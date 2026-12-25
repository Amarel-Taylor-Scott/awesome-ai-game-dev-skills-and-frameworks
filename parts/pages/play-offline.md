# A web game on the home screen, without a network

Finds every file a web game needs by following its imports and writes the small program that keeps them on the phone. With a network the newest files win, without one the stored ones are used.

    import {offline} from './frameworks/offline/offline.mjs'; offline('dist','game')

Take it with everything it needs:

    node parts/parts.mjs take play-offline my-folder

| | |
|---|---|
| Kind | module |
| Where it lies | [frameworks/offline/offline.mjs](../../frameworks/offline/offline.mjs) |
| Also needs | nothing |
| License | MIT |

[All parts](../README.md)
