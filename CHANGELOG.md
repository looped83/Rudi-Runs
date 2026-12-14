# Changelog

All notable changes to Rudi Runs. Versions follow [Semantic Versioning](https://semver.org/):
**major** for fundamental rework, **minor** for new content and features (zones, outfits, modes), **patch** for bug fixes and small adjustments. In-game texts are German; they are quoted as they appear, with a translation where it helps.

## [1.72.2] – 2026-12-14

### Removed

- Removed the thought bubbles above Rudi to keep the view clear during runs.

## [1.72.1] – 2026-12-14

### Fixed

- The two power-up missions now show the magnet and Turbo bubbles at full badge resolution on cards and in the mission list.

## [1.72.0] – 2026-12-14

### Changed

- Treats, gold treats, tennis balls and socks share a transparent sprite atlas across the run, thought bubbles and menus. Landing poses follow the ball's hop, and each pickup has its own particles.

## [1.71.2] – 2026-12-14

### Fixed

- Rudi keeps his golden wings after a double jump until the rubber duck power-up expires, including with reduced motion enabled.

## [1.71.1] – 2026-12-14

### Fixed

- Turbo’s rainbow now tapers into Rudi’s hindquarters and follows each running and jumping pose so its leading edge stays hidden behind him.

## [1.71.0] – 2026-12-14

### Changed

- Redrew all six power-ups for the game and help menu. Glass bubbles, fitted tartan, feathered wings, rainbow trails, magnetic arcs, slow-motion echoes and heart pickups now share the new artwork and respect reduced motion.

## [1.70.1] – 2026-12-14

### Fixed

- At Spreeufer, the paving under the railing, benches and pedestrians now moves with them. A narrow drainage joint separates the walkway from Rudi’s running lane, which keeps its original speed.

## [1.70.0] – 2026-12-14

### Changed

- Spreeufer now follows a single Oberbaumbrücke past the riverside warehouses and moored boats. The U1 crosses behind the towers. The bridge and quay lights reflect in the Spree, with a wet stone promenade for Rudi and the obstacles.
- Kreuzberg and Spreeufer share one running height through their transition.

## [1.69.0] – 2026-12-14

### Changed

- All twelve outfits have new illustrations on the tiles, in the preview and beside the title. The free outfit is now called “Halsband” and shows Rudi's red collar with its gold bell. Existing selections and unlocks carry over.
- The animated outfits match the illustrations, including the red scarf and bow tie, red and black cap, dark headphones and striped party hat.

### Fixed

- The whistle's blue afterimages follow the current outfit and jumping pose.

## [1.68.2] – 2026-12-14

### Changed

- Kreuzberg has a finer full moon and still stars. Birds glide and flap behind the clouds, and the distant plane has steady lights. In portrait, the moon sits clear of the Home button across level changes.

## [1.68.1] – 2026-12-13

### Fixed

- The cyclist's lights stay on the bike as the lane shifts in Kreuzberg. The headlight fades onto the road and both lights have a smaller glow so the rider stays visible at night.

## [1.68.0] – 2026-12-13

### Changed

- All 20 obstacles have new winter artwork, including the colour and accessory variants. The kettle grill has a snowy lid and the mulled wine comes on a wooden shelf.
- Birds flex their flight feathers, the boar gallops, the cyclist pedals and the skater shifts weight while pushing. The kite follows the gusts. Sprite poses share cached lighting data and keep their original collision boxes.

## [1.67.0] – 2026-12-13

### Changed

- Kreuzberg at night has a new skyline, snow-covered tenements, illuminated shops, a four-car U1 on a cast-iron viaduct and a wet street. Rudi and the obstacles share an asphalt lane between the two kerbs, with the original jumps and collisions.

## [1.66.0] – 2026-12-13

### Changed

- Rudi runs with 24 hand-aligned poses from a sprite sheet. His stride follows the street speed, with his outfits, coat, lighting and paw prints following the new poses.
- Rudi now jumps and lands in 24 sprite poses. His paws follow the height of short, held and double jumps, and his coat and collar follow his back and neck.
- After the last hit Rudi stumbles, falls and settles into the snow in 22 poses. Three stars circle above him, continuing on the results screen. The calm setting keeps the stars still.

## [1.63.0] – 2026-12-12

### Changed

- Rudi jumps like a dog: rising, he tips his nose up, pushes off with his hind legs stretched out behind and tucks his front paws to his chest; at the top he draws all four in, and falling he tips forward and reaches for the ground with his front paws. Head, ears and tail follow his flight
- His landing gives: the body sinks in on touchdown and springs back, deeper the harder he lands (a high or double jump more than a short hop), with his head nodding after. Before, he sank by a single pixel. His trot is unchanged

## [1.62.0] – 2026-12-12

### Changed

- Rudi trots instead of galloping: his legs swing in diagonal pairs (the near front leg with the far hind leg), so all four can be told apart. Each leg bends at shoulder or hip, elbow or knee and wrist or hock; in the swing the paw folds up behind and reaches forward to land, and its pads show as it turns over. The legs on the far side are darker, the near ones outlined, and the hind legs are a little stronger. In a jump he stretches, tucks and reaches for the landing with them
- His tail wags at a calmer beat of its own and springs with his bounce and his landings; before, it was tied to his steps, too fast to follow, and stood almost still
- Paw prints in the snow fall where each paw touches down

### Fixed

- The streaks of a gust of wind no longer shoot across the screen, at times from left to right, once a round has run for half a minute: their speed was multiplied by the time since the start instead of adding up

## [1.61.1] – 2026-12-12

### Changed

- The Home button stays in the top bar during the round too. Tapping it (or key H) pauses the game and asks "Runde beenden?" as in the pause; closing the popup leaves the game paused

### Fixed

- Combo and record no longer collide in the game's top bar on small phones: the record shows a gold cup instead of the word "REKORD", everywhere. On the first iPhone SE the record used to wrap onto two lines and push the hearts into the text below, on the later SE and similar phones a six-digit record ran into the combo. Screen readers still hear "Rekord"

## [1.61.0] – 2026-12-12

### Added

- A Home button (a pixel house) in the pause and after the round: on phones left of the menu button, on wide screens before the pause and sound buttons. It goes back to the start screen with the title, the attract run through Kreuzberg and "Los geht's"
  - After the round it goes at once; a name prompt for the Bestenliste still open counts as skipped, the name can follow in the menu as before
  - In the pause it asks first, as the round ends there: "Runde beenden?" with the round's points and treats, "Zum Start" or "Weiterspielen". The round counts like one ended with "Runde beenden" (record, treats, missions, Bestenliste), only without the result screen. Escape or a tap beside the popup goes back to the pause
- Key H does the same with a keyboard; "So spielst du" shows it ("Zum Start"), on touch the house button

## [1.60.0] – 2026-12-12

### Changed

- The three missions on the start screen, in the pause and after the round are round badges now, like achievements, instead of small boxes: the picture in the badge, its ring the progress, a piece per step (one closed ring for goals with many steps, such as 30 treats). Below it the goal, the label in brighter letters with a dark outline like the hint below the button, and the reward in gold with a treat in front. No more progress line ("Bisher 2/4"): the ring shows it, screen readers still hear it
- Done missions get a gold ring and a glowing badge with the stamp at its corner; after the round the badge lights up and grows for a moment, then turns over to the next mission, marked "NEU" as before
- On wide screens the three stand further apart, so each label reads as its own

## [1.59.1] – 2026-12-12

### Fixed

- Developer mode (for the developer only):
  - Taps on the version beyond the fifth no longer close the passphrase popup, and they leave the keyboard open; it closes with "Abbrechen" or Escape
  - Turning it off no longer reloads the page and closes the menu: only the developer card goes, the menu stays open at the top of "Spiel". A developer run under way ends first and counts for nothing, as always

## [1.59.0] – 2026-12-12

### Changed

- The outfit tiles show each outfit on its own, drawn as a picture of its own in the outfit's colours (the hat, the scarf, the shades and the rest; "Ohne" (none) an empty hanger), as big as the mission badges. The stage above them still shows Rudi wearing the outfit
- Locked outfits, missions not done yet and levels not reached yet are all shadows now; missions and levels were dimmed grey before
- The crown and the headphones are just the crown and the headphones: no more twinkling star by the crown and no note rising from the headphones, in the menu and on the run

## [1.58.1] – 2026-12-12

### Fixed

- Developer mode (for the developer only): the passphrase is asked in a popup in the look of the name entry after a round, with Rudi's head on its frame, instead of a field below the version that had shrunk to a sliver and had to be scrolled to. On phones it stands high above the keyboard, and once unlocked the menu shows "Spiel" with the developer card on top

## [1.58.0] – 2026-12-12

### Changed

- The menu has tabs in the look of the mission tabs, so it no longer runs on and on: "Spiel" (game: leaderboard, outfits, missions), "Hilfe" (help: how to play, power-ups, points, levels) and "Optionen" (options: settings, save, privacy, the version). They stay at the top while the menu scrolls. On phones the menu is less than half as long as before
  - The column beside the game on wide desktops has the same tabs instead of the gear and keeps the tab chosen; a new outfit puts an orange square on "Spiel" until it shows
  - The burger menu always opens on "Spiel"; the developer card (developer only) sits at its top
  - Tablets and narrow desktop windows set each tab in two columns that end level: on "Spiel" the outfit stage fills its column and Rudi stands three times his size, on "Optionen" the sleeping Rudi and the version sit at the foot of the right column
  - Phones turned sideways put the tabs in the bar between the title and the buttons, so the menu's head takes half the height; the narrowest ones (iPhone SE) show only Rudi's head as the title
- "Spielstand": the code and "Kopieren" (copy) stay side by side in narrower columns too, as on the iPad mini held upright and on phones turned sideways

## [1.57.0] – 2026-12-12

### Changed

- Developer mode, redone in the look of the new menu (for the developer only):
  - The "Entwickler" card sits above the other cards, over both columns on tablets, framed in pink. The 14 levels are their landmarks with the level number; a tap only chooses one, the box below tells its name and effect, and "Los" in that box starts the run there
  - Lap, invulnerable, autopilot, tempo and info are rows like the settings, each with what it does; on a desktop the key sits beside the name. "Zählt nicht" says what a developer run leaves out, and "Entwicklermodus ausschalten" turns it off
  - In a run one panel holds the six power-ups, tempo, still frame and next frame, and now also invulnerable and autopilot as switches, so a phone reaches them without the menu. On phones in portrait it sits centred below the street, in landscape centred in the sky under the score, never over Rudi; on a desktop each button shows its key
  - The info line is a small box of three lines under the hearts (frame rate, tempo and WebGL; level and lap; distance, speed and difficulty step) and no longer runs into the combo

## [1.56.0] – 2026-12-11

### Changed

- The menu, redone throughout, in the column beside the game and in the burger menu alike:
  - "Top 5" is now the "Bestenliste" (leaderboard): a line under the title says where you stand and how far it is to the next place ("Du bist auf Platz 3 · noch 4.721 bis Platz 2"), or how far your record is from the list. Each row shows the landmark of the level the run ended in, and your own row is framed in gold with Rudi's head. Places nobody holds yet read "noch frei". A record that would make the list but has no name gets the name field right there
  - Outfits: Rudi stands big on a small stage in the outfit you wear. Below him the outfits are tiles of his whole head, hat and all, edge to edge, six to a row and all the same size. Hovering tries one on, a click puts it on; on touch a tap puts it on, or shows a locked one dimmed with what it takes. Below each locked tile its price (the medal: missions done), below the next one a bar towards it; a new one has an orange square until you try it on
  - Missionen: larger badges without labels, six to a row with the last row centred, the active ones framed in orange. Below them the mission chosen, at first the active one of the tab, with its state, the best so far and its reward. The two "Sauber" shields carry their level number
  - "So spielst du", "Power-ups", "Punkte" and the new "Level" card: tiles and strips of icons, with a box below that tells about the one chosen. "Level" shows every level's landmark and what it does, the levels not reached yet dimmed
  - Settings as rows with what each one does; "Spielstand" with the code in a box and the field for another device's code folded away; "Meine Daten löschen" in red
  - Tablets and narrow desktop windows show the burger menu in two columns: the leaderboard, outfits, missions and "So spielst du" on the left with the sleeping Rudi and the version at its foot, the rest on the right
  - Small phones: the title, headings, mission tabs and the save code fit without running over the edge
- "Rückenwind!" (tailwind) on the level banner is now "Rückenwind", like the other level effects

### Removed

- The bars to the next outfit and to the medal above the outfits and missions: the outfit tiles and the mission count show the same

## [1.55.6] – 2026-12-11

### Fixed

- Wide windows on devices without touch and without hover (pen tablets, TVs, some preview renderers) show the menu as the column on the right instead of below the game: every window now has either the column or the burger menu

### Removed

- The old framed layout, which no window used any more: the frame around the game, the record and treats row on the start screen and the key hints below the game (record and treats stand in the menu, the keys in "So spielst du"). The page is a little smaller

## [1.55.5] – 2026-12-11

### Fixed

- With WebGL on, a running power-up's glow no longer burns Rudi out yellow or white next to a street lamp: it lights the darker street and walls around him as before and his light fur only a little, so he keeps his colours and still glows

## [1.55.4] – 2026-12-11

### Fixed

- The double jump's wings grow from Rudi's shoulders instead of floating above his back: two golden feathered wings (the far one darker, behind him) that sweep up and back, flap up, middle and down, quicker in the air, and ride along with his gallop; lying after the last life they rest on his back
- A long pop such as "QUIETSCHE-ENTE!" no longer jumps aside as it appears, which read as the text showing twice: a pop grows around its own middle, and one too wide for that keeps its size

## [1.55.3] – 2026-12-11

### Changed

- The score pops ("+250", "KNAPP! +10", "SOCKE! +100" …) are sharp: drawn at the screen's own resolution above the picture, with whole pixels of the font, a dark outline and drop shadow and a two-tone fill like an arcade score. They pop up a step bigger for a moment, and a new one no longer covers one still showing but sits a line above it
- Shorter texts, all in capitals: "SOCKE! +100" instead of "SOCKE GEKLAUT! +100" (no longer cut off on phones), "MANTEL HÄLT!" (coat held), "AUTSCH! NOCH 2 LEBEN" (ouch, 2 lives left)

### Fixed

- With the WebGL picture the pops are no longer mirrored in the wet street, blurred by the glow or crossed by the scanlines

## [1.55.2] – 2026-12-10

### Fixed

- After the last life, the glow of an active power-up slides along with Rudi instead of staying behind where he fell: the light around him, the magnet's rings and the double-jump wings go with him (lower, as he lies flat), and so does his shadow. The turbo's rainbow no longer hangs in the air behind him once he is down

## [1.55.1] – 2026-12-10

### Fixed

- No more lights without a source: a red warning light on a tower in the distance no longer glows on a building in front of it (as on the Brandenburger Tor's attic) when its tower is hidden behind that building; only where the top of its mast shows does it light its surroundings. Neon signs and lit windows behind something in front fade out with it, and a lamp post passing in front no longer puts them out
- At a level change the lights of the zone going and the zone coming fade with them across the soft seam instead of shining at full strength from a place you can barely see (the red light over the Spree in the sky when Tempelhof comes in)
- Potsdamer Platz: the red lights of the clinker tower, the tent roof's mast and the round glass tower sit on them again instead of floating in the sky behind
- Funkturm: the red light on the ICC's third roof frame sits on it instead of in the air beside it
- On phones in portrait, with many power-ups running at once, their line no longer runs under the hearts

## [1.55.0] – 2026-12-10

### Added

- Developer mode, for the developer only: five taps on the version number at the bottom of the menu ask for a passphrase (only its SHA-256 is in the code; it needs https). It stays on until the tab is closed or "Ausschalten" ("turn off") is pressed, which reloads the page. Its code (`js/dev.js`) is loaded only once unlocked, so normal players never download it
  - Menu section "Entwickler" ("developer"): a tap on any of the 14 levels starts a run there, in lap 1, 2 or 3; switches for invulnerable (obstacles burst, no life lost), autopilot (Rudi jumps by himself, the player can still jump), tempo 0.5×, 1×, 2×, 4× and an info line (frame rate, level, lap, distance, speed, difficulty step, WebGL, lives)
  - In a run: a bar in the bottom left corner with the six power-ups at a tap, tempo, a still frame (a tap on the game moves it on by one frame) and the info line; on a desktop also keys: 1–6 power-ups, T tempo, F still frame, N next frame, G invulnerable, B autopilot, I info
  - Marked throughout: a pink frame round the game, "DEV" in place of the record, "Entwicklermodus · Start in Level …" above the start button, "Entwicklerlauf – Zählt nicht für Rekord und Top 5" at game over
  - A developer run saves and sends nothing: it is never registered with the database (`rudi_start`), so even a run sent by mistake would be refused there; no Top 5 entry, record, farthest run, treats, missions, cloud save, and a run cut off is not booked at the next start. Nothing changes on the server: unlocking it by hand in the console gains nobody anything

## [1.54.0] – 2026-12-10

### Changed

- When Rudi loses his last life he no longer flies off and turns upside down: he drops flat on his belly, slides a little way along the pavement with snow spraying up in front of his nose and stays lying there dazed, three stars circling above his head (the ones behind it smaller and dimmer). The game-over screen comes a little later, so the stars show before it

## [1.53.6] – 2026-12-10

### Fixed

- When "Neue Version laden" (load new version) appears, the start, pause and game-over screens no longer jump up: the offer lies over the bottom edge of the screen and takes no room of its own, so title, missions and buttons stay where they were. On phones in landscape it sits in the bottom right corner, beside the content

## [1.53.5] – 2026-12-10

### Changed

- Phones in portrait are fair again after the closer zoom: Rudi runs a little further left and the whole run is about 13 % slower there, so there is almost as much time to react to what comes as before the zoom (at the start 1.33 s instead of 1.09 s, at top speed 0.59 s instead of 0.49 s). Scores grow a bit more slowly on the phone in return

## [1.53.4] – 2026-12-10

### Changed

- Smooth on devices that can only render WebGL in software (no GPU, or a driver the browser blocks): there the game keeps the 2D picture instead of the glow, bloom and reflections, which cost about 200 ms per frame without a GPU. In Lighthouse on mobile (no GPU) the blocking time drops from about 16 s to 0.4 s and, together with the points below, the performance score rises from 70 to 88 and accessibility from 93 to 100
- The progress bars (next outfit, missions) grow by `transform` instead of `width`, so their animation runs without a layout per frame
- Zoom is no longer forbidden in the viewport (accessibility checks flag that); pinch and double-tap zoom on the game stay off as before, through `touch-action` and Safari's gesture events
- GitHub Pages now publishes a minified copy of the game (`npm run build`, `tools/build.js`): about a third less to download on a first visit (scripts and CSS about 312 KB → 204 KB with gzip). The repository stays plain source without a build step; the checks test the minified copy, and it is published only once they have passed

### Fixed

- A second install of the same release that fails (for example when the connection drops) no longer deletes the running release's offline copy

## [1.53.3] – 2026-12-10

### Fixed

- A change made while the progress was being saved, such as the name entered right after a round, is now saved as well. Before, it could count as saved without ever reaching the database, until the next change

### Changed

- The automatic checks take about half as long: the parts of the smoke test run side by side, on two machines, Chromium is kept between runs, and an older run of a pull request stops when a newer push arrives. Checks that waited a fixed time now wait for what they check, so a slow machine no longer fails them

## [1.53.2] – 2026-12-10

### Fixed

- Holding or double-tapping the game on an iPhone no longer opens the iOS text selection, its loupe or the callout menu: the touch on the game itself is cancelled (buttons and the name field keep theirs), and nothing in or around the game can be selected; the name field still allows copy and paste

## [1.53.1] – 2026-12-10

### Changed

- Closer in on phones in portrait: the scene is zoomed in by about a quarter, so Rudi, the obstacles and the street are larger and easier to make out. The view ahead is a little shorter, so late in a run there is a bit less time to react; the HUD and buttons keep their size

## [1.53.0] – 2026-12-10

### Changed

- Berlin's landmarks drawn true to the real buildings:
  - Fernsehturm (in all seven zones where it stands): real proportions (368 m) – the sphere sits lower (centre at 212 m), the concrete shaft ends at 250 m, and above it the antenna is red and white all the way up, in two steps of width with a thin rod at the tip, instead of a long grey stick with a short striped top
  - Brandenburger Tor: slender Doric columns (about 8.5 to 1) and a middle passage half as wide again as the others
  - Siegessäule: the square plinth with its reliefs below and the round hall of columns above it (they were the wrong way round), a thicker fluted column in four drums with the gilded garlands between them, the gallery under Victoria
  - Berliner Dom: the great dome stands high on its drum with arched windows above the portal, the corner towers rise higher, as on the real Dom
  - Rotes Rathaus (Alexanderplatz and Museumsinsel): three floors of windows, the clock lower on the tower under the open belfry with its arches, the gallery with four corner turrets
  - Funkturm: restaurant at 55 m and viewing deck at 125 m of 150 m, the legs closer together at the foot
  - Gedächtniskirche: in the right order as seen from the Kurfürstendamm – the low octagon on the west, then the ruin, the hexagonal bell tower and the foyer on the east; the octagon is lower than before
  - Olympiastadion: the Olympic rings hang between the gate towers, as on the real Olympic Gate, instead of a "BERLIN" banner
- Every sign in the scenery reads clearly: M, N and W are drawn wider so they look like capitals (not "n"), K and Ä are clearer, CRÊPES and CAFÉ carry their accents, the letters sit on whole pixels so they stay sharp, and their glow is softer so it no longer fills the gaps between strokes
- Signs that were too small for their text are as wide as it now (Funkturm pavilion, chestnut stand, landing stage, street signs in Kreuzberg); a tree no longer stands in front of the FLOHMARKT sign, a lamp and a child no longer cover WINTERWELT
- The row of houses behind the street looks like Berlin: a closed block under one eaves height instead of loose towers of different heights; Gründerzeit houses with mansards, dormers, bay windows and corner turrets with copper domes, firewalls and side streets, a brick church with its green spire; prefab slabs in the east, stone fronts with copper roofs in Mitte, post-war blocks in the west, a few towers only at Potsdamer Platz. The far skyline has fewer tall towers
- Street signs in Kreuzberg have room round their names

### Fixed

- The U1 in Kreuzberg no longer drags two lights along behind it: the light of its windows sits in its three cars

## [1.52.2] – 2026-12-10

### Changed

- The frame rate is set to 60 Hz by default: on 120 Hz displays the game draws half as many frames, so the phone stays cooler and the battery lasts longer. Anyone who chose 120 Hz in the settings keeps it

## [1.52.1] – 2026-12-10

### Changed

- Balls only come bouncing along the pavement, never floating beside obstacles: where one would come next to an obstacle, a treat comes instead
- A ball has no glow or light of its own any more, so it is easy to see as it bounces

### Fixed

- No more red glow floating in the sky without a source at a level change: the warning lights and other lights of a level only shine where that level is already (or still) shown

## [1.52.0] – 2026-12-10

### Changed

- More things cast real light into the scene: the Spätis' and clubs' neon signs, the windows of the U-Bahn and the tram and the sparks under the train, the zones' highlights (Christmas market huts and tree, Quadriga, museum domes, the searchlights at the Brandenburg Gate), cyclists' front and red rear lamps, a bouncing ball, the taxi's roof sign and the cars' red tail lights next to their headlights
- Up to 12 point lights at once instead of 8

### Fixed

- A clean browser console: no more repeated warnings about reading back canvas pixels ("Multiple readback operations using getImageData"). The grain of the scenery is read in bands through one small helper canvas kept on the CPU, and cached sprites keep their finished pixels, so their glow outline and light no longer read them back from the canvas. The picture stays pixel for pixel the same

## [1.51.0] – 2026-12-10

### Changed

- Long runs keep getting harder: from 40,000 a new step comes every 20,000, without end, with a little more speed (up to +35 %), more back-to-back obstacles and more moving ones; the spacing still always fits one jump
- Hearts get rarer from Level 5 to Level 10 (to about a third) and come at most once per level
- From 40,000 power-ups come a little less often and run a little shorter

## [1.50.0] – 2026-12-10

### Changed

- Balls with the pavement to themselves bounce along it: catch them low in passing or time a jump; a shadow shows where they are, they land with a little dust and a soft thud, no obstacle comes up beside them, and the magnet still pulls them in

## [1.49.0] – 2026-12-10

### Changed

- The power-ups show on Rudi and glow: the magnet draws pink field lines and sparks in towards him, the double jump puts two flapping golden wings on his back and leaves a glowing ring when he uses it, the dog whistle trails blue afterimages and sends out sound rings, and the coat gets a glint sweeping over it and bursts in a blue ring of sparks when it holds off a hit
- Meeting a dog friend, a glowing pixel heart rises over Rudi with two small ones, instead of a plain ♥
- Rudi's thought cloud shimmers softly, the wish inside glows, and a few sparks fly as it pops up

## [1.48.0] – 2026-12-10

### Changed

- Turbo's rainbow trail is more detailed and glows: shaded bands with a glossy top line, a wave that runs away from Rudi, twinkling sparkles drifting off it and a soft coloured glow above and below

### Fixed

- With Turbo, Rudi's rainbow trail reaches all the way to the left edge, on desktop and in portrait, instead of ending a little before it

## [1.47.0] – 2026-12-10

### Changed

- A crisper picture with the same night mood: the glow around bright areas is finer and weaker, the wide light streaks and the moon's light shafts are softer, and the coloured fringes at the edges are gone
- The houses in the back and the row behind the street are only slightly blurred, the depth blur stays only towards the bottom edge, and a gentle sharpening brings out the pixel edges; the film grain is halved
- Street lamps, cars' headlights, Rudi's aura, the burst of light and the warning lights shine as before

## [1.46.1] – 2026-12-10

### Fixed

- No more dark blots passing over the road at the bottom edge again and again: the blurred foreground (bollards, grass) is left out where the road runs in front (portrait and desktop), and is no longer drawn there at all
- The soft round light spots (blurred snowflakes over the picture) are gone: they drifted so slowly that they looked stuck
- The wet street's reflection stays on the pavement where the road runs in front, instead of mirroring houses and people faintly onto the tarmac
- Kreuzberg: the small drain below the kerb is gone, it could not be told for one and repeated along the road

## [1.46.0] – 2026-12-10

### Added

- More light in the WebGL picture: while a power-up runs, Rudi glows in its colour (coat blue, magnet purple, turbo orange …) and lights up what is around him, breathing gently and fading over the last second
- Taking a treat or a power-up sets off a short burst of light on the spot, brighter the longer the combo runs
- The red warning lights on towers and masts (TV tower, Funkturm, cranes …) now cast a red glow into the sky while they blink, stronger at night
- Room for eight instead of six point lights at once, so the new lights do not push out the cars' headlights or the glowing items

## [1.45.1] – 2026-12-10

### Fixed

- No more glowing white blot on the road at the bottom edge: the blurred heap of snow in the foreground is left out where the road runs in front (portrait and desktop), and so are the two bike stands that looked like bubbles there. Both only stand at the kerb where there is no road
- The headlight beams of the cars and the bus fade out ahead instead of ending in a hard edge

## [1.45.0] – 2026-12-10

### Added

- Desktop in landscape: the road in front with its traffic (cars, taxis, vans and the double-decker bus) now shows below the street too, as in portrait. The scene moves up a little to make room. Only where the window is tall enough to keep the scene above it; phones in landscape and very wide, low windows stay as they were

## [1.44.1] – 2026-12-10

### Fixed

- After a hit, only Rudi blinks again: obstacles and figures no longer flicker along with him or show his silhouette (Safari/iPhone). The shared buffer of the sprite lighting is cleared before each sprite again, as before 1.43.0

## [1.44.0] – 2026-12-10

### Changed

- The traffic on the road in front (portrait) is more detailed and more varied: small car, saloon, van with a coloured stripe, Berlin taxi with its roof sign and a double-decker bus with lit windows, passengers and doors. The cars have shaped bodies with tinted, mirroring windows, round wheels in their arches, door seams, mirrors, lights and bumpers
- Less work per frame: each vehicle is drawn once into its own picture at the road's scale and kept, instead of from dozens of rectangles each frame (about 4× faster in a quick measurement). The headlights reach a little further at night

## [1.43.0] – 2026-12-09

### Added

- Power-ups, treats and the cars' headlights light up the street, houses and fog around them (WebGL post-processing): each power-up in its own colour, stronger at night

### Changed

- Smoother zone changes: the glow and blur of the next zone's layers are computed in a background worker (js/zone-worker.js) instead of between frames; it looks the same. Where the browser has no OffscreenCanvas, the page does it itself as before
- Less work per frame: the lighting of Rudi and the other figures is about 15–35 % faster per figure; it looks the same

## [1.42.4] – 2026-12-09

### Fixed

- The row of power-ups in the menu can be reached and scrolled with the keyboard (Tab, then the arrow keys) and is announced with its heading

## [1.42.3] – 2026-12-09

### Changed

- Less work per frame: the reflection on the wet street is drawn by the WebGL post-processing instead of in up to 58 strips on the canvas each frame; it looks the same. Without WebGL the canvas still draws it

## [1.42.2] – 2026-12-09

### Changed

- Code cleanup without visible changes: the flicker of the neon signs creates no garbage per frame any more

## [1.42.1] – 2026-12-09

### Fixed

- The Molecule Man in the Spree stands solid silver again instead of half see-through
- At the Teufelsberg the pines at the edge of a repeating stretch keep their whole crown (before: cut off straight where the forest repeats)
- At the Funkturm the motorway comes out from behind the ICC instead of starting in mid-air
- Life in the windows no longer shows through what stands in front of them: balconies and the Späti sign in Kreuzberg, the huts and the Herrnhut star at Alexanderplatz, the hill, trees and strings of lights in the Mauerpark, the arcade at Potsdamer Platz, the corner turret on the Kudamm, the balcony at Charlottenburg Palace and the top of the wall at the East Side Gallery
- The soft skyline, the row of houses behind it and the grass in front no longer show a hard step where they repeat

### Changed

- Smoother on weaker phones: the next level is prepared in more, shorter steps (each layer on its own), so no frame waits for a whole level
- Code cleanup without visible changes: shared helpers for passers-by and steam, the animations in the levels create no garbage per frame, dead code removed; AUDIT.md describes the current state

## [1.42.0] – 2026-12-09

### Changed

- Level 14, Teufelsberg, is drawn anew, as rich in detail as Kreuzberg:
  - The hill under the moon: pines on its snowy slopes and the sledging run lit by its lamps, with sledges on it; on top the old listening station – the long building with graffiti on its walls, the towers with their torn radar domes, the big one on the high round tower, a mast and red lights, the fence round it all
  - Far off on both sides the glow of the city, the Funkturm on the left and the TV tower with its lit ball on the right
  - The Grunewald: pines with tall trunks, rusty red where the bark peels, and cloudy crowns under snow; birches with drooping twigs round a bench; owls blinking in the pines
  - The sledging hill with its tracks, children waiting on top and riding down one after the other, scarves flying and snow spraying, straw bales at the end of the run
  - The feeding rack with two deer, the hunter's high seat with its ladder, the frozen Teufelssee with cracks in the ice, the moon on it, reeds, a hole in the ice with two ducks and a jetty
  - In front: a board with the map of the Grunewald, the signpost to the Teufelsberg, the Teufelssee and the Drachenberg, a nest box on a pine, a log pile with its mark, a rose hip bush with a robin, the fence along the path with a sledge leaning on it, a bench with a mitten left behind; now and then snow slides off a branch
  - The forest path: trodden snow with sand showing through, sledge tracks, footprints and the trail of a boar, pine needles, cones and twigs

## [1.41.0] – 2026-12-09

### Changed

- Level 13, Olympiastadion, is drawn anew, as rich in detail as Kreuzberg:
  - The stadium on a match night: the ring of tall stone pillars lit from below, the gallery behind them with lamps and people at the railing, the gates below with their numbers, some open with stairs inside, some shut behind a grille; the floating roof with its floodlights and slim columns, the fans on the top rows against the light
  - The far stands rising above the roof, full of fans in winter coats and the club colours, with aisles and a walkway between the tiers; flags waving, cameras flashing and a wave running round the crowd; the screen under the roof showing "RUDI 1:0"
  - The Marathon gate open on the pitch: the lower stands, the blue track, the boards with running lights, the green with players and the ball; the fire burning in the bowl on its pier
  - Two bronze athletes on stone plinths, the ticket office with its sign and fans queueing, the two gate towers with their carved wreaths, the "BERLIN" banner between them in two spotlights, flags and red lights on their masts; fans with scarves, flags and a child on the shoulders on their way
  - Beyond: the pines of the Grunewald, the Funkturm far off and the bell tower on the Maifeld with its lit belfry and the bell
  - In front: a signpost to the stadium, the Maifeld and the S-Bahn, the entrance under its canopy with turnstiles and a steward in a high-vis vest, the scarf stand with bobble hats and a vendor, a snack van with its hatch lit and steam from its vent, two fans at a standing table with steaming cups, crowd barriers and a bin full of cups
  - The forecourt: granite slabs with snow in the joints, the kerb, confetti and footprints

## [1.40.0] – 2026-12-09

### Changed

- Level 12, Funkturm & Messe, is drawn anew, as rich in detail as Kreuzberg:
  - The Funkturm in floodlight: its four steel legs narrowing to the top with crossed braces in every section, the restaurant hung on the tower with lit windows and guests at their tables, the lift going up and down inside, the viewing deck, the mast with its aerials, red lights blinking; the ticket pavilion at its foot with its lit sign
  - The motorway behind on its piers: lamps, a blue gantry with its signs and cars driving both ways
  - The trade fair hall with tall lit windows, banners, its sign and the canopy over the doors; the glass bridge over to the ICC
  - The ICC like a silver ship: its panels, the steel trusses on its side, two bands of windows, the lit lobby with people, ducts and stairs on its roof, its sign; flags waving in front
  - Beyond: the city and, far away, the hill with the old listening station and its radar domes, where the run ends
  - In front: an advertising column with posters, the bus shelter with a lit poster and someone waiting under the stop sign, bike stands with a bike under snow, a taxi waiting at its rank with the sign lit and steam from the exhaust, the stairs down to the S-Bahn with its sign, trees in lights, bollards and modern lamps
  - The forecourt: concrete slabs with a ribbed guiding strip, a manhole cover, snow on the kerb and slush with lights in it

## [1.39.0] – 2026-12-09

### Changed

- Level 11, Schloss Charlottenburg, is drawn anew, as rich in detail as Kreuzberg:
  - The palace in floodlight: the Neuer Flügel with its balustrade, vases and statues and a risalit glowing blue; the raised old palace under its mansard with dormers and smoking chimneys, risalits with pediments, the balcony over the portal; tall windows on the main floor under triangles and arcs, some with drapes or a chandelier, arched windows below, mezzanine windows under the cornice
  - The drum with its windows, the green dome with ribs, little dormers and snow, the lantern, and Fortuna on her globe turning with the wind, her sail arching over her head
  - The orangery: fifteen tall arched windows with orange trees in their tubs behind the glass, the door with a wreath, a pediment over the balustrade
  - The Christmas market in front: huts selling mulled wine, paper stars, gingerbread hearts, wooden toys and candles, a sign on every gable, snow and icicles on the roofs, lights along the eaves; the big tree with its fence and presents; the Great Elector on horseback on his pedestal with the four captives
  - Beyond: the town hall's tall tower with its clocks and copper cap, the power station with two chimneys and red lights, a baroque church tower, far away the Funkturm with its lit restaurant
  - In front: the gilded fence of the palace garden on its stone base, stone pillars with urns and fir sprigs, the market's sign, the gate between two fighting statues with a crown and a lantern on its arch, box trees in planters, a bench with a forgotten scarf, gas lamps with wreaths, and a carriage waiting with its white horse in a red blanket, the coachman in his top hat and two passengers under a rug; the horse's breath steams in the cold
  - The forecourt: small setts in segmental arcs behind a granite curb, the ruts of the carriage and hoof prints in the snow

## [1.38.0] – 2026-12-09

### Changed

- Level 10, the Kurfürstendamm, is drawn anew, as rich in detail as Kreuzberg:
  - Gründerzeit blocks along the boulevard: shop windows dressed for Christmas with dresses, jewellery, shoes, perfume, watches, books and film posters, garlands of fir with lights, lit signs and canopies under snow; above them a mezzanine, framed windows with triangular and curved pediments, balconies with railings, a bay window up the middle with its little copper dome, a corner turret with a dome and lantern, the cornice with dentils, the mansard with dormers and chimneys
  - The broken old tower of the Gedächtniskirche in floodlight: its stone, arcades, the clock, twin windows lit, the hollow crown with its steel stubs, the portal with its gold mosaic; the bell tower and the octagon in blue glass glowing from inside, a gold cross on top
  - A Christmas market at the church's feet: huts with lit counters, snow on their roofs and lights along the eaves, people strolling
  - The café in its rotunda: curved windows with guests at their tables, the pink sign, the terrace on the roof under the striped canopy with its scalloped edge, lights and a golden finial
  - Beyond: the towers by the zoo, one with its roof plate held out, one cut slanting; the long block of the fifties; the Europa-Center with bands of windows, signs on its base and the star turning on top; the department store with arched windows, strings of lights and its lit glass roof
  - In front: a planter with a little lit fir, a pile of giant presents in the light of spotlights, the bus shelter with its lit poster, people waiting and the stop sign, trees wrapped in lights, the kiosk with papers and magazines, a cart roasting chestnuts with steam rising, a barrel organ and its player in a top hat, the old lamps with three lanterns and red banners
  - The pavement: granite slabs along the shops and the mosaic of small setts with a row of diamonds in dark stone

## [1.37.0] – 2026-12-09

### Changed

- Level 9, the Potsdamer Platz, is drawn anew, as rich in detail as Kreuzberg:
  - The tower in red-brown clinker: its piers, golden bands at each step, the viewing deck on top with its rail, lights and flagpole, the arcade below lit with shops and people
  - The green traffic-light tower on its plinth: the column with golden rings, the glazed cabin with the policeman in it, the lights, the clock lit at night
  - The centre under its tent roof: lit offices behind sunshades, the forum open with its Christmas tree, lit shops, the cinema's sign, the cables and the mast over the roof in snow
  - The round glass tower with its floors, fins and a band of light at the top, the lit lobby; the tower with the LED screen, its spotlights, glass panels and the plant on its roof
  - Beyond: the Philharmonie and the chamber hall in facets of gold with the foyer lit, the Neue Nationalgalerie with its black roof over the lit glass hall, the Matthäuskirche in striped brick, glass towers with stepped and slanted crowns and blinking lights
  - In front: the entrance to the U- and S-Bahn in glass with its signs, a mulled wine hut with gingerbread hearts, a garland of lights, a star and steam from the pot; pieces of the Wall on show, painted with a face, tags and a flower, with their plaques and chewing gum; an information board, people with shopping bags; the toboggan run of the winter fair on its scaffold with stairs, people sliding down on tubes, lights along the run and straw bales at its end; tall lamps with blue banners
  - The ground of polished granite with lights mirrored in it and the line of the Wall in a double row of setts with its bronze plate

## [1.36.0] – 2026-12-09

### Changed

- Level 8, the Mauerpark, is drawn anew, as rich in detail as Kreuzberg:
  - Beyond the park: the stadium with its stand, the roof lit from the pitch, a scoreboard and two lattice masts of floodlights with their beams; the hall sunk into its bank of snow under four shallow vaults; rows of Gründerzeit houses with lit windows, dormers and chimneys; the Gethsemanekirche in brick with its tall lit windows, the rose window in the gable, clock, pinnacles and spire
  - The flea market: the old freight shed in brick with lit windows and its sign on the roof, four stalls under striped roofs selling clothes, records, lamps and hot punch with steam rising from the pot, stallholders and people browsing
  - The hill in snow, its far side in shadow, with drifts, sledge tracks and a trodden path with footprints and lanterns; bare trees and strings of lights on the ridge; the big swing on two frames of round timber, people sledging down both slopes, a child pulled up on a sledge, a snowman; Gründerzeit houses with balconies and window life at the end of the park
  - The amphitheatre: granite steps under snow full of people, some filming with their phones, and the karaoke on its stage with a cargo bike full of speakers, a lit laptop, a singer under a spotlight
  - In front: a signpost to the flea market, the karaoke and the swing, a dealer in old things under a small tent with coats, a mirror, a lamp, a typewriter, a globe and records; the graffiti on the inner wall with a piece reading RUDI, a dog's face, letters, tags and drips, a fresh piece half done and someone spraying on a ladder; a fire barrel with two people warming their hands; a busker with guitar, amp and an open case with coins; a bench in the snow, a tree full of lights
  - The ground: the perforated concrete slabs of the old patrol road with snow in their holes, footprints and Rudi's paws beside them

## [1.35.0] – 2026-12-09

### Changed

- Level 7, the East Side Gallery, is drawn anew, as rich in detail as Kreuzberg:
  - The wall has eleven kinds of murals now: rainbow stripes with clouds and birds, a laughing sun, hearts, a word in red with a dove, a little car under the stars, people of all colours holding hands, a sunset with a sailing boat, circles and a triangle, a peace dove under a rainbow, the city's outline under a big moon, a meadow of flowers with a bee; over them tags, stickers, chipped paint and rust, the segments' joints and the rounded top under snow
  - A gap in the wall looks through to the Spree and the lights of the far bank mirrored in it
  - Behind the wall: tower blocks with balconies, Christmas stars and candle arches in their windows; the club in red brick with its neon sign, lights on its roof and steam from its chimney; a new glass tower with a blinking light on top; the arena with its LED band and a screen
  - Across the river: the Oberbaumbrücke with its two towers, the Molecule Man in the water, the Treptowers, the lights mirrored in the Spree
  - On the street: a souvenir table under a parasol with postcards and painted bits of the wall, the currywurst truck with a striped awning, a menu board, a standing table and customers, bikes in their rack, a photo booth with its lit sign and red curtain, e-scooters in the snow, one fallen over; people taking pictures at the wall
  - The pavement and the red bike lane with a painted bike, a tyre's track, footprints and Rudi's paws

## [1.34.0] – 2026-12-09

### Changed

- Level 6, the Museumsinsel, is drawn anew, as rich in detail as Kreuzberg:
  - The Berliner Dom stands in floodlight: the great dome in copper green with gilded ribs, a ring of lit dormers, the lantern with its little cupola, the orb and the cross; the drum with paired columns and lit windows; the corner towers with lit lanterns and copper domes, the rear towers peeking over the roof; two storeys of arched windows between pilasters, angels on the balustrade, the portal with paired columns, the gold mosaic in its great arch, lit doors, statues on top and steps under snow
  - The Humboldt Forum's baroque front: windows in stone frames with pediments, triangular and curved in turn, a floor with straight cornices, small windows under the frieze, a rusticated ground floor, the balustrade with its statues; the portal with two orders of columns, the archway lit into the courtyard, the tall window over it and the dome on its drum with the golden cross
  - The Altes Museum with eighteen Ionic columns before the hall lit from inside, its murals and doors, two banners, the inscription in gold, eagles on the cornice, the attic with its relief and the horse tamers in bronze on its corners, the great stair under snow
  - Beyond the water: the Alte Nationalgalerie as a temple on its podium with the rider on the stair and the colonnades, the Bode-Museum's dome over the Spree with a bridge, the Friedrichswerdersche Kirche with its pinnacles, the Fernsehturm and the Rotes Rathaus with its lit clock
  - In the Lustgarten: a cellist under the lamp with the case open for coins, an advertising column with its posters, the great granite bowl with snow in it, a marble group from the Schlossbrücke on its red pedestal, a painter at the easel with the Dom on the canvas, a book stall under its tarpaulin with a lantern, visitors and a guide with her umbrella, hedges and trees of lights
  - The granite slabs with a curb of setts, snow, a bicycle's track, footprints and Rudi's paws

## [1.33.0] – 2026-12-09

### Changed

- Level 5, the Brandenburger Tor, is drawn anew, as rich in detail as Kreuzberg:
  - The gate stands sharp on Pariser Platz: fluted columns with capitals and bases, passages you see through to the avenue and its lamps, triglyphs and a cornice with dentils, the attic with its relief, all washed by floodlights; on top the Quadriga as the square sees it, from the front: four horses abreast, a foreleg raised, Victoria with her wings spread and the staff with the wreath, the iron cross and the eagle, snow on them
  - The guard houses at its sides, a hotel with three flags, a garland along its front, a canopy and potted firs, a Christmas tree with baubles and gifts, the glass front of the academy with lit floors and people on its stairs, an embassy with its flags; people on the square, some with their phones raised to the gate
  - Behind it: the Reichstag with its lit glass dome, the floodlit portico and the flags on its towers, the Siegessäule with its gilded rings and its golden Victoria, the Tiergarten with lamps along its avenue, searchlights sweeping the sky
  - Where Rudi runs: a chestnut roaster with glowing coals and a smoking pipe, a painted bear on its plinth, a carriage in red lacquer with a coachman in a top hat and a white horse under a red blanket, an info stele with a map of the square, a pedicab with a green cabin, crowd barriers, trees of lights and gas lamps with wreaths and red bows
  - The square's light granite slabs with snow, carriage tracks, hoof prints, footprints and Rudi's paws
- At the Alexanderplatz, people in the windows no longer show through the big Christmas tree

## [1.32.0] – 2026-12-09

### Changed

- Level 4, the Alexanderplatz, is drawn anew, as rich in detail as Kreuzberg:
  - The Fernsehturm stands sharp over the Christmas market instead of small and blurred far away: the shaft lit from below with a column of lit stair windows, the sphere with its steel skin, the moon's sheen and two rings of lit windows, the antenna in red and white with blinking red lights; at its foot the pavilion with the folded roof, its glass lit and the "FERNSEHTURM" sign over the doors
  - The market huts have planked fronts and gables, striped awnings, lit counters with their goods (mugs and a steaming pot of "Glühwein", gingerbread hearts hanging in front, roasted almonds in paper cones from a copper drum, crêpes from two hot plates), fir garlands with lights under snow, icicles, a lantern and a figure on each ridge: a star, a reindeer of lights, a little fir, golden bells
  - A children's carousel with a striped roof under snow, a scalloped canopy with bulbs and a mirrored column; its horses go round, rising and sinking, some with a child on them
  - A Christmas pyramid: a punch bar below, floors of carved figures above (angels, a miner, a nutcracker, a shepherd with his sheep), candles on every floor and the big rotor turning on top
  - The department store with many windows lit late, a curtain of lights from its cornice, lit shop windows with gifts and stars and a Herrnhut star at its corner; the big Christmas tree in front with snow on its branches, baubles, strings of lights, its star and gifts at its foot; visitors at the huts
  - The big wheel has braced legs, a double rim trussed to its spokes, gondolas hanging level and swaying a little, lights chasing round the rim and a lit hub; its boarding platform and the ticket booth stand in front
  - Round the square: the travel house with its lit crown, the Marienkirche with its green spire, the hotel tower, the Haus des Lehrers with its mosaic frieze and the domed congress hall, the Rotes Rathaus with its clock tower and the Berlin flag
  - Where Rudi runs: garlands with hanging stars from lamp to lamp, a star on every lamp post, the tram's contact wire, the tram stop with a glass shelter, a lit poster and the stop sign with its green H, the World Clock with its drum of time zones, the lit hour ring and the planets on top, standing tables with mugs and a lantern, a fire bowl, the frozen Fountain of Friendship between Peoples with its enamelled bowls and icicles and pigeons on its rim, a sign to the S- and U-Bahn
  - The square's granite slabs with snow, footprints and Rudi's paws; in portrait the street below with two tram tracks set in setts
- The tram has passengers in its windows and windows in its doors

## [1.31.0] – 2026-12-09

### Changed

- Level 3, the Tempelhofer Feld, is drawn anew, as rich in detail as Kreuzberg:
  - The old airport stands sharp across the field: the long terminal with its canopy over glass hangar gates, lamps under the canopy and light in some of the hangars, the office floors with stair towers lit floor by floor, the main hall with tall lit windows and three flags waving on its roof, floodlight masts on the apron
  - In front of it the "Rosinenbomber", a four-engined propeller plane in bare metal with snow on its back; at the end of the terminal the radar tower with its white radome and a blinking red light
  - The field under snow, with drifts, grass showing through, a trodden path and sledge tracks; the runway with edge stripes, centre line and its numbers; a windsock; people out on the field: someone flying a kite on a long line, walkers, a dog, a cyclist; the community garden with raised beds, a painted shed with fairy lights and dry sunflowers
  - Beyond the field: low rows of houses, the Schöneberg gasometer as a lattice drum, the Fernsehturm and a line of trees with poplars
  - Where Rudi runs: the dog run with its sign, a dispenser for bags and a wire fence, a map of the field, raised beds of pallets with kale and a watering can, a park bin, the waffle truck with a lit counter, fairy lights, a gas bottle and a menu board, bikes at a rack, a bench, a hawthorn with red berries and the barbecue area's sign
  - The old taxiway with grit, sealed cracks, the yellow guide line, white marks, drifted snow and skate tracks
- The kites over the field: a diamond with its spars and a tail of bows, a delta with two fluttering ribbons

## [1.30.0] – 2026-12-09

### Changed

- Level 2, the Spreeufer, is drawn anew, as rich in detail as Kreuzberg:
  - The Oberbaumbrücke stands sharp in the middle distance instead of blurred far away: seven brick arches with lighter voussoirs, the far bank showing through them, piers with ice round their feet, the lit arcade under the U1 with lamps hanging in its arches, the two towers with lancet windows, a crenellated top, corner turrets and a stair turret, the steel span between them, lanterns at both ends and the bridge's mirror image in the river
  - A small U1 crosses the bridge now and then, one way and back the next time, its headlight ahead
  - On the river: a houseboat frozen in at its moorings (lit windows with someone walking past and a cat on the sill, a smoking stove pipe, a little fir and fairy lights on the roof, a lifebuoy, a bike on deck), the excursion ship "Spreeperle" laid up in the ice with a flag and a string of lights, mooring piles with a blinking red light, ice floes with swans and ducks
  - The far bank: brick warehouses with stepped gables, glass offices and flats on the quay with its row of lamps, the Treptowers with a lit crown, the Molecule Man in the river; the lights are mirrored in the water, ice lines the bank
  - The excursion boat on its way across the far water has a lit saloon with people, a sun deck, a flag and a string of lights
  - The riverside walk: a railing of rings and bars with love locks, gas lamps, a weeping willow, the beach bar with icicles, mugs on the counter, stacked deck chairs, a palm wrapped in fleece and a "Glühwein" board, canoes on their rack, benches under snow, a lifebuoy, a bin, a bike and the gate to the landing stage
  - The walk is paved with a granite kerb, small setts and big slabs, a dog's tracks in the snow; in portrait the quay wall and the frozen river lie below

## [1.29.0] – 2026-12-08

### Changed

- Every power-up is drawn anew, outlined and lit like the treats, at the same size and with the same hitbox as before:
  - The dog coat ("Hundemantel") is Rudi's own: red check with dark and light stripes, a gold hem, the cream fleece at the neck and a gold D-ring for the leash
  - The heart is glossy, in shade at its lower right, and beats twice in a row about once a second
  - The Turbo bolt is bevelled, with a lit edge and a glowing core; now and then it flashes and sparks jump off it
  - The Fleischwurst is bent to a horseshoe, a magnet after all: grained skin with a sheen on top, the aluminium clips on its ends as the poles
  - The rubber duck ("Quietsche-Ente") has a curl on its head, a wing, a darker belly, an eye with a glint and a blush, and it rocks
  - The dog whistle ("Hundepfeife") is silver, with a darker mouthpiece, the chamber's rim and rivet, the sound slot, a gold ring and a red cord; sound rises from it in small arcs
- The glass around a power-up is a round bubble instead of a square frame: tinted glass, denser towards the rim, the rim lit from the top left, a crescent of light in front of the item and light gathered at the bottom right. A glint runs round inside the glass and now and then a star twinkles on it
- The menu's power-up list shows the new pictures
- In the calm picture the heart, the bolt and the duck keep still and the bubble does not twinkle
- The bubble and the frames are built in quiet moments after the start, so a power-up's first appearance costs no time in the round

## [1.28.14] – 2026-12-08

### Fixed

- A new round no longer shows leftovers of the last one for a moment: the pigeon flock, the guinea pigs, the tram's sparks, the screen shake, or Rudi's last pose

### Changed

- The wild boar and the cyclist stretch a leg fully where it just cannot reach (before: a slight bend)
- Code cleanup without visible changes: the drawing and the game logic of a frame are split into named steps (which the browser also optimizes earlier), shared helpers for lamps, trees and the snow colour, dead code removed
- The leaderboard database no longer keeps the old interface for app versions up to 1.6.8

## [1.28.13] – 2026-12-08

### Changed

- Smoother on weaker phones: the game creates far less garbage per frame (about half), so the browser pauses less often to clean up
- The blurred foreground keeps only the strip that is visible: 3 MB less memory per zone
- Passers-by are drawn ahead in quiet moments instead of during the first frames of a zone
- The start screen's timer stops during a round and while the game rests in the background

## [1.28.12] – 2026-12-08

### Fixed

- Screen readers name the playing field, read the lives as "Leben: 2 von 3" and announce the result when a round ends ("Neuer Rekord! 3.190 Punkte, 42 Leckerlis.")

### Changed

- The installed app keeps a fixed identity, also if its start address ever changes
- The README names the oldest supported browsers (Safari and iOS 16, Chrome and Edge 105, Firefox 112), and AUDIT.md describes the current state

## [1.28.11] – 2026-12-08

### Fixed

- A player with the same name as yours on the leaderboard is no longer taken for you: your entry is recognised by the number the leaderboard gives it, so the place shown, whom to overtake and whom you overtook are right again. Until your next record the name still decides

### Changed

- The truck at the East Side Gallery reads "CURRYWURST" instead of the name of a real stand
- The page may only load its own files and talk to the leaderboard (Content-Security-Policy)
- The automatic checks run fixed versions of their tools, updated once a month

## [1.28.10] – 2026-12-08

### Fixed

- The menu says below the save code when the progress was last saved ("Zuletzt gesichert: heute, 14:32."), or why it was not; a save the leaderboard turns away for a moment is tried again
- Runs that waited for a name for more than a week, or that were started before loading a save code, are dropped quietly instead of being reported as not accepted
- The first sound of a round (the start jingle) no longer goes missing on Safari
- No errors on a slow first visit before the game has its size
- Turning the phone or resizing the window no longer adds graphics memory each time; where the glow effects cannot be built, the game stays with the plain picture instead of trying again on every return

## [1.28.9] – 2026-12-08

### Fixed

- A round is no longer lost when the page reloads or the app is closed in the middle of it (iOS can reload the app after a while in the background, an update reloads it too). The next start books it as if it had been ended with "Runde beenden": treats, missions, record and the leaderboard, and says so below the start button ("Deine letzte Runde ist gebucht: …")

### Changed

- Small pixel text is at least 9 pixels high: badge names and tabs, key hints, the missions' small lines, "Überspringen" and the version. The badges in the menu fit as many to a row as their names allow

## [1.28.8] – 2026-12-08

### Changed

- Fewer hitches when the next zone is prepared during a round: its graphics are built in smaller steps, the longest now about half as long. On Safari the steps follow right after a frame instead of interrupting one

## [1.28.7] – 2026-12-08

### Fixed

- Bikes, skaters, boars, pigeons, crows and ducks no longer catch up with the obstacle before them on wide screens. They come in at their own speed from the edge, and the wider the screen, the more they gained: on a phone in landscape two obstacles could reach Rudi almost at once. They now start further out and arrive with the same spacing as everything else, on every screen
- A jump is equally high at every frame rate. A short tap jumped up to 4 pixels lower on a slow device than at 120 Hz

## [1.28.6] – 2026-12-08

No change in the game: checks for the code behind it.

### Changed

- Every script runs in strict mode, and a new code check (ESLint) catches names used but declared nowhere, names declared twice and local names hiding a game-wide one, as soon as a change adds one
- The tools for the checks are pinned in `package.json`; the checks run the same way locally and on GitHub (`npm run lint`, `npm test`, `npm run test:db`)
- The smoke test checks that every table kept per zone has one entry for each zone, and the README lists everything a new zone needs

## [1.28.5] – 2026-12-08

### Changed

- New save codes have 12 characters (RUDI-XXXX-XXXX-XXXX), far too many to guess; codes with 8 characters stay valid. The code stays on one line in the menu, also on small phones
- Loading a save code: after many wrong codes in a short time, the leaderboard asks for a minute's patience ("Gerade zu viele Versuche – bitte in einer Minute nochmal.")
- "Meine Daten löschen" also sends the save code, which the leaderboard now asks for once a save exists, so nobody can delete someone else's progress with the player id alone
- The leaderboard keeps how long each entered run took, to set its limits by real runs later
- The leaderboard caps new rounds and new saves per hour and saves in total, so nobody can fill the database

## [1.28.4] – 2026-12-08

### Fixed

- A new release no longer leaves the game broken offline or mixes files of two versions. Each release is now loaded whole into a cache of its own before it is offered; if a single file fails, the old release stays as it was. "Neue Version laden" appears once everything is there, and a tap starts it; otherwise it starts with the next visit. Before, every file updated on its own, so a release that added a file (like the four zones of 1.19.0) could fail to start offline, and a dropped connection or an early reload could mix old and new scripts. The switch to this way of updating asks for "Neue Version laden" twice, once
- The game no longer clears the offline data of other sites under looped83.github.io when it updates
- Links to other pages of the site are no longer answered with the game, and a failed load of the page itself is never kept for offline play

## [1.28.3] – 2026-12-08

### Fixed

- Space on a focused button or link outside a round (an outfit, a badge, "Kopieren", sound) no longer starts a run: the button does what it says. In a round Space still jumps, even with the focus left on the pause button
- A swipe in the menu that starts on one of the square buttons ("Kopieren", "Speichern", "Laden", "Meine Daten löschen") scrolls again; buttons no longer block scrolling, only the game itself does
- Names are cleaned the same way as on the leaderboard: a name cut to 14 letters no longer ends in a space (the own entry was then shown as "reicht für Platz" instead of "Platz"), and number signs such as ² or ½, which the leaderboard drops, are dropped right away
- On older browsers without rounded rectangles (Safari before 16, e.g. iOS 15), drawing Rudi's collar no longer fails
- The name field suggests "z. B. Bello" instead of "z. B. Rudi-Fan", a name the leaderboard refuses

### Changed

- The line under the start logo and the preview image for shared links say "Von Kreuzberg bis zum Teufelsberg" (from Kreuzberg to the Teufelsberg, the last of the 14 zones) instead of "bis zum Ku'damm"

## [1.28.2] – 2026-12-08

### Changed

- The banner at the start of a level, which says where Rudi is now, is much bigger on every screen: the zone name grows with the width of the game (up to about twice its old size on desktop), the "LEVEL x/14" line and the subtitle grow with it, and on phones in landscape the height of the screen caps it so it stays clear of the street
- Desktop windows narrower than 1100 px no longer show the game in a frame with the menu below it: the game fills the window, as on phones, and the menu opens from the burger button next to pause, sound and music. From 1100 px on, the menu stays the column on the right. The game keeps the same 320 px view ahead as before

## [1.28.1] – 2026-12-08

### Fixed

- The hook and load of the crane in the background hung in front of the row of houses before it, though the crane stands behind them. Everything that moves with the far skyline (the crane's hook, the red lights on cranes and towers, the star on the Europa-Center, the searchlights behind the Brandenburg Gate) is now drawn behind that row and in the same haze; the Ferris wheel at the Alex stays in front of it

## [1.28.0] – 2026-12-08

### Changed

- Every obstacle is drawn anew, with the same hitboxes as before:
  - The wheelie bin has a lid with a handle, a label, the lifting comb, ribs and snow on top; the bollard is cast iron with a white reflective band and a rounded cap of snow
  - The e-scooter stands on its stand, with a fender and red tail light, a lamp and a display that breathes in green while it waits for a rider
  - The crates have handle slots, ribs and grips, with bottles in brown and green on top and one gone
  - The warning beacon flashes once a second and fades out like a real warning light, and lights the board below it
  - The park bench is cast iron and wood under snow; now and then someone left a red mitten or a paper cup on it
  - The kettle grill holds a sausage and a corn cob, the embers glow between them, the light flickers and now and then a spark flies up with the smoke
  - The Christmas tree stands in a wooden tub, its branches droop, it has baubles and snow; fairy lights chase along its garlands and the star shimmers
  - The mulled-wine mugs carry a star or a heart, an orange slice sits on top, the steam curls up and fades
  - The suitcase has corner guards, stickers and four wheels, and its luggage tag swings
  - The kite rocks in the wind, its line sags a little, and its tail with the bows streams away from the flyer, as the wind blows, instead of towards them
  - The wild boar gallops in eight steps instead of four: a heavy front with a bristly crest, the long snout with tusks, slim legs, the tail up. Its breath steams in the cold, its hooves throw up snow
  - The crow is a hooded crow, the crow of Berlin: grey with a black head, wings and tail. Gliding, it spreads its finger feathers
  - The pigeon has wing bars, the shimmer on its neck and a tail with a dark band; the duck is a mallard drake with a chestnut breast, the blue speculum, a curled tail feather and webbed feet; the rabbit's ears are dark at the tips; the black cat has a white bib and whiskers
  - The cyclist wears a helmet, the bike has mudguards, a pannier and reflectors turning in the spokes; the skater's board has trucks and the sneakers white soles; the tourist carries a backpack and a scarf
- Things knocked away (a bin, a bench, a suitcase …) tumble as they fly; heavy ones turn slower. Animals run or fly off
- The sprites take their palette from their own drawing, so no colour can go missing; the people of one colour share one palette

### Fixed

- The flying pigeon was drawn about 9 pixels above its hitbox; it now flies where it can be hit
- A duck knocked away walked through the air; now it flies off flapping
- In the calm picture the warning beacon, the tourist's flash, the fairy lights and the suitcase tag no longer blink or swing

## [1.27.0] – 2026-12-08

### Changed

- The moon is drawn anew, pixel by pixel: its seas, the bright crater Tycho with its rays and Copernicus, darker towards the rim and on its right side. The crescent shows the rest of its disc faintly, in the earth's light. Its glow is softer, with a faint ring around it in the frosty air
- The stars come in three shades (white, cold blue, warm), the brightest with a small sparkle; none stand right next to the moon any more
- The clouds are proper heaps now instead of flat strips: puffs on a flat base, lit by the moon from above, warm from the city below, darker in the middle. Their colours follow each level's sky, and as a cloud drifts past the moon its edge lights up silver. During a level change the clouds fade over with the sky
- The row of houses behind the street front is drawn anew: Gründerzeit houses with gables or mansards, dormers and chimneys, 60s slabs with a lit stairwell and a lift house, office blocks with a setback storey and a red light, now and then a church with its nave and a tower with a lit clock; windows in floors, snow on the roofs
- The far skyline has more shapes: a hazy row further back, gables, setbacks, slim towers with a red light, church spires, roof boxes and aerials

## [1.26.1] – 2026-12-08

### Changed

- The Fernsehturm in the background is drawn anew, in every level where it stands: the shaft flares at the foot and tapers upwards, the sphere sits at two thirds of the height with a rim of moonlight, its far side in shade, the seams of its steel skin and the ring of lit windows below its middle; above it a slim neck and the antenna, red and white at the top, with red warning lights
- Kreuzberg's crane is a tower crane now: a lattice mast, the lit cab, the peak with its ties, a lattice jib with fairy lights and a red light at its tip, the counter-jib with its concrete weights. The trolley runs slowly along the jib, the hook goes up and down with a bundle of beams that sways a little

## [1.26.0] – 2026-12-08

### Changed

- Kreuzberg's street front is drawn anew. Instead of one box with the same grid of windows, four kinds of houses stand side by side:
  - Gründerzeit houses with stucco over the windows (a gable on the first floor, an arch above it, small attic windows), quoins, a main cornice with dentils and a frieze, a rusticated base above the shop; some with a bay window and a balcony on top, some with a mansard roof and dormers
  - Corner houses with a tower and a green dome, lantern and gilded spire
  - 60s blocks: concrete panels, wide windows, coloured balcony fronts, a lift house, aerials and satellite dishes on the roof
  - Bare fire walls with the print of the house that once stood next door and a faded painted ad ("KOHLEN", "SEIFE", "KAFFEE" and more), or the big mural, with a row of chimneys on top and posters below
- The plaster comes in muted night colours (ochre, old rose, sage, grey besides the blue-violet), so the row repeats less
- More life in the windows: TV light, a candle arch in a dark room, Herrnhut stars, fairy lights, blinds half down; cold light in the 60s blocks. Flat roofs can have a terrace with fairy lights and a little fir
- The lights going on and off, the TVs, the passers-by behind the windows and the cats on the sills follow each window's size
- The lowest windows sit higher, so no shop sign covers them
- The U1 viaduct is drawn anew: a track with sleepers and the third rail on top, a riveted lattice girder whose lower edge arches between the columns, cast-iron columns with a capital, a fluted shaft and a stone base, a railing in front of the train
- The U1 train runs on the rail: three cars with doors, lit windows and passengers, a cab at each end, the green "U1" sign at the front, a headlight shining ahead and a red tail light. Now and then the third rail sparks under a bogie (not in the calm picture). The train is drawn once with the level and then only moved, which costs less per frame than before
- The passers-by walk anew, in every level: the knees bend, a foot on the pavement stays where it was set down while the body walks over it (the pace follows each one's speed), the arms swing against the legs and stand out from the coat, hip and head rise and fall with each step. Joggers run faster, with both feet off the ground between steps, bent arms and a forward lean. A bag in hand swings behind, a shoulder bag bounces, an umbrella sways, a scarf end flutters. The green coat shows green
- The dogs are bigger and trot ahead on a sagging leash from the hand: diagonal legs, the body bobs, the tail wags; in cream, brown, black or white
- Each passer-by's walk is drawn once in twelve poses and then only shown, instead of being turned into pixels anew up to 30 times a second: the street life costs about half as much time per frame (for about 1 MB more memory per level)
- Behind the lit windows someone walks in, stops a while, looks out and over the shoulder and walks on, dark against the light; before, a brown block slid through, mostly in dark windows. The cats on the sills blink and now and then turn their face to the street
- The life in the windows sits exactly on the house fronts, not up to half a pixel beside them

## [1.25.0] – 2026-12-07

### Added

- Points missions up to 50.000, 54 missions in all: "Mach 35.000 Punkte" (+600), 40.000 (+700), 45.000 (+800) and 50.000 (+1.000). Each comes up once the step below is done; anyone whose record is already that high gets them, with their treats, on the next start
- Their pictures go on from the diamond: a ruby, an emerald, an amethyst and, for 50.000, a gem of gold

### Changed

- The medal needs the new missions too; anyone who has it keeps it

## [1.24.1] – 2026-12-07

### Changed

- The missions done in the menu show in colour on a dark card, without the gold frame and the check in the corner: nothing is chosen there, unlike the outfits. The cards after a round keep their stamp

### Fixed

- The gap between the medal's bar and the mission tabs is as wide as above the outfits again, not twice that
- After a round, "Noch … Punkte, um … zu überholen" counted from the record, though it stands right below the round's points. It now counts from them: how many more points a round needs to overtake the next one above the record

## [1.24.0] – 2026-12-07

### Changed

- The missions in the menu: a tab per area ("Strecke", "Sammeln", "Springen", "Punkte") with how many of its missions are done, and below it only that area's badges instead of all 50 at once. The tab stays while the page is open, arrow keys switch it, a badge's details go with a switch
- The area "Punkte & Combo" is called "Punkte", so four tabs fit in a row on small phones too

### Fixed

- On small phones (320 to 375 px wide) labels like "Sauber" or "15.000" ran over the edge of their badge. There the badges now stand 5 or 6 to a row instead of 7, so every label fits

## [1.23.0] – 2026-12-07

### Added

- 18 new missions, 50 in all. Each ladder goes further, its next step comes up once the one below is done:
  - Points: "Mach 10.000 Punkte" (+200), 15.000 (+250), 20.000 (+300), 25.000 (+400) and 30.000 (+500). Anyone whose record is already that high gets them, with their treats, on the next start
  - Combo ×8 (+75) and ×10 (+125)
  - Collecting: 75 treats (+150), 100 treats (+200), 10 balls (+100), 4 socks (+200), 4 power-ups (+100)
  - Jumping: over 10 e-scooters (+100), 8 riders or skaters (+100), 6 double obstacles (+150), 15 near misses (+125), 10 double jumps with the duck (+125)
  - Clearing 6 obstacles with Turbo or the coat (+125)
- Pictures that step up with the goal: points from the star through cups in bronze (5.000), silver (10.000) and gold (15.000), the gold cup with a ruby, a crown to a diamond; the combo flame burns orange, blue at ×8 and violet at ×10; a sack of treats for 75 and a chest of golden bones for 100; three balls, a pair of socks, two power-up bubbles, a skater, two cones flying; the jump arc turns silver for 8 near misses and gold for the top step of the jumps

### Changed

- The combo now climbs to ×10 instead of ×5 and multiplies the points of treats, balls and socks as far. Each step beyond ×5 raises the treat sound by a semitone instead of a whole tone
- The medal needs the new missions too; anyone who has it keeps it

## [1.22.0] – 2026-12-07

### Changed

- Every mission has a new picture on its card and badge: pixel art on one grid, with the dark outline and lit edges of the game's sprites, centred and the same size, so none is cut off any more
  - Each level goal shows its place instead of the same red pin: the Oberbaumbrücke (Spreeufer), a kite over the grass (Tempelhofer Feld), the Fernsehturm (Alexanderplatz), the Brandenburger Tor, the Berliner Dom (Museumsinsel), painted slabs of the Wall (East Side Gallery), the swing (Mauerpark), the traffic light tower between the high-rises (Potsdamer Platz), the Gedächtniskirche (Kurfürstendamm), Schloss Charlottenburg, the Funkturm, the Olympiastadion and the radar domes on the Teufelsberg. The whole lap ("Runde") is a chequered flag
  - Treats: one bone for 15, a full bowl for 30, a golden bone for 50
  - "Sauber" (clean run): the shield with the tick, with a gold rim for the run to the Brandenburger Tor
  - Power-ups: the glass bubble with the sausage. Ball, sock, e-scooter, cyclist and duck are drawn anew, the duck with two arrows for the double jump
  - Near misses: the jump just clears a bollard, sparks fly. Double obstacles: one jump over a bollard and a bin
  - Points: a star, for 5.000 a cup. Combo: a flame. Clearing obstacles: Turbo's bolt sends a cone flying

## [1.21.0] – 2026-12-07

### Changed

- Rudi's outfits are pixel art drawn into his sprite: they move with him to the pixel, take the light of the street and get his dark outline, and a tilted head no longer tears a hat apart. Every outfit is reworked:
  - "Mütze" (beanie): a knitted dome with ribs, a round pompom that bounces on the run, a ribbed cuff
  - "Schal" (scarf): a striped wrap with a knot and fringed ends; the back end flies in waves on the run, hangs down when sitting and lies on the back when lying
  - "Sonnenbrille" (sunglasses): a shaped lens with a light frame and the sky mirrored at its foot, a thin arm to the ear, a glint that sweeps across now and then
  - "Krone" (crown): three points with pearls, red velvet between them, a gold band with a ruby between two sapphires, a twinkling star
  - "Fliege" (bow tie): two wings pinched into a knot, the cloth gathered beside it, light on the top and shade at the foot
  - "Basecap": a round crown with the button on top, a white badge at the front, the brim lit on top and dark beneath
  - "Kopfhörer" (headphones): the band resting on the head, a slider, a round pink cup; an eighth note rises behind the head, sways and fades
  - "Partyhut" (party hat): a slim cone with a pink stripe winding round it, a tinsel rim, a fluffy pompom that bobs on the run
  - "Fliegerkappe" (aviator cap): a leather dome, round goggles with blue glass that flash now and then, a fleece trim above the eye, an ear flap whose buckled chin strap swings on the run
  - "Heiligenschein" (halo): a gold ring seen from a little above with a clear hole and a soft glow round it, level over the head however it tilts, with a twinkle
  - "Medaille" (medal): a striped ribbon, a gold eye, a round coin with a struck 1 that flashes now and then; the lower part swings back on the run
- The outfit tiles in the menu always show the same moment: eyes open, the note just above the headphones, the stars of crown, halo and medal

### Fixed

- Lying down, the scarf, the bow tie and the medal no longer hang through the ground
- The halo's glow is no longer a grey box behind it

## [1.20.0] – 2026-12-07

### Added

- Four level missions for the west: "Lauf bis zum Schloss Charlottenburg" (Level 11, +175), "… zum Funkturm" (Level 12, +200), "… zum Olympiastadion" (Level 13, +225) and "… zum Teufelsberg" (Level 14, +250). Anyone who already ran that far gets them, with their treats, on the next start. 32 missions in all

### Changed

- Missions in four areas: "Strecke" (distance: levels, the lap, clean runs), "Sammeln" (collecting: treats, power-ups, balls, socks), "Springen" (jumping) and "Punkte & Combo" (points and combo). The menu shows the badges by area, each with its title and how many are done, from easy to hard: Level 2 to Level 14, then the lap, 15 before 30 before 50 treats
- The three mission cards have their areas and keep their places: left "Strecke", middle "Sammeln", right "Springen" or "Punkte & Combo". A mission done gives way to the easiest next step of its area (fewest treats; in a ladder the next goal, Level 3 once Level 2 is done), so a first round never asks for Level 14 or the lap. An area with nothing left lends from the others
- The medal still needs every mission. Once earned it stays, also when missions are added later; anyone who had all 28 before keeps it. Beside the medal the menu counts down to it, then shows the missions added since ("Medaille frei, noch … offen"). The save code carries it to other devices
- Missions count what a better result already covers, active or not: the farthest level ever reached marks every level mission up to it as done (Level 8 covers Level 2–7), the record covers the points missions below it, and a harder mission of the same kind covers the easier ones (50 treats cover 30 and 15, 8 near misses cover 3, a clean run to the Brandenburger Tor covers the one to Tempelhof). Each such mission pays its treats once; saves from before get theirs on the next start. Missions done this way leave the three active cards for new ones
- The two missions "Lauf ohne Treffer bis …" (run without a hit to …) show a blue shield with a tick and the label "Sauber" (clean) instead of a heart with "LV 3" / "LV 5", so they no longer look like a second set of level missions; the level is in the details
- The line of text over the game in pixel letters like the rest of the game: the hint on the start screen ("Leertaste zum Springen, halten springt höher." / "Tippen zum Springen …", how to jump) and the line in the pause. The second line of the banners during a run (level subtitle, zone effect, missions) is in pixel letters too

### Fixed

- The tick on mission badges done no longer disappears once the menu is drawn a second time (desktops redraw it after every round)
- Mission badges in the desktop side column sit six to a row, so labels like "Sauber" or "LV 12" fit inside their frame

## [1.19.0] – 2026-12-07

### Added

- Four new levels after the Ku'damm, a "Westen-Finale": Schloss Charlottenburg (baroque palace with its green dome and a Christmas market), Funkturm & Messe (radio tower, the silver ICC, trade fair flags), Olympiastadion (stone stadium under floodlight, bell tower, gate towers) and Teufelsberg (Grunewald pines, the radar domes on the hill, owls, a frozen lake). A lap now has 14 levels before it starts over in Kreuzberg
- Each new level has its own song, sky, light and effect: "Schlossweihnacht" (hearts come more often while a life is missing), "Funkturm-Signal" (power-ups last one and a half times as long), "Stadionjubel" (near misses count double) and "Waldluft" (the combo holds longer)
- Two new obstacles: suitcases at the trade fair and wild boars in the Grunewald

### Changed

- Level changes are a spatial transition instead of a white flash: the next level moves in from the right, every parallax layer with its own soft edge, while sky, colour grade and light blend over. Walkers and street lamps of both levels fade across the edge, and the music crossfades into the next song on the beat
- The mission "Schaff eine ganze Runde durch Berlin" now asks for all 14 levels; anyone who has done it keeps the badge
- Difficulty is bound to the distance run (a step every 40,000), not to the lap, so the extra levels leave the balance as it was
- Leaderboard: entries from before this version show the level they reached on the old ten-level lap
- Progress bars in the game's pixel look everywhere: a dark well in a square frame, a gold fill with a light top and a dark bottom row, cut into blocks (next outfit, mission cards, outfits and medal in the menu). The level line during a run is a row of pixel blocks too
- The rest of the menu in the arcade look: buttons ("Speichern", "Kopieren", "Laden", "Meine Daten löschen") in pixel letters with a square frame and a hard edge below, the settings switches in pixel letters, the name and code fields in large pixel type, and the names in the Top 5 in pixel letters like a high-score table. Descriptions and small labels stay in DM Sans, so longer text keeps reading easily
- Game over in the arcade look of the game: the line "Du hast … überholt!" (you overtook …) stands in pixel letters in a gold frame, glowing, with a hopping pixel arrow on each side, and lands right after the place stamp. The line "Noch … Punkte, um … zu überholen" (points needed to overtake …) gets the same pixel letters in a quiet frame. The name prompt for the Top 5 looks like a high-score entry: gold frame, pixel letters, the name field in large pixel type and "Eintragen" (enter) shaped like the start button

### Fixed

- While the name prompt shows, the "Missionen" heading below it is hidden too, as the mission cards already were

## [1.18.3] – 2026-12-07

### Changed

- "So spielst du" on devices with a keyboard: the mute key M gets its own tile "Ton – an/aus" instead of sharing the pause tile, which now says "auch mit Esc" (Esc pauses too). The four tiles sit in one row, or 2 × 2 in the desktop menu column. Touch devices keep "Tippen" and "3 Leben"

## [1.18.2] – 2026-12-07

### Fixed

- The progress backup can no longer lose progress when two devices play with the same save code, or an old device saves after a restore: the database keeps the higher number of treats, the better records and mission best values, and every mission done on either device. Outfit, active missions and name come from the newest save. The database answers each save with what it keeps, so a device takes over treats, records and badges reached on another one after its next round (database: `rudi_save` in `supabase/schema.sql`)

## [1.18.1] – 2026-12-07

### Changed

- The social sharing image shows the start screen at link-preview size: Rudi and the "RUDI RUNS" logo much larger, and the lines "Von Kreuzberg bis zum Ku'damm" and "Pixel-Endless-Runner durch Berlin" in large pixel letters that stay readable in small previews. The image address carries the version, so WhatsApp, LinkedIn and others fetch the new image instead of a cached one

## [1.18.0] – 2026-12-07

### Added

- New outfit "Fliegerkappe" (aviator cap) for 5,500 treats, between the party hat and the halo: a leather cap with a fleece rim and goggles pushed up on the brow, a nod to Tempelhof. Its ear flap swings back on the run. Twelve outfits now fill the rows evenly: two rows of six on desktops, four rows of three in the menu column

### Changed

- Wide desktops: more air on the start, pause and game-over screens between logo or title, missions and buttons, growing with the window's height, and a slightly larger Rudi after the round
- The button for settings and more in the desktop menu column shows a clearer pixel gear, with teeth and a hole on a finer grid, in white like the other buttons instead of grey
- Passers-by, snowmen and the fox stand on the pavement line Rudi runs on instead of three pixels above it, where they seemed to float, most visibly on desktops
- Every name in the Top 5 starts with a capital letter, also names entered in lower case before; a name entered in lower case is saved with a capital first letter. The same goes for the names in the overtake messages and the name under "Spielstand"

- The power-up "Zoomies" is called "Turbo" (dog owners' slang that few knew), in the menu, on pickup, in the HUD and in the mission "Räum 3 Hindernisse mit Turbo oder Mantel ab"
- Clearer power-up icons, in the game and in the menu: a lightning bolt for Turbo, a rubber duck with eye, beak, wing and tail, and a round whistle with a mouthpiece and sound marks
- The "Leertaste" key under "So spielst du" fits its tile in the desktop menu column

### Removed

- The snow that gathered on Rudi's back and head, and his shaking it off (also after a hit): it read as a glitch rather than as snow. The snowfall, the landing puff and the paw prints stay

## [1.17.0] – 2026-12-07

### Changed

- Desktops from 1100 px wide: the game fills the window edge to edge, without the arcade frame, and the menu stands as a column on the right with the Top 5, the outfits and the missions. A gear at the top of the column swaps them for power-ups, controls, settings, save code and privacy, and an X brings them back. The game keeps at least the 320-pixel view ahead of the framed game; windows with a taller shape show more sky above. Record and treats are no longer repeated on the start screen there, as on phones
- Narrower desktop windows keep the framed game with the menu below it

### Fixed

- On desktops the mission badges in the menu were empty: they are drawn at once and kept current after each round

## [1.16.3] – 2026-12-06

### Changed

- The menu's close button shows a thin pixel X with 1-pixel lines, like the burger icon, instead of a bold one

## [1.16.2] – 2026-12-06

### Fixed

- "Dein Rekord" above the Top 5 sits in the middle of its box instead of too high
- The page can no longer be zoomed by pinching or double-tapping, on phones and in the home-screen app

## [1.16.1] – 2026-12-06

### Changed

- The leaderboard is a Top 5 instead of a Top 10: only the five best players are listed and only runs that reach place 5 are stored. Entries on places 6–10 stay in the database and can climb back in with their next record

## [1.16.0] – 2026-12-06

### Changed

- Top 10: one entry per player, their best run. A new record replaces it, so nobody can fill the list alone. Existing entries were reduced to each player's best
- Your entry follows your name: a new name in the menu under "Spielstand" renames it at once ("In der Top 10 stehst du jetzt als „…“.")
- Game over names whom to overtake next: "Noch 231 Punkte, um René zu überholen" (points to go to overtake René) instead of the gap to place 10. A run that moves you up says whom it overtook: "Du hast René überholt!"
- Only a new record is sent to the leaderboard, and the name prompt appears only for one

## [1.15.0] – 2026-12-06

### Added

- Missions done are kept: a new menu section "Missionen" shows every mission as a badge, from easy to hard. Done ones glow in gold with a stamp, the three active ones are framed, the rest are grey with their goal still readable. Compact on phones: seven small badges per row, zone goals and clean runs labelled "LV n"; desktops show two rows of 14. A tap names the mission and its state below ("Geschafft", "Gerade aktiv", "Noch offen"). Above the badges: the count ("11/28"), a bar and "Noch 17 Missionen bis zur Medaille" (missions to go until the medal)
- The count of missions done next to "Missionen" on the start, pause and game-over screens
- New outfit "Medaille" (medal), not for sale: a gold medal on a red and white ribbon, unlocked once every mission is done. Locked, it shows the missions done ("11/28") instead of a price
- Missions done are part of the progress backup and are merged when a save code is restored

### Changed

- Missions never done come first when a new one is drawn, including zone and score goals the record already beat, so every badge stays within reach. Only once all are done do goals beaten give way, as before
- Outfits on desktops: six per row (the medal makes eleven)
- The outfit progress says "Alle Outfits gekauft" (all outfits bought) once every outfit for sale is unlocked

Missions done before this version are not counted: the badges start at 0.

## [1.14.0] – 2026-12-06

### Added

- Pause: "Runde beenden" (end round), a secondary button below "Weiterspielen": the same shape, but with a faint gold outline on dark glass, smaller and without the pulse. It ends the round only when held for a moment, filling from the left, so a stray tap never does; a short tap says "Halte „Runde beenden“ gedrückt." in the line under the title. The round counts like any other: points, treats, missions and the Top 10. The game-over screen then says "Runde beendet" and Rudi sits instead of lying dazed. Enter or Space held on the focused button works too

### Changed

- Mission rewards rise with the goal: Level 7 (East Side Gallery) now gives 75 treats instead of 50, Level 10 (Ku'damm) 150 instead of 50, 30 treats in a round 75 instead of 50
- Mission cards are shown from easy to hard: by reward, then by kind and goal, so Level 6 comes before Level 7
- Mission cards on the start screen: "Bisher 3/5" (so far) instead of "Best 3/5"; score goals show only the points so far ("Bisher 1.500"), as the goal is already in big type, so the line fits on narrow phones
- Better contrast: the hint under the start button gets a dark outline around each letter and a soft dark halo, the line under the pause title lies on dark glass; both in lighter text, readable over any scene

- Rudi's thought bubble is easier to see: a cloud with a dark rim instead of a small pale oval, higher above his head, with two small puffs that rise first and a short pop when the cloud appears. The wish sits inside the cloud; heart and magnet no longer wear the glass bubble of the power-ups, the bone is golden and the ball bounces only a little, so nothing pokes out
- Snowmen and the fox no longer look like something to jump: they stand on the pavement with the passers-by, move with them (slower than the street) and get the same darker shade, without a shadow on the road

### Internal

- Snowmen and fox are drawn once into small canvases and reused instead of being drawn from rectangles every frame

## [1.13.1] – 2026-12-06

### Changed

- The start, pause and game-over screens rest after a minute without a tap or key: the attract run behind the start screen, the scene behind the game-over screen and the overlay's Rudi keep their last picture instead of drawing on for nobody. The next tap or key brings them back where they stopped; a tap on the start screen still starts the round at once. Saves battery when the game is left open
- The score in the HUD is written like everywhere else in the game, with a dot between thousands ("12.345")

### Fixed

- Menu, settings and name fields: a click or key outside a round no longer opens a sound context of its own (one per click, closed again 2,5 s later, on iOS with a brief media player on the lock screen); sound starts with the round, the sound buttons and Rudi's bark
- Offline after the very first visit: the bold menu font (DM Sans 600) and the maskable app icons are now stored when the game is installed for offline play, not only after a second visit

### Internal

- One number formatter for all numbers instead of a new one per call (the HUD score changes many times a second)
- Pictures outside the game (menu, overlay, mission cards, outfit thumbnails) are drawn through one helper, `onCanvas`, which gives the game its drawing context and time back, also after an error
- Duplicate comment block in `js/game/hud.js` removed

## [1.13.0] – 2026-12-06

### Changed

- Phones and tablets: record, treats and the progress to the next outfit leave the start and game-over screens, which leaves room for the missions and the button. They now sit in the menu: the record above the Top 10, the treats in the head of "Rudis Outfits"
- Menu: the Top 10 opens with the player's own record ("Dein Rekord") and its place, the place it would reach, or how far it is to place 10 ("noch 1.179 bis Platz 10")
- Menu, "Rudis Outfits": the account with a treat in the pixel font; above the outfits Rudi in the next outfit with the treats still missing and the bar; on phones the row of outfits opens at the last one unlocked, the next one beside it
- Game over: the round's points and treats in big pixel type side by side under the title, the points in gold and glowing at a new record; a run in the Top 10 adds its place as a third number in gold ("#3", "Platz") that lands like a stamp with a ring of pixel sparks and keeps glowing, with a short fanfare, a happy Rudi, a vibration on Android and, unless it is a record, the title "Ab in die Top 10!". The line with zone, socks and mission bonus is gone, and Rudi is a little smaller so everything fits, also on the iPhone SE
- Missions on start, pause and game over: the title "Missionen" centred, without the treats earned or still open beside it (each card shows its reward)
- The CRT scanlines lie over the game picture only: buttons, mission cards, stats and banners have clean, flat surfaces again
- Game over on desktop: record and treat account are no longer shown a second time below the round's big numbers; only the way to the next outfit stays there
- The name for the Top 10 moves from the game-over screen ("Eingetragen als …") into the menu under "Spielstand", above the save code, and can be changed there; after the first Top-10 run without a name the game still asks for one

### Added

- A small orange mark on the menu button when an outfit was unlocked and not seen in the menu yet
- Outfits locked and unlocked tell apart at a glance: locked ones have no card, a dashed frame, only Rudi's silhouette and a lock with the price; unlocked ones a check in the corner and "Anziehen" (put on); the one worn a gold frame, gold check and "Angezogen"

### Removed

- Game over: the "Teilen" (share) button; "Nochmal laufen" stands alone

### Fixed

- Zone missions on the start screen: the best is the farthest run ever, also from rounds before the mission came up or before 1.12.0, so a player who got to level 5 sees "Best 5/7", no longer "1/7". A level never left shows "–" (Kreuzberg, level 1, is no progress)
- Missions are always goals still to reach: a zone already reached on the farthest run or a score below the record no longer comes up, and such missions still active are swapped for new ones when the game opens. Only if no other mission is left does one come back

## [1.12.0] – 2026-12-06

### Changed

- Missions on the start screen, in the pause and after a round are three cards instead of a text list: a pixel picture from the game (treat, E-scooter, ball, sock, bike, map pin for zones …), the goal in big type ("15", "5×", "LEVEL 5" with the place below for zone goals, counted like the zone banner; "Sauber" for runs without a hit, "Runde" for the lap through Berlin), a short label, a progress bar and the reward along the bottom edge. The header shows what is still to win ("bis zu +150 Leckerlis") or, after the round, what was earned ("+50 verdient")
- Missions done glow gold and get a stamp; after the round the cards light up one after the other and the stamp pops on, then each turns over and comes back as the mission that takes its place, marked "NEU". The calm picture keeps the glow and stamp still and fades instead of turning
- Short phones in portrait (iPhone SE): smaller start logo and card pictures, so the start screen fits
- Phones in landscape: the cards sit in one low row (picture, goal, progress, reward)

### Added

- Best value per mission: the start screen shows how close the best attempt came ("Best 9/15"), the pause and the end of a round show the current round. Kept on the device and in the cloud save; a mission done leaves the list

### Fixed

- Closing or cancelling the share sheet after a round no longer starts the next round: iOS passed the closing tap on to the game. No tap starts a round while the sheet is open or just after it closed

## [1.11.0] – 2026-12-06

### Added

- Rudi above the title shows how things stand: in the pause he lies on the ground asleep with z's rising ("Rudi macht ein kurzes Nickerchen", Rudi takes a short nap), after a new record he hops for joy with his tongue out and golden sparks, after a crash he lies flat, dazed, with stars circling his head. On the start screen he sits as before. The calm picture keeps him on the ground and the z's and stars still

### Fixed

- Overlay titles: tighter word spacing, so "Autsch, Rudi!" or "wie 'ne" no longer look like a double space after the comma or apostrophe of the pixel font

## [1.10.0] – 2026-12-06

### Added

- Menu bar on phones and tablets: Rudi's head, small and in pixel art, in front of the title, which now has the look of the start logo (RUDI RUNS in gold with the same shadow)
- Easter egg: above the version Rudi lies on the ground asleep, small z's rising. A tap wakes him: he lifts his head, barks "Wuff!", hops and dozes off again. He wears the chosen outfit; the calm picture keeps him still

### Changed

- Pause and game over on tablets and desktop: Rudi sits above the title, both centred; only phones in landscape keep them side by side
- Menu: the version sits centred below the last box, no longer inside "Datenschutz" (privacy), in the arcade look of the share button (yellow on night blue, square frame, hard shadow)

## [1.9.0] – 2026-12-06

### Added

- Game over: "Teilen" (share) sends the result with a link, in the phone's share sheet; where there is none, the text is copied
- Game over: below the result, how many points are missing for the Top 10 ("Noch 1.240 Punkte bis in die Top 10")
- Menu, "Datenschutz" (privacy): "Meine Daten löschen" (delete my data) removes the player's leaderboard entries and cloud save, and resets the progress on the device; settings stay

### Changed

- Leaderboard: every round registers with the database when it starts. Only rounds it knows reach the Top 10, and zone, treats and score are checked against the time the round ran, so a forged score can no longer be sent in a second. A round started without a connection does not count for the Top 10, and the game-over screen says so
- Scores, records and treats are shown with a thousands separator (12.345), as in the leaderboard
- The privacy notice says that the host (GitHub) and Supabase see the IP address; the GitHub link for deletion requests gives way to the button

## [1.8.9] – 2026-12-06

### Changed

- "Neue Version laden" (load new version) sits at the bottom edge of the screen, centred and clear of the safe area, instead of between the missions and the start button. While it shows, the overlay keeps room for it, so it never covers the start button, also on phones in landscape
- The button has the arcade look of the game: pixel font, yellow on night blue, a square yellow frame and the hard shadow of the start button

## [1.8.8] – 2026-12-06

### Fixed

- Touch: a tap just beside the menu button on the game-over screen no longer starts a new round that the menu then pauses at once (it came back as "Pause" with "Weiterspielen" instead of the game-over screen). Taps close to any button on the start, pause and game-over screens now count for nothing; the browser may still pass the click on to the button

## [1.8.7] – 2026-12-06

### Fixed

- Desktop: a round pauses when the game is scrolled out of view (down to the menu), instead of running on unseen until Rudi crashes
- Landing now shakes some of the snow off Rudi's back, as intended; the check for it could never fire
- Leaderboard and cloud save give up after 10 seconds on a hanging connection, instead of waiting forever with "lädt …" (loading)
- Pigeon and crow get the grey and blue-grey outline meant for them; the live sprite ignored it and drew Rudi's brown one
- Sprite colours: the colour cache is kept per palette; before, creatures of the same size shared one and could pick up colours from each other's palette

### Changed

- Lighter post-processing: the moon rays are computed at a quarter of the resolution, fog and frost noise only where they show, and no buffers are created per frame. In tests about 40 % less post-processing time per frame
- Fog and the lane layer are only drawn in the rows where they are visible
- Faster start (about 0.4 s on a slow phone): the world is set up once and the first picture drawn once, no extra redraws
- The menu reloads the Top 10 only if the list is older than 30 seconds
- Leaner code: the live and the pre-rendered sprites share one pixel routine, dead code removed

## [1.8.6] – 2026-12-06

### Removed

- Speech bubbles in the background: passers-by no longer call out sayings, and the U-Bahn no longer shows "ZURÜCKBLEIBEN BITTE!". The tiny text was unreadable

## [1.8.5] – 2026-12-06

### Changed

- Start screen: the run in the background loops through Kreuzberg without a seam; no more flash when it starts over, and it no longer gets darker before jumping back
- Less work on the start screen: the next zone is no longer prepared while the start screen is showing
- A round started from the start screen begins at dusk, like every other round

## [1.8.4] – 2026-12-06

### Changed

- Leaderboard: no more "live" label next to "Top 10"; only a loading or connection problem is still shown there

## [1.8.3] – 2026-12-06

### Changed

- Phone menu: the close button sits exactly where the burger button was (portrait and landscape), instead of slightly above or below it
- Leaderboard: your own entries are no longer highlighted; the cloud save no longer stores entry IDs for this either
- Menu: shorter hint texts under settings, save code and privacy

## [1.8.2] – 2026-12-06

### Fixed

- After a Top 10 run, the place reached now shows on the game-over screen ("Eingetragen als … auf Platz 2"); the banner for it was hidden behind the game-over screen
- Banners no longer overwrite each other: the zone effect and "Mission geschafft!" (mission complete) appear one after the other instead of only one of them
- No more stutter when entering a new zone: the next zone is prepared in small steps in the background
- The "60 Hz" setting now really caps the game at 60 frames per second (up to 95 before)

### Changed

- Faster start and less load: zone graphics are built about twice as fast, lighting on Rudi, animals and obstacles costs about half as much, passers-by in the background are redrawn at most 30 times per second. The picture stays the same
- When returning to the app, the leaderboard only reloads if it is older than a minute

## [1.8.1] – 2026-12-05

### Changed

- Phone menu: no version number at the top next to "Rudi Runs" any more; it is still shown under "Datenschutz" (privacy)

## [1.8.0] – 2026-12-05

### Added

- Save code: treats, record, outfits, missions and name are backed up automatically. With the code from the menu ("Spielstand") you get your progress back after reinstalling or on another device, including your leaderboard entries

## [1.7.1] – 2026-12-05

### Fixed

- Phone menu: outfit and power-up tiles are wider, "Quietsche-Ente" (squeaky duck) is no longer cut off

## [1.7.0] – 2026-12-05

### Changed

- The leaderboard is a competition for the Top 10: every run that makes the Top 10 becomes its own entry and stays. A better run no longer overwrites the old one, and one player can hold several places
- After the entry, a banner shows the place reached
- A new name applies to future runs; existing entries keep their name
- Up to five Top 10 runs that were not sent yet (offline or without a name) are submitted later; a run sent twice is only entered once

## [1.6.8] – 2026-12-05

### Changed

- Menu: the power-ups appear as plain icons without the glass frame, slightly larger. In the game the frame stays, for better recognition

## [1.6.7] – 2026-12-05

### Fixed

- The bottom edge of the picture looked fogged: no frost edge at the bottom any more, less blur below the street and no rainbow fringes along the bottom edge

## [1.6.6] – 2026-12-05

### Changed

- The game is now called "Rudi Runs": title, start logo ("RUDI/RUNS"), app name, menu, preview image and links to the new address

## [1.6.5] – 2026-12-05

### Changed

- Level progress: instead of the small bar below the score, a subtle line with a marker now runs between the score and the menu
- Consistent look: fixed steps for font sizes, spacing (4 px grid), corner radii and colours. Outfit and power-up tiles, progress bars, borders and secondary texts look the same everywhere
- In the game, the score, combo and record boxes are the same height
- Start screen: record, treats and next outfit are aligned above the missions; the text about the next outfit is the same as in the menu

### Fixed

- "COMBO" and the power-up timer stayed on the game-over screen after a fall
- The level banner showed through behind the pause screen

## [1.6.4] – 2026-12-05

### Changed

- Phone: the power-ups in the menu sit in one row that you swipe sideways, like the outfits

## [1.6.3] – 2026-12-05

### Changed

- The version number is easier to see: on phones as a badge at the top of the menu next to "Rudi Runs", on desktop highlighted below the privacy notice

## [1.6.2] – 2026-12-05

### Fixed

- iPhone: after returning from the home screen, the picture was smeared and discoloured. The WebGL effects are now released in the background and rebuilt on return; if iOS has discarded the cached graphics, the game reloads once instead of carrying on broken

## [1.6.1] – 2026-12-05

### Fixed

- Phone: swiping to the home screen started a round. Starting and resuming now only react to a real tap (released at the same spot); during a round Rudi still jumps as soon as you touch the screen

## [1.6.0] – 2026-12-05

### Added

- Record flag: a golden flag with "REKORD" stands where your longest run ended. Run past it for confetti and "Weiter als je zuvor!" (further than ever)
- Its own music for every zone: techno at Spreeufer, airy sounds on Tempelhofer Feld, a fanfare at Brandenburger Tor, swing with a walking bass on Museumsinsel, punk at East Side Gallery, ska in Mauerpark, synthwave at Potsdamer Platz and disco on the Ku'damm

## [1.5.0] – 2026-12-05

### Added

- Seamless start: "Los geht's" (let's go) turns the run in the background straight into the round. Rudi, scenery and passers-by keep going, the menu fades out, score, hearts and level display fade in
- Obstacles already heading for Rudi at the start are jumped automatically (for at most 2 seconds); they never cost a life. The first real obstacle is at least 2 seconds away

### Changed

- Phones and tablets: sound and music now sit in the burger menu at the top next to the close button, the pause button in the bottom right corner (within thumb reach); only the menu stays at the top of the game. On desktop (no burger menu) everything stays at the top right

### Fixed

- The level display covered the score, zone bar, power-up timer, record and hearts; it now always sits below them

## [1.4.0] – 2026-12-05

### Added

- Sixth power-up: dog whistle, everything runs in slow motion for 6 seconds
- Tenth outfit: baseball cap for 2000 treats, so the outfit grid on desktop is full (5 × 2)

### Changed

- Power-ups and "So spielst du" (how to play) in the menu as cards in the outfit style: icon above text, heading and text each on one line; 2 columns on phones, 3 on tablets, all 6 power-ups in one row on desktop
- Larger hearts in the "3 Leben" (3 lives) tile
- All outfits reworked: they now sit firmly on the head and follow its tilt; scarf and bow tie sit on the collar, headphones on the ear, crown, party hat and halo redrawn

### Fixed

- Phone menu: more space between the header and the status bar, so iOS no longer fades anything there

## [1.3.1] – 2026-12-05

### Fixed

- iPhone: no more music player on the lock screen. The audio session was switched to "playback" on every tap; it now stays on "ambient", and sound is shut down completely when muted, paused, with the phone locked and shortly after the game ends

## [1.3.0] – 2026-12-05

### Added

- New start screen: centred logo with Rudi in the chosen outfit next to "RUDI/RUN", large "Los geht's" (let's go) button
- Record, treat balance and progress to the next outfit on the start and game-over screens
- Missions show their reward
- Preview mode: behind the start screen, Rudi runs through Kreuzberg on his own (silent, about 30 frames per second, not with the "Ruhig" (calm) display)

### Changed

- Score, record and lives only appear during a round
- Brighter scenery on the start screen, no second Rudi sitting on the street any more

## [1.2.0] – 2026-12-05

### Added

- Every zone has its own feature, announced on entry: ball season at Spreeufer, tailwind on Tempelhofer Feld, rush hour at Alex, tourist groups at Brandenburger Tor, golden treats on Museumsinsel, treat art at East Side Gallery, sock flea market in Mauerpark, headwind at Potsdamer Platz and power-up shopping on the Ku'damm
- Double obstacles: two obstacles right after each other, always with enough room to land and take off
- Progress bar in the HUD up to the next zone
- Four new outfits: bow tie, headphones, party hat and halo (up to 7000 treats)
- 14 new missions, e.g. a full lap through Berlin, runs without a hit, socks, balls and double jumps; harder missions earn more treats

### Changed

- The game keeps getting harder after the speed limit: from Brandenburger Tor on, obstacles come closer together, and every further lap through Berlin is a little faster

## [1.1.2] – 2026-12-05

### Changed

- The leaderboard rejects scores that no real round can reach; such records are not sent again
- AUDIT.md trimmed to the current state and open items

## [1.1.1] – 2026-12-05

### Changed

- Settings sit side by side on tablets and desktop, still stacked on phones

## [1.1.0] – 2026-12-05

### Added

- "Neue Version laden" (load new version) prompt as soon as a new version is available, instead of only on the next-but-one launch
- "Darstellung: Ruhig" (display: calm) setting: no screen shake, no speed streaks, no blinking, only soft flashes. Follows the system's "reduce motion" setting at first

### Changed

- Version number in the menu easier to read

## [1.0.0] – 2026-12-05

First versioned release.

### Game

- Endless runner through ten Berlin zones from Kreuzberg to the Ku'damm, then it starts over
- Missions, outfits (beanie, scarf, sunglasses, crown), power-ups and three lives
- Shared Top 10 leaderboard (Supabase) with an offline queue
- Chiptune music and sound effects, haptics on Android

### Mobile and app

- Always borderless full screen on touch devices, portrait and landscape
- Installable as a web app, playable offline (service worker)
- "Day" and "night" app icons matching light/dark mode when added
- Fix for the bottom edge in the iOS home screen app (iOS 26/27)

### Graphics

- Rudi with a natural neck, collar in every pose
- Preview image for shared links (Open Graph)

### Tech

- No dependencies, no build step, self-hosted fonts
- Code split into zones, sprites and game flow
- Automated checks: formatting, smoke test on desktop, iPhone, Android landscape and offline
