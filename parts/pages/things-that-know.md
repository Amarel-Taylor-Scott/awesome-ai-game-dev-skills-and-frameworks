# A graph of things that inherit from each other

Game things as data: a wolf is an animal and a hunter at once, and gets the parts of both. Packs add things or change things from other packs without touching them. Mistakes in the data are named in plain words.

    import {Ontology} from './modules/ontology.mjs'

Take it with everything it needs:

    node parts/parts.mjs take things-that-know my-folder

| | |
|---|---|
| Kind | module |
| Where it lies | [parts/modules/ontology.mjs](../modules/ontology.mjs) |
| Also needs | nothing |
| License | MIT |

- needs: [Links that have a meaning](typed-links.md)

[All parts](../README.md)
