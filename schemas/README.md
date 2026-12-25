# Schemas

The shape of every data file in this collection, as [JSON Schema 2020-12](https://json-schema.org). Each works with any checker, or with ours, which needs nothing installed and answers in sentences:

    node frameworks/schema-check/check.mjs starter/world.json world
    node frameworks/schema-check/check.mjs guess my.json
    node frameworks/schema-check/check.mjs example talk > my-talk.json

To get help while typing, put `"$schema"` with the path of the schema into the first line of your file. Most editors understand it.

| Schema | What it describes | Read by |
|---|---|---|
| [comparison](#comparison) | Votes about two versions, asked in both orders. | [grading.mjs](../frameworks/grading/grading.mjs) |
| [controls](#controls) | What a player can do, and with which key, finger or button. | [controls.mjs](../frameworks/controls/controls.mjs) |
| [credits](#credits) | Every picture, sound, model and font by others, and its terms. | [credits.mjs](../frameworks/credits/credits.mjs) |
| [economy](#economy) | What a player earns, what things cost, and what must never happen. | [economy.mjs](../frameworks/economy/economy.mjs) |
| [factory](#factory) | A generator without code: slots, options, sentences and rules. | [own.mjs](../factories/own.mjs) |
| [format](#format) | What every episode of a series is made of. | [shelf.mjs](../parts/stories/shelf.mjs) |
| [idea](#idea) | An idea made only of things that exist. | [shelf.mjs](../parts/stories/shelf.mjs) |
| [look](#look) | One drawing style for any three.js scene. | [recipes.mjs](../parts/looks/recipes.mjs) |
| [part](#part) | One thing one can take out of the container and use alone. | [parts.mjs](../parts/parts.mjs) |
| [quest](#quest) | Steps with places, things and doors, as a game can read them. | [shelf.mjs](../parts/stories/shelf.mjs) |
| [review](#review) | What one reviewer found, with places and reasons. | [grading.mjs](../frameworks/grading/grading.mjs) |
| [rubric](#rubric) | What a reviewer is asked about one kind of work. | [grading.mjs](../frameworks/grading/grading.mjs) |
| [save](#save) | What the save framework writes: a version, a counter, a fingerprint and your data. | [saves.mjs](../frameworks/saves/saves.mjs) |
| [shots](#shots) | A film before it is made: what one sees, hears and why. | [shots.mjs](../frameworks/shots/shots.mjs) |
| [skill](#skill) | A SKILL.md: front matter and text. The checker reads the .md file itself. | [check.mjs](../frameworks/schema-check/check.mjs) |
| [storyline](#storyline) | A story in seven beats, with seconds. | [shelf.mjs](../parts/stories/shelf.mjs) |
| [talk](#talk) | Who says what, what one can answer, and where it leads. | [talk.mjs](../frameworks/talk/talk.mjs) |
| [vote](#vote) | One thing a factory made, and whether it was good. One a line, in a .jsonl file. | [engine.mjs](../factories/engine.mjs) |
| [walkthrough](#walkthrough) | Which moments of a game that plays itself are filmed. | [walkthrough.py](../frameworks/walkthrough/walkthrough.py) |
| [words](#words) | All words of a game in one language, by name. | [words.mjs](../frameworks/words/words.mjs) |
| [world](#world) | A small world in one file: who lives there, what holds, which colors, what is for sale. | [start.mjs](../starter/start.mjs), [consistency.mjs](../factories/consistency.mjs) |

## comparison

Votes about two versions, asked in both orders. [The schema](comparison.schema.json), [an example](examples/comparison.json).

| Field | | What it is |
|---|---|---|
| `work` | string | What is compared. |
| `old` | string | The old version. |
| `new` | string | The new version. |
| `votes` | list of object | The answers. |

## controls

What a player can do, and with which key, finger or button. [The schema](controls.schema.json), [an example](examples/controls.json).

| Field | | What it is |
|---|---|---|
| `actions` | object | Everything a player can do. |

## credits

Every picture, sound, model and font by others, and its terms. [The schema](credits.schema.json), [an example](examples/credits.json).

| Field | | What it is |
|---|---|---|
| `project` | string | Your project. |
| `sold` | true or false | Is money earned with it? Advertising counts. |
| `ours` (may be left out) | list of string | Files or folders made by you, seen from this file. |
| `things` | list of object | The things. |

## economy

What a player earns, what things cost, and what must never happen. [The schema](economy.schema.json), [an example](examples/economy.json).

| Field | | What it is |
|---|---|---|
| `title` | string | Its title. |
| `minutes` | number | How long to play it through. |
| `have` (may be left out) | object | What one begins with. |
| `earn` | list of object | Ways to earn. |
| `buy` | list of object | Things to buy. |
| `limits` (may be left out) | object | What must hold for every player. |

## factory

A generator without code: slots, options, sentences and rules. [The schema](factory.schema.json), [an example](examples/factory.json).

| Field | | What it is |
|---|---|---|
| `id` | string | Its name in one word. |
| `about` (may be left out) | string | What it makes. |
| `parts` | object | Slots, and in each at least two options. |
| `title` (may be left out) | string | The title, with {slots}. |
| `lines` | list of string | The sentences, with {slots}. |
| `rules` (may be left out) | object | What must not pass. |

## format

What every episode of a series is made of. [The schema](format.schema.json), [an example](examples/format.json).

| Field | | What it is |
|---|---|---|
| `id` | whole number | Its number. |
| `choice` (may be left out) | object | What the factory chose. |
| `name` | string | The name of the series. |
| `one` | string | What an episode is, in a sentence. |
| `seconds` | number | How long. |
| `beats` | list of object | What happens when. |
| `first` (may be left out) | list of string | The first episodes. |
| `ask` (may be left out) | string | What viewers can answer. Empty if nothing is asked. |
| `next` (may be left out) | string | What binds the episodes. |

## idea

An idea made only of things that exist. [The schema](idea.schema.json), [an example](examples/idea.json).

| Field | | What it is |
|---|---|---|
| `id` | whole number | Its number. |
| `name` | string | Its name. |
| `happens` | string | What one does, in one or two sentences. |
| `who` | string | The animal. |
| `where` | string | The place. |
| `play` | string | The kind of play. |
| `verb` (may be left out) | string | What the hands do. |
| `twist` (may be left out) | string | The one thing that is different. |
| `after` (may be left out) | string | What stays in the world. |

## look

One drawing style for any three.js scene. [The schema](look.schema.json), [an example](examples/look.json).

| Field | | What it is |
|---|---|---|
| `id` | string | Its name in one word. |
| `name` | string | What people call it. |
| `what` | string | One sentence: what one sees. |
| `group` | string | Which family it belongs to. |
| `look` | object | The recipe. parts/looks/BOOK.md explains the words, and compile(look).leaves names unknown ones. |

## part

One thing one can take out of the container and use alone. [The schema](part.schema.json), [an example](examples/part.json).

| Field | | What it is |
|---|---|---|
| `id` | string | Its name in one word. |
| `kind` | `texture`, `module`, `rig`, `idea`, `storyline`, `tool` | What sort of thing. |
| `title` | string | What it is. |
| `files` | list of string | The files, seen from the top of the collection. |
| `folder` (may be left out) | string | The folder, if it is more than one file. |
| `use` | string | The line one copies to use it. |
| `text` | string | What it does and what it does not. |
| `asked` | list of string | How people ask for it. |
| `needs` (may be left out) | list of string | What has to be installed. |
| `licence` | string | Under which terms. |
| `links` (may be left out) | list of list of string | Other parts it belongs to, and how. |
| `names` (may be left out) | list of string | Other names for it. |
| `attributes` (may be left out) | object | Facts to filter by. |
| `page` (may be left out) | string | Its page. |

## quest

Steps with places, things and doors, as a game can read them. [The schema](quest.schema.json), [an example](examples/quest.json).

| Field | | What it is |
|---|---|---|
| `id` | whole number | Its number. |
| `choice` (may be left out) | object | What the factory chose. |
| `title` | string | Its title. |
| `steps` | list of object | What can be done, after what, with what. |
| `ways` (may be left out) | whole number | In how many orders one can do it. |

## review

What one reviewer found, with places and reasons. [The schema](review.schema.json), [an example](examples/review.json).

| Field | | What it is |
|---|---|---|
| `work` | string | What was judged. |
| `rubric` | string | With which questions. |
| `version` (may be left out) | whole number | Which version of them. |
| `by` | object | Who. |
| `scores` | object | One answer a question. |
| `stops` (may be left out) | list of string | What must not go out like this. |
| `faults` (may be left out) | list of object | What is wrong. |
| `keep` (may be left out) | string | The one thing that has to stay. |

## rubric

What a reviewer is asked about one kind of work. [The schema](rubric.schema.json), [an example](examples/rubric.json).

| Field | | What it is |
|---|---|---|
| `id` | string | Its name in one word. |
| `version` | whole number | Goes up when a question changes. Old scores are not comparable. |
| `title` | string | What is judged. |
| `gates` (may be left out) | list of string | Checks by a program that come first. |
| `criteria` | list of object | The questions. |
| `stops` (may be left out) | list of string | What ends it at once, however good the rest is. |
| `how` (may be left out) | string | How to look. |

## save

What the save framework writes: a version, a counter, a fingerprint and your data. [The schema](save.schema.json), [an example](examples/save.json).

| Field | | What it is |
|---|---|---|
| `v` | whole number | Version of the shape of your data. |
| `n` | whole number | Goes up with every save. The highest whole one wins. |
| `at` (may be left out) | string | When. |
| `sum` | string | Fingerprint of the data, to notice damage. No protection against cheating. |
| `data` | object or list | Your game. |

## shots

A film before it is made: what one sees, hears and why. [The schema](shots.schema.json), [an example](examples/shots.json).

| Field | | What it is |
|---|---|---|
| `title` | string | Its title. |
| `size` (may be left out) | list of whole number | Width and height. |
| `seconds` (may be left out) | list of number | Shortest and longest length. |
| `player` (may be left out) | string | For a film of a game: the file with the player. |
| `ready` (may be left out) | string | For a film of a game: JavaScript that is true once it has loaded. |
| `shots` | list of object | The shots, in order. |

## skill

A SKILL.md: front matter and text. The checker reads the .md file itself. [The schema](skill.schema.json).

| Field | | What it is |
|---|---|---|
| `name` | string | Small letters and hyphens, the same as the folder. |
| `description` | string | What it does and when to use it. This is all a model sees before it decides. |
| `license` (may be left out) | string | Terms, if they differ. |
| `text` | string | The skill itself. Ours stay under one page. |

## storyline

A story in seven beats, with seconds. [The schema](storyline.schema.json), [an example](examples/storyline.json).

| Field | | What it is |
|---|---|---|
| `id` | whole number | Its number. |
| `choice` (may be left out) | object | What the factory chose. |
| `beats` | list of object | The beats, in order. |

## talk

Who says what, what one can answer, and where it leads. [The schema](talk.schema.json), [an example](examples/talk.json).

| Field | | What it is |
|---|---|---|
| `title` | string | Its title. |
| `start` | string | The first line. |
| `has` (may be left out) | list of string | What the player knows or carries at the beginning. |
| `longest` (may be left out) | whole number | Most words in one line. 30 if left out. |
| `lines` | object | All lines, by name. |

## vote

One thing a factory made, and whether it was good. One a line, in a .jsonl file. [The schema](vote.schema.json), [an example](examples/vote.json).

| Field | | What it is |
|---|---|---|
| `choice` | object | What was chosen in each slot. |
| `good` | true or false | Was it good? |

## walkthrough

Which moments of a game that plays itself are filmed. [The schema](walkthrough.schema.json), [an example](examples/walkthrough.json).

| Field | | What it is |
|---|---|---|
| `size` (may be left out) | list of whole number | Width and height of the film. |
| `fps` (may be left out) | whole number | Pictures a second. |
| `scale` (may be left out) | number | How much bigger the film is than the page. |
| `player` | string | The file with the player, seen from the plan. |
| `ready` (may be left out) | string | A line of JavaScript that is true once the game has loaded. |
| `start` (may be left out) | list of string | Buttons to press first, as CSS selectors. |
| `score` (may be left out) | string | A line of JavaScript for the report. |
| `seed` (may be left out) | whole number | Chance with a fixed beginning. |
| `canvas` (may be left out) | string | Take the picture from this canvas. Faster. |
| `paint_all` (may be left out) | true or false | True if the game paints over old pictures. |
| `browser` (may be left out) | list of string | Other options for the browser. |
| `shots` | list of object | The shots, in order. |

## words

All words of a game in one language, by name. [The schema](words.schema.json), [an example](examples/words.json).

| Field | | What it is |
|---|---|---|
| `language` | string | The language, as in en or pt-BR. |
| `name` (may be left out) | string | What the language calls itself. |
| `most` (may be left out) | object | The most letters that fit, by name. Only in the first language. |
| `words` | object | The words. {name} is filled in by the game. Plurals are an object with one, few, many, other. |

## world

A small world in one file: who lives there, what holds, which colors, what is for sale. [The schema](world.schema.json), [an example](examples/world.json).

| Field | | What it is |
|---|---|---|
| `name` | string | What the world is called. |
| `motto` | string | One sentence people could wear on a shirt. |
| `feeling` | string | What it feels like, as a picture: "a warm window in a cold street". |
| `object` | string | One thing everybody recognizes it by. |
| `laws` (may be left out) | list of string | What is never broken in any story. |
| `runner` | object | Who goes out. |
| `keeper` | object | Who stays and waits. |
| `neighbors` | list of string | The others, as they are called. |
| `colors` | object | Four colors for everything. |
| `places` | list of object | Places, each with the colors of its sky and ground. |
| `asks` (may be left out) | list of string | Sentences for errands, with {who} and {what}. |
| `goods` | list of object | First things to sell, with price and cost. |
| `goal` | number | What should be left after one year. |
| `people` (may be left out) | list of string | More names that are right, so the consistency check does not report them. |
