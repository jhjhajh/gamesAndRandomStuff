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
| `land.js water.js stone.js wild.js far.js` | The shape of the ground, the water, the rocks, what grows, and the mountains round it all. |
| `weave.js air.js clouds.js` | What the weather does to surfaces, what falls and flies round Pip, and the clouds. |
| `abode.js gate.js cellar.js office.js` | The Weather House from outside, its gate, the wheel room and the forecast office. `meadow.js` has the long table, `thursday.js` the ending. |
| `posts.js`, `signs.js`, `map.js` | Lamps, fences and signposts between the places, the signs of the valley, and its map. |
| `jars.js`, `strays.js`, `ambience.js` | The four jars, the small lost clouds, and what can be heard by itself. |
| `shell.js`, `herd.js`, `coarse.js` | The rooms indoors, and how much is drawn. See the end of this page. |
| `saves.js`, `start.js` | Where the game is saved, and what is said when a browser cannot play it. |
| `folk.js`, `beasts.js` | People and animals of this game. See below. |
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
| `distant` | list of those among them that are worked from up on a cliff. Pip does not climb down to their parts, but goes to them where warm air leads. |
| `takes` | `{bells:[3]}`: which jars mean something in a puzzle's close look, or on the parts of a puzzle that is `afield`. Any other weather only gets the usual answer. |
| `pours` | `{kettle:[rain,snow,wind,sun]}`: what a thing says when it gets weather. Each is a text, a list that is gone through one by one, a function `(D,state)=>text`, or `null` for what everything of that kind says. |
| `names` | as in `chapters.md`. Single parts of a puzzle can have one of their own: `{'fine/tile2':'Hatch'}`. A name that depends on how things stand is a function `(D,pieces)=>text`. |
| `remarks` | `{choir:['…','…']}`: what Mica says beside a puzzle, when asked, and now and then when all is quiet. |
| `gifts` | only `station.js`: `{jars:'late',glider:'stand'}`, after which puzzles Pip has the jars and can glide. |
| `motifs` | not in the areas but all together in `motifs.js`: the small picture of every puzzle, clue, page and prize, as one line in a box of 48 by 48. A unit test says which one is missing. |
| `fresh` | `{choir:was=>rules.choir.start(was)}`: how a puzzle begins. *Reset* hands over how things stood, for a puzzle that keeps something of that. |
| `later` | `{van:p=>p[2]&&[9,'Turn the soup into ice cream','It stands at the table.',['a hint','another','the answer']]}`: a puzzle that goes on in another place once the thing has got there. It gets the state of the puzzle and says where, what is left to do, what the paper says then, and which hints there are for that. What is left empty stays as it was. |
| `strays` | `{id:[room, wants, text]}`: the small clouds. `wants` is `'tap'` or the number of a jar. The thing called `id` says where one sits. With `'tap'` that thing is the cloud itself and is gone afterwards. With a jar it stays, and the cloud comes out of it. In an empty group the engine draws the cloud. The way home, the chimney (`strays.js`), the line in the notebook and the page at the end are the engine's. Two belong to it as well: `bridge` and `bag`. |
| `opening` | only `station.js`: the pages a new game begins with, in the form of a scene. Its texts get `{D,state,known}`, and `known` says that the first game has been finished in this browser. `film('opening')` plays before them. |

`k.who` is one object for all areas. Whoever builds a person or a thing that others may need puts it there under its name (`k.who.tilda`, `k.who.train`), with whatever can be asked of it. It may still be empty when an area is built, so look into it only when it is needed.

What `paint` gets has `tone(pitch,seconds,later,loudness)` as well, for something that makes a sound while it moves.

There is no bag of tools. Whatever Pip carries is a jar, the umbrella, or something for the table that travels by itself.

## What the engine expects of an area

`station.js` has one of everything and is the best place to look first: two doors that lead to the same room, a room, a close look with parts and dragging, a puzzle that is `afield`, weather, clues, story pages, the opening.

