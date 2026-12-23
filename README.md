# Games and Random Stuff

[Play The Town That Forgot](https://angjiahui.com/games/the-town-that-forgot) · an escape game in three chapters

[![The floating house at 17 Wren Lane](games/bellweather/cover.jpg)](https://angjiahui.com/games/the-town-that-forgot)

## Chapters

- **Chapter I, A Letter for Nobody**: nine linked puzzles across the house, plus a secret seventh delivery.
- **Prologue, The Register**: after the finale, the workshop clock leads up into the clock tower. Ring the keeper's name on the bells to open the register. Then every clock in town stops, and you restart the tower at the minute the day was lost.
- **Chapter II, The Evening Local**: punch a ticket, seat four forgetful passengers, answer a signal lamp and set the levers.
- **Chapter III, Tomorrow**: balance a broken bridge, turn the engine and give the driver back his name. The story ends here.

Eight story pages are hidden across the chapters. They solve nothing and are kept in the clue book.

## Design

The interface stays quiet so the island can be the colourful part. It uses one paper surface, one ink colour and one brass accent, set in Fraunces and DM Sans. These games were the reference points:

- **Monument Valley** and **Alto's Odyssey**: a flat gradient sky and almost no HUD.
- **The Room**: a clue book and hints in one corner, tools in a single tray.
- **A Little to the Left** and **Unpacking**: soft paper panels and short, plain copy.

The HUD has two clusters. The top left shows where you are and what's next, with brass dots for solved puzzles. The top right holds the hint, clue book, sound and menu. Turning and tools sit at the bottom. Objects wear a small dot, and the tracker shows only what the chapter is about. The next step is named and marked in brass when the player asks for it through the hint button, which glows after two and a half minutes without progress. Press L for object labels.

Each puzzle should need its clue. The unit tests check that every answer is unique and that the railway cannot be guessed on a coin toss.

`journey.js` holds the words, scenery and machines of Chapters II and III. `ambience.js` makes each room's background sound and the theme in code, with no audio files.

All styles live in `games/bellweather/style.css`, starting with the tokens in `:root`.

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

Hooks are opt-in per clone. Pre-commit checks whitespace, catalog paths and JavaScript syntax. Pre-push builds the gallery and runs Playwright against the standalone files using the software renderer. To remove the local hook setting, run `git config --local --unset core.hooksPath`.

`npm run check` lints the code for real bugs (ESLint), checks syntax and runs the puzzle unit tests in tests/unit. The unit tests prove each answer is the only one that works and that hints are built from the puzzle data, not copied in. All answers live in games/bellweather/puzzles.js.

The browser tests open fresh contexts at 1440 × 900 with mouse input and 390 × 844 with touch. Through a small test hook (`window.bellweather`, on only in tests) they wait for the scene to settle and tap parts by name at points the scene confirms are uncovered, so they do not depend on pixel guesses.

| File | Covers |
| --- | --- |
| chapter1.spec.js | A full playthrough of Chapter I, both endings and restart |
| prologue.spec.js | The clock tower prologue and its locks |
| journey.spec.js | Chapters II and III to the end, guidance on request, story pages and the story scenes |
| keyboard.spec.js | Solving a puzzle with only the keyboard |
| layout.spec.js | No overlapping or clipped HUD at six sizes, and axe WCAG 2 A/AA checks |
| saves.spec.js | Old, damaged and impossible saves, and blocked storage |
| audio.spec.js | Audio connections and mute persistence |
| monkey.spec.js | Seeded random play: no errors, and the save stays valid and loads (`MONKEY_SEED`, `MONKEY_STEPS`) |
| visual.spec.js | Pixel snapshots of key screens with the software renderer |

Update snapshots on purpose with `npx playwright test --project=visual --update-snapshots`. CI runs them as an advisory step, since its Chromium can draw text slightly differently. `npm run shots` saves every puzzle close-up at both sizes to screenshots/ for a quick visual review. The build fails if the single-file game grows past its size budget.

Use `MOTION=1 npm test` to exercise full motion, or `SOFTWARE=1 npm test` to test the non-WebGL fallback. Default runs request reduced motion. Set CHROME_BIN for a custom Chromium executable. Run `npx playwright show-report` after a run to see screenshots and any failure traces.

The Game checks workflow builds and tests changes on pull requests and pushes to main. Run it manually with the live option to check the current public game too. The public copy is on angjiahui.com. Publish a new build from the personal-website repo with `npm run sync:game`.

## Feature the games on a website

Upload the contents of dist/ under /games/ on your host. Link to /games/ for the gallery, or use the single self-contained HTML file for a full-page player.

```html
<iframe title="The Town That Forgot" src="/games/bellweather.html"
  style="width:100%;height:90dvh;border:0" allowfullscreen></iframe>
```

For a custom layout, fetch /games/games.json. Each entry has a title, description, inline cover image, relative file name and public URL. Use file for self-hosted games or url for the published version. Use a modern browser with DecompressionStream support. The standalone file needs inline scripts and styles, plus data URLs for images and fonts.

Progress lives in browser storage on the game origin. A different browser or host starts separately. Players sharing a browser profile and origin share a save. The game requires no backend.

## Add another game

1. Create games/your-slug/ with index.html, style.css, game.js and a JPEG or WebP cover. Keep the stylesheet link and module script tags in the same format as Bellweather. Import local JavaScript modules from game.js. Reference local WebP and WOFF2 files with unquoted CSS url() paths.
2. Add a unique slug, title, description, published HTTPS url, entry, cover and any license filenames to games.json. Use a distinct storage key. Include third-party license notices.
3. Add your Playwright spec under tests/ and point it at the new build and published URL. Run checks and open dist/index.html to review your entry.
