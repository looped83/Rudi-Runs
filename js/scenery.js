/*
 * Rudi Runs – scenery: zone list ZN, layer building and caching, parallax effects,
 * zone dynamics (trains, trams, river, life in the windows) and the sky. The zones themselves
 * live in js/zones/*.js and load before this file.
 */
'use strict';
// n name, s subtitle, b builder (a generator that yields between its layers, see zoneSteps),
// ob obstacle weights, k short name, fx zone effect;
// mf 'hill' / fg 'grass' for the far hills and the grass in front, noCars: no road traffic in
// portrait, park: joggers and no pigeons on the pavement, fox: the fox may cross
const ZN = [
  {
    n: 'Kreuzberg',
    s: 'Unter der U1 – Tonnen, Scooter und Katzen',
    b: zKreuz,
    noCars: true,
    ob: { tonne: 3, poller: 2, scooter: 3, kiste: 2, bake: 2, taube: 2, katze: 2, rad: 2 },
    k: 'Kreuzberg',
  },
  {
    n: 'Spreeufer',
    s: 'Oberbaumbrücke, Eisschollen und Enten',
    b: zSpree,
    noCars: 1,
    ob: { poller: 3, bank: 2, ente: 3, taube: 2, rad: 3, tonne: 2 },
    k: 'Spree',
    fox: 1,
    fx: { t: 'Ballsaison am Ufer', d: 'Viel mehr Bälle – 50 Punkte pro Stück', ball: 0.4 },
  },
  {
    n: 'Tempelhofer Feld',
    s: 'Wind, Drachen, Skater und Kaninchen',
    b: zFeld,
    noCars: 1,
    ob: { drachen: 3, skater: 2, kaninchen: 3, grill: 2, krahe: 2, rad: 2 },
    k: 'Tempelhof',
    park: 1,
    fox: 1,
    fx: { t: 'Rückenwind', d: 'Rudi segelt weiter und landet später', g: 0.82 },
  },
  {
    n: 'Alexanderplatz',
    s: 'Weihnachtsmarkt unterm Fernsehturm',
    b: zAlex,
    ob: { tourist: 3, baum: 3, becher: 2, taube: 3, tonne: 2, scooter: 2 },
    k: 'Alex',
    fx: { t: 'Rushhour', d: 'Hindernisse kommen dichter', gap: 0.85 },
  },
  {
    n: 'Brandenburger Tor',
    s: 'Pariser Platz, Quadriga und Lichterbäume',
    b: zTor,
    ob: { tourist: 3, taube: 3, poller: 2, becher: 2, scooter: 2, rad: 2 },
    k: 'Tor',
    fx: { t: 'Touristengruppen', d: 'Oft zwei Hindernisse hintereinander', pair: 0.3 },
  },
  {
    n: 'Museumsinsel',
    s: 'Berliner Dom und Lustgarten im Schnee',
    b: zDom,
    ob: { tourist: 3, taube: 3, bank: 2, poller: 2, rad: 2, kiste: 1 },
    k: 'Museen',
    fx: { t: 'Goldene Leckerlis', d: 'Jedes Leckerli zählt doppelt', gold: 1 },
  },
  {
    n: 'East Side Gallery',
    s: 'Bunte Mauer, Spree und Currywurst',
    b: zEsg,
    ob: { scooter: 3, rad: 3, tonne: 2, kiste: 2, taube: 2, bake: 2 },
    k: 'Gallery',
    fx: { t: 'Leckerli-Kunst', d: 'Viel mehr Leckerli-Bögen über Hindernissen', row: 0.75 },
  },
  {
    n: 'Mauerpark',
    s: 'Schaukel, Flohmarkt und Feuertonnen',
    b: zMauer,
    mf: 'hill',
    fg: 'grass',
    noCars: 1,
    park: 1,
    fox: 1,
    ob: { kaninchen: 3, krahe: 2, skater: 2, rad: 2, grill: 2, tonne: 2 },
    k: 'Mauerpark',
    fx: { t: 'Flohmarkt', d: 'Hier liegen überall Socken herum', sock: 0.14 },
  },
  {
    n: 'Potsdamer Platz',
    s: 'Glastürme, Ampelturm und Winterwelt',
    b: zPots,
    ob: { scooter: 3, tourist: 2, bake: 2, poller: 2, becher: 2, taube: 2 },
    k: 'Potsdamer',
    fx: { t: 'Gegenwind', d: 'Zwischen den Türmen springt Rudi kürzer', g: 1.1 },
  },
  {
    n: 'Kurfürstendamm',
    s: 'Gedächtniskirche und Lichterglanz',
    b: zKudamm,
    ob: { tourist: 3, scooter: 3, becher: 2, baum: 2, taube: 2, poller: 2 },
    k: "Ku'damm",
    fx: { t: 'Shoppingmeile', d: 'Power-ups doppelt so oft', pow: 0.5 },
  },
  {
    n: 'Schloss Charlottenburg',
    s: 'Barockschloss, Kuppel und Weihnachtsmarkt',
    b: zSchloss,
    ob: { tourist: 3, becher: 2, baum: 2, taube: 2, bank: 2, poller: 2 },
    k: 'Schloss',
    fox: 1,
    fx: { t: 'Schlossweihnacht', d: 'Fehlt dir ein Leben, gibt es öfter Herzen', herz: 0.75 },
  },
  {
    n: 'Funkturm & Messe',
    s: 'Funkturm, ICC und Messehallen',
    b: zFunk,
    ob: { koffer: 3, scooter: 3, tourist: 2, bake: 2, poller: 2, taube: 2 },
    k: 'Funkturm',
    fx: { t: 'Funkturm-Signal', d: 'Power-ups halten anderthalbmal so lang', dur: 1.5 },
  },
  {
    n: 'Olympiastadion',
    s: 'Stadion, Glockenturm und Flutlicht',
    b: zOlymp,
    ob: { tourist: 2, becher: 3, poller: 2, bake: 2, scooter: 2, rad: 2 },
    k: 'Olympia',
    park: 1,
    fx: { t: 'Stadionjubel', d: 'Knappe Sprünge zählen doppelt', near: 2 },
  },
  {
    n: 'Teufelsberg',
    s: 'Grunewald, Wildschweine und Radarkuppeln',
    b: zTeufel,
    mf: 'hill',
    fg: 'grass',
    noCars: 1,
    park: 1,
    fox: 1,
    ob: { wildschwein: 3, kaninchen: 2, krahe: 2, rad: 2, grill: 1 },
    k: 'Teufelsberg',
    fx: { t: 'Waldluft', d: 'Deine Combo hält länger', combo: 1.7 },
  },
];
const NZ = ZN.length,
  FX0 = {};
const ZLEN = 4000;
// the picture's zone mix, set each frame by zoneMix (js/game/draw.js): zone zA cross-fading to
// zB by zP (0…1) during a level change, otherwise zA = zB = the current zone
let zA = 0,
  zB = 0,
  zP = 0;
