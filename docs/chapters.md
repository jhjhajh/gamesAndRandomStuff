# Building a chapter

A chapter is one file in `games/bellweather/` plus a rules file. `chapters.js` lists them in play order and merges their words. `game.js` runs taps, saves, camera, panels and hints and never names a chapter. `journey.js` (Chapters II and III) is the worked example.

| File | Holds |
| --- | --- |
| `<chapter>-rules.js` | Answers, starting positions, pure rule functions and one known solution per puzzle as a list of taps. No imports from the scene. |
| `<chapter>.js` | Words, rooms, scenery and how the machines move. |
| `tests/unit/<chapter>.test.js` | Proof that each puzzle has the answer the design says, that the solution reaches it, and that it does not start solved. |
| `tests/<chapter>.spec.js` | A browser playthrough at both sizes, reading clues and solving with the taps from the rules file. |

## Exports of `<chapter>.js`

Tables keyed by id: `clues` `[title, html]`, `stories` `[title, html]`, `games` `[title, instruction, null, null, null, text kept in the clue book once solved]`, `tips` `[how to read the evidence, how to think, the answer]` (where to find the evidence is a hint of its own, made from `related` and `lookFor`), `whys` (one line, shown once a puzzle is solved: how the clues lead to the answer), `links` (clue ids shown beside a puzzle), `recalls` (optional: puzzle to clue to `[title, html]`, when a clue should read differently beside that puzzle), `legible` (optional: puzzle to the clue, or a list of clues, that can be read on the machine itself, so that opening the puzzle has read it), `related` (puzzle to its main clue), `objectives`, `quests` (short line for the tracker), `lookFor`, `locations` (puzzle to room number), `foundAt` (clue or story page to room number), `useful` (clue to the name of its puzzle), `solves` (clue to puzzle id), `prizes` `[what happened, where next]`, `names` (label for every object), `motifs` (48×48 SVG path for every object), `scenes`, `fresh` (puzzle id to a function returning the starting array), `waits` (puzzle id to `[ids that come first, what it says until then]`, for a machine that stands in the same room as the one before it), `early` (only out of doors: what a thing says as long as its chapter has not come, by the thing's id, or by a room number for everything in that place).

The words of a clue can be a function of the solved map, `mica:['Mica',D=>D.stamps?'…':'…']`, and are asked for once per tap. An id in neither `useful` nor `stories` is only talk: its words appear as a speech bubble over the object and the camera stays put. To have a line spoken and kept as a clue too, list its id in `said`.

Words follow the rules in `docs/story.md`. Join things with a full stop or a new row, never with a dot or a dash. A heading can carry its chapter or place on a line above: `titled('Chapter IV','Friday’s Post')` from `props.js`.

Story panels stand beside the scene on a wide screen and under it on a tall one, and the scene stays in view. Keep each page short enough to read there: about sixty words.

Panels have a few ready-made blocks: `<div class="marks10"><b>3</b><b>1</b></div>` for a row of answers, `<div class="ticket9"><span><b>P</b> Pier</span>…</div>` for a three-column key, `<div class="table"><div class="row"><span>Left</span><small>Right</small></div>…</div>` for a list with notes. Anything drawn can be an inline SVG.

Lists: `ids` (puzzles in order), `rooms`, `chapters` `[{name,title,list}]`, `roads` `[{from,to,when}]` (the ways between rooms that have a sign and no arched door; `when(D)` is optional and says at which stage the way is open), `said` (optional). Functions, both optional: `evidence(id)` returns HTML for a solved puzzle, and `sky(solved)` names the sky over the house and every room that has none of its own.

**rooms** `{name, part, open, angle, shown, needs, locked, props, wall, exits, sky, bed, tick, arrive}`
- `open` true for a place in the open air, which stands in the town: see *Out in the town*. Otherwise the room gets walls, and `props` picks from `'floor','win','rug'`, `wall` a colour name, `paper` what the walls wear in shades of that colour (a name from `paper.js`, boards if you leave it out), `exits` `[n]` where its arched door leads. That door is on the right-hand far wall. A room with `round:true` brings its own walls and its own sign over the door, as the light does.
- `angle` starting turn in radians. `shown` and `needs` are puzzle ids: when a doorway label appears, and when it opens. `locked` is said when it does not. Out of doors nothing is locked, so there it is what Pip thinks on walking in before the chapter has come that far. It can be a function of the solved map.
- `sky` one of `morning low evening spare night`, or a function of the solved map. Leave it out to share the sky of the town. `bed` `[filter, Hz, Q, level]` for the background sound.
- `arrive` panels for the first visit, in the same form as a scene.
- `cosy` true for an open room that is warm inside, such as the carriage. The light behind its door is lamplight instead of sky.

**scenes** `{puzzleId: [[title, html or function, button, way], ...]}` shown when solved and again on review. If the page is reloaded before the last page is put away, the scene is told again. A function gets `{D, state, pages, total}`. The way is optional:
- On the last page, a room number walks there and the id of a thing in this room opens it. A button must do what it says, so *Open the stamp drawer* opens the drawer.
- `{to, stay, look}` does more. `to` is the same number or id. `stay` is the label of a second button that only closes the page. `look` is what the camera turns to while the page is open: a key of `looks` or of `targets`. Whoever is speaking, or whatever has just changed, should be in the picture. On a page that is not the last, `to` is the room where the next page is told, and `film` names a short scene that plays there first.

The last page of a chapter has `titled('End of Chapter IV', …)` for a heading, a button to where the next chapter starts, and `stay:'Stay a while'`.

## `build(k)`

Called once, the first time the player walks in. `k.zones` are this chapter's empty rooms, in order. A room is about 8.4 units square with y up and the ground near y = 0.1. It is seen from outside, over a corner, like an open doll's house, and the player turns it a quarter at a time. A place in the open air is walked round instead.

`k` gives `group box cyl disk ball rod art paint fill dot line label mesh parts mat batch rand luggage world pip T c` (see the top of `game.js` for signatures) and `left right floor` for indoor rooms, plus `walls(zone)`, which is `[west, north, south, east]`: a group on each wall, for whatever hangs there or stands against it. It hides with its wall, so nothing floats when the room is turned. x runs along the wall from -4 to 4, z comes out into the room, and the panelling is at z = 0.02 above y = 1.2 and z = 0.2 below. West and north are the walls a player sees first (the arched door is on the north one at x = 1.72). South and east are the half they find by turning the room, and they start bare, so furnish them. Put all four groups in the `roots` of `k.batch`. `props(k)` from `props.js` gives `plate board written person friend lampPost fingerpost letterFaces wheels`.

- `group(parent,x,y,z,angle,id)`: give an object its id here to make it tappable.
- Lettering is Fraunces and is drawn at build time. `label` keeps its proportions on a picture of any shape, and `plate` or `caption(ctx, text, colour)` fills a sign. Never type a symbol such as a star or an arrow head, because phones may show an emoji. Use `symbol(ctx, name, x, y, size, colour)` on a picture and `glyph(name)` in a panel, both from `props.js`.
- `parts(parent,puzzle,n,x,y,z)`: a tappable part, reported as `tileN`. Keep part numbers in the same order as the puzzle's array where you can.
- `k.batch(T,roots,moving)` at the end merges still geometry into one mesh per root. Every group that moves or hides must be in `roots` as well as `moving`, as `journey.js` does with `keep`. A single mesh that changes colour goes in `moving`. Miss one and it still changes, but on a copy nobody sees. Every browser test ends by asking `window.bellweather.stale()` for parts that were recoloured, moved or hidden like that. Merge last: what is built afterwards stays plain, because only merged surfaces are painted with grain, sheen and worn edges.
- Large invisible boxes on layer 1 (`.layers.set(1)`) make small parts easier to tap. They must not cover each other.

Return `{spots, targets, machines, gates, drags, operate, paint}` and optionally `looks shows` and `start(id,{tell}) busy(view,D,still) progress(id,a) ambient(t,s) film(id,{tone}) touch(id)`.

- `spots` `[object, id, x, y, z]` where the label sits.
- `targets` `{id: [object, x, y, z, yaw, tilt, width]}` the close look.
- `machines` `{puzzleId: [object, x, y, z, yaw, tilt, height, width]}` the puzzle view. The camera fits `height` between the buttons and `width` across the screen, whichever needs more room. Leave `width` out for something about square.
- `looks` `{name: [object, x, y, z, yaw, tilt, height, width]}` what a story page looks at, in the same form. The point is worked out as the page opens, so choose something that is not about to walk away.
- `shows` `{puzzleId: [object, x, y, z]}` what a repair has changed somewhere else, such as the span that comes down when the scale balances. Through Pip's eyes it is looked at as soon as the puzzle closes. A door that opens needs no entry.
- `gates` `[[parent, x, y, z]]` where the sign of each of the chapter's `roads` stands, in the same order. The label is only a label: see the next section.
- `operate(id, i, a, api)` applies tap `i` to the array `a`. Return true when solved, false when not, a string to refuse with a message. `api` has `tone(hz, seconds, delay, volume)`, `pick()` and `pick(i)` for the selected part (-1 for none), `tell(panels)`, `remember(key)`.
- `paint(ease, now, s)` every drawn frame in this chapter's rooms. `s` has `room D was view focus look pieces pick az again() stir()`. `was` is what had been solved when the player came in: somebody who has gone somewhere else leaves by `was`, never by `D`, so nobody disappears while they are being looked at. `look` is what the open page is looking at, so somebody can be there for as long as it is read. Call `ease(current, target)` for motion; it asks for more frames until it settles. `again()` asks for one more frame, for motion that ends. Use `stir()` for motion that does not: it rests after 45 seconds without a touch, and tests do not wait for it. The game draws only when something changes. Hide anything that would stand in front of a machine while `s.focus` is that machine.
- `busy(view, D, still)` is true while something in the room moves by itself for as long as that puzzle is open, like the hills outside the train. `still` says that it should rest: motion is reduced, or nobody has touched anything for 45 seconds.
- `touch(id)` is called when the player taps something of yours, just before its words appear, so a person can turn round or a drawer can rattle.
- `film(id, {tone})` returns `{time, draw(t)}` for a short scene. It is asked with the id of a puzzle that was just solved, before its story, and with the `film` of a page. It is skipped with reduced motion, so `draw(1)` must leave everything in its final state. Draw its first moment as soon as it is asked for, or the end of it shows for one frame.

`pieces[id]` is the saved array. When `D[id]` is true, draw the solved state from the rules, because a save may not carry the pieces.

## Seen from inside

Everything can be seen through Pip's own eyes as well, and a room then stands all round the player.

- The game closes a room by itself: all four walls, a ceiling, and plain walls further out when a close look has to step back through one. A room with walls of its own does that in `paint`. `s.eye` is where the camera is, and nothing in the other view. The carriage in `journey.js` is the example.
- **Everything has a back.** Lettering, a clock face or a picture that hangs free needs something behind it, and so does a front door.
- Pip stands on the floor and goes round the furniture. It is worked out from what is there, once, with nothing hidden. Leave a way of about half a unit between things, and a place to stand in front of each door and each target.
- Whoever comes in stands a few steps inside the door they came by, and looks to where there is most room and whoever is in there can be seen. The game finds that place by itself, so leave some free floor by each door. Eyes never come closer than an arm's length to a wall.
- A close look is taken from where a person could stand. If something is in the way, hide it while `s.focus` is that target.
- What a page or a film looks at is seen from the ground as well. The game looks for a place where Pip could stand with nothing in the way: about as far off as the picture is wide, and as near as it can get to the side that `looks` names. So leave some free floor in front of whatever a story is about, or name another view for it under the same name with ` eyes` after it, as the page about the empty chair does. Whatever steps aside for a close-up is back while such a page is open.
- Pip is never in the picture. On the train they ride in front, over the engine if there is one: `aboard` in `game.js`.
- If the ground under Pip can go, as the sand does when the tide comes in, call `k.ashore()`. It puts Pip where people arrive.
- `EYES=1 npm test` plays every chapter this way. `window.bellweather.empty()` says how much of the picture has nothing in it.

## The look

Everything is modelled in code. A new thing should look as if the same hands had made it, and most of that comes by itself.

- **Built things** are boxes, cylinders and balls from `k`. The renderer paints them: strokes along the longer side, grain in wood, spots in stone, a shine on metal and edges worn light. `batch.js` tells what a thing is made of by its colour, so use the colours in `tints` and shades of them. `userData.soft=true` on a mesh makes it cloth, whatever its colour. The renderer also rounds every edge, so a box needs no more corners than a box has.
- **Shingles, bricks and blocks of stone** need no shapes of their own. Set `userData.laid` on a wall or a roof: 1 is shingles, 2 plaster with a few bricks showing, 3 blocks of stone, 4 bricks. Shingles run down along the local +z of a box.
- **Ready-made parts** are in `joinery.js` (turned legs, raised panels, moulded table tops, handles) and `fittings.js` (wheels, suitcases, benches, hulls, sails, railway cars). They are all in `k`, but for `joinery`, which is imported.
- **People and animals** are one skin over a few bones, facing +z, with the feet at 0. All of them stand in the same three tables, which `common/figures.js` keeps: `plan` holds the bones and sizes, `wear` the clothes and `looks` the face. Whoever is in both games is in `common/people.js` and `common/beasts.js`. The others are in the folder of their game, `figures.js` and `beasts.js` here and `folk.js` in the second one, so no page carries somebody it never shows. `sculpt.js` has the tools: a surface turned on a lathe, drawn along a line, or cut out of another surface and lifted a little. Clothes made that way always fit.
- Something laid on a surface needs its corners in the same rows as that surface, or it sinks in between them. In the rough version there are fewer rows, so lift it more there.
- Nobody is modelled before they are about to be seen, a few milliseconds at a time. Whoever is small on the screen gets the rough version, and the three who are largest get the fine one.
- **Movement** is in `acting.js`. `friend(parent, name, x, y, z)` from `props.js` puts somebody up who breathes, blinks and looks at Pip, and `mood` changes the face. Whoever stands has their weight on one leg. In `act`, `f.look` is how far the head should turn towards Pip, and `f.called` is true for whoever has just been tapped, animals included. Whoever wears a skirt gets `skirt:1` in `plan`, and the legs then move together when they sit.
- **Trees, bushes and flowers** come from `greens.js`. A crown is a few dark lumps with leaves over them like shingles, and all of them take the light as one round thing. Pip can walk in under it.
- **Smoke, steam and flames** come from `k.wisp` and `k.vapour`, clouds from the sky in `land.js`. All of them are cut from one sheet of noise, which is worked out as the game starts. A lamp or a lantern that shines from within gets `k.ember`.
- **Paintings, signs and wallpaper** are kept as the lines that draw them. They are drawn when they come into view and again, larger, when somebody comes close. `pictures.js` has the album, the paintings, the film and what can be seen from each window by day and by night.
- The game may be on a slow phone. A thing that stands about in numbers goes in as one shape with many places (`strew` in `town.js`), never as many shapes.

## Out in the town

The town is one piece of land and Pip walks on it. `outdoors.js` says where each outdoor place is.

| Table | Says |
| --- | --- |
| `places` | Where a place stands: `[x, y, z, reach]`. The chapter's zone sits there, so build round its own middle. Inside `reach` the title shows its name. |
| `stops` | Where Pip stands after a story has moved there: `[x, z, turn, height]`. Whoever walks in stays where they are. |
| `covered` | Where no grass grows and less light falls, because something stands on it: `[x, z, width, depth, how dark]`. |

- `k.world.ground(x,z)` is the height of the land in the town's own units. A level patch for something new goes into `pads` in `land.js`, a lane into `paths`.
- **Nobody walks through the furniture.** Everything in the chapter's own zone is solid by itself, for as long as it is visible. For anything built outside it, `k.world.floor.furnish(group)` does the same. What is flat enough can be stood on. A step may be .46 high, up or down. In a browser test `window.bellweather.stranded()` lists every place Pip could get into and never out of. It has to come back empty.
- **Everybody can come by at any time.** Long before the chapter opens Pip can stand in the middle of it. `paint` then gets `s.shut`: hide the people and whatever only belongs to the story, and leave a place that makes sense without them. What is there may answer a poke and must not give anything away. `s.far` is how far away Pip is.
- A door on a house is where it stands in the town. Pip comes in through it and goes out through it. If the camera would end up in a hedge, give the door a `view`: the side it should stand on, in radians.
- `userData.poke` of anything that answers takes a few more fields out here: `close` (how near Pip has to be before it answers, 4.5 unless you say so), `name` (then the button for people who steer with keys or a thumb works on it), `sit` (a function that returns `[x, top of the seat, z, turn, lean]`) and `front` (the side the camera takes when Pip sits there).
- A view never has to be kept clear. Small things between the camera and Pip are seen through, and a building steps aside as a whole. For that a new one has to be in the list `buildings` in `outdoors.js`, and what stands close to it in `company`. Still, look at every puzzle from where Pip will be standing.

## Hands on

Things are moved, turned and traced where they are. A puzzle must play with taps, with a finger or mouse dragging, and with the keyboard.

- **Everything that looks like part of a piece answers as that piece.** Labels, faces, handles and number plates count. What is not inside the piece's `parts` group gets `userData.as=()=>'part/<puzzle>/tile'+n`. It is a function because pieces move: the passengers answer for whichever seat they are in.
- `drags` has one entry per puzzle and says how its pieces move:

| Entry | What the finger does |
| --- | --- |
| `{carry:i=>group}` | Carries the piece. Dropped on part j, it is the same as tapping i and then j. Return null for a part that stays put. |
| `… axis:i=>[x,y,z]` | Slides it along one line only, given in the piece's parent space. |
| `… stops:(i,a)=>[[distance,tile],…]` | With `axis`: how far it can go each way, and the part a tap would use there. It settles at the nearest stop. |
| `… places:[[object,x,y,z],…], at:(a,i)=>n` | For a piece that steps through places when tapped. Dropped near place n, it is tapped until `at(a,i)` is n. |
| `{trace:a=>i, only:(i,a)=>bool}` | Runs across parts, and each new one is a tap. `trace(a)` is where the line has got to, or -1. `only` leaves out parts a stroke should ignore. |
| `{turn:(i,mesh)=>[object,x,y,z], steps:n}` | Turns it round that centre, n steps to a full turn. |
| `{roll:n}` | Pushes a wheel of n values up or down. With `above:i=>[object,x,y,z]` a tap higher than that point turns it the other way, for a wheel that shows what comes next. |

- `steps` and `roll` can be functions of the part when parts differ. A puzzle with no entry still works: a drag that starts on a part is a tap on it.
- The piece itself must be a group that `paint` places. The game lifts it while it is held and lets it glide to wherever `paint` wants it afterwards.

## Giving something back

A tap that changes nothing in the room feels like a form. Whatever the player does, the scene answers.

- **A repair leaves a mark for good.** Draw it in `paint` from `D[id]`, so it is there on every later visit: a lamp that turns green, water that runs, a shutter that is up. Give the group `userData.mend='name'` and a test can see it with `window.bellweather.mended()`.
- **What it gave stays on the paper.** The reward heads the card beside the thing just mended, and the card stays until the player puts it away.
- **People react.** Anyone made with `person()` or `friend()` from `props.js` hops when something is solved and shakes their head at a wrong answer. For any other living thing, give its group `userData.own=true` and push it onto `k.people`. Move it only in `paint`; the game adds the hop on top.
- **Furniture has something to say.** `k.can(group, sound, turn, words)` makes a thing answer a poke with a sound, a small swing in radians and a short line, which can be a function of the solved map (and of `state`, for something that is not a puzzle, like `state.delivered`). Somebody with more to say gets `talker()` from `props.js`, which gives the next line at each tap. The sounds are listed at `noises` in `game.js`. The line is only ever talk, so it must not sound like a clue.
- **A move says what it did.** `progress(id, a)` returns a few words after each move when the picture alone is not enough: which stops a ray passes, how the scale leans. Say what happened, not whether it was right.
- **Mica comes along** from the front door until the end of Chapter III, on foot and on the wing, and has a line for each puzzle (`remarks` in `game.js`). Later chapters place their own Mica.

## Finding things and getting about

Nothing is marked on screen until the player asks for it, so the scene has to do the telling.

- **Every way out needs something to tap.** Name a group `'to'+room` and a tap on it walks there: a door, a boat, a hatch, an arm on a signpost. Outdoors, `fingerpost(parent, x, y, z, [room, turn, side], …)` from `props.js` puts up a post with an arm for each room. An arm stays down until its room's `shown` puzzle is solved.
- **Doors are real.** Push `{leaf, to, turn}` to `k.doors` for a door you have built: `leaf` is a group with its origin on the hinge, and `turn` is how far it swings, in radians, with the sign for the direction. The game puts the light of the next room behind it, holds it ajar, opens it wider under the pointer, swings it as you walk through and keeps it shut while the way is locked. Also: `when(D)` if the way opens later, `bare:true` for a gate with nothing behind it, `arch:true` for a round top, `depth` for how far the light falls on the floor.
- **A bright door leads somewhere unfinished.** The game works that out from `locations`, `foundAt` and `solves`. A dim one leads only to rooms that are done. Following bright doors always reaches the next puzzle, and `tests/explore.spec.js` proves it.
- **Out of doors a lantern does the same job.** An open gate has no doorway to light, so put `k.lantern(parent, to, x, y, z)` on its posts. It burns while there is something left to do that way. The arms of a signpost carry one already.
- A way that opens or moves with the story: set `userData.own=true` on its group and push `{arm:group, to, when:D=>…}` to `k.ways`. The carriage gates in `journey.js` do this.
- No walk may be one way. From any room the player can reach, they can reach the next puzzle and its clues. `tests/explore.spec.js` proves it at every stage.
- Solid things stop a tap. Nothing can be tapped through furniture, so keep clues in the open from at least one side.
- What is tapped squarely wins. Something with an answer of its own gives way only to something smaller, never to a way out. A tap that lands on nothing much finds the nearest thing within a finger's width.
- One tap is enough. On a puzzle it moves in and opens it. On a clue it moves in and lays the words on a card beside the object. From either, a tap on another clue, puzzle, person or door in sight goes there. Any other tap beside it steps back, also on furniture that would wobble from across the room. What belongs to a close-up is everything that answers to its name, with the gaps in between.
- An open puzzle keeps its instruction and the clues found so far on that same card. The player can fold it away.
- A locked door says so without saying where the key is.

In a browser test, `g.press('Stove')` taps the object itself and turns the room to find it, or out of doors walks up to it. `g.poke('wood','some words')` taps whatever makes that sound. `g.read('Stove','some words')` does the same, checks the card and steps back. `g.open('Sink')` opens a puzzle, `g.tiles(3,1)` taps its parts, `g.drag('tile0','tile3')` drags one, and `g.press('Back')` steps out to the room. `g.about('gate','some words','Continue')` checks that a story page looks at `gate`, that the page does not cover it, and turns the page. `g.who()` lists the people in the room: `friend()` names them, and anyone else needs `userData.who='Name'`.

## Checks

```sh
npm run check && npm run build
npx playwright test tests/<chapter>.spec.js
npm run shots -- <puzzle ids>        # screenshots/<size>-<id>.png
npm run shots -- room:13 room:14     # whole rooms from all four sides
WORKERS=1 npm run shots -- oven      # one picture at a time, when the machine is busy
```

Every part must be reachable at 1440×900, 390×844 and 360×640. The page has a size budget, so prefer a few well-placed shapes to many.
