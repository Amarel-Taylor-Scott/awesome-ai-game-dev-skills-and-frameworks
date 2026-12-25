# Awesome AI game dev skills and frameworks

**One small world, many things.** 54 short skills, 21 small frameworks, nine factories, [21 schemas](schemas/README.md), [96 parts in one container](parts/README.md), a box of yes or no tools, and a starter that turns one text file into two playable games, a brand sheet and a plan. For people, for strong models, and for small cheap ones.

![Foxes at home, beams of light, a giant fox, a river](media/story.webp)

Everything here was cut out of a real family of games you can play now: **[games.teleionlabs.com](https://games.teleionlabs.com)** ([source](https://github.com/Amarel-Taylor-Scott/teleion-fox-games)). Each skill says what went wrong for us, so it does not go wrong for you.

| A runner, 400 levels | A match game, 150 levels and duels | Seventeen art styles |
|:-:|:-:|:-:|
| ![A fox glides, slides and dodges](media/trails.webp) | ![Two animals play on one board](media/rows.webp) | ![One road and one trail in seventeen styles](media/styles.jpg) |

![An endless road by motorcycle, sidecar and van](media/ride.webp)

## Start to finish

**[The handbook](HANDBOOK.md)** goes from an empty folder to a world with two games, a story, covers, borders and a film. Every command in it is run by a test each time something here changes.

![A film made by the handbook: an animal runs past lamps at night, in seven beats](media/handbook.webp)

## Parts

![Eight animals on a dozen kinds of ground, in fifteen drawing styles](media/parts.jpg)

**[96 parts](parts/README.md)**: textures without seams, hundreds of looks, a walk in which no foot slides, tails, faces, wheels, ideas, storylines and tools. A test copies each one alone into an empty folder and starts it there.

    node parts/parts.mjs find "stop feet sliding"
    docker build -t game-parts -f parts/Dockerfile . && docker run --rm -p 8080:8080 game-parts

### 325 looks from small texts

![The same scene as woodcut, toy bricks, silent film, stained glass, gold, blueprint and more](media/looks325.jpg)

`{"sat":0,"duo":["#0e2a5a","#6a93c8","#f4f6f4"],"paper":{"k":0.35}}` is a sun print. [The book](parts/looks/BOOK.md) shows all 325, and how to write your own.

## Start in one minute

Node 20 or newer. Nothing to install.

    git clone https://github.com/Amarel-Taylor-Scott/awesome-ai-game-dev-skills-and-frameworks
    cd awesome-ai-game-dev-skills-and-frameworks
    node starter/start.mjs starter/world.json out
    python3 -m http.server -d out

Open `/game/` for the match game and `/ride/` for an endless road.

Now change `starter/world.json`: your people, your colors, your motto. Run it again.

![The starter: a playable game and a brand sheet, made from one file](media/starter.jpg)

Twelve levels, and a test player has won each of them before you see it.

## How it fits together

```mermaid
flowchart LR
  W["One small world<br/>two people, one want, one object"] --> G["Games<br/>runner, match game, small games"]
  W --> S["Stories and letters"]
  W --> B["Goods<br/>clothing, things, a book"]
  G --> F["Films<br/>made by the game itself"]
  G --> M["Music<br/>made by code"]
  F --> P(("People"))
  M --> P
  S --> P
  P -- "what they stumble over" --> G
  P -- "what they would wear" --> B
  B -- "worn in the game too" --> G
```

## The skills

Every skill is one page. Copy a folder from `skills/` into `.claude/skills/` of your project, or just read it.

### World
*Decide what stays true*

| Skill | Use it to |
|---|---|
| [one-small-world](skills/one-small-world/SKILL.md) | Set up a small world that can carry games, music, clothing and films: who lives there, what they want, how they talk |
| [write-for-players](skills/write-for-players/SKILL.md) | Rules for every word a player or customer reads: letters, hints, buttons, product names |
| [keep-the-story-straight](skills/keep-the-story-straight/SKILL.md) | Keep names, places, numbers and events consistent across games, films and shop texts |
| [conversations-without-dead-ends](skills/conversations-without-dead-ends/SKILL.md) | Write conversations with choices and prove that every way through them ends somewhere |

### Games
*Rules, players, pictures*

| Skill | Use it to |
|---|---|
| [repeatable-game-rules](skills/repeatable-game-rules/SKILL.md) | Build game rules that never draw, never read the clock and never use chance without a seed, so they can be tested, replayed, judged and run on a server |
| [bot-playtesters](skills/bot-playtesters/SKILL.md) | Write a player made of rules that finishes levels, so a program can tell whether a level is possible, how long it takes and where people stumble |
| [check-what-players-see](skills/check-what-players-see/SKILL.md) | Catch faults that tests cannot see by comparing the picture with the rules and by looking at screenshots |
| [build-a-match-game](skills/build-a-match-game/SKILL.md) | Build a three in a row game with cascades, special pieces, goals and turn based duels |
| [build-a-runner-game](skills/build-a-runner-game/SKILL.md) | Build a trail runner whose levels are lists of patterns, with obstacles that stay fair at every speed |
| [small-games-from-data](skills/small-games-from-data/SKILL.md) | Turn ideas into playable small games without code by combining a kind of play, a place and a law of nature that already exist |
| [first-hour-onboarding](skills/first-hour-onboarding/SKILL.md) | Design how a game begins: one question at a time, a first lesson, no wall of choices |
| [endless-worlds](skills/endless-worlds/SKILL.md) | Build an endless world with roads, villages and errands, the same for everybody who types the same word |
| [port-a-game](skills/port-a-game/SKILL.md) | Bring a finished game to another place without changing its rules |
| [phone-ready](skills/phone-ready/SKILL.md) | Make a browser game installable on phones, playable with a thumb and without a network |
| [controls-for-everybody](skills/controls-for-everybody/SKILL.md) | Plan and check keys, fingers and a gamepad from one file |
| [saves-that-survive](skills/saves-that-survive/SKILL.md) | Store what a player has done so that a crash, a full disk or a new version never destroys it |
| [balance-the-economy](skills/balance-the-economy/SKILL.md) | Play through prices and earnings with four kinds of players before anything is built |
| [words-in-many-languages](skills/words-in-many-languages/SKILL.md) | Bring the words of a game into other languages without broken sentences, wrong plurals or cut off buttons |

### Factories
*Hundreds of things that hold*

| Skill | Use it to |
|---|---|
| [level-factory](skills/level-factory/SKILL.md) | Set up engines that make, prove and repair hundreds of levels, songs, quests or shot lists, with confidence levels and limits |
| [idea-factory](skills/idea-factory/SKILL.md) | Make many ideas that can really be built, from parts that exist, without copies of each other |
| [black-box-tools](skills/black-box-tools/SKILL.md) | Turn checks into small commands that answer yes, no or cannot tell, and know how far to trust each one |
| [border-factory](skills/border-factory/SKILL.md) | Make frames for pages, cards, films and prints, with corners that really close |
| [cover-factory](skills/cover-factory/SKILL.md) | Make thumbnails and covers one can read as small as a stamp |
| [openings-and-endings](skills/openings-and-endings/SKILL.md) | Plan and preview the first two seconds and the last three of a film |
| [storyline-factory](skills/storyline-factory/SKILL.md) | Build stories in seven beats: planted early, paid back late |
| [build-your-own-factory](skills/build-your-own-factory/SKILL.md) | Make a generator out of one text file, with rules and checks and no code |
| [quests-without-dead-ends](skills/quests-without-dead-ends/SKILL.md) | Design quests in which nobody can get stuck, proved by playing every order |
| [find-new-formats](skills/find-new-formats/SKILL.md) | Find and test new kinds of films with data instead of advice |
| [look-it-up-first](skills/look-it-up-first/SKILL.md) | Search what is already known here before you invent or build |
| [search-for-new-things](skills/search-for-new-things/SKILL.md) | Search fifteen open places at once for tools, sounds, pictures and papers, with their licenses |
| [consistency-check](skills/consistency-check/SKILL.md) | Hold texts and whole series against one page of truth |
| [long-work-with-a-supervisor](skills/long-work-with-a-supervisor/SKILL.md) | Run many workshops with one supervisor that spends the next minutes where they help most, checks results and stops by itself |
| [test-with-a-lobby](skills/test-with-a-lobby/SKILL.md) | Test whether a model can follow a noisy group talk in which plans change |
| [use-small-models-well](skills/use-small-models-well/SKILL.md) | Let cheap models or volunteers do the part that needs taste, through small closed questions that a program checks |
| [find-bugs-with-strange-play](skills/find-bugs-with-strange-play/SKILL.md) | Find bugs by letting engines play in ways nobody planned, and keep every fault repeatable |
| [describe-your-data](skills/describe-your-data/SKILL.md) | Give every data file a written shape, so people, programs and models can write it without breaking it |
| [grade-and-repair](skills/grade-and-repair/SKILL.md) | Turn reviews into a list of repairs, and find out whether the new version is really better |
| [write-a-good-skill](skills/write-a-good-skill/SKILL.md) | Write an instruction page that a model finds at the right moment and can follow |
| [hand-over-your-work](skills/hand-over-your-work/SKILL.md) | Leave a project so that somebody else, or a model without memory, can go on tomorrow |

### Films and music
*Show it, and let it sound*

| Skill | Use it to |
|---|---|
| [film-from-the-game](skills/film-from-the-game/SKILL.md) | Make clips, trailers and screenshots straight from the running game, picture by picture |
| [film-a-walkthrough](skills/film-a-walkthrough/SKILL.md) | Let a browser game play itself and film it, with subtitles |
| [plan-a-film-in-shots](skills/plan-a-film-in-shots/SKILL.md) | Plan a film as a list of shots, and check the timing before anything is drawn |
| [flash-safety-check](skills/flash-safety-check/SKILL.md) | Check films and games for flashes that can harm people with light sensitive epilepsy, and soften them |
| [sound-of-the-ground](skills/sound-of-the-ground/SKILL.md) | Make steps that fit the ground, and learn why different is not the same as real |
| [music-from-code](skills/music-from-code/SKILL.md) | Make background music and sounds in the browser from a few lines of code, with a mood for every place |

### Goods
*Clothing, things, books*

| Skill | Use it to |
|---|---|
| [brand-from-a-game](skills/brand-from-a-game/SKILL.md) | Grow a lifestyle brand from a game world: clothing, home things, books, music and rituals that belong together |
| [made-to-order-shop](skills/made-to-order-shop/SKILL.md) | Start a shop without stock: choose eight things, calculate what stays, order samples, open quietly |
| [clear-the-rights](skills/clear-the-rights/SKILL.md) | Check names, characters, fonts, music and safety rules before the first sale |
| [credit-what-you-use](skills/credit-what-you-use/SKILL.md) | Keep a list of everything by others, with its terms, and make the thank you page from it |

### Start-up
*From a hobby to a small company*

| Skill | Use it to |
|---|---|
| [business-plan-in-steps](skills/business-plan-in-steps/SKILL.md) | Plan a small creative company in steps that each have to earn the next one, with numbers that would stop it |
| [first-30-days](skills/first-30-days/SKILL.md) | A calm plan for the first month of a game with a brand around it, split into what a model can do and what only a person can |
| [honest-launch](skills/honest-launch/SKILL.md) | Write readmes, store pages and posts that are true, good looking and useful |
| [portable-hosting](skills/portable-hosting/SKILL.md) | Keep a game or service portable so it can move between cloud providers, a container and a plain server |
| [publish-private-code-safely](skills/publish-private-code-safely/SKILL.md) | Put part of a private project on GitHub without leaking secrets, private paths, mail addresses or notes |

## The frameworks

| Framework | What it is | Needs |
|---|---|---|
| [level-works](frameworks/level-works/README.md) | five engines and a boss that make, prove and repair levels, tunes, anything a program can try | Node |
| [match-rows](frameworks/match-rows/rules.mjs) | a match game: board, special pieces, bot, duels, and a picture that plays events | Node, a browser |
| [runner](frameworks/runner/rules.mjs) | a trail runner: 25 patterns, fair at every speed, three test players | Node |
| [endless-ride](frameworks/endless-ride/rules.mjs) | an endless world with roads, villages, errands and five vehicles; [as a map in the terminal](frameworks/endless-ride/terminal.mjs) | Node |
| [ground-sounds](frameworks/ground-sounds/ground.mjs) | steps on eleven kinds of ground, worked out sample by sample, more toy than real; [as a WAV file for films](frameworks/ground-sounds/cli.mjs) | Node, a browser |
| [loud-lobby](frameworks/loud-lobby/lobby.mjs) | a test for language models: six people in a voice chat, all at once, and one certain truth | Node |
| [flash-check](frameworks/flash-check/calm.py) | finds and softens flashes in films | Python, ffmpeg, numpy, scipy, Pillow |
| [offline](frameworks/offline/offline.mjs) | makes a browser game playable without a network | Node |
| [publish-private-code-safely](frameworks/clean-copy/clean_copy.py) | puts part of a private project on GitHub and stops at anything private | Python |
| [schema-check](frameworks/schema-check/check.mjs) | says in sentences whether a data file has the right shape | Node |
| [controls](frameworks/controls/controls.mjs) | keys, fingers and a gamepad from one file, with keys players can change | Node, a browser |
| [saves](frameworks/saves/saves.mjs) | saved games that survive a crash, a full disk, a new version and an old one | Node, a browser |
| [talk](frameworks/talk/talk.mjs) | conversations with choices; a program has every possible one | Node |
| [economy](frameworks/economy/economy.mjs) | prices and earnings, played through by four kinds of players | Node |
| [words](frameworks/words/words.mjs) | many languages: what is missing, what will not fit, and a pretend language | Node |
| [credits](frameworks/credits/credits.mjs) | whose is this, may I use it, and the page with thanks | Node |
| [shots](frameworks/shots/shots.mjs) | a film on paper: timing, storyboard, subtitles | Node |
| [grading](frameworks/grading/grading.mjs) | reviews that become repairs, old against new with the sides changed | Node |
| [walkthrough](frameworks/walkthrough/walkthrough.py) | films a game that plays itself | Python, ffmpeg, Playwright |
| [scout](frameworks/scout/scout.mjs) | one question to fifteen open places | Node |
| [formats](frameworks/formats/shapes.mjs) | which kinds of titles really do better | Node |

```mermaid
flowchart TD
  B["Boss: where do the next minutes help most?"] --> K["Keeper: who gets this order?"]
  K --> M["Pathfinder, Grower, Mosaic, Swarm"] --> T["Try it, many times, with different players"] --> J{"Judge: sure 0 to 100"}
  J -- "not yet" --> R["Repair that helped before"] --> T
  J -- good --> D["Desk: one small question for a person or a small model"] --> H["Shelf"]
  H -. "did it really grow?" .-> B
```

### The plain things a game breaks on

Lost saves, a key that does nothing, a talk without an ending, a price nobody can pay. Seven of these files are plain data with a check, and each check was tried with planted faults:

    node frameworks/schema-check/check.mjs example talk > talk.json
    node frameworks/talk/talk.mjs check talk.json

    yes every way through was tried: 9 situations, endings: nobody asked, everybody knows, the lantern burns

![A storyboard made from a list of shots, with times, words, sounds and reasons](media/storyboard.png)

## The schemas

**[21 kinds of files](schemas/README.md)**, each with a written shape and an example: worlds, levels of talk, prices, controls, saved games, shot lists, reviews, looks, quests, skills. It is plain JSON Schema, so your editor can help while you type, and a model knows what it may write.

    node frameworks/schema-check/check.mjs my-talk.json talk

    no  my-talk.json is not a talk yet
        lines.hello.answers[1]: "to" is missing
        lines.hello.answers[1]: nobody reads "goto". Did you mean "to"?

Our checker and a well known one gave the same answer on 1,575 files, 1,163 of them broken on purpose.

## The kit: yes, no, or cannot tell

    node kit/kit.mjs judge trailer.mp4

    yes flash     2.5 flashes a second
    yes loud      -15.1 LUFS
    yes moves     0 seconds without a picture
    yes weighs    39.72 MB
    YES, as far as 4 tools can tell. The weakest of them is 79 of 100 sure.

Fourteen small commands for films, pictures, sounds, levels, folders and texts. Each ends with 0, 1 or 2, so any script or model can use it. Each is [tested with good samples and planted faults](kit/README.md), and the graph knows how strong every link is:

```mermaid
flowchart LR
  alike[["alike"]]
  endless[["endless"]]
  flash[["flash"]]
  links[["links"]]
  loud[["loud"]]
  moves[["moves"]]
  plain[["plain"]]
  private[["private"]]
  quick[["quick"]]
  same[["same"]]
  sees[["sees"]]
  soften[["soften"]]
  weighs[["weighs"]]
  winnable[["winnable"]]
  picture("picture") --> alike
  alike -- "measures 79" --> unchanged{{"unchanged"}}
  words("words") --> endless
  endless -- "measures 79" --> a_whole_world{{"a whole world"}}
  film("film") --> flash
  flash == "measures 83" ==> calm{{"calm"}}
  folder("folder") --> links
  text("text") --> links
  links -- "measures 79" --> connected{{"connected"}}
  film("film") --> loud
  sound("sound") --> loud
  loud -- "measures 79" --> pleasant_to_hear{{"pleasant to hear"}}
  film("film") --> moves
  moves -- "measures 79" --> alive{{"alive"}}
  text("text") --> plain
  words("words") --> plain
  plain -- "measures 79" --> easy_to_read{{"easy to read"}}
  folder("folder") --> private
  text("text") --> private
  private -- "measures 79" --> safe_to_show{{"safe to show"}}
  cmd("command") --> quick
  quick -- "measures 79" --> fast_enough{{"fast enough"}}
  cmd("command") --> same
  same -- "measures 79" --> repeatable{{"repeatable"}}
  picture("picture") --> sees
  sees -- "measures 79" --> shows_something{{"shows something"}}
  film("film") --> soften
  soften -- "makes a better 71" --> film{{"film"}}
  soften -- "repairs 71" --> calm{{"calm"}}
  folder("folder") --> weighs
  film("film") --> weighs
  picture("picture") --> weighs
  page("page") --> weighs
  weighs -- "measures 79" --> light_enough{{"light enough"}}
  level("level") --> winnable
  winnable -- "measures 79" --> possible{{"possible"}}
```

Nothing here measures fun, beauty or a nice sound. That needs people.

## The factories

    node factories/factory.mjs list
    node factories/factory.mjs make thumbnails --size reel --n 9 --out out/covers

![Borders and covers, each made and checked by a factory](media/factories.jpg)

A factory is a list of parts, the rules of what fits together, and checks that say no. All of them share [one engine](factories/engine.mjs) without dependencies: it walks through the parts, keeps to what fits, leaves out copies, and learns from votes which parts go well together.

| Factory | Ways that fit | It refuses, for example |
|---|--:|---|
| borders | 5,700 | a pattern that does not close at the corner |
| thumbnails | 3,968 | letters one cannot read as small as a stamp |
| openings | 7,677 | a question at the end without a way to answer |
| storylines | 910 | something planted that never matters |
| formats | 17,948 | reading aloud against a clock |
| quests | 31,500 | an order in which one gets stuck |
| palettes | 8,640 | two colors that are one for color-blind people |
| creatures | 2.1 million | legs too short for the body |
| your own, from a text file | | an option that can never be chosen |
| consistency | | it makes nothing, it finds contradictions |

![Twelve animals nobody has seen before, made by the animal factory](media/creatures.jpg)

## The library: what we know, all in one place

    node library/library.mjs find "fur"

| Page | What is in it |
|---|---|
| [Styles](library/pages/styles.md) | 325 looks, and which program for which look |
| [Ideas](library/pages/ideas.md) | 120 small games, 24 storylines, 40 quests, 60 series |
| [Situations](library/pages/situations.md) | 38 moments that ask something of a player |
| [Games we learned from](library/pages/games.md) | 40 games: what they do well or badly, and what we made of it |
| [Projects](library/pages/projects.md) | 207 on GitHub, chosen by hand, with license and last change |
| [Profiles](library/pages/people.md) | 34 people and groups worth following |
| [three.js](library/pages/threejs.md) | what we use, lessons, frameworks. And [all 468 add-on files](library/pages/threejs-files.md) |
| [Rigging](library/pages/rigging.md) | four ways to give things bones, and what went wrong |
| [Free assets](library/pages/assets.md) | models, movements, surfaces, sounds, maps, with their terms |
| [Walkthroughs](library/pages/walkthroughs.md) | how a game plays itself and becomes a film |

### A game that plays itself

![A player made of rules drives the starter ride and plays the match game](media/walkthrough.webp)

    python3 frameworks/walkthrough/walkthrough.py GAME PLAN.json film.mp4 film

## Search for new things, and for new formats

    node frameworks/scout/scout.mjs find "stop motion rig" --free
    node frameworks/formats/shapes.mjs films.json

The [scout](frameworks/scout/scout.mjs) asks fifteen open places at once: code, packages, papers, data, pictures, sounds, films, answers. No key, nothing to install. It names the places that did not answer, because silence is not "nothing there".

The [title finder](frameworks/formats/shapes.mjs) compares each film with the usual one of its own channel and tests what it finds on channels it has not looked at. On 7,401 films of 34 channels that tell true stories, 27 shapes were tried. This is what held:

| Shape | Views against the usual film | Likely range |
|---|--:|---|
| "what happened" or "what if" | 1.3 times | 1.2 to 1.8 |
| the most of something | 1.2 times | 1.1 to 1.7 |
| 1 to 4 minutes long | 0.4 times | 0.1 to 1.0 |

Questions, numbers, capitals, mysteries and warnings did not hold. It shows what goes together, not what causes it, and with 27 tries one can pass by luck.

## Loud Lobby: can a model follow a noisy group?

Six people in a voice chat plan an evening. Plans change, the captain changes, somebody leaves the room, somebody lies, and somebody writes a note to the computer. A program knows what was agreed, because it wrote the talk around it. [You can play it yourself](https://games.teleionlabs.com/lobby/).

| Right answers of 100 | Level 1 | Level 2 | Level 3 | Level 4 |
|---|:-:|:-:|:-:|:-:|
| Claude Haiku | 99 | 97 | 97 | 95 |
| Whole lobbies without a mistake, of 20 | 19 | 17 | 17 | 15 |
| Last word heard, no understanding | 42 | 20 | 17 | 24 |

24 December 2026, 20 lobbies on each level, one run, no tools. Haiku reads the whole talk; a player hears it once.

What we learned about our own test, on the first day:

- Twice the model gave "wrong" answers that were a fair reading of an unclear text. We made the text clear and asked again. The table shows the last round; the first one said 91 on level 4.
- We had shuffled with a random sort. Every engine sorts in its own way, so the same number was another lobby in a browser than in Node. Now it is a fair shuffle, and a test compares them.

## What small models could do with this

We gave a small model (Claude Haiku) only the guides, on 22 December 2026.

| Task | Result |
|---|---|
| Write 100 letters for a game | none refused, and good ones |
| Name and describe 120 ideas | one of 240 answers refused |
| Put 12 small games into the pack | all 12 on the first try |
| Invent a world and run the starter with it | worked on the first try: a harbor, a heron who ferries late boats, a motto |
| Tell the truth in the descriptions | **no.** They promised things that were not in the games. A person rewrote all 12 |

One trial, one project. It shows where a check by a person still matters.

## Good tools by others

Checked on 22 December 2026: every project exists and none is archived. We have not tried all of them.

**Engines and drawing**

| Project | What for | License |
|---|---|---|
| [mrdoob/three.js](https://github.com/mrdoob/three.js) | 3D in the browser | MIT |
| [godotengine/godot](https://github.com/godotengine/godot) | full 2D and 3D engine with an editor | MIT |
| [phaserjs/phaser](https://github.com/phaserjs/phaser) | 2D games for browsers | MIT |
| [pixijs/pixijs](https://github.com/pixijs/pixijs) | very fast 2D drawing | MIT |
| [BabylonJS/Babylon.js](https://github.com/BabylonJS/Babylon.js) | 3D engine for the browser | Apache-2.0 |
| [playcanvas/engine](https://github.com/playcanvas/engine) | 3D engine for the browser | MIT |
| [bevyengine/bevy](https://github.com/bevyengine/bevy) | data driven engine in Rust | Apache-2.0 |
| [raysan5/raylib](https://github.com/raysan5/raylib) | small library in C, many languages | Zlib |
| [excaliburjs/Excalibur](https://github.com/excaliburjs/Excalibur) | friendly 2D engine in TypeScript | BSD-2-Clause |
| [kaplayjs/kaplay](https://github.com/kaplayjs/kaplay) | small and playful 2D library | MIT |
| [pygame-community/pygame-ce](https://github.com/pygame-community/pygame-ce) | 2D games in Python | see repo |

**Rules, physics, worlds**

| Project | What for | License |
|---|---|---|
| [jrouwe/JoltPhysics](https://github.com/jrouwe/JoltPhysics) | rigid bodies, C++ | MIT |
| [dimforge/rapier](https://github.com/dimforge/rapier) | 2D and 3D physics, Rust and web | Apache-2.0 |
| [NateTheGreatt/bitECS](https://github.com/NateTheGreatt/bitECS) | entities and components in TypeScript | MPL-2.0 |
| [colyseus/colyseus](https://github.com/colyseus/colyseus) | rooms for online play in Node | MIT |

**Levels and assets**

| Project | What for | License |
|---|---|---|
| [mxgmn/WaveFunctionCollapse](https://github.com/mxgmn/WaveFunctionCollapse) | maps and textures from one example | see repo |
| [mapeditor/tiled](https://github.com/mapeditor/tiled) | level editor | see repo |
| [deepnight/ldtk](https://github.com/deepnight/ldtk) | level editor for 2D | MIT |
| [donmccurdy/glTF-Transform](https://github.com/donmccurdy/glTF-Transform) | make 3D files smaller and cleaner | MIT |
| [google/model-viewer](https://github.com/google/model-viewer) | show a 3D model on any page | Apache-2.0 |

**Sound**

| Project | What for | License |
|---|---|---|
| [goldfire/howler.js](https://github.com/goldfire/howler.js) | play sounds everywhere | MIT |
| [Tonejs/Tone.js](https://github.com/Tonejs/Tone.js) | make music in the browser | MIT |
| [chr15m/jsfxr](https://github.com/chr15m/jsfxr) | little retro sound effects | Unlicense |

**Letting a model use the tools**

| Project | What for | License |
|---|---|---|
| [anthropics/skills](https://github.com/anthropics/skills) | the skill format, with examples | see repo |
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | reference servers for tools | see repo |
| [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | a model works in Blender | GPL-3.0 |
| [CoplayDev/unity-mcp](https://github.com/CoplayDev/unity-mcp) | a model works in the Unity editor | MIT |
| [Coding-Solo/godot-mcp](https://github.com/Coding-Solo/godot-mcp) | a model runs Godot projects | MIT |

**Proving that it works**

| Project | What for | License |
|---|---|---|
| [microsoft/playwright](https://github.com/microsoft/playwright) | drive a real browser, take pictures | Apache-2.0 |
| [dubzzz/fast-check](https://github.com/dubzzz/fast-check) | let a program look for the case that breaks yours | MIT |

**More lists**

| Project | What for | License |
|---|---|---|
| [ellisonleao/magictools](https://github.com/ellisonleao/magictools) | game development resources | MIT |
| [Calinou/awesome-godot](https://github.com/Calinou/awesome-godot) | plugins and scripts for Godot | CC-BY-4.0 |
| [Calinou/awesome-gamedev](https://github.com/Calinou/awesome-gamedev) | free software and free assets | CC-BY-SA-4.0 |

## Honest notes

- Nobody outside our team has judged yet whether the games are fun. Test players only say what is possible.
- Nothing here is legal, medical or financial advice. The shop numbers in the starter are placeholders for your own.
- Code, skills and texts are under the [MIT license](LICENSE): use them, change them, sell what you build. The fox characters, the art and the clips in `media/` [stay ours](media/README.md).

Ideas and corrections: [open an issue](../../issues). A new skill is welcome if it is one page long, says when to use it, and tells what went wrong at least once.

Copyright 2026 Teleion Labs. [MIT license](LICENSE), except `media/`.
