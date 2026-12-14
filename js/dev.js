/*
 * Rudi Runs – developer mode. Loaded only once the passphrase unlocked it for this tab (js/ui.js),
 * so normal players never load these lines. It sets DEV (js/core.js), which the game asks at a
 * few places: start() and finish() hand the round over to it, the loop lets it step the world,
 * collide() spares Rudi, missions and the record flag skip it, a cut-off round is not kept.
 *
 * A developer run saves and sends nothing: it is never registered with the database (rudi_start),
 * so even a run sent by mistake would be refused there (no_start); no record, distance, treats,
 * missions or cloud save. Turning it off takes the mode out again without a reload: a run under
 * way ends first (counting nothing), the menu stays open with the card gone.
 *
 * Menu: card "Entwickler" above the others (over both columns on tablets): the 14 levels as
 * landmarks, the one chosen told about in a box with "Los", then lap, invulnerable, autopilot,
 * tempo and info as rows like the settings. In a round: one panel with the power-ups, tempo,
 * still frame (and next frame), invulnerable, autopilot and info; below the street on phones in
 * portrait, in the sky under the score in landscape, never over Rudi. Keys on a desktop, shown
 * beside each choice: 1–6 power-ups, T tempo, F still frame, N next frame, G invulnerable,
 * B autopilot, I info.
 */
