/*
 * Rudi Runs – zone 11/14 (ZN[10]): Schloss Charlottenburg – the baroque palace with its green
 * dome, a Christmas market in front and the palace garden.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
// Christmas market hut: wooden walls, a lit counter with goods, a snowy gable roof, fairy lights
function marketHut(g, hx, w, roof) {
  const ht = G - 15;
  g.fillStyle = '#5a3a2a';
  g.fillRect(hx, ht, w, 15);
  g.fillStyle = '#4a3020';
  for (let i = hx + 2; i < hx + w; i += 3) g.fillRect(i, ht, 0.5, 15);
  g.fillStyle = '#ffcf8a';
  g.fillRect(hx + 2, ht + 4, w - 4, 6);
  for (let i = 0; i < (w - 6) / 2.5; i++) {
    g.fillStyle = ['#d8343a', '#ffd25f', '#e9e3d3', '#7a4a2a', '#2f8f7a'][(rnd() * 5) | 0];
    g.fillRect(hx + 3 + i * 2.5, ht + 7 - (i % 2), 1.6, 2 + (i % 2));
  }
  g.fillStyle = '#7a4a2a';
  g.fillRect(hx + 1, ht + 10, w - 2, 1.5);
  g.fillStyle = roof;
  g.beginPath();
  g.moveTo(hx - 2, ht + 1);
  g.lineTo(hx + w / 2, ht - 6);
  g.lineTo(hx + w + 2, ht + 1);
  g.fill();
  g.fillStyle = SN;
  g.beginPath();
  g.moveTo(hx - 2, ht + 0.2);
  g.lineTo(hx + w / 2, ht - 6.8);
  g.lineTo(hx + w + 2, ht + 0.2);
  g.lineTo(hx + w + 2, ht - 0.8);
  g.lineTo(hx + w / 2, ht - 5.6);
  g.lineTo(hx - 2, ht - 0.8);
  g.fill();
  for (let i = 0; i <= 8; i++) {
    g.fillStyle = 'rgba(255,210,140,.3)';
    g.fillRect(hx + (i * w) / 8 - 0.5, ht + 1.5 + Math.sin((i / 8) * Math.PI) * 1.5, 2, 2);
    g.fillStyle = ['#fff1c0', '#ffd25f', '#ff8ab0'][i % 3];
    g.fillRect(hx + (i * w) / 8, ht + 2 + Math.sin((i / 8) * Math.PI) * 1.5, 1, 1);
  }
}
// a clipped cone of the palace garden under snow
function topiary(g, p, h) {
  g.fillStyle = '#1c3a34';
  g.beginPath();
  g.moveTo(p - h * 0.32, G - 3);
  g.lineTo(p, G - h);
  g.lineTo(p + h * 0.32, G - 3);
  g.fill();
  g.fillStyle = '#2a5048';
  g.beginPath();
  g.moveTo(p - h * 0.2, G - 4);
  g.lineTo(p - 0.5, G - h + 1);
  g.lineTo(p - 0.5, G - 4);
  g.fill();
  g.fillStyle = SN;
  for (let k = 1; k < 4; k++) {
    const y = G - h + (h * k) / 4,
      w = (h * 0.32 * k) / 4;
    g.fillRect(p - w, y, w * 1.4, 0.75);
  }
  g.fillRect(p - 1, G - h - 0.5, 2, 1);
  g.fillStyle = '#6a6488';
  g.fillRect(p - h * 0.22, G - 3, h * 0.44, 3);
  g.fillStyle = SN;
  g.fillRect(p - h * 0.22, G - 3.4, h * 0.44, 0.6);
}

function zSchloss(port) {
  const bl = [],
    wins = [],
    dyn = [];
  const far = layer(640, H, (g) => {
    skyline(g, 640, G, G * 0.1, G * 0.24, FC);
    // the Funkturm far away, where the run goes next
    {
      const fx = 540,
        fh = (G * 0.56) | 0;
      g.strokeStyle = '#2e2a62';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(fx - 7, G);
      g.lineTo(fx - 1, G - fh);
      g.moveTo(fx + 7, G);
      g.lineTo(fx + 1, G - fh);
      for (let k = 1; k < 9; k++) {
        const y = G - (fh * k) / 9,
          w = 7 - (6 * k) / 9;
        g.moveTo(fx - w, y);
        g.lineTo(fx + w, y);
      }
      g.stroke();
      g.fillStyle = '#2e2a62';
      g.fillRect(fx - 4, G - fh * 0.42, 8, 3);
      g.fillRect(fx - 0.5, G - fh - 10, 1, 10);
      bl.push([fx, G - fh - 11]);
    }
    // Kaiser-Friedrich-Gedächtniskirche's spire
    g.fillStyle = FC;
    g.fillRect(150, G - G * 0.34, 8, G * 0.34);
    g.beginPath();
    g.moveTo(149, G - G * 0.34);
    g.lineTo(154, G - G * 0.48);
    g.lineTo(159, G - G * 0.34);
    g.fill();
    haze(g, 640);
  });
  const mid = layer(480, H, (g) => {
    const hw = Math.min(64, Math.max(44, G * 0.34)) | 0,
      col = '#6a5468';
    // the long wings, the market in front
    palace(g, 0, 168, hw, col, wins, { lit: 0.55, roof: '#3a3058' });
    palace(g, 312, 168, hw, col, wins, { lit: 0.55, roof: '#3a3058' });
    // the raised centre with portico, drum and the green dome with Fortuna on top
    const cx = 240,
      hc = hw + 10,
      top = palace(g, 168, 144, hc, '#74606e', wins, { lit: 0.6, roof: '#3a3058' });
    {
      const px = cx - 20,
        pt = top + 8;
      g.fillStyle = '#86727e';
      g.fillRect(px, pt, 40, G - 14 - pt);
      g.fillStyle = 'rgba(0,0,0,.28)';
      for (let i = 0; i < 4; i++) g.fillRect(px + 5 + i * 9, pt + 4, 3, G - 18 - pt);
      g.fillStyle = '#e8dcc8';
      for (let i = 0; i < 4; i++) g.fillRect(px + 4 + i * 9, pt + 4, 1, G - 18 - pt);
      g.fillStyle = '#86727e';
      g.beginPath();
      g.moveTo(px - 2, pt + 1);
      g.lineTo(cx, pt - 9);
      g.lineTo(px + 42, pt + 1);
      g.fill();
      g.fillStyle = '#c9a24a';
      g.beginPath();
      g.arc(cx, pt - 3, 1.6, 0, 7);
      g.fill();
      snowLine(g, px - 2, pt, 44);
    }
    {
      const dw = 22,
        dt = top - 16,
        dc = '#3e7a6e';
      g.fillStyle = '#74606e';
      g.fillRect(cx - dw / 2, dt, dw, 16);
      for (let i = 0; i < 3; i++) win47(g, cx - 8 + i * 6, dt + 5, rnd() < 0.6, wins);
      g.fillStyle = dc;
      g.beginPath();
      g.ellipse(cx, dt, dw / 2 + 1, 14, 0, Math.PI, 0);
      g.fill();
      g.fillStyle = '#5aa090';
      g.beginPath();
      g.ellipse(cx - 3, dt - 2, 4, 10, 0, Math.PI, 0);
      g.fill();
      g.fillStyle = 'rgba(0,0,0,.25)';
      for (const rx of [-6, 0, 6]) g.fillRect(cx + rx, dt - 12 + Math.abs(rx) * 0.6, 0.6, 12);
      g.fillStyle = dc;
      g.fillRect(cx - 3, dt - 20, 6, 7);
      g.fillStyle = '#ffd27a';
      g.fillRect(cx - 1.5, dt - 18, 3, 3);
      g.fillStyle = dc;
      g.beginPath();
      g.ellipse(cx, dt - 20, 4, 4, 0, Math.PI, 0);
      g.fill();
      g.fillStyle = '#e0b060';
      g.fillRect(cx - 0.5, dt - 30, 1, 6);
      g.fillRect(cx - 2.5, dt - 29, 5, 1);
      g.beginPath();
      g.arc(cx, dt - 31, 1.2, 0, 7);
      g.fill();
      dyn.push(['glint', cx, dt - 30]);
      g.fillStyle = SN;
      g.beginPath();
      g.ellipse(cx, dt - 13.5, 6, 1.4, 0, Math.PI, 0);
      g.fill();
      g.fillRect(cx - dw / 2 - 1, dt - 0.6, dw + 2, 0.8);
      bl.push([cx, dt - 34]);
    }
    for (const [hx, w, r] of [
      [8, 26, '#7a3a3a'],
      [44, 22, '#3a5a4a'],
      [74, 26, '#7a3a3a'],
      [330, 24, '#3a5a4a'],
      [362, 26, '#7a3a3a'],
      [396, 22, '#3a5a4a'],
      [426, 26, '#7a3a3a'],
    ])
      marketHut(g, hx, w, r);
    // the market's Christmas tree
    {
      const tx = 122,
        th = Math.min(44, hw * 0.8);
      g.fillStyle = '#4a3020';
      g.fillRect(tx - 1, G - 6, 2, 6);
      for (let k = 0; k < 4; k++) {
        const y = G - 5 - (k * th) / 4,
          w = (th * 0.34 * (4 - k)) / 4;
        g.fillStyle = k % 2 ? '#1f5a3c' : '#2a6a48';
        g.beginPath();
        g.moveTo(tx - w, y);
        g.lineTo(tx, y - th * 0.36);
        g.lineTo(tx + w, y);
        g.fill();
        g.fillStyle = SN;
        g.fillRect(tx - w * 0.8, y - 0.8, w * 1.6, 0.6);
      }
      for (let i = 0; i < 26; i++) {
        const a = rnd(),
          y = G - 6 - a * th * 0.95,
          w = th * 0.3 * (1 - a);
        g.fillStyle = ['#ffd25f', '#ff5f5f', '#fff1c0', '#5fd3ff'][i % 4];
        g.fillRect(tx + (rnd() - 0.5) * 2 * w, y, 1, 1);
      }
      g.fillStyle = '#ffd25f';
      g.fillRect(tx - 1, G - 6 - th * 1.08, 2, 2);
      bl.push([tx, G - 6 - th * 1.08 - 1]);
    }
  });
  const near = layer(384, H, (g) => {
    for (const p of [60, 252]) lampGlow(g, p, G - 40);
    // wrought-iron garden fence with gilded tips between stone pillars
    const ft = G - 13;
    g.fillStyle = '#1d1c40';
    g.fillRect(0, ft + 2, 384, 1);
    g.fillRect(0, G - 3, 384, 1);
    for (let i = 1; i < 384; i += 3) {
      g.fillStyle = '#1d1c40';
      g.fillRect(i, ft, 0.75, 13);
      g.fillStyle = '#c9a24a';
      g.fillRect(i - 0.25, ft - 1.2, 1.25, 1.2);
    }
    for (const px of [28, 124, 220, 316]) {
      g.fillStyle = '#7a7290';
      g.fillRect(px, G - 20, 7, 20);
      g.fillStyle = 'rgba(0,0,0,.3)';
      g.fillRect(px + 5, G - 20, 2, 20);
      g.fillStyle = '#8a82a0';
      g.fillRect(px - 1, G - 21, 9, 1.5);
      g.fillStyle = '#6a6488';
      g.fillRect(px + 1.5, G - 25, 4, 4);
      g.fillRect(px + 2.5, G - 26.5, 2, 1.5);
      snowLine(g, px - 1, G - 22, 9);
      g.fillStyle = SN;
      g.fillRect(px + 1.5, G - 25.6, 4, 0.7);
    }
    for (const [p, h] of [
      [76, 22],
      [104, 16],
      [172, 22],
      [200, 16],
      [280, 22],
      [356, 18],
    ])
      topiary(g, p, h);
    // a bench under snow
    g.fillStyle = '#5a3a2a';
    g.fillRect(140, G - 6, 16, 1.5);
    g.fillRect(140, G - 10, 16, 1.5);
    g.fillStyle = '#2a2a3a';
    g.fillRect(141, G - 4.5, 1.5, 4.5);
    g.fillRect(153.5, G - 4.5, 1.5, 4.5);
    g.fillStyle = SN;
    g.fillRect(140, G - 6.6, 16, 0.7);
    g.fillRect(140, G - 10.6, 16, 0.7);
    for (const p of [60, 252]) gasLamp(g, p, G - 40);
  });
  const gnd = layer(64, H - G, (g, w, h) => {
    const sw = port ? 28 : h;
    g.fillStyle = '#5c566c';
    g.fillRect(0, 0, w, sw);
    for (let i = 0; i < 160; i++) {
      g.fillStyle = ['#6e687e', '#4c4660', '#7a748a', '#8a849a'][i % 4];
      g.fillRect((rnd() * w) | 0, (rnd() * sw) | 0, 0.5, 0.5);
    }
    g.fillStyle = '#7a7290';
    g.fillRect(0, 0, w, 1.5);
    g.fillStyle = SN;
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.6) g.fillRect(i, 0, 1, 1);
      if (rnd() < 0.3) g.fillRect(i, 2 + ((rnd() * 4) | 0), 1, 1);
    }
    g.fillStyle = 'rgba(40,36,60,.5)';
    g.fillRect(20, Math.min(8, sw - 4), 5, 1);
    g.fillRect(44, Math.min(13, sw - 3), 4, 1);
    if (port) gndRoad(g, w, h, sw);
  });
  return {
    far,
    mid,
    near,
    gnd,
    blinks: bl,
    lamps: [60, 252],
    lampY: G - 40,
    wins,
    dyn,
    walk: 7,
  };
}
