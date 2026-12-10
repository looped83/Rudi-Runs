// Smoke test: loads the game in Chromium (desktop + phone), plays a round until game over,
// enters a name, checks pause/sound/menu and the leaderboard. Supabase is mocked, nothing is sent.
// Run locally: npm ci && npx playwright install chromium && npm test
const fs = require('fs');
const path = require('path');
const missing = [];
// lets context.route() also answer requests made by the service worker (offline check)
process.env.PW_EXPERIMENTAL_SERVICE_WORKER_NETWORK_EVENTS = '1';
const { chromium, devices } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const HOST = 'https://rudi.test';
const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': '*',
  'access-control-allow-methods': '*',
  'content-type': 'application/json',
};
const ROWS = [
  { id: 1, nick: 'Kiezläufer', score: 15200, zone: 3 },
  // stored in lower case: shown with a capital first letter
  { id: 2, nick: 'spreehund', score: 9800, zone: 2 },
];

const SAVE = {
  v: 1,
  bank: 1234,
  best: 5000,
  bestD: 9000,
  fit: 'muetze',
  // the missions its record and farthest run cover (misImply), so a restore pays nothing extra
  mg: ['s1500', 's5000', 'z1', 'z2'],
  nick: 'Rudi',
  pid: '11111111-2222-4333-8444-555555555555',
};

let failures = 0;
const check = (ok, label) => {
  console.log(`${ok ? '✓' : '✗'} ${label}`);
  if (!ok) failures++;
};
// a trace of each browser context (screens, DOM, network), kept only for a part with a failed
// check or an error: test-results/<part>.zip, opened with npx playwright show-trace
const traces = new Map();
async function trace(context, name) {
  await context.tracing.start({ screenshots: true, snapshots: true });
  traces.set(context, { name, f0: failures });
}
async function traceEnd(context, crashed) {
  const t = traces.get(context);
  if (!t) return;
  traces.delete(context);
  const file = path.join(ROOT, 'test-results', t.name.replace(/[^\w]+/g, '-') + '.zip');
  await context.tracing
    .stop(crashed || failures > t.f0 ? { path: file } : undefined)
    .then(
      () => (crashed || failures > t.f0) && console.log(`  trace: ${path.relative(ROOT, file)}`),
    )
    .catch(() => {});
}
// every Content-Security-Policy violation of a context's pages, across reloads
async function cspWatch(context) {
  const hits = [];
  await context.exposeFunction('cspHit', (v) => hits.push(v));
  await context.addInitScript(() =>
    addEventListener('securitypolicyviolation', (e) =>
      window.cspHit(`${e.violatedDirective} ${e.blockedURI || 'inline'}`),
    ),
  );
  return hits;
}

// release version: js/core.js and the newest CHANGELOG.md entry must match
const VERSION = fs
  .readFileSync(path.join(ROOT, 'js/core.js'), 'utf8')
  .match(/const VERSION = '([^']+)'/)[1];
const LOGGED = (fs
  .readFileSync(path.join(ROOT, 'CHANGELOG.md'), 'utf8')
  .match(/^## \[([^\]]+)\]/m) || [])[1];
check(VERSION === LOGGED, `version ${VERSION} matches CHANGELOG.md (${LOGGED})`);
// a release reaches players only through a new service worker, so sw.js carries the version too
const SW_VERSION = (fs
  .readFileSync(path.join(ROOT, 'sw.js'), 'utf8')
  .match(/const VERSION = '([^']+)'/) || [])[1];
check(VERSION === SW_VERSION, `version ${VERSION} matches sw.js (${SW_VERSION})`);

async function mockNetwork(page, posts, saves = [], calls = {}) {
  await page.route('**/*', (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.origin === HOST) {
      const file = path.join(ROOT, url.pathname.slice(1) || 'index.html');
      if (!fs.existsSync(file)) {
        missing.push(url.pathname);
        return route.fulfill({ status: 404, body: '' });
      }
      return route.fulfill({ path: file });
    }
    if (url.host.endsWith('supabase.co')) {
      if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: CORS });
      for (const fn of ['rudi_start', 'rudi_forget'])
        if (url.pathname.endsWith(fn)) {
          (calls[fn] = calls[fn] || []).push(req.postDataJSON());
          return route.fulfill({ status: 200, headers: CORS, body: 'true' });
        }
      if (url.pathname.endsWith('rudi_run')) {
        posts.push(req.postDataJSON());
        return route.fulfill({
          status: 200,
          headers: CORS,
          body: JSON.stringify({ id: 100 + posts.length, rank: 3 }),
        });
      }
      if (url.pathname.endsWith('rudi_save')) {
        // the database answers with the progress it keeps (here: no other device)
        const sv = req.postDataJSON();
        saves.push(sv);
        return route.fulfill({ status: 200, headers: CORS, body: JSON.stringify(sv.p_data) });
      }
      if (url.pathname.endsWith('rudi_load')) {
        const code = req.postDataJSON().p_code;
        // two codes stand for the database's throttle and a lost connection
        if (code === 'FAST2345')
          return route.fulfill({
            status: 400,
            headers: CORS,
            body: JSON.stringify({ message: 'too_fast' }),
          });
        if (code === 'GONE2345') return route.abort('internetdisconnected');
        const ok = code === 'ABCD2345';
        return route.fulfill({
          status: 200,
          headers: CORS,
          body: JSON.stringify(ok ? SAVE : null),
        });
      }
      return route.fulfill({ status: 200, headers: CORS, body: JSON.stringify(ROWS) });
    }
    return route.abort(); // no third-party requests expected
  });
}

