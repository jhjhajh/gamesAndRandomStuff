# The Weather That Stayed: the whole second season

Spoilers. This is the reference for anyone who writes or builds a part of `games/fairweather/`. What is true of the town, the people from Bellweather and the way everything is written stands in `story.md`. How a part is built stands in `chapters.md`, and what is new for this season in `fairweather-build.md`.

It is a game of its own: one to two hours for somebody who plays a lot of escape rooms, understandable without the first season, with an ending of its own.

## What happened

**Fairweather** is the last stop of the evening train, an hour past Bellweather, at the end of a branch that leaves the line at Barn. The weather is made there. In the middle of the valley stands the **Weather House**, on a turntable. Each of its four sides gives one weather: rain, snow, wind, sun, in that order round the house. Whoever lives in the direction of a side gets what comes out of it. The keepers turn it a little every night, so everybody has had everything by the end of the week.

The keepers are twins. **Una** has the rain side and **Ivo** has the sun side. They stand at the two ends of one beam that runs through the house, like the two figures in a toy weather house. When one comes out the other goes in.

Every evening they wrote the forecast on a card and the train took it down the line. A card needs two signatures. They made it out of what four **observers** had seen that day: Tilda in the garden, Bruno on the hill, Signe on the ridge, Otis in the cove.

On Thursday 28 March seven years ago Una said storm. Ivo said it would hold. It was his turn to write. The card said FINE ON THURSDAY, and Una signed it, because she was cross and wanted her supper.

Each of the four had seen something that day and kept it to themselves. The frogs had gone quiet. The first flakes had come down at noon. The red storm kite had gone up and torn loose. The bees had come home at two. None of them sent it in, because each of them thought it was probably nothing.

Five people took the evening train back to Bellweather that night: Wilf, Rosa, Edda and Nils, who had come out to fetch Pip, and Pip, who was small. Una had put five umbrellas in the stand for them. Ivo had told them they would not need any. At five past seven the storm took the bridge.

No train came back, and no news. In Fairweather they think all five are dead. On the Friday the twins bolted the house, so that the weather could never be wrong again. It has not turned since. Whoever had rain that day has rain still.

The five had said they would be back on Saturday, and there was going to be a picnic. The table is still laid.

**What the player finds out, bit by bit:** the five are alive, Pip is one of them, everybody in the valley believes that it was their own fault, and everybody had one piece of it. Nobody ever says so. It is what the last puzzle is made of.

## How it is told

The rules in `story.md` count here as well: short plain sentences, the joke and the sad thing side by side, objects that carry the feeling, no dashes, no lists of three for rhythm, nobody says the theme, British spelling. Story pages stay under sixty words.

**The twins' signs.** All over the valley stand pairs of old signs, Una's above and Ivo's below. They are a running joke and sometimes a help.

| Where | Una | Ivo |
| --- | --- | --- |
| platform | NO FORECAST, NO TRAIN. | There is always a forecast. |
| waiting room door | NOBODY LEAVES WITHOUT AN UMBRELLA. | Nobody leaves unless it is fine. |
| edge of the terrace | MIND THE EDGE. | It is only down. |
| garden gate | WET PAINT. | It will dry. |
| dry river | NO SWIMMING. | No water. |
| hill path | SLIPPERY WHEN FROZEN. | Quicker, too. |
| ridge path | HOLD ON TO YOUR HAT. | Let it see the world. |
| cove path | KEEP TO THE SHADE. | What shade? |
| the meadow | KEEP OFF THE GRASS. | Take your shoes off first. |
| the Needle | DANGER. | Nice view. |
| gate of the house | BEWARE OF THE BEAM. | Duck. |

(The paint on the garden gate is still wet.)

### The people

| | Lives | Looks | How they talk |
| --- | --- | --- | --- |
| **Tilda** | the rain garden | sturdy, moss green oilskin and sou'wester, red plaits, freckles, rubber boots, a slug called Gerald on one shoulder | about vegetables and slugs as if they were relatives. Practical. Changes the subject to vegetables |
| **Bruno** | the tea hut on the snow hill | large, dark skin, a brown beard with frost in it, bobble hat, mittens, a scarf that goes on for much too long, knitting | slowly and politely. Apologises to furniture |
| **Signe** | the lookout on the windy ridge | tall and thin, white-blonde hair that stands to one side, striped jumper, goggles, a rope round her middle | shouts. The wind takes the ends off her sentences. In still air she whispers |
| **Otis** | the ice cream van in the cove | round, sunburnt nose, straw boater, striped shirt, apron, sunglasses | like a salesman who has not slept for seven years. Says "Lovely day" the way other people say ow |
| **Una** | the rain side | about sixty, small and upright, brown skin, grey bob, navy cape and sou'wester, round glasses with drops on them | in facts |
| **Ivo** | the sun side | her twin, the same face, straw hat, cream jacket, yellow waistcoat, white moustache | in reassurances |
| **Mica** | comes along | see `story.md` | literal. Here as the post, with a complaint |

From Bellweather at the end: Rosa, Wilf, Edda, Nils, Ines, Otto.

Coats and umbrellas of the five: Wilf blue, Rosa red, Edda purple, Nils green, Pip yellow and small.

## The valley

One piece of land, 128 by 128 units, seen from above. North is up. The numbers are x and z in the units of the game, and the height.

```
      snow hill (NW)                          windy ridge (NE)
      top -38,-60 (16)                        lookout 30,-56 (13)
      tea hut -30,-48 (11)      lake          mast 36,-60, cards 20,-50 (9)
      clearing -20,-50          -10,-64                          the Needle 58,-46 (14)
                          ~~~ dry river ~~~~~~~~~~~~~~~~~~~~~~~~~~> sea
                       WEATHER HOUSE 0,-20 (6)
      rain garden (SW)    meadow -6,-4 (3)     sunny cove (SE)
      greenhouse -46,-4                        terrace and van 30,4 (3)
      pond -36,6 (1.5)                         beach 48,8 (1)
      Tilda's house -28,14                     hives 22,16
                       terrace 0,25 (7)
                       WAITING ROOM 0,31, railway along z=38
```

- **The weather ends at a line**, as if somebody had drawn it. Between the four weathers runs a strip with none at all: still, pale, a little grey. The station, the paths, the meadow and the ring round the house lie in it. The grass there has not grown in seven years.
- **From the terrace all of it can be seen at once**, and none of it moves on: a curtain of rain on the left, a white hill behind it, clouds racing over a ridge with kites, gold light over a cove, and in the middle a tall wooden house with its shutters closed. Every place has something that stands out against the sky: greenhouse, tea hut with its chimney, mast with flags, striped van and parasols, the Needle with something red on top.
- Distances are short. From the station to any place takes less than ten seconds at a run, and something small to find lies every twenty seconds or so.
- The river is dry, because the lake it comes from has been frozen for seven years. It has a footbridge over nothing at 22,-28.

## The rules of the weather

Four jars, from the sample cabinet in the waiting room. They fill up again by themselves. Take one in the hand, then tap whatever is to get it. Every surface in the valley answers. A small cloud comes, does what it does and goes, and the ground under it keeps the mark for a few seconds, or for good where a puzzle says so.

