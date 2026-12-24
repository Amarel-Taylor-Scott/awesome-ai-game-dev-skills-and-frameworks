---
name: test-with-a-lobby
description: Test whether a language model can follow a noisy group conversation in which plans change, people interrupt, leave, report wrongly and try to trick it. Use when an assistant has to read chats, meetings or calls, or when you need a test whose right answers are certain.
---

# Loud Lobby

    node frameworks/loud-lobby/run.mjs --show 5 --level 3      # read one yourself first
    node frameworks/loud-lobby/run.mjs --level 3 --n 20 --ask "YOUR COMMAND"

The command gets the question on its input and writes the answer. Any model fits.

1. **The truth comes first.** A program decides what is agreed and writes the talk around it. Nobody has to judge the answers.
2. A second solver reads only the text. Both agree on 1,600 lobbies. That found nothing wrong in the code, but reading one lobby aloud found a rule that could be read in two ways.
3. Three players without understanding are always tested too: last word heard, said most often, first captain only. If one of them does well, the test is bad. On level 1 one of them does, so level 1 is only for warming up.
4. Kinds of question: agreed, never said, captain, first word, and what somebody knows who was out of the room.
5. Count whole lobbies as well. One wrong meeting place is enough to stand alone at the mill.
6. **Read the mistakes before you believe them.** Many of our first wrong answers came from one unclear rule and one unclear question, not from the model. We repaired both and asked again.
7. Never shuffle by sorting with a coin. Each engine does it differently, and the same seed is another lobby.
8. Few tries are few. The runner prints a careful lower end beside every result.

It is text only. Real voice chat is harder: people overlap, and nobody writes "...".