'use strict';
{
  // every listener of the mode hangs on this, so turning it off removes them all at once
  const ac = new AbortController(),
    sig = { signal: ac.signal };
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
  const kTxt = (k) => String(k).replace('.', ',') + '×';

  /* ---------- the look: only here, so normal players load none of it. The card is built from
     the menu's own parts (strip, boxes, settings rows); pink marks what belongs to the mode ---------- */
  const css = el('style');
  css.textContent = `
.dvs{grid-area:d;container-type:inline-size;box-shadow:inset 0 0 0 2px rgba(255,63,164,.55)}
.dvs h2{color:#ff7fc4}
.dvg{display:flex;flex-direction:column}
.dvl{display:contents}
.dvs .strip button{position:relative}
.dvs .strip i{position:absolute;left:6px;top:6px;font:400 6px/1 'Press Start 2P',monospace;font-style:normal;color:var(--mut2)}
.dvs .strip [aria-pressed='true'] i{color:var(--win)}
#dvD{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center}
#dvGo{min-height:40px;padding:0 16px;font:400 10px/1 'Press Start 2P',monospace}
.dvo{margin-top:14px;padding-top:12px;border-top:1px solid rgba(58,61,122,.6)}
.dvo kbd{display:none;margin-left:6px;vertical-align:1px}
@media (hover:hover) and (pointer:fine){.dvo kbd{display:inline-grid}}
#dvN{order:1}
#dvOff{display:block;margin:10px auto 0;color:#ff7fc4}
@container (min-width:600px){
  .dvg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 20px}
  .dvl{display:flex;flex-direction:column}
  #dvD{flex:1}
  .dvo{margin-top:0;padding-top:0;border-top:0}
}
.dvr{position:absolute;inset:0;border:3px solid #ff3fa4;pointer-events:none;z-index:40}
#hi.dv{color:#ff7fc4}#hi.dv svg{display:none}
.dvb{position:absolute;z-index:41;display:none;grid-template-columns:repeat(6,34px);gap:4px;padding:5px;border-radius:10px;background:rgba(12,13,38,.8);box-shadow:inset 0 0 0 2px #ff3fa4;left:max(8px,min(50% - 117px,100% - 298px));bottom:max(12px,env(safe-area-inset-bottom))}
.screen[data-st='run'] .dvb{display:grid}
.dvb button{position:relative;min-height:0;width:34px;height:34px;padding:0;border-radius:6px;background:rgba(46,49,112,.75);color:#fff;font:400 9px/1 'Press Start 2P',monospace;display:grid;place-items:center;box-shadow:none}
.dvb button[aria-pressed='true']{background:var(--win);color:#2a1606}
.dvb button[hidden],.dvb i{display:none}
.dvb canvas{position:static;width:24px;height:24px}
.dvb svg{width:16px;height:16px}
.dvb kbd{position:absolute;right:-4px;bottom:-5px;min-width:13px;height:13px;padding:0 2px;font-size:6px;border-radius:3px;display:none}
@media (hover:hover) and (pointer:fine){.dvb kbd{display:inline-grid}}
@media (orientation:landscape){
  .dvb{grid-template-columns:none;grid-auto-flow:column;align-items:center;left:50%;bottom:auto;top:var(--dvS,64px);transform:translateX(-50%)}
  .dvb i{display:block;width:2px;height:24px;border-radius:1px;background:rgba(255,63,164,.4)}
  @container (max-width:699px){
    .dvb{gap:3px;padding:4px}
    .dvb button{width:28px;height:28px}
    .dvb canvas{width:20px;height:20px}
  }
}
.dvi{position:absolute;z-index:41;left:max(12px,env(safe-area-inset-left));top:var(--dvI,120px);margin:0;padding:5px 8px;border-radius:8px;background:rgba(12,13,38,.8);box-shadow:inset 0 0 0 1px rgba(255,63,164,.6);color:#fff;font:10px/1.5 ui-monospace,monospace;white-space:pre;pointer-events:none}
.dvi::first-line{color:#ff7fc4}
.dvi:empty,.screen:not([data-st='run']) .dvi{display:none}
#dvH{margin:0 0 8px;font:400 10px/1.4 'Press Start 2P',monospace;color:#ff7fc4}`;
  document.head.append(css);

  /* ---------- marks: frame, DEV instead of the record, the line above the start button ---------- */
  const lvl = () => o.z + 1 + (o.r ? ' · Runde ' + (o.r + 1) : '');
  const dvr = el('div', 'dvr');
  scr.append(dvr);
  hiN.textContent = 'DEV';
  hi.classList.add('dv');
  const hint = el('p');
  hint.id = 'dvH';
  document.querySelector('.ov .acts').before(hint);

  /* ---------- menu card ---------- */
  const sec = el('section', 'sec dvs'),
    sh = el('div', 'sh'),
    dvT = el('h2', '', 'Entwickler'),
    wrap = el('div', 'dvg'),
    left = el('div', 'dvl'),
    // the levels as their landmarks: a tap chooses one, "Los" starts it
    grid = el('div', 'strip lv'),
    det = el('p', 'dt'),
    detT = el('span'),
    goB = el('button', '', 'Los'),
    opts = el('div', 'opts dvo'),
    note = el('p', 'dt'),
    off = el('button', 'lnk', 'Entwicklermodus ausschalten');
  dvT.id = 'dvT';
  sec.setAttribute('aria-labelledby', 'dvT');
  sh.append(dvT);
  grid.id = 'dvL';
  grid.setAttribute('role', 'group');
  grid.setAttribute('aria-label', 'Level');
  const zbs = ZN.map((Z, i) => {
    const b = el('button'),
      sr = el('span', 'sr', 'Level ' + (i + 1) + ', ' + Z.n);
    b.type = 'button';
    b.title = 'Level ' + (i + 1) + ' · ' + Z.n;
    b.append(lvIcon(i), el('i', '', String(i + 1)), sr);
    b.addEventListener('click', () => {
      o.z = i;
      pick();
    });
    grid.append(b);
    return b;
  });
  det.id = 'dvD';
  detT.setAttribute('aria-live', 'polite');
  goB.id = 'dvGo';
  goB.type = 'button';
  goB.addEventListener('click', go);
  det.append(detT, goB);
  note.id = 'dvN';
  dtSet(
    note,
    'Zählt nicht',
    'Keine Bestenliste, kein Rekord, keine Leckerlis und keine Missionen.',
  );
  off.id = 'dvOff';
  off.type = 'button';
  off.addEventListener('click', bye);
  // the level chosen: framed in the strip, told about in the box (as in "Level"), on the button
  // and above the start button
  function pick() {
    zbs.forEach((b, i) => b.setAttribute('aria-pressed', i === o.z));
    const Z = ZN[o.z],
      f = Z.fx;
    dtSet(
      detT,
      'Level ' + (o.z + 1) + ' · ' + Z.n + (f ? ' · ' + f.t : ''),
      f ? f.d + '.' : 'Hier geht es los, noch ohne Besonderheit.',
    );
    goB.setAttribute('aria-label', 'Los in Level ' + lvl());
    hint.textContent = 'Entwicklermodus · Start in Level ' + lvl();
    keep();
  }
  // a row like the settings: name (with its key on a desktop) and what it does on the left, the
  // choice as radio buttons on the right
  const segs = {};
  function row(name, key, hint2, prop, vals, names, then) {
    const d = el('div'),
      b = el('b', '', name),
      f = el('fieldset', 'seg');
    b.setAttribute('aria-hidden', 'true');
    if (key) {
      b.append(el('kbd', '', key));
      f.setAttribute('aria-keyshortcuts', key);
    }
    f.append(el('legend', '', name));
    vals.forEach((v, i) => {
      const l = el('label'),
        inp = el('input');
      inp.type = 'radio';
      inp.name = 'dv' + prop;
      inp.value = String(v);
      inp.checked = o[prop] === v;
      inp.addEventListener('change', () => {
        o[prop] = v;
        if (then) then();
        sync();
      });
      l.append(inp, el('span', '', names[i]));
      f.append(l);
    });
    d.append(b, f, el('p', '', hint2));
    opts.append(d);
    segs[prop] = f;
  }
  row(
    'Runde',
    '',
    'Spätere Runden sind schneller und dichter.',
    'r',
    [0, 1, 2],
    ['1', '2', '3'],
    pick,
  );
  row('Unverwundbar', 'G', 'Hindernisse kosten kein Leben.', 'god', [1, 0], ['An', 'Aus']);
  row('Autopilot', 'B', 'Rudi springt von selbst.', 'bot', [1, 0], ['An', 'Aus']);
  row('Tempo', 'T', 'Zeitlupe oder Zeitraffer.', 'k', TEMPI, TEMPI.map(kTxt));
  row('Info', 'I', 'Bildrate, Level und Tempo im Lauf.', 'info', [1, 0], ['An', 'Aus'], () => {
    info.textContent = '';
  });
  left.append(grid, det, note);
  wrap.append(left, opts);
  sec.append(sh, wrap, off);
  $('menu').querySelector('.board').before(sec);

  /* ---------- the panel in a round ---------- */
  const GODI =
      '<svg viewBox="0 0 10 10" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><path d="M1 0h4v10H4V9H3V8H2V7H1V5H0V1h1z"/><path opacity=".55" d="M5 0h4v1h1v4H9v2H8v1H7v1H6v1H5z"/></svg>',
    BOTI =
      '<svg viewBox="0 0 10 10" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><path d="M4 0h2v1H5v1h3v1h1v2H8v2h1v1H8v1H2V8H1V7h1V5H1V3h1V2h3V1H4zM3 4v1h1V4zM6 4v1h1V4zM4 6v1h2V6z"/></svg>';
  const bar = el('div', 'dvb'),
    btn = (label, key, f, html) => {
      const b = el('button');
      b.type = 'button';
      b.setAttribute('aria-label', label);
      b.title = label + ' (' + key + ')';
      if (html) b.innerHTML = html;
      b.append(el('kbd', '', key));
      b.addEventListener('click', f);
      bar.append(b);
      return b;
    };
  PUS.forEach((k, i) => {
    const c = el('canvas');
    c.width = c.height = 48;
    c.getContext('2d').drawImage(document.querySelector(`canvas[data-k="${k}"]`), 0, 0);
    btn('Power-up ' + PU_NAME[k], String(i + 1), () => pu(k)).prepend(c);
  });
  bar.append(el('i'));
  const bK = btn('Tempo', 'T', pace),
    bHold = btn('Standbild', 'F', still),
    bNext = btn('Nächstes Bild', 'N', () => steps++, '▶|'),
    sep2 = el('i'),
    bGod = btn('Unverwundbar', 'G', () => flip('god'), GODI),
    bBot = btn('Autopilot', 'B', () => flip('bot'), BOTI),
    bInfo = btn('Info', 'I', () => flip('info'), 'i');
  bGod.before(sep2);
  bNext.hidden = true;
  // a tap on the panel is never a jump
  bar.addEventListener('pointerdown', (e) => e.stopPropagation());
  const info = el('p', 'dvi');
  scr.append(bar, info);
  // the panel in landscape sits under the score, the info box under the lives (offsets, not the
  // boxes on screen: the HUD is still sliding in); measured once the HUD shows at a start and when
  // the window changes, never per frame. Before a round score and lives are hidden: no measure
  function place() {
    const hud = document.querySelector('.hud'),
      y = (e) => hud.offsetTop + e.offsetTop + e.offsetHeight;
    if (!$('sc').offsetHeight) return;
    scr.style.setProperty('--dvS', y($('sc')) + 8 + 'px');
    scr.style.setProperty('--dvI', y($('lv')) + 10 + 'px');
  }
  addEventListener('resize', place, sig);

  // a choice made by key or on the panel shows in the menu too, and the other way round
  function sync() {
    for (const p in segs)
      for (const i of segs[p].querySelectorAll('input')) i.checked = i.value === String(o[p]);
    bK.firstChild.textContent = kTxt(o.k);
    bGod.setAttribute('aria-pressed', !!o.god);
    bBot.setAttribute('aria-pressed', !!o.bot);
    bInfo.setAttribute('aria-pressed', !!o.info);
    keep();
  }
  bK.prepend(document.createTextNode(''));

  /* ---------- what the buttons and keys do ---------- */
  // a power-up at once, as if Rudi had picked it up (without the points)
  function pu(k) {
    if (st !== 'run') return;
    if (k === 'herz') {
      heartAt = t;
      lives = Math.min(3, lives + 1);
      renderLives();
      sfx('life');
    } else if (k === 'mantel') P_.shield = true;
    else P_[PUK[k][0]] = PUK[k][1] * (zfx().dur || 1) * Math.max(0.7, 1 - 0.05 * lap());
    sfx('power');
    pop(PU_NAME[k], k === 'herz' ? DX + 25 : DX - 10, dog.h - 30, '#8ccfff');
  }
  function pace() {
    o.k = TEMPI[(TEMPI.indexOf(o.k) + 1) % TEMPI.length];
    sync();
  }
  function flip(p) {
    o[p] = o[p] ? 0 : 1;
    if (p === 'info') info.textContent = '';
    sync();
  }
  // still frame: the world stands; "▶|" (N on a desktop, or a tap on the game) moves it on by one
  // frame, "▶" lets it run again
  let hold = false,
    steps = 0;
  function still() {
    hold = !hold;
    bHold.firstChild.textContent = hold ? '▶' : 'II';
    bHold.setAttribute('aria-pressed', hold);
    bHold.setAttribute('aria-label', hold ? 'Weiter' : 'Standbild');
    bNext.hidden = !hold;
  }
  bHold.prepend(document.createTextNode('II'));
  scr.addEventListener(
    'pointerdown',
    (e) => {
      if (!hold || st !== 'run' || e.target.closest('button')) return;
      e.stopImmediatePropagation();
      e.preventDefault();
      steps++;
    },
    { capture: true, signal: ac.signal },
  );
  addEventListener(
    'keydown',
    (e) => {
      if (e.target?.tagName === 'INPUT' || e.repeat || document.body.classList.contains('mo'))
        return;
      const n = '123456'.indexOf(e.key);
      if (n >= 0) pu(PUS[n]);
      else if (e.code === 'KeyT') pace();
      else if (e.code === 'KeyF' && st === 'run') still();
      else if (e.code === 'KeyN' && hold) steps++;
      else if (e.code === 'KeyG') flip('god');
      else if (e.code === 'KeyB') flip('bot');
      else if (e.code === 'KeyI') flip('info');
    },
    sig,
  );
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
    // nothing is jumped over), slow motion as a shorter step; the info box twice a second
    run(dt) {
      fr++;
      const now = performance.now();
      if (now - fT >= 500) {
        const z = zIdx % NZ;
        if (o.info)
          info.textContent =
            Math.round((fr * 1000) / (now - fT)) +
            ' fps · ' +
            kTxt(o.k) +
            ' · WebGL ' +
            (GLP ? 'an' : 'aus') +
            '\nLevel ' +
            (z + 1) +
            ' ' +
            ZN[z].n +
            ' · Runde ' +
            (Math.floor(zIdx / NZ) + 1) +
            '\nStrecke ' +
            fmt(dist | 0) +
            ' · Lauftempo ' +
            (spd | 0) +
            ' · Stufe ' +
            lap();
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
        place();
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
  // turning off: a run under way ends first, counting nothing like every developer run; then all
  // the mode added goes again (with its script, so the passphrase can load it anew) and the menu
  // stays as it is, its card gone
  function bye() {
    if (st === 'run' || st === 'pause' || st === 'dying') finish(st === 'pause');
    try {
      sessionStorage.removeItem('rudiDev');
      sessionStorage.removeItem(OPT);
    } catch (err) {}
    const back = sec.contains(document.activeElement);
    ac.abort();
    for (const e of [css, dvr, hint, sec, bar, info, $('devJs')]) e?.remove();
    scr.style.removeProperty('--dvS');
    scr.style.removeProperty('--dvI');
    hi.classList.remove('dv');
    hiN.textContent = fmt(best);
    DEV = null;
    // the card stood on top: the menu starts at its leaderboard again
    $('menu').scrollTop = 0;
    // the focus was on "ausschalten", which is gone: on to the menu's tab
    if (back) $('mTabs').elements[mTab].focus();
  }
  pick();
  sync();
  console.info('Rudi Runs: Entwicklermodus aktiv. Läufe zählen nicht für Rekord und Bestenliste.');
}