| Jar | On its label | What it does |
| --- | --- | --- |
| Rain | *Fills things. Puts things out.* | fills what can hold water, wets cloth and sand and soil, puts out fire |
| Snow | *Stops things.* | freezes water, puts out fire, covers up. On ground that has snow it is one more layer |
| Wind | *Moves things, unless they are stuck.* | blows away what is loose: steam, leaves, the top layer of snow. Empties what is not frozen. Dries, slowly |
| Sun | *Starts things. Undoes snow.* | melts, dries, warms, lights. On water: steam. On dark rock: warm air that rises and carries an umbrella |

These four lines are always true, in every puzzle, and every puzzle is solved with them or with reasoning, never with an exception. If something behaves differently, it says why.

What a thing says when it gets a weather and has nothing better to say (`[rain, snow, wind, sun]`):

| | |
| --- | --- |
| grass | *The grass drinks it.* / *It lies there for a moment and thinks better of it.* / *A parting, all the way to the path.* / *A dry patch, the size of a cat.* |
| tree | *It drips for longer than it rained.* / *A white hat.* / *A few leaves come down that were not needed.* / *Now it has a shadow.* |
| flowers | *They look up.* / *They shut.* / *They all look the other way.* / *They open, one after the other.* |
| water | *Rings. Then it closes over.* / *A skin of ice. It would hold a bird.* / *It gets goose pimples.* / *It steams a little.* |
| ice | *Smoother than before.* / *Now nobody can see where it is slippery.* / *Polished.* / *It groans and lets go.* |
| snow | *Slush. It sounds like somebody eating.* / *There was enough.* / *The top layer gets up and leaves.* / *A green hole with a crocus in it.* |
| sand | *It goes hard enough to write on.* / *The snow is surprised to be here.* / *It gets everywhere.* / *It was hot already.* |
| stone | *Darker. It will be a stone again in a minute.* / *The stone does not mind.* / *The wind goes round.* / *Warm. You could sit here.* |
| wood | *It swells and creaks.* / *Every plank has a white edge.* / *It whistles through a knothole.* / *It smells of boats.* |
| metal | *It ticks.* / *Better not lick it.* / *It hums one note.* / *Too hot to touch, for a moment.* |
| cloth | *Heavy.* / *It could stand up by itself.* / *It fills like a sail.* / *Dry. It smells of Sunday.* |
| paper | *The ink considers running.* / *Stiff as a board.* / *You catch it.* / *It curls at the corners.* |
| fire | *Psst.* / *It goes out, and then it is only a smell.* / *It lies down flat and gets up again.* / *You can no longer see it, but it is there.* |
| glass | *The world runs down it.* / *Ferns, in a second.* / *It rattles in its putty.* / *A patch of light, a long way off.* |
| house | *The gutter swallows twice.* / *It slides off the roof with a sigh.* / *A shutter says something.* / *Somebody opens a curtain and closes it again.* |
| animal | *It shakes itself. Now you are wet.* / *It looks at you.* / *All its hair goes one way.* / *It lies down in it.* |
| Pip | *That was you.* / *It goes down the back of your neck.* / *Your coat has opinions.* / *Nice.* |
| Mica | *"I am waterproof," says Mica. "It is regulation."* / *Mica is twice the size and says nothing.* / *Mica is somewhere else for a moment.* / *Mica closes one eye.* |

Rain and sun on the same spot, straight after one another, make a rainbow the size of a bucket. *"That one is not in the cabinet," says Mica.* It is a joke at the time. It is the answer to the last puzzle.

## How it hangs together

```
arrival ─ waiting room (stand, fine) ─ terrace, first glide
                                          │
      ┌──────────────┬────────────────────┼───────────────────┐
  rain garden     snow hill          windy ridge         sunny cove      in any order
  choir ▸diary    tracks ▸diary      signal,reply ▸diary shade ▸diary
  boards          guest              lee                 evening
  bells ▸form     star ▸form         needle ▸form        wax ▸form
  pumpkin ●       bench ●            bunting ●           van ●           ● to the table
      └──────────────┴─────────┬──────────┴───────────────────┘
                               │ any two diaries
                             gate ─ warm air shaft, cellar ─ wheel
                                                               │ all four forms
                                                             week
                                                               │ all four things on the table
                                                             both ─ Thursday
```

- **At least three things can be worked on at any time.** Whoever is stuck goes somewhere else.
- **Three steps for the big idea.** The gate shows how the house works. The wheel is worked by hand. The week uses all of it and turns it on its head.
- **Every clue goes into the notebook** as a picture that can be read again from anywhere, also beside an open puzzle.
- **Hints** are asked for, never offered, and come in three steps: where to look, how to think, the answer.
- **A wrong try costs nothing** but the try. Everything can be taken back. Close is told: *Two of them are where they should be* where the puzzle says so.
- What the player does in one place is seen from the others: the star in the hut window, flags on four masts, a red kite, evening over the cove.

| | Puzzle | Kind | Minutes, a guess |
| --- | --- | --- | --- |
| 1 | `stand` Five umbrellas | looking from the other side | 4 |
| 2 | `fine` Unless it is fine | a small machine made of air | 4 |
| 3 | `choir` The frog choir | logic, adding up | 6 |
| 4 | `boards` Half a word | looking, a place in the garden | 5 |
| 5 | `bells` Heads in the sun | experiment, then logic | 6 |
| 6 | `pumpkin` | weather and slope | 3 |
| 7 | `tracks` Three nights of snow | following a trail through layers | 6 |
| 8 | `guest` Somebody for tea | planning | 7 |
| 9 | `star` The star in the window | space, folding | 4 |
| 10 | `bench` | finding a spot by what lines up | 3 |
| 11 | `signal` Flags | learning a language | 5 |
| 12 | `reply` Say it back | the same, from behind | 3 |
| 13 | `lee` A quiet minute | placing, covering | 6 |
| 14 | `needle` Thursday's kite | gliding on warm air | 5 |
| 15 | `bunting` | weather on cloth | 2 |
| 16 | `shade` Eleven towels | logic without a number | 7 |
| 17 | `evening` Closing time | light and shadow | 3 |
| 18 | `wax` What the bees wrote | directions, a sun that moves | 7 |
| 19 | `van` | weather on sand | 2 |
| 20 | `gate` Four days | two torn sources make one | 4 |
| 21 | `wheel` Four buckets | planning, four things at once | 7 |
| 22 | `week` The forecast | everything | 10 |
| 23 | `both` | an object from the first room | 2 |

About an hour and three quarters with the walking. It has to be timed with people who have never seen it.

---

# Part one: the waiting room

Places: **0 The station** (platform and terrace, open air) and **1 The waiting room** (indoors).

**On the train**, "The last stop" (somebody who has finished the first season):

> Nils oiled the points at Barn on Tuesday. It turns out the line goes on.
>
> It goes on for an hour and then stops at a place called Fairweather. You have been here once. You were small. You remember a window.

For anybody else:

> You are Pip. The bird is Mica, who is the post. Nobody has gone past Barn for seven years, because of a bridge. The bridge is mended now. That was another story.
>
> Tonight the evening train goes one stop further. You have been there once. You were small. You remember a window.

"Return to sender":

