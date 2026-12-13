/*
 * Rudi Runs – winter animals and people. Pose coordinates are relative to the
 * street anchor, even for the birds. Only their artwork moves within a pose.
 */
'use strict';
const OB_TAU = Math.PI * 2;
function obPhase(angle, n) {
  return ((Math.round((angle * n) / OB_TAU) % n) + n) % n;
}
function spring(o, k, target, stiff, damp, dt) {
  const v = k + 'V';
  o[v] = (o[v] || 0) + ((target - (o[k] || 0)) * stiff - (o[v] || 0) * damp) * dt;
  o[k] = (o[k] || 0) + o[v] * dt;
}
// Reuse poses across spawns. Limit each rig to a cycle or two, including
// alternate colours, glides, spring deflection and escape poses.
const poseBanks = new Map();
function obPose(o, X, Y, w, h, ax, ay, id, fn) {
  let frames = poseBanks.get(o.k);
  if (!frames) poseBanks.set(o.k, (frames = new Map()));
  const key = o.c ? o.c + ':' + id : id;
  let c = frames.get(key);
  if (!c || c.width !== w * frameScale) {
    if (frames.size >= 40) frames.delete(frames.keys().next().value);
    c = pixelize(w, h, ax, ay, null, fn, OB_INK);
    frames.set(key, c);
  }
  drawOb(c, X, Y);
}
function animalEye(g, px, py, r, c) {
  V.el(g, px, py, r, r, c);
  V.el(g, px, py, 0.42 * r, 0.72 * r, '#100e1a');
  V.el(g, px - 0.27 * r, py - 0.38 * r, 0.24, 0.24, OB_ICE);
}
// The feet sweep back on the ground, then fold up under the belly.
// Fore wrist and hock flex in opposite directions.
function stride(g, hx, hy, a, fore, near, cat) {
  const swing = Math.max(0, Math.cos(a)),
    fx = hx - Math.sin(a) * (cat ? 2.45 : 2.91),
    fy = -0.42 - swing * (cat ? 1.64 : 1.9),
    [jx, jy] = ik(hx, hy, fx, fy, 2.52, 2.75, fore ? -1 : 1),
    dark = cat ? '#181724' : '#392c2b',
    c = near ? (cat ? '#343345' : '#70503b') : dark;
  V.tp(g, hx, hy, jx, jy, cat ? 1.5 : 2.17, 1.14, c);
  V.tp(g, jx, jy, fx, fy, 1.14, 0.69, c);
  if (near) {
    V.ln(g, [jx - 0.3, jy, fx - 0.21, fy], 0.29, cat ? '#605972' : '#af855b');
    V.tp(g, hx - 0.52, hy, jx - 0.44, jy, 0.53, 0.2, cat ? '#49475d' : '#89684c');
  }
  V.po(
    g,
    [fx - 0.34, fy - 0.21, fx + 0.38, fy - 0.12, fx + 0.35, fy + 0.39, fx - 0.98, fy + 0.38],
    OB_DARK,
  );
  if (near) V.ln(g, [fx - 0.69, fy + 0.06, fx - 0.36, fy - 0.09], 0.23, OB_STEEL);
}
function drawBoar(g, a) {
  const bob = -0.71 - 0.46 * Math.sin(a * 2 - 0.45),
    hy = -4.5 + bob;
  stride(g, 12.03, hy, a, false, false, false);
  stride(g, 4.12, hy, a + 3, true, false, false);
  g.save();
  g.translate(0, bob);
  const tip = -5.15 + Math.sin(a + 0.8) * 0.89;
  V.qc(g, 13, -8, 15.46, -8.7, 15.7, tip, 0.45, '#483436');
  V.tp(g, 15.7, tip - 0.75, 16, tip + 0.45, 0.62, 0.22, '#251e24');
  V.el(g, 8.48, -6.27, 6.17, 3.65, '#45312d');
  V.el(g, 11.2, -6.68, 3.35, 3.11, '#664933');
  V.el(g, 6.5, -6.93, 5.63, 3.65, '#77553b');
  V.el(g, 4.14, -6.68, 3.34, 3.81, '#65432e');
  V.po(
    g,
    [1.34, -9.22, 5, -11.07, 8.4, -10.5, 13.3, -9.28, 9, -8.96, 6, -9.5, 3.5, -8.9],
    '#98734e',
  );
  for (let i = 0; i < 17; i++) {
    const px = 1.6 + i * 0.57,
      py = -10.64 + 0.31 * Math.abs(px - 5);
    V.tp(
      g,
      px,
      py + 0.3,
      px + 0.53,
      py - 0.35 - h2(i, 6) * 0.6,
      0.68,
      0.12,
      i % 3 ? '#8f6949' : '#b28b61',
    );
  }
  flecks(g, 4, -9.65, 8.5, 2.6, 22, '#a9835e');
  flecks(g, 4, -8, 8, 2.34, 20, '#513931', 9);
  flecks(g, 4.3, -10.62, 3.7, 1.34, 8, '#ded8c4', 3);
  V.ln(g, [7, -10.61, 8.79, -10.09], 0.35, '#c7c7c1');
  V.el(g, 10.97, -5.27, 1.89, 2.06, '#5d4133', -0.38);
  g.save();
  g.translate(1, -6.3 + 0.32 * Math.sin(2 * a + 0.63));
  g.rotate(0.052 * Math.sin(a * 2));
  V.po(g, [-1.28, -2.36, -2.18, -4.13, -0.36, -3.22], OB_DARK);
  V.po(
    g,
    [
      2.8, -3.46, -0.34, -3.62, -1.7, -2.24, -3, -0.24, -4.38, 1.22, -3.41, 2.88, -0.5, 2.61, 2.97,
      1.37,
    ],
    '#845d3e',
  );
  V.po(g, [-3.93, 1.32, -1.55, -1.65, 0.43, -2.76, -0.85, 0.49], '#bc9266');
  V.po(g, [-3.98, 2.07, -1.7, 2.25, 1.99, 0.65, 2.91, 1.69, 0.06, 2.69, -3.27, 2.85], '#442d28');
  V.el(g, -3.7, 1.97, 1.05, 0.82, '#a06b53', 0.26);
  for (const px of [-4.18, -3.4]) V.el(g, px, 1.99, 0.22, 0.33, OB_DARK);
  V.po(g, [0.41, -2.21, 0.52, -3.53, 2.43, -5.28, 2.12, -2.65, 1.34, -1.49], '#382634');
  V.ln(g, [0.62, -2.92, 1.92, -4.04], 0.37, '#c58c5b');
  V.tp(g, -1.83, 2.04, -1.54, 0.62, 0.77, 0.23, '#fff2c3');
  V.ln(g, [-2.92, 1.46, -3.06, 0.76], 0.31, '#f3d9ac');
  animalEye(g, -0.5, -0.83, 0.58, '#f7b264');
  V.ln(g, [-1.15, -1.63, -0.12, -1.25], 0.36, '#583b2d');
  g.restore();
  g.restore();
  stride(g, 10.8, hy, a + 1.23, false, true, false);
  stride(g, 2.65, hy, a + 4.4, true, true, false);
}
// Shoulder drives the stroke, wrist and separated primaries follow with a delay.
function birdWing(g, px, py, a, amount, k, far) {
  const crow = k === 'krahe',
    duck = k === 'ente',
    body = crow ? '#30394e' : duck ? '#ab8663' : '#abb9d1',
    tips = crow ? '#14192b' : duck ? '#56473e' : '#424960',
    light = crow ? '#596881' : duck ? '#dec7a1' : '#dfedff',
    lift = Math.sin(a) * amount;
  g.save();
  g.translate(px, py);
  g.rotate(-0.16 + lift * 0.99 + (far ? -0.27 : 0.04));
  g.scale(0.94 - 0.1 * amount * Math.cos(a), 1);
  V.el(g, 2.26, 0, 2.91, 1.51, far ? tips : body);
  g.save();
  g.translate(3.43, -0.35);
  g.rotate(-0.42 * Math.cos(a) * amount + 0.14);
  for (let i = 4; i >= 0; i--) {
    const span = (crow ? 5.4 : 4.85) - 0.33 * i;
    const dy = (i - 2) * (0.54 + (crow ? 0.2 : 0.12) * (1 - lift));
    V.tp(g, 0.42, 0.12 + i * 0.19, span, dy, 1.04, crow ? 0.25 : 0.41, tips);
    if (!far) V.ln(g, [0.77, i * 0.17, span - 0.26, dy], 0.2, crow ? '#4b536b' : '#8490a6');
  }
  if (!far) {
    V.el(g, 0.75, 0.22, 1.55, 1.24, body);
    for (let i = 0; i < 3; i++) V.el(g, 1.05 - i * 0.22, -0.41 + i * 0.74, 0.91, 0.37, light, 0.17);
    if (duck) V.ln(g, [1.16, -0.66, 1.68, 0.22, 0.89, 1.34], 0.71, '#294caa');
    else if (!crow)
      for (const d of [0, 1.21]) V.ln(g, [d, -0.86, d + 0.42, 0.29, d - 0.19, 1.32], 0.47, tips);
  }
  g.restore();
  if (!far) {
    V.el(g, 1.38, -0.47, 1.6, 0.81, light, -0.21);
    for (let i = 0; i < 3; i++) V.el(g, 1 + i * 0.7, 0.59, 0.56, 0.27, light, -0.3);
  }
  g.restore();
}
function mallardHead(g, px, py) {
  V.el(g, px + 0.47, py + 1, 1.34, 1.47, '#104034');
  V.el(g, px, py, 1.87, 1.73, '#136350');
  V.el(g, px - 0.24, py - 0.55, 1.45, 0.99, '#2f9562');
  V.el(g, px + 0.71, py + 0.62, 0.82, 0.59, '#12505a');
  V.ln(g, [px - 0.61, py + 1.63, px + 1.62, py + 1.86], 0.51, OB_ICE);
  V.po(
    g,
    [
      px - 1.42,
      py - 0.42,
      px - 2.27,
      py + 0.31,
      px - 3.63,
      py + 0.74,
      px - 3.22,
      py + 1.1,
      px - 1.12,
      py + 0.67,
    ],
    '#ffb431',
  );
  V.ln(g, [px - 2.95, py + 0.6, px - 1.76, py + 0.21], 0.31, '#ffe86c');
  animalEye(g, px - 0.56, py - 0.29, 0.56, OB_DARK);
}
function flight(o, X, Y) {
  const k = o.k,
    crow = k === 'krahe',
    duck = k === 'ente',
    a = duck ? t * 18 : t * (crow ? 11 : 15) + o.ph * (crow ? 5 : 6) + (o.escapeBeat || 0),
    f = obPhase(a, 24),
    glide =
      crow && !o.flee
        ? Math.round(Math.max(0, Math.min(1, (Math.sin(t * 1.3 + o.ph * 3) - 0.38) * 2.6)) * 5)
        : 0;
  obPose(o, X, Y, 22, 23, 6, 18, 100 + glide * 24 + f, (g) => {
    const ph = (f * OB_TAU) / 24,
      amount = 1 - glide * 0.19,
      tail = crow ? '#171c2b' : duck ? '#2a2330' : '#666982';
    g.translate(0, (duck ? 2.28 : 0) - Math.sin(ph) * 0.47 * amount);
    birdWing(g, 3.5, -7.77, ph, amount, k, true);
    for (let i = 0; i < 3; i++)
      V.tp(
        g,
        6.62,
        -7.2,
        11.7 - i * 0.28,
        -7.93 + i * 0.83 + Math.sin(ph + 0.87) * 0.38,
        1.21,
        0.49,
        i === 1 ? '#454761' : tail,
      );
    V.el(g, 4.45, -7, 4.78, 2.28, duck ? '#b09a83' : '#797b92', -0.08);
    V.el(g, 4.68, -7.34, 4.18, 1.98, duck ? '#e1caa4' : crow ? '#b4b6bf' : '#adb0c5');
    flecks(g, 3, -8.44, 4.14, 2.52, 10, duck ? '#b49a7a' : crow ? '#83869a' : '#8796b7');
    V.ln(g, [2.8, -8.95, 4.26, -9.21, 6.1, -9], 0.33, duck ? '#f8e9be' : '#d6e0ed');
    for (let i = 0; i < 2; i++)
      V.ln(
        g,
        [4.31 + i, -5.1, 5.32 + i, -4.5, 6.31 + i, -4.65],
        0.4,
        crow ? OB_DARK : duck ? '#ff9637' : '#ce6772',
      );
    if (duck) {
      V.el(g, 1.86, -7, 2.02, 2, '#733e31');
      mallardHead(g, -0.34, -8.59);
    } else {
      const px = -0.47 + 0.19 * Math.cos(ph),
        dark = crow ? '#191f32' : '#627287';
      V.el(g, 1.19, -7.44, 2, 1.97, crow ? dark : '#526586', 0.48);
      if (!crow) {
        V.el(g, 1.12, -7.22, 1.51, 1.35, '#925faa');
        V.el(g, 0.69, -7.95, 1.53, 0.8, '#21a28c', 0.55);
        V.ln(g, [0.06, -7.87, 0.71, -7.59], 0.34, '#6bc39a');
      } else V.po(g, [-0.48, -8, 1.22, -5.25, 1.48, -6.78, 2.88, -6.15, 2, -8.78], dark);
      V.el(g, px, -8.97, 1.99, 1.76, dark);
      V.el(g, px - 0.24, -9.59, 1.54, 0.99, crow ? '#30394c' : '#8c9eb2');
      V.ln(
        g,
        [px - 1.38, -9.91, px - 0.53, -10.36, px + 0.52, -10.21],
        0.31,
        crow ? '#66748b' : '#c1d9e8',
      );
      const tip = px - (crow ? 4.1 : 3.34);
      V.po(g, [px - 1.29, -9.4, tip + 0.58, -9.02, tip, -8.42, px - 1.4, -8.3], OB_DARK);
      V.ln(g, [tip + 0.35, -8.83, px - 1.75, -9.19], 0.32, crow ? OB_STEEL : SN);
      animalEye(g, px - 0.48, -9.19, 0.61, crow ? '#949eb4' : '#ff9643');
    }
    birdWing(g, 2.85, -7.7, ph, amount, k, false);
  });
}
function mallard(o, X, Y) {
  if (o.flee) return flight(o, X, Y);
  const f = obPhase(t * 7 + o.ph * 4, 24);
  obPose(o, X, Y, 18, 15, 5, 12, f, (g) => {
    const a = (OB_TAU * f) / 24;
    for (let i = 0; i < 2; i++) {
      const s = a + i * Math.PI,
        px = 3.27 + i * 2.26,
        fx = px - 0.81 * Math.sin(s),
        fy = -0.23 - 0.79 * Math.max(0, Math.cos(s));
      V.ln(g, [px, -2.24, fx, fy], 0.65, '#ff8025');
      V.po(
        g,
        [fx - 1.38, fy + 0.16, fx - 0.63, fy - 0.4, fx + 0.37, fy - 0.32, fx + 0.2, fy + 0.2],
        '#ff9b31',
      );
    }
    g.translate(4.4, -4.02 - 0.17 * Math.sin(a * 2));
    g.rotate(0.075 * Math.sin(a));
    V.po(g, [2, -1, 6.08, -1.24, 5.12, 0.08, 3.31, 0.91], '#212436');
    V.ln(g, [4.11, 0.15, 5.16, -0.22], 0.42, SN);
    V.el(g, 0, 0, 4.56, 2.32, '#967662');
    V.el(g, 0.05, -0.27, 4.29, 2.04, '#ddc6a9');
    V.el(g, -2.7, -0.27, 1.99, 1.99, '#79402e');
    V.el(g, -3.7, -0.77, 0.67, 1.01, '#9b5b39', 0.35);
    V.po(g, [-1, -1.8, 1, -2.24, 5.18, -1.29, 3.53, -0.07, 1.2, 0.37, -0.5, -0.32], '#775843');
    V.ln(g, [1.8, 0.22, 3.23, 0.03], 0.57, '#233c91');
    V.el(g, 1.39, -1.34, 2.38, 0.67, '#b89c7e', 0.12);
    V.ln(g, [-0.4, -1.91, 1.1, -1.91, 3.2, -1.42], 0.42, '#f3e4cd');
    mallardHead(g, -3.37 - 0.28 * Math.sin(a * 2), -3.26);
  });
}
function catHead(g, blink, twitch) {
  for (const s of [-1, 1]) {
    const tip = s * 2.39 + (s < 0 ? twitch * 0.61 : 0);
    V.po(g, [s * 2.48, -0.17, tip, -3.82, s * 0.52, -1.89], '#222133');
    V.po(g, [s * 2.14, -1.26, tip * 0.93, -3.07, s * 1.14, -1.68], '#a96667');
    V.ln(g, [s * 2.43, -1.63, tip, -3.6], 0.28, '#736578');
  }
  V.el(g, 0, 0, 2.7, 2.18, '#211f2d');
  V.el(g, -0.24, -0.88, 2.24, 1.21, '#373447');
  V.ln(g, [-1.42, -1.69, -0.88, -1.99, 0.23, -2.04], 0.37, '#615a71');
  for (const s of [-1, 1]) {
    V.el(g, s * 0.7, 0.93, 0.8, 0.54, '#393647');
    if (blink) V.ln(g, [s * 0.55, 0, s * 1.5, -0.22], 0.4, '#0e101c');
    else animalEye(g, s * 1.08, -0.09, 0.7, '#fff552');
    V.ln(g, [s * 1.08, 0.82, s * 3.23, 0.54], 0.24, '#9b93a5');
    V.ln(g, [s * 1.36, 1.14, s * 3.09, 1.53], 0.21, '#937f96');
  }
  V.po(g, [-0.42, 0.54, 0.42, 0.54, 0, 1.04], '#ef9695');
}
function streetCat(o, X, Y) {
  if (o.flee) {
    const f = obPhase(t * 18, 24);
    return obPose(o, X, Y, 20, 17, 4, 14, 1000 + f, (g) => {
      const a = (f * OB_TAU) / 24,
        py = -4.41 - 0.42 * Math.sin(a * 2);
      stride(g, 2, py, a + 3, true, false, true);
      stride(g, 7, py, a, false, false, true);
      V.qc(g, 8, py, 11, py - 0.4, 12.7, -6.82 + Math.sin(a), 1.22, '#363348');
      V.el(g, 4.52, py, 4.94, 2.27, '#272739', 0.05 * Math.cos(a));
      V.el(g, 5, py - 1.28, 3.54, 0.87, '#454157');
      stride(g, 7.88, py, a + 1.3, false, true, true);
      stride(g, 2.31, py, a + 4.31, true, true, true);
      g.translate(0.09, py - 1.38);
      g.scale(0.86, 0.91);
      g.rotate(-0.16);
      catHead(g, false, 0);
    });
  }
  const sw = Math.round(Math.max(-1.35, Math.min(1.35, o.tail || 0)) * 5),
    br = Math.round(Math.sin(t * 2.6 + o.ph) * 2),
    look = Math.round(Math.sin(t * 0.6 + o.ph) * 2),
    blink = (t * 0.9 + o.ph) % 4 < 0.14,
    twitch = (t * 1.7 + o.ph) % 5 < 0.25;
  obPose(
    o,
    X,
    Y,
    19,
    17,
    4,
    15,
    (((sw + 7) * 5 + br + 2) * 5 + look + 2) * 4 + 2 * blink + Number(twitch),
    (g) => {
      const tip = 10.63 + sw * 0.25;
      V.qc(g, 7.31, -1.31, 10.98 + sw * 0.23, -1.98, tip - 0.61, -6.39, 1.42, '#252434');
      V.qc(g, tip - 0.61, -6.39, tip - 1.52, -8.92, tip, -8.95, 1.39, '#312f40');
      V.qc(g, tip - 1.21, -6.95, tip - 1.65, -9.41, tip, -9.46, 0.32, '#69667c');
      V.el(g, 5.23, -3.56, 3.76, 3.57, '#252435');
      V.el(g, 5.46, -5.43, 2.86, 1.31, '#39384c', 0.48);
      V.el(g, 6.83, -2.41, 1.88, 2.21, '#373648', 0.41);
      flecks(g, 4.57, -6.17, 2.09, 1.28, 5, '#625f74');
      V.ln(g, [4.1, -6.95, 5.51, -6.59, 6.41, -6.13], 0.3, '#716b86');
      V.qc(g, 5.26, -2.26, 5.42, -4.32, 7.09, -4.31, 0.37, '#555168');
      V.el(g, 2.87, -4.82, 2.36, 3.43 + br * 0.13, '#232132');
      V.po(
        g,
        [0.72, -6.87, 4.71, -6.53, 3.64, -5.68, 3.47, -4.61, 2.6, -5.17, 1.88, -4.42, 1.46, -5.45],
        '#161624',
      );
      for (const a of [1.71, 3.81, 6.4]) {
        if (a < 5) V.tp(g, a + 0.12, -4.14, a, -0.82, 1.38, 0.96, a < 3 ? '#2d2c3f' : '#3e3b50');
        V.el(g, a - 0.29, -0.48, 0.93, 0.52, '#454154');
        V.el(g, a - 0.62, -0.51, 0.21, 0.23, '#867b88');
      }
      g.translate(2.28, -8.63 - br * 0.13);
      g.rotate(look * 0.06);
      catHead(g, blink, twitch);
    },
  );
}
function rabbit(o, X, Y) {
  const sq = Math.round(Math.max(-1, Math.min(1, o.sq || 0)) * 5),
    ear = Math.round(Math.max(-1, Math.min(1, o.ear || 0)) * 6),
    reach = Math.round(Math.cos(2 * (t * 6 + o.ph)) * 4);
  obPose(o, X, Y, 16, 19, 4, 16, ((sq + 5) * 13 + ear + 6) * 9 + reach + 4, (g) => {
    const py = -3.27 + sq * 0.15,
      hy = -6.08 + sq * 0.19,
      extend = Math.max(0, -sq) * 0.39,
      land = Math.max(0, reach) * 0.26;
    V.tp(g, 2.7, py, 2.38 - land, -0.46, 1.43, 0.68, '#70513f');
    V.el(g, 4.94, -0.44, 1.34, 0.45, '#85644d');
    V.el(g, 8.08, py + 0.18, 1.07, 1.04, '#ebd9c2');
    V.el(g, 8.39, py - 0.21, 0.75, 0.66, OB_ICE);
    V.el(g, 4.62, py, 3.61 + sq * 0.11, 2.76 - sq * 0.13, '#987456');
    V.el(g, 4.2, py - 1.12, 3.32, 1.39, '#b59270');
    V.el(g, 3.81, py + 0.84, 2.74, 1.44, '#e1c4a0');
    flecks(g, 3.56, py - 2.28, 3.13, 1.15, 10, '#755943', 2);
    V.tp(g, 6.56, py + 0.42, 7.13 + extend, -0.52, 1.64, 0.77, '#806049');
    V.el(g, 6.2, py + 0.57, 1.77, 1.87, '#967355', 0.44);
    V.qc(g, 4.79, py + 1, 5.33, py - 1.46, 7, py - 0.6, 0.45, '#c7a781');
    V.el(g, 6.14 + extend, -0.47, 1.47, 0.53, '#bf9874');
    V.ln(g, [4.96 + extend, -0.42, 5.66 + extend, -0.45], 0.39, '#f8e2c3');
    V.tp(g, 3.14, py + 0.06, 2.74 - land, -0.69, 1.33, 0.68, '#b3906e');
    V.el(g, 2.34 - land, -0.42, 0.84, 0.42, '#e5cbaa');
    V.el(g, 1.92, hy + 1.57, 1.15, 1.61, '#f4dbc0', -0.46);
    g.translate(1, hy);
    for (let i = 0; i < 2; i++) {
      g.save();
      g.translate(0.16 + i * 1.11, -0.86);
      g.rotate(0.13 + i * 0.38 + ear * 0.066 + extend * 0.14);
      V.el(g, 0, -2.12, 0.84, 2.81, '#654838');
      V.el(g, -0.08, -2.07, 0.72, 2.53, i ? '#c5a17e' : '#8c684e');
      V.el(g, 0.08, -2.57, 0.41, 1.74, i ? '#e09582' : '#644237');
      V.ln(g, [-0.58, -3.43, -0.65, -1.62], 0.26, '#edd0ab');
      g.restore();
    }
    V.el(g, 0.1, 0, 2.2, 1.95, '#a7815d');
    V.el(g, -0.64, 0.65, 1.61, 0.91, '#dfc39e');
    V.el(g, -1.76, 0.29, 0.72, 0.72, '#b48b69');
    V.el(g, -2.2, 0.35, 0.37, 0.31, '#633c38');
    V.ln(g, [-1, 1, -2.69, 1.24], 0.22, OB_ICE);
    V.ln(g, [-0.72, -1.09, 0.31, -1.33], 0.28, '#f2d0aa');
    animalEye(g, -0.36, -0.36, 0.69, '#553d38');
  });
}
// Shared clothing: a lit shoulder, recessed seams, padded cuffs and ribbed knit.
function winterFace(g, cap, pom, helmet, profile) {
  const skin = '#ffb573',
    hair = '#563231';
  V.el(g, 0, 0, 2.24, 2.42, hair);
  V.el(g, -0.45, 0.16, 1.97, 2.27, '#ca714d');
  V.el(g, -0.72, 0.23, 1.7, 1.95, skin);
  V.el(g, -0.95, 0.26, 1.23, 1.4, '#ffca88');
  V.el(g, 0.89, 0.45, 0.53, 0.76, skin);
  V.el(g, -1.89, 0.62, 0.48, 0.34, '#eb895e');
  if (profile) V.po(g, [-2.15, -0.03, -2.86, 0.89, -2, 0.92], skin);
  else V.el(g, -0.43, 0.04, 0.29, 0.5, OB_DARK);
  V.el(g, -1.81, 0.06, 0.29, 0.5, OB_DARK);
  V.ln(g, [-1.85, 1.35, -1.21, 1.52, -0.72, 1.25], 0.21, '#8e3e32');
  V.el(g, 0.16, -1.64, 2.52, 1.87, shade(cap, -0.31));
  V.el(g, -0.16, -1.89, 2.1, 1.53, cap);
  V.qc(g, -1.73, -2.61, -0.87, -3.53, 0.39, -3.16, 0.41, shade(cap, 0.48));
  if (!helmet) {
    V.el(g, 0.68 + pom, -3.57, 0.96, 0.96, shade(cap, -0.21));
    V.el(g, 0.42 + pom, -3.89, 0.63, 0.54, shade(cap, 0.34));
  }
  g.save();
  g.rotate(profile ? 0.18 : -0.12);
  bevel(g, [-2.26, -1.14, -0.27, -1.31, 2.17, -0.87], 0.95, cap, shade(cap, 0.44));
  for (let i = 0; i < 6; i++)
    V.ln(g, [-1.94 + i * 0.73, -1.58, -2.06 + i * 0.73, -0.84], 0.2, shade(cap, -0.38));
  g.restore();
  if (helmet) V.ln(g, [1.22, -0.28, 0.44, 1.71, -0.25, 2.1], 0.28, OB_DARK);
}
function jacket(g, c, w, h) {
  const d = shade(c, -0.29);
  V.rr(g, -w * 0.5 - 0.26, -0.12, w + 0.54, h + 0.38, 1.03, OB_DARK);
  V.rr(g, -w * 0.5, 0, w, h, 1, d);
  V.rr(g, -w * 0.5 + 0.16, 0.17, w * 0.79, h - 0.91, 0.76, c);
  V.po(
    g,
    [-w * 0.38, 0.44, w * 0.22, 0.4, -w * 0.23, h * 0.72, -w * 0.45, h * 0.6],
    shade(c, 0.17),
  );
  V.ln(g, [-0.42, 0.51, -0.47, h - 0.26], 0.32, OB_DARK);
  V.ln(g, [-0.06, 0.81, -0.15, h - 1], 0.25, shade(c, 0.47));
  V.ln(g, [-w * 0.41, h - 1.3, -1.2, h - 2.1], 0.31, d);
  V.ln(g, [0.43, h - 2.27, w * 0.36, h - 1.42], 0.42, d);
  V.rr(g, -w * 0.52, -0.33, w * 1.04, 1.35, 0.61, d);
}
function winterArm(g, px, py, ex, ey, hx, hy, c, hand = '#684138') {
  const d = shade(c, -0.29);
  bevel(g, [px, py, ex, ey, hx, hy], 1.51, d);
  V.tp(g, px, py - 0.25, ex, ey - 0.19, 1.69, 1.46, c);
  V.tp(g, ex, ey - 0.19, hx, hy - 0.16, 1.48, 1.09, c);
  V.ln(g, [px - 0.18, py - 0.91, ex, ey - 0.77], 0.32, shade(c, 0.41));
  V.el(g, hx, hy, 0.88, 0.94, OB_DARK);
  V.el(g, hx - 0.12, hy + 0.02, 0.65, 0.68, hand);
  V.el(g, hx + 0.46, hy - 0.09, 0.37, 0.45, shade(hand, 0.18));
}
function trouser(g, hx, hy, kx, ky, fx, fy, c) {
  V.tp(g, hx, hy, kx, ky, 2.76, 2.13, OB_DARK);
  V.tp(g, kx, ky, fx, fy, 2.15, 1.61, OB_DARK);
  V.tp(g, hx, hy, kx, ky, 2.21, 1.64, c);
  V.tp(g, kx, ky, fx, fy, 1.62, 1.14, c);
  V.ln(g, [hx - 0.87, hy, kx - 0.63, ky - 0.13, kx + 0.04, ky + 0.16], 0.28, shade(c, 0.34));
  V.ln(g, [fx - 0.74, fy - 0.68, fx + 0.51, fy - 0.64], 0.4, shade(c, -0.27));
}
function winterBoot(g, px, py, sneaker) {
  V.rr(g, px - 1.75, py - 0.35, 2.66, 1.25, 0.44, OB_DARK);
  V.rr(g, px - 1.45, py - 0.21, 2.13, 0.77, 0.26, sneaker ? '#455572' : '#875034');
  V.ln(g, [px - 1.48, py + 0.63, px + 0.61, py + 0.63], 0.41, sneaker ? OB_ICE : '#e3ae70');
  V.ln(g, [px - 0.96, py + 0.09, px - 0.44, py - 0.11], 0.28, sneaker ? SN : '#f8c785');
}
// Both lenses sit on the frame, independent of the rider's pedal stroke.
const BIKE_FRONT = 2.5,
  BIKE_REAR = 17,
  BIKE_HEIGHT = 9;
