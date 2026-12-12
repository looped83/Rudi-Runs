/*
 * Rudi Runs – Rudi: vector rig, trot and jump animation, outfits and the live sprite.
 */
'use strict';
/* ---------- Rudi ---------- */
let chompT = 0;
/* ---------- Rudi rig ---------- */
const RC = {
  Q: '#a85e2e',
  P: '#e6a868',
  F: '#c97a3c',
  D: '#8c4a22',
  S: '#7a3e1c',
  L: '#e0a868',
  B: '#ecc48e',
  N: '#1a100c',
  E: '#120b06',
  W: '#ffffff',
  R: '#d8343a',
  G: '#ffd27a',
  M: '#3a0a0a',
  T: '#ff7a8a',
  K: '#7a1a20',
};
const RPAL = Object.values(RC);
// legs: shoulder/hip in body space [near fore, far fore, near hind, far hind], bone lengths
// (upper, middle, paw bone) of a fore and a hind leg, widths per leg (at shoulder/hip, elbow/
// stifle, carpus/hock, paw) and colours (upper, middle, paw bone, paw, pads, outline). The far
// legs are darker, the near ones outlined, so all four read apart
const LEG_A = [
    [3.9, 2.7],
    [6.7, 2.2],
    [-5.5, 2.5],
    [-3.3, 2.1],
  ],
  LEG_F = [2.6, 3.2, 1.6],
  LEG_H = [2.9, 3, 2.3],
  LEG_W = [
    [2.6, 2, 1.6, 1.4],
    [2.3, 1.8, 1.4, 1.3],
    [4.2, 3, 2.1, 1.7],
    [3.4, 2.6, 1.9, 1.5],
  ],
  LEG_FAR = [RC.D, RC.D, RC.D, RC.Q, RC.S, ''],
  LEG_NEAR = [RC.F, RC.F, RC.L, RC.B, RC.S, RC.S];
