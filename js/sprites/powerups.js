/* Shared 48-cell artwork for the menu, thought cloud and pickups. Paint once,
   then snap the silhouette to whole pixels for nearest-neighbour scaling. */
'use strict';
function powerSprite(k, f) {
  const c = mkC(48, 48),
    g = c.getContext('2d', { willReadFrequently: true });
  c.ax = c.ay = 1.5;
  c.lw = c.lh = 12;
  g.lineJoin = g.lineCap = 'round';
  function ramp(y, h, ...colors) {
    const l = g.createLinearGradient(0, y, 0, y + h);
    colors.forEach((v, i) => l.addColorStop(i / (colors.length - 1), v));
    return l;
  }
  function paint(d, fill, edge, w = 2) {
    const p = new Path2D(d);
    if (fill) {
      g.fillStyle = fill;
      g.fill(p);
    }
    if (edge) {
      g.strokeStyle = edge;
      g.lineWidth = w;
      g.stroke(p);
    }
    return p;
  }
  function dot(x0, y, r, color) {
    g.fillStyle = color;
    g.beginPath();
    g.arc(x0, y, r, 0, 7);
    g.fill();
  }
  const cream = '#fff4ae',
    white = '#fff',
    gold = '#ffc54b',
    wine = '#4a1028';
  if (k === 'mantel') {
    // The belly strap goes behind the velvet lining and returns over the hem.
    const strap = 'M9 29 C10 43 31 44 31 29';
    paint(strap, null, wine, 7);
    paint(strap, null, gold, 4);
    paint(strap, null, '#93232a', 2);
    const coat =
      'M5 34 Q3 31 5 19 Q7 8 15 9 Q23 10 38 8 Q45 9 44 25 Q44 34 36 34 Q24 31 18 33 Q11 36 5 34Z';
    g.save();
    g.clip(paint(coat, ramp(8, 26, '#a51630', '#ff6550', '#d82930', '#84122b', '#59112c')));
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 46; j += 10) {
        g.fillStyle = '#53092185';
        g.fillRect(j, 0, 3, 48);
        g.fillStyle = '#ffae737a';
        g.fillRect(j + 5, 0, 1, 48);
      }
      g.translate(48, 0);
      g.rotate(Math.PI / 2);
    }
    g.restore();
    paint(coat, null, wine, 2.4);
    paint('M6 32 Q12 34 18 31 Q25 29 36 32 Q44 32 41 16 L38 10', null, gold, 1.8);
    paint('M6 25 Q7 13 14 9 Q21 6 19 14 Q18 21 6 25Z', '#62142a', wine, 4);
    paint('M6 25 Q19 21 19 12 Q19 7 14 9 L11 11', null, cream, 2);
    paint('M6 26 H14 V30 H6 M24 10 Q31 17 29 36 L34 34 Q36 17 30 10Z', '#9a2527', wine);
    paint('M24 10 Q30 18 29 34 M30 10 Q34 15 34 27', null, gold, 1.5);
    paint('M28 25 H35 V31 H28Z M29 28 H32', '#76152a', gold);
    dot(13, 28, 1.5, cream);
    dot(29, 25, 1.3, white);
  } else if (k === 'zoom') {
    g.lineJoin = 'miter';
    g.miterLimit = 2.8;
    paint('M19 5 H38 L28 20 H40 L12 44 L17 28 H7Z', '#bf510d', '#632337', 2.8);
    paint(
      'M19 4 H38 L25 21 H38 L13 42 L20 26 H8Z',
      ramp(4, 36, '#ffb518', '#fff183', '#ffac0e', '#ffdb44'),
      '#ff9121',
      1.6,
    );
    paint('M10 24 L20 5 H36 L31 8 H22Z M15 38 L21 25 H12 L29 23 L24 26Z', f ? white : cream);
    paint('M13 21 L22 9 L31 8 L25 15Z M20 32 L25 25 L32 23Z', f ? white : '#fff9bd');
  } else if (k === 'mag') {
    const link = 'M12 35 C3 24 10 9 24 9 S45 24 36 35';
    paint(link, null, wine, 15);
    paint(link, null, '#ac3f55', 11);
    paint(
      'M11 33 C4 22 12 8 24 8 S44 22 37 33',
      null,
      ramp(3, 31, '#ffccc3', '#fc908c', '#e46775', '#ff9b94'),
      8,
    );
    paint('M9 22 Q10 12 19 8 M23 7 H26 M32 9 Q38 13 39 19', null, '#ffdfce', 2.3);
    dot(13, 13, 1.9, white);
    dot(10, 18, 1, white);
    for (let i = 0; i < 2; i++) {
      g.save();
      if (i) {
        g.translate(48, 0);
        g.scale(-1, 1);
      }
      paint('M10 39 L16 35 L21 40 L14 44Z', '#8296ad', '#331f3d', 2.2);
      paint('M12 39 L17 36 M15 41 L18 39', null, '#eefaff', 1.6);
      paint('M9 31 Q10 34 12 34', null, '#ffb8a7', 1.5);
      g.restore();
    }
  } else if (k === 'dbl') {
    g.translate(24, 24);
    g.rotate(f === 1 ? -0.08 : f === 2 ? 0.08 : 0);
    g.translate(-24, -24);
    const ink = '#783025';
    paint(
      'M14 24 C5 18 10 5 20 5 C31 5 34 17 28 23 Q36 25 41 19 Q46 22 42 33 Q39 42 28 42 H19 C7 42 4 29 14 24Z',
      ramp(5, 37, '#ffed76', '#ffc024', '#fb9218', '#ffdf45', '#ec7914'),
      ink,
      2.5,
    );
    paint('M13 24 Q22 29 29 20 Q25 27 31 26 Q13 31 10 34 Q9 28 13 24', '#ffe14b');
    paint(
      'M21 31 Q24 27 30 29 Q35 29 38 26 Q37 37 28 38 Q19 38 21 31Z',
      ramp(28, 10, '#fff37c', '#ffbe1c', '#ee8214'),
      '#bf5914',
      1.6,
    );
    paint('M23 32 Q24 30 28 30 M13 14 Q15 9 20 9 M12 31 L14 29', null, '#fffac2', 2.4);
    paint('M12 16 Q8 15 4 19 Q1 21 7 23 Q12 25 17 21Z', '#ff8114', ink);
    paint('M5 21 H14', null, '#be3c15', 1.4);
    dot(9, 18, 1.4, cream);
    dot(19, 16, 3.2, '#431932');
    dot(18, 15, 1.3, white);
    paint('M22 20 H25', null, '#ff9643', 2);
  } else if (k === 'herz') {
    g.translate(24, 24);
    g.scale(1 + f * 0.045, 1 + f * 0.045);
    g.translate(-24, -24);
    const heart = 'M24 42 C19 38 5 30 5 18 C5 6 17 3 24 13 C31 3 43 6 43 18 C43 30 29 38 24 42Z';
    paint(heart, ramp(7, 35, '#ff7b70', '#ff363e', '#e71033', '#870c32'), wine, 2.8);
    paint('M8 24 Q14 33 25 34 Q39 30 41 16 Q43 28 24 40 Q11 31 8 24', '#af092a');
    paint('M12 12 Q18 8 24 17 Q33 5 39 14 Q32 10 24 21 Q20 13 12 12', '#ff8073');
    paint('M9 19 Q9 12 16 11 Q21 12 16 15 L12 20Z', '#fff2dd');
    dot(11, 23, 1.5, '#ffaea1');
    dot(33, 12, 1.6, '#ffe7ce');
    paint('M25 38 Q34 32 37 28', null, '#ff5353', 1.6);
  } else {
    const ink = '#20203c',
      metal = ramp(12, 26, '#fff', '#8496b4', '#d9e7f2', '#96a1b9', '#49516a');
    dot(39, 16, 5, ink);
    dot(39, 16, 3.5, gold);
    dot(39, 16, 2, ink);
    const cord = 'M40 16 C48 41 40 43 36 37 L35 31';
    paint(cord, null, wine, 5);
    paint(cord, null, '#f64042', 2.3);
    paint('M3 16 L24 12 Q38 10 39 25 C40 40 18 43 15 28 H8 L3 25Z', metal, ink, 2.7);
    paint('M4 16 L24 12 Q30 12 33 15 L8 20Z', '#eff9ff', '#8391ac', 1.4);
    paint('M4 17 L9 20 V27 L4 24Z', '#404965', ink, 1.5);
    paint('M16 13 L22 12 L28 16 L22 17Z', ink);
    paint('M10 21 L19 20 M12 16 L15 15', null, white, 2);
    dot(27, 26, 9.5, '#47516e');
    dot(27, 26, 8.3, '#ecf8ff');
    dot(27, 25, 7.6, metal);
    paint('M22 26 Q22 21 27 21', null, '#fff', 1.8);
    paint('M31 29 L33 26', null, '#6a7c98', 1.6);
  }
  const pixels = g.getImageData(0, 0, 48, 48),
    d = pixels.data;
  for (let i = 3; i < d.length; i += 4) d[i] = d[i] > 105 ? 255 : 0;
  g.putImageData(pixels, 0, 0);
  return c;
}
