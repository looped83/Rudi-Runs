/*
 * Rudi Runs – drawing: background, ground, lights and shadows, items and the frame (draw).
 */
'use strict';
/* ---------- draw ---------- */
// the background in four groups, back to front, each drawn for one zone Z
// what moves with the far layer (dFar: the crane's hook, the red lights …) is drawn with it,
// behind the row of houses (mf); dBack stands between that row and the street front
function bgBack(Z, off) {
  tile(Z.far, off * 0.12, 0);
  tileB(Z.farB, off * 0.12);
  if (((t * 1.5) | 0) % 2) {
    const o = -((off * 0.12) % 640);
    for (let b = o; b <= o + 640; b += 640)
      for (let i = 0; i < Z.blinks.length; i++) {
        const q = Z.blinks[i];
        rect((b + q[0]) | 0, q[1] | 0, 1, 2, '#ff4a3a');
      }
  }
  Z.dFar && Z.dFar(off);
  if (Z.mf) {
    diBand(fogL);
    tile(Z.mf, off * 0.22, 0);
  }
  Z.dBack && Z.dBack(off);
}
function bgMid(Z, off) {
  tile(Z.mid, off * 0.35, 0);
  drawLife(Z, off);
  tileB(Z.midB, off * 0.35);
}
function bgNear(Z, off) {
  tile(Z.near, off * 0.6, 0);
  tileB(Z.nearB, off * 0.6);
  Z.dNear && Z.dNear(off);
}
const bgFG = (Z, off) => tile(Z.fg, off * 1.45, H - FGH),
  nbMid = (Z, off) => tile(Z.midB, off * 0.35, 0),
  nbNear = (Z, off) => tile(Z.nearB, off * 0.6, 0);
// the lamps' glow on the street; side -1 / 1: only zone A's lamps left of the seam s / zone B's
// right of it, faded across the soft edge (side 0: all)
function bgLamps(Z, off, s, side) {
  if (!Z.lamps.length) return;
  x.globalCompositeOperation = 'lighter';
  const o = -((off * 0.6) % 384);
  for (let c = o; c < W + 40; c += 384)
    for (let i = 0; i < Z.lamps.length; i++) {
      const l = Z.lamps[i];
      const p = c + l + 2,
        k = side ? (side > 0 ? seamW(p, s) : 1 - seamW(p, s)) : 1;
      if (p > -40 && p < W + 40 && k > 0) {
        x.globalAlpha =
          0.55 *
          k *
          (0.88 + 0.12 * Math.sin(t * 13 + l)) *
          (hsh(((t * 12) | 0) + l) % 90 === 0 ? 0.3 : 1);
        x.drawImage(glow, (p - 32) | 0, G - 6, 64, 16);
      }
    }
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
}
function drawBG(off) {
  const X_ = zX;
  if (!X_) {
    const Z = zone(zA);
    bgBack(Z, off);
    diBand(fog);
    bgMid(Z, off);
    x.globalAlpha = 0.45;
    diBand(fog);
    x.globalAlpha = 1;
    bgNear(Z, off);
    diBand(lane);
    drawGround(Z, off);
    bgLamps(Z, off, 0, 0);
    return;
  }
  const A = zone(X_.a),
    B = zone(X_.b),
    sb = seamX(0.35),
    sn = seamX(0.6);
  seam(bgBack, A, B, off, sb);
  diBand(fog);
  seam(bgMid, A, B, off, sb);
  x.globalAlpha = 0.45;
  diBand(fog);
  x.globalAlpha = 1;
  seam(bgNear, A, B, off, sn);
  diBand(lane);
  seamGround(A, B, off, seamX(1));
  bgLamps(A, off, sn, -1);
  bgLamps(B, off, sn, 1);
}
/* ---------- level change: a soft seam per layer ----------
   The next zone moves in from the right. Its border is tied to each parallax layer (street 1,
   near 0.6, the mid and far layers 0.35, the foreground 1.45), so all seams meet at Rudi when he
   crosses into the zone and the farther layers change later, like a real place coming into view.
   zX = { a, b, ia, ib, d }: zone a (absolute ia) left of the seams, zone b (ib) right of them,
   d the distance to the border (negative once crossed); null outside a change. The sky, colour
   grade and lighting cross-fade with zP, how far the back seam has come across the screen. */
const SEAM = 18,
  ZX = {};
