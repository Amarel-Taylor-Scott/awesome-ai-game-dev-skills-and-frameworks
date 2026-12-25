# 325 looks

One scene, 325 small texts. Each recipe is a line in [recipes.json](recipes.json). [recipes.mjs](recipes.mjs) draws any three.js scene that way.

    import {Recipe} from './recipes.mjs'
    const look = new Recipe(renderer).set({"sat":0,"duo":["#0e2a5a","#6a93c8","#f4f6f4"],"paper":{"k":0.35}})
    look.render(scene, camera, seconds)

Try them: `node parts/parts.mjs serve`, then type a name into the second field.

The pictures below were drawn by a test page, all in one run. None came out empty. Four recipes for old 3D consoles and for blocks ask for changes to the model itself; here they show only their colors.

## Cartoon

![25 looks: cartoon](book/cartoon.jpg)

| Name | What it is | Recipe |
|---|---|---|
| Saturday morning cel | Bold black lines, two flat tones, loud colors. | `saturday-morning-cel` |
| Soft evening anime | Thin colored lines, violet shadows, a little glow. | `soft-evening-anime` |
| Anime noon | Hard white light, deep blue shadows, crisp thin lines. | `anime-noon` |
| Rubber hose 1930 | Black and white, thick lines, dust and a square screen. | `rubber-hose-1930` |
| Rubber hose in color | The same wobble, printed in faded two color stock. | `rubber-hose-in-color` |
| Painted storybook cel | Cartoon figures over soft gouache. | `painted-storybook-cel` |
| Television cartoon 1962 | Few colors, thick lines, few drawings a second. | `television-cartoon-1962` |
| No lines | Shapes only, no outline anywhere. | `no-lines` |
| Pastel no lines | Milky shapes in ice cream colors. | `pastel-no-lines` |
| Thick marker cartoon | Lines like a fat felt pen. | `thick-marker-cartoon` |
| White outline sticker | Every figure cut out like a sticker. | `white-outline-sticker` |
| Ink spill cartoon | Wild wobbling lines that never stay still. | `ink-spill-cartoon` |
| Double line sketch cel | Two loose pencil lines around flat color. | `double-line-sketch-cel` |
| Clear line album | Even thin black lines, flat colors, no shadows. | `clear-line-album` |
| Sunday comic | Clear line with printed dots in the shadows. | `sunday-comic` |
| Graphic night | Only three blues and one warm light. | `graphic-night` |
| Candy flat | Sweet shop colors, no shadows at all. | `candy-flat` |
| Eastern block cartoon | Dull ochres, rough lines, coarse paper. | `eastern-block-cartoon` |
| Heavy metal cel | Hard rim light, black shadows, sharp lines. | `heavy-metal-cel` |
| Mecha manual | Cool grays and orange accents, hairlines. | `mecha-manual` |
| Bedtime cel | Low light, blurred edges, dark blue lines. | `bedtime-cel` |
| Watercolor cel | Cartoon line filled with wet paint. | `watercolor-cel` |
| Color hold lines | Each outline takes the color of its shape. | `color-hold-lines` |
| Red line animatic | A rough red pencil test on white. | `red-line-animatic` |
| Blue pencil animatic | The same test in animator blue. | `blue-pencil-animatic` |

## Puppets and models

![29 looks: puppets and models](book/puppets-and-models.jpg)