// shoulder/hip of leg i in rig space; the hips move in when the back flexes
function legAnc(by, ba, fx, i) {
  const a = LEG_A[i];
  return rot(10, by, ba, a[0] - (i > 1 ? fx * 0.45 : 0), a[1]);
}
// a leg in three bones: shoulder/hip -> elbow/stifle -> carpus/hock -> paw. p = [paw x, paw y,
// angle of the paw bone, roll of the paw]; when the paw rolls over, its pads show
function leg3(g, ax, ay, L, hind, p, wd, cs) {
  let px = p[0],
    py = Math.min(0, p[1]);
  const sa = Math.sin(p[2]),
    ca = Math.cos(p[2]);
  let jx = px - L[2] * sa,
    jy = py - L[2] * ca;
  const d = Math.hypot(jx - ax, jy - ay) || 0.01,
    reach = L[0] + L[1] - 0.05;
  if (d > reach) {
    jx = ax + ((jx - ax) * reach) / d;
    jy = ay + ((jy - ay) * reach) / d;
    px = jx + L[2] * sa;
    py = jy + L[2] * ca;
  }
  const kn = ik(ax, ay, jx, jy, L[0], L[1], hind ? -1 : 1),
    tx = Math.cos(p[3]),
    ty = Math.sin(p[3]),
    cx = px + tx * 0.55 + ty * 0.35,
    cy = py + ty * 0.55 - tx * 0.35,
    o = cs[5];
  if (o) {
    V.tp(g, kn[0], kn[1], jx, jy, wd[1] + 1, wd[2] + 1, o);
    V.tp(g, jx, jy, px, py, wd[2] + 1, wd[3] + 1, o);
    V.el(g, cx, cy, 1.9, 1.3, o, p[3]);
  }
  V.tp(g, ax, ay, kn[0], kn[1], wd[0], wd[1], cs[0]);
  V.tp(g, kn[0], kn[1], jx, jy, wd[1], wd[2], cs[1]);
  V.tp(g, jx, jy, px, py, wd[2], wd[3], cs[2]);
  V.el(g, cx, cy, 1.4, 0.8, cs[3], p[3]);
  if (tx < -0.3) V.el(g, cx - ty * 0.45, cy + tx * 0.45, 0.6, 0.35, cs[4], p[3]);
}
function rot(cx, cy, a, px, py) {
  return [cx + px * Math.cos(a) - py * Math.sin(a), cy + px * Math.sin(a) + py * Math.cos(a)];
}
function rudiHead(g, hx, hy, ha, earA, jaw, lid, tongue, beard) {
  g.save();
  g.translate(hx, hy);
  g.rotate(ha);
  V.rr(g, -3.6, -3.3, 7, 6.6, 2.9, RC.F);
  g.save();
  g.translate(-2.2, -3);
  g.rotate(earA);
  V.po(g, [-0.6, 0, 3.1, -0.6, 2.6, 2.7, 0.4, 2.1], RC.D);
  V.po(g, [0.2, 0.2, 2.4, -0.2, 2, 1.4], RC.S);
  g.restore();
  V.rr(g, 2.3, -0.7, 3.8, 3.2, 1.3, RC.F);
  V.rr(g, 2.4, -0.9, 3.4, 0.9, 0.45, RC.S);
  const j = jaw * 1.1;
  if (j > 0.15) {
    V.rr(g, 2.5, 1.3, 3.6, 0.4 + j, 0.4, RC.M);
  }
  if (tongue > 0.1) V.rr(g, 3.8, 1.7 + j * 0.5, 1.3, 0.6 + tongue * 1.7, 0.6, RC.T);
  g.save();
  g.translate(0, j);
  g.rotate(j * 0.08);
  V.rr(g, 1.9, 1.7, 4.3, 2.4, 1.1, RC.B);
  for (const sx of [2.5, 3.6, 4.7, 5.7]) V.ln(g, [sx, 3.8, sx - 0.3 + beard, 4.9], 0.55, RC.B);
  g.restore();
  V.rr(g, 5.4, -0.9, 1.6, 1.6, 0.55, RC.N);
  V.el(g, 5.9, -0.6, 0.35, 0.3, '#7a6a6a');
  if (lid > 0.5) V.rr(g, 0.9, -1.4, 1.8, 0.6, 0.2, RC.E);
  else {
    V.rr(g, 1, -2.2, 1.6, 1.6, 0.5, RC.E);
    V.rr(g, 1.8, -2.2, 0.6, 0.6, 0, RC.W);
    if (lid > 0.2) V.rr(g, 0.9, -2.4, 1.8, 0.8, 0.2, RC.F);
  }
  V.ln(g, [0.4, -2.6, 2.5, -3.3], 0.7, RC.B);
  V.ln(g, [2, -2.7, 2.8, -3.6], 0.5, RC.B);
  g.restore();
}
const FUR = [
  [-6, -2.2, 1],
  [-4.4, -2.8, 1],
  [-2.6, -2, 1],
  [-0.8, -2.9, 1],
  [1, -2.1, 1],
  [2.8, -2.7, 1],
  [4.6, -2, 1],
  [-5.2, -0.6, 0],
  [-3, 0.2, 1],
  [-1, -0.8, 0],
  [1.4, 0.4, 1],
  [3.4, -0.4, 0],
  [-6.4, 0.8, 1],
  [5.6, 0.4, 1],
  [-2, 1.6, 0],
  [0.6, 1.8, 0],
];
function rudiVec(g, P) {
  const F = RC,
    fx = P.flex || 0;
  const bx = 10,
    by = P.by,
    ba = P.ba,
    H = (px, py) => rot(bx, by, ba, px, py);
  // the far legs behind the body
  const a1 = legAnc(by, ba, fx, 1),
    a3 = legAnc(by, ba, fx, 3);
  leg3(g, a1[0], a1[1], LEG_F, 0, P.l[1], LEG_W[1], LEG_FAR);
  leg3(g, a3[0], a3[1], LEG_H, 1, P.l[3], LEG_W[3], LEG_FAR);
  // tail: swung aside it looks shorter, so its tip dips a little
  const [tx, ty] = H(-7.1 - fx * 0.5, -2.6),
    ta = P.tail,
    tu = P.tailUp - Math.abs(ta) * 0.5;
  V.qc(
    g,
    tx,
    ty,
    tx - 1.6 + ta * 0.8,
    ty - 2.4 - P.tailUp * 0.4,
    tx - 2.4 + ta * 2.4,
    ty - 4.6 - tu,
    2.1,
    F.D,
  );
  V.el(g, tx - 2.4 + ta * 2.4, ty - 4.8 - tu, 0.95, 0.95, F.B);
  V.el(g, tx - 2.9 + ta * 2.6, ty - 5.3 - tu, 0.4, 0.6, F.B);
  g.save();
  g.translate(bx, by);
  g.rotate(ba);
  const body = () => {
    g.beginPath();
    g.ellipse(3.6, 0.3, 4.7, 3.9, 0, 0, 7);
    g.ellipse(-4.3 - fx * 0.4, -0.1, 4 - fx * 0.15, 3.3, 0, 0, 7);
    g.rect(-4.4 - fx * 0.4, -3.4 + Math.abs(fx) * 0.25, 8, 6.8 - Math.abs(fx) * 0.4);
  };
  body();
  g.fillStyle = F.F;
  g.fill();
  g.save();
  body();
  g.clip();
  g.fillStyle = F.S;
  g.fillRect(-9, -4, 18, 2.4 + fx * 0.2);
  g.fillStyle = F.L;
  g.fillRect(-6, 2 + fx * 0.1, 10.5, 1.8);
  for (let i = 0; i < FUR.length; i++) {
    const q = FUR[i],
      a = q[0],
      b = q[1],
      k = q[2];
    g.fillStyle = k ? F.S : F.B;
    g.beginPath();
    g.ellipse(a, b, 0.36, 0.3, 0, 0, 7);
    g.fill();
  }
  if (P.coat) {
    g.fillStyle = F.R;
    g.fillRect(-5.8, -3.6, 10.6, 6.4);
    g.fillStyle = F.K;
    for (let i = -5.2; i < 5; i += 2.4) g.fillRect(i, -3.6, 0.7, 6.4);
    g.fillRect(-5.8, -1.2, 10.6, 0.7);
    g.fillStyle = F.G;
    g.fillRect(-5.8, 2.2, 10.6, 0.6);
  }
  g.restore();
  V.el(g, 6.4, 1, 2.1, 2.3, F.L);
  for (let i = 0; i < 5; i++)
    V.ln(g, [-4 + i * 2, 3.2, -4.2 + i * 2 - P.beard * 0.4, 4.1 + (i % 2) * 0.4], 0.5, F.F);
  g.restore();
  const [nx, ny] = H(6.6, -2.6);
  V.el(g, nx + 0.4, ny - 0.2, 3, 3.2, F.F, -0.6 + (P.ha || 0));
  V.el(g, nx + 1.1, ny + 1.6, 1.6, 2.4, F.L, -0.3);
  rudiHead(g, P.hx, P.hy, P.ha, P.ear, P.jaw, P.lid, P.tongue, P.beard);
  // collar: placed relative to the head (just behind it, across the neck) and drawn after
  // the head but never on it, so trotting and nodding cannot hide or shift it
  const K = (px, py) => rot(P.hx, P.hy, P.ha, px, py);
  collar(
    g,
    (p) => {
      p.ellipse(nx + 0.4, ny - 0.2, 3, 3.2, -0.6 + (P.ha || 0), 0, 7);
      p.save();
      p.translate(bx, by);
      p.rotate(ba);
      p.ellipse(3.6, 0.3, 4.7, 3.9, 0, 0, 7);
      p.restore();
    },
    [...K(...COLLAR_RUN[0]), ...K(...COLLAR_RUN[1])],
    F,
    P,
  );
  V.el(g, ...K(...COLLAR_RUN[2]), 0.6, 0.6, F.G);
  // the near legs in front of everything
  const a0 = legAnc(by, ba, fx, 0),
    a2 = legAnc(by, ba, fx, 2);
  leg3(g, a0[0], a0[1], LEG_F, 0, P.l[0], LEG_W[0], LEG_NEAR);
  leg3(g, a2[0], a2[1], LEG_H, 1, P.l[2], LEG_W[2], LEG_NEAR);
}
// collar band: a thick line clipped to the given shape (neck), so it reaches both outlines
// with P given, the head and beard are left out, so it can be drawn on top of the head
function collar(g, shape, line, F, P) {
  g.save();
  g.beginPath();
  shape(g);
  g.clip();
  if (P)
    for (const [x0, y0, w, h, r] of [
      [-3.6, -3.3, 7, 6.6, 2.9],
      [1.9, 1.7, 4.3, 3.4, 1.1],
    ]) {
      g.beginPath();
      g.rect(-99, -99, 300, 300);
      g.save();
      g.translate(P.hx, P.hy);
      g.rotate(P.ha);
      if (g.roundRect) g.roundRect(x0, y0, w, h, r);
      else g.rect(x0, y0, w, h);
      g.restore();
      g.clip('evenodd');
    }
  V.ln(g, line, 1.3, F.R);
  g.restore();
}
// collar while running, in head space (x forward, y down): band start, band end, tag
const COLLAR_RUN = [
  [-5.5, -1],
  [-0.5, 6],
  [-1, 5.6],
];
function rudiSitVec(g, P) {
  const F = RC,
    b = P.br * 0.35;
  V.qc(
    g,
    3,
    -1.6,
    0,
    -0.6 + P.tail * 0.3,
    -2.2 + P.tail * 2.4,
    -2.2 - Math.abs(P.tail) * 0.6,
    1.9,
    F.D,
  );
  V.el(g, -2.2 + P.tail * 2.4, -2.3 - Math.abs(P.tail) * 0.6, 0.95, 0.95, F.B);
  V.ln(g, [11.2, -9, 11.4, -0.8], 1.6, F.D);
  V.el(g, 11.9, -0.5, 1.1, 0.7, F.S);
  V.el(g, 8.6, -8.6 + b, 4.3, 5.6 + b * 0.3, F.F, 0.35);
  g.save();
  g.beginPath();
  g.ellipse(8.6, -8.6 + b, 4.3, 5.6, 0.35, 0, 7);
  g.clip();
  g.fillStyle = F.S;
  g.fillRect(2, -15, 5.2, 12);
  for (const [a, c] of [
    [6, -11],
    [7.4, -8],
    [5.6, -6],
    [9.4, -12.4],
    [8, -5],
  ]) {
    g.fillStyle = F.B;
    g.beginPath();
    g.ellipse(a, c + b, 0.35, 0.3, 0, 0, 7);
    g.fill();
  }
  g.restore();
  V.el(g, 5.6, -3.6, 4.3, 3.4, F.F);
  V.el(g, 4.6, -4.6, 2.6, 1.6, F.S);
  V.el(g, 8.4, -0.6, 2, 0.8, F.L);
  // neck: bridges body and head so the nape has no notch
  V.el(g, 12.2, -13.4 + b, 2.7, 3.6, F.F, 0.45);
  V.el(g, 11.6, -9.6 + b, 2.1, 3.2 + b * 0.2, F.L);
  V.ln(g, [12.6, -8.5, 12.9, -0.8], 1.7, F.F);
  V.el(g, 13.5, -0.5, 1.2, 0.7, F.B);
  // collar: a band clipped to neck and chest, so it always runs edge to edge
  collar(
    g,
    (p) => {
      p.ellipse(12.2, -13.4 + b, 2.7, 3.6, 0.45, 0, 7);
      p.ellipse(8.6, -8.6 + b, 4.3, 5.6, 0.35, 0, 7);
    },
    [8, -15.6 + b, 16, -11.4 + b],
    F,
  );
  V.el(g, 14.1, -11.1 + b, 0.6, 0.6, F.G);
  rudiHead(g, P.hx, P.hy, P.ha, P.ear, P.jaw, P.lid, P.tongue, P.beard);
}

