/*
 * Kreuzberg at night. All positions are in world pixels; the atlases keep their
 * own resolution. Each strip has its own pitch, origin and repeat distance.
 * Only the small materials below are baked at layout time. No texture readback.
 */
'use strict';
const KZ_ART = ['kzSkyline', 'kzHouses', 'kzRail', 'kzRoad', 'kzClouds'].map($);
const kzReady = () => KZ_ART.every((img) => img.naturalWidth && img.complete);
const KZ_MAX_SCALE = 1.17,
  U1_LENGTH = 212,
  KZ_LAMP_PERIOD = 440;
function stepU1(dt) {
  tr.x -= (spd * 0.52 + 70) * dt;
  // Include the longest consist when the viewport changes mid-journey.
  if (tr.x < -Math.ceil(U1_LENGTH * KZ_MAX_SCALE)) tr.x = W + 60 + rnd() * 290;
}
// A late or failed image never blocks play. Keep the procedural version until
// the whole set is available. The next frame rebuilds just the first zone.
if (!kzReady())
  addEventListener(
    'load',
    () => {
      if (!kzReady()) return;
      ZC[0] = null;
      mkWalkers();
      if (W && st !== 'run' && st !== 'dying') draw();
    },
    { once: true },
  );

// The source rectangles cut along shared downpipes. The ground floor keeps
// its height as the roof line steps down towards the side streets.
const KZ_BLOCKS = [
  [16, 0, 323, 507],
  [339, 0, 310, 507],
  [649, 0, 263, 507],
  [912, 0, 294, 507],
  [1206, 0, 313, 507],
  [16, 522, 316, 482],
  [332, 522, 304, 482],
  [636, 522, 289, 482],
  [925, 522, 293, 482],
  [1218, 522, 301, 482],
];
const KZ_PROPS = {
  lamp: [62, 682, 55, 305],
  tree: [155, 671, 251, 316],
  column: [445, 697, 110, 291],
  bike: [612, 838, 231, 151],
  sign: [875, 767, 81, 220],
  fence: [1004, 864, 390, 124],
  post: [1447, 865, 36, 123],
};
// Pre-filter once to the pixel grid, then move on whole output pixels.
function kzSlice(img, sx, sy, sw, sh, w, h) {
  const c = document.createElement('canvas');
  c.width = Math.round(w * artScale);
  c.height = Math.round(h * artScale);
  c.lw = w;
  c.lh = h;
  const g = c.getContext('2d');
  g.imageSmoothingQuality = 'high';
  g.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
  return c;
}
function kzStrip(pic, scroll, y) {
  const w = pic.lw;
  for (let px = -Math.round((scroll % w) * frameScale) / frameScale; px < W; px += w)
    di(pic, px, y);
}
function* kzBuild() {
  const [city, houses, rail, street, cloudSheet] = KZ_ART;
  const curb = G - (ROAD ? 10 : 21),
    base = curb - 9,
    scale = Math.min(KZ_MAX_SCALE, Math.max(0.58, base / 208)),
    arch = Math.round(74 * scale),
    span = Math.round(124 * scale),
    track = base + 3 - arch,
    horizon = base - Math.round(56 * scale),
    skyH = Math.max(12, Math.round(Math.min(horizon - 12, 122 * scale))),
    skyW = Math.round(skyH * 3.1),
    // Continue the skyline past the right edge with roofs only, so even
    // a wide landscape phone never shows two television towers.
    skylinePic = kzSlice(city, 0, 0, 1488, 496, skyW, skyH),
    roofs = kzSlice(city, 665, 0, 823, 496, Math.round(skyW * 0.55), skyH),
    // Put the TV tower inside the portrait crop too.
    origin = Math.round(skyW * 0.208 - W * 0.25),
    skylinePeriod = skyW + Math.max(1, Math.ceil((W + 20 - skyW) / roofs.lw)) * roofs.lw;
  yield;
  // Two cloud banks use the existing breeze, but not the same scroll rate.
  const bankWidth = Math.max(254, W + 90);
  const formations = [
    [49, 45, 307, 79, 47, 0, 0.085],
    [472, 48, 224, 77, 39, 0.2, 0.11],
    [452, 205, 286, 84, 59, 0.55, 0.16],
    [24, 180, 359, 118, 78, 0.38, 0.26],
    [30, 360, 354, 108, 76, 1, 0.2],
    [468, 369, 253, 94, 54, 0.68, 0.05],
  ].map(([sx, sy, sw, sh, width, centre, alt], i) => {
    const w = Math.round(width * Math.min(1, scale));
    return {
      pic: kzSlice(cloudSheet, sx, sy, sw, sh, w, Math.round((w * sh) / sw)),
      left: i === 4 ? W - 52 - w / 2 : centre * W - w / 2,
      y: Math.round(G * alt),
    };
  });
  function cloudBank(off, alpha) {
    for (let i = 0; i < formations.length; i++) {
      if (W < 220 && (i === 2 || i === 5)) continue;
      const c = formations[i],
        far = i < 3,
        shift = far ? off * 0.022 + t * 1.5 : off * 0.048 + t * 3.2;
      const px = hp(((((c.left + 90 - shift) % bankWidth) + bankWidth) % bankWidth) - 90);
      if (px > W || px + c.pic.lw < 0) continue;
      x.globalAlpha = alpha * (far ? 0.64 : 0.91);
      di(c.pic, px, c.y);
    }
    x.globalAlpha = 1;
  }
  yield;
  const row = [],
    shopH = Math.round(32 * scale);
  let length = 0;
  // A block needs to be drawn only when it intersects the viewport.
  for (const [which, width, height] of [
    [0, 87, 118],
    [1, 84, 124],
    [2, 69, 99],
    [3, 80, 89],
    [4, 83, 115],
    [5, 86, 109],
    [6, 78, 94],
    [7, 84, 116],
    [8, 70, 102],
    [9, 82, 85],
    [2, 76, 103],
    [6, 87, 115],
    [4, 80, 96],
    [8, 82, 88],
    [3, 81, 110],
    [7, 85, 121],
    [1, 74, 108],
    [9, 80, 96],
    [5, 84, 90],
  ]) {
    const [sx, sy, sw, sh] = KZ_BLOCKS[which],
      w = Math.round(width * scale),
      h = Math.round(height * scale),
      upper = kzSlice(houses, sx, sy, sw, sh - 127, w, h - shopH),
      storey = kzSlice(houses, sx, sy + sh - 127, sw, 127, w, shopH);
    row.push({ left: length, upper, storey });
    length += w;
    yield;
  }
  // The train runs behind the open parapet; the top of the deck hides its wheels.
  const bridge = kzSlice(rail, 77, 338, 1383, 307, 3 * span, arch),
    trainH = Math.round(21 * scale),
    train = kzSlice(rail, 24, 105, 1484, 153, Math.round(U1_LENGTH * scale), trainH),
    lip = Math.round(arch * 0.046);
  yield;
  const roadW = 516,
    gutter = ROAD ? G + 10 : G - 8,
    edge = H - (ROAD ? 11 : 6),
    pavement = kzSlice(street, 0, 0, 1557, 49, roadW, 9),
    parking = kzSlice(street, 0, 49, 1557, 101, roadW, gutter - curb),
    asphalt = kzSlice(street, 0, 150, 1557, 167, roadW, edge - gutter),
    front = kzSlice(street, 0, 317, 1557, 45, roadW, H - edge);
  yield;
  function prop(k, w, h) {
    return kzSlice(rail, ...KZ_PROPS[k], Math.round(w * scale), Math.round(h * scale));
  }
  const lamp = prop('lamp', 10, 59),
    tree = prop('tree', 44, 55),
    sapling = prop('tree', 29, 38),
    pillar = prop('column', 16, 44),
    bike = prop('bike', 24, 16),
    metro = prop('sign', 11, 30),
    fence = prop('fence', 36, 11),
    post = prop('post', 4, 12),
    // Keep at least three clear pixels between the front railings and paws.
    frontScale = Math.min(scale, ROAD ? 0.88 : 0.52),
    nearBike = kzSlice(
      rail,
      ...KZ_PROPS.bike,
      Math.round(32 * frontScale),
      Math.round(21 * frontScale),
    ),
    railing = kzSlice(
      rail,
      ...KZ_PROPS.fence,
      Math.round(55 * frontScale),
      Math.round(16 * frontScale),
    );
  const props = [
    [35, fence],
    [53, bike],
    [153, tree],
    [192, metro],
    [213, pillar],
    [255, sapling],
    [284, bike],
    [363, tree],
    [420, fence],
    [448, bike],
    [493, pillar],
    [550, tree],
    [661, bike],
    [674, bike],
    [701, metro],
    [800, sapling],
    [839, tree],
    [897, fence],
    [984, pillar],
    [1035, tree],
  ];
  const close = [
    [13, post],
    [73, nearBike],
    [96, post],
    [179, post],
    [235, railing],
    [294, railing],
    [415, post],
    [469, post],
    [539, railing],
    [612, post],
    [686, nearBike],
    [767, post],
  ];
  // Prop positions are centres, at the same depth as the pavement.
  function furniture(list, scroll, period, y) {
    for (let startX = -(scroll % period); startX < W + 40; startX += period)
      for (const entry of list) {
        const c = entry[1],
          px = hp(startX + entry[0] - c.lw / 2);
        if (px + c.lw < 0 || px > W) continue;
        x.drawImage(shadow, px - 2, y - 1, c.lw + 4, 2);
        di(c, px, y - c.lh);
      }
  }
  // A soft pool and small broken streaks below each actual lamp. The warm
  // highlights move with the light source; the dark puddles move with the road.
  const glint = layer(42, 40, (g) => {
    g.drawImage(glow, 0, 0, 42, 12);
    g.drawImage(glow, 13, 6, 16, 34);
    for (let j = 0; j < 90; j++) {
      const a = hsh(231 + j),
        b = hsh(613 + j);
      g.fillStyle = j % 3 ? '#ffc677' : '#fff0c1';
      g.globalAlpha = 0.12 + (a % 16) / 100;
      g.fillRect(20 + ((a % 21) - 10) * 0.5, 4 + (b % 64) * 0.5, 0.5 + (b % 7) * 0.5, 0.5);
    }
  });
  const lamps = [6, 116, 226, 336],
    lampY = base + 5 - lamp.lh + hp(lamp.lh * 0.16);
  function back(off) {
    const scroll = origin + off * 0.087;
    for (
      let startX = -hp(((scroll % skylinePeriod) + skylinePeriod) % skylinePeriod);
      startX < W;
      startX += skylinePeriod
    ) {
      if (startX + skyW > 0) di(skylinePic, startX, horizon - skyH);
      for (let p = skyW; p < skylinePeriod; p += roofs.lw)
        if (startX + p + roofs.lw > 0 && startX + p < W) di(roofs, startX + p, horizon - skyH);
    }
  }
  function mid(off) {
    for (
      let startX = -Math.round(((off * 0.35) % length) * frameScale) / frameScale;
      startX < W;
      startX += length
    ) {
      for (const block of row) {
        const px = startX + block.left;
        if (px > W) break;
        if (px + block.upper.lw < 0) continue;
        di(block.upper, px, base - shopH - block.upper.lh);
        di(block.storey, px, base - shopH);
      }
    }
  }
  function near(off) {
    kzStrip(pavement, off * 0.6, base);
    // Snow, ironwork and cable supports on the same vanishing plane.
    const u = off * 0.52,
      wire = track - trainH - 7;
    for (let p = hp(-(u % (span * 2))); p < W + 5; p += span * 2) {
      rect(p, wire, 1.5, trainH + 8, '#1c1c32');
      rect(p + 0.5, wire, 0.5, trainH + 8, '#79788b');
      rect(p - 7, wire + 2, 9, 0.5, '#252137');
    }
    rect(-4, wire + 3, W + 8, 0.5, '#251d37');
    rect(-4, wire + 6, W + 8, 0.5, '#292035');
    if (tr.x < W && tr.x > -train.lw) {
      const X = hp(tr.x),
        Y = track + lip - trainH;
      di(train, X, Y);
      x.globalCompositeOperation = 'lighter';
      x.globalAlpha = 0.55;
      x.drawImage(glow, X - 7, Y + trainH * 0.6 - 6, 14, 14);
      x.globalAlpha = 1;
      x.globalCompositeOperation = 'source-over';
    }
    kzStrip(bridge, u + Math.round(0.59 * span), track);
    furniture(props, off * 0.6, 1100, base + 5);
    for (let p = hp(-((off * 0.6) % KZ_LAMP_PERIOD)); p < W + 6; p += KZ_LAMP_PERIOD)
      for (const l of lamps) {
        const px = p + l + 2;
        if (px < -8 || px > W + 8) continue;
        di(lamp, px - lamp.lw / 2, base + 5 - lamp.lh);
      }
    // At zone seams split the street exactly at G. The part above it
    // uses the sidewalk seam; the rest uses the road's perspective seam.
    if (zX) {
      x.save();
      x.beginPath();
      x.rect(0, curb, W, G - curb);
      x.clip();
      kzStrip(parking, off * 0.83, curb);
      if (gutter < G) kzStrip(asphalt, off, gutter);
      x.restore();
    }
  }
  function ground(off) {
    if (zX) {
      x.save();
      x.beginPath();
      x.rect(0, G, W, H - G);
      x.clip();
    }
    if (!zX || gutter > G) kzStrip(parking, off * 0.83, curb);
    kzStrip(asphalt, off, gutter);
    kzStrip(front, off * 1.22, edge);
    x.globalCompositeOperation = 'lighter';
    x.globalAlpha = 0.52;
    for (let p = hp(-((off * 0.6) % KZ_LAMP_PERIOD)); p < W + 22; p += KZ_LAMP_PERIOD)
      for (const l of lamps) {
        const px = p + l + 2;
        if (px > -22 && px < W + 22) x.drawImage(glint, px - 21, curb - 6, 42, ROAD ? 38 : 24);
      }
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';
    if (zX) x.restore();
  }
  function foreground(off) {
    const foot = H - (ROAD ? 5 : 2);
    furniture(close, off * 1.22, 854, foot);
  }
  return {
    scene: { cloudBank, back, mid, near, ground, foreground },
    lamps,
    lampPeriod: KZ_LAMP_PERIOD,
    lampY,
    walk: 0,
  };
}