let zX = null;
const seamX = (q) => DX + zX.d * q;
// weight of zone B at screen x for a seam at s: 0 left of the soft edge, 1 right of it
function seamW(px, s) {
  const u = Math.min(1, Math.max(0, (px - s + SEAM) / (2 * SEAM)));
  return u * u * (3 - 2 * u);
}
function zoneMix() {
  zX = null;
  zA = zB = zIdx % NZ;
  zP = 0;
  if (demo || !W) return;
  const ahead = (zIdx + 1) * ZLEN - dist,
    behind = dist - zIdx * ZLEN;
  if (DX + ahead * 0.35 < W + SEAM) {
    ZX.ia = zIdx;
    ZX.d = ahead;
  } else if (zIdx > 0 && DX - behind * 0.35 > -SEAM) {
    ZX.ia = zIdx - 1;
    ZX.d = -behind;
  } else return;
  zX = ZX;
  ZX.ib = ZX.ia + 1;
  ZX.a = zA = ZX.ia % NZ;
  ZX.b = zB = ZX.ib % NZ;
  const u = Math.min(1, Math.max(0, (W + SEAM - seamX(0.35)) / (W + 2 * SEAM)));
  zP = u * u * (3 - 2 * u);
}
// layer fn of zone A left of the seam at s, of zone B right of it; on the soft edge both go
// through the buffer, A fading out and B fading in. Composited with the context's current
// alpha and blend mode, so additive layers (night bloom) work the same way
function seam(fn, A, B, off, s) {
  const l = s - SEAM,
    r = s + SEAM;
  if (r <= 0) return fn(B, off);
  if (l >= W) return fn(A, off);
  if (l > 0) clipX(fn, A, off, -8, l);
  if (r < W) clipX(fn, B, off, r, W + 8);
  const gr = bx.createLinearGradient(l, 0, r, 0);
  gr.addColorStop(0, 'rgba(0,0,0,0)');
  gr.addColorStop(0.25, 'rgba(0,0,0,.16)');
  gr.addColorStop(0.5, 'rgba(0,0,0,.5)');
  gr.addColorStop(0.75, 'rgba(0,0,0,.84)');
  gr.addColorStop(1, 'rgba(0,0,0,1)');
  viaBuf(fn, A, off, l, r, 0, H, gr, 'destination-out');
  viaBuf(fn, B, off, l, r, 0, H, gr, 'destination-in');
}
function clipX(fn, Z, off, a, b) {
  x.save();
  x.beginPath();
  x.rect(a, -8, b - a, H + 16);
  x.clip();
  fn(Z, off);
  x.restore();
}
// draws fn for zone Z into the buffer within x a…b, y y0…y1, masks it with gr (op) and puts it
// on the canvas; only that strip is cleared, drawn and copied
function viaBuf(fn, Z, off, a, b, y0, y1, gr, op) {
  const p0 = Math.max(0, Math.floor(a * S)),
    p1 = Math.min(W * S, Math.ceil(b * S)),
    q0 = Math.max(0, Math.floor(y0 * S)),
    q1 = Math.min(H * S, Math.ceil(y1 * S));
  if (p1 <= p0 || q1 <= q0) return;
  const m = x,
    ga = p0 / S,
    gb = q0 / S,
    gw = (p1 - p0) / S,
    gh = (q1 - q0) / S;
  x = bx;
  bx.setTransform(S, 0, 0, S, 0, 0);
  bx.save();
  bx.beginPath();
  bx.rect(ga, gb, gw, gh);
  bx.clip();
  bx.clearRect(ga, gb, gw, gh);
  fn(Z, off);
  bx.globalAlpha = 1;
  bx.globalCompositeOperation = op;
  bx.fillStyle = gr;
  bx.fillRect(ga, gb, gw, gh);
  bx.restore();
  x = m;
  x.drawImage(bufC, p0, q0, p1 - p0, q1 - q0, ga, gb, gw, gh);
}
// the street's seam follows its perspective: a straight line from s on the horizon to where the
// widening rows put it at the bottom edge. Zone A is opaque everywhere, so only B is faded in
function seamGround(A, B, off, s) {
  const s1 = W / 2 + (s - W / 2) * (1 + PK()),
    lo = Math.min(s, s1) - SEAM,
    hi = Math.max(s, s1) + SEAM;
  if (hi <= 0) return drawGround(B, off);
  if (lo >= W) return drawGround(A, off);
  clipX(drawGround, A, off, -8, hi);
  // gradient across the slanted line: its normal, SEAM to either side of the horizon point
  const dx = s1 - s,
    dy = H - G,
    n = Math.hypot(dx, dy),
    nx = (dy / n) * SEAM,
    ny = (-dx / n) * SEAM,
    gr = bx.createLinearGradient(s - nx, G - ny, s + nx, G + ny);
  gr.addColorStop(0, 'rgba(0,0,0,0)');
  gr.addColorStop(0.5, 'rgba(0,0,0,.5)');
  gr.addColorStop(1, 'rgba(0,0,0,1)');
  viaBuf(drawGround, B, off, lo, W, G, H, gr, 'destination-in');
}
const PK = () => (PORT ? 0.85 : 0.45);
function drawGround(Z, off) {
  const gw = Z.gw,
    tw = Z.gnd.width,
    rows = (H - G) * S,
    k = PK(),
    o0 = (off * S) % tw;
  for (let r = 0; r < rows; r++) {
    const s = 1 + (r / rows) * k,
      sw = (W * S) / s;
    x.drawImage(gw, o0 + (W * S - sw) / 2, r, sw, 1, 0, G + r / S, W, 1 / S);
  }
}
function tileFG(off) {
  x.globalAlpha = 0.92;
  if (zX) seam(bgFG, zone(zX.a), zone(zX.b), off, seamX(1.45));
  else bgFG(zone(zA), off);
  x.globalAlpha = 1;
}
function persp(y) {
  return 1 + ((y - G) / (H - G)) * PK();
}
// lamps in view (x), the height of each one's head (LYc) and its weight (LKc): during a level
// change zone A's lamps fade out across the near seam and zone B's fade in
function lampXs(off) {
  const L = [];
  LYc.length = LKc.length = 0;
  if (zX) {
    const sn = seamX(0.6);
    lampsOf(ZC[zX.a], off, L, sn, -1);
    lampsOf(ZC[zX.b], off, L, sn, 1);
  } else lampsOf(ZC[zA], off, L, 0, 0);
  return L;
}
function lampsOf(Z, off, L, s, side) {
  if (!Z || !Z.lamps.length) return;
  const o = -((off * 0.6) % 384);
  for (let c = o - 384; c < W + 40; c += 384)
    for (let i = 0; i < Z.lamps.length; i++) {
      const l = Z.lamps[i];
      const p = c + l + 2,
        k = side ? (side > 0 ? seamW(p, s) : 1 - seamW(p, s)) : 1;
      if (p > -60 && p < W + 60 && k > 0.5) {
        L.push(p);
        LYc.push(Z.lampY);
        LKc.push(k);
      }
    }
}
function castShadow(ox, w, LX) {
  const best = nearLamp(ox, LX),
    bd = ox - best;
  if (best === null || Math.abs(bd) > 90) return;
  const dir = Math.sign(bd) || 1,
    len = Math.min(34, 8 + 900 / Math.max(12, Math.abs(bd))),
    a = 0.32 * (1 - Math.abs(bd) / 90);
  x.imageSmoothingEnabled = true;
  x.globalAlpha = a;
  x.drawImage(shadow, dir > 0 ? ox - w * 0.2 : ox - len + w * 0.2, G - 1.5, len, 4);
  x.globalAlpha = 1;
  x.imageSmoothingEnabled = false;
}
// opacity of the reflection per zone, and its fade (rebuilt when the street's height changes)
const REFA = [0.55, 0.85, 0.4, 0.6, 0.6, 0.6, 0.55, 0.4, 0.85, 0.65, 0.6, 0.7, 0.55, 0.35];
let refGr = null,
  refRows = 0;
