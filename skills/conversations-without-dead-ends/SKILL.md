---
name: conversations-without-dead-ends
description: Write conversations with choices and prove that every way through them ends somewhere. Use for characters who talk, help lines, tutorials and stories with choices.
---

# Conversations without dead ends

    node frameworks/schema-check/check.mjs example talk > talk.json
    node frameworks/talk/talk.mjs check talk.json
    node frameworks/talk/talk.mjs play talk.json
    node frameworks/talk/talk.mjs map talk.json

1. Know the ending before the first line. Then ask what the player has to learn to get there.
2. Two or three answers. Each is something a person would say, and each leads to something different, even if it is only one sentence.
3. What the player has learned is a word in `gives`. An answer that needs it has it in `needs`. The answer it replaces has it in `without`.
4. Let the check have every possible talk. It finds answers nobody can ever choose, circles without an ending, and moments in which there is nothing to say.
5. Then play it aloud with somebody else. The check knows whether a talk ends. It does not know whether anybody would say that.
6. Under 22 words a line. People click through long ones.

A good trick: one answer that lets the player leave at any time, with an ending of its own. "Tomorrow is a good day for boats."
