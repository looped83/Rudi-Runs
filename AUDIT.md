# Rudi Runs – Audit

Stand: 08.12.2026 (Version 1.28.14). Umgesetzt ist das Audit von Version 1.28.2. Was sich
geändert hat, steht im [CHANGELOG](CHANGELOG.md) unter 1.28.3 bis 1.28.14, die Begründungen
stehen in Pull Request #73. Frühere Audits (Stand 1.13.1 und davor) liegen in der Git-Historie
dieser Datei.

## Stand

- **Schlank:** keine Frameworks, keine Abhängigkeiten zur Laufzeit, kein Build-Schritt. JavaScript
  ca. 180 KB gzip über die Leitung (32 einzeln komprimierte Skripte, davon 14 Zonen und ihr
  Helfer), Schriften selbst gehostet (40 KB). Die einzigen
  Anfragen außerhalb der eigenen Seite gehen an Supabase.
- **Sparsam:** Die nächste Zone entsteht ab knapp der Hälfte der aktuellen im Hintergrund, in
  Schritten von höchstens ca. 9 ms, die gebündelt in Leerlaufphasen laufen (Safari: direkt nach
  einem Frame). Das Spielfeld wird nur gezeichnet, solange es sichtbar ist, und die Runde
  pausiert auch beim Wegscrollen. Die Bestenliste lädt im Menü nur nach, wenn sie älter als
  30 s ist. Musik und Audio-Kontext ruhen bei Stille und Pause. Start-, Pause- und
  Game-over-Bildschirm ruhen nach einer Minute ohne Eingabe. Das HUD ändert das DOM nur bei neuen
  Werten. Partikel kommen aus Pools, Schleifen pro Frame legen keine Objekte an: Eine Runde
  fordert ca. 60 KB Speicher pro Frame an (vorher ca. 130 KB), meist für das Auslesen der
  Live-Sprites. Wählbar sind 60 Hz (echte Begrenzung) oder die volle Bildrate, voreingestellt ist die
  volle.
- **Start:** spielbereit nach ca. 2,4 s (Median aus 7 Läufen: iPhone-Format, 4× gedrosselte CPU,
  ohne Service Worker, Software-Rendering in einem Container). Version 1.13.1 brauchte auf
  derselben Maschine ca. 1,8 s. Körnung und Schnee der Zonen entstehen direkt in den Pixeldaten.
- **Post-Processing (WebGL):** Mondstrahlen in ¼-Auflösung, Nebel- und Frost-Rauschen nur dort,
  wo es sichtbar ist, keine Allokationen pro Frame. Beim Drehen oder Ändern der Fenstergröße
  werden die alten Puffer freigegeben. Wo WebGL nicht aufgebaut werden kann, bleibt es beim
  2D-Bild, ohne weitere Versuche.
- **Sprites:** Rudi und die Tiere werden pro Frame aus Vektoren gepixelt und per Normal-Map
  beleuchtet (CPU). Gemessen kostet das 0,1–0,4 ms pro Figur und Frame. Passanten nutzen
  12 Posen, die einmal gepixelt und dann wiederverwendet werden. Vorgerenderte und Live-Sprites
  teilen sich eine Pixel-Routine (`pixCore`).
- **Fairness:** Sprünge sind bei jeder Bildrate gleich hoch (exakte Integration). Hindernisse mit
  eigener Geschwindigkeit kommen auf jeder Bildschirmbreite mit demselben Abstand an.
- **Offline und Updates:** ein Cache pro Release (`rudi-<VERSION>`). Er wird beim Installieren
  ganz oder gar nicht gefüllt und danach zuerst befragt. Eine neue Version wird erst über „Neue
  Version laden“ oder beim nächsten Besuch aktiv. Gelöscht werden nur eigene Caches. Eine Runde,
  die durch Neuladen oder Schließen der App abbricht, wird beim nächsten Start gebucht.
- **Netz:** Supabase-Aufrufe laufen über einen Helfer mit 10-s-Timeout. Läufe ohne Namen oder
  ohne Verbindung warten lokal (höchstens 5, höchstens 6,5 Tage). Fehlgeschlagene Sicherungen
  werden erneut versucht, und das Menü zeigt, wann zuletzt gesichert wurde.
- **Sicherheit:** Content-Security-Policy (nur eigene Dateien und Supabase). Die Datenbank nutzt
  Row Level Security, und geschrieben wird nur über geprüfte Funktionen: Jede Runde wird beim
  Start registriert, und ihr Ergebnis muss zur Laufzeit passen. Globale Obergrenzen gelten für
  neue Runden und Sicherungen (die Datenbank teilt sich das Projekt mit einer anderen App), und
  das Raten von Codes ist gebremst. Codes haben 12 Zeichen. Die Spieler-ID ist nicht öffentlich
  lesbar. Das Löschen der eigenen Daten verlangt bei einer Sicherung deren Code. Namen landen nur per
  `textContent` im DOM, der eigene Eintrag wird an seiner ID erkannt.
- **Barrierefreiheit:** Die Leertaste behält auf Knöpfen außerhalb einer Runde ihre Funktion.
  Spielfeld, Leben und das Rundenergebnis sind für Screenreader beschriftet bzw. werden angesagt.
  Pixeltexte sind mindestens 9 px groß. Der Ruhemodus kommt ohne Wackeln und Blitze aus.
- **Qualität:** Prettier und ESLint (`'use strict'`, globale Namen aus `index.html`). `draw` und
  `update` sind kurze Listen benannter Schritte, `reset` setzt den ganzen Rundenzustand zurück. Der
  Smoke-Test läuft auf Desktop, iPhone und Android quer und deckt auch Offline-Betrieb,
  Service-Worker-Updates, die Abstände der Hindernisse und Fehlerpfade ab. Dazu kommen
  Datenbanktests auf Postgres 17. Alles läuft in jeder Pull Request; fällt ein Teil durch, gibt
  es einen Playwright-Trace. Die Actions sind auf Commits festgelegt, Dependabot meldet Updates
  monatlich. Releases entstehen automatisch aus `VERSION` und CHANGELOG.

## Offene Punkte

| Bereich | Punkt | Einschätzung |
|---|---|---|
| Bestenliste | Ein Spiel, das im Browser rechnet, lässt sich nie vollständig gegen gefälschte Einträge schützen. Laufzeit und Plausibilität begrenzen nur, was erreichbar ist. | Einträge und unpassende Namen bei Bedarf im Supabase-Dashboard löschen. Die gespeicherte Laufzeit (`secs`) erlaubt es, die Grenzen später nachzuschärfen. |
| Start | Bis zur Spielbereitschaft vergeht ca. ein Drittel mehr Zeit als bei 1.13.1. | Vor Änderungen auf echten Geräten messen. |
| Performance | Die meiste Zeit je Frame kosten die WebGL-Nachbearbeitung und die Sprite-Pipeline (Pixeln und Licht auf der CPU). | Kein akuter Handlungsbedarf. Weitere Schritte nur nach Profiling auf echten Geräten. |
| Namen | Ein noch gespeicherter alter Platzhaltername wird von der Datenbank abgelehnt (`no_name`); der Lauf wartet dann, bis der Name geändert wird (höchstens 6,5 Tage). | So belassen, nach Entscheidung beim Audit 1.28.2. |
