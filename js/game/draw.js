/*
 * Rudi Runs – drawing: background, ground, lights and shadows, items and the frame (draw).
 */
'use strict';
/* ---------- draw ---------- */
// the background in four groups, back to front, each drawn for one zone Z
// what moves with the far layer (dFar: the crane's hook, the red lights …) is drawn with it,
// behind the row of houses (mf); dBack stands between that row and the street front
function bgBack(Z, off) {
  if (Z.scene) return Z.scene.back(off);
  OCZ = Z;
  OCO = off;
  OCD = 0;
  tile(Z.far, off * 0.12, 0);
  tileB(Z.farB, off * 0.12);
  if (((t * 1.5) | 0) % 2) {
    const o = -((off * 0.12) % 640);
    for (let b = o; b <= o + 640; b += 640)
      for (let i = 0; i < Z.blinks.length; i++) {
        const q = Z.blinks[i];
        const qx = (b + q[0]) | 0;
        rect(qx, q[1] | 0, 1, 2, '#ff4a3a');
        bcn(qx + 0.5, q[1] + 1);
      }
  }
  Z.dFar && Z.dFar(off);
  if (Z.mf) {
    diBand(fogL);
    tile(Z.mf, off * 0.22, 0);
  }
  OCD = 1;
  Z.dBack && Z.dBack(off);
  OCZ = null;
}
function bgMid(Z, off) {
  if (Z.scene) return Z.scene.mid(off);
  tile(Z.mid, off * 0.35, 0);
  OCZ = Z;
  OCO = off;
  OCD = 2;
  drawLife(Z, off);
  OCZ = null;
  tileB(Z.midB, off * 0.35);
}
function bgNear(Z, off) {
  if (Z.scene) return Z.scene.near(off);
  tile(Z.near, off * 0.6, 0);
  tileB(Z.nearB, off * 0.6);
  Z.dNear && Z.dNear(off);
}
const bgFG = (Z, off) =>
    Z.scene ? Z.scene.foreground(off) : !ROAD && tile(Z.fg, off * 1.45, H - FGH),
  nbMid = (Z, off) => !Z.scene && tile(Z.midB, off * 0.35, 0),
  nbNear = (Z, off) => !Z.scene && tile(Z.nearB, off * 0.6, 0);
