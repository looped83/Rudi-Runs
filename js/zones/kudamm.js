/*
 * Rudi Runs – zone 10/14 (ZN[9]): Kurfürstendamm – Gedächtniskirche and the Europa-Center.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
// the turning star on top of the Europa-Center
function drawStar(off) {
  nearEach(off, 0.12, 640, [[426]], (sx) => {
    const y = G - ((G * 0.62) | 0) - 9,
      a = Math.cos(t * 0.8);
    x.strokeStyle = '#e8ecff';
    x.lineWidth = 0.75;
    x.beginPath();
    x.ellipse(sx, y, Math.max(0.5, 5 * Math.abs(a)), 5, 0, 0, 7);
    x.stroke();
    for (let k = 0; k < 3; k++) {
      const b = -Math.PI / 2 + (k * Math.PI * 2) / 3;
      x.beginPath();
      x.moveTo(sx, y);
      x.lineTo(sx + Math.cos(b) * 5 * a, y + Math.sin(b) * 5);
      x.stroke();
    }
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = 0.35;
    x.drawImage(glow, sx - 10, y - 10, 20, 20);
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
  });
}

function* zKudamm(port) {
  const bl = [],
    wins = [],
    dyn = [],
    neon = [],
    lit = (p) => (rnd() < p ? (rnd() < 0.75 ? '#ffd27a' : '#9ad0ff') : '#3a4280');
  // beyond: the city; the two towers by the zoo, one with its roof plate held out, one cut
  // slanting; the long block of the fifties in bands of windows; the Europa-Center with its
  // window bands, the signs on its base and the star turning on top (drawStar); the department
  // store with arched windows, strings of lights and the lit glass roof
  const far = layer(640, H, (g) => {
    const { F, P } = pen(g),
      DK = '#262c5e';
    skyline(g, 640, G, G * 0.12, G * 0.3, FC);
    for (const [tx, tw, th, cut] of [
      [120, 24, 0.66, 0],
      [160, 22, 0.72, 1],
    ]) {
      const h_ = (G * th) | 0,
        t0 = G - h_,
        gg = g.createLinearGradient(tx, 0, tx + tw, 0);
      gg.addColorStop(0, '#3a4488');
      gg.addColorStop(0.4, '#2e3470');
      gg.addColorStop(1, '#22285a');
      g.fillStyle = gg;
      g.fillRect(tx, t0, tw, h_);
      for (let y = t0 + 4; y < G - 3; y += 3) {
        F(tx, y + 2, tw, 0.4, 'rgba(0,0,0,.25)');
        for (let xx = tx + 2; xx < tx + tw - 2; xx += 3) F(xx, y, 2, 1.5, lit(0.3));
      }
      F(tx + tw * 0.3, t0, 0.6, h_, 'rgba(255,255,255,.18)');
      if (cut) {
        P([tx, t0, tx, t0 - 2, tx + tw, t0 - 12, tx + tw, t0], '#2e3470');
        for (let k = 3; k < tw; k += 3)
          F(tx + k, t0 - 2 - (k / tw) * 10 + 1, 0.5, (k / tw) * 10, '#3a4488');
        g.strokeStyle = SN;
        g.lineWidth = 0.6;
        g.beginPath();
        g.moveTo(tx, t0 - 2.4);
        g.lineTo(tx + tw, t0 - 12.4);
        g.stroke();
        bl.push([tx + tw - 1, t0 - 14]);
      } else {
        F(tx - 3, t0 - 4, tw + 6, 1.5, DK);
        for (const k of [2, tw - 3]) F(tx + k, t0 - 3, 1, 3, DK);
        F(tx - 3, t0 - 4.6, tw + 6, 0.6, SN);
        bl.push([tx + tw / 2, t0 - 6]);
      }
    }
    // the long block of the fifties
    {
      const lx = 232,
        lw = 100,
        lh = Math.min(G * 0.16, 30) | 0;
      F(lx, G - lh, lw, lh, '#34306c');
      for (let y = G - lh + 3; y < G - 4; y += 4) {
        F(lx + 2, y, lw - 4, 2, '#2a2660');
        for (let xx = lx + 2; xx < lx + lw - 2; xx += 2.5)
          if (rnd() < 0.35) F(xx, y, 2, 2, '#e0b060');
      }
      F(lx, G - 4, lw, 4, '#ffcf8a');
      for (let i = lx + 4; i < lx + lw; i += 8) F(i, G - 4, 0.6, 4, '#34306c');
      F(lx - 1, G - lh - 1, lw + 2, 1, SN);
    }
    // the Europa-Center
    {
      const ex = 410,
        eh = (G * 0.62) | 0,
        bh = eh * 0.25;
      F(ex, G - eh, 32, eh, '#34306c');
      for (let y = G - eh + 4; y < G - bh; y += 3) {
        F(ex + 1, y, 30, 1.5, '#433e80');
        for (let xx = ex + 2; xx < ex + 30; xx += 3) if (rnd() < 0.35) F(xx, y, 2, 1.5, '#e0b060');
      }
      for (let xx = ex + 4; xx < ex + 30; xx += 6) F(xx, G - eh, 0.4, eh - bh, 'rgba(10,10,40,.4)');
      F(ex, G - eh, 1, eh, '#4e4694');
      F(ex - 30, G - bh, 92, bh, '#34306c');
      for (let y = G - bh + 3; y < G - 6; y += 3)
        for (let xx = ex - 28; xx < ex + 60; xx += 3) F(xx, y, 2, 1.5, lit(0.3));
      for (const [sx, c] of [
        [ex - 26, '#ff5fa2'],
        [ex - 10, '#5fd3ff'],
        [ex + 36, '#ffd25f'],
        [ex + 48, '#b6ff5f'],
      ])
        F(sx, G - bh + 1, 10, 1.6, c);
      F(ex - 30, G - 5, 92, 5, '#ffcf8a');
      F(ex + 15.5, G - eh - 4, 1, 4, '#34306c');
      F(ex, G - eh - 1, 32, 1, SN);
      F(ex - 30, G - bh - 1, 92, 1, SN);
    }
    // the department store
    {
      const dx = 500,
        dw = 96,
        dh = Math.min(G * 0.28, 56) | 0,
        d0 = G - dh;
      F(dx, d0, dw, dh, '#3e3670');
      for (let f = 0; f < 3; f++) {
        const y = d0 + 6 + f * ((dh - 14) / 3);
        for (let xx = dx + 4; xx < dx + dw - 6; xx += 8) {
          F(xx, y, 5, 6, rnd() < 0.7 ? '#ffd27a' : '#2e2a62');
        }
        for (let xx = dx + 2; xx < dx + dw; xx += 3) F(xx, y - 1.5, 1, 1, '#fff1c0');
      }
      F(dx, G - 6, dw, 6, '#ffcf8a');
      for (let i = dx + 6; i < dx + dw; i += 10) F(i, G - 6, 0.6, 6, '#3e3670');
      g.fillStyle = 'rgba(190,220,255,.55)';
      g.beginPath();
      g.ellipse(dx + dw / 2, d0, 30, 6, 0, Math.PI, 0);
      g.fill();
      for (let k = -24; k <= 24; k += 6)
        F(
          dx + dw / 2 + k,
          d0 - Math.sqrt(Math.max(0, 1 - (k / 30) ** 2)) * 6,
          0.5,
          Math.sqrt(Math.max(0, 1 - (k / 30) ** 2)) * 6,
          DK,
        );
      F(dx - 1, d0 - 1, dw + 2, 1.2, SN);
    }
    haze(g, 640);
  });
  yield;
  // the boulevard: Gründerzeit blocks with shops below, their windows dressed for Christmas,
  // signs and canopies; four or five floors over them with framed windows and balconies, a bay
  // window with a little dome up the middle, a corner turret, the cornice and the mansard; the
  // church's broken old tower in floodlight, the blue glass of the bell tower and the octagon,
  // the Christmas market at their feet; the café in its rotunda under the striped canopy
  const mid = layer(480, H, (g) => {
    const { F, P } = pen(g),
      hp_ = Math.min(90, Math.max(58, G * 0.44)) | 0,
      fig = (fx, coat, cap) => {
        F(fx, G - 3.5, 0.8, 3.5, '#1c1b3e');
        F(fx + 1.4, G - 3.5, 0.8, 3.5, '#1c1b3e');
        F(fx - 0.2, G - 8.5, 2.6, 5.5, coat);
        F(fx - 0.2, G - 8.8, 2.6, 0.8, cap);
        F(fx + 0.3, G - 10.5, 1.6, 1.8, '#e8b177');
        F(fx + 0.1, G - 11.2, 2, 0.9, cap);
      },
      // a shop window at sx dressed for what it sells, its sign above
      shop = (sx, nm) => {
        F(sx, G - 13, 19, 13, '#1a1a3d');
        F(sx + 1, G - 11, 17, 10, '#ffe0a8');
        F(sx + 1, G - 3, 17, 2, '#f0b060');
        if (nm === 'MODE' || nm === 'KAUFHAUS')
          for (let k = 0; k < 3; k++) {
            const mx = sx + 4 + k * 5;
            F(mx + 0.5, G - 10.5, 1.2, 1.2, '#3a2a4a');
            P(
              [mx - 0.3, G - 3, mx + 0.4, G - 9.2, mx + 1.4, G - 9.2, mx + 2.1, G - 3],
              ['#d8343a', '#1a1a1a', '#e9e3d3'][k],
            );
          }
        else if (nm === 'JUWELIER' || nm === 'UHREN') {
          F(sx + 2, G - 8, 15, 5, '#2a1a3a');
          for (let k = 0; k < 6; k++) {
            g.fillStyle = nm === 'UHREN' ? '#c9a24a' : '#e8f4ff';
            g.beginPath();
            g.arc(sx + 3.5 + k * 2.4, G - 6 + (k % 2), nm === 'UHREN' ? 0.9 : 0.5, 0, 7);
            g.fill();
          }
        } else if (nm === 'SCHUHE')
          for (let r = 0; r < 2; r++)
            for (let k = 0; k < 4; k++)
              F(
                sx + 3 + k * 3.6,
                G - 8.5 + r * 3,
                2.6,
                1.2,
                ['#d8343a', '#1a1a1a', '#c8a050', '#2a6ab8'][(k + r) % 4],
              );
        else if (nm === 'BUCH')
          for (let k = 0; k < 12; k++)
            F(
              sx + 2.5 + k * 1.2,
              G - 8.5 + (k % 3) * 0.5,
              0.9,
              5.5 - (k % 3) * 0.5,
              ['#d8343a', '#2a6ab8', '#2f8f4a', '#e9e3d3'][k % 4],
            );
        else if (nm === 'KINO')
          for (let k = 0; k < 3; k++) {
            F(sx + 2.5 + k * 5, G - 10, 4, 6.5, ['#2a2f5a', '#5a2a3a', '#1f3a2e'][k]);
            F(sx + 3 + k * 5, G - 9, 3, 2, ['#ffd25f', '#ff5fa2', '#5fd3ff'][k]);
          }
        else
          for (let k = 0; k < 5; k++) {
            F(
              sx + 3 + k * 3,
              G - 8.5,
              1.4,
              3,
              ['#7a4a2a', '#d8343a', '#2f8f4a', '#c9a24a', '#e9e3d3'][k],
            );
            F(sx + 2.6 + k * 3, G - 5.5, 2.2, 0.6, '#5a3a2a');
          }
        for (let i = 0; i < 9; i++) {
          F(sx + 1 + i * 2, G - 11, 2, 0.8, '#1f5a3a');
          if (i % 2) F(sx + 1.6 + i * 2, G - 10.6, 0.7, 0.7, ['#ffd25f', '#ff5f5f'][(i >> 1) % 2]);
        }
        F(sx - 0.5, G - 13.6, 20, 0.8, '#2a2a4a');
        F(sx - 0.5, G - 14, 20, 0.5, SN);
        F(sx, G - 18.5, 19, 4.5, '#14163a');
        pxText(
          g,
          nm,
          sx + 9.5 - txtW(nm, 0.5) / 2,
          G - 17.7,
          '#ffd27a',
          0.5,
          'rgba(255,210,122,.25)',
        );
        neon.push([sx, G - 18.5, 19, 4.5]);
      },
      // a block of the Gründerzeit from x0, w wide, h high; tur 1: a turret on its right corner
      block = (x0, w, h, col, names, tur) => {
        const top = G - h,
          gf = 19,
          fh = 11.5,
          fl = Math.max(3, ((h - gf - 7) / fh) | 0),
          ex0 = x0 + ((w / 2 - 9) | 0),
          HLT = 'rgba(255,255,255,.12)',
          DK = 'rgba(0,0,0,.25)',
          RF = '#2a2450';
        F(x0, top, w, h, col);
        for (let y = top + 2; y < G - gf; y += 2.5) F(x0, y, w, 0.3, 'rgba(0,0,0,.08)');
        for (let f = 0; f < fl; f++) {
          const wy = top + 7 + f * fh;
          F(x0, wy + 9, w, 0.8, HLT);
          for (let wx = x0 + 5; wx <= x0 + w - 9; wx += 9) {
            if (wx + 6 > ex0 && wx < ex0 + 19) continue;
            if (tur && wx > x0 + w - 18) continue;
            win47(g, wx, wy, rnd() < 0.5, wins, rnd() < 0.3);
            F(wx - 1.5, wy - 1, 0.6, 8.5, HLT);
            F(wx + 4.9, wy - 1, 0.6, 8.5, DK);
            if (f === 0) P([wx - 1.8, wy - 1.4, wx + 2, wy - 4, wx + 5.8, wy - 1.4], HLT);
            else if (f === 1) {
              g.fillStyle = HLT;
              g.beginPath();
              g.ellipse(wx + 2, wy - 1.4, 3.6, 1.6, 0, Math.PI, 0);
              g.fill();
            } else F(wx - 1.6, wy - 2.2, 7.2, 0.8, HLT);
            if (f < 2 && ((wx - x0) / 9) % 3 < 1) {
              F(wx - 2.5, wy + 7.6, 9, 0.9, RF);
              for (let i = 0; i < 9; i += 1.5) F(wx - 2.5 + i, wy + 4.6, 0.3, 3, RF);
              F(wx - 2.5, wy + 4.4, 9, 0.5, RF);
              F(wx - 2.5, wy + 4, 9, 0.5, SN);
            }
          }
        }
        // the mezzanine over the shops
        const mz = top + 7 + fl * fh;
        if (G - gf - mz > 6)
          for (let wx = x0 + 5; wx <= x0 + w - 9; wx += 9) {
            if ((wx + 6 > ex0 && wx < ex0 + 19) || (tur && wx > x0 + w - 18)) continue;
            F(wx - 0.5, mz + 0.5, 5, 4, '#1a1a3d');
            F(wx, mz + 1, 4, 3, rnd() < 0.35 ? '#ffd27a' : '#2e2e66');
            F(wx - 0.5, mz + 4.5, 5, 0.5, HLT);
          }
        // the bay window up the middle, its corbel below and little dome on top
        {
          const eh = fl * fh + 2,
            ey = top + 4;
          F(ex0, ey, 18, eh, col);
          F(ex0, ey, 18, eh, 'rgba(255,255,255,.12)');
          F(ex0 + 18, ey + 1, 1.6, eh + 3, 'rgba(0,0,0,.25)');
          F(ex0, ey, 1, eh, HLT);
          F(ex0 + 17, ey, 1, eh, DK);
          for (let f = 0; f < fl; f++) {
            const wy = top + 7 + f * fh,
              on = rnd() < 0.55;
            win47(g, ex0 + 7, wy, on, wins, false);
            F(ex0 + 2, wy, 2.4, 7, on ? '#e0a860' : '#2e2e66');
            F(ex0 + 13.6, wy, 2.4, 7, on ? '#c89050' : '#26265a');
            F(ex0, wy + 8.5, 18, 1, HLT);
          }
          P([ex0, ey + eh, ex0 + 18, ey + eh, ex0 + 13, ey + eh + 4, ex0 + 5, ey + eh + 4], col);
          F(ex0 + 5, ey + eh + 3.4, 8, 0.6, DK);
        }
        // the cornice with dentils, the mansard with dormers and chimneys
        F(x0 - 1, top - 1, w + 2, 2.4, RF);
        for (let i = x0; i < x0 + w; i += 2) F(i, top + 1.6, 0.8, 0.8, HLT);
        P([x0, top - 1, x0 + 3, top - 9, x0 + w - 3, top - 9, x0 + w, top - 1], RF);
        for (let wx = x0 + 6; wx < x0 + w - 8; wx += 14) {
          if (wx + 6 > ex0 && wx < ex0 + 19) continue;
          F(wx, top - 7, 5, 6, RF);
          P([wx - 0.5, top - 7, wx + 2.5, top - 9.5, wx + 5.5, top - 7], RF);
          F(wx + 1, top - 5.5, 3, 3.5, rnd() < 0.45 ? '#ffd27a' : '#2e2e66');
          F(wx - 0.5, top - 7.6, 6, 0.6, SN);
        }
        for (const cx of [x0 + 4, x0 + w - 24]) {
          F(cx, top - 13, 3, 5, RF);
          F(cx - 0.4, top - 13.6, 3.8, 0.7, SN);
        }
        snowLine(g, x0 + 3, top - 9.5, w - 6);
        snowLine(g, x0 - 1, top - 1.6, w + 2);
        // the bay window's little dome over the roof
        g.fillStyle = '#3a6a6a';
        g.beginPath();
        g.ellipse(ex0 + 9, top - 1, 9, 7, 0, Math.PI, 0);
        g.fill();
        F(ex0 + 4, top - 6, 1, 5, '#4a7a7a');
        F(ex0 + 9, top - 8, 0.6, 7, '#2a5a5a');
        F(ex0 + 8.3, top - 12, 1.4, 4, '#3a6a6a');
        F(ex0 + 8.8, top - 14, 0.4, 2, '#c9a24a');
        g.strokeStyle = SN;
        g.lineWidth = 0.8;
        g.beginPath();
        g.ellipse(ex0 + 9, top - 1, 8.6, 6.6, 0, Math.PI * 1.15, Math.PI * 1.85);
        g.stroke();
        // the turret on the corner with its dome
        if (tur) {
          const tx = x0 + w - 15,
            tg = g.createLinearGradient(tx, 0, tx + 15, 0);
          tg.addColorStop(0, 'rgba(255,255,255,.12)');
          tg.addColorStop(1, 'rgba(0,0,0,.3)');
          F(tx, top - 10, 15, h - gf + 10, col);
          g.fillStyle = tg;
          g.fillRect(tx, top - 10, 15, h - gf + 10);
          coverWins(wins, tx, top - 10, 15, h - gf + 10);
          for (let f = 0; f < fl; f++) {
            const wy = top + 7 + f * fh,
              on = rnd() < 0.5;
            F(tx + 2.5, wy, 3, 7, on ? '#ffd27a' : '#2e2e66');
            F(tx + 8.5, wy, 3, 7, on ? '#e0a860' : '#26265a');
            F(tx, wy + 8.5, 15, 0.8, HLT);
          }
          for (const ox of [tx + 4, tx + 10]) {
            g.fillStyle = rnd() < 0.5 ? '#ffd27a' : '#2e2e66';
            g.beginPath();
            g.arc(ox, top - 5, 1.4, 0, 7);
            g.fill();
          }
          g.fillStyle = '#3a6a6a';
          g.beginPath();
          g.moveTo(tx - 1, top - 10);
          g.quadraticCurveTo(tx - 1, top - 22, tx + 7.5, top - 26);
          g.quadraticCurveTo(tx + 16, top - 22, tx + 16, top - 10);
          g.fill();
          for (const k of [3, 7.5, 12])
            F(
              tx + k,
              top - 24 + Math.abs(k - 7.5) * 1.4,
              0.5,
              14 - Math.abs(k - 7.5) * 1.4,
              '#2a5a5a',
            );
          F(tx + 6.8, top - 30, 1.4, 4, '#3a6a6a');
          F(tx + 7.3, top - 33, 0.4, 3, '#c9a24a');
          F(tx - 1, top - 10.6, 17, 0.8, SN);
          g.strokeStyle = SN;
          g.lineWidth = 0.8;
          g.beginPath();
          g.moveTo(tx + 1, top - 17);
          g.quadraticCurveTo(tx + 3, top - 24, tx + 7.5, top - 25.6);
          g.stroke();
        }
        // the shops
        F(x0, G - gf, w, gf, '#2a2448');
        F(x0, G - gf, w, 1, HLT);
        let i = 0;
        for (let sx = x0 + 3; sx < x0 + w - 18; sx += 22) shop(sx, names[i++ % names.length]);
        bodyShade(g, x0, top, w, h);
      };
    block(0, 140, hp_, '#4e4270', ['MODE', 'JUWELIER', 'SCHUHE', 'PARFUM', 'UHREN', 'MODE'], 1);
    // the bell tower of blue glass
    const blueGlass = (x0, w, h, red) => {
      F(x0, G - h, w, h, '#20244a');
      for (let y = G - h + 2; y < G - 2; y += 2.5)
        for (let xx = x0 + 1.5; xx < x0 + w - 1; xx += 2.5) {
          const r = rnd(),
            side = Math.min(xx - x0, x0 + w - xx) < w * 0.22;
          F(
            xx,
            y,
            2,
            2,
            r < 0.05
              ? red
                ? '#ff5f5f'
                : '#ffd25f'
              : side
                ? r < 0.7
                  ? '#24389a'
                  : '#3a58c0'
                : r < 0.7
                  ? '#2f4ab8'
                  : r < 0.9
                    ? '#5a7adf'
                    : '#7a9aff',
          );
        }
      F(x0 + w * 0.22, G - h, 0.6, h, 'rgba(0,0,0,.4)');
      F(x0 + w * 0.78, G - h, 0.6, h, 'rgba(0,0,0,.4)');
      const bg = g.createRadialGradient(x0 + w / 2, G - h / 2, 2, x0 + w / 2, G - h / 2, w + 20);
      bg.addColorStop(0, 'rgba(90,130,255,.25)');
      bg.addColorStop(1, 'rgba(90,130,255,0)');
      g.fillStyle = bg;
      g.fillRect(x0 - 26, G - h - 26, w + 52, h + 26);
      F(x0 - 1, G - h - 1.5, w + 2, 2, '#2a2e50');
      snowLine(g, x0 - 1, G - h - 2.5, w + 2);
    };
    {
      const bh = Math.min(G * 0.5, 92) | 0;
      blueGlass(150, 18, bh, false);
      F(158.5, G - bh - 8, 1, 7, '#c9a24a');
      F(156.5, G - bh - 6, 5, 0.8, '#c9a24a');
    }
    // the broken old tower in floodlight
    {
      const cx = 200,
        th = Math.min(G * 0.66, 118) | 0,
        tt = G - th,
        ST = '#4a3e5a',
        SL = '#5e5070',
        SD = '#3a304a',
        top = [
          [-13, 2],
          [-11, -1],
          [-9, 4],
          [-7, -6],
          [-5, 1],
          [-2, -2],
          [0, 5],
          [3, -9],
          [5, 0],
          [8, -3],
          [10, 4],
          [13, 1],
          [13, 11],
        ];
      g.fillStyle = ST;
      g.fillRect(cx - 13, tt + 10, 26, th - 10);
      g.beginPath();
      g.moveTo(cx - 13, tt + 11);
      for (const [px, py] of top) g.lineTo(cx + px, tt + py);
      g.fill();
      for (let i = 0; i < 90; i++)
        F(cx - 12 + rnd() * 24, tt + 6 + rnd() * (th - 8), 2, 0.4, rnd() < 0.5 ? SL : SD);
      for (let y = tt + 14; y < G - 4; y += 4) F(cx - 13, y, 26, 0.5, '#5a4e6a');
      F(cx - 13, tt + 10, 2, th - 10, SL);
      F(cx + 11, tt + 10, 2, th - 10, SD);
      // the hollow crown: steel stubs, holes and the dark inside
      F(cx + 2.5, tt - 14, 1, 6, ST);
      F(cx - 7.5, tt - 10, 1, 5, ST);
      F(cx - 7.5, tt - 10, 3, 0.75, ST);
      F(cx - 5, tt + 4, 10, 7, '#14163a');
      F(cx - 2, tt + 2, 3, 2, '#14163a');
      F(cx + 6, tt + 1, 2, 3, '#14163a');
      F(cx - 10, tt + 5, 1.5, 2, '#14163a');
      F(cx - 4, tt + 9, 8, 2, 'rgba(255,200,120,.25)');
      // arcades, the clock, twin windows lit
      for (const ay of [tt + 15, tt + 44]) {
        F(cx - 12, ay + 3.5, 24, 0.6, SL);
        for (let k = 0; k < 6; k++) {
          g.fillStyle = '#2a2238';
          g.beginPath();
          g.arc(cx - 10 + k * 4, ay + 2, 1.2, Math.PI, 0);
          g.fill();
          F(cx - 11.2 + k * 4, ay + 2, 2.4, 1.5, '#2a2238');
        }
      }
      g.fillStyle = '#e8ecff';
      g.beginPath();
      g.arc(cx - 1, tt + 26, 4.5, 0, 7);
      g.fill();
      g.strokeStyle = '#c9a24a';
      g.lineWidth = 0.5;
      g.beginPath();
      g.arc(cx - 1, tt + 26, 4.8, 0, 7);
      g.stroke();
      g.fillStyle = '#14163a';
      for (let k = 0; k < 12; k++) {
        const a = (k * Math.PI) / 6;
        g.fillRect(cx - 1.15 + Math.cos(a) * 3.8, tt + 25.85 + Math.sin(a) * 3.8, 0.4, 0.4);
      }
      g.fillRect(cx - 1.25, tt + 22.5, 0.5, 3.75);
      g.fillRect(cx - 1, tt + 25.75, 2.75, 0.5);
      for (const wy of [tt + 36, tt + 52]) {
        F(cx - 10, wy - 2.6, 20, 0.6, SL);
        for (const wx of [cx - 8, cx + 2]) {
          F(wx - 0.8, wy - 0.4, 5.6, 10, SD);
          F(wx, wy, 4, 9, '#14163a');
          g.fillStyle = '#14163a';
          g.beginPath();
          g.arc(wx + 2, wy, 2, Math.PI, 0);
          g.fill();
          F(wx + 0.5, wy + 1, 1.3, 7, 'rgba(255,200,120,.55)');
          F(wx + 2.2, wy + 1, 1.3, 7, 'rgba(255,200,120,.45)');
        }
      }
      // the portal with its gold mosaic, lit
      g.fillStyle = '#14163a';
      g.fillRect(cx - 6, G - 14, 12, 14);
      g.beginPath();
      g.arc(cx, G - 14, 6, Math.PI, 0);
      g.fill();
      for (let i = 0; i < 30; i++) {
        const a = Math.PI + rnd() * Math.PI,
          r = 1 + rnd() * 4.5;
        F(
          cx + Math.cos(a) * r,
          G - 14 + Math.sin(a) * r,
          0.75,
          0.75,
          rnd() < 0.7 ? '#e8c060' : '#5a8aff',
        );
      }
      F(cx - 4, G - 10, 8, 10, '#ffcf8a');
      F(cx - 0.3, G - 10, 0.6, 10, '#c89050');
      for (let k = 0; k < 16; k++) F(cx - 13 + rnd() * 24, tt - 4 + rnd() * 12, 1.5, 0.6, SN);
      for (const y of [tt + 9.4, tt + 18.6, tt + 47.6]) F(cx - 13, y, 26, 0.6, SN);
      const fl = g.createLinearGradient(0, G, 0, tt);
      fl.addColorStop(0, 'rgba(255,200,130,.22)');
      fl.addColorStop(1, 'rgba(255,200,130,0)');
      g.fillStyle = fl;
      g.fillRect(cx - 13, tt + 10, 26, th - 10);
      bodyShade(g, cx - 13, tt + 10, 26, th - 10);
    }
    blueGlass(222, 44, Math.min(G * 0.28, 52) | 0, true);
    // the Christmas market at the church's feet
    for (const [hx, c] of [
      [146, '#8a1a1a'],
      [168, '#2f5a3a'],
      [214, '#8a1a1a'],
      [238, '#2f5a3a'],
      [262, '#8a1a1a'],
    ]) {
      const hg = g.createRadialGradient(hx + 10, G - 6, 1, hx + 10, G - 6, 16);
      hg.addColorStop(0, 'rgba(255,190,110,.4)');
      hg.addColorStop(1, 'rgba(255,190,110,0)');
      g.fillStyle = hg;
      g.fillRect(hx - 6, G - 22, 32, 22);
      F(hx, G - 9, 20, 9, '#5a3a2a');
      F(hx + 2, G - 7.5, 16, 4.5, '#ffcf8a');
      for (let i = 0; i < 6; i++)
        F(
          hx + 3 + i * 2.5,
          G - 6.5 + (i % 2),
          1.5,
          2,
          ['#d8343a', '#ffd25f', '#e9e3d3', '#2f8f4a'][i % 4],
        );
      F(hx + 1, G - 3, 18, 1, '#7a5a3a');
      P([hx - 2, G - 9, hx + 10, G - 14, hx + 22, G - 9], c);
      P([hx - 2, G - 9.5, hx + 10, G - 14.5, hx + 22, G - 9.5, hx + 10, G - 13], SN);
      for (let i = 0; i <= 8; i++)
        F(
          hx - 1 + i * 2.75,
          G - 9 + Math.sin((i / 8) * Math.PI) * 0.8,
          0.8,
          0.8,
          ['#ffd25f', '#fff1c0', '#ff5f5f'][i % 3],
        );
    }
    for (const [fx, coat, cap] of [
      [143, '#5a2a3a', '#ffd25f'],
      [190, '#2a4a6a', '#d8343a'],
      [208, '#3a5a3a', '#f4eee0'],
      [258, '#6a4a2a', '#5fd3ff'],
      [284, '#3a3a50', '#ff5fa2'],
    ])
      fig(fx, coat, cap);
    // the café in its rotunda
    {
      const rx = 296,
        rw = 34,
        rh = 40,
        cx = rx + rw / 2,
        rg = g.createLinearGradient(rx, 0, rx + rw, 0);
      rg.addColorStop(0, '#5a5080');
      rg.addColorStop(0.4, '#4a4070');
      rg.addColorStop(1, '#2e2850');
      g.fillStyle = rg;
      g.fillRect(rx, G - rh, rw, rh);
      for (let k = 0; k < 6; k++) {
        const a = -1 + k * 0.4,
          wx = cx + Math.sin(a) * (rw / 2 - 2),
          ww = Math.cos(a) * 4.2;
        F(wx - ww / 2 - 0.5, G - rh + 13.5, ww + 1, 13, '#1a1a3d');
        F(wx - ww / 2, G - rh + 14, ww, 12, '#ffd27a');
        F(wx - ww / 2, G - rh + 22, ww, 4, '#e8a050');
        F(wx - 0.5, G - rh + 19, 1.2, 3, '#3a2a4a');
        F(wx - 0.3, G - rh + 17.8, 0.8, 1.2, '#3a2a4a');
        F(wx - ww / 2, G - rh + 21.5, ww, 0.6, '#7a4a2a');
      }
      F(rx, G - rh + 27, rw, 1, 'rgba(255,255,255,.15)');
      F(rx + 6, G - rh + 4, rw - 12, 6, '#14163a');
      pxText(
        g,
        'CAFE',
        cx - txtW('CAFE', 1) / 2,
        G - rh + 4.5,
        '#ff6aa8',
        1,
        'rgba(255,90,160,.35)',
      );
      neon.push([rx + 6, G - rh + 4, rw - 12, 6]);
      F(rx + 3, G - 10, rw - 6, 10, '#ffcf8a');
      for (let i = rx + 8; i < rx + rw - 3; i += 7) F(i, G - 10, 1, 10, '#4a4070');
      // the terrace on the roof under the striped canopy, people at its rail
      const tg = g.createRadialGradient(cx, G - rh - 2, 1, cx, G - rh - 2, 20);
      tg.addColorStop(0, 'rgba(255,200,120,.35)');
      tg.addColorStop(1, 'rgba(255,200,120,0)');
      g.fillStyle = tg;
      g.fillRect(rx - 6, G - rh - 14, rw + 12, 20);
      for (const px of [rx + 5, rx + 13, rx + 24]) {
        F(px, G - rh - 3, 1.6, 3, '#3a2a4a');
        F(px + 0.2, G - rh - 4.2, 1.2, 1.2, '#e8b177');
      }
      F(rx - 1, G - rh - 0.8, rw + 2, 0.6, '#c9a24a');
      for (let i = rx; i <= rx + rw; i += 2) F(i, G - rh - 0.8, 0.4, 1.6, '#c9a24a');
      g.fillStyle = '#d8343a';
      g.beginPath();
      g.ellipse(cx, G - rh - 5, rw / 2 + 3, 9, 0, Math.PI, 0);
      g.fill();
      for (let i = -3; i <= 3; i++)
        P([cx, G - rh - 14, cx + i * 5.5 - 1, G - rh - 5, cx + i * 5.5 + 1, G - rh - 5], '#e9e3d3');
      for (let i = 0; i < 10; i++) {
        g.fillStyle = i % 2 ? '#e9e3d3' : '#d8343a';
        g.beginPath();
        g.arc(rx - 2 + i * 4.2, G - rh - 5, 2.1, 0, Math.PI);
        g.fill();
        F(rx - 2.4 + i * 4.2, G - rh - 3.4, 0.8, 0.8, '#fff1c0');
      }
      F(cx - 0.5, G - rh - 18, 1, 4, '#c9a24a');
      g.fillStyle = '#c9a24a';
      g.beginPath();
      g.arc(cx, G - rh - 18.5, 1, 0, 7);
      g.fill();
      for (let i = 0; i < 14; i++)
        F(cx + (rnd() - 0.5) * (rw + 2), G - rh - 6 - rnd() * 7, 1.5, 0.6, SN);
      bodyShade(g, rx, G - rh, rw, rh);
    }
    block(
      340,
      140,
      (hp_ * 0.94) | 0,
      '#463c6a',
      ['KAUFHAUS', 'BUCH', 'MODE', 'KINO', 'BAR', 'KAFFEE'],
      0,
    );
  });
  yield;
  yield;
  // in front: a planter with a little fir, a pile of giant presents lit by spotlights, the bus
  // shelter with its lit poster and people waiting, the trees wrapped in lights, the kiosk with
  // papers and magazines, a cart roasting chestnuts, a barrel organ and its player in a top hat;
  // the old lamps with three lanterns
  const nutX = 262,
    near = layer(384, H, (g) => {
      const { F, P } = pen(g),
        LY = G - 46,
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
      for (const p of [44, 236]) lampGlow(g, p, LY);
      // the trees wrapped in lights
      for (const [tp, th] of [
        [100, 36],
        [170, 32],
        [290, 36],
        [350, 30],
      ]) {
        bareTree(g, tp, th);
        for (let y = G - th; y < G - 2; y += 2) F(tp - 0.5, y, 4, 1, 'rgba(255,230,170,.25)');
        for (let y = G - th; y < G - 2; y += 2) F(tp + ((y / 2) % 2 ? 0 : 2), y, 1, 1, '#fff1c0');
        const cy = G - th - th * 0.28;
        for (let i = 0; i < 80; i++) {
          const a = rnd() * 6.283,
            r = Math.sqrt(rnd()),
            lx = (tp + 1 + Math.cos(a) * r * th * 0.55) | 0,
            ly = (cy + Math.sin(a) * r * th * 0.4) | 0;
          F(lx - 0.5, ly - 0.5, 2, 2, 'rgba(255,220,150,.22)');
          F(lx, ly, 1, 1, rnd() < 0.9 ? '#fff1c0' : '#ff8ab0');
        }
        F(tp - 4, G - 2, 11, 2, '#3a3c5a');
        F(tp - 4, G - 2.5, 11, 0.6, SN);
      }
      // the planter with a little fir
      {
        F(8, G - 6, 22, 6, '#5a5c7a');
        F(8, G - 6, 22, 0.8, '#6e7092');
        F(8, G - 6.6, 22, 0.7, SN);
        for (let k = 0; k < 4; k++) {
          const w = 3 + k * 2.4,
            y = G - 22 + k * 4;
          P([19, y - 3, 19 - w, y + 3, 19 + w, y + 3], k % 2 ? '#1f5a3a' : '#2a6a44');
          F(19 - w + 1, y + 2.4, w * 2 - 2, 0.6, SN);
        }
        for (let i = 0; i < 12; i++) {
          const f = rnd();
          F(
            19 + (rnd() * 2 - 1) * (1 + f * 8),
            G - 23 + f * 15,
            0.8,
            0.8,
            ['#ffd25f', '#ff5f5f', '#fff1c0'][i % 3],
          );
        }
        P(starPts(19, G - 25.5, 2, 0.8), '#ffd25f');
      }
      // the pile of presents
      {
        const sg = g.createRadialGradient(72, G - 12, 2, 72, G - 12, 26);
        sg.addColorStop(0, 'rgba(255,230,180,.35)');
        sg.addColorStop(1, 'rgba(255,230,180,0)');
        g.fillStyle = sg;
        g.fillRect(46, G - 38, 52, 38);
        for (const [x0, y0, w, h, c, rc] of [
          [54, G - 14, 16, 14, '#d8343a', '#ffd25f'],
          [70, G - 11, 14, 11, '#2a6ab8', '#f4eee0'],
          [59, G - 23, 12, 9, '#2f8f4a', '#ff5fa2'],
          [71, G - 18, 9, 7, '#ffd25f', '#d8343a'],
        ]) {
          F(x0, y0, w, h, c);
          F(x0, y0, 1, h, 'rgba(255,255,255,.22)');
          F(x0 + w - 1.5, y0, 1.5, h, 'rgba(0,0,0,.22)');
          F(x0 + w / 2 - 1, y0, 2, h, rc);
          F(x0, y0 + h / 2 - 1, w, 2, rc);
          g.fillStyle = rc;
          for (const s of [-1, 1]) {
            g.beginPath();
            g.ellipse(x0 + w / 2 + s * 2, y0 - 1.2, 2, 1.2, s * 0.4, 0, 7);
            g.fill();
          }
          F(x0, y0 - 0.5, w, 0.7, SN);
        }
      }
      // the bus shelter
      {
        F(112, G - 22, 46, 1.5, '#3a3d4e');
        F(111, G - 22.6, 48, 0.7, SN);
        F(113, G - 22, 1, 22, '#3a3d4e');
        F(156, G - 22, 1, 22, '#3a3d4e');
        F(114, G - 20, 42, 16, 'rgba(188,212,255,.14)');
        F(114, G - 20, 0.5, 16, 'rgba(255,255,255,.3)');
        F(144, G - 20, 11, 16, '#f4eee0');
        F(144.6, G - 19.4, 9.8, 14.8, '#2a2f5a');
        g.strokeStyle = '#f4eee0';
        g.lineWidth = 0.4;
        g.beginPath();
        for (let k = 0; k < 3; k++) {
          const a = (k * Math.PI) / 3;
          g.moveTo(149.5 - Math.cos(a) * 3, G - 14 - Math.sin(a) * 3);
          g.lineTo(149.5 + Math.cos(a) * 3, G - 14 + Math.sin(a) * 3);
        }
        g.stroke();
        pxText(g, 'SALE', 149.5 - txtW('SALE', 0.5) / 2, G - 8.6, '#ffd25f', 0.5);
        F(118, G - 6, 22, 1.2, '#5a3a2a');
        F(119, G - 4.8, 0.8, 4.8, '#3a3d4e');
        F(138, G - 4.8, 0.8, 4.8, '#3a3d4e');
        pers(122, '#5a2a3a', '#2a2a50', '#ffd25f');
        pers(131, '#2a4a6a', '#d8343a', '#f4eee0');
        F(162, G - 28, 1, 28, '#3a3d4e');
        g.fillStyle = '#ffd25f';
        g.beginPath();
        g.arc(162.5, G - 29, 3.2, 0, 7);
        g.fill();
        pxText(g, 'H', 161.5, G - 30.2, '#2f8f4a', 0.5);
        F(159.4, G - 32.6, 6.2, 0.6, SN);
      }
      // the kiosk
      {
        const kx = 196;
        F(kx, G - 22, 26, 22, '#2a4a3e');
        F(kx, G - 22, 1, 22, '#3a6a5a');
        F(kx + 3, G - 18, 20, 9, '#ffcf8a');
        for (let i = 0; i < 6; i++)
          F(
            kx + 4 + i * 3.2,
            G - 17 + (i % 2),
            2.5,
            3.5,
            ['#d8343a', '#5fd3ff', '#ffd25f', '#e9e3d3', '#ff5fa2', '#b6ff5f'][i],
          );
        F(kx + 9, G - 13, 3, 3.5, '#3a5a3a');
        F(kx + 9.4, G - 14.6, 2.2, 1.8, '#e8b177');
        F(kx + 9, G - 15.2, 3, 0.8, '#5a3a2a');
        for (let i = 0; i < 4; i++) {
          F(kx + 2 + i * 6, G - 7.5, 4.5, 6, ['#e9e3d3', '#d8343a', '#e9e3d3', '#2a6ab8'][i]);
          F(kx + 2.5 + i * 6, G - 6.5, 3.5, 0.5, '#14163a');
          F(kx + 2.5 + i * 6, G - 5.5, 2.5, 0.4, '#14163a');
        }
        F(kx + 2, G - 9, 22, 1.5, '#5a3a2a');
        F(kx - 2, G - 25, 30, 4, '#1a3a34');
        pxText(g, 'ZEITUNGEN', kx + 13 - txtW('ZEITUNGEN', 0.5) / 2, G - 24.3, '#e9e3d3', 0.5);
        g.fillStyle = '#1a3a34';
        g.beginPath();
        g.ellipse(kx + 13, G - 25, 14, 4, 0, Math.PI, 0);
        g.fill();
        F(kx + 12.6, G - 32, 0.8, 3.5, '#c9a24a');
        g.strokeStyle = SN;
        g.lineWidth = 0.8;
        g.beginPath();
        g.ellipse(kx + 13, G - 25, 13.6, 3.6, 0, Math.PI * 1.1, Math.PI * 1.9);
        g.stroke();
        snowLine(g, kx - 2, G - 26, 30);
      }
      // the chestnut cart
      {
        const cx0 = 252;
        g.strokeStyle = '#14163a';
        g.lineWidth = 0.7;
        for (const wx of [cx0 + 4, cx0 + 22]) {
          g.beginPath();
          g.arc(wx, G - 3, 3, 0, 7);
          g.moveTo(wx - 3, G - 3);
          g.lineTo(wx + 3, G - 3);
          g.moveTo(wx, G - 6);
          g.lineTo(wx, G);
          g.stroke();
        }
        F(cx0, G - 13, 26, 7, '#8a2a3a');
        F(cx0, G - 13, 26, 0.8, '#c9a24a');
        F(cx0, G - 6.8, 26, 0.6, '#c9a24a');
        F(cx0 + 12, G - 11.5, 13, 3.6, '#14163a');
        pxText(g, 'MARONEN', cx0 + 18.5 - txtW('MARONEN', 0.5) / 2, G - 10.6, '#ffd27a', 0.5);
        F(nutX - 6, G - 15.5, 10, 2.5, '#3a3a50');
        for (let i = 0; i < 6; i++) F(nutX - 5 + i * 1.5, G - 16.2, 1.2, 0.9, '#7a4a2a');
        const eg = g.createRadialGradient(nutX - 1, G - 14, 0.5, nutX - 1, G - 14, 8);
        eg.addColorStop(0, 'rgba(255,140,60,.55)');
        eg.addColorStop(1, 'rgba(255,140,60,0)');
        g.fillStyle = eg;
        g.fillRect(nutX - 9, G - 22, 16, 16);
        for (let i = 0; i < 3; i++)
          P(
            [cx0 + 16 + i * 3, G - 13, cx0 + 17 + i * 3, G - 16, cx0 + 18 + i * 3, G - 13],
            '#f4eee0',
          );
        F(cx0 + 1, G - 24, 0.8, 11, '#3a3d4e');
        F(cx0 + 24, G - 24, 0.8, 11, '#3a3d4e');
        P([cx0 - 2, G - 23, cx0 + 13, G - 28, cx0 + 28, G - 23], '#d8343a');
        for (let i = 0; i < 5; i++)
          P([cx0 + 13, G - 28, cx0 + i * 6 - 1, G - 23, cx0 + i * 6 + 1.5, G - 23], '#e9e3d3');
        P([cx0 - 2, G - 23.5, cx0 + 13, G - 28.5, cx0 + 28, G - 23.5, cx0 + 13, G - 27], SN);
        F(cx0 + 26, G - 12, 5, 0.8, '#3a3d4e');
        pers(cx0 - 8, '#6a3a2a', '#d8343a', '#2a2a50');
      }
      // the barrel organ and its player
      {
        const ox = 304;
        g.strokeStyle = '#14163a';
        g.lineWidth = 0.6;
        for (const wx of [ox + 3, ox + 15]) {
          g.beginPath();
          g.arc(wx, G - 2.5, 2.5, 0, 7);
          g.stroke();
        }
        F(ox - 1, G - 5, 20, 1, '#3a2418');
        F(ox, G - 15, 18, 10, '#6a2a3a');
        F(ox, G - 15, 18, 0.8, '#c9a24a');
        F(ox, G - 5.8, 18, 0.8, '#c9a24a');
        for (let i = 0; i < 8; i++)
          F(
            ox + 2 + i * 1.9,
            G - 13 + Math.abs(i - 3.5) * 0.5,
            1,
            5 - Math.abs(i - 3.5) * 0.5,
            '#e8c27a',
          );
        F(ox + 1.5, G - 7.5, 15, 1.2, '#3a2a4a');
        F(ox + 6, G - 17, 6, 2, '#c9a24a');
        F(ox + 8, G - 18.5, 2, 1.5, '#8a6a3a');
        F(ox + 18, G - 12, 2, 0.8, '#3a2418');
        F(ox + 19.6, G - 12.6, 0.6, 2, '#3a2418');
        pers(ox + 21, '#2a2a3a', '#14163a', '#d8343a');
        F(ox + 21.6, G - 19.4, 2.4, 3, '#14163a');
        F(ox + 20.8, G - 16.6, 4, 0.6, '#14163a');
        F(ox + 21.6, G - 19.9, 2.4, 0.5, SN);
        F(ox + 19, G - 11, 2.6, 0.9, '#2a2a3a');
      }
      for (const p of [44, 236]) {
        F(p + 1, LY + 5, 2, 41, '#1d1c40');
        F(p - 0.5, G - 4, 5, 4, '#1d1c40');
        F(p - 1, G - 6, 6, 1, '#1d1c40');
        F(p - 5, LY + 4, 14, 1, '#1d1c40');
        for (const s_ of [-5, 7]) {
          F(p + s_, LY - 1, 3, 1, '#1d1c40');
          F(p + s_, LY, 3, 4, '#ffe2a0');
          F(p + s_ + 1.25, LY, 0.5, 4, '#1d1c40');
          F(p + s_, LY + 4, 3, 0.6, '#1d1c40');
        }
        F(p, LY - 2, 4, 6, '#ffe2a0');
        F(p + 1.75, LY - 2, 0.5, 6, '#1d1c40');
        F(p - 0.5, LY - 3, 5, 1, '#1d1c40');
        F(p + 1.5, LY - 5, 1, 2, '#1d1c40');
        F(p - 0.5, LY - 3.6, 5, 0.6, SN);
        F(p - 5, LY - 1.6, 3, 0.6, SN);
        F(p + 7, LY - 1.6, 3, 0.6, SN);
        F(p + 3, LY + 10, 4, 7, '#8a1a1a');
        P(starPts(p + 5, LY + 13.5, 1.5, 0.6), '#ffd25f');
      }
    });
  // the pavement: granite slabs along the shops, below them the mosaic of small setts with a row
  // of diamonds in dark stone, snow on the edge, footprints and paws
  const gnd = layer(64, H - G, (g, w, h) => {
    const { F } = pen(g),
      sw = port ? 30 : h,
      pl = Math.min(9, sw - 6);
    F(0, 0, w, sw, '#4a4c6c');
    for (let k = 0; k < 4; k++) {
      F(k * 16 + 0.3, 1, 15.4, pl, '#575a7c');
      F(k * 16 + 0.3, 1, 15.4, 0.5, '#6a6c90');
      F(k * 16 + 0.3, pl + 0.5, 15.4, 0.5, '#3a3c5a');
      for (let i = 0; i < 10; i++)
        F(
          k * 16 + 1 + rnd() * 14,
          1.5 + rnd() * (pl - 1),
          0.6,
          0.4,
          rnd() < 0.5 ? '#66688a' : '#4a4c6c',
        );
    }
    mosaic(g, w, pl + 1.5, sw - 1);
    const dy = pl + 3;
    for (let xx = 8; xx < w; xx += 32)
      for (let k = 0; k <= 5; k++) {
        F(xx + 5 - k, dy + k, 1, 1, '#2e3050');
        F(xx + 5 + k, dy + k, 1, 1, '#2e3050');
        if (dy + 10 - k < sw - 1) {
          F(xx + 5 - k, dy + 10 - k, 1, 1, '#2e3050');
          F(xx + 5 + k, dy + 10 - k, 1, 1, '#2e3050');
        }
      }
    for (const [rx, c] of [
      [20, 'rgba(255,210,122,.12)'],
      [48, 'rgba(255,138,176,.1)'],
    ])
      for (let k = 0; k < pl; k += 2) F(rx + Math.sin(k) * 0.6, 2 + k, 3, 1, c);
    F(0, 0, w, 1, '#9a9cbc');
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.55) F(i, 1, 1, 1, SN);
      if (rnd() < 0.25) F(i, 2 + ((rnd() * 4) | 0), 1, 1, SN);
    }
    for (let i = 0; i < 3; i++) {
      F(10 + i * 18, pl - 3 + (i % 2) * 2, 1.4, 0.8, 'rgba(40,40,80,.35)');
      F(10.2 + i * 18, pl - 2 + (i % 2) * 2, 1, 0.6, 'rgba(40,40,80,.35)');
    }
    if (port) gndRoad(g, w, h, sw);
  });
  return {
    far,
    mid,
    near,
    gnd,
    blinks: bl,
    lamps: [44, 236],
    lampY: G - 46,
    dFar: drawStar,
    dNear: (off) =>
      nearEach(off, 0.6, 384, [[nutX, G - 17]], (sx, it) => {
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
    walk: 8,
  };
}
