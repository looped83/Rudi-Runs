/*
 * Rudi Runs – zone 12/14 (ZN[11]): Funkturm & Messe – the steel radio tower, the silver ICC
 * and flags in front of the trade fair halls.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
function* zFunk(port) {
  const bl = [],
    wins = [],
    dyn = [],
    neon = [];
  // beyond: the city and, far away, the hill in the forest with the old listening station and
  // its radar domes, where the run ends
  const far = layer(640, H, (g) => {
    const { F, P } = pen(g);
    skyline(g, 640, G, G * 0.1, G * 0.26, FC);
    // the hill with the old listening station: its block, squat towers and the domes on them
    {
      const hx = 500,
        hh = (G * 0.38) | 0,
        ht_ = G - hh;
      P([hx, G, hx + 34, ht_, hx + 96, ht_ - 2, hx + 136, G], '#16244a');
      for (let i = 0; i < 30; i++) F(hx + 22 + rnd() * 96, ht_ + 1 + rnd() * 7, 1.5, 3, '#122040');
      F(hx + 44, ht_ - 7, 44, 7, '#24305e');
      for (let xx = hx + 46; xx < hx + 86; xx += 4)
        F(xx, ht_ - 5, 2, 1.5, rnd() < 0.2 ? '#e0b060' : '#1a2450');
      for (const [dx, dh, r] of [
        [52, 4, 4],
        [68, 8, 5],
        [82, 3, 3.5],
      ]) {
        const tx = hx + dx,
          tb = ht_ - 7;
        F(tx - r * 0.8, tb - dh, r * 1.6, dh, '#2a3668');
        g.fillStyle = '#5a6698';
        g.beginPath();
        g.arc(tx, tb - dh, r, Math.PI, 0);
        g.fill();
        g.fillStyle = '#3e4a7a';
        g.beginPath();
        g.arc(tx + r * 0.3, tb - dh, r * 0.7, -1.2, 0);
        g.lineTo(tx + r * 0.3, tb - dh);
        g.fill();
      }
      bl.push([hx + 68, ht_ - 7 - 8 - 5 - 2]);
    }
    haze(g, 640);
  });
  yield;
  // the motorway behind with its traffic (DYN.cars) under lamps and a blue gantry; the
  // Funkturm: its four legs in steel narrowing to the top, crossed braces in every section,
  // floodlit from its foot; the restaurant hung on the tower with its lit windows and guests,
  // the lift going up and down (DYN.lift), the viewing deck under the mast with its aerials,
  // red lights blinking (DYN.beacon); the ticket pavilion at its foot. The trade fair hall with
  // its tall lit windows, banners and the canopy over the doors, the glass bridge to the ICC;
  // the ICC like a silver ship: panels, the steel trusses on its side, bands of windows, the lit
  // lobby, ducts and stairs on its roof, its sign; flags waving on their masts in front
  const mid = layer(480, H, (g) => {
    const { F, P } = pen(g),
      fx = 100,
      fh = Math.min(G * 0.82, 150) | 0,
      ft = G - fh,
      ST = '#2e3066',
      // in its real proportions (150 m to the tip of the mast): the restaurant at 55 m, the
      // viewing deck at 125 m, the legs 20 m apart at the foot
      fT = fh + 22,
      hwAt = (y) => 2 + 10.5 * ((y - ft) / fh);
    // the motorway on its piers behind the tower, lamps and a blue gantry over it; its traffic
    // is drawn by DYN.cars. It comes out from behind the ICC (drawn later), where the layer
    // repeats
    {
      const my = G - 24,
        deck = (x0, w) => {
          F(x0, my, w, 3, '#323468');
          F(x0, my + 2.4, w, 0.6, '#22244e');
          F(x0, my - 1.6, w, 0.5, '#7a80b8');
          for (let px = x0; px < x0 + w; px += 2) F(px, my - 1.6, 0.4, 1.6, '#5a5e98');
        };
      for (const px of [8, 40, 72, 112]) {
        F(px, my + 3, 3.5, G - my - 3, '#2a2c5c');
        F(px - 1, my + 3, 5.5, 1, '#2a2c5c');
        F(px, my + 3, 1, G - my - 3, '#3a3c70');
      }
      deck(0, 128);
      for (let px = 0; px < 128; px++) if (rnd() < 0.5) F(px, my - 2, 1, 0.5, SN);
      deck(448, 32);
      for (let px = 448; px < 480; px++) if ((px * 5) % 7 < 3) F(px, my - 2, 1, 0.5, SN);
      for (const lx of [24, 88]) {
        F(lx, my - 12, 0.6, 12, '#4a4e88');
        F(lx, my - 12, 3.5, 0.6, '#4a4e88');
        F(lx + 2, my - 11.6, 2, 0.7, '#ffb860');
        const lg = g.createRadialGradient(lx + 3, my - 11, 0.5, lx + 3, my - 11, 7);
        lg.addColorStop(0, 'rgba(255,184,96,.35)');
        lg.addColorStop(1, 'rgba(255,184,96,0)');
        g.fillStyle = lg;
        g.fillRect(lx - 4, my - 18, 14, 14);
      }
      F(4, my - 16, 1, 16, '#4a4e88');
      F(34, my - 16, 1, 16, '#4a4e88');
      F(4, my - 16, 31, 1, '#4a4e88');
      for (const sx of [6, 20]) {
        F(sx, my - 15, 12, 7, '#1e4aa8');
        F(sx + 0.5, my - 14.5, 11, 0.4, '#e8ecff');
        F(sx + 1.5, my - 12.8, 7, 0.6, '#e8ecff');
        F(sx + 1.5, my - 11, 5, 0.6, '#e8ecff');
        F(sx + 9.5, my - 13.5, 0.7, 4, '#e8ecff');
        F(sx + 8.6, my - 13.5, 2.5, 0.7, '#e8ecff');
        F(sx, my - 15.6, 12, 0.6, SN);
      }
      dyn.push(['cars', 0, my, 128]);
    }
    {
      const fg = g.createLinearGradient(0, G, 0, G - fh * 0.55);
      fg.addColorStop(0, 'rgba(190,214,255,.2)');
      fg.addColorStop(1, 'rgba(190,214,255,0)');
      g.fillStyle = fg;
      g.beginPath();
      g.moveTo(fx - 28, G);
      g.lineTo(fx - 5, G - fh * 0.55);
      g.lineTo(fx + 5, G - fh * 0.55);
      g.lineTo(fx + 28, G);
      g.fill();
    }
    // the far legs, the bracing, the near legs, moonlight on the left
    g.strokeStyle = 'rgba(46,48,102,.55)';
    g.lineWidth = 0.9;
    g.beginPath();
    g.moveTo(fx - 8.5, G);
    g.lineTo(fx - 1.2, ft);
    g.moveTo(fx + 8.5, G);
    g.lineTo(fx + 1.2, ft);
    g.stroke();
    g.strokeStyle = ST;
    g.lineWidth = 0.5;
    g.beginPath();
    for (let k = 0; k < 18; k++) {
      const y0 = G - (fh * k) / 18,
        y1 = G - (fh * (k + 1)) / 18,
        w0 = hwAt(y0),
        w1 = hwAt(y1);
      g.moveTo(fx - w0, y0);
      g.lineTo(fx + w1, y1);
      g.moveTo(fx + w0, y0);
      g.lineTo(fx - w1, y1);
      g.moveTo(fx - w1, y1);
      g.lineTo(fx + w1, y1);
    }
    g.stroke();
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(fx - 12.5, G);
    g.lineTo(fx - 2, ft);
    g.moveTo(fx + 12.5, G);
    g.lineTo(fx + 2, ft);
    g.stroke();
    g.strokeStyle = 'rgba(160,176,248,.5)';
    g.lineWidth = 0.5;
    g.beginPath();
    g.moveTo(fx - 13.1, G);
    g.lineTo(fx - 2.6, ft);
    g.stroke();
    // the lift shaft
    const ry = (G - fT * 0.37 - 4) | 0;
    F(fx - 1.25, ry + 9, 2.5, G - ry - 12, 'rgba(20,22,56,.75)');
    dyn.push(['lift', fx - 1, ry + 10, G - ry - 16]);
    // the restaurant
    {
      g.strokeStyle = ST;
      g.lineWidth = 0.6;
      g.beginPath();
      for (const d of [-1, 1]) {
        g.moveTo(fx + d * hwAt(ry + 18), ry + 18);
        g.lineTo(fx + d * 15, ry + 9);
      }
      g.stroke();
      F(fx - 16, ry + 8, 32, 1.5, '#26264e');
      F(fx - 15, ry + 1.5, 30, 6.5, '#1a1a3d');
      for (let i = fx - 14.5; i < fx + 14; i += 2.5) {
        const on = rnd() < 0.85;
        F(i, ry + 2.5, 2, 5, on ? '#ffd27a' : '#3b3b78');
        if (on) F(i, ry + 2.5, 2, 0.6, '#f0a84a');
        if (on && rnd() < 0.35) {
          F(i + 0.5, ry + 5, 1, 1, '#2a2440');
          F(i + 0.25, ry + 6, 1.5, 1.5, '#2a2440');
        }
      }
      F(fx - 16, ry, 32, 1.5, '#3e3e78');
      F(fx - 16, ry - 0.6, 32, 0.6, SN);
      F(fx - 15, ry - 2.5, 30, 0.4, '#5a5a98');
      for (let i = fx - 15; i <= fx + 15; i += 3) F(i, ry - 2.5, 0.4, 2.5, '#5a5a98');
      F(fx - 16, ry + 9.5, 32, 0.5, 'rgba(255,210,122,.25)');
      dyn.push(['beacon', fx - 16, ry + 4], ['beacon', fx + 15, ry + 4]);
    }
    // the viewing deck and the mast
    {
      const dy = (G - fT * 0.83) | 0;
      F(fx - 8, dy, 16, 1.2, '#3e3e78');
      F(fx - 8, dy - 0.5, 16, 0.5, SN);
      F(fx - 8, dy - 3, 16, 0.4, '#5a5a98');
      for (let i = fx - 8; i <= fx + 8; i += 2) F(i, dy - 3, 0.4, 3, '#5a5a98');
      for (let i = fx - 7; i < fx + 7; i += 2.5) F(i, dy + 1.2, 1, 0.6, '#ffe2a0');
      F(fx - 3.5, dy - 6, 7, 3, '#26264e');
      F(fx - 2.5, dy - 5.2, 2, 1.5, '#ffd27a');
      F(fx + 0.5, dy - 5.2, 2, 1.5, '#ffd27a');
      F(fx - 3.5, dy - 6.5, 7, 0.5, SN);
      F(fx - 1, ft - 16, 2, 16, ST);
      for (let y = ft - 14; y < ft; y += 3) F(fx - 1, y, 2, 0.5, '#5a5a98');
      for (const [ay, aw] of [
        [ft - 13, 4],
        [ft - 8, 6],
        [ft - 3, 5],
      ])
        F(fx - aw, ay, aw * 2, 0.5, ST);
      F(fx - 0.25, ft - 22, 0.5, 6, ST);
      dyn.push(['beacon', fx - 0.5, ft - 23], ['beacon', fx - 0.5, ft - 9]);
    }
    // the foot on its plinth, the ticket pavilion
    F(fx - 18, G - 3, 36, 3, '#4a4c78');
    F(fx - 18, G - 3.5, 36, 0.6, SN);
    for (const d of [-1, 1]) F(fx + d * 11.5 - 1.5, G - 6, 3, 3, '#5a5c88');
    {
      const px = 46,
        pvw = 40,
        pt = G - 16;
      F(px, pt, pvw, 16, '#34366a');
      F(px + 3, pt + 7, pvw - 6, 9, '#ffe0a8');
      for (let i = px + 3; i < px + pvw - 3; i += 5) F(i, pt + 7, 0.6, 9, '#34366a');
      F(px + 14, pt + 9, 8, 7, '#ffd27a');
      F(px + 17.75, pt + 9, 0.5, 7, '#34366a');
      F(px - 1, pt, pvw + 2, 1.5, '#4a4c88');
      F(px + 2, pt + 1.5, pvw - 4, 5, '#14163a');
      pxText(
        g,
        'FUNKTURM',
        px + pvw / 2 - txtW('FUNKTURM', 1) / 2,
        pt + 2.2,
        '#9ad0ff',
        1,
        'rgba(120,190,255,.35)',
      );
      neon.push([px + 2, pt + 1.5, pvw - 4, 5]);
      snowLine(g, px - 1, pt - 1, pvw + 2);
      bodyShade(g, px, pt, pvw, 16);
    }
    // the trade fair hall
    {
      const ex = 128,
        ew = 68,
        eh = Math.min(36, G * 0.23) | 0,
        et = G - eh;
      for (let i = ex; i < ex + ew; i += 12) P([i, et, i + 12, et - 5, i + 12, et], '#2e2e64');
      for (let i = ex + 9; i < ex + ew; i += 12) F(i, et - 3.5, 2, 3.5, '#9ac0f0');
      F(ex, et, ew, eh, '#3a3c72');
      bodyShade(g, ex, et, ew, eh);
      for (let i = ex + 4; i < ex + ew - 4; i += 6) {
        F(i - 1, et + 10, 1, eh - 10, '#4a4c88');
        F(i, et + 10, 4, eh - 14, '#ffe0a8');
        F(i, et + 10, 4, 1, '#f0b870');
        for (let y = et + 14; y < G - 4; y += 4) F(i, y, 4, 0.5, 'rgba(140,90,40,.45)');
        F(i + 1.75, et + 10, 0.5, eh - 14, 'rgba(140,90,40,.45)');
      }
      F(ex + 12, et + 1.5, ew - 24, 7, '#14163a');
      pxText(
        g,
        'MESSE',
        ex + ew / 2 - txtW('MESSE', 1) / 2,
        et + 2.5,
        '#ffd27a',
        1,
        'rgba(255,210,122,.35)',
      );
      neon.push([ex + 12, et + 1.5, ew - 24, 7]);
      for (const [bx_, bc] of [
        [ex + 3, '#d8343a'],
        [ex + ew - 7, '#2a6ab8'],
      ]) {
        F(bx_, et + 9, 4, 14, bc);
        F(bx_ + 1, et + 11, 2, 2, '#ffd25f');
        F(bx_, et + 17, 4, 0.6, '#f4eee0');
        F(bx_ + 0.5, et + 23, 1, 1.5, bc);
        F(bx_ + 2.5, et + 23, 1, 1.5, bc);
      }
      F(ex + 16, G - 12, ew - 32, 1.5, '#1e1e44');
      F(ex + 16, G - 12.6, ew - 32, 0.6, SN);
      for (let i = ex + 19; i < ex + ew - 18; i += 6) {
        F(i, G - 10.5, 1, 0.5, '#fff1c0');
        F(i - 1.5, G - 10, 4, 6, 'rgba(255,230,170,.12)');
      }
      g.fillStyle = '#ffd27a';
      for (const k of [ex + 26, ex + 38]) {
        F(k, G - 9, 5, 9, '#1a1a3d');
        F(k + 0.5, G - 8.5, 4, 8.5, '#ffe9b0');
        F(k + 2.25, G - 8.5, 0.5, 8.5, '#8a6a3a');
      }
      snowLine(g, ex - 1, et - 1, ew + 2);
      // the glass bridge to the ICC
      F(ex + ew, G - 31, 22, 6, '#1e1e44');
      F(ex + ew, G - 30, 22, 4, '#bcd4ff');
      for (let i = ex + ew + 3; i < ex + ew + 22; i += 4) F(i, G - 30, 0.5, 4, '#1e1e44');
      F(ex + ew + 8, G - 29, 1, 3, '#2a2440');
      F(ex + ew + 7.75, G - 29.8, 1.5, 1, '#2a2440');
      F(ex + ew, G - 31.6, 22, 0.6, SN);
    }
    // the ICC
    {
      const ix = 212,
        iw = 262,
        ih = Math.min(G * 0.3, 52) | 0,
        it = G - ih,
        b1 = it + ih * 0.28,
        b2 = it + ih * 0.56,
        body = [ix, G, ix + 16, it, ix + iw - 16, it, ix + iw, G],
        sg = g.createLinearGradient(0, it, 0, G);
      sg.addColorStop(0, '#a8acce');
      sg.addColorStop(0.5, '#7e82a8');
      sg.addColorStop(1, '#5e6288');
      // ducts and stairs on the roof
      for (const px of [ix + 40, ix + 120, ix + 200]) {
        F(px, it - 9, 3, 9, '#8a8eb0');
        F(px, it - 10, 16, 2.5, '#9a9ec0');
        F(px + 13, it - 10, 3, 10, '#8a8eb0');
        F(px, it - 10.5, 16, 0.6, SN);
        F(px + 1, it - 7.5, 1, 7.5, 'rgba(0,0,0,.2)');
      }
      for (const px of [ix + 80, ix + 160]) {
        g.fillStyle = '#9a9ec0';
        g.beginPath();
        g.ellipse(px, it, 9, 5, 0, Math.PI, 0);
        g.fill();
        g.fillStyle = 'rgba(0,0,0,.18)';
        g.beginPath();
        g.ellipse(px + 3, it, 6, 4, 0, Math.PI, 0);
        g.fill();
        g.fillStyle = SN;
        g.beginPath();
        g.ellipse(px - 1, it - 4, 6, 1.2, 0, Math.PI, 0);
        g.fill();
      }
      P(body, '#7e82a8');
      g.fillStyle = sg;
      g.beginPath();
      g.moveTo(body[0], body[1]);
      for (let i = 2; i < 8; i += 2) g.lineTo(body[i], body[i + 1]);
      g.fill();
      P([ix, G, ix + 16, it, ix + 22, it, ix + 8, G], 'rgba(255,255,255,.1)');
      P([ix + iw - 22, it, ix + iw - 16, it, ix + iw, G, ix + iw - 8, G], 'rgba(0,0,0,.25)');
      for (let i = ix + 22; i < ix + iw - 22; i += 4)
        F(i, it + 1, 0.5, ih - 11, 'rgba(255,255,255,.07)');
      // the trusses between the bands
      g.strokeStyle = '#4e5280';
      g.lineWidth = 0.9;
      g.beginPath();
      for (let i = ix + 24; i < ix + iw - 30; i += 24) {
        g.moveTo(i, b1 + 4);
        g.lineTo(i + 12, b2);
        g.lineTo(i + 24, b1 + 4);
      }
      g.moveTo(ix + 22, b1 + 4.5);
      g.lineTo(ix + iw - 22, b1 + 4.5);
      g.moveTo(ix + 22, b2 - 0.5);
      g.lineTo(ix + iw - 22, b2 - 0.5);
      g.stroke();
      for (const y of [b1, b2]) {
        F(ix + 14, y, iw - 28, 4, '#1a1a3d');
        for (let i = ix + 15; i < ix + iw - 15; i += 3) {
          const q = rnd();
          F(i, y + 0.75, 2, 2.5, q < 0.45 ? '#bcd4ff' : q < 0.7 ? '#ffd27a' : '#3b3b78');
        }
        F(ix + 14, y + 4, iw - 28, 0.6, 'rgba(255,255,255,.2)');
      }
      // the lobby
      const ly = G - 11;
      F(ix + 26, ly, iw - 52, 9, '#1a1a3d');
      F(ix + 27, ly + 1, iw - 54, 8, '#e8c890');
      for (let i = ix + 27; i < ix + iw - 27; i += 7) F(i, ly + 1, 1, 8, '#5e6288');
      for (let i = ix + 34; i < ix + iw - 30; i += 11 + ((rnd() * 9) | 0)) {
        F(i, ly + 4, 1.5, 3.5, '#2a2440');
        F(i + 0.25, ly + 2.8, 1, 1.2, '#2a2440');
      }
      F(ix + 24, ly - 1.5, iw - 48, 1.5, '#4e5280');
      F(ix + 24, ly - 2, iw - 48, 0.5, SN);
      const bg = g.createLinearGradient(0, G, 0, G - ih * 0.6);
      bg.addColorStop(0, 'rgba(120,170,255,.22)');
      bg.addColorStop(1, 'rgba(120,170,255,0)');
      g.fillStyle = bg;
      g.fillRect(ix + 8, G - ih * 0.6, iw - 16, ih * 0.6);
      F(ix + 16, it - 0.6, iw - 32, 0.8, SN);
      F(ix + iw / 2 - 11, it + 3, 22, 7, '#14163a');
      pxText(
        g,
        'ICC',
        ix + iw / 2 - txtW('ICC', 1) / 2,
        it + 4,
        '#9ad0ff',
        1,
        'rgba(120,190,255,.4)',
      );
      neon.push([ix + iw / 2 - 11, it + 3, 22, 7]);
      dyn.push(['beacon', ix + 47, it - 11], ['beacon', ix + 207, it - 11]);
    }
    // flags in front of the halls
    for (let k = 0; k < 7; k++) {
      const px = 224 + k * 36,
        top = G - 34;
      F(px, top, 0.75, 34, '#c9ccd6');
      F(px - 0.25, top - 1, 1.25, 1, SN);
      F(px - 1, G - 1.5, 2.75, 1.5, '#5a5c7a');
      dyn.push([
        'flag',
        px,
        top,
        0,
        [
          ['#2a6ab8', '#e9e3d3', '#2a6ab8'],
          ['#d8343a', '#e9e3d3', '#d8343a'],
          ['#2f8f7a', '#ffd25f', '#2f8f7a'],
          ['#1a1a1a', '#d8343a', '#ffd25f'],
        ][k % 4],
      ]);
    }
  });
  yield;
  // the forecourt: an advertising column with posters, the bus shelter with a lit poster and
  // someone waiting under the stop sign, bike stands with a bike under snow, a taxi waiting
  // at its rank with the sign lit and steam from the exhaust, the stairs down to the S-Bahn
  // with its sign, bare trees in lights, bollards, modern lamps
  const near = layer(384, H, (g) => {
    const { F, P } = pen(g),
      MT = '#3a3d4e';
    for (const p of [50, 242]) lampGlow(g, p + 4.5, G - 44);
    lightTree(g, 12, 22, 40);
    lightTree(g, 222, 24, 44, '#cfe2ff');
    for (const bx_ of [30, 38, 160, 312]) {
      F(bx_, G - 8, 3, 8, '#5a5c7a');
      F(bx_, G - 6.5, 3, 1, '#d8343a');
      F(bx_, G - 5, 3, 0.6, '#e8ecff');
      F(bx_ - 0.5, G - 8.6, 4, 0.8, SN);
    }
    // the advertising column
    {
      const cx = 84,
        cg = g.createLinearGradient(cx - 6, 0, cx + 6, 0);
      F(cx - 7, G - 3, 14, 3, '#2a4a3a');
      F(cx - 6, G - 24, 12, 21, '#e8e0c8');
      F(cx - 6, G - 23, 4, 9, '#d8343a');
      g.fillStyle = '#ffd25f';
      g.beginPath();
      g.arc(cx - 4, G - 20, 1.5, 0, 7);
      g.fill();
      F(cx - 6, G - 17, 4, 0.6, '#14141e');
      F(cx - 2, G - 23, 5, 11, '#1e3a6a');
      F(cx - 1, G - 21, 3, 4, '#e8ecff');
      F(cx - 0.5, G - 16, 2, 0.5, '#ffd25f');
      F(cx + 3, G - 23, 3, 10, '#2f8f7a');
      F(cx - 6, G - 13, 12, 9, '#f4eee0');
      for (let y = G - 12; y < G - 5; y += 1.5) F(cx - 5, y, 7 + ((y * 3) % 3), 0.5, '#5a5a6a');
      F(cx + 2, G - 9, 3, 3, '#d8343a');
      cg.addColorStop(0, 'rgba(255,255,255,.12)');
      cg.addColorStop(0.35, 'rgba(0,0,0,0)');
      cg.addColorStop(1, 'rgba(0,0,0,.4)');
      g.fillStyle = cg;
      g.fillRect(cx - 6, G - 24, 12, 21);
      F(cx - 7, G - 25.5, 14, 2, '#2a4a3a');
      g.fillStyle = '#2a4a3a';
      g.beginPath();
      g.ellipse(cx, G - 25.5, 5.5, 3, 0, Math.PI, 0);
      g.fill();
      F(cx - 0.5, G - 30, 1, 1.5, '#2a4a3a');
      F(cx - 1, G - 31, 2, 1.2, '#c9a24a');
      g.fillStyle = SN;
      g.beginPath();
      g.ellipse(cx, G - 27, 5, 1.6, 0, Math.PI, 0);
      g.fill();
      F(cx - 7.5, G - 26, 15, 0.8, SN);
    }
    // the bus shelter
    {
      const sx = 116;
      F(sx, G - 20, 32, 18, 'rgba(160,190,255,.16)');
      F(sx + 1, G - 19, 8, 16, 'rgba(255,255,255,.06)');
      P([sx + 3, G - 19, sx + 6, G - 19, sx + 2, G - 3, sx + 1, G - 3], 'rgba(255,255,255,.08)');
      F(sx - 1, G - 21.5, 34, 1.8, MT);
      F(sx, G - 20, 1, 20, MT);
      F(sx + 31, G - 20, 1, 20, MT);
      F(sx, G - 3, 32, 0.5, MT);
      F(sx + 22, G - 18, 9, 14, '#1a1a3d');
      F(sx + 22.5, G - 17.5, 8, 13, '#4a7ad8');
      P(
        [sx + 22.5, G - 9, sx + 26, G - 14, sx + 28, G - 11.5, sx + 30.5, G - 13, sx + 30.5, G - 9],
        '#e8ecff',
      );
      g.fillStyle = '#ffd25f';
      g.beginPath();
      g.arc(sx + 28.5, G - 15.5, 1.2, 0, 7);
      g.fill();
      F(sx + 22.5, G - 9, 8, 4.5, '#f4eee0');
      F(sx + 23.5, G - 7.5, 6, 0.6, '#1e3a6a');
      F(sx + 23.5, G - 6, 4, 0.6, '#d8343a');
      F(sx + 2, G - 16, 5, 6, '#e8ecff');
      for (let y = G - 15; y < G - 11; y += 1) F(sx + 2.5, y, 4, 0.4, '#5a5a6a');
      F(sx + 7, G - 7, 14, 1.5, '#5a3a2a');
      F(sx + 8, G - 5.5, 1, 2.5, MT);
      F(sx + 19, G - 5.5, 1, 2.5, MT);
      // someone waiting on the bench
      F(sx + 11, G - 12, 4, 5, '#a8283a');
      F(sx + 11.5, G - 14.5, 3, 2.5, '#e8b177');
      F(sx + 11, G - 15.5, 4, 1.4, '#2a4a8a');
      F(sx + 12.5, G - 16.4, 1, 1, '#f4eee0');
      F(sx + 11, G - 12, 4, 1, '#ffd25f');
      F(sx + 11, G - 7, 1.5, 4, '#2a2a3a');
      F(sx + 13.5, G - 7, 1.5, 4, '#2a2a3a');
      snowLine(g, sx - 1, G - 22.5, 34);
      F(sx - 4, G - 22, 1, 22, MT);
      g.fillStyle = '#ffd25f';
      g.beginPath();
      g.arc(sx - 3.5, G - 25, 3, 0, 7);
      g.fill();
      F(sx - 5, G - 26.5, 0.8, 3, '#2a8a5a');
      F(sx - 2.8, G - 26.5, 0.8, 3, '#2a8a5a');
      F(sx - 5, G - 25.3, 3, 0.7, '#2a8a5a');
      F(sx - 6, G - 21, 5, 3, '#e8ecff');
      F(sx - 5.5, G - 20.3, 4, 0.5, '#5a5a6a');
      F(sx - 5.5, G - 19, 3, 0.5, '#5a5a6a');
      F(sx - 6.5, G - 28.6, 6, 0.6, SN);
    }
    // bike stands, one bike left in the snow
    {
      g.strokeStyle = '#8a8cab';
      g.lineWidth = 0.75;
      g.beginPath();
      for (let i = 0; i < 4; i++) {
        g.moveTo(176 + i * 9 + 3.5, G);
        g.arc(176 + i * 9, G, 3.5, 0, Math.PI, true);
      }
      g.stroke();
      for (let i = 0; i < 4; i++) F(176 + i * 9 - 3, G - 3.9, 6, 0.6, SN);
      g.strokeStyle = '#2a2a3a';
      g.lineWidth = 0.6;
      g.beginPath();
      g.arc(188, G - 3, 3, 0, 7);
      g.moveTo(199 + 3, G - 3);
      g.arc(199, G - 3, 3, 0, 7);
      g.stroke();
      g.strokeStyle = '#2f8f7a';
      g.lineWidth = 0.75;
      g.beginPath();
      g.moveTo(188, G - 3);
      g.lineTo(192, G - 7);
      g.lineTo(197, G - 7);
      g.lineTo(199, G - 3);
      g.moveTo(192, G - 7);
      g.lineTo(193, G - 3);
      g.lineTo(188, G - 3);
      g.moveTo(197, G - 7);
      g.lineTo(196.5, G - 9);
      g.stroke();
      F(190.5, G - 8, 3, 1, '#14141e');
      F(195.5, G - 9.5, 2.5, 0.6, '#14141e');
      F(190.5, G - 8.5, 3, 0.5, SN);
      F(186, G - 6.4, 4, 0.5, SN);
    }
    // the taxi at its rank
    {
      const IV = '#e8e0c4';
      F(262, G - 8.5, 35, 5.5, IV);
      P([270, G - 8.5, 273, G - 13.5, 287, G - 13.5, 291, G - 8.5], IV);
      P([271.5, G - 8.8, 273.8, G - 12.7, 279.5, G - 12.7, 279.5, G - 8.8], '#2a3a6a');
      P([280.5, G - 8.8, 280.5, G - 12.7, 286.4, G - 12.7, 289.4, G - 8.8], '#2a3a6a');
      F(276, G - 11.5, 2, 2, '#e8b177');
      F(275.5, G - 12.3, 3, 1, '#3a2a20');
      F(262, G - 5, 35, 1, '#b8b096');
      F(279.8, G - 8.5, 0.5, 5, '#b8b096');
      F(276, G - 7.2, 1.5, 0.5, '#8a846c');
      F(284, G - 7.2, 1.5, 0.5, '#8a846c');
      F(277.5, G - 15.5, 6, 2, '#ffd25f');
      pxText(g, 'TAXI', 278, G - 15.2, '#14141e', 0.35);
      F(277, G - 16, 7, 0.5, SN);
      F(273.5, G - 14, 13, 0.5, SN);
      F(262, G - 9, 8, 0.6, SN);
      for (const wx of [268, 291]) {
        g.fillStyle = '#14141e';
        g.beginPath();
        g.arc(wx, G - 2.6, 2.6, 0, 7);
        g.fill();
        F(wx - 1, G - 3.6, 2, 2, '#8a8cab');
      }
      F(262, G - 7.5, 1.2, 1.2, '#fff1c0');
      F(296, G - 7.5, 1, 1.5, '#ff4a3a');
      const hl = g.createRadialGradient(262, G - 7, 0.5, 262, G - 7, 9);
      hl.addColorStop(0, 'rgba(255,240,190,.45)');
      hl.addColorStop(1, 'rgba(255,240,190,0)');
      g.fillStyle = hl;
      g.fillRect(253, G - 16, 18, 18);
      F(304, G - 24, 1, 24, MT);
      F(299, G - 28, 11, 5, '#ffd25f');
      pxText(g, 'TAXI', 299.75, G - 27, '#14141e', 0.75);
      F(299, G - 28.6, 11, 0.7, SN);
    }
    // the stairs down to the S-Bahn
    {
      const ax = 320;
      F(ax, G - 6, 44, 6, '#4a4c6a');
      F(ax, G - 6.6, 44, 0.6, SN);
      F(ax + 2, G - 5.5, 40, 5.5, '#26283e');
      F(ax + 2, G - 1.5, 40, 1.5, 'rgba(255,226,160,.3)');
      for (let k = 0; k < 6; k++) F(ax + 4 + k * 6, G - 5.5 + k * 0.8, 6, 0.6, '#6a6c8a');
      F(ax + 2, G - 12, 42, 0.75, '#8a8cab');
      for (let i = ax + 2; i <= ax + 44; i += 6) F(i, G - 12, 0.75, 6, '#8a8cab');
      F(ax + 2, G - 12.5, 42, 0.5, SN);
      F(ax + 46, G - 30, 1.2, 30, MT);
      g.fillStyle = '#2a8a3a';
      g.beginPath();
      g.arc(ax + 46.6, G - 32, 4, 0, 7);
      g.fill();
      pxText(g, 'S', ax + 45.1, G - 34.5, '#f4eee0', 1);
      const sg_ = g.createRadialGradient(ax + 46.6, G - 32, 1, ax + 46.6, G - 32, 9);
      sg_.addColorStop(0, 'rgba(120,255,150,.2)');
      sg_.addColorStop(1, 'rgba(120,255,150,0)');
      g.fillStyle = sg_;
      g.fillRect(ax + 37, G - 41, 19, 19);
      F(ax + 42.5, G - 36.4, 8, 0.6, SN);
    }
    for (const p of [50, 242]) armLamp(g, p, G - 44);
  });
  yield;
  // the forecourt: concrete slabs, a ribbed guiding strip, a manhole cover, snow on the kerb
  // and in the joints, slush with lights in it, footprints
  const gnd = layer(64, H - G, (g, w, h) => {
    const { F } = pen(g),
      sw = port ? 30 : h;
    F(0, 0, w, sw, '#383a58');
    for (let r = 0, y = 2; y < sw; r++, y += 7)
      for (let xx = (r % 2) * 8 - 8; xx < w; xx += 16) {
        F(xx + 0.4, y + 0.4, 15.2, 6.2, ['#4c4e6e', '#50527a', '#484a68'][(rnd() * 3) | 0]);
        F(xx + 0.4, y + 0.4, 15.2, 0.5, 'rgba(255,255,255,.08)');
        for (let i = 0; i < 6; i++)
          F(xx + 1 + rnd() * 14, y + 1 + rnd() * 5, 0.6, 0.4, rnd() < 0.5 ? '#5a5c7c' : '#42445e');
      }
    F(0, 9.2, w, 3.2, '#8a8ca8');
    for (const y of [9.8, 10.8, 11.8]) F(0, y, w, 0.4, '#a8aac4');
    g.fillStyle = '#2a2c44';
    g.beginPath();
    g.ellipse(40, 16.5, 4.5, 1.6, 0, 0, 7);
    g.fill();
    g.strokeStyle = '#5a5c7c';
    g.lineWidth = 0.4;
    g.beginPath();
    g.ellipse(40, 16.5, 3.4, 1.1, 0, 0, 7);
    g.moveTo(37, 16.5);
    g.lineTo(43, 16.5);
    g.stroke();
    F(0, 0, w, 1.5, '#9a9cbc');
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.55) F(i, 1, 1, 1, SN);
      if (rnd() < 0.22) F(i, 2 + ((rnd() * 5) | 0), 1, 0.6, SN);
      if (rnd() < 0.08) F(i, 13 + rnd() * (sw - 14), 1, 0.5, 'rgba(232,236,255,.6)');
    }
    for (const [px, c] of [
      [14, 'rgba(255,226,160,.14)'],
      [50, 'rgba(154,208,255,.12)'],
    ])
      for (let k = 0; k < 4; k++) F(px + Math.sin(k) * 0.6, 3 + k * 1.3, 4, 0.7, c);
    for (let i = 0; i < 3; i++) {
      F(6 + i * 22, 5 + (i % 2), 1.4, 0.8, 'rgba(40,40,80,.4)');
      F(6.2 + i * 22, 6 + (i % 2), 1, 0.6, 'rgba(40,40,80,.4)');
    }
    if (port) gndRoad(g, w, h, sw, 1);
  });
  // the taxi's exhaust (dNear), made once, not every frame
  const exhaustAt = [[297.5, G - 3]],
    exhaust = (sx, it) => {
      for (let i = 0; i < 3; i++) {
        const a = (t * 0.7 + i / 3) % 1;
        x.globalAlpha = 0.3 * (1 - a);
        x.fillStyle = '#d6dcf0';
        x.beginPath();
        x.ellipse(sx + a * 6, it[1] - a * 5, 0.8 + a * 2.4, 0.6 + a * 1.6, 0, 0, 7);
        x.fill();
      }
      x.globalAlpha = 1;
    };
  return {
    far,
    mid,
    near,
    gnd,
    blinks: bl,
    lamps: [55, 247],
    lampY: G - 44,
    // the taxi's exhaust in the cold
    dNear: (off) => nearEach(off, 0.6, 384, exhaustAt, exhaust),
    wins,
    dyn,
    neon,
    walk: 8,
  };
}
