# Games and Random Stuff

Two escape games for the browser, on a laptop or a phone. Pip and Mica the postbird are in both of them.

| | |
| --- | --- |
| [![Pip and Mica the postbird in front of 17 Wren Lane, with the town behind it](games/bellweather/cover.jpg)](https://angjiahui.com/games/the-town-that-forgot) | [![Pip under a yellow umbrella and Mica the postbird, in the air over a valley with rain, snow, wind and sun](games/fairweather/cover.jpg)](https://angjiahui.com/games/the-weather-that-stayed) |
| **[The Town That Forgot](https://angjiahui.com/games/the-town-that-forgot)**<br>Grandpa's clockwork house and the small island around it, in six chapters. | **[The Weather That Stayed](https://angjiahui.com/games/the-weather-that-stayed)**<br>Season Two. One stop further, a valley where the weather has not moved for seven years. It is harder than the first one. |

Each is a story of its own. The second one greets you differently if you have finished the first.

## The Town That Forgot

| | |
| --- | --- |
| Chapter I, A Letter for Nobody | Search Grandpa's house. Nine linked puzzles and one secret delivery. |
| Interlude, The Register | Ring the keeper's name on the tower bells and start the clocks again. |
| Chapter II, The Evening Local | Punch a ticket, seat four forgetful passengers, answer a signal lamp and set the levers. |
| Chapter III, Tomorrow | Balance a broken bridge, turn the engine and give the driver back his name. |
| Chapter IV, Friday's Post | Sort seven years of letters, share out the stamps, set the mill turning and get the bread out. |
| Chapter V, Low Water | Mark the rocks, free the boat, redraw the stars and light the harbour. |
| Chapter VI, The Spare Day | Set the chime drum, turn four keys, light the square and decide what day it is. |

Fourteen story pages are hidden along the way. They solve nothing and are kept in the clue book. Six lost letters lie about the island, addressed only by what a house looks like. The whole story is in [docs/story.md](docs/story.md), so play first.

## The Weather That Stayed

Four jars of weather go with you from the first room on: rain, snow, wind and sun. Pour them on anything. They fill, freeze, move, dry, wake and melt, and nearly every puzzle is worked with them.

| | |
| --- | --- |
| The waiting room | Two hooks hold the door, and two signs say why. |
| The rain garden | Frogs that sing in parts, half a word in a pond, and a pumpkin with somewhere to be. |
| The snow hill | Four sets of tracks, a guest who left no name, and a star that hangs the wrong way up. |
| The windy ridge | Flags that talk, a lamp that answers, and the Needle. There is only one way down from there. |
| The sunny cove | Towels, a tide of shadows, bees, and a van that is stuck on something. |
| The Weather House | A gate with four days on it, the wheel under the floor, and a week that has to be put back in order. |

After the waiting room the four corners can be played in any order. Each has a piece of what opens the house in the middle. The story and every answer are in [docs/fairweather.md](docs/fairweather.md), so play first.

## How they play

- Both are one place out of doors. What you can see from a hilltop you can walk to.
- On a laptop, WASD or the arrow keys walk, Shift runs, dragging looks round and Space uses what is in front of you. On a phone there is a ring for the thumb. Or tap where you want to go, and Pip walks there.
- The eye at the top, or V, changes to Pip's own eyes and back at any time.
- Nothing is marked on screen. Tap whatever looks interesting. "Show clues and puzzles" in the menu, or L, marks everything.
- A clue is read where it lies, and a puzzle is worked where it stands: by tapping, by dragging or with the keyboard. A tap beside it puts it away.
- The lamp button gives help one step at a time.

## Design

The scene carries the colour, so the interface is one paper surface, one ink and one brass accent, set in Fraunces and DM Sans. These games were the reference points:

- **Breath of the Wild** and **A Short Hike**: the whole place in sight, and nothing in the way of walking to whatever catches your eye. Season Two adds a small umbrella to glide with.
- **Genshin Impact**: light in two soft steps, thin coloured outlines, and clothes in layers.
- **Monument Valley** and **Alto's Odyssey**: calm colours and almost no HUD.
- **The Room**: a clue book and hints in one corner, tools in a single tray.
- **A Little to the Left** and **Unpacking**: soft paper panels and short, plain copy.

The top left shows where you are and what is next. The top right holds the lamp, the book of clues, the map, the view, sound and menu. Tools sit at the bottom, and in Season Two the four jars.

Neither game has any picture or model files. People, animals, leaves, rock, painted wood and wallpaper are all worked out by the browser from a few lines of code each, and only once they are about to be seen. Whoever is far away gets a rougher version. That is how the detail costs so little to download. [docs/chapters.md](docs/chapters.md) says how each of them is made, and [docs/fairweather-build.md](docs/fairweather-build.md) what Season Two adds.

Each puzzle should need its clue. Where a puzzle has only one answer, the unit tests try all the others.

## Where things are

`games/bellweather` and `games/fairweather` hold one game each, and `games/common` what both of them use. Each game has a folder for its tests, and a page in `docs` with its story and one on how it is built.

| Both games: `games/common` | Holds |
| --- | --- |
| gl.js | A small WebGL 2 renderer: shapes, lights, shadows and picking. It has the parts of three.js the games need, under the same names |
| walk.js | Pip, the camera behind them or in their eyes, and finding a way on foot |
| land.js, greens.js | Heights, lanes and grass, then trees, bushes and flowers |
| figures.js, people.js, beasts.js | How the people and the animals are put together, and who is in both games: skeletons, clothes and faces |
| sculpt.js, acting.js | What they are modelled with, and how they stand, walk, look round, peck and fly |
| kit.js, props.js | Colours, small shapes, smoke, lettering, signs, lamps and symbols |
| paper.js, joinery.js, fittings.js | Wallpapers and boards, turned legs and panels, then wheels, suitcases, benches, lamps and railway cars |
| train.js | The evening train and its timetable |
| batch.js, pace.js | Merging still shapes for speed, and how sharp the picture is, so that it keeps up on every device |
| rescue.js | Opens a save the game cannot draw by putting its half-done puzzles away |

| Season One: `games/bellweather` | Holds |
| --- | --- |
| game.js | Taps, camera, saves, panels, hints, sound and the whole of Chapter I |
| puzzles.js, journey.js | Rules and answers of Chapters I to III, and what is seen and said in II and III |
| friday.js, saturday.js, spareday.js | Chapters IV, V and VI, each with its own rules file |
| chapters.js | The chapters in play order. docs/chapters.md explains how to write one. |
| outdoors.js, land.js, town.js, life.js | The open air, the island itself, its houses and lamps, then sheep, gulls, smoke and benches |
| rooms.js, pictures.js | The furniture of the house, the family album, the paintings and the view out of every window |
| post.js, map.js, ambience.js | Six lost letters, the town map, and the sound, made in code with no audio files |

| Season Two: `games/fairweather` | Holds |
| --- | --- |
| game.js | Taps, camera, jars, saves, panels, notebook, hints and sound. It knows no place and no puzzle by name |
| places.js, valley.js | The areas in their order, and the valley as numbers: what stands where and how high the ground is |
| station.js, garden.js, hill.js, ridge.js, cove.js, house.js | One area each: words, scenery and how things move. The answers are in the `-rules` file beside it |
| abode.js, meadow.js, gate.js, cellar.js, office.js, thursday.js | The house in the middle from outside, the table in front of it, its gate, its two rooms, and the ending |
| world.js, land.js, water.js, wild.js, stone.js, posts.js, far.js | The open air: ground, river and ice, what grows, rocks, signs and fences, and the mountains all round |
| climate.js, weave.js, clouds.js, air.js, pour.js, jars.js | The weather: where it lies, what it does to everything one sees, clouds, drops and flakes, and what comes out of a jar |
| herd.js, coarse.js | What to draw of all that for each picture: only what is in sight, and simpler shapes further away |
| glide.js, flight.js | The umbrella, and which way through the air leads where |
| folk.js, beasts.js | The people of the valley, then frogs, slugs, a goat, a hare, a magpie, a badger, bees and crabs |
| map.js, signs.js, shell.js | The map, the signs that the puzzles are written in, and rooms with four walls |
| strays.js, ambience.js, saves.js, start.js | Small clouds that got lost, what can be heard, saved games, and the wait for the typeface |

`scripts/build.mjs` makes the pages, and `scripts/pack.mjs` packs a game into a file that unpacks itself. It uses LZMA, which comes out about a seventh smaller than gzip.

## Build and test

Use Node 24 with npm. Run these from the repository root.

```sh
npm ci
npx playwright install --with-deps chromium
npm run hooks
npm run check
npm run build
npm test
npm run test:live
```

Hooks are opt-in per clone. Pre-commit checks whitespace, catalog paths and JavaScript syntax. Pre-push builds the gallery and plays both games in Playwright, as the standalone files they are. They are copied into `.git/hooks`, so run `npm run hooks` again when they change, and delete them there to be rid of them.

`npm run check` lints the code for real bugs (ESLint), checks syntax and runs the puzzle unit tests in tests/unit. The unit tests prove that the clues for each puzzle lead to its answer and to no other, that the hints agree with the rules, and that no two chapters or areas use the same name for a thing.

The browser tests open fresh contexts at 1440 × 900 with mouse input and 390 × 844 with touch. `npm test` plays both games, `GAME=bellweather` or `GAME=fairweather` in front of it only one. Through a small test hook (`window.bellweather` and `window.fairweather`, on only in tests) they wait for the scene to settle and tap parts by name at points the scene confirms are uncovered, so they do not depend on pixel guesses.

| Season One: `tests` | Covers |
| --- | --- |
| chapter1.spec.js | A full playthrough of Chapter I, both endings and restart |
| prologue.spec.js | The clock tower interlude and its locks |
| journey.spec.js | Chapters II and III to the end, guidance on request, story pages and the story scenes |
| friday.spec.js, saturday.spec.js, spareday.spec.js | Chapters IV, V and VI to the end, by tap, by hand and on a small phone |
| explore.spec.js | One look leads to the next without stepping back, every puzzle can be walked to at every stage, and nobody is in two rooms at once |
| beside.spec.js | A tap beside a clue, a puzzle or a page puts it away, and a near miss does not |
| order.spec.js | The whole game solved in a shuffled order: nothing stays shut for good (`ORDER_SEED`) |
| town.spec.js | Getting about: keys, thumb and taps, the gate on the footbridge, hints that know where Pip is, and hundreds of walks that all have to arrive |
| eyes.spec.js | The view through Pip's eyes: changing it, looking round, walking, walls on every side of a room and of each close-up, room to look into at every door, what Pip looks at after a repair, where each page of the story is seen from, and the ride on the train |
| post.spec.js | The lost letters, the doors they belong to, and sitting down |
| hands.spec.js | Dragging, turning and threading, clues read in place, and furniture that answers |
| feedback.spec.js | Repairs that last, parts that go into the bag, help one step at a time, doors and Mica |
| keyboard.spec.js | Solving a puzzle with only the keyboard |
| layout.spec.js | No overlapping or clipped HUD at six sizes, the town map, and axe WCAG 2 A/AA checks |
| saves.spec.js | Old, damaged and impossible saves, and blocked storage |
| robust.spec.js | Accidents that must not cost progress: double taps, a stray Escape, two tabs, a full browser, a reload during a story |
| audio.spec.js | Audio connections and mute persistence |
| monkey.spec.js | Seeded random play: no errors, and the save stays valid and loads (`MONKEY_SEED`, `MONKEY_STEPS`) |
| visual.spec.js | Pixel snapshots of key screens |

| Season Two: `tests/fairweather` | Covers |
| --- | --- |
| each.spec.js | Every puzzle by itself: the way there, every move by tap or by jar, and the pages that follow |
| whole.spec.js | The whole story in one go, from the train to the table in the meadow, with every page in its order |
| order.spec.js | The four corners of the valley in a shuffled order, with a reload now and then (`ORDER_SEED`) |
| ways.spec.js | Every door with one tap from both sides, why a shut one is shut, and every clue that lies about |
| station.spec.js, garden.spec.js, hill.spec.js, ridge.spec.js, cove.spec.js, house.spec.js | What is special about each area: moves by hand, wrong tries, papers to read, and what stays changed |
| glide.spec.js | Over the edge with the umbrella and without it, warm air, the sea, and a way home from wherever one can come down |
| strays.spec.js | The small lost clouds, and the page they get |
| keyboard.spec.js, layout.spec.js | The game without a mouse, and nothing on top of anything else at six sizes and on the map |
| saves.spec.js, robust.spec.js | Old, damaged and missing saves, the save of the first game, and accidents that must not cost progress |
| monkey.spec.js | Seeded random play with taps, drags, keys and weather |

Update snapshots on purpose with `npx playwright test --project=visual --update-snapshots`. CI runs them as an advisory step, since its Chromium can draw text slightly differently. `npm run shots` saves every puzzle close-up at both sizes to screenshots/ for a quick visual review, and `EYES=1 npm run shots` does so in first person. The build fails if a game grows past its size budget in `games.json`: 410 kB for the first and 560 kB for the second. In one file the first is 409 kB and the second 530 kB, about 56 kB of each being fonts. In separate files, compressed by a web server, they come to about 373 and 491 kB.

Use `MOTION=1 npm test` to exercise full motion, or `BROWSER=webkit npm test` and `BROWSER=firefox npm test` for the engines of Safari and Firefox (run `npx playwright install --with-deps webkit firefox` once). Default runs request reduced motion. `EYES=1 npm test` plays everything through Pip's own eyes. `QUICK=1 npm test` works everything out but paints nothing, which is several times as fast on a machine without a graphics card, and `QUICK=4 npm test` paints every fourth picture. Set CHROME_BIN for a custom Chromium executable. Run `npx playwright show-report` after a run to see screenshots and any failure traces.

The Game checks workflow builds the game once on pull requests and pushes to main, then runs all browser tests of both side by side: on a laptop and a phone, on a phone in Safari's engine and on a laptop in Firefox. The stories, and everything about getting around, run once more with full motion, which is how nearly everybody plays. Tests that only look at things at rest are left out there. All of this but Safari and Firefox is played through Pip's own eyes as well. Run it by hand with the live option to play the games that are on the website at the moment instead. The public copies are on angjiahui.com. Publish a new build from the personal-website repo with `npm run sync:game`.

## Feature the games on a website

Upload the contents of dist/ under /games/ on your host. Link to /games/ for the gallery, or use the single self-contained HTML file for a full-page player.

```html
<iframe title="The Town That Forgot" src="/games/bellweather.html"
  style="width:100%;height:90dvh;border:0" allowfullscreen></iframe>
```

For a custom layout, fetch /games/games.json. Each entry has a title, description, inline cover image, relative file name and public URL. Use file for self-hosted games or url for the published version. Any browser with WebGL 2 will do. The standalone file carries its own Content-Security-Policy: only the scripts it was built with can run, and it cannot ask the network for anything. It needs inline scripts and styles. For a site that allows neither, the build also puts each game in separate files into a folder of its own in dist/. The map and a few buttons set where they are in a style attribute, so such a policy needs style-src-attr 'unsafe-inline'.

Progress lives in browser storage on the game origin. A different browser or host starts separately. The second game looks there whether the first has been finished, so keep both on the same host. Players sharing a browser profile and origin share a save. With two tabs open, the older one never writes over the newer game and catches up as soon as it is used. The game requires no backend.

## Add another game

1. Create games/your-slug/ with index.html, style.css, game.js and a JPEG or WebP cover. Keep the stylesheet link and module script tags in the same format as Bellweather. Import local JavaScript modules from game.js. Reference local WebP and WOFF2 files with unquoted CSS url() paths.
2. Add a unique slug, title, description, published HTTPS url, entry, cover and any license filenames to games.json. Use a distinct storage key. Include third-party license notices.
3. Add your Playwright spec under tests/ and point it at the new build and published URL. Run checks and open dist/index.html to review your entry.
