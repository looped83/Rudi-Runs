/*
 * Rudi Runs – the traffic on the road in front (portrait and tall desktop windows, see ROAD): small car, saloon, van, taxi and the
 * double-decker bus, each drawn once into its own canvas at the road's scale and kept.
 */
'use strict';
/* ---------- road traffic ---------- */
// body colours of the cars (the taxi is always ivory, the bus yellow)
const CARC = ['#9fc3d8', '#e9dcc0', '#c84a4a', '#4f6f9a', '#5f8a6a'],
  TAXI = '#efe3b0',
  BUSC = '#f5c400';
// the outline P (x, y pairs from the front on the road) as the current path
function carPath(X, Y, P) {
  x.beginPath();
  x.moveTo(X + P[0], Y + P[1]);
  for (let i = 2; i < P.length; i += 2) x.lineTo(X + P[i], Y + P[i + 1]);
  x.closePath();
}
// a body: dark outline with a soft edge (as spr), filled with c, then clipped to it for the
// shading that follows; the caller ends with x.restore()
function carShell(X, Y, P, c) {
  carPath(X, Y, P);
  x.lineJoin = 'round';
  x.strokeStyle = C.k;
  x.globalAlpha = 0.4;
  x.lineWidth = 2;
  x.stroke();
  x.globalAlpha = 1;
  x.lineWidth = 1;
  x.stroke();
  x.fillStyle = c;
  x.fill();
  x.save();
  x.clip();
}
// a tinted window of outline P (top at y0, bottom at y1): dark at the bottom, the sky mirrored
// at the top, a slanted glint across at gx
function carGlass(X, Y, P, y0, y1, gx) {
  carPath(X, Y, P);
  x.save();
  x.clip();
  const h = y1 - y0;
  rect(X - 1, Y + y0, 60, h, '#26344f');
  rect(X - 1, Y + y0, 60, h * 0.55, '#4b6a98');
  rect(X - 1, Y + y0, 60, 0.6, '#9ad0ff');
  if (gx) {
    x.strokeStyle = 'rgba(220,240,255,.75)';
    x.lineWidth = 0.6;
    x.beginPath();
    x.moveTo(X + gx, Y + y1);
    x.lineTo(X + gx + h * 0.7, Y + y0);
    x.moveTo(X + gx + 1.3, Y + y1);
    x.lineTo(X + gx + 1.3 + h * 0.4, Y + y1 - h * 0.6);
    x.stroke();
  }
  x.restore();
}
function carDisc(a, b, r, c) {
  x.fillStyle = c;
  x.beginPath();
  x.arc(a, b, r, 0, 7);
  x.fill();
}
// a wheel in its dark arch: tyre, rim lit from above, hub; centre (cx, Y - r), radius r
function carWheel(X, Y, cx, r) {
  const a = X + cx,
    b = Y - r;
  x.fillStyle = '#121318';
  x.beginPath();
  x.arc(a, b, r + 1, Math.PI, 0);
  x.fill();
  carDisc(a, b, r, '#1b1b22');
  carDisc(a, b, r * 0.62, '#5e6474');
  carDisc(a, b - 0.25, r * 0.55, '#9aa0b0');
  carDisc(a, b, r * 0.32, '#6c7282');
  carDisc(a - 0.2, b - 0.2, r * 0.14, '#e8ecf4');
}
// lights and bumpers shared by car and van: headlight at yh, tail light at yt (height th)
function carLights(X, Y, L, yh, yt, th, bh) {
  rect(X, Y + yh, 2, 1.5, '#fff6c0');
  rect(X, Y + yh, 0.6, 0.6, '#ffffff');
  rect(X, Y + yh + 2, 1, 0.6, '#ffa53a');
  rect(X + L - 1, Y + yt, 1, th, '#ff4a3a');
  rect(X + L - 1, Y + yt, 0.5, 0.6, '#ffb0a0');
  rect(X - 0.5, Y - 3 - bh, 3, bh, '#3a3c46');
  rect(X + L - 2.5, Y - 3 - bh, 3, bh, '#3a3c46');
  rect(X - 0.5, Y - 3 - bh, 3, 0.5, '#5c5f6c');
}
// the small car (hatchback, k 0) and the saloon (k 1, also the taxi): facing left, (X, Y) the
// front on the road
const CAR_P = [
    [
      0, -3.5, 0, -7, 1, -8.3, 7.5, -9, 11, -12.6, 12.5, -13.3, 21, -13.3, 22.6, -12.6, 25.6, -9.2,
      27, -7.6, 27, -3.5,
    ],
    [
      0, -3.5, 0, -7.2, 1, -8.4, 8.5, -9, 12, -12.6, 13.5, -13.3, 21.5, -13.3, 23, -12.6, 25.5,
      -9.2, 31, -8.8, 32, -7.6, 32, -3.5,
    ],
  ],
  CAR_W = [
    [8.9, -9.3, 11.5, -12.4, 15.8, -12.4, 15.8, -9.3],
    [16.8, -12.4, 21.6, -12.4, 24.4, -9.3, 16.8, -9.3],
    [9.9, -9.3, 12.5, -12.4, 17, -12.4, 17, -9.3],
    [18, -12.4, 22.6, -12.4, 24.6, -9.3, 18, -9.3],
  ];
