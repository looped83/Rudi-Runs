/*
 * Rudi Runs – zone 14/14 (ZN[13]): Teufelsberg – the Grunewald in snow under the moon: the old
 * listening station on the hill with its torn radar domes and graffiti, children sledging,
 * pines and birches, deer at the feeding rack, the frozen Teufelssee, owls in the pines and, far
 * off, the city with its two towers.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
// a Grunewald pine with its foot at by, h high: a tall straight trunk, grey-brown below and rusty
// red up where the bark peels, a few dead stubs, branches reaching up to the crown of flat needle
// clumps high on top, snow on every clump; dk the darker ones further back. Returns the lowest
// clump, where snow may slide off
function pineOnce(g, p, by, h, dk) {
  const { F } = pen(g),
    tw = h > 50 ? 2 : 1.5,
    ct = by - h,
    cbt = by - h * 0.7,
    cw = h * 0.45,
    n = 9 + ((rnd() * 4) | 0),
    cs = [];
  F(p, cbt, tw, by - cbt, dk ? '#3a2e3a' : '#4e4048');
  F(p, ct + 2, tw, cbt - ct - 2, dk ? '#5a3430' : '#8a4e34');
  F(p, ct + 2, 0.5, by - ct - 2, 'rgba(255,220,180,.16)');
  for (let y = cbt + 4; y < by - 6; y += 5 + rnd() * 6)
    F(rnd() < 0.5 ? p - 1.5 : p + tw, y, 1.5, 0.5, dk ? '#3a2e3a' : '#4e4048');
  // the clumps of the crown, an irregular umbrella widest a little below its top
  for (let i = 0; i < n; i++) {
    const cy = ct + 2.5 + rnd() * (cbt - ct - 3),
      f = (cy - ct) / (cbt - ct),
      spread = cw * (0.5 + 0.5 * Math.sin(Math.PI * Math.min(1, f * 1.4))),
      cx = p + tw / 2 + (rnd() - 0.5) * spread;
    cs.push([cx, cy, cw * (0.26 + rnd() * 0.22), 1.8 + rnd() * 1.6]);
  }
  cs.sort((u, v) => v[1] - u[1]);
  g.strokeStyle = dk ? '#4a2e2a' : '#6a4030';
  g.lineWidth = 0.6;
  g.beginPath();
  for (const [cx, cy] of cs) {
    g.moveTo(p + tw / 2, cy + 3);
    g.lineTo(cx, cy);
  }
  g.stroke();
  // lowest first, so that each clump above lies over the snow on the one below
  for (const [cx, cy, w, hh] of cs) {
    g.fillStyle = dk ? '#142a2a' : '#1c3a34';
    g.beginPath();
    g.ellipse(cx, cy, w / 2, hh, 0, 0, 7);
    g.fill();
    g.fillStyle = dk ? '#1e3632' : '#2a4a3e';
    g.beginPath();
    g.ellipse(cx - w * 0.1, cy - hh * 0.25, w * 0.34, hh * 0.55, 0, 0, 7);
    g.fill();
    g.fillStyle = SN;
    g.beginPath();
    g.ellipse(cx, cy - hh * 0.55, w * 0.38, hh * 0.45, 0, Math.PI, 0);
    g.fill();
  }
  const low = cs[0] || [p, ct];
  return low;
}
// a pine as above; one whose crown reaches over the layer's edge is drawn again a layer's width
// over with the same random numbers, so the crown runs on where the layer repeats
function pine(g, p, by, h, dk) {
  const s0 = seed,
    low = pineOnce(g, p, by, h, dk),
    lw = g.canvas.lw,
    r = h * 0.4;
  if (p < r || p > lw - r) {
    const s1 = seed;
    seed = s0;
    pineOnce(g, p < r ? p + lw : p - lw, by, h, dk);
    seed = s1;
  }
  return low;
}
// a birch: a white trunk with black marks and a dark foot, branches with drooping twigs, snow on
// the forks
function birch(g, p, h) {
  const { F } = pen(g);
  F(p, G - h, 1.5, h, '#e4e0d6');
  F(p + 1, G - h, 0.5, h, '#a8a4a0');
  for (let y = G - h + 2; y < G - 2; y += 1.5 + rnd() * 3)
    F(p + (rnd() < 0.5 ? 0 : 0.5), y, 0.5 + rnd(), 0.5, '#2a2430');
  F(p - 0.25, G - 4, 2, 4, '#5a5058');
  g.strokeStyle = '#3a3040';
  g.lineWidth = 0.5;
  for (let i = 0; i < 7; i++) {
    const y0 = G - h + rnd() * h * 0.55,
      d = i % 2 ? 1 : -1,
      L = 4 + rnd() * 6,
      ex = p + 0.75 + d * L,
      ey = y0 - L * 0.7;
    g.beginPath();
    g.moveTo(p + 0.75, y0);
    g.lineTo(ex, ey);
    for (let k = 0; k < 3; k++) {
      const q = 0.4 + k * 0.25,
        tx = p + 0.75 + d * L * q,
        ty = y0 - L * 0.7 * q;
      g.moveTo(tx, ty);
      g.lineTo(tx + d * 0.6, ty + 3 + rnd() * 2);
    }
    g.stroke();
    F(ex - 0.5, ey - 0.5, 1, 0.5, SN);
  }
  g.beginPath();
  g.moveTo(p + 0.75, G - h);
  g.lineTo(p + 0.25, G - h - 4);
  g.stroke();
}
// a radar dome sitting on a tower at by: the white sphere with its panels, shaded away from the
// moon, the fabric torn in places with strips hanging; returns the spot for its red light
function radome(g, cx, by, r) {
  const { F } = pen(g),
    cy = by - r * 0.75;
  g.fillStyle = '#aab0cc';
  g.beginPath();
  g.arc(cx, cy, r, 0, 7);
  g.fill();
  g.fillStyle = 'rgba(40,40,90,.3)';
  g.beginPath();
  g.arc(cx + r * 0.25, cy + r * 0.1, r * 0.85, -0.6, 2.2);
  g.fill();
  g.strokeStyle = 'rgba(120,124,170,.45)';
  g.lineWidth = 0.4;
  g.beginPath();
  for (let k = -1; k <= 1; k++) {
    g.moveTo(cx - r * Math.sqrt(1 - (k * 0.45) ** 2), cy + k * r * 0.45);
    g.lineTo(cx + r * Math.sqrt(1 - (k * 0.45) ** 2), cy + k * r * 0.45);
  }
  g.moveTo(cx - r * 0.4, cy - r * 0.9);
  g.lineTo(cx - r * 0.4, cy + r * 0.9);
  g.moveTo(cx + r * 0.4, cy - r * 0.9);
  g.lineTo(cx + r * 0.4, cy + r * 0.9);
  g.stroke();
  for (let i = 0; i < 3; i++) {
    const tx = cx - r * 0.6 + rnd() * r * 1.2,
      ty = cy + rnd() * r * 0.5;
    F(tx, ty, 1 + rnd() * 1.5, 1 + rnd(), '#2a2a50');
    F(tx + 0.3, ty + 0.6, 0.5, 1.5 + rnd() * 1.5, '#e8ecf8');
  }
  F(cx - r * 0.55, cy - r * 0.6, r * 0.3, r * 0.3, 'rgba(255,255,255,.35)');
  F(cx - r * 0.8, by - 1.5, r * 1.6, 1.5, '#5a5682');
  return [cx - 0.5, cy - r - 1.5];
}
// a roe deer in the snow facing f (1 right, -1 left), grazing (down) or looking up
function deer(F, px, f, down) {
  const fur = '#9a7a62',
    dk = '#6a5040',
    hx = f > 0 ? px + 2.4 : px - 3.4;
  F(px - 3, G - 6.5, 6, 3, fur);
  F(px - 3, G - 4.1, 6, 0.6, dk);
  for (const lx of [-2.5, -1.5, 1.5, 2.4]) F(px + lx, G - 4, 0.6, 4, dk);
  F(f > 0 ? px - 3.2 : px + 2.4, G - 6.3, 0.8, 1.6, '#e8e4dc');
  if (down) {
    F(hx, G - 5.6, 1, 3, fur);
    F(f > 0 ? hx + 0.4 : hx - 1, G - 3, 1.6, 1.2, fur);
    F(f > 0 ? hx + 0.2 : hx + 0.4, G - 4.4, 0.5, 1, dk);
  } else {
    F(hx, G - 9, 1, 3, fur);
    F(f > 0 ? hx + 0.4 : hx - 1.2, G - 10.2, 1.8, 1.4, fur);
    F(f > 0 ? hx + 1.8 : hx - 1.2, G - 9.6, 0.4, 0.4, '#1a1a1a');
    F(hx + 0.2, G - 11.2, 0.5, 1, dk);
    F(hx + 0.9, G - 11.4, 0.5, 1.2, dk);
  }
}

function* zTeufel(port) {
  const bl = [],
    dyn = [];
  const hh = Math.min(G * 0.42, 70),
    hy = (xx) => G - 4 - hh * Math.pow(Math.max(0, Math.sin(((xx - 120) / 400) * Math.PI)), 1.6);
  // far: the Teufelsberg, a long snowy hill with pines on its slopes and the lit sledging run,
  // the listening station on top – the long building covered in graffiti, the towers with their
  // torn radar domes, the big one on the high round tower, a mast, red lights; on both sides the
  // glow of the city far away, the Funkturm on the left and the TV tower on the right
  const far = layer(640, H, (g) => {
    const { F, P } = pen(g),
      gh = Math.min(G * 0.35, 56);
    for (const [c0, c1] of [
      [0, 150],
      [490, 640],
    ]) {
      const cg = g.createLinearGradient(0, G - gh, 0, G);
      cg.addColorStop(0, 'rgba(255,190,140,0)');
      cg.addColorStop(1, 'rgba(255,190,140,.22)');
      F(c0, G - gh, c1 - c0, gh, cg);
      for (let p = c0 + 4; p < c1 - 8; p += 9 + ((rnd() * 8) | 0)) {
        const bw = 5 + ((rnd() * 6) | 0),
          bh = Math.min(G * 0.16, 26) + rnd() * Math.min(G * 0.14, 22);
        F(p, G - bh, bw, bh, '#2a2c5e');
        for (let y = G - bh + 2; y < G - 2; y += 2.5)
          for (let q = p + 1; q < p + bw - 1; q += 2) if (rnd() < 0.25) F(q, y, 1, 1, '#e8c890');
      }
    }
    {
      const fx = 52,
        fh = Math.min(G * 0.44, 76) | 0,
        top = G - fh;
      g.strokeStyle = '#2c3266';
      g.lineWidth = 0.7;
      g.beginPath();
      g.moveTo(fx - 4, G);
      g.lineTo(fx - 0.8, top + 8);
      g.moveTo(fx + 4, G);
      g.lineTo(fx + 0.8, top + 8);
      for (let k = 0; k < 7; k++) {
        const y0 = G - (k * (fh - 8)) / 7,
          y1 = G - ((k + 1) * (fh - 8)) / 7,
          w0 = 4 - (3.2 * k) / 7,
          w1 = 4 - (3.2 * (k + 1)) / 7;
        g.moveTo(fx - w0, y0);
        g.lineTo(fx + w1, y1);
        g.moveTo(fx + w0, y0);
        g.lineTo(fx - w1, y1);
      }
      g.stroke();
      F(fx - 3.5, G - fh * 0.37, 7, 2, '#2c3266');
      F(fx - 3, G - fh * 0.37 + 0.6, 6, 0.8, '#e8c890');
      F(fx - 0.3, top, 0.6, 8, '#2c3266');
      bl.push([fx - 0.5, top - 1]);
    }
    {
      const tx = 590,
        th = Math.min(G * 0.62, 108) | 0,
        top = G - th,
        by = G - th * 0.56,
        r = Math.max(4, th * 0.05);
      P([tx - 2.5, G, tx - 1, by, tx + 1, by, tx + 2.5, G], '#2c3266');
      g.fillStyle = '#2c3266';
      g.beginPath();
      g.arc(tx, by - r * 0.6, r, 0, 7);
      g.fill();
      F(tx - r, by - r * 0.7, r * 2, 0.9, '#e8c890');
      F(tx - r * 0.5, by - r * 1.4, r, 0.5, 'rgba(255,255,255,.3)');
      F(tx - 0.6, top + 6, 1.2, by - r * 1.6 - top - 6, '#2c3266');
      for (let y = top; y < top + 6; y += 2)
        F(tx - 0.4, y, 0.8, 1, y % 4 < 2 ? '#d8343a' : '#e9e3d3');
      bl.push([tx - 0.5, top - 1]);
      bl.push([tx - 0.5, by - r * 1.6 - 1]);
    }
    // the hill, lighter up where the moon falls on its snow
    const hg = g.createLinearGradient(0, G - 4 - hh, 0, G);
    hg.addColorStop(0, '#4a5288');
    hg.addColorStop(1, '#262c56');
    g.fillStyle = hg;
    g.beginPath();
    g.moveTo(0, G);
    for (let xx = 0; xx <= 640; xx += 2) g.lineTo(xx, xx < 120 || xx > 520 ? G - 4 : hy(xx));
    g.lineTo(640, G);
    g.fill();
    // the sledging run down the left slope with its lamps and a few sledges on it
    const slope = (q) => [292 - q * 90, hy(292 - q * 90) + 2 + q * (G - 8 - hy(202))];
    for (let q = 0; q < 1; q += 0.01) {
      const [px, py] = slope(q);
      F(px - 1.5, py, 3, 1.5, 'rgba(210,218,244,.55)');
    }
    for (let q = 0.08; q < 1; q += 0.16) {
      const [px, py] = slope(q);
      F(px + 2.5, py - 2, 0.5, 2, '#1e2848');
      F(px + 2.3, py - 2.6, 1, 0.8, '#ffe2a0');
    }
    for (const q of [0.3, 0.55, 0.8]) {
      const [px, py] = slope(q);
      F(px - 0.5, py - 0.8, 1.5, 1.2, '#1a1a3a');
    }
    // pines on the slopes
    for (let i = 0; i < 190; i++) {
      const xx = 124 + rnd() * 392,
        sy = hy(xx);
      if (Math.abs(xx - 320) < 52 && sy < G - 30) continue;
      const yy = sy + 2 + rnd() * (G - 4 - sy),
        rq = (292 - xx) / 90;
      if (rq > -0.05 && rq < 1.05 && Math.abs(yy - slope(Math.min(1, Math.max(0, rq)))[1]) < 4)
        continue;
      P([xx - 1.2, yy + 2.5, xx, yy - 1, xx + 1.2, yy + 2.5], '#1e2848');
      F(xx - 0.4, yy - 0.8, 0.8, 0.6, '#b8c0e0');
    }
    g.fillStyle = '#c8cee8';
    for (let xx = 120; xx < 520; xx++) if (rnd() < 0.7) g.fillRect(xx, hy(xx), 1, 0.75);
    // the listening station
    {
      const tx = 320,
        ty = hy(320);
      F(tx - 50, ty - 1, 100, 3, '#4a5288');
      F(tx - 50, ty - 1.6, 100, 0.6, '#c8cee8');
      // the left tower and the right one with their domes
      F(tx - 37, ty - 24, 12, 24, '#433f6c');
      F(tx - 37, ty - 24, 1, 24, 'rgba(255,255,255,.1)');
      for (let y = ty - 21; y < ty - 12; y += 3) F(tx - 35, y, 8, 1, '#1a1a3a');
      F(tx + 18, ty - 30, 16, 30, '#433f6c');
      F(tx + 18, ty - 30, 1, 30, 'rgba(255,255,255,.1)');
      for (let y = ty - 27; y < ty - 12; y += 3)
        for (let q = tx + 20; q < tx + 32; q += 3)
          F(q, y, 1.5, 1.5, rnd() < 0.06 ? '#e0b060' : '#1a1a3a');
      // the round tower in the middle
      F(tx - 5, ty - 44, 10, 44, '#4a4672');
      F(tx - 5, ty - 44, 2, 44, 'rgba(255,255,255,.12)');
      F(tx + 3, ty - 44, 2, 44, 'rgba(0,0,0,.2)');
      for (let y = ty - 40; y < ty - 14; y += 5) F(tx - 3, y, 6, 0.5, 'rgba(0,0,0,.2)');
      F(tx - 6.5, ty - 45, 13, 1.5, '#5a5682');
      // the long building in front, its windows, the graffiti on its walls
      F(tx - 46, ty - 13, 92, 13, '#4a4672');
      F(tx - 47, ty - 14, 94, 1.2, '#5a5682');
      F(tx - 47, ty - 14.8, 94, 0.8, SN);
      for (let y = ty - 11; y < ty - 5; y += 3)
        for (let q = tx - 44; q < tx + 44; q += 3.5)
          F(q, y, 1.5, 1.5, rnd() < 0.05 ? '#e0b060' : rnd() < 0.15 ? '#2a2a50' : '#1a1a3a');
      for (let i = 0; i < 26; i++)
        F(
          tx - 45 + rnd() * 88,
          ty - 5 + rnd() * 3,
          1 + rnd() * 3.5,
          0.8 + rnd() * 1.6,
          ['#ff5fa2', '#5fd3ff', '#ffd25f', '#b6ff5f', '#ff8a3a', '#b48aff'][(rnd() * 6) | 0],
        );
      F(tx - 46, ty - 13, 92, 13, 'rgba(20,20,60,.18)');
      bl.push(radome(g, tx - 31, ty - 24, 5.5));
      bl.push(radome(g, tx + 26, ty - 30, 6.5));
      const top = radome(g, tx, ty - 45, 9.5);
      F(top[0] + 0.2, top[1] - 4, 0.6, 4, '#c9ccd6');
      bl.push([top[0], top[1] - 5]);
      // the mast and the fence round it all
      g.strokeStyle = '#3a3a6a';
      g.lineWidth = 0.5;
      g.beginPath();
      g.moveTo(tx + 42, ty);
      g.lineTo(tx + 43, ty - 34);
      g.lineTo(tx + 44, ty);
      for (let y = ty - 4; y > ty - 32; y -= 4) {
        g.moveTo(tx + 42 + (ty - y) * 0.03, y);
        g.lineTo(tx + 44 - (ty - y) * 0.03, y - 4);
      }
      g.stroke();
      bl.push([tx + 42.5, ty - 35]);
      for (let q = tx - 50; q < tx + 50; q += 4) F(q, ty - 4, 0.4, 4, '#3a3a6a');
      F(tx - 50, ty - 4, 100, 0.4, '#3a3a6a');
      F(tx - 50, ty - 2.4, 100, 0.4, '#3a3a6a');
    }
    for (let p = 0; p < 640; p += 4 + ((rnd() * 6) | 0)) {
      const th = 8 + rnd() * 10;
      P([p - 3, G, p + 0.5, G - th, p + 4, G], '#1a2440');
    }
    haze(g, 640);
  });
  yield;
  // mid: pines far back, the sledging hill with its tracks, children waiting on top and one
  // after the other riding down, straw bales at the end; the feeding rack with two deer, the
  // hunter's high seat, the frozen Teufelssee with reeds, a hole in the ice with ducks, the
  // moon on the ice and a jetty; birches round a bench; pines in front with owls in them
  const mid = layer(480, H, (g) => {
    const { F, P } = pen(g);
    for (let k = 0; k < 18; k++) {
      const p = (k * 27 + rnd() * 14) | 0;
      if (p > 280 && p < 380) continue;
      pine(g, p, G - 2, 30 + rnd() * 18, 1);
    }
    // the sledging hill
    {
      const x0 = 4,
        pk = 30,
        L = 110,
        hm = Math.min(G * 0.17, 28) | 0,
        sm = (f) => f * f * (3 - 2 * f),
        hs = (p) =>
          p < pk
            ? G - hm * sm(Math.max(0, (p - x0) / (pk - x0)))
            : G - hm * (1 - sm(Math.min(1, (p - pk) / L))),
        sg = g.createLinearGradient(0, G - hm, 0, G);
      sg.addColorStop(0, '#d4daf0');
      sg.addColorStop(1, '#8a92bc');
      g.fillStyle = sg;
      g.beginPath();
      g.moveTo(x0 - 2, G);
      for (let p = x0; p <= pk + L; p += 2) g.lineTo(p, hs(p));
      g.lineTo(pk + L + 2, G);
      g.fill();
      for (let p = pk + 3; p < pk + L; p++) {
        const y = hs(p);
        F(p, y + 1.6, 1, 0.4, '#a2aad4');
        F(p, y + 2.6, 1, 0.4, '#a2aad4');
        if (p % 3 === 0 && p < pk + L - 8) F(p, y + 4.5 + (p % 2), 0.8, 0.5, '#9aa2cc');
      }
      F(pk - 1, G - hm - 0.6, 3, 0.6, '#eef2ff');
      for (const [p, coat, hat] of [
        [pk - 6, '#d8343a', '#ffd25f'],
        [pk + 3, '#2a6ab8', '#e9e3d3'],
      ]) {
        const y = hs(p);
        F(p, y - 2.5, 0.6, 2.5, '#2a2a4a');
        F(p + 1, y - 2.5, 0.6, 2.5, '#2a2a4a');
        F(p - 0.2, y - 5, 2, 2.8, coat);
        F(p + 0.2, y - 6.2, 1.2, 1.2, '#e8b177');
        F(p + 0.1, y - 6.8, 1.4, 0.7, hat);
        F(p + 2.5, y - 1.2, 4, 0.8, '#8a5a3a');
        F(p + 2.5, y - 0.5, 4.5, 0.4, '#c9ccd6');
      }
      dyn.push(['sled', pk, G - hm, L + 16, hm, L]);
      for (const p of [pk + L + 18, pk + L + 24]) {
        F(p, G - 4, 5.5, 4, '#a08a58');
        F(p, G - 2.6, 5.5, 0.4, '#8a6a38');
        F(p + 2.6, G - 4, 0.4, 4, '#a8884a');
        F(p, G - 4.6, 5.5, 0.6, SN);
      }
    }
    // the feeding rack and two deer
    {
      const fx = 180;
      F(fx, G - 14, 1, 14, '#4a3028');
      F(fx + 18, G - 14, 1, 14, '#4a3028');
      F(fx + 1, G - 12, 17, 6, '#8a7848');
      for (let p = fx + 1.5; p < fx + 18; p += 1.5) F(p, G - 12, 0.5, 6, '#6a4a32');
      F(fx + 1, G - 5, 17, 2.5, '#5a3a2a');
      F(fx + 1, G - 5, 17, 0.5, '#7a5a3a');
      P([fx - 3, G - 13, fx + 9.5, G - 19, fx + 22, G - 13], '#3a2420');
      g.strokeStyle = SN;
      g.lineWidth = 0.9;
      g.beginPath();
      g.moveTo(fx - 3, G - 13.3);
      g.lineTo(fx + 9.5, G - 19.3);
      g.lineTo(fx + 22, G - 13.3);
      g.stroke();
      F(fx + 2, G - 1, 15, 1, '#8a7848');
    }
    deer(F, 174, 1, 1);
    deer(F, 207, -1, 0);
    // the high seat
    {
      const hx = 226,
        top = G - 36;
      g.strokeStyle = '#4a3028';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(hx, G);
      g.lineTo(hx + 3, top + 9);
      g.moveTo(hx + 14, G);
      g.lineTo(hx + 11, top + 9);
      g.moveTo(hx + 1, G - 6);
      g.lineTo(hx + 12, top + 16);
      g.moveTo(hx + 13, G - 6);
      g.lineTo(hx + 2, top + 16);
      g.stroke();
      g.lineWidth = 0.6;
      g.beginPath();
      g.moveTo(hx + 19, G);
      g.lineTo(hx + 12.5, top + 9);
      g.moveTo(hx + 21.5, G);
      g.lineTo(hx + 14.5, top + 9);
      for (let k = 1; k < 9; k++) {
        const q = k / 9;
        g.moveTo(hx + 19 - 6.5 * q, G - q * (G - top - 9));
        g.lineTo(hx + 21.5 - 7 * q, G - q * (G - top - 9));
      }
      g.stroke();
      F(hx, top + 9, 15, 1, '#4a3028');
      F(hx + 1, top, 12, 9, '#5a3a2a');
      for (let y = top + 1.5; y < top + 9; y += 1.5) F(hx + 1, y, 12, 0.4, '#4a3020');
      F(hx + 3, top + 2.5, 8, 2.5, '#14163a');
      P([hx - 1, top, hx + 15, top - 3, hx + 15, top - 1.5, hx - 1, top + 1.5], '#3a2420');
      P([hx - 1, top - 0.6, hx + 15, top - 3.6, hx + 15, top - 2.8, hx - 1, top + 0.2], SN);
    }
    // the frozen lake
    {
      const lx = 262,
        lw = 140,
        lc = lx + lw / 2;
      g.fillStyle = '#c8cee8';
      g.beginPath();
      g.ellipse(lc, G - 3.5, lw / 2 + 2, 6.5, 0, 0, 7);
      g.fill();
      g.fillStyle = '#7a86b8';
      g.beginPath();
      g.ellipse(lc, G - 3.5, lw / 2 - 2, 5, 0, 0, 7);
      g.fill();
      for (let i = 0; i < 18; i++)
        F(lx + 14 + rnd() * (lw - 28), G - 7 + rnd() * 6, 3 + rnd() * 7, 0.5, '#a8b4e0');
      g.strokeStyle = '#5a6698';
      g.lineWidth = 0.4;
      g.beginPath();
      for (let i = 0; i < 5; i++) {
        let px = lx + 25 + rnd() * (lw - 50),
          py = G - 6 + rnd() * 4;
        g.moveTo(px, py);
        for (let k = 0; k < 3; k++) {
          px += 2 + rnd() * 4;
          py += (rnd() - 0.5) * 2;
          g.lineTo(px, Math.min(G - 1.5, Math.max(G - 7.5, py)));
        }
      }
      g.stroke();
      for (let y = G - 8; y < G - 0.5; y += 1)
        F(lc + 22 - (G - y) * 0.6, y, 4 - (G - y) * 0.3, 0.6, 'rgba(255,250,220,.3)');
      g.fillStyle = '#2a3260';
      g.beginPath();
      g.ellipse(lx + 42, G - 3.5, 8, 1.8, 0, 0, 7);
      g.fill();
      F(lx + 37, G - 3.8, 6, 0.4, 'rgba(255,250,220,.3)');
      for (const [p, m] of [
        [lx + 33, 1],
        [lx + 48, 0],
      ]) {
        F(p, G - 5.5, 2.6, 1.3, m ? '#6a6450' : '#7a6a50');
        F(p + 2, G - 6.6, 1, 1, m ? '#2a6a4a' : '#7a6a50');
        F(p + 3, G - 6.2, 0.6, 0.4, '#e8c040');
        F(p - 0.4, G - 5.3, 0.6, 0.6, m ? '#e9e3d3' : '#5a4a3a');
      }
      for (const [r0, r1] of [
        [lx - 2, lx + 16],
        [lx + lw - 18, lx + lw + 2],
      ])
        for (let p = r0; p < r1; p += 0.9 + rnd() * 0.8) {
          const rh = 4 + rnd() * 6;
          F(p, G - rh, 0.4, rh, '#8a7a50');
          if (rnd() < 0.35) F(p - 0.3, G - rh - 1.2, 1, 1.6, '#5a3a2a');
          F(p - 0.1, G - rh - 0.4, 0.6, 0.4, SN);
        }
      for (let p = lx + lw - 34; p < lx + lw - 4; p += 6) F(p, G - 6, 1, 5.5, '#4a3028');
      F(lx + lw - 36, G - 6.5, 32, 1.5, '#6a4a32');
      F(lx + lw - 36, G - 7.1, 32, 0.6, SN);
    }
    // birches round a bench
    birch(g, 410, 40);
    birch(g, 421, 32);
    birch(g, 452, 44);
    F(428, G - 5, 14, 1.2, '#6a4a32');
    F(428, G - 8.6, 14, 1, '#6a4a32');
    F(429, G - 8, 1, 8, '#4a3028');
    F(440, G - 8, 1, 8, '#4a3028');
    F(428, G - 5.6, 14, 0.6, SN);
    F(428, G - 9.2, 14, 0.6, SN);
    // pines in front, owls in two of them
    for (const [p, h, owl] of [
      [146, 58, 1],
      [256, 52, 0],
      [470, 62, 1],
    ]) {
      pine(g, p, G, h, 0);
      if (owl) dyn.push(['eyes', p - 1, (G - h * 0.62) | 0]);
    }
  });
  // near: a birch, the board with the map of the Grunewald, the signpost to the hill, the lake
  // and the Drachenberg, big pines with a nest box, a log pile with its mark, a rose hip bush
  // with a robin, the fence along the path with a sledge leaning on it, a bench with a mitten
  // left behind; now and then snow slides off a branch
  let drop = [0, 0];
  yield;
  const near = layer(384, H, (g) => {
    const { F, P } = pen(g),
      W8 = '#4a3028';
    birch(g, 6, 44);
    for (const [p, h] of [
      [120, 66],
      [210, 72],
      [336, 60],
    ]) {
      const lo = pine(g, p, G, h, 0);
      if (p === 210) drop = lo;
    }
    F(117.5, G - 36, 5, 5, '#8a6a48');
    F(119.4, G - 34.6, 1.2, 1.2, '#1a1a2a');
    P([117, G - 36, 120, G - 38.5, 123, G - 36], '#5a3a2a');
    P([117, G - 36.4, 120, G - 38.9, 123, G - 36.4, 123, G - 36, 120, G - 38.3, 117, G - 36], SN);
    // the board with the map
    {
      const ix = 24;
      F(ix, G - 22, 1.5, 22, W8);
      F(ix + 30, G - 22, 1.5, 22, W8);
      F(ix + 1, G - 21, 30, 13, '#5a3a2a');
      F(ix + 2, G - 20.4, 28, 4.6, '#3a2a1e');
      pxText(g, 'GRUNEWALD', ix + 16 - txtW('GRUNEWALD', 0.75) / 2, G - 20, '#e9e3d3', 0.75);
      F(ix + 2.5, G - 15.5, 27, 7, '#d8d0b0');
      F(ix + 3, G - 15, 10, 4, '#7aa06a');
      F(ix + 16, G - 13, 12, 4, '#7aa06a');
      g.fillStyle = '#6a8ad0';
      g.beginPath();
      g.ellipse(ix + 20, G - 11.5, 3, 1.5, 0, 0, 7);
      g.fill();
      F(ix + 3, G - 10.5, 25, 0.4, '#8a6a48');
      F(ix + 13, G - 15, 0.4, 6, '#8a6a48');
      F(ix + 9, G - 12.6, 1.2, 1.2, '#d8343a');
      P([ix - 3, G - 21.5, ix + 16, G - 26.5, ix + 35, G - 21.5], '#3a2420');
      g.strokeStyle = SN;
      g.lineWidth = 0.9;
      g.beginPath();
      g.moveTo(ix - 3, G - 21.8);
      g.lineTo(ix + 16, G - 26.8);
      g.lineTo(ix + 35, G - 21.8);
      g.stroke();
    }
    // the signpost
    {
      const px = 96,
        sign = (y, right, txt) => {
          const w = txtW(txt, 0.75) + 4,
            a = right ? px - 1 : px + 2.5 - w;
          P(
            right
              ? [a, y, a + w, y, a + w + 2.5, y + 2.4, a + w, y + 4.8, a, y + 4.8]
              : [a, y, a + w, y, a + w, y + 4.8, a, y + 4.8, a - 2.5, y + 2.4],
            '#7a5a3a',
          );
          F(a, y + 4.4, w, 0.4, '#5a3a2a');
          pxText(g, txt, a + 2, y + 0.55, '#e9e3d3', 0.75);
          F(a, y - 0.6, w, 0.6, SN);
        };
      F(px, G - 28, 1.5, 28, W8);
      sign(G - 27, 1, 'TEUFELSBERG');
      sign(G - 21.5, 0, 'TEUFELSSEE');
      sign(G - 16, 1, 'DRACHENBERG');
      F(px - 0.25, G - 28.6, 2, 0.6, SN);
    }
    // the log pile
    {
      const lx = 146;
      g.lineWidth = 0.4;
      for (let r = 0; r < 4; r++)
        for (let i = 0; i < 6 - r; i++) {
          const cx = lx + r * 2.4 + i * 4.8,
            cy = G - 2.4 - r * 4.1;
          g.fillStyle = '#5a3e2c';
          g.beginPath();
          g.arc(cx, cy, 2.3, 0, 7);
          g.fill();
          g.fillStyle = '#c8a070';
          g.beginPath();
          g.arc(cx, cy, 1.6, 0, 7);
          g.fill();
          g.strokeStyle = '#a8804e';
          g.beginPath();
          g.arc(cx, cy, 0.9, 0, 7);
          g.stroke();
          if ((r + i) % 5 === 1) F(cx - 1, cy - 0.3, 2, 0.6, '#d8343a');
        }
      g.fillStyle = SN;
      g.beginPath();
      g.ellipse(lx + 12, G - 17.6, 6, 1.6, 0, Math.PI, 0);
      g.fill();
      for (let r = 0; r < 3; r++) F(lx + r * 2.4 + 26 - r * 4.8, G - 5 - r * 4.1, 2, 0.6, SN);
    }
    // the rose hip bush and the robin on it
    {
      const bx0 = 188;
      g.strokeStyle = '#4a2e2a';
      g.lineWidth = 0.5;
      g.beginPath();
      for (let i = 0; i < 12; i++) {
        const a = -Math.PI * (0.15 + 0.7 * (i / 11)),
          L = 6 + rnd() * 5;
        g.moveTo(bx0 + 7, G);
        g.quadraticCurveTo(
          bx0 + 7 + Math.cos(a) * L * 0.4,
          G - L * 0.6,
          bx0 + 7 + Math.cos(a) * L,
          G + Math.sin(a) * L,
        );
      }
      g.stroke();
      for (let i = 0; i < 18; i++) {
        const a = -Math.PI * (0.15 + 0.7 * rnd()),
          L = 3 + rnd() * 7;
        F(bx0 + 7 + Math.cos(a) * L, G + Math.sin(a) * L, 0.9, 0.9, '#d8343a');
      }
      for (let i = 0; i < 8; i++) F(bx0 + 1 + rnd() * 12, G - 6 - rnd() * 4, 1.2, 0.5, SN);
      const rx = bx0 + 9,
        ry = G - 11;
      F(rx, ry, 2.2, 1.6, '#7a6a5a');
      F(rx + 1.4, ry + 0.4, 1, 1.1, '#e86a3a');
      F(rx + 1.4, ry - 0.9, 1.1, 1.1, '#7a6a5a');
      F(rx + 1.6, ry - 0.5, 0.6, 0.6, '#e86a3a');
      F(rx + 2.1, ry - 0.7, 0.3, 0.3, '#1a1a1a');
      F(rx + 2.5, ry - 0.4, 0.5, 0.3, '#3a2a1e');
      F(rx - 1, ry + 0.4, 1.2, 0.6, '#5a4a3a');
      F(rx + 0.8, ry + 1.6, 0.3, 1, '#3a2a1e');
    }
    // the fence along the path, a sledge leaning on it
    {
      for (let p = 232; p < 320; p += 15) {
        F(p, G - 11, 2, 11, W8);
        F(p, G - 11, 0.6, 11, '#6a4a3a');
        F(p - 0.5, G - 11.6, 3, 0.8, SN);
      }
      for (const y of [G - 9, G - 5]) {
        F(230, y, 90, 1.6, '#5a3a2a');
        F(230, y, 90, 0.5, '#7a5a3a');
      }
      F(230, G - 9.6, 90, 0.7, SN);
      F(230, G - 5.6, 90, 0.5, SN);
      const sx0 = 268;
      g.strokeStyle = '#8a5a3a';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(sx0, G);
      g.lineTo(sx0 + 6, G - 16);
      g.quadraticCurveTo(sx0 + 7.5, G - 18.5, sx0 + 9, G - 16.5);
      g.moveTo(sx0 + 3, G);
      g.lineTo(sx0 + 9, G - 16);
      g.stroke();
      for (let k = 1; k < 5; k++) F(sx0 + k * 1.2 - 0.5, G - k * 3.2, 4.5, 1, '#b07a4a');
      g.strokeStyle = '#d8343a';
      g.lineWidth = 0.5;
      g.beginPath();
      g.moveTo(sx0 + 7.5, G - 17.5);
      g.quadraticCurveTo(sx0 + 12, G - 10, sx0 + 8, G - 3);
      g.stroke();
    }
    // the bench and a mitten left on it
    F(346, G - 6, 22, 2, '#6a4a32');
    F(346, G - 6, 22, 0.5, '#8a6a4a');
    F(346, G - 11, 22, 1.6, '#6a4a32');
    F(349, G - 11, 1.5, 11, W8);
    F(363, G - 11, 1.5, 11, W8);
    F(346, G - 6.8, 22, 0.8, SN);
    F(346, G - 11.6, 22, 0.6, SN);
    F(356, G - 7.6, 1.8, 1.2, '#d8343a');
    F(357.4, G - 8.2, 0.6, 0.8, '#d8343a');
  });
  yield;
  // the ground: the forest path under trodden snow, sand showing through, sledge tracks,
  // footprints and the trail of a boar, pine needles, cones and twigs; in portrait the snow
  // field below
  const gnd = layer(64, H - G, (g, w, h) => {
    const { F } = pen(g),
      sw = port ? 26 : h,
      pg = g.createLinearGradient(0, 0, 0, sw);
    pg.addColorStop(0, '#9aa2c8');
    pg.addColorStop(1, '#727aa4');
    F(0, 0, w, sw, pg);
    for (let i = 0; i < 18; i++)
      F((rnd() * w) | 0, 5 + rnd() * (sw - 9), 3 + rnd() * 6, 0.8 + rnd(), 'rgba(122,96,96,.35)');
    F(0, 4.5, w, 0.5, '#6a72a0');
    F(0, 6.8, w, 0.5, '#6a72a0');
    for (let p = 2; p < w; p += 8) {
      F(p, 9.5, 1, 1.4, '#666e98');
      F(p + 4, 11.2, 1, 1.4, '#666e98');
    }
    for (let p = 5; p < w; p += 13) {
      F(p, sw - 6, 0.6, 0.8, '#5a5070');
      F(p + 1, sw - 6, 0.6, 0.8, '#5a5070');
    }
    for (let i = 0; i < 30; i++) {
      const p = rnd() * w,
        y = 3 + rnd() * (sw - 5);
      F(p, y, 1.2, 0.3, '#2a4a3e');
    }
    for (let i = 0; i < 3; i++) {
      const p = 3 + rnd() * (w - 6),
        y = 3 + rnd() * (sw - 6);
      F(p, y, 1, 1.6, '#6a4a32');
      F(p + 0.2, y + 0.3, 0.6, 0.4, '#8a6a48');
    }
    for (let i = 0; i < 2; i++) F(rnd() * (w - 8), 3 + rnd() * (sw - 5), 5, 0.4, '#5a3a2a');
    F(0, 0, w, 1.5, '#eef2ff');
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.5) F(i, 1.5, 1, 1, SN);
      if (rnd() < 0.25) F(i, sw - 1 - ((rnd() * 2) | 0), 1, 1, '#c8cee8');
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
  // the snow sliding off the pine (dNear), made once, not every frame
  const dropAt = [drop],
    snowDrop = (sx, it) => {
      const u = (t * 0.13) % 1;
      if (u > 0.3) return;
      const v = u / 0.3;
      x.globalAlpha = 1 - v * 0.8;
      for (let i = 0; i < 7; i++)
        rect(
          sx - 2 + ((i * 1.7) % 4) + Math.sin(t * 3 + i) * v * 2,
          it[1] + v * (G - it[1]) * (0.4 + (i % 4) * 0.18),
          0.8,
          0.8,
          SN,
        );
      x.globalAlpha = 1;
    };
  return {
    far,
    mid,
    near,
    gnd,
    blinks: bl,
    lamps: [],
    dyn,
    walk: 3,
    // every few seconds the snow on the low branch of the big pine slides off and drifts down
    dNear: (off) => nearEach(off, 0.6, 384, dropAt, snowDrop),
  };
}
