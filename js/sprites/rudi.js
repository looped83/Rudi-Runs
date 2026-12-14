/*
 * Rudi Runs – Rudi: sprite playback, outfits and the sitting and lying rigs.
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
    for (let row = 0; row < tartan.length; row++)
      for (let col = 0; col < tartan[row].length; col++) {
        const color = tartan[row][col];
        if (!color) continue;
        g.fillStyle = color;
        g.fillRect(-6 + col / 2, -3.6 + row / 2, 0.5, 0.5);
      }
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
  if (wearsBand()) {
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
  }
  // the near legs in front of everything
  const a0 = legAnc(by, ba, fx, 0),
    a2 = legAnc(by, ba, fx, 2);
  leg3(g, a0[0], a0[1], LEG_F, 0, P.l[0], LEG_W[0], LEG_NEAR);
  leg3(g, a2[0], a2[1], LEG_H, 1, P.l[2], LEG_W[2], LEG_NEAR);
  if (fit === 'none') collarBell(g, ...rot(P.hx, P.hy, P.ha, ...COLLAR_RUN[2]));
}
function collarBell(g, px, py) {
  const y = Math.min(-1.5, py + 0.5);
  V.el(g, px, y, 1.25, 1.25, RC.S);
  V.el(g, px, y, 0.95, 0.95, RC.G);
  V.el(g, px - 0.3, y - 0.3, 0.4, 0.4, RC.W);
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
  if (wearsBand()) {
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
  }
  rudiHead(g, P.hx, P.hy, P.ha, P.ear, P.jaw, P.lid, P.tongue, P.beard);
  if (fit === 'none') collarBell(g, 14.1, -11.1 + b);
}

/* One animation clock per round. The ground stride pauses during flight.
   Motion owns no positions or velocities: stepJump remains the only integrator. */
const RA0 = {
  by: -9,
  ph: 0,
  beat: 0,
  stride: 0,
  frame: 0,
  jump: -1,
  landing: false,
  elapsed: 0,
  riseSpeed: 0,
  peak: 0,
  dbl: false,
  vy: 0,
};
const RA = { ...RA0 };
let prints = [];
function resetRA() {
  Object.assign(RA, RA0);
}
function animRudi(dt, st) {
  if (dt <= 0) return;
  if (st === 'air') {
    stepFlight(dt);
  } else {
    if (RA.jump >= 0) dt = stepLanding(dt);
    if (RA.jump < 0) stepRun(dt);
  }
  const frame = motionFrame();
  if (frame) RA.by = frame.by;
}
function motionFrame() {
  return (RA.jump >= 0 && JUMP_CLIP.frames[RA.jump]) || RUN_CLIP.frames[RA.frame];
}

// A visible standing pose even if the network has not delivered either sheet.
const STAND = {
  by: -9,
  ba: 0,
  hx: 18.9,
  hy: -13.7,
  ha: 0,
  ear: -0.25,
  tail: 0,
  tailUp: 0,
  flex: 0,
  beard: 0,
  jaw: 0,
  lid: 0,
  tongue: 0,
  coat: 0,
  l: [
    [14, 0, 0, 0],
    [16.5, 0, 0, 0],
    [4.5, 0, 0, 0],
    [7, 0, 0, 0],
  ],
};
// Rudi's vector poses (pixLive, js/sprites/pixel.js) are drawn by these
// functions made once, the pose of a still picture handed over in RP (no closure per frame)
let RP = null;
const vecP = (g) => rudiVec(g, RP),
  sitVecP = (g) => rudiSitVec(g, RP);
const RB = document.createElement('canvas');
RB.width = 72;
RB.height = 64;
RB.lw = 36;
RB.lh = 32;
RB.ax = 5;
RB.ay = 28;
// Jumps and falls share a taller grid, leaving room for the party hat.
const JB = mkC(72, 72);
JB.ax = RB.ax;
JB.ay = 32;
JB.lw = JB.width / 2;
JB.lh = JB.height / 2;