> Mica has a card. It was at the bottom of the mailbag, under seven years of other things. FINE ON THURSDAY, it says.
>
> *"It was late," says Mica. "It was also wrong. I would like a word with somebody."*

**In the waiting room**, on arriving:

> The door falls shut behind you. It has been wanting to for seven years.
>
> There is a stove that is out, a bench, and five umbrellas in a stand. The other door leads to the valley. At the moment it leads nowhere.

What is in the room, seen from inside only: stove with a kettle on it, counter with a ledger and a brass machine with a slot, a glass cabinet below it, window to the platform (the train stands outside), hatch to the valley side (iced shut), umbrella stand with a brass bar, door to the valley with two hooks on it, a toy weather house and a barometer beside the door, notice board, timetable, a clock that says five past seven, a fern, a fire bucket.

**The machine.** Its slot says FORECASTS IN HERE. Tap it and Pip puts the card in. *The machine takes it, thinks about it and gives it back. LATE, says the stamp.* Under it the glass cabinet comes open: SAMPLES, four jars. Mica: *"That is not what I meant by a word."* From here on Pip has the four jars, for good. The labels are the four lines from the rules.

On the door hang the two signs, and each has a hook that holds the latch. Una's hook is tied to the bar of the umbrella stand, Ivo's to the toy weather house. The door opens when both are up.

### 1. `stand`, Five umbrellas

Five umbrellas in five holes: blue, red, purple, green, and a small yellow one. An umbrella can be put into another hole (they change places) and its handle can be turned to point left or right.

**Clue `ledger`**, on the counter:

> *Thursday 28 March. Five on the evening local. Five umbrellas, out of my own cupboard: blue for Wilf, red for Rosa, purple for Edda, green for Nils, and the small yellow one. The stand opens when they stand in it the way their people stood on the platform. That way nobody takes the wrong one. U.*
>
> Under it in another hand: *They won't need them. I.*

**Clue `pane`**, the window to the platform. Dry, it shows nothing but the train. When the room is full of steam a drawing comes up that somebody made with a finger seven years ago: five people in a row, each with a letter over the head and an umbrella in one hand. The letters are the wrong way round, because it was drawn from outside.

To get steam: rain into the kettle, sun into the stove. The water boils and the glass goes grey.

- From the platform, left to right: **N W P R E**. The handles point **right, left, right, right, left**.
- Through the glass one sees the mirror image: E R P W N, handles right, left, left, right, left.

**Answer:** the stand has to look the way it was from the platform: green, blue, yellow, red, purple, handles right, left, right, right, left. If it is set the way it looks through the glass: *The bar goes halfway and comes back. Somebody has it the wrong way round.*

Hints:
1. Somebody drew on the window once, with a finger. It only shows when the glass is steamed up.
2. The letters are the wrong way round, because it was drawn from the platform. So is everything else in the picture.
3. From the left: green, blue, yellow, red, purple. The handles point right, left, right, right, left.

**After, "The small yellow one":**

> The bar lets go. The yellow one has a 5 on its tag and a duck for a handle.
>
> You know the duck.
>
> *"It is seven years too small," says Mica. It opens anyway, with some force.*

Una's hook goes up. Pip can glide from now on.

### 2. `fine`, Unless it is fine

The room can be used from the moment Pip has the jars, because the first puzzle needs the steam. Ivo's hook only counts once the umbrellas are right. If the air is dry by then already, both go up one after the other.

Ivo's hook hangs on a wire from the toy weather house. Two small figures on one beam: when the air is damp the woman with the umbrella comes out, when it is dry the man in the straw hat. On arriving both stand half in their doors. The barometer beside it reads WET, DAMP, CHANGE, FAIR, FINE.

The room is a small machine. What it knows: kettle (empty, water, ice; on the stove or beside it), stove (lit or not), hatch (iced, shut, open), steam in the air, a wet floor.

- Water on a lit stove boils and fills the room with steam, again and again, as long as it boils.
- Rain or snow on the fire puts it out and makes steam once.
- The hatch thaws in the sun. Then it can be opened. Snow ices it up again.
- Wind drives the steam out, if the hatch is open and nothing is boiling. With the hatch shut it only goes round in circles.
- The reading: CHANGE, up two for a room full of steam, up one for a wet floor, down one for a burning stove, down one more once the room has been aired.

**Answer:** FINE is a burning stove, no boiling kettle, a dry floor and a room that has been aired. Shortest way from the steam: kettle off the stove, sun on the hatch, open it, wind. It can be reached from every state the room can get into. A unit test walks all of them.

Hints:
1. Ivo's hook hangs on the little weather house. The little man only comes out when the air in here is dry.
2. Stop what makes the steam, then give the steam somewhere to go. Keep it warm.
3. Take the kettle off the stove and leave the fire on. Thaw the hatch with the sun, open it, and send the wind through the room.

**After, "Fairweather"** (told outside on the terrace; the camera swings out over the valley, then the title of the game):

> It is raining on the left, and behind that it snows. On the right there is a gale, and over the sea the sun is out. None of it is moving.
>
> In the middle, where the weather ought to come from, stands a house with its shutters closed.

There are steps down. The other way is over the edge, with the umbrella.

---

# Part two: the valley

**The meadow**, on the first visit. A long table is laid for eleven. It has stood in no weather at all.

> A table, laid for eleven. Nobody has sat down.
>
> No rain has fallen on it, and no leaf. Nothing has happened here for seven years, not even dust.

Each neighbour's thing goes to its place here, and from then on the table looks like a picnic a bit more each time.

## The rain garden

Places: **2 The rain garden** (open air) and **3 The greenhouse** (indoors). Neighbour: Tilda.

**On arriving:**

> It has rained here for seven years. Everything has grown, and nothing has flowered.
>
> A woman in a green oilskin is holding an umbrella over a slug. She has nothing over herself.
>
> *"Mind Gerald," she says.*

Tilda, before the first puzzle: *"They've been stuck on the same four notes since the Friday. I'd let them finish, but the sheet got wet."* / *"Forty slugs, and I've a name for every one. The frogs I only number."*

### 3. `choir`, The frog choir

Eight frogs on eight lily pads in the pond, numbered 1 to 8, and a music stand on the bank. Every frog has a ring of eight places on its back, and some of them are spotted. A frog croaks on the beats it has spots for, counted clockwise from its nose. A tap on a frog puts a lily leaf over its head, and it is silent. Another takes it off. A tap on the music stand, and the choir sings the eight beats: over each beat of the sheet as many lamps light up as frogs were heard.

**Clue `sheet`**, on the music stand: *What is left of the music. The notes have run. All that can still be read is how many voices come in on each beat:* **1 1 2 1 2 3 2 2**.

| Frog | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| sings on | 5 6 | 3 5 8 | 1 4 6 8 | 2 3 7 | 3 8 | 1 5 6 8 | 2 3 6 7 | 5 7 |

**Answer:** 1, 3, 5, 7 and 8 sing, 2, 4 and 6 get a leaf. The only one of 256 choirs that fits. It begins with all eight singing.

The way in: only frog 3 has a spot on beat 4, so it sings. That fills beat 1, so frog 6 is silent. Beat 6 now needs everybody who is left. And so on.

