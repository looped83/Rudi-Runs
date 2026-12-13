/*
 * Rudi Runs – last hit. Cells 1–22 play once. In cells 23–36 only the
 * stars move, so keep the resting body registered on the ground.
 */
'use strict';
const STUMBLE_CLIP = {
  grid: JB,
  frames: [],
  // Eye x/y, back y and slope, collar and head angles, tag x/y from head centre.
  poses: [
    [51, 30, 36, -1, 0, 0, -1, 11],
    [51, 32, 37, 0, 0, 0, -1, 11],
    [51, 32, 37, -1, 0, 0, -1, 9],
    [51, 34, 37, 0, 0.03, 0, -1, 11],
    [52, 41, 35, 2, 0.35, 0.15, -3, 11],
    [52, 42, 33, 4, 0.4, 0.18, -3, 11],
    [51, 39, 37, 1, 0.21, 0.06, -2, 11],
    [52, 42, 29, 7, 0.38, 0.22, -3, 11],
    [52, 46, 29, 10, 0.45, 0.33, -5, 8],
    [51, 48, 26, 11, 0.6, 0.41, -6, 5],
    [51, 49, 24, 11, 0.62, 0.42, -6, 5],
    [50, 50, 24, 3, 0.57, 0.4, -5, 5],
    [51, 49, 26, 8, 0.53, 0.34, -5, 5],
    [53, 46, 34, 4, 0.13, 0.03, -3, 7],
    [52, 42, 38, 3, 0.1, 0.01, -1, 11],
    [52, 42, 39, 0, 0.12, 0.04, -1, 11],
    [51, 51, 40, -1, 0.48, 0.22, -3, 4],
    [51, 52, 41, -1, 0.48, 0.22, -3, 4],
    [51, 52, 41, -1, 0.48, 0.22, -3, 4],
    [51, 52, 41, -1, 0.48, 0.22, -3, 4],
    [51, 52, 40, 0, 0.48, 0.22, -3, 4],
    [51, 52, 41, -1, 0.48, 0.22, -3, 4],
  ],
  // Source cell numbers. The outstretched paw (7) precedes the tucked one (5).
  order: [1, 2, 3, 4, 7, 5, 6, 8, 9, 10, 13, 11, 12, 14, 15, 16, 17, 18, 19, 20, 21, 22],
  step: 0.038,
  airStart: 4,
  airHold: 8,
};
loadFrames('stumbleSheet', STUMBLE_CLIP);

const DAZE_CLIP = {
  sheet: $('dazeSheet'),
  start: 0.85,
  step: 0.1,
  intro: 2,
  loop: 12,
  // Leave room for tall headwear, also in the 32 × 30 results portrait.
  lift: { muetze: 4, krone: 4, partyhut: 7, schein: 5, cap: 2, kopfhoerer: 2, flieger: 2 },
};

// Keep presentation time separate from dieT, which ends the round after 1.9 s.
// Midair hits skip the standing poses and hold the forward paws until contact.
let stumbleTime = 0;
function beginStumble() {
  stumbleTime = dog.air ? STUMBLE_CLIP.airStart * STUMBLE_CLIP.step : 0;
}

function stepStumble(dt) {
  stumbleTime += dt;
  if (st === 'over') return;
  if (dog.h < 0) stumbleTime = Math.min(stumbleTime, STUMBLE_CLIP.airHold * STUMBLE_CLIP.step);
  else if (dieV) stumbleTime = Math.min(stumbleTime, DAZE_CLIP.start);
}

// Leaving from pause goes straight to the resting pose behind the results card.
function skipStumble() {
  stumbleTime = DAZE_CLIP.start + DAZE_CLIP.intro * DAZE_CLIP.step;
}

function stumbleIndex() {
  const clip = STUMBLE_CLIP;
  const index = Math.floor(stumbleTime / clip.step);
  return clip.order[Math.min(index, clip.order.length - 1)] - 1;
}

function drawStumble(frame, px, g0) {
  if (frame) drawMotion(frame, px, g0, 2);
  else rudiLie(px, g0, 'daze');
}

function dazeIndex() {
  const clip = DAZE_CLIP;
  if (stumbleTime < clip.start || (st !== 'over' && (dieV || dog.h))) return -1;
  if (calm) return clip.intro;
  const i = Math.floor((stumbleTime - clip.start) / clip.step + 1e-6);
  return i < clip.intro ? i : clip.intro + ((i - clip.intro) % clip.loop);
}

function dazeStars(px, g0) {
  const i = dazeIndex(),
    { sheet, lift } = DAZE_CLIP;
  if (i < 0 || !sheet.naturalWidth) return;
  x.drawImage(sheet, i * 32, 0, 32, 20, hp(px + 11.5), hp(g0 - 21 - (lift[fit] || 0)), 16, 10);
}
