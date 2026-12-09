/*
 * Rudi Runs – raster: the finishing of a zone's layers (glow, blur, the foreground band). Pure
 * pixel work without game state, so the page and the zone worker (js/zone-worker.js) share it.
 */
'use strict';
// a canvas: in the page an element, in the worker an OffscreenCanvas
const mkC = (w, h) => {
  if (typeof document === 'undefined') return new OffscreenCanvas(w, h);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};
// only the bottom FGH px of the foreground are kept (with room for the blur), drawn at H - FGH
// (js/game/draw.js)
const FGH = 40;
// the finished layers of a zone from its raw ones (the steps of zoneSteps in js/scenery.js);
// fns: one function per result, so the page can spread them over several short steps
const FINISH = [
  ['farB', (L) => bloom(L.far)],
  ['midB', (L) => bloom(L.mid)],
  ['nearB', (L) => bloom(L.near)],
  ['far', (L) => blurLayer(L.far, 2.6, 0.25)],
  ['mf', (L) => L.mf && blurLayer(L.mf, 2, 0.35)],
  ['fg', (L) => bottomBand(blurLayer(L.fg, 3.5, 0), FGH)],
];
// the glow of a layer: its bright, saturated pixels, blurred
function bloom(src) {
  const w = src.lw,
    h = src.lh,
    c = mkC(w, h),
    g = c.getContext('2d');
  g.drawImage(src, 0, 0, w, h);
  const id = g.getImageData(0, 0, w, h),
    d = id.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i],
      gg = d[i + 1],
      b = d[i + 2],
      l = 0.3 * r + 0.59 * gg + 0.11 * b,
      sat = Math.max(r, gg, b) - Math.min(r, gg, b);
    d[i + 3] = d[i + 3] > 100 && l > 140 && sat > 38 ? Math.min(255, (l - 140) * 2.4) : 0;
  }
  g.putImageData(id, 0, 0);
  const s1 = mkC(Math.max(1, (w / 5) | 0), Math.max(1, (h / 5) | 0));
  const g1 = s1.getContext('2d');
  g1.drawImage(c, 0, 0, s1.width, s1.height);
  const s2 = mkC(Math.max(1, (w / 2) | 0), Math.max(1, (h / 2) | 0));
  const g2 = s2.getContext('2d');
  g2.drawImage(s1, 0, 0, s2.width, s2.height);
  const o = mkC(w, h),
    go = o.getContext('2d');
  go.drawImage(s2, 0, 0, w, h);
  go.globalAlpha = 0.5;
  go.drawImage(c, 0, 0);
  return o;
}
// the bottom h px of a layer, pixel for pixel
function bottomBand(c, h) {
  // device pixels per layer pixel, from the layer itself: the worker has no S
  const o = mkC(c.width, Math.min(c.height, h * (c.height / c.lh)));
  o.getContext('2d').drawImage(c, 0, o.height - c.height);
  o.lw = c.lw;
  o.lh = (o.height * c.lh) / c.height;
  return o;
}
function blurLayer(c, f, keep) {
  // the layer repeats sideways: blurred with a strip of its other end on each side, so the blur
  // runs on over the seam where it meets itself
  const w = c.width,
    h = c.height,
    m = Math.ceil(f * 4),
    ww = w + 2 * m,
    wr = mkC(ww, h);
  const gw = wr.getContext('2d');
  for (const dx of [m - w, m, m + w]) gw.drawImage(c, dx, 0);
  const a = mkC(Math.max(1, (ww / f) | 0), Math.max(1, (h / f) | 0));
  const ga = a.getContext('2d');
  ga.imageSmoothingEnabled = true;
  ga.imageSmoothingQuality = 'high';
  ga.drawImage(wr, 0, 0, a.width, a.height);
  const o = mkC(w, h),
    go = o.getContext('2d');
  go.imageSmoothingEnabled = true;
  go.imageSmoothingQuality = 'high';
  go.drawImage(a, -m, 0, ww, h);
  // the helpers' pixels are given back now, not when the garbage is collected
  wr.width = a.width = 0;
  if (keep) {
    go.globalAlpha = keep;
    go.drawImage(c, 0, 0);
  }
  o.lw = c.lw;
  o.lh = c.lh;
  return o;
}
