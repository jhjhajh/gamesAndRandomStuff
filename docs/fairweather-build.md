# Building Fairweather

The second game, `games/fairweather/`. What happens in it stands in `fairweather.md`. A part of it is built like a chapter of the first game, so read `chapters.md` first: everything there counts here too, unless this page says otherwise.

## What lies where

| File | Holds |
| --- | --- |
| `games/common/` | What both games use: drawing, shapes, figures, walking, small parts. **The first game must come out the same after every change here**: same look, same tests, no bigger. Something only this game needs is switched on from this game. |
| `game.js` | The engine: input, camera, jars, saves, panels, notebook, hints, map, sound, test hook. It knows no place, no person and no puzzle by name. |
| `places.js` | Puts the areas together, in this order, and numbers their rooms. |
| `valley.js` | The valley as numbers. Nobody types a position into an area: it is read from here. |
| `world.js`, `climate.js` | The open air: ground, water, sky, the four weathers and what they leave behind. |
| `folk.js` | People and animals of this game. |
| `station.js garden.js hill.js ridge.js cove.js house.js` | The areas: rooms, scenery, machines, words. |
| `<area>-rules.js` | Answers, starting positions, pure functions and a solution for each puzzle. |
| `tests/fairweather/`, `tests/unit/fairweather-*.test.js` | The tests. |

Rooms: 0 the station, 1 the waiting room (`station.js`). 2 the rain garden, 3 the greenhouse (`garden.js`). 4 the snow hill, 5 the tea hut (`hill.js`). 6 the windy ridge, 7 the Needle (`ridge.js`). 8 the sunny cove (`cove.js`). 9 the meadow with the gate, 10 the wheel room, 11 the forecast office (`house.js`). Out of doors are 0, 2, 4, 6, 7, 8 and 9.

## How it is seen

- **Out of doors** the camera follows Pip like in Zelda: far enough back to see where the way goes, low enough to see the horizon. The eye button changes to Pip's own eyes, as in the first game.
- **Indoors it is always Pip's own eyes.** Nothing is ever seen as a doll's house, so there is no turning by quarters, and a room needs all four walls, a ceiling and nothing that only works from outside.
- **The screen is quiet.** Top left the name of the place, for as long as it is new. Top right the usual buttons. Bottom right the jars, once Pip has them. That is all.

## Puzzles in any order

`J.ids` lists the puzzles, and `after` says what each of them waits for: `{boards:['choir']}`. A puzzle is **open** when everything it waits for is solved. There is no single goal any more. The notebook begins with what is open, one line for each (`quests`), with its place. A hint is about the puzzle Pip is looking at. Without one, it is about what is open where Pip is, and with several of those the player picks one.

| | |
| --- | --- |
| `station.js` | `late` → `stand` and `fine`. The machine in the room works from the start, `fine` is solved as soon as the air is dry **and** `stand` is solved |
| `garden.js` | after `fine`: `choir` → `boards` → `bells` → `pumpkin` |
| `hill.js` | after `fine`: `tracks` → `guest` → `star` → `bench` |
| `ridge.js` | after `fine`: `signal` → `reply` → `lee` → `needle` → `bunting` |
| `cove.js` | after `fine`: `shade` → `evening` → `wax` → `van` |
| `house.js` | after `fine`: `gate` → `wheel`. `week` after `wheel bells star needle wax`. `both` after `week pumpkin bench bunting van` |

`tips[id]` has three steps, all written by hand: where to look, how to think, the answer.

### More tables an area may export