// a per-zone tuple (colour, light) mixed like the picture, written into out: no array per call
function zMix(tab, out) {
  const a = tab[zA],
    b = tab[zB];
  for (let i = 0; i < out.length; i++) out[i] = a[i] + (b[i] - a[i]) * zP;
  return out;
}
const GRADE = [
  '#8788a6',
  '#858080',
  '#7aa8ff',
  '#ffb05a',
  '#6a9aff',
  '#5ae0c0',
  '#ff5ab0',
  '#ffa060',
  '#40d8ff',
  '#ff7090',
  '#ffc46a',
  '#7a9aff',
  '#d0ff9a',
  '#7ac890',
];
const FARY = [1, 0.78, 0.86, 1, 1, 1, 1, 0.9, 1, 1, 1, 1, 1, 0.86];
// the row of houses behind the street (parallax 0.22, blurred a little later), as a Berlin block:
// a closed row under one eaves height, by district Gründerzeit houses with mansards, dormers,
// bay windows and corner turrets, prefab slabs, stone fronts with copper roofs or post-war
// blocks, a brick church with its green spire; windows in floors, some lit warm or in TV blue;
// snow on the roofs. Draws with a random sequence
// of its own and leaves it as the old row did, so the foreground stays as it was
function midFar(z) {
  if (z === 1) return null;
  const hill = z === 2 || ZN[z].mf === 'hill',
    col = hill ? '#2b3458' : '#2e2a62';
  return layer(560, H, (g) => {
    if (hill) {
      const hz = G - 24;
      for (let p = 0; p < 560; p += 2) {
        const th = 5 + Math.sin(p * 0.05) * 3 + Math.sin(p * 0.17) * 2 + rnd() * 2;
        g.fillStyle = col;
        g.fillRect(p, hz - th + 2, 2, th);
      }
      return;
    }
    const s0 = seed;
    for (let px = 0; px < 560;) {
      const bw = (16 + rnd() * 30) | 0,
        top = G - ((G * 0.22 + rnd() * G * 0.22) | 0);
      rnd();
      for (let y = top + 3; y < G - 6; y += 3.5)
        for (let xx = px + 2; xx < px + bw - 2; xx += 3) if (rnd() < 0.22) rnd();
      px += bw + 2 + ((rnd() * 6) | 0);
    }
    const s1 = seed,
      R = (a, b, w, h, c) => {
        g.fillStyle = c;
        g.fillRect(a, b, w, h);
      },
      P = (p, c) => {
        g.fillStyle = c;
        g.beginPath();
        g.moveTo(p[0], p[1]);
        for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]);
        g.closePath();
        g.fill();
      },
      DW = '#383470',
      lit = () => (rnd() < 0.75 ? '#e0b060' : '#8aa0e0');
    seed = s0 ^ 0x2c7e || 1;
    // the Berlin block: one closed row of houses with the same eaves (the Berliner Traufhöhe),
    // no gaps between them, now and then a firewall where a neighbour is lower, a side street.
    // What the row is made of depends on the district: Gründerzeit houses (Altbau), in the east
    // prefab slabs (Plattenbau), in Mitte stone fronts with copper roofs, round Potsdamer Platz a
    // few towers, in the west quieter post-war blocks among the old ones
    const TY = [
        'alt',
        '',
        '',
        'ost',
        'mitte',
        'mitte',
        'ost',
        '',
        'city',
        'west',
        'west',
        'west',
        'west',
      ][z],
      ST = 5,
      eave = G - ((G * 0.19) | 0),
      CU = '#2f5a52',
      BR = '#4a2a44',
      // Altbau: five floors over the shops, tall windows with stucco lintels, a mansard with
      // dormers or a roof pitched to the street, chimneys; now and then a bay window (Erker), a
      // corner turret with its little dome, balconies
      altbau = (px, bw, top, cl) => {
        R(px, top, bw, G - top, cl);
        const man = rnd() < 0.55,
          rh = man ? 6 : 5;
        if (man) {
          P([px, top, px + 2, top - rh, px + bw - 2, top - rh, px + bw, top], cl);
          R(px + 2, top - rh - 0.5, bw - 4, 0.5, SN);
          for (let d = px + 4; d < px + bw - 5; d += 6) {
            R(d, top - rh + 1.5, 2.5, 3.5, cl);
            P([d - 0.5, top - rh + 1.5, d + 1.25, top - rh + 0.25, d + 3, top - rh + 1.5], cl);
            R(d + 0.75, top - rh + 2.5, 1, 1.5, rnd() < 0.25 ? lit() : DW);
          }
        } else {
          P([px, top, px + 2, top - rh, px + bw, top - rh, px + bw, top], cl);
          R(px + 2, top - rh - 0.5, bw - 2, 0.5, SN);
        }
        for (let i = 0, n = 1 + ((rnd() * 3) | 0); i < n; i++) {
          const cx = px + 2 + ((rnd() * (bw - 5)) | 0);
          R(cx, top - rh - 3, 1.5, 3, cl);
          R(cx - 0.25, top - rh - 3.5, 2, 0.5, SN);
        }
        R(px, top - 0.5, bw, 1, 'rgba(232,236,255,.18)');
        // floors: tall windows with lintels, the ground floor a row of shop windows
        const fl = Math.round((G - 7 - top) / ST);
        for (let f = 0; f < fl; f++) {
          const y = top + 2 + f * ST;
          for (let xx = px + 2; xx + 1.5 <= px + bw - 1.5; xx += 3.5) {
            R(xx, y + 1, 1.5, 2.5, rnd() < 0.26 ? lit() : DW);
            R(xx - 0.25, y + 0.5, 2, 0.5, 'rgba(232,236,255,.12)');
          }
          if (f === 0 || f === 2) R(px, y + 4.25, bw, 0.5, 'rgba(232,236,255,.08)');
        }
        for (let xx = px + 1.5; xx < px + bw - 3; xx += 5)
          R(xx, G - 5, 3.5, 3.5, rnd() < 0.4 ? '#c8a060' : '#2a2650');
        if (bw > 24 && rnd() < 0.45) {
          // a bay window up the middle, from the first floor to the roof
          const ex = px + ((bw / 2 - 3) | 0);
          R(ex, top + 6, 6, G - top - 13, cl);
          R(ex, top + 6, 0.5, G - top - 13, 'rgba(255,255,255,.1)');
          R(ex + 5.5, top + 6, 0.5, G - top - 13, 'rgba(0,0,0,.2)');
          for (let y = top + 8; y < G - 9; y += ST)
            R(ex + 1.5, y, 3, 2.5, rnd() < 0.3 ? lit() : DW);
        } else if (rnd() < 0.4)
          for (let y = top + 6.5; y < G - 9; y += ST) R(px + 3, y + 3, bw - 6, 0.5, '#1e1c48');
      },
      // the corner of a block: a turret with a little copper dome and spike
      corner = (px, top, cl) => {
        R(px, top - 6, 8, G - top + 6, cl);
        g.fillStyle = CU;
        g.beginPath();
        g.ellipse(px + 4, top - 6, 4, 5, 0, Math.PI, 0);
        g.fill();
        R(px + 3.75, top - 14, 0.5, 3, CU);
        R(px + 2, top - 10.5, 1.5, 0.5, SN);
        for (let y = top - 3; y < G - 8; y += ST) R(px + 3, y, 2, 2.5, rnd() < 0.3 ? lit() : DW);
      },
      // a prefab slab (WBS 70): a flat roof with the lift house, the grid of panels, loggias,
      // a lit stairwell
      platte = (px, bw, top, cl) => {
        R(px, top, bw, G - top, cl);
        R(px + bw * 0.4, top - 3.5, 7, 3.5, cl);
        R(px + bw * 0.4, top - 4, 7, 0.5, SN);
        R(px, top - 0.5, bw, 0.5, SN);
        for (let y = top + 1.5; y < G - 4; y += 3.5) {
          R(px, y + 2.75, bw, 0.25, 'rgba(0,0,0,.2)');
          for (let xx = px + 1.5; xx + 1.5 <= px + bw - 1; xx += 3)
            R(xx, y, 1.5, 1.5, rnd() < 0.2 ? lit() : DW);
        }
        for (let xx = px + 6; xx < px + bw - 3; xx += 12)
          R(xx, top + 1, 0.25, G - top - 1, 'rgba(0,0,0,.18)');
        const sx = px + 3 + 3 * ((rnd() * ((bw - 6) / 3)) | 0);
        for (let y = top + 1.5; y < G - 4; y += 3.5) R(sx, y, 1.5, 1.5, '#c8a060');
      },
      // a stone front in Mitte: even rows of windows, a cornice, a copper roof
      stone = (px, bw, top, cl) => {
        R(px, top, bw, G - top, cl);
        P([px, top, px + 2.5, top - 5, px + bw - 2.5, top - 5, px + bw, top], CU);
        R(px + 2.5, top - 5.5, bw - 5, 0.5, SN);
        R(px - 0.5, top - 0.5, bw + 1, 1, 'rgba(232,236,255,.25)');
        for (let f = 0, fl = Math.round((G - 6 - top) / ST); f < fl; f++)
          for (let xx = px + 2; xx + 1.5 <= px + bw - 1.5; xx += 3.5)
            R(xx, top + 2 + f * ST, 1.5, 3, rnd() < 0.22 ? lit() : DW);
        R(px, G - 5, bw, 0.5, 'rgba(232,236,255,.12)');
      },
      // a quiet post-war block: a flat or low roof, window bands
      nachkrieg = (px, bw, top, cl) => {
        R(px, top, bw, G - top, cl);
        R(px, top - 0.5, bw, 0.5, SN);
        for (let y = top + 2; y < G - 5; y += 4) {
          R(px + 1, y, bw - 2, 2, DW);
          for (let xx = px + 1.5; xx < px + bw - 2; xx += 2.5)
            if (rnd() < 0.2) R(xx, y, 2, 2, lit());
        }
      },
      // a brick church of the 1890s: its tower with the belfry, a lit clock and the green
      // copper spire, the nave behind the houses
      church = (px) => {
        const tt = G - ((G * 0.34) | 0);
        R(px, tt, 9, G - tt, BR);
        R(px, tt, 0.5, G - tt, 'rgba(255,255,255,.08)');
        R(px - 0.5, tt - 0.5, 10, 1, '#5a3452');
        P([px - 0.5, tt - 0.5, px + 4.5, tt - 20, px + 9.5, tt - 0.5], CU);
        P([px + 4.5, tt - 20, px + 4.5, tt - 0.5, px + 9.5, tt - 0.5], '#24463f');
        R(px + 4.25, tt - 24, 0.5, 4, '#c9a24a');
        R(px + 3.25, tt - 23, 2.5, 0.5, '#c9a24a');
        for (const k of [1.5, 6]) R(px + k, tt + 3, 1.5, 4, '#1c1838');
        R(px + 3, tt + 9, 3, 3, '#e0b060');
        R(px + 4.25, tt + 9.5, 0.5, 1.5, BR);
        for (let y = tt + 15; y < G - 8; y += 7)
          R(px + 3.75, y, 1.5, 4, rnd() < 0.5 ? '#b08850' : '#1c1838');
      };
    let lastCh = -1e3;
    for (let px = 0; px < 560;) {
      const k = rnd();
      let bw,
        top = eave - ((rnd() * 3) | 0),
        cl = col;
      if (TY === 'ost' && k < 0.5) {
        bw = (50 + rnd() * 40) | 0;
        top = G - ((G * (rnd() < 0.5 ? 0.2 : 0.3)) | 0);
        platte(px, bw, top, '#2c2a5e');
      } else if (TY === 'city' && k < 0.3) {
        bw = (16 + rnd() * 10) | 0;
        top = G - ((G * (0.32 + rnd() * 0.1)) | 0);
        nachkrieg(px, bw, top, '#2a2c66');
      } else if (TY === 'west' && k < 0.35) {
        bw = (24 + rnd() * 24) | 0;
        top = G - ((G * (0.15 + rnd() * 0.05)) | 0);
        nachkrieg(px, bw, top, cl);
      } else if (TY === 'mitte' && k < 0.7) {
        bw = (26 + rnd() * 20) | 0;
        stone(px, bw, top, '#34306a');
      } else if (k > 0.93 && TY !== 'mitte' && px - lastCh > 150) {
        bw = 9;
        lastCh = px;
        church(px);
      } else if (k > 0.86) {
        bw = 8;
        corner(px, top, cl);
      } else {
        bw = (20 + rnd() * 14) | 0;
        if (rnd() < 0.2) {
          // a lower neighbour: the bare firewall of the next house shows above it
          R(px + bw - 3, top - 8, 3, 8, '#27245a');
          R(px + bw - 3, top - 8.5, 3, 0.5, SN);
          top += 6;
        }
        altbau(px, bw, top, cl);
      }
      R(px + bw - 1, top, 1, G - top, 'rgba(0,0,0,.14)');
      px += bw;
      // a side street now and then: a gap that shows the houses further down it
      if (rnd() < 0.08) {
        R(px, eave + 8, 6, G - eave - 8, '#26235a');
        for (let y = eave + 10; y < G - 5; y += ST) R(px + 1.5, y, 1, 2, rnd() < 0.3 ? lit() : DW);
        px += 6;
      }
    }
    seed = s1;
  });
}
// the blurred foreground at the bottom edge: its shapes reach about 23 px up, so after the blur
function foreG(z) {
  return layer(512, H, (g) => {
    const base = H + 2,
      dk = '#0b0b22',
      md = '#16163a';
    for (let i = 0; i < 7; i++) {
      const p = (rnd() * 500) | 0,
        k = rnd();
      // where the road runs in front, the blurred shapes only read as blots repeating on the
      // tarmac (bollards, bike stands, snow, grass): none there; the draws above keep the sequence
      if (ROAD) continue;
      if (z === 2 || ZN[z].fg === 'grass') {
        for (let j = 0; j < 14; j++) {
          g.fillStyle = j % 2 ? dk : md;
          g.beginPath();
          g.moveTo(p + j * 1.6, base);
          g.lineTo(p + j * 1.6 + 0.8 + Math.sin(j) * 2, base - 10 - rnd() * 10);
          g.lineTo(p + j * 1.6 + 1.6, base);
          g.fill();
        }
        continue;
      }
      if (k < 0.45) {
        g.fillStyle = md;
        g.beginPath();
        if (g.roundRect) g.roundRect(p, base - 22, 9, 24, 4);
        else g.rect(p, base - 22, 9, 24);
        g.fill();
        g.fillStyle = dk;
        g.fillRect(p + 6, base - 22, 3, 24);
        g.fillStyle = 'rgba(232,236,255,.55)';
        g.fillRect(p + 1, base - 23, 7, 1.5);
      } else if (k < 0.7 && z !== 1) {
        g.strokeStyle = md;
        g.lineWidth = 2.5;
        g.beginPath();
        g.arc(p + 14, base, 12, Math.PI, 0);
        g.stroke();
        g.beginPath();
        g.arc(p + 34, base, 12, Math.PI, 0);
        g.stroke();
        g.fillStyle = 'rgba(232,236,255,.45)';
        g.fillRect(p + 5, base - 12.5, 18, 1);
      } else {
        g.fillStyle = '#c8cee8';
        g.beginPath();
        g.ellipse(p + 14, base, 16, 7, 0, Math.PI, 0);
        g.fill();
        g.fillStyle = '#e8ecff';
        g.beginPath();
        g.ellipse(p + 12, base - 1, 12, 5, 0, Math.PI, 0);
        g.fill();
      }
    }
  });
}
// the steps that build zone z, each a short task (yield between them); the result is the zone.
// The builder itself yields after each of its layers, so no step draws more than one of them
function* zoneSteps(z, j) {
  const Z = yield* ZN[z].b(ROAD),
    fy = (G * FARY[z]) | 0;
  yield;
  // An atlas scene owns its prefiltered layers and has no procedural finish pass.
  if (Z.scene) return Z;
  Z.mf = midFar(z);
  yield;
  Z.fg = foreG(z);
  yield;
  // before the layers are finished (blurred): where they cover the lights behind them
  Z.mfM = coverMask(Z.mf);
  Z.midM = coverMask(Z.mid);
  Z.nearM = coverMask(Z.near);
  yield;
  yield* texturize(
    Z.far,
    fy,
    ((Z.far.lw * fy) / 14) | 0,
    ['#ffd27a', '#c9a860', '#9ad0ff', '#2a2560'],
    0.7,
    1,
  );
  yield;
  yield* texturize(Z.mid, G, ((Z.mid.lw * G) / 3) | 0, ['#000', '#fff'], 0.08, 1);
  yield;
  yield* texturize(Z.near, G, ((Z.near.lw * G) / 6) | 0, ['#000', '#fff'], 0.07, 1);
  yield;
  yield* texturize(Z.gnd, Z.gnd.lh, Z.gnd.lw * Z.gnd.lh, ['#000', '#fff', '#2a2c48'], 0.12);
  yield;
  yield* zoneFinish(Z, j);
  yield;
  const tw = Z.gnd.width,
    gw = document.createElement('canvas');
  gw.width = tw * Math.ceil((W * S * 2) / tw + 2);
  gw.height = Z.gnd.height;
  const gg = gw.getContext('2d');
  for (let p = 0; p < gw.width; p += tw) gg.drawImage(Z.gnd, p, 0);
  Z.gw = gw;
  return Z;
}
// a zone being built: its steps and its own random sequence, kept apart from the game's,
// so the zone looks the same however its steps are spread over time
const zoneJob = (z) => {
  const j = { z, seed: 7 + z * 977, wait: false, sync: false };
  j.it = zoneSteps(z, j);
  return j;
};
// the zone worker, which finishes the layers of a prebuilt zone off the main thread (null: not
// started, false: not available, so the page does it in short steps itself)
let ZW = null,
  zwId = 0;
