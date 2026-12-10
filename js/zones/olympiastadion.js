/*
 * Rudi Runs – zone 13/14 (ZN[12]): Olympiastadion on a winter match night – the stone ring of
 * pillars under the floating roof and its floodlights, the crowd doing the wave, the Marathon
 * gate open on the pitch with the fire bowl, the gate towers with the Olympic rings and the bell tower
 * on the Maifeld.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
// one of the two square stone towers of the stadium's gate, h high at tx, lit from its foot:
// coursed stone, a tall recessed panel with slit windows, a wreath carved near the top, the
// cornice under snow
function gateTower(g, tx, w, h) {
  const { F } = pen(g),
    top = G - h,
    lg = g.createLinearGradient(0, G, 0, top);
  F(tx, top, w, h, '#9c92aa');
  for (let y = top + 3, r = 0; y < G - 4; y += 3, r++) {
    F(tx, y, w, 0.4, 'rgba(40,30,60,.22)');
    for (let p = tx + (r % 2 ? 3 : 0); p < tx + w; p += 6) F(p, y, 0.4, 3, 'rgba(40,30,60,.14)');
  }
  F(tx + 4, top + 16, w - 8, h - 30, '#7e7494');
  F(tx + 4, top + 16, w - 8, 0.8, 'rgba(0,0,0,.3)');
  F(tx + 4, top + 16, 0.6, h - 30, 'rgba(0,0,0,.2)');
  for (let y = top + 22; y < G - 20; y += 11) {
    F(tx + w / 2 - 1, y, 2, 6, '#16163a');
    F(tx + w / 2 - 1, y, 2, 0.6, '#5a5478');
  }
  g.strokeStyle = '#cfc6d8';
  g.lineWidth = 0.8;
  g.beginPath();
  g.arc(tx + w / 2, top + 9.5, 3, 0, 6.3);
  g.stroke();
  F(tx + w / 2 - 1.2, top + 12.3, 0.8, 1.8, '#cfc6d8');
  F(tx + w / 2 + 0.4, top + 12.3, 0.8, 1.8, '#cfc6d8');
  lg.addColorStop(0, 'rgba(255,214,150,.45)');
  lg.addColorStop(0.5, 'rgba(255,214,150,.08)');
  lg.addColorStop(1, 'rgba(255,214,150,0)');
  F(tx, top, w, h, lg);
  F(tx - 1, top, w + 2, 2.5, '#b4aac0');
  F(tx - 1, top + 2.5, w + 2, 0.5, 'rgba(0,0,0,.3)');
  F(tx - 1, top - 0.8, w + 2, 0.8, SN);
  F(tx - 1, G - 4, w + 2, 4, '#7a7090');
  F(tx - 1, G - 4, w + 2, 0.5, '#a69cb0');
  F(tx + w / 2 - 1, G - 4.6, 2, 0.6, '#fff1c0');
  bodyShade(g, tx, top, w, h);
}
// a fan on the way to the match, about 10 px tall with the feet at G: scarf and bobble hat in
// the club colour c; kind 1 carries a flag on a stick, kind 2 cheers with both arms up, kind 3
// has a child on the shoulders
function olyFan(F, px, c, coat, kind) {
  F(px, G - 3, 1, 3, '#1c1b3e');
  F(px + 1.5, G - 3, 1, 3, '#1c1b3e');
  F(px - 0.25, G - 7.5, 3, 4.75, coat);
  F(px - 0.25, G - 7.5, 3, 1, c);
  F(px + 1.75, G - 6.5, 0.75, 2.5, c);
  F(px + 1.75, G - 5.5, 0.75, 0.5, '#e9e3d3');
  F(px + 0.5, G - 9, 1.5, 1.5, '#e8b177');
  F(px + 0.25, G - 9.75, 2, 1, c);
  F(px + 1, G - 10.25, 0.5, 0.5, '#e9e3d3');
  if (kind === 1) {
    F(px + 2.75, G - 7, 0.75, 2, coat);
    F(px + 3.25, G - 14, 0.4, 8, '#c9ccd6');
    F(px + 3.65, G - 14, 4, 1.25, c);
    F(px + 3.65, G - 12.75, 4, 1.25, '#e9e3d3');
  } else if (kind === 2) {
    F(px - 0.75, G - 10.5, 0.75, 3.5, coat);
    F(px + 2.75, G - 10.5, 0.75, 3.5, coat);
  } else if (kind === 3) {
    F(px - 0.25, G - 10.75, 0.5, 1.5, '#1c1b3e');
    F(px + 2.25, G - 10.75, 0.5, 1.5, '#1c1b3e');
    F(px + 0.25, G - 12.5, 2, 2.5, c);
    F(px + 0.6, G - 13.75, 1.25, 1.25, '#e8b177');
    F(px + 0.4, G - 14.25, 1.6, 0.6, '#e9e3d3');
  }
}
// a bronze athlete on a stone plinth before the stadium, lit from below; pose 0 throws the
// discus, pose 1 holds up a wreath
function olyStatue(g, F, P, px, pose) {
  const B = '#4e6058',
    L = '#9ab8a8',
    ug = g.createLinearGradient(0, G - 11, 0, G - 26);
  F(px - 4.5, G - 10, 9, 10, '#a89e8c');
  F(px - 4.5, G - 10, 1, 10, '#c8bea8');
  F(px + 3.5, G - 10, 1, 10, 'rgba(0,0,0,.25)');
  F(px - 5, G - 11, 10, 1.2, '#c8bea8');
  F(px - 5, G - 11.8, 10, 0.8, SN);
  F(px - 2, G - 7, 4, 2.5, '#6a6050');
  F(px - 1.5, G - 6.3, 3, 0.4, '#c9a860');
  F(px - 1.5, G - 5.4, 2, 0.4, '#c9a860');
  P([px - 2.4, G - 11, px - 1.2, G - 11, px - 0.2, G - 15.5, px - 1.4, G - 15.5], B);
  P([px + 1.2, G - 11, px + 2.4, G - 11, px + 1.4, G - 15.5, px + 0.2, G - 15.5], B);
  F(px - 1.5, G - 19.5, 3, 4.2, B);
  F(px - 1, G - 21.5, 2, 2, B);
  if (pose) {
    P([px - 1.5, G - 19, px - 2.6, G - 15.6, px - 2, G - 15.4, px - 0.9, G - 18.2], B);
    F(px + 1.4, G - 24.5, 0.9, 5.2, B);
    g.strokeStyle = '#c9a860';
    g.lineWidth = 0.6;
    g.beginPath();
    g.arc(px + 1.85, G - 26, 1.4, 0, 6.3);
    g.stroke();
  } else {
    P([px + 1.5, G - 19.2, px + 5.6, G - 17.2, px + 5.4, G - 16.4, px + 1.5, G - 18.2], B);
    F(px + 5, G - 17.8, 1.6, 1.6, '#7a9488');
    P([px - 1.5, G - 19.2, px - 4.6, G - 20.8, px - 4.4, G - 20, px - 1.5, G - 18.2], B);
  }
  F(px - 1.5, G - 19.5, 0.5, 4.2, L);
  F(px - 1, G - 21.5, 0.5, 2, L);
  F(px - 2.2, G - 12.5, 0.5, 1.5, L);
  F(px - 1, G - 21.9, 2, 0.5, SN);
  F(px - 1.5, G - 19.8, 3, 0.4, SN);
  ug.addColorStop(0, 'rgba(255,214,150,.35)');
  ug.addColorStop(1, 'rgba(255,214,150,0)');
  F(px - 5, G - 27, 11, 16, ug);
}

function* zOlymp(port) {
  const bl = [],
    dyn = [],
    neon = [];
  // far: the low city, the pines of the Grunewald, the Funkturm far off with a red light on its
  // mast and the bell tower on the Maifeld, lit from its foot: its belfry lit warm with the bell
  // in the middle opening, a red light on its flagpole
  const far = layer(640, H, (g) => {
    const { F, P } = pen(g);
    skyline(g, 640, G, G * 0.06, G * 0.18, FC);
    for (let p = -2; p < 640; p += 3 + ((rnd() * 3) | 0)) {
      const th = 7 + Math.sin(p * 0.06) * 3 + rnd() * 6;
      P([p - 2.5, G, p + 0.5, G - th, p + 3.5, G], '#1e2a4e');
    }
    {
      const fx = 92,
        fh = Math.min(G * 0.74, 128) | 0,
        top = G - fh,
        n = 9,
        span = fh - 12,
        ry = (G - fh * 0.37) | 0;
      g.strokeStyle = '#2c3266';
      g.lineWidth = 0.8;
      g.beginPath();
      g.moveTo(fx - 6, G);
      g.lineTo(fx - 1, top + 12);
      g.moveTo(fx + 6, G);
      g.lineTo(fx + 1, top + 12);
      for (let k = 0; k < n; k++) {
        const y0 = G - (k * span) / n,
          y1 = G - ((k + 1) * span) / n,
          w0 = 6 - (5 * k) / n,
          w1 = 6 - (5 * (k + 1)) / n;
        g.moveTo(fx - w0, y0);
        g.lineTo(fx + w1, y1);
        g.moveTo(fx + w0, y0);
        g.lineTo(fx - w1, y1);
      }
      g.stroke();
      F(fx - 5, ry, 10, 3, '#2c3266');
      F(fx - 4.5, ry + 1, 9, 1, '#e8c890');
      F(fx - 2.5, top + 12, 5, 2, '#2c3266');
      F(fx - 2, top + 12.5, 4, 0.75, '#e8c890');
      F(fx - 0.4, top, 0.8, 12, '#2c3266');
      bl.push([fx - 0.5, top - 1]);
    }
    {
      const tx = 470,
        tw = 12,
        th = Math.min(G * 0.7, 120) | 0,
        top = G - th,
        ug = g.createLinearGradient(0, top, 0, G);
      F(tx, top, tw, th, '#3c3872');
      ug.addColorStop(0, 'rgba(255,226,180,.04)');
      ug.addColorStop(1, 'rgba(255,226,180,.3)');
      F(tx, top, tw, th, ug);
      F(tx, top, 1, th, 'rgba(255,255,255,.12)');
      F(tx + tw - 3, top, 3, th, 'rgba(0,0,0,.22)');
      for (let y = top + 24; y < G - 8; y += 12)
        F(tx + 5, y, 2, 4, rnd() < 0.5 ? '#e0b060' : '#1c1c48');
      F(tx + 1, top + 3, tw - 2, 15, '#16163c');
      for (let k = 0; k < 3; k++) F(tx + 1.8 + k * 3.2, top + 4, 2.2, 13, '#e8b060');
      P([tx + 5.1, top + 9, tx + 6.9, top + 9, tx + 7.6, top + 13, tx + 4.4, top + 13], '#6a4a2a');
      F(tx + 5.6, top + 8, 0.8, 1, '#6a4a2a');
      F(tx, top + 17.5, tw, 1, '#4a4680');
      F(tx - 1, top, tw + 2, 2.5, '#4a4680');
      F(tx - 1, top - 0.8, tw + 2, 0.8, SN);
      F(tx + tw / 2 - 0.3, top - 11, 0.6, 11, '#c9ccd6');
      bl.push([tx + tw / 2 - 0.5, top - 12]);
    }
    haze(g, 640);
  });
  yield;
  // mid: the stadium – the far stands seen above the roof, full of fans (they do the wave, flags
  // wave, cameras flash) with the screen under the far roof; the near roof floating over the
  // ring with its floodlights, the fans on the top rows against the light; the colonnade of
  // stone pillars lit from below, the gallery above, the numbered gates below; the Marathon
  // gate open on the pitch with the fire bowl on its pier; two bronze athletes on plinths; the
  // ticket office; the gate towers with the Olympic rings, flags and red lights; fans on their way
  const mid = layer(480, H, (g) => {
    const { F, P } = pen(g),
      sx = 12,
      sw = 336,
      cx = sx + sw / 2,
      sh = Math.min(G * 0.34, 54) | 0,
      wt = G - sh,
      rf = wt - 10,
      ah = 22,
      arc = (p) => rf - ah * 4 * ((p - sx) / sw) * (1 - (p - sx) / sw),
      bowl = (c) => {
        g.fillStyle = c;
        g.beginPath();
        g.moveTo(sx, rf + 1);
        for (let p = sx; p <= sx + sw; p += 3) g.lineTo(p, arc(p));
        g.lineTo(sx + sw, rf + 1);
        g.fill();
      },
      mx = sx + 222,
      mw = 33,
      // the crowd: mostly dark winter coats, the home colours blue and white, a few red and
      // yellow among them
      crowd = [
        '#34345c',
        '#34345c',
        '#3e3e68',
        '#3e3e68',
        '#4a4a74',
        '#2f5a9e',
        '#2f5a9e',
        '#3a6ab0',
        '#cfcabe',
        '#b8b4aa',
        '#a8343a',
        '#d8b050',
      ],
      fan = () => crowd[(rnd() * 12) | 0],
      // the crowd's thousands of dots, gathered by colour and filled one colour at a time
      dots = new Map(),
      dot = (p, y, w, h, c) => {
        if (!dots.has(c)) dots.set(c, []);
        dots.get(c).push(p, y, w, h);
      },
      flush = () => {
        for (const [c, a] of dots) {
          g.fillStyle = c;
          g.beginPath();
          for (let i = 0; i < a.length; i += 4) g.rect(a[i], a[i + 1], a[i + 2], a[i + 3]);
          g.fill();
        }
        dots.clear();
      },
      lg = g.createRadialGradient(cx, rf - ah, 8, cx, rf - ah, sw * 0.62);
    lg.addColorStop(0, 'rgba(225,236,255,.36)');
    lg.addColorStop(0.45, 'rgba(225,236,255,.1)');
    lg.addColorStop(1, 'rgba(225,236,255,0)');
    F(sx - 50, rf - ah - sw * 0.62, sw + 100, sw * 0.62 + ah + 12, lg);
    // the far stands: rows of fans and blue seats, the stairs of the aisles, the walkway
    // between the two tiers
    bowl('#28305e');
    const walk = [];
    for (let p = sx + 3; p < sx + sw - 3; p++) {
      const top = arc(p) + 3,
        wy = (top + (rf - top) * 0.45) | 0,
        aisle = (p - sx) % 28 < 1;
      for (let y = top, r = 0; y < rf; y += 1.25, r++)
        dot(
          p,
          y,
          1,
          0.75,
          aisle ? '#7a7ca0' : rnd() < 0.14 ? (r % 2 ? '#34407a' : '#3a4a8a') : fan(),
        );
      if (rf - top > 6) walk.push(p, wy);
    }
    flush();
    for (let i = 0; i < walk.length; i += 2) dot(walk[i], walk[i + 1], 1, 0.8, '#5a5c88');
    flush();
    const sg = g.createLinearGradient(0, rf - ah, 0, rf);
    sg.addColorStop(0, 'rgba(14,14,44,.5)');
    sg.addColorStop(1, 'rgba(14,14,44,0)');
    bowl(sg);
    for (const [p, cs] of [
      [sx + 58, ['#2a6ab8', '#e9e3d3', '#2a6ab8']],
      [sx + 120, ['#d8343a', '#e9e3d3', '#d8343a']],
      [sx + 286, ['#2a6ab8', '#ffd25f', '#2a6ab8']],
    ]) {
      const fy = arc(p) + 4;
      F(p, fy, 0.5, rf - fy, '#c9ccd6');
      dyn.push(['flag', p, fy, 0, cs]);
    }
    // the far roof and its floodlights
    for (let p = sx - 2; p <= sx + sw + 2; p++) {
      const y = arc(Math.min(Math.max(p, sx), sx + sw));
      F(p, y - 1.5, 1, 3, '#1a1a3d');
      F(p, y + 1.5, 1, 0.75, '#c9ccd6');
      F(p, y - 2.2, 1, 0.7, SN);
    }
    for (let p = sx + 6; p < sx + sw - 4; p += 6) {
      const y = arc(p);
      F(p - 1, y + 2.25, 4, 1.5, 'rgba(240,248,255,.25)');
      F(p, y + 1.5, 2, 0.75, '#ffffff');
    }
    // the screen hanging under it
    const vw = 44,
      vy = arc(cx) + 3;
    F(cx - 12, vy - 2, 0.5, 2, '#3a3a6a');
    F(cx + 12, vy - 2, 0.5, 2, '#3a3a6a');
    F(cx - vw / 2 - 1, vy - 0.5, vw + 2, 12.5, '#0c0d22');
    F(cx - vw / 2, vy + 0.5, vw, 10.5, '#151b40');
    pxText(
      g,
      'RUDI 1:0',
      cx - txtW('RUDI 1:0', 1) / 2,
      vy + 1.75,
      '#ffd25f',
      1,
      'rgba(255,210,95,.22)',
    );
    pxText(g, "89'", cx - txtW("89'", 0.5) / 2, vy + 8, '#8ad8ff', 0.5);
    dyn.push(['ola', sx, rf, sw, ah, vw / 2 + 2, vy + 12]);
    // the light inside the ring between the near roof and the colonnade, the fans on the top rows
    // against it, now and then a scarf held up
    const ig = g.createLinearGradient(0, rf + 3, 0, wt);
    ig.addColorStop(0, 'rgba(236,242,255,.85)');
    ig.addColorStop(1, 'rgba(170,180,230,.6)');
    F(sx, rf + 3, sw, wt - rf - 3, ig);
    for (let p = sx + 1; p < sx + sw - 1; p += 1.2 + rnd() * 0.8) {
      const hy = wt - 2.4 - rnd() * 1.2;
      F(p, hy, 1, wt - hy, '#1e1d44');
      if (rnd() < 0.12) F(p - 1, hy - 1.6, 3, 0.75, '#1e1d44');
    }
    // the near roof, open over the Marathon gate, its floodlights and slim columns
    for (const [a, b] of [
      [sx - 4, mx - 2],
      [mx + mw + 9, sx + sw + 4],
    ]) {
      F(a, rf, b - a, 2.5, '#1c1c42');
      F(a, rf + 2.5, b - a, 1, '#dfe6f4');
      snowLine(g, a, rf - 0.8, b - a);
      for (let p = a + 3; p < b - 3; p += 7) {
        F(p - 1, rf + 3.5, 4, 1.5, 'rgba(240,248,255,.25)');
        F(p, rf + 2.5, 2, 1, '#ffffff');
      }
      for (let p = a + 10; p < b - 2; p += 26) F(p, rf + 3.5, 0.75, wt - rf - 3.5, '#34345e');
    }
    // the colonnade: behind the pillars the gallery, lit warm with someone at the railing now
    // and then, and the gates below with their numbers, open and lit with the stairs inside or
    // shut behind a grille
    const gy = wt + 5 + (((sh - 8) * 0.45) | 0),
      pl = G - 3 - wt - 5,
      lt = g.createLinearGradient(0, G - 3, 0, wt + 5);
    lt.addColorStop(0, 'rgba(255,214,150,.5)');
    lt.addColorStop(0.55, 'rgba(255,214,150,.1)');
    lt.addColorStop(1, 'rgba(255,214,150,0)');
    F(sx, wt + 5, sw, pl, '#26244c');
    for (let p = sx + 2; p < sx + sw - 6; p += 11) {
      const b0 = p + 5.5;
      if (rnd() < 0.6) {
        F(b0, wt + 5, 5.5, gy - wt - 5, '#e8b878');
        F(b0, wt + 5, 5.5, 1, '#fff1c0');
        F(b0 + 2.25, wt + 6, 1, 0.75, '#ffffff');
        if (rnd() < 0.5) {
          const hx = b0 + 0.5 + rnd() * 3.5;
          F(hx, gy - 4.5, 1.5, 4.5, '#2a2448');
          F(hx + 0.25, gy - 6, 1, 1.25, '#2a2448');
        }
      } else F(b0, wt + 5, 5.5, gy - wt - 5, '#34346a');
      F(b0, gy - 2, 5.5, 0.4, '#8a8070');
      if (rnd() < 0.45) {
        F(b0, gy + 2, 5.5, G - 5 - gy, '#f0c888');
        for (let s = 0; s < 4; s++)
          F(b0 + s * 1.4, G - 4.6 - s * 1.7, 5.5 - s * 1.4, 0.5, '#b88a5a');
        if (rnd() < 0.5) {
          F(b0 + 2, G - 9.5, 1.5, 4.5, '#2a2448');
          F(b0 + 2.25, G - 10.8, 1, 1.25, '#2a2448');
        }
      } else {
        F(b0, gy + 2, 5.5, G - 5 - gy, '#1a1a38');
        for (let k = 0.75; k < 5.5; k += 1.1) F(b0 + k, gy + 2, 0.4, G - 5 - gy, '#3a3a5e');
      }
      F(b0 + 1.5, gy + 2.6, 2.5, 1.8, '#2a5ab8');
      F(b0 + 2.5, gy + 3, 0.5, 1, '#e8ecff');
    }
    F(sx, gy, sw, 2, '#a89e8a');
    F(sx, gy + 2, sw, 0.5, 'rgba(0,0,0,.3)');
    for (let p = sx + 2; p < sx + sw - 6; p += 11) {
      F(p, wt + 5, 5.5, pl, '#c4baa4');
      F(p, wt + 5, 1, pl, '#ddd4c0');
      F(p + 4.5, wt + 5, 1, pl, '#968b78');
      for (let y = wt + 9; y < G - 4; y += 4.5) F(p, y, 5.5, 0.4, 'rgba(60,50,40,.18)');
      F(p, wt + 5, 5.5, pl, lt);
      F(p - 0.5, wt + 5, 6.5, 1.2, '#d6cdb6');
      F(p - 0.5, G - 4.5, 6.5, 1.5, '#a89e88');
      F(p + 2, G - 3.6, 1.5, 0.6, '#fff1c0');
    }
    F(sx, wt, sw, 5, '#bcb29e');
    F(sx, wt, sw, 0.8, '#d8cfb8');
    F(sx, wt + 3.2, sw, 0.5, '#8a8070');
    for (let p = sx; p < sx + sw; p += 2) F(p, wt + 3.9, 1, 0.8, '#9a9080');
    F(sx, wt + 5, sw, 0.6, 'rgba(0,0,0,.35)');
    F(sx, wt - 0.6, sw, 0.6, SN);
    F(sx, G - 3, sw, 3, '#7c7290');
    F(sx, G - 3, sw, 0.5, '#a69cb0');
    bodyShade(g, sx, wt, sw, sh);
    // the Marathon gate: through it the far stands, the boards, the blue track and the pitch
    // with the players, the lower stands in front; its two piers, the fire bowl on the right one
    {
      const a = mx,
        b = mx + mw,
        fx = b + 2.5,
        fy = wt - 7,
        fg = g.createRadialGradient(fx, fy, 1, fx, fy, 16);
      F(a, rf, mw, wt + 14 - rf, '#28305e');
      for (let p = a; p < b; p++)
        for (let y = rf + 0.5; y < wt + 13.5; y += 1.25)
          dot(p, y, 1, 0.9, rnd() < 0.15 ? '#3a4a8a' : fan());
      flush();
      F(a, wt + 13.5, mw, 3, '#0e0e2a');
      dyn.push(['led', a, wt + 14, mw, 2]);
      F(a, wt + 16.5, mw, 4.5, '#2f5fb0');
      for (let y = wt + 17.6; y < wt + 21; y += 1.1) F(a, y, mw, 0.3, 'rgba(232,236,255,.55)');
      for (let y = wt + 21, k = 0; y < G - 7; y += 2.5, k++)
        F(a, y, mw, 2.5, k % 2 ? '#2f8a42' : '#3a9a4c');
      F(a, wt + 22.5, mw, 0.5, '#f0f4ff');
      for (const [p, y, c] of [
        [a + 6, wt + 26, '#2a6ab8'],
        [a + 13, wt + 24, '#d8343a'],
        [a + 20, wt + 27, '#2a6ab8'],
        [a + 26, wt + 25, '#d8343a'],
      ]) {
        F(p, y, 1, 2, c);
        F(p, y + 2, 1, 1, '#1a1a2a');
        F(p + 0.1, y - 0.9, 0.8, 0.9, '#e8b177');
      }
      F(a + 16.5, wt + 28, 0.8, 0.8, '#ffffff');
      F(a, wt + 16.5, mw, G - 7 - wt - 16.5, 'rgba(255,255,255,.07)');
      for (let y = G - 7, k = 0; y < G; y += 1.75, k++) {
        F(a, y, mw, 1.75, k % 2 ? '#56546e' : '#4a4864');
        for (let p = a + rnd() * 2; p < b - 1; p += 1.5 + rnd() * 1.5)
          F(p, y - 0.75, 1, 1, '#1e1d44');
      }
      F(a - 3, wt - 1, 3.5, sh + 1, '#bcb29e');
      F(a - 3, wt - 1, 1, sh + 1, '#d8cfb8');
      F(a, wt - 1, 0.5, sh + 1, 'rgba(0,0,0,.3)');
      F(b - 0.5, wt - 2, 6, sh + 2, '#bcb29e');
      F(b - 0.5, wt - 2, 0.6, sh + 2, 'rgba(0,0,0,.3)');
      F(b + 4.5, wt - 2, 1, sh + 2, 'rgba(0,0,0,.2)');
      for (let y = wt + 2; y < G - 2; y += 4.5) {
        F(a - 3, y, 3.5, 0.4, 'rgba(60,50,40,.2)');
        F(b - 0.5, y, 6, 0.4, 'rgba(60,50,40,.2)');
      }
      F(a - 3, wt - 1, 3.5, sh + 1, lt);
      F(b - 0.5, wt - 2, 6, sh + 2, lt);
      F(a - 3.5, wt - 1.6, 4.5, 0.6, SN);
      F(b - 1, wt - 2.6, 7, 0.6, SN);
      fg.addColorStop(0, 'rgba(255,170,80,.4)');
      fg.addColorStop(1, 'rgba(255,170,80,0)');
      F(fx - 16, fy - 16, 32, 32, fg);
      F(fx - 1, fy + 3, 2, 3, '#5a4a3a');
      F(fx - 2.5, fy + 5, 5, 1, '#6a5a4a');
      P([fx - 5, fy, fx + 5, fy, fx + 3, fy + 3, fx - 3, fy + 3], '#8a6a3a');
      F(fx - 5, fy, 10, 0.6, '#d8b070');
      F(fx - 3, fy + 2.4, 6, 0.6, '#5a4a2a');
      dyn.push(['fire', fx, fy]);
    }
    olyStatue(g, F, P, sx + 64, 0);
    olyStatue(g, F, P, sx + 300, 1);
    // the ticket office with its two hatches lit and its sign
    {
      const kx = 352;
      F(kx, G - 15, 18, 15, '#4a4470');
      F(kx, G - 15, 18, 1, '#5a5480');
      for (const hx of [kx + 2, kx + 10]) {
        F(hx, G - 11, 6, 5, '#ffd9a0');
        F(hx + 2, G - 9.5, 2, 3.5, '#3a2a40');
        F(hx + 2.25, G - 10.75, 1.5, 1.25, '#e8b177');
        F(hx - 0.5, G - 6, 7, 0.8, '#8a8cab');
      }
      F(kx - 1, G - 16.5, 20, 1.5, '#2a2850');
      F(kx - 1, G - 17.2, 20, 0.7, SN);
      F(kx + 4, G - 18, 0.5, 1.5, '#3a3a5e');
      F(kx + 13.5, G - 18, 0.5, 1.5, '#3a3a5e');
      F(kx + 1, G - 23, 16, 5, '#14163a');
      pxText(
        g,
        'KASSE',
        kx + 9 - txtW('KASSE', 0.75) / 2,
        G - 21.6,
        '#7ae8ff',
        0.75,
        'rgba(122,232,255,.25)',
      );
      neon.push([kx + 1.5, G - 22.5, 15, 4]);
      bodyShade(g, kx, G - 15, 18, 15);
    }
    // the gate: two towers, the Olympic rings on cables between them in two spotlights, the
    // gates below; flags and red lights on the towers' masts
    {
      const gx = 378,
        tw = 18,
        gap = 36,
        gh = Math.min(G * 0.58, 96) | 0,
        top = G - gh,
        g2 = gx + tw + gap,
        by = top + 12;
      for (const [lx, d] of [
        [gx + tw + 2, 1],
        [g2 - 2, -1],
      ])
        P([lx, G - 1, lx + d * 4, by + 2, lx + d * 16, by + 12], 'rgba(255,240,200,.1)');
      gateTower(g, gx, tw, gh);
      gateTower(g, g2, tw, gh);
      g.strokeStyle = '#5a5c7a';
      g.lineWidth = 0.4;
      g.beginPath();
      g.moveTo(gx + tw, top + 4);
      g.lineTo(gx + tw + 4, by);
      g.moveTo(g2, top + 4);
      g.lineTo(g2 - 4, by);
      g.stroke();
      // the Olympic rings hung on cables between the towers, as on the real gate: blue, black
      // and red above, yellow and green below, interlaced; a soft glow from the spotlights
      {
        const rcx = gx + tw + gap / 2,
          rr = 5,
          rcy = by + 6,
          RG = [
            [-2.25, 0, '#1f6fd0'],
            [0, 0, '#2a2a34'],
            [2.25, 0, '#e0303a'],
            [-1.125, 1, '#f2b81c'],
            [1.125, 1, '#1f9a4a'],
          ],
          ring = (k, a0, a1) => {
            const [dx, dy, c] = RG[k];
            g.strokeStyle = c;
            g.lineWidth = 1;
            g.beginPath();
            g.arc(rcx + dx * rr, rcy + dy * rr, rr, a0, a1);
            g.stroke();
          },
          gl = g.createRadialGradient(rcx, rcy + 2, 1, rcx, rcy + 2, 18);
        gl.addColorStop(0, 'rgba(255,240,200,.18)');
        gl.addColorStop(1, 'rgba(255,240,200,0)');
        g.fillStyle = gl;
        g.fillRect(rcx - 18, rcy - 16, 36, 36);
        g.strokeStyle = '#5a5c7a';
        g.lineWidth = 0.4;
        g.beginPath();
        g.moveTo(gx + tw + 4, by);
        g.lineTo(rcx - 2.25 * rr, rcy - rr);
        g.moveTo(g2 - 4, by);
        g.lineTo(rcx + 2.25 * rr, rcy - rr);
        g.stroke();
        // lower rings first, then the upper ones, then the lower rings' arcs that pass in front
        ring(3, 0, 7);
        ring(4, 0, 7);
        for (let k = 0; k < 3; k++) ring(k, 0, 7);
        g.lineWidth = 0.5;
        g.strokeStyle = 'rgba(232,236,255,.35)';
        g.beginPath();
        g.arc(rcx, rcy, rr + 0.5, Math.PI * 1.1, Math.PI * 1.6);
        g.stroke();
        ring(3, -0.9, -0.2);
        ring(4, -0.9, -0.2);
        for (const k of [0, 1, 2]) F(rcx + RG[k][0] * rr - 1.5, rcy - rr - 0.9, 3, 0.4, SN);
      }
      for (let p = gx + tw; p < g2; p += 1.5)
        if (Math.abs(p - gx - tw - gap / 2) > 5) F(p, G - 10, 0.4, 10, '#4a4c6a');
      F(gx + tw, G - 10, 13, 0.8, '#5a5c7a');
      F(g2 - 13, G - 10, 13, 0.8, '#5a5c7a');
      F(gx + tw, G - 10.6, 13, 0.6, SN);
      F(g2 - 13, G - 10.6, 13, 0.6, SN);
      for (const [p, cs] of [
        [gx + tw / 2, ['#d8343a', '#e9e3d3', '#d8343a']],
        [g2 + tw / 2, ['#2a6ab8', '#e9e3d3', '#2a6ab8']],
      ]) {
        F(p - 0.25, top - 14, 0.6, 14, '#c9ccd6');
        dyn.push(['flag', p + 0.35, top - 13.5, 0, cs]);
        dyn.push(['beacon', p - 0.25, top - 15.5]);
      }
    }
    lightTree(g, 466, 26, 36);
    // fans on their way, two queueing at the ticket office
    olyFan(F, 345, '#2a6ab8', '#2a2a4e', 0);
    olyFan(F, 348.5, '#d8343a', '#3a2a3e', 0);
    for (let i = 0; i < 22; i++) {
      const px = 4 + rnd() * 470,
        c = ['#2a6ab8', '#d8343a', '#2a6ab8', '#e9e3d3', '#ffd25f'][(rnd() * 5) | 0],
        coat = ['#2a2a4e', '#3a2a3e', '#24344a', '#3e3a52'][(rnd() * 4) | 0],
        k = rnd();
      olyFan(F, px, c, coat, k < 0.15 ? 1 : k < 0.27 ? 2 : k < 0.35 ? 3 : 0);
    }
  });
  yield;
  // near: the forecourt – a signpost to the stadium, the Maifeld and the S-Bahn, a bin full of
  // cups, crowd barriers, the entrance under its canopy with turnstiles and a steward in a
  // high-vis vest, the scarf stand with hats and a vendor, the snack van with its hatch lit and
  // steam from its vent, two fans at a standing table, modern lamps
  const near = layer(384, H, (g) => {
    const { F, P } = pen(g),
      MT = '#3a3d4e',
      // someone standing, about 18 px tall with the feet at G: coat, scarf, bobble hat; f the
      // way they look (1 right, -1 left)
      person = (px, coat, scarf, hat, f) => {
        F(px, G - 6.5, 1.8, 5.5, '#22284a');
        F(px + 2.4, G - 6.5, 1.8, 5.5, '#22284a');
        F(px - 0.4, G - 1, 2.6, 1, '#14141e');
        F(px + 2, G - 1, 2.6, 1, '#14141e');
        F(px - 0.6, G - 14, 5.4, 8, coat);
        F(px - 1.6, G - 13.2, 1.2, 6, coat);
        F(px + 4.6, G - 13.2, 1.2, 6, coat);
        F(px - 1.6, G - 7.4, 1.2, 1.2, '#e8b177');
        F(px + 4.6, G - 7.4, 1.2, 1.2, '#e8b177');
        F(px - 0.6, G - 14.6, 5.4, 1.8, scarf);
        F(f > 0 ? px + 3 : px + 0.2, G - 13, 1.2, 4.5, scarf);
        F(f > 0 ? px + 3 : px + 0.2, G - 11, 1.2, 0.8, '#e9e3d3');
        F(px + 0.2, G - 17.6, 3.8, 3.2, '#e8b177');
        F(px + 0.1, G - 18.8, 4, 1.6, hat);
        F(px + 1.6, G - 19.7, 1, 1, '#e9e3d3');
        F(f > 0 ? px + 3.2 : px + 0.4, G - 16.4, 0.6, 0.6, '#1a1a2a');
      },
      // a crowd barrier: a fence panel on concrete feet, a band tied to it
      fence = (a, w) => {
        for (let p = a + 1.5; p < a + w - 0.5; p += 1.5) F(p, G - 10.2, 0.4, 7.7, '#7a7c9a');
        F(a, G - 11, w, 0.8, '#9a9cba');
        F(a, G - 2.5, w, 0.6, '#9a9cba');
        F(a, G - 11, 0.8, 10, '#9a9cba');
        F(a + w - 0.8, G - 11, 0.8, 10, '#9a9cba');
        F(a - 1.5, G - 1.5, 3.8, 1.5, '#5a5c6a');
        F(a + w - 2.3, G - 1.5, 3.8, 1.5, '#5a5c6a');
        F(a, G - 11.6, w, 0.6, SN);
        F(a + w * 0.3, G - 7, 3, 1, '#d8343a');
        F(a + w * 0.3 + 1, G - 7, 1, 1, '#e9e3d3');
        F(a + w * 0.3 + 1.5, G - 6, 0.8, 2, '#d8343a');
      };
    for (const p of [60, 252]) lampGlow(g, p + 4.5, G - 46);
    // the signpost
    {
      const px = 26,
        sign = (y, right, txt, col) => {
          const w = txtW(txt, 0.75) + 4,
            a = right ? px - 1 : px + 2.5 - w;
          P(
            right
              ? [a, y, a + w, y, a + w + 2.5, y + 2.4, a + w, y + 4.8, a, y + 4.8]
              : [a, y, a + w, y, a + w, y + 4.8, a, y + 4.8, a - 2.5, y + 2.4],
            col,
          );
          F(a, y + 4.8, w, 0.4, 'rgba(0,0,0,.3)');
          pxText(g, txt, a + 2, y + 0.55, '#e8ecff', 0.75);
          F(a, y - 0.6, w, 0.6, SN);
        };
      F(px, G - 31, 1.5, 31, MT);
      F(px - 1, G - 2, 3.5, 2, MT);
      sign(G - 30, 1, 'STADION', '#2a5ab8');
      sign(G - 24.5, 0, 'MAIFELD', '#2f6a4a');
      sign(G - 19, 1, 'S-BAHN', '#2f6a4a');
      F(px - 0.25, G - 32, 2, 1, MT);
      F(px - 0.25, G - 32.6, 2, 0.6, SN);
    }
    // the bin
    {
      const kx = 40;
      F(kx + 0.5, G - 12, 1.5, 2.5, '#f4eee0');
      F(kx + 0.5, G - 12, 1.5, 0.5, '#c9ccd6');
      F(kx + 2.5, G - 11.5, 1.5, 2, '#d8343a');
      F(kx + 4, G - 12.5, 1.2, 3, '#f4eee0');
      F(kx, G - 9, 6, 9, '#2a4a3a');
      F(kx, G - 9, 1, 9, '#3a6a52');
      F(kx - 0.5, G - 10, 7, 1.2, '#1e3a2e');
      F(kx + 1, G - 6, 4, 0.5, '#4a6a5a');
      F(kx - 0.5, G - 10.5, 1.5, 0.5, SN);
      F(kx + 5, G - 10.5, 1.5, 0.5, SN);
    }
    fence(72, 24);
    // the entrance: the canopy with its light strip and sign, four turnstiles, the steward
    {
      const ex = 100,
        ew = 52,
        px = 156,
        cg = g.createLinearGradient(0, G - 25, 0, G);
      cg.addColorStop(0, 'rgba(220,235,255,.22)');
      cg.addColorStop(1, 'rgba(220,235,255,0)');
      F(ex, G - 25, ew, 25, cg);
      F(ex, G - 26, 1.5, 26, MT);
      F(ex + ew - 1.5, G - 26, 1.5, 26, MT);
      F(ex - 2, G - 28, ew + 4, 2.2, '#2a2c40');
      F(ex - 2, G - 25.8, ew + 4, 0.6, '#e8ecff');
      F(ex - 2, G - 28.7, ew + 4, 0.7, SN);
      F(ex + ew / 2 - 14, G - 33.5, 28, 5.5, '#14163a');
      F(ex + ew / 2 - 14, G - 33.5, 28, 0.5, '#2a5ab8');
      pxText(g, 'EINGANG', ex + ew / 2 - txtW('EINGANG', 0.75) / 2, G - 32.4, '#ffffff', 0.75);
      F(ex + ew / 2 - 14, G - 34.1, 28, 0.6, SN);
      g.strokeStyle = '#c9ccd6';
      g.lineWidth = 0.6;
      for (let k = 0; k < 4; k++) {
        const tx = ex + 5 + k * 12;
        F(tx, G - 10, 4, 10, '#8a8ca4');
        F(tx, G - 10, 1, 10, '#b8bad0');
        F(tx + 3.2, G - 10, 0.8, 10, '#5a5c74');
        F(tx - 0.5, G - 10.5, 5, 0.8, '#6a6c84');
        F(tx + 1, G - 9, 2, 1.2, '#1a1a2a');
        F(tx + 1.4, G - 8.8, 1.2, 0.8, k % 2 ? '#3aff7a' : '#ff4a3a');
        g.beginPath();
        g.moveTo(tx + 4, G - 7);
        g.lineTo(tx + 8, G - 7);
        g.moveTo(tx + 4, G - 7);
        g.lineTo(tx + 7, G - 9.5);
        g.moveTo(tx + 4, G - 7);
        g.lineTo(tx + 7, G - 4.5);
        g.stroke();
        F(tx - 0.5, G - 11.2, 5, 0.7, SN);
      }
      P([px + 6.5, G - 8.2, px + 17, G - 0.5, px + 10, G - 0.2], 'rgba(255,245,210,.14)');
      person(px, '#2a2c44', '#2a2c44', '#1a1a2a', 1);
      F(px - 0.6, G - 14, 5.4, 6, '#d8e040');
      F(px - 0.6, G - 11.6, 5.4, 0.6, '#f4f8ff');
      F(px - 0.6, G - 9.6, 5.4, 0.6, '#f4f8ff');
      F(px + 4.6, G - 8.8, 2, 1, '#5a5c7a');
      F(px + 6.4, G - 8.6, 0.5, 0.6, '#fff6e0');
    }
    // the scarf stand
    {
      const fx = 172,
        fw = 40,
        cols = [
          ['#2a6ab8', '#e9e3d3'],
          ['#d8343a', '#e9e3d3'],
          ['#1a1a1a', '#ffd25f'],
          ['#2f8f7a', '#e9e3d3'],
          ['#2a6ab8', '#ffd25f'],
          ['#d8343a', '#1a1a1a'],
        ],
        lg = g.createRadialGradient(fx + 20, G - 21, 1, fx + 20, G - 21, 18);
      lg.addColorStop(0, 'rgba(255,214,150,.35)');
      lg.addColorStop(1, 'rgba(255,214,150,0)');
      F(fx - 2, G - 39, 44, 36, lg);
      F(fx, G - 23, 1.2, 23, '#3a3040');
      F(fx + fw - 1.2, G - 23, 1.2, 23, '#3a3040');
      F(fx + 1, G - 21.5, 26, 0.6, '#8a8cab');
      for (let i = 0; i < 6; i++) {
        const cs = cols[i],
          px = fx + 2.5 + i * 4;
        for (let y = 0; y < 10; y++) F(px, G - 21 + y, 2.6, 1, cs[(y >> 1) % 2]);
        F(px + 0.2, G - 11, 0.4, 1, cs[0]);
        F(px + 1.1, G - 11, 0.4, 1.2, cs[0]);
        F(px + 2, G - 11, 0.4, 1, cs[0]);
      }
      F(fx + 29, G - 14, 5, 6, '#5a3a4a');
      F(fx + 29.6, G - 17, 3.6, 3.2, '#e8b177');
      F(fx + 29.4, G - 18.2, 4, 1.6, '#d8343a');
      F(fx + 30.8, G - 19, 1, 1, '#e9e3d3');
      F(fx + 32.4, G - 15.8, 0.6, 0.6, '#1a1a2a');
      F(fx + 1, G - 9, fw - 2, 2, '#ffcf8a');
      F(fx + 1, G - 7, fw - 2, 7, '#5a3a2a');
      for (let y = G - 5; y < G; y += 2) F(fx + 1, y, fw - 2, 0.4, '#4a2a1e');
      for (let i = 0; i < 4; i++) {
        const hx = fx + 3 + i * 6,
          c = ['#2a6ab8', '#d8343a', '#2f8f7a', '#ffd25f'][i];
        F(hx, G - 10.4, 3.6, 1.4, c);
        F(hx + 0.5, G - 11, 2.6, 0.6, c);
        F(hx, G - 9.6, 3.6, 0.5, '#e9e3d3');
        F(hx + 1.3, G - 11.8, 1, 1, '#e9e3d3');
      }
      F(fx + 26, G - 6, 9, 4.5, '#1a1a2a');
      pxText(g, '15,-', fx + 27, G - 5, '#f4eee0', 0.5);
      for (let i = 0; i < fw + 4; i += 4) {
        const c = (i / 4) % 2 ? '#e9e3d3' : '#2a5ab8';
        F(fx - 2 + i, G - 26, 4, 3, c);
        F(fx - 1.5 + i, G - 23, 3, 0.8, c);
      }
      F(fx - 2, G - 26.8, fw + 4, 0.8, SN);
      F(fx + 19, G - 22.6, 1.4, 1.4, '#fff1c0');
    }
    fence(222, 24);
    // the snack van
    {
      const vx = 264,
        vw = 46,
        vt = G - 24,
        sgw = txtW('IMBISS', 0.75) + 4,
        bg = g.createLinearGradient(0, vt, 0, G - 4);
      F(vx - 4.5, G - 8, 3, 8, '#d8343a');
      F(vx - 4, G - 9, 2, 1, '#c9ccd6');
      F(vx - 4.5, G - 6, 3, 0.5, '#f4eee0');
      F(vx, vt, vw, 19, '#d8d0c0');
      P(
        [
          vx + vw,
          vt + 6,
          vx + vw + 4,
          vt + 8,
          vx + vw + 6,
          vt + 12,
          vx + vw + 6,
          G - 5,
          vx + vw,
          G - 5,
        ],
        '#d8d0c0',
      );
      P(
        [vx + vw + 1, vt + 7.5, vx + vw + 3.8, vt + 9, vx + vw + 5, vt + 12, vx + vw + 1, vt + 12],
        '#2a3a5a',
      );
      F(vx + vw + 4.5, G - 9, 1.5, 1.2, '#fff1c0');
      F(vx, G - 9, vw + 6, 1.5, '#d8343a');
      F(vx + 5, vt + 3, 30, 11, '#ffd9a0');
      F(vx + 5, vt + 3, 30, 1, '#fff1c0');
      F(vx + 26, vt + 4.5, 7, 5.5, '#1a1a2a');
      for (let y = vt + 5.5, k = 0; y < vt + 9.5; y += 1.2, k++)
        F(vx + 27, y, 3 + (k % 2) * 2, 0.4, '#f4eee0');
      F(vx + 8, vt + 10.2, 9, 2, '#5a5c74');
      for (let k = 0; k < 4; k++) F(vx + 8.5 + k * 2.1, vt + 9.6, 1.6, 0.7, '#a85a3a');
      F(vx + 19.5, vt + 8, 5, 6, '#f4eee0');
      F(vx + 20.2, vt + 5, 3.6, 3, '#e8b177');
      F(vx + 19.8, vt + 3.8, 4.4, 1.4, '#ffffff');
      F(vx + 4.5, vt + 13.5, 31, 1.4, '#8a8cab');
      F(vx + 7, vt + 11.9, 1.2, 1.6, '#f4eee0');
      F(vx + 31, vt + 11.9, 1.2, 1.6, '#f4eee0');
      F(vx + 3, vt - 0.6, 34, 3.6, '#c4bca8');
      F(vx + 3, vt + 3, 34, 0.5, 'rgba(0,0,0,.25)');
      for (let p = vx + 6; p < vx + 36; p += 6) F(p, vt + 2.4, 1, 0.6, '#fff6e0');
      F(vx + 8, vt - 6.5, sgw, 5, '#d8343a');
      pxText(g, 'IMBISS', vx + 10, vt - 5.9, '#ffffff', 0.75);
      F(vx + 8, vt - 7.1, sgw, 0.6, SN);
      F(vx + 38, vt - 2.5, 4, 2.5, '#8a8cab');
      F(vx + 37.5, vt - 3, 5, 0.6, '#6a6c84');
      F(vx, vt - 0.8, vw, 0.8, SN);
      bg.addColorStop(0, 'rgba(0,0,0,0)');
      bg.addColorStop(1, 'rgba(0,0,0,.25)');
      F(vx, vt, vw + 6, 19, bg);
      F(vx, G - 5, vw + 6, 1, '#2a2a3a');
      for (const wx of [vx + 9, vx + 40]) {
        g.fillStyle = '#16161e';
        g.beginPath();
        g.arc(wx, G - 3, 3, 0, 7);
        g.fill();
        F(wx - 1, G - 4, 2, 2, '#8a8cab');
      }
    }
    fence(316, 26);
    // two fans at a standing table, cups steaming
    {
      const tx = 352;
      person(tx - 10, '#3a2a3e', '#2a6ab8', '#2a6ab8', 1);
      person(tx + 7, '#24344a', '#d8343a', '#e9e3d3', -1);
      F(tx - 4, G - 13, 10, 1.2, '#8a8cab');
      F(tx - 4, G - 13.6, 10, 0.6, SN);
      F(tx + 0.4, G - 12, 1.2, 12, '#5a5c74');
      F(tx - 2, G - 1, 6, 1, '#5a5c74');
      F(tx - 2.5, G - 15, 1.4, 2, '#f4eee0');
      F(tx + 3, G - 15, 1.4, 2, '#d8343a');
    }
    for (const p of [60, 252]) armLamp(g, p, G - 46);
  });
  yield;
  // the ground: granite slabs of the forecourt, each a little lighter or darker, snow in the
  // joints, the kerb stones in front, confetti, footprints, grit
  const gnd = layer(64, H - G, (g, w, h) => {
    const { F } = pen(g),
      sw = port ? 30 : h,
      sl = ['#6a6478', '#5e586e', '#706a7e', '#645e74'];
    F(0, 0, w, sw, '#4e485e');
    for (let y = 2, r = 0; y < sw; y += 7, r++) {
      const cs = [0, 1, 2, 3].map(() => sl[(rnd() * 4) | 0]);
      for (let p = r % 2 ? -8 : 0, i = 0; p < w; p += 16, i++) {
        F(p + 0.5, y + 0.5, 15, 6, cs[i % 4]);
        F(p + 0.5, y + 0.5, 15, 0.5, 'rgba(255,255,255,.08)');
      }
      for (let p = 0; p < w; p++) if (rnd() < 0.3) F(p, y, 1, 0.5, SN);
    }
    F(0, 0, w, 2, '#a69cb0');
    F(0, 2, w, 0.5, '#5a546c');
    for (let p = 0; p < w; p += 8) F(p, 0, 0.5, 2, '#857c98');
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.6) F(i, 0, 1, 1, SN);
      if (rnd() < 0.15) F(i, 2.5 + ((rnd() * 4) | 0), 1, 1, SN);
    }
    for (let i = 0; i < 8; i++)
      F(
        (rnd() * w) | 0,
        3 + rnd() * (sw - 5),
        1,
        0.5,
        ['#2a6ab8', '#e9e3d3', '#d8343a', '#ffd25f'][(rnd() * 4) | 0],
      );
    for (let i = 0; i < 3; i++) {
      const p = 4 + rnd() * (w - 10),
        y = 4 + rnd() * (sw - 8);
      F(p, y, 1, 1.5, '#4a445a');
      F(p + 3, y + 0.8, 1, 1.5, '#4a445a');
    }
    for (let i = 0; i < 40; i++) F((rnd() * w) | 0, 3 + rnd() * (sw - 4), 0.5, 0.5, '#8a849c');
    if (port) gndRoad(g, w, h, sw, 0);
  });
  // steam from the van's vent and the cups (dNear), made once, not every frame
  const ventAt = [
      [304, G - 27, 1],
      [350.2, G - 15.5, 0.4],
      [355.7, G - 15.5, 0.4],
    ],
    vent = (sx, it) => {
      const s = it[2];
      for (let i = 0; i < 3; i++) {
        const a = (t * 0.6 + i / 3 + it[0] * 0.01) % 1;
        x.globalAlpha = 0.32 * (1 - a);
        x.fillStyle = '#e0e4f4';
        x.beginPath();
        x.ellipse(
          sx + a * (3 + wind * 0.04) * s,
          it[1] - a * 9 * s,
          (0.8 + a * 2.6) * s,
          (0.6 + a * 1.8) * s,
          0,
          0,
          7,
        );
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
    lamps: [65, 257],
    lampY: G - 46,
    wins: [],
    dyn,
    neon,
    walk: 8,
    // steam from the snack van's vent and from the two cups on the table
    dNear: (off) => nearEach(off, 0.6, 384, ventAt, vent),
  };
}
