/*
 * Rudi Runs – obstacles: the things on the street as cached HD sprites (SPR), and every
 * obstacle type (OB) with its hitboxes, spawn and update logic. The animals and people among
 * them are drawn live in creatures.js.
 */
'use strict';
/* ---------- HD obstacles ---------- */
const SNW = '#e8ecff';
// suitcases at the trade fair: shell and its darker ribs
const KOF = [
  ['#2a6ab8', '#1c4a86'],
  ['#d8343a', '#9a1e26'],
  ['#2f8f7a', '#1e6252'],
  ['#e8c02c', '#a8861a'],
];
// two-bone leg: the knee between hip and foot (bone lengths a, b), bent forward or back
function ik(hx, hy, fx, fy, a, b, front) {
  const dx = fx - hx,
    dy = fy - hy;
  let d = Math.hypot(dx, dy);
  d = Math.min(d, a + b - 0.01);
  const ang = Math.atan2(dy, dx),
    al = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));
  const k1 = [hx + Math.cos(ang - al) * a, hy + Math.sin(ang - al) * a],
    k2 = [hx + Math.cos(ang + al) * a, hy + Math.sin(ang + al) * a];
  return front ? (k1[0] < k2[0] ? k1 : k2) : k1[0] > k2[0] ? k1 : k2;
}
// snow lying on a top edge from x0 to x1 (its upper side at y): a band with soft heaps
function snowOn(g, x0, x1, y, s) {
  V.rr(g, x0, y - 0.2, x1 - x0, 0.9, 0.45, SNW);
  const n = Math.max(1, Math.round((x1 - x0) / 3.5));
  for (let i = 0; i < n; i++)
    V.el(
      g,
      x0 + ((i + 0.5) * (x1 - x0)) / n + (h2(i, s) - 0.5),
      y + 0.1,
      0.9 + h2(s, i) * 0.8,
      0.4 + h2(i + 3, s) * 0.5,
      SNW,
    );
}
// a five-pointed star (outer radius r)
function star5(g, cx, cy, r, c) {
  const p = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5,
      q = i % 2 ? r * 0.45 : r;
    p.push(cx + Math.cos(a) * q, cy + Math.sin(a) * q);
  }
  V.po(g, p, c);
}
// warm light added on top (warning lights, embers, fairy lights): the glow sprite, s wide
function glowAt(cx, cy, s, a) {
  x.globalCompositeOperation = 'lighter';
  x.globalAlpha = a;
  x.drawImage(glow, cx - s / 2, cy - s / 2, s, s);
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
}
// the sprites take their palette from their own drawing (hd without a palette)
const SPR = {
  // a 240-litre wheelie bin: lid with snow, a label, the lifting comb, ribs and wheels
  tonne: () =>
    hd(
      'tonne',
      17,
      22,
      3,
      19,
      null,
      (g) => {
        for (const w of [1.6, 9.4]) {
          V.el(g, w, -1, 1.5, 1.5, '#111111');
          V.el(g, w, -1, 0.6, 0.6, '#8a8cab');
        }
        V.po(g, [0.2, -13, 10.8, -13, 10.2, -1.6, 0.8, -1.6], '#f07f1d');
        V.po(g, [8.7, -13, 10.8, -13, 10.2, -1.6, 8.5, -1.6], '#c25e0c');
        V.po(g, [0.2, -13, 1.7, -13, 2, -1.6, 0.8, -1.6], '#ff9a3c');
        V.rr(g, 0.2, -13.2, 10.6, 1.4, 0.3, '#c25e0c');
        V.rr(g, 3.1, -11, 4.8, 2.6, 0.3, '#ffffff');
        V.ln(g, [3.9, -10.1, 7.1, -10.1], 0.5, '#8a8cab');
        V.ln(g, [3.9, -9.2, 6.1, -9.2], 0.5, '#8a8cab');
        V.rr(g, 0.8, -7.2, 9.4, 1.3, 0.3, '#33343f');
        for (const r of [2.6, 4.4, 6.2, 8]) V.ln(g, [r, -5.2, r, -2.6], 0.6, '#c25e0c');
        V.rr(g, -0.8, -16.2, 12.6, 3.2, 1, '#33343f');
        V.rr(g, -0.8, -13.9, 12.6, 0.9, 0.3, '#22232c');
        V.rr(g, 3.6, -17.1, 3.8, 1.3, 0.5, '#33343f');
        snowOn(g, -0.6, 3.6, -16.2, 1);
        snowOn(g, 7.4, 11.6, -16.2, 2);
        V.rr(g, 3.8, -17.6, 3.4, 0.7, 0.35, SNW);
        V.ln(g, [11.2, -15.6, 11.3, -14.4], 0.5, SNW);
      },
      { flat: [SNW] },
    ),
  // a Berlin bollard: cast iron in dark green, a white reflective band, snow on its cap
  poller: () =>
    hd(
      'poller',
      10,
      19,
      2.5,
      16.5,
      null,
      (g) => {
        V.rr(g, -0.6, -1.6, 6.2, 1.6, 0.4, '#1d3a2e');
        V.rr(g, 0, -11, 5, 9.6, 0.6, '#2f5a46');
        V.rr(g, 0.5, -10.6, 1, 9, 0.4, '#4a7a62');
        V.rr(g, 3.7, -10.6, 0.9, 9, 0.4, '#1d3a2e');
        V.rr(g, 0, -8.4, 5, 1.5, 0.2, '#e8ecf4');
        V.rr(g, 3.7, -8.4, 1.3, 1.5, 0.2, '#b8bccc');
        V.rr(g, -0.3, -11.8, 5.6, 1.2, 0.4, '#1d3a2e');
        V.el(g, 2.5, -12, 2.6, 1.4, '#2f5a46');
        V.el(g, 2.5, -13.3, 0.9, 0.8, '#2f5a46');
        V.el(g, 2.4, -12.8, 2.5, 0.8, SNW);
      },
      { flat: [SNW] },
    ),
  // a rental e-scooter on its stand: deck, stem with display and lamp, fender with tail light
  scooter: () =>
    hd(
      'scooter',
      24,
      25,
      3,
      22.5,
      null,
      (g) => {
        V.ln(g, [6.6, -3.8, 5.2, -0.3], 0.6, '#8a8cab');
        V.ln(g, [15.4, -2, 15.6, -5.6], 1, '#3a3d4e');
        V.ln(g, [15.6, -5.4, 14.8, -19], 1.6, '#3a3d4e');
        V.ln(g, [15.1, -6.2, 14.5, -18.4], 0.5, '#5a5d72');
        V.rr(g, 14, -13.4, 1.4, 1.8, 0.2, '#ffffff');
        V.rr(g, 14.4, -12.9, 0.6, 0.6, 0, '#20222e');
        V.ln(g, [11.6, -19.6, 18.4, -19.6], 1.2, '#20222e');
        V.ln(g, [11.6, -19.6, 12.6, -19.6], 1.3, '#3cc28a');
        V.ln(g, [17.4, -19.6, 18.4, -19.6], 1.3, '#3cc28a');
        V.ln(g, [17.2, -19, 18.2, -18.2], 0.5, '#8a8cab');
        V.rr(g, 13.6, -20.8, 2.6, 1.1, 0.4, '#20222e');
        V.rr(g, 14, -20.6, 1.8, 0.6, 0.2, '#1f6a4c');
        V.rr(g, 15.4, -17.6, 1.6, 1.2, 0.5, '#fff6c0');
        V.qc(g, -0.4, -2.4, -0.2, -4.4, 2.8, -4.4, 0.9, '#20222e');
        V.el(g, -0.4, -3, 0.5, 0.6, '#ff4a3a');
        V.rr(g, 0.6, -5.4, 14.4, 2.2, 0.8, '#20222e');
        V.rr(g, 1.4, -5.6, 12.8, 0.7, 0.3, '#3a3d4e');
        V.ln(g, [1.8, -4, 12.6, -4], 0.6, '#3cc28a');
        snowOn(g, 1.6, 13, -5.8, 3);
        for (const w of [1.8, 15.4]) {
          V.el(g, w, -1.9, 1.9, 1.9, '#111111');
          V.el(g, w, -1.9, 0.8, 0.8, '#8a8cab');
        }
      },
      { flat: [SNW] },
    ),
  // two crates of bottles, stacked: handle slots, ribs and grips, one bottle gone
  kiste: () =>
    hd(
      'kiste',
      16,
      22,
      2,
      20,
      null,
      (g) => {
        for (const [i, c] of [
          [0, '#5a3a1a'],
          [1, '#5a3a1a'],
          [3, '#2f6a3a'],
          [4, '#5a3a1a'],
        ]) {
          const bx = 0.9 + i * 2.2;
          V.rr(g, bx, -16, 1.8, 2.4, 0.7, c);
          V.rr(g, bx + 0.4, -17.4, 1, 1.8, 0.3, c);
          V.rr(g, bx + 0.3, -17.9, 1.2, 0.7, 0.3, '#d8d4c4');
        }
        for (const [y, c, d, l] of [
          [-14, '#2f8f4a', '#1a5a2c', '#4fb06a'],
          [-7, '#e8c02c', '#8a6d10', '#ffd84a'],
        ]) {
          V.rr(g, 0, y, 12, 7, 0.6, c);
          V.rr(g, 0, y, 1.2, 7, 0.4, d);
          V.rr(g, 10.8, y, 1.2, 7, 0.4, d);
          V.rr(g, 0, y, 12, 0.8, 0.3, l);
          V.rr(g, 3.4, y + 1.4, 5.2, 1.3, 0.6, d);
          V.ln(g, [1.6, y + 4, 10.4, y + 4], 0.5, d);
          for (let k = 0; k < 4; k++) V.rr(g, 1.8 + k * 2.3, y + 4.8, 1.2, 1.1, 0.2, d);
        }
        V.ln(g, [0.4, -7, 11.6, -7], 0.5, '#1a3d22');
        V.rr(g, 7.6, -14.6, 1.4, 0.7, 0.3, SNW);
        V.rr(g, 10.2, -14.6, 1.6, 0.7, 0.3, SNW);
      },
      { flat: [SNW] },
    ),
  // a warning beacon: red and white board on a rubber foot, the lamp on top (lit in OB.bake)
  bake: () =>
    hd(
      'bake',
      16,
      28,
      5,
      26,
      null,
      (g) => {
        V.po(g, [-2.4, 0, 8.4, 0, 7.2, -1.9, -1.2, -1.9], '#1a1a1a');
        V.ln(g, [-0.8, -1.8, 6.8, -1.8], 0.5, '#3a3a3a');
        V.rr(g, 2.2, -3.4, 1.6, 1.8, 0.2, '#3a3a3a');
        g.save();
        g.beginPath();
        g.rect(0, -19.4, 6, 16.4);
        g.clip();
        g.fillStyle = '#e9e3d3';
        g.fillRect(0, -19.4, 6, 16.4);
        g.fillStyle = '#d8343a';
        for (let k = -4; k < 6; k++) {
          g.save();
          g.translate(3, -10.8 + k * 4.2);
          g.rotate(-0.55);
          g.fillRect(-6, -1.05, 12, 2.1);
          g.restore();
        }
        g.restore();
        V.ln(g, [5.6, -19.2, 5.6, -3.2], 0.5, '#9a9488');
        V.rr(g, 2.4, -21.2, 1.2, 2, 0.2, '#3a3a3a');
        V.rr(g, 0.5, -24, 5, 3.2, 1.2, '#1a1a1a');
        V.el(g, 3, -22.4, 1.9, 1.5, '#c99a1a');
        V.el(g, 3, -22.6, 1.3, 1, '#ffcc33');
        V.el(g, 2.3, -23, 0.5, 0.4, '#fff6b0');
        V.rr(g, 0.8, -24.6, 4.4, 0.9, 0.45, SNW);
      },
      { flat: [SNW] },
    ),
  // a park bench in cast iron and wood with snow on it; v 1: a lost mitten, v 2: a paper cup
  bank: (v) =>
    hd(
      'bank' + v,
      23,
      16,
      2.5,
      13.5,
      null,
      (g) => {
        const ir = '#24382e',
          wd = '#7a5238',
          wD = '#553624',
          end = (f) => {
            for (const s of [0, 1]) {
              const m = (q) => (s ? 18 - q : q),
                p = (l) => l.map((q, i) => (i % 2 ? q : m(q)));
              f(p);
            }
          };
        end((p) => V.ln(g, p([1.4, -12.2, 1.8, -5.4]), 0.8, ir));
        for (const y of [-11.8, -9.8]) {
          V.rr(g, 0, y, 18, 1.5, 0.4, wd);
          V.ln(g, [0.6, y + 1.3, 17.4, y + 1.3], 0.5, wD);
        }
        V.rr(g, 0, -6.6, 18, 1.4, 0.4, wd);
        V.rr(g, 0.3, -5.3, 17.4, 0.8, 0.3, wD);
        end((p) => {
          V.ln(g, p([1.8, -5.6, 2.2, -0.4]), 0.8, ir);
          V.ln(g, p([1.2, -0.3, 3.2, -0.3]), 0.6, ir);
          V.qc(g, ...p([1.4, -9.4, 3, -9.4, 3, -6.4]), 0.7, ir);
        });
        snowOn(g, 0.4, v === 1 ? 11.6 : 17.6, -11.8, 4);
        snowOn(g, 0.6, v === 2 ? 12.4 : 17.4, -6.6, 5);
        if (v === 1) {
          V.rr(g, 12.4, -12.6, 1.8, 2.8, 0.8, '#c8343a');
          V.el(g, 14.3, -11, 0.6, 0.9, '#c8343a');
          V.rr(g, 12.2, -12.9, 2.2, 0.8, 0.3, '#f2ede4');
        }
        if (v === 2) {
          V.po(g, [13.6, -8.6, 15.4, -8.6, 15.1, -6.6, 13.9, -6.6], '#f2ede4');
          V.rr(g, 13.6, -8.2, 1.8, 0.9, 0.2, '#8a5a3a');
          V.rr(g, 13.4, -9.1, 2.2, 0.6, 0.3, '#2a2a3a');
        }
      },
      { flat: [SNW] },
    ),
  // a kettle grill on three legs with a wheel, a sausage and a corn cob on the grate
  grill: () =>
    hd('grill', 16, 17, 2, 14, null, (g) => {
      const st = '#3a3d4e',
        bk = '#20222e';
      V.ln(g, [6, -5.4, 6, -0.6], 0.7, '#2a2c3a');
      V.ln(g, [2.6, -6, 0.8, -0.4], 0.8, st);
      V.ln(g, [9.4, -6, 11, -0.6], 0.8, st);
      V.el(g, 11, -0.9, 0.9, 0.9, '#111111');
      V.el(g, 11, -0.9, 0.35, 0.35, '#8a8cab');
      g.fillStyle = bk;
      g.beginPath();
      g.ellipse(6, -9.4, 6, 4.4, 0, 0, Math.PI);
      g.fill();
      V.el(g, 3.4, -7.8, 1.6, 0.8, st, 0.5);
      V.el(g, 6, -5.6, 1, 0.4, '#8a8cab');
      V.rr(g, 11.4, -9.2, 1.8, 0.9, 0.4, '#8a5a3a');
      V.rr(g, 0.4, -10.3, 11.2, 0.8, 0.3, '#6a1a12');
      V.ln(g, [-0.2, -9.6, 12.2, -9.6], 0.8, '#8a8cab');
      V.rr(g, 1.4, -11.1, 3.6, 1.2, 0.6, '#b0603a');
      V.ln(g, [2.4, -10.9, 2.2, -10.1], 0.5, '#6a3018');
      V.ln(g, [3.8, -10.9, 3.6, -10.1], 0.5, '#6a3018');
      V.rr(g, 7.4, -11.3, 3.4, 1.4, 0.7, '#ffcc33');
      V.ln(g, [8.2, -10.6, 10.2, -10.6], 0.5, '#d89a1a');
      V.po(g, [10.6, -11.2, 11.8, -11.8, 11.6, -10.4], '#6a9a3a');
    }),
  // a little Christmas tree in a wooden tub: tiers with drooping tips, baubles and a star
  baum: () =>
    hd(
      'baum',
      15,
      24,
      2,
      22,
      null,
      (g) => {
        V.rr(g, 4.9, -5.8, 1.2, 2, 0.2, '#5a2a12');
        V.po(g, [2.2, -3.8, 8.8, -3.8, 8.2, 0, 2.8, 0], '#8a4a22');
        for (const sx of [4.2, 6.6])
          V.ln(g, [sx, -3.4, sx + (sx < 5.5 ? 0.2 : -0.2), -0.4], 0.5, '#6a3618');
        V.ln(g, [2.4, -2.8, 8.6, -2.8], 0.5, '#33343f');
        V.ln(g, [2.7, -0.9, 8.3, -0.9], 0.5, '#33343f');
        V.rr(g, 1.9, -4.4, 7.2, 0.9, 0.4, '#a05a2a');
        BAUM_T.forEach(([y, w], i) => {
          const p = [5.5, y - 5.4, 5.5 + w, y + 0.3],
            n = 5;
          for (let k = 1; k < n; k++) p.push(5.5 + w - (k * 2 * w) / n, y + (k % 2 ? -0.7 : 0.2));
          p.push(5.5 - w, y + 0.3);
          V.po(g, p, '#1f5a3c');
          V.po(g, [5.5, y - 5.4, 5.5 - w, y + 0.3, 5.5 - w * 0.2, y - 0.5], '#2e7a52');
          V.ln(g, [5.5 + w * 0.15, y - 0.4, 5.5 + w * 0.85, y - 0.1], 0.5, '#164430');
          V.ln(g, [5.5 - w + 0.4, y - 0.1, 5.5 - w * 0.5, y - 2.5], 0.6, SNW);
          V.ln(g, [5.5 + w * 0.55, y - 2, 5.5 + w * 0.8, y - 0.9], 0.5, SNW);
          if (i < 3) V.el(g, 5.5 + w * (i % 2 ? -0.45 : 0.5), y - 1.6, 0.65, 0.65, BAUM_B[i]);
          if (i < 2) V.el(g, 5.5 - w * (i ? -0.15 : 0.6), y - 3, 0.6, 0.6, BAUM_B[i + 2]);
        });
        star5(g, 5.5, -20.4, 1.6, '#ffd27a');
        V.el(g, 5.2, -20.8, 0.4, 0.4, '#fff6c0');
      },
      { flat: [SNW] },
    ),
  // a tower of mulled-wine mugs, a star or a heart on each; on top a slice of orange
  becher: () =>
    hd('becher', 10, 17, 2, 14, null, (g) => {
      for (let i = 0; i < 4; i++) {
        const y = -3 * (i + 1),
          red = i % 2 === 0,
          c = red ? '#c84a4a' : '#f2ede4',
          d = red ? '#8a2a2a' : '#c8beb0';
        V.ci(g, 6.3, y + 1.5, 0.95, 0.7, c);
        V.rr(g, 0, y + 0.1, 6, 2.9, 0.8, c);
        V.ln(g, [0.6, y + 2.7, 5.4, y + 2.7], 0.5, d);
        V.ln(g, [0.4, y + 0.35, 5.6, y + 0.35], 0.5, red ? '#e06a6a' : '#ffffff');
        if (red) star5(g, 2.8, y + 1.5, 0.9, '#f2ede4');
        else {
          V.el(g, 2.5, y + 1.2, 0.5, 0.5, '#c84a4a');
          V.el(g, 3.3, y + 1.2, 0.5, 0.5, '#c84a4a');
          V.po(g, [2, y + 1.4, 3.8, y + 1.4, 2.9, y + 2.4], '#c84a4a');
        }
      }
      V.el(g, 4.7, -12.4, 1.1, 1.1, '#ff9a2e');
      V.el(g, 4.7, -12.4, 0.6, 0.6, '#ffd27a');
    }),
  // a hard-shell suitcase on four wheels, handle pulled out; its tag swings (k: colour, f: frame)
  koffer: (k, f) =>
    hd(
      'koffer' + k + f,
      14,
      24,
      2,
      21,
      null,
      (g) => {
        const [c, d] = KOF[k],
          dk = '#3a3d4e';
        V.ln(g, [2.8, -13.4, 2.8, -18.6], 0.8, '#8a8cab');
        V.ln(g, [7.2, -13.4, 7.2, -18.6], 0.8, '#8a8cab');
        V.rr(g, 2, -19.9, 6, 1.6, 0.7, dk);
        for (const wx of [1.6, 8.4]) {
          V.rr(g, wx - 1, -2.2, 2, 1.2, 0.3, dk);
          V.el(g, wx, -0.75, 0.8, 0.75, '#111111');
        }
        V.rr(g, 0, -13.6, 10, 12, 1.6, c);
        for (const rx of [2.5, 5, 7.5]) V.ln(g, [rx, -12.2, rx, -3], 0.7, d);
        for (const [cx, cy] of [
          [-0.2, -13.8],
          [8.6, -13.8],
          [-0.2, -3.2],
          [8.6, -3.2],
        ])
          V.rr(g, cx, cy, 1.6, 1.6, 0.6, dk);
        V.rr(g, 3.7, -14.6, 2.6, 1, 0.4, dk);
        V.el(g, 3.7, -9.6, 1.2, 1.2, '#f2f2f2');
        V.el(g, 3.7, -9.6, 0.55, 0.55, d);
        V.rr(g, 5.4, -6, 2.8, 1.7, 0.3, '#f2f2f2');
        V.ln(g, [5.9, -5.2, 7.7, -5.2], 0.5, dk);
        snowOn(g, 0.6, 2.4, -13.6, k);
        snowOn(g, 7.6, 9.4, -13.6, k + 2);
        V.rr(g, 9.6, -10.8, 0.9, 2.6, 0.4, dk);
        g.save();
        g.translate(10.4, -10.4);
        g.rotate(Math.sin((f / 6) * Math.PI * 2) * 0.32);
        V.ln(g, [0, 0, 0.1, 2.2], 0.5, dk);
        V.rr(g, -0.7, 2, 2.2, 3, 0.4, '#ffd25f');
        V.rr(g, -0.3, 2.7, 1.4, 1.3, 0.2, '#ffffff');
        g.restore();
      },
      { flat: [SNW] },
    ),
  // a diamond kite with its spars, tilted a little per frame (f 0…4)
  kite: (c, f) =>
    hd('kite' + c + f, 14, 13, 2, 1, null, (g) => {
      g.translate(5, 4.5);
      g.rotate((f - 2) * 0.1);
      g.translate(-5, -4.5);
      V.po(g, [5, 0, 10, 3.4, 5, 9.2, 0, 3.4], c);
      V.po(g, [5, 0, 10, 3.4, 5, 3.4], '#ffd25f');
      V.po(g, [5, 3.4, 5, 9.2, 0, 3.4], '#ffd25f');
      V.ln(g, [5, 0.3, 5, 9], 0.6, '#14163a');
      V.ln(g, [0.4, 3.4, 9.6, 3.4], 0.6, '#14163a');
      V.el(g, 5, 3.4, 0.5, 0.5, '#ffffff');
    }),
  // a wild boar of the Grunewald in full gallop towards Rudi (f: 8 frames): a heavy front with
  // a bristly crest, the long snout with tusks, slim legs on hooves, the tail up
  wildschwein: (f) =>
    hd(
      'sau' + f,
      24,
      16,
      5,
      14,
      null,
      (g) => {
        const a = (f / 8) * Math.PI * 2,
          b = -Math.max(0, Math.sin(a)) * 0.7,
          hb = Math.sin(a + 0.6) * 0.35,
          leg = (hx, ph, fore, c) => {
            const p = a + ph * Math.PI * 2,
              hy = -4.4 + b,
              fx = hx - Math.sin(p) * 2.4,
              fy = -Math.max(0, Math.cos(p)) * 1.8,
              k = ik(hx, hy, fx, fy, 2.4, 2.6, !fore);
            V.ln(g, [hx, hy, k[0], k[1], fx, fy], 1.2, c);
            V.ln(g, [fx - 0.3, fy - 0.1, fx + 0.3, fy - 0.1], 0.8, '#1a1412');
          };
        leg(11.6, 0, 0, '#2e2420');
        leg(3.6, 0.55, 1, '#2e2420');
        V.qc(g, 13.6, -7.6 + b, 15.4, -9 + b + Math.sin(a) * 0.8, 15.6, -7.2 + b, 0.6, '#2e2420');
        V.el(g, 15.6, -7 + b, 0.5, 0.7, '#2e2420');
        V.el(g, 8, -6.2 + b, 6.2, 3.4, '#5a463c', -0.05);
        V.el(g, 12.2, -6.4 + b, 2.6, 2.8, '#46362e');
        V.el(g, 4.2, -7 + b, 4, 3.6, '#5a463c');
        V.el(g, 8.6, -4.2 + b, 4.6, 1, '#46362e');
        const crest = [1.6, -9.4 + b];
        for (let i = 0; i <= 8; i++)
          crest.push(2.4 + i * 1.1, -10.6 + b + (i % 2) * 0.8 + Math.max(0, i - 4) * 0.3);
        crest.push(11.6, -8.6 + b, 2.6, -8.4 + b);
        V.po(g, crest, '#2e2420');
        V.ln(g, [4, -9.4 + b, 9, -9.2 + b], 0.5, '#7a6252');
        const hy = b + hb;
        V.po(
          g,
          [3.8, -9.8 + hy, 0.6, -8.6 + hy, -2.6, -5.6 + hy, -3.2, -3.6 + hy, -0.4, -3 + hy, 3, -4],
          '#5a463c',
        );
        V.ln(g, [-2.6, -3.5 + hy, 1.6, -3.6 + hy], 0.6, '#46362e');
        V.el(g, -3.1, -4.6 + hy, 0.6, 0.9, '#c89080');
        V.el(g, -3.2, -4.4 + hy, 0.25, 0.3, '#2e2420');
        V.qc(g, -1.5, -3.8 + hy, -2.4, -4.6 + hy, -1.9, -5.4 + hy, 0.5, '#f4f0e8');
        V.po(g, [2.2, -9 + hy, 2.8, -11.2 + hy, 4.2, -8.8 + hy], '#2e2420');
        V.el(g, 0.7, -7.2 + hy, 0.45, 0.4, '#ffcf6a');
        leg(10.4, 0.3, 0, '#46362e');
        leg(2.4, 0.8, 1, '#46362e');
      },
      { fur: ['#5a463c', '#46362e'] },
    ),
};
// the tree's tiers (base, half width) and its baubles; the fairy lights along its garlands
const BAUM_T = [
    [-4.6, 5.8],
    [-8.2, 4.7],
    [-11.6, 3.6],
    [-14.8, 2.5],
  ],
  BAUM_B = ['#d8343a', '#ffd27a', '#c8c8e0', '#d8343a'],
  BAUM_L = BAUM_T.slice(0, 3).flatMap(([y, w]) =>
    [0.12, 0.34, 0.56, 0.78, 0.96].map((f) => [
      5.5 - w * 0.8 + f * w * 1.5,
      y - 2.2 - f * 1.2 + Math.sin(f * Math.PI) * 0.9,
    ]),
  );