| | |
| --- | --- |
| `after` | see above |
| `afield` | list of puzzles without a close look. Their parts answer where they are, from where Pip stands: a tap on `part/van/tile1` or some weather on it goes straight to `operate`. |
| `takes` | `{bells:[3]}`: which jars mean something in a puzzle's close look, or on the parts of a puzzle that is `afield`. Any other weather only gets the usual answer. |
| `pours` | `{kettle:[rain,snow,wind,sun]}`: what a thing says when it gets weather. Each is a text, a list that is gone through one by one, a function `(D,state)=>text`, or `null` for what everything of that kind says. |
| `remarks` | `{choir:['…','…']}`: what Mica says beside a puzzle, now and then. |
| `gifts` | only `station.js`: `{jars:'late',glider:'stand'}`, after which puzzles Pip has the jars and can glide. |
| `strays` | `{id:[room, wants, text]}`: the small clouds. `wants` is `'tap'` or the number of a jar. |
| `opening` | only `station.js`: the pages a new game begins with, in the form of a scene. Its texts get `{D,state,known}`, and `known` says that the first game has been finished in this browser. `film('opening')` plays before them. |

`k.who` is one object for all areas. Whoever builds a person or a thing that others may need puts it there under its name (`k.who.tilda`, `k.who.train`), with whatever can be asked of it. It may still be empty when an area is built, so look into it only when it is needed.

There is no bag of tools. Whatever Pip carries is a jar, the umbrella, or something for the table that travels by itself.

## What the engine expects of an area

`station.js` on the branch of the engine is a small example with one of everything: two doors that lead to the same room, a room, a close look with parts and dragging, two puzzles that are `afield`, weather, a clue, a person, a story page, the opening. The other areas are stubs with their rooms and puzzles. An area file is replaced as a whole.

**Rooms.** Next to what `chapters.md` says, a room indoors has the measures of its own shell: `size:[wide,deep,high]`, `paper` and `wall` (a wallpaper of `paper.js` and its colour), `panel` (what is as high as a chair, `null` leaves it out), `trim`, `floor`, `flags` (stone instead of boards), `beams` (`null` for none), `ceiling`. The engine builds four walls, a floor and a ceiling out of that, before `build` is called. `round:true` brings its own walls, and `size` says how large it is. North is -z, as outside.

| | |
| --- | --- |
| `k.zones` | The groups of the area's rooms, in the order of `rooms`. Indoors 0 is the middle of the floor. Out of doors it is the point in `places`; use `k.world.put` there. |
| `k.walls(zone)` | `[west,north,south,east]`: a group on each wall, with x along it, y up and z into the room. **Hang what hangs on a wall in there**, not in the zone. It is out of the way when a close look needs the room behind it. |
| `k.door(parent,to,x,z,{wide,high,color,frame,side,y,…})` | A door that is ready to use, in a wall that faces +z. Whatever else is in the last argument goes along to `k.doors`: `when(D)` whether it is open, `locked` what is said when it is not, `by` a name that the door on the other side has as well (needed where two doors lead to the same room), `view` from which side the camera looks at somebody who comes out. A leaf of your own goes into `k.doors.push({leaf,to,turn,…})` as before. |
| `air` in a room | `['fine',3]`: a puzzle that is `afield` and the part that stands for the room itself. It gets all weather that hits nothing with a name. It can also be a function of the point, which returns that pair or nothing. |
| `k.who`, `k.world` | see below |

Every room of the valley has `needs:'fine'`, so nobody gets there before the door is open. `exits` lists where the doors of a room lead, for the lights and the hints.

**Puzzles.** `operate(id,i,a,api)` gives back `true` when that solved it, a text when the move has something to say for itself, `{no:'…'}` when it is refused (a low tone, and heads are shaken), or nothing. So `operate:(id,i,a,api)=>rules[id].tap(a,i,api)` is all it takes with a rules file.

| `api` | |
| --- | --- |
| `jar` | the weather that was poured, or -1 for a tap |
| `drag` | true when the move is the end of a drag and not a tap |
| `pick()`, `pick(i)` | what is picked up, -1 for nothing. It is forgotten when the puzzle is left |
| `D`, `pieces` | what is solved, and how all puzzles stand |
| `solve(id)` | solves another puzzle as well, as soon as nobody is talking any more. For `fine`, which can be ready before or after `stand` |
| `film(name,then)` | plays the area's `film(name)` in the middle of a puzzle. The close look steps aside for it and is back afterwards, then `then()` is called. Words belong in `then`: during a film nobody would see them |
| `say(text)`, `tone(…)`, `tell(pages)`, `remember(key)` | as before |

