/*
 * Rudi Runs – live-animated creatures and passers-by (pigeons, ducks, cyclists …),
 * spring-driven; wraps the matching OB entries with their animation.
 */
'use strict';
/* ---------- live-animated creatures (continuous, spring-driven) ---------- */
// options of the live creatures (constants, so no new object per frame): all have the halo
const LIVE = { halo: 1 },
  LIVE_TAUBE = { halo: 1, ol: [30, 30, 40] },
  LIVE_KRAHE = { halo: 1, ol: [60, 58, 86] };
const SKIN = '#e8b177';
// their palettes: every colour a drawing uses (pixCore snaps each pixel to the nearest one)
const PTAUBE = [
    '#8b8fa3',
    '#9aa0b6',
    '#6b6f85',
    '#4b4f63',
    '#6fa58f',
    '#a07fc0',
    '#3a3a46',
    SN,
    '#e25b3b',
    '#d88a8a',
  ],
  // the hooded crow of Berlin: grey body, black head, wings and tail
  PKRAHE = ['#1c1c28', '#2a2a36', '#8a8e9a', '#6e7280', '#c8ccda'],
  // a mallard drake
  PENTE = [
    '#a8a49a',
    '#7a3a32',
    '#8a7a62',
    '#6a5a42',
    '#3a5ab8',
    '#2a2a2a',
    SN,
    '#2f6b55',
    '#4fa080',
    '#ffffff',
    '#e8c040',
    '#111111',
    '#ff8a2e',
  ],
  PKATZE = ['#2b2b3a', '#3c3c50', '#ffe066', '#111111', '#ff7a8a', '#4a4a62', '#d8dcf0'],
  PHASE = ['#9a8a7a', '#7a6a5a', '#c8b8a4', '#ffffff', '#4a3e34', '#e8b0b0', '#111111'],
  // the people's palettes follow their colour c
  PRAD = (c) => [
    '#111111',
    '#2a2a2a',
    '#8a8cab',
    '#c9ccd6',
    SKIN,
    '#3a3d4e',
    '#2a2a50',
    c,
    '#fff6c0',
    '#ff4a3a',
    '#c84a4a',
    '#f2f2f2',
    '#6a4a3a',
    '#ffb02e',
  ],
  PSKATER = (c) => [
    '#c84a4a',
    '#ffffff',
    c,
    '#2a2a50',
    '#c98a5a',
    '#ffd25f',
    '#ff5f5f',
    '#111111',
    '#8a8cab',
  ],
  PTOURIST = (c) => [
    '#2a2a50',
    c,
    '#f2f2f2',
    SKIN,
    '#d8343a',
    '#111111',
    '#9ad0ff',
    '#8a8cab',
    '#3a3d4e',
  ];
