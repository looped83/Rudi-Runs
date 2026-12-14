/*
 * Spreeufer. The panorama follows the distance within this lap. The attract
 * run's scroll offset can be arbitrarily large, so only repeating materials
 * and street furniture follow that offset.
 */
'use strict';
const SP_ART = ['spBridge', 'spCity', 'spProps', 'spStone', 'kzRail', 'kzClouds'].map($);
const spreeReady = () => SP_ART.every((img) => img.complete && img.naturalWidth);
if (!spreeReady())
  addEventListener(
    'load',
    () => {
      if (!spreeReady()) return;
      if (zPre?.z === 1) zPre = null;
      ZC[1] = null;
      if (W && st !== 'run' && st !== 'dying' && (zA === 1 || zB === 1)) draw();
    },
    { once: true },
  );

// Sample short rows from the actual masonry and windows once at layout time.
// The reflection travels with its source. Gaps reveal the ripples below.
function spreeMirror(pic, depth, lights) {
  return layer(
    pic.lw,
    depth,
    (g, w, h) => {
      const pixelSize = 1 / artScale;
      for (let i = 0; i < h * artScale; i++) {
        const y = i * pixelSize,
          u = y / h,
          shift = hp((rnd() - 0.5) * (1 + 7 * u) + Math.sin(y * 2.7) * 0.8);
        g.globalAlpha = (0.38 + rnd() * 0.42) * (1 - u);
        g.drawImage(
          pic,
          0,
          Math.max(0, pic.height - 2 - Math.floor(i * 1.6)),
          pic.width,
          2,
          shift,
          y,
          w,
          pixelSize,
        );
      }
      for (const px of lights) {
        for (let i = 0; i < h * artScale; i++) {
          const y = i * pixelSize,
            u = y / h;
          if (rnd() < 0.29) continue;
          const span = 1 + rnd() * 3 + u * 5;
          g.fillStyle = rnd() < 0.23 ? '#fff0c9' : '#ffb462';
          g.globalAlpha = (0.14 + rnd() * 0.54) * (1 - u);
          g.fillRect(hp(px - span * 0.5 + (rnd() - 0.5) * (3 + u * 7)), y, span, pixelSize);
        }
      }
    },
    artScale,
  );
}

function spreeWater(depth) {
  return layer(
    413,
    depth,
    (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#504359');
      grad.addColorStop(0.31, '#262841');
      grad.addColorStop(0.74, '#39405a');
      grad.addColorStop(1, '#191e34');
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      const colors = ['#141629', '#858ba4', '#e7c8b7', '#8e8ab3', '#13152b'];
      for (let i = 0; i < w * h * 0.19; i++) {
        const px = hp(rnd() * w),
          y = hp(rnd() * h),
          len = hp((0.6 + rnd() * 7) * (0.6 + y / h));
        g.fillStyle = colors[i % colors.length];
        g.globalAlpha = 0.04 + rnd() * 0.26;
        g.fillRect(px, y, len, 1 / artScale);
        if (px + len > w) g.fillRect(px - w, y, len, 1 / artScale);
      }
    },
    artScale,
  );
}

// Cut on downpipes, sharing the stone quay. Varying rooflines leave
// glimpses of the more distant skyline between the gables.
function spreeBank(city, scale) {
  const blocks = [
    [19, 322, 53],
    [322, 423, 65],
    [423, 589, 50],
    [589, 785, 44],
    [785, 987, 48],
    [987, 1118, 61],
    [1118, 1254, 52],
    [1254, 1305, 54],
    [1305, 1553, 42],
    [1553, 1617, 49],
    [1617, 1813, 59],
    [1813, 1925, 46],
    [1925, 2053, 60],
    [2053, 2150, 55],
  ];
  const width = Math.round(546 * scale),
    height = Math.round(65 * scale);
  return layer(
    width,
    height,
    (g, w, h) => {
      g.imageSmoothingQuality = 'high';
      for (const [a, b, size] of blocks) {
        const left = Math.round((w * (a - 19)) / 2131),
          right = Math.round((w * (b - 19)) / 2131);
        const bh = Math.round(size * scale);
        g.drawImage(city, a, 273, b - a, 247, left, h - bh, right - left, bh);
      }
      g.globalCompositeOperation = 'source-atop';
      g.fillStyle = 'rgba(57,52,84,.34)';
      g.fillRect(0, 0, w, h);
    },
    artScale,
  );
}