// The source frames have the red band and a five-cell gold tag baked in.
// Keep the original band for neckwear. For headwear, bridge each row of
// band pixels with the fur on either side, once at sheet decode time.
function wearsBand() {
  return fit === 'none' || fit === 'fliege' || fit === 'medaille' || fit === 'schal';
}
function bandPixel(d, i) {
  const rgb = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2];
  return rgb === 0xd8343a || rgb === 0x7e2420 || rgb === 0x861a1a || rgb === 0xffd27a;
}
function prepareNeck(c, g) {
  const frame = g.getImageData(0, 0, c.width, c.height),
    d = frame.data;
  const fur = d.slice();
  let tag = -1;
  for (let i = 0; i < d.length; i += 4) {
    if (!bandPixel(d, i)) continue;
    const left = i - 4;
    while (bandPixel(d, i)) i += 4;
    for (let j = left + 4; j < i; j += 4) {
      if (tag < 0 && d[j] === 255) tag = j;
      const k = (j - left) / (i - left);
      for (let n = 0; n < 3; n++) fur[j + n] = d[left + n] * (1 - k) + d[i + n] * k;
    }
  }
  c.bare = fur;
  // The top of the old tag is the ring of the bell. Bake the bell into
  // the default frame so it can still use the cached street lighting.
  if (tag >= 0) {
    const row = c.width * 4;
    d.set([203, 125, 29, 255], tag);
    d.set([255, 246, 165, 255, 255, 204, 61, 255, 190, 110, 22, 255], tag + row - 4);
    d.set([255, 194, 44, 255, 255, 219, 86, 255, 183, 99, 22, 255], tag + row * 2 - 4);
    d.set([117, 62, 25, 255], tag + row * 3);
    g.putImageData(frame, 0, 0);
  }
  c._d = d;
}

// Decode each sheet once, on its native pixel grid. Only decorated frames use
// the mutable grid. Plain frames can reuse the normals cached by litDraw.
function loadFrames(id, clip) {
  const img = $(id),
    grid = clip.grid,
    w = grid.width,
    h = grid.height;
  const read = () => {
    const cols = img.naturalWidth / w;
    if (!Number.isInteger(cols) || !cols || img.naturalHeight * cols !== h * clip.poses.length)
      return;
    clip.buffer = { c: grid, v: 0, out: new ImageData(w, h) };
    for (let i = 0; i < clip.poses.length; i++) {
      const c = mkC(w, h),
        g = c.getContext('2d'),
        [eyeX, eyeY, back, slope = 0, tilt = 0, pitch = 0, tagX, tagY] = clip.poses[i];
      c.ax = grid.ax;
      c.ay = grid.ay;
      c.lw = grid.lw;
      c.lh = grid.lh;
      // Head centre sits two cells behind and below the eye.
      c.hx = (eyeX - 2) / 2 - c.ax;
      c.hy = (eyeY + 2) / 2 - c.ay;
      // Wings sit at the shoulder (column 36), six cells ahead of the back anchor.
      c.by = (back + 7 + Math.round((6 * slope) / 20)) / 2 - c.ay;
      c.back = back;
      c.slope = slope;
      c.tilt = tilt;
      c.pitch = pitch;
      c.tagX = tagX;
      c.tagY = tagY;
      c.buffer = clip.buffer;
      g.drawImage(img, (i % cols) * w, Math.floor(i / cols) * h, w, h, 0, 0, w, h);
      prepareNeck(c, g);
      // The rainbow meets the rump five game pixels ahead of the sprite origin.
      // Read the contour once per pose, clear of the raised tail and moving legs.
      let top = 0;
      while (top < h && !c._d[(top * w + 20) * 4 + 3]) top++;
      c.trailY = top < h ? (top + 6) / 2 - c.ay : c.by;
      clip.frames.push(c);
    }
  };
  if (img.complete) read();
  else img.addEventListener('load', read, { once: true });
}

// A fitted tartan blanket in atlas cells. Keep the rounded cut and buckle
// identical across clips and only shear the columns when the spine tilts.
const checkColors = {
  b: '#471027',
  g: '#ffbd49',
  h: '#ff7260',
  r: '#d62632',
  p: '#891329',
  d: '#5e1024',
  l: '#ffb488',
};
const tartan = [
  '...bbbbbbbbbbbbbbbbbb..',
  '..ghhrrprrgdrhrrprrpgb.',
  '.glllhhlhhghhlllhhlhhgb',
  'bghrrprrhbgdrhrrprrhpgb',
  'bgrrrprrhbgdrhrrprrhpgb',
  'bgpppdpppbgdppppdpppdgb',
  'bgpppdpppbgdppppdpppdgb',
  'bghrrprrhbgdrhrrprrhpgb',
  'bglhhlhhhbggglllhhlhhgb',
  'bgprrprrhbgdgprrprppgb.',
  '.bgppdpppbgggppppgggb..',
  '..bggppppbgdppgggbbb...',
  '....bggggbgdggbbb......',
  '.....bbbbbgdbb.........',
  '.........bggb..........',
].map((row) => Array.from(row, (a) => checkColors[a]));
const coatPixels = tartan.map((row) => row.map((color) => color && parseInt(color.slice(1), 16)));
function motionCoat(data, pose) {
  for (let col = 0; col < 23; col++) {
    const y = pose.back + Math.round(((col - 13) * pose.slope) / 20);
    for (let row = 0; row < tartan.length; row++) {
      const color = coatPixels[row][col];
      if (!color) continue;
      const n = ((y + row) * pose.width + 17 + col) * 4;
      if (!data[n + 3] || !data[n - 1] || !data[n + 7]) continue;
      data[n] = color >> 16;
      data[n + 1] = (color >> 8) & 255;
      data[n + 2] = color & 255;
    }
  }
}

