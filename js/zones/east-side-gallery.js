/*
 * Rudi Runs – zone 7/14 (ZN[6]): East Side Gallery – the painted wall along the Spree.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
function* zEsg(port) {
  const bl = [],
    wins = [],
    dyn = [],
    neon = [],
    chim = [],
    // a window lit warm or cool by chance p, else dark
    lit = (p) => (rnd() < p ? (rnd() < 0.7 ? '#e0b060' : '#8aa0e0') : '#2a2660');
  // across the Spree: the city with the Fernsehturm, the Oberbaumbrücke with its two towers and
  // the U-Bahn deck, the Molecule Man standing in the river, the Treptowers with a blinking
  // light; the water with the lights mirrored in it
  const far = layer(640, H, (g) => {
    const { F, P } = pen(g),
      CC = '#3a3274',
      HL = '#4e4694';
    skyline(g, 640, G, G * 0.1, G * 0.24, FC);
    bl.push(tower(g, 90, (G * 0.6) | 0, FC));
    // the water
    F(0, G - 5, 640, 5, '#1c1a4a');
    for (let i = 0; i < 90; i++)
      F(
        rnd() * 640,
        G - 4.5 + rnd() * 4,
        1 + rnd() * 3,
        0.5,
        ['rgba(255,210,122,.4)', 'rgba(154,208,255,.35)', 'rgba(255,106,168,.3)'][i % 3],
      );
    // the Oberbaumbrücke
    {
      const b0 = 214,
        bw = 92,
        by = G - 14;
      F(b0, by, bw, 9, CC);
      for (let k = 0; k < 7; k++) {
        g.fillStyle = '#1c1a4a';
        g.beginPath();
        g.ellipse(b0 + 6.5 + k * 13, G - 5, 5, 6, 0, Math.PI, 0);
        g.fill();
      }
      F(b0, by - 1, bw, 1, HL);
      F(b0, by - 1.5, bw, 0.5, SN);
      for (let k = b0 + 3; k < b0 + bw; k += 6) F(k, by - 3, 0.6, 2, HL);
      F(b0, by - 4, bw, 1, '#2e2868');
      for (const tx of [b0 + 38, b0 + 50]) {
        F(tx, by - 18, 6, 18, CC);
        F(tx, by - 18, 1, 18, HL);
        for (let k = 0; k < 3; k++) F(tx + k * 2.2, by - 20, 1.2, 2, CC);
        P([tx - 0.5, by - 20, tx + 3, by - 26, tx + 6.5, by - 20], '#2e2868');
        F(tx + 2, by - 15, 2, 3, lit(0.6));
        F(tx + 2, by - 9, 2, 3, lit(0.6));
        F(tx + 1, by - 26.5, 4, 0.5, SN);
      }
      for (let k = b0 + 4; k < b0 + bw; k += 8) F(k, by - 0.5, 1, 1, '#ffd27a');
      for (let k = b0 + 4; k < b0 + bw; k += 8) F(k, G - 3.5, 1, 2.5, 'rgba(255,210,122,.35)');
    }
    // the Molecule Man: three figures of aluminium in the river, full of holes, leaning together
    {
      const mx = 392,
        mh = (G * 0.36) | 0;
      for (let k = 0; k < 3; k++) {
        const fx = mx + k * 9 - 9,
          lean = (k - 1) * 3;
        g.save();
        g.translate(fx, G - 2);
        g.transform(1, 0, lean / mh, 1, 0, 0);
        F(-3.5, -mh * 0.45, 3, mh * 0.45, '#8a8cb8');
        F(1, -mh * 0.45, 3, mh * 0.45, '#8a8cb8');
        F(-3.5, -mh, 7.5, mh * 0.58, '#8a8cb8');
        g.fillStyle = '#8a8cb8';
        g.beginPath();
        g.arc(0.25, -mh - 3, 3.5, 0, 7);
        g.fill();
        for (let i = 0; i < 9; i++)
          F(-2.5 + (i % 3) * 2, -mh + 3 + ((i / 3) | 0) * 7, 1.5, 2.5, '#2e2a62');
        F(-2.5, -mh * 0.35, 1.5, 3, '#2e2a62');
        F(2, -mh * 0.3, 1.5, 3, '#2e2a62');
        F(-3.5, -mh, 1, mh, '#c8cce8');
        F(-0.5, -mh - 5.5, 2, 1, '#2e2a62');
        g.restore();
        F(fx - 3, G - 3.5, 8, 0.5, 'rgba(200,204,232,.35)');
        F(fx - 2, G - 2, 6, 0.5, 'rgba(200,204,232,.25)');
        F(fx - 3.5 + lean, G - mh - 6.6, 3, 0.6, SN);
      }
    }
    // the Treptowers
    {
      const tx = 520,
        th = (G * 0.62) | 0;
      F(tx - 16, G - th * 0.45, 54, th * 0.45, '#34306c');
      for (let y = G - th * 0.45 + 3; y < G - 6; y += 3.5)
        for (let xx = tx - 14; xx < tx + 36; xx += 3)
          F(xx, y, 2, 1.5, rnd() < 0.3 ? '#e0b060' : '#3e3a7a');
      F(tx, G - th, 22, th, '#3a3478');
      F(tx, G - th, 1, th, HL);
      for (let y = G - th + 4; y < G - 3; y += 3)
        for (let xx = tx + 2; xx < tx + 20; xx += 3)
          F(xx, y, 2, 1.5, rnd() < 0.3 ? '#9ad0ff' : '#433e80');
      F(tx - 1, G - th - 3, 24, 3, '#2e2868');
      F(tx + 4, G - th - 2, 14, 1, '#9ad0ff');
      F(tx + 10, G - th - 11, 1, 8, '#34306c');
      bl.push([tx + 10, G - th - 12]);
      F(tx - 1, G - th - 3.5, 24, 0.5, SN);
    }
    haze(g, 640);
  });
  yield;
  // behind the wall: two tower blocks with balconies, stars and candle arches in their windows,
  // the club in red brick with its neon sign, steam from its chimney and lights on its roof,
  // a new glass tower, bare trees, the arena with its LED band and its screen; then the wall: a
  // row of concrete segments under the rounded top, each painted, tagged and chipped, a gap
  // that looks through to the river and the lights on the far bank; people taking pictures
  const mid = layer(480, H, (g) => {
    const { F, P } = pen(g),
      wh = Math.min(34, Math.max(26, G * 0.2)) | 0,
      wt = G - wh,
      fig = (fx, coat, cap, ph) => {
        F(fx, G - 3.5, 0.8, 3.5, '#1c1b3e');
        F(fx + 1.4, G - 3.5, 0.8, 3.5, '#1c1b3e');
        F(fx - 0.2, G - 8.5, 2.6, 5.5, coat);
        F(fx - 0.2, G - 8.8, 2.6, 0.8, cap);
        F(fx + 0.3, G - 10.5, 1.6, 1.8, '#e8b177');
        F(fx + 0.1, G - 11.2, 2, 0.9, cap);
        if (ph) {
          F(fx + 2.4, G - 10, 0.6, 2.5, coat);
          F(fx + 2.3, G - 12, 1.2, 1.6, '#cfe8ff');
        }
      };
    // the tower blocks
    for (const [x0, bw, bh, col] of [
      [4, 46, Math.min(G * 0.62, 120), '#2e2c60'],
      [56, 40, Math.min(G * 0.5, 96), '#34305e'],
    ]) {
      const top = (G - bh) | 0;
      F(x0, top, bw, bh, col);
      for (let wy = top + 5; wy < wt - 6; wy += 10)
        for (let wx = x0 + 4; wx <= x0 + bw - 8; wx += 8) {
          const on = rnd() < 0.45;
          // not those whose foot the top of the wall and its snow hide
          win47(g, wx, wy, on, wy + 7 <= wt - 4 ? wins : null, rnd() < 0.4);
          F(wx - 1.5, wy + 8, 7, 1, '#4a4a80');
          F(wx - 1.5, wy + 6, 0.5, 2, '#6a6aa0');
          F(wx + 5, wy + 6, 0.5, 2, '#6a6aa0');
          F(wx - 1.5, wy + 6, 7, 0.4, '#6a6aa0');
          if (on && rnd() < 0.25) {
            const sp = starPts(wx + 2, wy + 2.5, 1.6, 0.7);
            P(sp, '#fff2c0');
          } else if (on && rnd() < 0.25)
            for (let k = 0; k < 5; k++)
              F(
                wx + 0.3 + k * 0.8,
                wy + 5.5 - Math.sin((k / 4) * Math.PI) * 1.5,
                0.4,
                0.6,
                '#fff2c0',
              );
          F(wx - 1.5, wy + 7.6, 7, 0.4, SN);
        }
      F(x0 + 6, top - 5, 8, 5, col);
      F(x0 + bw - 12, top - 8, 1, 8, '#8a8cab');
      F(x0 + bw - 15, top - 6, 7, 0.5, '#8a8cab');
      snowLine(g, x0 - 1, top - 1, bw + 2);
      snowLine(g, x0 + 6, top - 6, 8);
      bodyShade(g, x0, top, bw, bh);
    }
    // the club
    {
      const cx = 110,
        cw = 66,
        ct = (G - Math.min(G * 0.34, 64)) | 0;
      F(cx, ct, cw, G - ct, '#4a2a3a');
      for (let y = ct + 2; y < G; y += 3) {
        F(cx, y, cw, 0.5, '#3a2030');
        for (let xx = cx + (((y - ct) / 3) % 2 ? 2 : 0); xx < cx + cw; xx += 4)
          F(xx, y, 0.5, 3, '#3a2030');
      }
      for (let wx = cx + 5; wx < cx + cw - 5; wx += 10) {
        g.fillStyle = '#1a1028';
        g.fillRect(wx, ct + 7, 6, 10);
        g.beginPath();
        g.arc(wx + 3, ct + 7, 3, Math.PI, 0);
        g.fill();
        const c = rnd() < 0.6 ? (rnd() < 0.5 ? '#ff6aa8' : '#9a6aff') : '#2a1a3a';
        g.fillStyle = c;
        g.fillRect(wx + 1, ct + 8, 4, 8);
        g.beginPath();
        g.arc(wx + 3, ct + 8, 2, Math.PI, 0);
        g.fill();
        F(wx - 0.5, ct + 17, 7, 1, '#6a3a4a');
      }
      F(cx + 18, ct - 9, 30, 8, '#140818');
      pxText(
        g,
        'CLUB',
        cx + 33 - txtW('CLUB', 1) / 2,
        ct - 7.5,
        '#ff6aa8',
        1,
        'rgba(255,90,160,.35)',
      );
      neon.push([cx + 18, ct - 9, 30, 8]);
      F(cx + 22, ct - 1, 1, 1, '#5a3a4a');
      F(cx + 43, ct - 1, 1, 1, '#5a3a4a');
      F(cx + 52, ct - 16, 5, 16, '#5a3a2a');
      F(cx + 51.5, ct - 17, 6, 1.5, '#6a4a3a');
      chim.push([cx + 54.5, ct - 17]);
      for (let k = 0; k < 9; k++)
        F(
          cx + 2 + k * 2,
          ct - 2.5 + Math.sin(k * 0.8) * 0.8,
          0.8,
          0.8,
          ['#ffd25f', '#ff5fa2', '#5fd3ff'][k % 3],
        );
      snowLine(g, cx - 1, ct - 1, cw + 2);
      bodyShade(g, cx, ct, cw, G - ct);
    }
    // the glass tower
    {
      const gx = 196,
        gw = 38,
        gt = (G - Math.min(G * 0.72, 132)) | 0;
      F(gx, gt, gw, G - gt, '#262c5e');
      const gg = g.createLinearGradient(gx, 0, gx + gw, 0);
      gg.addColorStop(0, 'rgba(154,208,255,.18)');
      gg.addColorStop(0.4, 'rgba(154,208,255,.04)');
      gg.addColorStop(1, 'rgba(0,0,0,.3)');
      g.fillStyle = gg;
      g.fillRect(gx, gt, gw, G - gt);
      for (let y = gt + 4; y < wt; y += 6) {
        for (let xx = gx + 2; xx < gx + gw - 3; xx += 6) {
          const k = rnd();
          F(xx, y, 5, 4, k < 0.25 ? '#e0b060' : k < 0.4 ? '#8aa0e0' : '#30386e');
        }
        F(gx - 1, y + 4.5, gw + 2, 1, '#c8cce8');
        F(gx - 1, y + 5.5, gw + 2, 0.4, 'rgba(0,0,0,.3)');
      }
      F(gx + 4, gt - 6, gw - 8, 6, '#1c2048');
      F(gx + 6, gt - 4, gw - 12, 1, '#9ad0ff');
      F(gx + gw / 2, gt - 14, 0.8, 8, '#8a8cab');
      dyn.push(['beacon', gx + gw / 2, gt - 15]);
      snowLine(g, gx + 3, gt - 7, gw - 6);
      bodyShade(g, gx, gt, gw, G - gt);
    }
    // the arena
    {
      const ax = 300,
        aw = 172,
        at = (G - Math.min(G * 0.44, 84)) | 0;
      F(ax, at, aw, G - at, '#1c2046');
      g.fillStyle = '#242a58';
      g.beginPath();
      g.ellipse(ax + aw / 2, at, aw / 2 + 2, 7, 0, Math.PI, 0);
      g.fill();
      F(ax, at - 0.5, aw, 0.5, '#5a6ab0');
      for (let i = ax + 4; i < ax + aw; i += 8) F(i, at + 12, 0.75, G - at - 12, '#2e3668');
      for (let y = at + 16; y < G; y += 6) F(ax, y, aw, 0.5, '#2e3668');
      for (let y = at + 18; y < G - 4; y += 6)
        for (let xx = ax + 6; xx < ax + aw - 4; xx += 8)
          if (rnd() < 0.3)
            F(xx, y, 5, 3, rnd() < 0.5 ? 'rgba(160,200,255,.5)' : 'rgba(255,210,140,.45)');
      F(ax - 2, at, aw + 4, 12, '#0e1028');
      dyn.push(['led', ax, at + 1, aw, 10]);
      F(ax - 2, at - 1, aw + 4, 1, '#e8ecff');
      // the screen on its front
      {
        const sx = ax + 112,
          sy = at + 15,
          sg = g.createLinearGradient(sx, sy, sx + 40, sy + 14);
        sg.addColorStop(0, '#ff5fa2');
        sg.addColorStop(0.5, '#7a3ab8');
        sg.addColorStop(1, '#3ac8ff');
        F(sx - 1, sy - 1, 42, 16, '#0a0a1a');
        g.fillStyle = sg;
        g.fillRect(sx, sy, 40, 14);
        for (let k = 0; k < 5; k++)
          F(sx + 4 + k * 7, sy + 10 - k * 1.4, 3, 2 + k * 1.4, 'rgba(255,255,255,.35)');
        F(sx, sy, 40, 0.5, 'rgba(255,255,255,.4)');
      }
      snowLine(g, ax + 20, at - 6.5, aw - 40);
      bodyShade(g, ax, at, aw, G - at);
    }
    for (const tp of [180, 248, 262, 284]) bareTree(g, tp, 18 + rnd() * 12, wt, true);
    // the wall's murals, side by side, each in its own field
    const clip = (x0, w, fn) => {
      g.save();
      g.beginPath();
      g.rect(x0, wt, w, wh);
      g.clip();
      fn();
      g.restore();
    };
    const murals = [
      // rainbow stripes with clouds and birds
      (x0, w) =>
        clip(x0, w, () => {
          const cs = ['#d8343a', '#f07f1d', '#ffd25f', '#2f8f4a', '#2a6ab8', '#7a3ab8'];
          for (let i = -wh; i < w; i += 2)
            P(
              [x0 + i, G, x0 + i + wh, wt, x0 + i + wh + 2, wt, x0 + i + 2, G],
              cs[((i + wh) / 2) % 6],
            );
          for (const [cx, cy] of [
            [x0 + w * 0.3, wt + 7],
            [x0 + w * 0.7, wt + 14],
          ]) {
            g.fillStyle = '#f4f2ff';
            for (const [ox, r] of [
              [-4, 2.5],
              [0, 3.5],
              [4, 2.8],
            ]) {
              g.beginPath();
              g.arc(cx + ox, cy, r, 0, 7);
              g.fill();
            }
            F(cx - 6.5, cy, 13, 2.5, '#f4f2ff');
          }
          for (const [bx2, by2] of [
            [x0 + 8, wt + 18],
            [x0 + 14, wt + 21],
          ]) {
            F(bx2, by2, 1.5, 0.6, '#14163a');
            F(bx2 + 1.5, by2 - 0.6, 1.5, 0.6, '#14163a');
          }
        }),
      // a laughing sun in a blue sky
      (x0, w) =>
        clip(x0, w, () => {
          F(x0, wt, w, wh, '#5fb8f0');
          F(x0, G - 7, w, 7, '#4a9a5a');
          const cx = x0 + w / 2,
            cy = wt + wh * 0.45,
            r = wh * 0.3;
          for (let k = 0; k < 12; k++) {
            const a = (k / 12) * 6.283;
            P(
              [
                cx + Math.cos(a - 0.12) * r,
                cy + Math.sin(a - 0.12) * r,
                cx + Math.cos(a) * (r + 5),
                cy + Math.sin(a) * (r + 5),
                cx + Math.cos(a + 0.12) * r,
                cy + Math.sin(a + 0.12) * r,
              ],
              '#ffb02a',
            );
          }
          g.fillStyle = '#ffd25f';
          g.beginPath();
          g.arc(cx, cy, r, 0, 7);
          g.fill();
          F(cx - 4, cy - 3, 2, 3, '#14163a');
          F(cx + 2, cy - 3, 2, 3, '#14163a');
          F(cx - 3.5, cy - 3, 0.8, 0.8, '#ffffff');
          F(cx + 2.5, cy - 3, 0.8, 0.8, '#ffffff');
          g.strokeStyle = '#14163a';
          g.lineWidth = 1;
          g.beginPath();
          g.arc(cx, cy + 1, 4.5, 0.25, Math.PI - 0.25);
          g.stroke();
          F(cx - 7, cy + 1, 2, 1.5, '#ff5fa2');
          F(cx + 5, cy + 1, 2, 1.5, '#ff5fa2');
        }),
      // hearts on pink
      (x0, w) =>
        clip(x0, w, () => {
          F(x0, wt, w, wh, '#ff8ac0');
          for (let i = 0; i < 7; i++) {
            const hx = x0 + 4 + ((i * 13) % (w - 10)),
              hy = wt + 4 + ((i * 9) % (wh - 10)),
              sc2 = i % 3 ? 1 : 1.5,
              c = ['#d8343a', '#ffffff', '#7a1a3a'][i % 3];
            g.save();
            g.translate(hx, hy);
            g.scale(sc2, sc2);
            P(
              [
                -0.5, 1, 0.5, -0.5, 2, -0.5, 3, 0.5, 4, -0.5, 5.5, -0.5, 6.5, 1, 6, 2.5, 3, 5.5, 0,
                2.5,
              ],
              '#4a1030',
            );
            P([0, 1, 0.8, 0, 2, 0, 3, 1, 4, 0, 5.2, 0, 6, 1, 5.5, 2.2, 3, 4.8, 0.5, 2.2], c);
            F(1, 0.8, 1, 0.8, 'rgba(255,255,255,.6)');
            g.restore();
          }
        }),
      // a word in red with a blue shadow, a dove above it
      (x0, w) =>
        clip(x0, w, () => {
          F(x0, wt, w, wh, '#f2f2f2');
          const tx = ['FREIHEIT', 'FRIEDEN', 'LIEBE', 'BERLIN'][(rnd() * 4) | 0],
            p = Math.min(1.25, (w - 6) / (tx.length * 4)),
            ty = wt + wh * 0.6 - p * 2.5,
            tx0 = x0 + (w - txtW(tx, p)) / 2;
          pxText(g, tx, tx0 + 0.8, ty + 0.8, '#2a6ab8', p);
          pxText(g, tx, tx0, ty, '#d8343a', p);
          const dx = x0 + w / 2,
            dy = wt + 7;
          P(
            [
              dx - 6,
              dy,
              dx - 2,
              dy - 3,
              dx,
              dy - 1,
              dx + 3,
              dy - 1,
              dx + 6,
              dy + 1,
              dx + 2,
              dy + 2,
              dx - 2,
              dy + 1.5,
            ],
            '#a8b8d8',
          );
          P([dx - 1, dy - 1, dx - 4, dy - 5, dx + 1, dy - 1.5], '#a8b8d8');
          F(dx + 5, dy, 1.5, 0.6, '#ffb02a');
          F(x0, G - 6, w, 2, '#2a6ab8');
        }),
      // a little car on a road under the stars
      (x0, w) =>
        clip(x0, w, () => {
          F(x0, wt, w, wh, '#2a1a5a');
          for (let i = 0; i < 12; i++)
            F(x0 + rnd() * w, wt + rnd() * wh * 0.6, 0.8, 0.8, '#fff2c0');
          F(x0, G - 9, w, 9, '#3a3a50');
          for (let xx = x0 + 2; xx < x0 + w; xx += 6) F(xx, G - 5, 3, 0.8, '#ffd25f');
          const cx = x0 + w * 0.55,
            cy = G - 9;
          g.fillStyle = '#5fd3b0';
          g.beginPath();
          g.ellipse(cx, cy - 4, 9, 5, 0, Math.PI, 0);
          g.fill();
          F(cx - 11, cy - 4, 22, 4, '#5fd3b0');
          F(cx - 5, cy - 8, 4, 3, '#cfe8ff');
          F(cx + 0.5, cy - 8, 4, 3, '#cfe8ff');
          F(cx + 9.5, cy - 3.5, 1.5, 1.5, '#fff2c0');
          F(cx - 11, cy - 3.5, 1, 1.2, '#ff4a3a');
          for (const wx of [cx - 6, cx + 6]) {
            g.fillStyle = '#14163a';
            g.beginPath();
            g.arc(wx, cy, 2.5, 0, 7);
            g.fill();
            F(wx - 0.5, cy - 0.5, 1, 1, '#c8cce8');
          }
          for (let k = 0; k < 3; k++) F(cx - 18 - k * 2, cy - 6 + k * 2, 5, 0.6, '#f2f2f2');
        }),
      // people of all colours holding hands
      (x0, w) =>
        clip(x0, w, () => {
          F(x0, wt, w, wh, '#24246a');
          const cs = ['#ff5f5f', '#ffd25f', '#5fd3ff', '#b6ff5f', '#ff5fa2'],
            hy = wt + wh * 0.35;
          for (let i = 0; i < w - 6; i += 9) {
            const c = cs[(i / 9) % 5];
            g.fillStyle = c;
            g.beginPath();
            g.arc(x0 + 6 + i, hy, 3, 0, 7);
            g.fill();
            F(x0 + 4 + i, hy + 3, 4.5, wh * 0.32, c);
            F(x0 + 4.5 + i, hy + 3 + wh * 0.32, 1.5, wh * 0.25, c);
            F(x0 + 7 + i, hy + 3 + wh * 0.32, 1.5, wh * 0.25, c);
            F(x0 + 8 + i, hy + 5, 5, 1.5, c);
            F(x0 + 5 + i, hy - 1, 1, 1, '#14163a');
            F(x0 + 7 + i, hy - 1, 1, 1, '#14163a');
            F(x0 + 5 + i, hy + 1, 2.5, 0.6, '#14163a');
          }
        }),
      // a sunset over the sea with a sailing boat
      (x0, w) =>
        clip(x0, w, () => {
          const sg = g.createLinearGradient(0, wt, 0, G);
          sg.addColorStop(0, '#ff9a5a');
          sg.addColorStop(1, '#7a3ab8');
          g.fillStyle = sg;
          g.fillRect(x0, wt, w, wh);
          g.fillStyle = '#ffd25f';
          g.beginPath();
          g.arc(x0 + w / 2, wt + wh * 0.6, wh * 0.3, Math.PI, 0);
          g.fill();
          for (let k = 0; k < 4; k++)
            for (let i = 0; i < w; i += 1)
              F(
                x0 + i,
                wt + wh * 0.62 + k * 3 + Math.sin(i * 0.5 + k) * 0.8,
                1,
                2,
                k % 2 ? '#2a6ab8' : '#5fd3ff',
              );
          const bx2 = x0 + w * 0.25,
            by2 = wt + wh * 0.6;
          P([bx2 - 4, by2, bx2 + 4, by2, bx2 + 3, by2 + 2, bx2 - 3, by2 + 2], '#14163a');
          P([bx2, by2 - 8, bx2, by2 - 0.5, bx2 + 4, by2 - 0.5], '#f2f2f2');
          P([bx2 - 0.5, by2 - 6, bx2 - 0.5, by2 - 0.5, bx2 - 3, by2 - 0.5], '#e9e3d3');
        }),
      // circles and a white triangle
      (x0, w) =>
        clip(x0, w, () => {
          F(x0, wt, w, wh, '#14163a');
          for (let r = 12; r > 0; r -= 3) {
            g.fillStyle = ['#ffd25f', '#ff5fa2', '#5fd3ff', '#b6ff5f'][(r / 3) % 4];
            g.beginPath();
            g.arc(x0 + w * 0.35, wt + wh / 2, r, 0, 7);
            g.fill();
          }
          P([x0 + w * 0.6, G - 3, x0 + w * 0.8, wt + 4, x0 + w - 2, G - 3], '#f2f2f2');
          for (let i = 0; i < 8; i++)
            F(x0 + w * 0.55 + rnd() * w * 0.4, wt + 2 + rnd() * (wh - 4), 1, 1, '#ff5fa2');
        }),
      // a white dove with a twig under a rainbow
      (x0, w) =>
        clip(x0, w, () => {
          F(x0, wt, w, wh, '#7ac8f0');
          for (let k = 0; k < 5; k++) {
            g.strokeStyle = ['#d8343a', '#ffb02a', '#ffd25f', '#2f8f4a', '#2a6ab8'][k];
            g.lineWidth = 1.2;
            g.beginPath();
            g.arc(x0 + w / 2, G + 4, wh - k * 1.2, Math.PI, 0);
            g.stroke();
          }
          const dx = x0 + w / 2,
            dy = wt + wh * 0.4;
          P(
            [
              dx - 9,
              dy + 1,
              dx - 3,
              dy - 1,
              dx + 2,
              dy - 1,
              dx + 7,
              dy - 3,
              dx + 9,
              dy - 1,
              dx + 6,
              dy + 2,
              dx + 1,
              dy + 4,
              dx - 5,
              dy + 3,
            ],
            '#ffffff',
          );
          P([dx - 2, dy - 1, dx - 6, dy - 9, dx - 3, dy - 8, dx + 2, dy - 1], '#ffffff');
          P([dx, dy - 1, dx + 1, dy - 7, dx + 3, dy - 6, dx + 3, dy - 1], '#e0e8f4');
          F(dx + 7, dy - 2.2, 0.8, 0.8, '#14163a');
          F(dx + 9, dy - 1.5, 2, 0.8, '#ffb02a');
          F(dx + 10, dy - 1, 3, 0.5, '#2f8f4a');
          F(dx + 11, dy - 2, 1.5, 1, '#5fb85a');
          F(dx + 12.5, dy - 0.5, 1.5, 1, '#5fb85a');
        }),
      // the city's outline in yellow under a big moon
      (x0, w) =>
        clip(x0, w, () => {
          F(x0, wt, w, wh, '#5a2a8a');
          g.fillStyle = '#fff2c0';
          g.beginPath();
          g.arc(x0 + w * 0.78, wt + 7, 4.5, 0, 7);
          g.fill();
          for (let i = 0; i < 10; i++)
            F(x0 + rnd() * w, wt + rnd() * wh * 0.5, 0.8, 0.8, '#fff2c0');
          for (let xx = x0; xx < x0 + w; xx += 5) {
            const bh2 = 5 + rnd() * 8;
            F(xx, G - bh2, 5, bh2, '#ffd25f');
          }
          const tx = x0 + w * 0.35;
          F(tx - 0.75, wt + 4, 1.5, wh - 6, '#ffd25f');
          g.fillStyle = '#ffd25f';
          g.beginPath();
          g.arc(tx, wt + 11, 3, 0, 7);
          g.fill();
          F(tx - 0.25, wt + 1, 0.5, 3, '#ffd25f');
          for (let xx = x0 + 2; xx < x0 + w; xx += 5) F(xx, G - 4 - rnd() * 3, 1, 1, '#5a2a8a');
        }),
      // a meadow of big flowers with a bee
      (x0, w) =>
        clip(x0, w, () => {
          F(x0, wt, w, wh, '#9ad8ff');
          F(x0, G - 10, w, 10, '#3a9a4a');
          for (let i = 0; i < w; i += 2) F(x0 + i, G - 11 - (i % 4 ? 0 : 1.5), 1, 2, '#4ab85a');
          for (let i = 0; i < 5; i++) {
            const fx = x0 + 5 + (i * (w - 10)) / 4,
              fy = wt + 8 + (i % 2) * 5,
              c = ['#ff5fa2', '#ffd25f', '#d8343a', '#7a3ab8', '#ff9a5a'][i];
            F(fx - 0.5, fy, 1, G - fy, '#2f7a3a');
            for (let k = 0; k < 6; k++) {
              const a = (k / 6) * 6.283;
              g.fillStyle = c;
              g.beginPath();
              g.arc(fx + Math.cos(a) * 2.2, fy + Math.sin(a) * 2.2, 1.6, 0, 7);
              g.fill();
            }
            g.fillStyle = '#ffd25f';
            g.beginPath();
            g.arc(fx, fy, 1.4, 0, 7);
            g.fill();
          }
          const bx2 = x0 + w * 0.6,
            by2 = wt + 5;
          F(bx2, by2, 3, 2, '#ffd25f');
          F(bx2 + 1, by2, 0.6, 2, '#14163a');
          F(bx2 + 2.2, by2, 0.6, 2, '#14163a');
          F(bx2 + 0.5, by2 - 1.2, 1.5, 1, 'rgba(255,255,255,.8)');
        }),
    ];
    let mx = 0,
      mi = (rnd() * murals.length) | 0;
    while (mx < 480) {
      const mw = Math.min(480 - mx, 40 + ((rnd() * 4) | 0) * 10);
      murals[mi++ % murals.length](mx, mw);
      mx += mw;
    }
    // night on the paint, light from the street below it
    F(0, wt, 480, wh, 'rgba(20,16,50,.3)');
    const lg = g.createLinearGradient(0, wt, 0, G);
    lg.addColorStop(0, 'rgba(255,214,150,0)');
    lg.addColorStop(1, 'rgba(255,214,150,.12)');
    g.fillStyle = lg;
    g.fillRect(0, wt, 480, wh);
    // tags, stickers, chips and rust over the murals
    for (let i = 0; i < 30; i++) {
      const tx = rnd() * 470,
        ty = G - 4 - rnd() * 9;
      g.strokeStyle = ['#14163a', '#f2f2f2', '#ff5fa2', '#5fd3ff'][(rnd() * 4) | 0];
      g.lineWidth = 0.6;
      g.beginPath();
      g.moveTo(tx, ty);
      for (let q = 1; q < 6; q++) g.lineTo(tx + q * 1.4, ty + Math.sin(q * 2.1 + i) * 1.6);
      g.stroke();
    }
    for (let i = 0; i < 24; i++)
      F(
        rnd() * 478,
        G - 3 - rnd() * (wh - 6),
        2,
        1.5,
        ['#f2f2f2', '#ffd25f', '#5fd3ff', '#ff5fa2'][i % 4],
      );
    for (let i = 0; i < 14; i++) {
      const cx = rnd() * 476,
        cy = wt + 2 + rnd() * (wh - 4);
      F(cx, cy, 1.5 + rnd() * 2, 1 + rnd(), '#8a889e');
    }
    for (let i = 0; i < 12; i++) F(rnd() * 478, wt + 1, 0.6, 3 + rnd() * 6, 'rgba(120,70,40,.35)');
    // the segments' joints, the rounded top under snow
    for (let i = 0; i < 480; i += 10) {
      F(i, wt + 2, 0.75, wh - 2, 'rgba(0,0,0,.35)');
      F(i + 1, wt + 2, 0.5, wh - 2, 'rgba(255,255,255,.1)');
    }
    F(0, wt - 3, 480, 4, '#9a98b0');
    F(0, wt - 2.5, 480, 1, '#c8c4d8');
    F(0, wt, 480, 0.8, 'rgba(0,0,0,.35)');
    for (let i = 0; i < 480; i += 10) F(i, wt - 3, 0.5, 4, 'rgba(0,0,0,.25)');
    snowLine(g, 0, wt - 4, 480);
    // a gap in the wall: the river, the far bank's lights mirrored in it
    {
      const gx = 246,
        gw = 14,
        sg = g.createLinearGradient(0, wt - 3, 0, G);
      sg.addColorStop(0, '#1e1a4a');
      sg.addColorStop(1, '#2a2464');
      g.fillStyle = sg;
      g.fillRect(gx, wt - 4, gw, wh + 4);
      F(gx, G - 13, gw, 4, '#262058');
      for (let k = 0; k < 6; k++)
        F(gx + 1 + k * 2.2, G - 12 + (k % 2), 1, 1, k % 3 ? '#e0b060' : '#9ad0ff');
      F(gx, G - 9, gw, 9, '#181646');
      for (let k = 0; k < 6; k++)
        F(gx + 1 + k * 2.2, G - 8 + rnd() * 6, 1, 0.5, 'rgba(255,210,122,.45)');
      F(gx - 1.5, wt - 3, 1.5, wh + 3, '#7a7890');
      F(gx + gw, wt - 3, 1.5, wh + 3, '#5a5870');
      F(gx - 1.5, wt - 4, 1.5, 1, SN);
      F(gx + gw, wt - 4, 1.5, 1, SN);
    }
    // snow along the foot of the wall
    for (let i = 0; i < 480; i++) if (rnd() < 0.5) F(i, G - 1 - rnd() * 1.5, 1, 1.5, SN);
    // visitors taking pictures
    for (const [fx, coat, cap, ph] of [
      [40, '#2f5a8a', '#d8343a', 1],
      [44, '#7a3a5a', '#ffd25f', 0],
      [150, '#3a6a4a', '#f4eee0', 1],
      [214, '#5a3a6a', '#5fd3ff', 0],
      [218, '#8a3a2a', '#2f8f7a', 0],
      [330, '#2a4a6a', '#ff5fa2', 1],
      [420, '#6a5a3a', '#f4eee0', 1],
    ])
      fig(fx, coat, cap, ph);
  });
  yield;
  // the street side: a souvenir table under a parasol, the currywurst truck with its hatch,
  // menu, lights and customers, a rack of bikes, e-scooters in the snow, a bin, a photo booth
  // and the lamps
  const near = layer(384, H, (g) => {
    const { F, P } = pen(g),
      LY = G - 42;
    for (const p of [70, 262]) lampGlow(g, p, LY);
    bareTree(g, 8, 32);
    bareTree(g, 352, 26);
    // the souvenir table: postcards in a rack, painted bits of the wall in boxes, a parasol
    {
      const sx = 24;
      F(sx + 15.5, G - 26, 1, 26, '#3a3a50');
      P([sx + 2, G - 22, sx + 16, G - 28, sx + 30, G - 22], '#d8343a');
      for (let k = 0; k < 4; k++)
        P([sx + 2 + k * 7, G - 22, sx + 16, G - 28, sx + 5.5 + k * 7, G - 22], '#f4eee0');
      P([sx + 2, G - 22.4, sx + 16, G - 28.4, sx + 30, G - 22.4, sx + 16, G - 27.6], SN);
      F(sx + 2, G - 8, 26, 1.2, '#5a3a2a');
      F(sx + 3, G - 7, 1, 7, '#3a2418');
      F(sx + 26, G - 7, 1, 7, '#3a2418');
      F(sx + 4, G - 18, 9, 10, '#2a2a40');
      for (let r = 0; r < 3; r++)
        for (let c = 0; c < 3; c++)
          F(
            sx + 4.5 + c * 2.9,
            G - 17.5 + r * 3.2,
            2.4,
            2.8,
            ['#5fd3ff', '#ff5fa2', '#ffd25f', '#b6ff5f', '#f4eee0'][(r * 3 + c) % 5],
          );
      F(sx + 15, G - 10, 11, 2, '#6a4a2a');
      for (let k = 0; k < 5; k++) {
        F(sx + 15.5 + k * 2, G - 11.5, 1.6, 1.5, '#8a889e');
        F(
          sx + 15.7 + k * 2,
          G - 11.3,
          0.6,
          0.6,
          ['#d8343a', '#ffd25f', '#5fd3ff', '#2f8f4a', '#ff5fa2'][k],
        );
      }
      F(sx + 19, G - 17, 3.5, 7, '#3a5a8a');
      F(sx + 19.25, G - 19.5, 3, 2.5, '#e8b177');
      F(sx + 19, G - 20.5, 3.5, 1.5, '#d8343a');
      F(sx + 20.25, G - 21.2, 1, 0.8, '#f4eee0');
    }
    // the currywurst truck
    {
      const tx = 130,
        tt = G - 20;
      g.fillStyle = '#e9e3d3';
      g.beginPath();
      g.moveTo(tx, G - 3);
      g.lineTo(tx, tt + 2);
      g.quadraticCurveTo(tx, tt, tx + 3, tt);
      g.lineTo(tx + 34, tt);
      g.quadraticCurveTo(tx + 43, tt + 1, tx + 44, tt + 9);
      g.lineTo(tx + 44, G - 3);
      g.closePath();
      g.fill();
      F(tx, tt + 12, 44, 5, '#d8343a');
      F(tx, tt + 12, 44, 0.6, '#f4eee0');
      F(tx, tt + 1, 1, 15, 'rgba(255,255,255,.4)');
      F(tx + 4, tt + 3, 30, 8.5, '#2a1a1a');
      F(tx + 5, tt + 4, 28, 7, '#ffcf8a');
      F(tx + 5, tt + 9, 28, 2, '#e8a050');
      for (let i = 0; i < 4; i++) {
        F(tx + 8 + i * 6, tt + 7, 4, 1.5, '#a04a2a');
        F(tx + 8 + i * 6, tt + 6.5, 4, 0.75, '#d8343a');
      }
      F(tx + 6, tt + 5, 4, 2, '#f4eee0');
      F(tx + 3, tt + 11, 32, 1.2, '#c8c4bc');
      for (let i = 0; i < 8; i++)
        P(
          [
            tx + 3 + i * 4,
            tt + 0.5,
            tx + 7 + i * 4,
            tt + 0.5,
            tx + 6.5 + i * 4,
            tt + 3,
            tx + 3.5 + i * 4,
            tt + 3,
          ],
          i % 2 ? '#f4eee0' : '#d8343a',
        );
      F(tx + 35, tt + 3, 7, 7, '#14163a');
      F(tx + 36, tt + 4, 5.5, 4, '#9ad0ff');
      F(tx + 37, tt + 5, 2, 3, '#2a2a40');
      F(tx + 37.2, tt + 4.2, 1.5, 1.2, '#e8b177');
      F(tx + 42.5, tt + 12, 1.5, 1.5, '#fff6d0');
      F(tx + 38, tt - 6, 3, 6, '#5a3a2a');
      F(tx + 8, tt - 6, 26, 5, '#ffd25f');
      pxText(g, 'CURRYWURST', tx + 21 - txtW('CURRYWURST', 0.5) / 2, tt - 4.8, '#d8343a', 0.5);
      for (let i = 0; i <= 12; i++)
        F(
          tx + i * 3.6,
          tt - 0.5 + Math.sin((i / 12) * Math.PI) * 1.5,
          0.8,
          0.8,
          ['#ff5f5f', '#ffd25f', '#5fd3ff', '#b6ff5f'][i % 4],
        );
      for (const wx of [tx + 8, tx + 36]) {
        g.fillStyle = '#111';
        g.beginPath();
        g.arc(wx, G - 2.6, 2.6, 0, 7);
        g.fill();
        g.fillStyle = '#8a8cab';
        g.beginPath();
        g.arc(wx, G - 2.6, 1, 0, 7);
        g.fill();
      }
      // the menu board, a standing table, customers at the hatch
      F(tx - 7, G - 13, 6, 9, '#1c1a28');
      F(tx - 6.5, G - 12.5, 5, 8, '#2a3a2a');
      for (let k = 0; k < 4; k++) F(tx - 6, G - 11.5 + k * 1.8, 2 + (k % 2) * 1.5, 0.5, '#f4eee0');
      F(tx - 7, G - 4, 0.8, 4, '#1c1a28');
      F(tx - 1.8, G - 4, 0.8, 4, '#1c1a28');
      F(tx + 50, G - 12, 8, 1.2, '#6a6c8a');
      F(tx + 53.5, G - 11, 1, 11, '#4a4c6a');
      F(tx + 51.5, G - 1, 5, 1, '#4a4c6a');
      F(tx + 51, G - 13, 3, 1, '#f4eee0');
      F(tx + 51.5, G - 13.6, 2, 0.6, '#d8343a');
      for (const [fx, coat, cap] of [
        [tx + 14, '#2a4a6a', '#ffd25f'],
        [tx + 22, '#6a2a4a', '#5fd3ff'],
        [tx + 59, '#3a5a3a', '#d8343a'],
      ]) {
        F(fx, G - 5, 1, 5, '#1c1b3e');
        F(fx + 2, G - 5, 1, 5, '#1c1b3e');
        F(fx - 0.5, G - 12.5, 4, 7.5, coat);
        F(fx + 0.25, G - 15.5, 2.5, 3, '#e8b177');
        F(fx, G - 16.5, 3, 1.5, cap);
        F(fx, G - 17, 3, 0.5, SN);
      }
      snowLine(g, tx + 3, tt - 1, 32);
      snowLine(g, tx + 8, tt - 7, 26);
    }
    // the bikes in their rack
    for (let k = 0; k < 3; k++) {
      const bq = 196 + k * 13,
        cl = ['#d8343a', '#2f8f7a', '#ffd25f'][k];
      g.strokeStyle = '#6a6c8a';
      g.lineWidth = 0.8;
      g.beginPath();
      g.arc(bq + 4, G, 4, Math.PI, 0);
      g.stroke();
      g.strokeStyle = '#14163a';
      for (const wx of [bq, bq + 9]) {
        g.beginPath();
        g.arc(wx, G - 3, 3, 0, 7);
        g.stroke();
      }
      g.strokeStyle = cl;
      g.beginPath();
      g.moveTo(bq, G - 3);
      g.lineTo(bq + 3.5, G - 3);
      g.lineTo(bq + 7.5, G - 7);
      g.lineTo(bq + 3, G - 7.5);
      g.lineTo(bq + 3.5, G - 3);
      g.moveTo(bq, G - 3);
      g.lineTo(bq + 3, G - 7.5);
      g.moveTo(bq + 9, G - 3);
      g.lineTo(bq + 7.5, G - 8.5);
      g.stroke();
      F(bq + 2, G - 8.5, 2.5, 0.8, '#1c1b2e');
      F(bq + 6.5, G - 9, 2.5, 0.6, '#3a3a50');
      if (k === 1) {
        F(bq + 8, G - 8.2, 3, 2.5, '#6a4a2a');
        F(bq + 8, G - 8.7, 3, 0.5, SN);
      }
      F(bq + 2, G - 9.1, 2.5, 0.5, SN);
    }
    // the bin
    F(280, G - 9, 7, 9, '#2a2a3a');
    F(280, G - 7, 7, 1, '#f07f1d');
    F(279.5, G - 9.6, 8, 0.7, SN);
    // the photo booth: the lit sign, a red curtain, a strip of pictures beside the door
    {
      const fx = 294,
        fw = 16,
        ft = G - 30;
      g.fillStyle = 'rgba(255,240,200,.18)';
      g.beginPath();
      g.arc(fx + fw / 2, G - 16, 13, 0, 7);
      g.fill();
      F(fx, ft, fw, G - ft, '#2a2a36');
      F(fx, ft, 1, G - ft, '#4a4a5a');
      F(fx - 0.5, ft - 4, fw + 1, 4, '#d8343a');
      pxText(
        g,
        'FOTO',
        fx + fw / 2 - txtW('FOTO', 0.6) / 2,
        ft - 3.3,
        '#fff6d0',
        0.6,
        'rgba(255,240,200,.4)',
      );
      F(fx + 2, ft + 4, 8, 22, '#ffe8b0');
      F(fx + 2, ft + 4, 5, 22, '#a8243a');
      for (let k = 0; k < 4; k++) F(fx + 2.5 + k * 1.2, ft + 4, 0.4, 22, '#7a1a2a');
      F(fx + 11.5, ft + 4, 3, 13, '#f4eee0');
      for (let k = 0; k < 4; k++)
        F(fx + 12, ft + 4.5 + k * 3.1, 2, 2.6, k % 2 ? '#8a889e' : '#5a5870');
      F(fx + 11.5, ft + 19, 3, 1, '#14163a');
      F(fx - 0.5, ft - 4.6, fw + 1, 0.6, SN);
    }
    // two e-scooters, one fallen over in the snow
    {
      const ex = 318;
      F(ex, G - 1.5, 9, 1, '#2f8f5a');
      F(ex + 8, G - 13, 0.8, 12, '#3a3a50');
      F(ex + 6.5, G - 13.5, 4, 0.8, '#3a3a50');
      g.fillStyle = '#14163a';
      for (const wx of [ex + 0.5, ex + 8.5]) {
        g.beginPath();
        g.arc(wx, G - 1, 1.2, 0, 7);
        g.fill();
      }
      F(ex + 7.5, G - 9, 1.5, 3, '#2f8f5a');
      F(ex + 12, G - 2, 12, 1, '#2f8f5a');
      F(ex + 12, G - 3.5, 0.8, 2, '#3a3a50');
      F(ex + 12, G - 2.8, 11, 0.6, '#3a3a50');
      F(ex + 11, G - 2.6, 13, 0.6, SN);
      F(ex + 6.5, G - 14.1, 4, 0.6, SN);
    }
    for (const p of [70, 262]) gasLamp(g, p, LY);
  });
  yield;
  // the pavement of slabs in staggered rows, the red bike lane with its white lines and a bike
  // painted on it, snow, a tyre's track, footprints and paws; in portrait the road below
  const gnd = layer(64, H - G, (g, w, h) => {
    const { F } = pen(g),
      sw = port ? 30 : h,
      by = Math.min(12, sw - 6);
    F(0, 0, w, sw, '#56587a');
    for (let y = 2; y < sw; y += 5) {
      F(0, y, w, 0.5, '#44466a');
      for (let xx = ((y / 5) | 0) % 2 ? 5 : 0; xx < w; xx += 10) {
        F(xx, y, 0.5, 5, '#44466a');
        if (rnd() < 0.3) F(xx + 0.5, y + 0.5, 9.5, 4.5, rnd() < 0.5 ? '#5e6084' : '#4e5072');
      }
    }
    F(0, by, w, 5, '#6a3448');
    for (let xx = 0; xx < w; xx += 3) if (rnd() < 0.3) F(xx, by + 1 + rnd() * 3, 1, 0.5, '#7a4458');
    F(0, by, w, 0.5, '#e8ecff');
    F(0, by + 4.5, w, 0.5, '#e8ecff');
    {
      const px = 38,
        py = by + 2.5;
      g.strokeStyle = 'rgba(232,236,255,.85)';
      g.lineWidth = 0.4;
      g.beginPath();
      g.arc(px, py, 1.2, 0, 7);
      g.moveTo(px + 6.2, py);
      g.arc(px + 5, py, 1.2, 0, 7);
      g.moveTo(px, py);
      g.lineTo(px + 2, py - 1.2);
      g.lineTo(px + 4, py - 1.2);
      g.lineTo(px + 5, py);
      g.moveTo(px + 2, py - 1.2);
      g.lineTo(px + 2.5, py);
      g.stroke();
    }
    F(0, 0, w, 1, '#9a9cbc');
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.6) F(i, 1, 1, 1, SN);
      if (rnd() < 0.25) F(i, 2 + ((rnd() * 4) | 0), 1, 1, SN);
      if (rnd() < 0.15) F(i, by + 1 + rnd() * 3, 1, 0.6, 'rgba(232,236,255,.5)');
    }
    for (let xx = 0; xx < w; xx++)
      F(xx, by + 3 + Math.sin((xx / w) * Math.PI * 4) * 0.6, 1, 0.4, 'rgba(30,20,40,.35)');
    for (const [fx, fy] of [
      [6, 4],
      [14, 6],
      [50, 3],
      [58, 5],
    ])
      F(fx, fy, 1.5, 0.8, 'rgba(40,40,70,.3)');
    for (const [px, py] of [
      [24, 7],
      [30, 5],
    ]) {
      F(px, py, 1, 1, 'rgba(40,40,70,.4)');
      F(px - 0.5, py - 1, 0.5, 0.5, 'rgba(40,40,70,.4)');
      F(px + 0.5, py - 1.2, 0.5, 0.5, 'rgba(40,40,70,.4)');
      F(px + 1.5, py - 1, 0.5, 0.5, 'rgba(40,40,70,.4)');
    }
    if (port) gndRoad(g, w, h, sw);
  });
  return {
    far,
    mid,
    near,
    gnd,
    blinks: bl,
    lamps: [70, 262],
    lampY: G - 42,
    dNear: (off) =>
      nearEach(off, 0.6, 384, [[169.5, G - 26]], (sx, it) => {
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
    chim,
    walk: 6,
  };
}
