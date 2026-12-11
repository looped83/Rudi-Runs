# CLAUDE.md – Rudi Runs

Pixel-Endlosläufer durch 14 Berliner Zonen. Vanilla HTML/CSS/JS, keine Laufzeit-Abhängigkeiten,
kein Build-Schritt in der Entwicklung. Spieltexte sind deutsch, Code, Kommentare, Commits,
CHANGELOG und README englisch. Struktur, Konventionen, neue Zone und Checks stehen im
[README](README.md), frühere Architektur-Entscheidungen in [AUDIT.md](AUDIT.md). Hier nur, was
darüber hinaus für die Arbeit zählt.

## Arbeitsweise

- **Mergen nur nach ausdrücklicher Freigabe des Maintainers**, auch bei grünen Checks. Das Repo
  erlaubt kein Auto-Merge.
- **Darstellungsänderungen** vorher als Vorher/Nachher-Screenshots zeigen: Handy hoch (iPhone)
  und Desktop quer, WebGL an. Bei mehreren Wegen 2–3 Varianten als Bilder anbieten und wählen
  lassen, erst dann umsetzen.
- **Version pro PR hochzählen**, sobald sich ändert, was Spieler bekommen: `VERSION` in
  `js/core.js` und `sw.js` plus Abschnitt oben in `CHANGELOG.md` (Patch = Fix, Minor = Inhalt,
  Feature). Reine Doku-, Test- oder CI-PRs ohne Bump, sonst lädt jeder Spieler einen neuen Cache.
  Laufen PRs parallel, beim Mergen prüfen, ob die Nummer schon vergeben ist.
- PR-Titel wie bisher: `Release x.y.z: <was Spieler merken> (#n)`.
- Performance first, Clean/Green Code: keine neuen Abhängigkeiten, keine Allokationen pro Frame,
  Partikel aus Pools, nichts Unnötiges pro Frame zeichnen. Beim Vanilla-Stack bleiben (Engine
  wie Phaser/Pixi bewusst verworfen).
- Keine Passphrase, Schlüssel oder persönlichen Daten ins Repo, in Commits oder PRs.

## Architektur in Kürze

- Klassische Skripte mit `defer`, ein globaler Scope, feste Reihenfolge in `index.html`.
  Top-Level-Namen sind global und eindeutig. Top-Level-`const` landet nicht auf `window`
  (in `page.evaluate` per `typeof` prüfen).
- Zonen: je eine Datei in `js/zones/`, Generator mit `yield` pro Ebene, Liste `ZN` in
  `js/scenery.js`. Die nächste Zone baut sich im Hintergrund, Glühen/Weichzeichnen im Worker
  (`js/zone-worker.js`). Zonen nicht lazy laden (AUDIT.md).
- Rendering: 2D-Canvas plus optionales WebGL-Post-Processing (`js/view.js`: Bloom, Straßen-
  spiegelung, Punktlichter). Wo WebGL nur in Software liefe, bleibt es beim 2D-Bild; `?gl=sw`
  erzwingt WebGL trotzdem (für Screenshots ohne GPU). Jede Änderung in beiden Pfaden prüfen.
- Lichter brauchen eine sichtbare Quelle (Abdeckmasken, `BCN`/`XL`-Listen); an der Zonennaht
  faden sie mit. Die Grenze der Punktlichter (`NPL`) nur mit Blick aufs iPhone erhöhen.
- Service Worker (`sw.js`): ein Cache pro Release, ganz oder gar nicht. Ein neuer Worker wartet,
  bis der Spieler „Neue Version laden“ (`#upd`) tippt. Der Hinweis liegt über dem Inhalt und
  verschiebt nichts.
- Entwicklermodus (`js/dev.js`): wird erst nach Freischaltung geladen, speichert und sendet
  nichts. Top-5-Schutz gibt es nur serverseitig (`supabase/schema.sql`).
- Deploy: Merge auf `main` → Checks → `pages.yml` baut mit `tools/build.js` (esbuild) nach
  `dist/` und veröffentlicht. `release.yml` legt das GitHub-Release aus dem CHANGELOG an.

