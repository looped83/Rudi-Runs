/*
 * Rudi Runs – zone 13/14 (ZN[12]): Olympiastadion – the stone stadium under floodlight, the
 * bell tower on the Maifeld and the gate with its two towers.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
// one of the square stone towers of the stadium gate
function gateTower(g, tx, w, h, col) {
  g.fillStyle = col;
  g.fillRect(tx, G - h, w, h);
  g.fillStyle = 'rgba(0,0,0,.22)';
  for (let y = G - h + 4; y < G; y += 4) g.fillRect(tx, y, w, 0.5);
  g.fillStyle = '#14163a';
  g.fillRect(tx + w / 2 - 1.5, G - h + 6, 3, 8);
  g.fillStyle = SN;
  g.fillRect(tx - 0.5, G - h - 0.8, w + 1, 1);
  bodyShade(g, tx, G - h, w, h);
}

function zOlymp(port) {
  const bl = [],
    dyn = [];
  const far = layer(640, H, (g) => {
    skyline(g, 640, G, G * 0.06, G * 0.18, FC);
    // the forest of the Grunewald behind the Maifeld
    for (let p = 0; p < 640; p += 3) {
      const th = 6 + Math.sin(p * 0.07) * 3 + rnd() * 4;
      g.fillStyle = '#1e2a4e';
      g.fillRect(p, G - th, 3, th);
    }
    // the bell tower on the Maifeld
    const bx = 470,
      bh = Math.min(G * 0.7, 120) | 0;
    g.fillStyle = '#3a3670';
    g.fillRect(bx, G - bh, 10, bh);
    g.fillStyle = 'rgba(255,255,255,.08)';
    g.fillRect(bx, G - bh, 1, bh);
    g.fillStyle = '#14163a';
    for (let k = 0; k < 3; k++) g.fillRect(bx + 1.5 + k * 2.8, G - bh + 4, 1.5, 10);
    g.fillStyle = '#e0b060';
    g.fillRect(bx + 4, G - bh + 18, 2, 2);
    g.fillStyle = SN;
    g.fillRect(bx - 0.5, G - bh - 0.8, 11, 1);
    bl.push([bx + 5, G - bh - 2]);
    // the low grandstand wall of the Maifeld
    g.fillStyle = '#2e2a62';
    g.fillRect(400, G - 12, 160, 12);
    for (let i = 404; i < 556; i += 8) g.fillRect(i, G - 16, 3, 4);
    haze(g, 640);
  });
  const mid = layer(480, H, (g) => {
    // the stadium: a stone ring of tall pillars under the floating roof with its floodlights
    const sx = 40,
      sw = 360,
      sh = Math.min(G * 0.36, 62) | 0,
      st = G - sh,
      rt = st - 9;
    const lg = g.createRadialGradient(sx + sw / 2, rt, 10, sx + sw / 2, rt, sw * 0.55);
    lg.addColorStop(0, 'rgba(230,240,255,.38)');
    lg.addColorStop(1, 'rgba(230,240,255,0)');
    g.fillStyle = lg;
    g.fillRect(sx - 40, rt - sw * 0.5, sw + 80, sw * 0.5 + 12);
    // the far side of the ring seen above the near wall: seats and the crowd
    g.fillStyle = '#2e2c58';
    g.beginPath();
    g.moveTo(sx + 8, st);
    g.quadraticCurveTo(sx + sw / 2, rt - 16, sx + sw - 8, st);
    g.fill();
    for (let i = 0; i < 260; i++) {
      const px = sx + 14 + rnd() * (sw - 28),
        f = (px - sx) / sw,
        top = st - 2 * (st - rt + 16) * f * (1 - f);
      if (rnd() < 0.6) {
        g.fillStyle = ['#d8343a', '#e9e3d3', '#2a6ab8', '#ffd25f', '#5a5c80'][(rnd() * 5) | 0];
        g.fillRect(px | 0, (top + 1 + rnd() * (st - top - 2)) | 0, 1, 1);
      }
    }
    // the roof ring and its floodlight band
    g.fillStyle = '#1a1a3d';
    g.fillRect(sx - 6, rt, sw + 12, 4);
    g.fillStyle = '#c9ccd6';
    g.fillRect(sx - 6, rt + 4, sw + 12, 1);
    for (let i = sx; i < sx + sw; i += 6) {
      g.fillStyle = 'rgba(240,248,255,.25)';
      g.fillRect(i - 1, rt + 4, 4, 3);
      g.fillStyle = '#f4f8ff';
      g.fillRect(i, rt + 4.5, 2, 1);
    }
    for (let i = sx + 20; i < sx + sw; i += 40) {
      g.fillStyle = '#26264e';
      g.fillRect(i, rt + 4, 1.5, st - rt - 4);
    }
    g.fillStyle = SN;
    g.fillRect(sx - 6, rt - 0.8, sw + 12, 0.9);
    // the stone wall with its pillars
    g.fillStyle = '#8a8098';
    g.fillRect(sx, st, sw, sh);
    g.fillStyle = '#5a5470';
    g.fillRect(sx, st, sw, 3);
    for (let i = sx + 3; i < sx + sw - 4; i += 9) {
      g.fillStyle = '#a69cb0';
      g.fillRect(i, st + 3, 5, sh - 3);
      g.fillStyle = 'rgba(0,0,0,.25)';
      g.fillRect(i + 4, st + 3, 1, sh - 3);
      g.fillStyle = rnd() < 0.5 ? '#ffd9a0' : '#3a3660';
      g.fillRect(i + 5.5, st + sh * 0.3, 2.5, sh * 0.5);
    }
    g.fillStyle = 'rgba(0,0,0,.18)';
    for (let y = st + 8; y < G; y += 7) g.fillRect(sx, y, sw, 0.5);
    snowLine(g, sx, st - 0.8, sw);
    bodyShade(g, sx, st, sw, sh);
    // the scoreboard
    g.fillStyle = '#14163a';
    g.fillRect(sx + sw / 2 - 22, st + 4, 44, 11);
    pxText(g, 'RUDI 1:0', sx + sw / 2 - txtW('RUDI 1:0', 1) / 2, st + 7, '#ffd25f', 1);
    // the gate: two towers with a banner between them
    {
      const gx = 412,
        gh = Math.min(G * 0.48, 80) | 0;
      gateTower(g, gx, 16, gh, '#7a7090');
      gateTower(g, gx + 40, 16, gh, '#7a7090');
      g.fillStyle = '#2a2a5a';
      g.fillRect(gx + 16, G - gh + 14, 24, 1);
      g.fillStyle = '#2a4a98';
      g.fillRect(gx + 18, G - gh + 15, 20, 9);
      g.fillStyle = '#e9e3d3';
      g.fillRect(gx + 18, G - gh + 15, 20, 1);
      g.fillRect(gx + 18, G - gh + 23, 20, 1);
      pxText(g, 'BERLIN', gx + 28 - txtW('BERLIN', 0.75) / 2, G - gh + 17.5, '#ffd25f', 0.75);
      dyn.push(['flag', gx + 7.5, G - gh - 12, 0, ['#2a6ab8', '#e9e3d3', '#2a6ab8']]);
      dyn.push(['flag', gx + 47.5, G - gh - 12, 0, ['#d8343a', '#e9e3d3', '#d8343a']]);
      g.fillStyle = '#c9ccd6';
      g.fillRect(gx + 7.5, G - gh - 12, 0.75, 12);
      g.fillRect(gx + 47.5, G - gh - 12, 0.75, 12);
      bl.push([gx + 8, G - gh - 13]);
      bl.push([gx + 48, G - gh - 13]);
    }
    // fans walking to the stadium
    for (let i = 0; i < 14; i++) {
      const px = 8 + rnd() * 470,
        c = ['#2a6ab8', '#d8343a', '#e9e3d3', '#2f8f7a'][(rnd() * 4) | 0];
      g.fillStyle = '#1c1b3e';
      g.fillRect(px, G - 7, 2.5, 7);
      g.fillStyle = c;
      g.fillRect(px - 0.5, G - 5.5, 3.5, 1);
      g.fillStyle = '#e8b177';
      g.fillRect(px + 0.5, G - 8.5, 1.5, 1.5);
    }
  });
  const near = layer(384, H, (g) => {
    for (const p of [60, 252]) lampGlow(g, p + 4.5, G - 46);
    // the turnstiles at the entrance
    for (let k = 0; k < 4; k++) {
      const tx = 110 + k * 10;
      g.fillStyle = '#5a5c7a';
      g.fillRect(tx, G - 8, 4, 8);
      g.fillStyle = '#c9ccd6';
      g.fillRect(tx + 4, G - 6, 4, 0.75);
      g.fillStyle = k % 2 ? '#3aff7a' : '#ff4a3a';
      g.fillRect(tx + 1, G - 7, 1.5, 1);
      g.fillStyle = SN;
      g.fillRect(tx - 0.5, G - 8.6, 5, 0.8);
    }
    // the scarf stand
    {
      const fx = 172;
      g.fillStyle = '#3a3040';
      g.fillRect(fx, G - 20, 1.5, 20);
      g.fillRect(fx + 34, G - 20, 1.5, 20);
      g.fillStyle = '#2a2a50';
      g.fillRect(fx - 2, G - 22, 40, 2.5);
      for (let i = 0; i < 8; i++) {
        const cs = [
          ['#2a6ab8', '#e9e3d3'],
          ['#d8343a', '#e9e3d3'],
          ['#1a1a1a', '#ffd25f'],
          ['#2f8f7a', '#e9e3d3'],
        ][i % 4];
        for (let y = 0; y < 9; y++) {
          g.fillStyle = cs[(y >> 1) % 2];
          g.fillRect(fx + 3 + i * 4, G - 19.5 + y, 2.5, 1);
        }
      }
      g.fillStyle = '#ffcf8a';
      g.fillRect(fx + 1, G - 9, 33, 2);
      g.fillStyle = '#5a3a2a';
      g.fillRect(fx + 1, G - 7, 33, 7);
      snowLine(g, fx - 2, G - 22.8, 40);
    }
    // crowd barriers
    for (const bx of [8, 228, 318]) {
      g.strokeStyle = '#8a8cab';
      g.lineWidth = 0.5;
      g.strokeRect(bx, G - 9, 22, 8);
      for (let i = bx + 2; i < bx + 22; i += 2) {
        g.beginPath();
        g.moveTo(i, G - 9);
        g.lineTo(i, G - 1);
        g.stroke();
      }
      g.fillStyle = '#5a5c7a';
      g.fillRect(bx - 1, G - 1, 4, 1);
      g.fillRect(bx + 19, G - 1, 4, 1);
      g.fillStyle = SN;
      g.fillRect(bx, G - 9.6, 22, 0.8);
    }
    for (const p of [60, 252]) armLamp(g, p, G - 46);
  });
  const gnd = layer(64, H - G, (g, w, h) => {
    const sw = port ? 30 : h;
    g.fillStyle = '#6a6478';
    g.fillRect(0, 0, w, sw);
    g.fillStyle = '#56506a';
    for (let y = 0; y < sw; y += 10)
      for (let xx = (y / 10) % 2 ? 0 : 16; xx < w; xx += 32) g.fillRect(xx, y, 0.5, 10);
    for (let y = 10; y < sw; y += 10) g.fillRect(0, y, w, 0.5);
    for (let i = 0; i < 80; i++) {
      g.fillStyle = rnd() < 0.5 ? '#7a7488' : '#5a546c';
      g.fillRect((rnd() * w) | 0, (rnd() * sw) | 0, 1, 0.5);
    }
    g.fillStyle = '#a69cb0';
    g.fillRect(0, 0, w, 1);
    g.fillStyle = SN;
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.6) g.fillRect(i, 1, 1, 1);
      if (rnd() < 0.25) g.fillRect(i, 2 + ((rnd() * 5) | 0), 1, 1);
    }
    if (port) gndRoad(g, w, h, sw, 0);
  });
  return {
    far,
    mid,
    near,
    gnd,
    blinks: bl,
    lamps: [65, 257],
    lampY: G - 46,
    wins: [],
    dyn,
    walk: 8,
  };
}
