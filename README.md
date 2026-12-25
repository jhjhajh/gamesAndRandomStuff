# Games and Random Stuff

[Play The Town That Forgot](https://angjiahui.com/games/the-town-that-forgot), an escape game in six chapters on a small island you can walk all over. It runs in the browser on a laptop or a phone.

[![Pip and Mica the postbird in front of 17 Wren Lane, with the town behind it](games/bellweather/cover.jpg)](https://angjiahui.com/games/the-town-that-forgot)

## The chapters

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

## How it plays

- The island is one place. Walk down any lane, over any hill and up to any door. What you can see from a hilltop you can get to, some of it only once a bridge is mended or a gate is open.
- On a laptop, WASD or the arrow keys walk, Shift runs, dragging looks round and Space uses what is in front of you. On a phone there is a ring for the thumb. Or tap where you want to go, and Pip walks there.
- Indoors a room stands in front of you like a doll's house. Turn it to see its other side.
- Or see it all through Pip's own eyes. The eye at the top, or V, changes the view at any time, and everything can be played either way. Then a room is all round you, you lean in to whatever you tap, and you ride in front when the train leaves. The game remembers which view you had. With `data-eyes="yes"` on its `<html>` tag it begins in this one.
- Nothing is marked on screen. Tap whatever looks interesting. "Show clues and puzzles" in the menu, or L, marks everything.
- A clue is read where it lies, and a puzzle is worked where it stands: by tapping, by dragging or with the keyboard.
- A door with light behind it leads to something unfinished. Out of doors a small lamp does the same.
- The lamp button gives help one step at a time: what to do, where to look, two clues, then the answer. It glows after a few minutes without progress.

## Design

The scene carries the colour, so the interface is one paper surface, one ink and one brass accent, set in Fraunces and DM Sans. These games were the reference points:

- **Breath of the Wild** and **A Short Hike**: the whole island in sight, and nothing in the way of walking to whatever catches your eye.
- **Genshin Impact**: light in two soft steps, thin coloured outlines, and clothes in layers.
- **Monument Valley** and **Alto's Odyssey**: calm colours and almost no HUD.
- **The Room**: a clue book and hints in one corner, tools in a single tray.
- **A Little to the Left** and **Unpacking**: soft paper panels and short, plain copy.

The top left shows where you are and what is next, with a brass dot for each solved puzzle. The top right holds the lamp, clue book, view, sound and menu. Turning and tools sit at the bottom.

The game has no picture and no model files. People, animals, leaves, rock, painted wood and wallpaper are all worked out by the browser from a few lines of code each, and only once they are about to be seen. Whoever is far away gets a rougher version. That is how the detail costs so little to download. [docs/chapters.md](docs/chapters.md) says how each of them is made.

Each puzzle should need its clue. Where a puzzle has only one answer, the unit tests try all the others. They also check that the railway cannot be guessed on a coin toss.

## Where things are

Everything about the game is in `games/bellweather`.

| File | Holds |
| --- | --- |
| game.js | Taps, camera, saves, panels, hints, sound and the whole of Chapter I |
| puzzles.js | Rules and answers of Chapters I to III |
| journey.js | Chapters II and III: words, scenery and machines |
| friday.js, saturday.js, spareday.js | Chapters IV, V and VI, each with its own rules file |
| chapters.js | The chapters in play order. docs/chapters.md explains how to write one. |
| outdoors.js | The open air: which place is where, what stops your feet, the weather and the light |
| land.js | The island itself: hills, coast, water, lanes and grass |
| town.js, life.js | Houses, trees, lamps and the railway line, then the sheep, gulls, smoke and benches |
| train.js | The evening train and its timetable |
| walk.js | Pip, the camera behind them or in their eyes, and finding a way on foot |
| post.js | Mica's six lost letters and what the front doors say |
| rooms.js | The furniture of the house |
| props.js | People, signs, lamps and symbols that several chapters share |
| figures.js, people.js, beasts.js | How the people and the animals are put together, and who there is: skeletons, clothes and faces |
| sculpt.js | What they are modelled with |
| acting.js | How they stand, walk, look round, peck and fly |
| greens.js | Trees, bushes and flowers |
| paper.js, joinery.js | Wallpapers and boards, then turned legs, panels and handles |
| fittings.js | Wheels, suitcases, benches, lamps, hulls and railway cars |
| pictures.js | The family album, the paintings, the film and the view out of every window |
| map.js | The town map |
| ambience.js | Background sound and the theme, made in code with no audio files |
| rescue.js | Opens a save the game cannot draw by putting its half-done puzzles away |
| pace.js | How sharp the picture is, so that it keeps up on every device |
| gl.js | A small WebGL 2 renderer: shapes, lights, shadows and picking. It has the parts of three.js the game needs, under the same names |
| batch.js | Merging still shapes for speed |
| kit.js | Colours, small shapes, smoke and lettering everything else is made of |
| style.css | All styles, starting with the tokens in `:root` |
| start.js | Waits for the typeface, then starts the game |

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

Hooks are opt-in per clone. Pre-commit checks whitespace, catalog paths and JavaScript syntax. Pre-push builds the gallery and runs Playwright against the standalone files. They are copied into `.git/hooks`, so run `npm run hooks` again when they change, and delete them there to be rid of them.

`npm run check` lints the code for real bugs (ESLint), checks syntax and runs the puzzle unit tests in tests/unit. The unit tests prove that the clues for each puzzle lead to its answer, that the hints agree with the rules, and that no two chapters use the same name for a thing.

The browser tests open fresh contexts at 1440 × 900 with mouse input and 390 × 844 with touch. Through a small test hook (`window.bellweather`, on only in tests) they wait for the scene to settle and tap parts by name at points the scene confirms are uncovered, so they do not depend on pixel guesses.

| File | Covers |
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

Update snapshots on purpose with `npx playwright test --project=visual --update-snapshots`. CI runs them as an advisory step, since its Chromium can draw text slightly differently. `npm run shots` saves every puzzle close-up at both sizes to screenshots/ for a quick visual review, and `EYES=1 npm run shots` does so in first person. The build fails if the single-file game grows past its size budget in `games.json`. The limit is 410 kB. The whole island with its six chapters, seen both ways, is 409 kB, about 56 kB of it fonts. The version in separate files comes to about 373 kB when a web server compresses it.

Use `MOTION=1 npm test` to exercise full motion, or `BROWSER=webkit npm test` and `BROWSER=firefox npm test` for the engines of Safari and Firefox (run `npx playwright install --with-deps webkit firefox` once). Default runs request reduced motion. `EYES=1 npm test` plays everything through Pip's own eyes. Set CHROME_BIN for a custom Chromium executable. Run `npx playwright show-report` after a run to see screenshots and any failure traces.

The Game checks workflow builds the game once on pull requests and pushes to main, then runs all browser tests side by side: on a laptop and a phone, on a phone in Safari's engine and on a laptop in Firefox. The stories, and everything about getting around, run once more with full motion, which is how nearly everybody plays. Tests that only look at things at rest are left out there. All of this but Safari and Firefox is played through Pip's own eyes as well. Run it by hand with the live option to play the game that is on the website at the moment instead. The public copy is on angjiahui.com. Publish a new build from the personal-website repo with `npm run sync:game`.

## Feature the games on a website

Upload the contents of dist/ under /games/ on your host. Link to /games/ for the gallery, or use the single self-contained HTML file for a full-page player.

```html
<iframe title="The Town That Forgot" src="/games/bellweather.html"
  style="width:100%;height:90dvh;border:0" allowfullscreen></iframe>
```

For a custom layout, fetch /games/games.json. Each entry has a title, description, inline cover image, relative file name and public URL. Use file for self-hosted games or url for the published version. Any browser with WebGL 2 will do. The standalone file carries its own Content-Security-Policy: only the scripts it was built with can run, and it cannot ask the network for anything. It needs inline scripts and styles. For a site that allows neither, the build also puts the game in separate files into dist/bellweather/.

Progress lives in browser storage on the game origin. A different browser or host starts separately. Players sharing a browser profile and origin share a save. With two tabs open, the older one never writes over the newer game and catches up as soon as it is used. The game requires no backend.

## Add another game

1. Create games/your-slug/ with index.html, style.css, game.js and a JPEG or WebP cover. Keep the stylesheet link and module script tags in the same format as Bellweather. Import local JavaScript modules from game.js. Reference local WebP and WOFF2 files with unquoted CSS url() paths.
2. Add a unique slug, title, description, published HTTPS url, entry, cover and any license filenames to games.json. Use a distinct storage key. Include third-party license notices.
3. Add your Playwright spec under tests/ and point it at the new build and published URL. Run checks and open dist/index.html to review your entry.