| Name | What it is | Recipe |
|---|---|---|
| Clay, on twos | Soft clay with finger marks, twelve pictures a second. | `clay-on-twos` |
| Thumbprint clay | Rough clay, every surface pressed by hand. | `thumbprint-clay` |
| Smooth plasticine | Shiny modelling clay in primary colors. | `smooth-plasticine` |
| Felt puppets | Woolly surfaces and soft light. | `felt-puppets` |
| Needle felt | Extra fuzz, pale colors, tiny set. | `needle-felt` |
| Wooden toys | Turned wood with paint worn thin. | `wooden-toys` |
| Unpainted wood | Everything carved from one pale timber. | `unpainted-wood` |
| White porcelain | Glazed white figures with gray shadows. | `white-porcelain` |
| Blue and white porcelain | White glaze, all colors turned cobalt. | `blue-and-white-porcelain` |
| Celadon | Pale green glaze with fine cracks. | `celadon` |
| Polished bronze | The whole world cast in warm metal. | `polished-bronze` |
| Old copper | Green patina with dark hollows. | `old-copper` |
| Silver coin | Everybody struck like a coin. | `silver-coin` |
| Solid gold | Warm metal, bright edges. | `solid-gold` |
| Chrome | Mirror metal that shows the set around it. | `chrome` |
| Brushed steel | Cool matte metal. | `brushed-steel` |
| White marble | Statues in cold side light. | `white-marble` |
| Black marble | Dark polished stone, thin highlights. | `black-marble` |
| Sandstone relief | A temple wall in raking light. | `sandstone-relief` |
| Milk chocolate | Edible, glossy, brown. | `milk-chocolate` |
| Ice sculpture | Clear blue ice with white edges. | `ice-sculpture` |
| Candle wax | Soft warm wax that seems to glow. | `candle-wax` |
| Balloon animals | Tight shiny rubber. | `balloon-animals` |
| Folded paper | Flat faces and sharp folds. | `folded-paper` |
| Cut crystal | Hard glass facets. | `cut-crystal` |
| Cardboard set | Brown card, visible edges. | `cardboard-set` |
| Dollhouse miniature | A tiny world through a macro lens. | `dollhouse-miniature` |
| Soap | Pale, smooth, slightly see-through. | `soap` |
| Snow globe | A round picture in cold bright light. | `snow-globe` |

## Paper

![14 looks: paper](book/paper.jpg)

| Name | What it is | Recipe |
|---|---|---|
| Paper cut, layered | Colored card with real shadows between the layers. | `paper-cut-layered` |
| Paper cut, night blue | Midnight papers and one lamp. | `paper-cut-night-blue` |
| Paper cut, kraft and white | Brown paper with white card on top. | `paper-cut-kraft-and-white` |
| Paper cut, scandinavian | Muted greens, mustard, off white. | `paper-cut-scandinavian` |
| Tissue paper collage | Thin colored sheets that overlap. | `tissue-paper-collage` |
| Torn magazine | Rough edges and printed dots. | `torn-magazine` |
| Shadow theatre | Black figures on a warm sheet. | `shadow-theatre` |
| Silhouette film in color | Lace black shapes on dyed sky. | `silhouette-film-in-color` |
| Pop-up book | Stiff card, bright print, deep shadows. | `pop-up-book` |
| Old map | Brown ink on stained paper. | `old-map` |
| Travel sketchbook | Loose ink line and a quick wash. | `travel-sketchbook` |
| Notebook doodle | Blue ballpoint on squared paper. | `notebook-doodle` |
| Rubber stamp | One ink, uneven pressure. | `rubber-stamp` |
| Postage stamp | Tiny engraved lines and a white border. | `postage-stamp` |

## Pencil and pen

![29 looks: pencil and pen](book/pencil-and-pen.jpg)

| Name | What it is | Recipe |
|---|---|---|
| Soft pencil | Gray graphite with visible strokes. | `soft-pencil` |
| Hard pencil | Fine pale lines, much white paper. | `hard-pencil` |
| Colored pencils | Strokes of color with paper showing through. | `colored-pencils` |
| Wax crayon | Thick waxy color, a child's hand. | `wax-crayon` |
| Charcoal | Black dust, smudged edges. | `charcoal` |
| Charcoal and white chalk | Gray paper, black shadows, white lights. | `charcoal-and-white-chalk` |
| Red chalk | Warm sanguine on cream. | `red-chalk` |
| Blue ballpoint | Dense blue hatching. | `blue-ballpoint` |
| Fountain pen | Clean black hatching on white. | `fountain-pen` |
| Curved hatching | Lines that follow the form. | `curved-hatching` |
| Dip pen on brown paper | Dark ink with white highlights. | `dip-pen-on-brown-paper` |
| Brush and ink | Fat to thin black strokes. | `brush-and-ink` |
| Ink and wash | Black line, wet grays. | `ink-and-wash` |
| Mountain ink scroll | Mist, few strokes, much empty paper. | `mountain-ink-scroll` |
| Ink with one red | Black ink, only red keeps its color. | `ink-with-one-red` |
| Scratchboard | White scratches on black. | `scratchboard` |
| Architect's pen | Even lines, pale shadows, a grid. | `architect-s-pen` |
| Blueprint | White lines on blue. | `blueprint` |
| Whiteprint | Blue lines on pale paper. | `whiteprint` |
| Patent drawing | Thin black lines on yellowed paper. | `patent-drawing` |
| Chalk on blackboard | Dusty white lines on dark green. | `chalk-on-blackboard` |
| Colored chalk | Pastel dust on black slate. | `colored-chalk` |
| Soft pastels | Rubbed powder colors. | `soft-pastels` |
| Marker rendering | Designer markers, streaks and hard edges. | `marker-rendering` |
| Manga page | Black lines and gray dots. | `manga-page` |
| Manga at night | Black sky, white lines, dots in between. | `manga-at-night` |
| Speed manga | Slanted line tone, heavy ink. | `speed-manga` |
| Dotted ink | Built only from dots. | `dotted-ink` |
| Blue dots | The same in one blue. | `blue-dots` |