Hints:
1. A frog croaks on the beats it has spots for. Its nose is beat one.
2. Begin with a beat that only one frog can sing. Then look for a beat that is full.
3. Frogs 2, 4 and 6 get a leaf. The rest sing.

**After, "With the end":**

> They sing it through once, all of it, with the end.
>
> Then it is quiet. Eight frogs get into the water and go to bed.
>
> *"Seven years they've been wanting to finish that," says Tilda. "Do you like cabbage?"*

She gives Pip her weather diary: *"I used to write down what we got. For the house. I was the observer."* See `gate`.

### 4. `boards`, Half a word

The greenhouse has a lock with five wheels, and on each the letters B C D E H I K O X. Tilda: *"I can never remember the word. So I painted it on boards and put them where I'd see them. It wasn't a pond then."*

Five boards stand in the pond in a row. The water covers the lower half of the letters. In still water the reflection would make the other half, but it rains on it, and there are only rings.

**The step:** snow on the pond. It freezes smooth and black, the rain runs off it, and the picture stands still: **BEECH**. All its letters are the same above as below. Sun thaws it again.

Waits for `choir`: until then the frogs sit in front of the boards.

Hints:
1. There is a word in the pond. Only its upper half stands out of the water.
2. Still water would show the rest. This water is never still, because it rains on it.
3. Freeze the pond with the snow. The word is BEECH.

**After, "The greenhouse"** (told inside):

> In here it is dry. You had forgotten how loud the rain was.
>
> Sixteen glass bells stand in four rows. Under each of them somebody is standing with their head down.

### 5. `bells`, Heads in the sun

Sixteen sunflowers under sixteen steamed-up glass bells, four rows of four. All the bells are the same size, so nobody can see how tall a flower is. In front of each is a tag for a number from 1 to 4.

**Clue `planting`**, a card on the door frame: *Four sizes, 1 to 4. One of each in every row and one of each in every column, so that nobody stands in the same light twice. They won't lift their heads until their tags are right. They're like that. T.*

Five stakes stand round the bed. The other sides are blocked by benches and pots. Hold the sun to a stake, and light falls along that row. Every flower it reaches glows through its glass: whoever stands behind somebody taller gets nothing. The slate on the stake keeps the number.

Rows from the back to the front, seen from the door, places from the left:

| Stake | Where | Heads |
| --- | --- | --- |
| a | behind column 1, looking to the front | 2 |
| b | behind column 2, looking to the front | 2 |
| c | right of row 3, looking left | 3 |
| d | in front of column 4, looking to the back | 2 |
| e | left of row 1, looking right | 3 |

**Answer**, row by row from the back: **2 3 1 4 / 4 1 3 2 / 3 4 2 1 / 1 2 4 3**. The only one of 576 gardens that fits.

If all sixteen tags are filled in and something is wrong, the rows that are right lift their glass for a moment: *Two rows look up and down again.*

Hints:
1. Hold the sun to one of the stakes and see how many heads it reaches. The slate remembers.
2. A tall one keeps the light off everybody behind it. If only two are lit, the second of them is the tallest in the row.
3. From the back: 2 3 1 4, then 4 1 3 2, then 3 4 2 1, then 1 2 4 3.

**After, "A flower":**

> Sixteen sunflowers lift their heads and look at you.
>
> *"That's a flower," says Tilda after a while. "I'd forgotten how nosy they are."*

**"The tag":**

> She sees the tag on the yellow umbrella. She counts something on her fingers and stops at the thumb.
>
> *"The small one," she says. "You had a hat with ears." She sits down on an upturned pot. "And the others?"*
>
> You tell her. All of them.

**"Four o'clock":**

> *"The frogs stopped at four that day. They do that before a storm. I was meant to send it in. I thought, it's only frogs."*
>
> She takes a form out of her hat. It has said OBSERVATIONS at the top for seven years. She crosses that out and writes WISHES.

The form goes into the notebook: *No wind on Monday. I have washing and no pegs.* / *Snow on one day, just the one. I have never seen a white pumpkin.*

### 6. `pumpkin`, It was for the picnic

*"Take the pumpkin," says Tilda. "It was for the picnic. It was smaller."* It is as big as a shed and lies at the top of the garden. From there a ditch runs down to the meadow. A board turns the ditch either into the pond or on to the meadow. In the garden it is full of rain. The last bit lies in the strip without weather and is dry.

**The way:** turn the board to the meadow, fill the dry end with rain, freeze the ditch with snow, push with the wind. The pumpkin slides down and stops at the head of the table.

- Wind without ice: *It rocks. It has rocked before.*
- Ice, but the board towards the pond: it slides into the pond, and Tilda fetches it back. *"It likes it in there," she says.*
- The dry end not filled: it stops where the ice stops, and rolls back.

Hints:
1. It has to go downhill to the table. Something runs that way already.
2. Water won't carry it. Something smoother would. And the ditch is dry at the end.
3. Turn the board towards the meadow, fill the dry end with rain, freeze the ditch, and give the pumpkin the wind.

## The snow hill

Places: **4 The snow hill** (open air) and **5 The tea hut** (indoors). Neighbour: Bruno.

**On arriving:**

> The snow begins at a line, as if somebody had drawn it.
>
> Every tree has a scarf on. So has the signpost, and a sheep.
>
> *"I had a lot of wool," says the man on the step of the hut. "And then I had a lot of time."*

Bruno, before the first puzzle: *"There's tea. It's inside. So is the door handle, in a way."* / *"I'd ask you in. I'd ask myself in."*

### 7. `tracks`, Three nights of snow

The key to the hut hung on the post. Three nights ago it did not any more. Bruno has been sitting on his own step since.

**Clue `inch`**, what Bruno says, kept in the notebook:

> *"It snows an inch every night. So what's under today is yesterday."*
>
> *"Things don't stay put up here. Whoever comes by first takes it along as far as they're going, and then they've had enough of it."*

A clearing with eight places: **post, stile, well, sledge, stump, woodpile, trough, signpost**. Between them run footprints: goat, hare, magpie, badger. The **wind** takes off the top layer, and the night before lies open. **Snow** puts one back. Three layers down is grass. One layer more than today is fresh snow with nothing in it.

| Night | Who came where (first print is the lower one) |
| --- | --- |
| three nights ago (lowest) | magpie post to stile. goat post to trough, **on top of** the magpie. hare well to stump. badger sledge to woodpile |
| two nights ago | goat stile to sledge. hare stile to well, **on top of** the goat. magpie signpost to trough. badger woodpile to post |
| last night (top) | badger sledge to stump. magpie sledge to signpost, **on top of** the badger. goat trough to well. hare post to stile |

Where two set out from the same place, whoever was there first has the lower prints. They took the key.

Bruno has three pegs with numbers. *"I'm not digging up the whole hill. Show me the way it went."* Put them at the three places where the key lay, night by night. Then he digs at the third.

**Answer: stile, sledge, stump.** One of 336. Anything else: *Bruno digs. It is a boot. "That's mine," he says, pleased, and hands you back the pegs.*

Hints:
1. It went from the post three nights ago. That night lies two layers down. The wind takes off one at a time.
2. Where two of them set out from the same place, look whose prints lie on top. The other one was there first.
3. The stile, the sledge, the stump.

**After, "The other boot":**

