/*
 * Rudi Runs – zone 4/14 (ZN[3]): Alexanderplatz – Christmas market under the TV tower.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
function zAlex(port) {
  const bl = [],
    wins = [],
    dyn = [],
    chim = [],
    LC = ['#ff5f5f', '#ffd25f', '#5fd3ff', '#b6ff5f'],
    // a window lit warm or cool by chance p, else dark
    lit = (p) => (rnd() < p ? (rnd() < 0.72 ? '#e0b060' : '#8aa0e0') : '#2a2660'),
    // the points of a five-pointed star round sx, sy (outer and inner radius)
    starP = (sx, sy, ro, ri) => {
      const p = [];
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5,
          rr = i % 2 ? ri : ro;
        p.push(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr);
      }
      return p;
    };
  // round the square: the old town's roofs, the slab of the travel house with its lit crown, the
  // Marienkirche with its green spire, the hotel tower, the Haus des Lehrers with its mosaic
  // frieze and the domed congress hall, the Rotes Rathaus with its clock tower
  const far = layer(640, H, (g) => {
    const { F, P } = pen(g),
      CC = '#34306c',
      HL = '#4a4490',
      // windows in floors from y0 to y1: ww × wh every dx and dy, lit by chance pl
      floors = (x0, x1, y0, y1, ww, wh, dx, dy, pl) => {
        for (let y = y0; y + wh <= y1; y += dy)
          for (let xx = x0; xx + ww <= x1; xx += dx) F(xx, y, ww, wh, lit(pl));
      };
    skyline(g, 640, G, G * 0.1, G * 0.24, FC);
    // the travel house: a low wing, the slab, its crown with a lit band and a mast
    {
      const x0 = 72,
        bw = 34,
        tp = G - ((G * 0.4) | 0),
        wy = G - ((G * 0.12) | 0);
      F(50, wy, 84, G - wy, CC);
      floors(52, 132, wy + 3, G - 3, 1.5, 1.5, 3, 3.5, 0.25);
      F(50, wy - 0.5, 84, 0.5, SN);
      F(x0, tp, bw, G - tp, CC);
      F(x0, tp, 1, G - tp, HL);
      floors(x0 + 3, x0 + bw - 1, tp + 7, wy - 1, 1.5, 1.5, 3, 3.5, 0.3);
      F(x0 - 1, tp - 1, bw + 2, 5, '#28245a');
      F(x0 + 1, tp + 0.5, bw - 2, 1.5, 'rgba(255,214,140,.6)');
      F(x0 - 1, tp - 1.5, bw + 2, 0.5, SN);
      F(x0 + bw / 2 - 0.5, tp - 10, 1, 9, CC);
      bl.push([x0 + bw / 2 - 0.5, tp - 12]);
    }
    // the Marienkirche: the nave under its steep roof, tall lit windows, the brick tower with a
    // clock, its lantern stage and the copper spire
    {
      const nx = 204,
        nw = 38,
        nt = G - ((G * 0.12) | 0),
        tx0 = 193,
        tw = 11,
        tt = G - ((G * 0.25) | 0),
        BR = '#4a2e4c';
      F(nx, nt, nw, G - nt, BR);
      P([nx - 1, nt, nx + 6, nt - 9, nx + nw - 6, nt - 9, nx + nw + 1, nt], '#3a2442');
      F(nx + 6, nt - 9.5, nw - 12, 0.5, SN);
      for (let i = nx + 4; i < nx + nw - 3; i += 6) {
        F(i, nt + 4, 2, 7, '#e0b060');
        F(i + 0.5, nt + 3.5, 1, 0.5, '#e0b060');
      }
      F(tx0, tt, tw, G - tt, BR);
      F(tx0, tt, 1, G - tt, '#5e3c60');
      F(tx0 + 3, tt + 11, 2, 6, '#2a1a30');
      F(tx0 + 6, tt + 11, 2, 6, '#2a1a30');
      g.fillStyle = '#ffe2a0';
      g.beginPath();
      g.arc(tx0 + tw / 2, tt + 5, 2, 0, 7);
      g.fill();
      F(tx0 + 1.5, tt - 6, tw - 3, 6, BR);
      F(tx0 + 3, tt - 4.5, 1, 2.5, '#e0b060');
      F(tx0 + 7, tt - 4.5, 1, 2.5, '#e0b060');
      F(tx0, tt - 3, 1, 3, BR);
      F(tx0 + tw - 1, tt - 3, 1, 3, BR);
      P([tx0 + 1, tt - 6, tx0 + tw / 2, tt - 26, tx0 + tw - 1, tt - 6], '#3f7a6e');
      P([tx0 + 1, tt - 6, tx0 + tw / 2, tt - 26, tx0 + tw / 2, tt - 6], '#5a9a88');
      F(tx0 + tw / 2 - 0.25, tt - 30, 0.5, 4, '#c9a860');
      F(tx0 + tw / 2 - 1, tt - 29, 2, 0.5, '#c9a860');
      F(tx0 + 1.5, tt - 6.5, tw - 3, 0.5, SN);
    }
    // the hotel tower: a base block, the curtain wall in narrow panes, light along its corners,
    // the crown with a lit band and two masts
    {
      const x0 = 300,
        bw = 34,
        tp = G - ((G * 0.56) | 0),
        by = G - ((G * 0.1) | 0);
      F(284, by, 70, G - by, CC);
      floors(286, 352, by + 3, G - 3, 2, 1.5, 4, 3.5, 0.35);
      F(284, by - 0.5, 70, 0.5, SN);
      F(x0, tp, bw, G - tp, '#383274');
      for (let y = tp + 6; y < by - 1; y += 3)
        for (let xx = x0 + 2; xx < x0 + bw - 2; xx += 2)
          F(xx, y, 1, 2, rnd() < 0.24 ? lit(1) : '#2c2866');
      F(x0, tp, 1, G - tp, HL);
      F(x0 + bw - 1, tp, 1, G - tp, '#2a2660');
      F(x0 + 1, tp - 3, bw - 2, 3, '#2c2866');
      F(x0 + 2, tp - 2.5, bw - 4, 1.5, '#9ac8ff');
      F(x0 + 6, tp - 7, bw - 12, 4, '#2c2866');
      F(x0 + 1, tp - 3.5, bw - 2, 0.5, SN);
      F(x0 + 6, tp - 7.5, bw - 12, 0.5, SN);
      F(x0 + 10, tp - 16, 1, 9, CC);
      F(x0 + 24, tp - 13, 1, 6, CC);
      bl.push([x0 + 10, tp - 18], [x0 + 24, tp - 15]);
    }
    // the Haus des Lehrers: floors of pale glass, the coloured frieze round its lower floors, the
    // lit hall below; beside it the congress hall, a glass box under a flat dome
    {
      const x0 = 404,
        bw = 62,
        tp = G - ((G * 0.26) | 0),
        fy = G - ((G * 0.085) | 0),
        MC = ['#d8443a', '#e8a03a', '#e8d05a', '#3a8ad8', '#3ac8b0', '#e8e8f0', '#7a3a8a'];
      F(x0, tp, bw, G - tp, '#3a3a7a');
      for (let y = tp + 3; y < fy - 8; y += 3) {
        F(x0 + 1, y, bw - 2, 2, '#4a5490');
        for (let xx = x0 + 1; xx < x0 + bw - 2; xx += 3) if (rnd() < 0.2) F(xx, y, 2, 2, lit(1));
      }
      for (let y = fy - 7; y < fy - 1; y++)
        for (let xx = x0; xx < x0 + bw; xx++) F(xx, y, 1, 1, MC[(rnd() * 7) | 0]);
      F(x0 + 2, fy, bw - 4, G - fy, '#2e2a62');
      for (let xx = x0 + 3; xx < x0 + bw - 3; xx += 3) F(xx, fy + 1, 2, G - fy - 2, lit(0.6));
      F(x0 + 40, tp - 4, 10, 4, CC);
      F(x0 - 0.5, tp - 0.5, bw + 1, 0.5, SN);
      F(x0 + 40, tp - 4.5, 10, 0.5, SN);
      const kx = 470,
        kw = 40,
        kt = G - ((G * 0.07) | 0);
      F(kx, kt, kw, G - kt, '#3a3672');
      F(kx + 1, kt + 2, kw - 2, G - kt - 3, 'rgba(255,214,140,.45)');
      for (let xx = kx + 3; xx < kx + kw - 1; xx += 3) F(xx, kt + 2, 0.5, G - kt - 3, '#3a3672');
      g.fillStyle = '#4a4690';
      g.beginPath();
      g.ellipse(kx + kw / 2, kt, 15, 6, 0, Math.PI, 0);
      g.fill();
      g.fillStyle = SN;
      g.beginPath();
      g.ellipse(kx + kw / 2, kt - 5, 7, 1.2, 0, Math.PI, 0);
      g.fill();
    }
    // the Rotes Rathaus: brick, two floors of arched windows, corner pavilions, the clock tower
    // with its turrets and the Berlin flag
    {
      const x0 = 542,
        bw = 86,
        tp = G - ((G * 0.14) | 0),
        BR = '#5e2a40',
        tx0 = 578,
        tw = 14,
        tt = G - ((G * 0.32) | 0),
        mx = tx0 + tw / 2;
      F(x0, tp, bw, G - tp, BR);
      F(x0 - 1, tp - 3, 10, 3, BR);
      F(x0 + bw - 9, tp - 3, 10, 3, BR);
      for (const y of [tp + 4, tp + 11])
        for (let xx = x0 + 3; xx < x0 + bw - 3; xx += 4) {
          const c = lit(0.5);
          F(xx, y, 2, 4, c);
          F(xx + 0.5, y - 0.5, 1, 0.5, c);
        }
      F(x0, tp - 1, bw, 1, '#4a2236');
      F(x0, tp - 1.5, bw, 0.5, SN);
      F(x0 - 1, tp - 3.5, 10, 0.5, SN);
      F(x0 + bw - 9, tp - 3.5, 10, 0.5, SN);
      F(tx0, tt, tw, G - tt, BR);
      F(tx0, tt, 1, G - tt, '#7a3a52');
      for (let y = tt + 12; y < tp - 2; y += 9) {
        F(tx0 + 3, y, 2, 5, lit(0.6));
        F(tx0 + 9, y, 2, 5, lit(0.6));
      }
      g.fillStyle = '#ffe2a0';
      g.beginPath();
      g.arc(mx, tt + 6, 2.5, 0, 7);
      g.fill();
      F(mx - 0.25, tt + 4.5, 0.5, 1.5, BR);
      F(mx, tt + 5.75, 1.25, 0.5, BR);
      F(tx0 + 2, tt - 2, tw - 4, 2, BR);
      for (const tx1 of [tx0 - 1, tx0 + tw - 2]) {
        F(tx1, tt - 4, 3, 4, BR);
        P([tx1, tt - 4, tx1 + 1.5, tt - 8, tx1 + 3, tt - 4], '#4a2236');
      }
      F(mx - 0.25, tt - 13, 0.5, 11, '#8a8cab');
      F(mx + 0.25, tt - 13, 4.5, 0.75, '#d8343a');
      F(mx + 0.25, tt - 12.25, 4.5, 0.75, '#e9e3d3');
      F(mx + 0.25, tt - 11.5, 4.5, 0.75, '#d8343a');
      F(tx0 + 2, tt - 2.5, tw - 4, 0.5, SN);
    }
    haze(g, 640);
  });
  // the market: the Fernsehturm rising from its pavilion with the folded roof, huts with lit
  // counters, garlands and figures on their roofs, the children's carousel, the boarding platform
  // of the big wheel (it turns behind: drawWheel), the Christmas pyramid with its rotor, the
  // department store with a curtain of lights and a Herrnhut star, the big Christmas tree
  const mid = layer(480, H, (g) => {
    const { F, P } = pen(g),
      // a visitor seen from afar: legs, coat with a scarf, head and cap
      fig = (fx, coat, cap) => {
        F(fx, G - 3.5, 0.8, 3.5, '#1c1b3e');
        F(fx + 1.4, G - 3.5, 0.8, 3.5, '#1c1b3e');
        F(fx - 0.2, G - 8.5, 2.6, 5.5, coat);
        F(fx - 0.2, G - 8.8, 2.6, 0.8, cap);
        F(fx + 0.3, G - 10.5, 1.6, 1.8, '#e8b177');
        F(fx + 0.1, G - 11.2, 2, 0.9, cap);
      };
    // the Fernsehturm: the shaft tapering up from its foot and lit from below, a column of lit
    // stair windows, the sphere with its steel skin, the moon's sheen and two rings of windows,
    // the upper shaft and the platform, the antenna in red and white; red lights (they blink)
    {
      const c = 66.5,
        th = Math.min(G * 0.9, 320) | 0,
        TC = '#5c58a0',
        TL = '#8682c8',
        TD = '#3e3a7c',
        cy0 = G - th * 0.585,
        r0 = Math.max(8, Math.round(th * 0.094) / 2),
        w0 = th * 0.042,
        w1 = th * 0.013,
        yS = cy0 + r0 * 0.8,
        ya = G - th * 0.675,
        yb = G - th * 0.82,
        top = G - th,
        aw = Math.max(0.75, Math.round(th * 0.009) / 2);
      F(c - w1 * 0.8, ya, w1 * 1.6, cy0 - ya, TC);
      F(c - w1 * 0.8, ya, 0.5, cy0 - ya, TL);
      F(c - w1 - 0.5, ya - 1, w1 * 2 + 1, 1.5, TD);
      F(c - w1 - 0.5, ya - 1.5, w1 * 2 + 1, 0.5, SN);
      F(c - aw, yb, aw * 2, ya - yb, '#77759e');
      F(c - aw - 0.5, yb - 0.5, aw * 2 + 1, 1, TD);
      F(c - aw - 0.5, (yb + ya) / 2, aw * 2 + 1, 0.5, TD);
      const bd = Math.max(2, Math.round(th * 0.04) / 2);
      for (let y = top, i = 0; y < yb; y += bd, i++) {
        const nw = y < top + bd * 3 ? 0.5 : aw;
        F(c - nw, y, nw * 2, Math.min(bd, yb - y), i % 2 ? '#e9e3d3' : '#c84a4a');
      }
      for (let y = yS; y < G; y += 0.5) {
        const u = (G - y) / (G - yS),
          hw = w1 + (w0 - w1) * Math.pow(1 - u, 1.6);
        F(c - hw, y, hw * 2, 0.5, TC);
        F(c - hw, y, Math.max(0.5, hw * 0.3), 0.5, TL);
        F(c + hw * 0.4, y, hw * 0.6, 0.5, TD);
        if (u < 0.6)
          F(c - hw, y, hw * 2, 0.5, `rgba(255,214,150,${(0.32 * (1 - u / 0.6)).toFixed(2)})`);
      }
      for (let y = yS + 8; y < G - 20; y += 7) if (rnd() < 0.7) F(c - 0.75, y, 0.5, 1.5, '#ffd27a');
      F(c - w1 - 1, cy0 + r0 - 1.5, w1 * 2 + 2, 2, TD);
      g.fillStyle = TL;
      g.beginPath();
      g.arc(c, cy0, r0, 0, 7);
      g.fill();
      g.fillStyle = '#46428a';
      g.beginPath();
      g.arc(c + 0.5, cy0 + 0.5, r0 - 0.5, 0, 7);
      g.fill();
      g.save();
      g.beginPath();
      g.arc(c, cy0, r0, 0, 7);
      g.clip();
      g.fillStyle = 'rgba(12,10,34,.32)';
      g.beginPath();
      g.arc(c + r0 * 0.5, cy0 + r0 * 0.45, r0 * 0.85, 0, 7);
      g.fill();
      g.strokeStyle = 'rgba(16,12,44,.35)';
      g.lineWidth = 0.5;
      g.beginPath();
      for (const k of [0.35, 0.7, 0.95]) g.ellipse(c, cy0, r0 * k, r0, 0, 0, 7);
      for (const k of [-0.72, -0.42, 0.62, 0.84]) {
        g.moveTo(c - r0, cy0 + r0 * k);
        g.lineTo(c + r0, cy0 + r0 * k);
      }
      g.stroke();
      g.fillStyle = 'rgba(220,226,255,.35)';
      g.beginPath();
      g.ellipse(c - r0 * 0.42, cy0 - r0 * 0.45, r0 * 0.3, r0 * 0.18, -0.6, 0, 7);
      g.fill();
      for (const k of [0.04, 0.3]) {
        const wy = hp(cy0 + r0 * k),
          hc = Math.sqrt(r0 * r0 - (wy - cy0) * (wy - cy0)) - 0.5;
        F(c - hc, wy - 0.5, 2 * hc, 2.5, '#221e48');
        for (let xx = c - hc + 0.5; xx < c + hc - 1; xx += 1.5)
          F(hp(xx), wy, 1, 1.5, rnd() < 0.85 ? '#ffd27a' : '#fff2c0');
        F(c - hc + 0.5, wy + 1.5, 2 * hc - 1, 0.5, 'rgba(255,210,122,.45)');
      }
      g.restore();
      dyn.push(
        ['beacon', c - 0.5, top - 1],
        ['beacon', c - 0.5, yb - 1.5],
        ['beacon', c - w1 - 1, ya - 2.5],
        ['beacon', c + w1, ya - 2.5],
      );
      // the pavilion round its foot: the folded roof rising to its ends, glass below, the doors
      // and their sign
      const x0 = 8.5,
        n = 10,
        fw = 11.6,
        gy = G - 12;
      F(x0, gy, n * fw, 12, '#2e2a62');
      for (let xx = x0 + 1; xx < x0 + n * fw - 2; xx += 3)
        F(xx, gy + 3, 2.2, 9, rnd() < 0.6 ? (rnd() < 0.7 ? '#e8b866' : '#c8b0e0') : '#3a3672');
      F(x0, gy + 3, n * fw, 0.5, '#2e2a62');
      for (let i = 0; i < n; i++) {
        const a = x0 + i * fw,
          ry = gy - 6 - Math.abs(i - (n - 1) / 2) * 1.1;
        P([a, gy + 0.5, a + fw / 2, ry, a + fw / 2, gy + 2.5], '#6a66a8');
        P([a + fw / 2, ry, a + fw, gy + 0.5, a + fw / 2, gy + 2.5], '#4a4688');
        F(a + fw / 2 - 1, ry - 0.5, 2, 1, SN);
      }
      F(c - 6, gy + 4, 12, 8, '#ffe2a0');
      F(c - 0.25, gy + 4, 0.5, 8, '#8a6a3a');
      F(c - 3.25, gy + 4, 0.5, 8, '#8a6a3a');
      F(c + 2.75, gy + 4, 0.5, 8, '#8a6a3a');
      const tw = txtW('FERNSEHTURM', 0.5);
      F(c - tw / 2 - 1.5, gy + 0.5, tw + 3, 3.5, '#1e1a44');
      pxText(g, 'FERNSEHTURM', c - tw / 2, gy + 1.25, '#ffd27a', 0.5, 'rgba(255,210,122,.25)');
    }
    // a market hut: the planked front and its side, the lit counter with its goods, a striped
    // awning, the gable roof under snow with a fir garland and lights, the sign, a lantern, a
    // figure on the ridge
    const hut = (hx, sign, goods, deco) => {
      const tp = G - 18,
        pk = G - 29,
        mx = hx + 16;
      P([hx + 32, tp, hx + 36, tp - 2, hx + 36, G - 1, hx + 32, G], '#3e2618');
      for (let y = tp + 1; y < G; y += 3) F(hx + 32, y, 4, 0.5, '#33200f');
      F(hx, tp, 32, 18, '#5a3a2a');
      for (let i = hx + 3; i < hx + 32; i += 4) F(i, tp, 0.5, 18, '#4a2e22');
      F(hx, G - 2, 32, 2, '#3e2618');
      F(hx + 3, G - 14, 26, 8, '#f0b050');
      F(hx + 3, G - 14, 26, 5, '#ffd27a');
      F(hx + 3, G - 14, 26, 1, '#fff0c0');
      goods(hx + 3, G - 14);
      F(hx + 2, G - 6.5, 28, 1.5, '#3a2418');
      F(hx + 2, G - 7, 28, 0.5, '#8a5a3a');
      for (let i = 0; i < 28; i += 2) {
        const cs = (i / 2) % 2 ? '#f4eee0' : '#d8343a';
        F(hx + 2 + i, G - 16, 2, 1.5, cs);
        F(hx + 2.5 + i, G - 14.5, 1, 0.5, cs);
      }
      F(hx + 33.5, G - 16, 1, 0.5, '#1d1c40');
      F(hx + 33.5, G - 15.5, 1.5, 2, '#ffd27a');
      P([hx, tp, mx, pk + 1.5, hx + 32, tp], '#4a2e22');
      for (let xx = hx + 2; xx < hx + 31; xx += 3) {
        const yt = pk + 1.5 + (Math.abs(xx + 0.25 - mx) / 16) * (tp - pk - 1.5);
        F(xx, yt, 0.5, tp - yt, '#3e2618');
      }
      P(
        [
          hx - 2.5,
          tp + 1,
          mx,
          pk - 0.2,
          hx + 34.5,
          tp + 1,
          hx + 34.5,
          tp + 2.6,
          mx,
          pk + 1.8,
          hx - 2.5,
          tp + 2.6,
        ],
        '#2a1a20',
      );
      P(
        [
          hx - 2.5,
          tp,
          mx,
          pk - 1.5,
          hx + 34.5,
          tp,
          hx + 34.5,
          tp + 1,
          mx,
          pk - 0.2,
          hx - 2.5,
          tp + 1,
        ],
        SN,
      );
      for (let i = 0; i <= 12; i++) {
        const f = i / 12,
          ly = tp + 2.9 + (pk - tp - 0.8) * f;
        for (const lx of [hx - 1.5 + 17.5 * f, hx + 33.5 - 17.5 * f]) {
          F(lx, ly, 1, 1, '#1f4a30');
          if (i % 2 === 0 && i < 12)
            F(lx + 0.25, ly + 1, 0.5, 0.5, LC[(i / 2 + (lx > mx ? 1 : 0)) % 4]);
        }
      }
      F(hx - 1.5, tp + 2.6, 0.5, 2, '#e8f4ff');
      F(hx + 33, tp + 2.6, 0.5, 1.5, '#e8f4ff');
      const tw = txtW(sign, 0.5),
        sw = tw + 3;
      F(mx - sw / 2, G - 22.5, sw, 3.5, '#8a1a1a');
      F(mx - sw / 2, G - 22.5, sw, 0.5, '#c9a860');
      pxText(g, sign, mx - tw / 2, G - 21.75, '#ffd27a', 0.5, 'rgba(255,210,122,.2)');
      if (deco === 'star') {
        F(mx - 0.25, pk - 3, 0.5, 2, '#8a8cab');
        P(starP(mx, pk - 5.5, 3.2, 1.4), '#ffd25f');
        F(mx - 0.5, pk - 6, 1, 1, '#fff6d0');
      } else if (deco === 'deer') {
        // a reindeer of lights on the ridge
        const LW = '#fff2c0',
          dy0 = pk - 3;
        F(mx - 3.5, dy0 - 2.5, 6, 2, 'rgba(255,242,192,.35)');
        F(mx - 3.5, dy0 - 2.5, 6, 0.5, LW);
        F(mx - 3.5, dy0 - 0.5, 6, 0.5, LW);
        for (const lx of [mx - 3.5, mx - 2, mx + 1, mx + 2]) F(lx, dy0, 0.5, 3, LW);
        F(mx + 2, dy0 - 5, 0.5, 3, LW);
        F(mx + 2, dy0 - 5.5, 2, 1, LW);
        F(mx + 1.5, dy0 - 8, 0.5, 2.5, LW);
        F(mx + 3, dy0 - 8, 0.5, 2.5, LW);
        F(mx + 0.5, dy0 - 7.5, 1, 0.5, LW);
        F(mx + 3.5, dy0 - 7.5, 1, 0.5, LW);
        F(mx + 4, dy0 - 5.5, 0.5, 0.5, '#ff5f5f');
        F(mx - 4.5, dy0 - 3, 1, 0.5, LW);
      } else if (deco === 'tree') {
        P([mx, pk - 10, mx - 3.5, pk - 1.5, mx + 3.5, pk - 1.5], '#1f5a3c');
        P([mx, pk - 10, mx - 3.5, pk - 1.5, mx - 1, pk - 1.5], '#2a6a48');
        for (let k = 0; k < 5; k++)
          F(mx - 2 + ((k * 1.7) % 4), pk - 8 + k * 1.4, 0.5, 0.5, LC[k % 4]);
        F(mx - 0.5, pk - 11, 1, 1, '#ffd25f');
      } else {
        for (const qx of [mx - 2.5, mx + 1]) {
          g.fillStyle = '#c9a860';
          g.beginPath();
          g.arc(qx + 0.75, pk - 3.5, 1.5, Math.PI, 0);
          g.fill();
          F(qx - 0.75, pk - 3.5, 3, 1.5, '#c9a860');
          F(qx + 0.5, pk - 1.5, 0.5, 0.5, '#8a6a3a');
        }
        F(mx - 1, pk - 6, 2, 1, '#d8343a');
      }
    };
    // what each hut sells: hot wine in mugs and a steaming pot, gingerbread hearts, roasted
    // almonds from a copper drum in paper cones, crêpes from two hot plates
    const mugs = (gx, gy) => {
        F(gx, gy + 3, 18, 0.5, '#8a5a3a');
        for (let i = 0; i < 6; i++)
          F(gx + 1 + i * 3, gy + 1, 2, 2, ['#d8343a', '#f4eee0', '#2f5a8a'][i % 3]);
        for (let i = 0; i < 4; i++)
          F(gx + 2 + i * 4, gy + 6, 1.5, 1.5, ['#f4eee0', '#d8343a'][i % 2]);
        F(gx + 19, gy + 3, 6, 4.5, '#9a5a3a');
        F(gx + 19, gy + 3, 1, 4.5, '#d89a5a');
        F(gx + 18.5, gy + 2.5, 7, 0.8, '#5a3a2a');
        chim.push([gx + 22, gy + 1]);
      },
      hearts = (gx, gy) => {
        for (let r = 0; r < 2; r++)
          for (let i = 0; i < 8; i++)
            F(
              gx + 1 + i * 3.2,
              gy + 2 + r * 2.5,
              2,
              1.5,
              ['#b86a3a', '#d8343a', '#f4a0b0'][(i + r) % 3],
            );
        for (let i = 0; i < 5; i++) {
          const hx2 = gx + 1 + i * 5.2,
            hy = gy - 1.5;
          F(hx2 + 1.25, gy - 2.5, 0.5, 1.5, '#d8343a');
          F(hx2, hy, 1.5, 1, '#9a5a2a');
          F(hx2 + 1.5, hy, 1.5, 1, '#9a5a2a');
          F(hx2, hy + 1, 3, 1, '#9a5a2a');
          F(hx2 + 0.5, hy + 2, 2, 0.8, '#9a5a2a');
          F(hx2 + 1, hy + 2.8, 1, 0.5, '#9a5a2a');
          F(hx2 + 0.5, hy + 0.5, 2, 0.5, '#f4eee0');
        }
      },
      nuts = (gx, gy) => {
        F(gx + 2, gy + 2.5, 7, 5, '#b8703a');
        F(gx + 2, gy + 2.5, 7, 1, '#e8a060');
        F(gx + 2.5, gy + 2, 6, 0.8, '#7a4a2a');
        chim.push([gx + 5.5, gy + 1]);
        for (let i = 0; i < 6; i++) {
          const qx = gx + 11 + i * 2.4;
          P([qx, gy + 5.5, qx + 1, gy + 1.5, qx + 2, gy + 5.5], i % 2 ? '#f4eee0' : '#d8343a');
          F(qx + 0.5, gy + 1.5, 1, 0.5, '#8a4a2a');
        }
      },
      crepe = (gx, gy) => {
        for (const cx of [gx + 6, gx + 15]) {
          g.fillStyle = '#2a2a3a';
          g.beginPath();
          g.ellipse(cx, gy + 6, 4, 1.2, 0, 0, 7);
          g.fill();
          g.fillStyle = '#f0c880';
          g.beginPath();
          g.ellipse(cx, gy + 5.8, 3, 0.8, 0, 0, 7);
          g.fill();
        }
        for (let i = 0; i < 4; i++)
          F(gx + 20 + i * 1.5, gy + 2, 1, 2, ['#7a3a2a', '#d8343a', '#ffd25f', '#5a3a2a'][i]);
        chim.push([gx + 10, gy + 3]);
      };
    hut(4, 'GLÜHWEIN', mugs, 'star');
    hut(86, 'LEBKUCHEN', hearts, 'deer');
    // the children's carousel: its platform, the mirrored column, the canopy with scallops and
    // bulbs, the striped roof under snow, a crown and a pennant (the horses go round: dyn)
    {
      const cx0 = 160,
        rr = 25,
        vb = G - 26,
        rf = G - 30;
      g.fillStyle = '#3a2418';
      g.beginPath();
      g.ellipse(cx0, G - 3, rr, 3, 0, 0, 7);
      g.fill();
      g.fillStyle = '#5a3a2a';
      g.beginPath();
      g.ellipse(cx0, G - 4, rr, 2.5, 0, 0, 7);
      g.fill();
      for (let i = 0; i < 20; i++)
        F(cx0 - rr + 1 + i * 2.5, G - 1.8 + Math.abs(i - 9.5) * 0.08, 0.5, 0.5, LC[i % 4]);
      F(cx0 - 3.5, vb, 7, G - 4 - vb, '#5a2a4a');
      for (let y = vb + 2; y < G - 6; y += 4.5) {
        F(cx0 - 2.5, y, 2, 3, '#ffe2a0');
        F(cx0 + 0.5, y, 2, 3, '#c8d8ff');
      }
      for (let i = 0; i < 12; i++) {
        const px0 = cx0 - rr - 1 + (i * (2 * rr + 2)) / 12;
        P([cx0, G - 44, px0, rf, px0 + (2 * rr + 2) / 12, rf], i % 2 ? '#f4eee0' : '#c83a3a');
      }
      P([cx0, G - 45, cx0 - 9, G - 40.5, cx0 + 9, G - 40.5], SN);
      for (let i = 0; i < 12; i++) {
        const px0 = cx0 - rr - 1 + (i * (2 * rr + 2)) / 12;
        F(px0, rf, (2 * rr + 2) / 12, 4, i % 2 ? '#d8343a' : '#f4eee0');
        g.fillStyle = i % 2 ? '#d8343a' : '#f4eee0';
        g.beginPath();
        g.arc(px0 + (rr + 1) / 12, vb, (rr + 1) / 12, 0, Math.PI);
        g.fill();
      }
      for (let xx = cx0 - rr; xx < cx0 + rr; xx += 2) {
        F(xx, rf + 0.25, 0.5, 0.5, '#fff2c0');
        F(xx + 1, vb - 0.75, 0.5, 0.5, '#fff2c0');
      }
      F(cx0 - 2, G - 47, 4, 3, '#c9a860');
      F(cx0 - 2, G - 47.5, 4, 0.5, SN);
      F(cx0 - 0.25, G - 53, 0.5, 6, '#8a8cab');
      P([cx0 + 0.25, G - 53, cx0 + 4.5, G - 52, cx0 + 0.25, G - 51], '#ffd25f');
      dyn.push(['caro', cx0 - rr, G - 3.5, 2 * rr]);
    }
    // the wheel's boarding platform with its railing and steps, the ticket booth beside it
    F(232, G - 4, 36, 4, '#3a3a60');
    F(232, G - 4.5, 36, 0.5, SN);
    F(228, G - 2, 4, 2, '#3a3a60');
    F(228, G - 2.5, 4, 0.5, SN);
    F(232, G - 9, 36, 0.5, '#8a8cab');
    for (let xx = 232; xx <= 268; xx += 6) F(xx, G - 9, 0.5, 5, '#8a8cab');
    F(268, G - 14, 16, 14, '#2f5a8a');
    F(270, G - 11, 12, 5, '#ffe2a0');
    F(275.75, G - 11, 0.5, 5, '#2f5a8a');
    F(266.5, G - 15.5, 19, 2, '#d8343a');
    F(266.5, G - 16, 19, 0.5, SN);
    {
      const tw = txtW('RIESENRAD', 0.5);
      F(276 - tw / 2 - 1.5, G - 20.5, tw + 3, 4, '#1e1a44');
      pxText(g, 'RIESENRAD', 276 - tw / 2, G - 19.75, '#ffd27a', 0.5, 'rgba(255,210,122,.25)');
    }
    // the Christmas pyramid: a bar for hot punch below, floors of carved figures above between
    // turned posts, candles at the ends of each floor plate, the spindle (its rotor turns: dyn)
    {
      const px0 = 322,
        GD = '#c9a860',
        // a floor plate: half width hw at y, fretwork below, snow on it, candles at its ends
        plate = (hw, y) => {
          F(px0 - hw, y, hw * 2, 1.5, '#6a4430');
          F(px0 - hw, y + 1.5, hw * 2, 0.5, GD);
          for (let xx = px0 - hw + 0.5; xx < px0 + hw; xx += 1.5) F(xx, y + 2, 0.5, 0.5, GD);
          F(px0 - hw, y - 0.5, hw * 2, 0.5, SN);
          for (const cx of [px0 - hw + 0.5, px0 + hw - 1.5]) {
            F(cx, y - 3.5, 1, 3, '#f4eee0');
            F(cx + 0.25, y - 4.7, 0.5, 1, '#ffd25f');
          }
        },
        // a carved figure standing at fx on a plate at fy: an angel, a miner, a nutcracker or a
        // shepherd with his sheep
        carv = (fx, fy, k) => {
          if (k === 0) {
            P([fx - 1.5, fy, fx, fy - 5, fx + 1.5, fy], '#f4eee0');
            F(fx - 2.5, fy - 4.5, 1, 2, GD);
            F(fx + 1.5, fy - 4.5, 1, 2, GD);
            F(fx - 0.5, fy - 6, 1, 1, '#e8b177');
            F(fx - 0.5, fy - 6.5, 1, 0.5, '#ffd25f');
          } else if (k === 1) {
            F(fx - 1, fy - 5, 2, 5, '#1c1b2e');
            F(fx - 0.5, fy - 6, 1, 1, '#e8b177');
            F(fx - 1, fy - 7, 2, 1, '#1c1b2e');
            F(fx - 0.25, fy - 7.75, 0.5, 0.75, '#f4eee0');
            F(fx + 1, fy - 3.5, 1, 1, '#ffd25f');
          } else if (k === 2) {
            F(fx - 1, fy - 2.5, 0.8, 2.5, '#1c1b2e');
            F(fx + 0.2, fy - 2.5, 0.8, 2.5, '#1c1b2e');
            F(fx - 1, fy - 5.5, 2, 3, '#d8343a');
            F(fx - 0.75, fy - 6.5, 1.5, 1, '#e8b177');
            F(fx - 0.75, fy - 5.75, 1.5, 0.5, '#f4eee0');
            F(fx - 1, fy - 8.5, 2, 2, '#1c1b2e');
          } else {
            F(fx - 1, fy - 5, 2, 5, '#8a5a3a');
            F(fx - 0.5, fy - 6, 1, 1, '#e8b177');
            F(fx + 1.25, fy - 6.5, 0.5, 6.5, '#6a4430');
            F(fx + 2.5, fy - 2, 3, 2, '#f4eee0');
            F(fx + 5, fy - 2.5, 1, 1.2, '#2a2a3a');
          }
        };
      P([px0 - 22, G, px0 - 15, G - 1, px0 - 15, G - 16, px0 - 22, G - 15], '#3e2618');
      P([px0 + 15, G - 1, px0 + 22, G, px0 + 22, G - 15, px0 + 15, G - 16], '#3e2618');
      F(px0 - 15, G - 16, 30, 16, '#5a3a2a');
      for (let i = px0 - 13; i < px0 + 15; i += 4) F(i, G - 16, 0.5, 16, '#4a2e22');
      F(px0 - 13, G - 13, 26, 7, '#ffd27a');
      F(px0 - 13, G - 13, 26, 1, '#fff0c0');
      for (let i = 0; i < 7; i++)
        F(px0 - 12 + i * 3.6, G - 11, 1, 3, ['#3a8a5a', '#7a2a3a', '#c9a860'][i % 3]);
      F(px0 - 14, G - 6.5, 28, 1.5, '#3a2418');
      F(px0 - 14, G - 7, 28, 0.5, '#8a5a3a');
      for (let i = 0; i < 5; i++)
        F(px0 - 11 + i * 5, G - 8.5, 1.5, 1.5, ['#d8343a', '#f4eee0'][i % 2]);
      chim.push([px0 - 4, G - 12]);
      plate(24, G - 17);
      F(px0 - 18, G - 28.5, 36, 11.5, '#2a1a20');
      for (const k of [-18, -6, 6, 18]) F(px0 + k - 0.5, G - 28.5, 1, 11.5, '#8a5a3a');
      carv(px0 - 12, G - 17, 0);
      carv(px0, G - 17, 2);
      carv(px0 + 11, G - 17, 1);
      plate(20, G - 30);
      F(px0 - 14, G - 39.5, 28, 9.5, '#2a1a20');
      for (const k of [-14, 0, 14]) F(px0 + k - 0.5, G - 39.5, 1, 9.5, '#8a5a3a');
      carv(px0 - 10, G - 30, 3);
      carv(px0 + 6, G - 30, 0);
      plate(16, G - 41);
      F(px0 - 9, G - 47.5, 18, 6.5, '#2a1a20');
      for (const k of [-9, 9]) F(px0 + k - 0.5, G - 47.5, 1, 6.5, '#8a5a3a');
      P(starP(px0, G - 44.5, 2.6, 1.1), '#ffd25f');
      plate(11, G - 49);
      F(px0 - 0.5, G - 54, 1, 5, GD);
      const tw = txtW('PUNSCH', 0.5);
      F(px0 - tw / 2 - 1.5, G - 16, tw + 3, 3, '#8a1a1a');
      pxText(g, 'PUNSCH', px0 - tw / 2, G - 15.5, '#ffd27a', 0.5, 'rgba(255,210,122,.2)');
      dyn.push(['pyr', px0 - 22, G - 54, 44]);
    }
    // the department store: floors of windows between stone piers (many lit late before
    // Christmas), a curtain of lights from the cornice, the sign in lights on the roof, the lit
    // shop windows, a Herrnhut star hanging at its corner
    {
      const k0 = 352,
        kw = 126,
        kh = Math.min(G * 0.36, 86) | 0,
        kt = G - kh,
        gf = G - 21;
      F(k0, kt, kw, kh, '#46407a');
      F(k0 + 84, kt - 9, 22, 9, '#3a3470');
      F(k0 + 84, kt - 9.5, 22, 0.5, SN);
      for (let xx = k0 + 52; xx < k0 + 76; xx += 5) F(xx, kt - 3.5, 0.5, 1, '#8a8cab');
      pxText(g, 'KAUFHAUS', k0 + 52, kt - 9.5, '#ffffff', 0.75, 'rgba(180,220,255,.35)');
      for (let y = kt + 4; y + 8 <= gf - 2; y += 11) {
        for (let xx = k0 + 3; xx + 4 <= k0 + kw - 2; xx += 6) {
          const on = rnd() < 0.55;
          F(xx - 0.5, y - 0.5, 5, 9, '#36306a');
          F(xx, y, 4, 8, on ? '#ffd27a' : '#3b3b78');
          if (on) F(xx, y, 4, 1, '#f0a84a');
          F(xx + 4.5, y - 0.5, 0.5, 9, '#5a5494');
          wins.push([xx, y, on ? 1 : 0, 4, 8]);
        }
        F(k0, y + 9, kw, 1, '#3e3874');
      }
      for (let xx = k0 + 7.75; xx < k0 + kw - 3; xx += 6) {
        const len = 8 + Math.sin(((xx - k0) / kw) * Math.PI) * (gf - kt - 16);
        for (let y = kt + 1; y < kt + len; y += 2.5) F(xx, y, 0.5, 0.5, '#fff4d0');
      }
      F(k0 - 1, kt - 3, kw + 2, 3, '#34306a');
      F(k0 - 1, kt - 3.5, kw + 2, 0.8, SN);
      F(k0, gf, kw, 2.5, '#2a2658');
      F(k0, gf + 2.5, kw, 0.5, '#ffe2a0');
      for (let i = 0; i < 4; i++) {
        const wx = k0 + 2 + i * 31;
        F(wx, G - 18, 28, 16, '#ffe0a0');
        F(wx, G - 18, 28, 3, '#fff0c8');
        F(wx, G - 3, 28, 1, '#e8b866');
        for (let k = 0; k < 5; k++) F(wx + 2 + k * 5.5, G - 6, 3, 3, LC[(k + i) % 4]);
        for (let k = 0; k < 5; k++) F(wx + 3.25 + k * 5.5, G - 6, 0.5, 3, '#f4eee0');
        for (let k = 0; k < 4; k++) {
          F(wx + 4.25 + k * 6.5, G - 18, 0.5, 2 + (k % 2) * 2, '#c9a860');
          P(starP(wx + 4.5 + k * 6.5, G - 14 + (k % 2) * 2, 1.6, 0.7), '#ffc840');
        }
        F(wx + 13, G - 12, 2, 7, '#8a1a2a');
        F(wx + 13.25, G - 13.5, 1.5, 1.5, '#3a2a2a');
        F(wx - 1, G - 18, 1, 18, '#2a2658');
      }
      // the Herrnhut star at the corner, on a wire from the cornice
      const sx0 = k0 + kw - 11,
        sy0 = kt + 26;
      F(sx0 - 0.25, kt, 0.5, 19, '#8a8cab');
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + Math.PI / 8,
          ln = i % 2 ? 4.5 : 6.5,
          ca = Math.cos(a),
          sa = Math.sin(a);
        P(
          [
            sx0 + ca * ln,
            sy0 + sa * ln,
            sx0 - sa * 1.4,
            sy0 + ca * 1.4,
            sx0 + sa * 1.4,
            sy0 - ca * 1.4,
          ],
          i % 2 ? '#ffe9a0' : '#ffd25f',
        );
        P(
          [sx0 + ca * ln, sy0 + sa * ln, sx0, sy0, sx0 + sa * 1.4, sy0 - ca * 1.4],
          'rgba(200,110,40,.45)',
        );
      }
      F(sx0 - 1.5, sy0 - 1.5, 3, 3, '#fff6d0');
    }
    // the big Christmas tree: tiers of drooping branches lit on the left, snow on their tips,
    // baubles and strings of lights, the star on top; a wooden fence round its foot with gifts
    {
      const tx0 = 376,
        th0 = Math.min(78, G * 0.44) | 0,
        tt0 = G - th0,
        n = 7,
        stp = (th0 - 14) / n;
      F(tx0 - 1.5, G - 8, 3, 8, '#3a2020');
      for (let i = 0; i < n; i++) {
        const yb = tt0 + 8 + (i + 1) * stp,
          yt = i ? yb - stp * 1.7 : tt0 + 2,
          hw = 4 + (i + 1) * (16 / n),
          p = [tx0, yt];
        for (let k = -hw; k <= hw + 0.01; k += 2)
          p.push(tx0 + k, yb + (Math.round(k / 2) % 2 ? 0 : 1.5));
        P(p, '#1f5a3c');
        P([tx0, yt, tx0 - hw, yb, tx0 - hw * 0.35, yb - 1], '#2a6a48');
        P([tx0, yt, tx0 + hw, yb, tx0 + hw * 0.45, yb - 0.5], '#174a30');
        for (let k = -hw; k <= hw; k += 2)
          if (rnd() < 0.6) F(tx0 + k - 0.5, yb - 0.5, 1.5, 0.5, SN);
        for (let k = -hw + 1; k < hw - 1; k += 1.5)
          F(tx0 + k, yb - 3 - (1 - (k / hw) * (k / hw)) * 1.5 + 1.5, 0.5, 0.5, '#fff2c0');
        for (let k = 0; k < 3; k++) {
          const qx = tx0 + (rnd() - 0.5) * hw * 1.4,
            by = yb - 1.5 - rnd() * stp * 0.8;
          F(qx, by, 1.2, 1.2, ['#d8343a', '#ffd25f', '#c8d8f0', '#5fa8ff'][(rnd() * 4) | 0]);
          F(qx, by, 0.5, 0.5, '#fff');
        }
      }
      P(starP(tx0, tt0 + 1, 4, 1.8), '#ffd25f');
      P(starP(tx0, tt0 + 1, 2, 0.9), '#fff6d0');
      F(tx0 - 9, G - 5, 18, 5, '#6a4430');
      for (let xx = tx0 - 8; xx < tx0 + 9; xx += 2) F(xx, G - 5, 0.5, 5, '#4a2e22');
      F(tx0 - 9, G - 5.5, 18, 0.5, SN);
      for (const [gx, cs] of [
        [tx0 - 14, '#d8343a'],
        [tx0 + 10, '#2f8f7a'],
        [tx0 + 13, '#ffd25f'],
      ]) {
        F(gx, G - 3, 3, 3, cs);
        F(gx + 1.25, G - 3, 0.5, 3, '#f4eee0');
        F(gx, G - 2, 3, 0.5, '#f4eee0');
      }
    }
    hut(398, 'MANDELN', nuts, 'tree');
    hut(438, 'CREPES', crepe, 'bell');
    // visitors at the huts, the bar and the carousel
    fig(19, '#2f5a8a', '#d8343a');
    fig(24, '#7a3a5a', '#ffd25f');
    fig(103, '#3a6a4a', '#f4eee0');
    fig(191, '#5a3a6a', '#5fd3ff');
    fig(314, '#2f5a8a', '#ffd25f');
    fig(329, '#8a3a2a', '#2f8f7a');
    fig(415, '#3a3a6a', '#ff5fa2');
    fig(454, '#6a4a2a', '#d8343a');
  });
  // the street front: garlands of lights from post to post with stars, the tram's contact wire,
  // the tram stop with its glass shelter, the World Clock with its planets, standing tables and a
  // fire bowl, the Fountain of Friendship between Peoples frozen, a sign to the S- and U-Bahn
  const near = layer(384, H, (g) => {
    const { F, P } = pen(g),
      LY = G - 47;
    for (const p of [50, 242]) lampGlow(g, p, LY);
    F(0, G - 30.75, 384, 0.5, '#2a2a50');
    const garland = (a, b) => {
      for (let i = 0; i <= 48; i++) {
        const f = i / 48,
          gx = a + (b - a) * f,
          gy = G - 45 + Math.sin(f * Math.PI) * 10;
        if (gx < -1 || gx > 385) continue;
        F(gx, gy, 1, 0.5, '#1d1c40');
        if (i % 2 === 0) F(gx, gy + 0.5, 1, 1, LC[(i / 2) % 4]);
        if (i % 12 === 6) {
          F(gx + 0.25, gy + 1, 0.5, 3, '#8a8cab');
          P(starP(gx + 0.5, gy + 5.5, 2.5, 1.1), '#ffd25f');
          F(gx, gy + 5, 1, 1, '#fff6d0');
        }
      }
    };
    garland(-140, 52);
    garland(52, 244);
    garland(244, 436);
    // the tram stop: the shelter's glass and frame, a bench, a lit poster, the stop sign with
    // the green H on its yellow disc, the timetable
    {
      const sx = 92,
        px = sx - 6;
      F(sx, G - 18, 26, 18, 'rgba(160,200,255,.22)');
      F(sx + 1, G - 16.5, 18, 0.8, 'rgba(255,240,200,.3)');
      F(sx + 3, G - 6, 14, 1.2, '#6a5a7a');
      F(sx + 4, G - 4.8, 1, 4.8, '#4a4a6a');
      F(sx + 15, G - 4.8, 1, 4.8, '#4a4a6a');
      F(sx + 19, G - 16, 6, 12, '#24307a');
      F(sx + 19, G - 16, 6, 4, '#3a4aa8');
      F(sx + 19, G - 6, 6, 2, '#e8f0ff');
      P(starP(sx + 22, G - 12.5, 1.8, 0.8), '#ffd25f');
      F(sx + 18.5, G - 16.5, 7, 0.5, '#3a3d4e');
      F(sx + 18.5, G - 4, 7, 0.5, '#3a3d4e');
      F(sx - 1, G - 19.5, 28, 1.5, '#3a3d4e');
      F(sx - 1, G - 20, 28, 0.7, SN);
      for (let i = 0; i < 26; i += 3) F(sx + i, G - 18, 0.5, 1 + (i % 2), '#e8f4ff');
      F(sx, G - 18, 0.8, 18, '#3a3d4e');
      F(sx + 25.2, G - 18, 0.8, 18, '#3a3d4e');
      F(px, G - 27, 1, 27, '#5a5c7a');
      g.fillStyle = '#2a8a3a';
      g.beginPath();
      g.arc(px + 0.5, G - 28, 3.2, 0, 7);
      g.fill();
      g.fillStyle = '#f5c400';
      g.beginPath();
      g.arc(px + 0.5, G - 28, 2.6, 0, 7);
      g.fill();
      pxText(g, 'H', px - 0.25, G - 29.25, '#1f7a3a', 0.5);
      F(px - 2, G - 18, 5, 6, '#e8e8f0');
      for (let y = G - 17; y < G - 13; y += 1) F(px - 1.5, y, 4, 0.4, '#5a5c7a');
      F(px - 2, G - 18.5, 5, 0.5, SN);
    }
    F(126, G - 8, 5, 8, '#d86a2a');
    F(126, G - 8, 1, 8, '#f08a4a');
    F(125.5, G - 8.5, 6, 1, '#b8501a');
    F(125.5, G - 9, 6, 0.5, SN);
    // the World Clock: round granite steps, the column, the drum of the time zones with its city
    // names and the lit hour ring, the planets circling a sun on top
    {
      const wx = 166,
        dy0 = G - 43,
        dh = 10;
      for (const [ey, rx, ry, cs] of [
        [G - 1.5, 13, 2, '#4a4c6a'],
        [G - 2.5, 12.5, 1.6, '#6a6c8a'],
        [G - 3.5, 9, 1.4, '#5a5c7a'],
        [G - 4.2, 8.5, 1, '#7a7c9a'],
      ]) {
        g.fillStyle = cs;
        g.beginPath();
        g.ellipse(wx, ey, rx, ry, 0, 0, 7);
        g.fill();
      }
      F(wx - 1.5, dy0 + dh + 3, 3, G - 4 - dy0 - dh - 3, '#3a3a60');
      F(wx - 1.5, dy0 + dh + 3, 0.8, G - 4 - dy0 - dh - 3, '#5a5a88');
      const dg = g.createLinearGradient(wx - 12, 0, wx + 12, 0);
      dg.addColorStop(0, '#8a90a8');
      dg.addColorStop(0.3, '#c9ccd6');
      dg.addColorStop(1, '#5a5e7a');
      g.fillStyle = dg;
      g.fillRect(wx - 12, dy0, 24, dh);
      for (let i = 0; i < 8; i++) {
        const fx = wx - 12 + i * 3;
        F(fx, dy0, 0.5, dh, 'rgba(40,40,70,.35)');
        for (let k = 2; k < dh - 1; k += 2)
          F(fx + 0.75, dy0 + k, rnd() < 0.5 ? 1.5 : 1, 0.5, 'rgba(30,32,60,.6)');
      }
      for (const [ey, cs] of [
        [dy0 + dh, '#6a6c8a'],
        [dy0, '#a8acc4'],
      ]) {
        g.fillStyle = cs;
        g.beginPath();
        g.ellipse(wx, ey, 12.5, 1.5, 0, 0, 7);
        g.fill();
      }
      g.fillStyle = SN;
      g.beginPath();
      g.ellipse(wx - 0.5, dy0 - 0.4, 11, 1.1, 0, 0, 7);
      g.fill();
      F(wx - 11, dy0 + dh + 1.5, 22, 2, '#ffe2a0');
      for (let i = 0; i < 11; i++) F(wx - 10 + i * 2, dy0 + dh + 2, 0.5, 1, '#6a5a3a');
      F(wx - 0.25, dy0 - 13, 0.5, 12, '#8a8cab');
      const oy = dy0 - 9;
      g.strokeStyle = '#c9a860';
      g.lineWidth = 0.4;
      g.beginPath();
      for (const [rx, ry, ro] of [
        [8, 2.4, -0.25],
        [6, 1.8, 0.2],
        [4, 1.3, 0],
      ])
        g.ellipse(wx, oy, rx, ry, ro, 0, 7);
      g.stroke();
      for (const [ox, oy2, cs] of [
        [-7.5, 1.5, '#5fa8ff'],
        [6, -0.8, '#d87a3a'],
        [-4, -1.6, '#e8d05a'],
        [3.5, 0.9, '#c8d8f0'],
        [7.6, -2.2, '#b6ff5f'],
      ])
        F(wx + ox - 0.6, oy + oy2 - 0.6, 1.2, 1.2, cs);
      g.fillStyle = '#ffd27a';
      g.beginPath();
      g.arc(wx, oy, 1.5, 0, 7);
      g.fill();
    }
    // standing tables with mugs and a lantern, a fire bowl glowing between them
    for (const p of [198, 228]) {
      F(p - 0.5, G - 13, 1, 12, '#3a3a60');
      F(p - 3, G - 1, 6, 1, '#3a3a60');
      g.fillStyle = '#5a3a2a';
      g.beginPath();
      g.ellipse(p, G - 13.5, 5, 1.2, 0, 0, 7);
      g.fill();
      F(p - 5, G - 13.2, 10, 0.5, '#3a2418');
      F(p - 3, G - 16, 1.5, 2, '#d8343a');
      F(p - 1.6, G - 15.5, 0.5, 1, '#d8343a');
      F(p + 1.5, G - 16, 1.5, 2, '#f4eee0');
      F(p + 3, G - 15.5, 0.5, 1, '#f4eee0');
      F(p - 0.5, G - 17, 1.5, 2.5, '#ffd27a');
      F(p - 0.75, G - 17.5, 2, 0.5, '#3a3a60');
    }
    {
      const fb = 213,
        rg = g.createRadialGradient(fb, G - 9, 1, fb, G - 9, 16);
      rg.addColorStop(0, 'rgba(255,150,60,.4)');
      rg.addColorStop(1, 'rgba(255,150,60,0)');
      g.fillStyle = rg;
      g.fillRect(fb - 16, G - 25, 32, 25);
      F(fb - 5, G - 1, 1, 1, '#3a3a60');
      F(fb + 4, G - 1, 1, 1, '#3a3a60');
      P([fb - 5, G, fb - 2, G - 6, fb - 1, G - 6, fb - 4, G], '#3a3a60');
      P([fb + 5, G, fb + 2, G - 6, fb + 1, G - 6, fb + 4, G], '#3a3a60');
      P([fb - 6, G - 8, fb + 6, G - 8, fb + 3.5, G - 5, fb - 3.5, G - 5], '#2a2a40');
      F(fb - 6, G - 8.5, 12, 0.5, '#5a5c7a');
      P(
        [
          fb - 4,
          G - 8.5,
          fb - 2.5,
          G - 13,
          fb - 1,
          G - 9.5,
          fb + 0.5,
          G - 15,
          fb + 2,
          G - 10,
          fb + 3.5,
          G - 12.5,
          fb + 4.5,
          G - 8.5,
        ],
        '#ff7a2a',
      );
      P(
        [fb - 2.5, G - 8.5, fb - 1, G - 11, fb + 0.5, G - 12.5, fb + 2, G - 10, fb + 3, G - 8.5],
        '#ffd25f',
      );
      for (const [ox, oy] of [
        [-1, -17],
        [2, -19],
        [0.5, -21.5],
      ])
        F(fb + ox, G + oy, 0.5, 0.5, '#ffb04a');
    }
    for (const p of [264, 276]) {
      F(p, G - 6, 3, 6, '#2a2a50');
      F(p, G - 6, 1, 6, '#3e3e6a');
      F(p, G - 7, 3, 1, SN);
    }
    // the Fountain of Friendship between Peoples: the round basin with its mosaic wall, frozen
    // over, the spiral of enamelled copper bowls stepping up round the middle with icicles, two
    // pigeons on the rim
    {
      const fx = 324,
        MC = ['#3aa8a0', '#d87a3a', '#e8d05a', '#4a7ad8', '#c84a4a'];
      g.fillStyle = '#b8cce8';
      g.beginPath();
      g.ellipse(fx, G - 7, 27, 2.2, 0, 0, 7);
      g.fill();
      F(fx - 1, G - 33, 2, 26, '#4a5a7a');
      F(fx - 1, G - 33, 0.6, 26, '#6a7a9a');
      for (let i = 0; i < 9; i++) {
        const by = G - 10 - i * 2.6,
          qx = fx + Math.sin(i * 1.9) * (12 - i * 1.2),
          brx = 6 - i * 0.35,
          col = MC[i % 4];
        F(Math.min(qx, fx), by + 1, Math.abs(qx - fx), 0.5, '#4a5a7a');
        P([qx - brx, by, qx + brx, by, qx + brx * 0.5, by + 2, qx - brx * 0.5, by + 2], col);
        F(qx - brx, by + 0.5, brx * 0.6, 0.5, 'rgba(255,255,255,.35)');
        F(qx - brx, by - 0.5, brx * 2, 0.5, '#e8f0ff');
        for (let k = 0; k < 3; k++)
          F(qx - brx * 0.5 + k * brx * 0.5, by + 2, 0.5, 1 + ((i + k) % 3), '#e8f4ff');
      }
      F(fx - 28, G - 6, 56, 6, '#5a5c7a');
      for (let r = 0; r < 2; r++)
        for (let xx = fx - 27 + r; xx < fx + 27; xx += 2)
          F(xx, G - 5 + r * 2, 1, 1, MC[(rnd() * 5) | 0]);
      F(fx - 28.5, G - 7, 57, 1, '#8a8cab');
      for (let xx = fx - 28; xx < fx + 28; xx++) if (rnd() < 0.6) F(xx, G - 7.5, 1, 0.5, SN);
      for (const [px, f] of [
        [fx - 20, 1],
        [fx + 15, -1],
      ]) {
        F(px, G - 9.5, 3, 2, '#8a8ca8');
        F(px + (f > 0 ? 2.5 : -0.5), G - 10.5, 1, 1, '#5a5c7a');
        F(px + (f > 0 ? 3.5 : -1), G - 10, 0.5, 0.5, '#e8a040');
        F(px + (f > 0 ? 0 : 2.5), G - 9.5, 0.5, 1, '#6a6c8a');
      }
    }
    // a sign to the S- and U-Bahn: the green S on its disc, the blue U on its square, an arrow
    {
      const sx = 364;
      F(sx, G - 30, 1.2, 30, '#5a5c7a');
      F(sx - 6, G - 31, 14, 5, '#1e2a5a');
      F(sx - 6, G - 31.5, 14, 0.5, SN);
      g.fillStyle = '#2a8a3a';
      g.beginPath();
      g.arc(sx - 3.5, G - 28.5, 2, 0, 7);
      g.fill();
      pxText(g, 'S', sx - 4.25, G - 29.75, '#ffffff', 0.5);
      F(sx - 0.5, G - 30.3, 3.6, 3.6, '#2a5ad8');
      pxText(g, 'U', sx + 0.55, G - 29.75, '#ffffff', 0.5);
      F(sx + 4, G - 28.75, 2.5, 0.5, '#ffffff');
      P([sx + 6.5, G - 29.5, sx + 7.5, G - 28.5, sx + 6.5, G - 27.5], '#ffffff');
    }
    // the lamp posts: slim heads shining down, a lit star on each for the season
    for (const p of [50, 242]) {
      F(p + 1, LY + 1, 2, G - LY - 1, '#2a2a50');
      F(p + 1, LY + 1, 0.6, G - LY - 1, '#3e3e6a');
      F(p, G - 4, 4, 4, '#2a2a50');
      F(p - 3, LY - 1, 10, 2, '#2a2a50');
      F(p - 2, LY + 1, 8, 0.8, '#ffe2a0');
      F(p - 3, LY - 1.5, 10, 0.6, SN);
      P(starP(p + 2, G - 22, 3, 1.3), '#ffd25f');
      F(p + 1.5, G - 22.5, 1, 1, '#fff6d0');
    }
  });
  // the square's granite: slabs in staggered rows, lighter and darker ones, snow at the edge and
  // in patches, footprints and Rudi's paws; in portrait the kerb and the street with two tram
  // tracks, their grooved rails set in setts
  const gnd = layer(64, H - G, (g, w, h) => {
    const { F } = pen(g),
      sw = port ? 30 : h;
    F(0, 0, w, sw, '#55587c');
    for (let r = 0, y = 2; y < sw; r++, y += 7) {
      for (let xx = r % 2 ? -8 : 0; xx < w; xx += 16) {
        const k = rnd();
        if (k < 0.35) F(xx + 0.5, y + 0.5, 15.5, 6.5, k < 0.17 ? '#5e6188' : '#4e5174');
        F(xx, y, 0.5, 7, '#3d3f5e');
      }
      F(0, y, w, 0.5, '#3d3f5e');
      F(0, y + 0.5, w, 0.5, 'rgba(255,255,255,.06)');
    }
    F(0, 0, w, 1, '#9a9cbc');
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.55) F(i, 1, 1, 1, SN);
      if (rnd() < 0.25) F(i, 2 + ((rnd() * 4) | 0), 1, 1, SN);
    }
    for (let i = 0; i < 3; i++) {
      const sx = (rnd() * w) | 0,
        sy = 5 + ((rnd() * (sw - 8)) | 0);
      F(sx, sy, 4, 1, 'rgba(232,236,255,.5)');
      F(sx + 1, sy + 1, 2, 0.5, 'rgba(232,236,255,.35)');
    }
    for (const [fx, fy] of [
      [6, 8],
      [14, 10],
      [38, 6],
      [46, 8],
    ])
      F(fx, fy, 1.5, 0.8, 'rgba(40,40,70,.35)');
    for (const [px, py] of [
      [24, 14],
      [30, 12],
      [56, 15],
    ]) {
      F(px, py, 1, 1, 'rgba(40,40,70,.4)');
      F(px - 0.5, py - 1, 0.5, 0.5, 'rgba(40,40,70,.4)');
      F(px + 0.5, py - 1.2, 0.5, 0.5, 'rgba(40,40,70,.4)');
      F(px + 1.5, py - 1, 0.5, 0.5, 'rgba(40,40,70,.4)');
    }
    if (port) {
      F(0, sw, w, 3, '#8a8cab');
      F(0, sw, w, 0.5, '#b0b2cc');
      F(0, sw + 3, w, h - sw - 3, '#22233a');
      for (let i = 0; i < w; i++) if (rnd() < 0.5) F(i, sw + 3, 1, 1, '#d6dcf0');
      for (const ty of [sw + 9, sw + 19]) {
        for (let r = 0; r < 3; r++)
          for (let xx = (r % 2) * 1.5; xx < w; xx += 3)
            F(xx, ty + 1 + r * 1.2, 2.5, 1, rnd() < 0.5 ? '#2c2d48' : '#34354f');
        for (const ry of [ty, ty + 4.5]) {
          F(0, ry, w, 1, '#14152a');
          F(0, ry + 1, w, 0.5, '#9a9cbc');
          for (let xx = 0; xx < w; xx += 8) if (rnd() < 0.4) F(xx, ry + 1, 3, 0.5, '#d0d4f0');
        }
      }
      for (let i = 0; i < 24; i++)
        F((rnd() * w) | 0, (sw + 4 + rnd() * (h - sw - 5)) | 0, 1, 1, '#2c2d48');
    }
  });
  return {
    far,
    mid,
    near,
    gnd,
    blinks: bl,
    lamps: [50, 242],
    lampY: G - 47,
    dBack: drawWheel,
    dNear: drawTram,
    wins,
    dyn,
    chim,
    road: true,
    ppl: 0,
    walk: 7,
  };
}