## Old prints

![19 looks: old prints](book/old-prints.jpg)

| Name | What it is | Recipe |
|---|---|---|
| Woodcut | Black blocks cut with a broad gouge. | `woodcut` |
| Woodcut in two colors | Black key block and one orange. | `woodcut-in-two-colors` |
| Linocut | Clean cut shapes, small slips of the knife. | `linocut` |
| Linocut, three inks | Teal, coral and cream. | `linocut-three-inks` |
| Wood engraving | Fine white lines cut into black. | `wood-engraving` |
| Copper engraving | Swelling parallel lines. | `copper-engraving` |
| Banknote | Green guilloche lines. | `banknote` |
| Etching | Scratchy lines and plate tone. | `etching` |
| Aquatint | Grainy grays without lines. | `aquatint` |
| Mezzotint | Velvet black, light scraped out. | `mezzotint` |
| Lithograph poster | Greasy crayon, three flat inks. | `lithograph-poster` |
| Japanese print, day | Flat color, soft bands, brown lines. | `japanese-print-day` |
| Japanese print, rain at night | Prussian blue and lantern yellow. | `japanese-print-rain-at-night` |
| Letterpress | Heavy type black pressed into cotton. | `letterpress` |
| Cyanotype | Sun print, white on blue. | `cyanotype` |
| Van Dyke brown | Brown sun print with brushed edges. | `van-dyke-brown` |
| Matchbox label | Three rough inks, slightly out of place. | `matchbox-label` |
| Fruit crate label | Airbrushed, sunny, thick outline. | `fruit-crate-label` |
| Botanical plate | Hand colored engraving. | `botanical-plate` |

## Riso and screen print

![36 looks: riso and screen print](book/riso-and-screen-print.jpg)

