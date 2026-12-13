/*
 * Rudi Runs – one-shot jump. Source cells are numbered 1–24, left to right.
 * The short push and recovery use seconds. In flight, progress comes from the
 * actual motion, including changes in gravity and early releases.
 */
'use strict';
const JUMP_CLIP = {
  grid: JB,
  frames: [],
  // Eye x/y and back y in atlas cells, back rise across the coat, collar tilt.
  poses: [
    [51, 33, 37, 0, 0],
    [51, 35, 35, 1, 0.16],
    [51, 38, 36, 1, 0.2],
    [50, 39, 38, -1, 0.2],
    [50, 29, 35, -5, -0.12],
    [50, 25, 36, -9, -0.32],
    [50, 25, 36, -9, -0.32],
    [50, 24, 35, -10, -0.32],
    [50, 24, 35, -10, -0.32],
    [50, 24, 35, -9, -0.32],
    [50, 24, 33, -8, -0.32],
    [50, 25, 33, -6, -0.27],
    [51, 25, 33, -5, -0.23],
    [51, 27, 33, -3, -0.18],
    [51, 32, 31, 0, 0.05],
    [52, 39, 32, 4, 0.31],
    [51, 40, 29, 8, 0.39],
    [51, 40, 27, 8, 0.39],
    [52, 40, 30, 9, 0.39],
    [51, 39, 30, 7, 0.34],
    [51, 39, 33, 4, 0.23],
    [51, 42, 37, 0, 0.18],
    [50, 29, 37, -6, -0.12],
    [51, 29, 34, 0, 0],
  ],
  push: [1, 2, 3, 4, 5],
  pushStep: 0.019,
  // Group the dangling paws before they reach out (cell 7).
  rise: [6, 8, 9, 10, 7, 11, 12, 13],
  // [fraction of peak height lost, pose], starting at the apex.
  fall: [
    [0, 14],
    [0.02, 15],
    [0.11, 16],
    [0.27, 17],
    [0.5, 18],
    [0.76, 19],
  ],
  // [seconds from first contact, pose]. Recover onto the matching running stance.
  land: [
    [0, 20],
    [0.02, 21],
    [0.04, 22],
    [0.068, 23],
    [0.09, 24],
  ],
  recovery: 0.11,
};
loadFrames('jumpSheet', JUMP_CLIP);

function jumpKey(keys, progress) {
  let i = keys.length - 1;
  while (i > 0 && progress < keys[i][0]) i--;
  return keys[i][1] - 1;
}

function stepFlight(dt) {
  const clip = JUMP_CLIP,
    vy = dog.vy;
  const takeoff = RA.jump < 0 || RA.landing;
  // A second impulse (double jump or knockback) has no floor to push off.
  if (takeoff || dog.dbl !== RA.dbl || vy < RA.vy) {
    RA.elapsed = takeoff && !dog.dbl ? 0 : clip.push.length * clip.pushStep;
    RA.riseSpeed = RA.peak = 0;
    RA.landing = false;
  }
  RA.dbl = dog.dbl;
  RA.vy = vy;
  RA.peak = Math.max(RA.peak, -dog.h);
  const index = Math.floor((RA.elapsed + dt / 2) / clip.pushStep);
  RA.elapsed += dt;
  if (vy >= 0) {
    const lost = RA.peak ? 1 + dog.h / RA.peak : 0;
    RA.jump = jumpKey(clip.fall, lost);
  } else if (index < clip.push.length) {
    RA.jump = clip.push[index] - 1;
  } else {
    if (!RA.riseSpeed) RA.riseSpeed = -vy;
    const progress = 1 + vy / RA.riseSpeed;
    RA.jump =
      clip.rise[Math.min(clip.rise.length - 1, Math.floor(progress * clip.rise.length))] - 1;
  }
}

// The first update reporting ground contact shows the first landing pose.
// A fresh jump can interrupt recovery at any time.
function stepLanding(dt) {
  if (!RA.landing) {
    RA.landing = true;
    RA.elapsed = 0;
  } else RA.elapsed += dt;
  if (RA.elapsed < JUMP_CLIP.recovery) {
    RA.jump = jumpKey(JUMP_CLIP.land, RA.elapsed);
    return 0;
  }
  RA.landing = false;
  RA.jump = -1;
  RA.ph = RA.beat = RA.frame = 0;
  return RA.elapsed - JUMP_CLIP.recovery;
}