function* spreeBuild() {
  const [masonry, city, objects, stone, rail, cloudsPic] = SP_ART,
    curb = G - (ROAD ? 7 : 19),
    scale = Math.min(1.23, Math.max(0.42, curb / 226)),
    units = (v) => Math.round(v * scale),
    waterline = curb - units(52),
    quay = waterline - units(13),
    skyBase = quay - units(24),
    cityH = Math.max(8, Math.min(skyBase - 20, units(94))),
    cityW = Math.max(W + 300, units(765)),
    panorama = kzSlice(city, 0, 0, 2172, 256, cityW, cityH),
    cloudBank = winterClouds(cloudsPic, scale);
  yield;
  const facades = spreeBank(city, scale),
    bankMirror = spreeMirror(
      facades,
      units(44),
      [70, 140, 200, 299, 434, 500, 630, 774, 902, 1095, 1232, 1370, 1565, 1673, 1871, 2046].map(
        (v) => (facades.lw * (v - 19)) / 2131,
      ),
    ),
    water = spreeWater(G - quay + 1);
  yield;
  const bridgeW = Math.max(units(374), Math.round(W * 0.79)),
    bridgeH = units(111),
    bridge = kzSlice(masonry, 16, 30, 2140, 653, bridgeW, bridgeH),
    mirror = spreeMirror(
      bridge,
      units(48),
      [225, 513, 724, 970, 1203, 1447, 1699, 1946].map((v) => (bridgeW * (v - 16)) / 2140),
    ),
    track = waterline - Math.round((bridgeH * 249) / 653),
    train = kzSlice(rail, 24, 105, 1484, 153, units(106), units(11)),
    crossing = ['u1', 0, track, bridgeW, train];
  yield;
  // Embankments at the ends of the bridge, with the railway continuing
  // behind the houses. The cutwaters hide the joints against the quay.
  const west = kzSlice(city, 1305, 273, 508, 247, units(146), units(69)),
    east = kzSlice(city, 19, 273, 570, 247, units(155), units(76)),
    westMirror = spreeMirror(west, units(43), [units(14), units(72), units(116)]),
    eastMirror = spreeMirror(east, units(43), [units(21), units(90), units(130)]);
  yield;
  const dock = layer(
    48,
    17,
    (g) => {
      const { F } = pen(g);
      // Snow, timber facing, mooring piles and the slack chain.
      F(0, 7, 48, 4, '#1d1926');
      F(0, 7, 48, 1, '#aaa9bc');
      for (let i = 0; i < 48; i += 2) {
        F(i, 6.5, 2, 0.5, rnd() < 0.7 ? '#dee1ec' : '#9397a9');
        F(i, 8, 1.7, 1.5, rnd() < 0.45 ? '#795242' : '#553e3c');
        F(i, 10, 1.8, 0.5, '#463136');
      }
      for (const p of [2, 22, 42]) {
        F(p, 2, 3, 12, '#131527');
        F(p + 0.5, 2, 1, 11, '#48405a');
        F(p - 0.5, 1.5, 4, 1, '#848096');
        F(p, 1, 3, 0.5, '#dfe5eb');
        F(p - 1, 13, 5, 0.5, '#777792');
        F(p + 0.5, 14, 3, 0.5, '#17192a');
        F(p - 0.5, 15, 3, 0.5, '#24263b');
        if (p < 42)
          for (let j = 0; j < 20; j++) {
            const dy = hp(Math.sin((j * Math.PI) / 20) * 2.5);
            F(p + 1 + j, 3 + dy, 1, 0.65, '#19152b');
            F(p + 1 + j, 3 + dy, 0.5, 0.3, '#b3a399');
          }
      }
    },
    artScale,
  );
  const ship = kzSlice(city, 94, 531, 811, 177, 64, 14),
    tug = kzSlice(city, 989, 531, 335, 177, units(36), units(19)),
    cabin = kzSlice(city, 1450, 560, 602, 148, units(74), units(18)),
    cabinMirror = spreeMirror(cabin, units(14), [15, 30, 44, 59].map(units)),
    tugMirror = spreeMirror(tug, units(13), [units(22)]),
    ice = layer(828, 16, (g) => spreeIce(g, 0), artScale),
    berthY = waterline + units(22),
    // Keep the original silhouettes, window lights, chimney and pennant.
    // These are relative to the moored boats, with no second copy upstream.
    mooredLife = {
      windowAlpha: 0.18,
      wins: [18, 30, 44, 55].map((p) => [units(p), berthY - units(10), true, units(5), units(4)]),
      chim: [[units(32), berthY - units(16)]],
      dyn: [['flag', 390, berthY - units(14), 0, ['#1a1a1a', '#d8343a', '#ffd25f']]],
    };
  yield;
  const promenade = yield* spreePromenade(objects, stone, curb, scale);
  const progress = () => (dist % (ZLEN * NZ)) - 1.5 * ZLEN;
  const snap = (v) => Math.round(v * frameScale) / frameScale;
  function back(off) {
    const d = progress(),
      towerX = snap(W * 0.19 - d * 0.016),
      skylineX = towerX - Math.round((cityW * 421) / 2172);
    di(panorama, skylineX, skyBase - cityH);
    if (((t * 1.5) | 0) % 2) {
      const tip = skyBase - cityH + Math.round((cityH * 13) / 256);
      rect(towerX - 0.5, tip, 1, 1, '#ff6865');
      xl(towerX, tip, 6, 0.65, 'bcn');
    }
    kzStrip(water, off * 0.115, quay);
    const scroll =
      (((facades.lw * 0.42 - W * 0.5 + d * 0.034) % facades.lw) + facades.lw) % facades.lw;
    kzStrip(facades, scroll, quay - facades.lh);
    kzStrip(bankMirror, scroll, quay);
  }
  function mid(off) {
    // One crossing per zone. The towers stay together even in portrait.
    const left = snap((W - bridgeW) * 0.5 - progress() * Math.min(0.079, W * 0.00026)),
      right = left + bridgeW;
    // Hide the clipped train ends behind the abutments and the towers.
    DYN.u1(left, track, crossing);
    di(west, left - west.lw + units(9), waterline - west.lh);
    di(westMirror, left - west.lw + units(9), waterline);
    di(east, right - units(9), waterline - east.lh);
    di(eastMirror, right - units(9), waterline);
    di(bridge, left, waterline - bridgeH);
    DYN.glint(left + bridgeW * 0.446, waterline - bridgeH * 0.165, null, 0.18);
    DYN.glint(left + bridgeW * 0.555, waterline - bridgeH * 0.165, null, 0.18);
    di(mirror, left, waterline);
    drawSpree(off, ship, waterline + units(4));
    const mooring = snap(W * 0.5 - progress() * 0.16);
    di(cabin, mooring - 222, berthY - cabin.lh);
    di(cabinMirror, mooring - 222, berthY);
    di(tug, mooring + 166, berthY - tug.lh);
    di(tugMirror, mooring + 166, berthY);
    rect(mooring + 168, berthY - units(14), 0.5, units(10), '#323242');
    drawLife(mooredLife, off, mooring - 222);
    di(dock, mooring - 222 + cabin.lw - 6, berthY - 11);
    di(dock, mooring + 125, berthY - 11);
    x.globalAlpha = 0.6;
    kzStrip(ice, off * 0.21, berthY - 3);
    x.globalAlpha = 1;
  }
  return {
    scene: {
      river: true,
      cloudBank,
      back,
      mid,
      near: promenade.near,
      ground: promenade.ground,
      foreground: promenade.foreground,
    },
    lamps: promenade.lamps,
    lampY: promenade.lampY,
    lampPeriod: promenade.period,
    walk: 4,
    walkY: curb + 6,
    walkScroll: promenade.walkScroll,
  };
}

