# Parts

Textures, looks, rigs, modules, ideas, storylines and tools. Each one works alone: a test copies it into an empty folder with nothing but the files it says it needs, and starts it there.

    node parts/parts.mjs find "stop feet sliding"
    node parts/parts.mjs show rig-four-legs
    node parts/parts.mjs take rig-four-legs my-folder
    node parts/parts.mjs texture moss moss.png --size 512

## All of them in one container

    docker build -t game-parts -f parts/Dockerfile .
    docker run --rm -p 8080:8080 game-parts

Open `localhost:8080`: a small scene in which you change the look, the ground and the animal. For programs:

| Address | Gives |
|---|---|
| `/find?q=snow` | parts that fit the words |
| `/part/rig-tail` | one part, with every file it needs |
| `/texture/moss.png?size=512&seed=3&colors=203010,558030,c0e080` | a picture, made at that moment |
| `/parts/parts.json` | the whole list |

A new part is a file and one line in [catalogue.mjs](catalogue.mjs). Then `node parts/parts.mjs pages`, and the test says whether it really stands alone.

## The list
<!-- list -->

### Textures and looks

| Part | What it is |
|---|---|
| [Paper, a texture that repeats without a seam](pages/texture-paper.md) | Paper as a square picture that repeats in every direction with no visible seam. |
| [Card, a texture that repeats without a seam](pages/texture-card.md) | Card as a square picture that repeats in every direction with no visible seam. |
| [Felt, a texture that repeats without a seam](pages/texture-felt.md) | Felt as a square picture that repeats in every direction with no visible seam. |
| [Clay with thumb prints, a texture that repeats without a seam](pages/texture-clay.md) | Clay with thumb prints as a square picture that repeats in every direction with no visible seam. |
| [Woven cloth, a texture that repeats without a seam](pages/texture-weave.md) | Woven cloth as a square picture that repeats in every direction with no visible seam. |
| [Knitted wool, a texture that repeats without a seam](pages/texture-knit.md) | Knitted wool as a square picture that repeats in every direction with no visible seam. |
| [Wood grain, a texture that repeats without a seam](pages/texture-wood.md) | Wood grain as a square picture that repeats in every direction with no visible seam. |
| [Bark, a texture that repeats without a seam](pages/texture-bark.md) | Bark as a square picture that repeats in every direction with no visible seam. |
| [Laid stones, a texture that repeats without a seam](pages/texture-stone.md) | Laid stones as a square picture that repeats in every direction with no visible seam. |
| [Sand with ripples, a texture that repeats without a seam](pages/texture-sand.md) | Sand with ripples as a square picture that repeats in every direction with no visible seam. |
| [Snow, a texture that repeats without a seam](pages/texture-snow.md) | Snow as a square picture that repeats in every direction with no visible seam. |
| [Water with light on it, a texture that repeats without a seam](pages/texture-water.md) | Water with light on it as a square picture that repeats in every direction with no visible seam. |
| [Moss, a texture that repeats without a seam](pages/texture-moss.md) | Moss as a square picture that repeats in every direction with no visible seam. |
| [Planks, a texture that repeats without a seam](pages/texture-planks.md) | Planks as a square picture that repeats in every direction with no visible seam. |
| [Normal maps from any picture](pages/texture-normal-map.md) | Turns a texture into the matching normal map, so that light rolls over bumps that are not really there. |
| [Storybook ink look for 3D scenes](pages/look-ink.md) | Turns a finished 3D scene into pencil lines and quiet color on paper. |
| [Watercolor look for 3D scenes](pages/look-water.md) | Turns a finished 3D scene into wet paint that pools at the edges. |
| [Pixel art look for 3D scenes](pages/look-pixel.md) | Turns a finished 3D scene into big square dots and a small box of colors. |
| [Clay look for 3D scenes](pages/look-clay.md) | Turns a finished 3D scene into a soft clay look with thumb prints and a shallow focus. |
| [Neon night look for 3D scenes](pages/look-neon.md) | Turns a finished 3D scene into a dark picture in which every edge glows. |
| [Paper cut look for 3D scenes](pages/look-paper.md) | Turns a finished 3D scene into colored card in layers with small shadows. |
| [Stitched look for 3D scenes](pages/look-stitch.md) | Turns a finished 3D scene into the whole picture sewn with thread. |
| [Comic look for 3D scenes](pages/look-comic.md) | Turns a finished 3D scene into thick ink, flat color and printed dots. |
| [Woodcut look for 3D scenes](pages/look-wood.md) | Turns a finished 3D scene into a print cut into a block, with two inks. |
| [Risograph look for 3D scenes](pages/look-riso.md) | Turns a finished 3D scene into three bright inks that never quite meet. |
| [Blueprint look for 3D scenes](pages/look-plan.md) | Turns a finished 3D scene into white lines on blue paper. |
| [Stained glass look for 3D scenes](pages/look-glass.md) | Turns a finished 3D scene into pieces of colored light held by lead. |
| [Chalkboard look for 3D scenes](pages/look-chalk.md) | Turns a finished 3D scene into chalk strokes on a dark board. |
| [Typed letters look for 3D scenes](pages/look-type.md) | Turns a finished 3D scene into the whole picture made of typewriter signs. |
| [Oil paint look for 3D scenes](pages/look-oil.md) | Turns a finished 3D scene into thick strokes that follow the light. |