**Rooms.** Next to what `chapters.md` says, a room indoors has the measures of its own shell: `size:[wide,deep,high]`, `paper` and `wall` (a wallpaper of `paper.js` and its colour), `panel` (what is as high as a chair, `null` leaves it out), `trim`, `floor`, `flags` (stone instead of boards), `beams` (`null` for none), `ceiling`. The engine builds four walls, a floor and a ceiling out of that, before `build` is called. `round:true` brings its own walls, and `size` says how large it is. North is -z, as outside. A place out of doors that nothing may lead to names the one in front of it in `from`: a tap on it from afar leads there.

| | |
| --- | --- |
| `k.zones` | The groups of the area's rooms, in the order of `rooms`. Indoors 0 is the middle of the floor. Out of doors it is the point in `places`; use `k.world.put` there. |
| `k.walls(zone)` | `[west,north,south,east]`: a group on each wall, with x along it, y up and z into the room. **Hang what hangs on a wall in there**, not in the zone. It is out of the way when a close look needs the room behind it. |
| `k.door(parent,to,x,z,{wide,high,color,frame,side,y,…})` | A door that is ready to use, in a wall that faces +z. Whatever else is in the last argument goes along to `k.doors`: `when(D)` whether it is open, `locked` what is said when it is not, `by` a name that the door on the other side has as well (needed where two doors lead to the same room), `view` from which side the camera looks at somebody who comes out. A leaf of your own goes into `k.doors.push({leaf,to,turn,…})` as before. |
| `air` in a room | `['fine',3]`: a puzzle that is `afield` and the part that stands for the room itself. It gets all weather that hits nothing with a name. It can also be a function `(at,jar,key)`: the point, the weather and the name of what was hit, if it has one. It is asked first, and if it returns such a pair, that is the answer. |
| `k.say(text,ms)`, `k.soon(ms,then)` | Mica or a thing says something of its own accord. `soon` does something a moment later and draws the picture again; `then` hears whether nobody has touched anything since. A bare `setTimeout` would change things that nobody sees when motion is reduced. |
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

In `drags`, `trace(a,pick)` and `only(i,a,pick,from)` also get what is picked up, and `from` is the part where the drag began. For something that is pushed from square to square: `trace:(a,pick)=>pick` and `only:(i,a,pick)=>` whether the finger may go on to square `i` from there. `starts(i,a)` says that a drag from part `i` begins something new, so whatever was picked before is let go of first. A thing that `carry` hands to the finger has to be put in its place anew for every picture.

A part of a puzzle that is `afield` answers at once within seven steps. From further off Pip walks up to it first. Weather gets there from wherever Pip can see it, up to 45 steps.

`tips` can hold functions `(D,pieces)=>text`, for a hint that depends on how far somebody is. `waits[id]` is what a puzzle says while it is not open yet, a text or a function; without one it is *Nothing moves yet.* The engine adds by itself which puzzle comes first. The third entry of `games[id]` is the name of the button that begins again, if *Reset* does not fit, or `false` for none.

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

What answers with words is walked up to first. With `poke.far` it is heard from where Pip stands, for what hangs where nobody can go, and `poke.close` says from how near.

## `k.world`, the open air

All of what `outdoors.js` gives the first game (`floor ground spot room pull clear landmark tick …`), and:

| | |
| --- | --- |
| `climate(x,z)` | `[rain,snow,wind,sun]` at that point, each 0 to 1. Outside all of them it is `[0,0,0,0]`. |
| `landmark(from,way,far,crest)` | Which place a line of sight means that meets a house, a hill or a rock far off (`sights`). With `crest` it is what stands against the sky or the sea there (`crests`), for a line that meets nothing. Something tall and new needs a row in one of the two, or a tap on it from afar does nothing. |
| `shower(jar,point,size=1)` | The cloud and what falls out of it. Works indoors as well. |
| `mark(jar,x,z,r,hold)` | What weather leaves on the ground: wet, white, blown flat, dry. It fades, or with `hold` stays until it is taken away again (the function it returns). |
| `lifts` | Columns of warm air: `{x,z,r,low,top,on}`. Whoever glides into one between `low` and `top` is carried up to `top`. Push one, set `on`. It draws its own swirl. |
| `turn(h)` | Turns the Weather House. `h` counts half quarters, 0 to 7, 0 is how it has stood for seven years. Even: each place gets one weather, `(place+h/2)%4`. Odd: both of its neighbours, sun and rain together with a rainbow. The whole valley changes within a few seconds: sky, light, ground, sound. |
| `river` | `false` until the end. `true` lets the water come down. |
| `evening` | `true` makes it evening in the cove, whatever the weather is. |
| `put(zone,x,z,angle,id)` | A group in an area's own zone, standing on the ground at that point of the valley. |
| `house` | An empty group on `spots.house` that `turn` turns, `h` times 45 degrees. The Weather House stands in it. |