| Name | What it is | Recipe |
|---|---|---|
| Blue and coral riso | Soft soy inks printed one after the other, never quite in place. | `blue-and-coral-riso` |
| Teal and orange riso | Soft soy inks printed one after the other, never quite in place. | `teal-and-orange-riso` |
| Pink and navy riso | Soft soy inks printed one after the other, never quite in place. | `pink-and-navy-riso` |
| Green and yellow riso | Soft soy inks printed one after the other, never quite in place. | `green-and-yellow-riso` |
| Black and red riso | Soft soy inks printed one after the other, never quite in place. | `black-and-red-riso` |
| Purple and mint riso | Soft soy inks printed one after the other, never quite in place. | `purple-and-mint-riso` |
| Brown and sky riso | Soft soy inks printed one after the other, never quite in place. | `brown-and-sky-riso` |
| Three ink riso | Soft soy inks printed one after the other, never quite in place. | `three-ink-riso` |
| Fluorescent riso | Soft soy inks printed one after the other, never quite in place. | `fluorescent-riso` |
| Forest riso | Soft soy inks printed one after the other, never quite in place. | `forest-riso` |
| Constructivist poster | A poster in 3 flat inks. | `constructivist-poster` |
| Bauhaus primaries | A poster in 5 flat inks. | `bauhaus-primaries` |
| Spanish bullring poster | A poster in 5 flat inks. | `spanish-bullring-poster` |
| Alpine travel poster | A poster in 7 flat inks. | `alpine-travel-poster` |
| Riviera travel poster | A poster in 7 flat inks. | `riviera-travel-poster` |
| National park poster | A poster in 7 flat inks. | `national-park-poster` |
| Desert modern | A poster in 6 flat inks. | `desert-modern` |
| Tokyo drugstore | A poster in 6 flat inks. | `tokyo-drugstore` |
| Sixties orange kitchen | A poster in 6 flat inks. | `sixties-orange-kitchen` |
| Memphis eighties | A poster in 6 flat inks. | `memphis-eighties` |
| Cold war civil defense | A poster in 5 flat inks. | `cold-war-civil-defense` |
| Propaganda red dawn | A poster in 5 flat inks. | `propaganda-red-dawn` |
| Four color comic 1950 | Coarse dots, wrong register, yellowed paper. | `four-color-comic-1950` |
| Giant dots | Pop art: dots as big as eyes. | `giant-dots` |
| Newspaper photo | Black dots on gray paper. | `newspaper-photo` |
| Color newspaper | Cheap ink on cheap paper. | `color-newspaper` |
| Line screen portrait | One spiral of lines makes the picture. | `line-screen-portrait` |
| Cross screen | Woven dark lines. | `cross-screen` |
| Diamond screen | Small diamonds, dark blue. | `diamond-screen` |
| Ring screen | Small rings instead of dots. | `ring-screen` |
| Photocopy zine | Pure black, dirt and high contrast. | `photocopy-zine` |
| Mimeograph | Purple school copies. | `mimeograph` |
| Receipt printer | Black points on thermal paper. | `receipt-printer` |
| Fax | Streaks and hard dither. | `fax` |
| Op art | Lines swell with light. | `op-art` |
| Psychedelic sixties | Bands of wild color. | `psychedelic-sixties` |

## Painting

![31 looks: painting](book/painting.jpg)

| Name | What it is | Recipe |
|---|---|---|
| Light watercolor | Pale washes and white paper. | `light-watercolor` |
| Wet watercolor | Colors run into each other. | `wet-watercolor` |
| Watercolor at night | Deep blues with paper stars. | `watercolor-at-night` |
| Gouache | Matte opaque paint, clean shapes. | `gouache` |
| Gouache poster colors | Few mixed colors, visible brush. | `gouache-poster-colors` |
| Thick oil | Heavy strokes that catch the light. | `thick-oil` |
| Old master | Brown varnish and deep dark. | `old-master` |
| Candlelight tenebrism | One light, the rest is night. | `candlelight-tenebrism` |
| Impressionist garden | Short broken strokes of pure color. | `impressionist-garden` |
| Evening haystack | The same strokes in orange and violet. | `evening-haystack` |
| Pointillism | Pure color points that mix in the eye. | `pointillism` |
| Wild beasts | Unreal color, green shadows on faces. | `wild-beasts` |
| Anxious expressionism | Sick greens, orange sky, curved strokes. | `anxious-expressionism` |
| Fractured cubes | Seen from several sides at once. | `fractured-cubes` |
| Palette knife | Flat slabs of paint. | `palette-knife` |
| Fresco | Pale lime colors on cracked plaster. | `fresco` |
| Egg tempera | Fine hatching, clear cool light. | `egg-tempera` |
| Golden icon | Gold sky, dark lines, old cracks. | `golden-icon` |
| Persian miniature | Jewel colors, no shadows, thin lines. | `persian-miniature` |
| Naive village painting | Bright, stiff and friendly. | `naive-village-painting` |
| Folk art on black | Bright shapes on a black board. | `folk-art-on-black` |
| Velvet painting | Glowing color out of black velvet. | `velvet-painting` |
| Airbrush eighties | Smooth fades, chrome and sunset. | `airbrush-eighties` |
| Spray stencil | Hard stencils, soft mist, concrete. | `spray-stencil` |
| Matte painting | Grand painted backdrop. | `matte-painting` |
| Nordic pale interior | Gray light, almost no color. | `nordic-pale-interior` |
| American loneliness | Hard sun, empty walls, green shade. | `american-loneliness` |
| Blue period | Everything sad and blue. | `blue-period` |
| Color field | Huge soft fields, hardly a figure. | `color-field` |
| Tachist splashes | Speckled, thrown paint. | `tachist-splashes` |
| Sand painting | Colored sand poured by hand. | `sand-painting` |

## Textile and craft

![27 looks: textile and craft](book/textile-and-craft.jpg)

