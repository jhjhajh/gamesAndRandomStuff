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

`tests/fairweather/helpers.js` has the driver, the same as in the first game (`g.press g.open g.tiles g.read g.poke g.about …`), and `g.pour(jar, thing)`, `g.glide(to)`, `g.go(room)`. A solution in a rules file is a list of steps: a number is a tap on that part, `[jar, part]` weather on it.

Every part must be reachable at 1440×900, 390×844 and 360×640, with taps, with keys, and in both views out of doors.
