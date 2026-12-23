# Level works

Five engines and a boss that make things a program can try: levels, tunes, quests, shot lists. No dependencies, Node 20 or newer.

    node frameworks/level-works/cli.mjs one tunes 3 --dry
    node frameworks/level-works/cli.mjs many tunes 1 24
    node frameworks/level-works/cli.mjs ship tunes

The demo composes short tunes. Now and then the judge refuses one for good and leaves a question on the desk, as it should. Open `out/tunes.html` and listen. Whether they are beautiful, no engine can say.

```mermaid
flowchart LR
  O["Order"] --> M["Pathfinder, Grower,<br/>Mosaic or Swarm"] --> T["Try it"] --> J{"Judge"}
  J -- "not yet" --> F["Repair that helped before"] --> T
  J -- good --> D["Desk: one small question"] --> S["Shelf"]
```

| File | What it does |
|---|---|
| `lib/graph.mjs`, `lib/run.mjs` | a graph is data. Checked before it runs, every loop has a limit |
| `lib/belief.mjs` | "sure" from 0 to 100 that stays careful with few tries, and draws that give the unknown a chance |
| `lib/memory.mjs`, `lib/desk.mjs` | what helped before, and questions for people or small models |
| `engines/` | the four makers, the keeper above them, the boss above everything |
| `domains/tunes.mjs` | what the engines need to know. Copy it for your own things |
