# 325 looks, each one a small text

Draws any three.js scene after a recipe of a few words: woodcut, toy bricks, silent film, stained glass, blueprint, gold. The recipe is data, so a program or a language model can write new ones. Sizes follow the height of the picture, so a phone and a cinema get the same look. Moving film flicker stays far below what can harm people.

    import {Recipe} from './looks/recipes.mjs'; const look=new Recipe(renderer).set({sat:0,hatch:{f:6,n:3,c:'#222'}}); look.render(scene,camera,time)

Take it with everything it needs:

    node parts/parts.mjs take look-recipes my-folder

| | |
|---|---|
| Kind | module |
| Where it lies | [parts/looks/recipes.mjs](../looks/recipes.mjs) |
| Also needs | three |
| License | MIT |

- works with: [Looks: one 3D scene in seventeen art styles](looks.md)

[All parts](../README.md)