**The sheet.** What the weather does to surfaces is kept in one small picture that lies over the whole valley, one channel for each weather. The shader of everything that is lit reads it by where a dot lies in the world: snow lies on what looks up, wet things are darker and shine, leaves and grass lean. So any jar works on anything, a region has its own look without a second set of colours, and turning the house is only painting the sheet anew. Indoors it is off.

**What stands in front of Pip** is seen through, in a circle round Pip. A house or a tree that is entered in `k.world.town.plots` or `trunks` goes as a whole. A plot with `glass:true` also stops a tap as a whole. Every other house is made of parts that a finger finds by itself. `mesh.keep=1` leaves something whole, unless it is right in front of the camera: people and animals have that from `embody`. `mesh.keep=true` leaves it whole always. That is for what must not give away what is under it.

**Seen from afar** each weather hangs over its own place: the rain as a dark mass with a curtain under it, clouds that race over the ridge, a white hill, gold light over the cove. The edge between weather and none is a line.

**Light enough for a phone.** An area has to do nothing for this, but it helps to know how it works.

- What stands about many times goes through `strew(shape,list,{look,cast,far,big})` in `herd.js`. Whenever the camera has moved by a metre or turned by four degrees, the list is filled anew with those in view. Beyond `far` metres they are drawn as `shape.simple`, which has about a third of the leaves. The change is spread over a few metres, so nothing pops.
- `coarse.js` keeps the parts of everything that `k.batch` has merged (`k.batch.done` is taken by it). Only parts in view are drawn, round ones with fewer sides from afar. What is lost in the haze and signs seen from behind are left out. A shape whose corners change later is left alone from then on.
- The sharp shadows reach 17 metres to every side of Pip and hold nothing smaller than 20 cm. The long ones hold only what is larger than a person and never moves. They are drawn again when the sun has turned by half a degree, when the light has come to rest and when the house has turned. So something that moves throws its shadow only near Pip.
- Counted with all areas at 1440x900 and full motion while Pip walks, shadows included:

| place | triangles before | calls before | triangles now | calls now |
| --- | --- | --- | --- | --- |
| station | 1,600,000 | 650 | 524,000 | 322 |
| rain garden | 1,650,000 | 618 | 538,000 | 235 |
| snow hill | 1,600,000 | 650 | 433,000 | 209 |
| windy ridge | 843,000 | 310 | 349,000 | 155 |
| sunny cove | not counted | not counted | 404,000 | 221 |
| meadow | 1,600,000 | 650 | 496,000 | 288 |

- Standing still costs up to 582,000 triangles. What is left is mostly people, and small things that areas draw one by one.
- Making the valley takes about 0.62 seconds of processor time when the page opens. It was 0.95. None of it waits, as every area asks for the ground at once and a later start would stall at a door.
- The sun stands in the east, except on the evening in the cove, and the wind comes from the sea.
- A look may read `bow` (there is a rainbow), `woke` (the land in between has woken) and `dusk` (evening in the cove), each from 0 to 1.

## Gliding