async function run(label, options) {
  console.log(`\n— ${label}`);
  const browser = await chromium.launch();
  const context = await browser.newContext({ ...options, serviceWorkers: 'block' });
  await trace(context, label);
  const csp = await cspWatch(context);
  const page = await context.newPage();
  const errors = [];
  const external = [];
  const posts = [];
  const saves = [];
  const calls = {};
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('request', (r) => {
    const h = new URL(r.url()).host;
    if (h !== 'rudi.test' && !h.endsWith('supabase.co')) external.push(h);
  });
  await mockNetwork(page, posts, saves, calls);
  await page.goto(`${HOST}/index.html`);
  // the policy is in force: an injected inline script is refused and reported
  await page.evaluate(() => {
    const s = document.createElement('script');
    s.textContent = 'window.cspT = 1';
    document.head.append(s);
  });
  await page.waitForTimeout(150);
  check(
    csp.length === 1 && !(await page.evaluate(() => window.cspT)),
    'Content-Security-Policy blocks inline scripts',
  );
  csp.length = 0;
  await page.waitForTimeout(800);

  const state = () => page.evaluate(() => document.getElementById('screen').dataset.st || 'start');
  const mobile = !!options.isMobile;
  // narrow desktops (< 1100 px): the game fills the window and the menu opens from the burger,
  // as on touch devices; wide desktops: the menu is a fixed column beside the game
  const narrow = !mobile && (await page.isVisible('#tMenu'));
  const burger = mobile || narrow;
  const wide =
    !burger &&
    (await page.evaluate(() => getComputedStyle(document.getElementById('menu')).position)) ===
      'fixed';

  check((await page.locator('#lbL li').count()) === 5, 'Top 5 shows 5 rows');
  check(
    (await page.textContent('#lbL li:nth-child(2) .n')) === 'Spreehund',
    'names in the Top 5 start with a capital letter',
  );
  check(
    (await page.locator('#fits [data-f]').count()) === 12 &&
      (await page.isVisible('#fits [data-f="flieger"]')) === !burger,
    'twelve outfits, the aviator cap among them',
  );
  check(
    await page.evaluate(() => document.fonts.check('8px "Press Start 2P"')),
    'self-hosted pixel font loaded',
  );
  check(
    (await page.textContent('#ver')) === 'Rudi Runs ' + VERSION,
    `version ${VERSION} shown in the menu`,
  );
  // pure logic with its edge cases, on the game's own functions (names, codes, missions, medal)
  const logic = await page.evaluate(() => {
    const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b),
      cases = {
        'name: spaces, letters of any script': eq(cleanNick('  zoë   юля '), 'Zoë юля'),
        'name: no ² ½ or markup': eq(cleanNick('A²b½<i>c</i>'), 'Abici'),
        'name: cut to 14, no space at the end': eq(cleanNick('abcdefghijklm nop'), 'Abcdefghijklm'),
        'name: allowed signs kept': eq(cleanNick('rudi-fan_1.'), 'Rudi-fan_1.'),
        'name: empty': eq(cleanNick(null), ''),
        'names in a sentence': eq(
          [lbNames(['A']), lbNames(['A', 'B']), lbNames(['A', 'B', 'C'])],
          ['A', 'A und B', 'A, B und C'],
        ),
        'save code: 8 and 12 characters': CODE_RE.test('ABCD2345') && CODE_RE.test('ABCD2345EFGH'),
        'save code: no 0, 1 or other lengths': !['ABCD0123', 'ABCD2345EF', 'abcd2345'].some((c) =>
          CODE_RE.test(c),
        ),
        'save code shown in groups of four': fmtCode('ABCD2345EFGH') === 'RUDI-ABCD-2345-EFGH',
        'missions done: no doubles, unknown ones dropped': eq(misGot([MK[0], MK[0], 'nope']), [
          MK[0],
        ]),
        'medal: every mission': medFrom(MK, false) && !medFrom(MK.slice(1), false),
      };
    return Object.keys(cases).filter((k) => !cases[k]);
  });
  check(logic.length === 0, `names, codes and missions: edge cases ${logic.join(' | ')}`);
  // per-zone tables beside ZN (README, "A new zone"): one entry for each zone
  const short = await page.evaluate(() =>
    Object.entries({ TINT, AMBC, MOONC, AMB, GRADE, FARY, REFA, SKYP, SONG })
      .filter(([, a]) => a.length !== NZ || a.some((v) => v === undefined))
      .map(([k]) => k),
  );
  check(short.length === 0, `one entry per zone in every zone table ${short.join(' ')}`);
  check(
    (await page.locator('#ovM li canvas').count()) === 3 &&
      (await page.evaluate(() => MK.every((k) => misShort(k)[1] && misShort(k)[2]))),
    'three mission cards with pictures, a short form for every mission',
  );
  check(
    (await page.textContent('#lbMeB')) === '0' &&
      (await page.isVisible('#ovS')) === (!burger && !wide),
    'own record above the Top 5; record and treats on the start screen only beside no menu',
  );
  check(
    await page.evaluate(() => {
      const d = bestD,
        a = act.slice(),
        g = mGot;
      bestD = ZLEN * 3;
      // never done: a goal the record beat stays until done once, new ones are missions not done
      act = ['z2', 't15', 'sc5'];
      mGot = MK.filter((k) => k !== 'z2' && k !== 't15' && k !== 'sc5' && k !== 'b5');
      mDone = { t15: true };
      rollMissions();
      const keep = act[0] === 'z2' && act[1] === 'b5';
      // all done: a goal beaten gives way to one still to reach
      mGot = MK.slice();
      mDone = {};
      act = ['z2', 't15', 'sc5'];
      rollMissions();
      const ok = !act.includes('z2') && act.includes('t15') && !act.some(misBeaten);
      bestD = d;
      act = a;
      mGot = g;
      store.set('rudiMis', act);
      return keep && ok;
    }),
    'missions never done come first, even beaten ones; once all are done, beaten goals are swapped',
  );
  check(
    await page.evaluate(() => {
      const g = mGot,
        m = medal,
        f = FITS.find((x) => x[0] === 'medaille');
      medal = false;
      const none = fitOk(f);
      mGot = MK.slice();
      medCheck();
      const all = fitOk(f);
      mGot = g;
      store.set('rudiMed', (medal = m));
      return all && !none;
    }),
    'the medal outfit unlocks with every mission done',
  );

  // obstacle spacing on this screen width: 25 courses of 1.3 laps (seeds 1–25) at the speed of a
  // round, each obstacle's arrival at Rudi from its start and its own speed. Everything one jump
  // apart must be ≥ 0.65 s apart (designed: about 0.7 s), also with fast ones on wide screens
  const gaps = await page.evaluate(() => {
    const s0 = seed,
      step = 1 / 120;
    let min = 9,
      at = '';
    for (let s = 1; s <= 25; s++) {
      seed = s;
      reset();
      const arr = [];
      let tm = 0;
      while (dist < 14 * ZLEN * 1.3) {
        spd = spdN = Math.min(maxSpd * (1 + 0.07 * lap()), 120 + dist / 140);
        dist += spd * step;
        tm += step;
        zIdx = Math.floor(dist / ZLEN);
        if (dist < nextObs) continue;
        spawnObs();
        for (const o of obs) arr.push([tm + (o.x - DX) / (spd + (OB[o.k].sp || 0)), o.k]);
        obs.length = items.length = 0;
      }
      arr.sort((a, b) => a[0] - b[0]);
      for (let i = 1; i < arr.length; i++)
        if (arr[i][0] - arr[i - 1][0] < min) {
          min = arr[i][0] - arr[i - 1][0];
          at = `seed ${s}: ${arr[i - 1][1]} → ${arr[i][1]}`;
        }
    }
    seed = s0;
    reset();
    return { min: +min.toFixed(2), at, W };
  });
  check(
    gaps.min >= 0.65,
    `obstacles at least 0.65 s apart at width ${gaps.W} (${gaps.min} s, ${gaps.at})`,
  );

  // a new round keeps nothing of the last one's scenery or of Rudi's motion
  const left = await page.evaluate(() => {
    flock = { x: 10, y: 10 };
    gpig = { x: 10, n: 3, fly: 0, ph: 0 };
    spark = { x: 10, y: 10, i: 1 };
    friendT = 1;
    tram.x = -50;
    carT = 0.1;
    holdT = shake = flash = 0.5;
    RA.ph = 0.7;
    RA.l[2][1] = 2;
    reset();
    return [
      flock || gpig || spark ? 'scenery' : '',
      friendT || holdT || shake || flash || carT !== 2 || tram.x !== 500 ? 'timers' : '',
      JSON.stringify(RA) !== JSON.stringify(RA0) ? 'pose' : '',
    ].filter(Boolean);
  });
  check(left.length === 0, `reset leaves nothing of the last round ${left.join(' ')}`);
  // start a round and let Rudi run into the first obstacle
  if (mobile) {
    const ev = (type, y) =>
      page.evaluate(
        ([type, y]) =>
          document
            .getElementById('screen')
            .dispatchEvent(
              new PointerEvent(type, { bubbles: true, pointerId: 7, clientX: 60, clientY: y }),
            ),
        [type, y],
      );
    // the iOS swipe to the home screen: a touch that is cancelled or slides away starts nothing
    await ev('pointerdown', 300);
    await ev('pointercancel', 300);
    await ev('pointerdown', 300);
    await ev('pointerup', 150);
    await page.waitForTimeout(400);
    check((await state()) === 'start', 'swipe up does not start a round');
    await ev('pointerdown', 300);
    await ev('pointerup', 302);
  } else await page.keyboard.press('Space');
  // the HUD switches to 'run' once the overlay has faded out (320 ms timer): wait for it, so a
  // slow CI runner does not fail here
  await page
    .waitForFunction(() => document.getElementById('screen').dataset.st === 'run', null, {
      timeout: 3000,
    })
    .catch(() => {});
  check((await state()) === 'run', 'round starts');
  await page.waitForTimeout(250);
  const idleOff = await page.evaluate(() => idleI === 0);

  await page.click('#tP');
  check((await state()) === 'pause', 'pause icon pauses');
  // the overlay's timer: off in a round and at rest, back with the overlay and with input
  const idleBack = await page.evaluate(() => idleI !== 0);
  await page.evaluate(() => (actT -= 61000));
  await page.waitForTimeout(250);
  const idleRest = await page.evaluate(() => idleI === 0);
  await page.evaluate(() => stir());
  check(
    idleOff && idleBack && idleRest && (await page.evaluate(() => idleI !== 0)),
    'overlay timer stops in a round and at rest, starts again with the overlay and input',
  );
  // "Runde beenden" shows in the pause only; a short tap says to hold it, the round goes on
  await page.click('#ovE');
  await page.waitForTimeout(150);
  check(
    (await state()) === 'pause' && /gedrückt/.test(await page.textContent('#ovP')),
    'a short tap on "Runde beenden" only says to hold it',
  );
  // touch: sound and music live in the burger menu's bar, left of the close button
  if (mobile) {
    check(
      await page.evaluate(() => document.getElementById('tM').nextElementSibling.id === 'mClose'),
      'sound and music sit in the menu bar',
    );
    await page.click('#tMenu');
    await page.waitForTimeout(350);
  }
  await page.click('#tS');
  check((await page.getAttribute('#tS', 'aria-pressed')) === 'false', 'sound icon toggles');
  if (mobile) {
    await page.click('#mClose');
    await page.waitForTimeout(350);
  }
  await page.click('#tP');
  check((await state()) === 'run', 'play icon resumes');

  // desktop: scrolled down to the menu below the game, the round pauses instead of running unseen
  if (!burger && !wide) {
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await page
      .waitForFunction(() => document.getElementById('screen').dataset.st === 'pause', null, {
        timeout: 2000,
      })
      .catch(() => {});
    check((await state()) === 'pause', 'scrolling away from the game pauses the round');
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.click('#tP');
  }

  // background and back (iOS home screen): pauses, frees WebGL and builds it anew
  const bg = (h) =>
    page.evaluate((h) => {
      Object.defineProperty(document, 'hidden', { value: h, configurable: true });
      document.dispatchEvent(new Event('visibilitychange'));
    }, h);
  await bg(true);
  check(
    (await state()) === 'pause' && !(await page.evaluate(() => !!document.querySelector('.glc'))),
    'background pauses and frees WebGL',
  );
  await bg(false);
  check(
    (await state()) === 'pause' &&
      (await page.evaluate(() => !GLP || document.querySelectorAll('.glc').length === 1)),
    'return keeps the round paused, WebGL rebuilt once',
  );
  await page.click('#tP');

  await page.waitForFunction(() => document.getElementById('screen').dataset.st === 'over', null, {
    timeout: 90000,
  });
  check(await page.isVisible('#nf'), 'name prompt appears after first record');
  check(
    /^\S.* [\d.]+ Punkte, [\d.]+ Leckerlis\.$/.test(await page.textContent('#ovA')) &&
      (await page.getAttribute('#lv', 'aria-label')) === 'Leben: 0 von 3',
    'screen readers hear the result and the lives left',
  );
  await page.fill('#nfI', 'zoë');
  await page.click('#nf button[type=submit]');
  await page.waitForTimeout(600);
  check(
    posts.length === 1 && posts[0].p_nick === 'Zoë' && /^[0-9a-f-]{36}$/.test(posts[0].p_run),
    'Top-5 run is sent with the entered name, capitalised, and a run id',
  );
  check(
    (calls.rudi_start || []).some((c) => c.p_run === posts[0].p_run),
    'the run was registered with the database when it started',
  );
  check(
    /^Noch [\d.]+ Punkte, um Spreehund zu überholen$/.test(await page.textContent('#ovR')),
    'game over names whom to overtake next',
  );
  check(
    await page.evaluate(() => {
      // a record of 9.000, a round of 3.190: Spreehund (9.800) is next, 6.611 more than this round
      const b = best;
      best = 9000;
      const t = lbGap(3190);
      best = b;
      return t === 'Noch 6.611 Punkte, um Spreehund zu überholen';
    }),
    "whom to overtake: the next above the record, counted from this round's points",
  );
  check(
    (await page.inputValue('#svNI')) === 'Zoë' && (await page.textContent('#ovRk b')) === '#3',
    'name in the menu under "Spielstand", the Top-5 place as a third number',
  );
  check(
    await page.evaluate(() => {
      // the confirmed entry (id 101) is the own one, whatever its name; a namesake is another player
      const r = lbRows;
      lbRows = [
        { id: 50, nick: 'Zoë', score: 99999 },
        { id: 101, nick: 'Alter Name', score: 3000 },
      ];
      const o = lbOthers().map((x) => x.id);
      lbRows = r;
      return store.get('rudiLbId', 0) === 101 && o.length === 1 && o[0] === 50;
    }),
    'own entry recognised by the id the database confirmed, not by the name',
  );
  // the backup goes out a moment after the round (debounced): waited for, up to 10 s, so a slow
  // runner does not fail it
  const saved = () => {
    const v = saves[saves.length - 1];
    return !!v && /^[A-Z2-9]{12}$/.test(v.p_code) && v.p_data.nick === 'Zoë' && v.p_data.best > 0;
  };
  for (let w = 0; w < 10000 && !saved(); w += 200) await page.waitForTimeout(200);
  const sv = saves[saves.length - 1];
  check(saved(), 'progress is backed up under the save code');
  check(
    (await page.locator('#ovM li').count()) === 3 &&
      !!sv.p_data.mb &&
      typeof sv.p_data.mb === 'object',
    'mission cards after the round, best values backed up',
  );
  check(
    Array.isArray(sv.p_data.mg) &&
      (await page.evaluate(
        () => mGot.every((k) => MS[k]) && store.get('rudiMisG', 0).length === mGot.length,
      )) &&
      (await page.textContent('#ovMn')) ===
        (await page.evaluate(() => mGot.length + '/' + MK.length)),
    'missions done are kept, backed up and counted on the cards',
  );
  if (!burger)
    check(
      (await page.locator('#msL button').count()) === (await page.evaluate(() => MK.length)),
      'desktop: mission badges drawn without a menu to open',
    );
  await page.evaluate(() => fitsShown());
  check(
    (await page.locator('#msL button canvas').count()) === (await page.evaluate(() => MK.length)) &&
      (await page.locator('#msL .bdt input').count()) === 4 &&
      (await page.locator('#msL button.ok').count()) === (await page.evaluate(() => mGot.length)) &&
      (await page.locator('#msL .stamp').count()) === 0 &&
      (await page.locator('#msL button.on').count()) ===
        (await page.evaluate(() => act.filter((k) => !mGot.includes(k)).length)),
    'every mission as a badge in its area of the menu, done ones in colour without a check, active ones framed',
  );
  check(
    await page.evaluate(() => {
      const tab = (n) => {
          const r = document.querySelectorAll('#msL .bdt input')[n];
          r.checked = true;
          r.dispatchEvent(new Event('change', { bubbles: true }));
        },
        shown = () =>
          [...document.querySelectorAll('#msL .bdg')].map(
            (u) => getComputedStyle(u).display !== 'none',
          );
      const first = shown();
      tab(2);
      const third = shown(),
        n = document.querySelector('#msL .bdg.cur').children.length;
      tab(0);
      return (
        first.join() === 'true,false,false,false' &&
        third.join() === 'false,false,true,false' &&
        n === MK.filter((k) => misArea(k) === 2).length &&
        document.querySelector('#msL .bdt b').textContent ===
          MK.filter((k) => misArea(k) === 0 && mGot.includes(k)).length +
            '/' +
            MK.filter((k) => misArea(k) === 0).length
      );
    }),
    'a tab per area shows only its badges, with how many of them are done',
  );
  // the smallest phones: fewer badges to a row, so no label runs over its badge in any tab
  if (mobile) {
    const vp = page.viewportSize();
    await page.setViewportSize({ width: 320, height: 640 });
    check(
      await page.evaluate(() => {
        const ls = [...document.querySelectorAll('#msL .bdg')],
          cur = document.querySelector('#msL .bdg.cur'),
          ok = ls.every((u) => {
            ls.forEach((o) => o.classList.toggle('cur', o === u));
            return [...u.querySelectorAll('button')].every((b) => {
              const o = b.getBoundingClientRect(),
                t = b.querySelector('b').getBoundingClientRect();
              return o.width > 0 && t.left >= o.left && t.right <= o.right;
            });
          });
        ls.forEach((o) => o.classList.toggle('cur', o === cur));
        return ok;
      }),
      'small phones (320 px): every mission label fits its badge',
    );
    await page.setViewportSize(vp);
  }
  check(
    await page.evaluate(() => {
      const lv = MK.filter((k) => MS[k][1] === 'zone');
      return (
        MK.every((k) => ICO[k] || ICO[MS[k][1]]) &&
        new Set(lv.map(icon)).size === lv.length &&
        [...document.querySelectorAll('#msL canvas, #ovM canvas')].every((c) =>
          c
            .getContext('2d')
            .getImageData(0, 0, 22, 22)
            .data.some((v, i) => i % 4 === 3 && v),
        )
      );
    }),
    'every mission has a picture on its badge and card, each level goal its own place',
  );
  check(
    await page.evaluate(() => {
      const g = mGot,
        d = bestD;
      // the lap (z10) from the ten-level days covers no level beyond the farthest run
      mGot = ['z7', 't50', 'z10'];
      bestD = 2.5 * ZLEN;
      const rw = misImply(),
        add = mGot.slice(3),
        ok =
          ['z1', 'z2', 'z3', 'z4', 'z5', 'z6', 't15', 't30'].every((k) => mGot.includes(k)) &&
          !['z8', 'lv11', 'lv14'].some((k) => mGot.includes(k)) &&
          rw === add.reduce((a, k) => a + misRw(k), 0) &&
          misImply() === 0;
      mGot = g;
      bestD = d;
      store.set('rudiMisG', g);
      return ok;
    }),
    'a level or goal reached marks the missions below it as done, rewarded once',
  );
  check(
    await page.evaluate(() => {
      const g = mGot,
        b = best,
        pts = ['s1500', 's5000', 's10000', 's15000', 's20000'];
      // a record from before the points missions to 30.000 pays the ones it beats on the next start
      mGot = ['s1500', 's5000'];
      best = 21000;
      const rw = misImply(),
        ok =
          pts.every((k) => mGot.includes(k)) &&
          !mGot.includes('s25000') &&
          rw === mGot.slice(2).reduce((a, k) => a + misRw(k), 0) &&
          misImply() === 0;
      mGot = g;
      best = b;
      store.set('rudiMisG', g);
      return ok;
    }),
    'a record marks every points mission up to it as done, rewarded once',
  );
  check(
    await page.evaluate(() => {
      const g = mGot,
        a = act.slice(),
        d = mDone;
      mGot = ['z1', 'z2', 't15'];
      act = ['z1', 'z2', 't15'];
      mDone = { z1: 1, z2: 1, t15: 1 };
      rollMissions();
      // each card from its area (Strecke, Sammeln, Springen or Punkte), its easiest next step
      const ok =
        act.every((k, i) => misNext(k) && !mGot.includes(k) && misSlot(k) === i) &&
        act[0] === 'z3' &&
        !act.some((k) => ['z4', 'lv14', 'z10', 't30', 't50'].includes(k));
      mGot = g;
      act = a;
      mDone = d;
      store.set('rudiMis', a);
      return ok;
    }),
    'each card brings the easiest next step of its area, never Level 14 on a first round',
  );
  check(
    await page.evaluate(() => {
      const g = mGot,
        m = medal,
        med = FITS.find((f) => f[0] === 'medaille'),
        old = MK.filter((k) => !MED0.includes(k));
      medal = false;
      mGot = MK.slice(0, -1);
      medCheck();
      const no = fitOk(med);
      mGot = MK.slice();
      medCheck();
      const yes = fitOk(med) && store.get('rudiMed') === true && JSON.parse(saveData()).md === 1;
      // a mission added later leaves it on, and progress from before the flag earned it with
      // every mission there was then
      mGot = MK.slice(0, -1);
      const ok = !no && yes && fitOk(med) && medFrom(old, true) && !medFrom(old, false);
      mGot = g;
      store.set('rudiMed', (medal = m));
      return ok;
    }),
    'the medal needs every mission, and once earned stays when missions are added',
  );
  check(
    await page.evaluate(() => {
      const b = bank;
      const free = MK.find((k) => !mGot.includes(k));
      cloudTake({ ...JSON.parse(saveData()), bank: b + 777, best: 1, mg: [...mGot, free] });
      return (
        bank === b + 777 &&
        store.get('rudiBank', 0) === bank &&
        $('bankN').textContent === fmt(bank) &&
        best > 1 &&
        mGot.includes(free) &&
        store.get('rudiSaved', '') === saveData()
      );
    }),
    'progress another device reached is taken over from the database, never lowered',
  );
  check(
    /^[A-Z2-9]{12}$/.test(sv.p_code) &&
      !sv.p_code.startsWith('RUDI') &&
      (await page.textContent('#svC')) === 'RUDI-' + sv.p_code.match(/.{4}/g).join('-'),
    'new 12-character save code is shown in the menu',
  );
  check(
    (await page.textContent('#svS')).startsWith('Zuletzt gesichert: heute, '),
    'the menu says when the progress was last saved',
  );
  check(
    await page.evaluate(async () => {
      // the database turns the save away (too many new saves this hour): said, and tried again
      const f = sbFetch;
      sbFetch = () => Promise.reject(new Error('busy'));
      bank++;
      cloudSave(0);
      await new Promise((r) => setTimeout(r, 50));
      sbFetch = f;
      const t = $('svS').textContent;
      cloudSave(0);
      await new Promise((r) => setTimeout(r, 300));
      return (
        t.startsWith('Nicht gesichert: gerade viel los') &&
        $('svS').textContent.startsWith('Zuletzt gesichert: heute, ')
      );
    }),
    'a save turned away is shown and tried again',
  );

  if (mobile) {
    const gap = await page.evaluate(() => {
      const r = document.getElementById('screen').getBoundingClientRect();
      return Math.max(r.left, r.top, innerWidth - r.right, innerHeight - r.bottom);
    });
    check(gap < 1, `game fills the whole screen, no margins (${gap}px)`);
    // holding the game opens no iOS selection or callout menu: its touch is cancelled, a button's not
    const held = await page.evaluate(() => {
      const touch = (el) => {
        const r = el.getBoundingClientRect(),
          t = new Touch({
            identifier: 1,
            target: el,
            clientX: r.left + r.width / 2,
            clientY: r.top + r.height / 2,
          }),
          e = new TouchEvent('touchstart', {
            bubbles: true,
            cancelable: true,
            touches: [t],
            changedTouches: [t],
          });
        el.dispatchEvent(e);
        return e.defaultPrevented;
      };
      return [
        touch(document.querySelector('#screen canvas')),
        touch(document.getElementById('tMenu')),
        getComputedStyle(document.getElementById('screen')).webkitUserSelect,
      ];
    });
    check(
      held[0] && !held[1] && held[2] === 'none',
      `holding the game selects nothing, buttons keep their touch (${held})`,
    );
    const burger = await page.locator('#tMenu').boundingBox();
    // a near miss on the burger: the click may still reach the button, the tap must not start a round
    await page.waitForTimeout(500);
    await page.touchscreen.tap(burger.x - 10, burger.y + burger.height / 2);
    await page.waitForTimeout(400);
    check((await state()) === 'over', 'a tap beside the burger keeps the game-over screen');
    await page.tap('#tMenu');
    await page.waitForTimeout(400);
    check(await page.evaluate(() => document.body.classList.contains('mo')), 'burger menu opens');
    const close = await page.locator('#mClose').boundingBox();
    check(
      Math.abs(close.x - burger.x) < 1 && Math.abs(close.y - burger.y) < 1,
      'close button sits where the burger button is',
    );
    check((await page.getAttribute('#menu', 'role')) === 'dialog', 'menu is a dialog');
    await page.tap('#mClose');
    await page.waitForTimeout(400);
    check(
      !(await page.evaluate(() => document.body.classList.contains('mo'))),
      'burger menu closes',
    );
    const h = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    check(h <= 2, `page fits the screen (overflow ${h}px)`);
  } else if (narrow) {
    const fit = await page.evaluate(() => {
      const r = document.getElementById('screen').getBoundingClientRect();
      return Math.max(r.left, r.top, innerWidth - r.right, innerHeight - r.bottom) < 1 && W >= 320;
    });
    check(fit, 'narrow desktop: game fills the window, 320 px view ahead, no menu below it');
    check(
      (await page.isVisible('#tS')) && (await page.isVisible('#tM')),
      'narrow desktop: sound and music stay in the HUD beside the burger',
    );
    await page.click('#tMenu');
    await page.waitForTimeout(350);
    check(
      (await page.evaluate(() => document.body.classList.contains('mo'))) &&
        (await page.isVisible('.board')),
      'narrow desktop: the burger opens the menu',
    );
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForTimeout(350);
    check(
      !(await page.evaluate(() => document.body.classList.contains('mo'))) &&
        !(await page.evaluate(() => document.querySelector('.cab').inert)),
      'widened to the menu column, the open burger menu closes',
    );
  } else {
    check(!(await page.isVisible('#tMenu')), 'no burger menu on desktop');
  }
  if (wide) {
    const fit = await page.evaluate(() => {
      const s = document.getElementById('screen').getBoundingClientRect(),
        m = document.getElementById('menu').getBoundingClientRect();
      return (
        s.left === 0 &&
        s.top === 0 &&
        s.bottom === innerHeight &&
        Math.abs(s.right - m.left) < 1 &&
        m.right === innerWidth &&
        W >= 320
      );
    });
    check(fit, 'wide desktop: game fills the window left of the menu column, 320 px view ahead');
    const shown = () => Promise.all(['.board', '#svN', '#prD'].map((q) => page.isVisible(q)));
    check(
      (await shown()).join() === 'true,false,false',
      'wide desktop: the column shows the leaderboard, settings and save sit behind the gear',
    );
    await page.click('#mMore');
    check(
      (await shown()).join() === 'false,true,true' &&
        (await page.getAttribute('#mMore', 'aria-expanded')) === 'true',
      'the gear shows settings, save and privacy instead',
    );
    await page.click('#mMore');
    check((await shown()).join() === 'true,false,false', 'and back to the overview');
  }

  // the media-query change event arrives with the next frame, so wait for it
  const iconsFor = async (colorScheme, icon, manifest) => {
    await page.emulateMedia({ colorScheme });
    return page
      .waitForFunction(
        ([i, m]) =>
          document.getElementById('aIcon').getAttribute('href') === i &&
          document.getElementById('mf').getAttribute('href') === m,
        [icon, manifest],
        { timeout: 3000 },
      )
      .then(
        () => true,
        () => false,
      );
  };
  check(
    (await iconsFor('light', 'icon-light-180.png', 'manifest-light.webmanifest')) &&
      (await iconsFor('dark', 'icon-180.png', 'manifest.webmanifest')),
    'app icon follows light/dark mode',
  );

  // calm picture: follows the system's reduce-motion until chosen in the menu, then sticks
  const calm = () => page.evaluate(() => document.documentElement.classList.contains('calm'));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  check(await calm(), 'calm picture follows reduce-motion');
  await page.evaluate(() => document.querySelector('input[name=calm][value="0"]').click());
  check(!(await calm()), 'calm picture can be switched off in the menu');
  await page.reload();
  check(
    !(await calm()) && (await page.isChecked('input[name=calm][value="0"]')),
    'calm setting is kept',
  );

  // a code that cannot be loaded says why, and nothing is changed
  const tryCode = (c) =>
    page.evaluate(async (v) => {
      const m = document.getElementById('svM');
      document.getElementById('svI').value = v;
      document.getElementById('svF').requestSubmit();
      for (let i = 0; i < 50 && /^(Lädt …)?$/.test(m.textContent); i++)
        await new Promise((f) => setTimeout(f, 20));
      return m.textContent;
    }, c);
  const codeErrors = {
    'RUDI-ABC': 'Der Code hat die Form',
    [await page.evaluate(() => saveCode)]: 'Das ist schon dein Code.',
    'RUDI-WXYZ-2345': 'Diesen Code gibt es nicht.',
    'RUDI-FAST-2345': 'Gerade zu viele Versuche',
    'RUDI-GONE-2345': 'Gerade keine Verbindung',
  };
  const wrong = [],
    pid0 = await page.evaluate(() => PID);
  for (const [c, msg] of Object.entries(codeErrors))
    if (!(await tryCode(c)).startsWith(msg)) wrong.push(c);
  check(
    wrong.length === 0 && (await page.evaluate((p) => PID === p, pid0)),
    `restore errors: wrong form, own code, unknown, throttled, offline ${wrong.join(', ')}`,
  );

  // restore from a code (dialog confirmed), then the page reloads with the saved progress
  page.once('dialog', (d) => d.accept());
  await page.evaluate(() => {
    document.getElementById('svI').value = 'rudi-abcd-2345';
    document.getElementById('svF').requestSubmit();
  });
  await page.waitForLoadState('load');
  await page.waitForTimeout(800);
  check(
    (await page.textContent('#stK')) === '1.234' &&
      (await page.evaluate(
        () => PID === '11111111-2222-4333-8444-555555555555' && nick === 'Rudi' && !lbId,
      )),
    'save code restores treats, player id and name; the old entry id is dropped',
  );

  // privacy: "Meine Daten löschen" (dialog confirmed) deletes in the database, then resets the device
  page.once('dialog', (d) => d.accept());
  await page.evaluate(() => {
    document.querySelector('input[name=calm][value="1"]').click();
    document.getElementById('prD').click();
  });
  await page.waitForLoadState('load');
  await page.waitForTimeout(800);
  check(
    (calls.rudi_forget || []).some(
      (c) => c.p_player === '11111111-2222-4333-8444-555555555555' && c.p_code === 'ABCD2345',
    ) &&
      (await page.textContent('#stK')) === '0' &&
      (await page.evaluate(
        () => PID !== '11111111-2222-4333-8444-555555555555' && !nick && calm === 1,
      )),
    'delete my data: removed in the database and on the device, settings kept',
  );

  // easter egg: a tap wakes the sleeping Rudi above the version, he dozes off again
  await page.evaluate(() => document.getElementById('egg').click());
  const woke = await page.evaluate(() => document.getElementById('egg').classList.contains('up'));
  await page.waitForTimeout(1800);
  check(
    woke && !(await page.evaluate(() => document.getElementById('egg').classList.contains('up'))),
    'a tap wakes Rudi above the version, then he sleeps again',
  );

  check(external.length === 0, `no third-party requests ${external.join(', ')}`);
  check(missing.length === 0, `all files found ${missing.join(', ')}`);
  check(errors.length === 0, `no JavaScript errors ${errors.join(' | ')}`);
  check(csp.length === 0, `no CSP violations ${csp.join(' | ')}`);
  await traceEnd(context);
  await browser.close();
}