function reflect() {
  const h = H - G,
    rows = h * S,
    g = refC.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = 'source-over';
  g.clearRect(0, 0, refC.width, refC.height);
  for (let r = 0; r < rows; r += 2) {
    const sy = G * S - r - 2;
    if (sy < 0) break;
    const ofs = Math.sin(r * 0.3 + t * 2.4) * 1.2 * (1 + r / rows);
    g.drawImage(cv, 0, sy, W * S, 2, ofs, r, W * S, 2);
  }
  g.globalCompositeOperation = 'destination-in';
  if (rows !== refRows) {
    refRows = rows;
    refGr = g.createLinearGradient(0, 0, 0, rows);
    refGr.addColorStop(0, 'rgba(0,0,0,.55)');
    refGr.addColorStop(0.5, 'rgba(0,0,0,.18)');
    refGr.addColorStop(1, 'rgba(0,0,0,0)');
  }
  g.fillStyle = refGr;
  g.fillRect(0, 0, refC.width, rows);
  x.globalAlpha = REFA[zA] + (REFA[zB] - REFA[zA]) * zP;
  x.drawImage(refC, 0, 0, refC.width, rows, 0, G, W, h);
  x.globalAlpha = 1;
}
function godRays(LX) {
  x.imageSmoothingEnabled = true;
  x.globalCompositeOperation = 'lighter';
  LX.forEach((p, i) => {
    const ly = LYc[i],
      fl =
        (0.85 + 0.15 * Math.sin(t * 11 + p)) *
        (hsh(((t * 12) | 0) + (p | 0)) % 90 === 0 ? 0.3 : 1) *
        (2 * LKc[i] - 1),
      hgt = G - ly + 4;
    x.globalAlpha = 0.42 * fl;
    x.drawImage(ray, p - 20, ly + 2, 40, hgt);
    x.globalAlpha = 0.55 * fl;
    x.drawImage(glow, p - 10, ly - 8, 20, 20);
    x.globalAlpha = 0.6 * fl;
    x.fillStyle = '#fff6e0';
    x.fillRect(p - 5, ly + 1.75, 10, 0.5);
    x.fillRect(p - 0.25, ly - 3, 0.5, 9);
  });
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
  x.imageSmoothingEnabled = false;
}
function puBubble(X, Y, bx) {
  const wb = Math.round(Math.sin(t * 5 + bx * 0.1)),
    ha = t * 3;
  x.globalAlpha = 0.3 + 0.1 * Math.sin(t * 6);
  rect(X - 2 - wb, Y - 2 + wb, 12 + 2 * wb, 12 - 2 * wb, '#8ccfff');
  x.globalAlpha = 1;
  rect(X - 1 - wb, Y - 3 + wb, 10 + 2 * wb, 1, '#fff');
  rect(X - 1 - wb, Y + 10 - wb, 10 + 2 * wb, 1, '#fff');
  rect(X - 3 - wb, Y - 1 + wb, 1, 10 - 2 * wb, '#fff');
  rect(X + 10 + wb, Y - 1 + wb, 1, 10 - 2 * wb, '#fff');
  rect((X + 4 + Math.cos(ha) * 6) | 0, (Y + 4 + Math.sin(ha) * 6) | 0, 2, 1, '#fff');
}
// the bolt of the turbo icon, rows of y, x0, width; the sock's two parts
const ZOOMR = [0, 4, 4, 1, 3, 4, 2, 2, 4, 3, 1, 7, 4, 4, 3, 5, 3, 3, 6, 2, 3, 7, 2, 2],
  SOCKE = [
    [1, 0, 3, 6, '#e9e3d3'],
    [1, 4, 6, 3, '#e9e3d3'],
  ],
  // the bone (4 turn frames, plain and gold) and ball (round, squashed) sprites by index
  BONES = [],
  BALLS = [];
