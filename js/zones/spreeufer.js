/*
 * Rudi Runs – zone 2/14 (ZN[1]): Spreeufer – Oberbaumbrücke and the frozen Spree.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
function zSpree(port) {
  // B the far bank's waterline, WL the river in front of it where the bridge stands
  const B = G - 34,
    WL = G - 20,
    LC = ['#ff5f5f', '#ffd25f', '#5fd3ff', '#b6ff5f'],
    wins = [],
    dyn = [],
    chim = [],
    bl = [];
  // F a filled rectangle, P a polygon, both in g
  const pen = (g) => ({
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
  });
  // the far bank: the city behind with the Fernsehturm, the Treptowers, brick warehouses, glass
  // offices and flats on the quay with its lamps, the Molecule Man in the river; the lights
  // mirrored in the water, ice along the banks
  const far = layer(640, H, (g) => {
    const { F, P } = pen(g),
      QY = B - 3,
      FB = '#2b2a5e',
      DW = '#3a3a74',
      refl = [],
      lit = (wx, p) => {
        if (rnd() >= p) return DW;
        const c = rnd() < 0.7 ? '#ffd27a' : '#9ad0ff';
        if (rnd() < 0.5) refl.push([wx, c]);
        return c;
      };
    skyline(g, 640, QY, G * 0.08, G * 0.2, '#332e68');
    bl.push(tower(g, 560, (G * 0.55) | 0, '#332e68', QY));
    // the Treptowers: a slim glass tower on its low wings, the crown lit, a red light on top
    {
      const tx = 470,
        th = (G * 0.42) | 0,
        tt = QY - th;
      F(tx - 12, QY - 16, 38, 16, FB);
      for (let y = QY - 13; y < QY - 2; y += 3)
        for (let xx = tx - 10; xx < tx + 24; xx += 2.5) F(xx, y, 1.5, 1, lit(xx, 0.25));
      F(tx - 12, QY - 16.5, 38, 0.5, SN);
      F(tx, tt, 12, th, '#2e3666');
      for (let y = tt + 4; y < QY - 2; y += 2.5)
        for (let xx = tx + 1; xx < tx + 11; xx += 1.5)
          F(xx, y, 1, 1.5, rnd() < 0.3 ? '#bcd4ff' : '#3a4680');
      F(tx + 11, tt, 1, th, 'rgba(0,0,0,.25)');
      F(tx, tt, 12, 2.5, '#9ab8ff');
      F(tx - 0.5, tt - 0.5, 13, 0.5, SN);
      F(tx + 5.75, tt - 7, 0.5, 7, FB);
      bl.push([tx + 5.5, tt - 8]);
    }
    // the row on the quay, the Treptowers left free
    for (let px = 0; px < 640;) {
      if (px > 452 && px < 500) {
        px = 500;
        continue;
      }
      const k = rnd();
      let bw, top;
      if (k < 0.4) {
        // a brick warehouse: a stepped gable over the loading doors and the hoist, small
        // arched windows in rows
        bw = (26 + rnd() * 14) | 0;
        top = QY - ((G * 0.1 + rnd() * G * 0.06) | 0);
        const col = '#47294a',
          gw = Math.min(bw - 8, 14),
          gx = px + ((bw - gw) >> 1),
          dx = gx + gw / 2 - 1;
        F(px, top, bw, QY - top, col);
        for (let s = 0; s < 4; s++) {
          F(gx + s * 1.75, top - 2 - s * 2, gw - s * 3.5, 2, col);
          F(gx + s * 1.75 - 0.5, top - 2.5 - s * 2, 1.5, 0.5, SN);
          F(gx + gw - s * 1.75 - 1, top - 2.5 - s * 2, 1.5, 0.5, SN);
        }
        F(dx - 1, top - 9, 4, 1, col);
        F(dx + 0.75, top - 11, 0.5, 2, col);
        for (let y = top + 3; y < QY - 3; y += 4) {
          F(dx, y, 2, 3, rnd() < 0.25 ? '#e0a050' : '#2a1a30');
          for (let xx = px + 2; xx < px + bw - 2; xx += 3)
            if (xx + 1.5 < dx - 1 || xx > dx + 3) {
              F(xx, y + 0.5, 1.5, 2, lit(xx, 0.22));
              F(xx, y, 1.5, 0.5, '#5a3a5e');
            }
        }
        F(px, top - 0.5, bw, 0.5, SN);
        for (let y = top + 1; y < QY; y += 6) F(px, y, bw, 0.5, 'rgba(0,0,0,.15)');
      } else if (k < 0.7) {
        // an office of glass: lit bands of windows, a setback storey, an aerial
        bw = (22 + rnd() * 16) | 0;
        top = QY - ((G * 0.13 + rnd() * G * 0.08) | 0);
        F(px, top, bw, QY - top, '#2c3062');
        for (let y = top + 2; y < QY - 2; y += 3) {
          F(px + 1, y, bw - 2, 1.5, '#23285a');
          for (let xx = px + 1; xx < px + bw - 1; xx += 1.5)
            if (rnd() < 0.3) F(xx, y, 1, 1.5, lit(xx, 1) === '#ffd27a' ? '#ffe2a0' : '#bcd4ff');
        }
        const iw = (bw * 0.6) | 0;
        F(px + ((bw - iw) >> 1), top - 4, iw, 4, '#2c3062');
        F(px + ((bw - iw) >> 1), top - 4.5, iw, 0.5, SN);
        F(px + (bw >> 1), top - 10, 0.5, 6, FB);
        F(px, top - 0.5, bw, 0.5, SN);
      } else {
        // a block of flats: floors of windows, a flat roof with chimneys
        bw = (18 + rnd() * 14) | 0;
        top = QY - ((G * 0.11 + rnd() * G * 0.05) | 0);
        F(px, top, bw, QY - top, FB);
        for (let y = top + 3; y < QY - 3; y += 3.5)
          for (let xx = px + 2; xx < px + bw - 2; xx += 3) F(xx, y, 1.5, 2, lit(xx, 0.28));
        for (let i = 0; i < 2; i++) F(px + 3 + ((rnd() * (bw - 6)) | 0), top - 3, 2, 3, FB);
        F(px, top - 0.5, bw, 0.5, SN);
      }
      F(px + bw - 2, top, 2, QY - top, 'rgba(0,0,0,.18)');
      px += bw + 1 + ((rnd() * 4) | 0);
    }
    // the quay wall, its lamps every 22 px
    F(0, QY, 640, 4, '#2e2c58');
    F(0, QY, 640, 0.5, SN);
    for (let i = 0; i < 640; i += 6) F(i + ((i / 6) % 2) * 3, QY + 1.5, 0.5, 2, '#24224a');
    F(0, QY + 2, 640, 0.5, '#24224a');
    for (let lx = 6; lx < 640; lx += 22) {
      F(lx, QY - 4, 0.5, 4, '#1d1c40');
      F(lx - 0.5, QY - 5, 1.5, 1, '#ffe2a0');
      F(lx - 1.5, QY - 6, 3.5, 3, 'rgba(255,226,160,.18)');
      refl.push([lx - 0.25, '#ffd27a']);
    }
    // the river: dark water, ice along the far bank
    const wg = g.createLinearGradient(0, B, 0, G);
    wg.addColorStop(0, '#24306a');
    wg.addColorStop(1, '#11163a');
    g.fillStyle = wg;
    g.fillRect(0, B + 1, 640, G - B - 1);
    for (let i = 0; i < 640; i += 1 + ((rnd() * 3) | 0)) {
      const w = 2 + rnd() * 9;
      g.globalAlpha = 0.3 + rnd() * 0.35;
      F(i, B + 1, w, 0.5 + ((rnd() * 2) | 0) * 0.5, '#c8d4f0');
      i += w;
    }
    // the Molecule Man: three silver figures leaning together in the river, holes in them
    {
      const mx = 398,
        my = B + 6,
        MC = '#a8aed8',
        MD = '#6a70a0';
      F(mx - 9, my, 20, 1.5, '#3a3d68');
      for (const [fx, d] of [
        [-6, 1],
        [0, 0],
        [6, -1],
      ]) {
        const c = d ? MC : MD;
        P(
          [
            fx + mx - 2.5,
            my,
            fx + mx - 1.5,
            my,
            fx + mx + 0.5 * d,
            my - 11,
            fx + mx - 0.5 * d,
            my - 11,
          ],
          c,
        );
        P(
          [
            fx + mx + 1.5,
            my,
            fx + mx + 2.5,
            my,
            fx + mx + 1 * d,
            my - 11,
            fx + mx + 0.5 * d,
            my - 11,
          ],
          c,
        );
        P(
          [
            fx + mx - 1 + d * 0.5,
            my - 11,
            fx + mx + 1.5 + d * 0.5,
            my - 11,
            fx + mx + 1.5 + d * 2,
            my - 20,
            fx + mx - 1 + d * 2,
            my - 20,
          ],
          c,
        );
        F(fx + mx - 0.5 + d * 2, my - 23, 2, 2.5, c);
        F(fx + mx + d * 2, my - 16, 0.5, 0.5, '#2a2c58');
        F(fx + mx - 0.5 + d * 1, my - 8, 0.5, 0.5, '#2a2c58');
        F(fx + mx + d * 2.5, my - 22, 0.5, 0.5, '#2a2c58');
        // the arms reaching to the middle, where all three touch
        const ax = fx + mx + 0.5 + d * 2;
        for (let i = 0; i < 4; i++) F(ax - d * i * 1.25, my - 18 + i * 0.25, 1.25, 0.75, c);
      }
      for (let y = my + 2; y < G - 2; y += 1.5) {
        g.globalAlpha = 0.35 * (1 - (y - my) / (G - my));
        F(mx - 7 + ((y * 3) % 2), y, 14, 0.5, MC);
      }
      g.globalAlpha = 1;
    }
    // the lights mirrored: broken streaks, fading downstream of the bank
    for (const [rx, c] of refl)
      for (let k = 0, y = B + 2; y < G - 1; y += 1.5, k++) {
        if (rnd() < 0.3) continue;
        g.globalAlpha = 0.5 * (1 - (y - B) / (G - B));
        F(rx + (((k * 7) % 3) - 1) * 0.5, y, rnd() < 0.3 ? 2 : 1, 0.5, c);
      }
    for (let i = 0; i < 90; i++) {
      g.globalAlpha = 0.12 + rnd() * 0.2;
      F((rnd() * 640) | 0, (B + 3 + rnd() * (G - B - 4)) | 0, (1 + rnd() * 4) | 0, 0.5, '#9ad0ff');
    }
    g.globalAlpha = 1;
  });
  // the Oberbaumbrücke in the middle of the mid layer: seven brick arches over the water, the
  // arcade under the U1 and its track on top, the two towers by the middle arch with the steel
  // span between them. Spans from west to east: a abutment, s arch, p pier, t tower, m middle
  const BX = 112,
    SPAN = [
      ['a', 8],
      ['s', 26],
      ['p', 6],
      ['s', 26],
      ['p', 6],
      ['s', 26],
      ['t', 14],
      ['m', 30],
      ['t', 14],
      ['s', 26],
      ['p', 6],
      ['s', 26],
      ['p', 6],
      ['s', 26],
      ['a', 8],
    ],
    SC = WL - 13,
    AR = WL - 14,
    CO = WL - 26,
    TT = WL - 56;
  // the U1 on the bridge: three small-profile cars, drawn once, moved by DYN.u1
  const u1 = layer(42, 7, (g) => {
    const { F } = pen(g);
    for (let c = 0; c < 3; c++) {
      const cx = 0.5 + c * 13.75;
      F(cx, 0.5, 13, 5, '#f2c200');
      F(cx, 0.5, 13, 0.5, '#ffe066');
      F(cx + 0.5, 0, 12, 0.5, SN);
      F(cx + 0.5, 1.5, 12, 2, '#2a2238');
      for (let q = 1; q < 12; q += 1.5) F(cx + q, 1.5, 1, 1.5, rnd() < 0.7 ? '#fff3c4' : '#c9a860');
      F(cx + 4, 1, 1.5, 4, '#e0b000');
      F(cx + 8, 1, 1.5, 4, '#e0b000');
      F(cx, 4.5, 13, 1, '#d8a800');
      F(cx + 1.5, 5.5, 2, 1, '#111');
      F(cx + 9.5, 5.5, 2, 1, '#111');
    }
    F(0, 1.5, 0.5, 2, '#1e2a44');
    F(41.5, 1.5, 0.5, 2, '#1e2a44');
  });
  const mid = layer(480, H, (g) => {
    const { F, P } = pen(g),
      BK = '#6a3446',
      BH = '#83495c',
      BD = '#4a2234',
      BM = '#3a1a2a',
      ST = '#9a8494',
      arches = [],
      towers = [],
      piers = [];
    let sp = BX;
    for (const [k, w] of SPAN) {
      if (k === 's' || k === 'm') arches.push([sp, w, k === 'm' ? 8 : 7]);
      else piers.push([sp, w, k]);
      if (k === 't') towers.push(sp + w / 2);
      sp += w;
    }
    const BE = sp;
    // the brick body with its courses, then the arches cut out of it: the far bank shows through
    F(BX, CO, BE - BX, WL - CO, BK);
    for (let y = CO + 1; y < WL; y += 1.5) F(BX, y, BE - BX, 0.5, 'rgba(0,0,0,.12)');
    for (let y = CO + 1.75; y < WL; y += 3)
      for (let i = BX + ((y * 2) % 3); i < BE; i += 3) F(i, y - 0.75, 0.5, 0.75, 'rgba(0,0,0,.1)');
    for (const [ax, w, rise] of arches) {
      const cx = ax + w / 2;
      g.globalCompositeOperation = 'destination-out';
      g.beginPath();
      g.ellipse(cx, WL - 4, w / 2, rise, 0, Math.PI, 0);
      g.fill();
      g.fillRect(ax, WL - 4, w, 4.5);
      g.globalCompositeOperation = 'source-over';
      // the vault in shade, the reveals of the piers
      g.fillStyle = BM;
      g.beginPath();
      g.ellipse(cx, WL - 4, w / 2, rise, 0, Math.PI, 0);
      g.fill();
      g.globalCompositeOperation = 'destination-out';
      g.beginPath();
      g.ellipse(cx, WL - 2.5, w / 2 - 1, rise - 0.5, 0, Math.PI, 0);
      g.fill();
      g.fillRect(ax + 1, WL - 2.5, w - 2, 3);
      g.globalCompositeOperation = 'source-over';
      F(ax, WL - 4, 1, 4, BM);
      F(ax + w - 1, WL - 4, 1, 4, BM);
      // the ring of voussoirs in lighter brick, their joints
      g.strokeStyle = BH;
      g.lineWidth = 1;
      g.beginPath();
      g.ellipse(cx, WL - 4, w / 2 + 0.5, rise + 0.5, 0, Math.PI, 0);
      g.stroke();
      for (let a = Math.PI * 1.08; a < Math.PI * 1.95; a += Math.PI / 10)
        F(
          hp(cx + Math.cos(a) * (w / 2 + 0.5)),
          hp(WL - 4 + Math.sin(a) * (rise + 0.5)),
          0.5,
          0.5,
          BD,
        );
      F(cx - 0.75, WL - 5 - rise, 1.5, 1.5, ST);
    }
    // piers: impost at the spring of the arches, a darker cutwater in the water with ice round
    // it, a stone roundel in the spandrel
    for (const [px, pd] of piers) {
      F(px - 0.5, WL - 4.5, pd + 1, 1, ST);
      F(px - 0.5, WL - 5, pd + 1, 0.5, SN);
      F(px, WL - 3.5, pd, 3.5, BD);
      F(px + pd - 1.5, WL - 3.5, 1.5, 3.5, 'rgba(0,0,0,.25)');
      F(px - 1.5, WL - 0.5, pd + 3, 1, '#c8d4f0');
      F(px - 1, WL - 1, pd + 2, 0.5, SN);
      if (pd === 6) {
        F(px + 2, WL - 10, 2, 2, ST);
        F(px + 2.5, WL - 9.5, 1, 1, BD);
      }
    }
    // the string course under the arcade, corbels below it, snow on top
    F(BX - 1, SC, BE - BX + 2, 1, ST);
    for (let i = BX; i < BE; i += 2) F(i, SC + 1, 0.5, 0.5, BD);
    for (let i = BX - 1; i < BE + 1; i++) if (rnd() < 0.7) F(i, SC - 0.5, 1, 0.5, SN);
    // the arcade: pointed openings with the walkway inside, warm light on its floor, now and
    // then a lamp hanging in an arch; not where the towers stand or the steel span is
    const t0 = towers[0],
      t1 = towers[1];
    for (let ox = BX + 4; ox < BE - 6; ox += 6) {
      if (ox > t0 - 11 && ox < t1 + 9) continue;
      const lamp = rnd() < 0.25;
      g.fillStyle = '#24122a';
      g.beginPath();
      g.moveTo(ox, AR);
      g.lineTo(ox, AR - 5);
      g.lineTo(ox + 1.75, AR - 8);
      g.lineTo(ox + 3.5, AR - 5);
      g.lineTo(ox + 3.5, AR);
      g.fill();
      F(ox, AR - 2, 3.5, 2, 'rgba(255,170,90,.35)');
      F(ox, AR - 0.5, 3.5, 0.5, 'rgba(255,200,130,.6)');
      if (lamp) {
        F(ox + 1.5, AR - 6.5, 0.5, 1.5, '#120a10');
        F(ox + 1.25, AR - 5, 1, 1, '#ffe2a0');
        F(ox + 0.5, AR - 4, 2.5, 2, 'rgba(255,210,140,.3)');
      }
      F(ox - 1.25, AR - 5.5, 1.5, 0.5, ST);
    }
    // the cornice with its frieze of small round arches, the parapet with crenels and snow
    F(BX, CO + 1.5, BE - BX, 0.5, ST);
    for (let i = BX + 0.5; i < BE; i += 2) F(i, CO + 1, 1, 0.5, BD);
    F(BX - 0.5, CO, BE - BX + 1, 1, BH);
    F(BX, CO - 1.5, BE - BX, 1.5, BK);
    for (let i = BX + 1; i < BE - 1; i += 4) g.clearRect(i, CO - 1.5, 1.5, 0.75);
    for (let i = BX; i < BE; i++) if (rnd() < 0.6) F(i, CO - 2, 1, 0.5, SN);
    // the steel span between the towers: chords, posts and diagonals, the far bank behind
    {
      const sx = t0 + 8,
        sw = t1 - 8 - sx;
      g.clearRect(sx, CO - 2, sw, SC - CO + 2);
      F(sx, SC - 1, sw, 1, '#5a5c7a');
      F(sx, CO - 1, sw, 1.5, '#8a8cab');
      F(sx, CO - 1.5, sw, 0.5, SN);
      g.strokeStyle = '#6a6c8a';
      g.lineWidth = 0.5;
      g.beginPath();
      for (let i = 0; i < sw; i += 7) {
        g.moveTo(sx + i + 0.25, CO);
        g.lineTo(sx + i + 0.25, SC - 1);
        g.moveTo(sx + i, SC - 1);
        g.lineTo(Math.min(sx + sw, sx + i + 7), CO + 0.5);
      }
      g.stroke();
    }
    // the towers: corner pilasters, stone bands, lancet windows (some lit), the passage of the
    // arcade, a frieze under the crenellated top, corner turrets with pointed caps and the
    // taller stair turret behind
    for (const cx of towers) {
      const x0 = cx - 8;
      F(cx - 2, TT - 10, 4, 10, BD);
      P([cx - 2.5, TT - 10, cx, TT - 17, cx + 2.5, TT - 10], '#2e2240');
      F(cx - 0.25, TT - 18.5, 0.5, 1.5, ST);
      P([cx - 2.5, TT - 10, cx, TT - 17, cx, TT - 16, cx - 1.75, TT - 10.5], SN);
      F(x0, TT, 16, SC - TT, BK);
      for (let y = TT + 1; y < SC; y += 1.5) F(x0, y, 16, 0.5, 'rgba(0,0,0,.12)');
      F(x0, TT, 1.5, SC - TT, BH);
      F(x0 + 14.5, TT, 1.5, SC - TT, BD);
      F(x0 + 11, TT, 3.5, SC - TT, 'rgba(0,0,0,.15)');
      for (const y of [CO - 1, TT + 19, TT + 10]) {
        F(x0 - 0.5, y, 17, 1, ST);
        F(x0 - 0.5, y - 0.5, 17, 0.5, SN);
      }
      for (const y of [TT + 22, TT + 12.5])
        for (const wx of [x0 + 4.5, x0 + 9.5]) {
          const on = rnd() < 0.45;
          F(wx - 0.5, y - 0.5, 3, 6.5, BM);
          g.fillStyle = on ? '#ffd27a' : '#2a1430';
          g.beginPath();
          g.moveTo(wx, y + 5.5);
          g.lineTo(wx, y + 1);
          g.lineTo(wx + 1, y);
          g.lineTo(wx + 2, y + 1);
          g.lineTo(wx + 2, y + 5.5);
          g.fill();
          if (on) F(wx, y + 4.5, 2, 1, '#f0a84a');
          F(wx + 0.75, y + 1, 0.5, 4.5, on ? 'rgba(140,80,30,.5)' : BM);
        }
      for (let i = 0; i < 4; i++) F(x0 + 2.5 + i * 3, TT + 4, 1.5, 3, BM);
      // the passage of the arcade: a tall pointed arch, lit inside
      g.fillStyle = '#24122a';
      g.beginPath();
      g.moveTo(cx - 2.5, AR);
      g.lineTo(cx - 2.5, AR - 6);
      g.lineTo(cx, AR - 9.5);
      g.lineTo(cx + 2.5, AR - 6);
      g.lineTo(cx + 2.5, AR);
      g.fill();
      F(cx - 2.5, AR - 3, 5, 3, 'rgba(255,170,90,.45)');
      F(cx - 0.5, AR - 7, 1, 1, '#ffe2a0');
      // the frieze, the crenellated top, the corner turrets
      for (let i = x0 + 0.5; i < x0 + 16; i += 2) F(i, TT + 1.5, 1, 0.5, BD);
      F(x0 - 1, TT - 3, 18, 3.5, BH);
      F(x0 - 1, TT, 18, 0.5, BD);
      for (const m of [2.5, 6.5, 10.5]) g.clearRect(x0 + m, TT - 3, 1.5, 1.5);
      for (const m of [0.5, 4.5, 8.5, 12.5]) F(x0 + m, TT - 3.5, 2, 0.5, SN);
      for (const tx of [x0 - 2, x0 + 14.5]) {
        F(tx, TT - 8, 3.5, 10, BH);
        F(tx + 2.5, TT - 8, 1, 10, BD);
        F(tx + 0.5, TT + 2, 2.5, 1, BH);
        F(tx + 1, TT + 3, 1.5, 0.5, BH);
        F(tx + 1.25, TT - 5.5, 1, 1.5, rnd() < 0.5 ? '#ffd27a' : BM);
        P([tx - 0.5, TT - 8, tx + 1.75, TT - 13, tx + 4, TT - 8], '#2e2240');
        P([tx - 0.5, TT - 8, tx + 1.75, TT - 13, tx + 1.75, TT - 12, tx + 0.25, TT - 8.5], SN);
        F(tx + 1.5, TT - 14.5, 0.5, 1.5, ST);
      }
    }
    // the bridge's ends: a pillar with a lantern, the stone bank sloping into the water
    for (const [ex, d] of [
      [BX, -1],
      [BE, 1],
    ]) {
      const px = d < 0 ? ex - 3 : ex - 1;
      F(px, CO - 4, 4, WL - CO + 4, BH);
      F(px + 3, CO - 4, 1, WL - CO + 4, BD);
      F(px - 0.5, CO - 4.5, 5, 1, ST);
      F(px - 0.5, CO - 5, 5, 0.5, SN);
      F(px + 1.75, CO - 9, 0.5, 4, '#1d1c40');
      F(px + 1, CO - 11, 2, 2, '#ffe2a0');
      F(px + 0.5, CO - 11.5, 3, 0.5, '#1d1c40');
      g.fillStyle = 'rgba(255,210,140,.2)';
      g.beginPath();
      g.arc(px + 2, CO - 10, 4, 0, 7);
      g.fill();
      const qx = d < 0 ? ex - 20 : ex;
      P(
        d < 0
          ? [qx, WL - 6, ex - 3, SC + 1, ex - 3, WL, qx, WL]
          : [ex + 1, SC + 1, qx + 20, WL - 6, qx + 20, WL, ex + 1, WL],
        '#2e2c58',
      );
      F(qx, WL - 0.5, 20, 1, '#c8d4f0');
      for (let i = 0; i < 20; i += 4) F(qx + i, WL - 3, 0.5, 2.5, '#24224a');
    }
    // the bridge mirrored in the river: courses of brick broken by the arches, fading out
    for (let r = 0; r < 14; r++) {
      const y = WL + 0.5 + r,
        op = [];
      for (const [ax, w, rise] of arches) {
        if (r < 4) op.push(ax, ax + w);
        else if (r < 4 + rise) {
          const hw = (w / 2) * Math.sqrt(1 - ((r - 4) / rise) ** 2);
          op.push(ax + w / 2 - hw, ax + w / 2 + hw);
        }
      }
      g.globalAlpha = 0.32 * (1 - r / 14);
      const j = (((r * 5) % 3) - 1) * 0.5;
      let a = BX;
      for (let i = 0; i <= op.length; i += 2) {
        const b = i < op.length ? op[i] : BE;
        if (b > a) F(a + j, y, b - a, 0.5, BK);
        a = op[i + 1];
      }
    }
    g.globalAlpha = 1;
    dyn.push(['u1', BX, CO - 1.5, BE - BX, u1]);
    // mooring piles by the bridge: three trunks bound with wire, snow caps, a red light on top
    for (const [dx, red] of [
      [92, 1],
      [372, 0],
    ]) {
      for (const [ox, h] of [
        [0, 12],
        [2.5, 15],
        [5, 11],
      ]) {
        F(dx + ox, WL + 2 - h, 2, h, '#3a2a2a');
        F(dx + ox, WL + 2 - h, 0.5, h, '#5a4038');
        F(dx + ox - 0.25, WL + 1.5 - h, 2.5, 0.75, SN);
      }
      F(dx - 0.5, WL - 7, 8, 0.75, '#8a8cab');
      F(dx - 0.5, WL - 3, 8, 0.75, '#8a8cab');
      F(dx - 1, WL + 1, 9, 1, '#c8d4f0');
      if (red) {
        F(dx + 3, WL - 14.5, 1, 1, '#ff4a3a');
        dyn.push(['glint', dx + 3.5, WL - 14]);
      }
    }
    // a houseboat frozen in at its moorings: a wooden cabin with lit windows, a stove pipe
    // smoking, fairy lights along the roof and a little fir on it, a lifebuoy, a bike on deck
    {
      const hx = 16,
        hw = 64,
        hy = WL + 3,
        cx0 = hx + 6,
        cw = 46,
        ct = hy - 15;
      P([hx, hy - 4.5, hx + hw, hy - 4.5, hx + hw - 2.5, hy, hx + 2, hy], '#24404a');
      F(hx, hy - 4.5, hw, 0.5, '#d8d4c8');
      F(hx + 1, hy - 2.5, hw - 2.5, 0.5, '#3a6070');
      F(hx, hy - 5, hw, 0.5, '#5a4a40');
      F(cx0, ct, cw, 10, '#5a3a2e');
      for (let i = 0.5; i < cw; i += 2) F(cx0 + i, ct, 0.5, 10, '#4a2e24');
      F(cx0 + cw - 1.5, ct, 1.5, 10, 'rgba(0,0,0,.25)');
      for (let k = 0; k < 4; k++) {
        const wx = cx0 + 3 + k * 9,
          wy = ct + 2.5,
          on = rnd() < 0.7;
        wins.push([wx, wy, on, 5, 4]);
        F(wx - 0.5, wy - 0.5, 6, 5, '#2a1a14');
        F(wx, wy, 5, 4, on ? '#ffd27a' : '#3b3b78');
        if (on) {
          F(wx, wy, 5, 0.5, '#f0a84a');
          F(wx, wy, 1, 4, '#d9803a');
          F(wx + 4, wy, 1, 4, '#d9803a');
        }
        F(wx + 2.25, wy, 0.5, 4, '#2a1a14');
        F(wx - 0.5, wy + 4, 6, 0.5, 'rgba(232,236,255,.8)');
        if (rnd() < 0.5) {
          F(wx + 0.5, wy + 2.5, 1, 1.5, '#3f7a4a');
          F(wx + 0.25, wy + 2, 1.5, 0.5, '#5aa060');
        }
      }
      F(cx0 + cw - 7, ct + 2, 4, 8, '#3a2418');
      F(cx0 + cw - 6, ct + 3, 2, 2, '#ffd27a');
      F(cx0 + cw - 4.5, ct + 6, 0.5, 0.5, '#c9a24a');
      F(cx0 - 2, ct - 1.5, cw + 4, 1.5, '#2a2030');
      F(cx0 - 2, ct - 2, cw + 4, 0.5, SN);
      for (let i = 0; i < cw + 4; i += 2.5)
        if (rnd() < 0.5) F(cx0 - 2 + i, ct - 0.25, 0.5, 0.5 + ((rnd() * 2) | 0) * 0.5, SN);
      for (let i = 0; i < 22; i++)
        F(
          cx0 + i * 2.1,
          hp(ct - 0.5 + Math.sin((i / 21) * Math.PI * 3) * 0.5),
          0.5,
          0.5,
          LC[i % 4],
        );
      F(cx0 + 7, ct - 6, 1.5, 4.5, '#2a2a3a');
      F(cx0 + 6.5, ct - 6.5, 2.5, 0.5, '#2a2a3a');
      chim.push([cx0 + 7.75, ct - 7]);
      {
        const fx = cx0 + 34;
        F(fx + 0.75, ct - 3.5, 1, 1.5, '#3a2a2a');
        for (let i = 0; i < 4; i++)
          F(fx + 1.25 - (4 - i) * 0.6, ct - 4 - i * 1.5, (4 - i) * 1.2 + 0.5, 1.5, '#2f6b55');
        F(fx + 1, ct - 10.5, 0.5, 0.5, '#ffd25f');
        for (let i = 0; i < 5; i++)
          F(fx - 1.5 + ((i * 7) % 5) * 1.25, ct - 4.5 - (i % 4) * 1.5, 0.5, 0.5, LC[i % 4]);
        F(fx - 1.5, ct - 4.5, 2, 0.5, SN);
      }
      g.strokeStyle = '#e8ecff';
      g.lineWidth = 1;
      g.beginPath();
      g.arc(hx + 3.5, ct + 5, 2, 0, 7);
      g.stroke();
      g.strokeStyle = '#d8343a';
      g.setLineDash([1, 1]);
      g.beginPath();
      g.arc(hx + 3.5, ct + 5, 2, 0, 7);
      g.stroke();
      g.setLineDash([]);
      g.strokeStyle = '#2a2a3a';
      g.lineWidth = 0.5;
      g.beginPath();
      g.arc(hx + 4, hy - 7.5, 1.5, 0, 7);
      g.arc(hx + 9, hy - 7.5, 1.5, 0, 7);
      g.moveTo(hx + 4, hy - 7.5);
      g.lineTo(hx + 6, hy - 10);
      g.lineTo(hx + 9, hy - 7.5);
      g.moveTo(hx + 6, hy - 10);
      g.lineTo(hx + 8, hy - 10);
      g.stroke();
      g.beginPath();
      g.moveTo(hx + hw - 2, hy - 5);
      g.quadraticCurveTo(hx + hw + 6, hy - 1, 92, WL - 6);
      g.stroke();
      for (let k = 0; k < 4; k++) {
        const wx = cx0 + 3 + k * 9;
        for (let y = hy + 1; y < hy + 9; y += 1.5) {
          g.globalAlpha = 0.35 * (1 - (y - hy) / 9);
          F(wx + ((y * 3) % 2) * 0.5, y, 4, 0.5, '#ffd27a');
        }
      }
      g.globalAlpha = 1;
    }
    // an excursion ship laid up for the winter in the ice: white hull with a blue band and its
    // name, the saloon mostly dark, snow on the sun deck, the wheelhouse with its mast, a flag
    // at the stern, a string of lights from bow to stern, lifebuoys on the rail
    {
      const sx0 = 386,
        sl = 88,
        sy = WL + 3;
      P(
        [
          sx0 + 2,
          sy - 6.5,
          sx0 + sl - 7,
          sy - 6.5,
          sx0 + sl,
          sy - 8,
          sx0 + sl - 3,
          sy,
          sx0 + 5,
          sy,
          sx0,
          sy - 3,
        ],
        '#d8d4c8',
      );
      F(sx0 + 1, sy - 3.5, sl - 4, 1.5, '#2a4a8a');
      F(sx0 + 4, sy - 1, sl - 8, 1, '#3a3d5e');
      pxText(g, 'SPREEPERLE', sx0 + 34, sy - 6, '#2a4a8a', 0.5);
      F(sx0 + 6, sy - 14, sl - 24, 7.5, '#e9e3d3');
      F(sx0 + 6, sy - 7, sl - 24, 0.5, '#b8b4a4');
      for (let wx = sx0 + 8; wx < sx0 + sl - 21; wx += 5) {
        const on = rnd() < 0.3;
        F(wx, sy - 12.5, 3.5, 3, on ? '#ffd27a' : '#3b3b78');
        wins.push([wx, sy - 12.5, on, 3.5, 3]);
        F(wx, sy - 12.5, 3.5, 0.5, on ? '#f0a84a' : '#2a2a58');
      }
      F(sx0 + 5, sy - 15, sl - 22, 1, '#c8c4b4');
      F(sx0 + 5, sy - 15.5, sl - 22, 0.5, SN);
      F(sx0 + 6, sy - 18.5, sl - 32, 0.5, '#d8d4c8');
      for (let px = sx0 + 6; px < sx0 + sl - 26; px += 3) F(px, sy - 18.5, 0.5, 3.5, '#d8d4c8');
      for (let px = sx0 + 9; px < sx0 + sl - 30; px += 9) {
        g.fillStyle = SN;
        g.beginPath();
        g.ellipse(px + 2, sy - 15.5, 3, 1.5, 0, Math.PI, 0);
        g.fill();
      }
      const wh = sx0 + sl - 26;
      F(wh, sy - 21, 12, 6, '#e9e3d3');
      F(wh + 1, sy - 20, 10, 2, '#2a3a5a');
      F(wh + 2, sy - 19.5, 1, 0.5, '#7aff9a');
      F(wh - 0.5, sy - 22, 13, 1, '#c84a4a');
      F(wh - 0.5, sy - 22.5, 13, 0.5, SN);
      F(wh + 6, sy - 29, 0.5, 7, '#d8d4c8');
      F(wh + 4, sy - 27, 4.5, 0.5, '#d8d4c8');
      F(wh + 5.75, sy - 29.5, 1, 1, '#fff6e0');
      F(sx0 + 4, sy - 23, 0.5, 10, '#d8d4c8');
      dyn.push(['flag', sx0 + 4, sy - 23, 0, ['#1a1a1a', '#d8343a', '#ffd25f']]);
      for (let i = 0; i <= 30; i++) {
        const u = i / 30,
          lx = sx0 + 4.5 + u * (wh + 6 - sx0 - 4.5),
          ly = sy - 22.5 + u * -6 + Math.sin(u * Math.PI) * 4;
        F(hp(lx), hp(ly), 0.5, 0.5, LC[i % 4]);
      }
      for (let i = 0; i <= 14; i++) {
        const u = i / 14;
        F(
          hp(wh + 6 + u * (sx0 + sl - wh - 6)),
          hp(sy - 29 + u * 21 + Math.sin(u * Math.PI) * 2),
          0.5,
          0.5,
          LC[i % 4],
        );
      }
      for (const lx of [sx0 + 20, sx0 + 46]) {
        g.strokeStyle = '#f07f1d';
        g.lineWidth = 1;
        g.beginPath();
        g.arc(lx, sy - 9.5, 1.75, 0, 7);
        g.stroke();
        F(lx - 2.25, sy - 9.75, 1, 0.5, '#e8ecff');
        F(lx + 1.25, sy - 9.75, 1, 0.5, '#e8ecff');
      }
      for (let wx = sx0 + 8; wx < sx0 + sl - 21; wx += 10)
        for (let y = sy + 1; y < sy + 8; y += 1.5) {
          g.globalAlpha = 0.18 * (1 - (y - sy) / 8);
          F(wx + ((y * 3) % 2) * 0.5, y, 3, 0.5, '#e9e3d3');
        }
      g.globalAlpha = 1;
    }
    // ice floes on the river, cracked, with snow; swans and ducks resting on some, one swan
    // in the open water
    const floe = (fx, fy, fw) => {
      const fh = Math.max(1.5, fw * 0.16),
        pts = [];
      for (let i = 0; i <= 8; i++) {
        const a = Math.PI + (i / 8) * Math.PI;
        pts.push(
          fx + fw / 2 + Math.cos(a) * fw * 0.5 * (0.85 + rnd() * 0.15),
          fy + Math.sin(a) * fh * (0.7 + rnd() * 0.3),
        );
      }
      g.fillStyle = 'rgba(12,16,48,.4)';
      g.beginPath();
      g.ellipse(fx + fw / 2, fy + 1.5, fw / 2 + 1, 1.25, 0, 0, 7);
      g.fill();
      F(fx + 0.5, fy, fw - 1, 1, '#8a98c8');
      P(pts, '#dfe6ff');
      F(fx + fw * 0.25, fy - fh * 0.6, fw * 0.4, 0.5, '#fff');
      if (fw > 12) {
        g.strokeStyle = '#a8b4e0';
        g.lineWidth = 0.5;
        g.beginPath();
        g.moveTo(fx + fw * 0.3, fy - 0.25);
        g.lineTo(fx + fw * 0.45, fy - fh * 0.5);
        g.lineTo(fx + fw * 0.6, fy - fh * 0.3);
        g.stroke();
      }
    };
    const swan = (sx, sy, d) => {
      g.fillStyle = '#f4f6ff';
      g.beginPath();
      g.ellipse(sx, sy - 1.25, 3, 1.5, 0, 0, 7);
      g.fill();
      F(sx - 3 * d, sy - 2.5, 1.5, 1, '#f4f6ff');
      F(sx + 2 * d - (d < 0 ? 1 : 0), sy - 5.5, 1, 4, '#f4f6ff');
      F(sx + 2.5 * d - (d < 0 ? 1 : 0), sy - 6, 1.5, 1, '#f4f6ff');
      F(sx + (d > 0 ? 3.5 : -3.5), sy - 5.75, 1, 0.5, '#f07f1d');
      F(sx + (d > 0 ? 3 : -3), sy - 5.75, 0.5, 0.5, '#1a1a1a');
      F(sx - 2, sy - 1, 4, 0.5, 'rgba(120,130,180,.6)');
    };
    const duck = (sx, sy, d, hen) => {
      g.fillStyle = hen ? '#8a6a4a' : '#9a8a7a';
      g.beginPath();
      g.ellipse(sx, sy - 1, 2, 1, 0, 0, 7);
      g.fill();
      F(sx + 1 * d - 0.5, sy - 3, 1.5, 1.5, hen ? '#7a5a3a' : '#2f7a4a');
      F(sx + (d > 0 ? 1.75 : -2.25), sy - 2.5, 0.75, 0.5, '#f0b030');
      F(sx - 2 * d - 0.5, sy - 1.5, 1, 0.5, '#2a2a3a');
    };
    for (const [fx, fy, fw] of [
      [4, WL + 6, 14],
      [84, WL + 4, 8],
      [104, WL + 9, 18],
      [140, WL + 5, 10],
      [168, WL + 10, 22],
      [204, WL + 6, 9],
      [236, WL + 8, 16],
      [270, WL + 4, 7],
      [292, WL + 10, 20],
      [330, WL + 6, 12],
      [358, WL + 9, 8],
      [380, WL + 5, 10],
      [430, WL + 10, 18],
      [462, WL + 6, 12],
    ])
      floe(fx, fy, fw);
    swan(112, WL + 8, 1);
    swan(176, WL + 9, -1);
    swan(255, WL + 11, 1);
    duck(300, WL + 9, -1, 0);
    duck(305, WL + 9, -1, 1);
    duck(437, WL + 9, 1, 0);
    duck(468, WL + 5, -1, 1);
  });
  // the riverside walk: a railing of rings and bars with love locks, gas lamps, a weeping
  // willow, the beach bar laid up for the winter, canoes on their rack, benches, a lifebuoy, the
  // gate to the landing stage, bollards with ropes over the edge
  const near = layer(384, H, (g) => {
    const { F, P } = pen(g),
      IR = '#1d1c40',
      gap = [344, 362];
    for (const p of [40, 232]) lampGlow(g, p, G - 38);
    // the railing: posts with a ball, top, middle and bottom rail, rings between the upper two,
    // bars below, snow and icicles on top
    g.strokeStyle = IR;
    g.lineWidth = 0.6;
    g.beginPath();
    for (let i = 3; i < 384; i += 6) {
      if (i + 3 > gap[0] && i - 3 < gap[1]) continue;
      g.moveTo(i + 2.5, G - 12);
      g.arc(i, G - 12, 2.5, 0, 7);
    }
    g.stroke();
    for (let i = 0; i < 384; i += 3) if (i < gap[0] || i > gap[1]) F(i + 1, G - 9, 0.5, 6.5, IR);
    for (const [a, b] of [
      [0, gap[0]],
      [gap[1], 384],
    ]) {
      F(a, G - 15.5, b - a, 1, IR);
      F(a, G - 15.5, b - a, 0.5, '#3a3a6a');
      F(a, G - 9.5, b - a, 0.75, IR);
      F(a, G - 3, b - a, 0.75, IR);
      for (let i = a; i < b; i++) {
        if (rnd() < 0.7) F(i, G - 16, 1, 0.5, SN);
        if (rnd() < 0.05) F(i, G - 14.5, 0.5, 1 + ((rnd() * 3) | 0) * 0.5, 'rgba(232,236,255,.7)');
      }
    }
    for (let p = 0; p < 384; p += 32) {
      if (p > gap[0] - 4 && p < gap[1] + 4) continue;
      F(p, G - 16.5, 2, 16.5, IR);
      F(p, G - 16.5, 0.5, 16.5, '#3a3a6a');
      F(p - 0.25, G - 18, 2.5, 1.5, IR);
      F(p - 0.25, G - 18.5, 2.5, 0.5, SN);
      F(p - 0.5, G - 2, 3, 2, IR);
    }
    // love locks on the rings, in all colours, a few with a glint
    const LK = ['#d8343a', '#ffd25f', '#5fd3ff', '#ff5fa2', '#b6ff5f', '#c9ccd6', '#f07f1d'];
    for (let i = 198; i < 228; i += 1.5)
      if (rnd() < 0.6) {
        const ly = G - 13 + ((rnd() * 6) | 0) * 0.5;
        F(i, ly, 1, 1.5, LK[(rnd() * LK.length) | 0]);
        F(i + 0.25, ly - 0.5, 0.5, 0.5, '#8a8cab');
        if (rnd() < 0.2) F(i, ly, 0.5, 0.5, '#fff');
      }
    // the gate to the landing stage: a chain across, the sign, the timetable lit from inside
    {
      const [a, b] = gap;
      for (const px of [a - 2, b])
        for (const [y, h] of [[G - 17, 17]]) {
          F(px, y, 2, h, IR);
          F(px - 0.25, y - 1, 2.5, 1, '#c9a24a');
          F(px - 0.25, y - 1.5, 2.5, 0.5, SN);
        }
      g.strokeStyle = '#8a8cab';
      g.lineWidth = 0.5;
      g.beginPath();
      g.moveTo(a, G - 13);
      g.quadraticCurveTo((a + b) / 2, G - 8, b, G - 13);
      g.stroke();
      F((a + b) / 2 - 2, G - 10.5, 4, 3, '#d8343a');
      F((a + b) / 2 - 1.5, G - 9.5, 3, 0.5, '#fff');
      F(b + 6, G - 26, 1.5, 26, IR);
      F(b + 1, G - 30, 13, 5, '#1f5bb5');
      F(b + 1, G - 30, 13, 0.5, '#4a8ae0');
      pxText(g, 'ANLEGER', b + 1.4, G - 29, '#ffffff', 0.5);
      F(b + 1, G - 30.5, 13, 0.5, SN);
      F(b + 2, G - 21, 9, 8, '#1a2a3a');
      F(b + 2.5, G - 20.5, 8, 7, '#e8e4cc');
      for (let y = G - 19.5; y < G - 14; y += 1) F(b + 3, y, 3 + ((y * 7) % 4), 0.5, '#5a5a6a');
      F(b + 2, G - 21.5, 9, 0.5, SN);
    }
    // a weeping willow, bare for the winter: the trunk leans over the river, long twigs hang down
    {
      const p = 278,
        top = G - 30;
      P([p - 2, G, p + 3, G, p + 5, top, p + 2, top], '#2a2038');
      F(p - 3, G - 1.5, 8, 1.5, '#2a2038');
      F(p - 1, G - 20, 0.5, 12, '#3a3048');
      g.strokeStyle = '#2a2038';
      const ends = [];
      for (const [dx, dy, w] of [
        [-22, -10, 1.5],
        [-14, -14, 1.2],
        [-4, -16, 1.2],
        [8, -15, 1.2],
        [18, -11, 1.5],
        [26, -4, 1],
      ]) {
        const ex = p + 3.5 + dx,
          ey = top + dy;
        g.lineWidth = w;
        g.beginPath();
        g.moveTo(p + 3.5, top + 1);
        g.quadraticCurveTo(p + 3.5 + dx * 0.4, ey - 3, ex, ey);
        g.stroke();
        ends.push([ex, ey, dx]);
      }
      g.lineWidth = 0.5;
      for (const [ex, ey, dx] of ends)
        for (let i = 0; i < 9; i++) {
          // a point along the bough (its quadratic curve), the twig hanging from it
          const s = 0.35 + (i / 8) * 0.65,
            m = 2 * (1 - s) * s,
            sx = (1 - s) ** 2 * (p + 3.5) + m * (p + 3.5 + dx * 0.4) + s * s * ex,
            sy = (1 - s) ** 2 * (top + 1) + m * (ey - 3) + s * s * ey,
            len = 10 + rnd() * 16;
          g.strokeStyle = i % 3 ? '#3a2e44' : '#4a3e52';
          g.beginPath();
          g.moveTo(sx, sy);
          g.quadraticCurveTo(
            sx + Math.sign(dx) * 2,
            sy + len * 0.5,
            sx + Math.sign(dx) * 1.5,
            Math.min(G - 3, sy + len),
          );
          g.stroke();
          if (rnd() < 0.6) F(hp(sx), hp(sy) - 0.5, 1, 0.5, SN);
        }
    }
    // the beach bar, laid up: its hut with the sign and lights, icicles from the roof, mugs on
    // the counter; deck chairs stacked under snow, a palm wrapped in fleece, the board outside
    {
      const hx = 152,
        hut = G - 22;
      F(hx, hut, 26, 22, '#4a3020');
      for (let i = hx; i < hx + 26; i += 2) F(i, hut, 0.5, 22, '#3a2418');
      F(hx + 23, hut, 3, 22, 'rgba(0,0,0,.2)');
      P([hx - 3, hut, hx + 13, hut - 6, hx + 29, hut], '#2a1a12');
      P(
        [
          hx - 3,
          hut,
          hx + 13,
          hut - 6,
          hx + 29,
          hut,
          hx + 28,
          hut + 0.8,
          hx + 13,
          hut - 5,
          hx - 2,
          hut + 0.8,
        ],
        SN,
      );
      for (let i = hx - 2; i < hx + 28; i += 2.5)
        if (rnd() < 0.5) F(i, hut + 0.5, 0.5, 1 + ((rnd() * 3) | 0) * 0.5, 'rgba(232,236,255,.75)');
      F(hx + 3, hut + 6, 20, 7, '#ffcf8a');
      F(hx + 3, hut + 11, 20, 2, '#e8a050');
      F(hx + 3, hut + 6, 20, 0.5, '#e8a050');
      F(hx + 2, hut + 13, 22, 1.5, '#6a4a30');
      F(hx + 2, hut + 13, 22, 0.5, '#8a6a48');
      for (let i = 0; i < 5; i++)
        F(
          hx + 5 + i * 4,
          hut + 8,
          1,
          3,
          ['#5fd3ff', '#ffd25f', '#ff5fa2', '#b6ff5f', '#ffffff'][i],
        );
      for (const mx of [hx + 6, hx + 16]) {
        F(mx, hut + 11.5, 1.5, 1.5, '#c84a4a');
        F(mx + 1.5, hut + 12, 0.5, 0.5, '#c84a4a');
        F(mx + 0.25, hut + 9.5, 0.5, 1, 'rgba(232,236,255,.5)');
        F(mx + 0.75, hut + 8.5, 0.5, 1, 'rgba(232,236,255,.35)');
      }
      F(hx + 3, hut + 1.5, 20, 3.5, '#1a3a5a');
      pxText(g, 'STRANDBAR', hx + 4.4, hut + 2.2, '#ffd27a', 0.5, 'rgba(255,210,122,.25)');
      for (let i = 0; i <= 14; i++)
        F(hx - 3 + i * 2.3, hut + 0.6 + Math.sin((i / 14) * Math.PI) * 2.2, 0.8, 0.8, LC[i % 4]);
      // deck chairs stacked, striped, snow on top
      for (let k = 0; k < 3; k++) {
        const cx = hx - 15 + k * 1.5,
          cy = G - 10 + k * 1.5;
        F(cx, cy, 1, G - cy, '#8a6a48');
        F(cx + 8, cy + 2, 1, G - cy - 2, '#8a6a48');
        P(
          [cx, cy, cx + 9, cy + 2, cx + 9, cy + 3.5, cx, cy + 1.5],
          ['#2a5ab8', '#d8343a', '#2f8f7a'][k],
        );
        for (let i = 1; i < 9; i += 2) F(cx + i, cy + i * 0.22, 1, 1.5, '#e8e4cc');
      }
      P([hx - 16, G - 10, hx - 6, G - 8, hx - 6, G - 7, hx - 16, G - 9], SN);
      // a palm in a pot, wrapped in fleece for the winter
      {
        const px = hx - 24;
        F(px - 2, G - 4, 6, 4, '#8a4a2a');
        F(px - 2.5, G - 4.5, 7, 1, '#9a5a3a');
        g.fillStyle = '#e8e4dc';
        g.beginPath();
        g.ellipse(px + 1, G - 11, 4, 7, 0, 0, 7);
        g.fill();
        F(px + 3, G - 16, 1, 10, 'rgba(0,0,0,.12)');
        F(px - 2.5, G - 10, 7, 0.5, '#c84a4a');
        F(px + 0.5, G - 19, 1, 2, '#e8e4dc');
        F(px - 1, G - 20, 1.5, 1, '#3a6a4a');
        F(px + 1.5, G - 20.5, 2, 1, '#3a6a4a');
      }
      // the board outside: GLÜH / WEIN in chalk
      {
        const bx0 = hx + 29;
        P([bx0, G, bx0 + 4, G - 11, bx0 + 5, G - 11, bx0 + 9, G], '#5a3a2a');
        F(bx0 + 1, G - 9.5, 7, 7, '#1a2420');
        pxText(g, 'GLÜH', bx0 + 1, G - 9, '#e8ecff', 0.45);
        pxText(g, 'WEIN', bx0 + 1, G - 6, '#ffd27a', 0.45);
        F(bx0 + 4, G - 11.5, 1, 0.5, SN);
      }
    }
    // canoes for hire on their rack for the winter, snow on each, the sign above
    {
      const kx = 58;
      for (const px of [kx, kx + 34]) {
        F(px, G - 15, 1.5, 15, '#3a2a2a');
        F(px, G - 15, 0.5, 15, '#5a4038');
      }
      const KC = ['#d8343a', '#ffd25f', '#2f8f7a', '#f07f1d', '#5fd3ff'];
      for (let r = 0; r < 3; r++) {
        const y = G - 4 - r * 5;
        F(kx - 1, y, 37.5, 1, '#3a2a2a');
        for (let k = 0; k < (r < 2 ? 2 : 1); k++) {
          const ox = kx + 1 + k * 17,
            c = KC[(r * 2 + k) % 5];
          P(
            [
              ox,
              y - 1.25,
              ox + 3,
              y - 2.5,
              ox + 13,
              y - 2.5,
              ox + 16,
              y - 1.25,
              ox + 13,
              y,
              ox + 3,
              y,
            ],
            c,
          );
          F(ox + 3, y - 2.5, 10, 0.5, shade(c, 0.35));
          F(ox + 3, y - 0.5, 10, 0.5, shade(c, -0.35));
          F(ox + 3, y - 3, 10, 0.5, SN);
        }
      }
      F(kx + 10, G - 22, 1, 7, '#3a2a2a');
      F(kx + 4, G - 25, 13, 4, '#1a3a5a');
      pxText(g, 'KANUS', kx + 5.7, G - 24.25, '#ffffff', 0.5);
      F(kx + 4, G - 25.5, 13, 0.5, SN);
    }
    // two park benches, snow on seat and back
    for (const bx0 of [110, 304]) {
      for (const lx of [bx0, bx0 + 17]) {
        F(lx, G - 9, 1, 9, '#2a2a3a');
        F(lx - 1, G - 5, 3, 0.75, '#2a2a3a');
        F(lx + 0.5, G - 1, 1.5, 1, '#2a2a3a');
      }
      for (const y of [G - 5.5, G - 4.5]) F(bx0 - 1, y, 20, 0.75, '#5a3a2a');
      for (const y of [G - 9.5, G - 8]) F(bx0 - 0.5, y, 19, 1, '#5a3a2a');
      F(bx0 - 1, G - 6, 20, 0.75, SN);
      F(bx0 - 0.5, G - 10, 19, 0.5, SN);
      F(bx0 + 3, G - 6.5, 6, 0.5, SN);
    }
    // a lifebuoy on its post, a coil of rope below, the box with snow on top
    {
      const lx = 194;
      F(lx, G - 22, 2, 22, '#5a3a2a');
      F(lx - 3, G - 24, 8, 2.5, '#d8343a');
      F(lx - 3, G - 24.5, 8, 0.5, SN);
      g.lineWidth = 2;
      g.strokeStyle = '#f07f1d';
      g.beginPath();
      g.arc(lx + 1, G - 15, 4, 0, 7);
      g.stroke();
      g.strokeStyle = '#ffffff';
      for (let k = 0; k < 4; k++) {
        g.beginPath();
        g.arc(lx + 1, G - 15, 4, (k * Math.PI) / 2, (k * Math.PI) / 2 + 0.5);
        g.stroke();
      }
      F(lx - 3, G - 19.5, 8, 0.5, SN);
      g.lineWidth = 0.6;
      g.strokeStyle = '#b89a6a';
      g.beginPath();
      g.ellipse(lx + 1, G - 4, 3, 1, 0, 0, 7);
      g.ellipse(lx + 1, G - 3, 3, 1, 0, 0, 7);
      g.stroke();
    }
    // a bin by the railing and a bike leaning on it, both under snow
    {
      F(24, G - 11, 1, 11, IR);
      F(21, G - 10, 5, 6.5, '#f07f1d');
      F(21, G - 10, 1, 6.5, '#ff9a4a');
      F(25, G - 10, 1, 6.5, '#c05a10');
      F(21.5, G - 9, 4, 0.75, '#3a2a2a');
      F(20.5, G - 11, 6, 1, '#8a8cab');
      F(20.5, G - 11.5, 6, 0.5, SN);
      g.strokeStyle = '#2a2a3a';
      g.lineWidth = 0.6;
      g.beginPath();
      g.arc(5, G - 2.5, 2.5, 0, 7);
      g.arc(14, G - 2.5, 2.5, 0, 7);
      g.moveTo(5, G - 2.5);
      g.lineTo(8, G - 7);
      g.lineTo(13, G - 7);
      g.lineTo(14, G - 2.5);
      g.moveTo(8, G - 7);
      g.lineTo(9.5, G - 2.5);
      g.lineTo(13, G - 7);
      g.moveTo(13, G - 7);
      g.lineTo(12.5, G - 9);
      g.stroke();
      F(7, G - 8, 2.5, 0.75, '#1a1a2a');
      F(7, G - 8.5, 2.5, 0.5, SN);
      F(11.5, G - 9.5, 2.5, 0.5, '#2a2a3a');
    }
    // mooring bollards on the edge, their ropes over it
    for (const bp of [16, 136, 252, 376]) {
      F(bp, G - 5, 4, 5, '#2a2a3a');
      F(bp - 0.5, G - 5.5, 5, 1, '#2a2a3a');
      F(bp + 0.5, G - 4.5, 0.5, 4, 'rgba(255,255,255,.18)');
      F(bp - 0.5, G - 6, 5, 0.6, SN);
      g.strokeStyle = '#b89a6a';
      g.lineWidth = 0.6;
      g.beginPath();
      g.moveTo(bp + 2, G - 3);
      g.quadraticCurveTo(bp + 8, G + 1, bp + 14, G - 1.5);
      g.stroke();
    }
    for (const p of [40, 232]) gasLamp(g, p, G - 38);
  });
  // the walk along the river: a granite kerb at the edge, a strip of small setts, big granite
  // slabs, snow on it and a dog's tracks; in portrait the quay wall and the frozen river below
  const gnd = layer(64, H - G, (g, w, h) => {
    const { F } = pen(g),
      sw = port ? 28 : h;
    F(0, 0, w, sw, '#5a5c84');
    F(0, 0, w, 1, '#9a9cbc');
    F(0, 1, w, 1, '#6e7092');
    mosaic(g, w, 2, 6);
    F(0, 6, w, 0.5, '#3a3c5a');
    for (let y = 6.5, r = 0; y < sw; y += 8, r++)
      for (let xx = r % 2 ? -8 : 0; xx < w; xx += 16) {
        const v = rnd();
        F(xx, y, 16, 8, v < 0.33 ? '#5e6088' : v < 0.66 ? '#585a80' : '#63658e');
        F(xx, y, 16, 0.5, '#6e7096');
        F(xx, y, 0.5, 8, '#3e4062');
        F(xx, y + 7.5, 16, 0.5, '#3e4062');
        for (let i = 0; i < 3; i++)
          F((xx + 1 + rnd() * 14) | 0, (y + 1 + rnd() * 6) | 0, 0.5, 0.5, '#4e5076');
      }
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.6) F(i, 1, 1, 1, SN);
      if (rnd() < 0.25) F(i, 2 + ((rnd() * 4) | 0), 1, 1, SN);
    }
    for (let i = 0; i < 6; i++) {
      const sx = (rnd() * w) | 0,
        sy = (8 + rnd() * Math.max(1, sw - 12)) | 0;
      F(sx, sy, 3 + ((rnd() * 4) | 0), 1, 'rgba(232,236,255,.55)');
    }
    // a dog's tracks in the snow: pads and toes, two by two
    for (let k = 0; k < 4; k++) {
      const px = 6 + k * 15,
        py = 11 + (k % 2) * 3;
      F(px, py, 1, 1, '#4a4c72');
      F(px - 0.5, py - 1, 0.5, 0.5, '#4a4c72');
      F(px + 0.5, py - 1.25, 0.5, 0.5, '#4a4c72');
      F(px + 1.25, py - 0.75, 0.5, 0.5, '#4a4c72');
    }
    if (port) {
      F(0, sw, w, 3, '#8a8cab');
      F(0, sw, w, 1, SN);
      F(0, sw + 3, w, 4, '#4a4c6c');
      for (let i = 0; i < w; i += 8) F(i + (i % 16 ? 4 : 0), sw + 3, 0.5, 4, '#3a3c5a');
      F(0, sw + 5, w, 0.5, '#3a3c5a');
      const wg = g.createLinearGradient(0, sw + 7, 0, h);
      wg.addColorStop(0, '#1c2556');
      wg.addColorStop(1, '#0e1230');
      g.fillStyle = wg;
      g.fillRect(0, sw + 7, w, h - sw - 7);
      F(0, sw + 7, w, 1, '#c8d4f0');
      for (let i = 0; i < 30; i++)
        F(
          (rnd() * w) | 0,
          (sw + 9 + rnd() * (h - sw - 10)) | 0,
          (2 + rnd() * 4) | 0,
          0.5,
          rnd() < 0.5 ? '#2a3570' : '#3a4a8a',
        );
      for (const [fx, fy, fw] of [
        [8, sw + 14, 12],
        [38, sw + 22, 8],
      ]) {
        F(fx, fy + 1, fw, 1, '#8a98c8');
        F(fx + 0.5, fy, fw - 1, 1, '#dfe6ff');
      }
    }
  });
  // the Spree's excursion boat out on the far water: white hull with a blue band, the lit
  // saloon with people, the sun deck's rail, the wheelhouse, a flag and a string of lights
  const ship = layer(66, 18, (g) => {
    const { F, P } = pen(g),
      y = 14;
    P([1, y - 4, 56, y - 4, 62, y - 6, 59, y, 4, y, 0, y - 2.5], '#e9e3d3');
    F(1, y - 2, 57, 1, '#2a4a8a');
    F(3, y - 0.5, 55, 0.5, '#3a3d5e');
    F(6, y - 10, 40, 6, '#d8d4c4');
    F(6, y - 4.5, 40, 0.5, '#b8b4a4');
    for (let i = 8; i < 44; i += 3) {
      F(i, y - 8.5, 2, 3, '#ffd27a');
      if (rnd() < 0.4) F(i + 0.5, y - 7.5, 1, 2, '#5a3a3a');
    }
    F(5, y - 10.5, 42, 0.5, SN);
    for (let i = 6; i < 40; i += 2.5) F(i, y - 13, 0.5, 2.5, '#d8d4c4');
    F(6, y - 13, 34, 0.5, '#d8d4c4');
    F(40, y - 14, 8, 4, '#e9e3d3');
    F(41, y - 13, 6, 1.5, '#2a3a5a');
    F(39.5, y - 14.5, 9, 0.5, '#c84a4a');
    F(44, y - 18, 0.5, 4, '#d8d4c4');
    F(3, y - 15, 0.5, 6, '#d8d4c4');
    F(3.5, y - 15, 3, 0.75, '#1a1a1a');
    F(3.5, y - 14.25, 3, 0.75, '#d8343a');
    F(3.5, y - 13.5, 3, 0.75, '#ffd25f');
    for (let i = 0; i <= 20; i++) {
      const u = i / 20;
      F(hp(4 + u * 40), hp(y - 15 + u * -3 + Math.sin(u * Math.PI) * 2.5), 0.5, 0.5, LC[i % 4]);
    }
  });
  return {
    far,
    mid,
    near,
    gnd,
    blinks: bl,
    lamps: [40, 232],
    lampY: G - 38,
    dFar: (off) => drawSpree(off, ship),
    wins,
    dyn,
    chim,
    walk: 4,
  };
}