/* live animation state: continuous gait, spring ears/tail, blended transitions */
const RA = {
  by: -8.4,
  ba: 0,
  hx: 18.9,
  hy: -13.1,
  ha: 0,
  ear: -0.2,
  earV: 0,
  tail: 0,
  tailV: 0,
  tailUp: 0,
  tuV: 0,
  flex: 0,
  beard: 0,
  jaw: 0,
  lid: 0,
  tongue: 0,
  // per leg [paw x, paw y, angle of the paw bone, roll of the paw], see leg3
  l: [
    [14, 0, 0, 0],
    [16.5, 0, 0, 0],
    [4.5, 0, 0, 0],
    [7, 0, 0, 0],
  ],
  ph: 0,
  lastHy: -15.6,
  // landing: the body's give (px, down) and its speed, the last speed in the air
  lo: 0,
  loV: 0,
  lv: 0,
  coat: 0,
  st: '',
  since: 0,
};
// the pose a round starts from: reset() puts RA back, so no pose is left from the last round
const RA0 = structuredClone(RA);
function resetRA() {
  const l = RA.l;
  Object.assign(RA, RA0);
  RA.l = l;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) l[i][j] = RA0.l[i][j];
}
/* trot: the diagonal pairs (near fore with far hind, far fore with near hind) swing in turn,
   so all four legs read apart. td: touchdown phase per leg [near fore, far fore, near hind,
   far hind], duty: share of the step on the ground, str: stride, gx: touchdown ahead of the
   shoulder/hip, cl/clz: ground per step (normal, turbo), lift: swing height [fore, hind],
   swk/swa: keys of the paw bone's angle in the swing (folds up behind, then reaches forward) */
const TROT = {
  td: [0, 0.5, 0.5, 0],
  duty: 0.42,
  str: 8.4,
  gx: [3.4, 3.4, 3.6, 3.6],
  cl: 40,
  clz: 34,
  lift: [2.8, 2.6],
  swk: [0, 0.3, 0.8, 1],
  swa: [
    [-0.75, -1.8, 0.65, 0.3],
    [-0.8, -1.5, 0.45, 0.35],
  ],
};
/* body keys at phase k/6, two bounces per step: [by, ba, flex, headDy] */
const GK = [
  [-9.05, 0, 0.1, 0],
  [-8.75, 0.015, 0.2, 0.15],
  [-9.3, -0.015, -0.15, -0.1],
  [-9.05, 0, 0.1, 0],
  [-8.75, 0.015, 0.2, 0.15],
  [-9.3, -0.015, -0.15, -0.1],
];
function gk(p, i) {
  p = (((p % 1) + 1) % 1) * 6;
  const k = p | 0,
    u = p - k,
    a = GK[(k + 5) % 6][i],
    b = GK[k][i],
    c = GK[(k + 1) % 6][i],
    d = GK[(k + 2) % 6][i];
  return b + 0.5 * u * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * (b - c) + d - a)));
}
const sstep = (a, b, v) => {
  v = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return v * v * (3 - 2 * v);
};
// value at v between keys K (ascending) with values Vs, eased in and out
function cosKeys(K, Vs, v) {
  for (let i = 1; i < K.length; i++)
    if (v <= K[i]) {
      const e = 0.5 - 0.5 * Math.cos((Math.PI * (v - K[i - 1])) / (K[i] - K[i - 1]));
      return Vs[i - 1] + (Vs[i] - Vs[i - 1]) * e;
    }
  return Vs[Vs.length - 1];
}
// leg i's pose at phase ph of the trot, written into o: on the ground the paw moves back along
// it, in the swing it folds up behind, lifts and reaches forward
function gaitLeg(i, ph, o) {
  const hind = i > 1,
    u = (((ph - TROT.td[i]) % 1) + 1) % 1,
    xT = 10 + LEG_A[i][0] + TROT.gx[i],
    a0 = hind ? 0.35 : 0.3,
    a1 = hind ? -0.8 : -0.75;
  if (u < TROT.duty) {
    const s = u / TROT.duty;
    o[0] = xT - TROT.str * s;
    o[1] = 0;
    o[2] = a0 + (a1 - a0) * s;
    o[3] = sstep(0.5, 1, s) * 0.7;
    return o;
  }
  const v = (u - TROT.duty) / (1 - TROT.duty),
    e = v * v * (3 - 2 * v),
    a = cosKeys(TROT.swk, TROT.swa[hind ? 1 : 0], v);
  o[0] =
    xT -
    TROT.str +
    TROT.str *
      (e -
        0.25 * Math.sin(Math.PI * v) * Math.pow(1 - v, 1.5) +
        (hind ? 0 : 0.1 * Math.sin(Math.PI * sstep(0.55, 1, v))));
  o[1] =
    -TROT.lift[hind ? 1 : 0] * Math.pow(Math.sin(Math.PI * Math.pow(v, hind ? 0.7 : 0.62)), 1.15);
  o[2] = a;
  o[3] = (0.7 + (-a - 0.7) * sstep(0, 0.15, v)) * (1 - sstep(0.75, 1, v));
  return o;
}
/* air keys, chosen by the vertical speed: rising (hind legs pushed off behind, fore paws
   tucked to the chest), the top (all four tucked), falling (fore paws reach for the ground).
   Body height by, back flex fl, head height hy and tilt ha, ears, tail; paw offsets from
   shoulder/hip [dx, dy, angle, roll] for a level body: they turn with its pitch */
const AIRK = [
  {
    by: -9.3,
    fl: 0.9,
    hy: -14.8,
    ha: -0.12,
    ear: -0.9,
    tu: -0.2,
    l: [
      [2.4, 2.8, -2.3, 1.8],
      [3, 2.4, -2.4, 1.9],
      [-6, 4.4, -1.25, 2],
      [-5.6, 3.9, -1.35, 2.1],
    ],
  },
  {
    by: -8.9,
    fl: -0.7,
    hy: -13.8,
    ha: 0,
    ear: -1.1,
    tu: 0.7,
    l: [
      [1.4, 3.4, -2.2, 1.7],
      [2, 3, -2.3, 1.8],
      [2.6, 4.2, 0.15, -0.1],
      [3, 3.8, 0.25, -0.2],
    ],
  },
  {
    by: -8.8,
    fl: 0.3,
    hy: -13,
    ha: 0.12,
    ear: -1.35,
    tu: 1,
    l: [
      [4.4, 6, 0.45, 0],
      [4.9, 5.6, 0.5, -0.1],
      [0.4, 5.2, 0.25, 0],
      [1, 4.8, 0.3, 0],
    ],
  },
];
// the body's pitch at full speed up or down (nose up rising, down falling); the landing's
// give: spring and damping, the kick at a normal landing (px/s, scaled by the speed it lands
// with), how much the head and the pitch follow it
const AIR_PITCH = 0.22,
  LAND = { k: 900, d: 30, kick: 140, head: 0.4, tilt: 0.03 };
