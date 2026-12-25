---
name: write-a-good-skill
description: Write an instruction page that a model finds at the right moment and can follow. Use when you explain the same thing to a model for the second time, or when a skill is never picked.
---

# Write a good skill

    node frameworks/schema-check/check.mjs skills/my-skill/SKILL.md skill

1. Do the work once yourself, with the model. The skill is what you had to correct, not what you would tell a beginner.
2. The **description** decides everything. It is all a model sees before it chooses. First what it does, then "Use when", with the words people really say.
3. One page. If it is longer, it is two skills, or the rest belongs into a file that is read only when needed.
4. Commands that can be copied, first. Then the order of the work. Then what goes wrong.
5. Give the reason, not only the rule. With a reason, a model can handle the case you did not think of.
6. Say how one sees that it worked, and what counts as a no.
7. Say what the skill cannot do.
8. Test it with a small model that knows nothing but this page. Where it stumbles, the page is wrong.
9. Read a skill by others whole before you use it, and every script in it. It gets your keys and your files.

What happened to us: a small model followed our guides and made twelve small games on the first try. Then it described things that were not in them. A skill can teach the way. A check has to look at the result.