// the lamps' glow on the street; side -1 / 1: only zone A's lamps left of the seam s / zone B's
// right of it, faded across the soft edge (side 0: all)
function bgLamps(Z, off, s, side) {
  if (Z.scene || !Z.lamps.length) return;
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
    if (Z.scene) {
      Z.scene.back(off);
      Z.scene.mid(off);
      Z.scene.near(off);
      Z.scene.ground(off);
      return;
    }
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
  x.globalAlpha = 1 - winterMix;
  diBand(fog);
  x.globalAlpha = 1;
  seam(bgMid, A, B, off, sb);
  x.globalAlpha = 0.45 * (1 - winterMix);
  diBand(fog);
  x.globalAlpha = 1;
  seam(bgNear, A, B, off, sn);
  x.globalAlpha = 1 - winterMix;
  diBand(lane);
  x.globalAlpha = 1;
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
  const la = LCa,
    lb = LCb;
  LCa = Math.max(la, a);
  LCb = Math.min(lb, b);
  x.save();
  x.beginPath();
  x.rect(a, -8, b - a, H + 16);
  x.clip();
  fn(Z, off);
  x.restore();
  LCa = la;
  LCb = lb;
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
  const la = LCa,
    lb = LCb;
  LCa = Math.max(la, a);
  LCb = Math.min(lb, b);
  // the soft edge of a seam (seam): zone A fades out across it, zone B in. The street's slanted
  // edge (seamGround) has no lights, so the straight edge is enough here
  LCd = op === 'destination-out' ? -1 : 1;
  LCs = (a + b) / 2;
  fn(Z, off);
  LCd = 0;
  LCa = la;
  LCb = lb;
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
const PK = () => (ROAD ? 0.85 : 0.45);
function drawGround(Z, off) {
  if (Z.scene) return Z.scene.ground(off);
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
  // An atlas scene can also frame the deep street with a foreground kerb.
  if (ROAD && !winterMix) return;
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
  const L = LXc;
  L.length = LYc.length = LKc.length = 0;
  if (zX) {
    const sn = seamX(0.6);
    lampsOf(ZC[zX.a], off, L, sn, -1);
    lampsOf(ZC[zX.b], off, L, sn, 1);
  } else lampsOf(ZC[zA], off, L, 0, 0);
  return L;
}
function lampsOf(Z, off, L, s, side) {
  if (!Z || !Z.lamps.length) return;
  const period = Z.lampPeriod || 384,
    o = -((Z.walkScroll ? Z.walkScroll(off) : off * 0.6) % period);
  for (let c = o - period; c < W + 40; c += period)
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
// the wet street mirrors the scene above it in a wave: 2-pixel rows, each shifted sideways,
// fading out towards the bottom. With WebGL the post-processing draws it (view.js, same
// formula); reflect() is the 2D fallback. Opacity per zone, mixed across a level change:
const REFA = [0.32, 0.42, 0.4, 0.6, 0.6, 0.6, 0.55, 0.4, 0.85, 0.65, 0.6, 0.7, 0.55, 0.35];
const reflA = () => REFA[zA] + (REFA[zB] - REFA[zA]) * zP;
// its fade, rebuilt when the street's height changes
let refGr = null,
  refRows = 0;
function reflect() {
  const h = RFH,
    rows = h * S,
    g = refC.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = 'source-over';
  g.clearRect(0, 0, refC.width, refC.height);
  for (let r = 0; r < rows; r += 2) {
    const sy = (G + laneShift) * S - r - 2;
    if (sy < 0) break;
    const ofs = Math.sin(r * 0.3 + t * 2.4) * 1.2 * (1 + r / rows);
    g.drawImage(cv, 0, (sy * frameScale) / S, cv.width, frameScale, ofs, r, W * S, 2);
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
  x.globalAlpha = reflA();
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
    x.globalAlpha = 0.42 * fl * (1 - riverMix);
    x.drawImage(ray, p - 20, ly + 2, 40, hgt);
    x.globalAlpha = 0.55 * fl * (1 - 0.72 * riverMix);
    x.drawImage(glow, p - 10, ly - 8, 20, 20);
    x.globalAlpha = 0.6 * fl * (1 - riverMix);
    x.fillStyle = '#fff6e0';
    x.fillRect(p - 5, ly + 1.75, 10, 0.5);
    x.fillRect(p - 0.25, ly - 3, 0.5, 9);
  });
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
  x.imageSmoothingEnabled = false;
}
// the glass bubble around a power-up, in two layers so the item floats inside: the back (tinted
// glass, denser towards the rim, light gathered at the bottom right) before the item, the front
// (rim lit from the top left, a crescent of light and a glint) after it. One 16 × 16 picture
// per layer and squash wb (-2…2 half pixels), built on first use
const BUB = [];
function bubble(wb, front) {
  const r = 7,
    rx = r + wb * 0.25,
    ry = r - wb * 0.25,
    c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d'),
    id = g.createImageData(32, 32),
    d = id.data;
  for (let j = 0; j < 32; j++)
    for (let i = 0; i < 32; i++) {
      const lx = (i + 0.5) / 2 - 8,
        ly = (j + 0.5) / 2 - 8,
        nx = lx / rx,
        ny = ly / ry,
        q = Math.sqrt(nx * nx + ny * ny);
      if (q > 1) continue;
      // e: distance to the rim; l: 1 facing the light (top left), -1 facing away; a: angle
      const e = (1 - q) * r,
        l = q ? -(nx + ny) / (q * Math.SQRT2) : 0,
        a = Math.atan2(ny, nx),
        ka = Math.abs(a + 2.25);
      let c3 = null,
        al = 0;
      if (front) {
        if (e < 0.5) {
          c3 = l > 0.2 ? [255, 255, 255] : l > -0.4 ? [190, 228, 255] : [110, 160, 230];
          al = l > 0.2 ? 0.95 : 0.85;
        } else if (e < 1 && l < -0.4) {
          c3 = [80, 120, 200];
          al = 0.45;
        } else if (q > 0.62 && q < 0.8 && ka < 0.6) {
          c3 = [255, 255, 255];
          al = ka < 0.35 ? 0.85 : 0.4;
        } else if ((lx - 0.6) * (lx - 0.6) + (ly + 4.9) * (ly + 4.9) < 0.3) {
          c3 = [255, 255, 255];
          al = 1;
        }
      } else if (q > 0.72 && q < 0.9 && Math.abs(a - 0.8) < 0.5) {
        c3 = [200, 240, 255];
        al = 0.5;
      } else {
        c3 = l < -0.3 && q > 0.7 ? [70, 130, 210] : [140, 207, 255];
        al = 0.12 + 0.3 * q * q * q * q;
      }
      if (!c3) continue;
      const o = (j * 32 + i) * 4;
      d[o] = c3[0];
      d[o + 1] = c3[1];
      d[o + 2] = c3[2];
      d[o + 3] = al * 255;
    }
  g.putImageData(id, 0, 0);
  return c;
}
// its centre is the item's (X + 4.5, Y + 4.5); the back breathes, the front carries a glint
// running round inside the glass and now and then a twinkle on the crescent (not in the calm
// picture)
function puBubble(X, Y, bx, front) {
  const wb = Math.round(Math.sin(t * 5 + bx * 0.1) * 2),
    i = (wb + 2) * 2 + front;
  if (!front) x.globalAlpha = 0.8 + 0.2 * Math.sin(t * 6);
  x.drawImage(BUB[i] || (BUB[i] = bubble(wb, front)), X - 3.5, Y - 3.5, 16, 16);
  x.globalAlpha = 1;
  if (!front) return;
  const ha = t * 3;
  x.globalAlpha = 0.8;
  rect(hp(X + 4.5 + Math.cos(ha) * 6), hp(Y + 4.5 + Math.sin(ha) * 6), 1, 0.5, '#fff');
  x.globalAlpha = 1;
  const q = (t * 0.7) % 1;
  if (q < 0.2 && !calm) {
    const L = Math.round(Math.sin((q / 0.2) * Math.PI) * 3) / 2;
    rect(X + 1.5 - L, Y + 0.5, 2 * L + 0.5, 0.5, '#fff');
    rect(X + 1.5, Y + 0.5 - L, 0.5, 2 * L + 0.5, '#fff');
  }
}
// the six power-ups as HD sprites (vector drawings made pixel art, outlined and edge-lit like
// the treats), each [drawing (g, frame), options]. They keep to x -0.5…9.5, y -0.5…9 of the item,
// the size of the old ones, so the bubble and the menu's legend hold them as before
const PU_ART = {
  // Rudi's own coat: red check with dark and light stripes, a gold hem, the cream fleece showing
  // at the neck and a gold D-ring on the back for the leash
  mantel: [
    (g) => {
      const body = () => {
        g.beginPath();
        g.moveTo(1.2, 1.6);
        g.quadraticCurveTo(5, 0.2, 9.4, 1.4);
        g.lineTo(9.4, 6.2);
        g.quadraticCurveTo(5.4, 8, 1, 6.8);
        g.closePath();
      };
      V.ci(g, 6.2, 0.5, 0.75, 0.55, '#ffd27a');
      g.fillStyle = '#d8343a';
      body();
      g.fill();
      g.save();
      body();
      g.clip();
      g.fillStyle = '#7a1a20';
      for (let a = 3; a < 9.5; a += 2.6) g.fillRect(a, 0, 0.7, 9);
      g.fillRect(0, 3.6, 10, 0.7);
      g.fillStyle = '#ff7a6a';
      for (let a = 4.3; a < 9.5; a += 2.6) g.fillRect(a, 0, 0.5, 9);
      g.fillRect(0, 5.4, 10, 0.5);
      g.restore();
      V.qc(g, 1.2, 6.5, 5.4, 7.7, 9.4, 5.9, 0.9, '#ffd27a');
      V.qc(g, 1.5, 1.5, 0.3, 4.2, 1.3, 6.6, 1.1, '#f4e4c1');
    },
    { fur: ['#f4e4c1'], flat: ['#ff7a6a'] },
  ],
  // glossy heart, its lower right in shade; frames 1 and 2 swell for the beat
  herz: [
    (g, f) => {
      const s = 1 + f * 0.07;
      g.translate(4.5, 4.4);
      g.scale(s, s);
      g.translate(-4.5, -4.4);
      const heart = () => {
        g.beginPath();
        g.moveTo(4.5, 8.6);
        g.bezierCurveTo(1.5, 6.6, -0.3, 4.6, 0.1, 2.6);
        g.bezierCurveTo(0.4, 0.4, 3.4, -0.1, 4.5, 2.1);
        g.bezierCurveTo(5.6, -0.1, 8.6, 0.4, 8.9, 2.6);
        g.bezierCurveTo(9.3, 4.6, 7.5, 6.6, 4.5, 8.6);
      };
      g.fillStyle = '#ff4a5a';
      heart();
      g.fill();
      g.save();
      heart();
      g.clip();
      V.el(g, 7.6, 6.4, 3.4, 3.8, '#d82a40', -0.5);
      g.restore();
      V.el(g, 2.5, 2.4, 1.3, 0.75, '#ffa4b0', -0.75);
      V.el(g, 6.9, 1.7, 0.7, 0.35, '#ff8a96', -0.3);
      V.el(g, 1.9, 2.1, 0.45, 0.4, '#fff');
    },
    { flat: ['#ffa4b0', '#ff8a96', '#fff'] },
  ],
  // Turbo: a bevelled lightning bolt with a lit top edge and a glowing core; frame 1 flashes
  zoom: [
    (g, f) => {
      const B = [3.6, -0.4, 8.2, -0.4, 5.6, 3, 8.8, 3, 1.8, 9, 3.6, 4.6, 0.6, 4.6];
      V.po(
        g,
        B.map((v, i) => v + (i % 2 ? 0.6 : 0.7)),
        '#d9771a',
      );
      V.po(g, B, '#ffd25f');
      V.ln(g, [7.6, 0.2, 4, 0.2, 1.6, 4], 0.6, '#fff3b0');
      V.ln(g, [5.6, 0.9, 3.6, 3.8, 6.6, 3.8, 3.4, 7.4], 0.7, f ? '#ffffff' : '#ffe9a0');
    },
    { flat: ['#fff3b0', '#ffffff', '#ffe9a0'] },
  ],
  // Fleischwurst: the ring sausage as a horseshoe (a magnet, after all), its skin grained and
  // shaded below with a sheen on top, the aluminium clips on its ends like the magnet's poles
  mag: [
    (g) => {
      const arc = (cx, cy, r, a0, a1, w, c) => {
        g.strokeStyle = c;
        g.lineWidth = w;
        g.lineCap = 'round';
        g.beginPath();
        g.arc(cx, cy, r, a0, a1);
        g.stroke();
      };
      arc(4.7, 4.5, 3.2, Math.PI * 0.9, Math.PI * 2.1, 2.5, '#a8445a');
      arc(4.5, 4.1, 3.2, Math.PI * 0.9, Math.PI * 2.1, 2.3, '#d8607a');
      arc(4.5, 4.1, 3.7, Math.PI * 1.12, Math.PI * 1.62, 0.6, '#f2a4b4');
      V.el(g, 1.9, 7, 0.95, 0.6, '#c9cde8', 1.26);
      V.el(g, 7.1, 7, 0.95, 0.6, '#c9cde8', -1.26);
      V.el(g, 2.9, 1.3, 0.5, 0.3, '#fff', -0.6);
    },
    { fur: ['#d8607a'], flat: ['#f2a4b4', '#fff'] },
  ],
  // rubber duck: tail up, plump body with a darker belly and a wing, round head with a curl,
  // orange beak, an eye with a glint, a blush; frames 1 and 2 rock it
  dbl: [
    (g, f) => {
      const Y_ = '#ffd25f',
        D = '#e8a820';
      g.translate(4.6, 7.6);
      g.rotate([0, -0.12, 0.12][f]);
      g.translate(-4.6, -7.6);
      V.po(g, [7.2, 4.8, 9.3, 2.6, 9.2, 5.6], Y_);
      V.el(g, 5.2, 6, 3.9, 2.4, Y_);
      V.el(g, 5.4, 7.6, 3.1, 0.8, D);
      V.el(g, 3.2, 2.8, 2.2, 2.1, Y_);
      V.qc(g, 3, 1, 3.6, -0.3, 4.4, 0.5, 0.7, Y_);
      V.el(g, 0.9, 3.1, 1.2, 0.6, '#ff8a2e');
      V.el(g, 1.1, 3.7, 0.9, 0.4, '#d86010');
      V.el(g, 6, 5.6, 1.9, 1.1, D, -0.25);
      V.el(g, 2.8, 2.3, 0.55, 0.65, '#111');
      V.el(g, 2.65, 2.05, 0.25, 0.25, '#fff');
      V.el(g, 3.8, 3.5, 0.55, 0.35, '#ffa860');
    },
    { flat: ['#111', '#fff', '#ffa860'] },
  ],
  // silver dog whistle: mouthpiece with a darker lip and a shine, round chamber with its rim and
  // rivet, the sound slot on top, a gold ring and a red cord
  pfeife: [
    (g) => {
      const S_ = '#c9cde8',
        D = '#8e93bf';
      V.qc(g, 8.6, 3.5, 9.3, 6.4, 7.8, 8.4, 0.7, '#ff5f5f');
      V.ci(g, 8.3, 2.9, 0.8, 0.55, '#ffd25f');
      V.rr(g, -0.2, 2.4, 5.2, 2.2, 0.5, S_);
      V.el(g, 5.5, 5, 2.9, 2.8, S_);
      V.rr(g, -0.4, 2.4, 1, 2.2, 0.4, D);
      V.ci(g, 5.5, 5, 1.7, 0.6, D);
      V.el(g, 5.5, 5, 0.6, 0.6, '#ffffff');
      V.rr(g, 3.9, 2.1, 1.8, 0.9, 0.2, '#3a3d5e');
      V.ln(g, [1, 2.9, 3.4, 2.9], 0.5, '#ffffff');
    },
    { flat: ['#ffffff', '#3a3d5e'] },
  ],
};
// the sprites by kind and frame (3 per kind), so a frame looks them up without making a key
const PUI = { mantel: 0, herz: 1, zoom: 2, mag: 3, dbl: 4, pfeife: 5 },
  PUC = [];
function puHD(k, f) {
  const A = PU_ART[k];
  return hd('pu' + k + f, 13, 12, 2, 2, null, (g) => A[0](g, f), A[1]);
}
// the frame a power-up shows: the heart beats twice in a row about once a second (swell, ease,
// swell, ease), the bolt flashes, the duck rocks. At rest for t = 0, the menu's time, and in
// the calm picture
function puFrame(k, ix) {
  if (calm) return 0;
  if (k === 'herz') {
    const p = (t * 1.2 + 0.5) % 1;
    return p < 0.08 || (p > 0.18 && p < 0.26) ? 2 : p < 0.34 ? 1 : 0;
  }
  if (k === 'zoom') return ((t * 9) | 0) % 4 === 3 ? 1 : 0;
  if (k === 'dbl') {
    const s = Math.sin(t * 5 + ix * 0.05);
    return s > 0.6 ? 1 : s < -0.6 ? 2 : 0;
  }
  return 0;
}
// the bubble's ten pictures and every frame of the sprites, built in idle moments after the
// start (about 0.5 ms each), so a power-up's first appearance in a round builds nothing
const PU_FR = { mantel: 1, herz: 3, zoom: 2, mag: 1, dbl: 3, pfeife: 1 };
function puPre() {
  const J = [];
  for (let i = 0; i < 10; i++) J.push(() => BUB[i] || (BUB[i] = bubble((i >> 1) - 2, i & 1)));
  for (const k in PU_FR)
    for (let f = 0; f < PU_FR[k]; f++) {
      const i = PUI[k] * 3 + f;
      J.push(() => PUC[i] || (PUC[i] = puHD(k, f)));
    }
  const tick = (dl) => {
    const t0 = performance.now();
    while (J.length) {
      J.shift()();
      if (!idleMore(t0, dl)) return onIdle(tick);
    }
  };
  onIdle(tick);
}
// the sock's two parts
const SOCKE = [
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
  if (b.k === 'ball' && b.bh) {
    // the bouncing ball: its shadow on the pavement shrinks as it rises; squashed on landing
    const lift = -BALL_G - b.y,
      sw = Math.max(2, 7 - lift * 0.12);
    x.globalAlpha = Math.max(0.15, 0.5 - lift * 0.01);
    x.imageSmoothingEnabled = true;
    x.drawImage(shadow, hp(b.x + 2 - sw / 2), G - 1.5, sw, 3);
    x.imageSmoothingEnabled = false;
    x.globalAlpha = 1;
    const sq = lift < 1.5 ? 1 : 0;
    drawHD(BALLS[sq] || (BALLS[sq] = ballHD(sq)), hp(b.x), hp(G + b.y));
    return;
  }
  if (b.k === 'ball') {
    const bb = Math.abs(Math.sin(t * 6 + b.x * 0.05)),
      sq = bb < 0.18 ? 1 : 0,
      Yb = Y - Math.round(bb * (b.think ? 3 : 10)) / 2;
    drawHD(BALLS[sq] || (BALLS[sq] = ballHD(sq)), X, Yb);
    return;
  }
  // in the game a glass bubble holds power-ups; the menu shows the bare item (b.bare)
  const k = b.k,
    f = puFrame(k, b.x);
  if (!b.bare) puBubble(X, Y, b.x, 0);
  const i = PUI[k] * 3 + f;
  drawHD(PUC[i] || (PUC[i] = puHD(k, f)), X, Y);
  if (!b.bare) {
    if (k === 'zoom' && f) {
      // sparks jump off the bolt's step and tip while it flashes
      rect(X + 9.5, Y + 2, 0.5, 0.5, '#fff');
      rect(X + 10, Y + 1.5, 0.5, 0.5, '#fff3b0');
      rect(X + 0.5, Y + 8.5, 0.5, 0.5, '#fff');
      rect(X, Y + 9, 0.5, 0.5, '#fff3b0');
    } else if (k === 'pfeife')
      // sound rises from the slot: two small arcs that widen and fade
      for (let n = 0; n < 2; n++) {
        const q = (t * 1.6 + n * 0.5) % 1,
          w = hp(1.5 + q * 2),
          l = hp(X + 4.8 - w / 2),
          yy = hp(Y + 1.5 - q * 3.5);
        x.globalAlpha = 1 - q;
        rect(l, yy + 0.5, 0.5, 0.5, '#fff');
        rect(l + 0.5, yy, w - 1, 0.5, '#fff');
        rect(l + w - 0.5, yy + 0.5, 0.5, 0.5, '#fff');
      }
    x.globalAlpha = 1;
    puBubble(X, Y, b.x, 1);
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
// Turbo's rainbow trail from Rudi out past the left edge (whatever DX the layout sets): a wave
// that runs away from him, shaded bands with a glossy top line, sparkles and a soft glow
function drawTrail() {
  const n = Math.ceil((DX + 4) / 4),
    x0 = DX + 4 - n * 4,
    y0 = G + dog.h - 13;
  // the wave runs away from Rudi and swings a little wider towards the edge
  const wy = (k) => {
    const d = n - 1 - k;
    return hp(y0 + Math.sin(t * 14 + d * 0.9) * (1 + d * 0.03));
  };
  // the glow above and below the bands, added on; the bloom spreads it further
  x.globalCompositeOperation = 'lighter';
  for (let k = 0; k < n; k++) {
    const sx = x0 + k * 4,
      y = wy(k);
    x.globalAlpha = 0.3;
    rect(sx, y - 1.5, 4, 1.5, ZOOM_C[0]);
    rect(sx, y + 6, 4, 1.5, ZOOM_C[5]);
    x.globalAlpha = 0.12;
    rect(sx, y - 3.5, 4, 2, ZOOM_C[0]);
    rect(sx, y + 7.5, 4, 2, ZOOM_C[5]);
  }
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
  for (let k = 0; k < n; k++) {
    const sx = x0 + k * 4,
      y = wy(k);
    for (let i = 0; i < 6; i++) {
      rect(sx, y + i, 4, 1, ZOOM_C[i]);
      rect(sx, y + i + 0.5, 4, 0.5, shade(ZOOM_C[i], -0.12));
    }
    // a glossy line along the top, flickering a little
    x.globalAlpha = 0.45 + 0.2 * Math.sin(t * 9 + k);
    rect(sx, y, 4, 0.5, '#fff');
    x.globalAlpha = 1;
  }
  // sparkles drifting off the trail and twinkling, white or in the trail's colours
  for (let j = 0; j < 9; j++) {
    const ph = (t * 1.4 + j * 0.29) % 1,
      sx = hp(DX - ph * (DX + 8)),
      sy = hp(y0 - 4 + ((j * 7) % 14) + Math.sin(t * 5 + j) * 1.5),
      tw = Math.sin(t * 18 + j * 2.3),
      c = j % 3 ? '#fff' : ZOOM_C[(j * 2) % 6];
    if (tw < -0.4) continue;
    x.globalAlpha = Math.min(1, (1 - ph) * 1.5) * (0.6 + 0.4 * tw);
    rect(sx, sy, 1, 1, c);
    if (tw > 0.5) {
      rect(sx - 1, sy + 0.25, 3, 0.5, c);
      rect(sx + 0.25, sy - 1, 0.5, 3, c);
    }
  }
  x.globalAlpha = 1;
}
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
  if (winterMix) kzFlight(winterMix);
  // the clouds belong to the sky (its colours): during a level change the next ones fade in
  const sceneA = ZC[zA].scene,
    sceneB = ZC[zB].scene;
  if (sceneA) sceneA.cloudBank(off, 1 - zP);
  if (fb && sceneB) sceneB.cloudBank(off, zP);
  for (let i = 0; i < clouds.length && winterMix < 1; i++) {
    const c = clouds[i];
    const span = W + 100,
      cx = hp(((((c.x - off * c.p - t * c.v) % span) + span) % span) - 90);
    if (!sceneA) cloudAt(sa.cl[c.k], cx, c.y | 0, c.a * (fb ? 1 - zP : 1));
    if (fb && !sceneB) cloudAt(sb.cl[c.k], cx, c.y | 0, c.a * zP);
  }
  if (night > 0) {
    x.fillStyle = 'rgba(8,10,40,' + night * 0.55 * (1 - riverMix) + ')';
    x.fillRect(0, 0, W, G);
  }
  const ss = sa === sky ? sb.st : sa.st;
  for (let i = 0; i < 6 && ss.length; i++) {
    const s = ss[(i * 37 + ((t * 1.5) | 0) * 13) % ss.length];
    x.globalAlpha = 1 - winterMix;
    rect(s[0], s[1], 1, 1, '#fff');
    x.globalAlpha = 0.5 * (1 - winterMix);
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
  if (winterMix < 1) drawFlight(1 - winterMix);
  x.globalCompositeOperation = 'lighter';
  x.globalAlpha = (0.5 + 0.12 * Math.sin(t * 0.4)) * (1 - riverMix);
  di(mrays, 0, 0);
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
}
function drawFlight(alpha) {
  x.globalAlpha = alpha;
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
  x.globalAlpha = 1;
}
// the night darkens the scene, the windows of the middle and near rows keep their light
function nightShade(off) {
  if (night > 0) {
    x.globalCompositeOperation = 'multiply';
    x.globalAlpha = 1 - riverMix * 0.88;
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
// cars and the bus on the road in front, larger the nearer the road (sprites from js/sprites/
// cars.js at that scale); their headlights reach ahead, brighter at night
function drawCars() {
  if (!cars.length) return;
  const Y = G + 50,
    ps = persp(Y - 3);
  x.save();
  x.translate((W / 2) * (1 - ps), Y * (1 - ps));
  x.scale(ps, ps);
  // the beam fades out ahead: one gradient per frame from the lamp (0) to its reach (-40), moved
  // to each car
  const a = 0.1 + night * 0.1,
    bg = x.createLinearGradient(0, 0, -40, 0);
  bg.addColorStop(0, 'rgba(255,240,190,' + a.toFixed(3) + ')');
  bg.addColorStop(0.5, 'rgba(255,240,190,' + (a * 0.45).toFixed(3) + ')');
  bg.addColorStop(1, 'rgba(255,240,190,0)');
  x.fillStyle = bg;
  for (let ci = 0; ci < cars.length; ci++) {
    const c = cars[ci],
      X = c.x | 0,
      sp = carSprite(c.bus ? 4 : c.k, c.ci, S * ps),
      hy = c.bus ? 5 : c.k === 2 ? 7.5 : 6.5;
    x.translate(X, 0);
    x.beginPath();
    x.moveTo(0, Y - hy);
    x.lineTo(-40, Y - hy - 4);
    x.lineTo(-40, Y + 2);
    x.fill();
    x.translate(-X, 0);
    x.drawImage(sp, X - sp.ax, Y - sp.ay, sp.lw, sp.lh);
  }
  x.restore();
}
// the glow around treats and power-ups; a ball has none, so it reads clearly as it bounces
function itemGlows() {
  x.globalCompositeOperation = 'lighter';
  for (let i = 0; i < items.length; i++) {
    const b = items[i];
    if (b.k === 'ball') continue;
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
// a soft round glow in a colour, cached per colour; drawn added on, the bloom spreads it further
const TGLOW = new Map();
function tglow(c) {
  let g = TGLOW.get(c);
  if (!g) {
    const n = parseInt(c.slice(1), 16),
      rgb = (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255);
    g = layer(32, 32, (q) => {
      const rg = q.createRadialGradient(16, 16, 0, 16, 16, 16);
      rg.addColorStop(0, 'rgba(' + rgb + ',.7)');
      rg.addColorStop(0.45, 'rgba(' + rgb + ',.25)');
      rg.addColorStop(1, 'rgba(' + rgb + ',0)');
      q.fillStyle = rg;
      q.fillRect(0, 0, 32, 32);
    });
    TGLOW.set(c, g);
  }
  return g;
}
function tglowAt(cx, cy, r, c, a) {
  x.globalCompositeOperation = 'lighter';
  x.globalAlpha = a;
  x.drawImage(tglow(c), cx - r, cy - r, r * 2, r * 2);
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
}
// a twinkle: a dot, with a small cross while it is bright
function twinkle(sx, sy, c, a, big) {
  x.globalAlpha = a;
  rect(hp(sx), hp(sy), 1, 1, c);
  if (big) {
    rect(hp(sx) - 1, hp(sy) + 0.25, 3, 0.5, c);
    rect(hp(sx) + 0.25, hp(sy) - 1, 0.5, 3, c);
  }
  x.globalAlpha = 1;
}
// magnet: field lines closing in on Rudi, sparks spiralling to him and a pink glow
function drawMagFx(cx, cy) {
  const f = Math.min(1, P_.mag);
  tglowAt(cx, cy, 26, '#ff7ab0', 0.28 * f);
  x.strokeStyle = '#ffb3d4';
  x.lineWidth = 1;
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.9 + i / 3) % 1,
      r = 34 - ph * 22,
      a0 = t * 1.5 + i * 2.1;
    x.globalAlpha = Math.sin(ph * Math.PI) * 0.75 * f;
    for (let j = 0; j < 4; j++) {
      x.beginPath();
      x.arc(cx, cy, r, a0 + j * 1.571, a0 + j * 1.571 + 0.9);
      x.stroke();
    }
  }
  for (let j = 0; j < 7; j++) {
    const ph = (t * 1.1 + j * 0.143) % 1,
      a = j * 0.9 + ph * 2.4,
      r = 32 * (1 - ph);
    twinkle(
      cx + Math.cos(a) * r,
      cy + Math.sin(a) * r * 0.8,
      j % 2 ? '#fff' : '#ff9ac4',
      Math.min(1, Math.sin(ph * Math.PI) * 1.6) * f,
      ph > 0.4,
    );
  }
  x.lineWidth = 1;
}
/* double jump ready: two golden feathered wings grow from Rudi's shoulders and flap; a ring
   when it is used. HD sprites (outlined, edge-lit) per frame and side, made once: the root of
   each sits at the sprite's anchor, the wing sweeps up and back from it (Rudi faces right).
   The far wing is darker and goes behind him */
const WING_A = [1.25, 0.75, 0.3],
  WING_C = [
    ['#fff6d6', '#ffd25f', '#e09a28'],
    ['#e9bd5a', '#c8902c', '#9a641a'],
  ],
  WINGS = [],
  WING_SEQ = [0, 1, 2, 1];
function wingHD(f, far) {
  const i = far * 3 + f;
  return (WINGS[i] ||= hd('wing' + i, 13, 12, 11, 9, null, (g) => {
    const WC = WING_C[far];
    g.rotate(WING_A[f]);
    g.scale(1.15, 1.15);
    // the flight feathers hang back and down from the arm, fanning out, the outer ones longest
    for (let j = 3; j >= 0; j--)
      V.el(
        g,
        -2.9 - j * 1.05,
        1 + j * 0.55,
        2.3 + j * 0.15,
        0.75,
        j % 2 ? WC[2] : WC[1],
        -0.2 - j * 0.22,
      );
    // the arm with its coverts: a bright rounded band along the leading edge
    V.el(g, -3, -0.2, 3.5, 1.1, WC[0], 0.03);
    V.el(g, -0.5, 0.2, 1.4, 1.3, WC[0]);
  }));
}
// flap: up, middle, down, middle; quicker in the air
function wingF() {
  return WING_SEQ[((t * (dog.air ? 16 : 11)) | 0) % 4];
}
// f: fades over the power-up's last second
function drawWings(wx, wy, far) {
  const f = Math.min(1, P_.dbl),
    fr = wingF();
  if (!far) tglowAt(wx - 3, wy - 3, 9, '#ffd25f', 0.4 * f);
  x.globalAlpha = f;
  drawHD(wingHD(fr, far ? 1 : 0), hp(wx + (far ? 2 : 0)), hp(wy - (far ? 1 : 0)));
  x.globalAlpha = 1;
}
function drawDblRing() {
  const e = t - dblFx.t;
  if (e < 0 || e > 0.4) return;
  const k = e / 0.4,
    cy = G + dblFx.h + 1;
  tglowAt(DX + 13, cy, 14 + k * 8, '#ffd25f', 0.4 * (1 - k));
  x.globalAlpha = 1 - k;
  x.strokeStyle = '#ffe9a0';
  x.lineWidth = 1;
  x.beginPath();
  x.ellipse(DX + 13, cy, 6 + k * 14, 1.5 + k * 3, 0, 0, 7);
  x.stroke();
  x.globalAlpha = 1;
}
// dog whistle: blue afterimages trailing Rudi and sound rings from his ears
// Use the taller jump grid for both clips so take-off never resizes the buffer.
const GHO = mkC(JB.width, JB.height),
  ghx = GHO.getContext('2d');
GHO.ax = JB.ax;
GHO.ay = JB.ay;
GHO.lw = JB.lw;
GHO.lh = JB.lh;
function drawSlowFx(px, g0, sprite) {
  const f = Math.min(1, P_.slow);
  ghx.globalCompositeOperation = 'copy';
  ghx.drawImage(sprite, 0, (GHO.ay - sprite.ay) * 2);
  ghx.globalCompositeOperation = 'source-atop';
  ghx.fillStyle = '#6fb8ff';
  ghx.fillRect(0, 0, GHO.width, GHO.height);
  x.globalCompositeOperation = 'lighter';
  for (let i = 2; i >= 1; i--) {
    x.globalAlpha = (0.32 / i) * f;
    drawHD(GHO, px - i * 7, g0);
  }
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
  x.strokeStyle = '#9fd4ff';
  x.lineWidth = 1;
  const hx = px + 22,
    hy = g0 - 17;
  for (let i = 0; i < 3; i++) {
    const ph = (t * 1.2 + i / 3) % 1;
    x.globalAlpha = (1 - ph) * 0.85 * f;
    x.beginPath();
    x.arc(hx, hy, 3 + ph * 16, -0.7, 0.7);
    x.stroke();
  }
  x.globalAlpha = 1;
  x.lineWidth = 1;
}
// coat: a glint sweeping over it now and then, a blue ring bursting when it holds off a hit
function drawCoatFx(px, g0) {
  const ph = (t * 0.7) % 1;
  if (ph > 0.35) return;
  const k = ph / 0.35,
    gx = px + 5 + k * 14;
  x.globalCompositeOperation = 'lighter';
  x.globalAlpha = Math.sin(k * Math.PI) * 0.7;
  for (let i = 0; i < 5; i++) rect(hp(gx - i * 0.5), hp(g0 - 14 + i), 1.5, 1, '#cfe6ff');
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
}
function drawCoatBurst() {
  const e = t - coatFx.t;
  if (e < 0 || e > 0.5) return;
  const k = e / 0.5,
    cy = G + coatFx.h - 10;
  tglowAt(DX + 13, cy, 18 + k * 14, '#8ccfff', 0.55 * (1 - k));
  x.globalAlpha = 1 - k;
  x.strokeStyle = '#cfeaff';
  x.lineWidth = 1;
  x.beginPath();
  x.arc(DX + 13, cy, 8 + k * 22, 0, 7);
  x.stroke();
  x.globalAlpha = 1;
}
// a dog friend: a glowing pixel heart rises over Rudi with two small ones
const LOVE_PX = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'];
function pixHeart(hx, hy, z, a) {
  x.globalAlpha = a;
  for (let r = 0; r < LOVE_PX.length; r++)
    for (let c = 0; c < 7; c++)
      if (LOVE_PX[r][c] === '#')
        rect(hx + c * z, hy + r * z, z, z, r < 2 && c < 3 ? '#ffb3c6' : '#ff5f86');
  x.globalAlpha = 1;
}
function drawLove() {
  if (loveT <= 0) return;
  const e = 1.2 - loveT,
    a = Math.min(1, loveT * 3, e * 8),
    hx = DX + 10,
    hy = G + dog.h - 32 - e * 10;
  tglowAt(hx + 3.5, hy + 3, 12, '#ff5f86', 0.55 * a);
  pixHeart(hp(hx), hp(hy), 1, a);
  for (let i = 0; i < 2; i++) {
    const d = Math.max(0, e - 0.15 - i * 0.2);
    if (d > 0)
      pixHeart(hp(hx + (i ? 10 : -6) + Math.sin(t * 6 + i) * 1), hp(hy + 6 - d * 14), 0.5, a * 0.8);
  }
}
// Rudi with his shadow and the marks of his power-ups; stars over him after the round
function drawDog(LX) {
  // after the last life he slides along on his belly: his shadow and power-up glow go with him
  const down = st === 'dying' || st === 'over',
    crash = down && STUMBLE_CLIP.frames[stumbleIndex()],
    rx = down ? DX + dieX : DX,
    lift = -dog.h;
  const sw = Math.max(10, 28 - lift * 0.3);
  x.imageSmoothingEnabled = true;
  x.globalAlpha = Math.max(0.35, 1 - lift / 60);
  x.drawImage(shadow, rx + 13 - sw / 2, G - 2, sw, 7);
  x.globalAlpha = 1;
  if (lift < 6) castShadow(rx + 13, 22, LX);
  x.imageSmoothingEnabled = false;
  // the turbo's rainbow trails a running Rudi only
  if (P_.zoom > 0 && !down) drawTrail();
  const gy = hp(G + dog.h);
  if (P_.mag > 0) drawMagFx(rx + 14, G + dog.h - (down ? 5 : 10));
  drawDblRing();
  const s = dog.air ? 'air' : 'run',
    // the wings' root: on his shoulder, riding the trot's bob (RA.by); lying, on his back
    wings = P_.dbl > 0 && !dog.dbl,
    wx = rx + 13,
    wy = G + dog.h + (down ? (crash ? crash.by - 3 : -6) : RA.by - 3);
  if (wings) drawWings(wx, wy, true);
  if (down) drawStumble(crash, rx, gy);
  else if ((st !== 'start' || demo) && !(P_.inv > 0 && ((t * 12) | 0) % 2))
    rudi(DX, hp(G + dog.h), s);
  if (wings) drawWings(wx, wy, false);
  if (P_.shield && st === 'run') drawCoatFx(DX, gy);
  drawCoatBurst();
  drawLove();
  // once he lies still, stars circle above his head
  if (down) dazeStars(rx, gy);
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
        lx = ((((i * 97 - windX) % (W + 60)) + W + 60) % (W + 60)) - 30;
      rect(hp(lx), ly, 10 + (i % 3) * 8, 0.5, '#e8ecff');
    }
    x.globalAlpha = 1;
  }
}
// over the whole picture: gusts, the zone's colour grade, turbo streaks, vignette and flash
function screenFx() {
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
  x.globalAlpha = 1 - winterMix * 0.52;
  di(vig, 0, 0);
  x.globalAlpha = 1;
  if (flash > 0) {
    x.globalAlpha = calm ? Math.min(0.12, flash * 0.3) : Math.min(0.5, flash);
    rect(0, 0, W, H, '#fff6e0');
    x.globalAlpha = 1;
  }
}
/* the score pops: on their own layer above the picture (popC) at the screen's own pixels, so
   neither the WebGL pass (bloom, the street's reflection) nor the scanlines soften them. The
   font's pixels are a whole number of device pixels wide (u), outlined and shadowed like an
   arcade score; drawn only while pops show, cleared once after the last */
const popC = $('popC'),
  popX = popC.getContext('2d'),
  // fill per colour and size: the colour on top, a shade deeper below (made once each)
  POPG = new Map(),
  POPF = [];
let popOn = false;
new ResizeObserver(() => {
  popC.width = Math.round(scr.clientWidth * devicePixelRatio);
  popC.height = Math.round(scr.clientHeight * devicePixelRatio);
  popOn = false;
}).observe(scr);
function popFill(c, fs) {
  let m = POPG.get(c);
  if (!m) POPG.set(c, (m = new Map()));
  let g = m.get(fs);
  if (!g) {
    const n = parseInt(c.slice(1), 16),
      d = (b) => (((n >> b) & 255) * 0.78) | 0;
    g = popX.createLinearGradient(0, -fs, 0, 0);
    g.addColorStop(0.5, c);
    g.addColorStop(0.5, 'rgb(' + d(16) + ',' + d(8) + ',' + d(0) + ')');
    m.set(fs, g);
  }
  return g;
}
function drawPops() {
  const w = popC.width;
  if (popOn) popX.clearRect(0, 0, w, popC.height);
  popOn = pops.length > 0;
  if (!popOn) return;
  const k = w / W,
    u = Math.max(1, Math.round(k));
  popX.lineJoin = 'miter';
  popX.lineWidth = 2 * u;
  popX.strokeStyle = '#0c0d26';
  for (let i = 0; i < pops.length; i++) {
    const p = pops[i],
      age = p.t - p.life,
      n = p.txt.length,
      // where it rests, kept on screen; Press Start 2P is monospaced (every glyph one em wide)
      X0 = Math.max(2 * u, Math.min(w - n * 8 * u - 2 * u, Math.round(p.x * k))),
      Y0 = Math.round((G + laneShift + p.y) * k),
      // it pops up: one step bigger for its first tenth of a second, around the same middle, so
      // it never jumps aside; a text too wide for that stays at its size
      bu = u + Math.max(1, Math.round(u / 3)),
      dx = (n * 8 * (bu - u)) >> 1,
      big = age < 0.1 && X0 - dx >= 0 && X0 + n * 8 * u + dx <= w,
      su = big ? bu : u,
      fs = 8 * su,
      X = big ? X0 - dx : X0,
      Y = big ? Y0 + 4 * (bu - u) : Y0;
    popX.font = POPF[su] || (POPF[su] = fs + 'px "Press Start 2P", monospace');
    popX.globalAlpha = Math.min(1, p.life * 3);
    popX.setTransform(1, 0, 0, 1, X, Y);
    popX.strokeText(p.txt, 0, u);
    popX.strokeText(p.txt, 0, 0);
    popX.fillStyle = age < 0.12 ? '#fff' : popFill(p.c, fs);
    popX.fillText(p.txt, 0, 0);
  }
  popX.setTransform(1, 0, 0, 1, 0, 0);
  popX.globalAlpha = 1;
}
function draw() {
  const off = dist + dOff;
  // dusk turns to night over a round; the attract run keeps the dusk, so its loop shows no seam
  night = demo ? 0 : Math.min(1, dist / 16000);
  zoneMix();
  const firstScene = zone(zA).scene,
    secondScene = zX ? zone(zB).scene : null;
  // Adjacent winter scenes share the entire lane and pixel grid.
  winterMix = (firstScene ? 1 - zP : 0) + (secondScene ? zP : 0);
  riverMix = (firstScene?.river ? 1 - zP : 0) + (secondScene?.river ? zP : 0);
  const density = winterMix > 0 ? artScale : S;
  if (frameScale !== density) resizeFrame(density);
  // Follow the ground seam, not the much earlier change of sky. Keep the
  // whole run on the asphalt until the next pavement is in view.
  let onStreet = winterMix;
  if (zX && winterMix && !(firstScene && secondScene)) {
    const u = Math.max(
      0,
      Math.min(
        1,
        (firstScene ? zX.d : -zX.d) / (firstScene ? 180 : Math.min(100, (DX + SEAM) / 0.35)),
      ),
    );
    onStreet = u * u * (3 - 2 * u);
  }
  laneShift = hp((ROAD ? 30 : 3) * onStreet);
  x.setTransform(frameScale, 0, 0, frameScale, 0, 0);
  x.imageSmoothingEnabled = false;
  BCN.length = 0;
  XL.length = 0;
  drawSky(off);
  x.save();
  if (shake > 0 && !calm) x.translate(((rnd() - 0.5) * shake) | 0, ((rnd() - 0.5) * shake) | 0);
  drawBG(off);
  nightShade(off);
  drawCars();
  x.save();
  x.translate(0, laneShift);
  itemGlows();
  x.restore();
  // lamps in view: lighting of sprites (LXc), shadows, god rays, snow and the WebGL lamps
  const LX = lampXs(off);
  drawWalkers(off);
  if (winterMix - riverMix < 1) {
    x.globalAlpha = 1 - (winterMix - riverMix);
    x.save();
    if (!ROAD) x.translate(0, -13 * riverMix);
    drawDecos();
    drawGPig();
    x.restore();
    x.globalAlpha = 1;
  }
  x.save();
  x.translate(0, laneShift);
  drawPrints(off);
  obShadows(LX);
  if (!demo && bestD >= 300 && st !== 'start') drawFlag(DX + 24 + bestD - dist);
  for (let i = 0; i < items.length; i++) drawItem(items[i]);
  drawObs();
  drawParts();
  drawDog(LX);
  if (!GLP) reflect();
  x.restore();
  godRays(LX);
  tileFG(off);
  x.restore();
  drawSnow(LX);
  screenFx();
  drawPops();
  if (GLP) GLP.render();
}