function live(o, w, h, ax, ay, pal, fn, opt = LIVE) {
  if (!o.cv) {
    const c = document.createElement('canvas');
    c.width = w * 2;
    c.height = h * 2;
    c.lw = w;
    c.lh = h;
    c.ax = ax;
    c.ay = ay;
    o.cv = c;
  }
  pixLive(o.cv, fn, pal, opt);
  return o.cv;
}
function spring(o, k, target, stiff, damp, dt) {
  const v = k + 'V';
  o[v] = (o[v] || 0) + ((target - (o[k] || 0)) * stiff - (o[v] || 0) * damp) * dt;
  o[k] = (o[k] || 0) + o[v] * dt;
}
// a bird's wing from the shoulder (sx, sy), pointing back and turned by a: the coverts in c,
// the flight feathers in d; bar: two dark wing bars, fing: spread finger feathers at the tip
function wing(g, sx, sy, a, c, d, bar, fing) {
  g.save();
  g.translate(sx, sy);
  g.rotate(a);
  V.po(g, [0, -0.7, 3, -1.1, 6.4, -0.7, 7.6, 0.1, 6.2, 1, 3, 1.2, 0, 0.9], c);
  V.po(g, [4, -1, 6.4, -0.7, 7.6, 0.1, 6.2, 1, 4, 1.2], d);
  if (bar) {
    V.ln(g, [1.4, -0.4, 3.4, -0.5], 0.5, bar);
    V.ln(g, [1.8, 0.5, 3.8, 0.5], 0.5, bar);
  }
  if (fing) for (let k = 0; k < 3; k++) V.ln(g, [6.6, -0.3 + k * 0.5, 8.6, -0.7 + k * 0.8], 0.5, d);
  g.restore();
}
const LV = {
  // a street pigeon flying low, its body at the height of its hitbox
  taube(o, X, Y) {
    const ph = t * (o.flee ? 22 : 15) + o.ph * 6,
      w = Math.sin(ph) * 1.05 - 0.15,
      bob = -Math.sin(ph) * 0.55,
      hb = Math.sin(ph * 0.5) * 0.3;
    litDraw(
      live(
        o,
        20,
        15,
        6,
        14,
        PTAUBE,
        (g) => {
          g.translate(0, bob);
          wing(g, 3, -7.9, w + 0.3, '#6b6f85', '#4b4f63');
          V.po(g, [7.4, -8, 11.8, -8.8 + Math.sin(ph + 1) * 0.4, 12.2, -6.4, 7.4, -6.4], '#8b8fa3');
          V.ln(g, [11.4, -8.5, 11.8, -6.6], 0.7, '#4b4f63');
          V.el(g, 4, -7, 4.6, 2.4, '#9aa0b6', -0.1 + Math.sin(ph) * 0.05);
          V.el(g, 4.8, -5.9, 3.4, 1, '#8b8fa3');
          V.el(g, 1, -7.6, 1.7, 1.6, '#6fa58f');
          V.el(g, 1.6, -6.8, 1, 0.9, '#a07fc0');
          V.el(g, -0.4 + hb, -8.8, 1.8, 1.7, '#8b8fa3');
          V.po(g, [-2 + hb, -9.3, -3.8 + hb, -8.6, -2 + hb, -8.2], '#3a3a46');
          V.el(g, -2.1 + hb, -9.1, 0.45, 0.35, SN);
          V.el(g, -0.8 + hb, -9.3, 0.55, 0.55, '#e25b3b');
          V.ln(g, [3.4, -4.9, 4.2, -4.4], 0.5, '#d88a8a');
          V.ln(g, [5, -4.9, 5.8, -4.4], 0.5, '#d88a8a');
          wing(g, 2.6, -7.6, w, '#9aa0b6', '#6b6f85', '#4b4f63');
        },
        LIVE_TAUBE,
      ),
      X,
      Y,
    );
  },
  // a hooded crow: flaps, now and then glides with its finger feathers spread
  krahe(o, X, Y) {
    const gl = Math.sin(t * 1.3 + o.ph * 3) > 0.6 && !o.flee,
      ph = t * (o.flee ? 16 : 11) + o.ph * 5,
      w = gl ? -0.25 + Math.sin(ph * 0.3) * 0.1 : Math.sin(ph) * 1.1 - 0.15,
      bob = gl ? Math.sin(t * 3) * 0.4 : -Math.sin(ph) * 0.5;
    litDraw(
      live(
        o,
        20,
        15,
        6,
        16,
        PKRAHE,
        (g) => {
          g.translate(0, bob);
          wing(g, 3, -8.4, w + 0.3, '#1c1c28', '#1c1c28', 0, gl);
          V.po(g, [7.4, -8.8, 11.4, -9.4, 11.8, -6.6, 7.4, -7], '#1c1c28');
          V.el(g, 4, -7.6, 4.6, 2.2, '#8a8e9a', -0.06);
          V.el(g, 4.8, -6.6, 3.4, 0.9, '#6e7280');
          V.el(g, 0.8, -7.8, 1.6, 1.5, '#1c1c28');
          V.el(g, -0.4, -8.6, 1.9, 1.8, '#1c1c28');
          V.po(g, [-1.8, -9.4, -4.6, -8.5, -1.8, -7.6], '#2a2a36');
          V.el(g, -0.8, -9.2, 0.4, 0.4, '#c8ccda');
          wing(g, 2.6, -8, w, '#1c1c28', '#2a2a36', 0, gl);
        },
        LIVE_KRAHE,
      ),
      X,
      Y,
    );
  },
  // a mallard drake waddling along; knocked away, it flies off flapping, feet tucked in
  ente(o, X, Y) {
    if (o.flee) {
      const ph = t * 18,
        w = Math.sin(ph) * 1.1 - 0.2;
      return litDraw(
        live(o, 18, 15, 5, 12, PENTE, (g) => {
          g.translate(0, Math.sin(ph) * 0.4);
          wing(g, 4.2, -5, w + 0.3, '#6a5a42', '#6a5a42');
          V.el(g, 4.8, -4.6, 4.2, 1.9, '#a8a49a');
          V.el(g, 2, -4.6, 1.9, 1.7, '#7a3a32');
          V.el(g, 8.6, -4.8, 1.4, 1.2, '#2a2a2a');
          V.ln(g, [6.8, -3, 8.2, -3.2], 0.6, '#ff8a2e');
          V.el(g, -0.6, -5.6, 1.7, 1.5, '#2f6b55');
          V.ln(g, [0.6, -4.6, 1.1, -5.9], 0.5, '#ffffff');
          V.po(g, [-2, -5.9, -4, -5.4, -2, -4.9], '#e8c040');
          V.el(g, -1, -6, 0.4, 0.4, '#111111');
          wing(g, 3.8, -5.2, w, '#8a7a62', '#6a5a42', 0);
          g.save();
          g.translate(3.8, -5.2);
          g.rotate(w);
          V.ln(g, [3.6, 0.1, 5.4, 0.2], 0.6, '#3a5ab8');
          g.restore();
        }),
        X,
        Y,
      );
    }
    const ph = t * 7 + o.ph * 4,
      roll = Math.sin(ph) * 0.13,
      step = Math.sin(ph),
      hb = Math.sin(ph * 2) * 0.6;
    litDraw(
      live(o, 18, 15, 5, 12, PENTE, (g) => {
        for (const [lx, s] of [
          [3.6, step],
          [5.6, -step],
        ]) {
          const fx = lx - s * 0.8,
            fy = -0.2 + Math.max(0, s) * -0.6;
          V.ln(g, [lx, -1.4, fx, fy], 0.6, '#ff8a2e');
          V.po(g, [fx - 0.9, fy + 0.2, fx + 0.4, fy + 0.2, fx, fy - 0.3], '#ff8a2e');
        }
        g.save();
        g.translate(4.6, 0);
        g.rotate(roll);
        g.translate(-4.6, 0);
        V.el(g, 4.6, -3.8, 4.3, 2.5, '#a8a49a');
        V.el(g, 8.4, -4.4, 1.6, 1.7, '#2a2a2a');
        V.po(g, [9.2, -5, 10.6, -5.6 + Math.sin(ph * 2) * 0.3, 10, -3.6], SN);
        V.ci(g, 8.6, -6.7, 0.55, 0.45, '#2a2a2a');
        V.el(g, 5.4, -4.9, 3, 1.3, '#8a7a62');
        V.ln(g, [5, -4.3, 7.4, -4.5], 0.6, '#3a5ab8');
        V.el(g, 1.9, -3.6, 2, 2, '#7a3a32');
        const hx = 0.4 - hb * 0.6,
          hy = -6.8;
        V.el(g, hx + 0.6, hy + 1.6, 1, 1.2, '#2f6b55');
        V.el(g, hx, hy, 1.8, 1.7, '#2f6b55');
        V.el(g, hx - 0.4, hy - 0.6, 0.7, 0.5, '#4fa080');
        V.ln(g, [hx + 0.2, hy + 1.7, hx + 1.7, hy + 1.5], 0.6, '#ffffff');
        V.po(g, [hx - 1.5, hy - 0.2, hx - 3.5, hy + 0.4, hx - 1.5, hy + 0.8], '#e8c040');
        V.el(g, hx - 0.6, hy - 0.4, 0.4, 0.4, '#111111');
        g.restore();
      }),
      X,
      Y,
    );
  },
  // a black cat with a white bib on the pavement: breathes, blinks, twitches an ear, the tail
  // sways on a spring; chased away, it runs
  katze(o, X, Y) {
    if (o.flee) {
      const ph = t * 18,
        a = Math.sin(ph);
      return litDraw(
        live(o, 17, 16, 4, 14, PKATZE, (g) => {
          V.qc(g, 8.6, -4.8, 11, -5.6, 12.4, -6.6 + a, 1.1, '#2b2b3a');
          V.el(g, 4.8, -4.6 + a * 0.3, 4.6, 2.2, '#2b2b3a');
          V.el(g, 0, -6, 2.4, 2.1, '#2b2b3a');
          V.po(g, [-1.8, -7.4, -1.2, -9.2, -0.2, -7.8], '#2b2b3a');
          V.po(g, [0.4, -7.8, 1.2, -9.4, 1.8, -7.4], '#2b2b3a');
          V.ln(g, [2, -3, 2 - a * 2.6, -0.2], 1, '#2b2b3a');
          V.ln(g, [7.6, -3, 7.6 + a * 2.6, -0.2], 1, '#2b2b3a');
          V.el(g, -0.8, -6.4, 0.5, 0.4, '#ffe066');
        }),
        X,
        Y,
      );
    }
    const sw = o.tail || 0,
      br = Math.sin(t * 2.6 + o.ph) * 0.25,
      bl = (t * 0.9 + o.ph) % 4 < 0.14,
      tw = (t * 1.7 + o.ph) % 5 < 0.25,
      look = Math.sin(t * 0.6 + o.ph) * 0.12;
    litDraw(
      live(o, 18, 17, 4, 15, PKATZE, (g) => {
        V.qc(
          g,
          7.2,
          -1.4,
          10 + sw * 1.4,
          -4 + sw * 0.4,
          8.8 + sw * 2.2,
          -9.6 - Math.abs(sw) * 0.4,
          1.2,
          '#2b2b3a',
        );
        V.el(g, 4.8, -3.4, 3.8, 3.4 + br, '#2b2b3a');
        V.el(g, 2.8, -4.6, 2.3, 3.4 + br, '#2b2b3a');
        V.po(g, [1.6, -6.4 - br, 3, -6.4 - br, 2.3, -4.4], '#d8dcf0');
        g.save();
        g.translate(2.2, -8.4 - br);
        g.rotate(look);
        V.el(g, 0, 0, 2.6, 2.3, '#2b2b3a');
        V.po(g, [-2, -1.2, -1.8, -3.6, tw ? -0.6 : -0.4, -2], '#2b2b3a');
        V.po(g, [0.4, -2.2, 1.6, -3.8, 2.2, -1.2], '#2b2b3a');
        V.po(g, [-1.2, -1.6, -1.4, -2.8, -0.8, -2], '#ff7a8a');
        V.po(g, [0.9, -2, 1.5, -3, 1.7, -1.6], '#ff7a8a');
        if (bl) {
          V.ln(g, [-1.6, -0.2, -0.6, -0.2], 0.45, '#111111');
          V.ln(g, [0.4, -0.2, 1.4, -0.2], 0.45, '#111111');
        } else {
          V.el(g, -1.1, -0.2, 0.6, 0.6, '#ffe066');
          V.el(g, 0.9, -0.2, 0.6, 0.6, '#ffe066');
          V.ln(g, [-1.1, -0.6, -1.1, 0.2], 0.3, '#111111');
          V.ln(g, [0.9, -0.6, 0.9, 0.2], 0.3, '#111111');
        }
        V.el(g, -0.1, 1, 0.4, 0.3, '#ff7a8a');
        V.ln(g, [-0.8, 1.3, -3, 1], 0.5, '#4a4a62');
        V.ln(g, [0.6, 1.3, 2.8, 1], 0.5, '#4a4a62');
        g.restore();
        V.el(g, 1.6, -0.6, 1.2, 0.7, '#3c3c50');
        V.el(g, 4.4, -0.6, 1.2, 0.7, '#3c3c50');
        V.ln(g, [5.4, -5, 7, -2.6], 0.5, '#4a4a62');
      }),
      X,
      Y,
    );
  },
  // a wild rabbit of the Tempelhofer Feld: squashes on landing, stretches in the air, the ears
  // (dark at the tips) trail behind on springs
  kaninchen(o, X, Y) {
    const sq = Math.max(-1, Math.min(1, o.sq || 0)),
      ea = o.ear || 0;
    litDraw(
      live(o, 15, 17, 3, 14, PHASE, (g) => {
        const lg = Math.max(0, -sq);
        V.ln(g, [6, -2 + sq * 0.4, 6.6 + lg * 2, -0.2 + lg * 0.4], 0.9, '#7a6a5a');
        V.el(g, 4.4, -3.6 + sq * 0.6, 3.6 + sq * 0.7, 2.4 - sq * 0.6, '#9a8a7a');
        V.el(g, 5, -4.6 + sq * 0.6, 2.6, 1, '#7a6a5a');
        V.el(g, 4.4, -2.4 + sq * 0.6, 2.4, 0.9, '#c8b8a4');
        V.el(g, 8.2, -3.8 + sq * 0.6, 1, 1, '#ffffff');
        const hy = -6 + sq * 0.9;
        g.save();
        g.translate(2.2, hy - 1.2);
        g.rotate(0.6 + ea * 1.2);
        V.el(g, 0.4, -2.2, 0.7, 2.2, '#7a6a5a');
        V.el(g, 0.4, -4, 0.5, 0.5, '#4a3e34');
        g.restore();
        V.el(g, 1, hy, 1.9, 1.7, '#9a8a7a');
        V.el(g, 1.4, hy + 0.8, 1.2, 0.7, '#c8b8a4');
        g.save();
        g.translate(1.2, hy - 1.4);
        g.rotate(0.3 + ea);
        V.el(g, 0.4, -2.3, 0.75, 2.3, '#9a8a7a');
        V.el(g, 0.4, -2.1, 0.32, 1.5, '#e8b0b0');
        V.el(g, 0.4, -4.2, 0.55, 0.5, '#4a3e34');
        g.restore();
        V.el(g, 0.4, hy - 0.4, 0.5, 0.5, '#111111');
        V.el(g, 0.3, hy - 0.6, 0.2, 0.2, '#ffffff');
        V.el(g, -0.7, hy + 0.4, 0.4, 0.3, '#e8b0b0');
        V.ln(g, [2.4, -2 + sq * 0.4, 1.6 - lg * 1.2, -0.2], 0.8, '#9a8a7a');
      }),
      X,
      Y,
    );
  },
  // a cyclist riding towards Rudi: helmet, scarf in the wind, mudguards, a pannier on the
  // rack, reflectors turning in the spokes
  rad(o, X, Y) {
    const a = o.crank || 0,
      bob = Math.sin(a * 2) * 0.3,
      c = o.c;
    litDraw(
      live(o, 26, 29, 4, 25.5, o.pal, (g) => {
        for (const w of [3.6, 14]) {
          V.ci(g, w, -4.2, 3.6, 1, '#111111');
          for (let k = 0; k < 3; k++) {
            const s = -a * 1.6 + (k * Math.PI) / 3;
            V.ln(
              g,
              [
                w + Math.cos(s) * 3,
                -4.2 + Math.sin(s) * 3,
                w - Math.cos(s) * 3,
                -4.2 - Math.sin(s) * 3,
              ],
              0.35,
              '#8a8cab',
            );
          }
          V.el(g, w, -4.2, 0.6, 0.6, '#c9ccd6');
          V.el(
            g,
            w + Math.cos(-a * 1.6) * 2.2,
            -4.2 + Math.sin(-a * 1.6) * 2.2,
            0.5,
            0.5,
            '#ffb02e',
          );
          g.beginPath();
          g.strokeStyle = '#2a2a2a';
          g.lineWidth = 0.6;
          g.arc(w, -4.2, 4.4, Math.PI * 1.05, Math.PI * 1.95);
          g.stroke();
        }
        V.ln(g, [11.2, -9.4, 16.4, -9.4], 0.6, '#2a2a2a');
        V.rr(g, 13, -9.4, 3.2, 3.6, 0.8, '#6a4a3a');
        V.ln(g, [13.6, -8.4, 15.6, -8.4], 0.5, '#2a2a2a');
        V.ln(g, [14, -4.2, 9, -4.8, 5.4, -10, 3.6, -4.2], 0.9, '#c84a4a');
        V.ln(g, [9, -4.8, 11.2, -10.6, 5.4, -10], 0.9, '#c84a4a');
        V.ln(g, [5.4, -10, 4.6, -11.8, 3.2, -12], 0.8, '#2a2a2a');
        V.ln(g, [10.4, -11.4, 12.4, -11.4], 1, '#2a2a2a');
        V.ci(g, 9, -4.8, 1.1, 0.5, '#8a8cab');
        const hip = [11, -12.4 + bob],
          p1 = [9 + Math.cos(a) * 2, -4.8 + Math.sin(a) * 2],
          p2 = [9 - Math.cos(a) * 2, -4.8 - Math.sin(a) * 2],
          k2 = ik(hip[0], hip[1], p2[0], p2[1], 4.4, 4.6, 1),
          k1 = ik(hip[0], hip[1], p1[0], p1[1], 4.4, 4.6, 1);
        V.ln(g, [hip[0], hip[1], k2[0], k2[1], p2[0], p2[1]], 1.6, '#3a3d4e');
        V.ln(g, [p2[0] - 0.8, p2[1], p2[0] + 0.8, p2[1]], 0.8, '#111111');
        g.save();
        g.translate(0, bob);
        V.el(g, 9.2, -15.4, 2.4, 3.6, c, 0.55);
        V.ln(g, [8, -17, 5.6, -14, 4.6, -11.8 - bob], 1.1, c);
        V.el(g, 6.8, -19.6, 2, 2.1, SKIN);
        V.el(g, 7.4, -20.8, 2.6, 1.7, '#3a3d4e');
        V.ln(g, [6.2, -22, 8.8, -21.6], 0.5, '#8a8cab');
        V.ln(g, [5.2, -20.6, 4.6, -20.4], 0.6, '#3a3d4e');
        V.el(g, 5.6, -19.4, 0.35, 0.35, '#111111');
        V.ln(
          g,
          [
            10.6,
            -17.6,
            13 + Math.sin(t * 14) * 0.8,
            -17.2 + Math.sin(t * 11) * 0.6,
            14.6 + Math.sin(t * 12) * 1.2,
            -16.2,
          ],
          0.8,
          '#f2f2f2',
        );
        g.restore();
        V.ln(g, [hip[0], hip[1], k1[0], k1[1], p1[0], p1[1]], 1.7, '#2a2a50');
        V.ln(g, [p1[0] - 0.8, p1[1], p1[0] + 0.8, p1[1]], 0.8, '#111111');
        V.el(g, 2.8, -9, 0.7, 0.6, '#fff6c0');
        V.el(g, 16.6, -9.6, 0.6, 0.5, '#ff4a3a');
      }),
      X,
      Y,
    );
  },
  // a skateboarder kicking along: trucks and wheels under the board, the pompom bounces
  skater(o, X, Y) {
    const ph = (t * 1.3 + o.ph) % 1,
      kick = ph < 0.42,
      u = kick ? ph / 0.42 : (ph - 0.42) / 0.58,
      ka = kick ? Math.sin(u * Math.PI) : 0,
      cr = kick ? 0.9 * Math.sin(u * Math.PI) : Math.sin(u * Math.PI * 2) * 0.15,
      c = o.c,
      sw = Math.sin(ph * Math.PI * 2) * 1.6,
      pp = o.pom || 0;
    litDraw(
      live(o, 20, 29, 5, 25.5, o.pal, (g) => {
        g.save();
        g.translate(5, -2.2);
        g.rotate(Math.sin(t * 3 + o.ph) * 0.03);
        V.ln(g, [-3.8, 0.4, -3.8, 1], 0.6, '#8a8cab');
        V.ln(g, [3.8, 0.4, 3.8, 1], 0.6, '#8a8cab');
        V.rr(g, -5.6, -0.6, 11.2, 1.1, 0.5, '#c84a4a');
        V.ln(g, [-5, -0.5, 5, -0.5], 0.5, '#111111');
        g.restore();
        V.el(g, 1.2, -0.8, 0.8, 0.8, '#ffffff');
        V.el(g, 8.8, -0.8, 0.8, 0.8, '#ffffff');
        V.ln(g, [4.4, -10 + cr, 3.6, -6 + cr * 0.5, 3.4, -3.2], 1.7, '#2a2a50');
        V.ln(g, [2.8, -2.9, 4.6, -2.9], 0.8, '#ffffff');
        const fx = 6.8 + ka * 3.6,
          fy = -3.2 + ka * 2.1;
        V.ln(g, [5.6, -10 + cr, 6.4 + ka * 2.2, -6 + ka * 0.4, fx, fy], 1.7, '#2a2a50');
        V.ln(g, [fx - 0.9, fy + 0.3, fx + 0.9, fy + 0.3], 0.8, '#ffffff');
        V.rr(g, 2.4, -17 + cr, 5.6, 7.6, 1.6, c);
        V.ln(g, [5.2, -16.4 + cr, 5.2, -10 + cr], 0.5, '#2a2a50');
        V.ln(g, [3, -15.6 + cr, 0, -13.8 + cr + sw], 1.1, c);
        V.ln(g, [7.4, -15.6 + cr, 10.4, -13.8 + cr - sw], 1.1, c);
        V.el(g, 5, -19.8 + cr, 2.1, 2.2, '#c98a5a');
        V.el(g, 5.2, -21 + cr, 2.3, 1.4, '#ffd25f');
        V.ln(g, [3, -20.2 + cr, 7.4, -20.2 + cr], 0.5, '#c84a4a');
        V.el(g, 5.8 + pp, -22.6 + cr - Math.abs(pp) * 0.2, 0.85, 0.85, '#ff5f5f');
        V.el(g, 3.6, -19.6 + cr, 0.35, 0.35, '#111111');
      }),
      X,
      Y,
    );
  },
  // a tourist with backpack and scarf, the selfie stick up, weight shifting from foot to foot
  tourist(o, X, Y) {
    const sw = Math.sin(t * 1.8 + o.ph) * 1.6,
      sh = Math.sin(t * 0.9 + o.ph) * 0.4,
      st_ = Math.max(0, Math.sin(t * 0.9 + o.ph * 2)) * 0.6,
      c = o.c,
      pp = o.pom || 0;
    litDraw(
      live(o, 28, 35, 15, 31, o.pal, (g) => {
        V.ln(g, [2 + sh * 0.3, -8, 2, -0.6], 1.7, '#2a2a50');
        V.ln(g, [4.6 + sh * 0.3, -8, 4.8, -0.6 + st_ * -1], 1.7, '#2a2a50');
        V.ln(g, [1.2, -0.3, 2.6, -0.3], 0.7, '#111111');
        V.ln(g, [4, -0.3 - st_, 5.4, -0.3 - st_], 0.7, '#111111');
        g.save();
        g.translate(sh, 0);
        V.rr(g, 5.6, -16, 2.8, 6.4, 1, '#3a3d4e');
        V.rr(g, -0.4, -16.4, 7.8, 9, 2, c);
        V.ln(g, [5.2, -16, 5.6, -9.4], 0.6, '#3a3d4e');
        V.rr(g, 0.6, -16.8, 5.6, 1.6, 0.7, '#d8343a');
        V.ln(g, [4.6, -15.6, 5, -13.2], 0.7, '#d8343a');
        g.save();
        g.translate(3.4, -19.2);
        g.rotate(sw * 0.04);
        V.el(g, 0, 0, 2.6, 2.7, SKIN);
        V.el(g, 0, -1.8, 2.8, 1.7, '#d8343a');
        V.ln(g, [-2.6, -1, 2.6, -1], 0.6, '#f2f2f2');
        V.el(g, pp * 0.6, -3.8, 1, 1, '#f2f2f2');
        V.el(g, -1.6, -0.2, 0.4, 0.4, '#111111');
        V.ln(g, [-1.6, 1.4, -0.4, 1.6], 0.45, '#d8343a');
        g.restore();
        V.ln(g, [0.4, -15.4, -1.4, -17], 1.1, c);
        V.ln(g, [-1.4, -17, -10.4, -26 + sw], 0.5, '#8a8cab');
        V.rr(g, -12.2, -28 + sw, 2.6, 3.8, 0.5, '#111111');
        V.rr(g, -11.8, -27.4 + sw, 1.8, 2.6, 0.3, '#9ad0ff');
        g.restore();
      }),
      X,
      Y,
    );
    // the phone's flash now and then (not in the calm picture)
    if (!calm && (t + o.ph) % 2.4 < 0.12) glowAt(X - 10, Y - 26, 32, 0.8);
  },
};
const LVUPD = {
  katze(o, dt) {
    spring(o, 'tail', Math.sin(t * 2.2 + o.ph) * 0.8 + Math.sin(t * 5.3 + o.ph) * 0.25, 40, 4, dt);
  },
  kaninchen(o, dt) {
    const vy = (o.fy - (o.lfy || 0)) / Math.max(dt, 1e-3);
    o.lfy = o.fy;
    spring(o, 'sq', o.fy > -1 ? 1 : Math.max(-1, vy / 60), 120, 10, dt);
    spring(o, 'ear', Math.max(-0.8, Math.min(0.8, vy / 90)), 60, 5, dt);
  },
  rad(o, dt) {
    o.crank = (o.crank || 0) + dt * 13;
  },
  skater(o, dt) {
    spring(o, 'pom', Math.sin(t * 6 + o.ph * 4) * 1.2, 50, 3, dt);
  },
  tourist(o, dt) {
    spring(o, 'pom', Math.sin(t * 1.8 + o.ph) * 1.4, 40, 3, dt);
  },
};
// one palette per kind and colour, shared, so its colour cache fills only once
const LVPAL = { rad: PRAD, skater: PSKATER, tourist: PTOURIST },
  LVPC = {};
for (const k in LV) {
  const ob = OB[k],
    ou = ob.upd,
    oi = ob.init;
  ob.init = function (o) {
    oi && oi(o);
    if (o.ph == null) o.ph = rnd() * 6;
    if (LVPAL[k]) o.pal = LVPC[k + o.c] || (LVPC[k + o.c] = LVPAL[k](o.c));
  };
  ob.upd = function (o, dt) {
    ou && ou(o, dt);
    LVUPD[k] && LVUPD[k](o, dt);
  };
  ob.draw = function (X, Y, o) {
    // the cyclist's lamp lights the street ahead
    if (k === 'rad') {
      xl(X + 2, Y - 9, 16, 1.6, 'bike');
      xl(X + 15, Y - 8, 8, 1.6, 'bcn');
      x.fillStyle = 'rgba(255,240,190,.13)';
      x.beginPath();
      x.moveTo(X + 2, Y - 9);
      x.lineTo(X - 30, Y - 14);
      x.lineTo(X - 30, Y - 2);
      x.fill();
    }
    LV[k](o, X, Y);
  };
}