// warm white and gold, the colours of the fairy lights
const BAUM_C = ['#fff3c0', '#ffc24a'];
/* ---------- obstacle types: hitboxes [x, y, w, h] from the anchor on the street, flags and
   drawing. fly: in the air, sp: own speed towards Rudi, min: from this distance on,
   tum: turns per second when knocked away (things tumble, creatures flee) ---------- */
const OB = {
  tonne: {
    box: [[0, -16, 11, 16]],
    tum: 5,
    draw(X, Y) {
      drawOb(SPR.tonne(), X, Y);
    },
  },
  poller: {
    box: [[0, -13, 5, 13]],
    tum: 9,
    draw(X, Y) {
      drawOb(SPR.poller(), X, Y);
    },
  },
  scooter: {
    box: [
      [0, -5, 17, 5],
      [13, -20, 4, 15],
    ],
    tum: 6,
    init(o) {
      o.ph = rnd() * 6;
    },
    // the display breathes in green while the scooter waits for a rider
    draw(X, Y, o) {
      drawOb(SPR.scooter(), X, Y);
      x.globalAlpha = calm ? 0.7 : 0.45 + 0.35 * Math.sin(t * 2.4 + o.ph);
      rect(X + 14, Y - 20.6, 1.5, 0.5, '#8dffc8');
      x.globalAlpha = 1;
    },
  },
  bake: {
    box: [[0, -22, 6, 22]],
    min: 300,
    tum: 7,
    init(o) {
      o.ph = rnd();
    },
    // the warning light flashes once a second and fades; in the calm picture it glows steadily
    draw(X, Y, o) {
      drawOb(SPR.bake(), X, Y);
      const ph = (t + o.ph) % 1,
        a = calm ? 0.5 : Math.max(0, 1 - ph * 4);
      if (a < 0.03) return;
      x.globalAlpha = a;
      rect(X + 1.5, Y - 23.5, 3, 2, '#fff6b0');
      rect(X + 2, Y - 24, 2, 3, '#fff6b0');
      x.globalAlpha = 1;
      glowAt(X + 3, Y - 22.6, 30, a * 0.75);
      glowAt(X + 3, Y - 12, 14, a * 0.2);
    },
  },
  kiste: {
    box: [[0, -16, 12, 16]],
    tum: 5,
    draw(X, Y) {
      drawOb(SPR.kiste(), X, Y);
    },
  },
  taube: {
    box: [[-2, -10, 12, 6]],
    fly: 1,
    sp: 30,
  },
  katze: {
    box: [[0, -10, 9, 10]],
  },
  rad: {
    box: [[1, -20, 16, 20]],
    sp: 90,
    min: 500,
    init(o) {
      o.c = ['#d8343a', '#2f8f7a', '#5fd3ff', '#ffd25f'][(rnd() * 4) | 0];
    },
  },
  ente: {
    box: [[0, -8, 8, 8]],
    sp: 12,
  },
  bank: {
    box: [[0, -11, 18, 11]],
    tum: 3.5,
    init(o) {
      o.v = (rnd() * 3) | 0;
    },
    draw(X, Y, o) {
      drawOb(SPR.bank(o.v), X, Y);
    },
  },
  drachen: {
    box: [[-1, -10, 10, 8]],
    fly: 1,
    init(o) {
      o.ph = rnd() * 6;
      o.c = ['#ff5f5f', '#5fd3ff', '#b6ff5f'][(rnd() * 3) | 0];
    },
    // the wind comes from the flyer, off to the upper right: the line sags a little, the kite
    // rocks and the tail with its bows streams away to the left
    draw(X, Y, o) {
      const ky = Y - 10 + Math.sin(t * 2.6 + o.ph) * 1.5,
        f = Math.round(2 + Math.sin(t * 1.7 + o.ph) * 2);
      x.strokeStyle = 'rgba(232,236,255,.38)';
      x.lineWidth = 0.5;
      x.beginPath();
      x.moveTo(X + 4, ky + 4);
      x.quadraticCurveTo(X + 38, Y - 34, X + 70, Y - 76);
      x.stroke();
      x.strokeStyle = 'rgba(232,236,255,.55)';
      x.beginPath();
      x.moveTo(X + 4, ky + 9);
      const tl = [];
      for (let k = 1; k <= 7; k++) {
        const px = X + 4 - k * 1.7,
          py = ky + 8.6 + k * 0.25 + Math.sin(t * 7 + o.ph - k * 0.9) * (0.3 + k * 0.2);
        x.lineTo(px, py);
        tl.push(px, py);
      }
      x.stroke();
      drawOb(SPR.kite(o.c, f), X - 1, ky);
      for (let k = 0; k < tl.length; k += 4) {
        const c = k % 8 ? '#ffd25f' : o.c;
        rect(hp(tl[k] - 0.5), hp(tl[k + 1] - 0.5), 0.5, 1, c);
        rect(hp(tl[k] + 0.5), hp(tl[k + 1] - 0.5), 0.5, 1, c);
        rect(hp(tl[k]), hp(tl[k + 1]), 0.5, 0.5, c);
      }
    },
  },
  skater: {
    box: [[1, -20, 8, 20]],
    sp: 60,
    min: 500,
    init(o) {
      o.c = ['#a07fc0', '#2f8f7a', '#d8343a'][(rnd() * 3) | 0];
      o.ph = rnd();
    },
  },
  kaninchen: {
    box: [[0, -10, 7, 10]],
    upd(o) {
      if (!o.flee) o.fy = -Math.abs(Math.sin(t * 6 + o.ph)) * 7;
    },
  },
  grill: {
    box: [[0, -11, 12, 11]],
    tum: 6,
    // smoke and now and then a spark rise from it
    upd(o, dt) {
      if ((o.sm = (o.sm || 0) - dt) < 0) {
        o.sm = 0.15;
        parts.push({
          x: o.x + 4 + rnd() * 4,
          y: o.fy - 12,
          vx: spd * 0.5 + rnd() * 6,
          vy: -14 - rnd() * 8,
          life: 0.9,
          c: rnd() < 0.5 ? '#9a9cbc' : '#7a7c9a',
          g: -20,
        });
        if (rnd() < 0.25)
          parts.push({
            x: o.x + 5 + rnd() * 2,
            y: o.fy - 11,
            vx: spd * 0.5 + (rnd() - 0.5) * 16,
            vy: -30 - rnd() * 20,
            life: 0.5,
            c: rnd() < 0.5 ? '#ffb02e' : '#ff6a2e',
            g: 10,
          });
      }
    },
    // embers glow between the food, the light flickers over the grate
    draw(X, Y) {
      drawOb(SPR.grill(), X, Y);
      for (let i = 0; i < 6; i++) {
        const e = [0.6, 5.2, 5.8, 6.4, 7, 11.2][i];
        rect(X + e, Y - 10.5, 0.5, 0.5, ((t * 8 + i * 1.7) | 0) % 3 ? '#ff6a2e' : '#ffcc5a');
      }
      glowAt(
        X + 6,
        Y - 11,
        22,
        0.28 + (calm ? 0 : Math.sin(t * 13) * 0.05 + Math.sin(t * 7) * 0.04),
      );
    },
  },
  krahe: {
    box: [[-1, -10, 11, 6]],
    fly: 1,
    sp: 30,
  },
  tourist: {
    box: [[0, -22, 7, 22]],
    init(o) {
      o.c = ['#5fd3ff', '#ffd25f', '#b6ff5f', '#ff5fa2'][(rnd() * 4) | 0];
      o.ph = rnd() * 4;
    },
  },
  baum: {
    box: [[1, -16, 9, 16]],
    tum: 4,
    // the fairy lights chase along the garlands, the star shimmers; steady in the calm picture
    draw(X, Y) {
      drawOb(SPR.baum(), X, Y);
      BAUM_L.forEach(([a, b], i) => {
        const on = calm ? 1 : 0.5 + 0.5 * Math.sin(t * 4 - i * 0.9);
        x.globalAlpha = 0.35 + on * 0.65;
        rect(hp(X + a), hp(Y + b), 0.5, 0.5, BAUM_C[i % 2]);
      });
      x.globalAlpha = 1;
      glowAt(X + 5.5, Y - 20.4, 14, calm ? 0.4 : 0.32 + Math.sin(t * 2.2) * 0.12);
    },
  },
  wildschwein: {
    box: [[-1, -10, 15, 10]],
    sp: 45,
    // its breath steams in the cold, its hooves throw up snow
    upd(o, dt) {
      if ((o.br = (o.br || 0) - dt) < 0) {
        o.br = 0.55;
        for (let i = 0; i < 2; i++)
          parts.push({
            x: o.x - 4 - i,
            y: o.fy - 4.5 + i * 0.5,
            vx: -spd * 0.5 - 18 - rnd() * 8,
            vy: -4 - rnd() * 4,
            life: 0.45,
            c: '#c8cce0',
            g: -6,
          });
      }
      if (!o.flee && (o.sn = (o.sn || 0) - dt) < 0) {
        o.sn = 0.12;
        parts.push({
          x: o.x + 10 + rnd() * 3,
          y: o.fy - 0.5,
          vx: -spd * 0.5 + 20 + rnd() * 20,
          vy: -25 - rnd() * 15,
          life: 0.3,
          c: SNW,
        });
      }
    },
    draw(X, Y) {
      drawOb(SPR.wildschwein(((t * 16) | 0) % 8), X, Y);
    },
  },
  koffer: {
    box: [[0, -14, 10, 14]],
    tum: 5,
    init(o) {
      o.c = (rnd() * KOF.length) | 0;
      o.ph = rnd() * 6;
    },
    draw(X, Y, o) {
      drawOb(SPR.koffer(o.c, calm ? 0 : ((t * 5 + o.ph) | 0) % 6), X, Y);
    },
  },
  becher: {
    box: [[0, -12, 6, 12]],
    tum: 8,
    // steam curls up from the hot wine
    draw(X, Y) {
      drawOb(SPR.becher(), X, Y);
      for (let k = 0; k < 3; k++) {
        const a = (t * 0.7 + k / 3) % 1;
        x.globalAlpha = 0.55 * (1 - a) * Math.min(1, a * 5);
        rect(
          hp(X + 1.6 + k * 1.3 + Math.sin(a * 6 + k * 2) * 0.8),
          hp(Y - 12.6 - a * 6),
          0.5,
          1,
          '#eef0ff',
        );
      }
      x.globalAlpha = 1;
    },
  },
};

for (const k in OB) {
  OB[k].mw = Math.max(...OB[k].box.map((b) => b[0] + b[2]));
  OB[k].mh = -Math.min(...OB[k].box.map((b) => b[1]));
}
