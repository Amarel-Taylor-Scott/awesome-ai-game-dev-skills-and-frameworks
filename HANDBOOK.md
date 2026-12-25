# The handbook: from an empty folder to a world with games, a film, covers and a test

Every command on this page is run by a program each time something in this repository changes ([test/handbook.test.mjs](test/handbook.test.mjs)). It runs them in this order, in a fresh copy. If one of them stops working, the check turns red.

You need [Node](https://nodejs.org) 20 or newer. Chapter 11 also needs `ffmpeg`, Python 3 and Playwright. Nothing else, and no account anywhere.

It takes about ten minutes. The example is a harbor at night with a heron who brings the last boat home. Copy it as it is. Change it when it works.

## 1. Get it

```text
git clone https://github.com/Amarel-Taylor-Scott/awesome-ai-game-dev-skills-and-frameworks
cd awesome-ai-game-dev-skills-and-frameworks
```

See what is there:

```sh
node factories/factory.mjs list
node kit/kit.mjs list
```

## 2. One page of truth

Everything comes out of this file: names, colors, places, how people talk. Two people, one thing, one sentence that is always true.

```sh
mkdir -p harbor
cat > harbor/world.json <<'JSON'
{
 "name": "The Last Boat",
 "motto": "Nobody sleeps before the last boat is in.",
 "feeling": "a green lamp at the end of a long pier",
 "object": "a coil of rope",
 "mends": "harbor bell",
 "laws": ["Every boat is waited for", "The lamp is never moved", "A stranger gets the dry blanket"],
 "runner": {"name": "Tilda", "is": "a heron who brings late boats home", "never": ["sleeps before midnight"]},
 "keeper": {"name": "Anselm", "is": "an old otter who keeps the harbor lamp"},
 "neighbors": ["the net mender", "the lighthouse cat", "a boy with one boot", "two arguing gulls"],
 "numbers": {"piers": 3},
 "never": ["Christmas"],
 "colors": {"night": "#10263a", "light": "#ffd98a", "accent": "#e2603c", "paper": "#fdf4e3"},
 "places": [
  {"name": "The Long Pier", "sky": ["#10263a", "#2f6d74"], "ground": ["#1d4650", "#2b6164"]},
  {"name": "Net Street", "sky": ["#2b2148", "#a8576b"], "ground": ["#4a3450", "#7a4a5a"]},
  {"name": "Bell Rock", "sky": ["#0f2036", "#4a5f9a"], "ground": ["#26406a", "#3d5585"]}
 ],
 "asks": ["{who} needs a dry blanket.", "{who} is waiting on the pier.", "{who} heard the bell twice."],
 "goods": [
  {"name": "The dry blanket", "price": 58, "cost": 27},
  {"name": "Tilda on a shirt", "price": 30, "cost": 13},
  {"name": "A mug for the late", "price": 18, "cost": 8.5}
 ],
 "goal": 12000
}
JSON
```

| Field | What it does |
|---|---|
| `runner`, `keeper` | the two people. One moves, one stays |
| `object`, `mends` | what is carried, and what can break |
| `laws` | what is always true. Stories come from somebody who nearly breaks one |
| `numbers`, `never` | what the consistency check watches |
| `places` | each has two colors for the sky and two for the ground |
| `goods`, `goal` | what one could sell, with price and cost, and what should be left after a year. The plan is worked out from these. The numbers here are guesses: ask a print shop for yours |

## 3. Write something, and hold it against the truth

```sh
cat > harbor/letter.txt <<'TXT'
Dear neighbor,

the last boat came in at ten past one. Tilda had seen its lamp before anybody else, and she said nothing, because Anselm was asleep on his chair with the rope in his lap.

We have three piers and one dry blanket. Tonight that was enough.

The harbor
TXT
node factories/factory.mjs check harbor/world.json harbor/letter.txt
node kit/kit.mjs plain harbor/letter.txt
```

It says `nothing contradicts the page of truth` and `yes`. Now a letter with three mistakes. The check has to say no, and the exclamation mark tells the shell that we expect exactly that:

```sh
cat > harbor/wrong.txt <<'TXT'
Tilde ran along all five piers. It was Christmas.
TXT
! node factories/factory.mjs check harbor/world.json harbor/wrong.txt
```

A whole series is held against itself as a list of events. Here the rope is given away before anybody has it:

```sh
cat > harbor/series.json <<'JSON'
[
 {"ep": 1, "who": "Anselm", "does": "take", "what": "the rope"},
 {"ep": 2, "who": "Anselm", "does": "give", "what": "the rope", "to": "Tilda"},
 {"ep": 3, "who": "Tilda", "does": "use", "what": "the rope"}
]
JSON
node factories/factory.mjs check harbor/world.json harbor/series.json
```

## 4. Two games and a brand sheet

```sh
node starter/start.mjs harbor/world.json harbor/out
```

In `harbor/out` there are now `game/` (twelve levels, each one won by a test player before you see it), `ride/` (an endless road from above), `brand.html` and `PLAN.md`. Play them:

```text
python3 -m http.server -d harbor/out 8000
```

Open `http://localhost:8000/game/` and `http://localhost:8000/ride/`.

Is the endless world whole? Is the road dry, does a letter arrive, is it the same place twice?

```sh
node kit/kit.mjs endless "The Last Boat"
```

## 5. A story in seven beats

```sh
node factories/factory.mjs make storylines --n 12 --world harbor/world.json --seconds 60 --out harbor/stories
cat harbor/stories/storylines-1.md
```

What saves somebody was planted early. Between the beats stands "but" and "therefore". Stories need 45 seconds or more; for less, the factory says no and why.

Read them aloud, choose one, and write its sentences again in your own words. The order is the part that works. The words are only a skeleton.

## 6. The first two seconds, and the cover

```sh
cat > harbor/words.json <<'JSON'
{"question": "Who is still out there?", "number": "3 piers, 1 blanket", "secret": "He never told her", "rule": "Never move the lamp", "before": "Before the bell rings", "title": "The Last Boat", "clock": "One hour left", "end": "Would you have waited?", "promise": "Tomorrow the bell rings twice."}
JSON
node factories/factory.mjs make openings --n 8 --world harbor/world.json --words harbor/words.json --out harbor/openings
node factories/factory.mjs make thumbnails --n 9 --size youtube --tag "Episode 1" --world harbor/world.json --words harbor/words.json --out harbor/covers
node factories/factory.mjs make thumbnails --n 9 --size reel --world harbor/world.json --words harbor/words.json --out harbor/covers-tall
```

Open `harbor/openings/index.html` and `harbor/covers/index.html`. To put your own picture on the covers add `--picture`, followed by the address of a PNG with a clear background.

## 7. Borders, for letters, cards and prints

```sh
node factories/factory.mjs make borders --n 6 --w 1275 --h 1650 --motif rope --world harbor/world.json --out harbor/borders
node factories/factory.mjs parts borders
```

Each one is an SVG for any size. The pattern closes at every corner.

## 8. Colors, animals, quests and formats

```sh
node factories/factory.mjs make palettes --n 6 --out harbor/palettes
node factories/factory.mjs make creatures --n 6 --out harbor/creatures
node factories/factory.mjs make quests --n 6 --world harbor/world.json --out harbor/quests
node factories/factory.mjs make formats --n 6 --world harbor/world.json --out harbor/formats
cat harbor/quests/quests-1.md
```

Open the `index.html` in each folder, except for the quests, which are texts. `made.json` beside them holds the same things as data: colors, bodies for the walking rig, steps for a game, time lines for a film.

Every quest was played in every possible order before you see it. Every color set stays apart for the three kinds of color blindness.

## 9. A factory of your own

One text file, no code:

```sh
node factories/factory.mjs new harbor/noises.json
node factories/factory.mjs doctor harbor/noises.json
node factories/factory.mjs make harbor/noises.json --n 6 --out harbor/noises
cat harbor/noises/night-noises-1.md
```

Change the file, then ask the doctor again. It names options that can never be chosen and slots nobody uses.

## 10. Look for something new

```sh
node parts/parts.mjs find "make a tail swing"
node parts/parts.mjs take rig-tail harbor/tail
```

That searches this collection. To search the world outside, fifteen open places at once:

<!-- needs: network -->
```sh
node frameworks/scout/scout.mjs find "canvas animation" --only npm --n 3
```

Without `--only` it asks all of them. Add `--free` to see only what a license allows you to use.

## 11. The film

One file that plays in any browser:

```sh
node factories/film.mjs harbor/stories/made.json harbor/world.json harbor/film.html --question "Would you have waited?"
```

It takes the first story. All animals in it have one simple shape, in the colors of your world, whether they are herons or otters. To draw your own, change the function `animal` in `factories/film.mjs`; everything else stays.

 Every picture is worked out from the time alone, so the same second always looks the same. That makes it possible to turn it into an MP4, 1080 by 1920, with steps on the wooden pier and a quiet chord, both worked out here. The steps are more toy than real; [why, and what to do](skills/sound-of-the-ground/SKILL.md). This needs `ffmpeg` and Playwright:

```text
pip install playwright
playwright install chromium
python3 factories/record.py harbor/film.html harbor/film.mp4 --ground wood
```

A minute of film takes a few minutes. For a first look, four seconds are enough:

<!-- needs: ffmpeg playwright -->
```sh
python3 factories/record.py harbor/film.html harbor/look.mp4 --ground wood --seconds 4 --fps 12
node kit/kit.mjs flash harbor/look.mp4
node kit/kit.mjs loud harbor/look.mp4
node kit/kit.mjs moves harbor/look.mp4
```

The kit says whether something is broken: flashes that can hurt people, sound that is missing or too loud, a picture that stands still. It does not say whether the film is good. For that you need people who are allowed to be strict.

## 12. The game plays itself, on film

A player made of rules drives the ride of chapter 4, and every picture is taken with the clock standing still. First the sheet with three small pictures, then the film with its subtitles:

<!-- needs: ffmpeg playwright -->
```sh
python3 frameworks/walkthrough/walkthrough.py harbor/out/ride frameworks/walkthrough/plans/ride-short.json harbor/walk.jpg look
python3 frameworks/walkthrough/walkthrough.py harbor/out/ride frameworks/walkthrough/plans/ride-short.json harbor/walk.mp4 film
cat harbor/walk.srt
```

That is a small one, four seconds long. `plans/ride.json` and `plans/match.json` are the real ones. How to do it with your own game: [walkthroughs](library/pages/walkthroughs.md).

## 13. What is already known

Before you build something, look whether it is there:

```sh
node library/library.mjs count
node library/library.mjs find "fur"
node library/library.mjs find water --only projects,files --n 5
```

The same as pages to read: [styles](library/pages/styles.md), [ideas](library/pages/ideas.md), [situations](library/pages/situations.md), [games we learned from](library/pages/games.md), [projects](library/pages/projects.md), [profiles](library/pages/people.md), [three.js](library/pages/threejs.md), [rigging](library/pages/rigging.md), [free assets](library/pages/assets.md).

## 14. Does a model understand a noisy group?

First read one lobby yourself, then see how far one gets without understanding anything:

```sh
node frameworks/loud-lobby/run.mjs --show 5 --level 2
node frameworks/loud-lobby/run.mjs --level 2 --n 20
```

To test a model, give the command that asks it. It gets the question on its input and writes the answer. Here a small program takes the place of the model and always gives the same answer, so you see the whole way without an account:

```sh
cat > harbor/stubborn.sh <<'SH'
#!/bin/sh
cat > /dev/null
echo '{"1":"mill","2":"eight","3":"Moth","4":"Moth","5":"mill"}'
SH
chmod +x harbor/stubborn.sh
node frameworks/loud-lobby/run.mjs --level 1 --n 5 --name "the stubborn one" --ask "$PWD/harbor/stubborn.sh"
```

## 15. Before anybody else sees it

```sh
node kit/kit.mjs links harbor/stories
node kit/kit.mjs private harbor
node kit/kit.mjs weighs harbor
node kit/kit.mjs same -- node factories/factory.mjs parts storylines
node kit/kit.mjs judge harbor/letter.txt
```

Every tool ends with 0 for yes, 1 for no and 2 for cannot tell. **A 2 is never a yes.** The tools test themselves with good samples and planted faults:

```sh
node kit/kit.mjs prove plain --dry
node kit/kit.mjs prove links --dry
```

To give away only a part of a private folder, name the files and folders you want to show. The filter copies only those, and copies nothing at all if it finds a key, a home folder or a mail address:

```sh
python3 frameworks/clean-copy/clean_copy.py harbor harbor-public world.json letter.txt stories covers
```

## 16. Make it better

1. Show it to two strict readers who do not know each other's answer. Ask for the place, the reason and the repair, not for a number.
2. Repair the heaviest three. Not all twenty.
3. Put the old and the new version side by side, twice, with the sides changed. Keep the one that wins both times. Ours rejected one of our own improvements that way.
4. Tell the factory what won, and it will prefer what belongs together:

```sh
cat > harbor/votes.jsonl <<'JSONL'
{"choice": {"layout": "left", "hook": "question", "ground": "glow", "letters": "bare", "mark": "none", "tone": "warm"}, "good": true}
{"choice": {"layout": "bottom", "hook": "number", "ground": "plain", "letters": "plate", "mark": "ring", "tone": "pale"}, "good": false}
JSONL
node factories/factory.mjs learn thumbnails harbor/votes.jsonl
```

The votes are kept in `factories/strengths.json`. Delete that file to forget them.

## 17. The plain things a game breaks on

Seven small files, each with a check. Print an example, change it, check it. First how one plays, and in which words:

```sh
S=frameworks/schema-check/check.mjs
node $S example controls > harbor/controls.json
node frameworks/controls/controls.mjs check harbor/controls.json
node frameworks/controls/controls.mjs help harbor/controls.json
node $S example words > harbor/en.json
node frameworks/words/words.mjs pretend harbor/en.json > harbor/pretend.json
node frameworks/words/words.mjs check harbor/en.json harbor/pretend.json || echo "too long for the button: now we know"
```

Then a talk, a shop, and what must never be lost:

```sh
S=frameworks/schema-check/check.mjs
node $S example talk > harbor/talk.json
node frameworks/talk/talk.mjs check harbor/talk.json
node $S example economy > harbor/economy.json
node frameworks/economy/economy.mjs check harbor/economy.json
node frameworks/saves/saves.mjs prove
```

And what is not yours, with thanks:

```sh
node frameworks/schema-check/check.mjs example credits > harbor/credits.json
node frameworks/credits/credits.mjs check harbor/credits.json
node frameworks/credits/credits.mjs page harbor/credits.json > harbor/THANKS.md
```

## 18. A film on paper, and two readers

```sh
node frameworks/schema-check/check.mjs example shots > harbor/shots.json
node frameworks/shots/shots.mjs check harbor/shots.json
node frameworks/shots/shots.mjs board harbor/shots.json harbor/board.svg
node frameworks/shots/shots.mjs subtitles harbor/shots.json > harbor/film.srt
```

When it is made, give the questions to two reviewers who do not know each other, and join their answers. One reviewer alone is a 2, cannot tell:

```sh
node frameworks/grading/grading.mjs ask film-short > harbor/questions.txt
node frameworks/schema-check/check.mjs example review > harbor/review.json
node frameworks/grading/grading.mjs join text harbor/review.json || test $? = 2
```

## 19. Files that fit

Every file in this handbook has a written shape in [schemas/](schemas/README.md). `guess` finds out which one it is:

```sh
node frameworks/schema-check/check.mjs harbor/world.json world
node frameworks/schema-check/check.mjs guess harbor/talk.json
node frameworks/schema-check/check.mjs all
```

## When something does not work

| What you see | What it means |
|---|---|
| `Nothing came through` | the wishes exclude each other. The line says which rule refused most |
| `?` and exit code 2 | a program is missing (often `ffmpeg`), or the tool does not know this kind of file |
| `Your world still needs` | a field is missing in `world.json`. Chapter 2 has all of them |
| `there are no beats` | `film.mjs` wants the `made.json` of the storyline factory |
| Playwright cannot find a browser | `playwright install chromium` |
| A name is reported that is right | add it to `people` in `world.json` |

## Where to go from here

- Every part has a page of its own in [skills/](skills/). Each says when to use it and what went wrong for us.
- For models that work here: [AGENTS.md](AGENTS.md).
- A real family of games made this way: [games.teleionlabs.com](https://games.teleionlabs.com), [source](https://github.com/Amarel-Taylor-Scott/teleion-fox-games).

What this cannot do: know whether something is fun, or moving, or needed. The machines keep out what is broken. The rest is yours.