// the target pose's legs, filled in place each frame
const POSE_L = [
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
];
// the target pose in the air, filled in place each frame
const AIRP = { by: 0, ba: 0, hx: 0, hy: 0, ha: 0, ear: 0, tailUp: 0, flex: 0, wag: 0, l: POSE_L };
const mixK = (a, b, k) => a + (b - a) * k;
function poseT(st) {
  const zoom = P_.zoom > 0;
  if (st === 'air') {
    const v = dog.vy,
      u = Math.max(0, Math.min(1, (v + 250) / 500)) * 2,
      i = Math.min(1, u | 0),
      e = u - i,
      // eased between the keys, so each pose holds a moment (the hang at the top)
      k = e * e * (3 - 2 * e),
      A = AIRK[i],
      B = AIRK[i + 1],
      ba = Math.max(-1, Math.min(1, v / 250)) * AIR_PITCH,
      by = mixK(A.by, B.by, k),
      fl = mixK(A.fl, B.fl, k),
      c = Math.cos(ba),
      s = Math.sin(ba);
    for (let j = 0; j < 4; j++) {
      const an = legAnc(by, ba, fl, j),
        q = A.l[j],
        b = B.l[j],
        o = POSE_L[j],
        dx = mixK(q[0], b[0], k),
        dy = mixK(q[1], b[1], k);
      o[0] = an[0] + dx * c - dy * s;
      o[1] = an[1] + dx * s + dy * c;
      o[2] = mixK(q[2], b[2], k) - ba;
      o[3] = mixK(q[3], b[3], k) + ba;
    }
    // the head rides the pitch a little less than the body: he looks where he goes
    const hc = Math.cos(ba * 0.8),
      hs = Math.sin(ba * 0.8),
      ry = mixK(A.hy, B.hy, k) - by;
    AIRP.by = by;
    AIRP.ba = ba;
    AIRP.hx = 10 + 8.9 * hc - ry * hs;
    AIRP.hy = by + 8.9 * hs + ry * hc;
    AIRP.ha = mixK(A.ha, B.ha, k) + ba * 0.5;
    AIRP.ear = mixK(A.ear, B.ear, k);
    AIRP.tailUp = mixK(A.tu, B.tu, k);
    AIRP.flex = fl;
    return AIRP;
  }
  // after a landing the body gives (RA.lo, 0 once it has settled), the head a little more
  const ph = RA.ph,
    by = gk(ph, 0) + RA.lo,
    ba = gk(ph, 1) + RA.lo * LAND.tilt,
    fl = gk(ph, 2);
  for (let j = 0; j < 4; j++) gaitLeg(j, ph, POSE_L[j]);
  return {
    by,
    ba,
    hx: 18.9 + fl * 0.5,
    hy: by - 4.7 + gk(ph - 0.08, 3) + RA.lo * LAND.head,
    ha: -ba * 0.6,
    ear: zoom ? -0.6 : -0.25,
    tailUp: zoom ? -0.6 : 0,
    flex: fl,
    // the tail wags at its own, calmer beat (tied to the step it was too fast to follow)
    wag:
      (zoom ? 0.35 : friendT > 0 ? 0.8 : 0.6) * Math.sin(Math.PI * 2 * t * (friendT > 0 ? 4 : 2.3)),
    l: POSE_L,
  };
}
let prints = [];
// the pose fields animRudi eases toward their targets each frame
const RAK = ['by', 'ba', 'hx', 'hy', 'ha', 'flex'];
function animRudi(dt, st) {
  if (dt <= 0) return;
  if (st !== RA.st) {
    // touching down, the body gives on a damped spring, the harder the landing the deeper
    if (RA.st === 'air' && st === 'run')
      RA.loV = LAND.kick * Math.max(0.4, Math.min(1.6, RA.lv / 250));
    RA.st = st;
    RA.since = 0;
  }
  RA.since += dt;
  if (st === 'air') RA.lv = dog.vy;
  if (RA.lo || RA.loV) {
    RA.loV -= (LAND.k * RA.lo + LAND.d * RA.loV) * dt;
    RA.lo += RA.loV * dt;
    // settled: exactly 0 again, so the trot runs on as before
    if (Math.abs(RA.lo) < 0.02 && Math.abs(RA.loV) < 1) RA.lo = RA.loV = 0;
  }
  const T_ = poseT(st),
    // after a landing the legs blend into the trot within a moment, then follow it exactly
    k = st === 'run' ? Math.min(1, 1 - Math.exp(-dt * 30) + RA.since * 5) : 1 - Math.exp(-dt * 16),
    L = (a, b) => a + (b - a) * k;
  if (st === 'run') {
    const p0 = RA.ph;
    RA.ph = (RA.ph + (spd * dt) / (P_.zoom > 0 ? TROT.clz : TROT.cl)) % 1;
    // a print where a paw touches down, not in the first moment after a landing
    if (RA.since > 0.15)
      for (let i = 0; i < 4; i++) {
        const td = TROT.td[i];
        if ((((RA.ph - td) % 1) + 1) % 1 < (((p0 - td) % 1) + 1) % 1)
          prints.push({ wx: dist + dOff + DX + 10.3 + LEG_A[i][0] + TROT.gx[i], r: i % 2 ? 0 : 1 });
      }
    if (prints.length > 40) prints.splice(0, prints.length - 40);
  }
  for (let i = 0; i < RAK.length; i++) {
    const p = RAK[i];
    RA[p] = L(RA[p], T_[p]);
  }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) RA.l[i][j] = L(RA.l[i][j], T_.l[i][j]);
  const hv = (RA.hy - RA.lastHy) / dt;
  RA.lastHy = RA.hy;
  RA.earV += ((T_.ear + hv * 0.035 - RA.ear) * 170 - RA.earV * 8) * dt;
  RA.ear += RA.earV * dt;
  RA.ear = Math.max(-1.6, Math.min(1.3, RA.ear));
  RA.tailV += ((T_.wag - RA.tail) * 110 - RA.tailV * 5) * dt;
  RA.tail += RA.tailV * dt;
  RA.tail = Math.max(-0.9, Math.min(0.9, RA.tail));
  // the tail springs up and down with the body's bounce, a moment late
  RA.tuV += ((T_.tailUp + hv * 0.025 - RA.tailUp) * 140 - RA.tuV * 9) * dt;
  RA.tailUp += RA.tuV * dt;
  RA.tailUp = Math.max(-2.2, Math.min(2.6, RA.tailUp));
  RA.beard += (Math.max(-0.7, Math.min(0.7, -hv * 0.02)) - RA.beard) * 12 * dt;
  RA.jaw = L(RA.jaw, chompT > 0 ? 1 : 0);
  RA.lid = t % 3.2 < 0.14 && st !== 'air' ? 1 : L(RA.lid, 0);
  RA.tongue = L(
    RA.tongue,
    P_.zoom > 0 ? 1 : st === 'run' ? 0.55 + 0.45 * Math.sin(Math.PI * 2 * RA.ph) : 0,
  );
}
// Rudi's live sprite (pixLive, js/sprites/pixel.js), shared by every pose; drawn by these
// functions made once, the pose of a still picture handed over in RP (no closure per frame)
let RP = null;
const vecRA = (g) => rudiVec(g, RA),
  vecP = (g) => rudiVec(g, RP),
  sitVecP = (g) => rudiSitVec(g, RP);
const RB = document.createElement('canvas');
RB.width = 72;
RB.height = 64;
RB.lw = 36;
RB.lh = 32;
RB.ax = 5;
RB.ay = 28;
// Outfits are pixels in Rudi's sprite: written into RB after it is pixelled and before it is
// lit (pixLive's post step, outfitPix), so they move with him to the pixel, take the light of
// the street and get his dark outline; where that outline falls on his fur, the fur darkens
// instead, like a shadow under the brim. Cells are half a game pixel, the sprite's pixels.
// Each outfit is pixel art (ofArt): in head space (x to the nose, y down from the head centre)
// it turns with the head by three shears (ofH): each moves whole rows or columns, so a tilted
// hat neither tears nor loses a pixel. ofArtN and ofC draw in neck space (offsets from the head
// centre, not turned), for what hangs from the collar. o.k = collar band [x0, y0, x1, y1] and
// bow spot [tx, ty] as offsets from the head centre. What floats free (sparkles, glow) is drawn
// on the picture after the sprite, unlit and without an outline (FITX)
const K_SIT = [10.2, -14.4, 15.4, -11.7, 14.1, -11.1],
  K_RUN = [-5, -0.3, -0.75, 5.65, -1, 5.6];
