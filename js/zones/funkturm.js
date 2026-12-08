/*
 * Rudi Runs – zone 12/14 (ZN[11]): Funkturm & Messe – the steel radio tower, the silver ICC
 * and flags in front of the trade fair halls.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
// a modern street lamp: slim pole, one arm, a flat head (light at ly)
function armLamp(g, p, ly) {
  g.fillStyle = '#1d1c40';
  g.fillRect(p + 1, ly + 1, 1.5, G - ly - 1);
  g.fillRect(p, G - 3, 3.5, 3);
  g.fillRect(p + 1, ly, 6, 1);
  g.fillRect(p + 4, ly - 0.5, 5, 1.5);
  g.fillStyle = '#ffe2a0';
  g.fillRect(p + 4.5, ly + 1, 4, 0.75);
  g.fillStyle = SN;
  g.fillRect(p + 1, ly - 0.6, 8, 0.6);
}

function zFunk(port) {
  const bl = [],
    wins = [],
    dyn = [],
    neon = [];
  const far = layer(640, H, (g) => {
    skyline(g, 640, G, G * 0.1, G * 0.26, FC);
    // trade fair halls with saw-tooth roofs
    const hb = (G * 0.16) | 0;
    g.fillStyle = '#2e2a62';
    g.fillRect(20, G - hb, 260, hb);
    for (let i = 20; i < 280; i += 10) {
      g.beginPath();
      g.moveTo(i, G - hb);
      g.lineTo(i + 10, G - hb - 5);
      g.lineTo(i + 10, G - hb);
      g.fill();
    }
    g.fillStyle = '#6a7ac8';
    for (let i = 24; i < 276; i += 10) g.fillRect(i + 6, G - hb - 3, 1, 3);
    g.fillStyle = SN;
    g.fillRect(20, G - hb - 0.6, 260, 0.6);
    // the motorway bridge with car lights
    g.fillStyle = '#26225a';
    g.fillRect(300, G - 16, 340, 3);
    for (let i = 310; i < 640; i += 40) g.fillRect(i, G - 13, 3, 13);
    for (let i = 300; i < 640; i += 4 + ((rnd() * 9) | 0)) {
      g.fillStyle = rnd() < 0.5 ? '#ffe2a0' : '#ff5a4a';
      g.fillRect(i, G - 17, 1, 1);
    }
    haze(g, 640);
  });
  const mid = layer(480, H, (g) => {
    // the Funkturm: a steel lattice narrowing to the top, the restaurant and the deck
    const fx = 100,
      fh = Math.min(G * 0.82, 150) | 0,
      wAt = (y) => 15 - 13 * ((G - y) / fh),
      col = '#2a2a5a';
    g.strokeStyle = col;
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(fx - 15, G);
    g.lineTo(fx - 2, G - fh);
    g.moveTo(fx + 15, G);
    g.lineTo(fx + 2, G - fh);
    g.stroke();
    g.lineWidth = 0.5;
    g.beginPath();
    let py = G;
    for (let k = 1; k <= 14; k++) {
      const y = G - (fh * k) / 14,
        w0 = wAt(py),
        w1 = wAt(y);
      g.moveTo(fx - w1, y);
      g.lineTo(fx + w1, y);
      g.moveTo(fx - w0, py);
      g.lineTo(fx + w1, y);
      g.moveTo(fx + w0, py);
      g.lineTo(fx - w1, y);
      py = y;
    }
    g.stroke();
    g.strokeStyle = 'rgba(150,160,230,.35)';
    g.beginPath();
    g.moveTo(fx - 14.5, G);
    g.lineTo(fx - 1.5, G - fh);
    g.stroke();
    for (const [f, w, h] of [
      [0.38, 26, 6],
      [0.86, 14, 4],
    ]) {
      const y = G - fh * f;
      g.fillStyle = '#34306c';
      g.fillRect(fx - w / 2, y, w, h);
      g.fillStyle = '#1a1a3d';
      g.fillRect(fx - w / 2, y + h, w, 1);
      for (let i = fx - w / 2 + 1.5; i < fx + w / 2 - 1; i += 2.5) {
        g.fillStyle = rnd() < 0.75 ? '#ffd27a' : '#3b3b78';
        g.fillRect(i, y + 1.5, 1.5, h - 3);
      }
      snowLine(g, fx - w / 2 - 0.5, y - 0.8, w + 1);
    }
    g.fillStyle = col;
    g.fillRect(fx - 0.5, G - fh - 16, 1, 16);
    g.fillRect(fx - 2, G - fh - 1, 4, 2);
    bl.push([fx, G - fh - 17]);
    bl.push([fx - 7, G - fh * 0.38 - 2]);
    // the ICC: a long silver ship of a building with lit bands and roof pipes
    {
      const ix = 200,
        iw = 270,
        ih = Math.min(G * 0.3, 52) | 0,
        it = G - ih;
      g.fillStyle = '#7a7c9e';
      g.beginPath();
      g.moveTo(ix, G);
      g.lineTo(ix + 16, it);
      g.lineTo(ix + iw - 16, it);
      g.lineTo(ix + iw, G);
      g.fill();
      g.fillStyle = '#5a5c80';
      g.fillRect(ix + 10, it + ih * 0.3, iw - 20, ih * 0.7);
      for (const f of [0.38, 0.62]) {
        const y = it + ih * f;
        g.fillStyle = '#1a1a3d';
        g.fillRect(ix + 12, y, iw - 24, 4);
        for (let i = ix + 13; i < ix + iw - 13; i += 3) {
          g.fillStyle = rnd() < 0.6 ? '#9ad0ff' : rnd() < 0.5 ? '#ffd27a' : '#3b3b78';
          g.fillRect(i, y + 0.75, 2, 2.5);
        }
      }
      g.fillStyle = 'rgba(255,255,255,.14)';
      for (let i = ix + 20; i < ix + iw - 20; i += 6) g.fillRect(i, it + 1, 0.5, ih * 0.28);
      g.fillStyle = '#9a9cbc';
      for (const px of [ix + 40, ix + 110, ix + 180, ix + 230]) {
        g.fillRect(px, it - 8, 3, 8);
        g.fillRect(px, it - 9, 14, 2);
        g.fillRect(px + 12, it - 9, 2, 9);
      }
      g.fillStyle = SN;
      g.fillRect(ix + 16, it - 0.6, iw - 32, 0.8);
      g.fillStyle = '#14163a';
      g.fillRect(ix + iw / 2 - 10, it + 3, 20, 7);
      pxText(
        g,
        'ICC',
        ix + iw / 2 - txtW('ICC', 1) / 2,
        it + 3.5,
        '#9ad0ff',
        1,
        'rgba(120,190,255,.4)',
      );
      neon.push([ix + iw / 2 - 10, it + 3, 20, 7]);
      bodyShade(g, ix + 10, it, iw - 20, ih);
      bl.push([ix + 47, it - 10]);
      bl.push([ix + 237, it - 10]);
    }
    // flags in front of the halls
    for (let k = 0; k < 7; k++) {
      const px = 214 + k * 36,
        top = G - 34;
      g.fillStyle = '#c9ccd6';
      g.fillRect(px, top, 0.75, 34);
      g.fillStyle = SN;
      g.fillRect(px - 0.25, top - 1, 1.25, 1);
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
    // the trade fair entrance with its sign
    {
      const ex = 130,
        ew = 60,
        eh = Math.min(30, G * 0.2) | 0;
      g.fillStyle = '#3a3a6e';
      g.fillRect(ex, G - eh, ew, eh);
      for (let i = ex + 3; i < ex + ew - 3; i += 5) {
        g.fillStyle = '#ffe0a8';
        g.fillRect(i, G - eh + 9, 3, eh - 9);
        g.fillStyle = 'rgba(0,0,0,.3)';
        g.fillRect(i, G - eh + 9, 3, 1);
      }
      g.fillStyle = '#14163a';
      g.fillRect(ex + 10, G - eh + 1.5, ew - 20, 6);
      pxText(
        g,
        'MESSE',
        ex + ew / 2 - txtW('MESSE', 1) / 2,
        G - eh + 2,
        '#ffd27a',
        1,
        'rgba(255,210,122,.35)',
      );
      neon.push([ex + 10, G - eh + 1.5, ew - 20, 6]);
      snowLine(g, ex - 1, G - eh - 1, ew + 2);
      bodyShade(g, ex, G - eh, ew, eh);
    }
  });
  const near = layer(384, H, (g) => {
    for (const p of [50, 242]) lampGlow(g, p + 4.5, G - 44);
    // bus shelter with a glowing poster
    {
      const sx = 120;
      g.fillStyle = 'rgba(160,190,255,.18)';
      g.fillRect(sx, G - 20, 30, 18);
      g.fillStyle = '#3a3d4e';
      g.fillRect(sx, G - 21, 31, 1.5);
      g.fillRect(sx, G - 20, 1, 20);
      g.fillRect(sx + 30, G - 20, 1, 20);
      g.fillStyle = '#ffe8c0';
      g.fillRect(sx + 21, G - 17, 8, 12);
      g.fillStyle = '#2a6ab8';
      g.fillRect(sx + 22, G - 15, 6, 4);
      g.fillStyle = '#d8343a';
      g.fillRect(sx + 22, G - 10, 6, 2);
      g.fillStyle = '#5a3a2a';
      g.fillRect(sx + 3, G - 7, 14, 1.5);
      snowLine(g, sx - 0.5, G - 22, 32);
      g.fillStyle = '#2a8a5a';
      g.fillRect(sx - 6, G - 26, 5, 5);
      g.fillStyle = '#ffd25f';
      g.fillRect(sx - 5, G - 25, 3, 3);
      g.fillStyle = '#2a8a5a';
      g.fillRect(sx - 4, G - 24.5, 1, 2);
      g.fillStyle = '#3a3d4e';
      g.fillRect(sx - 4, G - 21, 1, 21);
    }
    // a taxi rank sign and bike stands
    {
      const tx = 300;
      g.fillStyle = '#3a3d4e';
      g.fillRect(tx, G - 22, 1, 22);
      g.fillStyle = '#ffd25f';
      g.fillRect(tx - 6, G - 26, 13, 5);
      pxText(g, 'TAXI', tx + 0.5 - txtW('TAXI', 0.75) / 2, G - 25, '#14163a', 0.75);
      g.fillStyle = SN;
      g.fillRect(tx - 6, G - 26.6, 13, 0.7);
      g.strokeStyle = '#8a8cab';
      g.lineWidth = 0.75;
      for (let i = 0; i < 4; i++) {
        g.beginPath();
        g.arc(318 + i * 9, G, 3.5, Math.PI, 0);
        g.stroke();
      }
    }
    for (const bx of [20, 196, 356]) {
      g.fillStyle = '#5a5c7a';
      g.fillRect(bx, G - 8, 3, 8);
      g.fillStyle = SN;
      g.fillRect(bx - 0.5, G - 8.6, 4, 0.8);
    }
    for (const p of [50, 242]) armLamp(g, p, G - 44);
  });
  const gnd = layer(64, H - G, (g, w, h) => {
    const sw = port ? 30 : h;
    g.fillStyle = '#4c4e6e';
    g.fillRect(0, 0, w, sw);
    g.fillStyle = '#3a3c5a';
    for (let xx = 0; xx < w; xx += 16) g.fillRect(xx, 0, 0.5, sw);
    for (let y = 8; y < sw; y += 8) g.fillRect(0, y, w, 0.5);
    for (let i = 0; i < 90; i++) {
      g.fillStyle = rnd() < 0.5 ? '#5a5c7c' : '#42445e';
      g.fillRect((rnd() * w) | 0, (rnd() * sw) | 0, 1, 0.5);
    }
    g.fillStyle = '#9a9cbc';
    g.fillRect(0, 0, w, 1);
    g.fillStyle = SN;
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.55) g.fillRect(i, 1, 1, 1);
      if (rnd() < 0.22) g.fillRect(i, 2 + ((rnd() * 4) | 0), 1, 1);
    }
    if (port) gndRoad(g, w, h, sw, 1);
  });
  return {
    far,
    mid,
    near,
    gnd,
    blinks: bl,
    lamps: [55, 247],
    lampY: G - 44,
    wins,
    dyn,
    neon,
    walk: 8,
  };
}
