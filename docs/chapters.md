# Building a chapter

A chapter is one file in `games/bellweather/` plus a rules file. `chapters.js` lists them in play order and merges their words. `game.js` runs taps, saves, camera, panels and hints and never names a chapter. `journey.js` (Chapters II and III) is the worked example.

| File | Holds |
| --- | --- |
| `<chapter>-rules.js` | Answers, starting positions, pure rule functions and one known solution per puzzle as a list of taps. No imports from the scene. |
| `<chapter>.js` | Words, rooms, scenery and how the machines move. |
| `tests/unit/<chapter>.test.js` | Proof that each puzzle has the answer the design says, that the solution reaches it, and that it does not start solved. |
| `tests/<chapter>.spec.js` | A browser playthrough at both sizes, reading clues and solving with the taps from the rules file. |

## Exports of `<chapter>.js`

Tables keyed by id: `clues` `[title, html]`, `stories` `[title, html]`, `games` `[title, instruction, null, null, null, text kept in the journal once solved]`, `tips` `[where to look, how to think, the answer]`, `links` (clue ids shown beside a puzzle), `related` (puzzle to its main clue), `actions` (button verb), `objectives`, `quests` (short line for the tracker), `lookFor`, `locations` (puzzle to room number), `foundAt` (clue to room number), `useful` (clue to the name of its puzzle), `solves` (clue to puzzle id), `prizes` `[what happened, where next]`, `names` (label for every object), `motifs` (48×48 SVG path for every object), `scenes`, `fresh` (puzzle id to a function returning the starting array).

Words follow the rules in `docs/story.md`. Join things with a full stop or a new row, never with a dot or a dash. A heading can carry its chapter or place on a line above: `titled('Chapter IV','Friday’s Post')` from `props.js`.

Panels have a few ready-made blocks: `<div class="marks10"><b>3</b><b>1</b></div>` for a row of answers, `<div class="ticket9"><span><b>P</b> Pier</span>…</div>` for a three-column key, `<div class="table"><div class="row"><span>Left</span><small>Right</small></div>…</div>` for a list with notes. Anything drawn can be an inline SVG.

Lists: `ids` (puzzles in order), `rooms`, `chapters` `[{name,title,list}]`. Function: `evidence(id)` returns HTML for a solved puzzle.

**rooms** `{name, part, open, angle, shown, needs, locked, props, wall, exits, sky, bed, tick, arrive}`
- `open` true for an island in the open air. Otherwise the room gets walls, and `props` picks from `'floor','win','rug'`, `wall` a colour name, `exits` `[n]` where its arched door leads. That door is on the right-hand far wall.
- `angle` starting turn in radians. `shown` and `needs` are puzzle ids: when a doorway label appears, and when it opens. `locked` is said when it does not.
- `sky` one of `morning low evening spare night`, or a function of the solved map. `bed` `[filter, Hz, Q, level]` for the background sound.
- `arrive` panels for the first visit, in the same form as a scene.

**scenes** `{puzzleId: [[title, html or function, button, room], ...]}` shown when solved and again on review. A function gets `{D, state, pages, total}`. A room number on the last panel walks there.

## `build(k)`

Called once, the first time the player walks in. `k.zones` are this chapter's empty rooms, in order. A room is about 8.4 units square with y up and the ground near y = 0.1. The camera is orthographic and looks down from the corner; the player turns the room a quarter at a time.

`k` gives `group box cyl disk ball rod art paint fill dot line label mesh parts mat batch cliff rand luggage T c` (see the top of `game.js` for signatures) and `left right floor` for indoor rooms, plus `walls(zone)`, which is `[west, north, south, east]`: a group on each wall, for whatever hangs there or stands against it. It hides with its wall, so nothing floats when the room is turned. x runs along the wall from -4 to 4, z comes out into the room, and the panelling is at z = 0.02 above y = 1.2 and z = 0.2 below. West and north are the walls a player sees first (the arched door is on the north one at x = 1.72). South and east are the half they find by turning the room, and they start bare, so furnish them. Put all four groups in the `roots` of `k.batch`. `props(k)` from `props.js` gives `plate board written person friend lampPost letterFaces wheels`.

