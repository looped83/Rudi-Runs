/*
 * Rudi Runs – street life: walkers and dogs, charm meter and decorations.
 */
'use strict';
const WPAL = [
  '#5a2a3a',
  '#1f3a6a',
  '#e8e0c0',
  '#8a7a5a',
  '#c8c0a0',
  '#2a2a50',
  '#1c1b3e',
  '#e8b177',
  '#c98a5a',
  '#8a5a3a',
  '#d8343a',
  '#2f8f7a',
  '#ffd25f',
  '#5fd3ff',
  '#ff5fa2',
  '#a07fc0',
  '#f2f2f2',
  '#3a3d4e',
  '#6a4a3a',
  '#111111',
  '#c8c4bc',
  '#e8ecff',
  '#7a7c9a',
  '#2f5a46',
  '#1f3e30',
  '#3e1c2a',
  '#272a38',
  '#4a3226',
  '#16284a',
  '#a02428',
  '#c8a040',
  '#3a9ac0',
  '#c04080',
];
// coat or shirt → the darker shade of its sleeves, so an arm reads against the body
const WSH = {
  '#2a2a50': '#1c1b3e',
  '#5a2a3a': '#3e1c2a',
  '#2f5a46': '#1f3e30',
  '#3a3d4e': '#272a38',
  '#6a4a3a': '#4a3226',
  '#1f3a6a': '#16284a',
  '#d8343a': '#a02428',
  '#ffd25f': '#c8a040',
  '#5fd3ff': '#3a9ac0',
  '#ff5fa2': '#c04080',
  '#f2f2f2': '#c8c4bc',
};
// dogs: fur, far legs, ear
const DOGC = [
  ['#e8e0c0', '#c8c0a0', '#8a7a5a'],
  ['#8a5a3a', '#6a4a3a', '#4a3226'],
  ['#3a3d4e', '#272a38', '#272a38'],
  ['#f2f2f2', '#c8c4bc', '#6a4a3a'],
];
let gpig = null,
  wind = 8,
  gust = 0;
// the passers-by of zone zi (absolute, so every lap has its own): fixed by zi and the time, so
// the next zone's walkers can show before it begins (level change). Sets near zi are kept
const WSC = new Map();
function walkSet(zi) {
  let ws = WSC.get(zi);
  if (ws) return ws;
  const z = zi % NZ,
    n = zone(z).walk || 0;
  ws = [];
  for (let i = 0; i < n; i++) {
    const r = (k) => (hsh(zi * 97 + i * 31 + k) % 1000) / 1000,
      jog = !!ZN[z].park && r(12) < 0.5,
      kid = r(11) < 0.15,
      dog = r(9) < 0.25,
      v = (r(2) < 0.5 ? -1 : 1) * (8 + r(3) * 10) * (jog ? 1.7 : 1),
      lw = dog ? 32 : 22;
    ws.push({
      x0: r(1) * (W + 80),
      v,
      // cycles per second: one cycle (two steps) covers a stride of 12 px (running 18), so a
      // foot on the ground keeps its place while the body walks over it
      f: Math.abs(v) / ((jog ? 18 : 12) * (kid ? 0.7 : 1)),
      coat: ['#2a2a50', '#5a2a3a', '#2f5a46', '#3a3d4e', '#6a4a3a', '#1f3a6a'][(r(4) * 6) | 0],
      acc: ['#d8343a', '#ffd25f', '#5fd3ff', '#ff5fa2', '#f2f2f2'][(r(5) * 5) | 0],
      skin: r(6) < 0.5 ? '#e8b177' : '#c98a5a',
      hat: (r(7) * 4) | 0,
      bag: !jog && r(8) < 0.3,
      dog,
      dc: DOGC[(r(14) * 4) | 0],
      umb: !jog && r(10) < 0.2,
      scf: !jog && r(15) < 0.4,
      kid,
      jog,
      ph: r(13),
      lw,
      ax: dog && v < 0 ? lw - 11 : 11,
      fr: [],
    });
  }
  for (const k of WSC.keys()) if (k < zi - 1 || k > zi + 1) WSC.delete(k);
  WSC.set(zi, ws);
  return ws;
}
// a new round or attract run: walkers are made anew for the current size
function mkWalkers() {
  WSC.clear();
}
const WFR = 12,
  TAU = Math.PI * 2;