| Name | What it is | Recipe |
|---|---|---|
| Cross stitch | Counted crosses on linen. | `cross-stitch` |
| Cross stitch on black | Bright thread on dark cloth. | `cross-stitch-on-black` |
| Knitted jumper | Rows of stitches. | `knitted-jumper` |
| Chunky knit | Thick wool, big loops. | `chunky-knit` |
| Winter jumper | Knitted in four colors. | `winter-jumper` |
| Crochet hexagons | Round stitches in a honeycomb. | `crochet-hexagons` |
| Bead curtain | Glass beads side by side. | `bead-curtain` |
| Tapestry | Dense vertical threads. | `tapestry` |
| Persian carpet | Warm reds and small knots. | `persian-carpet` |
| Patchwork quilt | Squares of cloth sewn together. | `patchwork-quilt` |
| Embroidery | Shiny threads that follow the shape. | `embroidery` |
| Batik | Wax cracks and indigo. | `batik` |
| Denim | Drawn with bleach on jeans. | `denim` |
| Leather tooling | Cut and pressed leather. | `leather-tooling` |
| Toy bricks | Everything built from studs. | `toy-bricks` |
| Toy bricks, classic colors | Only six plastic colors. | `toy-bricks-classic-colors` |
| Roman mosaic | Small stones in mortar. | `roman-mosaic` |
| Byzantine gold mosaic | Gold stones that flicker. | `byzantine-gold-mosaic` |
| Bathroom tiles | White grid, glossy squares. | `bathroom-tiles` |
| Delft tiles | Blue pictures on white tiles. | `delft-tiles` |
| Subway tiles | Bricks of glazed color. | `subway-tiles` |
| Honeycomb tiles | Six sided stones. | `honeycomb-tiles` |
| Stained glass | Lead lines and light from behind. | `stained-glass` |
| Stained glass, large panes | Big calm pieces of color. | `stained-glass-large-panes` |
| Cathedral rose | Stained glass turned round and round. | `cathedral-rose` |
| Enamel badge | Flat enamel between metal lines. | `enamel-badge` |
| Cork board | Pinned scraps on cork. | `cork-board` |

## Pixels and games

![29 looks: pixels and games](book/pixels-and-games.jpg)

| Name | What it is | Recipe |
|---|---|---|
| Handheld green, four shades | A pocket game from 1989. | `handheld-green-four-shades` |
| Handheld gray | The same without the green. | `handheld-gray` |
| Eight bit console | Hard colors, big pixels. | `eight-bit-console` |
| Home computer, sixteen colors | Muddy blues and browns, wide pixels. | `home-computer-sixteen-colors` |
| Office computer, pink and cyan | The four ugliest colors in history. | `office-computer-pink-and-cyan` |
| Office computer, green and red | Its other palette. | `office-computer-green-and-red` |
| Sixteen bit | Rich dithered color. | `sixteen-bit` |
| Sixteen bit, night level | Purple and gold. | `sixteen-bit-night-level` |
| Fantasy console | Sixteen friendly colors. | `fantasy-console` |
| One bit adventure | Only black and white points. | `one-bit-adventure` |
| One bit, warm lamp | Two colors: tar and amber. | `one-bit-warm-lamp` |
| Pastel pixels | Soft colors, large pixels. | `pastel-pixels` |
| Arcade screen | Glowing tubes and scan lines. | `arcade-screen` |
| Vector arcade | Bright lines on black glass. | `vector-arcade` |
| Early 3D console | Shaking corners, few pixels, dither. | `early-3d-console` |
| Cartridge 3D | Blurred textures and fog. | `cartridge-3d` |
| Horror game 1999 | Dark, grainy, trembling. | `horror-game-1999` |
| Low poly, bright | Clean flat facets. | `low-poly-bright` |
| Low poly, dusk | Facets in orange and violet. | `low-poly-dusk` |
| Small blocks | The world snapped to small cubes. | `small-blocks` |
| Big blocks | Everything built from large cubes. | `big-blocks` |
| Teletext | Eight colors and coarse blocks. | `teletext` |
| LED wall | Round lamps on black. | `led-wall` |
| Pocket calculator | Dark segments on olive glass. | `pocket-calculator` |
| E-paper reader | Four grays, no light. | `e-paper-reader` |
| Oscilloscope | A green beam draws the lines. | `oscilloscope` |
| Radar room | Amber lines and slow sweep. | `radar-room` |
| Green terminal | Everything in phosphor green. | `green-terminal` |
| Amber terminal | The same in amber. | `amber-terminal` |