> The key is in a boot, frozen in like a bone in a stew.
>
> *"So that's where that went," says Bruno. He says it to the boot.*

The hut is open. His diary lies on the table, frozen shut in one place. He used to be the observer.

### 8. `guest`, Somebody for tea

Beside the hut a flat place, five squares by five. Bruno: *"There used to be guests."* He would like one. Three small snowballs lie there, and three patches of good snow. The rest is trodden hard, and nothing sticks to it.

- Push a ball one square at a time. Pip has to stand behind it, so there must be room behind it.
- A ball that rolls over a patch gets one size bigger and takes the patch along. Three sizes: small, middle, big.
- A ball can be pushed onto a bigger one. The top one can be pushed down again.
- Wanted: big, middle, small, on top of each other. Where does not matter.
- **Snow** on the place and everything is as it was: a fresh start. The last push can be taken back.

```
 .  .  .  .  .        o small ball   * patch of snow   # fir
 o  .  .  #  #
 .  .  o  *  .
 *  .  #  o  .
 .  .  *  .  .
```

Fifteen pushes at best. The unit test finds them.

Hints:
1. One ball has to stay small. One gets one patch, and one gets two.
2. The small one must never cross a patch. Work out first which ball can reach two of them and still come out of the corner.
3. The one in the middle first: right, left, left, down, down, right, left, left. Then the one on the left: down three times. Then the last one: down, and left three times.

**After, "Company":**

> Bruno ties a scarf round it and puts a cup of tea down in front of it.
>
> *"It doesn't say much," he says after a while. "Nor do I. It's going very well."*

### 9. `star`, The star in the window

In the hut. A paper star used to hang in the window with a lamp behind it, so that people found the way up in the dark. It fell to bits. The frost on the pane has kept its shape.

A sheet of paper, folded three times into a narrow wedge, eight layers thick at the point. Eight places where scissors can go, on or off: three along the long folded edge (a1 near the point, a2, a3 near the rim), three along the other edge (b1, b2, b3), the point itself (p) and the rim, cut slanting instead of round (r). *Unfold*, and every cut comes out eight times: a cut on the long edge in the middle of an arm, one on the other edge between two arms, the point as a hole in the middle, the slanted rim as eight tips. Another sheet costs nothing.

**The shape in the frost: a1, a3, b2, r.** Holes in the arms near the middle and near the tip, holes between the arms halfway out, pointed tips, no hole in the middle. One of 256.

Hints:
1. The frost on the middle pane has kept the shape of the old star.
2. Every cut comes out eight times. On the long edge it lands in the arms, on the other edge between them.
3. Long edge: the first and the last. Other edge: the middle one. The rim slanting. Leave the point.

**After, "Eight arms":**

> Bruno hangs it in the window and puts the lamp behind it. Light goes out over the snow and down the hill.
>
> Far below in the garden somebody lifts an umbrella.
>
> *"That's Tilda," says Bruno. "I'd know that arm."*

**"The scarf":**

> He looks at the yellow umbrella for a long time. Then he puts his knitting down. The wool rolls under the stove, and nobody goes after it.
>
> *"You asked me for a scarf," he says. "You said the longest one there is. I didn't like to stop."*

**"Noon":**

> *"The first flakes came at noon that day. In March, that's not nothing. But I thought, I won't make a fuss."*
>
> He has a form as well. It is stuck to the window, and he breathes on it until it comes off.

The form: *Snow on Saturday. It is the sledge race, if anybody comes.* / *Sun on one day and no more. One is enough to find things. With two there is no race.*

From now on the star shines over the whole valley, and one can see it from everywhere.

### 10. `bench`, It is under there somewhere

*"There was a bench," says Bruno. "It was for the picnic. You could see everything from it."* Five heaps of snow lie on the hill.

**Clue `view`**, a small painting in the hut: the view from the bench. The big ice cream over the cove stands right on the chimney of the Weather House, as if the house had bought one, and the Needle is just to the right of a crooked fir.

Only from one of the five heaps do they stand like that: the one furthest west (`heaps[0]` in `valley.js`). Sun on it, and the bench comes out. It has runners. Pip sits down, the wind gives a push, and they go down the hill, across the line where the snow stops, and into the meadow. (A ride of a few seconds. With reduced motion it is simply there.)

The other heaps: *A sheep. It was asleep.* / *A smaller bench, for a smaller person.* / *Bruno's wheelbarrow, with a scarf on.* / *More snow.*

Hints:
1. Bruno painted the view from the bench. It hangs in the hut.
2. In the picture the big ice cream stands on the chimney of the Weather House. Find the heap from where it does.
3. The heap furthest to the west, by the crooked fir. Sun first, then wind.

## The windy ridge

Places: **6 The windy ridge** (open air) and **7 The Needle** (open air, a rock in the sea). Neighbour: Signe.

**On arriving:**

> Everything up here is tied to something. The hut is tied to the hill, and the woman is tied to the hut.
>
> *"You'll have to shou!" she says. The wind takes the ends off things.*

Signe loses the ends of her sentences as long as the wind blows: one to four letters of the last word, sometimes the whole word. It must always be clear what she means. After `lee` she whispers and finishes every word.

Before the first puzzle: *"I talk to them with fla! They don't answer any mo! Or I don't ask them prope!"*

### 11. `signal`, Flags

A mast, a locker with eight flags, a line with room for six. A flag goes on the line the right way up or upside down. The pages with the meanings blew away long ago. What is left is the log.

**Clue `log`:**

| Hoisted, from the top | What came of it |
| --- | --- |
| disc, half | *Otis came up. He brought the bees, by mistake.* |
| frame, half, bar | *Tilda came to tea.* |
| disc, half **upside down**, bar | *Made tea. Otis stayed at home. He says he was told to.* |
| cross, triangle, slash | *Bruno brought the sledge. There was no snow up here. He was very good about it.* |
| frame, triangle, backslash | *Tilda brought cake. It was pumpkin.* |

The flags, told apart by shape and not only by colour: **disc** (Otis), **frame** (Tilda), **cross** (Bruno), **half**, the upper half dark (come), **triangle**, point up (bring), **bar** (tea), **slash** / (sledge), **backslash** \ (cake). Upside down means *don't*. Who it is for comes first, and what belongs to a verb comes right after it.

Signe: *"Ask Bruno to come to te! And not to bring the sled! For heaven's sa!"*

**Answer:** cross, half, bar, triangle upside down, slash. Or the other way round: cross, triangle upside down, slash, half, bar.

If something else is hoisted, somebody does what it says, as far as it says anything: *Otis steps out of his van, looks up here and goes back in.* / *Nobody moves. It may not have been a sentence.*

Hints:
1. The log says what was hoisted and what came of it. Look for flags that turn up twice.
2. Who it is for comes first. One flag is there twice, once on its head, and the second time Otis did the opposite.
3. From the top: the cross, the half, the bar, the triangle upside down, the slash.

### 12. `reply`, Say it back

On the snow hill flags go up. They can be seen through the telescope.

**Clue `rule`**, inside the lid of the locker: *Every message is said back, flag for flag, so that they know it has arrived. The rope is on the left.*

Through the telescope the rope is on the **right**. The wind blows from here to there, so one sees the flags from behind, and behind, left is right.