function boneHD(gd, k) {
  const bc = gd ? '#ffcf4a' : '#f4e4c1',
    hl = gd ? '#fff3b0' : '#fff8e6';
  return hd((gd ? 'gbone' : 'bone') + k, 11, 8, 2, 2, [bc, gd ? '#d99a1e' : '#d9c49a', hl], (g) => {
    g.translate(3.5, 2);
    g.scale([1, 0.72, 0.36, 0.72][k], 1);
    for (const [a, c] of [
      [-3, -1],
      [-3, 1],
      [3, -1],
      [3, 1],
    ])
      V.el(g, a, c, 1.35, 1.35, bc);
    V.rr(g, -3, -0.9, 6, 1.8, 0.6, bc);
    V.ln(g, [-2.4, -0.3, 2.4, -0.3], 0.4, hl);
  });
}
function ballHD(sq) {
  return hd('ball' + sq, 11, 10, 2, 2, ['#d8ec3a', '#f5ffd0', '#a8bc20'], (g) => {
    if (sq) V.el(g, 3.5, 3.4, 3.9, 2.3, '#d8ec3a');
    else V.el(g, 3.5, 2.6, 3, 3, '#d8ec3a');
    g.strokeStyle = '#f5ffd0';
    g.lineWidth = 0.55;
    g.beginPath();
    g.arc(1, 2.6, 2.4, -1, 1);
    g.stroke();
    g.beginPath();
    g.arc(6, 2.6, 2.4, Math.PI - 1, Math.PI + 1);
    g.stroke();
  });
}
function drawItem(b) {
  const X = hp(b.x),
    Y = hp(G + b.y + Math.sin(b.x / 9) * 1.5);
  if (b.k === 'treat') {
    const k = ((t * 7 + b.x * 0.08) | 0) % 4,
      i = (b.gold ? 4 : 0) + k;
    drawHD(BONES[i] || (BONES[i] = boneHD(i >> 2, k)), X, Y);
    if (((t * 3 + b.x * 0.05) | 0) % 5 === 0) {
      rect(X + 8, Y - 3, 0.5, 3, '#fff');
      rect(X + 6.75, Y - 1.75, 3, 0.5, '#fff');
    }
    return;
  }
  if (b.k === 'socke') {
    const sw = Math.sin(t * 5 + b.x * 0.1) * 0.5;
    spr(X, Y + sw, SOCKE);
    rect(X + 1, Y + sw + 1, 3, 1, '#d8343a');
    rect(X + 1, Y + sw + 3, 3, 1, '#2a5ab8');
    rect(X + 1, Y + sw + 5.5, 3, 1, '#d8343a');
    rect(X + 5.5, Y + sw + 4, 1.5, 3, '#c8c4bc');
    rect(X + 1, Y + sw, 3, 0.5, '#fff');
    return;
  }
  if (b.k === 'ball') {
    const bb = Math.abs(Math.sin(t * 6 + b.x * 0.05)),
      sq = bb < 0.18 ? 1 : 0,
      Yb = Y - Math.round(bb * (b.think ? 3 : 10)) / 2;
    drawHD(BALLS[sq] || (BALLS[sq] = ballHD(sq)), X, Yb);
    return;
  }
  // in the game a glass bubble marks power-ups; the menu shows the bare icon (b.bare)
  if (!b.bare) puBubble(X, Y, b.x);
  if (b.k === 'mantel') {
    rect(X + 1, Y + 2, 7, 5, '#c8343a');
    rect(X + 3, Y + 2, 1, 5, '#7a1a20');
    rect(X + 6, Y + 2, 1, 5, '#7a1a20');
    rect(X + 1, Y + 4, 7, 1, '#7a1a20');
    rect(X + 1, Y + 1, 2, 1, '#c8343a');
  } else if (b.k === 'zoom') {
    // Turbo: lightning bolt with a lit edge, Rudi races, unbeatable
    for (let i = 0; i < ZOOMR.length; i += 3)
      rect(X + ZOOMR[i + 1], Y + ZOOMR[i], ZOOMR[i + 2], 1, '#ffd25f');
    rect(X + 4, Y, 3, 1, '#fff3b0');
    rect(X + 1, Y + 3, 4, 1, '#fff3b0');
    rect(X + 6, Y + 3, 2, 1, '#ffb02e');
    rect(X + 5, Y + 4, 2, 1, '#ffb02e');
    rect(X + 4, Y + 5, 2, 1, '#ffb02e');
  } else if (b.k === 'mag') {
    rect(X + 1, Y + 3, 7, 3, '#d8607a');
    rect(X, Y + 4, 1, 1, '#d8607a');
    rect(X + 8, Y + 4, 1, 1, '#d8607a');
    rect(X + 2, Y + 3, 5, 1, '#f0a0b0');
    rect(X + 3, Y + 5, 1, 1, '#fff');
    rect(X + 5, Y + 4, 1, 1, '#fff');
  } else if (b.k === 'herz') {
    rect(X + 1, Y + 1, 2, 1, '#ff4a5a');
    rect(X + 5, Y + 1, 2, 1, '#ff4a5a');
    rect(X, Y + 2, 8, 2, '#ff4a5a');
    rect(X + 1, Y + 4, 6, 1, '#ff4a5a');
    rect(X + 2, Y + 5, 4, 1, '#ff4a5a');
    rect(X + 3, Y + 6, 2, 1, '#ff4a5a');
    rect(X + 1, Y + 2, 1, 1, '#ffb0b8');
    rect(X + 1.5, Y + 1.5, 0.5, 0.5, '#fff');
  } else if (b.k === 'pfeife') {
    // silver whistle: big round chamber with a slot on top, short mouthpiece to the left, a
    // yellow cord ring, sound marks rising from the slot
    rect(X + 4, Y + 3, 4, 1, '#c9cde8');
    rect(X + 3, Y + 4, 6, 3, '#c9cde8');
    rect(X + 4, Y + 7, 4, 1, '#8e93bf');
    rect(X + 8, Y + 5, 1, 2, '#8e93bf');
    rect(X, Y + 3, 4, 2, '#c9cde8');
    rect(X, Y + 3, 4, 0.5, '#fff');
    rect(X, Y + 4.5, 3, 0.5, '#8e93bf');
    rect(X + 5, Y + 3, 2, 1, '#3a3d5e');
    rect(X + 4, Y + 4, 1, 1, '#fff');
    rect(X + 9, Y + 6, 1, 1, '#ffd25f');
    rect(X + 9, Y + 4, 1, 1, '#ffd25f');
    rect(X + 10, Y + 5, 0.5, 1, '#ffd25f');
    rect(X + 4.5, Y, 1, 2, '#fff');
    rect(X + 7, Y, 1, 2, '#fff');
  } else {
    // rubber duck: round head with eye and orange beak, plump body, tail up, a wing
    rect(X + 2, Y, 3, 1, '#ffd25f');
    rect(X + 1, Y + 1, 5, 3, '#ffd25f');
    rect(X + 2, Y + 4, 3, 1, '#ffd25f');
    rect(X - 1, Y + 2, 2, 1, '#ff8a2e');
    rect(X - 1, Y + 3, 1, 0.5, '#d86010');
    rect(X + 2, Y + 1, 1, 1, '#111');
    rect(X + 2, Y, 1, 0.5, '#fff3b0');
    rect(X + 1, Y + 5, 8, 2, '#ffd25f');
    rect(X + 2, Y + 7, 6, 1, '#e8a820');
    rect(X + 8, Y + 3, 1, 2, '#ffd25f');
    rect(X + 9, Y + 3, 1, 1, '#ffd25f');
    rect(X + 4, Y + 5, 3, 1, '#e8a820');
    rect(X + 5, Y + 6, 2, 0.5, '#e8a820');
  }
}
// flag at the farthest run so far: pole, waving gold pennant, label above
function drawFlag(fx) {
  if (fx < -20 || fx > W + 30) return;
  const X = hp(fx),
    top = G - 24;
  rect(X - 2, G - 1.5, 5, 1.5, '#4a4e78');
  rect(X, top, 1, 23, '#e8ecff');
  rect(X + 1, top, 0.5, 23, '#9aa0c8');
  rect(X - 0.5, top - 1.5, 2, 1.5, '#ffd27a');
  for (let k = 0; k < 13; k++) {
    const h = Math.max(1, 8 - k * 0.55),
      y = top + 0.5 + (8 - h) / 2 + Math.round(Math.sin(t * 9 - k * 0.6) * 1.2) * 0.5;
    rect(X + 1 + k, y, 1, h, k % 4 < 2 ? '#ffd27a' : '#ffb84a');
    rect(X + 1 + k, y, 1, 0.5, '#fff0b0');
    rect(X + 1 + k, y + h - 0.5, 1, 0.5, '#c97a20');
  }
  x.font = '8px "Press Start 2P", monospace';
  const tw = x.measureText('REKORD').width,
    tx = (X + 7 - tw / 2) | 0;
  x.fillStyle = '#0c0d26';
  x.fillText('REKORD', tx + 1, top - 2);
  x.fillStyle = '#ffd27a';
  x.fillText('REKORD', tx, top - 3);
}
const ZOOM_C = ['#ff5f5f', '#ffa14d', '#ffd25f', '#b6ff5f', '#5fd3ff', '#a07fc0'];
// the sky with its clouds and stars, a shooting star, the plane, the flock and the moon's rays
function drawSky(off) {
  const sa = skyOf(zA),
    sb = skyOf(zB),
    fb = zP > 0 && sb !== sa;
  di(sa, 0, 0);
  if (fb) {
    x.globalAlpha = zP;
    di(sb, 0, 0);
    x.globalAlpha = 1;
  }
  // the clouds belong to the sky (its colours): during a level change the next ones fade in
  for (let i = 0; i < clouds.length; i++) {
    const c = clouds[i];
    const span = W + 100,
      cx = hp(((((c.x - off * c.p - t * c.v) % span) + span) % span) - 90);
    cloudAt(sa.cl[c.k], cx, c.y | 0, c.a * (fb ? 1 - zP : 1));
    if (fb) cloudAt(sb.cl[c.k], cx, c.y | 0, c.a * zP);
  }
  if (night > 0) {
    x.fillStyle = 'rgba(8,10,40,' + night * 0.55 + ')';
    x.fillRect(0, 0, W, G);
  }
  for (let i = 0, ss = sa.st; i < 6 && ss.length; i++) {
    const s = ss[(i * 37 + ((t * 1.5) | 0) * 13) % ss.length];
    rect(s[0], s[1], 1, 1, '#fff');
    x.globalAlpha = 0.5;
    rect(s[0] - 1, s[1], 3, 1, '#fff');
    rect(s[0], s[1] - 1, 1, 3, '#fff');
    x.globalAlpha = 1;
  }
  if (shoot) {
    const a = shoot.life / 0.6,
      sx = shoot.x - (1 - a) * 60,
      sy = shoot.y + (1 - a) * 24;
    for (let k = 0; k < 8; k++) {
      x.globalAlpha = a * (1 - k / 8);
      rect((sx + k * 2.5) | 0, (sy - k) | 0, 1, 1, '#fff');
    }
    x.globalAlpha = 1;
  }
  {
    const px = plane.x | 0,
      py = plane.y | 0;
    rect(px, py, 5, 1, '#0e0f2a');
    rect(px + 3, py - 1, 1, 1, '#0e0f2a');
    if (((t * 2) | 0) % 2) rect(px, py, 1, 1, '#ff4a3a');
    else rect(px + 4, py, 1, 1, '#fff');
  }
  if (flock) {
    for (let i = 0; i < 7; i++) {
      const f = ((t * 7 + i * 0.7) | 0) % 2,
        yy = (flock.y + Math.abs(i - 3) * 3) | 0,
        xx = (flock.x + (i - 3) * 5) | 0;
      if (f) {
        rect(xx - 1, yy - 1, 1, 1, '#1a1838');
        rect(xx + 1, yy - 1, 1, 1, '#1a1838');
      } else {
        rect(xx - 1, yy + 1, 1, 1, '#1a1838');
        rect(xx + 1, yy + 1, 1, 1, '#1a1838');
      }
      rect(xx, yy, 1, 1, '#1a1838');
    }
  }
  x.globalCompositeOperation = 'lighter';
  x.globalAlpha = 0.5 + 0.12 * Math.sin(t * 0.4);
  di(mrays, 0, 0);
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
}
// the night darkens the scene, the windows of the middle and near rows keep their light
function nightShade(off) {
  if (night > 0) {
    x.globalCompositeOperation = 'multiply';
    x.fillStyle =
      'rgb(' +
      ((255 - night * 120) | 0) +
      ',' +
      ((255 - night * 110) | 0) +
      ',' +
      ((255 - night * 60) | 0) +
      ')';
    x.fillRect(-4, -4, W + 8, H + 8);
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = night * 0.45;
    if (zX) {
      const A = zone(zX.a),
        B = zone(zX.b);
      seam(nbMid, A, B, off, seamX(0.35));
      seam(nbNear, A, B, off, seamX(0.6));
    } else {
      const Z = zone(zA);
      nbMid(Z, off);
      nbNear(Z, off);
    }
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  }
}
// cars and the bus on the road in front, smaller with the distance
function drawCars() {
  for (let ci = 0; ci < cars.length; ci++) {
    const c = cars[ci];
    const X = c.x | 0,
      Y = G + 50,
      ps = persp(Y - 3);
    x.save();
    x.translate((W / 2) * (1 - ps), Y * (1 - ps));
    x.scale(ps, ps);
    if (c.bus) {
      x.fillStyle = 'rgba(255,240,190,.12)';
      x.beginPath();
      x.moveTo(X, Y - 5);
      x.lineTo(X - 40, Y - 9);
      x.lineTo(X - 40, Y + 2);
      x.fill();
      spr(X, Y, [
        [0, -17, 46, 15, '#f5c400'],
        [3, -3, 6, 3, '#111'],
        [36, -3, 6, 3, '#111'],
      ]);
      for (let i = 0; i < 8; i++) {
        rect(X + 5 + i * 5, Y - 15.5, 4, 3.5, '#fff3c4');
        rect(X + 5 + i * 5, Y - 9.5, 4, 3.5, i === 5 ? '#3a3d4e' : '#fff3c4');
      }
      rect(X, Y - 15.5, 3, 3.5, '#9ad0ff');
      rect(X, Y - 9.5, 3, 5, '#9ad0ff');
      rect(X, Y - 17, 46, 0.5, '#e8ecff');
      rect(X + 0.5, Y - 4.5, 2, 1, '#fff6c0');
      rect(X + 45, Y - 5, 1, 2, '#ff4a3a');
      rect(X + 7, Y - 12, 36, 0.5, '#d8a800');
      x.fillStyle = '#14163a';
      x.fillRect(X + 1, Y - 19.5, 9, 2.5);
      pxText(x, 'M29', X + 2, Y - 19, '#ff9a2e', 0.5);
      x.restore();
      continue;
    }
    x.fillStyle = 'rgba(255,240,190,.12)';
    x.beginPath();
    x.moveTo(X, Y - 6);
    x.lineTo(X - 40, Y - 10);
    x.lineTo(X - 40, Y + 2);
    x.fill();
    spr(X, Y, [
      [0, -7, 30, 5, c.c],
      [6, -12, 16, 5, c.c],
      [2, -2, 6, 2, '#111'],
      [21, -2, 6, 2, '#111'],
    ]);
    rect(X + 8, Y - 11, 5, 3, '#5b7fb0');
    rect(X + 15, Y - 11, 5, 3, '#5b7fb0');
    rect(X + 8, Y - 11, 1, 1, '#9ad0ff');
    rect(X, Y - 6, 2, 2, '#fff6c0');
    rect(X + 29, Y - 6, 1, 2, '#ff4a3a');
    rect(X + 6, Y - 13, 16, 1, SN);
    x.restore();
  }
}
// the glow around treats and power-ups
function itemGlows() {
  x.globalCompositeOperation = 'lighter';
  for (let i = 0; i < items.length; i++) {
    const b = items[i];
    const big = b.k !== 'treat' && b.k !== 'ball';
    x.globalAlpha = big ? 0.5 : 0.28;
    const r = big ? 28 : 16;
    x.drawImage(glow, (b.x + 4 - r / 2) | 0, (G + b.y + 3 - r / 2) | 0, r, r);
  }
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
}
// Rudi's paw prints in the snow
function drawPrints(off) {
  for (let i = 0; i < prints.length; i++) {
    const p = prints[i];
    const sx = hp(p.wx - off);
    if (sx < -4 || sx > W) continue;
    x.globalAlpha = 0.55;
    rect(sx, G + 0.5 + p.r * 0.5, 1.5, 0.5, '#5a6494');
    rect(sx + 0.25, G + 0.5 + p.r * 0.5 - 0.5, 0.5, 0.5, '#7a84b4');
    x.globalAlpha = 1;
  }
}
// the shadows of the obstacles on the ground, and the ones the lamps cast
function obShadows(LX) {
  for (let i = 0; i < obs.length; i++) {
    const o = obs[i];
    if (!OB[o.k].fly && !o.flee) {
      const w = OB[o.k].mw + 8;
      x.drawImage(shadow, (o.x - 4) | 0, G - 2, w, 6);
      castShadow(o.x + w / 2 - 4, w, LX);
    }
  }
}
// the obstacles, a knocked one tumbling about its middle
function drawObs() {
  for (let i = 0; i < obs.length; i++) {
    const o = obs[i];
    const ob = OB[o.k],
      X = hp(o.x),
      Y = hp(G + o.fy);
    if (!o.rot) {
      ob.draw(X, Y, o);
      continue;
    }
    // tumbling about its middle
    const cx = X + ob.mw / 2,
      cy = Y - ob.mh / 2;
    x.save();
    x.translate(cx, cy);
    x.rotate(o.rot);
    x.translate(-cx, -cy);
    ob.draw(X, Y, o);
    x.restore();
  }
}
// the particles
function drawParts() {
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    x.globalAlpha = Math.max(0, Math.min(1, p.life * 2.5));
    const z = p.life > 0.25 ? 1 : 0.5;
    rect(hp(p.x), hp(G + p.y), z, z, p.c);
  }
  x.globalAlpha = 1;
}
// Rudi with his shadow and the marks of his power-ups; stars over him after the round
function drawDog(LX) {
  const lift = -dog.h;
  const sw = Math.max(10, 28 - lift * 0.3);
  x.imageSmoothingEnabled = true;
  x.globalAlpha = Math.max(0.35, 1 - lift / 60);
  x.drawImage(shadow, DX + 13 - sw / 2, G - 2, sw, 7);
  x.globalAlpha = 1;
  if (lift < 6) castShadow(DX + 13, 22, LX);
  x.imageSmoothingEnabled = false;
  if (P_.zoom > 0) {
    for (let i = 0; i < 6; i++)
      for (let k = 0; k < 6; k++)
        rect(
          DX - 20 + k * 4,
          (G + dog.h - 13 + i + Math.sin(t * 14 + k) * 1.2) | 0,
          4,
          1,
          ZOOM_C[i],
        );
  }
  if (P_.mag > 0) {
    x.globalAlpha = 0.18 + 0.08 * Math.sin(t * 8);
    x.strokeStyle = '#ff9ab0';
    x.beginPath();
    x.arc(DX + 14, G + dog.h - 10, 30 + Math.sin(t * 6) * 3, 0, 7);
    x.stroke();
    x.globalAlpha = 1;
  }
  const s = dog.air ? 'air' : 'run';
  if (st === 'dying' || st === 'over')
    rudiRot(DX + 13 + dieX, G + dog.h - 10 + (3 * dieA) / Math.PI, dieA);
  else if ((st !== 'start' || demo) && !(P_.inv > 0 && ((t * 12) | 0) % 2))
    rudi(DX, hp(G + dog.h), s);
  if (P_.dbl > 0 && !dog.dbl) rect(DX + 8, (G + dog.h - 26) | 0, 3, 2, '#ffd25f');
  if (st === 'over')
    for (let i = 0; i < 3; i++) {
      const a = t * 4 + i * 2.1,
        sx = (DX + 13 + dieX + Math.cos(a) * 8) | 0,
        sy = (G - 22 + Math.sin(a) * 2) | 0;
      rect(sx, sy, 1, 1, '#ffd27a');
      rect(sx - 1, sy, 3, 1, 'rgba(255,210,122,.5)');
    }
}
// falling snow, the flakes near a lamp lit
function drawSnow(LX) {
  const nAct = Math.floor(
    snow.length * (0.45 + 0.4 * (0.5 + 0.5 * Math.sin(t * 0.05)) + gust * 0.3),
  );
  for (let si = 0; si < snow.length && si < nAct; si++) {
    const f = snow[si];
    let lit = false;
    if (f.y < G)
      for (let i = 0; i < LX.length; i++)
        if (f.y > LYc[i] && Math.abs(f.x - LX[i]) < 6 + (f.y - LYc[i]) * 0.32) {
          lit = true;
          break;
        }
    x.globalAlpha = lit ? 1 : f.z ? 0.9 : 0.6;
    rect(
      hp(f.x),
      hp(f.y),
      (f.z ? 1.5 : 0.5) + (lit ? 0.5 : 0),
      (f.z ? 1.5 : 0.5) + (lit ? 0.5 : 0),
      lit ? '#fff0c8' : '#f2f4ff',
    );
  }
  x.globalAlpha = 1;
  if (gust > 0.05) {
    x.globalAlpha = gust * 0.35;
    for (let i = 0; i < 14; i++) {
      const ly = ((i * 53 + t * 40) % H) | 0,
        lx = ((((i * 97 - t * (300 + gust * 500)) % (W + 60)) + W + 60) % (W + 60)) - 30;
      rect(hp(lx), ly, 10 + (i % 3) * 8, 0.5, '#e8ecff');
    }
    x.globalAlpha = 1;
  }
}
// over the whole picture: gusts, bokeh flakes, the zone's colour grade, turbo streaks, vignette and flash
function screenFx() {
  x.imageSmoothingEnabled = true;
  x.globalAlpha = 0.35;
  for (let i = 0; i < flakes.length; i++) {
    const f = flakes[i];
    x.drawImage(bokeh, f.x | 0, f.y | 0, 16 * f.z, 16 * f.z);
  }
  x.globalAlpha = 1;
  x.imageSmoothingEnabled = false;
  {
    x.globalCompositeOperation = 'soft-light';
    x.globalAlpha = 0.35 * (1 - zP);
    rect(0, 0, W, H, GRADE[zA]);
    if (zP > 0) {
      x.globalAlpha = 0.35 * zP;
      rect(0, 0, W, H, GRADE[zB]);
    }
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  }
  if (P_.zoom > 0 && !calm) {
    x.globalAlpha = 0.5;
    for (let i = 0; i < 10; i++) {
      const ly = ((i * 37 + t * 900) % H) | 0,
        lx = ((((i * 91 - t * 1400) % W) + W) % W) | 0;
      rect(lx, ly, 18 + (i % 3) * 10, 1, '#fff');
    }
    x.globalAlpha = 1;
  }
  di(vig, 0, 0);
  if (flash > 0) {
    x.globalAlpha = calm ? Math.min(0.12, flash * 0.3) : Math.min(0.5, flash);
    rect(0, 0, W, H, '#fff6e0');
    x.globalAlpha = 1;
  }
}
// the score pops
function drawPops() {
  x.font = '8px "Press Start 2P", monospace';
  for (let i = 0; i < pops.length; i++) {
    const p = pops[i];
    x.globalAlpha = Math.min(1, p.life * 3);
    const tw = x.measureText(p.txt).width,
      px = Math.max(2, Math.min(W - tw - 2, p.x)) | 0;
    x.fillStyle = '#0c0d26';
    x.fillText(p.txt, px + 1, (G + p.y + 1) | 0);
    x.fillStyle = p.life > 0.78 ? '#fff' : p.c;
    x.fillText(p.txt, px, (G + p.y) | 0);
  }
  x.globalAlpha = 1;
}
function draw() {
  const off = dist + dOff;
  // dusk turns to night over a round; the attract run keeps the dusk, so its loop shows no seam
  night = demo ? 0 : Math.min(1, dist / 16000);
  x.setTransform(S, 0, 0, S, 0, 0);
  x.imageSmoothingEnabled = false;
  zoneMix();
  drawSky(off);
  x.save();
  if (shake > 0 && !calm) x.translate(((rnd() - 0.5) * shake) | 0, ((rnd() - 0.5) * shake) | 0);
  drawBG(off);
  nightShade(off);
  drawCars();
  itemGlows();
  // lamps in view: lighting of sprites (LXc), shadows, god rays, snow and the WebGL lamps
  const LX = (LXc = lampXs(off));
  drawPrints(off);
  drawWalkers(off);
  drawDecos();
  drawGPig();
  obShadows(LX);
  if (!demo && bestD >= 300 && st !== 'start') drawFlag(DX + 24 + bestD - dist);
  for (let i = 0; i < items.length; i++) drawItem(items[i]);
  drawObs();
  drawParts();
  drawDog(LX);
  reflect();
  godRays(LX);
  tileFG(off);
  x.restore();
  drawSnow(LX);
  screenFx();
  drawPops();
  if (GLP) GLP.render();
}
