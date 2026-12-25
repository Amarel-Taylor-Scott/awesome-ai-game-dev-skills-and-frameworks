---
name: words-in-many-languages
description: Bring the words of a game into other languages without broken sentences, wrong plurals or cut off buttons. Use before the first translation and at every release after it.
---

# Words in many languages

    node frameworks/words/words.mjs pretend en.json > xx.json
    node frameworks/words/words.mjs check en.json de.json pl.json
    node frameworks/words/words.mjs missing en.json de.json

1. No words in the code. All of them in one file, each with a name.
2. Whole sentences. "You have" + 3 + "fish" cannot be translated. `{n} fish` can.
3. Try the **pretend** language first. It is a third longer and full of accents. What is cut off there will be cut off in German. What stays plain is still in the code.
4. Plurals are different everywhere: English has two forms, Polish has four, Japanese one. The check asks for exactly those the language has.
5. Say how many letters fit, in `most`, for buttons.
6. Tell the translator who speaks to whom. "You" is three different words in many languages.
7. A model can make the first version. Somebody who grew up with the language reads it in the game, not in the file.

The check finds what is missing or broken. It does not know whether a translation is right, and we have not had ours read by native speakers.