// A continuous walk, longer than the zone at the railing's scroll rate.
// Positions in each group are centres, leaving the stretches between them open.
function* spreePromenade(objects, stone, curb, scale) {
  const pitch = Math.max(0.76, Math.min(1.06, scale)),
    cut = (sx, sy, sw, sh, w, h) =>
      kzSlice(objects, sx, sy, sw, sh, Math.round(w * pitch), Math.round(h * pitch)),
    bar = cut(120, 86, 470, 414, 49, 42),
    lamp = cut(700, 43, 107, 457, 10, 53),
    tree = cut(882, 26, 420, 479, 54, 62),
    sapling = cut(882, 26, 420, 479, 35, 42),
    pillar = cut(1404, 33, 197, 471, 15, 37),
    bench = cut(27, 665, 260, 184, 26, 15),
    bikes = cut(315, 655, 349, 197, 32, 17),
    ring = cut(685, 570, 137, 281, 10, 23),
    rack = cut(869, 637, 284, 213, 34, 23),
    landing = cut(1190, 563, 178, 286, 16, 27),
    fence = cut(1385, 647, 354, 201, 30, 16),
    period = 3000,
    lamps = [
      32, 168, 321, 462, 608, 759, 922, 1041, 1183, 1355, 1460, 1612, 1757, 1937, 2070, 2203, 2378,
      2491, 2658, 2818, 2958,
    ],
    foot = curb + 3,
    lampY = foot - lamp.lh + hp(lamp.lh * 0.2);
  yield;
  const props = [
    [10, ring],
    [80, tree],
    [111, bench],
    [151, pillar],
    [204, bikes],
    [270, landing],
    [298, rack],
    [349, ring],
    [391, sapling],
    [475, bench],
    [527, bikes],
    [558, tree],
    [634, ring],
    [691, landing],
    [723, rack],
    [807, bar],
    [842, ring],
    [882, bench],
    [951, pillar],
    [1021, bikes],
    [1067, tree],
    [1128, bench],
    [1207, sapling],
    [1291, ring],
    [1333, bikes],
    [1383, pillar],
    [1431, bench],
    [1510, tree],
    [1584, landing],
    [1646, rack],
    [1681, ring],
    [1780, bench],
    [1811, sapling],
    [1879, bikes],
    [1911, pillar],
    [1962, tree],
    [2022, ring],
    [2112, bench],
    [2161, bikes],
    [2225, sapling],
    [2310, tree],
    [2349, bench],
    [2420, ring],
    [2467, landing],
    [2531, bikes],
    [2604, pillar],
    [2640, bench],
    [2690, tree],
    [2764, ring],
    [2850, bench],
    [2894, sapling],
    [2932, bikes],
  ];
  // Split on mortar joints in the stone atlas. The back walk includes the
  // first row of slabs on taller screens. Leave the full-speed lane clear.
  const gutter = G + (ROAD ? 10 : -8),
    joint = ROAD ? 128 : 72,
    lip = ROAD ? 9 : 5,
    walk = kzSlice(stone, 0, 0, 1440, joint, 332, gutter - curb),
    paving = kzSlice(stone, 0, joint, 1440, 418 - joint, 416, H - lip - gutter),
    snowLip = kzSlice(stone, 0, 418, 1440, 62, 465, lip),
    railStrip = layer(
      (fence.lw - 4) * 6,
      fence.lh,
      (g, w, h) => {
        for (let p = 0; p < w; p += fence.lw - 4) g.drawImage(fence, p, 0, fence.lw, h);
      },
      artScale,
    );
  // A narrow drainage joint and the raised granite edge catch the light.
  const stonePen = walk.getContext('2d');
  stonePen.fillStyle = 'rgba(177,187,209,.36)';
  stonePen.fillRect(0, walk.height - artScale - 1, walk.width, 1);
  stonePen.fillStyle = '#171a2a';
  stonePen.fillRect(0, walk.height - artScale, walk.width, artScale);
  yield;
  const pool = layer(
    50,
    46,
    (g) => {
      g.globalAlpha = 0.76;
      g.drawImage(glow, 0, 0, 50, 12);
      g.drawImage(glow, 14, 2, 22, 32);
      for (let i = 0; i < 145; i++) {
        const y = hp(3 + rnd() * 40);
        g.fillStyle = i % 4 ? '#f4af61' : '#ffe6b7';
        g.globalAlpha = (0.1 + rnd() * 0.4) * (1 - y / 46);
        g.fillRect(hp(23 + (rnd() - 0.5) * (7 + y * 0.34)), y, hp(1 + rnd() * 4), 0.5);
      }
    },
    artScale,
  );
  // Snap the camera once so the railing, feet and their paving never
  // round in opposite directions, even at three pixels per world unit.
  function walkScroll(off) {
    return Math.round(off * 0.6 * frameScale) / frameScale;
  }
  // The engine splits zone transitions at G, regardless of the location
  // of the gutter. Clip each pass there without changing either speed.
  function pavingBand(off, scroll, upper) {
    if (zX) {
      x.save();
      x.beginPath();
      x.rect(0, upper ? curb : G, W, upper ? G - curb : H - G);
      x.clip();
    }
    kzStrip(walk, scroll, curb);
    kzStrip(paving, off, gutter);
    rect(0, H - lip, W, lip, '#171a2a');
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = 0.77;
    for (let startX = -(scroll % period); startX < W + 25; startX += period)
      for (const pos of lamps) {
        const px = startX + pos + 2;
        if (px < -25 || px > W + 25) continue;
        di(pool, px - 25, curb);
      }
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
    if (zX) x.restore();
  }
  function near(off) {
    const scroll = walkScroll(off);
    pavingBand(off, scroll, true);
    kzStrip(railStrip, scroll, curb + 1 - fence.lh);
    for (let startX = -(scroll % period); startX < W + 40; startX += period) {
      for (const [pos, pic] of props) {
        const px = startX + pos - pic.lw / 2;
        if (px + pic.lw < 0 || px > W) continue;
        x.drawImage(shadow, px - 1, foot - 1, pic.lw + 2, 2);
        di(pic, px, foot - pic.lh);
      }
      for (const pos of lamps) {
        const px = startX + pos + 2;
        if (px < -8 || px > W + 8) continue;
        di(lamp, px - lamp.lw / 2, foot - lamp.lh);
      }
    }
  }
  function ground(off) {
    if (zX) pavingBand(off, walkScroll(off), false);
  }
  function foreground(off) {
    kzStrip(snowLip, off * 1.16, H - lip);
  }
  return { near, ground, foreground, lamps, period, lampY, walkScroll };
}