const OF = {
    // head centre relative to the sprite's anchor (game pixels) and tilt
    x: 0,
    y: 0,
    ha: 0,
    // pose: 0 sits, 1 runs or jumps, 2 lies; run 1 while running (things swing), the wobble
    // of the run (-1, 0, 1), the ground below the head centre, collar spots
    pose: 0,
    run: 0,
    w: 0,
    gy: 0,
    k: [0, 0, 0, 0, 0, 0],
    // for the cells: head centre in sprite pixels, shear factors, size, area drawn
    X: 0,
    Y: 0,
    ta: 0,
    sa: 0,
    W: 0,
    H: 0,
    x0: 0,
    x1: 0,
    y0: 0,
    y1: 0,
    // for the effects: head centre on the picture, turn
    cx: 0,
    cy: 0,
    cs: 1,
    sn: 0,
    // a spot for an effect, in cells from the head centre (the medal's glint)
    mu: 0,
    mv: 0,
  },
  OFM = new Uint32Array(RB.width * RB.height),
  OFC = {},
  RBO = { post: outfitPix },
  RB0 = {};
// colour as 0xRRGGBB with bit 24 set (outlined) or, for a colour written '~#rrggbb', bit 25
// (no outline: thin parts that lie on the fur, such as the arm of the shades); never 0
const ofc = (c) =>
  OFC[c] ||
  (OFC[c] =
    c[0] === '~' ? parseInt(c.slice(2), 16) | 0x2000000 : parseInt(c.slice(1), 16) | 0x1000000);