function drawMotion(base, px, g0, pose = 1) {
  const options = fitOn(base.hx, base.hy, base.pitch, pose);
  const shield = pose === 1 && P_.shield,
    band = wearsBand();
  let sprite = base;
  if (options.post || shield || !band) {
    const buf = base.buffer,
      grid = buf.c,
      data = buf.out.data;
    data.set(band ? base._d : base.bare);
    if (shield) motionCoat(data, base);
    if (options.post) {
      if (base.tagX === undefined) fitK(base.pitch);
      else {
        OF.k[2] = OF.k[4] = base.tagX / 2;
        OF.k[3] = OF.k[5] = base.tagY / 2;
      }
      if (base.tilt || base.tagX !== undefined) {
        // The collar turns about the tag independently of the head.
        const angle = Math.PI / 4 + base.tilt;
        OF.k[0] = OF.k[2] - 7 * Math.cos(angle);
        OF.k[1] = OF.k[3] - 7 * Math.sin(angle);
      }
      options.post(data, grid.width, grid.height, grid);
    }
    grid._v = (grid._v || 0) + 1;
    grid._px = buf;
    buf.v = grid._v;
    grid.getContext('2d').putImageData(buf.out, 0, 0);
    sprite = grid;
  }
  if (P_.slow > 0 && st === 'run' && x === main) drawSlowFx(px, g0, sprite);
  litDraw(sprite, px, g0);
  fitFx(px, g0);
  if (pose === 1 && thought && x === main) drawThought(px + OF.x, g0 + OF.y);
}