// Offline: first visit installs the service worker, then every request fails and the game
// must still load completely from its cache.
async function offline() {
  console.log('\n— Offline (service worker)');
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await trace(context, 'offline');
  const csp = await cspWatch(context);
  const errors = [];
  let online = true;
  await context.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (!online || url.origin !== HOST) return route.abort('internetdisconnected');
    const file = path.join(ROOT, url.pathname.slice(1) || 'index.html');
    return fs.existsSync(file) ? route.fulfill({ path: file }) : route.fulfill({ status: 404 });
  });
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${HOST}/`);
  await page.evaluate(() => navigator.serviceWorker.ready);
  check(
    await page.evaluate(async () => (await caches.keys()).length === 1),
    'service worker installed',
  );
  online = false;
  await page.reload();
  await page.waitForTimeout(800);
  check(
    await page.evaluate(() => typeof draw === 'function' && typeof ZN === 'object'),
    'game loads offline',
  );
  check(
    await page.evaluate(() => document.fonts.check('8px "Press Start 2P"')),
    'pixel font loads offline',
  );
  await page.keyboard.press('Space');
  await page.waitForTimeout(400);
  check(
    (await page.evaluate(() => document.getElementById('screen').dataset.st)) === 'run',
    'round starts offline',
  );
  // held a moment in the pause, "Runde beenden" ends the round like any other (no record here,
  // so the title says it was ended)
  await page.evaluate(() => (best = 1e9));
  await page.keyboard.press('KeyP');
  await page.waitForTimeout(400);
  await page.hover('#ovE');
  await page.mouse.down();
  await page.waitForTimeout(1200);
  await page.mouse.up();
  check(
    (await page.evaluate(() => document.getElementById('screen').dataset.st)) === 'over' &&
      (await page.textContent('#ovT')) === 'Runde beendet' &&
      !(await page.isVisible('#ovE')),
    'holding "Runde beenden" in the pause ends the round',
  );
  // a round the page does not come back to (here: a reload) is booked at the next start
  await page.waitForTimeout(600);
  await page.evaluate(() => document.getElementById('ovC').click());
  await page.waitForTimeout(400);
  const bank0 = await page.evaluate(() => {
    if (st !== 'run') return -1;
    R.treats = 7;
    return bank;
  });
  await page.reload();
  await page.waitForTimeout(800);
  check(
    (await page.evaluate(() => bank)) === bank0 + 7 &&
      (await page.evaluate(() => store.get('rudiOpen', 0))) === null &&
      (await page.textContent('#ovP')).startsWith('Deine letzte Runde ist gebucht'),
    'a round cut off by a reload is booked at the next start',
  );
  check(errors.length === 0, `no JavaScript errors ${errors.join(' | ')}`);
  check(csp.length === 0, `no CSP violations ${csp.join(' | ')}`);
  await traceEnd(context);
  await browser.close();
}

// Update: a release that adds a script. It is offered only once every file of it is loaded, a
// tap on "Neue Version laden" starts it, and it then plays offline with all its files. A release
// whose files cannot all be loaded is never offered, and the old one keeps working offline.
// The browser's own update check for sw.js bypasses Playwright's routing, so the test starts the
// new worker by registering sw.js under a new URL; everything after that is the real flow.
async function swUpdate() {
  console.log('\n— Update (service worker)');
  const NEXT = VERSION + '-next',
    read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8'),
    bump = (s) => s.replace(`const VERSION = '${VERSION}'`, `const VERSION = '${NEXT}'`),
    RELEASE = {
      'sw.js': bump(read('sw.js')),
      'js/core.js': bump(read('js/core.js')),
      'index.html': read('index.html').replace(
        '<script src="js/ui.js" defer></script>',
        '<script src="js/added.js" defer></script><script src="js/ui.js" defer></script>',
      ),
      'js/added.js': 'window.addedFile = true;',
    };
  check(RELEASE['index.html'].includes('js/added.js'), 'test release adds a script');
  const browser = await chromium.launch();
  const errors = [];
  const csp = [];
  for (const broken of [false, true]) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await trace(context, broken ? 'update broken' : 'update');
    csp.push(await cspWatch(context));
    let mode = 'old';
    await context.route('**/*', (route) => {
      const url = new URL(route.request().url());
      if (mode === 'offline' || url.origin !== HOST) return route.abort('internetdisconnected');
      const f = url.pathname.slice(1) || 'index.html';
      if (mode === 'new' && f in RELEASE)
        return broken && f === 'js/added.js'
          ? route.fulfill({ status: 404, body: '' })
          : route.fulfill({
              body: RELEASE[f],
              contentType: f.endsWith('.html') ? 'text/html' : 'text/javascript',
            });
      const file = path.join(ROOT, f);
      return fs.existsSync(file) ? route.fulfill({ path: file }) : route.fulfill({ status: 404 });
    });
    const page = await context.newPage();
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(`${HOST}/`);
    await page.evaluate(() => navigator.serviceWorker.ready);
    mode = 'new';
    await page.evaluate(() => navigator.serviceWorker.register('sw.js?next').catch(() => {}));
    const offered = await page.waitForSelector('#upd:not([hidden])', { timeout: 6000 }).then(
      () => true,
      () => false,
    );
    if (broken) {
      check(!offered, 'release with a missing file is not offered');
      mode = 'offline';
      await page.reload();
      await page.waitForTimeout(800);
      check(
        (await page.evaluate(() => VERSION)) === VERSION &&
          (await page.evaluate(() => typeof draw === 'function')),
        'old release still plays offline',
      );
    } else {
      check(offered, 'new release offered once loaded');
      check((await page.evaluate(() => VERSION)) === VERSION, 'old release runs until the tap');
      await Promise.all([page.waitForNavigation(), page.click('#upd')]);
      check(
        (await page.evaluate(() => VERSION)) === NEXT &&
          (await page.evaluate(() => window.addedFile === true)),
        'tap starts the new release with its new file',
      );
      check(
        (
          await page.evaluate(async () =>
            (await caches.keys()).filter((k) => k.startsWith('rudi-')),
          )
        ).length === 1,
        'old cache removed',
      );
      mode = 'offline';
      await page.reload();
      await page.waitForTimeout(800);
      check(
        (await page.evaluate(() => VERSION)) === NEXT &&
          (await page.evaluate(() => window.addedFile === true && typeof draw === 'function')),
        'new release plays offline with its new file',
      );
    }
    await traceEnd(context);
    await context.close();
  }
  check(errors.length === 0, `no JavaScript errors ${errors.join(' | ')}`);
  check(csp.flat().length === 0, `no CSP violations ${csp.flat().join(' | ')}`);
  await browser.close();
}

// developer mode: the passphrase is checked, unlocked it starts any level, Rudi cannot lose, and
// the run reaches neither the database nor the progress (the passphrase itself is not in the repo:
// here the mode is unlocked as a developer would by hand, in sessionStorage)
async function devMode() {
  console.log('\n— Developer mode');
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    serviceWorkers: 'block',
  });
  await trace(context, 'developer mode');
  const csp = await cspWatch(context);
  const page = await context.newPage();
  const errors = [],
    posts = [],
    saves = [],
    calls = {},
    devJs = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('request', (r) => r.url().includes('/js/dev.js') && devJs.push(r.url()));
  await mockNetwork(page, posts, saves, calls);
  await page.goto(`${HOST}/`);
  await page.waitForTimeout(800);
  check(devJs.length === 0 && (await page.evaluate(() => DEV === null)), 'dev.js not loaded');
  await page.click('#mMore');
  // five quick taps on the version (at one spot: the menu may still move while it fills)
  await page.locator('#ver').scrollIntoViewIfNeeded();
  const vb = await page.locator('#ver').boundingBox();
  for (let i = 0; i < 5; i++) await page.mouse.click(vb.x + vb.width / 2, vb.y + vb.height / 2);
  await page.fill('#devF input', 'nicht das Passwort');
  await page.press('#devF input', 'Enter');
  await page.waitForTimeout(300);
  check(
    (await page.textContent('#devF p')) === 'Falsch.' &&
      devJs.length === 0 &&
      (await page.evaluate(() => sessionStorage.getItem('rudiDev'))) === null,
    'a wrong passphrase is refused',
  );
  await page.evaluate(() => sessionStorage.setItem('rudiDev', '1'));
  await page.reload();
  // past the cloud save every start makes (js/save.js), so a later one would be the run's
  await page.waitForTimeout(3600);
  check(
    (await page.evaluate(() => typeof DEV?.start === 'function')) &&
      (await page.textContent('#hi')) === 'DEV' &&
      (await page.isVisible('.dvs')),
    'unlocked: dev.js loaded, menu section and DEV mark shown',
  );
  const before = await page.evaluate(() => {
    best = 4321;
    bestD = 1234;
    store.set('rudiBest', best);
    store.set('rudiBestD', bestD);
    return JSON.stringify([bank, best, bestD, store.get('rudiMis', null)]);
  });
  const saves0 = saves.length;
  // a tap on Level 8 starts there, at tempo 4 without the autopilot: every obstacle is hit
  await page.click('.dvz button:nth-child(8)');
  await page.keyboard.press('KeyT');
  await page.keyboard.press('KeyT');
  await page.waitForTimeout(400);
  check(
    (await page.evaluate(() => st === 'run' && zIdx === 7)) &&
      (await page.textContent('#zbK')) === 'LEVEL 8/14',
    'a tap on a level starts the run there',
  );
  await page.waitForTimeout(3000);
  check(
    await page.evaluate(() => st === 'run' && lives === 3 && dist > 7 * ZLEN + 1500),
    'invulnerable: obstacles cost no life, tempo 4 runs on',
  );
  await page.keyboard.press('Digit1');
  check(await page.evaluate(() => P_.shield), 'a power-up at a key');
  await page.keyboard.press('KeyP');
  await page.waitForTimeout(400);
  await page.hover('#ovE');
  await page.mouse.down();
  await page.waitForTimeout(1200);
  await page.mouse.up();
  await page.waitForTimeout(400);
  check(
    (await page.textContent('#ovT')) === 'Entwicklerlauf' &&
      (await page.textContent('#ovR')) === 'Zählt nicht für Rekord und Top 5',
    'game over names the developer run',
  );
  const after = await page.evaluate(() =>
    JSON.stringify([bank, best, bestD, store.get('rudiMis', null)]),
  );
  check(
    !calls.rudi_start && posts.length === 0 && saves.length === saves0 && after === before,
    'the run is neither registered, sent nor booked (Top 5, record, treats, missions, cloud save)',
  );
  check(
    (await page.evaluate(() => store.get('rudiOpen', null))) === null,
    'the run is not kept for booking',
  );
  await page.click('.dvs .sh .chip');
  await page.waitForTimeout(1200);
  check(
    (await page.evaluate(() => DEV === null && sessionStorage.getItem('rudiDev') === null)) &&
      (await page.textContent('#hi')).startsWith('REKORD'),
    'turned off: back to a normal game',
  );
  check(errors.length === 0, `no JavaScript errors ${errors.join(' | ')}`);
  check(csp.length === 0, `no CSP violations ${csp.join(' | ')}`);
  await traceEnd(context);
  await browser.close();
}

(async () => {
  // an error that stops the test keeps the traces of the parts it cut short
  process.on('unhandledRejection', async (e) => {
    console.error(e);
    for (const c of traces.keys()) await traceEnd(c, true);
    process.exit(1);
  });
  await run('Desktop 1280×800', { viewport: { width: 1280, height: 800 } });
  await run('Desktop 1024×768', { viewport: { width: 1024, height: 768 } });
  await run('iPhone 13', { ...devices['iPhone 13'] });
  await run('Pixel 7 landscape', { ...devices['Pixel 7 landscape'] });
  await devMode();
  await offline();
  await swUpdate();
  console.log(failures ? `\n${failures} check(s) failed` : '\nAll checks passed');
  process.exit(failures ? 1 : 0);
})();