## Film stock

![41 looks: film stock](book/film-stock.jpg)

| Name | What it is | Recipe |
|---|---|---|
| Film noir | Hard black and white, square screen. | `film-noir` |
| Soft studio black and white | Glowing faces, silver grays. | `soft-studio-black-and-white` |
| Silent film, amber | Tinted for daytime. | `silent-film-amber` |
| Silent film, night blue | Tinted for night. | `silent-film-night-blue` |
| Silent film, fire red | Tinted for danger. | `silent-film-fire-red` |
| Two color film 1926 | Only reds and blue greens. | `two-color-film-1926` |
| Three strip 1939 | Colors too beautiful to be true. | `three-strip-1939` |
| Faded print 1955 | The blue is gone, magenta stays. | `faded-print-1955` |
| Epic wide 1962 | Sun, dust and a very wide frame. | `epic-wide-1962` |
| Western, very wide | Yellow light, blue sky, wider than wide. | `western-very-wide` |
| New wave street | Fast gray film, natural light. | `new-wave-street` |
| Kitchen sink gray | Rain, chimneys, no black at all. | `kitchen-sink-gray` |
| Seventies warm grain | Brown rooms and soft windows. | `seventies-warm-grain` |
| Seventies paranoia | Cold, underexposed, long lens. | `seventies-paranoia` |
| Italian color horror | Red and blue light with no reason. | `italian-color-horror` |
| Eighties family adventure | Haze, beams, blue night. | `eighties-family-adventure` |
| Eighties neon city | Wet streets in pink and teal. | `eighties-neon-city` |
| Nineties bleach bypass | Silver, hard, almost no color. | `nineties-bleach-bypass` |
| Green thriller 1999 | Office green and black. | `green-thriller-1999` |
| Border heat 2000 | Burnt yellow, blown out sky. | `border-heat-2000` |
| Teal and orange | The color of every trailer. | `teal-and-orange` |
| Digital war | Gray, sharp, short shutter. | `digital-war` |
| Day for night | Shot at noon, printed blue. | `day-for-night` |
| Cross processed | Slide film in the wrong bath. | `cross-processed` |
| Infrared dream | Pink trees, dark sky. | `infrared-dream` |
| Super 8 holiday | Small shaky film, warm and dirty. | `super-8-holiday` |
| Sixteen millimetre documentary | Honest grain and gray skies. | `sixteen-millimetre-documentary` |
| Newsreel | Bad copy of old news. | `newsreel` |
| Instant photo | Milky color in a white frame. | `instant-photo` |
| Toy camera | Dark corners, wild color. | `toy-camera` |
| Autochrome 1907 | Color made of dyed starch. | `autochrome-1907` |
| Daguerreotype | Silver plate, brown edge. | `daguerreotype` |
| Tintype | Dark, metallic, scratched. | `tintype` |
| Solarized print | Dark and light change places. | `solarized-print` |
| Color negative | The film before printing. | `color-negative` |
| Darkroom red | Only a red safe light. | `darkroom-red` |
| Overexposed summer | White light eats the edges. | `overexposed-summer` |
| Low key | Almost black. | `low-key` |
| Anamorphic night | Very wide, soft edges, red glow. | `anamorphic-night` |
| Giant screen | Almost square, clear and huge. | `giant-screen` |
| Dream blur | Soft, bright, out of time. | `dream-blur` |

## Video

![15 looks: video](book/video.jpg)

