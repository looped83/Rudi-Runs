/*
 * Rudi Runs – zone 1/14 (ZN[0]): Kreuzberg – under the U1 viaduct.
 * Zone layers follow one model: far 640, mid 480, near 384, ground tile 64 (see js/scenery.js).
 */
'use strict';
function* zKreuz(port) {
  if (kzReady()) return yield* kzBuild();
  // Procedural fallback while the atlases load, or if an asset is unavailable.
  let bl = [];
  const CRY = (G - G * 0.46) | 0;
  const far = layer(640, H, (g) => {
    skyline(g, 640, G, G * 0.1, G * 0.3, FC);
    bl.push(tower(g, 120, (G * 0.74) | 0, FC));
    bl.push(crane(g, 470, CRY, FC));
    haze(g, 640);
  });
  yield;
  const maxH = Math.min(Math.max(G * 0.45, 84), 170),
    minH = maxH * 0.55,
    wins = [],
    neon = [],
    dyn = [],
    chim = [];
  // the street front: Gründerzeit houses (some with a bay window or a corner tower), 60s blocks
  // and bare fire walls, a shop below each house. Drawn once: the details cost nothing per frame
  const mid = layer(480, H, (g) => {
    const R = (a, b, w, h, c) => {
        g.fillStyle = c;
        g.fillRect(a, b, w, h);
      },
      pick = (a) => a[(rnd() * a.length) | 0],
      // plaster at night: blue-violet, violet, ochre, old rose, sage, grey; the 60s in concrete
      ALT = ['#2c2a5e', '#3a2f5c', '#463d60', '#483a64', '#3b4064', '#3e3c68'],
      NEU = ['#353a5e', '#383c62', '#30355a'],
      LC = ['#ff5f5f', '#ffd25f', '#5fd3ff', '#b6ff5f'],
      DK = '#1e1d48';
    // a Herrnhut star on its cord, centred at cx in a window
    function star(cx, wy, wh) {
      const sx = hp(cx) - 0.25,
        sy = wy + Math.min(3.5, wh - 1.75);
      R(sx, wy, 0.5, sy - wy - 1.5, '#5a3a2a');
      R(sx - 1.75, sy - 1.75, 4, 4, 'rgba(255,220,140,.3)');
      R(sx, sy - 1.5, 0.5, 3.5, '#ffeeaa');
      R(sx - 1.5, sy, 3.5, 0.5, '#ffeeaa');
      R(sx - 0.5, sy - 0.5, 1.5, 1.5, '#ffeeaa');
      R(sx, sy, 0.5, 0.5, '#fffbe0');
      for (const [a, b] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ])
        R(sx + a, sy + b, 0.5, 0.5, '#ffeeaa');
    }
    // a window: glass ww×wh at (wx, wy), its frame, glazing bars, snow on the sill and a glimpse
    // of the room. Kept in wins as [x, y, lit, w, h]: the lights that go on and off, the TVs and
    // the cats on the sills use it (drawLife in js/scenery.js)
    function win(wx, wy, ww, wh, neu) {
      const lit = rnd() < 0.34,
        cx = wx + ww / 2,
        by = wy + wh;
      let warm = false,
        st = false;
      wins.push([wx, wy, lit, ww, wh]);
      R(wx - 1, wy - 1, ww + 2, wh + 2, '#1a1a3d');
      if (lit) {
        const v = rnd();
        if (v < 0.07) {
          // TV light, the back of the sofa in front of it
          R(wx, wy, ww, wh, '#8aa4f0');
          R(wx, by - 2, ww, 2, '#5a70c0');
          R(wx, by - 1.5, ww, 1.5, '#2a2450');
        } else if (v < 0.13) {
          // a candle arch in a dark room
          R(wx, wy, ww, wh, '#3e2a4a');
          R(wx, by - 3.5, ww, 2.5, 'rgba(255,190,110,.25)');
          R(wx, by - 1, ww, 1, '#2a1a20');
          [1, 1.5, 2, 1.5, 1].forEach((h, i) => {
            const c = wx + hp(0.25 + (i * (ww - 1)) / 4);
            R(c, by - 1 - h, 0.5, h, '#e8dcc0');
            R(c, by - 1.5 - h, 0.5, 0.5, '#ffd25f');
          });
        } else {
          // warm light, in the 60s blocks often a cold one
          const cold = neu && v < 0.4,
            r = rnd();
          warm = !cold;
          R(wx, wy, ww, wh, cold ? '#dfe8ff' : '#ffd27a');
          R(wx, wy, ww, 1, cold ? '#b4c4f0' : '#f0a84a');
          if (r < 0.24) {
            R(wx, wy, 1, wh, cold ? '#9aaad8' : '#d9803a');
            R(wx + ww - 1, wy, 1, wh, cold ? '#9aaad8' : '#d9803a');
          } else if (r < 0.34) {
            R(cx - 1, by - 5, 2, 2, '#7a4a2a');
            R(cx - 2, by - 3, 4, 3, '#7a4a2a');
          } else if (r < 0.4) {
            R(wx, by - 2, 2, 2, '#7a4a2a');
            R(wx, by - 3, 1, 1, '#7a4a2a');
            R(wx + 2, by - 1, 2, 1, '#7a4a2a');
          } else if (r < 0.48) {
            R(cx - 1, wy + 2, 2, 3, '#fff3a0');
            R(cx - 2, wy + 3, 4, 1, '#fff3a0');
            R(cx - 1, wy + 1, 1, 1, '#fff3a0');
          } else if (r < 0.58) {
            // blinds half down
            const bb = wy + ((wh / 2) | 0);
            for (let y = wy + 1; y < bb; y++) R(wx, y, ww, 0.5, 'rgba(150,90,40,.5)');
            R(wx, bb, ww, 0.5, '#8a5a2a');
          } else if (r < 0.65) st = true;
          else if (r < 0.76)
            for (let i = 0; i < ww; i++)
              R(
                wx + i + 0.25,
                hp(wy + 0.5 + Math.sin((Math.PI * (i + 0.5)) / ww)),
                0.5,
                0.5,
                LC[i % 4],
              );
        }
      } else {
        R(wx, wy, ww, wh, '#3b3b78');
        R(wx, wy, 1, 1, '#4f4f94');
        R(wx + 1, wy + 1, 1, 1, '#4f4f94');
        R(wx + 0.5, wy + 0.5, 0.5, 0.5, '#6a6ab8');
        R(wx + 2.5, wy + 3.5, 0.5, 0.5, '#6a6ab8');
        R(wx + 3, wy + 4, 0.5, 0.5, '#6a6ab8');
        // a star glowing in a dark room, or a plant on the sill
        if (rnd() < 0.04) st = true;
        else if (rnd() < 0.12) {
          R(wx, by - 2, ww, 2, '#3f7a4a');
          R(wx + 1, by - 3, 1, 1, '#5aa060');
        }
      }
      // frame in shadow, glazing bars (a cross with a fanlight, the 60s windows split once),
      // snow on the sill and its shadow
      const bc = lit ? 'rgba(140,80,30,.55)' : '#24244e';
      R(wx, wy, ww, 0.5, 'rgba(0,0,0,.5)');
      R(wx, wy, 0.5, wh, 'rgba(0,0,0,.5)');
      if (neu) R(wx + hp(ww * 0.62), wy, 0.5, wh, bc);
      else {
        R(wx + ww / 2 - 0.25, wy, 0.5, wh, bc);
        R(wx, wy + hp(wh * 0.33), ww, 0.5, bc);
        R(wx, wy, 0.5, 0.5, '#1a1a3d');
        R(wx + ww - 0.5, wy, 0.5, 0.5, '#1a1a3d');
      }
      if (warm) {
        R(wx + 0.5, wy + 3, 1, 0.5, 'rgba(255,240,200,.6)');
        R(wx, by - 1.5, ww, 1.5, 'rgba(200,110,40,.35)');
      }
      if (st) star(cx, wy, wh);
      R(wx - 1, by, ww + 2, 1, 'rgba(232,236,255,.55)');
      R(wx - 1, by + 0.5, ww + 2, 1, 'rgba(0,0,0,.22)');
      R(wx - 1, by, ww + 2, 0.5, 'rgba(232,236,255,.9)');
    }
    // the stucco over a window: 2 a gable, 1 an arch, 0 a lintel with keystone, -1 none
    function ped(wx, wy, k, col) {
      if (k < 0) return;
      const hl = shade(col, 0.2),
        sw = k === 2 ? 7 : 6;
      if (k === 2) {
        R(wx - 1.5, wy - 2, 7, 0.5, hl);
        R(wx - 0.5, wy - 2.5, 5, 0.5, hl);
        R(wx + 0.5, wy - 3, 3, 0.5, hl);
        R(wx + 1.5, wy - 3.5, 1, 0.5, hl);
      } else if (k === 1) {
        R(wx - 1, wy - 2, 6, 0.5, hl);
        R(wx, wy - 2.5, 4, 0.5, hl);
      } else {
        R(wx - 1, wy - 2.5, 6, 1, shade(col, 0.1));
        R(wx + 1.5, wy - 3, 1, 1.5, hl);
      }
      R(wx - (sw - 4) / 2, wy - 1.5, sw, 0.5, 'rgba(0,0,0,.3)');
    }
    // a chimney on the roof at y, its smoke rises from the top
    function chimney(cx, y, w, h) {
      R(cx, y - h, w, h, DK);
      R(cx - 0.5, y - h - 0.5, w + 1, 1, DK);
      R(cx - 0.5, y - h - 1, w + 1, 0.5, SN);
      chim.push([cx + w / 2, y - h - 1]);
    }
    // main cornice with dentils and a frieze, snow on top
    function cornice(px, bw, top, col) {
      R(px - 1.5, top - 2, bw + 3, 2, shade(col, -0.4));
      R(px - 1.5, top - 0.5, bw + 3, 0.5, shade(col, -0.55));
      for (let i = px + 0.5; i < px + bw; i += 2) R(i, top, 1, 1, 'rgba(0,0,0,.4)');
      R(px, top + 1, bw, 0.5, 'rgba(0,0,0,.2)');
      R(px, top + 2, bw, 2, shade(col, 0.05));
      R(px, top + 2, bw, 0.5, 'rgba(255,255,255,.08)');
      R(px - 1.5, top - 3, bw + 3, 1, SN);
      for (let i = 0; i < bw / 3; i++) R((px + rnd() * bw) | 0, top - 2, 1, 1, SN);
    }
    // mansard roof: steep slates, a flat top with snow, a dormer over every other window
    function mansard(px, bw, top, x0, n) {
      const rf = '#24234a';
      for (let k = 0; k < 9; k++) {
        const i = k < 7 ? 1 + k * 0.5 : 4 + (k - 6) * 3;
        R(px + i, top - 3 - k, bw - 2 * i, 1, rf);
      }
      for (let k = 1; k < 7; k += 2)
        R(px + 1.5 + k * 0.5, top - 2.5 - k, bw - 3 - k, 0.5, 'rgba(255,255,255,.05)');
      R(px + 4.5, top - 10, 2.5, 0.5, SN);
      R(px + bw - 7, top - 10, 2.5, 0.5, SN);
      R(px + 10, top - 12, bw - 20, 1, SN);
      if (rnd() < 0.7) chimney((px + 9 + rnd() * (bw - 22)) | 0, top - 11, 4, 5);
      for (let c = 0; c < n; c += n > 4 ? 2 : 1) {
        const dx = x0 + c * 9 - 0.5;
        R(dx, top - 9, 5, 6, '#1c1b42');
        R(dx + 1, top - 7.5, 3, 3, rnd() < 0.4 ? '#ffd27a' : '#3b3b78');
        R(dx + 2.25, top - 7.5, 0.5, 3, '#1c1b42');
        R(dx - 0.5, top - 10, 6, 1, '#1a1940');
        R(dx, top - 10.5, 5, 0.5, SN);
        R(dx, top - 3.5, 5, 0.5, 'rgba(232,236,255,.6)');
      }
    }
    // flat roof: chimney, aerial, a skylight or a terrace with fairy lights and a little fir
    function flatRoof(px, bw, top) {
      if (rnd() < 0.6) chimney((px + 4 + rnd() * (bw - 12)) | 0, top - 3, 5, 5);
      if (rnd() < 0.5) {
        const ax = px + bw - 10;
        R(ax, top - 13, 1, 10, DK);
        R(ax - 3, top - 11, 7, 1, DK);
        R(ax - 2, top - 8, 5, 1, DK);
      }
      if (rnd() < 0.35) {
        const tx = (px + 3 + rnd() * (bw - 20)) | 0;
        for (let r = tx; r <= tx + 14; r += 2) R(r, top - 6, 0.5, 3, '#17173a');
        R(tx, top - 6, 14.5, 0.5, '#17173a');
        R(tx, top - 6.5, 14.5, 0.5, SN);
        for (let k = 0; k < 10; k++) R(tx + k * 1.5, top - 5 + (k % 2) * 0.5, 0.5, 0.5, LC[k % 4]);
        R(tx + 11, top - 5, 2, 2, '#3a2a2a');
        R(tx + 10.5, top - 7, 3, 2, '#2f6b55');
        R(tx + 11, top - 9, 2, 2, '#2f6b55');
        R(tx + 11.5, top - 10, 1, 1, '#2f6b55');
        R(tx + 11, top - 9.5, 2, 0.5, SN);
        R(tx + 10.5, top - 7.5, 1, 0.5, SN);
      } else if (rnd() < 0.35) {
        const sx = px + 6;
        R(sx, top - 6, 4, 3, '#8a8cab');
        R(sx + 1, top - 7, 2, 1, '#8a8cab');
        R(sx + 2, top - 3, 1, 1, DK);
      }
    }
    // corner tower at one end of the house: its own windows, a dome with lantern and spire
    function corner(tx, tw, top, fl, col) {
      const tt = top - 10,
        cx = tx + tw / 2,
        wx = tx + (tw - 4) / 2,
        dc = '#2c4c5a';
      R(tx, tt, tw, G - 14 - tt, shade(col, 0.08));
      R(tx, tt, 0.5, G - 14 - tt, shade(col, 0.3));
      R(tx + tw - 1, tt, 1, G - 14 - tt, 'rgba(0,0,0,.25)');
      win(wx, tt + 3, 4, 5);
      for (let f = 0; f < fl; f++) {
        const att = !f && fl >= 4,
          wy = top + 8 + f * 13 + (att ? 2 : 0);
        ped(wx, wy, f === fl - 1 && fl > 1 ? 2 : att ? -1 : 0, col);
        win(wx, wy, 4, att ? 6 : 8);
      }
      R(tx - 1, tt - 1.5, tw + 2, 1.5, shade(col, -0.4));
      for (let k = 0; k < 7; k++) {
        const w = hp(tw * Math.sqrt(1 - (k / 7) ** 2));
        R(hp(cx - w / 2), tt - 2.5 - k, w, 1, dc);
      }
      R(hp(cx - tw / 4), tt - 7, 0.5, 4, '#3e6a74');
      R(cx - 1, tt - 11.5, 2, 2.5, dc);
      R(cx - 0.5, tt - 11, 1, 1, '#ffd27a');
      R(cx - 1.5, tt - 12, 3, 0.5, dc);
      R(cx - 0.25, tt - 16, 0.5, 4, '#c9a860');
      R(cx - 0.5, tt - 16.5, 1, 1, '#c9a860');
      R(tx - 1, tt - 2, tw + 2, 0.5, SN);
      R(cx - 2.5, tt - 9, 5, 0.5, SN);
      R(cx - 1.5, tt - 12.5, 3, 0.5, SN);
    }
    // Gründerzeit house: corner quoins, stucco over every window (a gable on the first floor, an
    // arch above it, small attic windows under the roof), maybe a bay window or a corner tower,
    // a main cornice and a mansard roof with dormers or a flat roof
    function altbau(px, bw, bh, tw) {
      const col = pick(ALT),
        top = G - bh,
        tl = tw && rnd() < 0.5,
        fx = px + (tl ? tw : 0),
        fw = bw - tw,
        fl = Math.max(1, ((bh - 36) / 13 + 1) | 0),
        n = Math.max(1, ((fw - 3) / 9) | 0),
        x0 = fx + (((fw - n * 9 + 5) / 2) | 0),
        low = top + 8 + (fl - 1) * 13,
        erk = !tw && fl >= 3 && n >= 3 && rnd() < 0.5 ? 1 + ((rnd() * (n - 2)) | 0) : -1;
      R(px, top, bw, bh, col);
      if (rnd() < 0.6) mansard(fx, fw, top, x0, n);
      else flatRoof(fx, fw, top);
      for (let y = top + 4, i = 0; y < G - 16; y += 3, i++) {
        const q = i % 2 ? 2 : 3;
        R(fx, y, q, 2.5, shade(col, 0.07));
        R(fx + fw - q, y, q, 2.5, shade(col, 0.07));
      }
      for (let y = low + 11; y < G - 15; y += 2.5) R(px, y, bw, 0.5, 'rgba(0,0,0,.14)');
      R(px, G - 14, bw, 1, 'rgba(255,255,255,.12)');
      // bay window over the upper floors: lit side, front, shaded side, a corbel below
      const ex = x0 + erk * 9 - 3.5,
        et = top + 17,
        eb = low + 10;
      if (erk >= 0) {
        R(ex, et, 11, eb - et, shade(col, 0.14));
        R(ex, et, 1.5, eb - et, shade(col, 0.32));
        R(ex + 9.5, et, 1.5, eb - et, shade(col, -0.3));
        R(ex + 11, et + 1, 1.5, eb - et, 'rgba(0,0,0,.25)');
        for (let y = et + 14; y < eb - 2; y += 13) {
          R(ex, y, 11, 0.5, shade(col, -0.15));
          R(ex, y + 0.5, 11, 0.5, shade(col, 0.28));
        }
        for (let k = 0; k < 3; k++)
          R(ex + 1 + k * 1.5, eb + k, 9 - k * 3, 1, shade(col, -0.1 - k * 0.08));
      }
      for (let f = 0; f < fl; f++) {
        const att = !f && fl >= 4,
          bel = f === fl - 1 && fl > 1,
          wy = top + 8 + f * 13 + (att ? 2 : 0);
        if (bel) {
          R(fx, wy + 9.5, fw, 0.5, shade(col, 0.2));
          R(fx, wy + 10, fw, 0.5, 'rgba(0,0,0,.25)');
        } else R(fx, wy + 10, fw, 1, 'rgba(255,255,255,.05)');
        for (let c = 0; c < n; c++) {
          ped(x0 + c * 9, wy, bel ? 2 : f === fl - 2 && fl > 2 ? 1 : att ? -1 : 0, col);
          win(x0 + c * 9, wy, 4, att ? 6 : 8);
        }
        if (erk >= 0 && f) {
          // narrow windows in the sides of the bay
          const sl = rnd() < 0.4;
          R(ex + 0.5, wy + 1, 0.5, 6, sl ? '#e0a858' : '#3b3b78');
          R(ex + 10, wy + 1, 0.5, 6, sl ? '#a8743a' : '#24244e');
        }
        if (erk < 0 && f && !bel && rnd() < 0.2) {
          // balcony across the front, sometimes with fairy lights
          const bx0 = fx + 3,
            bw0 = fw - 6;
          R(bx0, wy + 9, bw0, 1, '#17173a');
          for (let r = bx0; r < bx0 + bw0; r += 2) R(r, wy + 6, 1, 3, '#17173a');
          R(bx0, wy + 6, bw0, 1, '#17173a');
          R(bx0, wy + 5, bw0, 1, SN);
          if (rnd() < 0.5)
            for (let r = bx0 + 1; r < bx0 + bw0 - 1; r += 3)
              R(r, wy + 7 + (((r / 3) | 0) % 2), 1, 1, LC[((r / 3) | 0) % 4]);
          coverWins(wins, bx0, wy + 5, bw0, 5);
        }
      }
      if (erk >= 0) {
        // the balcony on top of the bay, in front of the attic window
        R(ex - 0.5, et - 1, 12, 1, shade(col, -0.35));
        for (let r = ex; r <= ex + 10.5; r += 1.5) R(r, et - 4, 0.5, 3, '#17173a');
        R(ex - 0.5, et - 4, 12, 0.5, '#17173a');
        R(ex - 0.5, et - 4.5, 12, 0.5, SN);
        coverWins(wins, ex - 0.5, et - 4.5, 12, 4.5);
      }
      cornice(fx, fw, top, col);
      if (tw) corner(tl ? px : px + bw - tw, tw, top, fl, col);
    }
    // 60s block: concrete panels, wide windows, coloured balcony fronts at both ends, a flat roof
    // with the lift house, an aerial and satellite dishes
    function neubau(px, bw, bh) {
      const col = pick(NEU),
        top = G - bh,
        fl = Math.max(1, ((bh - 27) / 11 + 1) | 0),
        n = Math.max(1, ((bw - 2) / 9) | 0),
        x0 = px + (((bw - n * 9 + 3) / 2) | 0),
        pc = pick(['#7a4a3a', '#3f6a5a', '#4a5a8a', '#8a6a3a']),
        lx = (px + 4 + rnd() * (bw - 18)) | 0,
        ax = lx > px + bw / 2 ? px + 5 : px + bw - 6;
      R(px, top, bw, bh, col);
      for (let c = 2; c < n; c += 2)
        R(x0 + c * 9 - 2, top + 3, 0.5, G - 17 - top, 'rgba(0,0,0,.2)');
      for (let f = 0; f < fl; f++) {
        const wy = top + 5 + f * 11;
        R(px, wy - 3, bw, 0.5, 'rgba(0,0,0,.28)');
        R(px, wy - 2.5, bw, 0.5, 'rgba(255,255,255,.05)');
        for (let c = 0; c < n; c++) {
          const wx = x0 + c * 9;
          win(wx, wy, 6, 5, 1);
          if (n > 2 && (c === 0 || c === n - 1)) {
            R(wx - 1.5, wy + 3, 9, 3, pc);
            for (let r = wx - 0.5; r < wx + 7.5; r += 1.5)
              R(r, wy + 3.5, 0.5, 2.5, shade(pc, -0.18));
            R(wx - 1.5, wy + 3, 9, 0.5, shade(pc, 0.35));
            R(wx - 1.5, wy + 6, 9, 0.5, 'rgba(0,0,0,.35)');
            R(wx - 1.5, wy + 2.5, 9, 0.5, SN);
            coverWins(wins, wx - 1.5, wy + 2.5, 9, 4);
          }
        }
      }
      R(px, top, bw, 2, shade(col, -0.25));
      R(px, top + 2, bw, 1, 'rgba(0,0,0,.3)');
      R(lx, top - 7, 10, 7, shade(col, -0.2));
      R(lx + 9, top - 7, 1, 7, 'rgba(0,0,0,.3)');
      R(lx + 2, top - 5, 2, 4, '#1a1a3d');
      R(lx, top - 8, 10, 1, SN);
      R(ax, top - 14, 0.5, 14, DK);
      R(ax - 2.5, top - 12, 5.5, 0.5, DK);
      R(ax - 1.5, top - 9.5, 3.5, 0.5, DK);
      for (let i = 0, k = 1 + ((rnd() * 3) | 0); i < k; i++) {
        const sx = (px + 3 + rnd() * (bw - 8)) | 0;
        R(sx, top - 4, 2.5, 3, '#9a9cba');
        R(sx + 0.5, top - 3.5, 1, 2, '#c9ccd6');
        R(sx + 2.5, top - 3, 1, 0.5, '#5a5c7a');
        R(sx + 1, top - 1, 0.5, 1, '#5a5c7a');
      }
      R(px - 0.5, top - 0.5, bw + 1, 0.5, '#8a8cab');
      R(px - 0.5, top - 1.5, bw + 1, 1, SN);
      for (let i = 0; i < bw / 3; i++) R((px + rnd() * bw) | 0, top - 0.5, 1, 0.5, SN);
    }
    // fire wall: bare plaster with the print of the house that once stood next door and a faded
    // painted ad, or a big mural on bricks; a row of chimneys on top, posters at the bottom
    function brandwand(px, bw, bh) {
      const top = G - bh;
      if (rnd() < 0.5) mural(px, bw, bh, top);
      else {
        const col = pick(['#3d3156', '#3a3254', '#43345a']),
          pt = (G - bh * (0.5 + rnd() * 0.25)) | 0;
        R(px, top, bw, bh, col);
        for (let i = 0; i < 7; i++)
          R(
            (px + rnd() * (bw - 6)) | 0,
            (top + 3 + rnd() * (bh - 20)) | 0,
            (3 + rnd() * 6) | 0,
            (2 + rnd() * 4) | 0,
            shade(col, rnd() < 0.5 ? 0.06 : -0.1),
          );
        for (let k = 0; k < 8; k++)
          R(hp(px + (bw * (7 - k)) / 16), pt + k, hp((bw * (k + 1)) / 8), 1, 'rgba(0,0,0,.13)');
        R(px, pt + 8, bw, G - pt - 8, 'rgba(0,0,0,.13)');
        let wd = pick(['KOHLEN', 'SEIFE', 'KAFFEE', 'TABAK', 'MÖBEL', 'BIER']);
        if (txtW(wd, 1) > bw - 8) wd = 'BIER';
        if (txtW(wd, 1) <= bw - 8) {
          const sw = txtW(wd, 1) + 4,
            sx = px + (((bw - sw) / 2) | 0),
            sy = top + 6;
          R(sx, sy, sw, 9, 'rgba(200,180,220,.1)');
          R(sx, sy, sw, 0.5, 'rgba(220,200,235,.2)');
          R(sx, sy + 8.5, sw, 0.5, 'rgba(220,200,235,.2)');
          pxText(g, wd, sx + 2, sy + 2, 'rgba(230,215,240,.34)', 1);
        }
        R(px, top, bw, 1.5, 'rgba(0,0,0,.32)');
        R(px, top - 1, bw, 1, SN);
      }
      for (let i = 0, k = 2 + ((rnd() * 2) | 0); i < k; i++) {
        const cx = px + 3 + i * 5;
        R(cx, top - 5, 4, 5, DK);
        R(cx - 0.5, top - 5.5, 5, 1, DK);
        R(cx - 0.5, top - 6, 5, 0.5, SN);
      }
      chim.push([px + 5, top - 6]);
      for (let p = px + 2; p < px + bw - 6; p += 7) {
        const py = G - 11 + ((rnd() * 2) | 0);
        R(p, py, 6, 8, pick(['#e9e3d3', '#ffd25f', '#5fd3ff', '#ff5fa2', '#c84a4a', '#b6ff5f']));
        R(p, py, 6, 8, 'rgba(20,22,58,.35)');
        R(p + 1, py + 1, 4, 1, '#14163a');
        R(p + 1, py + 3, 3, 0.5, '#14163a');
        R(p + 1, py + 4.5, 4, 0.5, '#14163a');
        R(p, py + 7.5, 6, 0.5, 'rgba(0,0,0,.3)');
      }
    }
    // light from the left, shade on the right, a shadow over the shop
    function shadeB(px, top, bw, bh) {
      R(px, top, 0.5, bh, 'rgba(255,255,255,.12)');
      const gr = g.createLinearGradient(px + bw - 5, 0, px + bw, 0);
      gr.addColorStop(0, 'rgba(0,0,0,0)');
      gr.addColorStop(1, 'rgba(0,0,0,.35)');
      g.fillStyle = gr;
      g.fillRect(px + bw - 5, top, 5, bh);
      R(px + 3, G - 13, bw - 6, 1, 'rgba(0,0,0,.35)');
    }
    // a mural on bricks: sunset stripes, a dark disc with a yellow sun
    function mural(px, bw, bh, top) {
      g.fillStyle = '#4e3248';
      g.fillRect(px, top, bw, bh);
      g.fillStyle = '#43293e';
      for (let y = top + 1; y < G; y += 3) {
        g.fillRect(px, y, bw, 1);
        for (let xx = px + (((y / 3) | 0) % 2 ? 2 : 0); xx < px + bw; xx += 5)
          g.fillRect(xx, y - 2, 1, 2);
      }
      const mx = px + 4,
        my = top + 8,
        mw = bw - 8,
        mh = Math.min(bh - 24, 48),
        mc = ['#f07f1d', '#ffd27a', '#2f8f7a', '#d8343a', '#5fd3ff'];
      for (let i = 0; i < mh; i++)
        for (let j = 0; j < mw; j += 2) {
          g.fillStyle = mc[(((i + j * 0.6) / 6) | 0) % 5];
          g.globalAlpha = 0.55;
          g.fillRect(mx + j, my + i, 2, 1);
        }
      g.globalAlpha = 0.6;
      g.fillStyle = '#14163a';
      g.beginPath();
      g.arc(mx + mw / 2, my + mh * 0.55, Math.min(mw, mh) * 0.28, 0, 7);
      g.fill();
      g.fillStyle = '#ffd27a';
      g.beginPath();
      g.arc(mx + mw / 2, my + mh * 0.55, Math.min(mw, mh) * 0.12, 0, 7);
      g.fill();
      g.globalAlpha = 1;
      R(px, top - 1, bw, 1, SN);
    }
    // the shop on the ground floor: Späti, Döner, bar, hairdresser, a shop with an awning or a
    // door with tags and posters
    function shop(px, bw) {
      const gf = G - 12,
        kind = rnd(),
        sign = (txt, bg, fg, gl, p) => {
          p = p || 0.5;
          const tw = txtW(txt, p),
            sw = Math.max(tw + 3, Math.min(bw - 6, tw + 8)),
            sx = px + (bw - sw) / 2;
          g.fillStyle = bg;
          g.fillRect(sx, gf - 6, sw, 4.5);
          g.fillStyle = 'rgba(255,255,255,.15)';
          g.fillRect(sx, gf - 6, sw, 0.5);
          pxText(g, txt, sx + (sw - tw) / 2, gf - 5, fg, p, gl);
          g.fillStyle = SN;
          g.fillRect(sx, gf - 6.5, sw, 0.5);
          return [sx, gf - 6, sw, 4.5];
        };
      if (kind < 0.22) {
        g.fillStyle = '#ffd27a';
        g.fillRect(px + 4, gf + 1, bw - 15, 9);
        g.fillStyle = '#f6b955';
        g.fillRect(px + 4, gf + 8, bw - 15, 2);
        for (let i = px + 5; i < px + bw - 12; i += 1.5) {
          g.fillStyle = ['#2f8f4a', '#7a3b1f', '#3b5fa8', '#c84a4a', '#e8e0c0'][((i * 2) | 0) % 5];
          g.fillRect(i, gf + 3 + (((i * 2) | 0) % 3) * 0.5, 1, 3.5 - (((i * 2) | 0) % 2));
        }
        g.fillStyle = 'rgba(0,0,0,.25)';
        g.fillRect(px + 4, gf + 6.5, bw - 15, 0.5);
        neon.push([px + 3, gf - 8, bw - 13, 8]);
        g.fillStyle = '#2a1030';
        g.fillRect(px + 3, gf - 8, bw - 13, 8);
        coverWins(wins, px + 3, gf - 9, bw - 13, 9);
        const sx0 = px + 3 + ((bw - 13 - 19) >> 1);
        'SPÄTI'.split('').forEach((ch, i) =>
          FONT[ch].forEach((row, ry) => {
            for (let k = 0; k < 3; k++)
              if (row[k] === '1') {
                g.fillStyle = 'rgba(255,106,138,.35)';
                g.fillRect(sx0 + i * 4 + k - 1, gf - 7 + ry - 1, 3, 3);
              }
          }),
        );
        'SPÄTI'.split('').forEach((ch, i) =>
          FONT[ch].forEach((row, ry) => {
            for (let k = 0; k < 3; k++)
              if (row[k] === '1') {
                g.fillStyle = '#ffd0dc';
                g.fillRect(sx0 + i * 4 + k, gf - 7 + ry, 1, 1);
              }
          }),
        );
        g.fillStyle = '#e8ecff';
        g.fillRect(px + 3, gf - 9, bw - 13, 1);
        pxText(g, '24/7', px + 5, gf + 1.5, '#c84a4a', 0.5);
        g.fillStyle = '#ffe3a8';
        g.fillRect(px + bw - 9, gf, 5, 12);
        g.fillStyle = '#c98a3a';
        g.fillRect(px + bw - 6, gf + 6, 1, 1);
        g.fillStyle = '#5a3a2a';
        g.fillRect(px + bw - 11, G - 4, 3, 4);
        g.fillStyle = '#2f8f4a';
        g.fillRect(px + bw - 10.5, G - 5.5, 0.5, 1.5);
        g.fillRect(px + bw - 9.5, G - 5, 0.5, 1);
      } else if (kind < 0.34) {
        g.fillStyle = '#ffcf8a';
        g.fillRect(px + 4, gf + 1, bw - 14, 9);
        g.fillStyle = '#d8d4c4';
        g.fillRect(px + 4, gf + 7, bw - 14, 3);
        g.fillStyle = '#8a8cab';
        g.fillRect(px + 4, gf + 7, bw - 14, 0.5);
        sign('DÖNER', '#8a1a1a', '#ffd27a', 'rgba(255,200,100,.25)');
        dyn.push(['spit', px + 8, gf + 1.5]);
        g.fillStyle = '#3a2a20';
        g.fillRect(px + bw - 9, gf, 5, 12);
        g.fillStyle = '#ffcf8a';
        g.fillRect(px + bw - 8, gf + 1, 3, 5);
        for (let i = 0; i < 3; i++) {
          g.fillStyle = ['#2f8f4a', '#c84a4a', '#e8e0c0'][i];
          g.fillRect(px + 14 + i * 2.5, gf + 6, 2, 1);
        }
      } else if (kind < 0.44) {
        g.fillStyle = '#2a1430';
        g.fillRect(px + 4, gf + 1, bw - 14, 9);
        g.fillStyle = '#6a2a4a';
        for (let i = 0; i < 4; i++) g.fillRect(px + 6 + i * 4, gf + 3, 1.5, 6);
        g.fillStyle = 'rgba(255,140,90,.35)';
        g.fillRect(px + 4, gf + 1, bw - 14, 2);
        const r_ = sign('BAR', '#140818', '#ff6aa8', 'rgba(255,90,160,.35)', 0.75);
        neon.push(r_);
        g.fillStyle = '#1a0e14';
        g.fillRect(px + bw - 9, gf, 5, 12);
        g.fillStyle = '#ff6aa8';
        g.fillRect(px + bw - 7.5, gf + 2, 0.5, 0.5);
      } else if (kind < 0.52) {
        g.fillStyle = '#e8f0ff';
        g.fillRect(px + 4, gf + 1, bw - 16, 9);
        g.fillStyle = '#b8c8e8';
        g.fillRect(px + 6, gf + 3, 3, 5);
        g.fillStyle = '#3a3a5a';
        g.fillRect(px + 7, gf + 4, 1, 1.5);
        g.fillStyle = '#c8a070';
        g.fillRect(px + 12, gf + 3, 4, 0.5);
        sign('FRISEUR', '#1f3a6a', '#ffffff', 0);
        dyn.push(['pole', px + bw - 8, gf + 1]);
        g.fillStyle = '#2a2a4a';
        g.fillRect(px + bw - 11, gf, 2, 12);
      } else if (kind < 0.7) {
        const aw = bw - 8;
        for (let i = 0; i < aw; i += 4) {
          g.fillStyle = (i / 4) % 2 ? '#e9e3d3' : '#2f8f7a';
          g.fillRect(px + 4 + i, gf - 3, Math.min(4, aw - i), 4);
        }
        g.fillStyle = '#e8ecff';
        g.fillRect(px + 4, gf - 4, aw, 1);
        g.fillStyle = 'rgba(0,0,0,.3)';
        g.fillRect(px + 4, gf + 1, aw, 1);
        sign(
          ['KIOSK', 'BLUMEN', 'BIO', 'BÄCKER', 'BUCH', 'VINYL'][(rnd() * 6) | 0],
          '#1a3a34',
          '#e9e3d3',
          0,
        );
        if (rnd() < 0.6) {
          const bx = px + bw - 12;
          g.strokeStyle = '#14163a';
          g.lineWidth = 0.8;
          for (const wx of [bx, bx + 7]) {
            g.beginPath();
            g.arc(wx + 0.5, G - 3.5, 3, 0, 7);
            g.stroke();
          }
          g.fillStyle = '#14163a';
          g.fillRect(bx, G - 6, 8, 0.8);
          g.fillRect(bx + 3, G - 8, 0.8, 3);
          g.fillRect(bx + 6, G - 9, 2, 0.8);
        }
        g.fillStyle = '#22224a';
        g.fillRect(px + 5, gf + 2, aw - 2, 9);
        g.fillStyle = '#4a4a8c';
        g.fillRect(px + 6, gf + 3, 2, 2);
        for (let i = px + 7; i < px + aw; i += 3) {
          g.fillStyle = ['#ff7a8a', '#ffd25f', '#b6ff5f'][(i | 0) % 3];
          g.fillRect(i, gf + 8, 1.5, 1.5);
        }
      } else {
        const dx = px + (bw >> 1) - 4;
        g.fillStyle = '#1a1a3d';
        g.fillRect(dx, gf - 1, 8, 13);
        g.fillStyle = '#4a3020';
        g.fillRect(dx + 1, gf + 4, 6, 8);
        g.fillStyle = '#6a4a30';
        g.fillRect(dx + 1, gf + 4, 0.5, 8);
        g.fillRect(dx + 4, gf + 4, 0.5, 8);
        g.fillStyle = '#ffd27a';
        g.fillRect(dx + 1, gf, 6, 3);
        g.fillStyle = '#c9ccd6';
        g.fillRect(dx + 6.5, gf + 7, 0.5, 1);
        for (let k = 0; k < 2; k++) {
          const tx = px + 3 + rnd() * (bw - 16),
            ty = gf + 4 + rnd() * 3,
            c1 = ['#ff5fa2', '#5fd3ff', '#b6ff5f', '#ffd25f', '#a07fc0'][(rnd() * 5) | 0];
          g.strokeStyle = '#14163a';
          g.lineWidth = 1.6;
          g.beginPath();
          g.moveTo(tx, ty + 2);
          for (let q = 1; q < 6; q++) g.lineTo(tx + q * 1.6, ty + 2 + Math.sin(q * 1.7 + k) * 2);
          g.stroke();
          g.strokeStyle = c1;
          g.lineWidth = 0.9;
          g.stroke();
        }
        if (rnd() < 0.7) {
          const pxx = px + bw - 12;
          g.fillStyle = ['#e9e3d3', '#ffd25f', '#5fd3ff'][(rnd() * 3) | 0];
          g.fillRect(pxx, gf + 1, 5, 7);
          g.fillStyle = '#14163a';
          g.fillRect(pxx + 0.5, gf + 2, 4, 1);
          g.fillRect(pxx + 0.5, gf + 4, 3, 0.5);
          g.fillRect(pxx + 0.5, gf + 5, 4, 0.5);
          g.fillStyle = '#c84a4a';
          g.fillRect(pxx + 0.5, gf + 6, 2, 1);
        }
        if (rnd() < 0.45) {
          // the street sign on the corner, as long as its name: a white rim, the blue plate,
          // the letters with a pixel of room all round
          const nm = ['ORANIEN', 'ADALBERT', 'SKALITZER', 'WRANGEL'][(rnd() * 4) | 0],
            sw = txtW(nm, 0.5) + 2,
            sx = px + 2;
          g.fillStyle = '#ffffff';
          g.fillRect(sx - 0.5, gf - 7, sw + 1, 5);
          g.fillStyle = '#1f3a6a';
          g.fillRect(sx, gf - 6.5, sw, 4);
          pxText(g, nm, sx + 1, gf - 5.75, '#ffffff', 0.5);
        }
      }
    }
    let px = 0,
      prev = '';
    while (px < 480) {
      const r = rnd();
      let ty = r < 0.14 ? 'wand' : r < 0.34 ? 'neu' : r < 0.46 ? 'eck' : 'alt';
      if (ty === prev && ty !== 'alt') ty = 'alt';
      let bw =
        (ty === 'wand' ? 26 + rnd() * 16 : ty === 'eck' ? 48 + rnd() * 14 : 38 + rnd() * 26) | 0;
      if (px + bw > 456) bw = 480 - px;
      if (ty === 'eck' && bw < 46) ty = 'alt';
      const bh =
        (ty === 'neu'
          ? maxH * (0.84 + rnd() * 0.16)
          : minH + rnd() * (maxH - minH) * (ty === 'wand' ? 1 : 0.85)) | 0;
      if (ty === 'wand') brandwand(px, bw, bh);
      else {
        if (ty === 'neu') neubau(px, bw, bh);
        else altbau(px, bw, bh, ty === 'eck' ? 14 : 0);
        shop(px, bw);
      }
      shadeB(px, G - bh, bw, bh);
      px += bw + 1;
      prev = ty;
    }
  });
  yield;
  const near = layer(384, H, (g) => {
    const dy = G - 46;
    for (let p = 68; p < 384; p += 96) {
      const ly = G - 40,
        rg = g.createRadialGradient(p + 2, ly + 3, 2, p + 2, ly + 3, 30);
      rg.addColorStop(0, 'rgba(255,205,130,.32)');
      rg.addColorStop(1, 'rgba(255,205,130,0)');
      g.fillStyle = rg;
      g.fillRect(p - 28, ly - 27, 60, 60);
      g.fillStyle = 'rgba(255,215,150,.07)';
      for (let k = 0; k < 40; k++)
        g.fillRect((p + 2 - k * 0.3) | 0, ly + 3 + k, ((k * 0.6) | 0) + 4, 1);
    }
    for (let p = 44; p < 384; p += 192) {
      const ty = G - 36;
      g.fillStyle = '#2a2038';
      g.fillRect(p + 9, ty + 10, 3, 26);
      g.fillRect(p + 7, G - 2, 7, 2);
      const cs = ['#1d4638', '#25594a', '#2f6b55', '#3a7d60'];
      for (let i = 0; i < 90; i++) {
        const a = rnd() * 6.283,
          r = Math.sqrt(rnd());
        g.fillStyle = cs[Math.min(3, (r < 0.5 ? 2 : 0) + (rnd() < 0.5 ? 1 : 0))];
        g.fillRect((p + 10 + Math.cos(a) * r * 13) | 0, (ty + Math.sin(a) * r * 11) | 0, 2, 2);
      }
    }
    // the U1 viaduct: track with the third rail on top, a riveted lattice girder whose lower
    // edge arches between the cast-iron columns (every 96, under the lamps' gaps)
    const R = (a, b, w, h, c) => {
        g.fillStyle = c;
        g.fillRect(a, b, w, h);
      },
      VC = '#2c2a55',
      VL = '#4b4880',
      VM = '#38356a';
    R(0, dy - 3, 384, 2, '#1c1b3a');
    for (let i = 0; i < 384; i += 4) R(i + 0.5, dy - 3, 2.5, 1.5, '#34324f');
    R(0, dy - 4, 384, 1, '#5a5c7a');
    R(0, dy - 4.5, 384, 0.5, '#b8bad8');
    R(0, dy - 2, 384, 0.5, '#5a587e');
    for (let i = 2; i < 384; i += 8) R(i, dy - 2, 0.5, 1, '#5a587e');
    R(0, dy - 1, 384, 4, VC);
    R(0, dy - 1, 384, 1, VL);
    R(0, dy + 9, 384, 2, VC);
    for (let i = 0; i < 384; i += 2) {
      R(i + 0.5, dy + 1.5, 0.5, 0.5, VM);
      R(i + 1.5, dy + 10, 0.5, 0.5, VM);
    }
    for (let i = 0; i < 384; i += 6)
      for (let k = 0; k < 6; k++) {
        R(i + k, dy + 3 + k, 1, 1, VC);
        R(i + 5 - k, dy + 3 + k, 1, 1, VC);
        R(i + k, dy + 3 + k, 0.5, 0.5, VM);
      }
    for (let i = 0; i < 384; i += 12) R(i, dy + 3, 1, 6, VC);
    for (let i = 0; i < 384; i++) {
      const m = (i + 0.5 - 68 + 96) % 96,
        u = Math.min(m, 96 - m) / 48,
        d = hp(6 * u * u * u);
      if (d <= 0) continue;
      R(i, dy + 11, 1, d, VC);
      R(i, dy + 10.5 + d, 1, 0.5, '#4f4a80');
      if (d > 1.5) R(i, dy + 9 + d, 1, 0.5, VM);
    }
    for (let p = 20; p < 384; p += 96) {
      // column: abacus and a flaring capital with volutes, a fluted shaft with a ring, a stone base
      const cx = p + 2,
        ct = dy + 16,
        st = ct + 5;
      R(cx - 5, ct, 10, 1, VM);
      R(cx - 5, ct, 10, 0.5, VL);
      for (let k = 1; k < 5; k++) R(cx - 4.5 + k * 0.5, ct + k, 9 - k, 1, VC);
      R(cx - 4, ct + 1.5, 0.5, 0.5, VL);
      R(cx + 3.5, ct + 1.5, 0.5, 0.5, VL);
      R(cx - 2, st, 4, G - st, VC);
      R(cx - 2, st, 1, G - st, '#423f7a');
      R(cx - 0.25, st, 0.5, G - st, VM);
      R(cx + 1.5, st, 0.5, G - st, '#221f48');
      R(cx - 2.5, G - 12, 5, 1.5, VM);
      R(cx - 2.5, G - 12, 5, 0.5, VL);
      R(cx - 3, G - 6, 6, 2, VC);
      R(cx - 4, G - 4, 8, 4, '#3a3760');
      R(cx - 4, G - 4, 8, 0.5, '#55528a');
      R(cx + 2, G - 4, 2, 4, 'rgba(0,0,0,.25)');
      R(cx - 4, G - 4.5, 8, 0.5, SN);
    }
    for (let i = 0; i < 384; i++) {
      if (rnd() < 0.6) R(i, dy - 1.5, 1, 0.5, 'rgba(232,236,255,.8)');
      if (rnd() < 0.15) R(i, dy - 3, 0.5, 0.5, SN);
    }
    {
      const p = 116;
      g.fillStyle = '#1f5bb5';
      g.fillRect(p - 2, dy + 23, 8, 8);
      g.fillStyle = '#fff';
      g.fillRect(p - 1, dy + 24, 1, 5);
      g.fillRect(p + 4, dy + 24, 1, 5);
      g.fillRect(p, dy + 29, 4, 1);
    }
    for (const p of [138, 330]) {
      const lt = G - 30;
      g.fillStyle = '#2a4a3e';
      g.fillRect(p - 1, lt - 3, 12, 3);
      g.fillRect(p + 3, lt - 6, 4, 3);
      g.fillRect(p - 1, G - 2, 12, 2);
      const pc = ['#f07f1d', '#e9e3d3', '#5fd3ff', '#ff5fa2', '#ffd27a', '#2f8f7a'];
      for (let y = lt; y < G - 2; y += 4) {
        g.fillStyle = pc[(rnd() * 6) | 0];
        g.fillRect(p, y, 10, 4);
        g.fillStyle = 'rgba(20,22,58,.45)';
        for (let i = 0; i < 3; i++)
          g.fillRect((p + 1 + rnd() * 7) | 0, (y + 1 + rnd() * 2) | 0, 2, 1);
      }
      g.fillStyle = 'rgba(0,0,0,.25)';
      g.fillRect(p + 7, lt, 3, G - 2 - lt);
      g.fillStyle = '#e8ecff';
      g.fillRect(p - 1, lt - 4, 12, 1);
      g.fillRect(p + 3, lt - 7, 4, 1);
    }
    for (let p = 68; p < 384; p += 96) {
      const ly = G - 40;
      g.fillStyle = '#1d1c40';
      g.fillRect(p + 1, ly, 2, 40);
      g.fillRect(p - 1, ly - 2, 6, 3);
      g.fillRect(p, G - 3, 4, 3);
      g.fillStyle = '#ffe2a0';
      g.fillRect(p, ly + 1, 4, 2);
    }
  });
  // the railing along the viaduct, drawn in front of the train (dNear)
  const rail = layer(384, 7, (g) => {
    g.fillStyle = '#2c2a55';
    for (let i = 0; i < 384; i += 4) g.fillRect(i, 1, 0.5, 5);
    g.fillRect(0, 1, 384, 0.5);
    g.fillRect(0, 3.5, 384, 0.5);
    g.fillStyle = '#4b4880';
    g.fillRect(0, 0.5, 384, 0.5);
    g.fillStyle = SN;
    for (let i = 0; i < 384; i++) if (rnd() < 0.5) g.fillRect(i, 0, 1, 0.5);
  });
  // the U1 train: three small-profile cars with doors, lit windows and passengers, a cab at
  // each end, the green U1 sign; drawn once here, drawTrain (js/scenery.js) moves it
  const train = layer(136, 18, (g) => {
    const R = (a, b, w, h, c) => {
        g.fillStyle = c;
        g.fillRect(a, b, w, h);
      },
      ty = 4,
      PC = ['#4a3a3a', '#3a3048', '#5a4030', '#2e3a4a'];
    for (let c = 0; c < 3; c++) {
      const cx = 2 + c * 44,
        segs = [
          [1.5, 10.5],
          [15.5, 28.5],
          [33.5, 40.5],
        ];
      if (!c) segs.shift();
      if (c === 2) segs[segs.length - 1][1] = 37;
      R(cx - 0.5, ty - 1.5, 43, 12, '#1a1206');
      R(cx, ty, 42, 9, '#f2c200');
      R(cx + 1, ty - 1, 40, 1, '#c99d00');
      R(cx + 1, ty - 1.5, 40, 0.5, SN);
      R(cx, ty, 42, 0.5, '#ffe066');
      R(cx + 1, ty + 1.5, 40, 4, '#2a2238');
      for (const [a, b] of segs) {
        R(cx + a, ty + 2, b - a, 3, '#fff3c4');
        for (let q = a + 0.5; q < b - 1; q += 1.5)
          if (rnd() < 0.45) {
            const up = rnd() < 0.35,
              pc = PC[(rnd() * 4) | 0];
            R(cx + q, ty + (up ? 2.5 : 3.5), 1, 1, pc);
            R(cx + q - 0.25, ty + (up ? 3.5 : 4.5), 1.5, up ? 1.5 : 0.5, pc);
          }
        for (let w = a + 3.5; w < b - 0.5; w += 3.5) R(cx + w, ty + 2, 0.5, 3, '#c9a860');
      }
      for (const d of [11, 29]) {
        R(cx + d, ty + 0.5, 4, 8.5, '#e0b000');
        R(cx + d + 0.5, ty + 2, 1.25, 3.5, '#fff3c4');
        R(cx + d + 2.25, ty + 2, 1.25, 3.5, '#fff3c4');
        R(cx + d + 1.75, ty + 0.5, 0.5, 8.5, '#a88400');
        R(cx + d, ty + 0.5, 0.5, 8.5, '#b89000');
        R(cx + d + 3.5, ty + 0.5, 0.5, 8.5, '#b89000');
      }
      R(cx, ty + 7, 42, 2, '#d8a800');
      R(cx, ty + 7, 42, 0.5, '#a88400');
      R(cx + 1, ty + 9, 40, 1, '#2a1e0a');
      for (const b of [4, 30]) {
        R(cx + b, ty + 9.5, 8, 1.5, '#1a1206');
        for (const w of [b + 1, b + 5]) {
          R(cx + w, ty + 10, 2, 2, '#111');
          R(cx + w + 0.5, ty + 9.5, 1, 3, '#111');
          R(cx + w + 0.75, ty + 10.75, 0.5, 0.5, '#6a6a7a');
        }
      }
      if (c < 2) R(cx + 42, ty + 1, 2, 7, '#2a1e0a');
      if (!c || c === 2) {
        // cab: windscreen with the driver (front) or dark (back), lights below
        const wx = c ? cx + 37.5 : cx + 0.5;
        R(wx, ty + 1.5, 4, 4, '#1e2a44');
        R(wx + 0.5, ty + 2, 3, 0.5, '#6a8ac0');
        if (!c) {
          R(cx + 2.5, ty + 3, 1, 1, PC[0]);
          R(cx + 2.25, ty + 4, 1.5, 1.5, PC[0]);
          R(cx + 0.5, ty + 0.5, 4, 1, '#1a1206');
          for (let i = 0; i < 4; i += 1) R(cx + 1 + i, ty + 0.75, 0.5, 0.5, '#ff9a2e');
          R(cx + 5, ty + 2, 4.5, 3, '#7dad4c');
          pxText(g, 'U1', cx + 5.5, ty + 2.25, '#ffffff', 0.5);
          R(cx + 0.5, ty + 6.5, 1, 1, '#fff8e0');
        } else R(cx + 40.5, ty + 6.5, 1, 1, '#ff4a3a');
        g.clearRect(c ? cx + 41.5 : cx - 0.5, ty - 1.5, 1, 1);
      }
    }
  });
  // the headlight's beam ahead of the train, added as light
  const beam = layer(36, 10, (g) => {
    const gr = g.createLinearGradient(36, 0, 0, 0);
    gr.addColorStop(0, 'rgba(255,240,200,.45)');
    gr.addColorStop(1, 'rgba(255,240,200,0)');
    g.fillStyle = gr;
    g.beginPath();
    g.moveTo(36, 4);
    g.lineTo(0, 0);
    g.lineTo(0, 10);
    g.lineTo(36, 6);
    g.fill();
  });
  yield;
  const gnd = layer(64, H - G, (g, w, h) => {
    const sw = port ? 30 : h;
    g.fillStyle = '#4a4c6c';
    g.fillRect(0, 0, w, sw);
    g.fillStyle = '#9a9cbc';
    g.fillRect(0, 0, w, 1);
    g.fillStyle = '#6e7092';
    g.fillRect(0, 1, w, 1);
    mosaic(g, w, 3, 7);
    const sy = 8,
      sh = port ? 14 : Math.max(6, sw - 12);
    g.fillStyle = '#5c5f82';
    g.fillRect(0, sy, w, sh);
    g.fillStyle = '#3a3c5a';
    for (let xx = 0; xx < w; xx += 16) g.fillRect(xx, sy, 1, sh);
    g.fillRect(0, sy + sh, w, 1);
    g.fillStyle = '#6a6d92';
    for (let xx = 1; xx < w; xx += 16) g.fillRect(xx, sy, 14, 1);
    g.fillStyle = '#53567a';
    for (let i = 0; i < 8; i++) g.fillRect((rnd() * w) | 0, (sy + 1 + rnd() * (sh - 2)) | 0, 1, 1);
    mosaic(g, w, sy + sh + 2, sw - 1);
    g.fillStyle = '#e8ecff';
    for (let i = 0; i < w; i++) {
      if (rnd() < 0.55) g.fillRect(i, 2, 1, 1);
      if (rnd() < 0.3) g.fillRect(i, 3 + ((rnd() * 3) | 0), 1, 1);
    }
    for (let xx = 0; xx < w; xx += 16) if (rnd() < 0.6) g.fillRect(xx, sy + 1, 1, sh - 2);
    // a draw of the seeded random numbers that only keeps the zone looking as it always did
    rnd();
    g.fillStyle = '#c9a24a';
    g.fillRect(40, sy + sh + 3, 3, 3);
    g.fillStyle = '#e8c870';
    g.fillRect(40, sy + sh + 3, 3, 1);
    if (port) {
      g.fillStyle = '#8a8cab';
      g.fillRect(0, sw, w, 3);
      g.fillStyle = '#6a6c8a';
      g.fillRect(0, sw + 2, w, 1);
      g.fillStyle = '#22233a';
      g.fillRect(0, sw + 3, w, h - sw - 3);
      g.fillStyle = '#d6dcf0';
      for (let i = 0; i < w; i++) if (rnd() < 0.6) g.fillRect(i, sw + 3 + ((rnd() * 2) | 0), 1, 1);
      g.fillStyle = '#2c2d48';
      for (let i = 0; i < 40; i++)
        g.fillRect((rnd() * w) | 0, (sw + 4 + rnd() * (h - sw - 5)) | 0, 1, 1);
      g.fillStyle = '#d8d4c4';
      g.fillRect(8, sw + 15, 24, 2);
    }
  });
  return {
    far,
    mid,
    near,
    gnd,
    blinks: bl,
    lamps: [68, 164, 260, 356],
    lampY: G - 40,
    dFar: (off) => {
      const o = hp(-((off * 0.12) % 640));
      craneHook(o + 470, CRY, FC);
      craneHook(o + 1110, CRY, FC);
    },
    dNear: (off) => {
      drawTrain(train, beam);
      tile(rail, off * 0.6, G - 52);
    },
    wins,
    neon,
    dyn,
    chim,
    walk: 6,
  };
}