// Outfits are pixels in Rudi's sprite: added to the motion frame or RB before it is
// lit (outfitPix), so they move with him to the pixel, take the light of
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
  OFM = new Uint32Array(Math.max(RB.width * RB.height, JB.width * JB.height)),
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
// Shared by pixLive and the sheets: the outfit's cells, then its outline around them
const HARD = 0x1000000;
function outfitPix(od, W2, H2, grid = RB) {
  const f = FITP[fit];
  if (!f) return;
  OF.W = W2;
  OF.H = H2;
  OF.X = Math.round((OF.x + grid.ax) * 2);
  OF.Y = Math.round((OF.y + grid.ay) * 2);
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
// Half-pixel versions of the worn accessories in outfits.webp. The near
// lens sits over the eye at (2, -2). Dark seams stay visible in streetlight.
const SCHAL = { L: '#ed5143', R: '#de372f', T: '#c12625', D: '#821a20' },
  GOLD_FIT = {
    P: '#fff6ce',
    Y: '#ffcf52',
    H: '#ffea96',
    O: '#d98922',
    D: '#965421',
    R: '#c5292a',
    B: '#347f9b',
  },
  RED_FIT = {
    H: '#ff8370',
    L: '#ef4e3d',
    R: '#d5322b',
    M: '#b22421',
    D: '#77171b',
    K: '#4d1719',
    S: '#94a1ba',
    W: '#e6ebf4',
    F: '#fffdfa',
  },
  BLACK_FIT = {
    K: '#15151d',
    D: '#26262f',
    G: '#3a3b46',
    L: '#595c6a',
    H: '#888e9e',
    W: '#d4d7de',
    A: '~#1a1920',
  },
  CAP_FIT = { ...BLACK_FIT, R: '#d4312b', M: '#922024', F: '#f65b49' },
  PARTY = {
    R: '#e93735',
    M: '#ad242b',
    Y: '#ffde52',
    O: '#eb9125',
    B: '#2aa5bf',
    C: '#84e6ec',
    D: '#24768c',
  },
  FLIEGER = {
    K: '#382118',
    D: '#5b331e',
    M: '#824825',
    L: '#b17540',
    H: '#d59d65',
    S: '#9f9686',
    W: '#fff3df',
    G: '#9bacb2',
    B: '#5d6b73',
  };
const FITP = {
  muetze(o) {
    // The tip of the Santa hat falls to the side, just behind the ear.
    ofArt(
      [
        '.........LLL.......',
        '.......LLRRRLL.....',
        '......LRRRRRRRL....',
        '....LLRRMRRRRRRL...',
        '...LRRMMRRRRRRRRL..',
        '..LRRMMRRRRMMWFFFF.',
        '..RRMDRRMWWFFFFFFFW',
        '.RRMDMWWFFFFFFFFWWS',
        '.RMD.WFFFFFFWWWSSS.',
        '.MD.WFFFFWWSS......',
        '.D..SWWSS..........',
      ],
      -12,
      -14,
      RED_FIT,
    );
    ofArt(['.FFW.', 'FFFWF', 'FFWWW', 'WWWWS', '.SSS.'], -14, -5 + (o.run ? o.w : 0), RED_FIT);
  },
  schal(o) {
    // The scarf wraps the band. Its fringed ends swing back at speed.
    const [ax, ay, bx, by] = o.k,
      P = SCHAL,
      A = Math.round(ax * 2),
      B = Math.round(ay * 2);
    // Ribbed edges and alternating stitches along the fold.
    const sec = (u, v, du, dv, stitch) => {
      ofC(u - du, v - dv, P.L);
      ofC(u, v, stitch ? P.R : P.T);
      ofC(u + du, v + dv, P.D);
    };
    if (o.pose === 1)
      for (let i = 0; i < 12; i++) {
        // the back end on the run: flies back over the shoulders and waves, more towards its tip
        const v = B + Math.round(-i * 0.08 + Math.sin(t * 13 - i * 0.6) * (0.3 + i * 0.12));
        if (i < 11) sec(A - 1 - i, v, 0, 1, i % 4 === 2);
        else for (let j = -1; j <= 1; j += 2) ofC(A - 1 - i, v + j, P.T);
      }
    // The wrap follows the neck, with the light on the upper fold.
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
        ofC(u, v, P[d < -0.55 ? 'L' : d > 0.55 ? 'D' : st ? 'R' : 'T']);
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
        lean = flat ? 0 : Math.round((sw * n) / 4);
      for (let c = 0; c < 4; c++) {
        if (n === 7 && c % 2) continue;
        const col = P[c === 0 ? 'L' : c === 3 || n === 6 ? 'D' : (n + c) % 2 ? 'R' : 'T'];
        if (flat) ofC(u, gv - 3 + c, col);
        else ofC(u + c - lean, v, col);
      }
      if (flat) u++;
      else v++;
    }
  },
  brille() {
    ofArt(
      [
        '...AAGLLLLGG.GLLG',
        'AAA..KDDHLDDKKDHD',
        '.....KDHLDGDK.DLG',
        '......GLDGDD..DDK',
        '......DDDGGK...K.',
        '.......KKKK......',
      ],
      -7,
      -5,
      BLACK_FIT,
    );
    const glint = Math.floor(((t % 3.2) / 0.45) * 9) - 2;
    if (glint >= 0 && glint < 4) ofArt(['.W', 'H.'], glint, -4, BLACK_FIT);
  },
  krone() {
    ofArt(
      [
        '.....P...P.....',
        'P....Y...Y....P',
        'YO..OYO.OYO..OY',
        '.YOOPHYHYHYOOY.',
        '.HHHHHHHHHHHHY.',
        '..YBYYRYYYBYY..',
        '..OOOOOOOOOOO..',
        '..HHYYYYYYYOY..',
      ],
      -8,
      -14,
      GOLD_FIT,
    );
  },
  fliege(o) {
    const X = Math.round(o.k[4] * 2),
      Y = Math.min(Math.round(o.k[5] * 2), Math.floor(o.gy * 2) - 4);
    ofArtN(
      [
        'HL.......LR',
        'LRRR...LRRM',
        'LRMMHLRMMRM',
        'RRDDRRRDDRM',
        'RRMMDMDRRMM',
        'MRR....MRRD',
        'DD.......DD',
      ],
      X - 5,
      Y - 3,
      RED_FIT,
    );
  },
  cap() {
    ofArt(
      [
        '.......KK............',
        '.....GGMRFFRR........',
        '...LGGMFRRRRFR.......',
        '..GGGDMRRRRRRFR......',
        '.GGGDKRRRRRRRRR......',
        '.GGGDKRRRRRRRMRM.....',
        'GGGDDKRRRRRMMMGGGLG..',
        'DGDDDKRRMMGGGGGGGGGG.',
        'DDDDDKMGGGGDDD..DDDDK',
        'KKK....DDDDK......KK.',
      ],
      -10,
      -13,
      CAP_FIT,
    );
  },
  kopfhoerer() {
    ofArt(
      [
        '......LLLLLG....',
        '....LLGGGGGGLG..',
        '...LGGDDDDDDGGG.',
        '..GGD.......DDGG',
        '..GD..........DD',
        '..HD............',
        '.LHGG...........',
        'HLGGGD..........',
        'LGGGGDK.........',
        'LGGGGDK.........',
        'GGGGDDK.........',
        'GGGDDDK.........',
        '.DDDDK..........',
        '..KKK...........',
      ],
      -10,
      -11,
      BLACK_FIT,
    );
  },
  partyhut(o) {
    ofArt(
      [
        '....BYOM....',
        '....YMRB....',
        '...OMRBCD...',
        '...RRBCYO...',
        '..MRBCYYM...',
        '..RBCYYMRM..',
        '.DBCYYMRRB..',
        '.BCYYMRRBC..',
        '.CYYMRRBCYD.',
        'OYYMRRBCYYO.',
        'YMMRRBCYYOMM',
        '.RRRBCYYOMM.',
      ],
      -7,
      -17,
      PARTY,
    );
    ofArt(['.R.Y.B.', '..BRY..', 'BYRBRYC', '..YBR..'], -5 + (o.run ? o.w : 0), -20, PARTY);
  },
  medaille(o) {
    // The ribbon meets the gold rim in a V. Shorten it on the ground.
    const X = Math.round(o.k[4] * 2),
      Y = Math.round(o.k[5] * 2) - 1,
      sw = o.run ? Math.round(Math.sin(t * 14) * 0.5 - 0.5) : 0,
      cv = Math.min(Y + 3, Math.floor(o.gy * 2) - 8);
    for (let j = 0; j < 4; j++) {
      ofArtN(['RM'], X - 3 + j + sw, cv - 3 + j, RED_FIT);
      ofArtN(['MR'], X + 3 - j + sw, cv - 3 + j, RED_FIT);
    }
    ofArtN(
      ['..OYO..', '.YPPHY.', 'OHHYYYO', 'YHYYOYO', 'OYYYYYO', '.OYYYO.', '..ODO..'],
      X - 3 + sw,
      cv,
      GOLD_FIT,
    );
    o.mu = X - 2 + sw;
    o.mv = cv + 1;
  },
  flieger(o) {
    ofArt(
      [
        '.....LLHHLLL.....',
        '...LLLMMDDDDLLL..',
        '..LMMMDHSWWHDHWS.',
        '.LMMDKSWWGGBHSWGK',
        'LMMDDKHWGGBBHSGGK',
        'MMDDDKDSBBBSKDSD.',
        'DDDKMMMDHHHDMMDD.',
        'KDMMLLLMMMMDDK...',
        'DMLMDKKK.........',
        'MLMMD............',
        'MLMMD............',
        'DMMDK............',
        '.DDD.............',
      ],
      -10,
      -13,
      FLIEGER,
    );
    const sw = o.run ? Math.round(Math.sin(t * 14) * 0.5 - 0.5) : 0;
    ofArt(['MD', 'MD', 'DM'], -8, 0, FLIEGER);
    ofArt(['MD', 'DS', 'MD'], -8 + sw, 3, FLIEGER);
    ofArt(['D', 'M', 'D'], 5 + sw, 5, FLIEGER);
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
  HALOC = { o: '#e9951b', O: '#ffc135', Y: '#ffcb48', y: '#ffe992', W: '#fffce1' },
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
    star(X + 6.5, Y, k < 1);
    star(X, Y + 2.5, k > 4 && k < 5);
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
  const frame = motionFrame();
  if (frame) return drawMotion(frame, px, g0);
  RP = STAND;
  RP.coat = P_.shield ? 1 : 0;
  RP.jaw = chompT > 0 ? 1 : 0;
  fitK(0);
  const op = fitOn(RP.hx + 0.2, RP.hy, 0, 1);
  pixLive(RB, vecP, RPAL, op);
  if (P_.slow > 0 && st === 'run' && x === main) drawSlowFx(px, g0, RB);
  litDraw(RB, px, g0);
  fitFx(px, g0);
}
// thought cloud: two puffs rise from the head, then the cloud pops up with the wish inside.
// Dark rim so it reads on every sky; the item is drawn bare (no power-up glass) and centred
const TH_C = [
    [-4.5, 1, 4.5],
    [0, -1.5, 5.5],
    [4.5, 1, 4.5],
    [0, 2.5, 5],
  ],
  TH_OFF = { treat: [0.5, 1], ball: [0.5, 1], socke: [0.5, 1] },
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
      y: cy - 3.5 + oy - G - (TH_OFF[thought.k] ? 0 : Math.sin(bx / 9) * 1.5),
      k: thought.k,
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
