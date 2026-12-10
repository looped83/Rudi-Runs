/*
 * Rudi Runs – shared drawing helpers for the zone backgrounds (js/zones/*.js).
 * Loaded before the zone files; js/scenery.js lists all zones in ZN.
 */
'use strict';
/* ---------- shared scenery helpers ---------- */
// F a filled rectangle, P a filled polygon (x, y pairs), both in g: the zone builders' pens
function pen(g) {
  return {
    F(a, b, w, h, c) {
      g.fillStyle = c;
      g.fillRect(a, b, w, h);
    },
    P(p, c) {
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(p[0], p[1]);
      for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]);
      g.closePath();
      g.fill();
    },
  };
}
// takes the windows that the rectangle x0, y0, w, h covers out of wins, the windows the life in
// the windows is drawn in (drawLife in js/scenery.js): for what a zone draws over windows after
// them, so that no light or figure shows through it. The picture itself stays as it is
function coverWins(wins, x0, y0, w, h) {
  for (let i = wins.length - 1; i >= 0; i--) {
    const q = wins[i];
    if (q[0] < x0 + w && q[0] + (q[3] || 4) > x0 && q[1] < y0 + h && q[1] + (q[4] || 7) > y0)
      wins.splice(i, 1);
  }
}
function haze(g, w) {
  const hz = g.createLinearGradient(0, G - G * 0.25, 0, G);
  hz.addColorStop(0, 'rgba(242,162,110,0)');
  hz.addColorStop(1, 'rgba(242,162,110,.22)');
  g.fillStyle = hz;
  g.fillRect(0, G - G * 0.25, w, G * 0.25);
}
// the far city between 0 and w on base, front buildings h0…h1 high, in col: a hazy row behind
// (taller, half transparent), then blocks with roof boxes and aerials, setbacks, gables, now
// and then a church spire, rarely a slim tower with a red light (Berlin is low and even); rows of faint windows, a touch of
// snow on the roofs. Uses the random sequence of its own and leaves it as the old row did, so
// what a zone draws after it stays the same
function skyline(g, w, base, h0, h1, col) {
  const s0 = seed;
  for (let px = 0; px < w;) {
    const bw = (12 + rnd() * 26) | 0;
    for (let k = 0; k < 10; k++) rnd();
    px += bw;
  }
  const s1 = seed,
    R = (a, b, ww, hh, c) => {
      g.fillStyle = c;
      g.fillRect(a, b, ww, hh);
    };
  seed = s0 ^ 0x5bd1 || 1;
  g.globalAlpha = 0.5;
  for (let px = -4; px < w;) {
    const bw = (14 + rnd() * 28) | 0,
      bh = (h0 * 1.1 + rnd() * (h1 * 1.15 - h0 * 1.1)) | 0;
    R(px, base - bh, bw, bh, col);
    if (rnd() < 0.35) R(px + 2 + ((rnd() * (bw - 6)) | 0), base - bh - 3, 3, 3, col);
    px += bw;
  }
  g.globalAlpha = 1;
  for (let px = 0; px < w;) {
    const k = rnd(),
      tall = k > 0.965,
      bw = tall ? (8 + rnd() * 5) | 0 : (10 + rnd() * 24) | 0,
      bh = (tall ? h1 * (1.05 + rnd() * 0.2) : h0 + (0.35 + rnd() * 0.65) * (h1 - h0)) | 0,
      top = base - bh;
    R(px, top, bw, bh, col);
    if (tall) {
      // a slim tower: a crown, an aerial with a red light
      R(px + 1, top - 2, bw - 2, 2, col);
      R(px + (bw >> 1), top - 8, 1, 6, col);
      R(px + (bw >> 1), top - 9, 1, 1, '#ff4a3a');
    } else if (k < 0.15) {
      // a gable
      g.fillStyle = col;
      g.beginPath();
      g.moveTo(px, top);
      g.lineTo(px + bw / 2, top - Math.min(9, bw * 0.4));
      g.lineTo(px + bw, top);
      g.fill();
    } else if (k < 0.33) {
      // a setback: a narrower storey or two on top
      const iw = (bw * (0.45 + rnd() * 0.25)) | 0,
        ih = (4 + rnd() * 6) | 0;
      R(px + ((bw - iw) >> 1), top - ih, iw, ih, col);
      R(px + ((bw - iw) >> 1), top - ih - 0.5, iw, 0.5, 'rgba(232,236,255,.35)');
    } else if (k < 0.37 && bw > 12) {
      // a church spire
      const cx = px + (bw >> 1);
      R(cx - 2, top - 10, 4, 10, col);
      g.fillStyle = col;
      g.beginPath();
      g.moveTo(cx - 2.5, top - 10);
      g.lineTo(cx, top - 22);
      g.lineTo(cx + 2.5, top - 10);
      g.fill();
      R(cx - 0.5, top - 7, 1, 1, '#ffd27a');
    } else {
      // roof boxes, chimneys, an aerial
      for (let i = 0, n = 1 + ((rnd() * 3) | 0); i < n; i++) {
        const bx = px + 1 + ((rnd() * (bw - 4)) | 0),
          ch = rnd() < 0.5;
        R(bx, top - (ch ? 3 : 2), ch ? 1.5 : 3, ch ? 3 : 2, col);
      }
      if (rnd() < 0.35) R(px + 3, top - 6, 1, 6, col);
    }
    if (k < 0.15 || !tall) R(px, top - 0.5, bw, 0.5, 'rgba(232,236,255,.35)');
    // windows: a few rows of faint ones, some lit
    for (let y = top + 3; y < base - 3; y += 3)
      for (let xx = px + 2; xx < px + bw - 2; xx += 3) {
        const q = rnd();
        if (q < 0.16) R(xx, y, 1, 1, q < 0.035 ? '#ffd27a' : '#57509a');
      }
    px += bw;
  }
  seed = s1;
}
// the Fernsehturm, th high with its foot on base, in its real proportions (368 m): the concrete
// shaft, as wide at its flared foot as the sphere (32 m), tapering up through the sphere (centre
// at 212 m, the ring of windows of the viewing floor and the café just below its middle, moonlight
// on its left) to its top at 250 m with the platform ring; above it the antenna (118 m), red and
// white all the way up, in two steps of width and a thin rod at the tip, warning lights; the
// folded roofs of the pavilion at the foot. Returns the light on top (it blinks)
function tower(g, tx, th, col, base) {
  base = base || G;
  const R = (a, b, w, h, c) => {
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
    h2 = (v) => Math.round(v * 2) / 2,
    HL = '#5b52a0',
    c = tx + 0.5,
    t0 = h2(base - th),
    cy = h2(base - th * 0.576),
    r = Math.max(3.5, h2(th * 0.0435)),
    w0 = Math.max(2.5, th * 0.036),
    w1 = Math.max(1, th * 0.014),
    wf = w1 + (w0 - w1) * 0.3,
    fl = base - th * 0.1,
    sh = h2(base - th * 0.68),
    a1 = h2(base - th * 0.84),
    a2 = h2(base - th * 0.965),
    aw1 = Math.max(0.5, h2(th * 0.0055)),
    aw2 = Math.max(0.5, h2(th * 0.0035));
  if (th >= 90) {
    const pw = th * 0.17,
      ph = Math.max(4, th * 0.035),
      p = [c - pw, base];
    for (let i = 0; i <= 6; i++) p.push(c - pw + (i * pw) / 3, base - ph * (i % 2 ? 0.55 : 1));
    p.push(c + pw, base);
    P(p, col);
  }
  // the shaft, flaring at its foot, and its stub above the sphere up to the platform ring
  P([c - w0, base, c - wf, fl, c - w1, cy, c + w1, cy, c + wf, fl, c + w0, base], col);
  P([c - w1 * 0.9, cy, c - w1 * 0.75, sh, c + w1 * 0.75, sh, c + w1 * 0.9, cy], col);
  R(c - w1 - 0.5, sh - 0.5, 2 * w1 + 1, 1, col);
  // moonlight on the left edge, from the sphere down to where the roofs hide the shaft
  const rl = base - th * 0.25,
    wr = w1 + ((wf - w1) * (cy - rl)) / (cy - fl);
  P([c - wr, rl, c - w1, cy, c - w1 + 0.5, cy, c - wr + 0.6, rl], HL);
  // the antenna: red and white bands, the lower part wider, then the slim top and the rod
  const bd = Math.max(1.5, h2(th * 0.026));
  for (let y = sh - 0.5, i = 0; y > a2; y -= bd, i++) {
    const hw = y > a1 ? aw1 : aw2,
      hh = Math.min(bd, y - a2);
    R(c - hw, y - hh, 2 * hw, hh, i % 2 ? '#e9e3d3' : '#c84a4a');
  }
  R(c - 0.25, t0, 0.5, a2 - t0, '#c84a4a');
  R(c - aw1 - 0.5, a1, 2 * aw1 + 1, 0.5, col);
  R(c - 0.5, t0 - 0.5, 1, 1, '#ff4a3a');
  R(c - 0.5, h2((sh + a1) / 2), 1, 1, '#ff4a3a');
  // the sphere: a crescent of light, the far side in shade, the seams of its steel skin
  g.fillStyle = HL;
  g.beginPath();
  g.arc(c, cy, r, 0, 7);
  g.fill();
  g.fillStyle = col;
  g.beginPath();
  g.arc(c + 0.5, cy + 0.5, r - 0.5, 0, 7);
  g.fill();
  g.save();
  g.beginPath();
  g.arc(c, cy, r, 0, 7);
  g.clip();
  g.fillStyle = 'rgba(12,10,34,.28)';
  g.beginPath();
  g.arc(c + r * 0.45, cy + r * 0.4, r * 0.8, 0, 7);
  g.fill();
  g.strokeStyle = 'rgba(12,10,34,.3)';
  g.lineWidth = 0.5;
  for (const k of [0.5, 0.87]) {
    g.beginPath();
    g.ellipse(c, cy, r * k, r, 0, 0, 7);
    g.stroke();
  }
  // the ring of windows just below the middle: a lit row and a dimmer one below
  const wy = h2(cy + r * 0.1),
    hc = Math.sqrt(r * r - (wy - cy) * (wy - cy)) - 0.75;
  R(c - hc, wy - 0.5, 2 * hc, r >= 5 ? 2.5 : 1.5, '#2a2650');
  for (let xx = c - hc + 0.5; xx < c + hc - 0.5; xx += 1.5) R(h2(xx), wy, 1, 1, '#ffd27a');
  if (r >= 5) R(c - hc + 0.5, wy + 1.5, 2 * hc - 1, 0.5, 'rgba(255,210,122,.5)');
  g.restore();
  return [tx, t0 - 1];
}
// a tower crane: lattice mast, the slewing ring with the lit cab, the peak with ties to the long
// jib (left, CRJ) and the short counter-jib with concrete weights (right), fairy lights along the
// jib for the season, a red light at its tip and on the peak (that one blinks: returned).
// Trolley, hook and load move at run time (craneHook)
const CRJ = 46;
function crane(g, cx, cy, col) {
  const R = (a, b, w, h, c) => {
      g.fillStyle = c;
      g.fillRect(a, b, w, h);
    },
    L = (p, w, c) => {
      g.strokeStyle = c;
      g.lineWidth = w;
      g.beginPath();
      g.moveTo(p[0], p[1]);
      for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]);
      g.stroke();
    },
    HL = '#5b52a0',
    K = 15,
    ax = cx + 2.5,
    ay = cy - 12;
  // mast: two chords, rungs and zigzag bracing
  R(cx, cy, 1, G - cy, col);
  R(cx + 4, cy, 1, G - cy, col);
  R(cx, cy, 0.5, G - cy, HL);
  for (let y = cy + 2, k = 0; y < G; y += 4, k++) {
    R(cx + 1, y, 3, 0.5, col);
    for (let i = 0; i < 3; i++) R(k % 2 ? cx + 3 - i : cx + 1 + i, y + 0.5 + i, 1, 1, col);
  }
  R(cx - 1.5, cy - 1.5, 8, 1.5, col);
  // the peak and its ties
  L([cx + 0.5, cy - 1.5, ax, ay, cx + 4.5, cy - 1.5], 1, col);
  R(cx + 1.5, cy - 6, 2, 0.5, col);
  L([ax, ay + 0.5, cx - CRJ * 0.62, cy - 2.5], 0.5, col);
  L([ax, ay + 0.5, cx - CRJ * 0.3, cy - 2.5], 0.5, col);
  L([ax, ay + 0.5, cx + K - 1, cy - 2.5], 0.5, col);
  // the jib: two chords and the lattice between them, narrowing at the tip
  R(cx - CRJ + 3, cy - 3, CRJ + 3, 1, col);
  R(cx - CRJ, cy, CRJ + 1, 1, col);
  L([cx - CRJ + 0.5, cy + 0.5, cx - CRJ + 3, cy - 2.5], 1, col);
  const lp = [];
  for (let x0 = cx - CRJ + 3, k = 0; x0 <= cx; x0 += 2, k++)
    lp.push(x0, k % 2 ? cy - 2.5 : cy + 0.5);
  L(lp, 0.5, col);
  R(cx - CRJ + 3, cy - 3, CRJ + 3, 0.5, HL);
  // the cab under the jib, its window lit
  R(cx - 5, cy + 1, 4.5, 4, col);
  R(cx - 4.5, cy + 2, 2, 1.5, '#ffd27a');
  // counter-jib: walkway, winch, concrete weights
  R(cx + 5, cy - 2.5, K - 5, 1.5, col);
  R(cx + 7, cy - 4.5, 3, 2, col);
  for (let i = 0; i < 3; i++) R(cx + K - 6.5 + i * 2, cy - 1, 1.5, 5, col);
  R(cx + K - 6.5, cy - 1, 5.5, 0.5, HL);
  // fairy lights hanging in loops under the jib
  for (let x0 = cx - CRJ + 3, k = 0; x0 < cx - 6; x0 += 2.5, k++) {
    const u = (k % 4) / 4;
    R(
      x0,
      Math.round((cy + 1.5 + Math.sin(u * Math.PI) * 1.5) * 2) / 2,
      1,
      1,
      k % 3 ? '#ffd27a' : '#ff8a5a',
    );
  }
  R(cx - CRJ - 0.5, cy - 0.5, 1, 1, '#ff4a3a');
  return [cx + 2, ay - 2];
}
// at run time: the trolley runs slowly along the jib of the crane at (sx, cy), the hook goes up
// and down and the load, a bundle of steel beams, sways a little
function craneHook(sx, cy, col) {
  if (sx < -60 || sx > W + 30) return;
  const u = 0.5 - 0.5 * Math.cos(t * 0.11),
    tx = hp(sx - 9 - u * (CRJ - 18)),
    hx = hp(tx + Math.sin(t * 0.8) * 0.6),
    hy = hp(cy + 4 + 9 * (0.5 - 0.5 * Math.cos(t * 0.07 + 2)));
  rect(tx - 1.5, cy + 1, 3, 1.5, col);
  x.strokeStyle = col;
  x.lineWidth = 0.5;
  x.beginPath();
  x.moveTo(tx, cy + 2.5);
  x.lineTo(hx + 0.25, hy);
  x.moveTo(hx + 0.25, hy + 1.5);
  x.lineTo(hx - 4, hy + 4.5);
  x.moveTo(hx + 0.25, hy + 1.5);
  x.lineTo(hx + 4.5, hy + 4.5);
  x.stroke();
  rect(hx - 1, hy, 2.5, 1.5, col);
  rect(hx - 5, hy + 4.5, 10.5, 2.5, col);
  rect(hx - 5, hy + 4.5, 10.5, 0.5, '#5b52a0');
}
function lampGlow(g, p, ly) {
  const rg = g.createRadialGradient(p + 2, ly + 3, 2, p + 2, ly + 3, 30);
  rg.addColorStop(0, 'rgba(255,205,130,.32)');
  rg.addColorStop(1, 'rgba(255,205,130,0)');
  g.fillStyle = rg;
  g.fillRect(p - 28, ly - 27, 60, 60);
  g.fillStyle = 'rgba(255,215,150,.07)';
  for (let k = 0; k < G - ly - 3; k++)
    g.fillRect((p + 2 - k * 0.3) | 0, ly + 3 + k, ((k * 0.6) | 0) + 4, 1);
}
// a bare winter tree with snow on its twigs, its foot at by (the ground unless given); the slim
// kind on hills has a 2 px trunk sunk into the slope and keeps shorter twigs
function bareTree(g, p, h, by = G, slim = false) {
  g.fillStyle = '#2a2038';
  g.fillRect(p, by - h, slim ? 2 : 3, slim ? h + 2 : h);
  const lmin = slim ? 2 : 3,
    br = (x0, y0, a, l, d) => {
      if (d > 3 || l < lmin) return;
      let xx = x0,
        yy = y0;
      for (let i = 0; i < l; i++) {
        xx += Math.cos(a);
        yy += Math.sin(a);
        g.fillStyle = '#2a2038';
        g.fillRect(xx | 0, yy | 0, 1, 1);
        if (i % 3 === 0 && rnd() < 0.5) {
          g.fillStyle = SN;
          g.fillRect(xx | 0, (yy | 0) - 1, 1, 1);
        }
      }
      br(xx, yy, a - 0.5, l * 0.65, d + 1);
      br(xx, yy, a + 0.45, l * 0.6, d + 1);
    };
  br(p + 1, by - h, -Math.PI / 2 - 0.3, h * 0.45, 0);
  br(p + 1, by - h, -Math.PI / 2 + 0.35, h * 0.4, 0);
}