- Whoever walks off an edge that is too high for a step stops there, as before, until Pip has the umbrella. From then on they step off and it opens.
- Seven units forward and 1.3 down in a second. `FAR` in `valley.js` is the ratio, and `LIFT` how far above a slate its warm air carries. Keys, stick and the view steer. A tap while gliding means: go there. If that is a column of warm air, stay in it, up at its top, until the next tap. Nobody pours anything into warm air, so a tap there with a jar in the hand puts the jar away and takes Pip up as well.
- Everything can be done with taps alone: a tap on something that can be reached only through the air makes Pip walk to the best edge and glide.
- The end: feet on the ground, no fall ever hurts. In the sea Mica pulls Pip out, back to the nearest shore.
- With reduced motion a glide is worked out and Pip is simply there. `flight(from,to,lifts)` in `flight.js` is a pure function and has unit tests.

What came of it, in `glide.js`, which wraps the walking of the first game:

- `k.pip.walk(x,z,then,close,ease,quiet,tries,y)` finds the way for everybody, on foot or through the air. `y` is about how high the goal is, and worth giving wherever something stands on a rock. Pip takes the air when there is no way on foot, or when it saves a good few seconds. Where nothing leads straight to a place, Pip glides down to somewhere from where there is a path. So there is a way from everywhere in the valley to every place on foot, and **nobody has to build a way down**.
- `k.pip.wing` is `null` on the ground. `k.pip.ride(lift)` takes Pip into a column of warm air, if there is a way.
- A column takes hold of whoever comes in, on foot as well, between a step below `low` and `top`. At the top Pip hangs still and counts as somebody who stands: things can be tapped and jars poured from up there. The next tap or key goes on. Somebody on the way to a place only gets into the columns that are on that way.
- Things that stand out of doors are solid in the air too. What is higher than a step and has no way down is landed on like a rock, so roofs are fine. In a hollow that nobody could leave Pip does not come to rest, they are pushed on to the nearest place that has a way out.
- Six units before the edge of the world the wind turns everybody round.
- Pages about arriving and things to read wait until Pip has landed. Nothing is saved in the air.
- `pour.js` draws the warm air. `k.world.lifts.push({x,z,r,low,top,on})` is all an area has to do.
- From `both` on the yellow umbrella is in the beam of the house, and Pip glides with Una's, which is blue like her door (`J.gifts.lent`).

## People and animals

Everybody is modelled in code. `../common/figures.js` is the workshop, `../common/people.js` and `../common/beasts.js` hold who both games know (Pip, Mica, a sheep, a gull, a crab), `folk.js` the people of the valley and `beasts.js` its animals. Take all of it from `folk.js`. Sizes are in metres, everybody looks along +z and stands on y 0.

```js
import {stander} from '../common/acting.js'
import {habits} from './folk.js'
const tilda=k.embody(her,'tilda',stander);k.people.push(her)
const holds=habits.tilda(k,tilda,{gerald:[-.75,.37,.15]})   // holds(false) puts it away, holds(true) takes it up again
```

`k.embody(group,name,movement)` gives the figure. A figure cannot be tapped itself: a simple shape that is in the group before that is no longer drawn, but it answers for the figure. What somebody does is up to their flags, which can be set at any time: `f.talks`, `f.glad`, `f.look` and `f.called` come from the engine for everybody who has a movement, `f.naps`, `f.waves` and `f.sits` (how far they lean, with `f.lap` for the height of their knees) from you. `f.on('handR')` is a group that goes along with a bone, with its places measured from the feet. `f.change(name)` puts somebody into other clothes.

| Name | High | |
| --- | --- | --- |
| `tilda` | 1.43 | Gerald is on her left shoulder. `habits.tilda(k,f,{gerald})`: she bends over to her right and holds an umbrella over something about .75 to the side of her and no higher than .5. With `gerald`, a point measured from her feet, he sits there and not on her shoulder |
| `bruno` | 1.74 | `habits.bruno(k,f)`: sits and knits. The step he sits on is .3 high and its edge is right behind his heels |
| `signe` | 1.68 | Hair, flag and hem blow to her left. `f.change('calm')` when there is no wind, and she wears no rope then. `habits.signe(k,f,to)`: leans into the wind and holds on to a rope that is made fast at `to`, measured from her feet, at her right |
| `otis` | 1.36 | `f.change('eyes')`: without his sunglasses. `habits.otis(k,f)`: asleep in a deckchair that stands where he stands and reaches .7 behind him, with the hat over his eyes. When he `talks` it is in his sleep |
| `una`, `ivo` | 1.33 | Twins. `habits.una(k,f)`, `habits.ivo(k,f)`: very straight. `habits.una(k,f,{colour,open})`: with an umbrella, an `open` one over herself, a closed one held out to whoever is in front of her |
| `woodenUna`, `woodenIvo` | .13, .09 | The two on the beam of the toy weather house. They do not move by themselves: `k.embody(group,'woodenUna')` |