### Rigs

| Part | What it is |
|---|---|
| [A walk for anything on four legs](pages/rig-four-legs.md) | Gives the joints of four legs for any speed, from a slow walk to a gallop. |
| [A tail that hangs and swings](pages/rig-tail.md) | A chain that hangs on one point and follows it: a tail, a scarf, a rope or long ears. |
| [Blinking, ears and glances](pages/rig-face.md) | The small things that make a standing animal look alive: it blinks at moments nobody can guess, an ear turns, the head looks around, the chest breathes. |
| [Wheels, springs and leaning](pages/rig-wheels.md) | A motorcycle, a car or a sled on any ground. |

### Modules

| Part | What it is |
|---|---|
| [Looks: one 3D scene in seventeen art styles](pages/looks.md) | Draws any three.js scene in one of seventeen art styles, from watercolor to stained glass, without changing a single model. |
| [325 looks, each one a small text](pages/look-recipes.md) | Draws any three.js scene after a recipe of a few words: woodcut, toy bricks, silent film, stained glass, blueprint, gold. |
| [Animals that stroll, freeze, flee and look back](pages/animal-moods.md) | How animals move when nobody steers them. |
| [A graph of things that inherit from each other](pages/things-that-know.md) | Game things as data: a wolf is an animal and a hunter at once, and gets the parts of both. |
| [Links that have a meaning](pages/typed-links.md) | A small store for links such as fears, eats or opens. |
| [Building with blocks](pages/building-blocks.md) | Everything a building game needs without the drawing: a grid, turning, stairs, doors, what one bumps into, what one can stand on, saving in a short line of text, and plans for whole houses. |
| [Rules of a runner with test players](pages/runner.md) | A complete runner without the drawing: three things to do, patterns that can be combined, hearts and test players of different skill. |
| [Rules of a match three game](pages/match-game.md) | A match three game without the drawing: falling things, special pieces, goals, duels on one board, and players made of rules that say how hard a level is. |
| [Drawing for a match three game](pages/match-drawing.md) | Paints the board of a match game and plays every move, with no picture files. |
| [A world without an end](pages/endless-land.md) | Type a word and get a world: hills, roads, villages and rivers in every direction, worked out when somebody comes near and never stored. |
| [The Loud Lobby: six people talk at once](pages/loud-lobby.md) | Writes a voice chat in which six people plan something, change their minds and interrupt each other, and knows the right answer because it was worked out while writing. |
| [Steps on eleven kinds of ground](pages/ground-steps.md) | Makes footstep sounds by number, for snow, leaves, wood, stone and seven more, with no recordings. |
| [A web game on the home screen, without a network](pages/play-offline.md) | Finds every file a web game needs by following its imports and writes the small program that keeps them on the phone. |
| [Six engines that build and prove levels](pages/level-engines.md) | Six ways to build something step by step: a path finder, a swarm, a grower, a mosaic, a keeper and a boss that chooses among them. |
| [The engine behind the factories](pages/factory-engine.md) | Give it parts, what fits together and a check, and it makes things that are all different and all right. |

### Ideas

| Part | What it is |
|---|---|
| [120 ideas for small games](pages/ideas-120.md) | One hundred and twenty ideas for small games, each with who, where, what one does, what is odd about it and what is different afterwards. |
| [60 formats for films that come back every week](pages/formats-60.md) | Sixty kinds of films that can become a series. |

### Storylines

| Part | What it is |
|---|---|
| [24 short stories in seven beats](pages/storylines-24.md) | Twenty four stories for films of about a minute, each with seconds for every beat. |
| [Storyline factory](pages/storyline-factory.md) | Makes stories of seven beats for films of 45 seconds to 10 minutes. |
| [40 quests in which nobody gets stuck](pages/quests-40.md) | Forty small quests with places, things, doors and helpers, as data a game can read. |

### Tools

