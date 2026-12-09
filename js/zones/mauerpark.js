/*
 * Rudi Runs – zone 8/14 (ZN[7]): Mauerpark – hill, swings and the flea market.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
function* zMauer(port) {
  const bl = [],
    wins = [],
    dyn = [],
    neon = [],
    chim = [],
    // a window lit warm or cool by chance p, else dark
    lit = (p) => (rnd() < p ? (rnd() < 0.7 ? '#e0b060' : '#8aa0e0') : '#2a2660'),
    // fill what fn draws only inside the polygon pts
    inPoly = (g, pts, fn) => {
      g.save();
      g.beginPath();
      g.moveTo(pts[0], pts[1]);
      for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
      g.closePath();
      g.clip();
      fn();
      g.restore();
    };
  // beyond the park: the city with the Fernsehturm; the stadium with the back of its stand, the
  // roof lit from the pitch and two lattice masts of floodlights, the hall sunk into its bank of
  // snow under four shallow vaults, rows of Gründerzeit houses with lit windows and dormers, the
  // Gethsemanekirche in brick: its tall windows lit, the rose in the gable, clock and spire
  const far = layer(640, H, (g) => {
    const { F, P } = pen(g),
      DK = '#2e2a62',
      CC = '#3a3474',
      HL = '#4e4694';
    skyline(g, 640, G, G * 0.12, G * 0.3, FC);
    bl.push(tower(g, 560, (G * 0.72) | 0, FC));
    // the stadium
    {
      const sh = Math.min(26, G * 0.13) | 0,
        sy = G - sh,
        fg = g.createRadialGradient(108, sy, 4, 108, sy, 90);
      fg.addColorStop(0, 'rgba(225,240,255,.35)');
      fg.addColorStop(1, 'rgba(225,240,255,0)');
      g.fillStyle = fg;
      g.fillRect(18, sy - 70, 180, 70 + sh);
      P([30, G, 34, sy, 182, sy, 186, G], '#34306c');
      for (let k = 40; k < 180; k += 8) F(k, sy + 1, 1, sh - 1, '#2a2660');
      for (let k = 42; k < 178; k += 4) F(k, G - 7, 2, 2.5, lit(0.5));
      F(32, sy - 4, 152, 2.5, DK);
      F(32, sy - 1.5, 152, 0.6, '#c8d8ff');
      for (let k = 36; k < 184; k += 18) F(k, sy - 4, 1, 4, DK);
      F(32, sy - 4.5, 152, 0.6, SN);
      F(96, sy - 10, 24, 6, '#26245a');
      F(97, sy - 9, 22, 4, '#3a5a8a');
      pxText(g, '2:1', 108 - txtW('2:1', 0.5) / 2, sy - 8.2, '#ffd25f', 0.5);
      // the floodlights
      for (const mx of [26, 190]) {
        const mh = (G * 0.6) | 0,
          top = G - mh,
          hw = (y) => 1.5 + ((y - top) / mh) * 2.5,
          d = mx < 108 ? 1 : -1;
        P(
          [mx - 6, top - 3, mx + 6, top - 3, mx + d * 64 + 20, sy - 4, mx + d * 64 - 20, sy - 4],
          'rgba(230,240,255,.07)',
        );
        g.strokeStyle = DK;
        g.lineWidth = 0.9;
        g.beginPath();
        g.moveTo(mx - hw(G), G);
        g.lineTo(mx - hw(top), top);
        g.moveTo(mx + hw(G), G);
        g.lineTo(mx + hw(top), top);
        g.stroke();
        g.lineWidth = 0.4;
        g.beginPath();
        for (let y = G; y > top + 6; y -= 6) {
          g.moveTo(mx - hw(y), y);
          g.lineTo(mx + hw(y - 6), y - 6);
          g.moveTo(mx + hw(y), y);
          g.lineTo(mx - hw(y - 6), y - 6);
        }
        g.stroke();
        const lg = g.createRadialGradient(mx, top - 5, 1, mx, top - 5, 26);
        lg.addColorStop(0, 'rgba(230,240,255,.42)');
        lg.addColorStop(1, 'rgba(230,240,255,0)');
        g.fillStyle = lg;
        g.fillRect(mx - 26, top - 31, 52, 52);
        F(mx - 9, top - 10, 18, 9, CC);
        for (let r = 0; r < 3; r++)
          for (let c = 0; c < 6; c++) F(mx - 8 + c * 2.8, top - 9 + r * 2.8, 2, 2, '#f4f8ff');
        F(mx - 9, top - 10.6, 18, 0.6, SN);
        F(mx - 0.5, top - 13, 1, 3, DK);
        bl.push([mx, top - 14]);
      }
    }
    // the hall in its bank of snow
    {
      const h0 = 222,
        hw = 108,
        hy0 = G - 14;
      F(h0 + 8, hy0 - 7, hw - 16, 8, '#26245a');
      for (let k = h0 + 10; k < h0 + hw - 10; k += 3)
        F(k, hy0 - 6, 2, 4, rnd() < 0.55 ? '#9ad0ff' : '#3a3a78');
      for (let k = 0; k < 4; k++) {
        const cx = h0 + 19 + k * 23.3;
        g.fillStyle = CC;
        g.beginPath();
        g.ellipse(cx, hy0 - 7, 12.5, 5, 0, Math.PI, 0);
        g.fill();
        g.strokeStyle = SN;
        g.lineWidth = 0.7;
        g.beginPath();
        g.ellipse(cx, hy0 - 7, 12, 4.6, 0, Math.PI * 1.2, Math.PI * 1.8);
        g.stroke();
      }
      F(h0 + 6, hy0 - 7.5, hw - 12, 1, DK);
      P([h0 - 8, G, h0 + 10, hy0, h0 + hw - 10, hy0, h0 + hw + 8, G], '#b8bfe0');
      for (let i = 0; i < 70; i++)
        F(h0 + 2 + rnd() * (hw - 4), hy0 + 1 + rnd() * 12, 1, 0.5, rnd() < 0.5 ? '#9aa2cc' : SN);
      F(h0 + 10, hy0, hw - 20, 0.8, SN);
      P([h0 + 44, G, h0 + 48, hy0 + 1, h0 + 60, hy0 + 1, h0 + 64, G], '#2a2858');
      F(h0 + 49, hy0 + 2.5, 10, G - hy0 - 2.5, '#c8d8ff');
      for (let k = h0 + 51; k < h0 + 59; k += 2.5) F(k, hy0 + 2.5, 0.5, G - hy0 - 2.5, '#5a6aa0');
    }
    // rows of Gründerzeit houses
    const fh = Math.min(7, Math.max(5.5, G * 0.035)),
      altbau = (x0, x1) => {
        for (let hx = x0; hx < x1;) {
          const bw = Math.min(x1 - hx, 16 + ((rnd() * 3) | 0) * 3),
            fl = rnd() < 0.3 ? 6 : 5,
            top = G - fl * fh - 3,
            col = ['#3a3264', '#40366a', '#362f5e', '#44386c'][(rnd() * 4) | 0];
          F(hx, top, bw, G - top, col);
          F(hx, top, 0.6, G - top, HL);
          for (let k = 0; k < fl; k++) {
            F(hx, top + 3 + k * fh - 0.6, bw, 0.5, '#5a4e88');
            for (let wx = hx + 2; wx < hx + bw - 2.5; wx += 3.6)
              F(wx, top + 3.8 + k * fh, 1.6, fh * 0.47, lit(0.4));
          }
          P(
            [
              hx - 0.5,
              top + 0.5,
              hx + 1.5,
              top - 3,
              hx + bw - 1.5,
              top - 3,
              hx + bw + 0.5,
              top + 0.5,
            ],
            DK,
          );
          for (let wx = hx + 3; wx < hx + bw - 3; wx += 6) F(wx, top - 2.4, 1.5, 2, lit(0.3));
          F(hx + 1.5, top - 3.5, bw - 3, 0.6, SN);
          if (rnd() < 0.7) {
            const cx = hx + 2 + rnd() * (bw - 5);
            F(cx, top - 6, 2, 3, DK);
            F(cx - 0.3, top - 6.4, 2.6, 0.5, SN);
          }
          hx += bw;
        }
      };
    altbau(334, 402);
    altbau(478, 640);
    // the Gethsemanekirche
    {
      const kx = 404,
        kh = Math.min(G * 0.5, 110) | 0,
        BR = '#4a2e48',
        BH = '#5e3a58',
        BD = '#2e1a2e',
        nh = (kh * 0.3) | 0,
        tt = G - ((kh * 0.62) | 0),
        sp = kh * 0.38,
        cg = g.createRadialGradient(kx + 30, G, 2, kx + 30, G, 50);
      cg.addColorStop(0, 'rgba(255,200,130,.25)');
      cg.addColorStop(1, 'rgba(255,200,130,0)');
      g.fillStyle = cg;
      g.fillRect(kx - 20, G - 50, 100, 50);
      F(kx + 12, G - nh, 54, nh, BR);
      P([kx + 11, G - nh, kx + 15, G - nh - 9, kx + 63, G - nh - 9, kx + 67, G - nh], '#3a2a4a');
      F(kx + 15, G - nh - 9.6, 48, 0.7, SN);
      P(
        [kx + 66, G, kx + 66, G - nh + 1, kx + 70, G - nh + 3, kx + 73, G - nh + 8, kx + 73, G],
        BR,
      );
      F(kx + 66, G - nh + 0.5, 4, 0.6, SN);
      for (let k = 0; k < 5; k++) {
        const wx = kx + 16 + k * 10;
        P(
          [
            wx,
            G - 3,
            wx,
            G - nh + 6,
            wx + 1.75,
            G - nh + 3.5,
            wx + 3.5,
            G - nh + 6,
            wx + 3.5,
            G - 3,
          ],
          ['#e0b060', '#d08a70', '#e0b060', '#a8a0e0', '#e0b060'][k],
        );
        F(wx + 1.5, G - nh + 5, 0.5, nh - 8, BD);
        F(wx, G - nh * 0.5, 3.5, 0.5, BD);
        F(wx + 6, G - nh + 2, 1.6, nh - 2, BD);
        P([wx + 5.6, G - nh + 2, wx + 6.8, G - nh, wx + 8, G - nh + 2], BD);
      }
      // the transept gable with its rose window
      P(
        [
          kx + 33,
          G - nh,
          kx + 33,
          G - nh - 9,
          kx + 42,
          G - nh - 18,
          kx + 51,
          G - nh - 9,
          kx + 51,
          G - nh,
        ],
        BR,
      );
      g.strokeStyle = SN;
      g.lineWidth = 0.6;
      g.beginPath();
      g.moveTo(kx + 33, G - nh - 9.3);
      g.lineTo(kx + 42, G - nh - 18.3);
      g.lineTo(kx + 51, G - nh - 9.3);
      g.stroke();
      g.fillStyle = '#e0b060';
      g.beginPath();
      g.arc(kx + 42, G - nh - 8, 3, 0, 7);
      g.fill();
      g.strokeStyle = BD;
      g.lineWidth = 0.4;
      g.beginPath();
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 4;
        g.moveTo(kx + 42 - Math.cos(a) * 3, G - nh - 8 - Math.sin(a) * 3);
        g.lineTo(kx + 42 + Math.cos(a) * 3, G - nh - 8 + Math.sin(a) * 3);
      }
      g.stroke();
      // the tower: string courses, the portal, belfry, clock, pinnacles and the spire
      F(kx, tt, 12, G - tt, BR);
      F(kx, tt, 1, G - tt, BH);
      for (let y = tt + 18; y < G - 10; y += 9) F(kx - 0.5, y, 13, 0.8, BH);
      P([kx + 3, G, kx + 3, G - 7, kx + 6, G - 10, kx + 9, G - 7, kx + 9, G], BD);
      P([kx + 4, G, kx + 4, G - 6.5, kx + 6, G - 8.8, kx + 8, G - 6.5, kx + 8, G], '#ffd27a');
      for (const lx of [kx + 2.5, kx + 7]) {
        P([lx, tt + 10, lx, tt + 4, lx + 1.25, tt + 2.5, lx + 2.5, tt + 4, lx + 2.5, tt + 10], BD);
        for (let y = tt + 4.5; y < tt + 10; y += 1.2) F(lx, y, 2.5, 0.4, BH);
      }
      g.fillStyle = '#f4eee0';
      g.beginPath();
      g.arc(kx + 6, tt + 14, 2.4, 0, 7);
      g.fill();
      F(kx + 5.8, tt + 12.4, 0.4, 1.8, BD);
      F(kx + 5.8, tt + 13.8, 1.4, 0.4, BD);
      P([kx + 1.5, tt, kx + 6, tt - sp, kx + 10.5, tt], '#3a2a4a');
      P([kx + 1.5, tt, kx + 6, tt - sp, kx + 4, tt], '#4a3a5e');
      for (let k = 0; k < 5; k++)
        F(kx + 6 - (sp - k * sp * 0.2) * 0.02, tt - sp + 3 + k * sp * 0.18, 1, 0.5, SN);
      P([kx + 2.5, tt, kx + 6, tt - 6, kx + 9.5, tt], BR);
      F(kx + 5.4, tt - 4.5, 1.2, 2.5, '#e0b060');
      for (const px of [kx - 1, kx + 10]) {
        F(px, tt - 1, 3, 2, BR);
        P([px, tt - 1, px + 1.5, tt - 7, px + 3, tt - 1], BR);
        F(px + 1.2, tt - 7, 0.6, 1.5, SN);
      }
      F(kx - 1, tt - 1.5, 14, 0.6, SN);
      F(kx + 5.6, tt - sp - 4, 0.8, 4, '#e0b060');
      F(kx + 4.6, tt - sp - 3, 2.8, 0.7, '#e0b060');
      bl.push([kx + 6, tt - sp - 5]);
    }
    haze(g, 640);
  });
  yield;
  const hh = Math.min(G * 0.25, 54),
    hy = (xx) => G - 6 - hh * Math.pow(Math.max(0, Math.sin((xx / 480) * Math.PI)), 1.3);
  // the park: the old freight shed of the flea market in brick with its sign on the roof,
  // Gründerzeit houses at the far end; the hill in snow, its far side in shadow, drifts and
  // sledge tracks, the path with lanterns, bare trees and strings of lights on the ridge; the
  // big swing on top, people sledging, pulling a sledge, a snowman; the amphitheatre with the
  // karaoke on its stage; four stalls of the flea market with clothes, records, lamps and punch
  const mid = layer(480, H, (g) => {
    const { F, P } = pen(g),
      // someone small standing at fx, the feet at fy
      fig = (fx, fy, coat, cap) => {
        F(fx, fy - 3.5, 0.8, 3.5, '#1c1b3e');
        F(fx + 1.4, fy - 3.5, 0.8, 3.5, '#1c1b3e');
        F(fx - 0.2, fy - 8.5, 2.6, 5.5, coat);
        F(fx - 0.2, fy - 8.8, 2.6, 0.8, cap);
        F(fx + 0.3, fy - 10.5, 1.6, 1.8, '#e8b177');
        F(fx + 0.1, fy - 11.2, 2, 0.9, cap);
      },
      // a sledge on the slope at sx going dir (1 right, -1 left), its rider in c and cap
      sled = (sx, c, cap, dir) => {
        const a = Math.atan2(hy(sx + 2) - hy(sx - 2), 4);
        g.save();
        g.translate(sx, hy(sx) + 4);
        g.rotate(a);
        g.scale(dir, 1);
        g.strokeStyle = '#3a2418';
        g.lineWidth = 0.6;
        g.beginPath();
        g.moveTo(-4, 0);
        g.lineTo(3.5, 0);
        g.quadraticCurveTo(5.2, 0, 5, -1.8);
        g.stroke();
        F(-4, -1.4, 8, 0.8, '#a0603a');
        F(-3.5, -0.6, 0.5, 0.6, '#3a2418');
        F(2.5, -0.6, 0.5, 0.6, '#3a2418');
        F(0, -2.7, 3.6, 1.3, '#1c1b3e');
        F(-2.2, -6.2, 2.6, 3.8, c);
        F(-0.2, -5.6, 2.2, 0.8, c);
        F(-2.4, -6.4, 3, 0.7, '#f4eee0');
        F(-1.9, -8, 1.8, 1.7, '#e8b177');
        F(-2.1, -8.6, 2.2, 0.9, cap);
        F(-2.8, -9.2, 0.9, 0.9, '#f4eee0');
        g.restore();
      };
    // the freight shed
    {
      const sh = Math.min(40, Math.max(34, G * 0.22)) | 0,
        top = G - sh;
      F(0, top, 124, sh, '#46283c');
      for (let i = 0; i < 160; i++)
        F(
          (rnd() * 124) | 0,
          top + 2 + ((rnd() * (sh - 2)) | 0),
          2,
          0.6,
          rnd() < 0.5 ? '#552f46' : '#3a2032',
        );
      for (let k = 0; k <= 124; k += 20.6) F(k, top, 2, sh, '#552f46');
      for (let k = 0; k < 6; k++) {
        const wx = 7.3 + k * 20.6,
          wy = top + 4,
          on = rnd() < 0.6,
          c = on ? '#e0b060' : '#2a2246';
        F(wx - 0.6, wy - 1.2, 7.2, 7.8, '#3a2032');
        F(wx, wy, 6, 6, c);
        if (on) F(wx, wy + 4, 6, 2, '#c89040');
        F(wx + 2.75, wy, 0.5, 6, '#3a2032');
        F(wx, wy + 2.5, 6, 0.5, '#3a2032');
        F(wx - 0.6, wy + 6, 7.2, 0.6, SN);
        // not those the hill hides
        if (wy + 6 < hy(wx + 6)) wins.push([wx, wy, on ? 1 : 0, 6, 6]);
      }
      P([-1, top + 0.5, 62, top - 7, 125, top + 0.5], '#2a2240');
      g.strokeStyle = SN;
      g.lineWidth = 0.9;
      g.beginPath();
      g.moveTo(-1, top);
      g.lineTo(62, top - 7.4);
      g.lineTo(125, top);
      g.stroke();
      F(46, top - 13, 1, 7, '#2a2240');
      F(77, top - 13, 1, 7, '#2a2240');
      F(41, top - 20, 42, 8.5, '#140818');
      F(41, top - 20, 42, 0.5, '#3a2a4a');
      pxText(
        g,
        'FLOHMARKT',
        62 - txtW('FLOHMARKT', 1) / 2,
        top - 18,
        '#ffd25f',
        1,
        'rgba(255,210,95,.3)',
      );
      F(41, top - 20.6, 42, 0.7, SN);
      neon.push([41, top - 20, 42, 8.5]);
      for (let i = 0; i <= 20; i++)
        F(
          46 + i * 1.6,
          top - 10.6 + Math.sin((i / 20) * Math.PI) * 1.2,
          0.7,
          0.7,
          ['#ff5f5f', '#ffd25f', '#5fd3ff', '#b6ff5f'][i % 4],
        );
    }
    // Gründerzeit houses at the end of the park
    for (const [x0, col, bal] of [
      [420, '#3a3258', 0],
      [450, '#443660', 1],
    ]) {
      const fl = 5,
        fh = Math.min(13, Math.max(11, G * 0.07)) | 0,
        top = G - fl * fh - 4;
      F(x0, top, 30, G - top, col);
      F(x0, top, 0.6, G - top, 'rgba(255,255,255,.1)');
      F(x0 + 29.4, top, 0.6, G - top, 'rgba(0,0,0,.25)');
      for (let k = 0; k < fl; k++) {
        const wy = top + 4 + k * fh;
        F(x0, wy - 2.2, 30, 0.7, '#5a4e80');
        for (let wx = x0 + 5; wx < x0 + 26; wx += 8) {
          win47(g, wx, wy, rnd() < 0.5, wy + 9 < hy(wx - 1) ? wins : null, rnd() < 0.3);
          F(wx - 1.2, wy - 1.6, 6.4, 0.7, '#5a4e80');
          if (bal && k > 0 && k < 4) {
            F(wx - 1.5, wy + 5, 7, 0.6, '#14163a');
            for (let i = 0; i < 7; i += 1.2) F(wx - 1.5 + i, wy + 5, 0.3, 3, '#14163a');
            F(wx - 1.5, wy + 8, 7, 0.8, '#14163a');
            F(wx - 1.5, wy + 4.5, 7, 0.5, SN);
          }
        }
      }
      P([x0 - 0.5, top + 0.5, x0 + 3, top - 6, x0 + 27, top - 6, x0 + 30.5, top + 0.5], '#2a2650');
      F(x0 + 3, top - 6.6, 24, 0.7, SN);
      for (const dx of [x0 + 7, x0 + 19]) {
        F(dx, top - 4.5, 4, 4, '#2a2650');
        F(dx + 0.8, top - 3.6, 2.4, 2.6, lit(0.5));
        F(dx - 0.3, top - 5, 4.6, 0.6, SN);
      }
      F(x0 + 24, top - 11, 2.5, 5, '#2a2650');
      F(x0 + 23.7, top - 11.5, 3.1, 0.6, SN);
      if (bal) chim.push([x0 + 25.2, top - 12]);
    }
    // the hill
    const hill = () => {
      g.beginPath();
      g.moveTo(0, G);
      for (let xx = 0; xx <= 480; xx += 2) g.lineTo(xx, hy(xx));
      g.lineTo(480, G);
      g.closePath();
    };
    const sg = g.createLinearGradient(0, G - 6 - hh, 0, G);
    sg.addColorStop(0, '#b4bce0');
    sg.addColorStop(0.5, '#8088b6');
    sg.addColorStop(1, '#4e5486');
    g.fillStyle = sg;
    hill();
    g.fill();
    g.save();
    hill();
    g.clip();
    const sd = g.createLinearGradient(0, 0, 240, 0);
    sd.addColorStop(0, 'rgba(30,28,80,.28)');
    sd.addColorStop(1, 'rgba(30,28,80,0)');
    g.fillStyle = sd;
    g.fillRect(0, G - 70, 240, 70);
    for (let i = 0; i < 14; i++) {
      const dx = 20 + rnd() * 440,
        dy = hy(dx) + 4 + rnd() * Math.max(1, G - hy(dx) - 6);
      g.fillStyle = 'rgba(240,244,255,.22)';
      g.beginPath();
      g.ellipse(dx, dy, 6 + rnd() * 10, 1.2, 0, 0, 7);
      g.fill();
    }
    g.lineWidth = 0.5;
    g.strokeStyle = 'rgba(80,86,140,.55)';
    for (const [x0, x1] of [
      [228, 132],
      [234, 156],
      [254, 346],
      [260, 334],
    ])
      for (const d of [0, 1.4]) {
        g.beginPath();
        g.moveTo(x0 + d, hy(x0) + 3);
        g.quadraticCurveTo((x0 + x1) / 2 + d, hy((x0 + x1) / 2) + 6, x1 + d, G - 2);
        g.stroke();
      }
    g.restore();
    g.fillStyle = '#e8ecff';
    for (let xx = 0; xx < 480; xx++) if (rnd() < 0.7) g.fillRect(xx, hy(xx), 1, 0.75);
    for (let i = 0; i < 260; i++) {
      const xx = rnd() * 480,
        yy = hy(xx) + 2 + rnd() * (G - hy(xx));
      g.fillStyle = rnd() < 0.5 ? '#6a72a0' : '#eef2ff';
      g.fillRect(xx | 0, yy | 0, 1, 0.5);
    }
    // the path up the hill, trodden, with footprints
    g.strokeStyle = 'rgba(90,92,140,.5)';
    g.lineWidth = 2.4;
    g.beginPath();
    g.moveTo(140, G);
    g.quadraticCurveTo(196, hy(214) + 12, 238, hy(238) + 2);
    g.stroke();
    g.strokeStyle = 'rgba(200,206,236,.45)';
    g.lineWidth = 0.8;
    g.stroke();
    for (let i = 0; i < 18; i++) {
      const f = i / 18,
        px = (1 - f) * (1 - f) * 140 + 2 * f * (1 - f) * 196 + f * f * 238,
        py = (1 - f) * (1 - f) * G + 2 * f * (1 - f) * (hy(214) + 12) + f * f * (hy(238) + 2);
      F(px + (i % 2) - 0.5, py - 0.4, 0.8, 0.5, 'rgba(60,60,110,.5)');
    }
    // bare trees on the slopes and strings of lights between them
    for (const tp of [70, 136, 178, 300, 334, 462]) {
      const th = 14 + rnd() * 10,
        tb = hy(tp) + 2;
      bareTree(g, tp, th, tb, true);
      coverWins(wins, tp - th * 0.65, tb - th * 2.1, th * 1.2 + 1, th * 2.1);
    }
    for (const [a0, a1] of [
      [136, 178],
      [300, 334],
      [334, 462],
    ]) {
      const y0 = hy(a0) - 12,
        y1 = hy(a1) - 12,
        n = ((a1 - a0) / 2) | 0;
      g.strokeStyle = 'rgba(20,22,58,.6)';
      g.lineWidth = 0.3;
      g.beginPath();
      for (let i = 0; i <= n; i++) {
        const f = i / n;
        g.lineTo(a0 + (a1 - a0) * f + 1, y0 + (y1 - y0) * f + Math.sin(f * Math.PI) * 5 + 0.5);
      }
      g.stroke();
      for (let i = 0; i <= n; i += 2) {
        const f = i / n,
          lx = a0 + (a1 - a0) * f,
          ly = y0 + (y1 - y0) * f + Math.sin(f * Math.PI) * 5;
        F(lx - 0.5, ly - 0.5, 2, 2, 'rgba(255,210,140,.25)');
        F(lx, ly, 1, 1, ['#ff5f5f', '#ffd25f', '#5fd3ff', '#b6ff5f', '#fff1c0'][(i / 2) % 5]);
        coverWins(wins, lx - 0.5, ly - 0.5, 2, 2);
      }
    }
    // lanterns along the paths
    for (const lx of [166, 206, 272, 314]) {
      const ly = hy(lx) + 3,
        lg = g.createRadialGradient(lx, ly - 7, 0.5, lx, ly - 7, 13);
      lg.addColorStop(0, 'rgba(255,205,130,.5)');
      lg.addColorStop(1, 'rgba(255,205,130,0)');
      g.fillStyle = lg;
      g.fillRect(lx - 13, ly - 20, 26, 26);
      F(lx - 0.5, ly - 6, 1, 7, '#1d1c40');
      F(lx - 1, ly + 0.5, 2, 0.8, '#1d1c40');
      F(lx - 1.4, ly - 8, 2.8, 2.4, '#1d1c40');
      F(lx - 1, ly - 7.6, 2, 1.8, '#ffe2a0');
      F(lx - 1.6, ly - 8.6, 3.2, 0.6, '#1d1c40');
      F(lx - 1.4, ly - 9.1, 2.8, 0.5, SN);
      F(lx - 2, ly - 1, 4, 1.2, 'rgba(255,220,160,.35)');
    }
    // the big swing on top of the hill: two frames of round timber, a beam with snow on it
    {
      const sx = 232,
        sy = hy(244),
        fh = Math.min(32, hh * 0.7);
      for (const ax of [sx, sx + 22]) {
        g.strokeStyle = '#3a2a2a';
        g.lineWidth = 1.6;
        g.beginPath();
        g.moveTo(ax - 5, sy + 1.5);
        g.lineTo(ax, sy - fh);
        g.lineTo(ax + 5, sy + 1.5);
        g.stroke();
        g.lineWidth = 0.8;
        g.beginPath();
        g.moveTo(ax - 3.2, sy - fh * 0.35);
        g.lineTo(ax + 3.2, sy - fh * 0.35);
        g.stroke();
        g.strokeStyle = '#6a4a3a';
        g.lineWidth = 0.4;
        g.beginPath();
        g.moveTo(ax - 5.4, sy + 1);
        g.lineTo(ax - 0.4, sy - fh);
        g.stroke();
      }
      F(sx - 2, sy - fh - 1.5, 26, 2.2, '#5a3a2a');
      F(sx - 2, sy - fh - 1.5, 26, 0.6, '#7a5a3a');
      F(sx - 2, sy - fh - 2.1, 26, 0.7, SN);
      F(sx - 6, sy + 1, 34, 1, 'rgba(60,60,110,.35)');
      dyn.push(['swing', sx + 7, sy - fh + 1, fh - 6]);
      fig(sx + 30, hy(sx + 30) + 3, '#6a2a4a', '#5fd3ff');
      fig(sx + 34, hy(sx + 34) + 3, '#2a4a6a', '#ffd25f');
    }
    // sledging: down both slopes, a child pulled up the path, a snowman
    sled(190, '#d8343a', '#ffd25f', -1);
    sled(292, '#2a6ab8', '#ff5fa2', 1);
    sled(322, '#2f8f7a', '#f4eee0', 1);
    sled(146, '#f07f1d', '#5fd3ff', 1);
    g.strokeStyle = '#14163a';
    g.lineWidth = 0.4;
    g.beginPath();
    g.moveTo(151, hy(151) + 2.5);
    g.lineTo(156, hy(156) - 2);
    g.stroke();
    fig(156, hy(156) + 3, '#3a5a3a', '#d8343a');
    F(157.5, hy(156) - 5.5, 1.5, 0.8, '#3a5a3a');
    for (let k = 0; k < 6; k++)
      F(183 + k * 2.2, hy(183 + k * 2.2) + 3.5 - k * 0.3, 1.5, 0.6, '#eef2ff');
    {
      const mx = 216,
        my = hy(216) + 3;
      g.fillStyle = '#eef2ff';
      for (const [dy, r] of [
        [-2.6, 2.8],
        [-6.6, 2],
        [-9.4, 1.4],
      ]) {
        g.beginPath();
        g.arc(mx, my + dy, r, 0, 7);
        g.fill();
      }
      F(mx + 0.8, my - 2.6, 2, 0.5, 'rgba(90,96,150,.6)');
      F(mx - 2.2, my - 8.2, 4.4, 0.9, '#d8343a');
      F(mx + 1, my - 8, 0.9, 2.4, '#d8343a');
      F(mx - 0.8, my - 10, 0.5, 0.5, '#14163a');
      F(mx + 0.4, my - 10, 0.5, 0.5, '#14163a');
      F(mx + 0.4, my - 9.3, 1.6, 0.5, '#f07f1d');
      F(mx - 1.4, my - 12, 2.8, 1.6, '#14163a');
      F(mx - 2, my - 10.6, 4, 0.5, '#14163a');
      g.strokeStyle = '#3a2418';
      g.lineWidth = 0.4;
      g.beginPath();
      g.moveTo(mx - 1.8, my - 6.6);
      g.lineTo(mx - 4.5, my - 8.5);
      g.moveTo(mx + 1.8, my - 6.6);
      g.lineTo(mx + 4.5, my - 8.8);
      g.stroke();
    }
    // the amphitheatre: granite steps with snow and the crowd, the karaoke at the bottom
    {
      const ax = 350,
        ay = hy(380) + 4;
      for (let k = 0; k < 6; k++) {
        const w = 70 - k * 8,
          y = ay + k * 3.2,
          l = ax + 35 - w / 2;
        F(l, y, w, 3.2, k % 2 ? '#7a7c9c' : '#6a6c8a');
        for (let jx = l + 3 + (k % 2) * 2.5; jx < l + w - 1; jx += 5)
          F(jx, y + 0.8, 0.4, 2.4, '#4e5072');
        F(l, y + 2.8, w, 0.4, '#4e5072');
        F(l, y, w, 0.7, '#e8ecff');
        for (let i = 0; i < w / 6; i++)
          if (rnd() < 0.6) {
            const px = l + 2 + rnd() * (w - 5);
            F(
              px,
              y - 2.6,
              1.8,
              2.6,
              ['#2a2a50', '#5a2a3a', '#2f5a46', '#1f3a6a', '#6a4a2a'][(rnd() * 5) | 0],
            );
            F(px + 0.3, y - 3.8, 1.2, 1.2, '#e8b177');
            F(
              px + 0.2,
              y - 4.2,
              1.4,
              0.6,
              ['#d8343a', '#ffd25f', '#5fd3ff', '#f4eee0', '#2a2a50'][(rnd() * 5) | 0],
            );
            if (rnd() < 0.25) {
              F(px + 0.4, y - 5.8, 2.2, 2.2, 'rgba(200,230,255,.25)');
              F(px + 1.6, y - 5, 0.7, 1, '#cfe8ff');
            }
          }
      }
      const by = ay + 19.5;
      P([ax + 55.5, ay + 5, ax + 57, ay + 5, ax + 48, by, ax + 32, by], 'rgba(255,230,170,.14)');
      F(ax + 56, ay + 5, 0.8, by - ay - 3, '#2a2a40');
      F(ax + 54.5, ay + 3.6, 3, 2, '#3a3a58');
      F(ax + 55, ay + 5.2, 2, 0.6, '#fff1c0');
      F(ax + 22, by, 26, 2.5, '#3a3a5a');
      F(ax + 22, by, 26, 0.6, '#e8ecff');
      g.strokeStyle = '#14163a';
      g.lineWidth = 0.5;
      g.beginPath();
      g.arc(ax + 25, by - 1.6, 1.6, 0, 7);
      g.moveTo(ax + 36.6, by - 1.6);
      g.arc(ax + 35, by - 1.6, 1.6, 0, 7);
      g.moveTo(ax + 29.5, by - 2);
      g.lineTo(ax + 35, by - 1.6);
      g.lineTo(ax + 34, by - 6);
      g.lineTo(ax + 35.5, by - 6);
      g.stroke();
      F(ax + 23.5, by - 7.5, 6, 5, '#2a2a40');
      g.fillStyle = '#4a4a68';
      for (const cy of [by - 6.2, by - 3.8]) {
        g.beginPath();
        g.arc(ax + 26.5, cy, 1, 0, 7);
        g.fill();
      }
      F(ax + 24, by - 10, 2.8, 2, '#bfe8ff');
      F(ax + 23.5, by - 8.1, 3.8, 0.6, '#5a5a78');
      F(ax + 22.5, by - 11.2, 5, 4, 'rgba(190,232,255,.18)');
      F(ax + 40, by - 3.5, 0.8, 3.5, '#1c1b3e');
      F(ax + 41.4, by - 3.5, 0.8, 3.5, '#1c1b3e');
      F(ax + 39.8, by - 8.5, 2.6, 5.5, '#d8343a');
      F(ax + 40.3, by - 10.5, 1.6, 1.8, '#e8b177');
      F(ax + 40.1, by - 11.2, 2, 0.9, '#14163a');
      F(ax + 42.2, by - 10.5, 0.7, 3, '#d8343a');
      F(ax + 42, by - 11.5, 1, 1, '#14163a');
      F(ax + 45, by - 14, 0.5, 2.5, '#ffd25f');
      F(ax + 44, by - 12, 1.5, 1, '#ffd25f');
      F(ax + 47.5, by - 16, 0.5, 2.5, '#ffd25f');
      F(ax + 46.5, by - 14, 1.5, 1, '#ffd25f');
    }
    // the flea market
    for (let k = 0; k < 4; k++) {
      const tx = 6 + k * 29,
        tt = G - 15,
        c1 = ['#d8343a', '#2f8f7a', '#2a6ab8', '#f07f1d'][k],
        lg = g.createRadialGradient(tx + 13, tt + 2, 0.5, tx + 13, tt + 2, 14);
      F(tx + 1, tt, 24, 15, '#2a2240');
      lg.addColorStop(0, 'rgba(255,205,130,.5)');
      lg.addColorStop(1, 'rgba(255,205,130,0)');
      g.fillStyle = lg;
      g.fillRect(tx - 1, tt - 1, 28, 16);
      if (k === 0) {
        F(tx + 3, tt + 2, 20, 0.5, '#8a8cab');
        for (let i = 0; i < 8; i++) {
          F(tx + 4.2 + i * 2.4, tt + 1.4, 0.4, 0.8, '#8a8cab');
          F(
            tx + 3.4 + i * 2.4,
            tt + 2.4,
            2,
            4.5 + (i % 3),
            ['#5a7ab8', '#b84a5a', '#e9e3d3', '#3a6a4a', '#c8a050'][i % 5],
          );
        }
      } else if (k === 1) {
        for (let i = 0; i < 4; i++) {
          g.fillStyle = '#14141e';
          g.beginPath();
          g.arc(tx + 5 + i * 5.4, tt + 4, 2.1, 0, 7);
          g.fill();
          F(
            tx + 4.6 + i * 5.4,
            tt + 3.6,
            0.8,
            0.8,
            ['#ffd25f', '#ff5fa2', '#5fd3ff', '#b6ff5f'][i],
          );
        }
        F(tx + 3, tt + 6.5, 9, 2.5, '#6a4a2a');
        for (let i = 0; i < 12; i++)
          F(
            tx + 3.4 + i * 0.7,
            tt + 6,
            0.4,
            1,
            ['#d8343a', '#f4eee0', '#2a6ab8', '#ffd25f'][i % 4],
          );
      } else if (k === 2) {
        for (let i = 0; i < 3; i++) {
          const lx = tx + 6 + i * 7;
          F(lx + 1, tt, 0.4, 2, '#8a8cab');
          P(
            [lx - 0.5, tt + 4.5, lx + 0.5, tt + 2, lx + 2.3, tt + 2, lx + 3.3, tt + 4.5],
            ['#ffcf8a', '#ff9a8a', '#c8e8ff'][i],
          );
          F(lx, tt + 4.5, 2.8, 1.2, 'rgba(255,230,170,.3)');
        }
        for (let i = 0; i < 4; i++)
          F(
            tx + 5 + i * 4.5,
            tt + 6.5 - (i % 2),
            1.6,
            2.5 + (i % 2),
            ['#2f8f7a', '#e9e3d3', '#a07fc0', '#d8343a'][i],
          );
      } else {
        F(tx + 4, tt + 1.5, 13, 4, '#140818');
        pxText(g, 'PUNSCH', tx + 10.5 - txtW('PUNSCH', 0.5) / 2, tt + 2.3, '#ffd25f', 0.5);
        F(tx + 5, tt + 5.5, 6, 3.5, '#6a6c8a');
        F(tx + 5, tt + 5.5, 6, 0.6, '#8a2a3a');
        F(tx + 4.4, tt + 6.5, 0.6, 1.5, '#6a6c8a');
        F(tx + 11, tt + 6.5, 0.6, 1.5, '#6a6c8a');
        chim.push([tx + 8, tt + 4]);
        for (let i = 0; i < 4; i++)
          F(tx + 13 + i * 2.2, tt + 7.4, 1.4, 1.6, ['#d8343a', '#f4eee0'][i % 2]);
      }
      if (k) {
        const sx = tx + [0, 17, 20, 19][k];
        F(sx, tt + 4.5, 3, 4.5, ['#3a5a3a', '#5a2a3a', '#2a4a6a', '#6a4a2a'][k]);
        F(sx + 0.5, tt + 2.6, 2, 2, '#e8b177');
        F(sx + 0.3, tt + 2, 2.4, 0.9, ['#d8343a', '#ffd25f', '#5fd3ff', '#b6ff5f'][k]);
      }
      F(tx + 2, tt + 9, 22, 1, '#7a5a3a');
      F(tx + 2, tt + 10, 22, 5, '#3a2a48');
      for (let i = tx + 2.5; i < tx + 24; i += 1.5) F(i, tt + 14.3, 0.7, 0.7, c1);
      F(tx + 2, tt + 10, 22, 0.6, c1);
      F(tx + 1, tt, 1, 15, '#3a3a5a');
      F(tx + 24, tt, 1, 15, '#3a3a5a');
      inPoly(g, [tx - 1, tt, tx + 3, tt - 5, tx + 23, tt - 5, tx + 27, tt], () => {
        for (let i = 0; i < 14; i++) F(tx - 1 + i * 2, tt - 6, 2, 7, i % 2 ? '#e9e3d3' : c1);
        F(tx - 1, tt - 1.5, 28, 1.5, 'rgba(0,0,0,.18)');
      });
      for (let i = 0; i < 14; i++) {
        g.fillStyle = i % 2 ? '#e9e3d3' : c1;
        g.beginPath();
        g.arc(tx + i * 2, tt, 1, 0, Math.PI);
        g.fill();
      }
      F(tx + 3, tt - 5.6, 20, 0.8, SN);
      for (let i = 0; i < 4; i++) F(tx + 2 - i, tt - 4.4 + i * 1.2, 1, 0.6, SN);
      for (let i = 0; i < 4; i++) F(tx + 24 + i, tt - 4.4 + i * 1.2, 1, 0.6, SN);
      for (let i = 0; i <= 8; i++)
        F(
          tx + i * 3.2,
          tt + 1.5 + Math.sin((i / 8) * Math.PI) * 1.5,
          0.8,
          0.8,
          ['#ff5f5f', '#ffd25f', '#5fd3ff', '#b6ff5f'][(i + k) % 4],
        );
    }
    for (const [fx, coat, cap] of [
      [20, '#2a4a6a', '#ffd25f'],
      [49, '#6a2a4a', '#5fd3ff'],
      [53, '#3a3a50', '#d8343a'],
      [86, '#2f5a46', '#f4eee0'],
      [112, '#5a3a6a', '#ff5fa2'],
    ])
      fig(fx, G, coat, cap);
  });
  yield;
  yield;
  // in front: a signpost, the stall of a dealer in old things under a small tent, the
  // graffiti on the last bit of the inner wall (a piece, a dog's face, letters, tags, drips) with
  // someone on a ladder spraying, a fire barrel with people warming their hands, a busker with
  // an open guitar case and an amp, a bench in the snow, trees with lights
  const fireX = 276,
    near = layer(384, H, (g) => {
      const { F, P } = pen(g),
        LY = G - 40,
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
      for (const p of [40, 330]) lampGlow(g, p, LY);
      bareTree(g, 6, 30);
      // the signpost
      {
        const sx = 22;
        F(sx, G - 30, 1.6, 30, '#5a3a2a');
        F(sx - 0.3, G - 30.6, 2.2, 0.6, SN);
        for (const [txt, y, d] of [
          ['FLOHMARKT', G - 28, -1],
          ['KARAOKE', G - 23, 1],
          ['SCHAUKEL', G - 18, 1],
        ]) {
          const w = txtW(txt, 0.5) + 3,
            x0 = d > 0 ? sx + 1.6 : sx - w;
          P(
            d > 0
              ? [x0, y, x0 + w, y, x0 + w + 2.2, y + 1.9, x0 + w, y + 3.8, x0, y + 3.8]
              : [x0 + w, y, x0, y, x0 - 2.2, y + 1.9, x0, y + 3.8, x0 + w, y + 3.8],
            '#7a5a3a',
          );
          F(x0 - (d < 0 ? 1 : 0), y + 3.3, w + 1, 0.5, '#4a3020');
          pxText(g, txt, x0 + 1.5, y + 0.8, '#f4eee0', 0.5);
          F(x0, y - 0.5, w, 0.6, SN);
        }
      }
      // the dealer in old things
      {
        const dx = 48;
        F(dx + 2, G - 24, 1, 24, '#3a3a50');
        F(dx + 45, G - 24, 1, 24, '#3a3a50');
        P([dx - 1, G - 24, dx + 24, G - 31, dx + 49, G - 24], '#e9e3d3');
        P([dx - 1, G - 24, dx + 24, G - 31, dx + 12, G - 24], '#d4cebe');
        for (let i = 0; i < 13; i++) {
          g.fillStyle = '#e9e3d3';
          g.beginPath();
          g.arc(dx + i * 4, G - 24, 2, 0, Math.PI);
          g.fill();
        }
        g.strokeStyle = SN;
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(dx - 1, G - 24.6);
        g.lineTo(dx + 24, G - 31.6);
        g.lineTo(dx + 49, G - 24.6);
        g.stroke();
        const lg = g.createRadialGradient(dx + 15, G - 13, 1, dx + 15, G - 13, 18);
        lg.addColorStop(0, 'rgba(255,205,130,.45)');
        lg.addColorStop(1, 'rgba(255,205,130,0)');
        g.fillStyle = lg;
        g.fillRect(dx - 3, G - 31, 36, 31);
        // a rail of coats, a mirror
        F(dx + 4, G - 21, 9, 0.6, '#8a8cab');
        F(dx + 4, G - 21, 0.6, 21, '#8a8cab');
        F(dx + 12.4, G - 21, 0.6, 21, '#8a8cab');
        for (let i = 0; i < 3; i++)
          P(
            [
              dx + 5 + i * 2.6,
              G - 20.4,
              dx + 7.4 + i * 2.6,
              G - 20.4,
              dx + 8 + i * 2.6,
              G - 12,
              dx + 4.4 + i * 2.6,
              G - 12,
            ],
            ['#6a4a2a', '#3a4a6a', '#7a2a3a'][i],
          );
        F(dx + 38, G - 17, 5, 9, '#6a4a2a');
        F(dx + 38.6, G - 16.4, 3.8, 7.8, '#8aa0d0');
        F(dx + 39, G - 16, 1, 6, 'rgba(255,255,255,.5)');
        // the table: a lamp lit, a typewriter, cups, a globe; records in a crate below
        F(dx + 14, G - 9, 24, 1.2, '#7a5a3a');
        F(dx + 14, G - 7.8, 24, 4, '#5a2a3a');
        for (let i = dx + 14.5; i < dx + 38; i += 1.6) F(i, G - 4, 0.8, 0.8, '#e9c070');
        F(dx + 15, G - 4, 1, 4, '#3a2418');
        F(dx + 36, G - 4, 1, 4, '#3a2418');
        F(dx + 16.5, G - 13, 0.6, 4, '#c8a050');
        P([dx + 14.6, G - 13, dx + 15.6, G - 16, dx + 18, G - 16, dx + 19, G - 13], '#ffcf8a');
        F(dx + 15.6, G - 9.6, 2.4, 0.6, '#c8a050');
        F(dx + 21, G - 11.5, 5, 2.5, '#3a3a50');
        F(dx + 21.5, G - 12.6, 4, 1.2, '#2a2a3a');
        F(dx + 22, G - 11, 3, 0.4, '#e9e3d3');
        F(dx + 23, G - 13.2, 2, 0.6, '#f4eee0');
        for (let i = 0; i < 2; i++) {
          F(dx + 28 + i * 2.6, G - 10.4, 1.6, 1.4, '#f4eee0');
          F(dx + 29.6 + i * 2.6, G - 10, 0.5, 0.7, '#f4eee0');
        }
        g.fillStyle = '#3a7ab8';
        g.beginPath();
        g.arc(dx + 34.5, G - 11.8, 1.8, 0, 7);
        g.fill();
        F(dx + 33.6, G - 12.6, 1.6, 1, '#5aa04a');
        F(dx + 34.2, G - 10, 0.6, 1, '#8a6a3a');
        F(dx + 33, G - 9.6, 3, 0.6, '#8a6a3a');
        F(dx + 18, G - 3.5, 10, 3.5, '#6a4a2a');
        for (let i = 0; i < 12; i++)
          F(
            dx + 18.4 + i * 0.8,
            G - 4.5,
            0.5,
            1.2,
            ['#d8343a', '#f4eee0', '#14141e', '#ffd25f'][i % 4],
          );
        // the dealer in a folding chair under a blanket, a thermos
        F(dx + 40, G - 6, 0.6, 6, '#6a6c8a');
        F(dx + 44, G - 6, 0.6, 6, '#6a6c8a');
        F(dx + 39.5, G - 7, 6, 1, '#2a4a6a');
        F(dx + 40, G - 14, 5, 7.5, '#7a3a3a');
        for (let i = 0; i < 3; i++) F(dx + 40, G - 12.5 + i * 2.5, 5, 0.6, '#c8a050');
        F(dx + 40.8, G - 17, 2.8, 3, '#e8b177');
        F(dx + 40.5, G - 18, 3.4, 1.4, '#3a5a3a');
        F(dx + 46, G - 4, 1.6, 4, '#6a7a9a');
        F(dx + 46, G - 4.6, 1.6, 0.6, '#d8343a');
      }
      // the graffiti on the wall
      {
        const wx = 104,
          ww = 158,
          wt = G - 22,
          INK = '#14163a',
          piece = (txt, px, py, p, c0, c1, ex) => {
            const tw = txtW(txt, p);
            for (let d = 1; d <= 2.5; d += 0.5) pxText(g, txt, px + d, py + d, INK, p);
            pxText(g, txt, px + 1, py + 1, ex, p);
            for (const [dx, dy] of [
              [-0.8, 0],
              [0.8, 0],
              [0, -0.8],
              [0, 0.8],
            ])
              pxText(g, txt, px + dx, py + dy, INK, p);
            pxText(g, txt, px, py, c0, p);
            g.save();
            g.beginPath();
            g.rect(px - 1, py + p * 2.5, tw + 2, p * 3);
            g.clip();
            pxText(g, txt, px, py, c1, p);
            g.restore();
            for (let i = 0; i < txt.length; i++)
              F(px + i * p * 4 + p * 0.3, py + p * 0.3, p * 0.5, p * 0.4, '#ffffff');
          };
        F(wx, wt, ww, 22, '#8a889e');
        g.save();
        g.beginPath();
        g.rect(wx, wt, ww, 22);
        g.clip();
        for (let i = 0; i < 12; i++)
          F(
            wx - 8 + rnd() * ww,
            wt + rnd() * 14,
            14 + rnd() * 20,
            6 + rnd() * 10,
            [
              'rgba(160,127,192,.5)',
              'rgba(95,211,255,.35)',
              'rgba(255,95,162,.35)',
              'rgba(182,255,95,.3)',
              'rgba(240,127,29,.35)',
            ][i % 5],
          );
        // the piece and the dog's face beside it
        piece('RUDI', wx + 6, wt + 5, 2.2, '#ffd25f', '#f07f1d', '#d8343a');
        {
          const cx = wx + 54,
            cy = wt + 11;
          g.fillStyle = INK;
          g.beginPath();
          g.ellipse(cx, cy, 7.4, 6.6, 0, 0, 7);
          g.fill();
          for (const s of [-1, 1]) {
            P(
              [
                cx + s * 4,
                cy - 5,
                cx + s * 9.5,
                cy - 3,
                cx + s * 8.5,
                cy + 4,
                cx + s * 5.5,
                cy + 2,
              ],
              INK,
            );
            P(
              [
                cx + s * 4.6,
                cy - 4.2,
                cx + s * 8.6,
                cy - 2.6,
                cx + s * 7.8,
                cy + 2.8,
                cx + s * 5.6,
                cy + 1,
              ],
              '#a05a2a',
            );
          }
          g.fillStyle = '#d88a3a';
          g.beginPath();
          g.ellipse(cx, cy, 6.4, 5.8, 0, 0, 7);
          g.fill();
          g.fillStyle = '#f4eee0';
          g.beginPath();
          g.ellipse(cx, cy + 2.6, 3.4, 2.4, 0, 0, 7);
          g.fill();
          F(cx - 3.2, cy - 2.2, 1.8, 2, INK);
          F(cx + 1.4, cy - 2.2, 1.8, 2, INK);
          F(cx - 2.8, cy - 2, 0.6, 0.6, '#ffffff');
          F(cx + 1.8, cy - 2, 0.6, 0.6, '#ffffff');
          F(cx - 1.2, cy + 0.6, 2.4, 1.4, INK);
          F(cx - 0.6, cy + 3.4, 1.4, 2.2, '#ff5fa2');
          F(cx - 2, cy + 3, 4, 0.5, INK);
          F(cx - 4, cy - 5.4, 2, 0.6, 'rgba(255,255,255,.6)');
        }
        piece('BERLIN', wx + 68, wt + 8, 1.4, '#5fd3ff', '#2a6ab8', '#ff5fa2');
        P([wx + 101, wt + 8, wx + 106, wt + 6, wx + 104, wt + 11], '#ff5fa2');
        P([wx + 66, wt + 15, wx + 62, wt + 18, wx + 67, wt + 18.5], '#5fd3ff');
        // a fresh one, only sketched in outline and half filled, then tags and drips everywhere
        {
          const px = wx + 113,
            py = wt + 5;
          for (const [dx, dy] of [
            [-0.7, 0],
            [0.7, 0],
            [0, -0.7],
            [0, 0.7],
          ])
            pxText(g, 'MP', px + dx, py + dy, '#b6ff5f', 2.2);
          pxText(g, 'MP', px, py, '#8a889e', 2.2);
          g.save();
          g.beginPath();
          g.rect(px - 1, py - 1, 10, 13);
          g.clip();
          pxText(g, 'MP', px, py, '#b6ff5f', 2.2);
          g.restore();
        }
        for (let i = 0; i < 14; i++) {
          const tx = wx + rnd() * (ww - 12),
            ty = wt + 15 + rnd() * 5,
            c = ['#14163a', '#f4eee0', '#d8343a', '#a07fc0', '#14163a'][i % 5];
          g.strokeStyle = c;
          g.lineWidth = 0.6;
          g.beginPath();
          g.moveTo(tx, ty);
          for (let q = 1; q < 6; q++) g.lineTo(tx + q * 1.6, ty + Math.sin(q * 1.9 + i) * 1.6);
          g.stroke();
        }
        for (let i = 0; i < 22; i++)
          F(
            wx + rnd() * ww,
            wt + 3 + rnd() * 14,
            0.5,
            1 + rnd() * 3.5,
            ['#ffd25f', '#5fd3ff', '#ff5fa2', '#b6ff5f', '#14163a'][i % 5],
          );
        // the slabs, light from above
        const cg = g.createLinearGradient(0, wt, 0, G);
        cg.addColorStop(0, 'rgba(255,255,255,.07)');
        cg.addColorStop(1, 'rgba(10,10,40,.22)');
        g.fillStyle = cg;
        g.fillRect(wx, wt, ww, 22);
        for (let i = wx + 12; i < wx + ww; i += 12) {
          F(i, wt, 0.7, 22, 'rgba(0,0,0,.28)');
          F(i + 0.7, wt, 0.4, 22, 'rgba(255,255,255,.08)');
        }
        g.restore();
        F(wx - 1, wt - 1.5, ww + 2, 2, '#6a6c8a');
        F(wx - 1, wt + 0.5, ww + 2, 0.5, '#4e5072');
        snowLine(g, wx - 1, wt - 2.5, ww + 2);
        for (let i = wx; i < wx + ww; i += 3) if (rnd() < 0.6) F(i, G - 1 - rnd() * 1.5, 3, 2, SN);
        // the sprayer on a ladder, the crate of cans
        const lx = wx + 136;
        g.strokeStyle = '#8a8cab';
        g.lineWidth = 0.7;
        g.beginPath();
        g.moveTo(lx - 3, G);
        g.lineTo(lx, G - 9);
        g.lineTo(lx + 3, G);
        g.stroke();
        for (let y = G - 3; y > G - 9; y -= 2.8)
          F(lx - 2 + (G - y) * 0.22, y, 4 - (G - y) * 0.44, 0.5, '#8a8cab');
        F(lx - 1.6, G - 14, 1.1, 5, '#1c1b3e');
        F(lx + 0.6, G - 14, 1.1, 5, '#1c1b3e');
        P([lx - 2.2, G - 13.6, lx + 2.4, G - 13.6, lx + 2, G - 21, lx - 1.8, G - 21], '#2f5a46');
        F(lx - 1.4, G - 23.6, 3, 3, '#1f3a2e');
        F(lx - 1.6, G - 24, 3.4, 1, '#1f3a2e');
        F(lx - 1.2, G - 24.4, 2.6, 0.5, SN);
        F(lx + 1.6, G - 23.5, 0.9, 3.5, '#2f5a46');
        F(lx + 1.5, G - 25, 1.1, 1.6, '#b6ff5f');
        const mg = g.createRadialGradient(lx - 5, wt + 7, 0.5, lx - 5, wt + 7, 7);
        mg.addColorStop(0, 'rgba(182,255,95,.5)');
        mg.addColorStop(1, 'rgba(182,255,95,0)');
        g.fillStyle = mg;
        g.fillRect(lx - 12, wt, 14, 14);
        F(lx + 6, G - 3.5, 8, 3.5, '#6a4a2a');
        for (let i = 0; i < 4; i++) {
          F(lx + 6.5 + i * 1.9, G - 5.2, 1.4, 2, '#8a8cab');
          F(lx + 6.5 + i * 1.9, G - 5.6, 1.4, 0.6, ['#ff5fa2', '#5fd3ff', '#ffd25f', '#b6ff5f'][i]);
        }
        F(lx - 8, G - 1.5, 1.4, 1.5, '#8a8cab');
        F(lx - 8, G - 1.9, 1.4, 0.5, '#d8343a');
      }
      // the fire barrel and two people warming their hands
      {
        const fx = fireX - 4.5,
          fg = g.createRadialGradient(fx + 4.5, G - 12, 1, fx + 4.5, G - 12, 26);
        fg.addColorStop(0, 'rgba(255,150,60,.6)');
        fg.addColorStop(1, 'rgba(255,150,60,0)');
        g.fillStyle = fg;
        g.fillRect(fx - 22, G - 38, 54, 38);
        F(fx, G - 10, 9, 10, '#3a3040');
        F(fx, G - 10, 1.5, 10, '#4a4050');
        F(fx + 7.5, G - 10, 1.5, 10, '#2a2030');
        F(fx, G - 8, 9, 0.75, '#5a4a50');
        F(fx, G - 3, 9, 0.75, '#5a4a50');
        for (const [hx, hyy] of [
          [2, -6.5],
          [5.5, -5.5],
          [3.5, -2],
          [6.5, -1.6],
        ])
          F(fx + hx, G + hyy, 1, 0.8, '#ff9a3a');
        F(fx + 2, G - 7, 2, 1.5, 'rgba(120,60,40,.6)');
        F(fx + 1, G - 10.5, 7, 1, '#ff7a2a');
        pers(fx - 9, '#3a4a6a', '#d8343a', '#ffd25f');
        F(fx - 5.6, G - 10.6, 4.4, 0.9, '#3a4a6a');
        F(fx - 1.6, G - 10.8, 1.2, 1.1, '#e8b177');
        pers(fx + 12, '#6a3a2a', '#2a2a50', '#5fd3ff');
        F(fx + 9.8, G - 10.6, 3, 0.9, '#6a3a2a');
        F(fx + 9, G - 10.8, 1.2, 1.1, '#e8b177');
      }
      // the busker: guitar, open case with coins, a little amp
      {
        const bxp = 300;
        F(bxp, G - 6, 6, 6, '#2a2a3a');
        F(bxp + 0.6, G - 5.4, 4.8, 3.6, '#4a4a5e');
        for (let i = 0; i < 3; i++) F(bxp + 1, G - 5 + i * 1.2, 4, 0.4, '#2a2a3a');
        F(bxp + 4.4, G - 1.4, 0.8, 0.8, '#ff4a3a');
        F(bxp, G - 6.5, 6, 0.6, SN);
        pers(bxp + 8, '#4a2a5a', '#ffd25f', '#d8343a');
        g.fillStyle = '#c87a3a';
        g.beginPath();
        g.ellipse(bxp + 10.6, G - 7.4, 2.4, 1.8, -0.5, 0, 7);
        g.fill();
        g.fillStyle = '#3a2418';
        g.beginPath();
        g.arc(bxp + 10.6, G - 7.6, 0.6, 0, 7);
        g.fill();
        g.strokeStyle = '#5a3a2a';
        g.lineWidth = 0.7;
        g.beginPath();
        g.moveTo(bxp + 11.5, G - 8.4);
        g.lineTo(bxp + 16, G - 12.5);
        g.stroke();
        F(bxp + 15.6, G - 13.4, 1.2, 1.4, '#3a2418');
        F(bxp + 11.6, G - 10, 2.6, 0.9, '#4a2a5a');
        F(bxp + 14, G - 11.4, 1.2, 1.1, '#e8b177');
        F(bxp + 17, G - 1.8, 11, 1.8, '#3a2418');
        F(bxp + 17.5, G - 1.6, 10, 1.2, '#8a2a3a');
        for (let i = 0; i < 6; i++)
          F(bxp + 18.5 + i * 1.5, G - 1.4 + (i % 2) * 0.4, 0.7, 0.5, '#ffd25f');
        P([bxp + 17, G - 1.8, bxp + 18, G - 7, bxp + 28, G - 7, bxp + 28, G - 1.8], '#2a1a10');
        F(bxp + 18.5, G - 6.5, 9, 0.5, '#8a2a3a');
      }
      // the bench in the snow, trees with lights
      F(338, G - 6, 20, 1.5, '#5a3a2a');
      F(338, G - 10.5, 20, 1.5, '#5a3a2a');
      F(338, G - 8, 20, 1, '#5a3a2a');
      F(339, G - 4.5, 1.5, 4.5, '#2a2a3a');
      F(355.5, G - 4.5, 1.5, 4.5, '#2a2a3a');
      F(339, G - 10, 1, 4, '#2a2a3a');
      F(356, G - 10, 1, 4, '#2a2a3a');
      F(338, G - 6.6, 20, 0.7, SN);
      F(338, G - 11.1, 20, 0.7, SN);
      F(341, G - 7.4, 6, 1.4, SN);
      lightTree(g, 370, 34, 40);
      for (const p of [40, 330]) gasLamp(g, p, LY);
    });
  // the ground: the old patrol road of perforated concrete slabs, the holes full of snow, cracks;
  // trodden snow with footprints and paw prints beside it; in portrait the snowy lawn below with
  // sledge tracks
  const gnd = layer(64, H - G, (g, w, h) => {
    const { F } = pen(g),
      sw = port ? 26 : h,
      ph = Math.min(14, sw - 5);
    F(0, 0, w, sw, '#5a5470');
    for (let k = 0; k < 2; k++) {
      const x0 = k * 32;
      F(x0 + 0.5, 1, 31, ph, '#7c7894');
      F(x0 + 0.5, 1, 31, 0.6, '#8e89a6');
      F(x0 + 0.5, ph + 0.4, 31, 0.6, '#4a465e');
      F(x0 + 0.5, 1, 0.5, ph, '#8e89a6');
      for (let r = 0; r < 3; r++)
        for (let c = 0; c < 6; c++) {
          const hx = x0 + 2.5 + c * 5,
            hyy = 2.5 + r * ((ph - 2) / 3);
          F(hx + 0.3, hyy, 2.4, 1.8, '#4a4662');
          if (rnd() < 0.8) F(hx + 0.3, hyy + 0.4 + rnd() * 0.6, 2.4, 1.2, '#dfe4f6');
        }
      for (let i = 0; i < 30; i++)
        F(x0 + 1 + rnd() * 29, 1 + rnd() * ph, 0.5, 0.5, rnd() < 0.5 ? '#8a86a2' : '#605c78');
      g.strokeStyle = '#4a465e';
      g.lineWidth = 0.4;
      g.beginPath();
      g.moveTo(x0 + 6 + rnd() * 20, 1);
      g.lineTo(x0 + 8 + rnd() * 16, ph * 0.5);
      g.lineTo(x0 + 6 + rnd() * 20, ph);
      g.stroke();
    }
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.75) F(i, 0, 1, 1, SN);
      if (rnd() < 0.3) F(i, 1 + ((rnd() * 2) | 0), 1, 1, SN);
      if (rnd() < 0.5) F(i, ph + 1 + ((rnd() * 2) | 0), 1, 1, SN);
    }
    const sy0 = ph + 1.5;
    if (sw - sy0 > 2) {
      F(0, sy0, w, sw - sy0, '#b8bfe0');
      for (let i = 0; i < 40; i++)
        F(rnd() * w, sy0 + rnd() * (sw - sy0), 1, 0.5, rnd() < 0.5 ? '#9aa2cc' : SN);
      for (let i = 0; i < 4; i++) {
        const fx = 6 + i * 15,
          fy = sy0 + 1.5 + (i % 2) * 2;
        F(fx, fy, 1.4, 0.8, 'rgba(60,60,110,.4)');
        F(fx + 0.2, fy + 1, 1, 0.6, 'rgba(60,60,110,.4)');
      }
      for (let i = 0; i < 3; i++) {
        const fx = 12 + i * 20,
          fy = sy0 + 2.5 + (i % 2) * 1.5;
        F(fx, fy, 1, 0.8, 'rgba(60,60,110,.45)');
        for (let k = 0; k < 3; k++)
          F(fx - 0.6 + k * 0.8, fy - 0.8, 0.5, 0.5, 'rgba(60,60,110,.45)');
      }
    }
    if (port) {
      const fg = g.createLinearGradient(0, sw, 0, h);
      fg.addColorStop(0, '#c8cee8');
      fg.addColorStop(1, '#8a92bc');
      g.fillStyle = fg;
      g.fillRect(0, sw, w, h - sw);
      for (let i = 0; i < 60; i++)
        F(
          (rnd() * w) | 0,
          (sw + 1 + rnd() * (h - sw - 2)) | 0,
          1,
          rnd() < 0.5 ? 2 : 1,
          rnd() < 0.5 ? '#6a72a0' : '#eef2ff',
        );
      for (const ty of [sw + 14, sw + 40]) {
        F(0, ty, w, 0.5, 'rgba(90,96,150,.5)');
        F(0, ty + 1.6, w, 0.5, 'rgba(90,96,150,.5)');
      }
      for (let i = 0; i < 4; i++)
        F(8 + i * 16, sw + 26 + (i % 2) * 2, 1.4, 0.8, 'rgba(60,60,110,.4)');
    }
  });
  return {
    far,
    mid,
    near,
    gnd,
    blinks: bl,
    lamps: [40, 330],
    lampY: G - 40,
    dNear: (off) =>
      nearEach(off, 0.6, 384, [[fireX]], (sx) => {
        for (let i = 0; i < 7; i++) {
          const a = (t * 1.6 + i / 7) % 1,
            fx = sx + Math.sin(i * 2.3 + t * 7) * 2.2 * (1 - a);
          x.globalAlpha = 1 - a;
          rect(fx - 1, G - 11 - a * 9, 2 * (1 - a) + 0.5, 2, a < 0.4 ? '#ffd25f' : '#ff6a2a');
        }
        x.globalAlpha = 1;
        if (((t * 9) | 0) % 5 === 0)
          rect(sx + Math.sin(t * 13) * 3, G - 22 - ((t * 20) % 8), 0.5, 0.5, '#ffd27a');
      }),
    wins,
    dyn,
    neon,
    chim,
    walk: 5,
  };
}
