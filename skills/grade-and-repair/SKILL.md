---
name: grade-and-repair
description: Let several reviewers judge a film, page, game or text, turn their answers into a list of repairs, and find out whether the new version is really better. Use when something is finished, and before it is published.
---

# Grade and repair

    node frameworks/grading/grading.mjs ask film-short
    node frameworks/grading/grading.mjs join film-short review-1.json review-2.json
    node frameworks/grading/grading.mjs better votes.json

1. Programs come first: is it broken, too loud, does it flash? That is [the kit](../../kit/README.md). Reviewers are for what programs cannot see.
2. Give the questions, not your opinion. `ask` prints them, with what a 1, a 3 and a 5 look like.
3. A score without a place and a reason does not count. Neither does a score for sound from somebody who cannot hear.
4. Two reviewers of the same family make the same mistakes. Ready needs two families, for example two makers of models, or one and a person.
5. Repair the three heaviest faults, not all twenty.
6. Then show old and new side by side and ask which one is better. **Ask twice, with the sides changed.** Who says "the second one" both times has told you about the side, not about the work.
7. Test your reviewers: give them something with a planted fault. Who never finds one has no vote.

What happened to us:
- One of our own improvements lost against the old version in both orders. The points had gone up. We kept the old one.
- One number in a check said 0 faults for a whole evening. It read a field that did not exist. A check that has never said no is not a check.

Points are for sorting. They are not the opinion of the people you make it for.