// In lamp coordinates the beam travels left and down, widening until it
// meets the road. Bake its falloff and the pool on the pavement just once.
const bikeBeam = layer(36, BIKE_HEIGHT + 2, (g, w, h) => {
  g.fillStyle = '#fff0bd';
  for (let i = 0; i < w * S; i++) {
    const d = (i + 0.5) / S,
      spread = 0.55 + d * 0.16;
    for (let j = 0; j < h * S; j++) {
      const y = (j + 0.5) / S;
      const cone = Math.max(0, 1 - Math.abs(y - d * 0.34) / spread);
      const pool = Math.max(0, 1 - ((d - 24) / 12) ** 2 - ((y - BIKE_HEIGHT) / 1.65) ** 2);
      const alpha = (y < BIKE_HEIGHT ? 0.25 * cone * (1 - d / w) : 0) + 0.19 * pool * pool;
      if (!alpha) continue;
      g.globalAlpha = alpha;
      g.fillRect(w - (i + 1) / S, j / S, 1 / S, 1 / S);
    }
  }
});
function bikeLights(X, Y) {
  const front = X + BIKE_FRONT,
    rear = X + BIKE_REAR,
    ly = Y - BIKE_HEIGHT;
  x.globalCompositeOperation = 'lighter';
  di(bikeBeam, front - bikeBeam.lw, ly);
  x.globalCompositeOperation = 'source-over';
  // Keep the lenses visible even in 2D or when all WebGL light slots are busy.
  tglowAt(front, ly, 3.8, '#ffe9ac', 0.32);
  tglowAt(rear, ly, 2.7, '#ff3826', 0.4);
  rect(front - 0.5, ly - 0.5, 1, 1, '#fff9cc');
  rect(rear - 0.5, ly - 0.5, 1, 1, '#ff3e29');
  // WebGL takes screen coordinates. Canvas already translated the whole lane.
  let dx = 0,
    dy = laneShift;
  if (shake > 0 && !calm) {
    const matrix = x.getTransform();
    dx = matrix.e / frameScale;
    dy = matrix.f / frameScale;
  }
  xl(front + dx, ly + dy, 5.5, 0.57, 'bike', true);
  xl(rear + dx, ly + dy, 3.5, 0.68, 'bcn', true);
}
function cyclist(o, X, Y) {
  const f = obPhase(o.crank || 0, 32),
    c = o.c;
  obPose(o, X, Y, 26, 29, 4, 25.5, f, (g) => {
    const a = (-f * OB_TAU) / 32,
      bob = 0.21 * Math.sin(a * 2),
      hipY = -12.12 + bob;
    for (const px of [3.6, 14]) {
      V.ci(g, px, -4.12, 3.68, 0.92, OB_DARK);
      V.ci(g, px, -4.12, 3.39, 0.38, '#b4b8c5');
      for (let j = 0; j < 7; j++) {
        const s = a * 2 + (j * Math.PI) / 7,
          dx = Math.cos(s) * 3.29,
          dy = Math.sin(s) * 3.29;
        V.ln(g, [px + dx, -4.12 + dy, px - dx, -4.12 - dy], 0.27, '#8c96a9');
      }
      V.el(g, px, -4.12, 0.47, 0.47, '#dcd5c9');
      V.el(g, px + 2.42 * Math.cos(2 * a), -4.12 + 2.42 * Math.sin(2 * a), 0.37, 0.37, '#ffad38');
      V.qc(g, px - 3.54, -6.61, px, -10.51, px + 3.46, -6.61, 0.53, '#646b7e');
    }
    const pedal = (s, near) => {
      const px = 9 + 1.89 * Math.cos(s),
        py = -4.85 + 1.89 * Math.sin(s),
        [kx, ky] = ik(11, hipY, px, py - 0.7, 4.52, 4.54, 1);
      bevel(g, [9, -4.85, px, py], 0.43, OB_STEEL);
      trouser(g, 11, hipY, kx, ky, px, py - 0.7, near ? '#385069' : '#273244');
      g.save();
      g.translate(px, py - 0.7);
      g.rotate(0.15 * Math.cos(s));
      winterBoot(g, 0, 0, false);
      g.restore();
    };
    pedal(a + Math.PI, false);
    bevel(
      g,
      [
        3.6, -4.11, 5.63, -10.07, 10.92, -10.04, 14, -4.11, 9, -4.85, 5.63, -10.07, 4.92, -12.1,
        3.08, -12.12,
      ],
      0.55,
      '#45546b',
      '#a1b3c5',
    );
    bevel(g, [9, -4.85, 11.38, -11.54], 0.55, '#495267', OB_STEEL);
    V.ci(g, 9, -4.85, 1.05, 0.44, OB_STEEL);
    V.ln(g, [9.96, -11.44, 12.71, -11.52], 0.93, OB_DARK);
    bevel(g, [12.2, -9.41, 16.78, -9.41], 0.52, OB_STEEL);
    V.rr(g, 12.84, -9.2, 3.86, 4.04, 0.58, OB_DARK);
    V.rr(g, 13.16, -8.92, 3.14, 3.32, 0.37, '#41495b');
    V.rr(g, 13.06, -8.81, 3.48, 1.17, 0.23, '#606677');
    V.rr(g, 14.57, -8.31, 0.53, 1.32, 0.11, '#232534');
    V.el(g, 14.86, -7.41, 0.2, 0.26, OB_ICE);
    V.el(g, BIKE_FRONT, -BIKE_HEIGHT, 0.67, 0.49, '#fff5b4');
    V.el(g, BIKE_REAR, -BIKE_HEIGHT, 0.52, 0.52, '#ff4632');
    pedal(a, true);
    g.save();
    g.translate(0, bob);
    g.save();
    g.translate(8.35, -17.97);
    g.rotate(-0.53);
    jacket(g, c, 4.81, 6.58);
    V.rr(g, 1.61, 0.27, 2.56, 4.64, 0.96, OB_DARK);
    V.rr(g, 1.93, 0.44, 1.94, 3.92, 0.68, '#45495b');
    V.ln(g, [2.45, 0.73, 3.18, 1.26, 3.52, 2.89], 0.36, OB_STEEL);
    g.restore();
    g.save();
    g.translate(6.72, -19.05);
    g.scale(0.91, 0.9);
    winterFace(g, '#404a62', 0, true, true);
    g.restore();
    V.ln(g, [7.64, -17.3, 9.21, -17.93, 10.6, -17.58], 1.14, shade(c, -0.34));
    V.ln(
      g,
      [10.23, -17.42, 12.45, -17.94 + Math.sin(a) * 0.35, 14.26, -17.09 + Math.sin(a - 0.6) * 0.61],
      0.68,
      '#d6d5ca',
    );
    winterArm(g, 8.75, -16.6, 6.91, -13.57, 3.92, -12.02 - bob, c, '#424960');
    g.restore();
  });
  if (x === main) bikeLights(X, Y);
}
function boarder(o, X, Y) {
  const f = Math.floor(((t * 1.3 + o.ph) % 1) * 36),
    c = o.c,
    pp = Math.round((o.pom || 0) * 2);
  obPose(o, X, Y, 22, 30, 6, 26, f + 36 * (pp + 8), (g) => {
    const u = f / 36,
      a = u * OB_TAU,
      sw = Math.sin(a),
      stroke = Math.min(1, u / 0.52),
      push = Math.sin(stroke * Math.PI),
      bend = 1.48 * push + 0.16 * sw,
      hip = 5.28 - push * 0.97 + 0.45 * sw,
      fx = 7.39 + push * (2.06 - 2.25 * Math.cos(stroke * Math.PI)),
      fy = -3.52 + 2.66 * Math.min(1, push * 1.26) - 0.51 * Math.max(0, -Math.sin(stroke * OB_TAU));
    for (const px of [1.32, 8.63]) {
      V.ln(g, [px, -1.68, px, -0.69], 0.54, OB_STEEL);
      V.el(g, px, -0.71, 0.73, 0.73, '#ffc079');
      V.el(g, px, -0.71, 0.33, 0.32, OB_DARK);
    }
    bevel(g, [-0.84, -2.8, 0.22, -2.04, 9.84, -2.01, 10.95, -2.78], 0.69, '#b16c43', '#ffda91');
    V.ln(g, [-0.78, -3.11, 0.22, -2.44, 9.84, -2.44, 10.94, -3.13], 0.45, '#2d3343');
    const [kx, ky] = ik(hip + 1, -10.64 + bend, fx, fy, 4.42, 4.04, 1);
    trouser(g, hip + 1, -10.64 + bend, kx, ky, fx, fy, '#354159');
    winterBoot(g, fx, fy, true);
    trouser(g, hip - 1, -10.64 + bend, 2.1 - push, -6.86 + bend * 0.48, 2.58, -3.52, '#394e62');
    winterBoot(g, 2.58, -3.52, true);
    g.save();
    g.translate(hip, -10.02 + bend);
    g.rotate(-0.045 - 0.11 * push - 0.065 * sw);
    winterArm(g, 2.01, -5.69, 4.41, -4.58 - sw * 0.64, 6.75, -3.27 - sw * 1.33, c);
    g.translate(0, -7.11);
    jacket(g, c, 5.72, 7.11);
    winterArm(g, -2.1, 1.46, -4.27, 3.26 + sw * 0.72, -6, 4.9 + sw * 1.31, c);
    V.ln(g, [-1.7, -0.09, -0.42, 1.23, 1.69, -0.21], 0.95, shade(c, -0.42));
    g.translate(-0.21, -2);
    g.rotate(0.13 * push);
    g.scale(1.02, 0.98);
    winterFace(g, '#f4af39', pp * 0.22, false, false);
    g.restore();
  });
}
function selfie(o, X, Y) {
  const phase = Math.round(o.ph * 6),
    f = obPhase(t * 0.9 + o.ph, 64),
    pp = Math.round((o.pom || 0) * 2),
    c = o.c === '#5fd3ff' ? '#3c90c6' : o.c,
    a = (f * OB_TAU) / 64,
    sh = 0.45 * Math.sin(a),
    tilt = Math.sin(2 * a - phase / 6),
    lift = 0.55 * Math.max(0, Math.sin(a + phase / 6)),
    hx = -10.21 + sh + tilt * 0.62,
    hy = -25.68 + tilt * 1.22;
  obPose(o, X, Y, 29, 35, 15, 31, f + 64 * (pp + 6) + 1024 * phase, (g) => {
    for (const s of [-1, 1]) {
      const px = 3.48 + s * 1.67,
        fy = -0.94 - (s > 0 ? lift : 0);
      trouser(g, px + sh, -8.49, px + 0.23, -4.52, px, fy, '#34425a');
      winterBoot(g, px, fy, false);
    }
    g.save();
    g.translate(3.43 + sh, -16.21);
    V.rr(g, 2.51, 0.02, 3.29, 7.72, 1.31, '#412936');
    V.rr(g, 3, 0.32, 2.32, 6.86, 0.92, '#af7641');
    V.rr(g, 3.86, 3.47, 1.37, 2.69, 0.34, '#e1a45e');
    winterArm(g, -2.42, 1.86, -4.79, 1.21, -6.55, -0.58 + tilt * 0.46, c, '#ffbb77');
    jacket(g, c, 6.57, 8.51);
    V.ln(g, [1.29, 0.55, 2.16, 4.58], 0.68, '#624034');
    winterArm(g, 2.59, 1.29, 3.61, 4.93, 1.78, 6.49, c, '#355579');
    V.ln(g, [1.69, 0.72, 2.24, 2.69, 3.36 + Math.sin(a) * 0.58, 4.38], 1.19, '#9b2534');
    g.save();
    g.translate(-0.24, -2.52);
    g.rotate(0.11 + tilt * 0.05);
    g.scale(1.09, 1.11);
    winterFace(g, '#df4438', pp * 0.18, false, false);
    g.restore();
    bevel(g, [-2.67, -0.23, -1.29, 0.43, 1.19, 0.46, 2.43, -0.11], 1.12, '#b72e32', '#ff7555');
    g.restore();
    bevel(g, [-3.23 + sh, -16.86 + tilt * 0.46, hx, hy + 0.47], 0.38, '#c8d3df');
    V.el(g, -3.21 + sh, -16.84 + tilt * 0.46, 0.65, 0.71, '#ffc284');
    V.rr(g, hx - 2.18, hy - 1.39, 4.36, 2.71, 0.42, OB_DARK);
    V.rr(g, hx - 1.94, hy - 1.09, 3.85, 2.05, 0.19, OB_STEEL);
    V.rr(g, hx - 0.42, hy - 1.55, 0.8, 2.99, 0.19, '#222637');
    V.el(g, hx - 1.44, hy - 0.62, 0.35, 0.37, '#212738');
    V.ln(g, [hx + 0.82, hy - 0.56, hx + 1.56, hy - 0.67], 0.42, OB_ICE);
  });
  if (!calm && (t + o.ph) % 2.4 < 0.12) glowAt(X + hx - 1.42, Y + hy - 0.6, 14, 0.58);
}
const LV = {
  taube: flight,
  krahe: flight,
  ente: mallard,
  katze: streetCat,
  kaninchen: rabbit,
  rad: cyclist,
  skater: boarder,
  tourist: selfie,
};
// Accelerate the wings from the current stroke when startled.
function escapeBeat(o, dt) {
  if (o.flee) o.escapeBeat = (o.escapeBeat || 0) + dt * (o.k === 'krahe' ? 5 : 7);
}
const LVUPD = {
  taube: escapeBeat,
  krahe: escapeBeat,
  katze(o, dt) {
    spring(o, 'tail', Math.sin(t * 2.2 + o.ph) * 0.8 + Math.sin(t * 5.3 + o.ph) * 0.25, 40, 4, dt);
  },
  kaninchen(o, dt) {
    const vy = (o.fy - (o.lfy || 0)) / Math.max(dt, 1e-3);
    o.lfy = o.fy;
    spring(o, 'sq', o.fy > -1 ? 1 : Math.max(-1, vy / 60), 120, 10, dt);
    spring(o, 'ear', Math.max(-0.8, Math.min(0.8, vy / 90)), 60, 5, dt);
  },
  rad(o, dt) {
    o.crank = (o.crank || 0) + dt * 13;
  },
  skater(o, dt) {
    spring(o, 'pom', Math.sin(t * 6 + o.ph * 4) * 1.2, 50, 3, dt);
  },
  tourist(o, dt) {
    spring(o, 'pom', Math.sin(t * 1.8 + o.ph) * 1.4, 40, 3, dt);
  },
};
for (const k in LV) {
  const ob = OB[k],
    ou = ob.upd,
    oi = ob.init;
  ob.init = function (o) {
    oi && oi(o);
    if (o.ph == null) o.ph = rnd() * 6;
  };
  ob.upd = function (o, dt) {
    ou && ou(o, dt);
    LVUPD[k] && LVUPD[k](o, dt);
  };
  ob.draw = function (X, Y, o) {
    LV[k](o, X, Y);
  };
}