The array of a puzzle may grow and shrink if it starts out empty or with one number. Otherwise its length has to stay as it is, or an old save is thrown away. Any finite number up to 9999 is kept.

In `drags`, `trace(a,pick)` and `only(i,a,pick)` also get what is picked up. For something that is pushed from square to square: `trace:(a,pick)=>pick` and `only:(i,a,pick)=>` whether the finger may go on to square `i` from there.

A part of a puzzle that is `afield` answers at once within seven steps. From further off Pip walks up to it first. Weather gets there from wherever Pip can see it, up to 45 steps.

`tips` can hold functions `(D,pieces)=>text`, for a hint that depends on how far somebody is. `waits[id]` is what a puzzle says while it is not open yet, a text or a function; without one it is *Nothing moves yet.* The third entry of `games[id]` is the name of the button that begins again, if *Reset* does not fit.

**Films.** `film(id,{tone,title,jars})` returns `{time,draw(t),fly,look,still}`. With `fly(t)=>[x,y,z,yaw,tilt,width,lens]` it takes the camera along: what it looks at, from which side, how steeply, how wide the picture is there. `title(true)` puts the name of the game over the picture. `jars(n)` puts the first `n` jars into their corner, for the film in which Pip gets them. `film('opening')` is played before the opening. A film called like a puzzle is played when that is solved, also when the puzzle has no `scenes`; its card comes up afterwards.

**Pages.** A page without a title is only a way: `[,,,{to:0,film:'fairweather'}]` shows nothing, goes there, plays the film and turns the page. `build` may return `tales:{scope:[pages]}` for a thing that tells pages when it is tapped, without being a puzzle or a clue. `k.D` and `k.pieces` are what is solved and how the puzzles stand, also while an area is built.

**Where a thing belongs.** An area is painted once for each picture, wherever Pip is out of doors, and `view`, `focus` and `look` say what of its own things is open or looked at. A thing that has been taken to the table counts as standing there. Whatever has no `targets` of its own can still have `pours`: the name of the group it is in is looked up.

**For the tests** every merged part that changes colour, moves or hides has to have `userData.own`, as before. `stale()` finds the ones that have not, and it is asked after every test.

## Weather

Always in this order: 0 rain, 1 snow, 2 wind, 3 sun. `valley.js` has the names.

With a jar in hand, a tap does not touch, it pours: a cloud the size of a pillow comes, lets go and leaves. The jar stays in hand until it is put away. What happens then, from the most particular to the most general:

1. a part of the open puzzle, or of one that is `afield`: `operate(id,i,a,api)` with `api.jar` set. For a tap `api.jar` is -1. If the puzzle does not take that jar, go on.
2. a thing with an id: `pours[id][jar]`.
3. what it is made of: the sound of its `poke` tells (`wood metal glass cloth paper stone leaves water …`), or the ground. The lines stand in `fairweather.md`. The same line is said once or twice and then only shown.

Out of doors every pour also leaves its mark on the ground for a few seconds. Rain and sun on the same spot, one right after the other, make a rainbow the size of a bucket.

`build(k)` may return `rain(id,jar,point)`, called for whatever got weather in this area's rooms, after the above. It is for what is neither a puzzle nor a line.

## `k.world`, the open air

All of what `outdoors.js` gives the first game (`floor ground spot room pull clear landmark tick …`), and:

