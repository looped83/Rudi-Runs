/*
 * Rudi Runs – zone 6/14 (ZN[5]): Museumsinsel – Berliner Dom and Lustgarten in the snow.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
function* zDom(port) {
  const bl = [],
    wins = [],
    dyn = [],
    // a window lit warm or cool by chance p, else dark
    lit = (p) => (rnd() < p ? (rnd() < 0.7 ? '#e0b060' : '#8aa0e0') : '#2a2660'),
    // stone in floodlight, top to bottom
    flood = (g, y0, y1, c0, c1, c2) => {
      const gr = g.createLinearGradient(0, y0, 0, y1);
      gr.addColorStop(0, c0);
      gr.addColorStop(0.55, c1);
      gr.addColorStop(1, c2);
      return gr;
    };
  // across the water: the Alte Nationalgalerie as a temple on its podium with the rider on the
  // stair and the colonnades, the Bode-Museum's dome at the tip of the island over the Spree
  // with a bridge, the Friedrichswerdersche Kirche in brick with its pinnacles, the Fernsehturm
  // and the Rotes Rathaus with its lit clock
  const far = layer(640, H, (g) => {
    const { F, P } = pen(g),
      CC = '#3e3678',
      HL = '#544c9a',
      CO = '#2e5a62';
    skyline(g, 640, G, G * 0.08, G * 0.22, FC);
    bl.push(tower(g, 470, (G * 0.88) | 0, FC));
    // the Alte Nationalgalerie
    {
      const nx = 44,
        nw = 44,
        pdh = (G * 0.1) | 0,
        tph = (G * 0.085) | 0,
        py = G - pdh,
        ty = py - tph,
        ncx = nx + nw / 2;
      for (const [c0, cw] of [
        [nx - 34, 26],
        [nx + nw + 8, 26],
      ]) {
        F(c0, G - 9, cw, 1.5, CC);
        F(c0, G - 9.5, cw, 0.5, SN);
        for (let k = c0 + 1; k < c0 + cw; k += 2.5) F(k, G - 7.5, 0.8, 7.5, '#7a70b0');
        for (let k = c0 + 2; k < c0 + cw - 1; k += 5) F(k, G - 3, 1, 1, '#ffd27a');
      }
      F(nx - 4, py, nw + 8, pdh, CC);
      F(nx - 4, py, nw + 8, 0.8, HL);
      for (let y = py + 3; y < G; y += 3) F(nx - 4, y, nw + 8, 0.4, 'rgba(0,0,0,.2)');
      for (let k = 0; k < 6; k++)
        F(
          ncx - 8 - k * 1.5,
          py + (k * pdh) / 6,
          16 + k * 3,
          pdh / 6,
          k % 2 ? '#4a4288' : '#544c94',
        );
      F(ncx - 3, py - 4, 6, 4, CC);
      F(ncx - 3, py - 7.5, 6, 2.5, '#2a3a48');
      F(ncx + 2, py - 9.5, 1.5, 3, '#2a3a48');
      F(ncx - 0.5, py - 10.5, 1.5, 3, '#2a3a48');
      F(ncx - 3, py - 5, 0.8, 1.5, '#2a3a48');
      F(ncx + 1.5, py - 5, 0.8, 1.5, '#2a3a48');
      F(ncx - 3, py - 8, 6, 0.5, SN);
      F(nx, ty, nw, tph, '#4a4288');
      for (let k = 0; k < 8; k++) F(nx + 2 + k * 5.6, ty + 3, 2, tph - 3, '#8a7eb8');
      F(nx, ty + 3, nw, tph - 3, 'rgba(255,214,150,.15)');
      F(nx - 2, ty, nw + 4, 1.2, HL);
      P([nx - 2, ty, ncx, ty - 7, nx + nw + 2, ty], '#4a4288');
      P([nx - 2, ty, ncx, ty - 7.5, ncx, ty - 6.5, nx, ty], SN);
      P([nx + nw + 2, ty, ncx, ty - 7.5, ncx, ty - 6.5, nx + nw, ty], 'rgba(232,236,255,.7)');
      F(ncx - 0.5, ty - 10, 1, 3, '#8a7eb8');
    }
    // the Bode-Museum at the tip of the island, the Spree and the Monbijou bridge
    {
      const b0 = 186,
        bw = 92,
        bh = (G * 0.15) | 0,
        by0 = G - bh,
        dcx = b0 + 16;
      F(b0 - 36, G - 4, bw + 66, 4, '#232a5e');
      F(b0, by0, bw, bh - 4, CC);
      for (let y = by0 + 3; y < G - 7; y += 4.5)
        for (let xx = b0 + 34; xx < b0 + bw - 3; xx += 4) {
          const c = lit(0.4);
          F(xx, y, 1.5, 2.5, c);
          if (c !== '#2a2660' && rnd() < 0.5)
            F(xx, G - 3.5 + rnd() * 2, 1.5, 0.5, 'rgba(224,176,96,.45)');
        }
      F(b0, by0, 32, bh - 4, '#4a4288');
      for (let k = b0 + 2; k < b0 + 31; k += 4) F(k, by0 + 2, 1, bh - 7, '#8a7eb8');
      F(b0, by0 + 2, 32, bh - 7, 'rgba(255,214,150,.12)');
      F(b0, by0 - 0.5, bw, 0.5, SN);
      F(dcx - 10, by0 - 8, 20, 8, '#4a4288');
      for (let k = dcx - 9; k < dcx + 9; k += 3) F(k, by0 - 7, 1, 7, '#7a70b0');
      g.fillStyle = CO;
      g.beginPath();
      g.ellipse(dcx, by0 - 8, 11, 10, 0, Math.PI, 0);
      g.fill();
      F(dcx - 1.5, by0 - 21, 3, 3, '#4a4288');
      F(dcx - 0.5, by0 - 25, 1, 4, '#c9a860');
      F(dcx - 6, by0 - 15, 4, 0.6, SN);
      F(dcx - 2, by0 - 17.5, 4, 0.6, SN);
      F(b0 - 34, G - 9, 32, 2.5, CC);
      F(b0 - 34, G - 9.5, 32, 0.5, SN);
      for (let k = 0; k < 4; k++) F(b0 - 33 + k * 9.5, G - 7, 2, 3, CC);
      for (let k = b0 - 32; k < b0 - 2; k += 6) F(k, G - 10.5, 0.8, 1, '#ffd27a');
    }
    // the Friedrichswerdersche Kirche
    {
      const k0 = 330,
        kw = 34,
        kh = (G * 0.17) | 0,
        ky = G - kh,
        BR = '#4a2e58',
        tH = (G * 0.27) | 0;
      F(k0, ky, kw, kh, BR);
      P([k0, ky, k0 + kw / 2, ky - 6, k0 + kw, ky], '#3e2650');
      for (let k = 0; k < 4; k++) {
        const wx = k0 + 5 + k * 7;
        F(wx, ky + 6, 2.5, kh - 12, 'rgba(224,176,96,.35)');
        P([wx, ky + 6, wx + 1.25, ky + 3.5, wx + 2.5, ky + 6], 'rgba(224,176,96,.35)');
      }
      for (const tx of [k0 - 6, k0 + kw - 6]) {
        F(tx, G - tH, 12, tH, '#55345f');
        F(tx, G - tH, 1, tH, '#6a4874');
        for (let y = G - tH + 5; y < G - 6; y += 9) F(tx + 4.5, y, 3, 6, lit(0.4));
        F(tx - 0.5, G - tH - 1, 13, 1, '#6a4874');
        for (const k of [0, 4, 8, 11.5])
          P(
            [tx + k - 0.5, G - tH - 1, tx + k + 0.25, G - tH - 5, tx + k + 1, G - tH - 1],
            '#55345f',
          );
        F(tx, G - tH - 1.5, 12, 0.5, SN);
      }
      F(k0, ky - 0.5, kw, 0.5, SN);
    }
    // the Rotes Rathaus: the brick hall with three floors of windows, the square tower with its
    // tall windows, the clock under the belfry with its arches, the gallery with four corner
    // turrets, the flagpole
    {
      const rx = 560,
        rh = (G * 0.42) | 0,
        rCol = '#4a2e48',
        RD = '#3a2238',
        hb = G - rh * 0.37;
      F(rx - 30, hb, 72, G - hb, rCol);
      for (let y = hb + 3; y < G - 3; y += 4)
        for (let xx = rx - 28; xx < rx + 40; xx += 4)
          if (xx < rx - 2 || xx > rx + 13) F(xx, y, 2, 2, rnd() < 0.35 ? '#e0b060' : '#5a3a5a');
      F(rx - 1, G - rh, 14, rh, rCol);
      F(rx - 1, G - rh, 1, rh, '#5e3e5c');
      F(rx + 11, G - rh, 2, rh, RD);
      for (let y = G - rh + 22; y < hb - 2; y += 6) {
        F(rx + 2.5, y, 1.5, 3, lit(0.5));
        F(rx + 7, y, 1.5, 3, lit(0.5));
      }
      // the clock
      const cy = G - rh + 15,
        cg = g.createRadialGradient(rx + 6, cy, 1, rx + 6, cy, 8);
      cg.addColorStop(0, 'rgba(255,240,200,.4)');
      cg.addColorStop(1, 'rgba(255,240,200,0)');
      g.fillStyle = cg;
      g.fillRect(rx - 2, cy - 8, 16, 16);
      g.fillStyle = '#e8ecff';
      g.beginPath();
      g.arc(rx + 6, cy, 2.75, 0, 7);
      g.fill();
      F(rx + 5.75, cy - 2, 0.5, 2, rCol);
      F(rx + 6, cy - 0.25, 1.75, 0.5, rCol);
      // the belfry with three arches, the gallery, the corner turrets, the flagpole
      F(rx - 1.5, G - rh + 10, 15, 1, RD);
      for (let k = 0; k < 3; k++) F(rx + 1.5 + k * 3.5, G - rh + 3, 2, 6, '#241430');
      F(rx - 2, G - rh, 16, 1.5, RD);
      F(rx + 1, G - rh - 2.5, 10, 2.5, rCol);
      for (const tx of [rx - 2, rx + 11]) {
        F(tx, G - rh - 4, 3, 4, rCol);
        P([tx, G - rh - 4, tx + 1.5, G - rh - 8, tx + 3, G - rh - 4], RD);
      }
      F(rx + 5.75, G - rh - 13, 0.5, 10.5, '#4a3e5c');
      bl.push([rx + 5.5, G - rh - 14]);
      F(rx - 30, hb - 1, 72, 1, SN);
      F(rx + 1, G - rh - 3, 10, 0.5, SN);
    }
    haze(g, 640);
  });
  yield;
  // the Lustgarten's three sides: the Humboldt Forum's baroque front with its portal and dome,
  // the Berliner Dom in floodlight with its great dome, towers, angels and the gold mosaic of
  // its portal, the Altes Museum with eighteen columns, its eagles and the horse tamers;
  // visitors, a guide with her umbrella, a tree of lights
  const mid = layer(480, H, (g) => {
    const { F, P } = pen(g),
      CU = '#3a7a6c',
      GD = '#e8c060',
      GB = '#b8902a',
      fig = (fx, coat, cap) => {
        F(fx, G - 3.5, 0.8, 3.5, '#1c1b3e');
        F(fx + 1.4, G - 3.5, 0.8, 3.5, '#1c1b3e');
        F(fx - 0.2, G - 8.5, 2.6, 5.5, coat);
        F(fx - 0.2, G - 8.8, 2.6, 0.8, cap);
        F(fx + 0.3, G - 10.5, 1.6, 1.8, '#e8b177');
        F(fx + 0.1, G - 11.2, 2, 0.9, cap);
      },
      // a copper dome over cx, y (radii rx, ry), lit from the left, with snow on its shoulder
      dome = (cx, y, rx, ry) => {
        g.fillStyle = CU;
        g.beginPath();
        g.ellipse(cx, y, rx, ry, 0, Math.PI, 0);
        g.fill();
        const dg = g.createLinearGradient(cx - rx, 0, cx + rx, 0);
        dg.addColorStop(0, 'rgba(255,255,255,.16)');
        dg.addColorStop(0.35, 'rgba(255,255,255,0)');
        dg.addColorStop(1, 'rgba(0,0,0,.4)');
        g.fillStyle = dg;
        g.beginPath();
        g.ellipse(cx, y, rx, ry, 0, Math.PI, 0);
        g.fill();
        F(cx - rx * 0.55, y - ry * 0.75, rx * 0.4, 0.6, SN);
      };
    // the Humboldt Forum
    {
      const hw = 144,
        hh = Math.min(74, Math.max(62, G * 0.4)) | 0,
        hT = G - hh,
        px = 72,
        SS = '#e0ccc0',
        pT = hT - 12,
        cy1 = hT + 10;
      F(0, hT, hw, hh, flood(g, hT, G, '#b89aa0', '#94788e', '#6a5474'));
      for (let y = G - 14; y < G; y += 2.5) F(0, y, hw, 0.5, 'rgba(0,0,0,.18)');
      F(0, G - 14.5, hw, 1, SS);
      for (const y of [G - 30, G - 45]) F(0, y, hw, 0.6, 'rgba(255,255,255,.12)');
      // the piano nobile with pediments, triangular and curved in turn; the floor above with
      // straight cornices; small square windows under the frieze
      for (let wx = 4; wx <= hw - 8; wx += 9) {
        if (Math.abs(wx + 2 - px) < 23) continue;
        F(wx - 0.5, G - 11.5, 5, 7, '#1a1a3d');
        F(wx, G - 11, 4, 6, rnd() < 0.35 ? '#ffcf8a' : '#2e2e66');
        for (const [wy, f] of [
          [G - 25, 0],
          [G - 42, 1],
        ]) {
          F(wx - 2, wy - 2, 8, 11, SS);
          win47(g, wx, wy, rnd() < 0.45, wins);
          F(wx - 2.5, wy + 8, 9, 1, SS);
          F(wx - 2, wy + 9, 8, 0.5, 'rgba(0,0,0,.25)');
          if (f === 0) {
            F(wx - 2.5, wy - 2.6, 9, 0.6, 'rgba(0,0,0,.3)');
            if (((wx / 9) | 0) % 2)
              P([wx - 2.5, wy - 2.6, wx + 2, wy - 5.5, wx + 6.5, wy - 2.6], SS);
            else {
              g.fillStyle = SS;
              g.beginPath();
              g.ellipse(wx + 2, wy - 2.6, 4.5, 2.8, 0, Math.PI, 0);
              g.fill();
            }
            F(wx, wy - 5.6, 4, 0.5, SN);
          } else {
            F(wx - 2.5, wy - 3.5, 9, 1.2, SS);
            F(wx - 2.5, wy - 2.3, 9, 0.4, 'rgba(0,0,0,.3)');
            F(wx - 2, wy - 4, 8, 0.5, SN);
          }
        }
        const mz = G - 53;
        F(wx - 1.5, mz - 1.5, 7, 7, SS);
        F(wx - 0.5, mz - 0.5, 5, 5, '#1a1a3d');
        F(wx, mz, 4, 4, rnd() < 0.4 ? '#ffd27a' : '#3b3b78');
        F(wx - 1.5, mz + 5, 7, 0.5, SN);
      }
      for (let y = hT; y < G - 14; y += 3) {
        F(hw - 3, y, 3, 2.5, SS);
        F(0, y, 2, 2.5, SS);
      }
      F(-1, hT - 1, hw + 2, 3, SS);
      F(-1, hT + 2, hw + 2, 0.75, 'rgba(0,0,0,.3)');
      for (let i = 0; i < hw; i += 2.5) F(i, hT + 0.5, 1, 1, 'rgba(0,0,0,.2)');
      F(0, hT - 5, hw, 4, '#8a7290');
      for (let i = 1; i < hw; i += 2) F(i, hT - 4.5, 1, 3.5, SS);
      F(0, hT - 5.5, hw, 1, SS);
      snowLine(g, 0, hT - 6.5, hw);
      for (let sx = 9; sx < hw - 4; sx += 18) {
        if (Math.abs(sx - px) < 26) continue;
        F(sx - 1, hT - 10, 2.5, 4, '#cdbcc0');
        F(sx - 0.5, hT - 11.5, 1.5, 1.5, '#cdbcc0');
        F(sx + 1, hT - 9.5, 0.5, 3, '#9a8aa0');
        F(sx - 0.5, hT - 11.9, 1.5, 0.5, SN);
      }
      // the portal: two orders of paired columns, the archway lit into the courtyard, the
      // tall window with its balcony, the attic; the dome on its drum with the lantern and cross
      F(px - 20, pT, 40, G - pT, flood(g, pT, G, '#c8aab0', '#a08498', '#76607e'));
      bodyShade(g, px - 20, pT, 40, G - pT);
      const arch = (c) => {
        g.fillStyle = c;
        g.beginPath();
        g.arc(px, G - 16, 7, Math.PI, 0);
        g.fill();
        g.fillRect(px - 7, G - 16, 14, 16);
      };
      arch('#1e1a3a');
      const cg = g.createLinearGradient(0, G - 23, 0, G);
      cg.addColorStop(0, 'rgba(255,200,130,.12)');
      cg.addColorStop(1, 'rgba(255,200,130,.6)');
      arch(cg);
      for (const k of [-4, 0, 4]) F(px + k - 0.75, G - 13, 1.5, 3, '#3a2a50');
      for (const k of [-4.5, -1.5, 1.5, 4.5]) F(px + k - 0.5, G - 15.5, 1, 1.5, '#fff2c0');
      g.strokeStyle = SS;
      g.lineWidth = 1;
      g.beginPath();
      g.arc(px, G - 16, 7.5, Math.PI, 0);
      g.stroke();
      F(px - 1, G - 25, 2, 2.5, SS);
      for (const c of [px - 18, px - 13.5, px + 10.5, px + 15]) {
        F(c, cy1 + 2, 3, G - cy1 - 3, '#ddc8c4');
        F(c + 2.2, cy1 + 2, 0.8, G - cy1 - 3, 'rgba(0,0,0,.25)');
        F(c - 0.5, cy1 + 1, 4, 1.5, '#f0e0d8');
        F(c - 0.5, G - 2, 4, 2, SS);
        F(c, pT + 5, 3, cy1 - pT - 5, '#ddc8c4');
        F(c + 2.2, pT + 5, 0.8, cy1 - pT - 5, 'rgba(0,0,0,.25)');
        F(c - 0.5, pT + 4, 4, 1.5, '#f0e0d8');
      }
      F(px - 21, cy1 - 0.5, 42, 2.5, SS);
      F(px - 21, cy1 - 1, 42, 0.5, SN);
      F(px - 5, hT + 14, 10, hh - 40, '#1a1a3d');
      g.fillStyle = '#1a1a3d';
      g.beginPath();
      g.arc(px, hT + 14, 5, Math.PI, 0);
      g.fill();
      F(px - 4, hT + 14, 8, hh - 41, '#ffd27a');
      g.fillStyle = '#ffd27a';
      g.beginPath();
      g.arc(px, hT + 14, 4, Math.PI, 0);
      g.fill();
      F(px - 0.25, hT + 10, 0.5, hh - 37, '#8a5a30');
      F(px - 4, hT + 20, 8, 0.5, '#8a5a30');
      F(px - 7, G - 26.5, 14, 1.5, SS);
      for (let k = px - 6.5; k < px + 7; k += 1.5) F(k, G - 25, 0.75, 1.5, SS);
      g.fillStyle = '#1a1a3d';
      g.beginPath();
      g.arc(px, pT + 9.5, 3, 0, 7);
      g.fill();
      g.fillStyle = '#ffd27a';
      g.beginPath();
      g.arc(px, pT + 9.5, 2.2, 0, 7);
      g.fill();
      F(px - 20, pT, 40, 4, '#a08aa0');
      F(px - 14, pT + 1.5, 28, 0.75, GB);
      F(px - 21, pT - 1, 42, 2, SS);
      snowLine(g, px - 21, pT - 2, 42);
      const dd = pT - 14;
      F(px - 12, dd, 24, 14, flood(g, dd, pT, '#a890a8', '#9a8098', '#8a7090'));
      for (let k = -9; k <= 9; k += 6) {
        F(px + k - 1.25, dd + 4, 2.5, 7, '#1a1a3d');
        F(px + k - 0.75, dd + 4.5, 1.5, 6, rnd() < 0.7 ? '#ffd27a' : '#3b3b78');
        if (k < 9) F(px + k + 2.5, dd + 2, 1, 12, SS);
      }
      F(px - 13, dd - 1, 26, 1.5, SS);
      F(px - 12, dd + 0.5, 24, 0.8, GD);
      dome(px, dd - 1, 12.5, 12);
      g.strokeStyle = 'rgba(232,192,96,.7)';
      g.lineWidth = 0.5;
      for (const k of [0, 0.55, 0.9]) {
        g.beginPath();
        g.ellipse(px, dd - 1, 12.5 * k + 0.3, 12, 0, Math.PI, 0);
        g.stroke();
      }
      F(px - 2.5, dd - 18, 5, 5, '#a890a8');
      F(px - 1.5, dd - 17, 1, 3, '#ffd27a');
      F(px + 0.5, dd - 17, 1, 3, '#ffd27a');
      F(px - 3, dd - 18.5, 6, 1, SS);
      dome(px, dd - 18.5, 3, 2.5);
      F(px - 0.5, dd - 26, 1, 5.5, GD);
      g.fillStyle = GD;
      g.beginPath();
      g.arc(px, dd - 21.5, 1.2, 0, 7);
      g.fill();
      F(px - 2, dd - 24.5, 4, 0.8, GD);
      F(px - 5, dd - 9, 3, 0.6, SN);
      dyn.push(['glint', px, dd - 24]);
    }
    // the Berliner Dom
    {
      const dx0 = 166,
        dw = 160,
        cx = dx0 + dw / 2,
        dh = Math.min(84, Math.max(56, G * 0.42)) | 0,
        dT = G - dh,
        dr = 30,
        dby = dT - 30,
        sY = G - 30,
        ST = '#d8c8cc',
        stoneG = (y0) => flood(g, y0, G, '#a894b0', '#8a7298', '#b08a7a');
      // the rear towers peek over the roof
      for (const rx of [dx0 + 26, dx0 + dw - 36]) {
        F(rx, dT - 13, 10, 13, '#5a4a72');
        F(rx + 3.5, dT - 11, 3, 5, '#c8985a');
        g.fillStyle = '#2e6458';
        g.beginPath();
        g.ellipse(rx + 5, dT - 13, 5.5, 6.5, 0, Math.PI, 0);
        g.fill();
        F(rx + 4, dT - 22, 2, 3, '#5a4a72');
        F(rx + 4.75, dT - 26, 0.5, 4, GB);
        F(rx + 3.75, dT - 25, 2.5, 0.5, GB);
        F(rx + 2, dT - 18, 3.5, 0.6, SN);
      }
      // the body: two storeys of arched windows between pilasters, the cornice, the balustrade
      // with its angels
      F(dx0, dT, dw, dh, stoneG(dT));
      bodyShade(g, dx0, dT, dw, dh);
      for (let i = dx0 + 7; i < dx0 + dw - 10; i += 12) {
        if (Math.abs(i + 2.5 - cx) < 32) continue;
        const on = rnd() < 0.5,
          wc = on ? '#ffcf8a' : '#3e3a6a';
        F(i - 0.5, dT + 9, 6, sY - dT - 12, '#2e2850');
        g.fillStyle = '#2e2850';
        g.beginPath();
        g.arc(i + 2.5, dT + 9, 3, Math.PI, 0);
        g.fill();
        F(i + 0.5, dT + 10, 4, sY - dT - 14, wc);
        g.fillStyle = wc;
        g.beginPath();
        g.arc(i + 2.5, dT + 10, 2, Math.PI, 0);
        g.fill();
        F(i + 2.25, dT + 8, 0.5, sY - dT - 12, '#2e2850');
        if (on) F(i + 0.5, sY - 6, 4, 2, '#e8a050');
        F(i - 1, sY - 3, 7, 1, ST);
        const lc = rnd() < 0.4 ? '#ffcf8a' : '#3e3a6a';
        F(i - 0.5, sY + 5, 6, 12, '#2e2850');
        g.fillStyle = '#2e2850';
        g.beginPath();
        g.arc(i + 2.5, sY + 5, 3, Math.PI, 0);
        g.fill();
        F(i + 0.5, sY + 6, 4, 11, lc);
        F(i - 1, sY + 17, 7, 1, ST);
        F(i + 8, dT + 4, 2, dh - 9, 'rgba(255,240,230,.16)');
        F(i + 9.5, dT + 4, 0.5, dh - 9, 'rgba(0,0,0,.2)');
        F(i + 0.5, G - 8, 4, 2, 'rgba(255,220,160,.3)');
      }
      F(dx0, sY, dw, 1.5, ST);
      F(dx0, sY + 1.5, dw, 0.5, 'rgba(0,0,0,.25)');
      F(dx0, G - 5, dw, 5, '#6a5878');
      F(dx0, G - 5, dw, 0.75, ST);
      F(dx0 - 2, dT - 2, dw + 4, 3, ST);
      for (let i = dx0; i < dx0 + dw; i += 2.5) F(i, dT + 1, 1, 1.2, 'rgba(0,0,0,.25)');
      F(dx0, dT - 6, dw, 4, '#7a6890');
      for (let i = dx0 + 1; i < dx0 + dw; i += 2) F(i, dT - 5.5, 1, 3.5, ST);
      F(dx0 - 1, dT - 6.5, dw + 2, 1, ST);
      snowLine(g, dx0 - 1, dT - 7.5, dw + 2);
      for (let i = dx0 + 22; i < dx0 + dw - 18; i += 12) {
        if (Math.abs(i - cx) < 34) continue;
        F(i - 1, dT - 12, 2.5, 5, '#cfc0c8');
        F(i - 0.5, dT - 13.5, 1.5, 1.5, '#cfc0c8');
        P([i - 1, dT - 11.5, i - 3, dT - 14.5, i - 1, dT - 9], '#b8a8b8');
        P([i + 1.5, dT - 11.5, i + 3.5, dT - 14.5, i + 1.5, dT - 9], '#b8a8b8');
        F(i - 0.5, dT - 13.9, 1.5, 0.5, SN);
        F(i - 2.5, dT - 14.6, 1, 0.4, SN);
      }
      // the tall drum with paired columns and lit arched windows (above the portal's attic, as
      // on the real Dom the dome stands high over the front), the great dome with its gilded ribs and
      // dormers, the lantern with the cupola, the orb and the cross
      F(cx - dr + 3, dby, dr * 2 - 6, dT - dby, flood(g, dby, dT, '#9a88a8', '#8a7898', '#a08888'));
      for (let k = cx - dr + 5; k < cx + dr - 8; k += 7) {
        F(k, dby + 2, 1.2, dT - dby - 2, ST);
        F(k + 1.6, dby + 2, 1.2, dT - dby - 2, ST);
        const wc = rnd() < 0.75 ? '#ffd27a' : '#3e3a6a';
        F(k + 3.4, dby + 5, 2.6, 11, '#2e2850');
        F(k + 3.8, dby + 5.5, 1.8, 10.5, wc);
        F(k + 3.9, dby + 4.5, 1.6, 0.5, '#2e2850');
        F(k + 4.2, dby + 5, 1, 0.5, wc);
      }
      F(cx - dr + 3, dby + 17, dr * 2 - 6, 1, ST);
      F(cx - dr + 3, dby + 18, dr * 2 - 6, 0.5, 'rgba(0,0,0,.25)');
      F(cx - dr + 2, dby - 1, dr * 2 - 4, 2, ST);
      F(cx - dr + 3, dby + 1, dr * 2 - 6, 0.6, GD);
      dome(cx, dby - 1, dr - 2, dr * 0.95);
      g.strokeStyle = 'rgba(232,192,96,.75)';
      g.lineWidth = 0.6;
      for (let k = 0; k < 4; k++) {
        g.beginPath();
        g.ellipse(
          cx,
          dby - 1,
          Math.sin((k / 4) * (Math.PI / 2)) * (dr - 2) + 0.3,
          dr * 0.95,
          0,
          Math.PI,
          0,
        );
        g.stroke();
      }
      for (let k = -2; k <= 2; k++) {
        const ox = k * 9.5,
          oy = dby - 1 - Math.sqrt(1 - (ox / (dr - 2)) ** 2) * dr * 0.95 * 0.35;
        F(cx + ox - 1.5, oy - 1.5, 3, 3, GB);
        F(cx + ox - 1, oy - 1, 2, 2, '#ffd27a');
      }
      for (let k = 0; k < 8; k++)
        F(
          cx - dr * 0.7 + k * dr * 0.18,
          dby - 1 - dr * (0.55 + 0.35 * Math.sin((k / 7) * Math.PI)),
          2,
          0.75,
          SN,
        );
      const lt = dby - 1 - dr * 0.95;
      F(cx - 4.5, lt - 9, 9, 9.5, '#8a7898');
      F(cx - 3.5, lt - 8, 7, 7, '#ffd27a');
      for (const k of [-4, -1.75, 0.5, 2.75]) F(cx + k, lt - 8.5, 1.2, 8, ST);
      F(cx - 5, lt - 10, 10, 1.5, ST);
      dome(cx, lt - 10, 4.5, 4);
      F(cx - 0.75, lt - 19, 1.5, 5, GD);
      g.fillStyle = GD;
      g.beginPath();
      g.arc(cx, lt - 19, 1.4, 0, 7);
      g.fill();
      F(cx - 0.4, lt - 25, 0.8, 5.5, GD);
      F(cx - 2, lt - 23.5, 4, 0.8, GD);
      dyn.push(['glint', cx, lt - 23]);
      // the portal: paired columns, the great arch with the gold mosaic in its vault and the
      // lit doors, the attic with its letters, the statues on top, the steps
      const pT = dT - 14,
        pl = cx - 28,
        pwd = 56,
        ay = G - 36,
        ar = 14;
      F(pl, pT, pwd, G - pT, stoneG(pT));
      bodyShade(g, pl, pT, pwd, G - pT);
      F(cx - ar, ay, ar * 2, G - 4 - ay, '#2a2448');
      g.fillStyle = '#2a2448';
      g.beginPath();
      g.arc(cx, ay, ar, Math.PI, 0);
      g.fill();
      const mg = g.createRadialGradient(cx, ay, 2, cx, ay, ar);
      mg.addColorStop(0, '#f0d080');
      mg.addColorStop(1, '#a07830');
      g.fillStyle = mg;
      g.beginPath();
      g.arc(cx, ay, ar - 1.5, Math.PI, 0);
      g.fill();
      for (let i = 0; i < 90; i++) {
        const a = Math.PI + rnd() * Math.PI,
          r = 2 + rnd() * (ar - 4);
        F(
          cx + Math.cos(a) * r,
          ay + Math.sin(a) * r,
          0.75,
          0.75,
          rnd() < 0.6 ? '#fff0b0' : rnd() < 0.5 ? '#3a5ad0' : '#b03a3a',
        );
      }
      g.strokeStyle = '#fff0b0';
      g.lineWidth = 0.5;
      g.beginPath();
      g.arc(cx, ay - 8.5, 2.2, 0, 7);
      g.stroke();
      F(cx - 1.25, ay - 7.5, 2.5, 7, '#f4eee0');
      F(cx - 0.75, ay - 9.5, 1.5, 1.8, '#e8c8a0');
      F(cx - 3, ay - 6, 6, 0.8, '#f4eee0');
      F(cx - ar + 1, ay, ar * 2 - 2, G - 4 - ay, '#3a3058');
      const dg = g.createRadialGradient(cx, G - 8, 1, cx, G - 8, 16);
      dg.addColorStop(0, 'rgba(255,200,130,.4)');
      dg.addColorStop(1, 'rgba(255,200,130,0)');
      g.fillStyle = dg;
      g.fillRect(cx - ar + 1, ay, ar * 2 - 2, G - 4 - ay);
      for (const k of [-9.5, -2.5, 4.5]) {
        F(cx + k, G - 17, 5, 13, '#1e1a36');
        F(cx + k + 0.5, G - 16, 4, 12, '#ffcf8a');
        F(cx + k + 2.25, G - 16, 0.5, 12, '#8a5a30');
        F(cx + k + 0.5, G - 16, 4, 0.5, '#e8a050');
      }
      g.strokeStyle = ST;
      g.lineWidth = 1.5;
      g.beginPath();
      g.arc(cx, ay, ar + 0.5, Math.PI, 0);
      g.stroke();
      F(cx - 1.5, ay - ar - 2.5, 3, 3, ST);
      for (const c of [pl + 2, pl + 6.5, pl + pwd - 9.5, pl + pwd - 5]) {
        F(c, pT + 9, 3, G - 13 - pT, '#e0d4d8');
        F(c + 0.9, pT + 9, 0.4, G - 13 - pT, 'rgba(0,0,0,.15)');
        F(c + 2.2, pT + 9, 0.8, G - 13 - pT, 'rgba(0,0,0,.3)');
        F(c - 0.75, pT + 7.5, 4.5, 2, '#f0e4d0');
        F(c - 0.25, pT + 8, 3.5, 0.6, GB);
        F(c - 0.75, G - 5.5, 4.5, 1.5, ST);
      }
      F(pl - 1, pT + 3, pwd + 2, 4.5, ST);
      for (let i = pl; i < pl + pwd; i += 2.5) F(i, pT + 6, 1, 1, 'rgba(0,0,0,.25)');
      F(pl + 2, pT, pwd - 4, 3, '#9a88a8');
      for (let i = pl + 8; i < pl + pwd - 8; i += 1.8) if (rnd() < 0.8) F(i, pT + 1, 1.1, 1, GD);
      F(pl - 1, pT - 1, pwd + 2, 1, ST);
      snowLine(g, pl - 1, pT - 2, pwd + 2);
      F(cx - 3, pT - 6, 6, 4, '#8a7898');
      F(cx - 3.5, pT - 6.5, 7, 0.6, SN);
      F(cx - 1.25, pT - 13, 2.5, 7, '#d8ccd4');
      F(cx - 0.75, pT - 14.5, 1.5, 1.5, '#d8ccd4');
      F(cx - 4, pT - 12, 8, 1, '#d8ccd4');
      F(cx - 0.75, pT - 14.9, 1.5, 0.5, SN);
      F(cx - 4, pT - 12.4, 8, 0.4, SN);
      for (const k of [-22, 22]) {
        const ax = cx + k;
        F(ax - 1.25, pT - 9, 2.5, 7, '#d0c4cc');
        F(ax - 0.75, pT - 10.5, 1.5, 1.5, '#d0c4cc');
        P([ax - 1, pT - 8.5, ax - 4, pT - 12, ax - 1, pT - 5], '#b8a8b8');
        P([ax + 1.5, pT - 8.5, ax + 4.5, pT - 12, ax + 1.5, pT - 5], '#b8a8b8');
        F(ax - 0.75, pT - 10.9, 1.5, 0.5, SN);
      }
      for (let k = 0; k < 3; k++) {
        F(pl - 2 - k * 2, G - 4 + k * 1.4, pwd + 4 + k * 4, 1.4, k % 2 ? '#c0b0b8' : '#d8c8cc');
        F(pl - 2 - k * 2, G - 4 + k * 1.4, pwd + 4 + k * 4, 0.4, SN);
      }
      // the corner towers: arched windows, the lantern drum, the copper dome, the cross
      for (const tx of [dx0 - 3, dx0 + dw - 15]) {
        const tT = dT - 36;
        F(tx, tT, 18, G - tT, stoneG(tT));
        bodyShade(g, tx, tT, 18, G - tT);
        F(tx, tT, 1, G - tT, ST);
        F(tx, tT + 21, 18, 1, ST);
        for (const wy of [tT + 6, tT + 27, sY + 4]) {
          const c = rnd() < 0.6 ? '#ffcf8a' : '#3e3a6a';
          F(tx + 6, wy, 6, 13, '#2e2850');
          g.fillStyle = '#2e2850';
          g.beginPath();
          g.arc(tx + 9, wy, 3, Math.PI, 0);
          g.fill();
          F(tx + 7, wy + 1, 4, 12, c);
          g.fillStyle = c;
          g.beginPath();
          g.arc(tx + 9, wy + 1, 2, Math.PI, 0);
          g.fill();
          F(tx + 8.75, wy, 0.5, 13, '#2e2850');
          F(tx + 5, wy + 13, 8, 1, ST);
        }
        F(tx - 1, tT - 1, 20, 2.5, ST);
        snowLine(g, tx - 1, tT - 2, 20);
        F(tx + 3, tT - 9, 12, 8, '#9a88a8');
        for (const k of [4.5, 8, 11.5]) F(tx + k, tT - 7.5, 2, 5, '#ffd27a');
        F(tx + 2.5, tT - 10, 13, 1.2, ST);
        dome(tx + 9, tT - 10, 7, 9);
        F(tx + 8.75, tT - 19, 0.5, 9, 'rgba(232,192,96,.6)');
        F(tx + 7.5, tT - 22, 3, 4, '#9a88a8');
        F(tx + 8.5, tT - 21, 1, 2, '#ffd27a');
        dome(tx + 9, tT - 22, 2, 1.8);
        F(tx + 8.75, tT - 29, 0.5, 6, GD);
        F(tx + 7.5, tT - 27, 3, 0.5, GD);
        dyn.push(['glint', tx + 9, tT - 27]);
      }
      const fl = g.createRadialGradient(cx, G, 4, cx, G, dw * 0.7);
      fl.addColorStop(0, 'rgba(255,200,130,.18)');
      fl.addColorStop(1, 'rgba(255,200,130,0)');
      g.fillStyle = fl;
      g.fillRect(dx0 - 30, dby - 40, dw + 60, G - dby + 40);
    }
    // the Altes Museum
    {
      const mx = 334,
        mw = 146,
        mcx = mx + mw / 2,
        mh = Math.min(54, Math.max(40, G * 0.29)) | 0,
        mT = G - mh,
        bs = 9,
        ST = '#d4c4cc',
        n = 18,
        sp = (mw - 8) / (n - 1),
        aw = 60,
        aT = mT - 15,
        BZ = '#2e4a46',
        BL = '#5a8a7a';
      F(mx - 2, G - bs, mw + 4, bs, '#5e5274');
      for (let y = G - bs + 2.5; y < G; y += 2.5) F(mx - 2, y, mw + 4, 0.5, 'rgba(0,0,0,.2)');
      F(mx - 2, G - bs, mw + 4, 0.75, ST);
      for (let k = 0; k < 6; k++) {
        F(mcx - 26 - k, G - bs + k * 1.5, 52 + k * 2, 1.5, k % 2 ? '#b0a0b8' : '#c8b8c8');
        F(mcx - 26 - k, G - bs + k * 1.5, 52 + k * 2, 0.4, SN);
      }
      // the hall behind the columns: lit from inside, the murals, the doors, the open stair
      F(mx + 2, mT + 6, mw - 4, mh - bs - 6, '#2a2448');
      const hg = g.createLinearGradient(0, mT + 6, 0, G - bs);
      hg.addColorStop(0, 'rgba(255,200,130,.05)');
      hg.addColorStop(1, 'rgba(255,200,130,.35)');
      g.fillStyle = hg;
      g.fillRect(mx + 2, mT + 6, mw - 4, mh - bs - 6);
      for (let i = mx + 4; i < mx + mw - 6; i += 5)
        F(
          i,
          mT + 9,
          4,
          6,
          ['rgba(90,122,160,.45)', 'rgba(160,106,90,.45)', 'rgba(106,154,122,.45)'][
            (rnd() * 3) | 0
          ],
        );
      P(
        [mcx - 30, G - bs, mcx - 12, mT + 16, mcx - 9, mT + 16, mcx - 27, G - bs],
        'rgba(255,214,150,.22)',
      );
      P(
        [mcx + 30, G - bs, mcx + 12, mT + 16, mcx + 9, mT + 16, mcx + 27, G - bs],
        'rgba(255,214,150,.22)',
      );
      F(mcx - 6, G - bs - 14, 12, 14, '#3a3058');
      F(mcx - 5, G - bs - 13, 10, 13, '#ffcf8a');
      F(mcx - 0.25, G - bs - 13, 0.5, 13, '#8a5a30');
      // the banners between the columns, the columns with their Ionic capitals
      for (const bi of [5, 11]) {
        const bxx = mx + 3 + bi * sp + 4.2,
          bw2 = sp - 4.6;
        F(bxx, mT + 8, bw2, 22, '#a8343a');
        F(bxx, mT + 8, bw2, 1, '#c8545a');
        g.fillStyle = GD;
        g.beginPath();
        g.ellipse(bxx + bw2 / 2, mT + 17, bw2 * 0.32, 2.5, 0, 0, 7);
        g.fill();
        F(bxx + bw2 / 2 - 0.5, mT + 19, 1, 3, GD);
        F(bxx + bw2 / 2 - 1, mT + 22, 2, 0.6, GD);
        F(bxx, mT + 29, bw2, 1, '#c9a860');
      }
      for (let i = 0; i < n; i++) {
        const c = mx + 3 + i * sp;
        F(c, mT + 7, 3.5, G - bs - mT - 7, '#d8ccd4');
        F(c + 1, mT + 7, 0.4, G - bs - mT - 7, 'rgba(0,0,0,.12)');
        F(c + 2.6, mT + 7, 0.9, G - bs - mT - 7, 'rgba(0,0,0,.28)');
        F(c - 1, mT + 6, 5.5, 1.2, '#efe4e8');
        F(c - 1.2, mT + 6.6, 1, 1, '#a898a8');
        F(c + 3.7, mT + 6.6, 1, 1, '#a898a8');
        F(c - 0.5, G - bs - 1, 4.5, 1, ST);
      }
      // the entablature with its letters in gold, the cornice under snow, the eagles
      F(mx - 1, mT + 3, mw + 2, 3, '#c0b0c0');
      F(mx - 1, mT + 3, mw + 2, 0.6, ST);
      F(mx - 1, mT, mw + 2, 3, '#a090b0');
      for (let i = mx + 12; i < mx + mw - 12; i += 1.8) if (rnd() < 0.82) F(i, mT + 1, 1.1, 1, GD);
      F(mx - 2, mT - 1.5, mw + 4, 1.6, ST);
      F(mx - 2, mT + 0.1, mw + 4, 0.4, 'rgba(0,0,0,.3)');
      snowLine(g, mx - 2, mT - 2.5, mw + 4);
      for (let i = 0; i < n; i++) {
        const ex = mx + 4.75 + i * sp;
        F(ex - 0.6, mT - 5.5, 1.2, 3, '#4a5466');
        F(ex - 0.4, mT - 6.3, 0.8, 0.8, '#4a5466');
        P(
          [ex - 0.5, mT - 5, ex - 2.8, mT - 6.2, ex - 2.4, mT - 4.8, ex - 0.5, mT - 3.8],
          '#4a5466',
        );
        P(
          [ex + 0.5, mT - 5, ex + 2.8, mT - 6.2, ex + 2.4, mT - 4.8, ex + 0.5, mT - 3.8],
          '#4a5466',
        );
        F(ex - 0.4, mT - 6.7, 0.8, 0.4, SN);
      }
      // the attic over the rotunda with its relief, the horse tamers in bronze at its corners
      F(mcx - aw / 2, aT, aw, 13, flood(g, aT, mT, '#9a8aa8', '#8a7a98', '#7a6a8e'));
      F(mcx - aw / 2 + 6, aT + 4, aw - 12, 5, '#8a7a98');
      for (let i = mcx - aw / 2 + 7; i < mcx + aw / 2 - 7; i += 3)
        F(i, aT + 5, 1.2, 3.5, '#b0a0b8');
      F(mcx - aw / 2 - 1, aT - 1, aw + 2, 1.5, ST);
      bodyShade(g, mcx - aw / 2, aT, aw, 13);
      snowLine(g, mcx - aw / 2 - 1, aT - 2, aw + 2);
      for (const [hx, fs] of [
        [mcx - aw / 2 + 7, -1],
        [mcx + aw / 2 - 7, 1],
      ]) {
        const q = (d) => hx + d * fs,
          yb = aT - 2.5,
          BD = '#1e3430';
        F(hx - 7, yb, 14, 1.5, '#7a6a8e');
        F(hx - 7, yb - 0.4, 14, 0.4, SN);
        P([q(-5), yb - 6, q(-5.5), yb, q(-4.5), yb, q(-4), yb - 5], BZ);
        P([q(-3.5), yb - 6, q(-3.8), yb, q(-2.8), yb, q(-2.5), yb - 5], BD);
        P(
          [
            q(-6),
            yb - 8.5,
            q(-7.5),
            yb - 6,
            q(-7.3),
            yb - 2.5,
            q(-6.6),
            yb - 2.5,
            q(-6.4),
            yb - 5.5,
            q(-5.6),
            yb - 7.5,
          ],
          BD,
        );
        P(
          [
            q(2.2),
            yb - 8.8,
            q(4.6),
            yb - 7.2,
            q(4.6),
            yb - 5.5,
            q(3.9),
            yb - 5.5,
            q(3.8),
            yb - 6.6,
            q(1.8),
            yb - 7.5,
          ],
          BD,
        );
        P(
          [
            q(-6),
            yb - 8,
            q(-5.5),
            yb - 5.5,
            q(-3),
            yb - 5,
            q(1),
            yb - 7,
            q(3.5),
            yb - 9.5,
            q(3.8),
            yb - 12,
            q(2),
            yb - 13,
            q(-2),
            yb - 11,
            q(-5),
            yb - 10,
          ],
          BZ,
        );
        P(
          [
            q(1.5),
            yb - 12.5,
            q(2.5),
            yb - 17,
            q(3.8),
            yb - 18,
            q(5),
            yb - 16.5,
            q(4.2),
            yb - 14,
            q(3.8),
            yb - 10.5,
          ],
          BZ,
        );
        P(
          [
            q(2.8),
            yb - 17.5,
            q(4),
            yb - 19,
            q(7.2),
            yb - 16.8,
            q(7),
            yb - 15.8,
            q(5.2),
            yb - 15.8,
            q(4.6),
            yb - 16.2,
          ],
          BZ,
        );
        P([q(3.6), yb - 18.6, q(3.6), yb - 20, q(4.3), yb - 18.9], BZ);
        P(
          [
            q(2.8),
            yb - 10,
            q(5.5),
            yb - 9,
            q(5.8),
            yb - 7,
            q(5),
            yb - 7,
            q(4.8),
            yb - 8.3,
            q(2.6),
            yb - 8.8,
          ],
          BZ,
        );
        P([q(1.6), yb - 12.6, q(2.6), yb - 17.2, q(3.1), yb - 17, q(2.3), yb - 12.8], BD);
        P(
          [
            q(-5),
            yb - 10,
            q(-2),
            yb - 11,
            q(2),
            yb - 13,
            q(2),
            yb - 12.4,
            q(-2),
            yb - 10.4,
            q(-5),
            yb - 9.4,
          ],
          BL,
        );
        P(
          [
            q(-5),
            yb - 10.4,
            q(-2),
            yb - 11.4,
            q(2),
            yb - 13.4,
            q(2),
            yb - 13,
            q(-2),
            yb - 11,
            q(-5),
            yb - 10,
          ],
          SN,
        );
        // the youth: legs apart, the torso turned to the horse, one arm up at the bridle
        P([q(6.4), yb, q(6.6), yb - 4.2, q(7.2), yb - 4.2, q(7), yb], BZ);
        P([q(7.6), yb, q(7.4), yb - 4.2, q(8), yb - 4.2, q(8.4), yb], BD);
        P([q(6.2), yb - 4, q(6), yb - 8, q(8.4), yb - 8.2, q(8.2), yb - 4], BZ);
        P(
          [q(6.5), yb - 8, q(6.5), yb - 9.6, q(7.1), yb - 10.2, q(7.7), yb - 9.6, q(7.7), yb - 8],
          BZ,
        );
        P([q(6.2), yb - 7.8, q(5.8), yb - 15.8, q(6.5), yb - 15.8, q(6.9), yb - 7.8], BZ);
        P([q(8.2), yb - 7.8, q(9), yb - 5, q(8.6), yb - 4.8, q(7.8), yb - 7.4], BD);
        P([q(6.3), yb - 7.5, q(6.4), yb - 4.5, q(6.8), yb - 4.5, q(6.8), yb - 7.5], BL);
        P([q(6.5), yb - 10, q(7.1), yb - 10.6, q(7.7), yb - 10, q(7.1), yb - 9.9], SN);
      }
      const fl = g.createRadialGradient(mcx, G, 4, mcx, G, mw * 0.6);
      fl.addColorStop(0, 'rgba(255,200,130,.14)');
      fl.addColorStop(1, 'rgba(255,200,130,0)');
      g.fillStyle = fl;
      g.fillRect(mx - 10, aT - 20, mw + 20, G - aT + 20);
    }
    lightTree(g, 154, 30, 60);
    // visitors: at the portal, on the Dom's steps, a guide with her umbrella and her group,
    // on the museum's stair
    for (const [fx, coat, cap] of [
      [60, '#2f5a8a', '#d8343a'],
      [86, '#7a3a5a', '#ffd25f'],
      [226, '#3a6a4a', '#f4eee0'],
      [233, '#5a3a6a', '#5fd3ff'],
      [262, '#8a3a2a', '#2f8f7a'],
      [306, '#2a4a6a', '#ff5fa2'],
      [311, '#6a5a3a', '#f4eee0'],
      [316, '#3a3a6a', '#ffd25f'],
      [398, '#4a2a4a', '#b6ff5f'],
      [418, '#2f5a8a', '#f4eee0'],
    ])
      fig(fx, coat, cap);
    fig(300, '#d8343a', '#2a2a40');
    F(302.3, G - 17, 0.4, 7, '#2a2a40');
    P([298.5, G - 16.5, 302.5, G - 19.5, 306.5, G - 16.5], '#ffd25f');
    F(298.5, G - 16.5, 8, 0.4, '#c9a860');
  });
  yield;
  // the Lustgarten: a cellist under the lamp with the case open for coins, an advertising
  // column with its posters, the great granite bowl with snow in it, a marble group from the
  // Schlossbrücke on its red pedestal, a painter at the easel with the Dom on the canvas, the
  // book stall under its tarpaulin with a lantern, hedges, trees of lights, the lamps
  const near = layer(384, H, (g) => {
    const { F, P } = pen(g),
      LY = G - 42;
    for (const p of [40, 232]) lampGlow(g, p, LY);
    lightTree(g, 132, 32, 70);
    lightTree(g, 362, 28, 60, '#bcd4ff');
    for (const [hx, hw] of [
      [0, 30],
      [340, 44],
    ]) {
      F(hx, G - 5, hw, 5, '#1d3a32');
      for (let i = 0; i < hw; i += 2) F(hx + i, G - 5 - (i % 4 ? 0 : 1), 1.5, 1, '#25594a');
      snowLine(g, hx, G - 6, hw);
    }
    // the cellist
    {
      const cx = 52;
      P([cx + 11, G, cx + 13, G - 3, cx + 25, G - 3, cx + 26, G], '#2a1a20');
      F(cx + 13, G - 2.6, 12, 2, '#8a2a3a');
      for (let k = 0; k < 5; k++) F(cx + 14 + k * 2.2, G - 2.2 + (k % 2) * 0.6, 1, 0.6, '#ffd25f');
      F(cx + 13, G - 3.3, 12, 0.4, SN);
      F(cx - 2, G - 7, 6, 1.2, '#4a3020');
      F(cx - 1.5, G - 6, 0.8, 6, '#3a2418');
      F(cx + 2.5, G - 6, 0.8, 6, '#3a2418');
      F(cx + 1.5, G - 8.5, 5, 2, '#1c1b3e');
      F(cx + 5, G - 8, 1.5, 7.5, '#1c1b3e');
      F(cx + 5, G - 1, 2.5, 1, '#111122');
      F(cx - 1, G - 16, 4.5, 8.5, '#2a4a5a');
      F(cx - 1, G - 16, 1, 8.5, '#3a6a7a');
      F(cx - 0.5, G - 19.5, 3, 3, '#e8b177');
      F(cx - 1, G - 20.5, 4, 1.5, '#3a2a40');
      F(cx - 1.5, G - 19.2, 5, 0.6, '#3a2a40');
      F(cx - 1, G - 20.9, 4, 0.5, SN);
      F(cx - 0.5, G - 16.5, 3.5, 1.2, '#d8343a');
      F(cx + 2, G - 16, 1, 3, '#d8343a');
      g.fillStyle = '#8a4a1a';
      g.beginPath();
      g.ellipse(cx + 7.5, G - 6.5, 2.8, 3.2, 0, 0, 7);
      g.fill();
      g.beginPath();
      g.ellipse(cx + 7.5, G - 11, 2.2, 2.6, 0, 0, 7);
      g.fill();
      F(cx + 5.5, G - 12, 0.6, 7, '#c07a3a');
      F(cx + 6.5, G - 8.5, 0.4, 1.5, '#2a1a10');
      F(cx + 8.5, G - 8.5, 0.4, 1.5, '#2a1a10');
      F(cx + 7, G - 21, 1, 8, '#2a1a10');
      F(cx + 6.6, G - 22, 1.6, 1.5, '#5a3010');
      F(cx + 7.4, G - 3.5, 0.3, 3.5, '#9a9cbc');
      F(cx + 3, G - 15, 3.5, 1, '#2a4a5a');
      F(cx + 6.5, G - 15.5, 1, 1, '#e8b177');
      F(cx + 1.5, G - 11.5, 2.5, 1, '#2a4a5a');
      g.strokeStyle = '#d8c8a0';
      g.lineWidth = 0.4;
      g.beginPath();
      g.moveTo(cx + 2, G - 10.5);
      g.lineTo(cx + 14, G - 9);
      g.stroke();
      for (const [nx, ny] of [
        [cx + 12, G - 24],
        [cx + 16, G - 28],
      ]) {
        F(nx, ny, 0.5, 3, '#ffd25f');
        F(nx - 1, ny + 2.5, 1.5, 1, '#ffd25f');
        F(nx, ny, 1.5, 0.5, '#ffd25f');
      }
    }
    // the advertising column
    {
      const lx = 96,
        lw = 12,
        lt = G - 28,
        sg = g.createLinearGradient(lx, 0, lx + lw, 0);
      F(lx - 1, G - 3, lw + 2, 3, '#3a3a5a');
      F(lx, lt, lw, G - lt - 3, '#4a4a6a');
      F(lx, lt + 1, lw, 8, '#d8343a');
      F(lx + 2, lt + 3, 6, 1, '#f4eee0');
      F(lx + 2, lt + 5, 8, 0.6, '#f4eee0');
      F(lx + 2, lt + 6.5, 5, 0.6, '#f4eee0');
      F(lx, lt + 10, lw, 8, '#2f5a8a');
      g.fillStyle = '#e8c060';
      g.beginPath();
      g.arc(lx + 6, lt + 14, 2.5, 0, 7);
      g.fill();
      F(lx + 1, lt + 16.8, 4, 0.5, '#f4eee0');
      F(lx, lt + 19, lw, 6, '#e8c060');
      F(lx + 1.5, lt + 20.5, 9, 0.8, '#2a2a40');
      F(lx + 1.5, lt + 22.5, 6, 0.6, '#2a2a40');
      sg.addColorStop(0, 'rgba(255,255,255,.18)');
      sg.addColorStop(0.3, 'rgba(255,255,255,0)');
      sg.addColorStop(1, 'rgba(0,0,0,.45)');
      g.fillStyle = sg;
      g.fillRect(lx, lt, lw, G - lt - 3);
      F(lx - 1.5, lt - 1.5, lw + 3, 1.5, '#2a2a40');
      g.fillStyle = '#2a6a5a';
      g.beginPath();
      g.ellipse(lx + lw / 2, lt - 1.5, lw / 2 + 0.5, 3.5, 0, Math.PI, 0);
      g.fill();
      F(lx + lw / 2 - 0.5, lt - 7, 1, 2.5, '#c9a860');
      g.fillStyle = '#c9a860';
      g.beginPath();
      g.arc(lx + lw / 2, lt - 7, 1, 0, 7);
      g.fill();
      F(lx + 1.5, lt - 4.5, lw - 4, 0.8, SN);
      F(lx - 1.5, lt - 2, lw + 3, 0.5, SN);
    }
    // the granite bowl
    {
      const bq = 178,
        by = G - 14,
        bg = g.createLinearGradient(bq - 25, 0, bq + 25, 0);
      g.fillStyle = 'rgba(20,20,50,.3)';
      g.beginPath();
      g.ellipse(bq, G - 0.5, 20, 1.2, 0, 0, 7);
      g.fill();
      P([bq - 5, G - 3, bq - 3.5, by + 2, bq + 3.5, by + 2, bq + 5, G - 3], '#4a4c6a');
      F(bq - 3.5, by + 2, 1, G - 5 - by, '#6a6c8c');
      F(bq - 8, G - 3, 16, 3, '#5a5c7a');
      F(bq - 8, G - 3, 16, 0.6, '#7a7c9c');
      bg.addColorStop(0, '#6a6c8c');
      bg.addColorStop(0.3, '#9a9cbc');
      bg.addColorStop(0.45, '#5a5c7c');
      bg.addColorStop(1, '#3a3c5a');
      g.fillStyle = bg;
      g.beginPath();
      g.ellipse(bq, by, 25, 6, 0, 0, Math.PI);
      g.fill();
      g.fillStyle = '#8a8cac';
      g.beginPath();
      g.ellipse(bq, by, 25, 2.2, 0, 0, 7);
      g.fill();
      g.fillStyle = '#e8ecff';
      g.beginPath();
      g.ellipse(bq, by - 0.3, 22.5, 1.5, 0, 0, 7);
      g.fill();
      F(bq - 17, by + 2, 6, 0.6, 'rgba(255,230,180,.5)');
      F(bq + 8, by + 3.5, 4, 0.5, 'rgba(255,255,255,.2)');
    }
    // a marble group from the Schlossbrücke: Nike crowning the young warrior
    {
      const sx = 210,
        pt = G - 16,
        MB = '#e4e0ec',
        MRS = '#aaa6c0';
      F(sx - 7, pt, 14, 16, '#6a3a48');
      F(sx - 8, pt - 1.5, 16, 2, '#8a5060');
      F(sx - 8, G - 2.5, 16, 2.5, '#8a5060');
      F(sx - 7, pt + 0.5, 1, 14, 'rgba(255,255,255,.12)');
      F(sx + 5.5, pt + 0.5, 1.5, 14, 'rgba(0,0,0,.25)');
      F(sx - 3, pt + 6, 6, 3, '#c9a860');
      F(sx - 2, pt - 4, 1.2, 4, MB);
      F(sx + 0.5, pt - 4, 1.2, 4, MRS);
      F(sx - 2, pt - 10, 3.5, 6, MB);
      F(sx - 1.5, pt - 12.5, 2.5, 2.5, MB);
      F(sx - 1.5, pt - 13.5, 3, 1, MB);
      g.fillStyle = MRS;
      g.beginPath();
      g.ellipse(sx - 2.5, pt - 7, 1.5, 3, 0, 0, 7);
      g.fill();
      F(sx - 5, pt - 17, 0.5, 15, MRS);
      P([sx + 4, pt - 13, sx + 9, pt - 21, sx + 7, pt - 11], MB);
      P([sx + 3.5, pt - 12, sx + 6, pt - 22, sx + 5, pt - 11], MRS);
      F(sx + 2, pt - 13, 3, 13, MRS);
      F(sx + 2, pt - 13, 1, 13, MB);
      F(sx + 2.5, pt - 15.5, 2, 2, MB);
      F(sx - 0.5, pt - 14.5, 3.5, 0.8, MB);
      g.strokeStyle = MRS;
      g.lineWidth = 0.5;
      g.beginPath();
      g.arc(sx - 0.5, pt - 14, 1.1, 0, 7);
      g.stroke();
      F(sx - 8, pt - 2, 16, 0.6, SN);
      F(sx - 1.5, pt - 13.9, 3, 0.4, SN);
      F(sx + 7, pt - 21.5, 2, 0.5, SN);
      F(sx + 2.5, pt - 15.9, 2, 0.4, SN);
    }
    // the painter at the easel
    {
      const ex = 252;
      g.strokeStyle = '#6a4a2a';
      g.lineWidth = 0.7;
      g.beginPath();
      g.moveTo(ex, G);
      g.lineTo(ex + 4, G - 19);
      g.lineTo(ex + 8, G);
      g.moveTo(ex + 4, G - 19);
      g.lineTo(ex + 5, G);
      g.stroke();
      F(ex - 0.5, G - 19, 9, 8, '#f4eee0');
      F(ex, G - 18.5, 8, 7, '#2a2a6a');
      g.fillStyle = '#3a9a7c';
      g.beginPath();
      g.ellipse(ex + 4, G - 14, 2.2, 2.5, 0, Math.PI, 0);
      g.fill();
      F(ex + 3.8, G - 17.5, 0.4, 1, '#ffd25f');
      F(ex + 0.5, G - 14, 7, 2.5, '#9a86a6');
      for (let k = 0; k < 4; k++) F(ex + 1 + k * 1.6, G - 13.2, 0.5, 0.8, '#ffd27a');
      F(ex, G - 11.5, 8, 0.6, SN);
      F(ex - 1, G - 11, 10, 0.8, '#6a4a2a');
      F(ex + 11, G - 6, 1, 6, '#1c1b3e');
      F(ex + 13, G - 6, 1, 6, '#1c1b3e');
      F(ex + 10.5, G - 14, 4.5, 8.5, '#7a5a3a');
      F(ex + 10.5, G - 14, 4.5, 1, '#2f8f7a');
      F(ex + 14, G - 13.5, 1, 3, '#2f8f7a');
      F(ex + 11, G - 17, 3, 3, '#e8b177');
      F(ex + 10.5, G - 18, 4, 1.2, '#8a2a3a');
      F(ex + 12.25, G - 18.6, 0.5, 0.6, '#8a2a3a');
      F(ex + 10.5, G - 18.4, 4, 0.4, SN);
      F(ex + 8.5, G - 13, 2.5, 0.8, '#7a5a3a');
      F(ex + 7.5, G - 13.5, 1.5, 0.4, '#3a2a1a');
      g.fillStyle = '#c89a6a';
      g.beginPath();
      g.ellipse(ex + 15.5, G - 10, 1.8, 1, 0, 0, 7);
      g.fill();
      for (const [k, c] of [
        [-0.8, '#d8343a'],
        [0, '#5fd3ff'],
        [0.8, '#ffd25f'],
      ])
        F(ex + 15.3 + k, G - 10.4, 0.5, 0.5, c);
      F(ex + 17, G - 3, 5, 3, '#5a3a2a');
      F(ex + 17, G - 3, 5, 0.5, '#7a5a3a');
      F(ex + 17.5, G - 3.6, 4, 0.6, SN);
    }
    // the book stall
    {
      const kx = 292,
        kw = 36,
        lg = g.createRadialGradient(kx + 8, G - 15, 1, kx + 8, G - 15, 10);
      F(kx + 16, G - 15, 4, 9, '#4a3a5a');
      F(kx + 16.5, G - 18, 3, 3, '#e8b177');
      F(kx + 16, G - 19, 4, 1.2, '#2a2a40');
      F(kx + 15.5, G - 18.2, 5, 0.5, '#2a2a40');
      F(kx + 19.5, G - 12.5, 1.5, 1.8, '#f4eee0');
      for (const [ox, oy, r] of [
        [20.5, -15, 0.8],
        [21, -17, 1],
      ]) {
        g.fillStyle = 'rgba(232,236,255,.3)';
        g.beginPath();
        g.arc(kx + ox, G + oy, r, 0, 7);
        g.fill();
      }
      F(kx, G - 22, 1, 22, '#3a3a50');
      F(kx + kw - 1, G - 22, 1, 22, '#3a3a50');
      P([kx - 2, G - 21, kx + kw / 2, G - 25, kx + kw + 2, G - 21], '#2f5a7a');
      F(kx - 2, G - 21, kw + 4, 1.5, '#24486a');
      for (let i = 0; i < kw + 4; i += 4)
        P([kx - 2 + i, G - 19.5, kx + i, G - 18, kx + 2 + i, G - 19.5], '#24486a');
      P(
        [kx - 2, G - 21.4, kx + kw / 2, G - 25.6, kx + kw + 2, G - 21.4, kx + kw / 2, G - 24.6],
        SN,
      );
      lg.addColorStop(0, 'rgba(255,200,120,.4)');
      lg.addColorStop(1, 'rgba(255,200,120,0)');
      g.fillStyle = lg;
      g.fillRect(kx - 2, G - 25, 20, 20);
      F(kx + 7.75, G - 18, 0.5, 1.5, '#2a2a3a');
      F(kx + 7, G - 16.5, 1.5, 2, '#ffd27a');
      F(kx + 6.75, G - 16.8, 2, 0.5, '#2a2a3a');
      const cs = ['#a8343a', '#2f5a8a', '#3a6a4a', '#c9a860', '#6a3a6a', '#d8d0c0', '#2a2a40'];
      for (const tx of [kx + 2, kx + 19]) {
        F(tx + 2, G - 5, 10, 5, '#6a4a2a');
        F(tx + 2, G - 3, 10, 0.4, '#4a3020');
        F(tx + 1, G - 7, 1, 7, '#3a2418');
        F(tx + 13, G - 7, 1, 7, '#3a2418');
        for (let i = 0; i < 14; i++) {
          const bh = 2 + rnd() * 1.6;
          F(tx + 0.5 + i, G - 8 - bh, 0.8, bh, cs[(rnd() * cs.length) | 0]);
        }
        F(tx, G - 8, 15, 1.2, '#5a3a2a');
      }
    }
    // a bench under snow
    {
      const bp = 336;
      F(bp, G - 6, 16, 1.5, '#5a3a2a');
      F(bp, G - 10, 16, 1.5, '#5a3a2a');
      F(bp + 1, G - 4.5, 1.5, 4.5, '#2a2a3a');
      F(bp + 13.5, G - 4.5, 1.5, 4.5, '#2a2a3a');
      F(bp, G - 6.6, 16, 0.7, SN);
      F(bp, G - 10.6, 16, 0.7, SN);
    }
    for (const p of [40, 232]) gasLamp(g, p, LY);
  });
  yield;
  // the Lustgarten's granite: a curb of small setts at the edge, big slabs in a grid, a lighter
  // or darker one now and then, snow at the edge and in patches, a bicycle's track, footprints
  // and Rudi's paws; in portrait the road below
  const gnd = layer(64, H - G, (g, w, h) => {
    const { F } = pen(g),
      sw = port ? 30 : h;
    F(0, 0, w, sw, '#6c6890');
    for (let y = 4; y < sw; y += 7) {
      F(0, y, w, 0.6, '#4e4a6a');
      for (let xx = 0; xx < w; xx += 16) {
        const k = rnd();
        if (k < 0.4) F(xx + 0.6, y + 0.6, 15.4, 6.4, k < 0.2 ? '#76729a' : '#625e84');
        F(xx, y, 0.6, 7, '#4e4a6a');
        F(xx + 1, y + 1, 14, 0.5, 'rgba(255,255,255,.07)');
      }
    }
    for (let xx = 0; xx < w; xx += 2.5) F(xx, 1, 2, 2, rnd() < 0.5 ? '#4e4a6a' : '#58547a');
    F(0, 0, w, 1, '#9a9cbc');
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.6) F(i, 1, 1, 1, SN);
      if (rnd() < 0.25) F(i, 3 + ((rnd() * 4) | 0), 1, 1, SN);
    }
    for (let i = 0; i < 3; i++) {
      const sx = (rnd() * w) | 0,
        sy = 6 + ((rnd() * (sw - 9)) | 0);
      F(sx, sy, 5, 1, 'rgba(232,236,255,.5)');
      F(sx + 1, sy + 1, 3, 0.5, 'rgba(232,236,255,.35)');
    }
    const ty = Math.min(sw - 5, 11);
    for (let xx = 0; xx < w; xx += 1)
      F(xx, ty + Math.sin((xx / w) * Math.PI * 2) * 0.8, 1, 0.5, 'rgba(40,40,70,.3)');
    for (const [fx, fy] of [
      [8, 7],
      [16, 9],
      [40, 6],
      [48, 8],
    ])
      F(fx, fy, 1.5, 0.8, 'rgba(40,40,70,.3)');
    for (const [px, py] of [
      [26, 10],
      [32, 8],
      [58, 10],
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
    lamps: [40, 232],
    lampY: G - 42,
    wins,
    dyn,
    walk: 6,
  };
}
