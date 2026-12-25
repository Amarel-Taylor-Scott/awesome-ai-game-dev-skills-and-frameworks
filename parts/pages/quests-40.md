# 40 quests in which nobody gets stuck

Forty small quests with places, things, doors and helpers, as data a game can read. A program played each one in every possible order and found no way to get stuck.

    import {quests} from './stories/shelf.mjs'; quests({lock:'guard'})

Take it with everything it needs:

    node parts/parts.mjs take quests-40 my-folder

| | |
|---|---|
| Kind | storyline |
| Where it lies | [parts/stories/quests.json](../stories/quests.json) |
| Also needs | nothing |
| License | MIT |

- part of: [Quest factory](quest-factory.md)
- works with: [A shelf that searches and mixes ideas and stories](idea-shelf.md)

[All parts](../README.md)