| Name | What it is | Recipe |
|---|---|---|
| Home video tape | Smeared color and soft edges. | `home-video-tape` |
| Tape with bad tracking | Tearing lines and lost color. | `tape-with-bad-tracking` |
| Camcorder 1995 | Sharp, cold, badly lit. | `camcorder-1995` |
| Black and white television | A small round corner screen. | `black-and-white-television` |
| Color television 1972 | Too much red, soft glass. | `color-television-1972` |
| Late night channel | Purple snow and ghosts. | `late-night-channel` |
| Security camera | Gray, few pictures, from above. | `security-camera` |
| Webcam 2004 | Blocks, lag and blue light. | `webcam-2004` |
| Old phone | Tiny upright picture, washed out. | `old-phone` |
| Night vision | Green tube, round view. | `night-vision` |
| Heat camera, rainbow | Warm things glow. | `heat-camera-rainbow` |
| Heat camera, white hot | Bodies are white, the world is black. | `heat-camera-white-hot` |
| Hologram | Blue light with moving lines. | `hologram` |
| Broken signal | Blocks jump out of place. | `broken-signal` |
| Datamosh | Color drags behind movement. | `datamosh` |

## Light and lines

![30 looks: light and lines](book/light-and-lines.jpg)

| Name | What it is | Recipe |
|---|---|---|
| Neon lines | Glowing tubes on black. | `neon-lines` |
| Pink neon | One pink tube bent around everything. | `pink-neon` |
| Light grid world | Cyan edges, black surfaces. | `light-grid-world` |
| Gold on black | Thin gold lines, nothing else. | `gold-on-black` |
| Silver on navy | Pale lines on dark blue. | `silver-on-navy` |
| White on red | White lines on signal red. | `white-on-red` |
| Black on yellow | Warning sign drawing. | `black-on-yellow` |
| X-ray | Pale bones of the picture. | `x-ray` |
| Only red | The world is gray, red stays. | `only-red` |
| Only yellow | The world is gray, yellow stays. | `only-yellow` |
| Only blue | The world is gray, blue stays. | `only-blue` |
| Kaleidoscope, six | Turned into a six part star. | `kaleidoscope-six` |
| Mirror world | Left is right. | `mirror-world` |
| Fluted glass | Seen through a bathroom door. | `fluted-glass` |
| Pebbled glass | Seen through round drops. | `pebbled-glass` |
| Under water | Slow waves over everything. | `under-water` |
| Heat haze | Trembling hot air. | `heat-haze` |
| Ripples | A stone fell into the picture. | `ripples` |
| Midnight and rose | Three colors carry the whole film. | `midnight-and-rose` |
| Forest and cream | Three colors carry the whole film. | `forest-and-cream` |
| Coffee and milk | Three colors carry the whole film. | `coffee-and-milk` |
| Ocean and sand | Three colors carry the whole film. | `ocean-and-sand` |
| Plum and gold | Three colors carry the whole film. | `plum-and-gold` |
| Ash and ember | Three colors carry the whole film. | `ash-and-ember` |
| Ice and ink | Three colors carry the whole film. | `ice-and-ink` |
| Rust and sky | Three colors carry the whole film. | `rust-and-sky` |
| Moss and bone | Three colors carry the whole film. | `moss-and-bone` |
| Violet hour | Three colors carry the whole film. | `violet-hour` |
| Tobacco sunset | Three colors carry the whole film. | `tobacco-sunset` |
| Mint noir | Three colors carry the whole film. | `mint-noir` |

## Write your own

Two to seven words are normal. A few of them:

| Word | Does |
|---|---|
| `sat`, `con`, `bri`, `temp`, `hue` | color strength, contrast, brightness, warm or cold, turned colors |
| `duo`, `tint`, `pal` | two or three inks, a soft tint, only these colors |
| `toon` | flat steps of light: `{"n":3,"shadow":"#6a63a8"}` |
| `line` | outlines: `{"w":2,"c":"#222","wob":1}`, or nothing but lines with `"only":1,"bg":"#fff"` |
| `hatch`, `tone`, `stip`, `riso` | strokes, print dots, points, overlapping inks |
| `mosaic` | tiles: `sq`, `brick`, `hex`, `voronoi`, `knit`, with `"stud":1` toy bricks |
| `paint`, `wash`, `gran`, `cut`, `relief` | brush, thin white, pigment, paper layers, struck metal |
| `paper` | `canvas`, `laid`, `wood`, `linen`, `concrete`, `leather`, `board` |
| `mat` | the surface of the things: `mono`, `metal`, `rough`, `facet`, `bump` |
| `grain`, `scratch`, `vig`, `scan`, `vhs`, `curve` | film and television |
| `ratio`, `iris`, `fcol` | shape of the picture, round picture, frame |

`compile(look).leaves` names every word that is not known, so a typing mistake does not stay hidden.