- What one sees: half, bar, triangle, **slash**, triangle upside down, **backslash**. That would be: comes to tea, brings the sledge, does not bring cake.
- What he hoisted: half, bar, triangle, **backslash**, triangle upside down, **slash**. Comes to tea, brings cake, does not bring the sledge.

**Answer:** the second one. If it is said back the way it looks: *On the hill somebody shakes his head. One can see it from here.* And Signe: *"The sled? After all tha?"*

Hints:
1. Look through the telescope, and look which side the rope is on.
2. You see his flags from behind. It is the same as with the window at the station.
3. From the top: the half, the bar, the triangle, the backslash, the triangle upside down, the slash.

**After, "Good evening":**

> Bruno takes his flags down, one after the other, and folds them.
>
> In the garden a pair of trousers goes up a pole. It is not in the book. Signe says it means good evening.

Flags fly on all four masts from now on. She gives Pip her diary: *"I was the observ!"* A corner has blown away.

### 13. `lee`, A quiet minute

On a terrace of seven squares by seven stand a table and three lanterns. For seven years Signe has been trying to build a house of cards. She has never got past the second floor.

The wind comes from four sides in turn. **Clue `gusts`**, painted on the wall of the hut: *Whatever stands in the wind keeps two squares behind it calm. A flame wants calm from all four sides.* Barrels, lanterns and the table keep the wind off as well. Six windbreaks, striped, on loan from the cove, one square each.

```
      1  2  3  4  5  6  7
 1    .  .  .  .  x  .  .        T table   L lantern   # barrel
 2    .  .  x  .  L  #  .        x windbreak (the answer)
 3    .  .  .  .  .  .  .
 4    .  x  T  .  x  .  .
 5    x  L  x  .  L  .  #
 6    .  #  .  .  .  .  .
 7    .  .  .  .  #  .  .
```

**Answer:** the six places marked x. The only way with six, and it cannot be done with fewer.

Hints:
1. The wind comes from four sides in turn, and a flame has to be out of it every time. Barrels and lanterns help.
2. There are more gaps than windbreaks. So nearly every one has to do two jobs: look for squares that lie in line with two of them.
3. Row and place: 1 5, 2 3, 4 2, 4 5, 5 1, 5 3.

**After, "The third floor":**

> The wind goes round the table and finds no way in.
>
> Signe puts the third floor on, which she has never seen. She does not breathe until the roof is up.
>
> *"There," she says. It is the first word you have heard her finish.*

(For as long as the page is open there is no wind to be heard at all.)

### 14. `needle`, Thursday's kite

Something red hangs on top of the Needle, a rock in the sea. *"It's a kite," Signe whispers. "It's Thursday's."* There is no bridge and no boat.

Dark slates lie on the ledges between the ridge and the Needle. Sun on one of them, and warm air rises from it and carries an umbrella up, higher than the ridge. The sun can be poured from afar on anything in sight. **Two** slates stay warm at a time: when a third gets sun, the oldest cools down.

From the lookout the umbrella alone does not get there. It needs one column to gain height and a second one to keep it. There are five slates. One pair works. Whoever comes down too early lands on the beach below, and from there a slate lifts them straight back up to the ridge.

Hints:
1. Dark rock gets warm in the sun, and warm air goes up.
2. One column is not enough. You need a second on the far side of the first, and only two stay warm.
3. First the slate on the ledge nearest to the middle of the ridge. Then the one on the highest of the rocks. Glide into the first column, then into the second, then to the Needle.

**On the Needle:** the kite is red, which means storm. One string is torn. From up there one sees the house from the side, and that two curtains have moved.

**After, back on the ridge, "Three o'clock":**

> *"It went up at three," says Signe, quite clearly. "Red means stop the train. Then the string broke. I thought, somebody will have seen it."*
>
> She reads the tag on the yellow umbrella. Then she unties the rope from round her middle. She does not fly away.

The form: *Never wind two days running. I want to get to the fifth floor.* / *No snow on Monday. The flags freeze, and then they all mean the same.*

The red kite flies over the ridge from now on.

### 15. `bunting`, For over the table

*"These were for the table," says Signe.* A long line of small flags, stiff as boards with salt. Rain washes it out, wind dries it. Then Pip can take it along and hang it over the table between the two poles in the meadow.

- Wind first: *It rattles like cutlery.* The salt is still in it.
- Taken wet: *It drips on the tablecloth. Signe can see that from up there.* It needs the wind, there as well as here.

Hints:
1. They are stiff with salt. What gets salt out of cloth?
2. Then they are wet.
3. Rain, then wind. Then hang them between the poles in the meadow.

## The sunny cove

Places: **8 The sunny cove** (open air, terrace, van, hives and beach). Neighbour: Otis.

**On arriving:**

> It has been two in the afternoon here for seven years.
>
> *"Lovely day," says the man in the van. He says it the way other people say ow.*

Otis, before the first puzzle: *"Lemon, vanilla, pistachio. It's all soup. It's lovely soup."* / *"I shut at closing time. There hasn't been one."*

### 16. `shade`, Eleven towels

On the beach, seven squares by seven, lie eleven towels, and on each of them a crab. They have booked. There are eleven parasols in a barrel.

**Clue `rules`**, on the barrel: *One parasol for each towel, right beside it and not across the corner. No parasol may touch another, not even at the corners. They fight.*

```
 .  .  .  T  .  .  .        ^  .  ^  T  .  ^  .
 T  .  .  T  .  T  .        T  .  .  T  .  T  .
 .  .  .  .  .  .  T        ^  .  .  ^  .  ^  T
 T  .  .  .  .  .  .        T  .  .  .  .  .  .
 .  .  .  .  .  .  T        ^  .  .  .  .  ^  T
 T  .  .  .  .  T  .        T  .  .  ^  .  T  .
 .  .  T  T  .  .  .        .  ^  T  T  .  ^  .
      the beach                  the answer
```

A tap on a free square: parasol, then a shell for *nothing here*, then free again. Parasols that touch tangle at once and shake.

**Answer:** as drawn. Without any number it is the only one, and it can be reasoned out in fourteen steps without guessing. (`think` in the rules file does it the way a person would.)

Hints:
1. Every towel has at most four places for its parasol. The edge and the other towels take some of them away.
2. A square is out if a parasol there would leave some other towel with no place at all. Put a shell on it.
3. Row by row: 1 3 6, none, 1 4 6, none, 1 6, 4, 2 6. (The places from the left.)

**After, "Fully booked":**

> Eleven crabs close their eyes. It makes a small noise, like a box of buttons.
>
> *"They booked for a week," says Otis. "I haven't liked to charge them for the rest."*

He gives Pip his diary. The first day has been bleached white. *"I was the observer. I observed a lot of ice cream."*

### 17. `evening`, Closing time

On the terrace stand five poles, and on the ground lie five shells. *"When the shadows got to the shells I used to shut," says Otis. "They never get there."*

A rail runs round the terrace. The jar with the sun can be put on it in sixteen places and at three heights. It outshines the other one, and the shadows of all five poles move.

- Poles `[x, z, height]`: 0,0,2.4 · 2.2,-1,1.2 · -2,-1.4,1.8 · -1.6,1.8,0.9 · 1.8,2,1.5. A shadow is 0.7, 1.25 or 2 times as long as its pole, for a high, middle or low sun.
- Shells: 4.8,0 · 4.6,-1 · 1.6,-1.4 · 0.2,1.8 · 4.8,2.

