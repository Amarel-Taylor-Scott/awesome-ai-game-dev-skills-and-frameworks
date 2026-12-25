# How a game plays itself and becomes a film

Every walkthrough, trailer and daily clip of our games is made this way. Nobody holds a phone, and nobody records a screen.

```sh
node starter/start.mjs starter/world.json out
python3 frameworks/walkthrough/walkthrough.py out/ride frameworks/walkthrough/plans/ride.json look.jpg look
python3 frameworks/walkthrough/walkthrough.py out/ride frameworks/walkthrough/plans/ride.json ride.mp4 film
```

The first line makes a game. The second gives one sheet with three small pictures of every shot. The third makes the film, and beside it `ride.srt` with the words for the subtitles.

## The five parts

| Part | What it does | File |
|---|---|---|
| **A clock in our hands** | The game asks for the time, and we answer. Between two pictures the world stands still, so the film is smooth on a slow computer | [clock.js](../../frameworks/walkthrough/clock.js) |
| **A player made of rules** | Looks at the game, decides, and moves a finger or presses a key. It never changes the rules | [ride.js](../../frameworks/walkthrough/players/ride.js), [match.js](../../frameworks/walkthrough/players/match.js) |
| **A plan** | A list of shots: play so long without filming, film so long, stop when something has happened | [ride.json](../../frameworks/walkthrough/plans/ride.json), [match.json](../../frameworks/walkthrough/plans/match.json) |
| **A look first** | Three small pictures of each shot. Most faults are visible there, for a small part of the time | `look` |
| **The film** | Picture after picture into ffmpeg | [walkthrough.py](../../frameworks/walkthrough/walkthrough.py) |

## Your own game

1. Write a player. It is asked before every picture and answers with what a person would do:

```js
window.PLAYER = ({k, t, shot}) => {
  const enemy = game.nearest();                       // look at your game
  return {keys: enemy.x < game.me.x ? ['ArrowLeft'] : ['ArrowRight'], say: 'Watch the left side.'};
};
```

It can answer `keys`, or `mouse` and `down`, or `say`. Or it does something by itself and answers nothing.

2. Write a plan. `ready` says when the game has loaded, `start` which buttons to press, `score` what to report at the end, and `until` what ends a shot early, such as a level that is won.
3. `look`, repair, `film`.
4. Let the kit look for flashes, silence and pictures that stand still: `node kit/kit.mjs flash ride.mp4`

## How we film each kind of game

| Game | Who plays | What the camera does |
|---|---|---|
| Runner | tries several plans on a copy of the run and takes the best | behind, low, beside, in front or above, changing slowly within one shot |
| Match game | looks at every swap, counts what would fall, takes the best | stands still. What moves is the board |
| Ride | steers toward a point of the road that lies further away the faster it goes, and brakes before bends | behind and beside, and from above |
| Story world | a list of small tasks: go there, look, dig, curl up, jump | looks for a place with a free line to the hero, and drifts around trees |
| Noisy lobby | nobody. The evening runs, and the film stops to ask a question | stands still, as at a table |

The programs are public: [tools/film](https://github.com/Amarel-Taylor-Scott/teleion-fox-games/tree/main/tools/film) of the games.

## What went wrong, so that it does not for you

- **The finger came down in the wrong place.** Where a thumb first touches means "straight ahead". Ours touched while already steering, and the bike rode beside the road for the whole film. Touch the middle first.
- **The check measured something that did not exist.** It said "0 percent beside the road" while the picture showed grass. Look at the picture before you believe a zero.
- **The camera flew through a mushroom.** Ask whether the line between camera and hero is free, for the whole shot, not only at its start.
- **It still cuts corners.** In our longest try the bike was beside the road for 14 percent of the way, nearly all of it at one sharp crossing. The plan prints that number, so you see it.
- **A perfect player is dull.** Let it react a little late. It should still arrive.
- **White words turned grey.** Soften flashes first, put the words on last.
- **Waiting took longer than filming.** While nobody looks, the picture is not painted. If your game paints on top of old pictures, set `"paint_all": true`.

## What it does not do

It has no sound. Lay music under it with ffmpeg, or see [music-from-code](../../skills/music-from-code/SKILL.md). It films what a browser can show; for Godot, Unity or a console game the five parts stay the same, but the clock is a different one. We tried it with the two starter games.

---
*Written by `node library/library.mjs pages` from [text](../text) and [data](../data). Change those, not this page.*