function relief(g, x0, top, w, h, cols, rows, ww, wh, lit) {
  g.fillStyle = 'rgba(0,0,0,.32)';
  g.fillRect(x0, top + 1, w, 1.5);
  g.fillStyle = 'rgba(255,255,255,.12)';
  g.fillRect(x0, top, 0.5, h);
  const gr = g.createLinearGradient(x0 + w - 5, 0, x0 + w, 0);
  gr.addColorStop(0, 'rgba(0,0,0,0)');
  gr.addColorStop(1, 'rgba(0,0,0,.35)');
  g.fillStyle = gr;
  g.fillRect(x0 + w - 5, top, 5, h);
  const cw = (w - 4) / cols,
    rh = (h - 6) / rows;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const wx = x0 + 2 + c * cw + (cw - ww) / 2,
        wy = top + 4 + r * rh,
        on = rnd() < lit;
      g.fillStyle = '#1a1a3d';
      g.fillRect(wx - 0.5, wy - 0.5, ww + 1, wh + 1);
      g.fillStyle = on ? (rnd() < 0.7 ? '#ffd27a' : '#bcd4ff') : '#3b3b78';
      g.fillRect(wx, wy, ww, wh);
      g.fillStyle = 'rgba(0,0,0,.45)';
      g.fillRect(wx, wy, ww, 0.5);
      g.fillRect(wx, wy, 0.5, wh);
      if (!on) {
        g.fillStyle = '#6a6ab8';
        g.fillRect(wx + 0.5, wy + 0.5, 0.5, 0.5);
      }
      g.fillStyle = 'rgba(232,236,255,.8)';
      g.fillRect(wx - 0.5, wy + wh, ww + 1, 0.5);
    }
  g.fillStyle = SN;
  g.fillRect(x0 - 0.5, top - 0.5, w + 1, 0.5);
}

