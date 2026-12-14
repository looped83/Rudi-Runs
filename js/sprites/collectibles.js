// The source has uneven margins. The cleaned atlas registers each pose on its centre.
'use strict';
const itemSheet = new Image(),
  itemFrames = Array.from({ length: 32 }, (cell, i) => ({ x: (i % 8) * 192, y: (i >> 3) * 192 })),
  sockLoop = [0, 1, 6, 7, 5, 4, 2, 3];
itemSheet.src = 'js/sprites/collectibles.png';
let itemsDecoded = false;
const itemsReady = itemSheet.decode().then(() => {
  itemsDecoded = true;
});

function itemSprite(g, index, cx, cy, size, angle = 0, width = size) {
  const f = itemFrames[index];
  g.save();
  g.translate(cx, cy);
  if (angle) g.rotate(angle);
  // Only filter the big reduction to device pixels. The scene itself stays nearest-neighbour.
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = 'medium';
  g.drawImage(itemSheet, f.x, f.y, 192, 192, -width / 2, -size / 2, width, size);
  g.restore();
}

function drawCollectible(b) {
  if (!itemsDecoded) return;
  const still = calm || b.bare,
    time = still ? 0 : itemTime + (b.phase || 0),
    cx = Math.round((b.x + 3.5) * frameScale) / frameScale,
    cy = Math.round((G + b.y + 2.5) * frameScale) / frameScale;
  if (b.k === 'treat') {
    const frame = Math.floor(time * 12) % 8;
    itemSprite(x, (b.gold ? 8 : 0) + frame, cx, cy, 10.5);
    if (!still) {
      const shine = Math.pow(Math.max(0, Math.cos(time * 6 * Math.PI)), 6);
      if (shine > 0.04)
        tglowAt(cx - 2, cy - 1, 2.4, b.gold ? '#fff095' : '#ffead0', shine * (b.gold ? 0.6 : 0.28));
      if (b.gold) {
        const q = (time * 0.85) % 1;
        if (q < 0.22)
          twinkle(
            cx + 3,
            cy - 2 - q * 9,
            '#fff6b8',
            Math.sin((q * Math.PI) / 0.22),
            q > 0.05 && q < 0.16,
          );
      }
    }
  } else if (b.k === 'socke') {
    const sway = Math.sin(time * Math.PI * 2);
    itemSprite(x, 24 + sockLoop[Math.floor(time * 8) % 8], cx, cy + 0.65 * sway, 9.5, 0.055 * sway);
  } else {
    // lp is the same normalized hop phase that drives y and the landing sound.
    // Once caught by the magnet the ball travels freely, without ground contacts.
    const lift = -BALL_G - b.y;
    if (b.bh) {
      const sw = Math.max(2, 7 - lift * 0.12);
      x.save();
      x.globalAlpha = Math.max(0.15, 0.5 - lift * 0.01);
      x.imageSmoothingEnabled = true;
      x.drawImage(shadow, cx - sw / 2, G - 1.5, sw, 3);
      x.restore();
    }
    const p = b.lp || 0,
      compression =
        !still && b.bh ? (p < 0.06 ? 1 - p / 0.06 : Math.max(0, (p - 0.985) / 0.015)) : 0,
      rebound =
        !still && b.bh && p < 0.14 && p > 0.06 ? Math.sin(((p - 0.06) * Math.PI) / 0.08) : 0,
      angle = still ? 0 : b.spin || 0;
    if (compression > 0) {
      const h = 7 - 1.65 * compression;
      itemSprite(
        x,
        22,
        cx,
        G - lift - h / 2,
        (h * 192) / 116,
        0,
        ((7 + 1.6 * compression) * 192) / 179,
      );
    } else {
      const flightFrame = rebound > 0 ? 17 : 16;
      itemSprite(
        x,
        flightFrame,
        cx,
        b.lp !== undefined ? G - lift - 3.5 : cy,
        8.75 + rebound * 0.65,
        angle,
        8.75 - rebound * 0.35,
      );
    }
  }
}
