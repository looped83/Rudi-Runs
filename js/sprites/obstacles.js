/*
 * Rudi Runs – obstacles: the things on the street as cached HD sprites (SPR), and every
 * obstacle type (OB) with its hitboxes, spawn and update logic. The animals and people among
 * them use the pose cache in creatures.js.
 */
'use strict';
/* ---------- HD obstacles ---------- */
// suitcases at the trade fair: shell and its darker ribs
const KOF = [
  ['#2a6ab8', '#1c4a86'],
  ['#d8343a', '#9a1e26'],
  ['#2f8f7a', '#1e6252'],
  ['#e8c02c', '#a8861a'],
];
const OB_DARK = '#191a2b',
  OB_STEEL = '#8792ac',
  OB_ICE = '#f4fbff';
// Uneven white caps with a blue underside. Keep the pattern fixed as the light moves.
function snowOn(g, x0, x1, y, s) {
  V.ln(g, [x0, y + 0.24, x1, y + 0.24], 0.55, '#a4bfd9');
  for (let i = 0; i < x1 - x0; i += 0.65) {
    V.el(g, x0 + i, y, 0.58, 0.21 + 0.38 * h2(i * 20, s), i % 2 < 1 ? OB_ICE : '#d8ebff');
  }
  V.el(g, x1 - 0.2, y + 0.46, 0.26, 0.4, '#c8dbf4');
}
// Bright edge over a recessed seam
function bevel(g, p, w, c, shine) {
  V.ln(g, p, w + 0.52, OB_DARK);
  V.ln(g, p, w, c);
  if (shine) {
    g.save();
    g.translate(-w * 0.18, -w * 0.22);
    V.ln(g, p, w * 0.32, shine);
    g.restore();
  }
}
function obWheel(g, px, py, r) {
  V.el(g, px, py, r, r, OB_DARK);
  V.ci(g, px, py, r * 0.73, r * 0.23, '#42475c');
  V.el(g, px, py, r * 0.48, r * 0.48, OB_STEEL);
  V.el(g, px, py, r * 0.27, r * 0.27, '#272d43');
  V.el(g, px - 0.22 * r, py - 0.3 * r, 0.21, 0.21, OB_ICE);
}
// Short flecks of old paint, rubbed metal or fur. Seeded in local coordinates.
function flecks(g, px, py, w, h, n, c, seed0 = 7) {
  g.fillStyle = c;
  for (let i = 0; i < n; i++)
    g.fillRect(
      px + w * h2(i, seed0),
      py + h * h2(seed0, i),
      0.22 + 0.32 * h2(seed0 + 2, i),
      0.25 + 0.35 * h2(i, seed0 + 4),
    );
}
// a five-pointed star (outer radius r)
function star5(g, cx, cy, r, c) {
  const p = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5,
      q = i % 2 ? r * 0.45 : r;
    p.push(cx + Math.cos(a) * q, cy + Math.sin(a) * q);
  }
  V.po(g, p, c);
}
// warm light added on top (warning lights, embers, fairy lights): the glow sprite, s wide
function glowAt(cx, cy, s, a) {
  x.globalCompositeOperation = 'lighter';
  x.globalAlpha = a;
  x.drawImage(glow, cx - s / 2, cy - s / 2, s, s);
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
}
function obSprite(key, w, h, ax, ay, fn) {
  return hd(key, w, h, ax, ay, null, fn, OB_INK);
}
const SPR = {
  // A three-quarter view. The lip throws a shadow down the tapered front.
  tonne: () =>
    obSprite('tonne', 17, 22, 3, 19, (g) => {
      for (const [px, py] of [
        [10, -2],
        [3, -2],
        [1.6, -1],
        [7.3, -1],
      ]) {
        V.rr(g, px - 0.6, py - 1.6, 1.3, 1.5, 0.3, '#454157');
        g.save();
        g.translate(px, py);
        g.scale(0.73, 1);
        obWheel(g, 0, 0, 1.12);
        g.restore();
      }
      V.po(g, [0, -14, 11, -15, 10.6, -3.3, 7.8, -1.7, 0.6, -2.1], '#763c31');
      V.po(g, [7.8, -13.6, 10.9, -14.5, 10.4, -3.8, 7.7, -2.2], '#a55632');
      V.po(g, [0, -14, 7.9, -13.8, 7.5, -2, 0.6, -2.4], '#de702f');
      V.po(g, [0.15, -13, 1.5, -13, 1.7, -3.7, 0.65, -2.7], '#f29043');
      V.ln(g, [6.35, -12, 6.3, -2.7], 0.46, '#ff9947');
      V.ln(g, [7.3, -13.2, 7.2, -2.1], 0.44, '#a74723');
      V.ln(g, [10.4, -12, 10, -4], 0.34, '#c96d39');
      V.po(g, [0, -14, 8, -14, 7.8, -12.5, 0.1, -12.9], '#a74a25');
      for (const a of [1, 3.4, 5.6, 7.3]) V.tp(g, a, -13.8, a + 0.2, -12, 0.67, 0.22, '#7c3826');
      V.rr(g, 2, -11, 3.6, 2.4, 0.24, '#f9d4a0');
      V.ln(g, [2.45, -10.4, 5, -10.25], 0.36, '#654738');
      V.ln(g, [2.45, -9.6, 4, -9.5], 0.34, '#8e5d45');
      flecks(g, 1, -5.7, 6, 2.8, 15, '#af552d');
      flecks(g, 1, -4.75, 8, 2, 9, '#80605a', 4);
      flecks(g, 1.1, -7, 8, 3, 7, '#ffc079', 8);
      bevel(g, [9, -14, 9, -11.9, 10.4, -12.4, 10.4, -14.7], 0.6, '#383041', OB_STEEL);
      V.po(
        g,
        [-0.7, -14.9, 1.6, -17, 9.6, -17.2, 11.8, -16.5, 11.8, -15.1, 8.2, -13.8, -0.7, -14.1],
        '#8c4026',
      );
      V.po(g, [-0.6, -15.1, 1.7, -17.1, 9.7, -17.2, 11.5, -16.4, 8, -14.9], '#fa943e');
      V.ln(g, [-0.5, -14.7, 8, -14.4, 11.5, -15.8], 0.55, '#f78638');
      V.ln(g, [0, -15.2, 8, -14.9], 0.33, '#ffe7aa');
      bevel(g, [2, -16.4, 2.5, -17, 7.8, -17, 8.4, -16.4], 0.45, '#eba04d');
      snowOn(g, 3.1, 6.5, -17, 3);
      snowOn(g, 0.3, 2.3, -15.35, 8);
      V.el(g, 10.2, -16.7, 0.8, 0.25, OB_ICE);
    }),
  poller: () =>
    obSprite('poller', 10, 19, 2.5, 16.5, (g) => {
      V.rr(g, 0.18, -11.9, 4.65, 11, 0.5, '#24403e');
      V.rr(g, 0.5, -11.4, 3.5, 10, 0.4, '#386451');
      V.rr(g, 0.85, -11.2, 1.18, 10, 0.4, '#53836a');
      V.el(g, 2.5, -11.7, 2.2, 2.18, '#22453f');
      V.el(g, 2, -12, 1.55, 1.64, '#46765c');
      V.el(g, 1.55, -12.6, 0.65, 0.6, '#8fb696');
      for (const [py, w] of [
        [-1.1, 6],
        [-2, 5.4],
        [-11.55, 5.6],
      ]) {
        V.rr(g, 2.5 - w / 2, py - 0.45, w, py === -1.1 ? 1.54 : 1.04, 0.36, '#182c32');
        V.ln(g, [2.8 - w / 2, py, 2.4, py + 0.15, 2.2 + w / 2, py], 0.64, '#396255');
        V.ln(g, [3 - w / 2, py - 0.18, 1.7, py - 0.03], 0.35, '#9cc3a4');
      }
      V.ln(g, [0.57, -8.55, 2.5, -8.36, 4.42, -8.55], 1.45, '#d7d9d4');
      V.rr(g, 0.85, -9.2, 1.22, 1.38, 0.13, OB_ICE);
      V.rr(g, 3.8, -9.25, 1, 1.42, 0.15, '#949ba6');
      flecks(g, 0.57, -6.8, 3.35, 4, 10, '#7c6250');
      flecks(g, 0.72, -7, 2, 3.8, 7, '#aac491', 5);
      snowOn(g, 1.1, 3.5, -13.6, 2);
      snowOn(g, 0.2, 1.7, -11.9, 3);
    }),
  scooter: () =>
    obSprite('scooter', 24, 25, 3, 22.5, (g) => {
      for (const a of [1.85, 15.55]) obWheel(g, a, -2.1, 2.06);
      V.qc(g, -0.45, -3, 1.6, -6.15, 4.2, -3.5, 0.91, '#424b5b');
      V.el(g, -0.3, -3.5, 0.4, 0.38, '#f44541');
      bevel(g, [1.9, -2.1, 11.9, -2.15, 14.7, -6.45], 1.17, '#5ea66d', '#d5ffd9');
      V.ln(g, [3.55, -3, 11.5, -3], 0.66, '#4e5565');
      V.ln(g, [9.75, -1.6, 11.5, -1.6], 0.44, '#adb5c2');
      V.el(g, 2, -2.2, 0.36, 0.33, '#f66853');
      bevel(g, [15.65, -2, 14.5, -6.2, 12.4, -19.8], 1.05, '#566370', '#d0dbe7');
      V.ln(g, [14, -9, 12.8, -17.5], 0.7, '#72cb53');
      V.ln(g, [14.52, -6.3, 14.2, -8], 0.85, '#d6e7c7');
      bevel(g, [14.5, -13.3, 14, -16.7], 1.12, '#50a446', '#aaf971');
      bevel(g, [9.55, -19.6, 12.7, -19.85, 16.32, -20], 0.85, '#383b4c', '#b2c3dd');
      V.rr(g, 11.6, -20.4, 2.4, 1.2, 0.24, '#192938');
      V.ln(g, [14.6, -19.6, 16.3, -19.1], 0.46, OB_STEEL);
      snowOn(g, 12, 13.55, -20.6, 9);
      snowOn(g, 1.45, 3.1, -4.55, 7);
      snowOn(g, 6.2, 9, -3.28, 5);
      V.el(g, 15.9, -4.4, 0.95, 0.32, SN);
    }),
  kiste: () =>
    obSprite('kiste', 16, 22, 2, 20, (g) => {
      V.po(g, [0, -14.3, 3, -15.7, 11.8, -15.2, 9, -13.3], '#233437');
      for (let i = 0; i < 9; i++) {
        const px = i < 5 ? 2.45 + i * 2 : 1.5 + (i - 5) * 2.12,
          py = i < 5 ? -17.8 : -16.9;
        V.rr(g, px - 0.8, py + 1.55, 1.65, 3, 0.44, '#45241e');
        V.rr(g, px - 0.5, py, 1.09, 2.6, 0.3, '#224335');
        V.rr(g, px - 0.5, py + 0.95, 1.09, 0.72, 0, '#f5e1ab');
        V.rr(g, px - 0.51, py, 0.98, 0.44, 0.2, '#ffbd50');
        V.ln(g, [px - 0.38, py + 0.39, px - 0.45, py + 2.7], 0.26, '#ffdf95');
      }
      for (const [py, c, d, l] of [
        [-7.15, '#f2ad30', '#ad6826', '#ffdf63'],
        [-13.8, '#28714c', '#18403f', '#69b575'],
      ]) {
        V.po(
          g,
          [0, py, 8.6, py + 0.43, 11.8, py - 1, 11.8, py + 5.52, 8.6, py + 7, 0, py + 6.6],
          d,
        );
        V.po(g, [0.23, py + 0.4, 8.3, py + 0.86, 8.3, py + 6.62, 0.23, py + 6.16], c);
        V.ln(g, [0.25, py + 0.13, 8.55, py + 0.63, 11.6, py - 0.8], 0.62, l);
        for (const a of [0.55, 8.1]) V.ln(g, [a, py + 0.78, a, py + 6], 0.36, l);
        V.rr(g, 2, py + 1.35, 4.7, 1.96, 0.4, '#251d25');
        for (const a of [2.4, 4, 5.6]) V.rr(g, a, py + 2, 0.65, 1.18, 0.24, '#95522e');
        V.po(g, [9, py + 1, 11.4, py, 11.4, py + 1.96, 9, py + 3], OB_DARK);
        V.ln(g, [9.85, py + 0.7, 9.85, py + 2.55], 0.45, '#b06937');
        V.ln(g, [0.1, py + 6.18, 8.54, py + 6.61, 11.7, py + 5.15], 0.3, l);
        const mark = py < -10 ? '#ffd477' : '#346248';
        V.el(g, 4.3, py + 4, 0.82, 0.39, mark);
        for (let j = 0; j < 7; j++)
          V.rr(g, 2 + j * 0.64, py + 4.57, 0.43, 0.65 + h2(j, 8) * 0.55, 0.1, mark);
      }
      snowOn(g, 0.4, 2.55, -14, 1);
      snowOn(g, 6, 8.4, -13.6, 3);
    }),
  bake: () =>
    obSprite('bake', 16, 28, 5, 26, (g) => {
      V.po(g, [-2.5, -0.4, -0.54, -3, 6.86, -3.34, 8.48, -2.47, 5.88, 0], '#242535');
      V.po(g, [-2.45, -0.58, -0.54, -3, 6.86, -3.34, 4.44, -0.54], '#495062');
      V.ln(g, [-2, -0.55, 4.35, -0.4, 6.65, -2.86], 0.52, OB_STEEL);
      for (const a of [0, 4]) V.ln(g, [a, -2.8, a - 1.22, -1.28], 0.47, OB_DARK);
      V.rr(g, 0.28, -19.76, 5.65, 17.1, 0.64, '#878598');
      V.rr(g, 0.36, -19.8, 4.86, 16.75, 0.39, '#fff6df');
      g.save();
      g.beginPath();
      g.rect(0.78, -19.1, 4, 15.4);
      g.clip();
      for (let a = -19; a < -1; a += 6.2) {
        V.po(g, [0.6, a, 5, a - 3.85, 5, a - 0.45, 0.6, a + 3.46], '#dd3531');
        V.ln(g, [4.47, a - 3.4, 4.47, a - 0.19], 0.62, '#9b2530');
      }
      g.restore();
      V.ln(g, [0.73, -19, 0.73, -4], 0.26, OB_ICE);
      V.rr(g, 2, -21.5, 2, 1.86, 0.34, '#b66321');
      V.rr(g, 2.4, -21.5, 0.95, 1.45, 0.1, '#ffbb36');
      V.el(g, 3, -22.65, 2.08, 2.14, '#984023');
      V.ci(g, 3, -22.65, 1.74, 0.35, '#ffb82b');
      V.el(g, 3, -22.6, 1.39, 1.39, '#ff9123');
      V.el(g, 2.7, -22.9, 1.02, 1.02, '#ffc339');
      V.el(g, 2.25, -23.25, 0.47, 0.47, '#fffacc');
      snowOn(g, -0.43, 1.15, -3, 4);
      snowOn(g, 4.28, 5.6, -19.65, 3);
    }),
  bank: (v) =>
    obSprite('bank' + v, 23, 17, 2.5, 14, (g) => {
      for (const a of [1.7, 15.8]) {
        bevel(g, [a + 1, -12, a + 0.59, -6, a + 1.6, -1.7], 0.64, '#455064', OB_STEEL);
        bevel(g, [a + 0.8, -1.47, a + 2, -1.47], 0.53, '#344358');
        bevel(g, [a, -5.27, a - 0.78, -0.4, a - 1.42, -0.33], 0.8, '#323b50', '#97acc1');
        V.qc(g, a - 0.4, -2.36, a + 0.62, -5, a + 1.44, -2.8, 0.56, '#384054');
      }
      for (const [px, py] of [
        [2, -11.8],
        [1.8, -10.07],
        [1.64, -8.32],
        [0.36, -6.25],
        [-0.42, -5.25],
      ]) {
        const w = px > 1 ? 15.96 : 17.55;
        V.rr(g, px, py, w, 1.48, 0.23, '#60352b');
        V.rr(g, px, py, w - 0.27, 1.06, 0.22, '#ac6540');
        V.ln(g, [px + 0.18, py + 0.18, px + w - 0.55, py + 0.18], 0.29, '#eda766');
        for (const a of [px + 0.63, px + w - 1]) V.el(g, a, py + 0.68, 0.21, 0.23, '#edd5aa');
        flecks(g, px + 0.6, py + 0.38, w - 1.6, 0.32, 9, '#86442f', py * 100);
      }
      snowOn(g, 2.25, 8, -11.9, 5);
      snowOn(g, 14.2, 17.4, -12, 7);
      snowOn(g, 4.6, 6.8, -10.1, 1);
      snowOn(g, 8.2, 10, -8.3, 2);
      snowOn(g, 0.1, 3.8, -5.3, 5);
      snowOn(g, 6.6, 10.2, -5.7, 9);
      for (const a of [0.9, 15.2]) {
        bevel(
          g,
          [a, -5.85, a - 0.5, -7.08, a + 0.19, -7.76, a + 1.9, -7.85, a + 2.42, -8.66],
          0.7,
          '#313b50',
          OB_STEEL,
        );
        V.ci(g, a, -6.82, 0.74, 0.5, OB_DARK);
        snowOn(g, a - 0.09, a + 1.96, -8, 3);
      }
      if (v === 1) {
        V.rr(g, 11.55, -12.5, 2.2, 3.17, 0.82, '#a12136');
        V.rr(g, 11.7, -12, 1.4, 2.3, 0.55, '#eb4341');
        V.el(g, 13.68, -10.86, 0.66, 0.85, '#d72c38', 0.41);
        V.rr(g, 11.35, -12.85, 2.65, 0.83, 0.3, SN);
      } else if (v === 2) {
        V.po(g, [11.65, -8.45, 14.05, -8.45, 13.77, -5.96, 12, -5.96], '#f4e3bf');
        V.rr(g, 11.88, -7.72, 2, 1.12, 0.14, '#8e3841');
        bevel(g, [11.7, -8.46, 14, -8.46], 0.42, '#514455');
      } else snowOn(g, 12, 14.6, -5.3, 4);
    }),
  grill: () =>
    obSprite('grill', 16, 19, 2, 16, (g) => {
      V.ln(g, [1.6, -1.45, 10.25, -1.45, 6, -0.93, 1.6, -1.45], 0.31, OB_STEEL);
      V.el(g, 6, -3.38, 2.77, 0.67, OB_STEEL);
      V.el(g, 6, -3.56, 2.4, 0.31, '#45495c');
      for (const a of [1.42, 10.55, 6])
        bevel(g, [6 + (a - 6) * 0.49, -6.1, a, a === 6 ? 0.18 : -0.6], 0.52, OB_STEEL, OB_ICE);
      obWheel(g, 1.48, -0.85, 0.94);
      V.el(g, 6, -8.67, 5.08, 3.71, '#242538');
      V.el(g, 5.36, -8.89, 4.32, 3.52, '#394154');
      V.el(g, 4.68, -10.08, 3.26, 2.12, '#586478');
      V.el(g, 3, -7.1, 0.56, 0.77, '#637289', -0.45);
      V.qc(g, 6, -5.35, 9, -5.3, 10.5, -8, 0.29, '#9b5547');
      V.ln(g, [1, -8.85, 5, -8.39, 10.95, -8.76], 0.96, OB_DARK);
      V.ln(g, [1, -9, 4.9, -8.64, 10.95, -9], 0.41, '#cadbef');
      for (const a of [1, 11]) bevel(g, [a - 0.66, -8, a + 0.66, -8.1], 0.62, '#be7944', '#ffcb85');
      V.el(g, 4.3, -10.36, 1.05, 0.86, '#d8d9d4');
      for (const a of [0, 2, 4])
        V.el(g, 4.28 + Math.sin(a) * 0.5, -10.36 + Math.cos(a) * 0.4, 0.23, 0.22, OB_DARK);
      snowOn(g, 3.17, 7.89, -11.9, 9);
      bevel(g, [4.62, -12, 4.93, -13, 7.28, -13, 7.55, -12], 0.39, OB_STEEL);
      bevel(g, [4.91, -13, 7.22, -13], 0.64, '#bb7543', '#ffe8b5');
    }),
  baum: () =>
    obSprite('baum', 16, 26, 2.5, 23.5, (g) => {
      V.po(g, [2.12, -4.36, 8.86, -4.36, 8.2, -0.37, 5.5, 0.04, 2.75, -0.38], '#82452c');
      for (let i = 0; i < 6; i++)
        V.tp(g, 2.93 + i, -4, 3.43 + i * 0.82, -0.6, 0.87, 0.61, i > 3 ? '#a46239' : '#d18b4e');
      for (const py of [-3.6, -1.44])
        bevel(g, [2.67, py, 5.5, py + 0.36, 8.29, py], 0.43, '#545161', '#a6b0bd');
      BAUM_T.forEach(([py, w], i) => {
        for (const side of [-1, 1]) {
          V.po(g, [5.5, py - 5.06, 5.5 + w * side, py, 5.5, py - 0.38], '#164234');
          for (let j = 0; j < 5; j++) {
            const px = 5.5 + w * side * (1 - j * 0.19),
              fy = py - 0.39 + Math.sin(j * 4) * 0.36;
            V.tp(g, 5.5, py - 3.85, px, fy, 1.74, 0.44, '#122f2d');
            V.tp(g, 5.5, py - 4.1, px, fy - 0.4, 1.49, 0.34, j % 2 ? '#347250' : '#23563f');
            V.ln(g, [px, fy - 0.53, px - 0.22 * w * side, fy - 1.17], 0.38, '#589969');
            if (j === 0 || j === 3)
              V.ln(g, [px, fy - 0.62, px - 0.2 * w * side, fy - 1.28], 0.47, '#d8eaff');
          }
        }
        V.qc(g, 5.5 - w * 0.8, py - 2.2, 5.5, py - 0.5, 5.5 + w * 0.7, py - 3.4, 0.23, '#e1ae55');
        for (const side of [-1, 1]) {
          const px = 5.5 + side * w * 0.58,
            fy = py - 1.62 + side * 0.3,
            c = BAUM_B[(i + (side + 1)) % 4];
          V.el(g, px, fy, 0.73, 0.77, '#4e2833');
          V.el(g, px - 0.1, fy - 0.08, 0.62, 0.64, c);
          V.el(g, px - 0.26, fy - 0.24, 0.26, 0.23, OB_ICE);
        }
      });
      star5(g, 5.5, -20.4, 1.78, '#ff912a');
      star5(g, 5.5, -20.52, 1.3, '#ffe370');
      V.el(g, 5.35, -20.66, 0.47, 0.47, OB_ICE);
    }),
  becher: () =>
    obSprite('becher', 12, 17, 3, 14.5, (g) => {
      V.rr(g, -0.73, -9.6, 7.67, 9.12, 0.19, '#552f28');
      for (const a of [-0.57, 6.6]) bevel(g, [a, -0.25, a, -10.52], 0.72, '#b36a3d', '#ebae69');
      for (let i = 0; i < 3; i++) {
        const py = -0.97 - i * 4.39;
        V.ln(g, [-0.13, py, 6.17, py], 0.73, '#af6334');
        V.ln(g, [-0.13, py - 0.37, 6.15, py - 0.37], 0.32, '#f3c187');
        snowOn(g, 0.04, 5.94, py - 0.65, i);
        for (const px of i === 2 ? [2.72] : [1.15, 4.28]) {
          const fy = py - 1.85;
          V.ci(g, px + 1.24, fy, 0.69, 0.43, '#e04734');
          V.rr(g, px - 1.13, fy - 1.34, 2.29, 2.56, 0.67, '#921e2b');
          V.rr(g, px - 1, fy - 1.19, 1.48, 2.24, 0.42, '#d53b31');
          V.el(g, px, fy - 1.12, 1.16, 0.41, '#f98054');
          V.el(g, px, fy - 1.17, 0.9, 0.29, '#4d1f2c');
          V.ln(g, [px - 0.8, fy - 0.68, px - 0.83, fy + 0.22], 0.22, '#ffb88a');
          star5(g, px, fy + 0.18, 0.79, '#ffd56c');
          V.el(g, px + 0.51, fy + 0.52, 0.24, 0.31, '#86cd8a');
        }
      }
    }),
  koffer: (k, f) =>
    obSprite('koffer' + k + '-' + f, 17, 26, 2.5, 23, (g) => {
      const [c, d] = KOF[k],
        l = shade(c, 0.42);
      for (const a of [2.4, 6.3]) bevel(g, [a, -13.6, a, -19.35], 0.53, OB_STEEL, SN);
      bevel(g, [2.36, -19.49, 6.36, -19.49], 1, '#43475c', OB_STEEL);
      for (const a of [1, 3.32, 8.8]) obWheel(g, a, a === 3.32 ? -0.6 : -1, 0.8);
      V.rr(g, 0.06, -14.25, 9.75, 12.66, 1.51, d);
      V.rr(g, 1.97, -14.01, 8.16, 12.45, 1.56, OB_DARK);
      V.rr(g, 2.48, -13.86, 7.63, 11.98, 1.34, c);
      V.ln(g, [2.87, -3, 2.88, -12.16, 3.42, -13.31, 8.97, -13.31], 0.54, l);
      V.rr(g, 0.57, -12.9, 0.61, 9.77, 0.3, c);
      for (const a of [4, 5.49, 6.98, 8.47]) {
        V.ln(g, [a, -12.06, a, -3.22], 0.49, d);
        V.ln(g, [a + 0.42, -11.87, a + 0.42, -3.48], 0.3, l);
      }
      for (const py of [-11.9, -4.04]) V.rr(g, 0.38, py, 1, 1.49, 0.33, OB_DARK);
      bevel(g, [3.32, -14, 4, -14.56, 6.29, -14.56, 6.73, -14], 0.55, '#394354', SN);
      snowOn(g, 1.34, 3, -14, 2);
      snowOn(g, 7, 9, -13.93, 5);
      for (const [px, py, cc] of [
        [4.8, -10, '#dc4242'],
        [7.35, -6.1, '#28906a'],
      ]) {
        g.save();
        g.translate(px, py);
        g.rotate(-0.25);
        V.rr(g, -1.02, -0.8, 2.12, 1.57, 0.14, '#fff3c6');
        V.rr(g, -0.78, -0.52, 1.53, 0.92, 0.11, cc);
        V.ln(g, [-0.46, -0.48, -0.46, 0.38], 0.32, OB_ICE);
        g.restore();
      }
      g.save();
      g.translate(10, -9.2);
      g.rotate(-0.36 + 0.32 * Math.sin((f * Math.PI) / 8));
      V.ln(g, [0, 0, 0, 1.64], 0.4, OB_DARK);
      V.rr(g, -0.49, 1.26, 1.18, 1.99, 0.23, '#ffbf57');
      V.rr(g, -0.28, 1.65, 0.68, 1.01, 0.14, '#fff7da');
      g.restore();
    }),
  kite: (c, f) =>
    obSprite('kite' + c + f, 15, 15, 2.5, 2.5, (g) => {
      g.translate(5, 4.5);
      g.rotate(f * 0.04);
      g.translate(-5, -4.5);
      const gold = '#ffc254';
      for (const [a, b, col] of [
        [0, 0, c],
        [10, 0, gold],
        [0, 9.4, gold],
        [10, 9.4, c],
      ]) {
        V.po(g, [5, b, a, 3.5, 5, 3.5], col);
        V.po(g, [5, b, a, 3.5, 5, b === 0 ? 2.16 : 6.96], shade(col, -0.21));
        V.ln(g, [5, b, (5 + a) * 0.5, b === 0 ? 1.75 : 6.45], 0.29, shade(col, 0.66));
        V.ln(g, [a, 3.5, 5, b === 0 ? 2.16 : 6.96], 0.24, shade(col, 0.21));
      }
      V.ln(g, [0, 3.5, 10, 3.5], 0.46, '#282445');
      V.ln(g, [5, 0, 5, 9.4], 0.54, '#282445');
      V.el(g, 5, 3.5, 0.51, 0.51, '#fff1c6');
    }),
  wildschwein: (f) => obSprite('sau' + f, 25, 17, 5, 14, (g) => drawBoar(g, (f * Math.PI) / 12)),
};
// the tree's tiers (base, half width) and its baubles; the fairy lights along its garlands
const BAUM_T = [
    [-4.6, 5.8],
    [-8.2, 4.7],
    [-11.6, 3.6],
    [-14.8, 2.5],
  ],
  BAUM_B = ['#d8343a', '#ffd27a', '#81c9fa', '#f95254'],
  BAUM_L = BAUM_T.slice(0, 3).flatMap(([y, w]) =>
    [0.06, 0.26, 0.48, 0.72, 0.96].map((f) => [
      5.5 - w * 0.8 + f * w * 1.5,
      y - 2.2 - f * 1.2 + Math.sin(f * Math.PI) * 0.9,
    ]),
  );