**Umbrellas.** `umbrella(k,parent,{colour,size,duck,open})` stands on its tip and is .9 high for somebody grown up. An open one is measured from where the hand holds it. `colour` is `blue red purple green clay yellow`. The yellow one is smaller, with the duck and the tag that says 5. `f.spread(true)` opens it.

**Pip in the air.** `glider(pip,k)` gives `{closed,open,pose(lean,now)}`: the closed one on Pip's back, the open one in the right hand, both to be shown with `.visible`, and how Pip hangs from it. `pose` is called in every picture instead of the walker's `move`. `lean` is 1 for a sharp turn to Pip's right and -1 for one to the left.

**Ropes and the scarf.** `line(k,parent).through([[x,y,z],…])` lays a rope through any points, as often as it is asked to. With `{scarf:true}` it is what Bruno has knitted, wide enough to be seen from afar and as long as it has to be.

| Animal | High | Movement, and what it listens to |
| --- | --- | --- |
| `frog(k,parent,{spots,tint,size})` | .22 | Moves by itself. `spots` as in `garden-rules.js`, 1 to 8, from the nose and on as a clock goes. `tint` 0 to 3. `f.croaks` swells the throat, `f.leaf` puts the leaf on its head, `f.hops` 0 to 1 is how far it is on its way through the air (move the group along with it), `f.naps`, `f.look` |
| `slug0 slug1 slug2` | .09 | `creeper`. They stretch and shrink by how far they are moved. `f.startled` takes the eyes in. `slug0` is Gerald |
| `snail0 snail1 snail2` | .16 | `creeper`. For the race: 1, 2 and 3 stand on their houses |
| `goat` | 1.41 | `climber`. `f.perched`: all four feet on one spot, for a post or a chimney. `f.shakes`: gets rid of what lies on its horns. A cloud belongs into `f.on('head')`, with its middle at about `[0,1.42,.1]` |
| `hare` | .7 | `bounder`. Leaps when it is moved. `f.startled`: up on its toes. Washes its face when nobody is near |
| `badger` | .41 | `digger`. Trots when it is moved. `f.digs` |
| `magpie`, `gull` | .46, .39 | `finch` out of `acting.js`. `f.flies`, `f.talks` |
| `woolly` | 1.15 | The sheep in a scarf, with `grazer` out of `acting.js` |
| `bee` | .12 | `waggler`. `f.dances=[degrees,shakes]`: runs that way, shakes that often, and comes back in a bow, once on this side and once on that. The degrees count from +z and to the right for somebody who looks down on its back. On a plate that hangs or lies in a rack its group needs +y out of the wax and +z up. With reduced motion it stands still and points that way |
| `smallbee`, `flyer` | .03, 2 wide | A bee and a gull from afar, for many of them: `cast(T,'smallbee')` is a geometry with colours in it, for a mesh of its own or for `strew` |
| `bather` | .23 | The crab on its towel, `lounger`. `f.shaded` folds the claws, `f.naps` shuts the eyes, `f.lifts` raises one claw. It is .54 wide |

What moves by how far it is moved only needs its group to be moved, at any speed. With `f.still`, which the engine sets for reduced motion, everybody holds still, and flags take effect at once.

**For whoever models something more.** `plan[name]` is where the bones are, `wear[name]` what is put on them, `looks[name]` the face. `thing({bone:[parent,x,y,z]})` makes a plan for something that is no person: there is only one version of it (`plain`), and it takes no place among the three figures that are drawn finely. `also(f)` in a plan returns `(dt,now)=>…`, which is called after everything else that moves a figure.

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