## Prüfen im Cloud-Container

- Playwright findet seinen gepinnten Browser nicht. Ohne Repo-Änderung per Preload umbiegen:

  ```js
  // /tmp/pw/preload.js (außerhalb des Repos)
  const pw = require(require('path').resolve('node_modules/playwright'));
  const launch = pw.chromium.launch.bind(pw.chromium);
  pw.chromium.launch = (o = {}) => launch({ ...o, executablePath: '/opt/pw-browsers/chromium' });
  ```

  Dann `node -r /tmp/pw/preload.js tests/smoke.js`, einzelne Teile mit
  `SMOKE_ONLY='Developer mode|Offline (service worker)'`. Proxy-Meldungen zu `rudi.test` sind
  harmlos (Netz ist gemockt).
- Vor dem PR: `npm run lint`, `npm run build && SITE=dist npm test`. CI-Lint ist strenger, wenn
  die Zähler in `eslint-suppressions.json` nicht passen: keine lokalen Namen wählen, die globale
  verdecken (z. B. `up`, `cb`, `RC`).
- Der Smoke-Test prüft WebGL nicht (ohne GL gilt als bestanden). Shader-Änderungen selbst mit
  SwiftShader prüfen: `chromium.launch({ args: ['--use-angle=swiftshader',
  '--enable-unsafe-swiftshader'] })` und `?gl=sw` an die URL, `GLP` muss `true` sein.
- Keine GPU: FPS-Werte sind nicht aussagekräftig, nur relative Vergleiche. Vorher/Nachher
  möglichst im selben Frame vergleichen, die Demo-Szene ist nicht ganz deterministisch.
- Lighthouse: `lighthouse` in `/tmp` installieren, lokaler Server mit gzip unter `/Rudi-Runs/`,
  `CHROME_PATH` auf das Chromium unter `/opt/pw-browsers/`.

## Screenshot-Tricks

- Statischer Server: `python3 -m http.server` im Repo. Handy hoch z. B. `devices['iPhone 13']`,
  Desktop quer 1280×800. Im Handy-Hochformat ist nur Spielwelt-x ca. 40–155 sichtbar.
- Standbild: `start()`, nach dem Anlauf `cancelAnimationFrame(raf)`, Zustand setzen (z. B. `cars`,
  `obs`, `items`), dann `draw()`. Zoom fürs Detail: `P_.zoom = 5`.
- Zone anspringen: `dist`, `zIdx`, `zone()` setzen, ein paar `update(1/60)` plus `draw()`.
- Zonen-Ebenen direkt bauen: `seed = 7 + z * 977`, Generator `ZN[z].b(ROAD)` bis `done` laufen lassen,
  sein Rückgabewert ist `Z`, dann `Z.far`/`Z.mid`/`Z.near.toDataURL()`.
- Shader-Varianten: Werte über ein eigenes globales Objekt in den Shader-String interpolieren
  (nicht `SH`, der Name ist belegt), Worker aus, `ZC = []` und `glOff()`/`glOn()` plus `draw()`
  im selben Frame.
- Game Over: `window.finish` überschreiben, `over()`, dann `updDying(1/60)`-Schleife plus `draw()`.

## Bekannte Fallstricke

- Zeitabhängige Smoke-Teile (Sicherung, abgewiesene Sicherung) und Runner-Fehler
  (Font-Install, apt) fallen gelegentlich aus. Erst einmal `rerun-failed-jobs`, dann suchen.
- `ltx.clearRect` vor `putImageData` in `litDraw` nicht entfernen (verhindert Flackern auf iOS).
- Schilder und Schriftzüge per `txtW` bemessen, ringsum 0,5–1 px Luft. Wahrzeichen nach echten
  Maßen zeichnen, Texte korrekt geschrieben.
- Zonen werden auch per Nummer angesprochen (`z === 1`, `zIdx % NZ === 3`): eine neue Zone in
  der Mitte verschiebt sie (README, „A new zone“).