| Part | What it is |
|---|---|
| [A shelf that searches and mixes ideas and stories](pages/idea-shelf.md) | Asks the ideas and storylines by any of their parts, mixes parts of old ideas into a new one, and gives a story other names. |
| [From a storyline to a film](pages/story-to-film.md) | Turns a storyline into a small animated film that plays by itself in any browser, in one file. |
| [Border factory](pages/border-factory.md) | Makes frames for pictures, films and paper whose pattern closes at every corner, for any size. |
| [Cover factory](pages/cover-factory.md) | Makes covers for films, posts and shop pages and refuses those whose words cannot be read when the cover is as small as a stamp. |
| [Factory for openings and endings](pages/opening-factory.md) | Plans the first two seconds and the last three of a short film, as a time line and as a page that plays it. |
| [One page of truth](pages/consistency-check.md) | Holds every text about a world against one page of names, places, colors, laws and numbers, and names the line that contradicts it. |
| [Record a page as a film](pages/record-film.md) | Records an animated page picture by picture into an MP4 with even speed on any computer, adds the sound and brings it to a set loudness. |
| [Take the flashes out of a film](pages/calm-flashes.md) | Finds places in a film that flash more than three times a second, which can harm people, and softens exactly those places. |
| [A clean copy for the public](pages/clean-copy.md) | Copies the named files of a private project into a public folder and stops when it finds a key, a mail address or a home folder in them. |
| [Format factory](pages/format-factory.md) | Puts together new kinds of films: what an episode is about, why one stays, from where one looks, who speaks, what viewers answer and what binds the episodes. |
| [Quest factory](pages/quest-factory.md) | Makes quests with two locks, a helper and a turn, and walks through every order in which a player could do them. |
| [Color factory](pages/palette-factory.md) | Makes sets of six colors for a whole world: paper, ink, light, two accents and ground. |
| [Animal factory](pages/creature-factory.md) | Draws animals nobody has seen before, each with a name and a habit. |
| [A factory of your own, without code](pages/own-factory.md) | Write one text file with slots, options and sentences, and it becomes a factory with rules, checks and no copies. |
| [Search many open places at once](pages/scout.md) | One question goes to fifteen places at once: code, packages, papers, data, pictures, sounds, films, answers and talk. |
| [A browser game plays itself and is filmed](pages/walkthrough.md) | A player made of rules plays, the clock of the page stands still between two pictures, and the film comes out smooth on a slow computer, with subtitles. |
| [Which kinds of titles really do better](pages/title-shapes.md) | Takes lists of films with titles, lengths and views, compares each film with the usual one of its own channel, finds what goes together with more views, and tests it on channels it has not looked at. |
| [Written shapes for 21 kinds of game files](pages/schemas.md) | Says whether a data file has the shape its tool expects, in whole sentences: which field is missing, which word is a typing mistake, which entry is wrong. |
| [Keys, fingers and gamepad from one file](pages/controls.md) | One file lists what a player can do. |
| [Saved games that survive](pages/saves.md) | Stores what a player has done in two places in turn, notices damage, brings old versions up to date step by step and never overwrites a newer one. |
| [Conversations in which nobody gets stuck](pages/talk.md) | Conversations with choices as one file. |
| [Prices and earnings, played before they are built](pages/economy.md) | Four kinds of players go through a shop: one always busy, one saving, one spending at once, one calm. |
| [Words of a game in many languages](pages/words.md) | Finds missing sentences, lost names in brackets, missing plural forms and texts too long for their button. |
| [Whose is this, and may I use it](pages/credits.md) | A list of every picture, sound, font and model by others with its terms. |
| [A film on paper, with a clock](pages/shots.md) | A shot list that knows whether there is time to say and to read everything, and whether what is shown early matters later. |
| [Reviews that become repairs](pages/grading.md) | Questions for films, games, pages, pictures, sounds, texts and code, with what a bad, a middling and a good answer look like. |
| [Are two pictures the same?](pages/kit-alike.md) | A small black box that says how different two pictures are, so a change that nobody wanted is seen. |
| [Does the world go on?](pages/kit-endless.md) | A small black box that looks for holes in worlds that are made from a seed. |
| [Does the film flash?](pages/kit-flash.md) | A small black box that says whether a film flashes more often than three times a second. |
| [Do all links lead somewhere?](pages/kit-links.md) | A small black box that finds links in a folder that lead to nothing. |
| [Is the film loud enough?](pages/kit-loud.md) | A small black box that measures loudness and peaks of a film or a sound. |
| [Does the film move?](pages/kit-moves.md) | A small black box that finds black or frozen parts in a film. |
| [Is the text plain?](pages/kit-plain.md) | A small black box that finds big empty words and very long sentences. |
| [Is anything private in it?](pages/kit-private.md) | A small black box that finds keys, mail addresses and home folders before something is published. |
| [Is it quick?](pages/kit-quick.md) | A small black box that measures how long a command takes and compares it with a limit. |
| [Does it give the same answer twice?](pages/kit-same.md) | A small black box that runs a command several times and compares what comes out. |
| [Is there anything in the picture?](pages/kit-sees.md) | A small black box that finds empty and almost empty pictures, such as a page that did not load. |
| [Make a flashing film calm](pages/kit-soften.md) | A small black box that repairs a film that flashes too often and leaves the rest alone. |
| [Is it too heavy?](pages/kit-weighs.md) | A small black box that measures files, pictures and page folders against a limit. |
| [Can the level be won?](pages/kit-winnable.md) | A small black box that lets a test player try a level and says whether it can be finished. |
| [A box of yes or no tools](pages/kit.md) | Fourteen small checks for films, pictures, texts, folders and game levels. |
| [All parts in one container](pages/parts-container.md) | Every part of this collection in one small container: a page to try them, a search, a picture address for every texture, and each part as a folder of its own to take away. |
<!-- end -->

Our animals, their names and the drawings of the games are not part of this. The parts are free under the MIT license.