// someone in winter clothes standing at px on the ground, seen from the side: coat, scarf, cap
// with snow on it
function pers(g, px, coat, cap, scarf) {
  const { F, P } = pen(g);
  F(px, G - 5, 1.2, 5, '#1c1b3e');
  F(px + 2.2, G - 5, 1.2, 5, '#1c1b3e');
  F(px - 0.3, G - 0.8, 1.8, 0.8, '#0e0e1e');
  F(px + 1.9, G - 0.8, 1.8, 0.8, '#0e0e1e');
  P([px - 0.6, G - 4.6, px + 4, G - 4.6, px + 3.6, G - 12.5, px - 0.2, G - 12.5], coat);
  F(px - 0.2, G - 12.8, 3.8, 1.3, scarf);
  F(px + 0.5, G - 15.4, 2.6, 2.7, '#e8b177');
  F(px + 0.3, G - 16.4, 3, 1.4, cap);
  F(px + 0.3, G - 16.9, 3, 0.5, SN);
}

/* ---------- palace, lamp and tree helpers (mostly zones 5–10) ---------- */
function snowLine(g, x0, y, w) {
  g.fillStyle = SN;
  g.fillRect(x0, y, w, 1);
  for (let i = 0; i < w; i++) if (rnd() < 0.35) g.fillRect(x0 + i, y + 1, 1, 0.5);
}
function bodyShade(g, x0, top, w, h) {
  g.fillStyle = 'rgba(0,0,0,.3)';
  g.fillRect(x0, top + 1, w, 1.5);
  g.fillStyle = 'rgba(255,255,255,.12)';
  g.fillRect(x0, top, 0.5, h);
  const gr = g.createLinearGradient(x0 + w - 6, 0, x0 + w, 0);
  gr.addColorStop(0, 'rgba(0,0,0,0)');
  gr.addColorStop(1, 'rgba(0,0,0,.35)');
  g.fillStyle = gr;
  g.fillRect(x0 + w - 6, top, 6, h);
}
// one 4×7 window in the Kreuzberg style; pushed to `wins` so drawLife can animate it
function win47(g, wx, wy, lit, wins, cool) {
  if (wins) wins.push([wx, wy, lit]);
  g.fillStyle = '#1a1a3d';
  g.fillRect(wx - 1, wy - 1, 6, 9);
  g.fillStyle = lit ? (cool ? '#bcd4ff' : '#ffd27a') : '#3b3b78';
  g.fillRect(wx, wy, 4, 7);
  if (lit) {
    g.fillStyle = cool ? '#8aa8e8' : '#f0a84a';
    g.fillRect(wx, wy, 4, 1);
    const r = rnd();
    if (r < 0.3) {
      g.fillStyle = cool ? '#6a88c8' : '#d9803a';
      g.fillRect(wx, wy, 1, 7);
      g.fillRect(wx + 3, wy, 1, 7);
    } else if (r < 0.42) {
      g.fillStyle = '#7a4a2a';
      g.fillRect(wx + 1, wy + 2, 2, 2);
      g.fillRect(wx, wy + 4, 4, 3);
    } else if (r < 0.52) {
      g.fillStyle = '#fff3a0';
      g.fillRect(wx + 1, wy + 2, 2, 3);
      g.fillRect(wx, wy + 3, 4, 1);
    }
    g.fillStyle = 'rgba(140,80,30,.55)';
  } else {
    g.fillStyle = '#4f4f94';
    g.fillRect(wx, wy, 1, 1);
    g.fillRect(wx + 1, wy + 1, 1, 1);
    g.fillStyle = '#24244e';
  }
  g.fillRect(wx + 1.75, wy, 0.5, 7);
  g.fillRect(wx, wy + 2.5, 4, 0.5);
  g.fillStyle = 'rgba(0,0,0,.45)';
  g.fillRect(wx, wy, 4, 0.5);
  g.fillRect(wx, wy, 0.5, 7);
  g.fillStyle = 'rgba(232,236,255,.85)';
  g.fillRect(wx - 1, wy + 7, 6, 0.5);
}
// classical Berlin building: rusticated ground floor, window rows, cornice, mansard roof
function palace(g, x0, w, h, col, wins, o) {
  o = o || {};
  const top = G - h,
    gf = 14;
  g.fillStyle = col;
  g.fillRect(x0, top, w, h);
  g.fillStyle = 'rgba(0,0,0,.16)';
  for (let y = G - gf; y < G; y += 2.5) g.fillRect(x0, y, w, 0.5);
  g.fillStyle = 'rgba(255,255,255,.1)';
  g.fillRect(x0, G - gf - 1, w, 1);
  const fl = Math.max(1, ((h - gf - 8) / 13) | 0);
  for (let f = 0; f < fl; f++) {
    const wy = top + 6 + f * 13;
    g.fillStyle = 'rgba(255,255,255,.06)';
    g.fillRect(x0, wy + 10, w, 1);
    for (let wx = x0 + 5; wx <= x0 + w - 9; wx += 9) {
      win47(g, wx, wy, rnd() < (o.lit || 0.4), wins, o.cool && rnd() < 0.5);
      if (f === fl - 1 || o.ped) {
        g.fillStyle = 'rgba(255,255,255,.16)';
        g.fillRect(wx - 1, wy - 2.5, 6, 0.5);
        g.fillRect(wx, wy - 3, 4, 0.5);
        g.fillRect(wx + 1, wy - 3.5, 2, 0.5);
      }
    }
  }
  if (o.shops) o.shops(top);
  else
    for (let wx = x0 + 4; wx <= x0 + w - 10; wx += 9) {
      const lit = rnd() < 0.45;
      g.fillStyle = '#1a1a3d';
      g.fillRect(wx, G - gf + 4, 6, gf - 4);
      g.beginPath();
      g.arc(wx + 3, G - gf + 4, 3, Math.PI, 0);
      g.fill();
      g.fillStyle = lit ? '#ffcf8a' : '#2e2e66';
      g.fillRect(wx + 1, G - gf + 4.5, 4, gf - 5);
      g.beginPath();
      g.arc(wx + 3, G - gf + 4.5, 2, Math.PI, 0);
      g.fill();
      if (lit) {
        g.fillStyle = '#e8a050';
        g.fillRect(wx + 1, G - 3, 4, 2);
      }
    }
  g.fillStyle = 'rgba(0,0,0,.35)';
  g.fillRect(x0 - 1, top - 2, w + 2, 3);
  g.fillStyle = 'rgba(255,255,255,.12)';
  for (let i = x0; i < x0 + w; i += 3) g.fillRect(i, top + 1, 1.5, 1);
  if (o.roof) {
    g.fillStyle = o.roof;
    for (let k = 0; k < 6; k++) g.fillRect(x0 + 2 + k, top - 3 - k, w - 4 - k * 2, 1);
    for (let wx = x0 + 8; wx < x0 + w - 10; wx += 14) {
      g.fillRect(wx, top - 9, 5, 6);
      g.fillStyle = rnd() < 0.4 ? '#ffd27a' : '#2e2e66';
      g.fillRect(wx + 1, top - 7, 3, 3);
      g.fillStyle = o.roof;
      snowLine(g, wx - 0.5, top - 10, 6);
      g.fillStyle = o.roof;
    }
    snowLine(g, x0 + 7, top - 9.5, w - 14);
  }
  snowLine(g, x0 - 1, top - 3, w + 2);
  bodyShade(g, x0, top, w, h);
  return top;
}
// a modern street lamp: slim pole, one arm, a flat head (light at ly),
// used by the Funkturm and the Olympiastadion
function armLamp(g, p, ly) {
  g.fillStyle = '#1d1c40';
  g.fillRect(p + 1, ly + 1, 1.5, G - ly - 1);
  g.fillRect(p, G - 3, 3.5, 3);
  g.fillRect(p + 1, ly, 6, 1);
  g.fillRect(p + 4, ly - 0.5, 5, 1.5);
  g.fillStyle = '#ffe2a0';
  g.fillRect(p + 4.5, ly + 1, 4, 0.75);
  g.fillStyle = SN;
  g.fillRect(p + 1, ly - 0.6, 8, 0.6);
}
function gasLamp(g, p, ly) {
  g.fillStyle = '#1d1c40';
  g.fillRect(p + 1, ly + 5, 2, G - ly - 5);
  g.fillRect(p, G - 5, 4, 5);
  g.fillRect(p - 0.5, G - 2, 5, 2);
  g.fillRect(p + 0.5, ly + 12, 3, 1);
  g.fillRect(p - 1, ly + 5, 6, 1);
  g.fillRect(p - 1, ly - 1, 6, 1);
  g.fillRect(p, ly - 2, 4, 1);
  g.fillRect(p + 1.5, ly - 4, 1, 2);
  g.fillStyle = '#ffe2a0';
  g.fillRect(p - 0.5, ly, 5, 4);
  g.fillStyle = '#fff6e0';
  g.fillRect(p + 0.5, ly + 1, 1, 2);
  g.fillStyle = '#1d1c40';
  g.fillRect(p + 1.75, ly, 0.5, 4);
  g.fillRect(p, ly + 4, 4, 1);
  g.fillStyle = 'rgba(255,255,255,.18)';
  g.fillRect(p + 1, ly + 6, 0.5, G - ly - 8);
  g.fillStyle = SN;
  g.fillRect(p - 1, ly - 2, 6, 0.6);
  g.fillRect(p, ly - 3, 4, 0.5);
}
// bare tree with a crown of fairy lights
function lightTree(g, p, h, dens, col) {
  bareTree(g, p, h);
  const cy = G - h - h * 0.28,
    rx = h * 0.5,
    ry = h * 0.36;
  for (let i = 0; i < dens; i++) {
    const a = rnd() * 6.283,
      r = Math.sqrt(rnd()),
      lx = (p + 1 + Math.cos(a) * r * rx) | 0,
      ly = (cy + Math.sin(a) * r * ry) | 0;
    g.fillStyle = 'rgba(255,220,150,.22)';
    g.fillRect(lx - 0.5, ly - 0.5, 2, 2);
    g.fillStyle = col || (rnd() < 0.85 ? '#fff1c0' : '#ffd27a');
    g.fillRect(lx, ly, 1, 1);
  }
}
// the points of a five-pointed star round sx, sy (outer and inner radius), for a polygon
function starPts(sx, sy, ro, ri) {
  const p = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5,
      rr = i % 2 ? ri : ro;
    p.push(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr);
  }
  return p;
}
// a Christmas tree th high at tx: tiers of drooping branches lit on the left, snow on their
// tips, baubles and strings of lights, the star on top; a wooden fence round its foot with gifts
function xmasTree(g, tx, th) {
  const { F, P } = pen(g),
    tt = G - th,
    n = 7,
    stp = (th - 14) / n,
    wm = th * 0.27;
  F(tx - 1.5, G - 8, 3, 8, '#3a2020');
  for (let i = 0; i < n; i++) {
    const yb = tt + 8 + (i + 1) * stp,
      yt = i ? yb - stp * 1.7 : tt + 2,
      hw = 3 + ((i + 1) * (wm - 3)) / n,
      p = [tx, yt];
    for (let k = -hw; k <= hw + 0.01; k += 2)
      p.push(tx + k, yb + (Math.round(k / 2) % 2 ? 0 : 1.5));
    P(p, '#1f5a3c');
    P([tx, yt, tx - hw, yb, tx - hw * 0.35, yb - 1], '#2a6a48');
    P([tx, yt, tx + hw, yb, tx + hw * 0.45, yb - 0.5], '#174a30');
    for (let k = -hw; k <= hw; k += 2) if (rnd() < 0.6) F(tx + k - 0.5, yb - 0.5, 1.5, 0.5, SN);
    for (let k = -hw + 1; k < hw - 1; k += 1.5)
      F(tx + k, yb - 1.5 - (1 - (k / hw) * (k / hw)) * 1.5, 0.5, 0.5, '#fff2c0');
    for (let k = 0; k < 3; k++) {
      const bq = tx + (rnd() - 0.5) * hw * 1.4,
        by = yb - 1.5 - rnd() * stp * 0.8;
      F(bq, by, 1.2, 1.2, ['#d8343a', '#ffd25f', '#c8d8f0', '#5fa8ff'][(rnd() * 4) | 0]);
      F(bq, by, 0.5, 0.5, '#fff');
    }
  }
  P(starPts(tx, tt + 1, 4, 1.8), '#ffd25f');
  P(starPts(tx, tt + 1, 2, 0.9), '#fff6d0');
  F(tx - 9, G - 5, 18, 5, '#6a4430');
  for (let xx = tx - 8; xx < tx + 9; xx += 2) F(xx, G - 5, 0.5, 5, '#4a2e22');
  F(tx - 9, G - 5.5, 18, 0.5, SN);
  for (const [gx, cs] of [
    [tx - 14, '#d8343a'],
    [tx + 10, '#2f8f7a'],
    [tx + 13, '#ffd25f'],
  ]) {
    F(gx, G - 3, 3, 3, cs);
    F(gx + 1.25, G - 3, 0.5, 3, '#f4eee0');
    F(gx, G - 2, 3, 0.5, '#f4eee0');
  }
}
// the road below the pavement, where it is shown (ROAD: portrait and tall desktop windows)
function gndRoad(g, w, h, sw, bike) {
  g.fillStyle = '#8a8cab';
  g.fillRect(0, sw, w, 3);
  g.fillStyle = SN;
  for (let i = 0; i < w; i++) if (rnd() < 0.6) g.fillRect(i, sw, 1, 1);
  g.fillStyle = '#6a6c8a';
  g.fillRect(0, sw + 2, w, 1);
  g.fillStyle = '#22233a';
  g.fillRect(0, sw + 3, w, h - sw - 3);
  if (bike) {
    g.fillStyle = '#5a2a3a';
    g.fillRect(0, sw + 4, w, 7);
    g.fillStyle = '#e8ecff';
    g.fillRect(0, sw + 11, w, 0.5);
    g.fillRect(20, sw + 6, 6, 0.5);
    g.fillRect(22, sw + 5, 0.5, 3);
  }
  g.fillStyle = '#2c2d48';
  for (let i = 0; i < 40; i++)
    g.fillRect((rnd() * w) | 0, (sw + 12 + rnd() * (h - sw - 13)) | 0, 1, 1);
  g.fillStyle = '#d8d4c4';
  g.fillRect(8, sw + 20, 24, 1.5);
  g.fillStyle = '#d6dcf0';
  for (let i = 0; i < w; i++) if (rnd() < 0.4) g.fillRect(i, sw + 3, 1, 1);
}
// x-positions of an object in a tiled layer that scrolls at off*k with period p. Runs every
// frame: list and fn are made once with the zone, not in the call
function nearEach(off, k, p, list, fn) {
  const o = -((off * k) % p);
  for (let c = o; c <= o + p; c += p)
    for (let i = 0; i < list.length; i++) {
      const it = list[i],
        sx = c + it[0];
      if (sx > -40 && sx < W + 40) fn(sx, it);
    }
}
// steam rising from a pot or a vent at sx, it[1], drifting with the wind (a nearEach callback)
function steam(sx, it) {
  for (let i = 0; i < 4; i++) {
    const a = (t * 0.6 + i / 4) % 1;
    x.globalAlpha = 0.4 * (1 - a);
    x.fillStyle = '#c9ccd6';
    x.beginPath();
    x.ellipse(sx - a * (4 + wind * 0.06), it[1] - a * 12, 1 + a * 3, 1 + a * 2, 0, 0, 7);
    x.fill();
  }
  x.globalAlpha = 1;
}