function ofPut(X, Y, c) {
  if (X < 0 || Y < 0 || X >= OF.W || Y >= OF.H) return;
  OFM[Y * OF.W + X] = c;
  if (X < OF.x0) OF.x0 = X;
  if (X > OF.x1) OF.x1 = X;
  if (Y < OF.y0) OF.y0 = Y;
  if (Y > OF.y1) OF.y1 = Y;
}
function ofH(dx, dy, w, h, c) {
  const u0 = Math.round(dx * 2),
    v0 = Math.round(dy * 2),
    u1 = u0 + Math.round(w * 2),
    v1 = v0 + Math.round(h * 2),
    cc = ofc(c);
  for (let v = v0; v < v1; v++)
    for (let u = u0; u < u1; u++) {
      const s1 = u - Math.round(OF.ta * (v + 0.5)),
        s2 = v + Math.round(OF.sa * (s1 + 0.5));
      ofPut(OF.X + s1 - Math.round(OF.ta * (s2 + 0.5)), OF.Y + s2, cc);
    }
}
// one cell in neck space
function ofC(u, v, c) {
  ofPut(OF.X + u, OF.Y + v, ofc(c));
}
// pixel art in head space: rows of characters from cell (u, v), one cell each; '.' is empty,
// any other character a colour of pal
function ofArt(rows, u, v, pal) {
  for (let j = 0; j < rows.length; j++)
    for (let i = 0; i < rows[j].length; i++) {
      const ch = rows[j][i];
      if (ch !== '.') ofH((u + i) / 2, (v + j) / 2, 0.5, 0.5, pal[ch]);
    }
}
// the same in neck space (upright), from cell (u, v) of the neck
function ofArtN(rows, u, v, pal) {
  for (let j = 0; j < rows.length; j++)
    for (let i = 0; i < rows[j].length; i++) {
      const ch = rows[j][i];
      if (ch !== '.') ofC(u + i, v + j, pal[ch]);
    }
}
// pixLive's post step for RB: the outfit's cells, then its outline around them
const HARD = 0x1000000;
function outfitPix(od, W2, H2) {
  const f = FITP[fit];
  if (!f) return;
  OF.W = W2;
  OF.H = H2;
  OF.X = Math.round((OF.x + RB.ax) * 2);
  OF.Y = Math.round((OF.y + RB.ay) * 2);
  OF.ta = Math.tan(OF.ha / 2);
  OF.sa = Math.sin(OF.ha);
  OF.x0 = OF.y0 = 1e9;
  OF.x1 = OF.y1 = -1;
  f(OF);
  if (OF.x1 < 0) return;
  const xa = Math.max(0, OF.x0 - 1),
    xb = Math.min(W2 - 1, OF.x1 + 1),
    ya = Math.max(0, OF.y0 - 1),
    yb = Math.min(H2 - 1, OF.y1 + 1);
  for (let y = ya; y <= yb; y++)
    for (let x0 = xa; x0 <= xb; x0++) {
      const i = y * W2 + x0,
        o = i * 4,
        c = OFM[i];
      if (c) {
        od[o] = (c >> 16) & 255;
        od[o + 1] = (c >> 8) & 255;
        od[o + 2] = c & 255;
        od[o + 3] = 255;
      } else if (
        (x0 > 0 && OFM[i - 1] & HARD) ||
        (x0 < W2 - 1 && OFM[i + 1] & HARD) ||
        (y > 0 && OFM[i - W2] & HARD) ||
        (y < H2 - 1 && OFM[i + W2] & HARD)
      ) {
        if (od[o + 3] < 200) {
          od[o] = OL[0];
          od[o + 1] = OL[1];
          od[o + 2] = OL[2];
          od[o + 3] = 255;
        } else {
          od[o] *= 0.6;
          od[o + 1] *= 0.6;
          od[o + 2] *= 0.6;
        }
      } else if (
        !od[o + 3] &&
        ((x0 > 0 && y > 0 && OFM[i - W2 - 1] & HARD) ||
          (x0 < W2 - 1 && y < H2 - 1 && OFM[i + W2 + 1] & HARD) ||
          (x0 > 0 && y < H2 - 1 && OFM[i + W2 - 1] & HARD) ||
          (x0 < W2 - 1 && y > 0 && OFM[i - W2 + 1] & HARD))
      ) {
        od[o] = OL[0];
        od[o + 1] = OL[1];
        od[o + 2] = OL[2];
        od[o + 3] = 110;
      }
    }
  for (let y = OF.y0; y <= OF.y1; y++) OFM.fill(0, y * W2 + OF.x0, y * W2 + OF.x1 + 1);
}
// a twinkle at a spot in head space (it turns with the head): a white dot, with arms (big) a
// cross around it; star draws it at a spot on the picture
function fxStar(dx, dy, big) {
  star(hp(OF.cx + dx * OF.cs - dy * OF.sn), hp(OF.cy + dx * OF.sn + dy * OF.cs), big);
}
function star(X, Y, big) {
  if (big) {
    rect(X - 0.5, Y, 1.5, 0.5, '#fff6c4');
    rect(X, Y - 0.5, 0.5, 1.5, '#fff6c4');
  }
  rect(X, Y, 0.5, 0.5, '#fff');
}
// the outfit for the next sprite: head centre (hx, hy) above the ground, tilt ha and pose
// (0 sits, 1 runs or jumps, 2 lies); the options for pixLive (RBO draws the outfit into it)
function fitOn(hx, hy, ha, pose) {
  OF.x = hx;
  OF.y = hy;
  OF.ha = ha;
  OF.pose = pose;
  OF.run = pose === 1 ? 1 : 0;
  OF.gy = -hy;
  OF.w = Math.round(Math.sin(t * 5));
  return FITP[fit] ? RBO : RB0;
}
// the outfit's effects (FITX) around the sprite just drawn at (px, g0)
function fitFx(px, g0) {
  const f = FITX[fit];
  if (!f) return;
  OF.cx = px + OF.x;
  OF.cy = g0 + OF.y;
  OF.cs = Math.cos(OF.ha);
  OF.sn = Math.sin(OF.ha);
  f(OF);
}
// collar spots while running or lying, turned with the head
function fitK(ha) {
  const c = Math.cos(ha),
    s = Math.sin(ha);
  for (let i = 0; i < 6; i += 2) {
    OF.k[i] = -0.2 + K_RUN[i] * c - K_RUN[i + 1] * s;
    OF.k[i + 1] = K_RUN[i] * s + K_RUN[i + 1] * c;
  }
}
const MUETZE = {
  R: '#d8343a',
  K: '#c22c36',
  D: '#a8222e',
  L: '#f26a64',
  W: '#f2efe6',
  S: '#c9c3d6',
  H: '#ffffff',
};
const SCHAL = {
  T: '#2f8f7a',
  L: '#4fb39a',
  D: '#1f6a5a',
  C: '#e9e3d3',
  c: '#c7bfa8',
};
const BRILLE = {
  A: '~#2a2a36',
  F: '#3a3a4c',
  f: '#6a6a84',
  K: '#111118',
  B: '#24304e',
  b: '#1a2236',
  W: '#eaf8ff',
  C: '#5fd3ff',
};
const KRONE = {
  Y: '#ffd27a',
  y: '#fff0b0',
  O: '#d9a640',
  o: '#a8782a',
  v: '#9a1f3a',
  P: '#fff8e8',
  R: '#e0303c',
  B: '#3a8ad8',
};
const FLIEGE = {
  H: '#d6c8ff',
  L: '#a88bff',
  M: '#7a4cff',
  D: '#5a34d6',
  d: '#3e2296',
  K: '#4a2aa8',
  k: '#8c6cff',
};
const CAP = {
  O: '#ff8a2a',
  L: '#ffb066',
  H: '#ffd6a8',
  D: '#c25a12',
  d: '#8a3c0c',
  W: '#f2f2f2',
  w: '#c9c3d6',
};
const KOPF = {
  G: '#7a7f9c',
  K: '#3a3e52',
  g: '#565a74',
  s: '#c9cbe0',
  S: '#8a8ea8',
  P: '#ff5f9f',
  h: '#ffc0dc',
  R: '#d8408a',
  r: '#ff8ebd',
  Q: '#a82e66',
};
const PARTY = {
  B: '#5fd3ff',
  L: '#9ae6ff',
  D: '#3aa8d8',
  P: '#ff5f9f',
  p: '#ff9cc4',
  Q: '#c23a78',
  h: '#ffd0e4',
  Y: '#ffd27a',
  y: '#fff0b0',
  O: '#d9a640',
  o: '#a8782a',
};
const FLIEGER = {
  M: '#7a4a26',
  L: '#a06a3a',
  H: '#c08a52',
  D: '#5a3418',
  K: '#2a1e16',
  F: '#efe2c4',
  f: '#c8b890',
  W: '#fff6e0',
  S: '#c9ccd8',
  s: '#8a8ea0',
  B: '#5fd3ff',
  b: '#2f8fc0',
  G: '#e0f6ff',
};
const MEDAL = {
  R: '#e0303c',
  r: '#a8222e',
  W: '#f2efe6',
  Y: '#ffd27a',
  y: '#fff0b0',
  O: '#d9a640',
  o: '#a8782a',
};
const FITP = {
  muetze(o) {
    // knitted beanie: a round dome with ribs, the tip flopping back to a pompom that bounces
    // on the run, a folded cuff with ribs above the eye
    ofArt(
      [
        '..........DRLLR.....',
        '.....DDDRRRLLLLRR...',
        '....DDDRRRRRLLRRRR..',
        '......DRRKRRKRRKRRR.',
        '......DRRKRRKRRKRRR.',
        '......DRRKRRKRRKRRR.',
      ],
      -13,
      -14,
      MUETZE,
    );
    ofArt(['.HHH.', 'HHHWW', 'HWWWS', 'WWWSS', '.SSS.'], -13, -12 + (o.run ? o.w : 0), MUETZE);
    ofArt(
      ['.HHHHHHHHHHHHH.', 'WWSWWSWWSWWSWWS', 'WWSWWSWWSWWSWWS', '.SSSSSSSSSSSSS.'],
      -8,
      -8,
      MUETZE,
    );
  },
  schal(o) {
    // knitted scarf, teal with cream stripes, wound thick along the collar and knotted at the
    // throat. The front end hangs down with fringes (where it reaches the ground it lies on
    // it); the back end flies behind in waves on the run, hangs down the back when sitting
    // and lies on it when lying
    const [ax, ay, bx, by] = o.k,
      P = SCHAL,
      A = Math.round(ax * 2),
      B = Math.round(ay * 2);
    // a cross-section of 3 cells: light, middle, dark; cream on stripes
    const sec = (u, v, du, dv, st) => {
      ofC(u - du, v - dv, P[st ? 'c' : 'L']);
      ofC(u, v, P[st ? 'C' : 'T']);
      ofC(u + du, v + dv, P[st ? 'c' : 'D']);
    };
    if (o.pose === 1)
      for (let i = 0; i < 12; i++) {
        // the back end on the run: flies back over the shoulders and waves, more towards its tip
        const v = B + Math.round(-i * 0.08 + Math.sin(t * 13 - i * 0.6) * (0.3 + i * 0.12));
        if (i < 11) sec(A - 1 - i, v, 0, 1, i % 4 === 2);
        else for (let j = -1; j <= 1; j += 2) ofC(A - 1 - i, v + j, P.T);
      }
    else if (o.pose === 2)
      for (let i = 0; i < 9; i++) {
        // lying: along the back
        const v = B - 1 + Math.round(i * 0.15);
        if (i < 8) sec(A - 1 - i, v, 0, 1, i % 4 === 2);
        else for (let j = -1; j <= 1; j += 2) ofC(A - 1 - i, v + j, P.T);
      }
    else
      for (let j = 0; j < 8; j++) {
        // sitting: down the back
        if (j < 7) sec(A - 1, B + 1 + j, 1, 0, j === 4);
        else for (let i = -1; i <= 1; i += 2) ofC(A - 1 + i, B + 1 + j, P.T);
      }
    // the wrap: cells within a band along the collar, stripes across it, light towards the head
    const dx = bx - ax,
      dy = by - ay,
      L = Math.hypot(dx, dy),
      ux = dx / L,
      uy = dy / L;
    for (let v = Math.floor((Math.min(ay, by) - 1.5) * 2); v <= (Math.max(ay, by) + 1.5) * 2; v++)
      for (
        let u = Math.floor((Math.min(ax, bx) - 1.5) * 2);
        u <= (Math.max(ax, bx) + 1.5) * 2;
        u++
      ) {
        const px = (u + 0.5) / 2 - ax,
          py = (v + 0.5) / 2 - ay,
          sa = px * ux + py * uy,
          d = py * ux - px * uy;
        if (sa < (o.pose ? -0.2 : -1.4) || sa > L || d < -1.1 || d > 1.1) continue;
        const st = ((sa * 2 + 8) | 0) % 5 === 2;
        ofC(u, v, P[d < -0.55 ? (st ? 'C' : 'L') : d > 0.55 ? (st ? 'c' : 'D') : st ? 'C' : 'T']);
      }
    // the knot at the throat, then the front end from it
    const K = Math.round(bx * 2),
      Y = Math.min(Math.round(by * 2), Math.floor(o.gy * 2) - 3);
    for (let j = -2; j <= 2; j++)
      for (let i = -2; i <= 2; i++)
        if (i * i + j * j < 6) ofC(K + i, Y + j, P[i + j < -1 ? 'L' : i + j > 1 ? 'D' : 'T']);
    // front end: 4 cells wide, 7 long and the fringe; swings back on the run, lies forward
    // along the ground where it reaches it
    const sw = o.run ? 1 + Math.round(Math.sin(t * 13)) * 0.5 : 0,
      gv = Math.floor(o.gy * 2) - 2;
    let u = K - 2,
      v = Y + 3;
    for (let n = 0; n < 8; n++) {
      const flat = v > gv,
        st = n === 3 || n === 5,
        lean = flat ? 0 : Math.round((sw * n) / 4);
      for (let c = 0; c < 4; c++) {
        if (n === 7 && c % 2) continue;
        const col = P[st ? (c === 3 ? 'c' : 'C') : c === 0 ? 'L' : c === 3 ? 'D' : 'T'];
        if (flat) ofC(u, gv - 3 + c, col);
        else ofC(u + c - lean, v, col);
      }
      if (flat) u++;
      else v++;
    }
  },
  brille() {
    // sunglasses: a dark lens over the eye with a light frame on top and the sky mirrored at
    // its foot, the bridge in front, the arm back to the ear (no outline, it lies on the fur).
    // A glint sits in the corner and sweeps across the lens every few seconds
    ofArt(
      ['...AAAFffffF.', 'AAA...KKKKKKF', '......KKKKKK.', '......bBBBBb.', '.......bbbb..'],
      -5,
      -5,
      BRILLE,
    );
    const g = ((t % 3.2) / 0.45) * 9 - 2;
    if (g < 8)
      for (let j = 0; j < 3; j++) {
        const u = Math.floor(g) + j;
        if (u >= 1 && u <= 6) ofArt(['W'], u, -2 - j, BRILLE);
      }
    else ofArt(['W.', '.C'], 2, -4, BRILLE);
  },
  krone() {
    // crown: three points with pearls, red velvet between them, a gold band with a light top
    // and a dark foot, a ruby between two sapphires
    ofArt(
      [
        '.....P.....',
        '.P...Y...P.',
        '.Y..yYO..Y.',
        'yYOvyYOvyYO',
        'yyyyyyyyyyO',
        'YBYYYRYYYBO',
        'OOOOOOOOOOo',
      ],
      -5,
      -13,
      KRONE,
    );
  },
  fliege(o) {
    // bow tie at the throat: two wings pinched into a knot, the cloth gathered dark beside it, light
    // on the top, shade at the foot and on the far wing; lying it stays above the ground
    const X = Math.round(o.k[4] * 2),
      Y = Math.min(Math.round(o.k[5] * 2), Math.floor(o.gy * 2) - 4);
    ofArtN(
      [
        'HL......LM',
        'LLL....LMD',
        'LMMDkMDMMD',
        'LMDDMMDDMD',
        'LMMDMKDMMD',
        'MMD....MDd',
        'DD......dd',
      ],
      X - 5,
      Y - 3,
      FLIEGE,
    );
  },
  cap() {
    // baseball cap: a round crown with the button on top, lit at the top left, a white badge
    // at the front; the brim reaches forward over the eye, lit on top and dark beneath
    ofArt(
      [
        '.......Dd..........',
        '.....HLLOOD........',
        '...HLLOOOOOD.......',
        '..HLOOOOOWWWD......',
        '.LLOOOOOOwwwD......',
        '.LOOOOOOOOOOD......',
        '.DDOOOOOOOOOLLLLO..',
        '...........DDDDDDd.',
      ],
      -7,
      -12,
      CAP,
    );
  },
  kopfhoerer() {
    // headphones: the band arches over the head, light on its outside, into a slider and a
    // round cup on the ear with a pink rim (lit at the top left) around a darker plate
    ofArt(
      [
        '....GGGGG...',
        '...GKKKKKG..',
        '...sS....Kg.',
        '...sS.......',
        '..hPPP......',
        '.hPRRPQ.....',
        '.PRrRRQ.....',
        '.PRRRRQ.....',
        '.PPRRQQ.....',
        '..QQQQ......',
      ],
      -10,
      -10,
      KOPF,
    );
  },
  partyhut(o) {
    // party hat: a slim cone, light at the left and shaded at the right, a pink stripe
    // winding round it, a tinsel rim of gold; the fluffy pompom on the tip bobs on the run
    ofArt(
      [
        '.....LD.....',
        '.....LD.....',
        '....LBPQ....',
        '....LPPD....',
        '...LPPBBD...',
        '...pPBBBQ...',
        '..pPBBBPQD..',
        '..pBBBPPDD..',
        '.pBBBPPBBDQ.',
        '.LBBPPBBBQQ.',
        'yYyYyYYOYOOo',
      ],
      -6,
      -17,
      PARTY,
    );
    ofArt(['.hPP.', 'hPPPQ', 'PPPQQ', '.QQQ.'], -2 + (o.run ? o.w : 0), -21, PARTY);
  },
  medaille(o) {
    // gold medal: a ribbon in red, white and red from the collar, a gold eye, the coin with
    // a rim (light at the top left), a 1 struck in it. On the run the lower part swings back;
    // lying, the ribbon shortens and the coin rests above the ground
    const X = Math.round(o.k[4] * 2),
      Y = Math.round(o.k[5] * 2) - 1,
      G = Math.floor(o.gy * 2) - 1,
      rib = Math.max(1, Math.min(4, G - 7 - Y)),
      sw = o.run ? Math.round(Math.sin(t * 14) * 0.5 - 0.5) : 0,
      cv = Math.min(Y + rib + 1, G - 6);
    for (let j = 0; j < rib; j++) ofArtN(['RWr'], X - 1 + (j > 1 ? sw : 0), Y + j, MEDAL);
    ofArtN(['O'], X + sw, Y + rib, MEDAL);
    ofArtN(
      ['..OOO..', '.OyyYO.', 'OyYoYYo', 'OYooYYo', 'OYYoYYo', '.oYYYo.', '..ooo..'],
      X - 3 + sw,
      cv,
      MEDAL,
    );
    o.mu = X - 2 + sw;
    o.mv = cv + 1;
  },

  flieger(o) {
    // leather aviator cap (Tempelhof): a dome lit at the top left, goggles pushed up on it
    // (silver rims, blue glass with a glint, the far lens peeking out) on a strap round the
    // cap, a fleece trim above the eye, the ear flap with fleece at its foot; its chin strap
    // with the buckle swings back on the run
    ofArt(
      [
        '..........SSS...',
        '.....HLLMSGBBSs.',
        '...HLLMMMSBBbsbs',
        '..KKKKKKKSBbbsbs',
        '.LMMMMMMMMsssDs.',
        '.LMMMMMMMMMMMDD.',
        'LMMMWFFFFFFFFFf.',
        'LMMMD...........',
        'LMMMD...........',
        'LMMMD...........',
        'MMMDD...........',
        '.FFf............',
      ],
      -9,
      -13,
      FLIEGER,
    );
    const sw = o.run ? Math.round(Math.sin(t * 14) * 0.5 - 0.5) : 0;
    ofArt(['K'], -6, -1, FLIEGER);
    ofArt(['K'], -6 + sw, 0, FLIEGER);
    ofArt(['S'], -6 + sw * 2, 1, FLIEGER);
  },
};
// the halo: a ring of gold seen from a little above, the far edge darker, the near one
// brightest; ':' is the hole. HALOG: the cells round it that glow, one and two cells off
const HALO = [
    '....oOOOOo....',
    '..oO::::::Oo..',
    '.Y::::::::::Y.',
    '..Yy::::::yY..',
    '....yWWWWy....',
  ],
  HALOC = { o: '#c8902a', O: '#e8b84a', Y: '#ffd27a', y: '#ffe9a0', W: '#fffbe6' },
  HALOG = [[], []];