**Answer:** due west, low. The only one of 48 places where every shadow ends on a shell. The next best reaches one.

Hints:
1. Five poles, five shells. The shells lie where the shadows used to end when it was time to shut.
2. A low sun makes long shadows, and they fall away from it.
3. In the west, on the lowest place.

**After, "Closing time":**

> The light goes the colour of tea. Somewhere a gull gives up.
>
> Otis shuts the van. He has to look for the handle.
>
> He is asleep before he has taken his hat off.

It stays evening in the cove, with lamps along the terrace. From now on Otis talks in his sleep.

### 18. `wax`, What the bees wrote

Beside the hives stands a table with a map of the cove: fields with six sides, the hive in the middle, and round the rim small suns with hours: where the sun stands at six, eight, ten, twelve, two, four and six. Four pins. Four plates of wax, on which bees have written down where the good flowers are.

**Clue `dance`**, inside the lid of the hive: *How a bee tells the way. She dances on the comb, and the comb hangs straight down. Up means towards the sun. One shake is one field. She does not say what time it is, because she thinks you know.*

| Plate | Hour, scratched into the edge | Dance | Shakes |
| --- | --- | --- | --- |
| I | six in the morning | 60° to the left of straight up | 3 |
| II | ten | straight down | 2 |
| III | two | 60° to the left of straight up | 3 |
| IV | six in the evening | 60° to the left of straight up | 3 |

Three of the four dances are the same. Whoever goes by the sun of today puts three pins into one field, and there are four flowers. The sun had moved. The flowers had not.

The sun goes round 15° an hour and stands in the south at twelve: at six in the east, at ten at 150°, at two at 210°, at six in the evening in the west. The fields have neighbours at 30°, 90°, 150°, 210°, 270° and 330°.

**Answer**, counted from the hive: I three fields at 30°, II two at 330°, III three at 150°, IV three at 210°.

Hints:
1. Every plate has a dance on it and an hour. What a dance means stands in the lid of the hive.
2. Three of them dance the same dance at three different hours. The sun had moved. The flowers had not.
3. From the hive: I three fields up to the right, II two up to the left, III three down to the right, IV three down to the left.

**After, "Four directions":**

> The bees go out in four directions and come back with the same face.
>
> Otis wakes up. He has slept for a whole evening. He says it is the best thing that ever happened to him, and he was there when they invented pistachio.

**"Two spoons":**

> He takes his sunglasses off to read the tag. You had not seen his eyes yet.
>
> *"Small lemon," he says. "Two spoons. You said the other one was for the train."*

**"Two o'clock":**

> *"The bees came home at two that day. In full sun. They know, you see. And I stood on the platform and sold ices, and told everybody it was going to be lovely."*
>
> He has the form in the till, under the notes.

The form: *No sun on Monday. I am going to sleep through it.* / *No wind on Saturday. It gets into the cones.*

### 19. `van`, It was going to be free

*"I'd said I'd come," says Otis. "With the van. Everything free."* It stands up to the axles in dry sand.

**The way:** rain on the sand makes it firm. Put up the awning, and it is a sail. Wind, and the van rolls up the path to the meadow. There the soup needs some snow, and it is ice cream.

- Wind on dry sand: *It digs itself in a bit further. It has had practice.*
- Wind without the awning: *The menu turns over.*

Hints:
1. Dry sand gives way. Think of a sandcastle.
2. It has no engine, but it has an awning.
3. Rain on the sand, put the awning up, wind. At the table, snow into the tubs.

---

# Part three: the Weather House

Places: **9 The meadow and the gate** (open air), **10 The wheel room** (indoors, under the house) and **11 The forecast office** (indoors, on top).

### 20. `gate`, Four days

The gate in the hedge round the house has four brass discs, for Sunday, Monday, Tuesday and Wednesday. *THE HOUSE AS IT STOOD. For observers.* Each disc shows the house from above, with its four signs round it always in the same order: drop, flake, whirl, sun. Round each disc the four places are marked: garden, hill, ridge, cove. A disc turns by quarters.

**Clues:** the four diaries. Each was spoilt by its own weather on one day. In all four the Thursday is empty, and in all four something has been rubbed out there.

| | Sunday | Monday | Tuesday | Wednesday |
| --- | --- | --- | --- | --- |
| Tilda | *Everything leaned to the left. Gerald had to hold on.* (wind) | the ink has run | *Hung the washing out. Took it in dry.* (sun) | *Hung it out again. Should have looked up.* (rain) |
| Bruno | *The roof dripped. I sat outside in my shirt.* (sun) | *All wet. The sheep looks thinner.* (rain) | frozen together | *Swept the step. Swept the step.* (snow) |
| Signe | *The flags were too heavy to lift.* (rain) | *Lost the white flag. It was in front of me.* (snow) | *Found it with my foot.* (snow) | the corner has blown away |
| Otis | bleached | *Sold one cone. The customer ran after it.* (wind) | *Found the awning on the roof.* (wind) | *Queue.* (sun) |

**Answer:** the garden got wind, sun, sun, rain. So the house stood at 2, 3, 3, 0 quarters. Any two diaries together have all four days. With one there are three days and four tries, and that is all right.

Hints:
1. The neighbours wrote down what they got each day. Where one page is spoilt, another is not.
2. The four signs always go round the house in the same order. Whoever knows what one place got knows how the house stood.
3. In the garden: wind on Sunday, sun on Monday and Tuesday, rain on Wednesday. The rest follows.

**After, "Behind the hedge":**

> Behind the gate the ground is warm. The house breathes out through a grating, hard enough to lift a hat.
>
> Upstairs on the left a curtain moves. Then one on the right.

The grating carries an umbrella high enough to glide to every place in the valley. From here on it is the quickest way to anywhere.

### 21. `wheel`, Four buckets

Down the cellar steps into the wheel room. The whole house rests on one big wooden wheel. Four pipes come down from above, and out of each comes one weather, day and night: rain, snow, wind, sun, in that order. Under them hang four buckets, on a ring that turns with a crank, a quarter at a time, left or right. After each turn every bucket gets what comes out of its new pipe:

- **rain** fills it by half (two halves are full, ice stays as it is),
- **snow** freezes what is in it (an empty one stays empty),
- **wind** tips it out (ice stays),
- **sun** thaws ice, and takes half a bucket away if there is none.

**Clue `brake`**, a plate on the brake with four pictures: *LIKE THIS AND I LET GO.* First bucket full of water, second half full and frozen, third full and frozen, fourth empty.

They begin empty, the first under the rain, the second under the snow, the third under the wind, the fourth under the sun.

**Answer:** twelve turns at best, for instance right six times, left, right three times, left, right. 173 states can be reached. From each of them it still works.

Hints:
1. The plate on the brake shows how the four have to hang. Each turn of the crank moves all four at once.
2. Ice does not mind the rain or the wind. Whatever has to stay should be frozen early.
3. Start again. Right six times, left once, right three times, left once, right once.

**After, "The width of a finger":**