| | |
| --- | --- |
| `climate(x,z)` | `[rain,snow,wind,sun]` at that point, each 0 to 1. Outside all of them it is `[0,0,0,0]`. |
| `shower(jar,point,size=1)` | The cloud and what falls out of it. Works indoors as well. |
| `mark(jar,x,z,r,hold)` | What weather leaves on the ground: wet, white, blown flat, dry. It fades, or with `hold` stays until it is taken away again (the function it returns). |
| `lifts` | Columns of warm air: `{x,z,r,low,top,on}`. Whoever glides into one between `low` and `top` is carried up to `top`. Push one, set `on`. It draws its own swirl. |
| `turn(h)` | Turns the Weather House. `h` counts half quarters, 0 to 7, 0 is how it has stood for seven years. Even: each place gets one weather, `(place+h/2)%4`. Odd: both of its neighbours, sun and rain together with a rainbow. The whole valley changes within a few seconds: sky, light, ground, sound. |
| `river` | `false` until the end. `true` lets the water come down. |
| `evening` | `true` makes it evening in the cove, whatever the weather is. |
| `put(zone,x,z,angle,id)` | A group in an area's own zone, standing on the ground at that point of the valley. |
| `house` | An empty group on `spots.house` that `turn` turns, `h` times 45 degrees. The Weather House stands in it. |

**The sheet.** What the weather does to surfaces is kept in one small picture that lies over the whole valley, one channel for each weather. The shader of everything that is lit reads it by where a dot lies in the world: snow lies on what looks up, wet things are darker and shine, leaves and grass lean. So any jar works on anything, a region has its own look without a second set of colours, and turning the house is only painting the sheet anew. Indoors it is off.

**Seen from afar** each weather hangs over its own place: the rain as a dark mass with a curtain under it, clouds that race over the ridge, a white hill, gold light over the cove. The edge between weather and none is a line.

## Gliding

- Whoever walks off an edge that is too high for a step stops there, as before, until Pip has the umbrella. From then on they step off and it opens.
- Seven units forward and 1.3 down in a second. `FAR` in `valley.js` is the ratio, and `LIFT` how far above a slate its warm air carries. Keys, stick and the view steer. A tap while gliding means: go there. If that is a column of warm air, stay in it, up at its top, until the next tap.
- Everything can be done with taps alone: a tap on something that can be reached only through the air makes Pip walk to the best edge and glide.
- The end: feet on the ground, no fall ever hurts. In the sea Mica pulls Pip out, back to the nearest shore.
- With reduced motion a glide is worked out and Pip is simply there. `flight(from,to,lifts)` is a pure function and has unit tests.

## Checks

```sh
npm run check && npm run build
npx playwright test tests/fairweather/<area>.spec.js
```

`tests/fairweather/helpers.js` has the driver, the same as in the first game (`g.press g.open g.tiles g.read g.poke g.about g.drag …`). New in it:

| | |
| --- | --- |
| `seed(page,{room,done:before('bells'),pieces})` | `before(id)` is everything that has to be solved before that puzzle is open. All places count as visited, so no page comes up on arriving, unless `seen:{}` is given. |
| `g.go(room)` | Pip is there at once. |
| `g.play(id,steps)` | Plays the `steps` of a rules file: a number is a tap on that part, `[jar,part]` weather on it. In a close look when it is open, otherwise on the parts out in the open. |
| `g.pour(jar,thing,{keep})` | Weather on a thing: its name, a key like `van/tile2` or `tile3`, or `[x,y]` on the screen. The jar is put away afterwards, unless `keep` is set. |
| `g.jar(i)` | Takes a jar into the hand, -1 puts it away. |
| `g.look(name)` | Taps something by its name or key, and walks round it until it can be tapped. |
| `g.told(act)` | Everything that was written over the picture during `act`. |
| `g.game(name,…)` | Asks the test hook, `window.fairweather`: `where save open stand face spot find reach stale who lit …` |

`GAME=fairweather` runs only the tests of this game.

Every part must be reachable at 1440×900, 390×844 and 360×640, with taps, with keys, and in both views out of doors.