function zWorker() {
  if (ZW !== null) return ZW;
  ZW = false;
  try {
    if (window.Worker && window.OffscreenCanvas && new OffscreenCanvas(1, 1).getContext('2d')) {
      ZW = new Worker('js/zone-worker.js');
      ZW.onerror = () => {
        ZW.terminate();
        ZW = false;
      };
    }
  } catch (e) {
    ZW = false;
  }
  return ZW;
}
// finishes the zone's layers (FINISH in js/raster.js): for a prebuild in the worker, where the
// job waits (j.wait) until the result is there; else, or if the worker fails or the zone is
// needed at once (j.sync), here in one step per layer
function* zoneFinish(Z, j) {
  const L = { far: Z.far, mid: Z.mid, near: Z.near, mf: Z.mf, fg: Z.fg };
  if (j.async && zWorker()) {
    const id = ++zwId,
      ks = Object.keys(L).filter((k) => L[k]);
    let res = null;
    j.wait = true;
    const done = (r) => {
      // a job given up or finished here meanwhile: its pictures go at once
      if (r && (j.sync || zPre !== j)) {
        for (const k in r.out) r.out[k].close();
        r = null;
      }
      res = r;
      j.wait = false;
      if (j.wake) j.wake();
    };
    Promise.all(ks.map((k) => createImageBitmap(L[k])))
      .then((bm) => {
        const w = zWorker();
        if (!w || j.sync) throw 0;
        const msg = { id, L: {} };
        ks.forEach((k, i) => (msg.L[k] = { b: bm[i], lw: L[k].lw, lh: L[k].lh }));
        w.addEventListener('message', function on(e) {
          if (e.data.id !== id) return;
          w.removeEventListener('message', on);
          done(e.data);
        });
        w.postMessage(msg, bm);
      })
      .catch(() => done(null));
    while (j.wait && !j.sync) yield;
    if (res) {
      for (const k in res.out) {
        const b = res.out[k];
        [b.lw, b.lh] = res.dim[k];
        Z[k] = b;
      }
      return;
    }
  }
  const out = {};
  for (const [k, f] of FINISH) {
    out[k] = f(L);
    yield;
  }
  Object.assign(Z, out);
}
// runs one step; true once the zone is done (then it is cached, zones not needed are dropped)
function zoneStep(j) {
  const s0 = seed;
  seed = j.seed;
  const r = j.it.next();
  j.seed = seed;
  seed = s0;
  if (!r.done) return false;
  ZC[j.z] = r.value;
  for (let k = 0; k < NZ; k++)
    if (ZC[k] && k !== j.z && k !== zIdx % NZ && k !== prevZ && k !== (zIdx + 1) % NZ) ZC[k] = null;
  return true;
}
// the zone's graphics, built at once if not ready (finishing a prebuild that is under way)
let zPre = null;
function zone(z) {
  if (!ZC[z]) {
    const j = zPre && zPre.z === z ? zPre : zoneJob(z);
    if (j === zPre) zPre = null;
    j.sync = true;
    while (!zoneStep(j));
  }
  return ZC[z];
}
// background work: in idle moments (at the latest after 300 ms), as much as the idle time allows
// and at least 3 ms worth (idleMore); without idle callbacks (Safari) 3 ms worth right after each
// frame, so it has the rest of the frame to itself
const onIdle = (f) =>
    window.requestIdleCallback
      ? requestIdleCallback(f, { timeout: 300 })
      : requestAnimationFrame(() => setTimeout(f, 0)),
  idleMore = (t0, dl) =>
    performance.now() - t0 < 3 || (dl && !dl.didTimeout && dl.timeRemaining() > 3);
// prebuilds zone z in the background, so a zone change never waits for it; layout changes cancel
// it (build)
function zonePre(z) {
  if (ZC[z] || (zPre && zPre.z === z)) return;
  const j = (zPre = zoneJob(z)),
    tick = (dl) => {
      if (zPre !== j) return;
      const t0 = performance.now();
      do
        if (zoneStep(j)) {
          zPre = null;
          return;
        }
      while (!j.wait && idleMore(t0, dl));
      // while the worker finishes the layers, the job sleeps until its answer wakes it
      if (!j.wait) onIdle(tick);
    };
  j.async = true;
  j.wake = () => onIdle(tick);
  onIdle(tick);
}
function tileB(img, off) {
  x.globalCompositeOperation = 'lighter';
  x.globalAlpha = 0.45;
  tile(img, off, 0);
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
}

/* ---------- zone dynamics ---------- */
// animated details on the mid layer; entries in Z.dyn are [kind, x, y, ...]
// the red warning lights lit this frame, as x, y on screen and their share (see bcn): the WebGL
// point lights take the first ones in view (filled while the background is drawn, emptied by draw())
const BCN = [];
// more glowing things lit this frame for the WebGL point lights, five numbers each: x, y on
// screen, reach, strength and a colour key of PLC (neon signs, trains, zone highlights,
// cyclists' lamps); filled while the scene is drawn, emptied by draw()
const XL = [];
// the strip of the screen a zone is drawn in while two zones meet at a seam (clipX, viaBuf): a
// light is only taken where its zone is actually shown, so no glow floats without its source
let LCa = -1e9,
  LCb = 1e9,
  // on a seam's soft edge (viaBuf) the zone fades: LCd -1 zone A going, 1 zone B coming, 0 none;
  // LCs the seam. A light there takes the share its zone is shown with, so it fades with it
  LCd = 0,
  LCs = 0;
const inLC = (px) => px >= LCa && px <= LCb;
const lcW = (px) => (LCd ? (LCd > 0 ? seamW(px, LCs) : 1 - seamW(px, LCs)) : 1);
// what stands in front of a light: the zone being drawn (OCZ), its offset (OCO) and the first of
// its layers in front (OCD: 0 behind the row of houses, 1 behind the street front, 2 on the mid
// layer, 3 nothing). A light takes the share of five spots around it (4 px apart) that are not
// covered there: no glow floats on a facade with its tower or sign hidden behind it, a lamp post
// in front does not put it out, and it fades as an edge passes over it
const OCP = [
  ['mfM', 0.22],
  ['midM', 0.35],
  ['nearM', 0.6],
];
let OCZ = null,
  OCO = 0,
  OCD = 3;