function carAuto(X, Y, c, k, taxi) {
  const L = k ? 32 : 27,
    d = k ? 1 : 0, // the saloon's cabin sits one further back
    bd = shade(c, -0.35);
  carShell(X, Y, CAR_P[k], c);
  rect(X, Y - 13.5, L, 0.7, shade(c, 0.4));
  rect(X, Y - 9.1, L, 0.6, shade(c, 0.3));
  rect(X, Y - 6.2, L, 0.5, shade(c, -0.15));
  rect(X, Y - 5.7, L, 2.2, shade(c, -0.08));
  rect(X, Y - 4.2, L, 0.7, shade(c, -0.4));
  rect(X + L - 0.8, Y - 14, 0.8, 11, shade(c, -0.18));
  x.restore();
  carGlass(X, Y, CAR_W[k * 2], -12.4, -9.3, 12 + d);
  carGlass(X, Y, CAR_W[k * 2 + 1], -12.4, -9.3, 18 + d);
  // door seams with handles, the mirror
  rect(X + 8.5 + d, Y - 8.8, 0.5, 4.6, bd);
  rect(X + 16.1 + d, Y - 12.6, 0.6, 8.4, bd);
  rect(X + (k ? 24.5 : 25), Y - 8.8, 0.5, 4.6, bd);
  rect(X + 13 + d, Y - 8, 1.6, 0.5, shade(c, 0.5));
  rect(X + 20 + d, Y - 8, 1.6, 0.5, shade(c, 0.5));
  rect(X + 8 + d, Y - 10, 1.6, 1.1, shade(c, -0.3));
  carLights(X, Y, L, -7.5, -7.8, 2, 1.5);
  carWheel(X, Y, 5.5, 2.5);
  carWheel(X, Y, L - 5.5, 2.5);
  // snow on the roof
  rect(X + 12.5 + d, Y - 14.2, 8.5, 1, SN);
  rect(X + 11.6 + d, Y - 13.7, 1, 0.5, SN);
  if (taxi) {
    rect(X + 14, Y - 16, 5.5, 1.8, '#1d1f28');
    rect(X + 14.5, Y - 16, 4.5, 1.3, '#ffe27a');
    rect(X + 15, Y - 15.3, 3.5, 0.5, '#8a6e1c');
  } else if (k) rect(X + 22, Y - 16.5, 0.5, 3.3, '#2a2c36');
}
// the van: short bonnet, a tall box with a sliding door and a stripe in colour c
function carVan(X, Y, c) {
  const B = '#e4e8ee',
    L = 36,
    bd = shade(B, -0.3);
  carShell(
    X,
    Y,
    [0, -3.5, 0, -8, 1, -9.2, 4.5, -10, 7, -16.6, 8.2, -17.5, 35, -17.5, 36, -16.5, 36, -3.5],
    B,
  );
  rect(X, Y - 17.6, L, 0.7, '#ffffff');
  rect(X, Y - 6, L, 2.5, shade(B, -0.1));
  rect(X, Y - 4.2, L, 0.7, shade(B, -0.45));
  rect(X + L - 0.8, Y - 18, 0.8, 15, shade(B, -0.18));
  x.restore();
  carGlass(X, Y, [5.4, -10.4, 7.8, -16.3, 13.2, -16.3, 13.2, -10.4], -16.3, -10.4, 9);
  // sliding door, cargo doors at the back, the stripe and the badge
  rect(X + 14, Y - 16.8, 0.5, 13, bd);
  rect(X + 25, Y - 16.8, 0.5, 13, bd);
  rect(X + 14.5, Y - 15.8, 10.5, 0.5, shade(B, -0.15));
  rect(X + 1, Y - 8.5, L - 2, 1.6, c);
  rect(X + 1, Y - 6.9, L - 2, 0.5, shade(c, -0.35));
  rect(X + 27.5, Y - 14.5, 6, 2.2, c);
  rect(X + 28, Y - 14, 5, 1, shade(c, 0.4));
  rect(X + 11.5, Y - 10, 1.6, 0.5, '#5c5f6c');
  rect(X + 22.5, Y - 10, 1.6, 0.5, '#5c5f6c');
  rect(X + 5.6, Y - 11.5, 1.6, 1.1, '#3a3c46');
  carLights(X, Y, L, -8.8, -10, 3, 2);
  carWheel(X, Y, 6, 2.6);
  carWheel(X, Y, L - 6.5, 2.6);
  rect(X + 8.5, Y - 18.4, L - 9, 1, SN);
  rect(X + 7.4, Y - 17.8, 1, 0.5, SN);
}
// the double-decker: two rows of lit windows with passengers, two doors, the line on its board
function carBus(X, Y) {
  const c = BUSC,
    L = 46;
  carShell(X, Y, [0, -3.5, 0, -19.6, 0.8, -20.6, 45, -20.6, 46, -19.6, 46, -3.5], c);
  rect(X, Y - 20.7, L, 0.7, shade(c, 0.45));
  rect(X + L - 0.8, Y - 21, 0.8, 18, shade(c, -0.2));
  x.restore();
  // window bands, the windscreens at the front
  rect(X + 2.5, Y - 17.5, L - 4, 5, '#1d1f28');
  rect(X + 2.5, Y - 11, L - 4, 4.5, '#1d1f28');
  carGlass(X, Y, [0, -17.5, 2.2, -17.5, 2.2, -12.5, 0, -12.5], -17.5, -12.5, 0);
  carGlass(X, Y, [0, -11, 2.2, -11, 2.2, -6, 0, -6], -11, -6, 0);
  for (let i = 0; i < 8; i++) {
    const a = X + 3 + i * 5.2;
    rect(a, Y - 17, 4.5, 4, '#ffe9a8');
    rect(a, Y - 17, 4.5, 1, '#fff6d6');
    // passengers: a head and shoulders in some of the windows (fixed pattern)
    if ((i * 5 + 3) % 7 < 3) {
      rect(a + 1.5, Y - 15.5, 1.5, 1.5, '#3a2f3e');
      rect(a + 1, Y - 14, 2.5, 1, '#3a2f3e');
    }
    rect(a + 3.5, Y - 16.5, 0.5, 1.5, '#ffffff');
    if (i === 1 || i === 5) continue; // the doors below
    rect(a, Y - 10.5, 4.5, 3.5, '#ffe9a8');
    rect(a, Y - 10.5, 4.5, 1, '#fff6d6');
    if ((i * 3 + 1) % 5 < 2) {
      rect(a + 1.5, Y - 9.5, 1.5, 1.5, '#3a2f3e');
      rect(a + 1, Y - 8, 2.5, 1, '#3a2f3e');
    }
  }
  // doors: glass in two leaves down to the step
  for (const d of [8, 28.8]) {
    rect(X + d - 0.5, Y - 11, 5.5, 8, '#1d1f28');
    rect(X + d, Y - 10.5, 4.5, 7, '#7fa8d8');
    rect(X + d, Y - 10.5, 4.5, 2.5, '#b8d6f4');
    rect(X + d + 2, Y - 10.5, 0.5, 7, '#1d1f28');
  }
  // the line between the decks, the skirt, lights, mirror
  rect(X + 1, Y - 12.3, L - 2, 0.8, shade(c, -0.22));
  rect(X, Y - 5, L, 2, '#2a2b33');
  rect(X, Y - 5, L, 0.5, '#4a4c58');
  rect(X, Y - 5.5, 1.5, 1, '#fff6c0');
  rect(X + L - 1, Y - 9, 1, 3, '#ff4a3a');
  rect(X + L - 1, Y - 9, 0.5, 0.5, '#ffb0a0');
  rect(X - 1.5, Y - 12, 1.5, 0.5, '#2a2b33');
  rect(X - 1.5, Y - 12, 0.5, 2, '#2a2b33');
  carWheel(X, Y, 7, 2.8);
  carWheel(X, Y, L - 8, 2.8);
  // the board with the line above the windscreen, snow on the roof
  rect(X + 1, Y - 19.5, 11, 2, '#14163a');
  pxText(x, 'M29', X + 2.5, Y - 19.25, '#ff9a2e', 0.5);
  rect(X + 13, Y - 21.5, 8, 1.5, shade(c, -0.15));
  rect(X, Y - 21, L, 1, SN);
}
// kinds: [length, height, draw]; 4 is the bus
const CAR_T = [
  [27, 15, (X, Y, c) => carAuto(X, Y, c, 0)],
  [32, 17, (X, Y, c) => carAuto(X, Y, c, 1)],
  [36, 19, (X, Y, c) => carVan(X, Y, c)],
  [32, 17, (X, Y) => carAuto(X, Y, TAXI, 1, 1)],
  [46, 22, (X, Y) => carBus(X, Y)],
];
// the sprite of kind k in colour ci, drawn at K device pixels per game pixel (the road's scale
// on this screen; a new scale after a resize starts the cache again). A few canvases in all
const CAR_SP = new Map();
let carK = 0;
function carSprite(k, ci, K) {
  if (K !== carK) {
    CAR_SP.clear();
    carK = K;
  }
  const key = k * 8 + (k > 2 ? 0 : ci);
  let c = CAR_SP.get(key);
  if (c) return c;
  const [L, h, f] = CAR_T[k],
    ax = 3,
    ay = h + 2;
  c = document.createElement('canvas');
  c.width = Math.ceil((L + 6) * K);
  c.height = Math.ceil((h + 3) * K);
  Object.assign(c, { lw: c.width / K, lh: c.height / K, ax, ay });
  const g = c.getContext('2d');
  g.scale(K, K);
  onCanvas(g, null, () => f(ax, ay, CARC[ci]));
  CAR_SP.set(key, c);
  return c;
}