for (let j = -2; j < 7; j++)
  for (let i = -2; i < 16; i++) {
    const c = HALO[j] && HALO[j][i];
    if (c && c !== '.') continue;
    let d = 3;
    for (let v = 0; v < 5; v++)
      for (let u = 0; u < 14; u++)
        if (HALOC[HALO[v][u]]) d = Math.min(d, Math.max(Math.abs(u - i), Math.abs(v - j)));
    if (d < 3) HALOG[d - 1].push(i / 2, j / 2);
  }
// after the sprite: the sparkles of the medal, the goggles and the halo, the halo itself
const FITX = {
  medaille(o) {
    // the coin flashes now and then at its light edge
    const k = (t % 1.7) / 0.24;
    if (k < 1) star(hp(o.cx + o.mu / 2), hp(o.cy + o.mv / 2), k < 0.5 ? 0 : 1);
  },

  flieger() {
    // the goggles flash now and then: a dot, then a cross at the rim
    const k = (t % 2.2) / 0.24;
    if (k < 1) fxStar(2.5, -6, k < 0.5 ? 0 : 1);
  },
  schein() {
    // the halo floats level over the head and bobs, a soft glow round it; a star twinkles at
    // its right end now and then. Light of its own: unlit and without an outline
    const dy = -7.5 + Math.round(Math.sin(t * 2.5)) * 0.5,
      X = hp(OF.cx - dy * OF.sn - 3.5),
      Y = hp(OF.cy + dy * OF.cs - 1.25);
    x.globalCompositeOperation = 'lighter';
    x.fillStyle = '#ffd27a';
    for (let d = 0; d < 2; d++) {
      const g = HALOG[d];
      x.globalAlpha = d ? 0.08 : 0.2;
      for (let n = 0; n < g.length; n += 2) x.fillRect(X + g[n], Y + g[n + 1], 0.5, 0.5);
    }
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
    for (let j = 0; j < 5; j++)
      for (let i = 0; i < 14; i++) {
        const c = HALOC[HALO[j][i]];
        if (c) rect(X + i / 2, Y + j / 2, 0.5, 0.5, c);
      }
    const k = (t % 1.9) / 0.24;
    if (k < 1) star(X + 6.5, Y + 0.5, k < 0.5 ? 0 : 1);
  },
};
let thought = null,
  thinkT = 8;