// a two-bone limb from (ax, ay) to (fx, fy) with segments l1, l2, the joint bent to the front
// (k = -1) or the back (k = 1): the joint's position
function ikJoint(ax, ay, fx, fy, l1, l2, k) {
  const dx = fx - ax,
    dy = fy - ay,
    d = Math.max(0.01, Math.hypot(dx, dy)),
    b = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))),
    an = Math.atan2(dy, dx) + k * b;
  return [ax + l1 * Math.cos(an), ay + l1 * Math.sin(an)];
}
// a foot at cycle phase q: on the ground for the share be, sliding back by 2a; then lifted by
// up and set down in front again
function stepFoot(q, be, a, up) {
  if (q < be) return [a - (2 * a * q) / be, 0];
  const s = (q - be) / (1 - be);
  return [-a + a * (1 - Math.cos(Math.PI * s)), -up * Math.sin(Math.PI * s)];
}
// a walker at cycle phase p (0..1), facing +x before the flip: knees bend forward, the arms
// swing against the legs in a darker shade, hip and head rise and fall with the steps; a bag
// in hand swings behind, an umbrella sways. Returns the leash hand for the dog (unflipped)
function walkerVec(g, w, p) {
  const sc = w.kid ? 0.7 : 1,
    jog = w.jog,
    be = jog ? 0.34 : 0.6,
    a = ((jog ? 18 : 12) * be) / 2,
    hy = jog ? -8.9 + 0.55 * Math.cos(2 * TAU * (p - be / 2)) : -9.25 + 0.3 * Math.cos(2 * TAU * p),
    ln = jog ? 0.16 : 0.04,
    cl = Math.cos(ln),
    sl = Math.sin(ln),
    sh = WSH[jog ? w.acc : w.coat] || '#1c1b3e',
    c1 = Math.cos(TAU * p),
    A = jog ? 0.75 : 0.42,
    held = w.dog ? 1 : w.umb ? 2 : w.bag ? 3 : 0;
  g.scale((w.v > 0 ? 1 : -1) * sc, sc);
  const leg = (q, col) => {
    const [fx, fy] = stepFoot(q, be, a, jog ? 4.2 : 1.7),
      [kx, ky] = ikJoint(0, hy, fx, fy, 4.9, 4.9, -1);
    V.ln(g, [0, hy, kx, ky, fx, fy], 1.6, col);
    V.ln(g, [fx - 0.5, fy, fx + 1.1, fy], 1, '#111111');
  };
  // an arm from the shoulder: sw = angle from hanging straight down (forward > 0), bd = elbow;
  // the near arm (rim) gets a dark rim, so it reads against a coat of nearly the same shade
  let rim = 0;
  const arm = (sw, bd) => {
    const sx = 0.3 * cl + 6.6 * sl,
      sy = hy + 0.3 * sl - 6.6 * cl,
      ex = sx + 2.7 * Math.sin(sw),
      ey = sy + 2.7 * Math.cos(sw),
      hx = ex + 2.5 * Math.sin(sw + bd),
      hy2 = ey + 2.5 * Math.cos(sw + bd);
    if (rim) V.ln(g, [sx, sy, ex, ey, hx, hy2], 2, '#111111');
    V.ln(g, [sx, sy, ex, ey, hx, hy2], 1.2, sh);
    return [hx, hy2];
  };
  const free = (s) => arm(s * A * c1, jog ? 1.5 : 0.2 + Math.max(0, s * c1) * 0.3),
    umbArm = () => arm(0.35, 2.0);
  const far = w.umb && held !== 2 ? umbArm() : free(1);
  leg((p + 0.5) % 1, '#1c1b3e');
  leg(p, '#2a2a50');
  g.save();
  g.translate(0, hy);
  g.rotate(ln);
  if (jog) V.rr(g, -2.4, -7.6, 4.8, 8, 1.6, w.acc);
  else V.rr(g, -2.7, -7.8, 5.4, 10 + (w.hat === 2 ? 1 : 0), 1.6, w.coat);
  if (w.scf) {
    const f2 = Math.sin(2 * TAU * p + 1);
    V.ln(g, [-1.2, -8, -2.5, -7.3 + 0.3 * f2, -3 - 0.3 * f2, -6.3 + 0.5 * f2], 0.7, w.acc);
  }
  V.rr(g, -1.6, -8.6, 3.2, 1.2, 0.5, w.acc);
  V.el(g, 0.3, -10.4, 1.8, 1.9, w.skin);
  if (w.hat === 0) {
    V.el(g, 0.1, -11.6, 1.9, 1.1, w.acc);
    V.el(g, -0.4, -12.8, 0.7, 0.7, '#f2f2f2');
  } else if (w.hat === 1) V.el(g, 0, -11.8, 1.8, 0.9, '#3a3d4e');
  else if (w.hat === 3) V.el(g, -0.4, -11.2, 1.9, 1.4, '#6a4a3a');
  V.el(g, 1.2, -10.6, 0.3, 0.3, '#111111');
  if (w.bag && held !== 3) {
    // over the shoulder, bouncing a little after each step
    const b = 0.35 * Math.sin(2 * TAU * p - 1);
    V.ln(g, [0.4, -7.2, 1.6, -1.2 + b], 0.5, '#3a3d4e');
    V.rr(g, 0.4, -1.4 + b, 2.6, 2.8, 0.4, '#e8ecff');
  }
  g.restore();
  let hand;
  rim = 1;
  if (held === 1) hand = arm((jog ? 0.55 : 0.4) + 0.06 * c1, jog ? 0.9 : 0.25);
  else if (held === 2) hand = umbArm();
  else if (held === 3) {
    // a bag in hand: the arm swings less, the bag lags behind like a pendulum
    hand = arm(-0.45 * A * c1, 0.1);
    g.save();
    g.translate(hand[0], hand[1]);
    g.rotate(0.3 * Math.cos(TAU * p - 0.7));
    V.ln(g, [-0.6, 1, 0, -0.2, 0.6, 1], 0.5, '#3a3d4e');
    V.rr(g, -1.3, 0.8, 2.6, 3, 0.4, '#e8ecff');
    g.restore();
  } else free(-1);
  if (w.umb) {
    const [ux, uy] = held === 2 ? hand : far;
    V.ln(g, [ux, uy + 0.6, ux - 0.6, uy - 9], 0.5, '#3a3d4e');
    g.save();
    g.translate(ux - 0.6, uy - 9);
    g.rotate(0.08 + 0.05 * Math.sin(2 * TAU * p + 0.6));
    g.fillStyle = w.acc;
    g.beginPath();
    g.ellipse(0, 0, 5.2, 2.2, 0, Math.PI, 0);
    g.fill();
    V.el(g, 0, -2, 4.4, 0.6, '#e8ecff');
    V.ln(g, [0, -2.2, 0, -3], 0.5, '#3a3d4e');
    g.restore();
  }
  return hand && [hand[0] * sc, hand[1] * sc];
}
// the dog trots ahead on a sagging leash: diagonal leg pairs, whole trot cycles per walker cycle
// (so its paws stay put too), the body bobs twice a cycle, the tail wags
function dogVec(g, w, p, hand) {
  const L = (w.jog ? 18 : 12) * (w.kid ? 0.7 : 1),
    n = Math.max(1, Math.round(L / 6)),
    pd = (p * n) % 1,
    ad = L / n / 4,
    X0 = w.jog ? 12 : w.kid ? 8.5 : 10,
    by = 0.18 * Math.cos(2 * TAU * (pd - 0.25)),
    hb = 0.22 * Math.cos(2 * TAU * (pd - 0.32)),
    [fur, dk, ear] = w.dc;
  g.scale(w.v > 0 ? 1 : -1, 1);
  // front legs bend at the wrist (joint to the front), hind legs at the hock (to the back)
  const leg = (lx, q, col, k) => {
    const [fx, fy] = stepFoot(q, 0.5, ad, 1.1),
      ly = -3.4 + by,
      [jx, jy] = ikJoint(lx, ly, lx + fx, fy, 1.9, 1.9, k);
    V.ln(g, [lx, ly, jx, jy, lx + fx, fy], 0.9, col);
  };
  const tw = 0.8 + 0.4 * Math.sin(2 * TAU * pd),
    tx = X0 - 2.6,
    ty = -5 + by;
  V.ln(
    g,
    [
      tx,
      ty,
      tx - Math.cos(tw),
      ty - Math.sin(tw),
      tx - 1.7 * Math.cos(tw + 0.5),
      ty - 1.9 * Math.sin(tw + 0.5),
    ],
    0.8,
    fur,
  );
  leg(X0 + 2, (pd + 0.5) % 1, dk, -1);
  leg(X0 - 2.1, pd, dk, 1);
  V.el(g, X0, -4.3 + by, 3, 1.5, fur);
  leg(X0 + 2, pd, fur, -1);
  leg(X0 - 2.1, (pd + 0.5) % 1, fur, 1);
  V.ln(g, [X0 + 2.2, -4.6 + by, X0 + 3.4, -6 + hb], 1.6, fur);
  V.el(g, X0 + 3.8, -6.4 + hb, 1.5, 1.25, fur);
  V.el(g, X0 + 5, -6 + hb, 1, 0.7, fur);
  V.el(g, X0 + 5.9, -6.1 + hb, 0.35, 0.35, '#111111');
  V.el(g, X0 + 3.2, -6.9 + hb, 0.6, 1, ear);
  V.el(g, X0 + 4.3, -6.8 + hb, 0.25, 0.25, '#111111');
  V.ln(g, [X0 + 2.5, -4.9 + hb, X0 + 3.1, -5.9 + hb], 0.6, w.acc);
  if (hand) {
    const cx = X0 + 2.9,
      cy = -5.5 + hb;
    V.qc(
      g,
      hand[0],
      hand[1],
      (hand[0] + cx) / 2,
      (hand[1] + cy) / 2 + 1.8 + 0.4 * Math.sin(2 * TAU * p + 1),
      cx,
      cy,
      0.6,
      w.acc,
    );
  }
}
// the poses of zone zi's passers-by, pixelated in the background once its graphics are ready
// (zonePre), so a zone change builds none of them while it runs; a new set (mkWalkers) stops it
let wPre = null;
function walkPre(zi) {
  if (!ZC[zi % NZ] || (wPre && WSC.get(zi) === wPre)) return;
  const ws = (wPre = walkSet(zi));
  let i = 0;
  const tick = (dl) => {
    const t0 = performance.now();
    for (; i < ws.length * WFR; i++) {
      if (wPre !== ws || WSC.get(zi) !== ws) return;
      if (!idleMore(t0, dl)) return onIdle(tick);
      const w = ws[(i / WFR) | 0],
        k = i % WFR;
      w.fr[k] = w.fr[k] || walkFrame(w, k / WFR);
    }
  };
  onIdle(tick);
}
// one of the WFR poses of a walker, pixelated once and kept with it (11–16 KB)
function walkFrame(w, p) {
  return pixelize(
    w.lw,
    32,
    w.ax,
    29,
    WPAL,
    (g) => {
      const hand = walkerVec(g, w, p);
      if (w.dog) {
        g.setTransform(2, 0, 0, 2, w.ax * 2, 58);
        dogVec(g, w, p, hand);
      }
    },
    {},
  );
}
// during a level change the old zone's walkers fade out across the near seam, the new one's in
function drawWalkers(off) {
  if (zX) {
    const sn = seamX(0.6);
    drawWalk(walkSet(zX.ia), off, sn, -1);
    drawWalk(walkSet(zX.ib), off, sn, 1);
  } else drawWalk(walkSet(zIdx), off, 0, 0);
}
function drawWalk(ws, off, s, side) {
  const span = W + 80;
  for (const w of ws) {
    // the pose changes in WFR steps a cycle and the figure moves on with each step, so a foot
    // on the ground stays exactly where it was set down
    const q = Math.floor((t * w.f + w.ph) * WFR),
      ts = (q / WFR - w.ph) / w.f,
      sx = hp(((((w.x0 + ts * w.v - off * 0.6) % span) + span) % span) - 40),
      k = side ? (side > 0 ? seamW(sx, s) : 1 - seamW(sx, s)) : 1;
    if (sx < -24 || sx > W + 24 || k <= 0) continue;
    const i = ((q % WFR) + WFR) % WFR,
      c = w.fr[i] || (w.fr[i] = walkFrame(w, i / WFR));
    x.globalAlpha = k;
    litDraw(c, sx, G, 1);
    x.globalAlpha = 1;
  }
}
let friendT = 0;
function updCharm(dt) {
  if (thought) {
    thought.t -= dt;
    if (thought.t <= 0) thought = null;
  } else if ((thinkT -= dt) < 0) {
    thinkT = 12 + rnd() * 10;
    thought = { t: 2.2, k: ['treat', 'ball', 'herz', 'socke', 'mag'][(rnd() * 5) | 0] };
  }
  friendT = Math.max(0, friendT - dt);
  const span = W + 80;
  for (const w of walkSet(zIdx)) {
    if (!w.dog) continue;
    const sx = ((((w.x0 + t * w.v - (dist + dOff) * 0.6) % span) + span) % span) - 40;
    if (Math.abs(sx - (DX + 14)) < 22) {
      if (friendT <= 0) {
        pops.push({ x: DX + 8, y: dog.h - 30, txt: '♥', life: 0.9, c: '#ff6a8a' });
        sfx('near');
      }
      friendT = 1.2;
    }
  }
}
function updWorld(dt) {
  gust = Math.pow(Math.max(0, Math.sin(t * 0.21 + 1)), 8);
  wind = 8 + gust * 90 + Math.sin(t * 0.13) * 6;
  if (!gpig && rnd() < dt * 0.05 && !ZN[zIdx % NZ].park)
    gpig = { x: W + 30, n: 3 + ((rnd() * 3) | 0), fly: 0, ph: rnd() * 6 };
  if (gpig) {
    gpig.x -= spd * dt;
    if (!gpig.fly && gpig.x < DX + 70) gpig.fly = 0.001;
    if (gpig.fly) gpig.fly += dt;
    if (gpig.x < -60 || gpig.fly > 2.5) gpig = null;
  }
}
// snowmen and the fox are scenery: they stand on the pavement with the passers-by, move with
// them (parallax 0.6) and get the same dark wash, so nobody takes them for something to jump
let decos = [],
  nextDeco = 600,
  fox = null;
