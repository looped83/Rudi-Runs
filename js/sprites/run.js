/*
 * Rudi Runs – ground stride. The atlas is in source order (6 × 4), on the same
 * half-pixel grid as RB. The last row contains both landing and recovery poses.
 */
'use strict';

// Each beat has a duration in ms at starting speed, a list of equivalent takes
// (rotate on successive strides) and optional paw contact [x, near].
// Holding 24, 1 and 2 in succession would stop the legs at the loop boundary.
const RUN_CLIP = {
  beats: [
    [30, [1, 2, 24]],
    [30, [3]],
    [26, [22]],
    [28, [4, 23, 5]],
    [24, [6]],
    [26, [7]],
    [26, [8]],
    [24, [9], 11, 1],
    [28, [10], 8, 0],
    [28, [12, 13, 14]],
    [24, [11]],
    [26, [15]],
    [28, [16]],
    [28, [17]],
    [24, [18], 20, 1],
    [22, [19]],
    [26, [20]],
    [28, [21], 19, 0],
  ],
  // Eye x/y and back y in atlas cells.
  poses: [
    [51, 22, 28],
    [51, 22, 28],
    [51, 22, 26],
    [51, 22, 26],
    [51, 22, 26],
    [51, 21, 25],
    [51, 20, 24],
    [51, 21, 25],
    [51, 23, 25],
    [51, 24, 27],
    [51, 22, 26],
    [51, 23, 27],
    [51, 22, 27],
    [51, 23, 28],
    [51, 22, 27],
    [51, 21, 27],
    [51, 22, 26],
    [51, 24, 27],
    [51, 25, 27],
    [51, 26, 28],
    [51, 25, 26],
    [51, 23, 26],
    [51, 22, 26],
    [51, 22, 28],
  ],
  grid: RB,
  speed: 1,
  loop: true,
  frames: [],
};
loadFrames('runSheet', RUN_CLIP);

function stepRun(dt) {
  const clip = RUN_CLIP,
    beats = clip.beats;
  // At speed he lengthens his stride as well as stepping faster. Cap the
  // cadence so even the shortest beat lasts a display frame at 60 Hz.
  const pace = spd / 120,
    rate = Math.min(1.31, pace < 1 ? Math.sqrt(pace) : Math.pow(pace, 0.27)) * clip.speed;
  RA.ph += dt * 1000 * rate;
  while (RA.ph >= beats[RA.beat][0]) {
    RA.ph -= beats[RA.beat][0];
    if (++RA.beat === beats.length) {
      if (!clip.loop) {
        RA.beat--;
        RA.ph = 0;
        break;
      }
      RA.beat = 0;
      RA.stride++;
    }
    const beat = beats[RA.beat];
    if (beat.length > 2) {
      const offset = dist + dOff + DX - (spd * RA.ph) / (1000 * rate);
      prints.push({ wx: offset + beat[2], r: beat[3] });
      if (prints.length > 40) prints.splice(0, prints.length - 40);
    }
  }
  const takes = beats[RA.beat][1];
  RA.frame = takes[RA.stride % takes.length] - 1;
}