- `group(parent,x,y,z,angle,id)`: give an object its id here to make it tappable.
- Lettering is Fraunces and is drawn at build time. `label` keeps its proportions on a picture of any shape, and `plate` or `caption(ctx, text, colour)` fills a sign. Never type a symbol such as a star or an arrow head, because phones may show an emoji. Use `symbol(ctx, name, x, y, size, colour)` on a picture and `glyph(name)` in a panel, both from `props.js`.
- `parts(parent,puzzle,n,x,y,z)`: a tappable part, reported as `tileN`. Keep part numbers in the same order as the puzzle's array where you can.
- `cliff(zone)`: the flowering rock edge for open rooms.
- `k.batch(T,roots,moving)` at the end merges still geometry into one mesh per root. Every group that moves, hides or changes material on its own must be in `roots` as well as `moving`, as `journey.js` does with `keep`.
- Large invisible boxes on layer 1 (`.layers.set(1)`) make small parts easier to tap. They must not cover each other.

Return `{spots, targets, machines, gates, operate, paint}` and optionally `start(id) busy(view,D) progress(id,a) ambient(t,s) film(id)`.

- `spots` `[object, id, x, y, z]` where the label sits.
- `targets` `{id: [object, x, y, z, yaw, tilt, width]}` the close look.
- `machines` `{puzzleId: [object, x, y, z, yaw, tilt, height, width]}` the puzzle view. The camera fits `height` between the buttons and `width` across the screen, whichever needs more room. Leave `width` out for something about square.
- `gates` `[{parent, point:[x,y,z], from, to, when}]` doorways to other rooms. `when(D)` is optional and says at which stage the way is open. The label is only a label: see the next section.
- `operate(id, i, a, api)` applies tap `i` to the array `a`. Return true when solved, false when not, a string to refuse with a message. `api` has `tone(hz, seconds, delay, volume)`, `pick()` and `pick(i)` for the selected part (-1 for none), `tell(panels)`, `remember(key)`.
- `paint(ease, now, s)` every drawn frame in this chapter's rooms. `s` has `room D view focus pieces pick az again()`. Call `ease(current, target)` for motion; it asks for more frames until it settles. **Do not ask for frames for ever**: the game draws only when something changes. Hide anything that would stand in front of a machine while `s.focus` is that machine.
- `film(id)` returns `{time, draw(t)}` for a short scene before the panels. It is skipped with reduced motion, so `draw(1)` must leave everything in its final state.

`pieces[id]` is the saved array. When `D[id]` is true, draw the solved state from the rules, because a save may not carry the pieces.

## Finding things and getting about

Nothing is marked on screen until the player asks for it, so the scene has to do the telling.

- **Every way out needs something to tap.** Name a group `'to'+room` and a tap on it walks there: a door, a boat, a hatch, an arm on a signpost. Outdoors, `fingerpost(parent, x, y, z, [room, turn, side], …)` from `props.js` puts up a post with an arm for each room. An arm stays down until its room's `shown` puzzle is solved.
- A way that opens or moves with the story: set `userData.own=true` on its group and push `{arm:group, to, when:D=>…}` to `k.ways`. The carriage gates in `journey.js` do this.
- No walk may be one way. From any room the player can reach, they can reach the next puzzle and its clues. `tests/explore.spec.js` proves it at every stage.
- Solid things stop a tap. Nothing can be tapped through furniture, so keep clues in the open from at least one side.
- One tap on a puzzle opens it. One tap on a clue moves in close and a second one reads it. From either, a tap on anything else in sight goes there.
- A locked door says so without saying where the key is.

In a browser test, `g.press('Stove')` taps the object itself and turns the room to find it, `g.open('Stove')` also uses it, and `g.press('Back')` steps out to the room.

## Checks

```sh
npm run check && npm run build
npx playwright test tests/<chapter>.spec.js
npm run shots -- <puzzle ids>        # screenshots/<size>-<id>.png
npm run shots -- room:13 room:14     # whole rooms from all four sides
WORKERS=1 npm run shots -- oven      # one picture at a time, when the machine is busy
```

Every part must be reachable at 1440×900, 390×844 and 360×640. The page has a size budget, so prefer a few well-placed shapes to many.
