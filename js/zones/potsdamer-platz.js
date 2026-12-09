/*
 * Rudi Runs – zone 9/14 (ZN[8]): Potsdamer Platz – glass towers and the traffic-light tower.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
function* zPots(port) {
  const bl = [],
    wins = [],
    dyn = [],
    neon = [];
  // beyond the square: the city; the Philharmonie and the chamber hall under their tent roofs in
  // gold, the Neue Nationalgalerie's black roof over its lit glass hall, the Matthäuskirche in
  // striped brick, glass towers with lit floors, crowns and blinking lights
  const far = layer(640, H, (g) => {
    const { F, P } = pen(g);
    skyline(g, 640, G, G * 0.14, G * 0.34, FC);
    for (const [tx, tw, th, crown] of [
      [170, 26, 0.7, 0],
      [232, 20, 0.58, 1],
      [372, 24, 0.6, 1],
      [404, 18, 0.5, 2],
      [480, 30, 0.66, 2],
      [560, 22, 0.52, 1],
      [612, 18, 0.44, 0],
    ]) {
      const h_ = (G * th) | 0,
        t0 = G - h_,
        gg = g.createLinearGradient(tx, 0, tx + tw, 0);
      gg.addColorStop(0, '#3a4488');
      gg.addColorStop(0.4, '#2e3470');
      gg.addColorStop(1, '#22285a');
      g.fillStyle = gg;
      g.fillRect(tx, t0, tw, h_);
      for (let y = t0 + 3; y < G - 3; y += 3) {
        F(tx, y + 2, tw, 0.4, 'rgba(0,0,0,.25)');
        for (let xx = tx + 1.5; xx < tx + tw - 1.5; xx += 3)
          if (rnd() < 0.3) F(xx, y, 2, 1.5, rnd() < 0.75 ? '#9ad0ff' : '#ffd27a');
      }
      F(tx + tw * 0.3, t0, 0.6, h_, 'rgba(255,255,255,.18)');
      if (crown === 1) {
        F(tx + 3, t0 - 5, tw - 6, 5, '#262c5e');
        F(tx + 6, t0 - 9, tw - 12, 4, '#262c5e');
        F(tx + 4, t0 - 3.5, tw - 8, 1, '#9ad0ff');
        F(tx + 3, t0 - 5.6, tw - 6, 0.6, SN);
        F(tx + 6, t0 - 9.6, tw - 12, 0.6, SN);
        bl.push([tx + tw / 2, t0 - 11]);
      } else if (crown === 2) {
        P([tx, t0, tx + tw, t0 - 10, tx + tw, t0], '#262c5e');
        for (let k = 3; k < tw; k += 3)
          F(tx + k, t0 - (k / tw) * 10 + 1, 0.5, (k / tw) * 10 - 1, '#3a4488');
        g.strokeStyle = SN;
        g.lineWidth = 0.6;
        g.beginPath();
        g.moveTo(tx, t0 - 0.4);
        g.lineTo(tx + tw, t0 - 10.4);
        g.stroke();
        bl.push([tx + tw - 1, t0 - 12]);
      } else {
        F(tx + tw / 2 - 0.5, t0 - 10, 1, 10, '#262c5e');
        bl.push([tx + tw / 2, t0 - 11]);
      }
      F(tx, t0 - 1, tw, 1, SN);
    }
    // the Philharmonie and the chamber hall: facets of gold, the foyer lit
    for (const pk of [
      [
        [18, 0],
        [32, 0.2],
        [58, 0.14],
        [82, 0.24],
        [106, 0.12],
        [120, 0],
      ],
      [
        [124, 0],
        [133, 0.12],
        [146, 0.16],
        [158, 0],
      ],
    ]) {
      const pt = pk.map(([px, f]) => [px, G - G * f]),
        base = G - G * 0.05;
      P(pt.flat(), '#8a6a3a');
      for (let i = 0; i < pt.length - 1; i++) {
        P(
          [pt[i][0], pt[i][1], pt[i + 1][0], pt[i + 1][1], (pt[i][0] + pt[i + 1][0]) / 2, base],
          i % 2 ? '#a8843a' : '#c9a24a',
        );
        for (let k = 1; k < 4; k++) {
          const f = k / 4,
            ax = pt[i][0] + (pt[i + 1][0] - pt[i][0]) * f,
            ay = pt[i][1] + (pt[i + 1][1] - pt[i][1]) * f;
          g.strokeStyle = 'rgba(232,200,120,.5)';
          g.lineWidth = 0.4;
          g.beginPath();
          g.moveTo(ax, ay + 1);
          g.lineTo(ax + ((pt[i][0] + pt[i + 1][0]) / 2 - ax) * 0.6, ay + (base - ay) * 0.6);
          g.stroke();
        }
      }
      g.strokeStyle = SN;
      g.lineWidth = 0.8;
      g.beginPath();
      for (const [px, py] of pt) g.lineTo(px, py - 0.4);
      g.stroke();
      for (let i = pt[0][0] + 5; i < pt[pt.length - 1][0] - 5; i += 3)
        F(i, G - 5, 2, 3, rnd() < 0.7 ? '#ffd27a' : '#6a5a3a');
      F(pt[0][0] + 3, G - 1.5, pt[pt.length - 1][0] - pt[0][0] - 6, 1.5, '#5a4a2a');
    }
    // the Neue Nationalgalerie
    {
      const nx = 186;
      F(nx - 6, G - 3, 78, 3, '#4a4e78');
      F(nx - 6, G - 3.5, 78, 0.6, SN);
      F(nx + 8, G - 13, 50, 10, '#bcd4ff');
      F(nx + 8, G - 13, 50, 3, 'rgba(255,255,255,.35)');
      for (let k = nx + 8; k <= nx + 58; k += 5) F(k, G - 13, 0.6, 10, '#2a2f5a');
      for (const [px, c] of [
        [nx + 18, '#3a2a4a'],
        [nx + 22, '#5a2a3a'],
        [nx + 41, '#2a3a5a'],
      ]) {
        F(px, G - 7.5, 1.4, 4.5, c);
        F(px + 0.2, G - 8.6, 1, 1, '#e8b177');
      }
      F(nx, G - 17, 66, 3.5, '#14163a');
      F(nx, G - 14, 66, 0.5, '#3a3e68');
      for (const cx of [nx + 4, nx + 61]) F(cx, G - 14, 1.2, 11, '#14163a');
      F(nx, G - 17.6, 66, 0.7, SN);
    }
    // the Matthäuskirche
    {
      const mx = 272,
        mh = Math.min(G * 0.3, 60) | 0;
      F(mx + 6, G - 16, 22, 16, '#7a4a3a');
      for (let y = G - 15; y < G; y += 2) F(mx + 6, y, 22, 0.8, '#a8784a');
      for (let i = 0; i < 3; i++) {
        F(mx + 10 + i * 6, G - 12, 2.4, 6, '#e0b060');
        F(mx + 10 + i * 6, G - 12.6, 2.4, 0.6, '#5a3a2a');
      }
      P([mx + 5, G - 16, mx + 17, G - 23, mx + 29, G - 16], '#3a2a4a');
      g.strokeStyle = SN;
      g.lineWidth = 0.6;
      g.beginPath();
      g.moveTo(mx + 5, G - 16.3);
      g.lineTo(mx + 17, G - 23.3);
      g.lineTo(mx + 29, G - 16.3);
      g.stroke();
      F(mx, G - mh + 8, 7, mh - 8, '#7a4a3a');
      for (let y = G - mh + 9; y < G; y += 2) F(mx, y, 7, 0.8, '#a8784a');
      F(mx + 2, G - mh + 11, 3, 4, '#2a1a2a');
      F(mx + 2.4, G - mh + 18, 2.2, 3, '#e0b060');
      P([mx - 0.5, G - mh + 8, mx + 3.5, G - mh - 4, mx + 7.5, G - mh + 8], '#3a2a4a');
      F(mx + 3.1, G - mh - 7, 0.8, 3, '#e0b060');
      F(mx - 0.5, G - mh + 7.4, 8, 0.6, SN);
    }
    haze(g, 640);
  });
  yield;
  // the square: the tower in red-brown clinker with its golden bands, piers and lit arcade, the
  // viewing deck on top; the green traffic-light tower with its cabin, clock and lights; the
  // centre under its tent roof, lit offices behind sunshades, the forum open with its Christmas
  // tree and the cinema's sign; the round glass tower; the tower with the LED screen
  const mid = layer(480, H, (g) => {
    const { F, P } = pen(g),
      fig = (fx, coat, cap) => {
        F(fx, G - 3.5, 0.8, 3.5, '#1c1b3e');
        F(fx + 1.4, G - 3.5, 0.8, 3.5, '#1c1b3e');
        F(fx - 0.2, G - 8.5, 2.6, 5.5, coat);
        F(fx - 0.2, G - 8.8, 2.6, 0.8, cap);
        F(fx + 0.3, G - 10.5, 1.6, 1.8, '#e8b177');
        F(fx + 0.1, G - 11.2, 2, 0.9, cap);
      };
    // the clinker tower
    {
      const kx = 8,
        kw = 56,
        kh = Math.min(G * 0.66, 132) | 0,
        kt = G - kh,
        BR = '#5a2e3a',
        BD = '#4a2430',
        BL = '#6e3a48',
        GD = '#c9a24a',
        tiers = [
          [kx + 14, kt, kw - 28],
          [kx + 6, kt + 8, kw - 12],
          [kx, kt + 18, kw],
        ];
      for (const [x0, y0, w] of tiers) F(x0, y0, w, G - y0, BR);
      for (let i = 0; i < 260; i++) {
        const y = kt + rnd() * kh,
          [x0, , w] = tiers[y < kt + 8 ? 0 : y < kt + 18 ? 1 : 2];
        F(x0 + rnd() * (w - 1), y, 1, 0.5, rnd() < 0.5 ? BL : BD);
      }
      for (const [x0, y0, w] of tiers)
        for (let i = x0 + 2; i < x0 + w - 1; i += 6) {
          F(i, y0, 1.5, G - y0, BD);
          F(i, y0, 0.5, G - y0, BL);
        }
      for (const [y0, x0, w] of [
        [kt + 2, kx + 16, kw - 32],
        [kt + 10, kx + 8, kw - 16],
      ])
        for (let wx = x0; wx < x0 + w - 1; wx += 6) {
          const on = rnd() < 0.5;
          F(wx - 0.5, y0 - 0.5, 3, 5, '#1a1030');
          F(wx, y0, 2, 4, on ? '#ffd27a' : '#3a2a50');
        }
      for (let wy = kt + 22; wy < G - 18; wy += 9)
        for (let wx = kx + 4; wx < kx + kw - 4; wx += 6) {
          const on = rnd() < 0.4;
          F(wx - 0.5, wy - 0.5, 3, 6, '#1a1030');
          F(wx, wy, 2, 5, on ? (rnd() < 0.7 ? '#ffd27a' : '#bcd4ff') : '#3a2a50');
          F(wx, wy, 2, 0.6, 'rgba(0,0,0,.35)');
          F(wx - 0.5, wy + 5, 3, 0.5, 'rgba(232,236,255,.6)');
          // not the last row, which the band over the arcade cuts
          if (wy + 5 <= G - 16) wins.push([wx, wy, on ? 1 : 0, 2, 5]);
        }
      F(kx + 14, kt - 1, kw - 28, 1.5, GD);
      F(kx + 6, kt + 7, kw - 12, 1, GD);
      F(kx, kt + 17, kw, 1, GD);
      F(kx, G - 16, kw, 1, GD);
      // the viewing deck: a rail and its lights, the flagpole
      F(kx + 14, kt - 4, kw - 28, 0.5, '#8a8cab');
      for (let i = kx + 14; i <= kx + kw - 14; i += 3) F(i, kt - 4, 0.4, 3, '#8a8cab');
      for (let i = kx + 16; i < kx + kw - 14; i += 6) F(i, kt - 4.8, 0.8, 0.8, '#fff1c0');
      F(kx + kw / 2 - 0.3, kt - 14, 0.6, 10, '#8a8cab');
      bl.push([kx + kw / 2, kt - 15]);
      // the arcade
      F(kx, G - 15, kw, 15, BD);
      for (let k = 0; k < 5; k++) {
        const ax = kx + 3 + k * 10.5;
        F(ax, G - 10, 7, 10, '#ffcf8a');
        g.fillStyle = '#ffcf8a';
        g.beginPath();
        g.arc(ax + 3.5, G - 10, 3.5, Math.PI, 0);
        g.fill();
        F(ax, G - 4, 7, 4, '#e8a050');
        F(ax + 1, G - 7, 1.4, 4, '#2a1a2a');
        F(ax + 4.5, G - 6, 1.4, 3, '#5a2a3a');
      }
      snowLine(g, kx + 14, kt - 2, kw - 28);
      snowLine(g, kx + 6, kt + 6, kw - 12);
      snowLine(g, kx, kt + 16, kw);
      bodyShade(g, kx, kt + 18, kw, kh - 33);
    }
    // the traffic-light tower
    {
      const tx = 84,
        th = Math.min(46, G * 0.3) | 0,
        GR = '#2f5a4a',
        GH = '#3f7a62',
        GN = '#1f3e34',
        cg = g.createRadialGradient(tx - 1, G - th - 13.5, 1, tx - 1, G - th - 13.5, 10);
      F(tx - 7, G - 3, 14, 3, '#6a6c8a');
      F(tx - 7, G - 3.6, 14, 0.7, SN);
      P([tx - 2.5, G - 3, tx - 1.5, G - th + 8, tx + 1.5, G - th + 8, tx + 2.5, G - 3], GR);
      F(tx - 1.6, G - th + 8, 0.8, th - 11, GH);
      for (let y = G - 10; y > G - th + 10; y -= 9) F(tx - 2.4, y, 4.8, 1, '#c9a24a');
      F(tx - 5, G - th, 10, 8, GN);
      F(tx - 4, G - th + 1, 8, 5.5, '#ffd27a');
      F(tx - 1.2, G - th + 2.6, 2.4, 3.9, '#14163a');
      F(tx - 0.8, G - th + 1.5, 1.6, 1.3, '#14163a');
      F(tx - 4, G - th + 3.5, 8, 0.4, GN);
      F(tx - 6, G - th + 7, 12, 1.2, GR);
      F(tx - 6, G - th + 6.5, 12, 0.6, SN);
      F(tx - 6, G - th - 10, 12, 10, '#3a6a5a');
      F(tx + 2, G - th - 10, 4, 10, '#244a3c');
      F(tx - 5, G - th - 8.5, 3, 7, '#14163a');
      F(tx + 2.5, G - th - 8.5, 3, 7, '#14163a');
      dyn.push(['tl', tx - 4.25, G - th - 8]);
      dyn.push(['tl', tx + 3.25, G - th - 8]);
      cg.addColorStop(0, 'rgba(255,240,200,.35)');
      cg.addColorStop(1, 'rgba(255,240,200,0)');
      g.fillStyle = cg;
      g.fillRect(tx - 11, G - th - 24, 20, 20);
      g.fillStyle = '#e8ecff';
      g.beginPath();
      g.arc(tx - 1, G - th - 13.5, 3, 0, 7);
      g.fill();
      g.fillStyle = '#14163a';
      for (let k = 0; k < 12; k++) {
        const a = (k * Math.PI) / 6;
        g.fillRect(tx - 1.15 + Math.cos(a) * 2.4, G - th - 13.65 + Math.sin(a) * 2.4, 0.3, 0.3);
      }
      g.fillRect(tx - 1.25, G - th - 15.5, 0.5, 2);
      g.fillRect(tx - 1, G - th - 13.75, 1.75, 0.5);
      F(tx - 6, G - th - 18, 12, 1.5, '#3a6a5a');
      F(tx - 1, G - th - 21, 2, 3, '#3a6a5a');
      F(tx - 0.4, G - th - 23, 0.8, 2, '#c9a24a');
      snowLine(g, tx - 6, G - th - 19, 12);
      snowLine(g, tx - 6, G - th - 11, 12);
    }
    // the centre under its tent roof
    {
      const sx = 120,
        sw = 170,
        sh = Math.min(G * 0.36, 70) | 0,
        s0 = G - sh,
        cx = sx + sw / 2,
        r0 = s0 - 22;
      F(sx, s0, sw, sh, '#1e2448');
      for (let y = s0 + 3; y < G - 26; y += 5) {
        for (let xx = sx + 3; xx < sx + sw - 3; xx += 4) {
          const on = rnd() < 0.45;
          F(xx, y, 3, 3.5, on ? (rnd() < 0.6 ? '#bcd4ff' : '#ffd27a') : '#2e3a6a');
          if (on && rnd() < 0.15) F(xx + 0.8, y + 1.6, 1.2, 1.9, '#14163a');
        }
        F(sx, y + 4, sw, 0.6, 'rgba(255,255,255,.14)');
      }
      for (let xx = sx + 2; xx < sx + sw; xx += 12) F(xx, s0, 0.8, sh - 26, 'rgba(10,12,40,.5)');
      F(sx, G - 26, sw, 1, '#c9ccd6');
      F(sx, G - 25, sw, 13, '#262c5a');
      F(sx + 10, G - 12, sw - 20, 12, '#ffcf8a');
      for (let i = sx + 14; i < sx + sw - 10; i += 8) F(i, G - 12, 1, 12, '#2e3a6a');
      for (let i = sx + 16; i < sx + sw - 14; i += 16) {
        F(i, G - 7, 1.6, 4, ['#5a2a3a', '#2a4a6a', '#3a5a3a'][((i / 16) % 3) | 0]);
        F(i + 0.2, G - 8.2, 1.2, 1.2, '#e8b177');
      }
      // the forum, open, the Christmas tree in it
      F(cx - 20, G - 24, 40, 24, '#2a2052');
      const fg = g.createRadialGradient(cx, G - 10, 2, cx, G - 10, 22);
      fg.addColorStop(0, 'rgba(255,190,240,.45)');
      fg.addColorStop(1, 'rgba(120,140,255,.1)');
      g.fillStyle = fg;
      g.fillRect(cx - 20, G - 24, 40, 24);
      for (let k = 0; k < 5; k++) {
        const w = 3 + k * 2.6,
          y = G - 21 + k * 3.6;
        P([cx, y - 3, cx - w, y + 2.6, cx + w, y + 2.6], k % 2 ? '#1f5a3a' : '#2a6a44');
        F(cx - w + 1, y + 2.1, w * 2 - 2, 0.6, SN);
      }
      F(cx - 1, G - 3, 2, 3, '#5a3a2a');
      for (let i = 0; i < 18; i++) {
        const f = rnd(),
          ly = G - 22 + f * 18,
          lx = cx + (rnd() * 2 - 1) * (1 + f * 12);
        F(lx, ly, 0.8, 0.8, ['#ffd25f', '#ff5f5f', '#fff1c0', '#5fd3ff'][i % 4]);
      }
      P(starPts(cx, G - 24.5, 2.2, 0.9), '#ffd25f');
      fig(cx - 14, '#5a2a3a', '#ffd25f');
      fig(cx + 11, '#2a4a6a', '#d8343a');
      fig(cx + 15, '#3a3a50', '#5fd3ff');
      F(cx - 21, G - 25, 42, 1.2, '#c9ccd6');
      F(cx - 21, G - 24, 1, 24, '#c9ccd6');
      F(cx + 20, G - 24, 1, 24, '#c9ccd6');
      F(cx - 16, G - 33, 32, 7, '#140818');
      pxText(g, 'KINO', cx - txtW('KINO', 1) / 2, G - 32, '#5fd3ff', 1, 'rgba(95,211,255,.35)');
      neon.push([cx - 16, G - 33, 32, 7]);
      // the tent roof, its cables and mast
      g.strokeStyle = '#8a8cab';
      g.lineWidth = 0.6;
      g.fillStyle = 'rgba(150,140,220,.28)';
      g.beginPath();
      g.moveTo(sx - 4, s0 + 2);
      g.quadraticCurveTo(cx - 30, r0 + 4, cx, r0);
      g.quadraticCurveTo(cx + 30, r0 + 4, sx + sw + 4, s0 + 2);
      g.lineTo(sx - 4, s0 + 2);
      g.fill();
      for (let i = 0; i <= 14; i++) {
        const ex = sx - 4 + ((sw + 8) * i) / 14;
        g.beginPath();
        g.moveTo(cx, r0);
        g.lineTo(ex, s0 + 2);
        g.stroke();
      }
      g.beginPath();
      g.moveTo(sx - 4, s0 + 2);
      g.quadraticCurveTo(cx - 30, r0 + 4, cx, r0);
      g.quadraticCurveTo(cx + 30, r0 + 4, sx + sw + 4, s0 + 2);
      g.stroke();
      g.strokeStyle = 'rgba(138,140,171,.5)';
      g.lineWidth = 0.4;
      for (const f of [0.35, 0.7]) {
        g.beginPath();
        g.ellipse(cx, r0 + (s0 + 2 - r0) * f * f, (sw / 2 + 4) * f, 1.5 * f, 0, 0, Math.PI);
        g.stroke();
      }
      F(cx - 0.75, r0 - 22, 1.5, 24, '#c9ccd6');
      g.strokeStyle = 'rgba(200,204,214,.6)';
      g.lineWidth = 0.4;
      for (const ex of [sx + 10, sx + 50, sx + sw - 50, sx + sw - 10]) {
        g.beginPath();
        g.moveTo(cx, r0 - 20);
        g.lineTo(ex, s0 + 1);
        g.stroke();
      }
      bl.push([cx, r0 - 24]);
      dyn.push(['tent', cx, r0, sw + 8, s0 + 2 - r0]);
      for (let i = 0; i < 40; i++) {
        const ex = sx + rnd() * sw,
          f = Math.abs(ex - cx) / (sw / 2);
        F(ex, r0 + (s0 + 2 - r0) * f * f + 0.5, 1.5, 0.6, SN);
      }
    }
    // the round glass tower
    {
      const dx = 300,
        dw = 40,
        dh = Math.min(G * 0.6, 118) | 0,
        d0 = G - dh,
        cg = g.createLinearGradient(dx, 0, dx + dw, 0);
      cg.addColorStop(0, '#2a3a70');
      cg.addColorStop(0.35, '#4a6aa8');
      cg.addColorStop(1, '#141a3a');
      g.fillStyle = cg;
      g.fillRect(dx, d0, dw, dh);
      for (let y = d0 + 3; y < G - 12; y += 4) {
        F(dx, y, dw, 0.75, 'rgba(0,0,0,.3)');
        for (let xx = dx + 2; xx < dx + dw - 2; xx += 3)
          if (rnd() < 0.3)
            F(xx, y + 1, 2, 2, rnd() < 0.6 ? 'rgba(220,235,255,.75)' : 'rgba(255,210,122,.75)');
      }
      for (let xx = dx + 4; xx < dx + dw; xx += 6) F(xx, d0, 0.5, dh - 12, 'rgba(10,14,40,.35)');
      F(dx + 11, d0, 1, dh, 'rgba(255,255,255,.25)');
      F(dx + 13, d0, 0.5, dh, 'rgba(255,255,255,.12)');
      F(dx, d0 + 2, dw, 1, '#9ad0ff');
      F(dx - 1, d0 - 2, dw + 2, 2, '#c9ccd6');
      F(dx + 6, d0 - 5, 10, 3, '#3a3e68');
      F(dx + 6, d0 - 5.6, 10, 0.6, SN);
      F(dx + dw / 2, d0 - 12, 1, 10, '#c9ccd6');
      bl.push([dx + dw / 2, d0 - 13]);
      snowLine(g, dx - 1, d0 - 3, dw + 2);
      F(dx + 2, G - 12, dw - 4, 12, '#ffcf8a');
      for (let i = dx + 6; i < dx + dw - 2; i += 5) F(i, G - 12, 0.8, 12, '#2a3a70');
      F(dx + 2, G - 12.6, dw - 4, 0.8, '#c9ccd6');
    }
    // the tower with the LED screen
    {
      const gx = 352,
        gw = 120,
        gh = Math.min(G * 0.5, 96) | 0,
        gt = G - gh;
      F(gx, gt, gw, gh, '#262c5a');
      for (let k = gx; k < gx + gw; k += 16) F(k, gt, 8, gh - 14, '#2a3062');
      for (let wy = gt + 5; wy < G - 18; wy += 10)
        for (let wx = gx + 5; wx <= gx + gw - 9; wx += 8) {
          if (wx > gx + 54 && wx < gx + 112 && wy < gt + 36) continue;
          win47(g, wx, wy, rnd() < 0.35, wins, rnd() < 0.6);
        }
      F(gx + 58, gt + 4, 52, 28, '#0e1028');
      dyn.push(['led', gx + 60, gt + 6, 48, 24]);
      F(gx + 57, gt + 3, 54, 1, '#c9ccd6');
      F(gx + 57, gt + 32, 54, 1, '#c9ccd6');
      for (const lx of [gx + 64, gx + 84, gx + 104]) {
        F(lx, gt + 33, 2, 1.5, '#3a3e68');
        P([lx - 2, gt + 32, lx + 1, gt + 34, lx + 4, gt + 32], 'rgba(255,255,255,.12)');
      }
      F(gx + 10, gt - 6, 26, 6, '#1e2448');
      for (let i = gx + 12; i < gx + 34; i += 3) F(i, gt - 5, 1.5, 4, '#2e3470');
      F(gx + 10, gt - 6.6, 26, 0.7, SN);
      F(gx + 6, G - 13, gw - 12, 11, '#ffcf8a');
      for (let i = gx + 10; i < gx + gw - 6; i += 9) F(i, G - 13, 1, 11, '#262c5a');
      F(gx + 6, G - 13.6, gw - 12, 0.8, '#c9ccd6');
      snowLine(g, gx - 1, gt - 1, gw + 2);
      bodyShade(g, gx, gt, gw, gh);
    }
    for (const [fx, coat, cap] of [
      [70, '#3a5a3a', '#ffd25f'],
      [98, '#5a2a3a', '#5fd3ff'],
      [110, '#2a4a6a', '#f4eee0'],
      [294, '#6a4a2a', '#d8343a'],
      [346, '#3a3a50', '#ff5fa2'],
    ])
      fig(fx, coat, cap);
  });
  yield;
  yield;
  // in front: the entrance to the trains in glass, a Christmas market hut with gingerbread hearts
  // and mulled wine, pieces of the Wall on show, painted, with their plaques and chewing gum, an
  // information board, a tree with blue lights, people with shopping bags, the toboggan run of the
  // winter fair on its scaffold with stairs, people on tubes, lights along it, straw bales at the
  // end; tall lamps with banners
  const potX = 82,
    near = layer(384, H, (g) => {
      const { F, P } = pen(g),
        LY = G - 46,
        // someone standing at px, 17 high, in coat, cap and scarf
        pers = (px, coat, cap, scarf) => {
          F(px, G - 5, 1.2, 5, '#1c1b3e');
          F(px + 2.2, G - 5, 1.2, 5, '#1c1b3e');
          F(px - 0.3, G - 0.8, 1.8, 0.8, '#0e0e1e');
          F(px + 1.9, G - 0.8, 1.8, 0.8, '#0e0e1e');
          P([px - 0.6, G - 4.6, px + 4, G - 4.6, px + 3.6, G - 12.5, px - 0.2, G - 12.5], coat);
          F(px - 0.2, G - 12.8, 3.8, 1.3, scarf);
          F(px + 0.5, G - 15.4, 2.6, 2.7, '#e8b177');
          F(px + 0.3, G - 16.4, 3, 1.4, cap);
          F(px + 0.3, G - 16.9, 3, 0.5, SN);
        };
      for (const p of [60, 252]) lampGlow(g, p, LY);
      // the entrance to the trains
      {
        const ux = 4,
          eg = g.createLinearGradient(0, G - 18, 0, G);
        eg.addColorStop(0, 'rgba(188,212,255,.12)');
        eg.addColorStop(1, 'rgba(255,230,170,.32)');
        g.fillStyle = eg;
        g.fillRect(ux, G - 18, 36, 18);
        g.strokeStyle = '#8a8cab';
        g.lineWidth = 0.5;
        g.beginPath();
        g.moveTo(ux + 6, G - 9);
        g.lineTo(ux + 30, G - 1);
        g.stroke();
        F(ux + 18, G - 8.5, 2.2, 5, '#2a4a6a');
        F(ux + 18.4, G - 10.2, 1.6, 1.6, '#e8b177');
        F(ux + 18.2, G - 10.8, 2, 0.8, '#d8343a');
        F(ux, G - 18, 36, 1.5, '#3a3d4e');
        F(ux - 1, G - 19.4, 38, 1.4, '#4a4e62');
        F(ux - 1, G - 20, 38, 0.7, SN);
        for (const k of [0, 12, 24, 35]) F(ux + k, G - 18, 1, 18, '#3a3d4e');
        F(ux, G - 9.5, 36, 0.6, '#3a3d4e');
        F(ux + 1, G - 17, 0.6, 7, 'rgba(255,255,255,.35)');
        F(ux + 13, G - 17, 0.6, 7, 'rgba(255,255,255,.35)');
        for (const [sx, c, txt] of [
          [ux + 6, '#2a5ab8', 'U'],
          [ux + 15, '#2a8a4a', 'S'],
        ]) {
          F(sx, G - 28, 7, 7, c);
          F(sx, G - 28, 7, 0.5, 'rgba(255,255,255,.3)');
          pxText(g, txt, sx + 2, G - 26.5, '#ffffff', 1);
          F(sx + 3, G - 21, 1, 1.6, '#3a3d4e');
          F(sx, G - 28.6, 7, 0.6, SN);
        }
      }
      // the Christmas market hut
      {
        const hx = 66,
          hw = 38,
          hg = g.createRadialGradient(hx + 19, G - 10, 1, hx + 19, G - 10, 26);
        hg.addColorStop(0, 'rgba(255,190,110,.45)');
        hg.addColorStop(1, 'rgba(255,190,110,0)');
        g.fillStyle = hg;
        g.fillRect(hx - 8, G - 36, 54, 36);
        F(hx, G - 18, hw, 18, '#6a4a2a');
        for (let y = G - 17; y < G; y += 2.2) F(hx, y, hw, 0.4, '#5a3a20');
        F(hx + 3, G - 13, hw - 6, 6, '#ffcf8a');
        F(hx + 3, G - 13, hw - 6, 1, '#e8a050');
        for (let i = 0; i < 6; i++) {
          const kx = hx + 6 + i * 5;
          F(kx + 0.6, G - 13, 0.3, 1.2, '#f4eee0');
          g.fillStyle = ['#a0603a', '#d8343a'][i % 2];
          g.beginPath();
          g.arc(kx, G - 11.4, 0.9, 0, 7);
          g.arc(kx + 1.6, G - 11.4, 0.9, 0, 7);
          g.fill();
          P(
            [kx - 0.9, G - 11.2, kx + 2.5, G - 11.2, kx + 0.8, G - 9.2],
            ['#a0603a', '#d8343a'][i % 2],
          );
          F(kx - 0.2, G - 11.2, 2, 0.3, '#f4eee0');
        }
        F(hx + 24, G - 12.5, 3, 4.5, '#3a5a3a');
        F(hx + 24.4, G - 14.2, 2.2, 2, '#e8b177');
        F(hx + 24, G - 15, 3, 1.1, '#d8343a');
        F(hx + 24, G - 15.6, 3, 0.6, '#f4eee0');
        F(hx + 2, G - 8, hw - 4, 1.5, '#7a5a3a');
        F(potX - 3, G - 11, 6, 3.2, '#3a3a50');
        F(potX - 3, G - 11, 6, 0.6, '#8a2a3a');
        for (let i = 0; i < 4; i++)
          F(hx + 22 + i * 3, G - 9.6, 1.6, 1.6, ['#d8343a', '#f4eee0'][i % 2]);
        F(hx + 8, G - 17.4, 22, 3.6, '#2a1a10');
        pxText(g, 'GLÜHWEIN', hx + 19 - txtW('GLÜHWEIN', 0.5) / 2, G - 16.6, '#ffd27a', 0.5);
        P([hx - 3, G - 18, hx + hw / 2, G - 27, hx + hw + 3, G - 18], '#3a2418');
        P(
          [hx - 3, G - 18.6, hx + hw / 2, G - 27.6, hx + hw + 3, G - 18.6, hx + hw / 2, G - 25.6],
          SN,
        );
        for (let i = 0; i <= 22; i++) {
          const gx = hx - 2 + i * ((hw + 4) / 22);
          F(gx - 0.5, G - 18.4, 2, 1.4, '#1f5a3a');
          if (i % 2) F(gx, G - 18, 0.8, 0.8, ['#ffd25f', '#ff5f5f', '#fff1c0'][i % 3]);
        }
        P(starPts(hx + hw / 2, G - 22, 2.2, 0.9), '#ffd25f');
      }
      // pieces of the Wall on show
      for (let k = 0; k < 3; k++) {
        const wx = 120 + k * 13,
          wt = G - 30;
        F(wx, wt, 12, 30, '#9a98b0');
        F(wx, wt, 1, 30, '#b8b6c8');
        F(wx + 10.5, wt + 2, 1.5, 28, '#7a7890');
        F(wx - 1, G - 2, 14, 2, '#8a889e');
        if (k === 0) {
          g.fillStyle = '#ffd25f';
          g.beginPath();
          g.arc(wx + 5.5, wt + 8, 3.6, 0, 7);
          g.fill();
          for (let i = 0; i < 7; i++)
            F(
              wx + 1.5 + i * 1.2,
              wt + 3 - (i % 2),
              0.8,
              2.5,
              ['#ff5fa2', '#5fd3ff', '#b6ff5f'][i % 3],
            );
          F(wx + 4, wt + 7, 0.8, 0.8, '#14163a');
          F(wx + 6.4, wt + 7, 0.8, 0.8, '#14163a');
          F(wx + 4, wt + 9.6, 3.2, 0.6, '#d8343a');
          F(wx + 3.6, wt + 9, 0.6, 0.6, '#d8343a');
          F(wx + 7, wt + 9, 0.6, 0.6, '#d8343a');
        } else if (k === 1) {
          for (let i = 0; i < 4; i++) {
            g.strokeStyle = ['#ff5fa2', '#5fd3ff', '#ffd25f', '#b6ff5f'][i];
            g.lineWidth = 1.2;
            g.beginPath();
            const ty = wt + 4 + i * 3;
            g.moveTo(wx + 1, ty);
            for (let q = 1; q < 5; q++)
              g.lineTo(wx + 1 + q * 2.2, ty + Math.sin(q * 1.9 + i) * 1.5);
            g.stroke();
          }
        } else {
          F(wx + 5.3, wt + 8, 0.7, 7, '#2f8f4a');
          F(wx + 6, wt + 11, 2, 0.8, '#2f8f4a');
          for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            g.fillStyle = '#ff5fa2';
            g.beginPath();
            g.arc(wx + 5.6 + Math.cos(a) * 2, wt + 6 + Math.sin(a) * 2, 1.2, 0, 7);
            g.fill();
          }
          F(wx + 5, wt + 5.4, 1.4, 1.4, '#ffd25f');
        }
        if (k !== 1) {
          F(wx + 2, wt + 15, 7, 5, '#e9e3d3');
          for (let i = 0; i < 3; i++) F(wx + 3, wt + 16 + i * 1.2, 5 - (i % 2), 0.5, '#14163a');
        }
        for (let i = 0; i < 14; i++)
          F(
            wx + 1 + rnd() * 9,
            wt + 12 + rnd() * 15,
            0.7,
            0.7,
            ['#ff9ac8', '#9ad0ff', '#d8f0a0', '#f4eee0', '#ffd27a'][i % 5],
          );
        F(wx, wt - 0.6, 12, 0.8, SN);
        F(wx - 1, G - 2.5, 14, 0.6, SN);
      }
      F(166, G - 18, 1, 18, '#3a3d4e');
      F(161.5, G - 25, 10, 7.5, '#2a2f4a');
      F(162.3, G - 24.2, 8.4, 2.6, '#8a889e');
      for (let i = 0; i < 3; i++) F(162.5, G - 21 + i * 1.1, 7 - i * 1.5, 0.4, '#e9e3d3');
      F(161.5, G - 25.6, 10, 0.6, SN);
      // the tree with blue lights, people with shopping bags
      lightTree(g, 205, 26, 40, '#bcd4ff');
      pers(180, '#5a2a3a', '#2a2a50', '#ffd25f');
      F(184, G - 8.5, 3, 3.5, '#d8343a');
      F(184.8, G - 9.6, 1.4, 1.2, '#14163a');
      pers(222, '#2a4a6a', '#d8343a', '#f4eee0');
      F(219.2, G - 8, 3, 3.5, '#f4eee0');
      F(219.6, G - 6.6, 2.2, 1, '#2f8f4a');
      // the toboggan run
      {
        const rx = 236,
          rw = 120,
          r0 = G - 30,
          rp = (f) => [rx + 36 + f * (rw - 36), r0 + (G - 2 - r0) * f * f * (3 - 2 * f)];
        g.strokeStyle = '#3a2a2a';
        g.lineWidth = 0.5;
        g.beginPath();
        for (let f = 0.08; f < 0.92; f += 0.12) {
          const [px, py] = rp(f),
            [qx, qy] = rp(f + 0.12);
          g.moveTo(px, py + 3);
          g.lineTo(px, G);
          if (f + 0.12 < 0.92) {
            g.moveTo(px, py + 3);
            g.lineTo(qx, G);
          }
          if (qy + 3 < G) {
            g.moveTo(px, py + 3);
            g.lineTo(qx, qy + 3);
          }
        }
        g.stroke();
        for (let i = 0; i <= 40; i++) {
          const [px, py] = rp(i / 40);
          F(px, py, 3.2, 1.2, SN);
          F(px, py + 1.2, 3.2, 1.8, i % 4 < 2 ? '#d8343a' : '#f4eee0');
        }
        for (let i = 0; i <= 20; i++) {
          const [px, py] = rp(i / 20);
          F(px - 0.5, py - 4.5, 2, 2, 'rgba(255,220,150,.22)');
          F(
            px,
            py - 4 + Math.sin(i * 1.3),
            0.9,
            0.9,
            ['#ff5f5f', '#ffd25f', '#5fd3ff', '#b6ff5f'][i % 4],
          );
        }
        for (const [f, c, coat] of [
          [0.42, '#ffd25f', '#2a6ab8'],
          [0.74, '#ff5fa2', '#3a5a3a'],
        ]) {
          const [px, py] = rp(f);
          g.fillStyle = c;
          g.beginPath();
          g.ellipse(px + 1.5, py - 0.8, 3.4, 1.3, 0, 0, 7);
          g.fill();
          F(px + 0.5, py - 4.5, 2.4, 3.4, coat);
          F(px + 0.8, py - 6.2, 1.8, 1.8, '#e8b177');
          F(px + 0.6, py - 6.8, 2.2, 0.9, c);
          F(px - 0.6, py - 7, 0.7, 2.6, coat);
          F(px + 3, py - 7, 0.7, 2.6, coat);
        }
        // the scaffold with its stairs, the start under its roof
        F(rx + 14, r0 - 10, 1.5, G - r0 + 10, '#3a2a2a');
        F(rx + 35, r0 - 10, 1.5, G - r0 + 10, '#3a2a2a');
        g.beginPath();
        for (let y = r0 + 2; y < G - 6; y += 9) {
          g.moveTo(rx + 15, y);
          g.lineTo(rx + 35, y + 9);
          g.moveTo(rx + 35, y);
          g.lineTo(rx + 15, y + 9);
        }
        g.moveTo(rx, G);
        g.lineTo(rx + 14, r0 + 2);
        g.moveTo(rx, G - 5);
        g.lineTo(rx + 14, r0 - 3);
        g.stroke();
        for (let k = 1; k < 11; k++) F(rx + k * 1.3, G - k * 2.6, 1.6, 0.6, '#5a3a2a');
        F(rx + 12, r0, 26, 2, '#5a3a2a');
        F(rx + 12, r0 - 0.6, 26, 0.6, SN);
        P([rx + 10, r0 - 10, rx + 25, r0 - 16, rx + 40, r0 - 10], '#8a1a1a');
        P([rx + 10, r0 - 10.6, rx + 25, r0 - 16.6, rx + 40, r0 - 10.6, rx + 25, r0 - 15], SN);
        F(rx + 12, r0 - 9.5, 26, 5, '#8a1a1a');
        pxText(
          g,
          'WINTERWELT',
          rx + 25 - txtW('WINTERWELT', 0.5) / 2,
          r0 - 8.3,
          '#ffd27a',
          0.5,
          'rgba(255,210,122,.3)',
        );
        for (let i = 0; i <= 10; i++)
          F(
            rx + 11 + i * 2.8,
            r0 - 10 - (5 - Math.abs(i - 5)) * 1.1,
            0.8,
            0.8,
            ['#ffd25f', '#fff1c0'][i % 2],
          );
        F(rx + 27, r0 - 5, 2.4, 4.6, '#d8343a');
        F(rx + 27.2, r0 - 6.6, 2, 1.8, '#e8b177');
        F(rx + 27, r0 - 7.2, 2.4, 0.8, '#5fd3ff');
        g.fillStyle = '#5fd3ff';
        g.beginPath();
        g.ellipse(rx + 31.5, r0 - 1.6, 2.8, 1.1, 0, 0, 7);
        g.fill();
        // the end of the run: snow and straw bales
        P([rx + rw - 14, G, rx + rw - 4, G - 3, rx + rw + 8, G - 2, rx + rw + 12, G], '#dfe4f6');
        for (const [bx0, by0] of [
          [rx + rw + 4, G - 4],
          [rx + rw + 10, G - 4],
          [rx + rw + 7, G - 8],
        ]) {
          F(bx0, by0, 6, 4, '#c8a050');
          F(bx0, by0 + 1.3, 6, 0.4, '#a07a30');
          F(bx0, by0 + 2.7, 6, 0.4, '#a07a30');
          F(bx0, by0 - 0.5, 6, 0.7, SN);
        }
        pers(rx - 8, '#6a3a2a', '#5fd3ff', '#d8343a');
        g.fillStyle = '#b6ff5f';
        g.beginPath();
        g.ellipse(rx - 2.5, G - 7, 1.3, 3.4, 0, 0, 7);
        g.fill();
        F(rx - 2.9, G - 7.6, 0.8, 1.2, '#14163a');
      }
      bareTree(g, 374, 30);
      for (const p of [60, 252]) {
        F(p + 1, LY + 2, 1.5, G - LY - 2, '#3a3d4e');
        F(p + 1, LY + 2, 0.5, G - LY - 2, '#5a5e74');
        F(p, G - 3, 3.5, 3, '#3a3d4e');
        F(p - 3, LY, 10, 2, '#3a3d4e');
        F(p - 2, LY + 2, 8, 0.75, '#f4f8ff');
        F(p - 3, LY - 0.6, 10, 0.7, SN);
        F(p + 2.5, LY + 8, 4, 8, '#2a5ab8');
        F(p + 2.5, LY + 7.5, 4, 0.5, '#c9ccd6');
        P(starPts(p + 4.5, LY + 12, 1.5, 0.6), '#ffd25f');
      }
    });
  // the ground: polished granite in slabs, the lights mirrored in it, the line of the Wall in a
  // double row of setts with its bronze plate, snow at the edge
  const gnd = layer(64, H - G, (g, w, h) => {
    const { F } = pen(g),
      sw = port ? 30 : h,
      ly = Math.min(7, sw - 4);
    F(0, 0, w, sw, '#3e4064');
    for (let y = 2, r = 0; y < sw; y += 10, r++) {
      F(0, y, w, 0.5, '#2e3050');
      for (let xx = r % 2 ? 16 : 0; xx < w; xx += 32) F(xx, y, 0.5, 10, '#2e3050');
    }
    for (let i = 0; i < 50; i++)
      F(rnd() * w, 1 + rnd() * (sw - 1), 0.8, 0.5, rnd() < 0.5 ? '#4a4c72' : '#34365a');
    for (const [rx, c] of [
      [10, 'rgba(255,210,122,.14)'],
      [30, 'rgba(154,208,255,.14)'],
      [50, 'rgba(255,95,162,.1)'],
    ])
      for (let k = 0; k < sw - 3; k += 2) F(rx + Math.sin(k) * 0.6, 3 + k, 3 - k * 0.05, 1, c);
    F(0, ly, w, 3, '#5a5c7a');
    for (let xx = 0; xx < w; xx += 2) {
      F(xx + 0.2, ly + 0.2, 1.6, 1.2, '#6e7090');
      F(xx + 1.2, ly + 1.6, 1.6, 1.2, '#6e7090');
    }
    F(24, ly + 0.4, 10, 2.2, '#8a6a3a');
    F(24.5, ly + 0.9, 9, 0.4, '#c9a24a');
    F(24.5, ly + 1.7, 6, 0.4, '#c9a24a');
    F(0, 0, w, 1, '#9a9cbc');
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.55) F(i, 1, 1, 1, SN);
      if (rnd() < 0.2) F(i, 2 + ((rnd() * 4) | 0), 1, 1, SN);
    }
    if (port) gndRoad(g, w, h, sw);
  });
  return {
    far,
    mid,
    near,
    gnd,
    blinks: bl,
    lamps: [60, 252],
    lampY: G - 46,
    dNear: (off) =>
      nearEach(off, 0.6, 384, [[potX, G - 12]], (sx, it) => {
        for (let i = 0; i < 4; i++) {
          const a = (t * 0.6 + i / 4) % 1;
          x.globalAlpha = 0.4 * (1 - a);
          x.fillStyle = '#c9ccd6';
          x.beginPath();
          x.ellipse(sx - a * (4 + wind * 0.06), it[1] - a * 12, 1 + a * 3, 1 + a * 2, 0, 0, 7);
          x.fill();
        }
        x.globalAlpha = 1;
      }),
    wins,
    dyn,
    neon,
    walk: 7,
  };
}
