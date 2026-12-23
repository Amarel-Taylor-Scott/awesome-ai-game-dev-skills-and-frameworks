# kit

Small black boxes that answer **yes, no or cannot tell**, and one number. Node 20, nothing to install. Tools for films, sounds and pictures need `ffmpeg`.

    node kit/kit.mjs list
    node kit/kit.mjs judge SOMETHING
    node kit/kit.mjs prove
    node kit/kit.mjs way film calm
    node kit/kit.mjs graph --mermaid

Exit codes: 0 yes, 1 no, 2 cannot tell. `--json` for machines.

## A new tool

One file in `tools/`, with:

| It exports | Meaning |
|---|---|
| `about`, `takes`, `asks`, `unit` | what it finds, what it is given, the quality it measures, the unit of its number |
| `needs` | programs that must be there |
| `run(args, options)` | returns `yes(value, unit)`, `no(why, value, unit)` or `dunno(why)` |
| `samples(folder)` | `{good: [...], bad: [...]}`: at least three of each |

A repair also says `repairs` (the quality) and `gives` (what comes out).

Strength is the lower end of what the samples allow us to believe (Wilson, one side, 90 in 100). It is about the samples, not about the world.
