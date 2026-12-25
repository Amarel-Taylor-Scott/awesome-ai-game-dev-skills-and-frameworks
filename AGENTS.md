# For models that work here

Pick one skill from `skills/`. Each says when to use it. Read only that one, do it, then look at the result with your own eyes before you say that it works.

- The whole way once, every line tested: `HANDBOOK.md`
- To begin something new: `skills/one-small-world`, then `node starter/start.mjs starter/world.json out`
- To make many things: `skills/level-factory`
- To write anything a person reads: `skills/write-for-players`
- Borders, covers, openings, stories: `node factories/factory.mjs list`. Before you publish a text of a world: `factory.mjs check world.json TEXT`
- Something ready made (texture, look, walk, story, tool): `node parts/parts.mjs find "in your own words"`, then `take ID FOLDER`. A new part is a file and a line in `parts/catalogue.mjs`
- Before you invent: `node library/library.mjs find "in your own words"`. Styles, ideas, games, projects, three.js files, assets
- A film of a game that plays itself: `skills/film-a-walkthrough`
- Before you write a data file: `node frameworks/schema-check/check.mjs example NAME`, and check it afterwards. All shapes: `schemas/README.md`
- Controls, saved games, conversations, prices, languages, credits, shot lists: one file and one check each, in `frameworks/`
- To judge finished work: `skills/grade-and-repair`
- To check something: `node kit/kit.mjs judge THING`. 0 is yes, 1 is no, 2 is cannot tell. Never report a 2 as a yes
- Before you publish: `skills/publish-private-code-safely`, `skills/honest-launch`
- Check: `node --test test/*.test.mjs`