function hidAt(px, ly) {
  for (let i = OCD; i < 3; i++) {
    const m = OCZ[OCP[i][0]];
    if (!m || ly < 0 || ly >= m.h) continue;
    const lx = ((((px + OCO * OCP[i][1]) | 0) % m.w) + m.w) % m.w,
      k = ly * m.w + lx;
    if (m.b[k >> 3] & (1 << (k & 7))) return true;
  }
  return false;
}
function inView(px, py) {
  if (!OCZ || OCD > 2) return 1;
  const ly = py | 0;
  let n = 0;
  for (let d = -4; d <= 4; d += 2) if (!hidAt(px + d, ly)) n++;
  return n / 5;
}
// a light for the WebGL point lights, with the share of it in view (seam, cover);
// free: never hidden (a searchlight's beam rises over the roofs)
function xl(px, py, r, i, c, free) {
  if (px <= -r || px >= W + r || !inLC(px)) return;
  const k = lcW(px) * (free ? 1 : inView(px, py));
  if (k > 0.05) XL.push(px, py, r, i * k, c);
}
// a red warning light at x, y, if it is in view: x, y and its share. Its glow is only taken
// where the top of its mast shows too (the spots 0–12 px below it), not where a tip peeks out
// over a roof in front: there it would shine on that roof as if it were its own
function bcn(px, py) {
  if (px <= 0 || px >= W || !inLC(px)) return;
  let n = 5;
  if (OCZ && OCD < 3) for (let d = 0; d <= 12; d += 3) if (hidAt(px, (py + d) | 0)) n--;
  const k = lcW(px) * (n < 4 ? 0 : n / 5);
  if (k > 0.05) BCN.push(px, py, k);
}
// which pixels of a layer cover what lies behind it, one bit per layer pixel (see covered)
function coverMask(c) {
  if (!c) return null;
  const w = Math.round(c.lw || c.width),
    h = Math.round(c.lh || c.height),
    m = document.createElement('canvas');
  m.width = w;
  m.height = h;
  const g = m.getContext('2d', { willReadFrequently: true });
  g.drawImage(c, 0, 0, w, h);
  const d = g.getImageData(0, 0, w, h).data,
    b = new Uint8Array((w * h + 7) >> 3);
  for (let i = 0, p = 3; i < w * h; i++, p += 4) if (d[p] > 160) b[i >> 3] |= 1 << (i & 7);
  return { w, h, b };
}
const DYN = {
  flag(sx, y, d) {
    const cs = d[4];
    for (let i = 0; i < 9; i++) {
      const wv = Math.sin(t * 5 - i * 0.8) * 0.6 * (i / 8);
      for (let r = 0; r < 3; r++) {
        x.fillStyle = cs[r];
        x.fillRect(sx + 1 + i * 0.75, y + r * 1.5 + wv, 0.75, 1.5);
      }
    }
  },
  led(sx, y, d) {
    const w = d[3],
      h = d[4],
      ph = t * 0.6;
    for (let i = 0; i < w; i += 2) {
      const v = Math.sin(i * 0.12 + ph * 3) + Math.sin(i * 0.05 - ph * 2);
      x.fillStyle = ['#ff3aa8', '#7a3aff', '#3ac8ff', '#ff3aa8'][((v + 2) * 0.99) | 0];
      x.globalAlpha = 0.75;
      x.fillRect(sx + i, y, 1.5, h);
    }
    x.globalAlpha = 1;
  },
  tl(sx, y) {
    const ph = (t * 0.5) % 4,
      c = ph < 1.6 ? 0 : ph < 2 ? 1 : ph < 3.6 ? 2 : 1;
    for (let k = 0; k < 3; k++) {
      x.fillStyle = k === c ? ['#ff4a3a', '#ffb02a', '#3aff7a'][k] : '#1a1a2a';
      x.fillRect(sx, y + k * 2, 1.5, 1.5);
    }
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = 0.5;
    x.drawImage(glow, sx - 4, y + c * 2 - 4, 10, 10);
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  },
  tent(sx, y, d) {
    const w = d[3],
      ph = t * 0.35,
      cs = ['#ff3aa8', '#9a4aff', '#3a7aff', '#3ad8ff', '#9a4aff'];
    x.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 12; i++) {
      const a = i / 11,
        px = sx - w / 2 + a * w;
      x.globalAlpha = 0.28 + 0.14 * Math.sin(ph * 4 + i * 0.7);
      x.fillStyle = cs[((ph + a * 2) | 0) % 5];
      x.beginPath();
      x.moveTo(sx, y);
      x.lineTo(px, y + d[4]);
      x.lineTo(px + w / 11, y + d[4]);
      x.fill();
    }
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  },
  swing(sx, y, d) {
    for (let k = 0; k < 2; k++) {
      const a = Math.sin(t * 1.9 + k * 2.1) * 0.7,
        L = d[3],
        bx_ = sx + k * 8 + Math.sin(a) * L,
        by = y + Math.cos(a) * L;
      x.strokeStyle = '#8a8cab';
      x.lineWidth = 0.5;
      x.beginPath();
      x.moveTo(sx + k * 8, y);
      x.lineTo(bx_, by);
      x.stroke();
      rect(bx_ - 1.5, by, 3, 0.75, '#5a3a2a');
      rect(bx_ - 1, by - 4, 2, 4, ['#d8343a', '#2f8f7a'][k]);
      rect(bx_ - 1, by - 5.5, 2, 1.5, '#e8b177');
      rect(bx_ - 1, by - 6, 2, 0.75, ['#ffd25f', '#5fd3ff'][k]);
    }
  },
  // a market hut's lit opening: only a WebGL light, warm
  xlit(sx, y) {
    xl(sx, y, 20, 0.9, 'win');
  },
  glint(sx, y, _data, intensity = 1) {
    xl(sx, y, 24, intensity, 'gold');
    if (((t * 2) | 0) % 3) return;
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = 0.6;
    x.drawImage(glow, sx - 5, y - 5, 10, 10);
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  },
  // a red warning light on a mast or tower, blinking with a soft glow
  beacon(sx, y, d) {
    if (((t * 1.2 + d[1] * 0.013) | 0) % 2) return;
    rect(sx, y, 1, 1, '#ff4a3a');
    bcn(sx + 0.5, y + 0.5);
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = 0.45;
    x.drawImage(glow, sx - 4.5, y - 4.5, 10, 10);
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  },
  // the U1 crossing the Oberbaumbrücke (js/zones/spreeufer.js): in each 16 s it runs across,
  // one way and back the next time, its headlight ahead and a red light at the back; d[3] the
  // bridge's length, d[4] the train's picture
  u1(sx, y, d) {
    const w = d[3],
      img = d[4],
      u = (t % 16) / 9.6;
    if (u >= 1) return;
    const back = ((t / 16) | 0) % 2,
      px = back ? w - u * (w + img.lw) : u * (w + img.lw) - img.lw,
      X = hp(sx + px),
      Y = y - img.lh;
    x.save();
    x.beginPath();
    x.rect(sx, Y - 4, w, img.lh + 4);
    x.clip();
    di(img, X, Y);
    rect(back ? X : X + img.lw - 0.5, Y + 2, 0.5, 1, '#fff8e0');
    rect(back ? X + img.lw - 0.5 : X, Y + 3.5, 0.5, 0.5, '#ff4a3a');
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = 0.5;
    x.drawImage(glow, back ? X - 5 : X + img.lw - 5, Y - 2.5, 10, 10);
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
    x.restore();
  },
  // the Christmas pyramid's rotor at Alexanderplatz (js/zones/alexanderplatz.js), seen a little
  // from below: eight blades turning round the spindle, the far ones darker; d[3] its span
  pyr(sx, y, d) {
    const rr = d[3] / 2,
      cx = sx + rr,
      a0 = t * 0.7;
    for (let k = 0; k < 2; k++)
      for (let i = 0; i < 8; i++) {
        const a = a0 + (i * Math.PI) / 4,
          sn = Math.sin(a);
        if (sn > 0 !== (k === 1)) continue;
        const ex = cx + Math.cos(a) * rr,
          ey = y + sn * rr * 0.16,
          bw = 0.6 + Math.abs(Math.cos(a)) * 1.4;
        x.fillStyle = k ? '#e8c27a' : '#8a6a3a';
        x.beginPath();
        x.moveTo(cx, y - 0.4);
        x.lineTo(ex, ey - bw);
        x.lineTo(ex, ey + bw * 0.4);
        x.lineTo(cx, y + 0.4);
        x.fill();
      }
    rect(cx - 1, y - 1.5, 2, 2.5, '#c9a860');
    rect(cx - 0.25, y - 3, 0.5, 1.5, '#c9a860');
  },
  // the children's carousel there: six horses going round under the canopy on their poles,
  // rising and sinking, a child on every other one; the far ones dimmer and hidden behind the
  // column; d[3] the carousel's width
  caro(sx, y, d) {
    const rr = d[3] / 2 - 3,
      cx = sx + rr + 3;
    for (let k = 0; k < 2; k++)
      for (let i = 0; i < 6; i++) {
        const a = t * 0.9 + (i * Math.PI) / 3,
          sn = Math.sin(a);
        if (sn > 0 !== (k === 1)) continue;
        const hx = cx + Math.cos(a) * rr;
        if (!k && Math.abs(hx - cx) < 5) continue;
        const hy = y - 8 + Math.sin(t * 2.6 + i * 1.7) * 1.2,
          f = sn > 0 ? -1 : 1,
          col = ['#f4eee0', '#c89a6a', '#7a4a3a'][i % 3];
        x.globalAlpha = k ? 1 : 0.55;
        rect(hx - 0.25, y - 22.5, 0.5, 22.5, '#c9a860');
        rect(hx - 2.5, hy, 5, 2, col);
        rect(f > 0 ? hx + 2 : hx - 3, hy - 2, 1, 2.5, col);
        rect(f > 0 ? hx + 2.5 : hx - 4, hy - 2.5, 1.5, 1, col);
        rect(hx - 2, hy + 2, 0.5, 2, col);
        rect(hx + 1.5, hy + 2, 0.5, 1.5, col);
        rect(f > 0 ? hx - 3 : hx + 2.5, hy, 0.5, 2, '#5a3a2a');
        rect(hx - 1, hy - 0.5, 2, 0.5, '#d8343a');
        if (i % 2 === 0) {
          rect(hx - 0.75, hy - 3.5, 1.5, 3, ['#5fd3ff', '#ff5fa2', '#b6ff5f'][i / 2]);
          rect(hx - 0.5, hy - 4.5, 1, 1, '#e8b177');
        }
      }
    x.globalAlpha = 1;
  },
  // Fortuna on the dome of Schloss Charlottenburg (js/zones/charlottenburg.js): the gilded
  // figure on her globe turns slowly with the wind, the sail she holds up in both hands arching
  // over her head, seen broad or edge-on, before her or behind; y her feet. Now and then the
  // gold catches the light
  vane(sx, y) {
    const a = Math.sin(t * 0.23) * 1.3 + Math.sin(t * 0.61) * 0.35 + wind * 0.004,
      c = Math.cos(a),
      s = Math.sin(a),
      hl = sx - c * 2.4,
      hr = sx + c * 2.4,
      sail = () => {
        x.fillStyle = s > 0 ? '#e8b860' : '#a87a2a';
        x.beginPath();
        x.moveTo(hl, y - 6.6);
        x.quadraticCurveTo(sx + s * 2.4, y - 12.6, hr, y - 6.6);
        x.quadraticCurveTo(sx + s * 1.3, y - 9.6, hl, y - 6.6);
        x.fill();
      };
    if (s <= 0) sail();
    x.strokeStyle = '#e0b058';
    x.lineWidth = 0.6;
    x.beginPath();
    x.moveTo(sx, y - 4.8);
    x.lineTo(hl, y - 6.6);
    x.moveTo(sx, y - 4.8);
    x.lineTo(hr, y - 6.6);
    x.stroke();
    rect(sx - 0.75, y - 4.8, 1.5, 4.8, '#d8a850');
    rect(sx - 1.1, y - 1.6, 2.2, 1.6, '#c89440');
    rect(sx - 0.25 + c * 0.25, y - 4.8, 0.5, 4.8, '#f0c870');
    rect(sx - 0.5, y - 6.4, 1, 1.6, '#f0c870');
    if (s > 0) sail();
    if (((t * 0.8) | 0) % 5) return;
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = 0.5;
    x.drawImage(glow, sx - 5, y - 9, 10, 10);
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  },
  // the traffic on the motorway by the Funkturm (js/zones/funkturm.js): cars with headlights
  // coming one way and red lights going the other on the deck at y, d[3] long
  cars(sx, y, d) {
    const L = d[3];
    for (let i = 0; i < 8; i++) {
      const dir = i % 2 ? 1 : -1,
        cx = sx + ((((i * 41 + t * (16 + ((i * 7) % 9)) * dir) % L) + L) % L);
      if (cx < -4 || cx > W + 4) continue;
      rect(cx - 2, y - 1.9, 4, 1.5, '#262850');
      rect(cx - 1, y - 2.6, 2, 0.8, '#262850');
      if (dir > 0) rect(cx + 1.5, y - 1.5, 0.6, 0.6, '#fff1c0');
      else rect(cx - 2.1, y - 1.5, 0.6, 0.6, '#ff4a3a');
    }
  },
  // the lift in the Funkturm (js/zones/funkturm.js): its lit cabin rising to the restaurant
  // and coming down again, easing in and out and waiting at each end; y the top of its run,
  // d[3] the run's length
  lift(sx, y, d) {
    const u = (t * 0.07) % 1,
      k = u < 0.4 ? u / 0.4 : u < 0.5 ? 1 : u < 0.9 ? 1 - (u - 0.5) / 0.4 : 0,
      cy = y + (1 - k * k * (3 - 2 * k)) * d[3];
    rect(sx, cy, 2, 3, '#ffe2a0');
    rect(sx, cy, 2, 0.5, '#b8a070');
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = 0.3;
    x.drawImage(glow, sx - 3, cy - 2.5, 8, 8);
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  },
  // the wave going round the far stands of the Olympiastadion (js/zones/olympiastadion.js): a
  // crest of fans with their arms up runs across every few seconds, and now and then a camera
  // flashes in the crowd; y the near roof the stands reach down to, d[3] their width, d[4] how
  // high their arc rises; the screen under the roof (d[5] half its width, d[6] its foot) stays
  // clear
  ola(sx, y, d) {
    const w = d[3],
      u = ((t * 0.2) % 1.5) - 0.2,
      clear = (p, ry) => Math.abs(p - sx - w / 2) < d[5] && ry < d[6];
    if (u > -0.05 && u < 1.05)
      for (let i = -8; i <= 8; i++) {
        const p = sx + u * w + i * 1.25,
          f = (p - sx) / w;
        if (f < 0.02 || f > 0.98 || p < -2 || p > W + 2) continue;
        const k = 1 - Math.abs(i) / 9,
          top = y - d[4] * 4 * f * (1 - f) + 3;
        for (let r = 0; r < 4; r++) {
          const ry = top + 0.5 + r * 2.5;
          if (ry > y - 1) break;
          if (!clear(p, ry))
            rect(p, ry - 1.5 * k, 0.5, 1.5 * k + 0.5, (i + r) % 3 ? '#f4eee0' : '#ffd25f');
        }
      }
    const fr = (t * 12) | 0;
    if (hsh(fr + 77) % 100 > 5) return;
    const p = sx + w * (0.05 + (hsh(fr) % 90) / 100),
      f = (p - sx) / w,
      ry = y - d[4] * 4 * f * (1 - f) + 4 + (hsh(fr + 5) % 6);
    if (clear(p, ry) || p < -4 || p > W + 4) return;
    rect(p, ry, 0.5, 0.5, '#ffffff');
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = 0.6;
    x.drawImage(glow, p - 3, ry - 3, 6.5, 6.5);
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  },
  // the fire in the bowl at the Marathon gate (js/zones/olympiastadion.js): flames licking up
  // over the rim, a spark rising now and then, the glow breathing with them; y the rim
  fire(sx, y) {
    for (let i = 0; i < 5; i++) {
      const h =
          2.6 +
          Math.sin(t * 9 + i * 1.9) * 1.1 +
          Math.sin(t * 14.3 + i * 0.7) * 0.6 +
          (i % 4 ? 1.4 : 0),
        p = sx - 3.6 + i * 1.5;
      rect(p, y - h, 1.4, h, '#ff7a2a');
      rect(p + 0.35, y - h * 0.55, 0.7, h * 0.55, '#ffd25f');
    }
    const s = (t * 1.3) % 1;
    x.globalAlpha = 1 - s;
    rect(sx - 0.5 + Math.sin(t * 3.1) * 2, y - 5 - s * 9, 0.5, 0.5, '#ffb04a');
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = 0.42 + Math.sin(t * 7) * 0.08;
    x.drawImage(glow, sx - 9, y - 12, 18, 16);
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  },
  // children sledging down the hill on the Teufelsberg (js/zones/teufelsberg.js): from the top
  // at sx, y down the slope d[5] long and d[4] high, slow at first, fast in the middle, gliding
  // out on the flat, the scarf flying and snow spraying; two of them, one after the other.
  // d[3] the whole ride
  sled(sx, y, d) {
    const L = d[5],
      hm = d[4];
    for (let k = 0; k < 2; k++) {
      const u = (t * 0.14 + k * 0.5) % 1;
      if (u > 0.62) continue;
      const v = u / 0.62,
        q = d[3] * v * v * (3 - 2 * v),
        f = Math.min(1, q / L),
        px = sx + q,
        py = y + hm * f * f * (3 - 2 * f);
      if (px < -8 || px > W + 8) continue;
      rect(px - 2.5, py - 1.2, 5, 0.8, '#8a5a3a');
      rect(px - 2.5, py - 0.5, 5.5, 0.4, '#c9ccd6');
      rect(px + 2.6, py - 1.4, 0.5, 1, '#c9ccd6');
      rect(px + 0.5, py - 1.9, 2, 0.8, '#2a2a4a');
      rect(px - 1.5, py - 3.6, 2, 2.4, k ? '#2f8f7a' : '#ff5fa2');
      rect(px - 1.2, py - 4.9, 1.3, 1.3, '#e8b177');
      rect(px - 1.3, py - 5.4, 1.5, 0.6, k ? '#ffd25f' : '#5fd3ff');
      rect(px - 3.2, py - 3.7 + Math.sin(t * 14 + k) * 0.4, 1.8, 0.5, k ? '#d8343a' : '#ffd25f');
      if (v > 0.3 && v < 0.85)
        for (let i = 0; i < 3; i++)
          rect(px - 4 - i * 1.2, py - 0.8 - i * 0.5 - ((t * 9 + i) % 1), 0.6, 0.6, SN);
    }
  },
  // an owl's eyes in a pine: they blink now and then
  eyes(sx, y, d) {
    if ((t * 0.7 + d[1] * 0.013) % 4 > 3.7) return;
    x.fillStyle = '#ffd25f';
    x.fillRect(sx, y, 1, 1);
    x.fillRect(sx + 2, y, 1, 1);
  },
};
// the U1 train on the Kreuzberg viaduct: its picture (made with the zone) moved by tr.x, wheels
// on the rail; the headlight shines ahead, now and then the third rail sparks under a bogie
// (not in the calm picture)
function drawTrain(img, beam) {
  if (tr.x > W || tr.x < -140) return;
  const X = hp(tr.x) - 2,
    Y = G - 66.5;
  x.globalCompositeOperation = 'lighter';
  x.globalAlpha = 0.8;
  di(beam, X - 33.5, Y + 5.5);
  x.globalAlpha = 0.5;
  x.drawImage(glow, X - 3, Y + 6, 10, 10);
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
  di(img, X, Y);
  // one glow in the middle of each of the three cars (44 apart), none beyond the train
  for (let i = 0; i < 3; i++) xl(X + 24 + i * 44, Y + 9, 28, 1.6, 'win');
  const f = (t * 16) | 0,
    h = hsh(f) % 48;
  if (h < 6 && !calm) {
    const sx = X + 2 + (h >> 1) * 44 + (h & 1 ? 35 : 9),
      sy = Y + 16;
    xl(sx, sy, 20, 2.5, 'spark');
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = 0.7;
    x.drawImage(glow, sx - 5, sy - 5, 10, 10);
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 4; i++)
      rect(
        sx + ((hsh(f + i * 3) % 7) - 3) * 0.5,
        sy - 1 + (hsh(f + i * 5) % 4) * 0.5,
        0.5,
        0.5,
        '#cfe8ff',
      );
  }
}
let tram = { x: 500 },
  spark = null;
