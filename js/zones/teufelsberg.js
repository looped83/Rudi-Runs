/*
 * Rudi Runs – zone 14/14 (ZN[13]): Teufelsberg – the Grunewald in snow, the radar domes of the
 * old listening station on the hill, wild boars and owls in the pines.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
// a Grunewald pine: a tall bare trunk and a flat crown high up, snow on top
function pine(g, p, by, h, dk) {
  g.fillStyle = dk ? '#3a2430' : '#5a3a3a';
  g.fillRect(p, by - h, 1.5, h);
  g.fillStyle = 'rgba(255,170,120,.18)';
  g.fillRect(p, by - h, 0.5, h);
  const cw = h * 0.32;
  for (let k = 0; k < 3; k++) {
    const cy = by - h - 2 + k * 3.5,
      w = cw * (0.55 + k * 0.22);
    g.fillStyle = dk ? '#142a2a' : '#1c3a34';
    g.beginPath();
    g.ellipse(p + 0.75 + (k - 1) * 1.5, cy, w / 2, 2.6, 0, 0, 7);
    g.fill();
    g.fillStyle = SN;
    g.fillRect(p + 0.75 + (k - 1) * 1.5 - w / 2 + 1, cy - 2.4, w - 2, 0.8);
  }
}
// a radar dome on its tower block
function radome(g, cx, by, r, th) {
  g.fillStyle = '#4a4670';
  g.fillRect(cx - r * 0.7, by - th, r * 1.4, th);
  g.fillStyle = '#14163a';
  for (let y = by - th + 3; y < by - 2; y += 4) g.fillRect(cx - r * 0.5, y, r, 1);
  g.fillStyle = '#d8dcf0';
  g.beginPath();
  g.arc(cx, by - th - r * 0.7, r, 0, 7);
  g.fill();
  g.fillStyle = 'rgba(40,40,90,.35)';
  g.beginPath();
  g.arc(cx + r * 0.25, by - th - r * 0.6, r * 0.85, -0.6, 2.2);
  g.fill();
  g.fillStyle = 'rgba(255,255,255,.5)';
  g.fillRect(cx - r * 0.5, by - th - r * 1.2, r * 0.3, r * 0.3);
  return [cx, by - th - r * 1.7 - 2];
}

function zTeufel(port) {
  const bl = [],
    dyn = [];
  const hh = Math.min(G * 0.42, 70),
    hy = (xx) => G - 4 - hh * Math.pow(Math.max(0, Math.sin(((xx - 120) / 400) * Math.PI)), 1.6);
  const far = layer(640, H, (g) => {
    // the Teufelsberg: a long snowy hill with the listening station on top
    g.fillStyle = '#2e3460';
    g.beginPath();
    g.moveTo(0, G);
    for (let xx = 0; xx <= 640; xx += 2) g.lineTo(xx, xx < 120 || xx > 520 ? G - 4 : hy(xx));
    g.lineTo(640, G);
    g.fill();
    g.fillStyle = '#c8cee8';
    for (let xx = 120; xx < 520; xx++) if (rnd() < 0.7) g.fillRect(xx, hy(xx), 1, 0.75);
    {
      const tx = 320,
        ty = hy(320);
      g.fillStyle = '#3a3670';
      g.fillRect(tx - 40, ty - 10, 80, 10);
      g.fillStyle = '#e0b060';
      for (let i = tx - 36; i < tx + 36; i += 6) if (rnd() < 0.3) g.fillRect(i, ty - 7, 1.5, 1.5);
      bl.push(radome(g, tx - 26, ty - 8, 6, 6));
      bl.push(radome(g, tx + 24, ty - 8, 6, 10));
      bl.push(radome(g, tx, ty - 8, 8, 22));
    }
    // pines on the slopes in front of it
    for (let p = 0; p < 640; p += 4 + ((rnd() * 6) | 0)) {
      const th = 8 + rnd() * 10;
      g.fillStyle = '#1a2440';
      g.fillRect(p, G - th, 1, th);
      g.beginPath();
      g.ellipse(p + 0.5, G - th, 3 + rnd() * 2, 2, 0, 0, 7);
      g.fill();
    }
    haze(g, 640);
  });
  const mid = layer(480, H, (g) => {
    // the frozen Teufelssee between the pines
    {
      const lx = 260,
        lw = 140;
      g.fillStyle = '#8a96c8';
      g.beginPath();
      g.ellipse(lx + lw / 2, G - 3, lw / 2, 5, 0, 0, 7);
      g.fill();
      g.fillStyle = '#c8d4f4';
      for (let i = 0; i < 14; i++)
        g.fillRect(lx + 20 + rnd() * (lw - 40), G - 6 + rnd() * 5, 3 + rnd() * 6, 0.5);
    }
    // a hunter's high seat
    {
      const hx = 200,
        ht = G - 34;
      g.strokeStyle = '#4a3028';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(hx, G);
      g.lineTo(hx + 3, ht + 8);
      g.moveTo(hx + 14, G);
      g.lineTo(hx + 11, ht + 8);
      for (let y = G - 4; y > ht + 10; y -= 4) {
        g.moveTo(hx + (G - y) * 0.1, y);
        g.lineTo(hx + 14 - (G - y) * 0.1, y);
      }
      g.stroke();
      g.fillStyle = '#5a3a2a';
      g.fillRect(hx + 1, ht, 12, 9);
      g.fillStyle = '#14163a';
      g.fillRect(hx + 3, ht + 2, 8, 3);
      g.fillStyle = '#3a2420';
      g.fillRect(hx, ht - 2, 14, 2);
      snowLine(g, hx - 0.5, ht - 2.8, 15);
    }
    // pines, some far, some near, owls in a few of them
    for (let k = 0; k < 22; k++) {
      const p = (k * 22 + rnd() * 12) | 0;
      if (p > 255 && p < 400 && rnd() < 0.6) continue;
      const h = 34 + rnd() * 30;
      pine(g, p, G, h, k % 2);
      if (rnd() < 0.25) dyn.push(['eyes', p - 1, (G - h * (0.45 + rnd() * 0.3)) | 0]);
    }
    for (const tp of [90, 236, 420]) bareTree(g, tp, 16 + rnd() * 8, G, true);
    // a feeding rack for the deer and boars
    {
      const fx = 120;
      g.fillStyle = '#4a3028';
      g.fillRect(fx, G - 12, 1, 12);
      g.fillRect(fx + 16, G - 12, 1, 12);
      g.fillStyle = '#c8a860';
      g.fillRect(fx + 1, G - 10, 15, 5);
      g.fillStyle = '#a08848';
      for (let i = fx + 2; i < fx + 16; i += 2) g.fillRect(i, G - 10, 0.5, 5);
      g.fillStyle = '#3a2420';
      g.beginPath();
      g.moveTo(fx - 2, G - 11);
      g.lineTo(fx + 8.5, G - 16);
      g.lineTo(fx + 19, G - 11);
      g.fill();
      snowLine(g, fx - 2, G - 12, 21);
    }
  });
  const near = layer(384, H, (g) => {
    // the forest signpost
    {
      const sx = 70;
      g.fillStyle = '#4a3028';
      g.fillRect(sx, G - 24, 1.5, 24);
      g.fillStyle = '#7a5a3a';
      g.beginPath();
      g.moveTo(sx - 4, G - 24);
      g.lineTo(sx + 38, G - 24);
      g.lineTo(sx + 42, G - 21);
      g.lineTo(sx + 38, G - 18);
      g.lineTo(sx - 4, G - 18);
      g.fill();
      pxText(g, 'TEUFELSBERG', sx - 2, G - 22.6, '#e9e3d3', 0.75);
      g.fillStyle = '#7a5a3a';
      g.beginPath();
      g.moveTo(sx + 5, G - 16);
      g.lineTo(sx - 18, G - 16);
      g.lineTo(sx - 22, G - 13);
      g.lineTo(sx - 18, G - 10);
      g.lineTo(sx + 5, G - 10);
      g.fill();
      pxText(g, 'SEE', sx - 14, G - 14.6, '#e9e3d3', 0.75);
      g.fillStyle = SN;
      g.fillRect(sx - 4, G - 24.6, 42, 0.8);
      g.fillRect(sx - 18, G - 16.6, 23, 0.8);
    }
    // a log pile under snow
    {
      const lx = 160;
      for (let r = 0; r < 3; r++)
        for (let i = 0; i < 5 - r; i++) {
          const cx = lx + r * 2.5 + i * 5,
            cy = G - 2.5 - r * 4.3;
          g.fillStyle = '#6a4a32';
          g.beginPath();
          g.arc(cx, cy, 2.4, 0, 7);
          g.fill();
          g.fillStyle = '#c8a070';
          g.beginPath();
          g.arc(cx, cy, 1.4, 0, 7);
          g.fill();
          g.fillStyle = '#8a6a48';
          g.fillRect(cx - 0.25, cy - 0.25, 0.5, 0.5);
        }
      g.fillStyle = SN;
      g.beginPath();
      g.ellipse(lx + 10, G - 13.5, 8, 2, 0, Math.PI, 0);
      g.fill();
    }
    // a wooden fence along the path
    g.fillStyle = '#5a3a2a';
    g.fillRect(230, G - 9, 90, 1.5);
    g.fillRect(230, G - 5, 90, 1.5);
    for (let i = 232; i < 320; i += 15) {
      g.fillRect(i, G - 11, 2, 11);
      g.fillStyle = SN;
      g.fillRect(i - 0.5, G - 11.6, 3, 0.8);
      g.fillStyle = '#5a3a2a';
    }
    g.fillStyle = SN;
    g.fillRect(230, G - 9.6, 90, 0.7);
    bareTree(g, 20, 34);
    bareTree(g, 348, 30);
    for (const tp of [120, 210, 336]) pine(g, tp, G, 58 + rnd() * 14, 0);
  });
  const gnd = layer(64, H - G, (g, w, h) => {
    const sw = port ? 26 : h;
    g.fillStyle = '#5a4a5a';
    g.fillRect(0, 0, w, sw);
    for (let i = 0; i < 140; i++) {
      g.fillStyle = ['#6e5a62', '#46384a', '#7a6458', '#3a4a3a'][i % 4];
      g.fillRect((rnd() * w) | 0, (rnd() * sw) | 0, rnd() < 0.5 ? 1.5 : 0.5, 0.5);
    }
    g.fillStyle = SN;
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.8) g.fillRect(i, 0, 1, 1);
      if (rnd() < 0.4) g.fillRect(i, 1 + ((rnd() * 3) | 0), 1, 1);
      if (rnd() < 0.25) g.fillRect(i, sw - 1 - ((rnd() * 2) | 0), 1, 1);
    }
    if (port) {
      const fg = g.createLinearGradient(0, sw, 0, h);
      fg.addColorStop(0, '#c8cee8');
      fg.addColorStop(1, '#8a92bc');
      g.fillStyle = fg;
      g.fillRect(0, sw, w, h - sw);
      for (let i = 0; i < 60; i++) {
        g.fillStyle = rnd() < 0.5 ? '#6a72a0' : '#eef2ff';
        g.fillRect((rnd() * w) | 0, (sw + 1 + rnd() * (h - sw - 2)) | 0, 1, rnd() < 0.5 ? 2 : 1);
      }
    }
  });
  return { far, mid, near, gnd, blinks: bl, lamps: [], dyn, walk: 3 };
}
