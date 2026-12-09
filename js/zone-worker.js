/*
 * Rudi Runs – zone worker: finishes the layers of a zone that is prebuilt in the background
 * (FINISH in js/raster.js), so the page's main thread keeps drawing the round meanwhile. Gets the
 * raw layers as ImageBitmaps with their size in layer pixels, answers with the finished ones.
 */
'use strict';
importScripts('raster.js');
self.onmessage = (e) => {
  const { id, L: raw } = e.data,
    L = {},
    out = {},
    dim = {};
  for (const k in raw) {
    const { b, lw, lh } = raw[k],
      c = mkC(b.width, b.height);
    c.getContext('2d').drawImage(b, 0, 0);
    b.close();
    c.lw = lw;
    c.lh = lh;
    L[k] = c;
  }
  for (const [k, f] of FINISH) {
    const c = f(L);
    if (!c) continue;
    dim[k] = [c.lw, c.lh];
    out[k] = c.transferToImageBitmap();
  }
  self.postMessage({ id, out, dim }, Object.values(out));
};
