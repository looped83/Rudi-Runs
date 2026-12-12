/*
 * Rudi Runs – developer mode. Loaded only once the passphrase unlocked it for this tab (js/ui.js),
 * so normal players never load these lines. It sets DEV (js/core.js), which the game asks at a
 * few places: start() and finish() hand the round over to it, the loop lets it step the world,
 * collide() spares Rudi, missions and the record flag skip it, a cut-off round is not kept.
 *
 * A developer run saves and sends nothing: it is never registered with the database (rudi_start),
 * so even a run sent by mistake would be refused there (no_start); no record, distance, treats,
 * missions or cloud save. Turning it off reloads the page.
 *
 * Menu: section "Entwickler" (level and lap to start in, invulnerable, autopilot, tempo, info).
 * In a round: a bar with the power-ups, tempo, still frame and info. Keys on a desktop: 1–6
 * power-ups, T tempo, F still frame, N next frame, G invulnerable, B autopilot, I info.
 */
'use strict';
{
  const OPT = 'rudiDevO',
    TEMPI = [0.5, 1, 2, 4],
    PUS = ['mantel', 'zoom', 'mag', 'dbl', 'herz', 'pfeife'],
    PUK = { zoom: ['zoom', 4.5], mag: ['mag', 9], dbl: ['dbl', 10], pfeife: ['slow', 6] };
  // the choices of this tab: zone and lap to start in, invulnerable, autopilot, tempo, info line
  let o = { z: 0, r: 0, god: 1, bot: 0, k: 1, info: 0 };
  try {
    o = { ...o, ...JSON.parse(sessionStorage.getItem(OPT) || '{}') };
  } catch (err) {}
  const keep = () => {
    try {
      sessionStorage.setItem(OPT, JSON.stringify(o));
    } catch (err) {}
  };
  const el = (tag, cls, txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  };

  /* ---------- the look: only here, so normal players load none of it ---------- */
  const css = el('style');
  css.textContent = `
.dvs{grid-area:d}
.dvs .sh .chip{margin:0}
.dvs p{margin:0 0 10px;font-size:14px;line-height:1.5;color:var(--mut2)}
.dvz{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:6px;margin:0 0 12px}
.dvz button{min-height:40px;box-shadow:none;display:flex;gap:6px;align-items:baseline;padding:8px;border:2px solid var(--line2);border-radius:6px;background:var(--panel);color:var(--ink);font-family:inherit;font-size:13px;font-weight:600;line-height:1.2;text-align:left;cursor:pointer}
.dvz button b{font:400 9px/1 'Press Start 2P',monospace;color:var(--win)}
.dvz button[aria-pressed='true']{background:var(--win);color:#2a1606;border-color:var(--win)}
.dvz button[aria-pressed='true'] b{color:#2a1606}
.dvo{display:flex;flex-wrap:wrap;gap:0 16px}
.dvo>div{display:flex;flex-direction:column}
.dvo small{font-size:12px;color:var(--mut2);margin:0 0 4px}
.dvs .seg span{min-width:0;padding:6px 10px;font-size:9px}
.dvr{position:absolute;inset:0;border:3px solid #ff3fa4;pointer-events:none;z-index:40}
#hi.dv{color:#ff7fc4}
.dvb{position:absolute;left:8px;bottom:8px;z-index:41;display:none;flex-wrap:wrap;gap:4px;max-width:236px}
.screen[data-st='run'] .dvb{display:flex}
.dvb button{min-height:0;box-shadow:none;width:36px;height:36px;padding:0;border:2px solid #ff3fa4;border-radius:6px;background:rgba(12,13,38,.75);color:#fff;font:400 9px/1 'Press Start 2P',monospace;display:grid;place-items:center;cursor:pointer}
.dvb canvas{position:static;width:24px;height:24px}
.dvb .go,.dvb.hold>:not(.go){display:none}
.dvb.hold .go{display:grid}
.dvi{position:absolute;left:8px;top:calc(env(safe-area-inset-top) + 76px);z-index:41;margin:0;padding:4px 6px;border-radius:4px;background:rgba(12,13,38,.75);color:#fff;font:11px/1.3 ui-monospace,monospace;white-space:pre;pointer-events:none}
.dvi:empty,.screen:not([data-st='run']) .dvi{display:none}
#dvH{margin:0 0 8px;font:400 10px/1.4 'Press Start 2P',monospace;color:#ff7fc4}`;
  document.head.append(css);

  /* ---------- marks: frame, DEV instead of the record, the line above the start button ---------- */
  const lvl = () => o.z + 1 + (o.r ? ' · Runde ' + (o.r + 1) : '');
  scr.append(el('div', 'dvr'));
  hi.textContent = 'DEV';
  hi.classList.add('dv');
  const hint = el('p');
  hint.id = 'dvH';
  const say = () => (hint.textContent = 'Entwicklermodus · Start in Level ' + lvl());
  document.querySelector('.ov .acts').before(hint);

  /* ---------- menu section ---------- */
  const sec = el('section', 'sec dvs'),
    sh = el('div', 'sh'),
    dvT = el('h2', '', 'Entwickler'),
    off = el('button', 'chip', 'Ausschalten');
  dvT.id = 'dvT';
  sec.setAttribute('aria-labelledby', 'dvT');
  off.type = 'button';
  off.addEventListener('click', () => {
    try {
      sessionStorage.removeItem('rudiDev');
      sessionStorage.removeItem(OPT);
    } catch (err) {}
    location.reload();
  });
  sh.append(dvT, off);
  sec.append(
    sh,
    el(
      'p',
      '',
      'Diese Läufe zählen nicht: keine Bestenliste, kein Rekord, keine Leckerlis, Missionen.',
    ),
  );
  // a tap on a level starts a run there at once
  const grid = el('div', 'dvz');
  grid.setAttribute('role', 'group');
  grid.setAttribute('aria-label', 'Level, Antippen startet');
  const zbs = ZN.map((Z, i) => {
    const b = el('button');
    b.type = 'button';
    b.append(el('b', '', String(i + 1)), Z.n);
    b.addEventListener('click', () => {
      o.z = i;
      pick();
      go();
    });
    grid.append(b);
    return b;
  });
  const pick = () => {
    zbs.forEach((b, i) => b.setAttribute('aria-pressed', i === o.z));
    keep();
    say();
  };
  // a choice of a few: radio buttons in the look of the settings
  const opts = el('div', 'dvo'),
    seg = (label, key, vals, names, then) => {
      const w = el('div'),
        f = el('fieldset', 'seg');
      f.append(el('legend', '', label));
      vals.forEach((v, i) => {
        const l = el('label'),
          inp = el('input');
        inp.type = 'radio';
        inp.name = 'dv' + key;
        inp.checked = o[key] === v;
        inp.addEventListener('change', () => {
          o[key] = v;
          keep();
          if (then) then();
        });
        l.append(inp, el('span', '', names[i]));
        f.append(l);
      });
      w.append(el('small', '', label), f);
      opts.append(w);
      return f;
    };
  seg('Runde', 'r', [0, 1, 2], ['1', '2', '3'], say);
  const segGod = seg('Unverwundbar', 'god', [1, 0], ['An', 'Aus']),
    segBot = seg('Autopilot', 'bot', [1, 0], ['An', 'Aus']),
    segK = seg(
      'Tempo',
      'k',
      TEMPI,
      TEMPI.map((v) => String(v).replace('.', ',') + '×'),
    ),
    segInfo = seg('Info', 'info', [1, 0], ['An', 'Aus'], () => (info.textContent = ''));
  sec.append(
    grid,
    opts,
    el(
      'p',
      '',
      'Tasten: 1–6 Power-ups, T Tempo, F Standbild, N nächstes Bild, G unverwundbar, B Autopilot, I Info.',
    ),
  );
  $('menu').querySelector('.board').before(sec);
  // a choice made by key shows in the menu too
  const sync = (f, v) => {
    for (const i of f.querySelectorAll('input')) i.checked = i.parentNode.textContent === v;
  };
  const syncAll = () => {
    sync(segGod, o.god ? 'An' : 'Aus');
    sync(segBot, o.bot ? 'An' : 'Aus');
    sync(segK, String(o.k).replace('.', ',') + '×');
    sync(segInfo, o.info ? 'An' : 'Aus');
    keep();
  };

  /* ---------- the bar in a round: power-ups, tempo, still frame, info ---------- */
  const bar = el('div', 'dvb'),
    btn = (txt, label, f, cls) => {
      const b = el('button', cls, txt);
      b.type = 'button';
      b.setAttribute('aria-label', label);
      b.addEventListener('click', f);
      bar.append(b);
      return b;
    };
  for (const k of PUS) {
    const b = btn('', 'Power-up ' + PU_NAME[k], () => pu(k)),
      c = el('canvas');
    c.width = c.height = 48;
    c.getContext('2d').drawImage(document.querySelector(`canvas[data-k="${k}"]`), 0, 0);
    b.append(c);
  }
  const bK = btn('', 'Tempo', () => pace()),
    bHold = btn('II', 'Standbild', () => still()),
    bGo = btn('▶', 'Weiter', () => still(), 'go');
  bHold.title = bGo.title = 'Standbild (F)';
  btn('i', 'Info', () => {
    o.info = o.info ? 0 : 1;
    info.textContent = '';
    syncAll();
  });
  // a tap on the bar is never a jump
  bar.addEventListener('pointerdown', (e) => e.stopPropagation());
  const info = el('p', 'dvi');
  scr.append(bar, info);
  const kTxt = () => (bK.textContent = String(o.k).replace('.', ',') + '×');
  kTxt();

  /* ---------- what the buttons and keys do ---------- */
  // a power-up at once, as if Rudi had picked it up (without the points)
  function pu(k) {
    if (st !== 'run') return;
    if (k === 'herz') {
      lives = Math.min(3, lives + 1);
      renderLives();
      sfx('life');
    } else if (k === 'mantel') P_.shield = true;
    else P_[PUK[k][0]] = PUK[k][1] * (zfx().dur || 1) * Math.max(0.7, 1 - 0.05 * lap());
    sfx('power');
    pop(PU_NAME[k], DX - 10, dog.h - 30, '#8ccfff');
  }
  function pace() {
    o.k = TEMPI[(TEMPI.indexOf(o.k) + 1) % TEMPI.length];
    kTxt();
    syncAll();
  }
  // still frame: the world stands, the bar steps aside but for "Weiter"; a tap on the game (N on
  // a desktop) moves it on by one frame
  let hold = false,
    steps = 0;
  function still() {
    hold = !hold;
    bar.classList.toggle('hold', hold);
  }
  scr.addEventListener(
    'pointerdown',
    (e) => {
      if (!hold || st !== 'run' || e.target.closest('button')) return;
      e.stopImmediatePropagation();
      e.preventDefault();
      steps++;
    },
    true,
  );
  addEventListener('keydown', (e) => {
    if (e.target?.tagName === 'INPUT' || e.repeat || document.body.classList.contains('mo')) return;
    const n = '123456'.indexOf(e.key);
    if (n >= 0) pu(PUS[n]);
    else if (e.code === 'KeyT') pace();
    else if (e.code === 'KeyF' && st === 'run') still();
    else if (e.code === 'KeyN' && hold) steps++;
    else if (e.code === 'KeyG') o.god = o.god ? 0 : 1;
    else if (e.code === 'KeyB') o.bot = o.bot ? 0 : 1;
    else if (e.code === 'KeyI') {
      o.info = o.info ? 0 : 1;
      info.textContent = '';
    } else return;
    syncAll();
  });
  // a new run in the chosen level; one under way ends without a word (it counts for nothing)
  function go() {
    if (document.body.classList.contains('mo')) menuSet(false);
    if (st === 'run' || st === 'dying') cancelAnimationFrame(raf);
    if (hold) still();
    start();
  }

  /* ---------- what the game asks of DEV ---------- */
  let fr = 0,
    fT = performance.now();
  DEV = {
    get god() {
      return !!o.god;
    },
    // autopilot: jumps shortly before each obstacle and holds the jump for wide or tall ones
    // (as in the attract run); the player can jump as well
    bot() {
      if (!o.bot || dog.air) return;
      let nx = null;
      for (const ob of obs)
        if (!ob.flee && ob.x + OB[ob.k].mw > DX && (!nx || ob.x < nx.x)) nx = ob;
      if (nx && nx.x - (DX + 23) < spd * 0.13 + 3) {
        jq = 0.12;
        botHold = OB[nx.k].mw > 11 || OB[nx.k].box.some((b) => b[1] < -16);
      }
    },
    // one frame of the loop: still frame, or the tempo as whole steps (4× is four steps, so
    // nothing is jumped over), slow motion as a shorter step; the info line twice a second
    run(dt) {
      fr++;
      const now = performance.now();
      if (now - fT >= 500) {
        const z = zIdx % NZ;
        if (o.info)
          info.textContent =
            Math.round((fr * 1000) / (now - fT)) +
            ' fps · ' +
            o.k.toString().replace('.', ',') +
            '×\nLevel ' +
            (z + 1) +
            ' ' +
            ZN[z].n +
            ' · Runde ' +
            (Math.floor(zIdx / NZ) + 1) +
            '\n' +
            fmt(dist | 0) +
            ' Strecke · Tempo ' +
            (spd | 0) +
            ' · Stufe ' +
            lap() +
            '\nWebGL ' +
            (GLP ? 'an' : 'aus') +
            ' · Leben ' +
            lives;
        fr = 0;
        fT = now;
      }
      if (hold) {
        if (steps) {
          steps--;
          update(1 / 60);
        }
        return;
      }
      if (o.k < 1) return update(dt * o.k);
      for (let i = 0; i < o.k && (st === 'run' || st === 'dying'); i++) update(dt);
    },
    // start(): the chosen zone and lap, the world as at a normal start but further on
    start() {
      if (demo) {
        demo = false;
        cancelAnimationFrame(draf);
      }
      reset();
      mkWalkers();
      runId = '';
      runOK = false;
      const zi = o.z + NZ * o.r,
        d = zi * ZLEN,
        Z = ZN[o.z];
      dist = d;
      zIdx = zi;
      nextObs = d + 170;
      nextItem = d + 260;
      nextDeco = d + 600;
      nextPow = d + 900;
      step = 0;
      zone(o.z);
      walkPre(zi);
      zpName();
      sfx('start');
      ovA.textContent = '';
      run(true, () => {
        banner(Z.n, Z.s, o.z + 1);
        if (Z.fx) banner(Z.fx.t, Z.fx.d);
      });
    },
    // finish(): the game-over screen says that the run counts for nothing
    over() {
      if (hold) still();
      ovRk.hidden = true;
      ovR.classList.remove('up');
      ovR.textContent = 'Zählt nicht für Rekord und Bestenliste';
    },
  };
  pick();
  console.info('Rudi Runs: Entwicklermodus aktiv. Läufe zählen nicht für Rekord und Bestenliste.');
}
