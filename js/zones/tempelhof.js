/*
 * Rudi Runs – zone 3/14 (ZN[2]): Tempelhofer Feld – kites, skaters and the old airport.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
function* zFeld(port) {
  // hz the far edge of the field, where the airport stands
  const hz = G - 24,
    bl = [],
    wins = [],
    dyn = [];
  // beyond the field: low rows of houses in Neukölln and Schöneberg, the Schöneberg gasometer,
  // the Fernsehturm, a line of bare trees along the field's edge
  const far = layer(640, H, (g) => {
    const { F } = pen(g),
      CC = '#2d2a60';
    skyline(g, 640, hz, G * 0.05, G * 0.11, '#2b2860');
    bl.push(tower(g, 600, (G * 0.42) | 0, CC, hz));
    // the gasometer: a drum of lattice posts and rings with crosses in each panel, the dome
    // inside, lights round its top
    {
      const gx = 110,
        gw = 36,
        gh = (G * 0.28) | 0,
        gt = hz - gh,
        rows = 6;
      g.fillStyle = 'rgba(70,66,140,.5)';
      g.beginPath();
      g.ellipse(gx + gw / 2, gt + 7, gw / 2 - 4, 6, 0, Math.PI, 0);
      g.fill();
      F(gx + 4, gt + 7, gw - 8, gh - 7, 'rgba(45,42,96,.45)');
      g.strokeStyle = CC;
      g.lineWidth = 0.5;
      g.beginPath();
      for (let r = 0; r < rows; r++) {
        const y0 = gt + (r * gh) / rows,
          y1 = gt + ((r + 1) * gh) / rows;
        for (let i = 0; i < gw; i += 6) {
          g.moveTo(gx + i, y0);
          g.lineTo(gx + i + 6, y1);
          g.moveTo(gx + i + 6, y0);
          g.lineTo(gx + i, y1);
        }
      }
      g.stroke();
      for (let i = 0; i <= gw; i += 6) F(gx + i - 0.5, gt, 1.5, gh, CC);
      for (let r = 0; r <= rows; r++) {
        F(gx - 1, gt + (r * gh) / rows - 0.5, gw + 2, 1, CC);
        F(gx - 1, gt + (r * gh) / rows - 1, gw + 2, 0.5, 'rgba(232,236,255,.5)');
      }
      for (let i = 0; i <= gw; i += 3) F(gx + i, gt - 1.5, 0.5, 0.5, '#ffd27a');
    }
    // the trees along the field: rounded crowns, now and then a tall poplar
    for (let p = 0; p < 640; p += 2) {
      const th = 4 + Math.sin(p * 0.07) * 2.5 + Math.sin(p * 0.23) * 1.5 + rnd() * 2;
      F(p, hz - th, 2, th, '#262e50');
      if (rnd() < 0.04) {
        F(p, hz - th - 8, 2, 8, '#262e50');
        F(p + 0.5, hz - th - 10, 1, 2, '#262e50');
      }
      if (rnd() < 0.3) F(p, hz - th, 1, 0.5, 'rgba(232,236,255,.45)');
    }
    haze(g, 640);
  });
  yield;
  // the far side of the field: the airport's long terminal with its canopy over the hangar
  // gates, the office floors and stair towers above, the main hall, floodlights on the apron,
  // the "Rosinenbomber" in front of it, the radar tower; the field under snow with the runway
  // and its lights, a windsock, people out on the field, the community garden
  const mid = layer(480, H, (g) => {
    const { F, P } = pen(g),
      TS = '#3a3672',
      AD = '#2a2858',
      AL = '#4a4688',
      T0 = 8,
      T1 = 372,
      CY = hz - 15,
      lit = (p) => (rnd() < p ? (rnd() < 0.7 ? '#ffd27a' : '#c8d8ff') : '#2e2c62');
    // the office floors, set back above the canopy
    F(T0 + 2, hz - 30, T1 - T0 - 4, 15, TS);
    for (let f = 0; f < 3; f++)
      for (let wx = T0 + 4; wx < T1 - 4; wx += 3) F(wx, hz - 28 + f * 4, 2, 2.5, lit(0.28));
    for (let f = 0; f < 3; f++) F(T0 + 2, hz - 25.5 + f * 4, T1 - T0 - 4, 0.5, 'rgba(0,0,0,.2)');
    F(T0 + 1, hz - 31, T1 - T0 - 2, 1, AL);
    F(T0 + 1, hz - 31.5, T1 - T0 - 2, 0.5, SN);
    // stair towers rising out of the roof, their stairwells lit floor by floor
    for (let sx = T0 + 22; sx < T1 - 12; sx += 52) {
      if (sx > 140 && sx < 236) continue;
      F(sx, hz - 37, 8, 22, AL);
      F(sx + 6.5, hz - 37, 1.5, 22, AD);
      for (let y = hz - 35; y < hz - 17; y += 2.5) F(sx + 3, y, 2, 1.5, '#c8a060');
      F(sx - 0.5, hz - 37.5, 9, 0.5, SN);
      F(sx + 2, hz - 40, 0.5, 3, AD);
    }
    // the main hall: taller, high windows lit warm, flagpoles on its roof
    F(146, hz - 43, 88, 28, TS);
    F(146, hz - 43, 1, 28, AL);
    F(232, hz - 43, 2, 28, AD);
    for (let wx = 150; wx < 230; wx += 6) {
      const on = rnd() < 0.55;
      F(wx - 0.5, hz - 39.5, 4, 20.5, AD);
      F(wx, hz - 39, 3, 19.5, on ? '#ffd27a' : '#2e2c62');
      for (let y = hz - 35; y < hz - 20; y += 4) F(wx, y, 3, 0.5, on ? '#c08040' : AD);
      F(wx + 1.25, hz - 39, 0.5, 19.5, on ? '#c08040' : AD);
    }
    F(145, hz - 44.5, 90, 1.5, AL);
    F(145, hz - 45, 90, 0.5, SN);
    for (const [fx, cs] of [
      [170, ['#d8343a', '#ffffff', '#d8343a']],
      [190, ['#1a1a1a', '#d8343a', '#ffd25f']],
      [210, ['#d8343a', '#ffffff', '#d8343a']],
    ]) {
      F(fx, hz - 53, 0.5, 8.5, '#8a8cab');
      dyn.push(['flag', fx - 0.5, hz - 53, 0, cs]);
    }
    // the canopy: a long slab, lamps under it lighting the gates, snow on it
    F(T0 - 4, CY - 3, T1 - T0 + 8, 3, '#24224a');
    F(T0 - 4, CY - 3.5, T1 - T0 + 8, 0.5, SN);
    F(T0 - 4, CY - 0.5, T1 - T0 + 8, 0.5, '#3a3870');
    // the hangar gates: glass in steel frames, some lit inside, snow drifted against them
    for (let qx = T0; qx < T1; qx += 20) {
      F(qx, CY, 4, hz - CY, AD);
      F(qx, CY, 1, hz - CY, AL);
      const v = rnd(),
        c = v < 0.25 ? '#9ab0e0' : v < 0.4 ? '#e0b070' : '#23234a';
      F(qx + 4, CY, 16, hz - CY, c);
      if (v < 0.4) F(qx + 4, CY, 16, 3, v < 0.25 ? '#c8d8ff' : '#ffd27a');
      for (let i = qx + 6; i < qx + 20; i += 2) F(i, CY, 0.5, hz - CY, '#1a1a3a');
      for (const y of [CY + 5, CY + 10]) F(qx + 4, y, 16, 0.5, '#1a1a3a');
      F(qx + 10 + ((rnd() * 4) | 0), hz - 1.5, 7, 1.5, SN);
    }
    for (let lx = T0; lx < T1 + 2; lx += 10) {
      F(lx, CY, 1, 0.5, '#ffe2a0');
      P(
        [lx - 2, CY + 0.5, lx + 3, CY + 0.5, lx + 4, CY + 6, lx - 3, CY + 6],
        'rgba(255,226,160,.07)',
      );
    }
    // the radar tower: its shaft with slit windows, a gallery, the white radome with its
    // panels, the warning light on top
    {
      const rx = 384,
        rtop = hz - 48,
        rc = rx + 2.5,
        ry = rtop + 2;
      F(rx, rtop + 8, 5, hz - rtop - 8, TS);
      F(rx + 3.5, rtop + 8, 1.5, hz - rtop - 8, AD);
      for (let y = rtop + 12; y < hz - 3; y += 5) F(rx + 1.5, y, 1, 2, '#c8a060');
      F(rx - 2, rtop + 7.5, 9, 1.5, AD);
      for (let i = rx - 2; i < rx + 7; i += 1.5) F(i, rtop + 6, 0.5, 1.5, AD);
      F(rx - 2, rtop + 6, 9, 0.5, SN);
      g.fillStyle = '#c8cce8';
      g.beginPath();
      g.arc(rc, ry, 6, 0, 7);
      g.fill();
      g.save();
      g.beginPath();
      g.arc(rc, ry, 6, 0, 7);
      g.clip();
      g.fillStyle = 'rgba(40,40,90,.35)';
      g.beginPath();
      g.arc(rc + 3, ry + 2.5, 6, 0, 7);
      g.fill();
      for (let r = -6; r < 6; r += 2)
        for (let i = -6 + (r & 2 ? 1 : 0); i < 6; i += 2) F(rc + i, ry + r, 0.5, 0.5, '#a8acd0');
      F(rc - 4, ry - 5, 3, 1, '#eef0ff');
      g.restore();
      F(rc - 0.25, ry - 8.5, 0.5, 2.5, '#8a8cab');
      dyn.push(['beacon', rc - 0.5, ry - 9.5]);
    }
    // the field under snow: drifts, grass showing through, a trodden path, sledge tracks
    {
      const fg = g.createLinearGradient(0, hz, 0, G);
      fg.addColorStop(0, '#5e6696');
      fg.addColorStop(1, '#8a92bc');
      g.fillStyle = fg;
      g.fillRect(0, hz, 480, G - hz);
      F(T0 - 4, hz, T1 - T0 + 8, 3, '#4e5280');
      for (let i = T0; i < T1; i += 8) F(i, hz + 1.5, 4, 0.5, '#c9a24a');
      F(T0 - 4, hz + 3, T1 - T0 + 8, 0.5, 'rgba(232,236,255,.5)');
      for (let i = 0; i < 26; i++) {
        const dy = hz + 4 + rnd() * (G - hz - 8);
        g.fillStyle = 'rgba(232,236,255,.16)';
        g.beginPath();
        g.ellipse(rnd() * 480, dy, 8 + rnd() * 28, 0.8 + ((dy - hz) / (G - hz)) * 1.2, 0, 0, 7);
        g.fill();
      }
      for (let i = 0; i < 320; i++) {
        const y = hz + 3 + rnd() * (G - hz - 4),
          u = (y - hz) / (G - hz),
          c = rnd();
        F(
          (rnd() * 480) | 0,
          y,
          0.5,
          0.5 + u * 1.5,
          c < 0.45 ? '#4d5684' : c < 0.75 ? '#5a6878' : '#e8ecff',
        );
      }
      g.strokeStyle = 'rgba(70,78,130,.45)';
      g.lineWidth = 0.5;
      g.beginPath();
      g.moveTo(0, hz + 9);
      g.bezierCurveTo(120, hz + 6, 200, hz + 14, 300, hz + 8);
      g.bezierCurveTo(380, hz + 4, 430, hz + 12, 480, hz + 9);
      g.moveTo(30, G - 5);
      g.bezierCurveTo(90, G - 7, 150, G - 4, 240, G - 6);
      g.moveTo(30, G - 4);
      g.bezierCurveTo(90, G - 6, 150, G - 3, 240, G - 5);
      g.stroke();
    }
    // the runway: old asphalt, edge stripes, the centre line, snow blown across it
    F(0, G - 13, 480, 4, '#3e4060');
    F(0, G - 13, 480, 0.5, '#d6dcf0');
    F(0, G - 9.5, 480, 0.5, '#d6dcf0');
    for (let i = 0; i < 480; i += 16) F(i, G - 11.25, 7, 0.75, '#e8ecff');
    for (let i = 0; i < 480; i += 2)
      if (rnd() < 0.3) F(i, G - 12.5 + ((rnd() * 6) | 0) * 0.5, 0.5, 0.5, '#2e3050');
    for (let i = 0; i < 12; i++) {
      const sx = rnd() * 470;
      g.fillStyle = 'rgba(232,236,255,.55)';
      g.beginPath();
      g.ellipse(sx, G - 11, 3 + rnd() * 6, 1.5, -0.2, 0, 7);
      g.fill();
    }
    pxText(g, '09L', 6, G - 12.5, 'rgba(232,236,255,.6)', 0.5);
    pxText(g, '27R', 250, G - 12.5, 'rgba(232,236,255,.6)', 0.5);
    // floodlight masts on the apron, a cluster of lamps on each
    for (const mx of [92, 296]) {
      F(mx, hz - 32, 1, 35, '#2a2a4a');
      F(mx - 2.5, hz - 34, 6, 3, '#2a2a4a');
      for (let i = 0; i < 3; i++) F(mx - 2 + i * 2, hz - 33.5, 1.5, 1.5, '#fff6e0');
      F(mx - 2.5, hz - 34.5, 6, 0.5, SN);
      const rg = g.createRadialGradient(mx + 0.5, hz - 32, 1, mx + 0.5, hz - 32, 12);
      rg.addColorStop(0, 'rgba(255,240,200,.35)');
      rg.addColorStop(1, 'rgba(255,240,200,0)');
      g.fillStyle = rg;
      g.fillRect(mx - 12, hz - 44, 25, 25);
    }
    // the "Rosinenbomber" on the apron: four propellers, bare metal, snow on its back
    {
      const px = 240,
        py = hz + 3,
        M = '#b8bcd8',
        MD = '#7a7ea8',
        ML = '#e4e8fa';
      P([px + 38, py - 10, px + 43, py - 18.5, px + 46.5, py - 18.5, px + 46, py - 9], M);
      F(px + 43.5, py - 18, 2.5, 7, MD);
      F(px + 38, py - 11, 11, 1, MD);
      P(
        [
          px + 1,
          py - 7,
          px + 3,
          py - 10,
          px + 40,
          py - 10.5,
          px + 47,
          py - 9.5,
          px + 47,
          py - 8.5,
          px + 40,
          py - 6,
          px + 3,
          py - 5.5,
        ],
        M,
      );
      F(px + 3, py - 10, 37, 0.5, ML);
      F(px + 3, py - 6, 37, 0.5, MD);
      F(px + 2, py - 9, 3, 1, '#2a3a5a');
      F(px + 1, py - 8, 1.5, 1.5, MD);
      for (let i = px + 9; i < px + 36; i += 3)
        F(i, py - 8.75, 1, 1, rnd() < 0.3 ? '#ffd27a' : '#4a5080');
      F(px + 8, py - 7.25, 30, 0.5, '#3a3d68');
      F(px + 13, py - 7, 17, 1, MD);
      for (const nx of [px + 13, px + 21]) {
        F(nx, py - 8.5, 5, 2.5, M);
        F(nx, py - 8.5, 1, 2.5, '#2a2a3a');
        F(nx - 0.5, py - 12, 0.5, 7.5, 'rgba(40,40,60,.8)');
        F(nx + 4, py - 6, 0.5, 5, '#2a2a3a');
        F(nx + 3.5, py - 1.5, 1.5, 1.5, '#1a1a2a');
      }
      F(px + 5, py - 5.5, 0.5, 4, '#2a2a3a');
      F(px + 4.5, py - 1.5, 1.5, 1.5, '#1a1a2a');
      for (let i = px + 4; i < px + 40; i++) if (rnd() < 0.7) F(i, py - 10.75, 1, 0.5, SN);
      F(px + 38, py - 11.5, 11, 0.5, SN);
      g.fillStyle = 'rgba(20,24,60,.35)';
      g.beginPath();
      g.ellipse(px + 24, py + 0.5, 22, 1.25, 0, 0, 7);
      g.fill();
    }
    // a windsock on its mast, filled by the wind
    {
      const wx = 404,
        wt = hz - 16;
      F(wx, wt, 0.5, 21, '#c9ccd6');
      F(wx - 1, hz + 4.5, 2.5, 0.5, '#8a8cab');
      for (let i = 0; i < 5; i++) {
        const h = 3 - i * 0.35;
        F(wx + 0.5 + i * 2.5, wt + 0.5 + i * 0.35, 2.5, h, i % 2 ? '#e8ecff' : '#d8343a');
      }
      F(wx + 0.5, wt, 2.5, 0.5, '#8a8cab');
    }
    // the community garden on the field: raised beds of pallets under snow, a painted shed,
    // dry sunflowers, a fence of sticks
    {
      const gx = 418;
      for (let i = gx - 2; i < gx + 58; i += 2)
        F(i, hz + 2 + ((i * 3) % 2) * 0.5, 0.5, 3, '#4a3a3a');
      F(gx - 2, hz + 3, 60, 0.5, '#4a3a3a');
      for (const [qx, by] of [
        [gx, hz + 7],
        [gx + 13, hz + 9],
        [gx + 30, hz + 8],
        [gx + 44, hz + 10],
      ]) {
        F(qx, by - 3, 10, 3, '#7a5a3a');
        F(qx, by - 2, 10, 0.5, '#5a3a2a');
        F(qx - 0.5, by - 3.5, 11, 1, SN);
        F(qx + 2, by - 4.5, 1, 1, '#3f6a4a');
        F(qx + 6, by - 4.25, 1.5, 0.75, '#3f6a4a');
      }
      const sx = gx + 22;
      F(sx, hz - 3, 10, 7, '#2f7a6a');
      F(sx + 2, hz - 1, 2.5, 2.5, '#ffd27a');
      F(sx + 6, hz, 2.5, 4, '#c84a4a');
      for (let i = 0; i < 10; i += 2)
        F(sx + i, hz + 3, 1, 1, ['#ffd25f', '#ff5fa2', '#5fd3ff'][(i / 2) % 3]);
      P([sx - 1, hz - 3, sx + 5, hz - 6, sx + 11, hz - 3], '#4a3030');
      P(
        [
          sx - 1,
          hz - 3,
          sx + 5,
          hz - 6,
          sx + 11,
          hz - 3,
          sx + 10,
          hz - 2.5,
          sx + 5,
          hz - 5.25,
          sx,
          hz - 2.5,
        ],
        SN,
      );
      wins.push([sx + 2, hz - 1, true, 2.5, 2.5]);
      for (const fx of [gx + 3, gx + 6, gx + 50]) {
        F(fx, hz - 6, 0.5, 9, '#4a4030');
        F(fx - 1, hz - 7, 2.5, 1.5, '#5a4a30');
        F(fx - 1, hz - 7.5, 2.5, 0.5, SN);
      }
    }
    // people out on the field: someone flying a kite, walkers, a jogger, a cyclist, a dog
    {
      const fig = (fx, fy, c, k) => {
        F(fx, fy - 4, 1.5, 3, c);
        F(fx + 0.25, fy - 5, 1, 1, '#e8b177');
        F(fx, fy - 5.5, 1.5, 0.5, c);
        F(fx, fy - 1, 0.5, 1, '#1a1a2a');
        F(fx + 1, fy - 1, 0.5, 1, '#1a1a2a');
        if (k === 1) F(fx + 1.5, fy - 6, 0.5, 2, c);
        if (k === 2) F(fx + 0.5, fy - 3.5, 1.5, 0.5, '#d8343a');
      };
      fig(28, hz + 8, '#2a3a5a', 1);
      g.strokeStyle = 'rgba(232,236,255,.35)';
      g.lineWidth = 0.5;
      g.beginPath();
      g.moveTo(29.75, hz + 2);
      g.lineTo(52, hz - 40);
      g.stroke();
      fig(118, hz + 10, '#5a2a3a', 2);
      fig(121, hz + 10, '#2a4a4a', 0);
      fig(176, hz + 7, '#3a3a5a', 0);
      F(180, hz + 6, 3, 1, '#c97a3c');
      F(182.5, hz + 5.5, 1, 1, '#c97a3c');
      F(180, hz + 7, 0.5, 0.5, '#1a1a2a');
      F(182, hz + 7, 0.5, 0.5, '#1a1a2a');
      fig(338, hz + 11, '#1f5bb5', 2);
      g.strokeStyle = '#1a1a2a';
      g.beginPath();
      g.arc(456, hz + 13, 1.5, 0, 7);
      g.arc(461, hz + 13, 1.5, 0, 7);
      g.stroke();
      F(457, hz + 9, 1.5, 2.5, '#5a3a2a');
      F(457.25, hz + 8, 1, 1, '#e8b177');
      F(457, hz + 11.5, 4, 0.5, '#8a8cab');
    }
  });
  yield;
  // the edge of the field where Rudi runs: the dog run's fence with its sign and a bag
  // dispenser, the map of the field, raised beds of the gardeners, a bin, the waffle truck,
  // bikes in the snow, benches, a hawthorn and a bare tree, the barbecue area's sign
  const near = layer(384, H, (g) => {
    const { F, P } = pen(g);
    // tufts of grass through the snow
    for (let i = 0; i < 40; i++) {
      const px = (rnd() * 384) | 0;
      F(px, G - 3, 1, 3, '#5a6684');
      F(px + 1, G - 2, 1, 2, '#4a5674');
      F(px - 1, G - 1.5, 1, 1.5, '#5a6684');
      F(px, G - 4, 1, 1, '#c8cee8');
    }
    // the dog run: wooden posts with wire, its green sign, a dispenser for bags
    {
      for (let p = 0; p < 104; p += 13) {
        F(p, G - 11, 1.5, 11, '#5a4030');
        F(p, G - 11, 0.5, 11, '#7a5a40');
        F(p - 0.25, G - 11.5, 2, 0.5, SN);
      }
      for (const y of [G - 9.5, G - 6, G - 2.5]) F(0, y, 104, 0.5, '#8a8cab');
      for (let i = 0; i < 104; i++) if (rnd() < 0.4) F(i, G - 10, 1, 0.5, 'rgba(232,236,255,.7)');
      F(42, G - 22, 1.5, 22, '#3a3d4e');
      F(28, G - 26, 30, 5, '#2f6b45');
      F(28, G - 26, 30, 0.5, '#4a8a5a');
      pxText(g, 'HUNDEAUSLAUF', 29.5, G - 25, '#ffffff', 0.5);
      F(28, G - 26.5, 30, 0.5, SN);
      {
        const dx = 50,
          dy = G - 18.5;
        F(dx, dy, 6, 3, '#ffffff');
        F(dx + 1, dy + 1, 3, 1, '#2f6b45');
        F(dx + 3.5, dy + 0.5, 1, 1, '#2f6b45');
        F(dx + 1, dy + 2, 0.5, 0.5, '#2f6b45');
        F(dx + 3.5, dy + 2, 0.5, 0.5, '#2f6b45');
      }
      F(84, G - 15, 1, 15, '#3a3d4e');
      F(81.5, G - 16, 6, 7, '#2f6b45');
      F(82, G - 15, 5, 2, '#e8ecff');
      F(83, G - 10.5, 3, 0.5, '#1a1a2a');
      F(81, G - 16.5, 7, 0.5, SN);
    }
    // the map of the field: its outline, the runways, "you are here"
    {
      const qx = 112;
      F(qx + 1, G - 14, 1, 14, '#3a3d4e');
      F(qx + 14, G - 14, 1, 14, '#3a3d4e');
      F(qx, G - 16, 16, 9, '#1f3a6a');
      F(qx + 1, G - 15, 14, 7, '#dfe4ef');
      g.fillStyle = '#9ac8a0';
      g.beginPath();
      g.ellipse(qx + 8, G - 11.5, 6, 3, 0, 0, 7);
      g.fill();
      F(qx + 3, G - 12.5, 10, 0.5, '#6a6c8a');
      F(qx + 3, G - 10.5, 10, 0.5, '#6a6c8a');
      F(qx + 3, G - 14.5, 10, 1, '#5a5c7a');
      F(qx + 5, G - 11, 1, 1, '#d8343a');
      F(qx - 0.5, G - 16.5, 17, 0.6, SN);
    }
    // raised beds of pallets: kale and cabbages under snow, a watering can
    for (const p of [134, 246]) {
      F(p, G - 8, 22, 8, '#6a4a3a');
      for (const y of [G - 5.5, G - 2.5]) F(p, y, 22, 0.75, '#4a3020');
      for (const i of [0, 7, 14, 21]) F(p + i, G - 8, 1, 8, '#4a3020');
      F(p + 0.5, G - 7.5, 21, 0.5, '#8a6a4a');
      for (let i = 2; i < 20; i += 4) {
        F(p + i, G - 11, 2.5, 3, '#3f6a4a');
        F(p + i - 0.5, G - 10, 1, 2, '#2f5a3a');
        F(p + i + 2, G - 10.5, 1, 2.5, '#4f7a5a');
        F(p + i, G - 11.5, 2.5, 0.5, SN);
      }
      F(p - 0.5, G - 8.5, 23, 0.75, SN);
    }
    {
      const wx = 270;
      F(wx, G - 4, 4, 4, '#2f8f7a');
      F(wx + 4, G - 4, 2, 0.75, '#2f8f7a');
      F(wx + 5.5, G - 5, 0.75, 1.5, '#2f8f7a');
      F(wx + 0.5, G - 5, 3, 0.5, '#2f8f7a');
      F(wx, G - 4.5, 4, 0.5, SN);
    }
    // a park bin on its post
    F(165, G - 12, 1, 12, '#2a3a2a');
    F(162, G - 11, 6, 7, '#2f5a3a');
    F(162, G - 11, 1, 7, '#4a7a5a');
    F(162, G - 9, 6, 0.5, '#1a2a1a');
    F(161.5, G - 11.5, 7, 0.75, SN);
    // the waffle truck: rounded, lit inside, an awning, lights, the menu, a gas bottle
    {
      const tx = 196,
        tt = G - 18;
      g.fillStyle = '#2a8a8a';
      g.beginPath();
      if (g.roundRect) g.roundRect(tx, tt, 34, 15, 2.5);
      else g.rect(tx, tt, 34, 15);
      g.fill();
      F(tx, tt + 11, 34, 4, '#1f6a6a');
      F(tx, tt + 1, 34, 0.5, '#4ab0b0');
      F(tx + 6, tt + 3, 18, 6, '#ffcf8a');
      F(tx + 6, tt + 7.5, 18, 1.5, '#e8a050');
      F(tx + 9, tt + 4, 2, 3, '#7a4a2a');
      F(tx + 8.5, tt + 3.5, 3, 1, '#f2f2f2');
      F(tx + 16, tt + 5, 3, 2, '#c97a3c');
      F(tx + 16.5, tt + 4.5, 2, 0.5, '#e8b177');
      F(tx + 4, tt + 9, 22, 1, '#d8d4c8');
      for (const mx of [tx + 8, tx + 20]) {
        F(mx, tt + 7.5, 1.5, 1.5, '#d8343a');
        F(mx + 0.25, tt + 5.5, 0.5, 1.5, 'rgba(232,236,255,.5)');
      }
      for (let i = 0; i < 11; i++)
        F(tx + 4 + i * 2, tt + 0.8, 2, 1.4 + (i % 2) * 0.5, i % 2 ? '#f2f2f2' : '#d8343a');
      F(tx + 4, tt + 2, 22, 0.8, '#f2f2f2');
      F(tx + 26, tt + 3, 6, 7, '#14163a');
      F(tx + 27, tt + 4, 4, 3, '#9ad0ff');
      F(tx + 27, tt + 4, 4, 0.5, '#c8e8ff');
      F(tx + 33, tt + 9, 1, 2, '#ff4a3a');
      for (const wx of [tx + 7, tx + 26]) {
        g.fillStyle = '#111';
        g.beginPath();
        g.arc(wx, G - 1.4, 2.4, 0, 7);
        g.fill();
        g.fillStyle = '#8a8cab';
        g.beginPath();
        g.arc(wx, G - 1.4, 0.9, 0, 7);
        g.fill();
      }
      F(tx + 7, tt - 4.5, 20, 4, '#1a3a3a');
      pxText(g, 'WAFFELN', tx + 10, tt - 3.6, '#ffd27a', 0.5, 'rgba(255,210,122,.25)');
      F(tx - 0.5, tt - 0.6, 35, 0.8, SN);
      F(tx + 7, tt - 5, 20, 0.6, SN);
      for (let i = 0; i <= 12; i++)
        F(
          tx + 1 + i * 2.7,
          tt - 0.2 + Math.sin((i / 12) * Math.PI) * 1.5,
          0.75,
          0.75,
          ['#ff5f5f', '#ffd25f', '#5fd3ff', '#b6ff5f'][i % 4],
        );
      F(tx - 5, G - 5, 3, 5, '#d8343a');
      F(tx - 4.5, G - 6, 2, 1, '#8a8cab');
      F(tx - 5, G - 5.5, 3, 0.5, SN);
      // the menu board leaning on the wheel
      P([tx + 36, G, tx + 38, G - 9, tx + 43, G - 9, tx + 45, G], '#5a3a2a');
      F(tx + 37.5, G - 8, 6, 6, '#1a2420');
      for (let y = G - 7; y < G - 3; y += 1) F(tx + 38.5, y, 2 + ((y * 3) % 3), 0.5, '#e8ecff');
      F(tx + 37.5, G - 9.5, 6, 0.5, SN);
    }
    // bikes leaning on a rack, snow on saddles and the rack
    {
      F(292, G - 6, 18, 0.75, '#8a8cab');
      F(292, G - 6, 0.75, 6, '#8a8cab');
      F(309.25, G - 6, 0.75, 6, '#8a8cab');
      F(292, G - 6.5, 18, 0.5, SN);
      g.strokeStyle = '#2a2a3a';
      g.lineWidth = 0.6;
      for (const [b0, c] of [
        [290, '#d8343a'],
        [300, '#2a5ab8'],
      ]) {
        g.strokeStyle = '#1a1a2a';
        g.beginPath();
        g.arc(b0 + 2, G - 2.5, 2.5, 0, 7);
        g.arc(b0 + 11, G - 2.5, 2.5, 0, 7);
        g.stroke();
        g.strokeStyle = c;
        g.beginPath();
        g.moveTo(b0 + 2, G - 2.5);
        g.lineTo(b0 + 5, G - 7);
        g.lineTo(b0 + 10, G - 7);
        g.lineTo(b0 + 11, G - 2.5);
        g.moveTo(b0 + 5, G - 7);
        g.lineTo(b0 + 6.5, G - 2.5);
        g.lineTo(b0 + 10, G - 7);
        g.lineTo(b0 + 9.5, G - 9);
        g.stroke();
        F(b0 + 4, G - 8, 2.5, 0.75, '#1a1a2a');
        F(b0 + 4, G - 8.5, 2.5, 0.5, SN);
        F(b0 + 8.5, G - 9.5, 2.5, 0.5, '#2a2a3a');
      }
    }
    // a bench, snow on seat and back
    {
      const px = 176;
      for (const lx of [px, px + 15]) {
        F(lx, G - 9, 1, 9, '#2a2a3a');
        F(lx - 1, G - 5, 3, 0.75, '#2a2a3a');
      }
      for (const y of [G - 5.5, G - 4.5]) F(px - 1, y, 18, 0.75, '#6a4a3a');
      for (const y of [G - 9.5, G - 8]) F(px - 0.5, y, 17, 1, '#6a4a3a');
      F(px - 1, G - 6, 18, 0.75, SN);
      F(px - 0.5, G - 10, 17, 0.5, SN);
    }
    // a hawthorn bush with red berries beside the bare tree, snow on both
    {
      const hx = 324;
      for (let i = 0; i < 110; i++) {
        const a = rnd() * Math.PI,
          r = Math.sqrt(rnd());
        F(
          hp(hx + Math.cos(a) * r * 8),
          hp(G - 0.5 - Math.sin(a) * r * 7),
          1,
          1,
          r > 0.7 ? '#3a2e44' : '#2a2038',
        );
      }
      for (let i = 0; i < 16; i++) {
        const a = rnd() * Math.PI,
          r = 0.4 + rnd() * 0.6;
        F(hp(hx + Math.cos(a) * r * 7), hp(G - 1 - Math.sin(a) * r * 6), 0.75, 0.75, '#d83a3a');
      }
      for (let i = -7; i < 7; i += 1) {
        const top = G - 0.5 - Math.sqrt(Math.max(0, 1 - (i / 8) ** 2)) * 7;
        if (rnd() < 0.75) F(hx + i, hp(top) - 0.5, 1, 0.75, SN);
      }
    }
    bareTree(g, 338, 28);
    // the barbecue area's sign: a grill and flames, the rules below
    {
      const sx = 364;
      F(sx + 5, G - 18, 1, 18, '#3a3d4e');
      F(sx, G - 22, 12, 7, '#e8ecff');
      F(sx + 0.5, G - 21.5, 11, 6, '#f07f1d');
      F(sx + 3, G - 18.5, 6, 1, '#1a1a2a');
      F(sx + 3.5, G - 17.5, 0.5, 1.5, '#1a1a2a');
      F(sx + 8, G - 17.5, 0.5, 1.5, '#1a1a2a');
      P(
        [sx + 4, G - 18.5, sx + 5, G - 21, sx + 6, G - 19.5, sx + 7, G - 21, sx + 8, G - 18.5],
        '#ffd25f',
      );
      F(sx - 0.5, G - 22.5, 13, 0.5, SN);
    }
  });
  yield;
  // the old taxiway: asphalt with grit and sealed cracks, the yellow guide line, a white edge
  // mark, snow blown over the edge, the tracks of skates; in portrait the field below
  const gnd = layer(64, H - G, (g, w, h) => {
    const { F } = pen(g),
      sw = port ? 28 : h;
    F(0, 0, w, sw, '#3a3c56');
    for (let i = 0; i < 90; i++) {
      const c = rnd();
      F(
        (rnd() * w) | 0,
        (rnd() * sw) | 0,
        c < 0.2 ? 1 : 0.5,
        0.5,
        c < 0.5 ? '#4a4c68' : c < 0.8 ? '#32344c' : '#5a5c78',
      );
    }
    g.strokeStyle = '#26283e';
    g.lineWidth = 0.75;
    g.beginPath();
    g.moveTo(10, 3);
    g.lineTo(14, 6);
    g.lineTo(13, 9);
    g.lineTo(18, 12);
    g.moveTo(44, Math.min(sw - 2, 14));
    g.lineTo(50, Math.min(sw - 2, 17));
    g.lineTo(56, Math.min(sw - 2, 16));
    g.stroke();
    const ly = Math.min(10, sw - 4);
    F(0, ly - 0.5, w, 2, '#26283e');
    F(0, ly, w, 1, '#c9a24a');
    F(4, Math.min(16, sw - 2), 14, 1, '#e8ecff');
    F(36, Math.min(16, sw - 2), 14, 1, '#e8ecff');
    F(0, Math.min(5.5, sw - 2), w, 0.5, 'rgba(200,210,240,.25)');
    F(0, Math.min(7, sw - 2), w, 0.5, 'rgba(200,210,240,.25)');
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.5) F(i, 0, 1, 1, SN);
      if (rnd() < 0.2) F(i, 1 + ((rnd() * 2) | 0), 1, 1, SN);
    }
    for (let i = 0; i < 4; i++) {
      g.fillStyle = 'rgba(232,236,255,.4)';
      g.beginPath();
      g.ellipse(rnd() * w, 2 + rnd() * Math.max(1, sw - 4), 3 + rnd() * 4, 0.6, 0, 0, 7);
      g.fill();
    }
    if (port) {
      const fg = g.createLinearGradient(0, sw, 0, h);
      fg.addColorStop(0, '#8a92bc');
      fg.addColorStop(1, '#6a72a0');
      g.fillStyle = fg;
      g.fillRect(0, sw, w, h - sw);
      F(0, sw, w, 1, '#d6dcf0');
      for (let i = 0; i < 60; i++) {
        const c = rnd();
        F(
          (rnd() * w) | 0,
          (sw + 1 + rnd() * (h - sw - 2)) | 0,
          0.5 + (c < 0.3 ? 0.5 : 0),
          1.5,
          c < 0.5 ? '#4d5684' : c < 0.8 ? '#5a6878' : '#e8ecff',
        );
      }
    }
  });
  return {
    far,
    mid,
    near,
    gnd,
    blinks: bl,
    lamps: [],
    dFar: drawKites,
    wins,
    dyn,
    walk: 3,
    runway: 1,
  };
}
