/*
 * Rudi Runs – zone 11/14 (ZN[10]): Schloss Charlottenburg – the baroque palace with its green
 * dome and the turning Fortuna, the Great Elector on horseback, a Christmas market in front,
 * the gilded fence of the palace garden.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
// a hut of the Christmas market, w wide at hx: plank walls, the opening lit from inside with
// what it sells (kind: mugs and a kettle, paper stars, gingerbread hearts, wooden toys,
// candles), now and then someone behind the counter; the gable with a sign of its goods, the
// roof in its colour under snow with icicles, fairy lights along the eaves
function marketHut(g, hx, w, roof, kind) {
  const { F, P } = pen(g),
    hy = G - 16,
    ox = hx + 2,
    ow = w - 4,
    gc = hx + w / 2;
  F(hx, hy, w, 16, '#5a3a2a');
  for (let i = hx + 2; i < hx + w; i += 3) F(i, hy, 0.5, 16, '#4a3020');
  F(hx, hy, 0.75, 16, '#7a5038');
  F(hx + w - 1, hy, 1, 16, '#3a2418');
  // the opening and its goods
  F(ox, hy + 3, ow, 8, '#ffcf8a');
  F(ox, hy + 3, ow, 1, '#e8a050');
  F(ox, hy + 3, 0.75, 8, '#d89048');
  if (kind === 'mug') {
    for (let i = 0; i < ow - 5; i += 2)
      F(ox + 1 + i, hy + 5, 1.2, 1.5, ['#f4eee0', '#d8343a', '#5a7adf'][(i / 2) % 3]);
    F(ox + ow - 4.5, hy + 6.5, 3.5, 3.5, '#b8683a');
    F(ox + ow - 4.5, hy + 6.5, 3.5, 0.75, '#e89a5a');
    F(ox + ow - 5.5, hy + 7.5, 1, 1.5, '#8a4a2a');
  } else if (kind === 'star')
    for (let i = 0; i < ow - 3; i += 4) {
      const sy = hy + 5 + (i % 8 ? 1.5 : 0);
      F(ox + 2 + i, hy + 3, 0.3, sy - hy - 4, '#8a6a4a');
      P(starPts(ox + 2 + i, sy, 1.8, 0.8), ['#fff6e0', '#ff5f5f', '#ffd25f'][(i / 4) % 3]);
    }
  else if (kind === 'heart')
    for (let i = 0; i < ow - 3; i += 3.5) {
      const hx_ = ox + 2 + i,
        hy_ = hy + 5.5 + (i % 7 ? 1 : 0);
      F(hx_, hy + 3, 0.3, hy_ - hy - 3, '#d8343a');
      P(
        [
          hx_,
          hy_ + 2.2,
          hx_ - 1.5,
          hy_ + 0.6,
          hx_ - 1.2,
          hy_ - 0.4,
          hx_,
          hy_ + 0.2,
          hx_ + 1.2,
          hy_ - 0.4,
          hx_ + 1.5,
          hy_ + 0.6,
        ],
        '#8a5030',
      );
      F(hx_ - 0.6, hy_ + 0.6, 1.2, 0.4, '#f4eee0');
    }
  else if (kind === 'toy')
    for (let i = 0; i < ow - 3; i += 3.5) {
      const tx = ox + 1.5 + i;
      F(tx, hy + 4.5, 1.6, 1.6, '#14141e');
      F(tx, hy + 6, 1.6, 0.8, '#e8b177');
      F(tx, hy + 6.8, 1.6, 0.8, '#f4eee0');
      F(tx, hy + 7.6, 1.6, 2, (i / 3.5) % 2 ? '#2f5adf' : '#d8343a');
      F(tx - 0.2, hy + 8, 2, 0.4, '#ffd25f');
    }
  else
    for (let i = 0; i < ow - 2; i += 2) {
      const ch = 1.5 + ((i * 7) % 5) * 0.5;
      F(ox + 1 + i, hy + 10 - ch, 1, ch, ['#f4eee0', '#d8343a', '#ffd25f', '#2f8f7a'][(i / 2) % 4]);
      F(ox + 1.25 + i, hy + 9 - ch, 0.5, 0.75, '#fff3a0');
    }
  // someone behind the counter in the huts with mugs and hearts
  if (kind === 'mug' || kind === 'heart') {
    const vx = ox + (kind === 'mug' ? ow - 9 : 2);
    F(vx, hy + 7, 3, 3, kind === 'mug' ? '#2a4a8a' : '#6a2a4a');
    F(vx + 0.5, hy + 5, 2, 2, '#e8b177');
    F(vx + 0.25, hy + 4, 2.5, 1.2, '#d8343a');
    F(vx + 2.3, hy + 3.4, 0.8, 0.8, '#f4eee0');
  }
  F(hx + 0.5, hy + 10.5, w - 1, 1.5, '#8a5a34');
  F(hx + 0.5, hy + 10.5, w - 1, 0.5, '#a87048');
  F(hx + 2, hy + 13, w - 4, 0.5, '#3a2418');
  F(hx - 1, G - 0.75, w + 2, 0.75, 'rgba(255,207,138,.3)');
  // roof and gable
  P([hx - 2.5, hy + 1.5, gc, hy - 7, hx + w + 2.5, hy + 1.5], roof);
  P([gc, hy - 7, hx + w + 2.5, hy + 1.5, hx + w, hy + 1.5, gc, hy - 4.6], 'rgba(0,0,0,.22)');
  P([hx + 0.5, hy, gc, hy - 4.6, hx + w - 0.5, hy], '#6a4430');
  for (let i = hx + 3; i < hx + w - 2; i += 3) F(i, hy - 4, 0.4, 4, '#5a3a28');
  P(
    [
      hx - 3,
      hy + 1,
      gc,
      hy - 7.9,
      hx + w + 3,
      hy + 1,
      hx + w + 1.6,
      hy + 1,
      gc,
      hy - 6.6,
      hx - 1.6,
      hy + 1,
    ],
    SN,
  );
  for (let i = 0; i < 5; i++) F(hx - 2 + i * 0.6, hy + 1.5, 0.5, 0.6 + (i % 3) * 0.5, '#dfe6ff');
  for (let i = 0; i < 5; i++)
    F(hx + w + 2 - i * 0.6, hy + 1.5, 0.5, 0.6 + ((i + 1) % 3) * 0.5, '#dfe6ff');
  // the sign on the gable
  F(gc - 2.5, hy - 3.5, 5, 3, '#3a2418');
  const sc_ = '#ffd25f';
  if (kind === 'mug') {
    F(gc - 1, hy - 3, 2, 2, '#f4eee0');
    F(gc + 1, hy - 2.6, 0.6, 1, '#f4eee0');
  } else if (kind === 'star') P(starPts(gc, hy - 2, 1.4, 0.6), sc_);
  else if (kind === 'heart')
    P(
      [
        gc,
        hy - 0.8,
        gc - 1.4,
        hy - 2.2,
        gc - 0.7,
        hy - 3,
        gc,
        hy - 2.4,
        gc + 0.7,
        hy - 3,
        gc + 1.4,
        hy - 2.2,
      ],
      '#ff5f6a',
    );
  else if (kind === 'toy') {
    F(gc - 0.5, hy - 3.2, 1, 2.6, '#d8343a');
    F(gc - 0.5, hy - 3.2, 1, 0.8, '#14141e');
  } else {
    F(gc - 0.4, hy - 2.4, 0.8, 1.8, '#f4eee0');
    F(gc - 0.3, hy - 3.2, 0.6, 0.7, sc_);
  }
  // fairy lights under the eaves
  for (let i = 0; i <= 8; i++) {
    const lx = hx + (i * w) / 8,
      ly = hy + 2 + Math.sin((i / 8) * Math.PI) * 1.5;
    F(lx - 0.5, ly - 0.5, 2, 2, 'rgba(255,210,140,.3)');
    F(lx, ly, 1, 1, ['#fff1c0', '#ffd25f', '#ff8ab0'][i % 3]);
  }
}
// a clipped box tree of the palace garden in its painted planter, h high at p: a cone in tiers
// or a ball on a stem; snow on every tier
function topiary(g, p, h, ball) {
  const { F, P } = pen(g),
    by = G - 6,
    bw = ball ? 7 : Math.max(7, (h * 0.42) | 0);
  F(p - bw / 2, by, bw, 6, '#2e4a3e');
  F(p - bw / 2, by, 0.75, 6, '#4a6a5a');
  F(p + bw / 2 - 1, by, 1, 6, '#1e3028');
  F(p - bw / 2 + 1.5, by + 1.5, bw - 3, 3, 'rgba(0,0,0,.18)');
  for (const k of [-1, 1]) {
    F(p + (k * bw) / 2 - 0.75, by - 1.2, 1.5, 1.5, '#c9a24a');
    F(p + (k * bw) / 2 - 0.75, by - 1.6, 1.5, 0.5, SN);
  }
  F(p - bw / 2 - 0.5, by - 0.4, bw + 1, 0.6, SN);
  if (ball) {
    const r = h * 0.3,
      cy = by - h + r;
    F(p - 0.5, cy, 1, by - cy, '#4a3020');
    g.fillStyle = '#1c3a34';
    g.beginPath();
    g.arc(p, cy, r, 0, 7);
    g.fill();
    g.fillStyle = '#2a5048';
    g.beginPath();
    g.arc(p - r * 0.3, cy - r * 0.2, r * 0.6, 0, 7);
    g.fill();
    g.fillStyle = SN;
    g.beginPath();
    g.ellipse(p, cy - r * 0.55, r * 0.75, r * 0.35, 0, Math.PI, 0);
    g.fill();
    return;
  }
  const w = h * 0.3,
    tp = G - h;
  P([p - w, by, p, tp, p + w, by], '#1c3a34');
  P([p - w * 0.7, by - 1, p - 0.5, tp + 1, p - 0.5, by - 1], '#2a5048');
  for (let k = 1; k < 4; k++) {
    const y = tp + ((by - tp) * k) / 4,
      ww = (w * k) / 4;
    F(p - ww, y, ww * 1.5, 0.75, SN);
    F(p - ww + 0.5, y + 0.75, ww * 1.2, 0.4, 'rgba(0,0,0,.25)');
  }
  F(p - 1, tp - 0.5, 2, 1, SN);
}

function* zSchloss(port) {
  const bl = [],
    wins = [],
    dyn = [],
    chim = [];
  // beyond the palace: the city, the town hall's tall tower with its clocks and a copper cap,
  // the power station by the Spree with two chimneys and red lights, a baroque church tower,
  // far away the Funkturm with its lit restaurant, where the run goes next
  const far = layer(640, H, (g) => {
    const { F, P } = pen(g),
      DK = '#2e2a62',
      CU = '#2c5458',
      win = (q) => (rnd() < q ? (rnd() < 0.75 ? '#e0b060' : '#8aa0e0') : '#3e3a7a');
    skyline(g, 640, G, G * 0.1, G * 0.24, FC);
    // the town hall
    {
      const rx = 64,
        rw = 70,
        rh = (G * 0.2) | 0,
        tx = 96,
        tw = 11,
        th = (G * 0.52) | 0,
        tt = G - th;
      F(rx, G - rh, rw, rh, DK);
      for (const gx of [rx + 4, rx + rw - 18])
        P([gx, G - rh, gx + 7, G - rh - 9, gx + 14, G - rh], DK);
      for (let y = G - rh + 4; y < G - 4; y += 5)
        for (let xx = rx + 3; xx < rx + rw - 3; xx += 4)
          if (xx < tx - 2 || xx > tx + tw + 1) F(xx, y, 2, 3, win(0.35));
      F(rx, G - rh - 0.6, rw, 0.6, SN);
      F(tx, tt, tw, th, DK);
      F(tx + 1, tt + 12, 1, th - 12, 'rgba(120,110,210,.22)');
      F(tx + tw - 2, tt + 12, 1, th - 12, 'rgba(0,0,0,.25)');
      for (let y = tt + 22; y < G - rh; y += 7) F(tx + 4, y, 3, 4, win(0.4));
      // the belfry, the clocks, the cap
      for (const k of [2, 6]) F(tx + k, tt + 2, 2.5, 5, '#e0b060');
      g.fillStyle = '#ffe9b0';
      g.beginPath();
      g.arc(tx + tw / 2, tt + 11, 2.4, 0, 7);
      g.fill();
      F(tx + tw / 2 - 0.25, tt + 9.2, 0.5, 1.9, '#2e2a62');
      F(tx + tw / 2, tt + 10.8, 1.5, 0.5, '#2e2a62');
      F(tx - 1, tt - 1, tw + 2, 1.5, '#3a3678');
      P([tx - 1, tt - 1, tx + tw / 2, tt - 9, tx + tw + 1, tt - 1], CU);
      P([tx - 1, tt - 1, tx + tw / 2, tt - 9, tx + tw / 2, tt - 1], '#3a6a6a');
      F(tx + tw / 2 - 1.5, tt - 13, 3, 4, CU);
      F(tx + tw / 2 - 0.5, tt - 12, 1, 2, '#e0b060');
      P([tx + tw / 2 - 2, tt - 13, tx + tw / 2, tt - 19, tx + tw / 2 + 2, tt - 13], CU);
      F(tx + tw / 2 - 0.25, tt - 23, 0.5, 4, CU);
      F(tx + tw / 2 - 0.75, tt - 21, 1.5, 1.5, '#e0b060');
      F(tx - 1.5, tt - 1.6, tw + 3, 0.6, SN);
    }
    // the power station
    {
      const px = 226,
        ph = (G * 0.17) | 0;
      F(px, G - ph, 74, ph, DK);
      P([px, G - ph, px + 37, G - ph - 6, px + 74, G - ph], DK);
      for (let xx = px + 4; xx < px + 70; xx += 6) F(xx, G - ph + 4, 2, ph - 8, win(0.25));
      F(px, G - ph - 0.6, 74, 0.6, SN);
      for (const [cx_, hh] of [
        [244, 0.42],
        [268, 0.38],
      ]) {
        const ch = (G * hh) | 0;
        P([cx_ - 3, G - ph, cx_ - 2, G - ch, cx_ + 2, G - ch, cx_ + 3, G - ph], '#2a265a');
        for (let k = 1; k < 4; k++) F(cx_ - 2.5, G - ch + k * 6, 5, 0.75, '#3e3a7a');
        F(cx_ - 2, G - ch, 4, 1, '#3e3a7a');
        bl.push([cx_ - 0.5, G - ch - 2]);
      }
    }
    // a baroque church tower over the roofs
    {
      const kx = 376,
        kh = (G * 0.36) | 0,
        kt = G - kh;
      F(kx - 14, G - G * 0.16, 28, G * 0.16, DK);
      P([kx - 15, G - G * 0.16, kx, G - G * 0.16 - 8, kx + 15, G - G * 0.16], DK);
      F(kx - 4, kt, 8, kh, DK);
      F(kx - 2, kt + 6, 1.5, 4, '#e0b060');
      F(kx + 0.5, kt + 6, 1.5, 4, '#e0b060');
      F(kx - 5, kt - 1, 10, 1.5, '#3a3678');
      g.fillStyle = CU;
      g.beginPath();
      g.ellipse(kx, kt - 1, 4.5, 5, 0, Math.PI, 0);
      g.fill();
      F(kx - 1.5, kt - 9, 3, 3, CU);
      P([kx - 1.5, kt - 9, kx, kt - 15, kx + 1.5, kt - 9], CU);
      F(kx - 0.5, kt - 12, 1, 1, '#e0b060');
      g.fillStyle = SN;
      g.beginPath();
      g.ellipse(kx, kt - 4.5, 2.5, 1, 0, Math.PI, 0);
      g.fill();
    }
    // the Funkturm
    {
      const fx = 540,
        fh = (G * 0.56) | 0;
      g.strokeStyle = '#2e2a62';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(fx - 8, G);
      g.lineTo(fx - 1.5, G - fh);
      g.moveTo(fx + 8, G);
      g.lineTo(fx + 1.5, G - fh);
      for (let k = 1; k < 10; k++) {
        const y = G - (fh * k) / 10,
          w = 8 - (6.5 * k) / 10,
          w2 = 8 - (6.5 * (k - 1)) / 10;
        g.moveTo(fx - w, y);
        g.lineTo(fx + w, y);
        g.moveTo(fx - w2, y + fh / 10);
        g.lineTo(fx + w, y);
      }
      g.stroke();
      F(fx - 5, G - fh * 0.42, 10, 3, '#2e2a62');
      for (let i = 0; i < 4; i++) F(fx - 4 + i * 2.5, G - fh * 0.42 + 1, 1.5, 1, '#e0b060');
      F(fx - 3, G - fh - 2, 6, 2.5, '#2e2a62');
      for (let i = 0; i < 3; i++) F(fx - 2 + i * 2, G - fh - 1.5, 1, 1, '#e0b060');
      F(fx - 0.5, G - fh - 12, 1, 10, '#2e2a62');
      bl.push([fx, G - fh - 13]);
    }
    haze(g, 640);
  });
  yield;
  // the palace across the tile: the Neuer Flügel with its flat roof, balustrade and statues and
  // a risalit in the middle; the raised old palace under its mansard with dormers and chimneys,
  // risalits at its ends and in the middle under the drum, the green dome with its ribs, the
  // lantern and the gilded Fortuna turning with the wind (DYN.vane); the orangery with its tall
  // arched windows and the orange trees inside. The floodlight rises up the walls, the risalits
  // glow in festive colours. In front the market: huts, the big tree with its fence and gifts,
  // and the Great Elector on horseback high on his pedestal with the four captives
  const mid = layer(480, H, (g) => {
    const { F, P } = pen(g),
      hw = Math.min(64, Math.max(44, G * 0.34)) | 0,
      WALL = '#7e6a64',
      TRIM = '#a8988e',
      ROOF = '#3c5a58',
      gf = 14,
      cx = 240,
      tx = 75,
      th = Math.min(50, hw * 0.95) | 0,
      huts = [
        [4, 26, '#7a3a3a', 'mug'],
        [33, 22, '#3a5a4a', 'star'],
        [97, 26, '#7a3a3a', 'heart'],
        [127, 24, '#3a5a4a', 'toy'],
        [182, 24, '#7a3a3a', 'candle'],
        [276, 26, '#3a5a4a', 'mug'],
        [338, 24, '#7a3a3a', 'star'],
        [448, 26, '#3a5a4a', 'heart'],
      ],
      cov = huts.map(([hx, w]) => [hx - 3, hx + w + 3, G - 24]);
    cov.push([tx - 14, tx + 14, G - th - 2], [cx - 14, cx + 14, G - 42]);
    // windows hidden behind the market are not animated
    const free = (wx, wy, ww, wh) =>
        !cov.some((c) => wx + ww > c[0] && wx < c[1] && wy + wh > c[2]),
      // a tall window of the main floor in its stone frame: drapes or a chandelier when lit,
      // a triangle or an arc above it, snow on the sill
      tallWin = (wx, wy, on, tri) => {
        if (free(wx, wy, 4, 10)) wins.push([wx, wy, on, 4, 10]);
        F(wx - 1, wy - 1, 6, 12, TRIM);
        F(wx - 0.5, wy - 0.5, 5, 11, '#1a1a3d');
        F(wx, wy, 4, 10, on ? '#ffd27a' : '#3b3b78');
        if (on) {
          F(wx, wy, 4, 1, '#f0a84a');
          const r = rnd();
          if (r < 0.35) {
            F(wx, wy, 1, 10, '#b84a3a');
            F(wx + 3, wy, 1, 10, '#b84a3a');
          } else if (r < 0.65) {
            F(wx + 1, wy + 2.5, 2, 1, '#fff6d0');
            F(wx + 1.75, wy + 1, 0.5, 1.5, '#c9a24a');
            F(wx + 0.5, wy + 3.5, 3, 0.5, '#ffe9a0');
          }
        } else {
          F(wx, wy, 1, 1, '#4f4f94');
          F(wx + 1, wy + 1, 1, 1, '#4f4f94');
        }
        const bc = on ? 'rgba(140,80,30,.55)' : '#24244e';
        F(wx + 1.75, wy, 0.5, 10, bc);
        F(wx, wy + 3.5, 4, 0.5, bc);
        F(wx, wy + 6.5, 4, 0.5, bc);
        F(wx, wy, 4, 0.5, 'rgba(0,0,0,.45)');
        F(wx, wy, 0.5, 10, 'rgba(0,0,0,.45)');
        F(wx - 1.5, wy + 10.5, 7, 1, TRIM);
        F(wx - 1.5, wy + 10.2, 7, 0.5, SN);
        if (tri) {
          P([wx - 2, wy - 1, wx + 2, wy - 4, wx + 6, wy - 1], TRIM);
          P(
            [
              wx - 2,
              wy - 1.3,
              wx + 2,
              wy - 4.4,
              wx + 6,
              wy - 1.3,
              wx + 5,
              wy - 1.3,
              wx + 2,
              wy - 3.5,
              wx - 1,
              wy - 1.3,
            ],
            SN,
          );
        } else {
          g.fillStyle = TRIM;
          g.beginPath();
          g.ellipse(wx + 2, wy - 1, 3.6, 2.2, 0, Math.PI, 0);
          g.fill();
          g.fillStyle = SN;
          g.beginPath();
          g.ellipse(wx + 2, wy - 2.6, 2.6, 0.8, 0, Math.PI, 0);
          g.fill();
        }
      },
      // the floodlight from below
      uplight = (x0, top, w, h) => {
        const ug = g.createLinearGradient(0, G, 0, top);
        ug.addColorStop(0, 'rgba(255,196,128,.28)');
        ug.addColorStop(0.55, 'rgba(255,196,128,.07)');
        ug.addColorStop(1, 'rgba(255,196,128,0)');
        g.fillStyle = ug;
        g.fillRect(x0, top, w, h);
      },
      // one part of the palace from x0, w wide and h high: the rusticated ground floor with arched
      // windows, the main floor's tall windows, plainer floors above, small mezzanine windows under
      // the cornice when there is room, string courses, the cornice with its dentils. Returns its
      // top and its window axes (the first one's x, their number; 9 apart)
      facade = (x0, w, h, lit) => {
        const top = G - h,
          n = ((w - 4) / 9) | 0,
          m = Math.round(x0 + (w - n * 9) / 2 + 2.5),
          y0 = G - gf - 13.5,
          rows = [y0];
        for (let y = y0 - 11.5; y - 4 >= top + 4; y -= 12) rows.push(y);
        const mez = rows[rows.length - 1] - 1.5 - (top + 3.5) >= 6;
        F(x0, top, w, h, WALL);
        bodyShade(g, x0, top, w, h);
        uplight(x0, top, w, h);
        for (let y = G - gf + 2; y < G; y += 2.5) F(x0, y, w, 0.5, 'rgba(0,0,0,.16)');
        F(x0, G - gf - 1.5, w, 1.5, TRIM);
        F(x0, G - gf, w, 0.5, 'rgba(0,0,0,.3)');
        for (let k = 1; k < rows.length; k++) F(x0, rows[k] + 8.5, w, 1, 'rgba(255,236,214,.12)');
        for (let i = 0; i < n; i++) {
          const wx = m + i * 9,
            on = rnd() < 0.5;
          // the ground floor's arched window
          F(wx - 0.5, G - gf + 3.5, 5, gf - 3.5, '#1a1a3d');
          g.fillStyle = '#1a1a3d';
          g.beginPath();
          g.arc(wx + 2, G - gf + 3.5, 2.5, Math.PI, 0);
          g.fill();
          g.fillStyle = on ? '#ffcf8a' : '#2e2e66';
          g.fillRect(wx, G - gf + 3.5, 4, gf - 4);
          g.beginPath();
          g.arc(wx + 2, G - gf + 3.5, 2, Math.PI, 0);
          g.fill();
          F(wx + 1.75, G - gf + 2, 0.5, gf - 2.5, on ? 'rgba(140,80,30,.5)' : '#24244e');
          F(wx + 1.25, G - gf + 0.2, 1.5, 1.3, TRIM);
          tallWin(wx, y0, rnd() < lit, i % 2);
          for (let k = 1; k < rows.length; k++) {
            win47(g, wx, rows[k], rnd() < lit, free(wx, rows[k], 4, 7) ? wins : null);
            F(wx - 1, rows[k] - 2, 6, 0.75, TRIM);
          }
          if (mez) {
            F(wx - 0.5, top + 4, 5, 3.5, '#1a1a3d');
            F(wx, top + 4.5, 4, 2.5, rnd() < lit * 0.6 ? '#ffd27a' : '#3b3b78');
            F(wx + 1.75, top + 4.5, 0.5, 2.5, '#24244e');
          }
        }
        F(x0 - 1, top, w + 2, 2, TRIM);
        F(x0 - 1, top + 2, w + 2, 1.5, 'rgba(0,0,0,.35)');
        for (let i = x0; i < x0 + w; i += 2) F(i, top + 2, 1, 0.75, 'rgba(255,236,214,.25)');
        snowLine(g, x0 - 1, top - 1, w + 2);
        return { top, m, n };
      },
      // a risalit over the axes i0…i1 of a part: lit a little brighter, pilasters in the gaps,
      // shadow on its right, a raised cornice; a pediment if ped, a festive colour col
      risalit = (pt, i0, i1, ped, col) => {
        const a = pt.m + i0 * 9 - 3,
          b = pt.m + i1 * 9 + 7,
          top = pt.top;
        F(a, top, b - a, G - top, 'rgba(255,240,225,.07)');
        if (col) {
          const rg = g.createRadialGradient(
            (a + b) / 2,
            G - 10,
            2,
            (a + b) / 2,
            G - 10,
            (b - a) * 0.9,
          );
          rg.addColorStop(0, col);
          rg.addColorStop(1, 'rgba(0,0,0,0)');
          g.fillStyle = rg;
          g.fillRect(a, top, b - a, G - top);
        }
        for (let i = i0; i <= i1 + 1; i++) {
          const px = pt.m + i * 9 - 2.75,
            ed = i === i0 || i === i1 + 1;
          F(px, top + 3, ed ? 2 : 1.5, G - gf - top - 4.5, 'rgba(255,236,214,.2)');
          F(px - 0.5, top + 3, ed ? 3 : 2.5, 1, TRIM);
        }
        F(b - 1.5, top - 2, 1.5, G - top + 2, 'rgba(0,0,0,.25)');
        F(a, top - 2.5, b - a, 2.5, TRIM);
        F(a, top - 0.5, b - a, 1, 'rgba(0,0,0,.3)');
        snowLine(g, a - 0.5, top - 3.5, b - a + 1);
        if (ped) {
          const pc = (a + b) / 2,
            ph = Math.min(9, (b - a) * 0.22);
          P([a - 1, top - 2.5, pc, top - 2.5 - ph, b + 1, top - 2.5], TRIM);
          P([a + 3, top - 3, pc, top - 1.5 - ph, b - 3, top - 3], '#8a7a72');
          F(pc - 2, top - 6, 4, 2.5, '#c9a24a');
          F(pc - 1, top - 6.8, 2, 0.8, '#c9a24a');
          P(
            [
              a - 1.5,
              top - 2.9,
              pc,
              top - 3.4 - ph,
              b + 1.5,
              top - 2.9,
              b - 0.5,
              top - 2.9,
              pc,
              top - 2.5 - ph,
              a + 0.5,
              top - 2.9,
            ],
            SN,
          );
        }
        return [a, b];
      },
      // a balustrade on the roof edge from x0, w wide, standing on y: balusters between two
      // rails, pedestals with vases and statues taking turns, snow on the rail and their heads
      balus = (x0, w, y) => {
        F(x0, y - 1, w, 1, TRIM);
        F(x0, y - 4.5, w, 1, TRIM);
        for (let i = x0 + 1; i < x0 + w - 1; i += 1.5) F(i, y - 3.5, 0.75, 2.5, '#958479');
        snowLine(g, x0, y - 5.2, w);
        for (let i = 0, px = x0 + 4; px < x0 + w - 3; px += 18, i++) {
          F(px - 1.5, y - 6, 3, 6, TRIM);
          F(px - 1.5, y - 6.5, 3, 0.6, SN);
          if (i % 2) {
            F(px - 0.75, y - 12, 1.5, 5.5, '#9a96ac');
            F(px - 0.5, y - 13.3, 1, 1.3, '#9a96ac');
            F(px + 0.5, y - 11.5, 1.2, 0.6, '#9a96ac');
            F(px - 0.75, y - 7.5, 1.5, 1.5, '#7a7690');
            F(px - 0.5, y - 13.6, 1, 0.5, SN);
            F(px - 0.75, y - 12, 1.5, 0.4, SN);
          } else {
            F(px - 0.5, y - 7.5, 1, 1, '#9a96ac');
            F(px - 1.25, y - 10, 2.5, 2.5, '#9a96ac');
            F(px - 1.5, y - 10.5, 3, 0.6, '#b2aec2');
            F(px - 0.25, y - 12, 0.5, 1.5, '#e0a050');
            F(px - 1.5, y - 10.9, 3, 0.5, SN);
          }
        }
      };
    // the Neuer Flügel
    const neu = facade(0, 150, hw, 0.5);
    const [na, nb] = risalit(neu, 6, 9, true, 'rgba(110,150,255,.16)');
    balus(0, na - 1, neu.top - 1);
    balus(nb + 1, 149 - nb, neu.top - 1);
    // the old palace, raised, under its mansard
    const op = facade(150, 180, hw + 10, 0.6),
      ot = op.top;
    {
      const x0 = 150,
        w = 180;
      P([x0 + 0.5, ot - 0.5, x0 + 4, ot - 9, x0 + w - 4, ot - 9, x0 + w - 0.5, ot - 0.5], ROOF);
      for (let i = x0 + 3; i < x0 + w - 3; i += 2) F(i, ot - 8.5, 0.4, 8, 'rgba(0,0,0,.14)');
      P([x0 + 4, ot - 9, x0 + 12, ot - 12, x0 + w - 12, ot - 12, x0 + w - 4, ot - 9], '#4e6e6a');
      P(
        [x0 + 6, ot - 9.2, x0 + 13, ot - 12.2, x0 + w - 13, ot - 12.2, x0 + w - 6, ot - 9.2],
        '#c8cce4',
      );
      snowLine(g, x0 + 4, ot - 9.5, w - 8);
      for (let dx = x0 + 10; dx < x0 + w - 10; dx += 13) {
        if (Math.abs(dx + 2 - cx) < 18) continue;
        F(dx, ot - 7, 5, 5.5, ROOF);
        g.fillStyle = ROOF;
        g.beginPath();
        g.ellipse(dx + 2.5, ot - 7, 2.5, 1.6, 0, Math.PI, 0);
        g.fill();
        F(dx + 1, ot - 6.5, 3, 3.5, rnd() < 0.45 ? '#ffd27a' : '#2e2e66');
        F(dx + 2.25, ot - 6.5, 0.5, 3.5, '#24244e');
        g.fillStyle = SN;
        g.beginPath();
        g.ellipse(dx + 2.5, ot - 8, 2.7, 0.9, 0, Math.PI, 0);
        g.fill();
      }
      for (const kx of [x0 + 26, x0 + w - 30]) {
        F(kx, ot - 17, 4, 6, '#6a5852');
        F(kx - 0.5, ot - 17.5, 5, 1, '#8a7870');
        F(kx - 0.5, ot - 18, 5, 0.6, SN);
        chim.push([kx + 2, ot - 18]);
      }
    }
    risalit(op, 0, 1, true, 0);
    risalit(op, op.n - 2, op.n - 1, true, 0);
    const [ra, rb] = risalit(op, 7, 11, false, 'rgba(230,120,255,.2)');
    // the balcony over the portal of the middle risalit
    F(ra + 6, G - gf - 3, rb - ra - 12, 1, TRIM);
    for (let i = ra + 6.5; i < rb - 6; i += 1.5) F(i, G - gf - 6, 0.6, 3, '#958479');
    F(ra + 6, G - gf - 6.5, rb - ra - 12, 0.8, TRIM);
    F(ra + 6, G - gf - 7, rb - ra - 12, 0.5, SN);
    coverWins(wins, ra + 6, G - gf - 7, rb - ra - 12, 7);
    // the attic over the middle risalit, the drum, the dome, the lantern and Fortuna
    {
      const at = ot - 6;
      F(ra - 1, at, rb - ra + 2, 4, WALL);
      F(ra - 1, at, rb - ra + 2, 1, TRIM);
      F(ra - 1, at - 0.6, rb - ra + 2, 0.6, SN);
      pxText(g, 'MDCXCV', cx - 6, at + 1.3, '#c9a24a', 0.5);
      const dw = 26,
        db = at,
        dtp = db - 12;
      F(cx - dw / 2, dtp, dw, 12, '#86726a');
      uplight(cx - dw / 2, dtp, dw, 12);
      for (const k of [-12, -6.5, 5, 10.5]) F(cx + k, dtp + 1, 1.5, 11, 'rgba(255,236,214,.18)');
      for (const k of [-4, 1.5]) {
        F(cx + k, dtp + 3, 2.5, 6, '#1a1a3d');
        F(cx + k + 0.5, dtp + 3.5, 1.5, 5.5, '#ffd27a');
      }
      for (const k of [-10, 7.5]) {
        g.fillStyle = '#ffd27a';
        g.beginPath();
        g.ellipse(cx + k + 1.25, dtp + 6, 1.1, 1.5, 0, 0, 7);
        g.fill();
      }
      F(cx + dw / 2 - 3, dtp, 3, 12, 'rgba(0,0,0,.25)');
      F(cx - dw / 2 - 1.5, dtp - 1.5, dw + 3, 1.5, TRIM);
      F(cx - dw / 2 - 1.5, dtp - 2, dw + 3, 0.6, SN);
      // the dome
      const dr = dw / 2 + 1,
        dh = 14,
        dy = dtp - 1.5,
        dg = g.createLinearGradient(cx - dr, 0, cx + dr, 0);
      dg.addColorStop(0, '#5aa090');
      dg.addColorStop(0.35, '#3e7a6e');
      dg.addColorStop(1, '#24524a');
      g.fillStyle = dg;
      g.beginPath();
      g.ellipse(cx, dy, dr, dh, 0, Math.PI, 0);
      g.fill();
      g.strokeStyle = 'rgba(20,40,40,.45)';
      g.lineWidth = 0.5;
      g.beginPath();
      for (const k of [-0.7, -0.35, 0, 0.35, 0.7]) {
        g.moveTo(cx + k * dr, dy);
        g.quadraticCurveTo(cx + k * dr * 0.95, dy - dh * 0.75, cx + k * 3, dy - dh + 0.5);
      }
      g.stroke();
      for (const k of [-6, 5]) {
        F(cx + k, dy - 6, 1.5, 2, '#24524a');
        F(cx + k + 0.25, dy - 5.6, 1, 1.4, '#ffd27a');
        F(cx + k - 0.2, dy - 6.5, 1.9, 0.5, SN);
      }
      g.fillStyle = SN;
      g.beginPath();
      g.ellipse(cx, dy - 0.2, dr + 0.5, 1.6, 0, Math.PI, 0);
      g.fill();
      g.fillStyle = 'rgba(232,236,255,.75)';
      g.beginPath();
      g.ellipse(cx - 2, dy - dh + 1.5, 5, 1.6, 0, Math.PI, 0);
      g.fill();
      // the lantern, its cap, the globe; Fortuna on top is drawn by DYN.vane
      const lt = dy - dh - 7;
      F(cx - 3.5, lt, 7, 7.5, '#86726a');
      for (const k of [-2.5, 0.5]) {
        F(cx + k, lt + 1.5, 2, 4.5, '#ffd27a');
        F(cx + k, lt + 1.5, 2, 0.6, '#f0a84a');
      }
      F(cx + 2, lt, 1.5, 7.5, 'rgba(0,0,0,.25)');
      F(cx - 4.5, lt - 1, 9, 1.2, TRIM);
      g.fillStyle = '#3e7a6e';
      g.beginPath();
      g.ellipse(cx, lt - 1, 4, 3.5, 0, Math.PI, 0);
      g.fill();
      F(cx - 4, lt - 1.5, 8, 0.5, SN);
      F(cx - 0.75, lt - 6.5, 1.5, 2.5, '#3e7a6e');
      g.fillStyle = '#e0b060';
      g.beginPath();
      g.arc(cx, lt - 7.5, 1.3, 0, 7);
      g.fill();
      F(cx - 0.6, lt - 8.4, 0.6, 0.6, '#fff3c0');
      dyn.push(['vane', cx, lt - 8.8]);
    }
    // the orangery: fifteen tall arched windows, warm behind the glass, the trees in their tubs;
    // in the middle a risalit with the door under a wreath and a pediment over the balustrade
    {
      const x0 = 330,
        w = 150,
        h = hw - 6,
        top = G - h,
        wt = top + 11,
        ra_ = x0 + 62,
        rb_ = x0 + 89,
        oc = x0 + 75.5;
      F(x0, top, w, h, WALL);
      bodyShade(g, x0, top, w, h);
      uplight(x0, top, w, h);
      F(x0, G - 5, w, 5, '#6a5852');
      F(x0, G - 5.5, w, 1, TRIM);
      F(ra_, top, rb_ - ra_, G - top, 'rgba(255,240,225,.08)');
      F(rb_ - 1.5, top - 2, 1.5, G - top + 2, 'rgba(0,0,0,.25)');
      for (let k = 0; k < 15; k++) {
        const wx = x0 + 3 + k * 10,
          door = k === 7,
          wb = door ? G - 5.5 : G - 7,
          glass = door ? '#ffd28a' : rnd() < 0.3 ? '#c88a52' : '#e8b070';
        F(wx - 1, wt, 7, wb - wt + 1, TRIM);
        g.fillStyle = TRIM;
        g.beginPath();
        g.ellipse(wx + 2.5, wt, 3.5, 3.5, 0, Math.PI, 0);
        g.fill();
        g.fillStyle = glass;
        g.fillRect(wx, wt, 5, wb - wt);
        g.beginPath();
        g.ellipse(wx + 2.5, wt, 2.5, 2.5, 0, Math.PI, 0);
        g.fill();
        F(wx, wt - 1, 5, 2, 'rgba(255,240,200,.35)');
        if (door) {
          F(wx, wb - 12, 5, 12, '#5a3a2a');
          F(wx + 0.5, wb - 11.5, 1.75, 11, '#7a4a30');
          F(wx + 2.75, wb - 11.5, 1.75, 11, '#7a4a30');
          F(wx, wb - 13, 5, 1, TRIM);
          g.strokeStyle = '#1f5a3c';
          g.lineWidth = 1;
          g.beginPath();
          g.arc(wx + 2.5, wb - 16, 1.8, 0, 7);
          g.stroke();
          F(wx + 1.8, wb - 14.6, 1.4, 0.8, '#d8343a');
        } else {
          // an orange tree in its tub behind the glass
          F(wx + 1, wb - 3, 3, 3, '#6a4030');
          F(wx + 1, wb - 2, 3, 0.5, '#c9a24a');
          F(wx + 2.25, wb - 6, 0.5, 3, '#4a3020');
          g.fillStyle = '#2a5a3a';
          g.beginPath();
          g.ellipse(wx + 2.5, wb - 8, 2.3, 2.6, 0, 0, 7);
          g.fill();
          F(wx + 1.2, wb - 9, 0.8, 0.8, '#ff9a2a');
          F(wx + 3, wb - 8, 0.8, 0.8, '#ff9a2a');
          F(wx + 2, wb - 6.8, 0.8, 0.8, '#ff9a2a');
        }
        for (let y = wt + 3; y < wb - (door ? 13 : 0); y += 4)
          F(wx, y, 5, 0.4, 'rgba(140,80,30,.45)');
        F(wx + 2.25, wt - 1.5, 0.5, wb - wt + 1.5 - (door ? 13 : 0), 'rgba(140,80,30,.45)');
        F(wx + 1.75, wt - 4.5, 1.5, 2, TRIM);
        if (k < 14) {
          const pl = k === 5 || k === 8;
          F(wx + 6.75, top + 4, pl ? 2 : 1.5, G - 5.5 - top - 4, 'rgba(255,236,214,.14)');
        }
      }
      F(x0 - 1, top, w + 2, 2, TRIM);
      F(x0 - 1, top + 2, w + 2, 1.5, 'rgba(0,0,0,.35)');
      for (let i = x0; i < x0 + w; i += 2) F(i, top + 2, 1, 0.75, 'rgba(255,236,214,.25)');
      balus(x0, ra_ - x0 - 1, top - 0.5);
      balus(rb_ + 1, x0 + w - rb_ - 1, top - 0.5);
      // the risalit's attic and pediment
      F(ra_, top - 5, rb_ - ra_, 5, WALL);
      F(ra_, top - 5, rb_ - ra_, 1, TRIM);
      F(oc - 8, top - 3.5, 16, 2.5, 'rgba(0,0,0,.15)');
      P([ra_ - 1.5, top - 5, oc, top - 12, rb_ + 1.5, top - 5], TRIM);
      P([ra_ + 3, top - 5.5, oc, top - 10.5, rb_ - 3, top - 5.5], '#8a7a72');
      F(oc - 1.5, top - 8.5, 3, 2.5, '#c9a24a');
      P(
        [
          ra_ - 2,
          top - 5.4,
          oc,
          top - 12.6,
          rb_ + 2,
          top - 5.4,
          rb_,
          top - 5.4,
          oc,
          top - 11.6,
          ra_,
          top - 5.4,
        ],
        SN,
      );
      F(oc - 0.5, top - 15, 1, 2.5, '#9a96ac');
      F(oc - 1.5, top - 13, 3, 1, '#9a96ac');
      F(oc - 0.5, top - 15.4, 1, 0.5, SN);
    }
    // the market: huts, the big tree, the Great Elector
    for (const [hx, w, r, k] of huts) {
      marketHut(g, hx, w, r, k);
      dyn.push(['xlit', hx + w / 2, G - 8]);
    }
    chim.push([huts[5][0] + 6, G - 25]);
    F(huts[5][0] + 5, G - 25, 1.5, 7, '#2a2a3a');
    F(huts[5][0] + 4.5, G - 25.5, 2.5, 0.8, '#2a2a3a');
    F(huts[5][0] + 4.5, G - 26, 2.5, 0.5, SN);
    xmasTree(g, tx, th);
    dyn.push(['glint', tx, G - th + 1]);
    {
      const BZ = '#34484a',
        BL = '#6a8e86',
        SP = '#9a94ac';
      F(cx - 13, G - 2, 26, 2, '#7a7490');
      F(cx - 11, G - 4, 22, 2, '#8a849e');
      F(cx - 13, G - 2.4, 26, 0.5, SN);
      F(cx - 11, G - 4.4, 22, 0.5, SN);
      F(cx - 8, G - 18, 16, 14, SP);
      F(cx - 8, G - 18, 0.75, 14, '#b4aec4');
      F(cx + 5, G - 18, 3, 14, 'rgba(0,0,0,.25)');
      F(cx - 5, G - 15, 10, 8, 'rgba(0,0,0,.18)');
      F(cx - 3.5, G - 12.5, 7, 0.5, '#c9a24a');
      F(cx - 2.5, G - 10.5, 5, 0.5, '#c9a24a');
      const lg = g.createLinearGradient(0, G - 4, 0, G - 40);
      lg.addColorStop(0, 'rgba(255,200,130,.25)');
      lg.addColorStop(1, 'rgba(255,200,130,0)');
      g.fillStyle = lg;
      g.fillRect(cx - 8, G - 18, 16, 14);
      // the captives at the corners
      for (const d of [-1, 1]) {
        const qx = cx + d * 9.5;
        F(qx - 1.25, G - 9, 2.5, 5, BZ);
        F(qx - 0.75, G - 10.6, 1.6, 1.6, BZ);
        F(qx + d * 0.5 - 1, G - 6, 2.5, 1.2, BZ);
        F(qx - 1.25, G - 9, 0.6, 5, BL);
        F(qx - 0.75, G - 11, 1.6, 0.5, SN);
      }
      F(cx - 10, G - 20, 20, 2, '#a8a2b8');
      F(cx - 10, G - 20.5, 20, 0.6, SN);
      // the horse, walking to the right, one foreleg raised
      const by = G - 20;
      P(
        [
          cx - 7,
          by - 8.5,
          cx - 5,
          by - 10,
          cx + 4,
          by - 10,
          cx + 6,
          by - 8,
          cx + 5,
          by - 5,
          cx - 6,
          by - 5,
        ],
        BZ,
      );
      for (const [lx, bend] of [
        [-5.5, 0],
        [-3.5, 0],
        [2.5, 0],
        [4.5, 1],
      ])
        if (bend) {
          F(cx + lx, by - 5.5, 1, 2.5, BZ);
          F(cx + lx + 0.5, by - 3.5, 2, 1, BZ);
        } else F(cx + lx, by - 5.5, 1, 5.5, BZ);
      P([cx + 3.5, by - 9.5, cx + 6, by - 9, cx + 8, by - 13.5, cx + 6.5, by - 14.5], BZ);
      P(
        [
          cx + 6.5,
          by - 14.5,
          cx + 8.5,
          by - 14.5,
          cx + 10.5,
          by - 11.5,
          cx + 9.5,
          by - 11,
          cx + 7.5,
          by - 12.5,
        ],
        BZ,
      );
      F(cx + 7, by - 16, 0.8, 1.6, BZ);
      P([cx - 6.5, by - 9, cx - 8, by - 8, cx - 9, by - 3, cx - 8, by - 3.5, cx - 7, by - 7], BZ);
      F(cx - 5, by - 10.2, 9, 0.6, BL);
      F(cx - 5, by - 5.4, 10, 0.5, 'rgba(255,200,130,.4)');
      F(cx + 6.5, by - 14.8, 2, 0.5, BL);
      // the Elector in armour and cloak, the baton held out, the long wig
      P([cx - 1, by - 16, cx + 1.5, by - 16, cx + 1.5, by - 10, cx - 1, by - 10], BZ);
      P([cx - 1, by - 16, cx - 6, by - 10.5, cx - 4, by - 10, cx, by - 13], '#24343a');
      F(cx + 0.5, by - 11, 1, 4, BZ);
      F(cx - 0.5, by - 19, 2, 3, '#2a3a38');
      F(cx + 0.5, by - 18.6, 1.2, 1.6, BZ);
      P([cx + 1.5, by - 15, cx + 5, by - 16.5, cx + 5.3, by - 15.8, cx + 1.5, by - 14], BZ);
      F(cx + 4.8, by - 17.6, 0.6, 2, BZ);
      F(cx - 1, by - 16.5, 2.5, 0.6, BL);
      F(cx - 0.5, by - 19.5, 2, 0.6, SN);
      F(cx - 4, by - 10.6, 7, 0.6, SN);
      F(cx + 6.6, by - 15, 1.6, 0.5, SN);
    }
  });
  yield;
  // in front of the palace: the wrought-iron fence of the garden with gilded spear tips, a ball
  // on every fourth post and a band of gilded rings, on its stone base under snow; stone pillars
  // with urns and fir sprigs; the market's sign on its posts; the gate between pillars bearing
  // the two fighting statues, gilded rosettes, the arch with a crown and a lantern hanging from
  // it; box trees in planters, a bench, gas lamps with wreaths, and a carriage waiting with its
  // white horse in a red blanket, the coachman in his top hat and two passengers under a rug
  const near = layer(384, H, (g) => {
    const { F, P } = pen(g),
      IR = '#1d1c40',
      GO = '#c9a24a',
      ST = '#8a8298',
      STL = '#a49cb2';
    for (const p of [60, 252]) lampGlow(g, p, G - 40);
    F(0, G - 3, 384, 3, '#6a6488');
    F(0, G - 3, 384, 0.5, '#8a84a4');
    const fence = (a, b) => {
      F(a, G - 12, b - a, 0.75, IR);
      F(a, G - 5, b - a, 0.75, IR);
      for (let i = a + 1, k = 0; i < b; i += 3, k++) {
        const post = k % 4 === 0;
        F(i, G - 13, post ? 1.25 : 0.75, 10, IR);
        if (post) {
          F(i - 0.25, G - 15, 1.75, 1.75, GO);
          F(i - 0.25, G - 15.3, 1.75, 0.5, SN);
        } else F(i - 0.25, G - 14.2, 1.25, 1.2, GO);
      }
      g.strokeStyle = GO;
      g.lineWidth = 0.5;
      g.beginPath();
      for (let i = a + 2.5; i < b - 1; i += 6) {
        g.moveTo(i + 1.2, G - 8.5);
        g.arc(i, G - 8.5, 1.2, 0, 7);
      }
      g.stroke();
      for (let i = a; i < b; i++) if (rnd() < 0.7) F(i, G - 12.5, 1, 0.5, SN);
    };
    fence(0, 140);
    fence(208, 384);
    snowLine(g, 0, G - 3.6, 384);
    // stone pillars with urns
    for (const px of [14, 356]) {
      F(px - 0.5, G - 3, 8, 3, ST);
      F(px, G - 20, 7, 17, ST);
      for (let y = G - 18; y < G - 3; y += 3) F(px, y, 7, 0.4, 'rgba(0,0,0,.2)');
      F(px, G - 20, 0.75, 17, STL);
      F(px + 5, G - 20, 2, 17, 'rgba(0,0,0,.3)');
      F(px - 1, G - 21.5, 9, 1.5, STL);
      snowLine(g, px - 1, G - 22.5, 9);
      F(px + 2.5, G - 23, 2, 1, ST);
      F(px + 1.25, G - 27, 4.5, 4, ST);
      F(px + 1, G - 27.5, 5, 0.8, STL);
      F(px + 4.5, G - 27, 1.25, 4, 'rgba(0,0,0,.3)');
      F(px + 1, G - 28, 5, 0.6, SN);
      P(
        [px + 2, G - 28, px + 0.5, G - 30.5, px + 3.5, G - 28.6, px + 6.5, G - 31, px + 5, G - 28],
        '#1f5a3c',
      );
      F(px + 2.5, G - 26, 2, 1, '#d8343a');
      F(px + 3.2, G - 25.2, 0.6, 1.2, '#d8343a');
    }
    // box trees
    for (const [p, h, ball] of [
      [34, 20, 0],
      [216, 14, 1],
      [342, 22, 0],
    ])
      topiary(g, p, h, ball);
    // the market's sign
    {
      const sx = 68,
        sy = G - 29;
      F(sx + 4, sy, 2, 29, '#4a3020');
      F(sx + 62, sy, 2, 29, '#4a3020');
      F(sx, sy, 68, 12, '#5a3a2a');
      F(sx + 1.5, sy + 1.5, 65, 9, '#1e3a2e');
      pxText(g, 'WEIHNACHTSMARKT', sx + 4.5, sy + 3.5, '#ffd25f', 1, 'rgba(255,190,80,.22)');
      F(sx, sy + 11, 68, 1, 'rgba(0,0,0,.3)');
      P([sx - 2, sy, sx + 34, sy - 5, sx + 70, sy], '#3a5a4a');
      P(
        [
          sx - 2.5,
          sy - 0.4,
          sx + 34,
          sy - 5.8,
          sx + 70.5,
          sy - 0.4,
          sx + 68,
          sy - 0.4,
          sx + 34,
          sy - 4.6,
          sx,
          sy - 0.4,
        ],
        SN,
      );
      for (let i = 0; i <= 16; i++) {
        const lx = sx + 1 + i * 4.1,
          ly = sy + 0.8 + Math.sin((i / 16) * Math.PI) * 0.8;
        F(lx - 0.5, ly - 0.3, 2, 1.2, '#1f5a3c');
        if (i % 2) F(lx, ly, 1, 1, ['#fff1c0', '#ff5f5f', '#ffd25f'][(i >> 1) % 3]);
      }
    }
    // the gate
    {
      const a = 140,
        b = 200,
        y0 = G - 32,
        gc = (a + 8 + b) / 2;
      for (const [p, d] of [
        [a, 1],
        [b, -1],
      ]) {
        F(p - 1, G - 4, 10, 4, '#6a6488');
        F(p, G - 30, 8, 26, ST);
        for (let y = G - 27; y < G - 4; y += 3) F(p, y, 8, 0.4, 'rgba(0,0,0,.2)');
        F(p, G - 30, 0.75, 26, STL);
        F(p + 6, G - 30, 2, 26, 'rgba(0,0,0,.3)');
        F(p + 1.5, G - 24, 5, 9, 'rgba(0,0,0,.14)');
        F(p - 1, y0, 10, 2, STL);
        F(p - 1, y0 - 0.6, 10, 0.6, SN);
        // a fighter lunging, shield raised: the two face each other
        const c0 = p + 4,
          X = (u) => c0 + u * d,
          SC = '#a8a4bc',
          SD = '#7a7692';
        F(c0 - 4, y0 - 1.5, 8, 1.5, SD);
        P([X(-3.5), y0 - 1.5, X(-2.5), y0 - 1.5, X(0.5), y0 - 6, X(-0.5), y0 - 6.5], SC);
        P(
          [X(3), y0 - 1.5, X(4.2), y0 - 1.5, X(3.6), y0 - 4.6, X(1.5), y0 - 6.5, X(0.3), y0 - 6],
          SC,
        );
        P([X(-0.6), y0 - 6.5, X(1.4), y0 - 6.8, X(3), y0 - 11, X(1.6), y0 - 11.6], SC);
        P([X(-0.6), y0 - 6.5, X(0.3), y0 - 6.6, X(2), y0 - 11.3, X(1.6), y0 - 11.6], SD);
        g.fillStyle = SC;
        g.beginPath();
        g.arc(X(2.8), y0 - 12.6, 1, 0, 7);
        g.fill();
        P([X(2.6), y0 - 10.5, X(4.6), y0 - 13, X(5), y0 - 12.4, X(3), y0 - 10], SC);
        g.fillStyle = SD;
        g.beginPath();
        g.ellipse(X(5.2), y0 - 13.6, 1.1, 2, 0, 0, 7);
        g.fill();
        P([X(1.2), y0 - 10.2, X(-2.6), y0 - 8.4, X(-2.6), y0 - 7.8, X(1), y0 - 9.6], SC);
        F(Math.min(X(2), X(3.6)), y0 - 13.8, 1.6, 0.5, SN);
        F(Math.min(X(4.6), X(5.8)), y0 - 15.8, 1.2, 0.5, SN);
        F(Math.min(X(1.4), X(2.8)), y0 - 11.9, 1.4, 0.4, SN);
      }
      // the gate's leaves
      F(a + 8, G - 18, b - a - 8, 0.75, IR);
      F(a + 8, G - 6, b - a - 8, 0.75, IR);
      for (let i = a + 9; i < b; i += 2.5) {
        const u = (i - a - 8) / (b - a - 8),
          tp = G - 22 - Math.sin(u * Math.PI) * 5;
        F(i, tp, 0.75, G - 3 - tp, IR);
        F(i - 0.25, tp - 1.2, 1.25, 1.2, GO);
      }
      F(gc - 0.75, G - 27, 1.5, 24, IR);
      g.strokeStyle = GO;
      g.lineWidth = 0.5;
      g.beginPath();
      for (let i = a + 11; i < b - 1; i += 5) {
        g.moveTo(i + 1.4, G - 12);
        g.arc(i, G - 12, 1.4, 0, 7);
      }
      g.stroke();
      for (let i = a + 11; i < b - 1; i += 5) F(i - 0.4, G - 12.4, 0.8, 0.8, GO);
      // the arch over it with the crown and a lantern
      g.strokeStyle = IR;
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(a + 8, G - 27);
      g.quadraticCurveTo(gc, G - 39, b, G - 27);
      g.moveTo(a + 8, G - 24);
      g.quadraticCurveTo(gc, G - 34, b, G - 24);
      g.stroke();
      g.strokeStyle = GO;
      g.lineWidth = 0.6;
      g.beginPath();
      for (const k of [-1, 1]) {
        g.moveTo(gc + k * 14 + 1.6, G - 28);
        g.arc(gc + k * 14, G - 28, 1.6, 0, 7);
        g.moveTo(gc + k * 7 + 1.2, G - 30);
        g.arc(gc + k * 7, G - 30, 1.2, 0, 7);
      }
      g.stroke();
      g.strokeStyle = SN;
      g.lineWidth = 0.6;
      g.beginPath();
      g.moveTo(a + 8, G - 27.8);
      g.quadraticCurveTo(gc, G - 39.8, b, G - 27.8);
      g.stroke();
      P(
        [
          gc - 3,
          G - 33,
          gc - 3,
          G - 36.5,
          gc - 1.5,
          G - 35,
          gc,
          G - 37.5,
          gc + 1.5,
          G - 35,
          gc + 3,
          G - 36.5,
          gc + 3,
          G - 33,
        ],
        GO,
      );
      F(gc - 3, G - 33.5, 6, 0.8, '#e0b060');
      F(gc - 0.5, G - 38.5, 1, 1, '#fff3c0');
      F(gc - 2.5, G - 37, 1, 0.5, SN);
      F(gc + 1.5, G - 37, 1, 0.5, SN);
      F(gc - 0.25, G - 33, 0.5, 2, IR);
      const rg = g.createRadialGradient(gc, G - 29, 1, gc, G - 29, 9);
      rg.addColorStop(0, 'rgba(255,215,150,.4)');
      rg.addColorStop(1, 'rgba(255,215,150,0)');
      g.fillStyle = rg;
      g.fillRect(gc - 9, G - 38, 18, 18);
      F(gc - 1.5, G - 31, 3, 0.8, IR);
      F(gc - 1.25, G - 30.2, 2.5, 3, '#ffe2a0');
      F(gc - 0.25, G - 30.2, 0.5, 3, IR);
      F(gc - 1.5, G - 27.2, 3, 0.8, IR);
    }
    // a bench under snow, someone's red scarf left on it
    F(222, G - 6, 16, 1.5, '#5a3a2a');
    F(222, G - 10, 16, 1.5, '#5a3a2a');
    F(222, G - 8.2, 16, 0.5, '#4a3020');
    for (const lx of [223, 235.5]) {
      F(lx, G - 10, 1.5, 10, IR);
      F(lx - 0.5, G - 4.5, 2.5, 0.75, IR);
    }
    F(222, G - 6.6, 16, 0.7, SN);
    F(222, G - 10.6, 16, 0.7, SN);
    F(228, G - 6.8, 4, 1.2, '#d8343a');
    F(230.5, G - 5.6, 1, 2.5, '#d8343a');
    // the carriage and its horse, waiting for passengers
    {
      const WH = '#d8d4e4',
        WD = '#a8a4bc',
        DW = '#2a1a20',
        MR = '#4a1626';
      F(267, G - 9, 1, 8, WD);
      F(269, G - 9, 1, 8, WH);
      F(279, G - 9, 1, 8, WD);
      F(281, G - 9, 1, 4, WH);
      F(281.5, G - 5.5, 1, 3, WH);
      for (const lx of [267, 269, 279]) F(lx - 0.25, G - 1.2, 1.5, 1.2, '#2a2a3a');
      F(281.3, G - 2.7, 1.5, 1, '#2a2a3a');
      F(266, G - 16, 17, 7, WH);
      F(265.4, G - 15, 1, 5, WH);
      F(282.6, G - 15, 1, 5, WH);
      F(266, G - 10, 17, 1, 'rgba(0,0,0,.15)');
      P([266, G - 16, 264.6, G - 13.5, 265.2, G - 10, 266, G - 9.5], WH);
      P([265.2, G - 15, 269, G - 16.2, 266.5, G - 22.5, 263.4, G - 22.8], WH);
      P([263.4, G - 22.8, 266.2, G - 23.2, 262, G - 18.2, 259.3, G - 17.6, 259, G - 18.8], WH);
      F(259, G - 18.8, 1.6, 1.2, WD);
      F(259.2, G - 18.4, 0.5, 0.5, '#5a5670');
      F(263.4, G - 21.6, 0.6, 0.6, '#1a1a2a');
      F(264.6, G - 24.6, 0.8, 1.8, WH);
      F(265.6, G - 24.4, 0.8, 1.6, WD);
      P([266.2, G - 23.2, 267.4, G - 22.6, 269.6, G - 16.4, 268.6, G - 16.2], '#8a86a0');
      F(263.6, G - 23.6, 1.2, 1, '#8a86a0');
      F(264.6, G - 27.5, 1, 3, '#d8343a');
      F(264.1, G - 28.6, 1.6, 1.6, '#ff5f6a');
      P([283, G - 15, 284.6, G - 14, 285.2, G - 7, 283.6, G - 8], '#b8b4cc');
      F(269, G - 16.6, 11, 6, '#8a1a2a');
      F(269, G - 16.6, 11, 0.5, GO);
      F(269, G - 11, 11, 0.75, GO);
      F(272, G - 14.5, 5, 0.5, GO);
      F(269, G - 17.1, 11, 0.6, SN);
      P([265.4, G - 17.5, 267.6, G - 18, 268.4, G - 12, 266.2, G - 11.8], '#3a2418');
      for (const by_ of [G - 15.5, G - 13.5]) F(266.2, by_, 1, 1, GO);
      F(260.5, G - 19.6, 3.5, 0.4, '#3a2418');
      F(263.2, G - 22, 0.4, 3, '#3a2418');
      F(268, G - 13, 25, 0.75, DW);
      g.strokeStyle = '#3a2418';
      g.lineWidth = 0.4;
      g.beginPath();
      g.moveTo(261.5, G - 19.4);
      g.quadraticCurveTo(276, G - 17, 288.2, G - 24);
      g.stroke();
      // the carriage
      F(292, G - 7, 26, 1, DW);
      P([292, G - 17, 318, G - 17, 321, G - 14, 318, G - 8, 296, G - 8, 293, G - 11], MR);
      P([292, G - 17, 318, G - 17, 318.6, G - 16, 292.4, G - 16], '#6a2a3a');
      F(292, G - 17, 26, 0.6, GO);
      F(296, G - 9, 22, 0.5, GO);
      g.strokeStyle = GO;
      g.lineWidth = 0.5;
      g.strokeRect(302.5, G - 15.5, 8, 5.5);
      F(305.8, G - 13.5, 1.4, 1.4, GO);
      F(290, G - 20, 1, 9, DW);
      F(286.5, G - 22, 7, 2, DW);
      P([286, G - 13.5, 292, G - 12.5, 292, G - 11.8, 285.5, G - 12.8], DW);
      // the coachman
      F(287.5, G - 20.5, 4.5, 3.5, '#2f5a3a');
      F(288.5, G - 19.6, 3, 0.4, '#d8343a');
      F(288.5, G - 18.6, 3, 0.4, '#d8343a');
      F(289, G - 27, 3, 6.5, '#1e3a2e');
      F(289, G - 27, 3, 1.2, '#d8343a');
      F(289.5, G - 29.5, 2, 2.5, '#e8b177');
      F(289, G - 33, 3, 3.4, '#14141e');
      F(288.2, G - 29.9, 4.6, 0.7, '#14141e');
      F(289, G - 32, 3, 0.5, '#7a1a2a');
      F(289, G - 33.5, 3, 0.5, SN);
      F(287.6, G - 25, 2, 1.2, '#1e3a2e');
      F(287.2, G - 24.4, 1, 1, '#e8b177');
      g.strokeStyle = '#3a2418';
      g.beginPath();
      g.moveTo(291.5, G - 26);
      g.lineTo(296.5, G - 39);
      g.stroke();
      F(296, G - 39.5, 1.5, 1, '#d8343a');
      // the passengers under a rug, the folded hood behind them
      F(305, G - 21.5, 3, 4.5, '#5a6aa8');
      F(305.5, G - 24, 2, 2.5, '#e8b177');
      F(305.3, G - 25.5, 2.4, 1.6, '#d8343a');
      F(306, G - 26.4, 1, 1, '#f4eee0');
      F(310.5, G - 21, 3, 4, '#a8584a');
      F(311, G - 23.5, 2, 2.5, '#e8b177');
      F(310.4, G - 24.5, 3.2, 1.2, '#5a3a2a');
      F(311, G - 25.3, 2, 0.9, '#5a3a2a');
      F(303.5, G - 18.5, 13, 2, '#c8a85a');
      for (let i = 304; i < 316; i += 2) F(i, G - 18.5, 0.5, 2, '#a8283a');
      P([316, G - 17, 317.5, G - 26, 324, G - 23.5, 323, G - 17], '#1a1a26');
      for (const k of [1, 3, 5]) F(316.5 + k, G - 24.5 + k * 0.4, 0.5, 7, '#2e2e3e');
      P([317.5, G - 26.4, 324.4, G - 23.8, 324, G - 23, 317.7, G - 25.5], SN);
      F(318, G - 21, 5, 1, '#1f5a3c');
      F(319.8, G - 21.5, 1.4, 1.6, '#d8343a');
      // its lanterns
      for (const [lx, ly] of [
        [293.2, G - 21],
        [321.5, G - 21],
      ]) {
        const lg = g.createRadialGradient(lx + 1, ly + 1.5, 0.5, lx + 1, ly + 1.5, 8);
        lg.addColorStop(0, 'rgba(255,215,150,.45)');
        lg.addColorStop(1, 'rgba(255,215,150,0)');
        g.fillStyle = lg;
        g.fillRect(lx - 7, ly - 6.5, 16, 16);
        F(lx - 0.3, ly - 0.8, 2.6, 0.8, GO);
        F(lx, ly, 2, 3, '#ffe2a0');
        F(lx - 0.3, ly + 3, 2.6, 0.6, GO);
      }
      // the wheels
      const wheel = (wx, wy, r) => {
        g.strokeStyle = '#6a2a3a';
        g.lineWidth = 0.5;
        g.beginPath();
        for (let k = 0; k < 8; k++) {
          const an = (k * Math.PI) / 4 + 0.2;
          g.moveTo(wx, wy);
          g.lineTo(wx + Math.cos(an) * r, wy + Math.sin(an) * r);
        }
        g.stroke();
        g.strokeStyle = DW;
        g.lineWidth = 1;
        g.beginPath();
        g.arc(wx, wy, r, 0, 7);
        g.stroke();
        g.strokeStyle = GO;
        g.lineWidth = 0.4;
        g.beginPath();
        g.arc(wx, wy, r - 1, 0, 7);
        g.stroke();
        F(wx - 1, wy - 1, 2, 2, GO);
        F(wx - r * 0.6, wy - r - 0.9, r * 1.2, 0.5, SN);
      };
      wheel(297, G - 4.5, 4.5);
      wheel(316, G - 6, 6);
    }
    // gas lamps with wreaths
    for (const p of [60, 252]) {
      gasLamp(g, p, G - 40);
      g.strokeStyle = '#1f5a3c';
      g.lineWidth = 1.2;
      g.beginPath();
      g.arc(p + 2, G - 25, 2.2, 0, 7);
      g.stroke();
      for (let k = 0; k < 5; k++) {
        const an = k * 1.26;
        F(p + 1.7 + Math.cos(an) * 2.2, G - 25.3 + Math.sin(an) * 2.2, 0.6, 0.6, '#ff4a4a');
      }
      F(p + 1, G - 23, 2, 1, '#d8343a');
      F(p + 1.2, G - 22, 0.6, 1.4, '#d8343a');
      F(p + 2.2, G - 22, 0.6, 1.4, '#d8343a');
    }
  });
  yield;
  // the forecourt: small setts laid in segmental arcs behind a granite curb, snow along the curb
  // and in the joints, the ruts of the carriage, hoof prints between them, footprints and paws
  const gnd = layer(64, H - G, (g, w, h) => {
    const { F } = pen(g),
      sw = port ? 30 : h,
      cs = ['#5a566e', '#4e4a64', '#64607a', '#54506a', '#6a6680'];
    F(0, 0, w, sw, '#34304a');
    for (let r = 0; r * 2.2 + 3.5 < sw - 1; r++)
      for (let a = 0; a < w; a += 16)
        for (let k = 0.3; k < 16; k += 2) {
          const u = (k + 0.8 - 8) / 8,
            yy = 3.5 + r * 2.2 + (1 - u * u) * 1.8;
          if (yy > sw - 1.6) continue;
          F(a + k, yy, 1.6, 1.6, cs[(rnd() * 5) | 0]);
          F(a + k, yy, 1.6, 0.4, 'rgba(255,255,255,.08)');
          if (rnd() < 0.12) F(a + k + 0.3, yy + 1.6, 1, 0.4, 'rgba(232,236,255,.6)');
        }
    F(0, 0, w, 2.5, '#7a7490');
    F(0, 2.5, w, 0.5, '#2a2640');
    for (let i = 0; i < w; i += 8) F(i, 0, 0.5, 2.5, '#5a5672');
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.6) F(i, 0, 1, 1, SN);
      if (rnd() < 0.25) F(i, 1 + ((rnd() * 2) | 0), 1, 0.6, SN);
      if (rnd() < 0.08) F(i, 3 + rnd() * (sw - 5), 1, 0.6, 'rgba(232,236,255,.7)');
    }
    for (const ry of [8, sw - 7]) {
      F(0, ry - 0.6, w, 0.6, 'rgba(232,236,255,.35)');
      F(0, ry, w, 1, 'rgba(22,20,42,.5)');
    }
    for (let i = 0; i < 4; i++) {
      const hx = 6 + i * 16,
        hy = 10.5 + (i % 2) * 2;
      F(hx, hy, 1.6, 0.5, 'rgba(26,24,50,.55)');
      F(hx, hy, 0.5, 1.3, 'rgba(26,24,50,.55)');
      F(hx + 1.1, hy, 0.5, 1.3, 'rgba(26,24,50,.55)');
    }
    for (let i = 0; i < 3; i++) {
      F(14 + i * 20, 5 + (i % 2), 1.4, 0.8, 'rgba(40,40,80,.4)');
      F(14.2 + i * 20, 6 + (i % 2), 1, 0.6, 'rgba(40,40,80,.4)');
    }
    if (port) gndRoad(g, w, h, sw);
  });
  // the horse's breath (dNear), made once, not every frame
  const breathAt = [[258.6, G - 18.2]],
    breath = (sx, it) => {
      const a = (t * 0.5) % 1;
      if (a > 0.6) return;
      for (let i = 0; i < 2; i++) {
        const b = a + i * 0.12;
        x.globalAlpha = 0.35 * (1 - b / 0.72);
        x.fillStyle = '#d6dcf0';
        x.beginPath();
        x.ellipse(sx - b * 9, it[1] - b * 3, 0.8 + b * 3, 0.6 + b * 1.6, 0, 0, 7);
        x.fill();
      }
      x.globalAlpha = 1;
    };
  return {
    far,
    mid,
    near,
    gnd,
    blinks: bl,
    lamps: [60, 252],
    lampY: G - 40,
    // the horse's breath in the cold
    dNear: (off) => nearEach(off, 0.6, 384, breathAt, breath),
    wins,
    dyn,
    chim,
    walk: 7,
  };
}
