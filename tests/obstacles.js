// Run with node tests/obstacles.js. Local game only, no network or saved progress.
// Contact sheets use the real drawing functions, including the 2x and 3x game grids.
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');
const root = path.resolve(__dirname, '..', process.env.SITE || '.');
const out = path.resolve(__dirname, '../test-results');
const keys =
  'tonne poller scooter kiste bake taube katze rad bank ente drachen skater kaninchen grill krahe tourist baum becher koffer wildschwein'.split(
    ' ',
  );
async function check(browser, mobile) {
  const page = await browser.newPage({
    ...(mobile ? devices['iPhone 13'] : { viewport: { width: 1280, height: 800 } }),
    serviceWorkers: 'block',
  });
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    const file = path.join(root, url.pathname.slice(1) || 'index.html');
    if (url.origin === 'https://rudi.test' && fs.existsSync(file))
      return route.fulfill({ path: file });
    return route.abort();
  });
  await page.goto('https://rudi.test/' + (process.env.WEBGL ? '?gl=sw' : ''));
  const result = await page.evaluate(
    ({ mobile, keys }) => {
      start();
      cancelAnimationFrame(raf);
      demo = false;
      items = [];
      parts = [];
      flash = shake = dOff = 0;
      const variants = {
        rad: ['#d8343a', '#2f8f7a', '#5fd3ff', '#ffd25f'],
        skater: ['#a07fc0', '#2f8f7a', '#d8343a'],
        tourist: ['#5fd3ff', '#ffd25f', '#b6ff5f', '#ff5fa2'],
        drachen: ['#ff5f5f', '#5fd3ff', '#b6ff5f'],
        koffer: [0, 1, 2, 3],
        bank: [0, 1, 2],
      };
      const make = (k, v = 0) => {
        const o = { k, x: 0, fy: 0 };
        OB[k].init?.(o);
        o.ph = 0;
        o.v = v;
        o.crank = 2;
        if (variants[k] && k !== 'bank') o.c = variants[k][v];
        return o;
      };
      const pictures = {};
      function sheet(cols, rows, w, h) {
        const c = document.createElement('canvas');
        c.width = w * cols;
        c.height = h * rows;
        const g = c.getContext('2d');
        g.fillStyle = '#313751';
        g.fillRect(0, 0, c.width, c.height);
        g.imageSmoothingEnabled = false;
        return g;
      }
      const issues = new Set(),
        seen = new WeakSet(),
        paint = drawOb;
      // Check the screen-space light centres against the actual frame-mounted
      // lenses. The scene and its WebGL lights use different coordinate systems.
      function checkBike(px, py) {
        const i = XL.indexOf('bike') - 4;
        if (
          i < 0 ||
          XL[i + 9] !== 'bcn' ||
          XL[i] !== px + 2.5 ||
          XL[i + 5] !== px + 17 ||
          XL[i + 1] !== py - 9 ||
          XL[i + 6] !== py - 9
        )
          issues.add('Bike lamps detached at lane offset ' + laneShift);
      }
      let current,
        checked = 0;
      drawOb = (c, px, py) => {
        if (!seen.has(c)) {
          seen.add(c);
          checked++;
          const { width: w, height: h, _d: d } = c;
          let area = 0;
          for (let i = 0; i < w * h; i++)
            if (d[i * 4 + 3] > 229) {
              area++;
              if (i < w || i >= w * (h - 1) || i % w === 0 || i % w === w - 1)
                issues.add(
                  current +
                    ' touches edge at ' +
                    frameScale +
                    'x (' +
                    (i % w) +
                    ',' +
                    Math.floor(i / w) +
                    ')',
                );
            }
          if (!area || w !== c.lw * frameScale) issues.add(current + ' empty or wrong density');
        }
        paint(c, px, py);
      };
      function cell(g, o, i, cols, cw, ch, zoom, at) {
        current = o.k;
        const ob = OB[o.k];
        const px = (i % cols) * cw,
          py = Math.floor(i / cols) * ch;
        onCanvas(g, at, () => {
          g.save();
          g.beginPath();
          g.rect(px, py, cw, ch);
          g.clip();
          g.translate(px + cw / 2, py + ch / 2);
          g.scale(zoom, zoom);
          ob.draw(
            -ob.mw * 0.5 + (o.k === 'tourist' ? 5 : o.k === 'drachen' ? 3 : 0),
            ob.mh * 0.5 +
              (ob.fly ? 3 : o.k === 'baum' || o.k === 'koffer' ? 3 : o.k === 'tourist' ? 2 : 1),
            o,
          );
          g.restore();
        });
      }
      if (!mobile) {
        const all = sheet(5, 4, 272, 218);
        const sizes = [9, 11, 8, 9, 7, 10, 12, 7, 9, 12, 10, 7, 13, 12, 10, 6, 8, 12, 9, 9];
        const sampleTime = {
          skater: 0.49,
          wildschwein: 0.31,
          ente: 0.25,
          drachen: 1.91,
          krahe: 0.4,
        };
        keys.forEach((k, i) => cell(all, make(k), i, 5, 272, 218, sizes[i], sampleTime[k] ?? 1.55));
        pictures.obstacles = all.canvas.toDataURL();
        const colors = sheet(4, 6, 212, 182);
        Object.entries(variants).forEach(([k, arr], i) =>
          arr.forEach((c, j) => cell(colors, make(k, j), 4 * i + j, 4, 212, 182, 5.5, 0.57)),
        );
        pictures.variants = colors.canvas.toDataURL();
        const phases = [
          'taube',
          'krahe',
          'ente',
          'katze',
          'kaninchen',
          'wildschwein',
          'rad',
          'skater',
          'tourist',
          'drachen',
          'koffer',
        ];
        const cycle = [
          (2 * Math.PI) / 15,
          (2 * Math.PI) / 11,
          (2 * Math.PI) / 7,
          2.7,
          Math.PI / 6,
          0.5,
          (2 * Math.PI) / 13,
          1 / 1.3,
          3.5,
          3.7,
          1.2,
        ];
        const poses = sheet(8, phases.length + 2, 138, 134);
        for (const density of [3, 2]) {
          resizeFrame(density);
          [...phases, 'ente', 'katze'].forEach((k, row) => {
            const o = make(k);
            if (row >= phases.length) o.flee = true;
            if (k === 'krahe') o.ph = 1;
            for (let j = 0; j < 128; j++) {
              const dur = cycle[row] || (2 * Math.PI) / 18;
              t = (j * dur) / 64;
              OB[k].upd?.(o, dur / 64);
              wind = 50 + 48 * Math.cos(t * 2);
              const show = density === 2 && j >= 64 && j % 8 === 0;
              cell(poses, o, show ? row * 8 + (j - 64) / 8 : -1, 8, 138, 134, 4, t);
            }
          });
          // Exercise every equipment/colour choice through a full cycle.
          for (const [k, options] of Object.entries(variants)) {
            for (let v = 0; v < options.length; v++) {
              const o = make(k, v);
              for (let i = 0; i < 64; i++) {
                t = (i * (cycle[phases.indexOf(k)] || 1)) / 64;
                o.crank = (i * Math.PI) / 32;
                wind = i % 2 ? 100 : 6;
                cell(poses, o, -1, 8, 138, 134, 4, t);
              }
            }
          }
          for (const k of keys) {
            current = k;
            const o = make(k);
            t = 0.75;
            const brightness = (lamps) => {
              LXc = lamps;
              main.setTransform(density, 0, 0, density, 0, 0);
              main.clearRect(30, G - 36, 60, 44);
              OB[k].draw(60, G, o);
              const d = main.getImageData(
                30 * density,
                (G - 36) * density,
                60 * density,
                44 * density,
              ).data;
              let sum = 0;
              for (let i = 0; i < d.length; i += 4) sum += d[i] * d[i + 3];
              return sum;
            };
            if (brightness([63]) <= brightness([]))
              issues.add(k + ' lamp did not brighten the sprite');
          }
          // A partial lane shift, with and without camera shake. Also test
          // the 2D beam independently of the WebGL post-processing pass.
          const previousShift = laneShift;
          laneShift = 12.5;
          for (let frame = 0; frame < 32; frame++) {
            const bike = make('rad', frame % 4);
            bike.crank = (frame * Math.PI) / 16;
            shake = frame % 2;
            const dx = calm ? 0 : shake,
              dy = laneShift - dx;
            XL.length = 0;
            main.setTransform(density, 0, 0, density, dx * density, dy * density);
            main.clearRect(20, 10, 75, 60);
            OB.rad.draw(60, 50, bike);
            checkBike(60 + dx, 50 + dy);
            if (frame === 0) {
              const alphaAt = (px, py) =>
                main.getImageData(Math.floor(px * density), Math.floor((py + dy) * density), 1, 1)
                  .data[3];
              if (!alphaAt(38, 50) || alphaAt(38, 37)) issues.add('Bike beam misses the road');
            }
          }
          laneShift = previousShift;
          shake = 0;
        }
        pictures.phases = poses.canvas.toDataURL();
        drawOb = paint;
      }
      const strips = sheet(1, NZ, cv.clientWidth || W * 3, 98);
      const visited = new Set();
      for (let z = 0; z < NZ; z++) {
        zIdx = z;
        dist = z * ZLEN + 1500;
        t = 1.6;
        wind = 12;
        zone(z);
        const types = Object.keys(ZN[z].ob);
        const span = types.reduce((sum, key) => sum + OB[key].mw, 0);
        const gap = (W - DX - 39 - span) / (types.length - 1);
        let cursor = DX + 33;
        current = ZN[z].n;
        obs = types.map((k) => {
          visited.add(k);
          const o = make(k);
          o.x = cursor;
          cursor += OB[k].mw + gap;
          return o;
        });
        draw();
        const rider = obs.find((o) => o.k === 'rad');
        if (rider) checkBike(hp(rider.x), hp(G + rider.fy) + laneShift);
        if (zA !== z || zX || !LXc.every(Number.isFinite)) issues.add('zone ' + z);
        const width = strips.canvas.width;
        const height = (98 * cv.width) / width;
        strips.drawImage(
          cv,
          0,
          (G + laneShift + 4) * frameScale - height,
          cv.width,
          height,
          0,
          z * 98,
          width,
          98,
        );
      }
      if (visited.size !== keys.length || keys.some((k) => !visited.has(k)))
        issues.add('zone coverage');
      pictures[mobile ? 'mobile' : 'desktop'] = strips.canvas.toDataURL();
      if (GLP && GLP.gc.getContext('webgl')?.isContextLost()) issues.add('WebGL context lost');
      return { pictures, checked, issues: [...issues], zones: NZ, gl: !!GLP };
    },
    { mobile, keys },
  );
  for (const [name, url] of Object.entries(result.pictures))
    fs.writeFileSync(path.join(out, name + '.png'), Buffer.from(url.split(',')[1], 'base64'));
  console.log({ mobile, gl: result.gl, zones: result.zones, checked: result.checked });
  if (process.env.WEBGL && !result.gl) errors.push('WebGL unavailable');
  errors.push(...result.issues);
  if (errors.length) {
    console.error(errors);
    process.exitCode = 1;
  }
  await page.close();
}
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  try {
    await check(browser, false);
    await check(browser, true);
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