// o: changes to the sitting pose (tongue, ears …), for the overlay's moods
function rudi(px, g0, st, o) {
  if (st === 'sit') {
    const P = {
      hx: 14.6,
      hy: -17.4 + Math.sin(t * 2.4) * 0.3,
      ha: -0.18 + Math.sin(t * 0.7) * 0.05,
      ear: t % 4.3 < 0.3 ? -0.9 : -0.2 + Math.sin(t * 1.1) * 0.08,
      tail: Math.sin(t * 9),
      br: (Math.sin(t * 2.4) + 1) / 2,
      jaw: 0,
      lid: t % 3.2 < 0.14 ? 1 : 0,
      tongue: t % 5 < 2.2 ? 0.8 + 0.2 * Math.sin(t * 12) : 0,
      beard: Math.sin(t * 2.4) * 0.2,
    };
    if (o) Object.assign(P, o);
    const b = P.br * 0.35;
    for (let i = 0; i < 6; i++) OF.k[i] = K_SIT[i] - (i % 2 ? P.hy - b : P.hx + 0.2);
    const op = fitOn(P.hx + 0.2, P.hy, P.ha, 0);
    RP = P;
    pixLive(RB, sitVecP, RPAL, op);
    drawHD(RB, px, g0);
    fitFx(px, g0);
    return;
  }
  RA.coat = P_.shield ? 1 : 0;
  fitK(RA.ha);
  const op = fitOn(RA.hx + 0.2, RA.hy, RA.ha, 1);
  pixLive(RB, vecRA, RPAL, op);
  litDraw(RB, px, g0);
  fitFx(px, g0);
  if (thought && x === main) drawThought(px + RA.hx, g0 + RA.hy);
}
// thought cloud: two puffs rise from the head, then the cloud pops up with the wish inside.
// Dark rim so it reads on every sky; the item is drawn bare (no power-up glass) and centred
const TH_C = [
    [-4.5, 1, 4.5],
    [0, -1.5, 5.5],
    [4.5, 1, 4.5],
    [0, 2.5, 5],
  ],
  TH_OFF = { treat: [1.2, 2], ball: [1.2, 1.5] },
  TH_GLOW = {
    treat: '#ffd25f',
    ball: '#ffa14d',
    herz: '#ff5f86',
    socke: '#ff9a9a',
    mag: '#ff7ab0',
  };
function drawThought(hx, hy) {
  const e = 2.2 - thought.t,
    k = Math.min(1, Math.max(0, (e - 0.16) / 0.18)),
    s = k < 1 ? k + 0.6 * Math.sin(k * Math.PI) : 1,
    cx = hx + 9,
    cy = hy - 19,
    P = [
      [hx + 2.5, hy - 5.5, 1.2, 0],
      [hx + 5, hy - 10, 2, 0.08],
    ];
  const fa = Math.min(1, thought.t * 4);
  // a soft shimmer around the cloud once it is up
  if (k > 0) tglowAt(cx, cy, 14 * s, '#fff1d6', 0.32 * fa);
  x.globalAlpha = fa;
  for (let o = 1; o >= 0; o--) {
    x.fillStyle = o ? '#14163a' : '#fbf8ef';
    x.beginPath();
    for (const [px, py, r, d] of P)
      if (e > d) {
        x.moveTo(px + r + o, py);
        x.arc(px, py, r + o, 0, 7);
      }
    if (k > 0)
      for (let i = 0; i < TH_C.length; i++) {
        const q = TH_C[i],
          dx = q[0],
          dy = q[1],
          r = q[2];
        const X = cx + dx * s,
          Y = cy + dy * s;
        x.moveTo(X + r * s + o, Y);
        x.arc(X, Y, r * s + o, 0, 7);
      }
    x.fill();
  }
  if (k === 1) {
    const [ox, oy] = TH_OFF[thought.k] || [0, 0],
      bx = cx - 4 + ox;
    tglowAt(cx, cy, 7, TH_GLOW[thought.k] || '#ffd25f', 0.5 * fa);
    x.globalAlpha = fa;
    drawItem({
      x: bx,
      y: cy - 3.5 + oy - G - Math.sin(bx / 9) * 1.5,
      k: thought.k,
      think: 1,
      bare: 1,
      gold: thought.k === 'treat',
    });
  }
  // a few sparks as the cloud pops up
  if (e > 0.3 && e < 0.75) {
    const q = (e - 0.3) / 0.45;
    for (let i = 0; i < 5; i++) {
      const a = i * 1.257 + 0.4;
      twinkle(
        cx + Math.cos(a) * (8 + q * 7),
        cy + Math.sin(a) * (6 + q * 5),
        i % 2 ? '#fff' : '#ffe9a0',
        (1 - q) * fa,
        q < 0.5,
      );
    }
  }
  x.globalAlpha = 1;
}

// Rudi lying on the ground, head on his front paws: asleep, awake (he lifts his head) or dazed
// after a crash (eyes shut, tongue out, ears flat). Drawn flat, without the light of the street
function rudiLie(px, g0, k) {
  const awake = k === 'wake',
    daze = k === 'daze',
    P = {
      ...RA,
      by: -4,
      ba: 0,
      hx: 16.4,
      hy: awake ? -8.4 : -5.6,
      ha: awake ? -0.2 : 0.1,
      ear: awake ? -0.9 : daze ? 0.7 : 0.3,
      tail: awake ? -0.4 : -1.4,
      tailUp: awake ? -2.6 : -4.6,
      flex: 0,
      beard: 0,
      jaw: 0,
      lid: awake ? 0 : 1,
      tongue: awake || daze ? 0.9 : 0,
      coat: 0,
      // front legs stretched out under the head, hind legs folded, hocks on the ground
      l: [
        [20.8, -0.9, 1.57, 0],
        [23, -0.9, 1.57, 0],
        [9.2, -0.9, 1.57, 0],
        [11.2, -0.9, 1.57, 0],
      ],
    };
  fitK(P.ha);
  const op = fitOn(P.hx + 0.2, P.hy, P.ha, 2);
  RP = P;
  pixLive(RB, vecP, RPAL, op);
  drawHD(RB, px, g0);
  fitFx(px, g0);
}