const DECO_C = ['#d8343a', '#2f8f7a', '#5fd3ff', '#ffd25f'],
  DECO_SP = {};
// a sprite is drawn once into its own canvas (2 device pixels per game pixel) and kept
function decoSprite(key, lw, lh, ax, ay, fn) {
  let c = DECO_SP[key];
  if (c) return c;
  c = DECO_SP[key] = document.createElement('canvas');
  c.width = lw * 2;
  c.height = lh * 2;
  Object.assign(c, { lw, lh, ax, ay });
  const g = c.getContext('2d');
  g.scale(2, 2);
  onCanvas(g, null, () => fn(ax, ay));
  return c;
}
function snowmanSp(X, Y, c) {
  spr(X, Y, [
    [1, -6, 8, 6, '#eef2ff'],
    [2, -10.5, 6, 5, '#eef2ff'],
    [3, -14, 4, 4, '#eef2ff'],
  ]);
  rect(X + 4, Y - 12.5, 0.5, 0.5, '#111');
  rect(X + 5.5, Y - 12.5, 0.5, 0.5, '#111');
  rect(X + 6.5, Y - 11.5, 2, 0.5, '#f07f1d');
  rect(X + 6.5, Y - 11, 1, 0.5, '#d86010');
  rect(X + 2.5, Y - 10, 5, 1, c);
  rect(X + 6, Y - 10, 1, 3, c);
  rect(X + 3, Y - 15, 4, 1.5, '#14163a');
  rect(X + 2.5, Y - 14, 5, 0.5, '#14163a');
  rect(X + 4.5, Y - 8.5, 0.5, 0.5, '#111');
  rect(X + 4.5, Y - 7, 0.5, 0.5, '#111');
  rect(X + 4.5, Y - 4.5, 0.5, 0.5, '#111');
  rect(X - 1, Y - 9, 2, 0.5, '#5a3a2a');
  rect(X + 9, Y - 9.5, 2, 0.5, '#5a3a2a');
  rect(X + 10.5, Y - 10.5, 0.5, 1, '#5a3a2a');
}
function foxSp(X, Y, f) {
  spr(X, Y, [
    [1, -4, 6, 2.5, '#d86a2a'],
    [-1.5, -5, 3, 2.5, '#d86a2a'],
    [6.5, -4.5, 4, 1.5, '#d86a2a'],
  ]);
  rect(X - 2.5, Y - 4, 1, 0.5, '#111');
  rect(X - 1, Y - 6, 0.5, 1, '#d86a2a');
  rect(X + 0.5, Y - 6, 0.5, 1, '#d86a2a');
  rect(X + 9.5, Y - 4.5, 1, 1.5, '#f4f0e8');
  rect(X - 1, Y - 3, 1.5, 0.5, '#f4f0e8');
  rect(X + 1.5 + (f ? 0.5 : 0), Y - 1.5, 0.5, 1.5, '#3a2010');
  rect(X + 5.5 - (f ? 0.5 : 0), Y - 1.5, 0.5, 1.5, '#3a2010');
}
function updDecos(dt) {
  if (dist > nextDeco) {
    nextDeco = dist + 500 + rnd() * 900;
    decos.push({ x: W + 20, c: (rnd() * DECO_C.length) | 0 });
  }
  for (const d of decos) d.x -= spd * 0.6 * dt;
  prune(decos, (d) => d.x > -30);
  if (!fox && ZN[zIdx % NZ].fox && rnd() < dt * 0.04) fox = { x: W + 20, v: 30 + rnd() * 20 };
  if (fox) {
    fox.x -= (spd * 0.6 + fox.v) * dt;
    if (fox.x < -30) fox = null;
  }
}
function drawDecos() {
  for (const d of decos)
    litDraw(
      decoSprite('sm' + d.c, 16, 20, 3, 18, (X, Y) => snowmanSp(X, Y, DECO_C[d.c])),
      hp(d.x),
      G,
      1,
    );
  if (fox) {
    const f = ((t * 10) | 0) % 2;
    litDraw(
      decoSprite('fox' + f, 16, 10, 4, 8, (X, Y) => foxSp(X, Y, f)),
      hp(fox.x),
      G,
      1,
    );
  }
}
function drawGPig() {
  if (!gpig) return;
  for (let i = 0; i < gpig.n; i++) {
    const px = hp(gpig.x + i * 7 + (i % 2) * 2),
      f = gpig.fly;
    if (!f) {
      const peck = Math.sin(t * 5 + i * 1.7 + gpig.ph) > 0.3;
      rect(px, G - 3.5, 4, 2, '#8b8fa3');
      rect(px + 3.5, G - 4, 0.5, 2, '#6b6f85');
      rect(px - 1, peck ? G - 2.5 : G - 4.5, 1.5, 1.5, '#9aa0b6');
      rect(px - 1.5, peck ? G - 1.5 : G - 3.5, 0.5, 0.5, '#e8b177');
      rect(px + 0.5, G - 1.5, 0.5, 1, '#d88a8a');
      rect(px + 2, G - 1.5, 0.5, 1, '#d88a8a');
      rect(px, G - 3, 1, 0.5, '#6fa58f');
    } else {
      const fx = px + f * f * 40 * (1 + i * 0.2),
        fy = G - 4 - f * 30 * (1 + i * 0.15),
        w = ((t * 20 + i) | 0) % 2;
      x.globalAlpha = Math.max(0, 1 - f / 2.2);
      rect(fx, fy, 4, 1.5, '#8b8fa3');
      rect(fx + 1, w ? fy - 1.5 : fy + 1, 2.5, 1.5, '#6b6f85');
      rect(fx - 1, fy - 0.5, 1.5, 1.5, '#9aa0b6');
      x.globalAlpha = 1;
    }
  }
}