function drawTram() {
  if (tram.x > W || tram.x < -120) return;
  const ty = G - 24,
    X = tram.x | 0;
  for (let c = 0; c < 3; c++) xl(X + 17 + c * 36, ty + 6, 22, 0.8, 'win');
  for (let c = 0; c < 3; c++) {
    const cx = X + c * 36;
    rect(cx - 0.5, ty - 0.5, 35, 17, '#1a1206');
    rect(cx, ty, 34, 16, '#f5c400');
    rect(cx, ty, 34, 1, '#ffe066');
    rect(cx, ty + 12, 34, 4, '#d8a800');
    rect(cx, ty - 1, 34, 0.5, SN);
    for (let i = 0; i < 5; i++) {
      const wx = cx + 2 + i * 6.4,
        k = (c * 5 + i * 3) % 5;
      rect(wx, ty + 3, 5, 5, '#fff3c4');
      rect(wx, ty + 3, 5, 0.5, '#e8c070');
      // a passenger now and then: head and shoulders against the light
      if (k < 3 && i !== 2) {
        rect(wx + 1 + k * 0.5, ty + 5.5, 2.5, 2.5, ['#3a3a60', '#5a2a3a', '#2a4a5a'][k]);
        rect(wx + 1.5 + k * 0.5, ty + 4.2, 1.5, 1.5, '#c89a7a');
      }
    }
    rect(cx + 14, ty + 3, 4, 9, '#c8a000');
    rect(cx + 15.75, ty + 3, 0.5, 9, '#8a7000');
    rect(cx + 14.5, ty + 4, 1, 4, '#fff3c4');
    rect(cx + 16.5, ty + 4, 1, 4, '#fff3c4');
    if (c < 2) rect(cx + 34, ty + 2, 2, 12, '#3a3020');
  }
  rect(X, ty + 3, 2, 6, '#9ad0ff');
  rect(X, ty + 10, 1, 1, '#fff');
  rect(X + 2.5, ty + 0.5, 9, 2, '#1a1206');
  pxText(x, 'M4', X + 3, ty + 0.6, '#ff9a2e', 0.5);
  x.strokeStyle = '#3a3d4e';
  x.lineWidth = 0.5;
  x.beginPath();
  x.moveTo(X + 50, ty - 1);
  x.lineTo(X + 56, ty - 6);
  x.lineTo(X + 62, ty - 1);
  x.stroke();
  if (spark && spark.i > 0) {
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = Math.min(1, spark.i * 1.6);
    x.drawImage(glow, X + 46, ty - 16, 20, 20);
    for (let i = 0; i < 5; i++)
      rect(X + 56 + (rnd() - 0.5) * 8, ty - 6 + (rnd() - 0.2) * 6, 0.5, 0.5, '#cfe8ff');
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  }
}
// the Spree's far water: glints drifting, the excursion boat (its picture made with the zone)
// rocking on its way with smoke from the wheelhouse stove, its mirror image and the bow wave
function drawSpree(off, img, B = G - 34) {
  for (let i = 0; i < 16; i++) {
    const yy = B + 3 + ((i * 7) % (G - B - 6)),
      xx = (((i * 53 + t * 18 - off * 0.12) % W) + W) % W;
    x.globalAlpha = 0.25 + 0.25 * Math.sin(t * 3 + i);
    rect(xx | 0, yy, 4 + (i % 3) * 2, 1, i % 2 ? '#ffd27a' : '#9ad0ff');
  }
  x.globalAlpha = 1;
  const X = boat.x | 0,
    Y = B + 6 + Math.round(Math.sin(t * 1.6));
  if (X < W && X > -70) {
    for (let i = 0; i < 4; i++) {
      const a = (t * 0.5 + i / 4) % 1;
      x.globalAlpha = 0.45 * (1 - a);
      rect(
        (X + 46 + a * 10) | 0,
        (Y - 16 - a * 14) | 0,
        2 + ((a * 3) | 0),
        2 + ((a * 2) | 0),
        '#c9ccd6',
      );
    }
    x.globalAlpha = 0.25;
    rect(X + 2, Y + 1, 56, 1, '#e9e3d3');
    rect(X + 6, Y + 2.5, 40, 1, '#ffd27a');
    x.globalAlpha = 1;
    di(img, X, Y - 14);
    x.globalAlpha = 0.5;
    rect(X + 60, Y - 1, 6, 1, SN);
    rect(X + 63, Y, 5, 1, SN);
    x.globalAlpha = 1;
  }
}
// three kites over the field on long lines: a diamond with its spars and a tail of bows, a delta
// with two ribbons, another diamond; they bob in the wind and drift with the view
function drawKites(off) {
  for (let i = 0; i < 3; i++) {
    const span = W + 80,
      kx = ((((90 + i * 130 - off * 0.2 - t * 4) % span) + span) % span) - 40,
      ky = G * 0.16 + i * G * 0.08 + Math.sin(t * 1.3 + i) * 5;
    x.strokeStyle = 'rgba(232,236,255,.3)';
    x.lineWidth = 0.5;
    x.beginPath();
    x.moveTo(kx + 3, ky + 7);
    x.lineTo(kx + 30 + i * 10, G - 26);
    x.stroke();
    const cs = [
      ['#ff5f5f', '#ffd25f'],
      ['#5fd3ff', '#ff5fa2'],
      ['#b6ff5f', '#a07fc0'],
    ][i];
    if (i === 1) {
      for (let r = 0; r < 5; r++)
        rect((kx + 3 - r * 1.5) | 0, (ky + 1 + r) | 0, r * 3 + 1, 1, r < 3 ? cs[0] : cs[1]);
      rect((kx + 3) | 0, (ky + 1) | 0, 1, 5, '#2a2a4a');
      for (let k = 0; k < 9; k++) {
        const sw = Math.sin(t * 6 + k * 0.7) * 1.2;
        rect((kx - 3 + sw) | 0, (ky + 6 + k) | 0, 1, 1, cs[1]);
        rect((kx + 9 + sw) | 0, (ky + 6 + k) | 0, 1, 1, cs[0]);
      }
      continue;
    }
    for (let r = 0; r < 7; r++) {
      const w = r < 4 ? r * 2 + 1 : (6 - r) * 2 + 1;
      rect((kx + 3 - (w >> 1)) | 0, (ky + r) | 0, w, 1, r < 4 ? cs[0] : cs[1]);
    }
    x.globalAlpha = 0.6;
    rect((kx + 3) | 0, ky | 0, 1, 7, '#2a2a4a');
    rect(kx | 0, (ky + 3) | 0, 7, 1, '#2a2a4a');
    x.globalAlpha = 1;
    for (let k = 0; k < 8; k++) {
      const tx = (kx + 3 + k * 1.5) | 0,
        ty = (ky + 8 + k * 2 + Math.sin(t * 6 + k) * 1.5) | 0;
      rect(tx, ty, 1, 1, '#e8ecff');
      if (k % 2) rect(tx - 1, ty, 3, 1, cs[(k >> 1) % 2]);
    }
  }
}
// the big wheel at the Christmas market (js/zones/alexanderplatz.js), behind the huts at mid
// parallax: its legs braced as an A-frame, a double rim trussed to the spokes, twelve gondolas
// hanging level and swaying a little as it turns, lights chasing round the rim, the lit hub
function drawWheel(off) {
  const o = -((off * 0.35) % 480),
    r = Math.min(40, G * 0.2) | 0,
    a0 = t * 0.25,
    lc = ['#ff5f5f', '#ffd25f', '#5fd3ff', '#b6ff5f'],
    ch = (t * 8) | 0;
  for (let c = o; c <= o + 480; c += 480) {
    const cx = c + 250,
      cy = G - r - 14;
    if (cx < -r - 10 || cx > W + r + 10) continue;
    x.strokeStyle = '#26244e';
    x.lineWidth = 1.5;
    x.beginPath();
    x.moveTo(cx - r * 0.62, G);
    x.lineTo(cx, cy);
    x.lineTo(cx + r * 0.62, G);
    x.stroke();
    x.lineWidth = 0.5;
    x.beginPath();
    for (let k = 1; k <= 3; k++) {
      const f = k / 4,
        yy = cy + (G - cy) * f,
        hw = r * 0.62 * f;
      x.moveTo(cx - hw, yy);
      x.lineTo(cx + hw, yy);
      x.moveTo(cx - hw, yy);
      x.lineTo(cx + r * 0.62 * (f + 0.25), yy + (G - cy) * 0.25);
    }
    x.stroke();
    x.strokeStyle = '#4b4880';
    x.lineWidth = 1;
    x.beginPath();
    x.arc(cx, cy, r, 0, 7);
    x.stroke();
    x.lineWidth = 0.5;
    x.beginPath();
    x.arc(cx, cy, r - 3.5, 0, 7);
    for (let i = 0; i < 12; i++) {
      const a = a0 + (i * Math.PI) / 6;
      x.moveTo(cx, cy);
      x.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    for (let i = 0; i <= 24; i++) {
      const a = a0 + (i * Math.PI) / 12,
        rr = i % 2 ? r - 3.5 : r;
      if (i) x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
      else x.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
    }
    x.stroke();
    for (let i = 0; i < 24; i++) {
      const a = a0 + (i * Math.PI) / 12 + Math.PI / 24;
      rect(
        cx + Math.cos(a) * r - 0.5,
        cy + Math.sin(a) * r - 0.5,
        1,
        1,
        (ch + i) % 4 ? '#ffe2a0' : '#ff8a5a',
      );
    }
    x.strokeStyle = '#8a8cab';
    x.beginPath();
    for (let i = 0; i < 12; i++) {
      const a = a0 + (i * Math.PI) / 6,
        ex = cx + Math.cos(a) * r,
        ey = cy + Math.sin(a) * r;
      x.moveTo(ex, ey);
      x.lineTo(ex + Math.sin(t * 1.4 + i) * 0.6, ey + 2);
    }
    x.stroke();
    for (let i = 0; i < 12; i++) {
      const a = a0 + (i * Math.PI) / 6,
        gx = cx + Math.cos(a) * r + Math.sin(t * 1.4 + i) * 0.6 - 2.5,
        gy = cy + Math.sin(a) * r + 2;
      rect(gx - 0.5, gy - 0.5, 6, 0.5, SN);
      rect(gx - 0.5, gy, 6, 1, lc[i % 4]);
      rect(gx, gy + 1, 5, 3.5, '#2a2850');
      rect(gx + 0.5, gy + 1.5, 4, 1.5, '#ffe2a0');
      rect(gx, gy + 4, 5, 0.5, lc[i % 4]);
    }
    rect((cx - 2.5) | 0, (cy - 2.5) | 0, 5, 5, '#2a2850');
    rect((cx - 1.5) | 0, (cy - 1.5) | 0, 3, 3, '#ffd27a');
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = 0.5;
    x.drawImage(glow, cx - 6, cy - 6, 12, 12);
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  }
}

const hsh = (n) => {
  n = n ^ 61 ^ (n >>> 16);
  n = n + (n << 3);
  n = n ^ (n >>> 4);
  n = Math.imul(n, 0x27d4eb2d);
  return (n ^ (n >>> 15)) >>> 0;
};
// someone in a lit window (sx, sy, ww × wh), seen against the light: walks in, stops a while,
// looks out and over the shoulder, walks on (dir -1: from the right); u = 0..1 one round
function winFig(sx, sy, ww, wh, u, dir) {
  if (u > 0.8) return;
  const mid = (ww - 3.5) / 2;
  let p = mid,
    walk = 1,
    face = dir;
  if (u < 0.2) p = -3.5 + (u / 0.2) * (mid + 3.5);
  else if (u > 0.55) p = mid + ((u - 0.55) / 0.25) * (ww - mid);
  else {
    walk = 0;
    face = u < 0.36 ? 0 : u < 0.46 ? -dir : dir;
  }
  if (dir < 0) p = ww - 3.5 - p;
  const fx = hp(sx + p),
    by = sy + wh + (walk && ((t * 5) | 0) % 2 ? 0.5 : 0),
    C = '#3a2420';
  x.save();
  x.beginPath();
  x.rect(sx, sy, ww, wh);
  x.clip();
  rect(fx, by - 2.5, 3.5, 2.5, C);
  rect(fx + 0.5, by - 3, 2.5, 0.5, C);
  rect(fx + 1.25, by - 3.5, 1, 0.5, C);
  rect(fx + 0.75, by - 6, 2, 2.5, C);
  rect(fx + 1, by - 6.5, 1.5, 0.5, C);
  if (face) rect(face > 0 ? fx + 2.75 : fx + 0.25, by - 4.5, 0.5, 0.5, C);
  x.restore();
}
// a cat on the sill: the tail swings; it looks along the street or turns its face to it, and
// blinks now and then
function winCat(sx, sy, tt) {
  const C = '#111118',
    E = '#ffe066',
    tl = Math.sin(tt * 2.2),
    eye = (tt * 0.3) % 1 > 0.05;
  rect(sx + 0.5, sy - 2.5, 2, 2.5, C);
  if ((tt * 0.11) % 1 < 0.3) {
    rect(sx - 0.25, sy - 3.5, 2, 1.5, C);
    rect(sx - 0.25, sy - 4, 0.5, 0.5, C);
    rect(sx + 1.25, sy - 4, 0.5, 0.5, C);
    if (eye) {
      rect(sx, sy - 3, 0.5, 0.5, E);
      rect(sx + 1, sy - 3, 0.5, 0.5, E);
    }
  } else {
    rect(sx, sy - 3.5, 1.5, 1.5, C);
    rect(sx, sy - 4, 0.5, 0.5, C);
    rect(sx + 1, sy - 4, 0.5, 0.5, C);
    if (eye) rect(sx + 0.25, sy - 3, 0.5, 0.5, E);
  }
  rect(sx + 2.5, sy - 1 + tl * 0.5, 0.5, 1.5, C);
  rect(sx + 2.5 + (tl > 0 ? 0.5 : 0), sy - 1.5 + tl * 0.5, 0.5, 0.5, C);
}
// A fixed origin attaches the effects to a single non-repeating picture.
function drawLife(Z, off, origin) {
  const o = origin ?? hp(-((off * 0.35) % 480)),
    lastCopy = origin ?? o + 480;
  if (Z.dyn)
    for (let c = o; c <= lastCopy; c += 480)
      for (let j = 0; j < Z.dyn.length; j++) {
        const d = Z.dyn[j],
          k = d[0],
          dx = d[1],
          dy = d[2],
          sx = c + dx;
        if (sx < -10 - (d[3] || 0) || sx > W + 4) continue;
        if (DYN[k]) DYN[k](sx, dy, d);
        else if (k === 'spit') {
          x.fillStyle = 'rgba(255,120,40,.35)';
          x.fillRect(sx - 1.5, dy, 1, 7);
          for (let i = 0; i < 7; i++) {
            const w = 3 - i * 0.25;
            x.fillStyle = (i + ((t * 6) | 0)) % 2 ? '#a85a2a' : '#7a3a1a';
            x.fillRect(sx + 1.5 - w / 2, dy + i, w, 1);
          }
          x.fillStyle = '#c9ccd6';
          x.fillRect(sx + 1.25, dy - 1, 0.5, 9);
        } else {
          for (let i = 0; i < 12; i++) {
            const yy = dy + i * 0.5,
              ph = (i * 0.5 + t * 4) % 3;
            x.fillStyle = ph < 1 ? '#d8343a' : ph < 2 ? '#ffffff' : '#2a5ab8';
            x.fillRect(sx, yy, 2, 0.5);
          }
          x.fillStyle = '#c9ccd6';
          x.fillRect(sx - 0.25, dy - 0.5, 2.5, 0.5);
          x.fillRect(sx - 0.25, dy + 6, 2.5, 0.5);
        }
      }
  // people only in lit windows: five per tile
  const lw = Z.wins && (Z.litW || (Z.litW = Z.wins.filter((w) => w[2])));
  if (lw && lw.length)
    for (let c = o; c <= lastCopy; c += 480)
      for (let k = 0; k < 5; k++) {
        const w = lw[hsh(500 + k * 7) % lw.length],
          sx = c + w[0];
        if (sx < -6 || sx > W) continue;
        // window size: 4×7 unless the zone gives one (w[3], w[4])
        winFig(sx, w[1], w[3] || 4, w[4] || 7, (t * 0.1 + k * 0.37) % 1, k & 1 ? -1 : 1);
      }
  if (Z.wins && Z.wins.length)
    for (let c = o; c <= lastCopy; c += 480)
      for (let k = 0; k < 2; k++) {
        const w = Z.wins[hsh(900 + k * 5) % Z.wins.length],
          sx = c + w[0];
        if (sx < -6 || sx > W) continue;
        winCat(sx, w[1] + (w[4] || 7), t + k * 3.7);
      }
  if (Z.chim)
    for (let c = o; c <= lastCopy; c += 480)
      for (let j = 0; j < Z.chim.length; j++) {
        const q = Z.chim[j],
          cx_ = q[0],
          cy_ = q[1];
        const sx = c + cx_;
        if (sx < -20 || sx > W + 10) continue;
        for (let i = 0; i < 4; i++) {
          const a = (t * 0.35 + i / 4 + cx_ * 0.013) % 1;
          x.globalAlpha = 0.32 * (1 - a);
          x.fillStyle = '#c9ccd6';
          x.beginPath();
          x.ellipse(sx + a * (5 + wind * 0.08), cy_ - a * 14, 1 + a * 3, 1 + a * 2.4, 0, 0, 7);
          x.fill();
        }
        x.globalAlpha = 1;
      }
  if (Z.runway)
    for (let c = o; c <= lastCopy; c += 480)
      for (let i = 0; i < 15; i++) {
        const sx = c + i * 32 + 6;
        if (sx < -4 || sx > W + 4) continue;
        const on = ((t * 6) | 0) % 15 === i;
        x.globalAlpha = on ? 1 : 0.45;
        x.fillStyle = on ? '#ffffff' : '#7ab8ff';
        x.fillRect(sx, G - 13.5, 1, 0.5);
        if (on) {
          x.globalCompositeOperation = 'lighter';
          x.globalAlpha = 0.6;
          x.drawImage(glow, sx - 6, G - 19, 12, 12);
          x.globalCompositeOperation = 'source-over';
        }
        x.globalAlpha = 1;
      }
  if (Z.wins && Z.wins.length) {
    const n = Z.wins.length,
      ep = (t * 0.5) | 0;
    for (let c = o; c <= lastCopy; c += 480) {
      x.globalAlpha = Z.windowAlpha ?? 1;
      for (let k = 0; k < 6; k++) {
        const w = Z.wins[hsh(ep * 7 + k) % n],
          sx = c + w[0];
        if (sx < -6 || sx > W) continue;
        rect(sx, w[1], w[3] || 4, w[4] || 7, w[2] ? '#3b3b78' : '#ffd27a');
        if (!w[2]) rect(sx, w[1], w[3] || 4, 1, '#f0a84a');
      }
      x.globalAlpha = 1;
      for (let k = 0; k < 3; k++) {
        const w = Z.wins[hsh(1000 + k) % n],
          sx = c + w[0];
        if (sx < -6 || sx > W) continue;
        x.globalAlpha = 0.85 * (Z.windowAlpha ?? 1);
        rect(
          sx,
          w[1],
          w[3] || 4,
          w[4] || 7,
          ['#7a9aff', '#5a7adf', '#9ab8ff', '#4a6acf'][hsh(((t * 7) | 0) + k * 13) % 4],
        );
        x.globalAlpha = 1;
      }
    }
  }
  // the neon signs flicker off now and then
  if (Z.neon)
    for (let c = o; c <= lastCopy; c += 480)
      for (let i = 0; i < Z.neon.length; i++) {
        const nn = Z.neon[i],
          sx = c + nn[0];
        if (sx < -30 || sx > W) continue;
        if (hsh(((t * 9) | 0) + i * 131) % 60 < 2) rect(sx, nn[1], nn[2], nn[3], '#2a1030');
        else xl(sx + nn[2] / 2, nn[1] + nn[3] / 2, 14 + nn[2] * 0.5, 1.1, 'neon');
      }
}

/* ---------- shared sky & effects ---------- */
// per-zone night skies; Kreuzberg (null) keeps the default dusk sky
const SKYP = [
  null,
  { c: ['#161a35', '#393655', '#935f72', '#c58a86'], m: 'moon', st: 1.4, fine: true },
  { c: ['#02040f', '#0a1430', '#24405e', '#7aa098'], m: 'moon', st: 2.4 },
  { c: ['#1c0e26', '#4a2840', '#b0603e', '#ffcc70'], m: 'big', st: 0.6 },
  { c: ['#05082a', '#121e5e', '#2e4a98', '#8ab4ec'], m: 'big', st: 1.6 },
  { c: ['#04121e', '#0e3040', '#2a6470', '#8ac8b4'], m: 'moon', st: 1, band: '150,230,200' },
  { c: ['#14061e', '#3e0e50', '#9a2470', '#ff7a6a'], m: 'crescent', st: 0.5 },
  { c: ['#0e1438', '#3a3478', '#d0705a', '#ffc070'], m: 'sun', st: 0.5 },
  { c: ['#010814', '#06223e', '#105a78', '#40d0d0'], m: 'crescent', st: 0.8, band: '80,220,255' },
  { c: ['#16061a', '#40122e', '#982e52', '#ffa06a'], m: 'moon', st: 0.8 },
  { c: ['#120a24', '#3a1e48', '#a8506a', '#ffb070'], m: 'moon', st: 0.9 },
  { c: ['#030a24', '#0e2258', '#2a5aa0', '#90b8f0'], m: 'crescent', st: 1.4, band: '140,180,255' },
  { c: ['#06101e', '#16304a', '#4a7a8a', '#d8f0d0'], m: 'big', st: 0.4, band: '220,255,220' },
  { c: ['#02060e', '#081a24', '#1e3e48', '#6a9a90'], m: 'moon', st: 2.2 },
];
let SKYC = [];
function skyOf(z) {
  if (!SKYP[z]) return sky;
  if (!SKYC[z]) {
    const s0 = seed;
    seed = 31 + z * 131;
    SKYC[z] = mkSky(SKYP[z]);
    seed = s0;
    for (let k = 0; k < NZ; k++)
      if (SKYC[k] && k !== z && k !== zIdx % NZ && k !== prevZ) SKYC[k] = null;
  }
  return SKYC[z];
}
// a '#rrggbb' colour mixed towards b by k (0…1), as [r, g, b]
function mixRGB(a, b, k) {
  const p = rgbOf(a),
    q = rgbOf(b);
  return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k];
}
// where the moon stands on the screen (the sky, its light shafts and the clouds' silver lining)
// Keep the disc clear of the Home button in portrait, including through a sky cross-fade.
const moonX = () => W - (W < 220 ? 67 : 52);
const moonXY = () => [moonX(), Math.max(30, G * 0.18) | 0];
// the moon's seas (centre and radii in units of the radius) and its five tones, light to dark
const MARE = [
  [-0.35, -0.38, 0.3, 0.26],
  [0.2, -0.4, 0.19, 0.17],
  [0.32, -0.04, 0.22, 0.2],
  [-0.58, 0.08, 0.24, 0.42],
  [-0.15, 0.36, 0.2, 0.15],
  [0.64, -0.24, 0.1, 0.09],
  [0.52, 0.26, 0.12, 0.14],
];
const MTONE = ['#fff6e0', '#ffe9c4', '#f2dbb0', '#e2c794', '#cdb07e'];
// the moon of radius r at (mx, my), cell by cell on the half-pixel grid: the seas, Tycho with
// its rays and Copernicus as bright spots, darker towards the rim and on the right. A crescent
// (cr) shows the rest of its disc only faintly, in the earth's light
function drawMoon(g, mx, my, r, cr, fine = false) {
  const ox = 4 / r,
    oy = -2 / r,
    orr = ((r - 1) / r) ** 2;
  for (let j = -r; j < r; j += 0.5) {
    let run = 0,
      rc = null,
      rx = 0;
    for (let i = -r; i <= r + 0.5; i += 0.5) {
      const u = (i + 0.25) / r,
        v = (j + 0.25) / r,
        d2 = u * u + v * v;
      let c = null;
      if (d2 <= 1 && i < r) {
        const dc = cr ? (u - ox) ** 2 + (v - oy) ** 2 - orr : 1;
        if (dc < 0) c = 'rgba(190,196,236,.08)';
        else {
          let b = 0.97 - 0.3 * (1 - Math.sqrt(1 - d2)) - (u > 0.8 ? 0.12 : 0);
          if (cr && dc < 0.12) b -= 0.18;
          // Break up the smooth ellipses with fixed grain and uneven coastlines.
          if (fine) b -= (hsh((i + r) * 2 + (j + r) * 512) & 31) / 400;
          const fu = fine ? u + 0.04 * Math.sin(v * 29 + u * 11) : u,
            fv = fine ? v + 0.04 * Math.sin(u * 21 - v * 13) : v;
          for (const [a, e, ra, rb] of MARE) {
            const q = ((fu - a) / ra) ** 2 + ((fv - e) / rb) ** 2;
            if (q < 1) b -= q < 0.6 ? 0.22 : 0.12;
          }
          const tu = u + 0.12,
            tv = v - 0.7,
            td = tu * tu + tv * tv;
          if (td < 0.006) b += 0.35;
          else if (td < 0.5) {
            const an = Math.atan2(tv, tu),
              ray = Math.abs(Math.sin(an * 3.5));
            if (ray < 0.12) b += 0.1;
          }
          if ((u + 0.3) ** 2 + (v + 0.05) ** 2 < 0.004) b += 0.25;
          c = MTONE[b > 0.9 ? 0 : b > 0.78 ? 1 : b > 0.66 ? 2 : b > 0.54 ? 3 : 4];
        }
      }
      if (c !== rc) {
        if (rc && run) {
          g.fillStyle = rc;
          g.fillRect(mx + rx, my + j, run, 0.5);
        }
        rc = c;
        rx = i;
        run = 0;
      }
      run += 0.5;
    }
  }
}
// a cloud of index i (bigger with i) in the colours of a sky: puffs on a flat base, lit by the
// moon from above (rim), warm from the city below, darker in the core; with a second sprite that
// holds only its brightened edge, shown as it passes the moon (the silver lining). In logical
// px; the pixels are set directly, one device pixel at a time
function cloudSprite(i, P) {
  const w = (30 + i * 13 + rnd() * 8) | 0,
    h = Math.max(9, (w * 0.4) | 0),
    yb = h - 1.5,
    rmax = (yb - 0.5) / 1.6,
    n = 3 + ((w / 12) | 0),
    pf = [];
  // a row of domes, the biggest in the middle, each kept inside the sprite; small lumps on top
  for (let k = 0; k < n; k++) {
    const f = k / (n - 1),
      pr = Math.min(rmax, h * 0.42 * (0.5 + 0.5 * Math.sin(Math.PI * f)) + rnd() * 1.2),
      a = Math.min(w - pr - 0.5, Math.max(pr + 0.5, 2 + f * (w - 4) + (rnd() - 0.5) * 3));
    pf.push([a, yb - pr * 0.6, pr]);
    if (f > 0.2 && f < 0.8 && rnd() < 0.7) {
      const q = pr * (0.35 + rnd() * 0.15);
      pf.push([a + (rnd() - 0.5) * pr, Math.max(q + 0.5, yb - pr * 1.25), q]);
    }
  }
  const W2 = w * S,
    H2 = h * S,
    cv = [document.createElement('canvas'), document.createElement('canvas')],
    id = cv.map(() => new ImageData(W2, H2)),
    inC = (u, v) => {
      if (v > yb || v < 0) return false;
      for (const [a, b, r] of pf) if ((u - a) ** 2 + (v - b) ** 2 <= r * r) return true;
      return false;
    },
    put = (d, o, c, al) => {
      d[o] = c[0];
      d[o + 1] = c[1];
      d[o + 2] = c[2];
      d[o + 3] = al;
    };
  for (let Y = 0; Y < H2; Y++)
    for (let X = 0; X < W2; X++) {
      const u = (X + 0.5) / S,
        v = (Y + 0.5) / S;
      if (!inC(u, v)) continue;
      const o = (Y * W2 + X) * 4,
        up1 = !inC(u, v - 0.5),
        up2 = up1 || !inC(u, v - 1),
        up4 = up2 || !inC(u - 0.5, v - 1.5) || !inC(u, v - 2),
        dith = (X + Y) & 1;
      let c = P.body;
      if (up1 || (up2 && dith)) c = P.rim;
      else if (v > yb - 1) c = P.under;
      else if (v > h * 0.58 + (dith ? 0.5 : 0)) c = P.core;
      put(id[0].data, o, c, 228);
      if (up4) put(id[1].data, o, P.lit, up2 ? 235 : 120);
    }
  cv.forEach((c, k) => {
    c.width = W2;
    c.height = H2;
    c.getContext('2d').putImageData(id[k], 0, 0);
    c.lw = w;
    c.lh = h;
  });
  if (!P.sun) cv[0].rim = cv[1];
  return cv[0];
}
// the sky of a zone (p: SKYP entry; null for Kreuzberg's dusk): its gradient, the stars in three
// shades with a sparkle on the brightest, the moon with its glow and a faint ring, or the sun;
// its four clouds go with it (sky.cl), and so do its stars for the twinkle (sky.st)
function mkSky(p) {
  const c = p ? p.c : ['#1b1e3d', '#37315b', '#a35f72', '#dc896e'],
    m = p ? p.m : 'moon',
    fine = !p || p.fine,
    st = [];
  function paintSky(g) {
    const gr = g.createLinearGradient(0, 0, 0, G);
    gr.addColorStop(0, c[0]);
    gr.addColorStop(fine ? 0.31 : 0.5, c[1]);
    gr.addColorStop(fine ? 0.63 : 0.82, c[2]);
    gr.addColorStop(1, c[3]);
    g.fillStyle = gr;
    g.fillRect(0, 0, W, H);
    if (p && p.band) {
      // soft glowing bands: river mist or city glow
      for (let i = 0; i < 3; i++) {
        const by = G * (0.25 + i * 0.12),
          bg = g.createLinearGradient(0, by - 10, 0, by + 10);
        bg.addColorStop(0, 'rgba(' + p.band + ',0)');
        bg.addColorStop(0.5, 'rgba(' + p.band + ',' + (0.07 - i * 0.015) + ')');
        bg.addColorStop(1, 'rgba(' + p.band + ',0)');
        g.fillStyle = bg;
        for (let xx = 0; xx < W; xx += 4)
          g.fillRect(xx, by - 10 + Math.sin(xx * 0.03 + i * 2) * 6, 4, 20);
      }
    }
    const [mx, my] = moonXY(),
      r = m === 'big' ? 13 : fine ? 11 : 9;
    for (let i = 0; i < ((W * G) / 500) * (p ? p.st : 1); i++) {
      const sx = ((rnd() * W * 2) | 0) / 2,
        sy = ((rnd() * G * (m === 'sun' ? 0.6 : 1)) | 0) / 2,
        a = 0.25 + rnd() * 0.7,
        k = rnd();
      if (m !== 'sun' && (sx - mx) ** 2 + (sy - my) ** 2 < r * r * 5) continue;
      // Still pinpoints fade into the city glow. Leave them out of the twinkle list.
      if (fine) {
        const size = a > 0.78 ? 2 : 1;
        g.fillStyle = k < 0.25 ? '#ffebd4' : '#dae3ff';
        g.globalAlpha = a * 0.76 * (1 - sy / G);
        g.fillRect(
          Math.round(sx * artScale) / artScale,
          Math.round(sy * artScale) / artScale,
          size / artScale,
          size / artScale,
        );
        continue;
      }
      st.push([sx | 0, sy | 0]);
      g.globalAlpha = a;
      g.fillStyle = k < 0.15 ? '#cfe0ff' : k < 0.28 ? '#ffe6c0' : '#fff';
      const big = a > 0.6;
      g.fillRect(sx, sy, big ? 1 : 0.5, big ? 1 : 0.5);
      if (a > 0.88 && k > 0.6) {
        g.globalAlpha = a * 0.35;
        g.fillRect(sx - 1, sy + 0.25, 3, 0.5);
        g.fillRect(sx + 0.25, sy - 1, 0.5, 3);
      }
    }
    g.globalAlpha = 1;
    if (m === 'sun') {
      const sy = (G * 0.55) | 0,
        rg = g.createRadialGradient(mx, sy, 6, mx, sy, 60);
      rg.addColorStop(0, 'rgba(255,190,110,.55)');
      rg.addColorStop(1, 'rgba(255,190,110,0)');
      g.fillStyle = rg;
      g.fillRect(mx - 60, sy - 60, 120, 120);
      g.fillStyle = '#ffd08a';
      g.beginPath();
      g.arc(mx, sy, 14, 0, 7);
      g.fill();
      g.fillStyle = '#ffb060';
      for (let k = 0; k < 4; k++) g.fillRect(mx - 14, sy + 3 + k * 3, 28, 1);
      return;
    }
    // the glow: a wide soft one and a brighter core, then a faint ring in the frosty air
    const R = r * 3.4,
      rg = g.createRadialGradient(mx, my, r * 0.8, mx, my, R);
    rg.addColorStop(0, 'rgba(255,233,196,' + (m === 'big' ? 0.42 : 0.32) + ')');
    rg.addColorStop(0.35, 'rgba(255,233,196,' + (m === 'big' ? 0.14 : 0.1) + ')');
    rg.addColorStop(1, 'rgba(255,233,196,0)');
    g.fillStyle = rg;
    g.fillRect(mx - R, my - R, R * 2, R * 2);
    g.lineWidth = 1.5;
    g.strokeStyle = fine ? 'transparent' : 'rgba(255,233,196,.05)';
    g.beginPath();
    g.arc(mx, my, r * 3.6, 0, 7);
    g.stroke();
    g.strokeStyle = fine ? 'transparent' : 'rgba(255,170,150,.035)';
    g.beginPath();
    g.arc(mx, my, r * 3.6 - 1.5, 0, 7);
    g.stroke();
    if (!fine) drawMoon(g, mx, my, r, m === 'crescent');
    else {
      // Average four samples per output pixel once, when the sky is built.
      const radius = r * artScale;
      const disc = layer(2 * radius, 2 * radius, (ctx) =>
        drawMoon(ctx, radius, radius, radius, false, true),
      );
      g.drawImage(disc, mx - r, my - r, r * 2, r * 2);
    }
  }
  const sk = layer(W, H, paintSky, fine ? artScale : S);
  sk.st = st;
  // the clouds take the sky's colours: the body between its upper and lower tone, moonlight on
  // top, the warm glow of the horizon (the city) below
  const body = mixRGB(c[1], c[2], p ? 0.28 : 0.13),
    bh = '#' + body.map((v) => (v | 0).toString(16).padStart(2, '0')).join(''),
    P = {
      body,
      rim: mixRGB(bh, m === 'sun' ? '#ffd08a' : '#ffe9c4', 0.42),
      under: mixRGB(bh, c[3], 0.4),
      core: mixRGB(bh, c[0], 0.3),
      lit: m === 'sun' ? [255, 208, 138] : [255, 242, 214],
      sun: m === 'sun',
    };
  sk.cl = [0, 1, 2, 3].map((i) => cloudSprite(i, P));
  return sk;
}
// a cloud sprite at (X, Y) with alpha a; passing the moon, its edge lights up
function cloudAt(sp, X, Y, a) {
  if (a <= 0) return;
  x.globalAlpha = a;
  di(sp, X, Y);
  if (sp.rim) {
    const [mx, my] = moonXY(),
      k = 1 - Math.hypot(X + sp.lw / 2 - mx, Y + sp.lh / 2 - my) / (sp.lw * 0.5 + 30);
    if (k > 0) {
      x.globalAlpha = a * Math.min(1, k * 1.6);
      di(sp.rim, X, Y);
    }
  }
  x.globalAlpha = 1;
}
function build() {
  seed = 7;
  ZC = [];
  zPre = null;
  bufC.width = W * S;
  bufC.height = H * S;
  bx.setTransform(S, 0, 0, S, 0, 0);
  bx.imageSmoothingEnabled = false;
  SKYC = [];
  sky = mkSky(null);
  // the clouds: three far ones, small, slow and faint, high up; three near ones lower down
  clouds = [0, 1, 2, 3, 4, 5].map((i) => {
    const far = i < 3;
    return {
      k: far ? i % 2 : 2 + (i % 2),
      x: (i * (W + 100)) / 6 + rnd() * 40,
      y: far ? 4 + rnd() * G * 0.14 : G * 0.1 + rnd() * G * 0.2,
      p: far ? 0.03 : 0.06,
      v: far ? 1.5 : 3.2,
      a: far ? 0.6 : 0.9,
    };
  });
  glow = layer(64, 64, (g) => {
    const rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    rg.addColorStop(0, 'rgba(255,196,120,.6)');
    rg.addColorStop(1, 'rgba(255,196,120,0)');
    g.fillStyle = rg;
    g.fillRect(0, 0, 64, 64);
  });
  vig = layer(W, H, (g) => {
    const rg = g.createRadialGradient(
      W / 2,
      H * 0.55,
      H * 0.3,
      W / 2,
      H * 0.55,
      Math.max(W, H) * 0.75,
    );
    rg.addColorStop(0, 'rgba(6,6,24,0)');
    rg.addColorStop(1, 'rgba(6,6,24,.5)');
    g.fillStyle = rg;
    g.fillRect(0, 0, W, H);
  });
  ray = layer(40, 64, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 64);
    gr.addColorStop(0, 'rgba(255,214,150,.5)');
    gr.addColorStop(1, 'rgba(255,214,150,0)');
    g.fillStyle = gr;
    g.beginPath();
    g.moveTo(17, 0);
    g.lineTo(23, 0);
    g.lineTo(40, 64);
    g.lineTo(0, 64);
    g.closePath();
    g.fill();
  });
  mrays = layer(W, H, (g) => {
    const [mx, my] = moonXY();
    g.translate(mx, my);
    for (let i = 0; i < 5; i++) {
      g.save();
      g.rotate(1.9 + i * 0.22);
      const gr = g.createLinearGradient(0, 0, G, 0);
      gr.addColorStop(0, 'rgba(255,236,200,.09)');
      gr.addColorStop(1, 'rgba(255,236,200,0)');
      g.fillStyle = gr;
      g.beginPath();
      g.moveTo(0, -2);
      g.lineTo(G * 1.2, -14 - i * 3);
      g.lineTo(G * 1.2, 14 + i * 3);
      g.lineTo(0, 2);
      g.fill();
      g.restore();
    }
  });
  refC.width = W * S;
  refC.height = Math.max(2, RFH * S);
  lane = layer(W, H, (g) => {
    const lg = g.createLinearGradient(0, G - 52, 0, G);
    lg.addColorStop(0, 'rgba(10,10,32,0)');
    lg.addColorStop(1, 'rgba(10,10,32,.42)');
    g.fillStyle = lg;
    g.fillRect(0, G - 52, W, 52);
  });
  // these three are transparent above their gradient and below the street: drawn as bands
  lane.y0 = Math.max(0, G - 52);
  lane.y1 = G;
  fogL = layer(W, H, (g) => {
    const fg = g.createLinearGradient(0, G - G * 0.5, 0, G);
    fg.addColorStop(0, 'rgba(150,90,150,0)');
    fg.addColorStop(1, 'rgba(170,100,150,.22)');
    g.fillStyle = fg;
    g.fillRect(0, 0, W, G);
  });
  fogL.y0 = G * 0.5;
  fogL.y1 = G;
  fog = layer(W, H, (g) => {
    const fg = g.createLinearGradient(0, G - G * 0.45, 0, G);
    fg.addColorStop(0, 'rgba(150,90,150,0)');
    fg.addColorStop(1, 'rgba(190,110,150,.32)');
    g.fillStyle = fg;
    g.fillRect(0, 0, W, G);
  });
  fog.y0 = G * 0.55;
  fog.y1 = G;
  shadow = layer(32, 8, (g) => {
    const rg = g.createRadialGradient(16, 4, 0, 16, 4, 16);
    rg.addColorStop(0, 'rgba(6,6,20,.55)');
    rg.addColorStop(1, 'rgba(6,6,20,0)');
    g.setTransform(1, 0, 0, 0.25, 0, 3);
    g.fillStyle = rg;
    g.fillRect(0, -16, 32, 32);
  });
  snow = [];
  for (let i = 0; i < (W * H) / 800; i++)
    snow.push({ x: rnd() * W, y: rnd() * H, s: 8 + rnd() * 18, z: rnd() < 0.25 });
}
