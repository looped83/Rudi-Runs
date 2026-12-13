# Rudi Runs

A pixel-art endless runner through Berlin. Rudi the dog runs through 14 zones, from Kreuzberg to the Teufelsberg, then starts over. The game itself is in German.

![Rudi runs through Kreuzberg under the elevated U-Bahn at dusk](.github/screenshot.webp)

## Features

- 14 Berlin zones with their own skyline, street life, music and effects, joined by soft scrolling transitions
- Power-ups, missions with a badge for each one done, and outfits bought with collected treats
- [20 winter obstacles](.github/obstacles.png) with animated animals, cyclists and skaters
- Shared leaderboard ("Bestenliste", top five)
- Progress backup with a personal save code, restorable on any device
- Keyboard and touch, phones in portrait and landscape; on wide desktops the game fills the window with the menu as a column beside it
- Calm mode without shaking and flashing (follows the system's reduce-motion setting)

## Tech

Plain HTML, CSS and JavaScript: no framework, no runtime dependencies, no build step for development (GitHub Pages gets a minified copy, see [Versioning and releases](#versioning-and-releases)). Rendering runs on a 2D canvas with optional WebGL post-processing and a 2D fallback, which also applies where the browser would only render WebGL in software (`?gl=sw` allows it anyway, for screenshots on machines without a GPU). A service worker makes the game playable offline. The leaderboard and backup use Supabase.

Runs on Safari and iOS 16, Chrome and Edge 105 and Firefox 112 or newer. Those versions are set by the banner text sized in container units (`cqw`) and the menu that makes the game behind it `inert`. Older browsers miss only details: `:has()` (one layout rule, Firefox 121), `lvh` (an iOS fix) and `roundRect` (rounded corners, checked before use).

## Run locally

The page needs a simple web server, because `file://` blocks the network requests:

```bash
python3 -m http.server 8000   # or: npx serve .
# → http://localhost:8000
```

## Development

### Project structure

| Path | Contents |
|---|---|
| `index.html` | Markup and meta tags, loads CSS and scripts |
| `css/style.css` | All styling, mobile-first |
| `js/core.js` | Shared state, storage helper, drawing basics; explains the engine's short names |
| `js/zones/` | One file per zone plus shared drawing helpers |
| `js/scenery.js` | Zone list, layer cache, parallax, sky and effects |
| `js/view.js` | WebGL post-processing and layout |
| `js/sprites/` | Sprite pipeline, Rudi, obstacles, road traffic, animals and passers-by |
| `js/game/` | Game state and update, drawing, HUD and missions, street life, game loop |
| `js/audio.js` | Sound effects, chiptune music, haptics |
| `js/leaderboard.js`, `js/save.js` | Leaderboard and progress backup |
| `js/ui.js` | Input, settings, menu, start |
| `js/dev.js` | Developer mode, loaded only once unlocked (five taps on the version, passphrase) |
| `sw.js` | Service worker for offline play |
| `supabase/` | Database schema (mirrors the live database) and its tests |
| `tests/smoke.js` | End-to-end smoke test, network mocked |
| `tests/obstacles.js` | Sprite bounds, lamp response, variants and contact sheets for all zones |
| `tools/build.js` | The minified copy GitHub Pages publishes (`dist/`) |

### Conventions

The scripts are classic scripts loaded with `defer` in a fixed order and share one global scope. Top-level names must be unique, and top-level code may only use names from files loaded earlier. Keep the order in `index.html`. `npm run lint` reads every file's top-level names from `index.html` and checks that each name used is declared somewhere, that no top-level name is declared twice, that no local name hides one of them, and that every file is in strict mode. The order itself is checked only by the smoke test.

### A new zone

1. A file in `js/zones/` with the zone's drawing function (a generator: `yield` after each of its layers, so the build is spread over short steps), and its script tag before `scenery.js` in `index.html`.
2. An entry in the zone list `ZN` (`js/scenery.js`): name, subtitle, drawing function, obstacle mix and short name, plus the optional flags listed above it.
3. One entry each, in the order of `ZN`, in `TINT` (`js/view.js`), `AMBC`, `MOONC` and `AMB` (`js/sprites/pixel.js`), `GRADE`, `FARY` and `SKYP` (`js/scenery.js`), `REFA` (`js/game/draw.js`) and `SONG` (`js/audio.js`). The smoke test fails if one is missing.
4. Zones picked by number or drawing function: `z === 1` and `z === 2` in `js/scenery.js`, `zIdx % NZ === 3` (tram) in `js/game/update.js`. A new zone in the middle shifts these numbers.
5. In `js/game/hud.js`: a mission "Lauf bis …" (`lv…`) for the new zone, and the new count as the goal of the lap mission `z10`.
6. The leaderboard keeps the zone number of each entry: in `lbZone` (`js/leaderboard.js`), add a date from which the new count applies, as `ZN10_AT` does for the change from ten zones.
7. The zone count in the texts: the descriptions in `index.html` and both manifests, this README and the comment at the top of `css/style.css`.

### Checks

The tools for the checks are pinned in `package.json` (the game itself loads none of them):

```bash
npm ci
npx playwright install chromium
npm run lint      # formatting (Prettier) and code (ESLint); npm run format fixes the formatting
npm test          # smoke test: desktop, phone, offline, updates (parts side by side)
npm run build     # the minified copy in dist/; SITE=dist npm test tests it (as CI does)
npm run test:db   # database, on a throwaway Postgres (PG* variables)
```

All three run automatically on every pull request and push to `main`. The smoke test runs its parts side by side, one per CPU core (`SMOKE_JOBS` sets how many); CI splits them across two machines (`SMOKE_SHARD=1/2`, `2/2`) and stops a pull request's older runs when a newer push arrives. When a part fails, its Playwright trace lands in `test-results/`; CI runs without traces for speed and runs the failed parts once more with them (artifact `smoke-traces-1` or `-2`). `npx playwright show-trace test-results/<part>.zip` replays it. ESLint fails only on new problems: the places from before it are listed in `eslint-suppressions.json`. After fixing some of them, `npx eslint --prune-suppressions` removes them from the list.

For a visual check, run `node tests/obstacles.js` after installing Chromium. The PNGs in `test-results/` show the enlarged artwork, variants, animation phases and a strip of each zone at desktop and phone sizes. The strips group the obstacles for inspection. Normal rounds use the zone weights and spacing. Set `WEBGL=1` to require WebGL during the check.

The workflows pin each action to a commit, with its version as a comment. Dependabot opens a pull request once a month for newer actions and npm tools.

### Versioning and releases

[Semantic Versioning](https://semver.org/). The version lives in `js/core.js` (`VERSION`) and is shown at the bottom of the menu's "Optionen" tab.

1. Raise `VERSION` in `js/core.js` and in `sw.js`: patch for fixes, minor for new content and features, major for fundamental rework. Players get a release only through the new service worker.
2. Add a section `## [x.y.z] – YYYY-MM-DD` at the top of `CHANGELOG.md`.
3. Merge. A workflow creates the GitHub release from the changelog section. Once the checks on `main` pass, the Pages workflow publishes the minified copy (`npm run build`); if they fail, the site stays on the last release. Settings → Pages → Source must be GitHub Actions.

The checks fail if `VERSION`, the one in `sw.js` and the newest changelog entry don't match.

## Privacy

No cookies, no tracking, no third-party services except Supabase (EU). Settings stay in the browser. For the leaderboard and the progress backup, Supabase receives the player name, scores, game progress, a random player ID and the start time of each round. The backup can only be retrieved with the player's save code. As with any website, the host (GitHub Pages) and Supabase see the IP address. In the game, "Datenschutz" in the menu explains this to players, and "Meine Daten löschen" deletes everything stored for the player.

## License

Code: MIT (see `LICENSE`). Fonts: SIL Open Font License 1.1 (see `fonts/OFL.txt`).