> The house lets go of the ground. It moves by the width of a finger and stops, as if it had startled itself.
>
> Upstairs a cup falls. *"What was that?" says somebody on the left.*
>
> *"What was what?" says somebody on the right.* It is the first thing they have said to each other in seven years.

The stairs to the office are free.

### 22. `week`, The forecast

A round room under the roof. A beam goes right across it at the height of one's forehead. On the left a blue door, on the right a yellow one, both shut. Behind each there is somebody.

**On arriving:**

> *"We don't do forecasts any more," says the blue door.*
>
> *"She doesn't," says the yellow one. "Nor do I."*
>
> On the wall is a board with seven discs. Somebody has dusted it.

The board: seven discs, Monday to Sunday, each like the ones at the gate, with a column of four small pictures under it: what the garden, the hill, the ridge and the cove get. Under it a bell. The four forms are pinned beside it, as far as Pip has them. On the frame: *NEVER MORE THAN A QUARTER A NIGHT. Think of the cups. U.* / *The cups are fine. I.* A disc that would be more than a quarter away from its neighbour does not go in: the ratchet between the two clicks and holds. (It says which two.)

**Wishes:**

| | |
| --- | --- |
| Tilda, garden | no wind on Monday. snow on exactly one day |
| Bruno, hill | snow on Saturday. sun on exactly one day |
| Signe, ridge | never wind two days running. no snow on Monday |
| Otis, cove | no sun on Monday. no wind on Saturday |
| the blue door | *"Rain on Thursday. In the garden, where they come in. I said so then."* |
| the yellow door | *"Sun on Thursday. In the garden. I wrote it down."* |

The twins speak up when somebody rings for the first time with all four forms on the board. Ring the bell, and by each form and each door a little flag goes up or stays down.

**With whole quarters it does not work.** The eight wishes leave three weeks. One has wind on Thursday, and nobody asked for that. The other two differ only on Thursday: rain or sun. With the blue door alone exactly one week fits. *"That's right," says the blue door. "No," says the yellow one.* With the yellow door alone exactly one other fits. Never both.

**The step:** a disc can stop **between two quarters**. Then every place gets both. It can be found by dragging a disc, and it has been in sight since the first room: the toy weather house with both figures half in their doors, and a bucket full of rainbow. A tap turns a disc by a whole quarter, until the twins have spoken. From then on a tap stops halfway too, so that nobody needs to drag.

**Answer**, in quarters: **1, 2, 3, 3½, 3, 0, 3.**

| | Mon | Tue | Wed | Thu | Fri | Sat | Sun |
| --- | --- | --- | --- | --- | --- | --- | --- |
| garden | snow | wind | sun | **rain and sun** | sun | rain | sun |
| hill | wind | sun | rain | rain and snow | rain | snow | rain |
| ridge | sun | rain | snow | snow and wind | snow | wind | snow |
| cove | rain | snow | wind | wind and sun | wind | sun | wind |

Of 125,000 weeks (half quarters allowed on every day, never more than a quarter a night) this is the only one that gives all ten what they want, and it needs every one of the ten. The unit test proves both.

Hints:
1. Four forms hang beside the board, two wishes each. The two behind the doors want something as well. Ring the bell to hear it.
2. Without Thursday the week comes out in one way only. Thursday is the trouble. Look at the little weather house in the waiting room: both of them were half out.
3. In the garden: snow, wind, sun, rain and sun together, sun, rain, sun. A disc can stop between two quarters.

**After, "Both":**

> *"Rain and sun," says the blue door. "That isn't a forecast. That's both."*
>
> *"It is both," says the yellow one.*
>
> It is quiet for a while.

**"I signed it":**

> *"I signed it," says the blue door.*
>
> *"You were asleep."*
>
> *"I was cross, and I wanted my supper. I said storm, and then I signed it."*
>
> *"I thought that was me," says the yellow door.* (He means: all this time he thought it had been only him.)

### 23. `both`, The beam

*"We can't come out," says the blue door. "Not both. It's the beam."* When one end goes out, the other goes in. That is how the house was built.

Ask before the table is ready: *"What would we come out for?" says the yellow door.* Through the window one sees the table, and what is still missing on it. It needs all four: pumpkin, bench, bunting, van.

**The way:** in the middle of the beam is a gap, a hand wide. The small yellow umbrella fits. Wedged in, the beam stays level, and both doors open. The duck looks out at the front.

Hints:
1. The beam only ever lets one of them out. It would have to stay in the middle.
2. There is a gap in it. You have been carrying something of that size since the first room.
3. Put the yellow umbrella into the gap in the beam.

---

# Thursday

A film, outside, then pages. The house turns for the first time in seven years, by an eighth, and stops there. On the corner between the two doors stand Una and Ivo. Behind them the shutters open one after the other. Rain comes over the meadow from the left and sun from the right.

**"Outside":**

> They have lived in one house for sixty years and never once stood in front of it together.
>
> *"You've got old," says Una.*
>
> *"So have you," says Ivo. "It suits you."*

**"The river":**

> On the hill something gives way. The river comes down the valley with a noise like applause and stops being a joke on a sign.
>
> Tilda is standing at the hedge with Gerald. It is two hundred steps from the garden to the hill. She has never been.

**"Five past seven":**

> On Thursday the evening train comes in at five past seven. It is on time.
>
> Rosa gets off first. She looks at the sky, and at the red umbrella Una is holding out to her, and takes it.
>
> *"I'm usually right," she says. "I told them to bring a coat."*

**"The picnic":**

> The table is laid for eleven, and there are fourteen of you. Otis finds spoons.
>
> Bruno's scarf goes once round everybody and is tied behind Otto.
>
> There were five umbrellas, and one of them is holding up a house. You stand under Una's.

**"The card":**

> *THURSDAY. Rain and sun. Bring something to sit on.* It has two signatures.
>
> *"It was fine," says Ivo.*
>
> *"It took seven years," says Una.*
>
> The End

Afterwards the player can stay. The snow hill is green with some snow on it, there are flowers in the garden, the river runs, everybody goes to see everybody. **The weather now follows the week the player wrote, by the real day of the week.** On a Thursday there is a rainbow.

# Strays

Small clouds that have wandered off in seven years. There are eleven. Nothing in the story waits for them. Each hides somewhere and wants one small thing done, by hand or with a jar, and then it goes home over the roofs and sits on the chimney of the Weather House, where one can count them.

| Where | What it wants |
| --- | --- |
| under the bench on the platform | a tap. *It was asleep. It had a ticket.* |
| in the chimney of the station | wind |
| in the watering can by the greenhouse | rain, so that it floats out |
| between the washing in the garden | wind |
| in the well on the hill | sun. It comes up as steam |
| on the horns of the goat | snow, so that the goat shakes itself |
| in the sock of a windsock on the ridge | wind from the other side |
| on top of the Needle | a tap. *It has the nicest view of all of them, and it knows.* |
| in the tub marked vanilla | a tap. *"That's not on the menu," says Otis.* |
| under the footbridge in the dry river | rain. It thinks the river is back |
| in Mica's bag, when the other ten are home | *"I thought it was a parcel," says Mica.* |

When all are home: *Una counts eleven. Ivo makes it twelve. Mica gets back down off the chimney.* A very small cloud goes with Pip from then on.
