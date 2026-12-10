/*
 * Rudi Runs – zone 5/14 (ZN[4]): Brandenburger Tor – Pariser Platz, Quadriga and searchlights.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
// searchlights that sweep the winter sky behind the Brandenburg Gate: where they stand, one
// beam, all of them (dFar)
const BEAMS = [[218], [262]];
function searchlight(sx, it) {
  xl(sx, G - 30, 22, 1.4, 'beam', 1);
  x.save();
  x.translate(sx, G - 30);
  x.rotate(Math.PI + Math.sin(t * 0.35 + it[0]) * 0.45);
  x.globalAlpha = 0.22;
  x.drawImage(ray, -9, 0, 18, G * 1.1);
  x.restore();
}
function drawBeams(off) {
  x.save();
  x.imageSmoothingEnabled = true;
  x.globalCompositeOperation = 'lighter';
  nearEach(off, 0.12, 640, BEAMS, searchlight);
  x.restore();
}
function* zTor(port) {
  const bl = [],
    wins = [],
    dyn = [],
    // a window lit warm or cool by chance p, else dark
    lit = (p) => (rnd() < p ? (rnd() < 0.7 ? '#e0b060' : '#8aa0e0') : '#2a2660'),
    // sandstone in floodlight: light at the top, warm in the middle, in shade below
    warm = (g, y0, y1) => {
      const gr = g.createLinearGradient(0, y0, 0, y1);
      gr.addColorStop(0, '#d8c4a2');
      gr.addColorStop(0.5, '#b09890');
      gr.addColorStop(1, '#7a6274');
      return gr;
    };
  // beyond the gate: the Reichstag with its lit glass dome, the portico and flags on its towers,
  // the Siegessäule in floodlight with its gilded rings and the golden Victoria, a crane, the
  // Fernsehturm far off, the Tiergarten's bare crowns in the mist with the lamps of the avenue
  const far = layer(640, H, (g) => {
    const { F, P } = pen(g),
      CC = '#3e3678',
      HL = '#544c9a';
    skyline(g, 640, G, G * 0.08, G * 0.2, FC);
    bl.push(tower(g, 560, (G * 0.62) | 0, FC));
    bl.push(crane(g, 470, (G - G * 0.3) | 0, '#352f6c'));
    // the Reichstag
    {
      const rx = 40,
        rw = 136,
        rh = (G * 0.17) | 0,
        ry0 = G - rh,
        mx = rx + rw / 2,
        dy = ry0 - 4,
        dr = 13;
      F(rx, ry0, rw, rh, CC);
      for (let y = ry0 + 4; y < G - 3; y += 5)
        for (let xx = rx + 14; xx < rx + rw - 15; xx += 3.5)
          if (xx < mx - 25 || xx > mx + 23) F(xx, y, 1.5, 2.5, lit(0.35));
      F(rx, ry0 - 0.5, rw, 0.5, SN);
      for (const tx1 of [rx - 4, rx + rw - 12]) {
        F(tx1, ry0 - 8, 16, rh + 8, '#443c80');
        F(tx1, ry0 - 8, 1, rh + 8, HL);
        for (let y = ry0 - 4; y < G - 3; y += 6)
          for (const ox of [3, 7, 11]) F(tx1 + ox, y, 2, 3, lit(0.4));
        F(tx1 - 0.5, ry0 - 8.5, 17, 0.6, SN);
        F(tx1 + 7.75, ry0 - 18, 0.5, 10, '#8a8cab');
        F(tx1 + 8.25, ry0 - 18, 4, 0.8, '#1a1a1a');
        F(tx1 + 8.25, ry0 - 17.2, 4, 0.8, '#d8343a');
        F(tx1 + 8.25, ry0 - 16.4, 4, 0.8, '#ffcc00');
      }
      // the dome: glass lit from inside, ribs and rings, the ramp winding up, the mirrored cone
      const dg = g.createRadialGradient(mx, dy - 4, 1, mx, dy - 4, dr + 12);
      dg.addColorStop(0, 'rgba(255,220,160,.5)');
      dg.addColorStop(1, 'rgba(255,220,160,0)');
      g.fillStyle = dg;
      g.fillRect(mx - 26, dy - 30, 52, 32);
      g.fillStyle = 'rgba(150,190,255,.55)';
      g.beginPath();
      g.arc(mx, dy, dr, Math.PI, 0);
      g.fill();
      P([mx - 4, dy - dr + 3, mx + 4, dy - dr + 3, mx + 1, dy, mx - 1, dy], '#ffe2a0');
      g.strokeStyle = 'rgba(216,228,255,.8)';
      g.lineWidth = 0.5;
      g.beginPath();
      for (let k = 1; k < 5; k++) {
        const yy = dy - (dr * k) / 5,
          hw = Math.sqrt(dr * dr - (dy - yy) * (dy - yy));
        g.moveTo(mx - hw, yy);
        g.lineTo(mx + hw, yy);
      }
      for (const k of [0.35, 0.7]) g.ellipse(mx, dy, dr * k, dr, 0, Math.PI, 0);
      g.stroke();
      g.strokeStyle = 'rgba(255,240,200,.55)';
      g.beginPath();
      g.moveTo(mx - dr + 2, dy - 2);
      g.lineTo(mx + dr - 4, dy - 7);
      g.moveTo(mx - dr + 5, dy - 8);
      g.lineTo(mx + dr - 6, dy - 11);
      g.stroke();
      F(mx - 2, dy - dr - 1, 4, 1, '#d8e4ff');
      F(mx - dr - 1, dy, dr * 2 + 2, 1.5, '#463e86');
      // the portico: six columns in floodlight, the inscription, the pediment under snow
      F(mx - 22, ry0 - 4, 44, rh + 4, '#4a4288');
      F(mx - 20, ry0 + 2, 40, rh - 3, '#2a2458');
      for (let k = 0; k < 6; k++) F(mx - 19 + k * 7, ry0 + 2, 3, rh - 3, '#8a7eb8');
      F(mx - 20, ry0 + 2, 40, rh - 3, 'rgba(255,214,150,.18)');
      P([mx - 24, ry0 - 4, mx, ry0 - 13, mx + 24, ry0 - 4], '#4a4288');
      P([mx - 24, ry0 - 4, mx, ry0 - 13.5, mx, ry0 - 12.5, mx - 22, ry0 - 4], SN);
      P(
        [mx + 24, ry0 - 4, mx, ry0 - 13.5, mx, ry0 - 12.5, mx + 22, ry0 - 4],
        'rgba(232,236,255,.7)',
      );
      F(mx - 16, ry0 - 2.5, 32, 1, '#c9a860');
    }
    // the Siegessäule (66.9 m): the square plinth with its bronze reliefs, on it the round hall
    // of columns lit gold by its mosaic, the floodlit fluted column in four drums with the gilded
    // garlands of cannon barrels between them, the capital and its gallery, Victoria in gold
    // (8.3 m) with wings and laurel wreath
    {
      const cx = 330.5,
        sh = (G * 0.48) | 0,
        tp = G - sh,
        GD = '#e8c060',
        hy = G - 19,
        lg = g.createRadialGradient(cx, tp, 1, cx, tp, 16);
      lg.addColorStop(0, 'rgba(255,214,120,.4)');
      lg.addColorStop(1, 'rgba(255,214,120,0)');
      g.fillStyle = lg;
      g.fillRect(cx - 16, tp - 16, 32, 32);
      // the plinth: steps, the block with its relief band
      F(cx - 16, G - 2, 32, 2, '#3a3474');
      F(cx - 14, G - 9, 28, 7, '#443e80');
      F(cx - 12, G - 7.5, 24, 3.5, 'rgba(120,96,70,.55)');
      for (let xx = cx - 11.5; xx < cx + 11.5; xx += 2)
        F(xx, G - 7, 1, 2.5, 'rgba(220,190,130,.35)');
      F(cx - 14.5, G - 9.5, 29, 1, '#5a52a0');
      F(cx - 14.5, G - 10, 29, 0.5, SN);
      // the hall: columns before the gold of the mosaic, its cornice
      F(cx - 10, hy + 1, 20, 8.5, '#c89848');
      F(cx - 10, hy + 1, 20, 3, '#e8c070');
      for (let xx = cx - 10; xx < cx + 10; xx += 2.5) F(xx, hy + 1, 1, 8.5, '#3e3878');
      F(cx + 6, hy + 1, 4, 8.5, 'rgba(20,16,50,.35)');
      F(cx - 11, hy, 22, 1.5, '#4a4288');
      F(cx - 11, hy - 0.5, 22, 0.5, SN);
      // the column: four fluted drums, lit from below, the gilded garlands between them
      F(cx - 3, tp + 8, 6, hy - tp - 8, '#4a4290');
      F(cx - 3, tp + 8, 1.5, hy - tp - 8, '#7a70c0');
      F(cx + 1.5, tp + 8, 1.5, hy - tp - 8, '#3a3478');
      for (let xx = cx - 1; xx < cx + 2; xx += 1.5)
        F(xx, tp + 8, 0.5, hy - tp - 8, 'rgba(20,16,50,.3)');
      const sg = g.createLinearGradient(0, hy, 0, tp + 8);
      sg.addColorStop(0, 'rgba(255,214,150,.35)');
      sg.addColorStop(1, 'rgba(255,214,150,.05)');
      g.fillStyle = sg;
      g.fillRect(cx - 3, tp + 8, 6, hy - tp - 8);
      for (let k = 1; k < 4; k++) {
        const y = hp(hy - ((hy - tp - 8) * k) / 4);
        F(cx - 3.5, y, 7, 2.5, '#b8902a');
        F(cx - 3.5, y, 7, 0.8, GD);
        for (let xx = cx - 3; xx < cx + 3.5; xx += 1) F(xx, y + 0.8, 0.5, 1.7, '#8a6a20');
        F(cx - 3.5, y + 2.5, 7, 0.5, 'rgba(232,192,96,.45)');
      }
      F(cx - 3.5, tp + 6, 7, 2, '#4a4290');
      F(cx - 4.5, tp + 5.5, 9, 0.8, '#6a62b0');
      for (let xx = cx - 4; xx < cx + 4.5; xx += 1.5) F(xx, tp + 4.5, 0.5, 1, '#6a62b0');
      P([cx - 1.5, tp + 5.5, cx, tp - 1, cx + 1.5, tp + 5.5], GD);
      F(cx - 0.5, tp - 2.2, 1, 1.2, GD);
      P([cx - 0.5, tp + 0.5, cx - 4, tp - 3, cx - 1, tp + 2.5], GD);
      P([cx + 0.5, tp + 0.5, cx + 3.5, tp - 3.5, cx + 1, tp + 2.5], GD);
      F(cx + 2, tp - 5, 0.5, 4, GD);
      g.strokeStyle = GD;
      g.lineWidth = 0.4;
      g.beginPath();
      g.arc(cx + 2.25, tp - 5.6, 1, 0, 7);
      g.stroke();
      F(cx - 2.5, tp - 3, 0.4, 8, GD);
    }
    // the Tiergarten: bare crowns in the mist, the lamps along the avenue
    for (let p = 0; p < 640; p += 2) {
      const th = 3 + Math.sin(p * 0.09) * 2 + Math.sin(p * 0.31) * 1.5 + rnd() * 2;
      F(p, G - th, 2, th, 'rgba(38,46,88,.85)');
      if (rnd() < 0.25) F(p, G - th, 1, 0.5, 'rgba(232,236,255,.4)');
    }
    for (let p = 6; p < 640; p += 13) F(p, G - 2.5, 1, 1, '#ffd27a');
    haze(g, 640);
  });
  yield;
  // Pariser Platz: the hotel with flags, its lit canopy, a garland and firs at the door; the
  // big Christmas tree; the gate in floodlight with its guard houses: fluted Doric columns,
  // passages that look through to the avenue's lamps and trees, triglyphs and metopes, the
  // attic with its relief, the Quadriga in copper green; the glass front of the academy with its
  // lit floors and people inside, an embassy with flags; visitors taking pictures
  const mid = layer(480, H, (g) => {
    const { F, P } = pen(g),
      hp_ = Math.min(96, Math.max(60, G * 0.48)) | 0,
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
    // the hotel
    palace(g, 0, 118, hp_, '#4a4070', wins, { lit: 0.6, roof: '#2a2450' });
    for (const fx of [20, 58, 96]) {
      F(fx, G - hp_ - 22, 0.5, 13, '#c9ccd6');
      dyn.push([
        'flag',
        fx,
        G - hp_ - 22,
        0,
        fx === 58 ? ['#d8343a', '#f2f2f2', '#d8343a'] : ['#1a1a1a', '#d8343a', '#ffcc00'],
      ]);
    }
    for (let i = 0; i <= 58; i++) {
      const gx = 2 + i * 2,
        gy = G - 15.5 + Math.abs(Math.sin((i / 58) * Math.PI * 4)) * 1.5;
      F(gx, gy, 2, 1, '#1f4a30');
      if (i % 2) F(gx + 0.5, gy + 1, 0.5, 0.5, '#fff2c0');
    }
    P([38, G - 17, 80, G - 17, 78, G - 14, 40, G - 14], '#2a2450');
    F(40, G - 14, 38, 0.8, '#ffcf8a');
    F(38, G - 17.5, 42, 0.5, SN);
    pxText(g, 'HOTEL', 49, G - 21.5, '#ffd27a', 0.75, 'rgba(255,210,122,.3)');
    for (const px of [36, 82]) {
      F(px - 2, G - 3, 4, 3, '#6a4430');
      P([px, G - 13, px - 3.5, G - 3, px + 3.5, G - 3], '#1f5a3c');
      P([px, G - 13, px - 3.5, G - 3, px - 1, G - 3], '#2a6a48');
      for (let k = 0; k < 6; k++)
        F(px - 2.5 + ((k * 2.3) % 5), G - 11 + k * 1.4, 0.5, 0.5, '#fff2c0');
      F(px - 0.5, G - 14, 1, 1, '#ffd25f');
    }
    // the Christmas tree on the square
    const gx = 175,
      gw = 150,
      gh = Math.min(84, Math.max(58, G * 0.42)) | 0,
      ch = (gh * 0.56) | 0,
      ct = G - 5 - ch,
      et = ct - 12,
      at = et - ((gh * 0.16) | 0) - 2,
      aw = 100;
    xmasTree(g, 130, (gh * 0.7) | 0);
    // the guard houses: four columns before a dark hall, the entablature, a low roof
    for (const wx of [gx - 34, gx + gw + 2]) {
      const wt = G - ((gh * 0.42) | 0);
      F(wx, wt, 32, G - wt, '#2a2040');
      F(wx + 1, wt + 5, 30, G - wt - 5, '#3a2c44');
      const wg = g.createLinearGradient(0, wt, 0, G);
      wg.addColorStop(0, 'rgba(255,200,130,0)');
      wg.addColorStop(1, 'rgba(255,190,120,.3)');
      g.fillStyle = wg;
      g.fillRect(wx + 1, wt + 5, 30, G - wt - 5);
      for (let c = 2; c < 31; c += 9) {
        g.fillStyle = warm(g, wt + 4, G);
        g.fillRect(wx + c, wt + 5, 4, G - wt - 7);
        for (let k = 0.75; k < 4; k += 1.2)
          F(wx + c + k, wt + 6, 0.4, G - wt - 9, 'rgba(110,60,40,.35)');
        F(wx + c + 3.2, wt + 6, 0.8, G - wt - 9, 'rgba(0,0,0,.25)');
        F(wx + c - 0.5, wt + 4, 5, 1.2, '#d2c0a2');
        F(wx + c - 0.5, G - 3, 5, 1.5, '#b08058');
      }
      g.fillStyle = warm(g, wt - 2, wt + 4);
      g.fillRect(wx - 1, wt, 34, 4);
      for (let i = wx; i < wx + 32; i += 4) F(i, wt + 1, 1.5, 2, 'rgba(90,50,40,.45)');
      F(wx - 1.5, wt - 0.5, 35, 1, '#d2c0a2');
      for (let k = 0; k < 4; k++) F(wx + 3 + k * 3, wt - 1.5 - k, 26 - k * 6, 1, '#c9a878');
      snowLine(g, wx - 1.5, wt - 1.5, 35);
      F(wx - 1, G - 2, 34, 2, '#5a4050');
    }
    // the gate: plinth and steps
    F(gx - 2, G - 5, gw + 4, 5, '#5a4050');
    F(gx - 2, G - 5, gw + 4, 1, '#7a5a5a');
    F(gx - 2, G - 2.5, gw + 4, 0.5, '#6a4a54');
    // six slender columns (15 m high, 1.75 m thick: about 8.5 to 1), the middle passage half as
    // wide again as the four others (5.65 m to 3.8 m)
    const CW = 6,
      cols = [3, 29, 55, 89, 115, 141];
    // the passages: the gate's depth in shade, a coffered ceiling, and through them the avenue
    // beyond: the night, bare trees, its lamps, light on the ground
    for (let i = 0; i < 5; i++) {
      const a = gx + cols[i] + CW,
        b = gx + cols[i + 1],
        ox0 = a + 2.5,
        ow = b - a - 5,
        oy = ct + 5,
        sk = g.createLinearGradient(0, oy, 0, G - 5);
      F(a, ct, b - a, G - 5 - ct, '#1c1838');
      sk.addColorStop(0, '#1e2860');
      sk.addColorStop(1, '#3a3458');
      g.fillStyle = sk;
      g.fillRect(ox0, oy, ow, G - 5 - oy);
      for (let xx = ox0; xx < ox0 + ow; xx += 1) {
        const th = 5 + Math.sin(xx * 0.7 + i) * 1.5 + rnd() * 2;
        F(xx, G - 9 - th, 1, th + 1, '#1a2048');
      }
      for (let xx = ox0 + 1.5; xx < ox0 + ow - 1; xx += ow / 4) {
        F(xx, G - 13, 0.3, 4, '#141838');
        F(xx - 0.25, G - 13.5, 1, 0.8, '#ffd27a');
      }
      F(ox0, G - 9, ow, 4, 'rgba(255,200,140,.22)');
      F(a, ct, 2.5, G - 5 - ct, '#2a2244');
      F(b - 2.5, ct, 2.5, G - 5 - ct, '#241e3c');
      F(a, ct, b - a, 3, '#2a2244');
      for (let xx = a + 1; xx < b - 1; xx += 3) F(xx, ct + 0.75, 2, 1.5, '#1c1838');
      const pg = g.createLinearGradient(0, ct, 0, G - 5);
      pg.addColorStop(0, 'rgba(255,200,130,0)');
      pg.addColorStop(1, 'rgba(255,190,120,.28)');
      g.fillStyle = pg;
      g.fillRect(a, ct, b - a, G - 5 - ct);
    }
    // the columns: fluted, lit on the left, in shade on the right, Doric capitals and bases
    for (const c of cols) {
      const cx = gx + c;
      g.fillStyle = warm(g, ct, G - 5);
      g.fillRect(cx, ct + 3, CW, ch - 4);
      for (let k = 1; k < CW; k += 1.5) F(cx + k, ct + 4, 0.5, ch - 6, 'rgba(120,70,40,.35)');
      F(cx + 0.5, ct + 4, 0.75, ch - 6, 'rgba(255,240,200,.25)');
      F(cx + CW - 1.5, ct + 4, 1.5, ch - 6, 'rgba(0,0,0,.3)');
      F(cx - 0.5, ct + 1.5, CW + 1, 1.5, '#c8b496');
      F(cx - 1, ct, CW + 2, 1.5, '#dcc8a8');
      F(cx - 1, G - 7, CW + 2, 2, '#b08058');
      F(cx - 0.5, G - 7.5, CW + 1, 0.5, '#c9a070');
    }
    // the entablature: architrave, the frieze of triglyphs and metopes, the cornice with dentils
    g.fillStyle = warm(g, et, ct);
    g.fillRect(gx - 2, et, gw + 4, 12);
    F(gx - 2, et + 7, gw + 4, 0.5, '#b08058');
    for (let i = gx; i < gx + gw; i += 6) {
      F(i, et + 2, 2.5, 4.5, 'rgba(90,50,40,.5)');
      F(i + 0.75, et + 2, 0.4, 4.5, 'rgba(40,20,20,.5)');
      F(i + 1.5, et + 2, 0.4, 4.5, 'rgba(40,20,20,.5)');
      F(i + 3.5, et + 3, 1.5, 2.5, 'rgba(255,230,190,.35)');
    }
    F(gx - 3.5, et - 1, gw + 7, 1.5, '#e0cca8');
    for (let i = gx - 3; i < gx + gw + 3; i += 1.5)
      F(i, et + 0.5, 0.75, 0.75, 'rgba(90,50,40,.45)');
    snowLine(g, gx - 3.5, et - 2, gw + 7);
    // the attic: the relief of the procession in its panel, the stepped base of the Quadriga
    const ax0 = gx + (gw - aw) / 2;
    g.fillStyle = warm(g, at, et);
    g.fillRect(ax0, at + 4, aw, et - at - 4);
    F(ax0 - 1, et - 2, aw + 2, 1, '#c9a070');
    F(ax0 + 6, at + 6, aw - 12, et - at - 9, 'rgba(110,70,50,.45)');
    for (let i = 0; i < 26; i++)
      F(
        ax0 + 8 + i * 3.4,
        at + 7 + (i % 3) * 0.5,
        1.5,
        et - at - 12 - (i % 3) * 0.5,
        'rgba(255,230,180,.4)',
      );
    for (let k = 0; k < 4; k++) {
      g.fillStyle = warm(g, at, et);
      g.fillRect(gx + gw / 2 - 30 + k * 5, at + 3 - k, 60 - k * 10, 1);
    }
    snowLine(g, ax0, at + 3, aw);
    // the floodlights' wash
    const fl = g.createRadialGradient(gx + gw / 2, G, 4, gx + gw / 2, G, gw * 0.75);
    fl.addColorStop(0, 'rgba(255,200,120,.12)');
    fl.addColorStop(1, 'rgba(255,200,120,0)');
    g.fillStyle = fl;
    g.fillRect(gx - 40, G - gh - 30, gw + 80, gh + 30);
    // the Quadriga as Pariser Platz sees it, from the front: four horses abreast, a foreleg
    // raised, the outer two turning their heads away; the chariot behind them, Victoria with her
    // wings spread and the staff with the wreath, the iron cross and the eagle; snow on them
    {
      const qx = gx + gw / 2,
        qy = at - 1,
        CU = '#3f8a74',
        CD = '#2a6656',
        CH = '#8ad0b0',
        GD = '#c9b060',
        horse = (hx, tl, cu) => {
          const hh = hx + tl * 2;
          // legs, the right foreleg raised and bent
          F(hx - 2, qy - 5, 1, 5, cu);
          F(hx - 2, qy - 0.8, 1.4, 0.8, CD);
          F(hx + 1, qy - 6, 1, 3, cu);
          F(hx + 1, qy - 3.5, 2, 1, cu);
          // the rounded chest, lit from the left
          P(
            [
              hx - 2.4,
              qy - 4.5,
              hx - 3,
              qy - 8,
              hx - 1.8,
              qy - 10,
              hx + 1.8,
              qy - 10,
              hx + 3,
              qy - 8,
              hx + 2.4,
              qy - 4.5,
            ],
            cu,
          );
          P(
            [
              hx - 2.4,
              qy - 4.5,
              hx - 3,
              qy - 8,
              hx - 1.8,
              qy - 10,
              hx - 1.2,
              qy - 10,
              hx - 1.8,
              qy - 4.5,
            ],
            CH,
          );
          // the arched neck with its mane, then the long face turned by tl
          P(
            [
              hx - 1.6,
              qy - 9.6,
              hx - 1 + tl,
              qy - 14.5,
              hx + 1 + tl,
              qy - 14.5,
              hx + 1.6,
              qy - 9.6,
            ],
            cu,
          );
          F(hx + (tl > 0 ? -1.3 : 0.7) + tl * 0.5, qy - 14, 0.7, 4.2, CD);
          P([hh - 1.5, qy - 18.5, hh + 1.5, qy - 18.5, hh + 0.8, qy - 13, hh - 0.8, qy - 13], cu);
          P([hh - 1.5, qy - 18.5, hh - 0.6, qy - 18.5, hh - 0.4, qy - 13, hh - 0.8, qy - 13], CH);
          F(hh - 0.6, qy - 13.6, 1.2, 0.6, CD);
          F(hh - 1.4, qy - 16.2, 2.8, 0.35, GD);
          // pricked ears and a little snow between them
          P([hh - 1.5, qy - 18.5, hh - 1.2, qy - 19.7, hh - 0.6, qy - 18.5], cu);
          P([hh + 0.6, qy - 18.5, hh + 1.2, qy - 19.7, hh + 1.5, qy - 18.5], cu);
          F(hh - 0.6, qy - 18.9, 1.2, 0.45, SN);
        };
      F(qx - 18, qy - 1, 36, 1.5, '#c9a070');
      F(qx - 7, qy - 13, 14, 6, CD);
      F(qx - 7, qy - 13, 14, 0.6, CH);
      F(qx - 7, qy - 13.5, 14, 0.5, SN);
      P([qx - 1, qy - 22, qx - 10, qy - 28, qx - 7.5, qy - 21, qx - 6, qy - 16], CD);
      P([qx + 1, qy - 22, qx + 10, qy - 28, qx + 7.5, qy - 21, qx + 6, qy - 16], CD);
      for (const sg of [-1, 1]) {
        F(qx + sg * 4 - 0.25, qy - 23, 0.5, 4, CH);
        F(qx + sg * 6.5 - 0.25, qy - 25, 0.5, 4, CH);
      }
      P([qx - 3, qy - 12, qx - 1.2, qy - 24, qx + 1.2, qy - 24, qx + 3, qy - 12], CU);
      P([qx - 3, qy - 12, qx - 1.2, qy - 24, qx - 0.4, qy - 24, qx - 1.5, qy - 12], CH);
      F(qx - 0.8, qy - 26.5, 1.6, 2.3, CU);
      F(qx - 0.8, qy - 27, 1.6, 0.5, SN);
      F(qx - 4, qy - 22.5, 3, 0.8, CU);
      F(qx - 3.8, qy - 36, 0.6, 18, GD);
      g.strokeStyle = GD;
      g.lineWidth = 0.6;
      g.beginPath();
      g.arc(qx - 3.5, qy - 37.5, 2.2, 0, 7);
      g.stroke();
      F(qx - 4.5, qy - 38, 2, 0.5, GD);
      F(qx - 3.75, qy - 38.75, 0.5, 2, GD);
      F(qx - 4.75, qy - 41, 2.5, 1, GD);
      P([qx - 4.75, qy - 41, qx - 6.5, qy - 42.5, qx - 4.5, qy - 40.5], GD);
      P([qx - 2.25, qy - 41, qx - 0.5, qy - 42.5, qx - 2.5, qy - 40.5], GD);
      for (const [hx, tl] of [
        [qx - 13.5, -1],
        [qx + 13.5, 1],
        [qx - 4.5, -0.3],
        [qx + 4.5, 0.3],
      ])
        horse(hx, tl, Math.abs(tl) > 0.5 ? CD : CU);
      dyn.push(['glint', qx - 3.5, qy - 37.5]);
    }
    // the academy: a glass front, floors lit from their ceilings, stairs and people inside
    {
      const ax = 364,
        aw2 = 60,
        atp = G - ((hp_ * 0.92) | 0);
      F(ax, atp, aw2, G - atp, '#1c2448');
      for (let y = atp + 3; y + 12 <= G; y += 12) {
        F(ax + 1, y, aw2 - 2, 10, '#2a3664');
        F(ax + 1, y, aw2 - 2, 1, '#cfe0ff');
        F(ax + 1, y + 1, aw2 - 2, 3, 'rgba(207,224,255,.25)');
        F(ax, y + 10, aw2, 2, '#3a4a7a');
        for (let k = 0; k < 2; k++)
          if (rnd() < 0.7) {
            const px = ax + 4 + rnd() * (aw2 - 10);
            F(px, y + 5, 1.5, 5, '#141a38');
            F(px + 0.25, y + 4, 1, 1, '#141a38');
          }
        if (rnd() < 0.6) F(ax + 6 + rnd() * (aw2 - 14), y + 6, 3, 4, '#2a5a3a');
      }
      for (let k = 0; k < 12; k++) {
        const sy = G - 3 - k * 2.4;
        if (sy > atp + 3) F(ax + aw2 - 14 + k * 0.9, sy, 3, 0.6, '#9ab0e0');
      }
      for (let xx = ax + 6; xx < ax + aw2; xx += 10) F(xx, atp, 0.75, G - atp, '#3a4a7a');
      P([ax + 4, atp + 2, ax + 16, atp + 2, ax + 4, atp + 30], 'rgba(200,220,255,.1)');
      P(
        [ax + 30, atp + 10, ax + 44, atp + 10, ax + 26, G - 10, ax + 14, G - 10],
        'rgba(200,220,255,.07)',
      );
      F(ax - 0.5, atp - 1, aw2 + 1, 1, '#2a3664');
      F(ax - 0.5, atp - 1.5, aw2 + 1, 0.5, SN);
    }
    // an embassy with flags
    palace(g, 426, 54, (hp_ * 0.88) | 0, '#3e3a6a', wins, { lit: 0.45, cool: 1 });
    for (const fx of [438, 466]) {
      F(fx, G - ((hp_ * 0.88) | 0) - 19, 0.5, 13, '#c9ccd6');
      dyn.push([
        'flag',
        fx,
        G - ((hp_ * 0.88) | 0) - 19,
        0,
        fx === 438 ? ['#1a1a1a', '#d8343a', '#ffcc00'] : ['#d8343a', '#f2f2f2', '#d8343a'],
      ]);
    }
    // visitors on the square, some taking pictures of the gate
    fig(150, '#2f5a8a', '#d8343a', 1);
    fig(156, '#7a3a5a', '#ffd25f');
    fig(232, '#3a6a4a', '#f4eee0', 1);
    fig(268, '#5a3a6a', '#5fd3ff');
    fig(336, '#8a3a2a', '#2f8f7a', 1);
    fig(398, '#3a3a6a', '#ff5fa2');
  });
  yield;
  // where Rudi runs: crowd barriers, gas lamps with wreaths, a chestnut roaster's cart, trees
  // full of lights, the painted bear on its plinth, a horse-drawn carriage waiting with its
  // coachman, the square's information stele, a pedicab with its canopy
  const near = layer(384, H, (g) => {
    const { F, P } = pen(g),
      LY = G - 44;
    for (const p of [56, 248]) lampGlow(g, p, LY);
    lightTree(g, 110, 34, 90);
    lightTree(g, 310, 30, 80);
    for (let k = 0; k < 2; k++) {
      const fx = 6 + k * 17;
      F(fx, G - 11, 16, 1, '#9a9cbc');
      F(fx, G - 3, 16, 0.75, '#9a9cbc');
      for (let i = 0; i <= 16; i += 2) F(fx + i, G - 11, 0.5, 8, '#9a9cbc');
      F(fx - 1, G - 2, 3, 2, '#5a5c7a');
      F(fx + 14, G - 2, 3, 2, '#5a5c7a');
      F(fx, G - 11.6, 16, 0.6, SN);
    }
    // the chestnut roaster: a cart with a striped roof, the drum over glowing coals, the stove
    // pipe with smoke, paper bags
    {
      const mx = 72,
        rg = g.createRadialGradient(mx + 10, G - 12, 1, mx + 10, G - 12, 12);
      rg.addColorStop(0, 'rgba(255,140,60,.35)');
      rg.addColorStop(1, 'rgba(255,140,60,0)');
      g.fillStyle = rg;
      g.fillRect(mx - 2, G - 24, 24, 24);
      F(mx, G - 12, 20, 8, '#3a2a2a');
      F(mx, G - 12, 20, 1, '#5a4040');
      F(mx + 4, G - 10, 12, 4, '#ff7a2a');
      F(mx + 5, G - 9.5, 10, 1.5, '#ffd25f');
      for (let k = 0; k < 5; k++) F(mx + 5 + k * 2, G - 11.5, 1.5, 1, '#6a3a1a');
      g.fillStyle = '#2a2a3a';
      for (const wx of [mx + 4, mx + 16]) {
        g.beginPath();
        g.arc(wx, G - 2.5, 2.5, 0, 7);
        g.fill();
      }
      F(mx + 15, G - 22, 1.5, 10, '#2a2a3a');
      for (const [ox, oy, r] of [
        [16, -25, 1.5],
        [17.5, -28, 2],
        [19.5, -31.5, 2.5],
      ]) {
        g.fillStyle = 'rgba(201,204,214,.35)';
        g.beginPath();
        g.arc(mx + ox, G + oy, r, 0, 7);
        g.fill();
      }
      F(mx + 2, G - 19, 0.75, 7, '#5a5c7a');
      for (let i = 0; i < 6; i++)
        P(
          [
            mx - 2 + i * 2.5,
            G - 19,
            mx + 0.5 + i * 2.5,
            G - 19,
            mx + 1 + i * 2.5,
            G - 17,
            mx - 2.5 + i * 2.5,
            G - 17,
          ],
          i % 2 ? '#f4eee0' : '#d8343a',
        );
      F(mx - 2.5, G - 19.5, 15, 0.5, SN);
      for (let k = 0; k < 3; k++) {
        F(mx + 1 + k * 1.8, G - 14.5, 1.5, 2.5, '#d8b080');
        F(mx + 1 + k * 1.8, G - 14.5, 1.5, 0.5, '#f4e0b0');
      }
    }
    // the painted bear: arms raised, a coat of stars, hearts and dots, on a plinth
    {
      const bq = 150,
        by = G - 4,
        cs = ['#d8343a', '#ffd25f', '#5fd3ff', '#ff5fa2', '#b6ff5f', '#ffffff'];
      F(bq - 8, by, 18, 4, '#6a6c8a');
      F(bq - 8, by, 18, 0.75, '#8a8cab');
      F(bq - 3, by + 1.5, 8, 1.5, '#c9a860');
      g.fillStyle = '#2a6ab8';
      g.fillRect(bq - 4, by - 8, 4, 8);
      g.fillRect(bq + 2, by - 8, 4, 8);
      g.beginPath();
      g.ellipse(bq + 1, by - 15, 6.5, 8, 0, 0, 7);
      g.fill();
      g.beginPath();
      g.arc(bq + 1, by - 25, 4.5, 0, 7);
      g.fill();
      g.fillRect(bq - 4, by - 30, 3, 3);
      g.fillRect(bq + 3, by - 30, 3, 3);
      for (const [tx, ro] of [
        [bq - 5, -0.8],
        [bq + 7, 0.8],
      ]) {
        g.save();
        g.translate(tx, by - 19);
        g.rotate(ro);
        g.fillRect(ro < 0 ? -2 : -1.5, -9, 3.5, 10);
        g.restore();
      }
      g.fillStyle = 'rgba(0,0,0,.25)';
      g.beginPath();
      g.ellipse(bq + 4, by - 14, 3, 7, 0, 0, 7);
      g.fill();
      for (let i = 0; i < 26; i++) {
        const a = rnd() * 6.283,
          r = Math.sqrt(rnd());
        F(bq + 1 + Math.cos(a) * r * 5, by - 15 + Math.sin(a) * r * 6.5, 1.5, 1.5, cs[i % 6]);
      }
      P(starPts(bq + 1, by - 17, 2.2, 1), '#ffd25f');
      for (let k = 0; k < 5; k++) F(bq - 4 + k * 2.2, by - 7, 1, 1, '#ffd25f');
      F(bq - 1.5, by - 26, 1.5, 1.5, '#f2f2f2');
      F(bq + 2.5, by - 26, 1.5, 1.5, '#f2f2f2');
      F(bq - 1, by - 25.5, 0.75, 0.75, '#111');
      F(bq + 3, by - 25.5, 0.75, 0.75, '#111');
      F(bq + 0.5, by - 23, 1.5, 1, '#111');
      F(bq - 3, by - 22, 1, 12, 'rgba(255,255,255,.25)');
      F(bq - 2, by - 30.5, 6, 0.6, SN);
      F(bq - 4, by - 31, 3, 0.6, SN);
      F(bq + 3, by - 31, 3, 0.6, SN);
    }
    // the carriage: a curved body in red lacquer with gold lines and a door, red seats, the
    // folded hood, lanterns, wheels with gold spokes, the coachman in his top hat on the box,
    // the white horse in harness with a red blanket and a plume
    {
      const kx = 172,
        LQ = '#6a1a2a';
      g.fillStyle = 'rgba(255,214,140,.25)';
      for (const lx of [kx + 2.5, kx + 29]) {
        g.beginPath();
        g.arc(lx + 0.75, G - 19, 4, 0, 7);
        g.fill();
      }
      P(
        [kx + 1, G - 17, kx + 2.5, G - 24, kx + 6, G - 26, kx + 10, G - 25, kx + 11, G - 17],
        '#1c1a28',
      );
      g.strokeStyle = '#3a3848';
      g.lineWidth = 0.5;
      g.beginPath();
      for (const k of [3, 5.5, 8]) {
        g.moveTo(kx + k, G - 17);
        g.quadraticCurveTo(kx + k - 0.5, G - 22, kx + k + 1, G - 24.5);
      }
      g.stroke();
      F(kx + 11, G - 19, 10, 2.5, '#a8343a');
      F(kx + 11, G - 19, 10, 0.5, '#c8545a');
      P(
        [
          kx + 1,
          G - 17,
          kx + 25,
          G - 17,
          kx + 24,
          G - 12,
          kx + 20,
          G - 9.5,
          kx + 6,
          G - 9.5,
          kx + 2,
          G - 12,
        ],
        LQ,
      );
      F(kx + 1, G - 17, 24, 0.6, '#c9a860');
      F(kx + 6, G - 10.2, 14, 0.5, '#c9a860');
      F(kx + 11, G - 16, 7, 5, '#5a1424');
      g.strokeStyle = '#c9a860';
      g.strokeRect(kx + 11, G - 16, 7, 5);
      F(kx + 16.5, G - 13.5, 1, 0.5, '#c9a860');
      F(kx + 24, G - 20.5, 6, 3.5, LQ);
      F(kx + 24, G - 20.5, 6, 0.5, '#c9a860');
      F(kx + 25, G - 17, 1, 5, '#2a1a20');
      F(kx + 26, G - 12.5, 5, 0.8, '#2a1a20');
      for (const lx of [kx + 2.5, kx + 29]) {
        F(lx, G - 21, 1.5, 2.5, '#ffd27a');
        F(lx - 0.25, G - 21.5, 2, 0.5, '#c9a860');
        F(lx + 0.5, G - 18.5, 0.5, 1.5, '#2a1a20');
      }
      g.beginPath();
      for (const [wx, wr] of [
        [kx + 7, 6],
        [kx + 23, 4.5],
      ]) {
        g.moveTo(wx + wr, G - wr);
        g.arc(wx, G - wr, wr, 0, 7);
        for (let k = 0; k < 6; k++) {
          const a = (k * Math.PI) / 3;
          g.moveTo(wx, G - wr);
          g.lineTo(wx + Math.cos(a) * wr, G - wr + Math.sin(a) * wr);
        }
      }
      g.stroke();
      F(kx + 6, G - 7, 2, 2, '#c9a860');
      F(kx + 22, G - 5.5, 2, 2, '#c9a860');
      F(kx + 25.5, G - 27, 3, 6.5, '#1c1b3e');
      F(kx + 25.5, G - 25, 3, 1, '#d8343a');
      F(kx + 26, G - 29, 2, 2, '#e8b177');
      F(kx + 25.5, G - 33, 3, 3.5, '#111122');
      F(kx + 24.5, G - 29.75, 5, 0.8, '#111122');
      F(kx + 25.5, G - 33.5, 3, 0.5, SN);
      F(kx + 28, G - 25, 3, 0.8, '#1c1b3e');
      g.strokeStyle = '#4a3020';
      g.beginPath();
      g.moveTo(kx + 30.5, G - 24.5);
      g.lineTo(kx + 52, G - 19.5);
      g.moveTo(kx + 30, G - 13);
      g.lineTo(kx + 38, G - 13);
      g.stroke();
      const hx = kx + 36,
        HW = '#d8d4e0',
        HS = '#a8a4b8';
      F(hx + 0.5, G - 10, 1.2, 10, HS);
      F(hx + 3, G - 10, 1.2, 10, HW);
      F(hx + 12, G - 10, 1.2, 10, HS);
      F(hx + 14.5, G - 10, 1.2, 10, HW);
      for (const lx of [hx + 0.5, hx + 3, hx + 12, hx + 14.5]) F(lx, G - 1, 1.2, 1, '#2a2030');
      P(
        [
          hx - 1,
          G - 14,
          hx,
          G - 16.5,
          hx + 15,
          G - 16.5,
          hx + 16.5,
          G - 14,
          hx + 15,
          G - 10,
          hx,
          G - 10,
        ],
        HW,
      );
      F(hx, G - 11.5, 15, 1.5, HS);
      P([hx - 1, G - 14, hx - 2.5, G - 8, hx - 1.5, G - 8, hx, G - 13], '#9a98b0');
      F(hx + 1, G - 16.8, 10, 5.5, '#a8343a');
      F(hx + 1, G - 11.6, 10, 0.6, '#c9a860');
      F(hx + 1, G - 16.8, 10, 0.5, '#c9a860');
      P([hx + 13, G - 16, hx + 16, G - 24, hx + 19, G - 23.5, hx + 17.5, G - 14], HW);
      P([hx + 16, G - 24, hx + 21, G - 21.5, hx + 20.5, G - 20, hx + 17.5, G - 21], HW);
      F(hx + 15.5, G - 24, 1.2, 6, '#9a98b0');
      F(hx + 18, G - 22.5, 0.8, 0.8, '#1c1b2e');
      F(hx + 20, G - 21, 1, 0.8, '#8a7a8a');
      F(hx + 16.5, G - 25.5, 0.6, 1.5, HW);
      F(hx + 17, G - 28.5, 1, 3, '#f4eee0');
      F(hx + 17, G - 29, 1, 1, '#d8343a');
      F(hx + 14, G - 19.5, 1, 4.5, '#2a2030');
      F(hx + 16.5, G - 22, 4.5, 0.6, '#2a2030');
      F(hx + 17.5, G - 23, 1.2, 1.5, '#2a2030');
    }
    // the information stele: a map with the square and the gate, a title in small capitals
    {
      const sx = 268;
      F(sx, G - 24, 13, 24, '#2a2a50');
      F(sx, G - 24, 1, 24, '#3e3e6a');
      F(sx + 1, G - 23, 11, 13, '#e8ecff');
      pxText(g, 'PARISER', sx + 1.75, G - 22.25, '#1f3a6a', 0.33);
      pxText(g, 'PLATZ', sx + 2.75, G - 19.75, '#1f3a6a', 0.33);
      F(sx + 2, G - 16.5, 9, 5.5, '#c8d8b0');
      F(sx + 2, G - 14, 9, 0.75, '#e8a040');
      F(sx + 6, G - 16.5, 0.75, 5.5, '#ffffff');
      F(sx + 7, G - 15.5, 2, 1.5, '#8a4a3a');
      F(sx + 1, G - 9, 11, 1, '#d8343a');
      F(sx - 0.5, G - 24.6, 14, 0.7, SN);
    }
    // the pedicab: the rider on the bike in front, the cabin with its canopy, a lamp
    {
      const rx = 328;
      g.strokeStyle = '#2a2a40';
      g.lineWidth = 0.75;
      g.beginPath();
      for (const [wx, wr] of [
        [rx + 3, 3.5],
        [rx + 15, 3.5],
        [rx + 30, 3.5],
      ]) {
        g.moveTo(wx + wr, G - wr);
        g.arc(wx, G - wr, wr, 0, 7);
      }
      g.moveTo(rx + 30, G - 3.5);
      g.lineTo(rx + 25, G - 11);
      g.lineTo(rx + 20, G - 8);
      g.moveTo(rx + 25, G - 11);
      g.lineTo(rx + 28, G - 14);
      g.stroke();
      F(rx, G - 11, 18, 5, '#2f8f7a');
      F(rx, G - 11, 18, 0.6, '#5fd3b0');
      F(rx + 1, G - 15, 16, 4, '#24304a');
      P(
        [
          rx - 1,
          G - 15,
          rx + 1,
          G - 23,
          rx + 17,
          G - 23,
          rx + 19,
          G - 15,
          rx + 16,
          G - 15,
          rx + 15,
          G - 21,
          rx + 3,
          G - 21,
          rx + 2,
          G - 15,
        ],
        '#d8343a',
      );
      F(rx + 1, G - 23.5, 16, 0.6, SN);
      F(rx + 3, G - 20.5, 12, 0.5, '#f4eee0');
      F(rx + 21.5, G - 17, 3, 6, '#2a4a6a');
      F(rx + 22, G - 19.5, 2, 2, '#e8b177');
      F(rx + 21.5, G - 20.5, 3, 1.2, '#ffd25f');
      F(rx + 24, G - 15, 3.5, 1, '#2a4a6a');
      F(rx + 22, G - 11, 1, 4, '#1c1b3e');
      F(rx + 29, G - 14.5, 1.5, 1.5, '#fff6d0');
      F(rx - 0.5, G - 12, 1, 1, '#ff4a3a');
    }
    // the gas lamps, a wreath with a red bow on each post
    for (const p of [56, 248]) {
      gasLamp(g, p, LY);
      g.strokeStyle = '#2a6a48';
      g.lineWidth = 1.2;
      g.beginPath();
      g.arc(p + 2, LY + 16, 2.5, 0, 7);
      g.stroke();
      for (let k = 0; k < 6; k++) {
        const a = (k * Math.PI) / 3;
        F(
          p + 2 + Math.cos(a) * 2.5 - 0.25,
          LY + 16 + Math.sin(a) * 2.5 - 0.25,
          0.5,
          0.5,
          '#fff2c0',
        );
      }
      F(p + 1, LY + 18, 2, 1, '#d8343a');
      F(p + 0.75, LY + 19, 0.5, 1.5, '#d8343a');
      F(p + 2.75, LY + 19, 0.5, 1.5, '#d8343a');
    }
  });
  yield;
  // the square's light granite: big slabs in staggered rows, a lighter or darker one now and
  // then, snow at the edge and in patches, the carriage's wheel tracks and the horse's hoof
  // prints, footprints and Rudi's paws; in portrait the road below
  const gnd = layer(64, H - G, (g, w, h) => {
    const { F } = pen(g),
      sw = port ? 30 : h;
    F(0, 0, w, sw, '#625e80');
    for (let r = 0, y = 2; y < sw; r++, y += 8) {
      for (let xx = r % 2 ? 8 : 0; xx < w; xx += 16) {
        const k = rnd();
        if (k < 0.35) F(xx + 0.75, y + 0.75, 15.25, 7.25, k < 0.17 ? '#6c6890' : '#58547a');
        F(xx, y, 0.75, 8, '#46425e');
        F(xx + 1, y + 1, 14, 0.5, 'rgba(255,255,255,.08)');
      }
      F(0, y, w, 0.75, '#46425e');
    }
    F(0, 0, w, 1, '#9a9cbc');
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.6) F(i, 1, 1, 1, SN);
      if (rnd() < 0.25) F(i, 2 + ((rnd() * 4) | 0), 1, 1, SN);
    }
    for (let i = 0; i < 3; i++) {
      const sx = (rnd() * w) | 0,
        sy = 5 + ((rnd() * (sw - 8)) | 0);
      F(sx, sy, 5, 1, 'rgba(232,236,255,.5)');
      F(sx + 1, sy + 1, 3, 0.5, 'rgba(232,236,255,.35)');
    }
    const ty = Math.min(sw - 6, 13);
    F(0, ty, w, 0.6, 'rgba(40,40,70,.35)');
    F(0, ty + 4, w, 0.6, 'rgba(40,40,70,.35)');
    for (let xx = 3; xx < w; xx += 9) F(xx, ty + 1.6, 1.2, 1, 'rgba(40,40,70,.35)');
    for (const [fx, fy] of [
      [10, 6],
      [18, 8],
      [44, 5],
      [52, 7],
    ])
      F(fx, fy, 1.5, 0.8, 'rgba(40,40,70,.3)');
    for (const [px, py] of [
      [28, 9],
      [34, 7],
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
    lamps: [56, 248],
    lampY: G - 44,
    dFar: drawBeams,
    wins,
    dyn,
    walk: 7,
  };
}