// warm white and gold, the colours of the fairy lights
const BAUM_C = ['#fff3c0', '#ffc24a'];
/* ---------- obstacle types: hitboxes [x, y, w, h] from the anchor on the street, flags and
   drawing. fly: in the air, sp: own speed towards Rudi, min: from this distance on,
   tum: turns per second when knocked away (things tumble, creatures flee) ---------- */
const OB = {
  tonne: {
    box: [[0, -16, 11, 16]],
    tum: 5,
    draw(X, Y) {
      drawOb(SPR.tonne(), X, Y);
    },
  },
  poller: {
    box: [[0, -13, 5, 13]],
    tum: 9,
    draw(X, Y) {
      drawOb(SPR.poller(), X, Y);
    },
  },
  scooter: {
    box: [
      [0, -5, 17, 5],
      [13, -20, 4, 15],
    ],
    tum: 6,
    init(o) {
      o.ph = rnd() * 6;
    },
    // the display breathes in green while the scooter waits for a rider
    draw(X, Y, o) {
      drawOb(SPR.scooter(), X, Y);
      x.globalAlpha = calm ? 0.7 : 0.45 + 0.35 * Math.sin(t * 2.4 + o.ph);
      rect(X + 12, Y - 20.1, 1.5, 0.5, '#8dffc8');
      x.globalAlpha = 1;
    },
  },
  bake: {
    box: [[0, -22, 6, 22]],
    min: 300,
    tum: 7,
    init(o) {
      o.ph = rnd();
    },
    // the warning light flashes once a second and fades; in the calm picture it glows steadily
    draw(X, Y, o) {
      drawOb(SPR.bake(), X, Y);
      const ph = (t + o.ph) % 1,
        a = calm ? 0.5 : Math.max(0, 1 - ph * 4);
      if (a < 0.03) return;
      x.globalAlpha = a;
      rect(X + 1.5, Y - 23.5, 3, 2, '#fff6b0');
      rect(X + 2, Y - 24, 2, 3, '#fff6b0');
      x.globalAlpha = 1;
      glowAt(X + 3, Y - 22.6, 15, a * 0.55);
      glowAt(X + 3, Y - 12, 10, a * 0.12);
    },
  },
  kiste: {
    box: [[0, -16, 12, 16]],
    tum: 5,
    draw(X, Y) {
      drawOb(SPR.kiste(), X, Y);
    },
  },
  taube: {
    box: [[-2, -10, 12, 6]],
    fly: 1,
    sp: 30,
  },
  katze: {
    box: [[0, -10, 9, 10]],
  },
  rad: {
    box: [[1, -20, 16, 20]],
    sp: 90,
    min: 500,
    init(o) {
      o.c = ['#d8343a', '#2f8f7a', '#5fd3ff', '#ffd25f'][(rnd() * 4) | 0];
    },
  },
  ente: {
    box: [[0, -8, 8, 8]],
    sp: 12,
  },
  bank: {
    box: [[0, -11, 18, 11]],
    tum: 3.5,
    init(o) {
      o.v = (rnd() * 3) | 0;
    },
    draw(X, Y, o) {
      drawOb(SPR.bank(o.v), X, Y);
    },
  },
  drachen: {
    box: [[-1, -10, 10, 8]],
    fly: 1,
    init(o) {
      o.ph = rnd() * 6;
      o.c = ['#ff5f5f', '#5fd3ff', '#b6ff5f'][(rnd() * 3) | 0];
    },
    // the wind comes from the flyer, off to the upper right: the line sags a little, the kite
    // rocks and the tail with its bows streams away to the left
    draw(X, Y, o) {
      const gustiness = calm ? 0 : Math.min(1, wind / 100),
        wave = t * 2.6 + o.ph,
        ky = Y - 10 + Math.sin(wave) * 1.5,
        f = calm ? 0 : Math.round(Math.sin(t * 1.7 + o.ph) * (4 + gustiness * 2) - gustiness),
        tipX = X + 4 - 4.9 * Math.sin(f * 0.04),
        tipY = ky + 4.5 + 4.9 * Math.cos(f * 0.04);
      x.strokeStyle = 'rgba(232,236,255,.21)';
      x.lineWidth = 0.4;
      x.beginPath();
      x.moveTo(X + 4, ky + 3.5);
      x.quadraticCurveTo(X + 38, Y - 32 - 7 * gustiness, X + 70, Y - 76);
      x.stroke();
      x.strokeStyle = 'rgba(232,236,255,.62)';
      x.beginPath();
      x.moveTo(tipX, tipY);
      for (let k = 1; k <= 12; k++) {
        const px = tipX - k * (0.92 + 0.19 * gustiness),
          py =
            tipY +
            k * (0.25 - 0.18 * gustiness) +
            Math.sin(t * 7 + o.ph - k * 0.58) * k * (0.09 + 0.08 * gustiness);
        x.lineTo(px, py);
        if (k % 3 === 2) {
          const c = k % 2 ? '#ffbf43' : o.c;
          // fillRect keeps the path for the thread intact.
          rect(hp(px - 0.77), hp(py - 0.83), 1.15, 0.52, c);
          rect(hp(px - 0.25), hp(py - 0.34), 0.6, 0.68, c);
          rect(hp(px - 0.32), hp(py + 0.28), 1.15, 0.52, c);
        }
      }
      x.stroke();
      drawOb(SPR.kite(o.c, f), X - 1, ky);
    },
  },
  skater: {
    box: [[1, -20, 8, 20]],
    sp: 60,
    min: 500,
    init(o) {
      o.c = ['#a07fc0', '#2f8f7a', '#d8343a'][(rnd() * 3) | 0];
      o.ph = rnd();
    },
  },
  kaninchen: {
    box: [[0, -10, 7, 10]],
    upd(o) {
      if (!o.flee) o.fy = -Math.abs(Math.sin(t * 6 + o.ph)) * 7;
    },
  },
  grill: {
    box: [[0, -11, 12, 11]],
    tum: 6,
    // smoke and now and then a spark rise from it
    upd(o, dt) {
      if ((o.sm = (o.sm || 0) - dt) < 0) {
        o.sm = 0.15;
        part(
          o.x + 4 + rnd() * 4,
          o.fy - 12,
          spd * 0.5 + rnd() * 6,
          -14 - rnd() * 8,
          0.9,
          rnd() < 0.5 ? '#9a9cbc' : '#7a7c9a',
          -20,
        );
        if (rnd() < 0.25)
          part(
            o.x + 5 + rnd() * 2,
            o.fy - 11,
            spd * 0.5 + (rnd() - 0.5) * 16,
            -30 - rnd() * 20,
            0.5,
            rnd() < 0.5 ? '#ffb02e' : '#ff6a2e',
            10,
          );
      }
    },
    // Just a sliver of fire through the seam under the lid.
    draw(X, Y) {
      drawOb(SPR.grill(), X, Y);
      const heat = calm ? 0.5 : 0.5 + 0.25 * Math.sin(t * 13) + 0.25 * Math.sin(t * 7);
      x.globalAlpha = 0.44 + 0.45 * heat;
      rect(X + 6.6, Y - 8.47, 1.42, 0.34, '#ff994a');
      x.globalAlpha = 1;
      glowAt(X + 7, Y - 8.4, 8, 0.13 + 0.1 * heat);
    },
  },
  krahe: {
    box: [[-1, -10, 11, 6]],
    fly: 1,
    sp: 30,
  },
  tourist: {
    box: [[0, -22, 7, 22]],
    init(o) {
      o.c = ['#5fd3ff', '#ffd25f', '#b6ff5f', '#ff5fa2'][(rnd() * 4) | 0];
      o.ph = rnd() * 4;
    },
  },
  baum: {
    box: [[1, -16, 9, 16]],
    tum: 4,
    // the fairy lights chase along the garlands, the star shimmers; steady in the calm picture
    draw(X, Y) {
      drawOb(SPR.baum(), X, Y);
      BAUM_L.forEach(([a, b], i) => {
        const on = calm ? 1 : 0.5 + 0.5 * Math.sin(t * 4 - i * 0.9);
        x.globalAlpha = 0.35 + on * 0.65;
        rect(hp(X + a), hp(Y + b), 0.56, 0.56, BAUM_C[i % 2]);
        if (on > 0.94 && !calm) {
          x.globalAlpha = (on - 0.94) * 9;
          rect(hp(X + a) - 0.45, hp(Y + b) + 0.13, 1.42, 0.3, '#fffada');
          rect(hp(X + a) + 0.13, hp(Y + b) - 0.45, 0.3, 1.42, '#fffada');
        }
      });
      x.globalAlpha = 1;
      glowAt(X + 5.5, Y - 20.4, 14, calm ? 0.4 : 0.32 + Math.sin(t * 2.2) * 0.12);
    },
  },
  wildschwein: {
    box: [[-1, -10, 15, 10]],
    sp: 45,
    // its breath steams in the cold, its hooves throw up snow
    upd(o, dt) {
      if ((o.br = (o.br || 0) - dt) < 0) {
        o.br = 0.55;
        for (let i = 0; i < 2; i++)
          part(
            o.x - 4 - i,
            o.fy - 4.5 + i * 0.5,
            -spd * 0.5 - 18 - rnd() * 8,
            -4 - rnd() * 4,
            0.45,
            '#c8cce0',
            -6,
          );
      }
      if (!o.flee && (o.sn = (o.sn || 0) - dt) < 0) {
        o.sn = 0.12;
        part(
          o.x + 10 + rnd() * 3,
          o.fy - 0.5,
          -spd * 0.5 + 20 + rnd() * 20,
          -25 - rnd() * 15,
          0.3,
          SN,
        );
      }
    },
    draw(X, Y) {
      drawOb(SPR.wildschwein(((t * 48) | 0) % 24), X, Y);
    },
  },
  koffer: {
    box: [[0, -14, 10, 14]],
    tum: 5,
    init(o) {
      o.c = (rnd() * KOF.length) | 0;
      o.ph = rnd() * 6;
    },
    draw(X, Y, o) {
      drawOb(SPR.koffer(o.c, calm ? 0 : Math.floor(((t * 5 + o.ph) * 16) / 6) % 16), X, Y);
    },
  },
  becher: {
    box: [[0, -12, 6, 12]],
    tum: 8,
    // steam curls up from the hot wine
    draw(X, Y) {
      drawOb(SPR.becher(), X, Y);
      for (let k = 0; k < 2; k++) {
        for (let j = 0; j < 5; j++) {
          const a = ((calm ? 0.2 : t * 0.66) + k * 0.46 + j * 0.058) % 1;
          x.globalAlpha = 0.48 * (1 - a) * Math.min(1, a * 6);
          rect(
            hp(X + 2.18 + k + 0.48 * Math.sin(a * 8 + k) + a * wind * 0.012),
            hp(Y - 13 - a * 5.2),
            0.48,
            0.67,
            '#e6edff',
          );
        }
      }
      x.globalAlpha = 1;
    },
  },
};

for (const k in OB) {
  OB[k].mw = Math.max(...OB[k].box.map((b) => b[0] + b[2]));
  OB[k].mh = -Math.min(...OB[k].box.map((b) => b[1]));
}
