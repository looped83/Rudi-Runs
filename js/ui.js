/*
 * Rudi Runs – ui: input (pointer + keyboard), HUD icons, mobile menu, resize handling and boot.
 */
'use strict';
// in a round a touch jumps at once; on the start, pause and game-over screens only a real tap
// (released in place, not cancelled) counts, so the iOS swipe up to the home screen, which
// begins as a touch on the game, never starts or resumes a round.
// A tap just beside a button counts for nothing: touch browsers may still send its click to the
// button (touch adjustment) while the pointer reaches the game, so a near miss on the burger
// would start a round and the menu pause it at once.
let tap = null;
const nearBtn = (x, y) => {
  for (const b of scr.querySelectorAll('button')) {
    const r = b.getBoundingClientRect();
    if (r.width && x > r.left - 24 && x < r.right + 24 && y > r.top - 24 && y < r.bottom + 24)
      return true;
  }
  return false;
};
// no iOS text selection, loupe or callout menu from holding or double-tapping the game: Safari
// starts them on the touch itself, user-select and preventDefault on pointerdown alone do not
// stop it. Buttons, links and the name field keep their touch (and so their click), and outside
// a round so does a near miss beside a button, which touch adjustment may still send there
scr.addEventListener(
  'touchstart',
  (e) => {
    const pt = e.changedTouches[0];
    if (e.target.closest('button, a, input, label, select, textarea')) return;
    if (st !== 'run' && nearBtn(pt.clientX, pt.clientY)) return;
    e.preventDefault();
  },
  { passive: false },
);
scr.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  if (st === 'run') press();
  else if (!nearBtn(e.clientX, e.clientY))
    tap = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp };
});
const up = (e) => {
  held = false;
  const p = tap;
  tap = null;
  if (
    p &&
    e.type === 'pointerup' &&
    e.pointerId === p.id &&
    Math.hypot(e.clientX - p.x, e.clientY - p.y) < 12 &&
    e.timeStamp - p.t < 600
  )
    press();
};
addEventListener('pointerup', up);
addEventListener('pointercancel', up);
addEventListener('keydown', (e) => {
  if (e.target && e.target.tagName === 'INPUT') return;
  // outside a round, Space on a focused button or link does what it says there (copy, outfit,
  // sound …) instead of starting a run; in a round it still jumps, even with the focus left on
  // the pause button. Other keys (M, P, Escape) keep working everywhere
  if (e.code === 'Space' && st !== 'run' && e.target.closest?.('button, a, select, textarea'))
    return;
  if (isMo()) {
    if (e.code === 'Escape') menuSet(false);
    return;
  }
  if (!scrVis && st !== 'run') return;
  if (['Space', 'ArrowUp', 'KeyW'].includes(e.code)) {
    e.preventDefault();
    if (!e.repeat) press();
  } else if (e.code === 'KeyM') toggleMute();
  else if (e.code === 'KeyP' || e.code === 'Escape') pause();
  else if (e.code === 'KeyH' && !e.metaKey && !e.ctrlKey && !e.altKey) homeAsk();
});
addEventListener('keyup', (e) => {
  if (e.target && e.target.tagName === 'INPUT') return;
  if (['Space', 'ArrowUp', 'KeyW'].includes(e.code)) held = false;
});
// in a round every tap or key resumes the sound (on iOS a touchend counts as a gesture, the
// pointerdown that jumps does not). Outside a round a gesture starts no audio of its own: the
// start, the sound buttons and Rudi's bark in the menu open it themselves
for (const ev of ['pointerup', 'touchend', 'click', 'keydown'])
  document.addEventListener(ev, () => st === 'run' && audioInit(), {
    capture: true,
    passive: true,
  });
// no zoom: Safari fires its own pinch events (iPhone, Mac trackpad) beside touch-action
for (const ev of ['gesturestart', 'gesturechange']) addEventListener(ev, (e) => e.preventDefault());
document.querySelector('.hb').addEventListener('pointerdown', (e) => e.stopPropagation());
// start button: same as tapping the screen, but reachable by keyboard and screen readers
ovC.addEventListener('pointerdown', (e) => e.stopPropagation());
ovC.addEventListener('click', press);
// "Runde beenden" in the pause ends the round only when held a moment, so a stray tap never does; a
// short press says how, in the line under the title. Enter or Space held works the same
const ovE = $('ovE');
let endT = 0,
  endH = 0;
function endGo() {
  clearTimeout(endT);
  ovE.classList.add('hold');
  endT = setTimeout(() => {
    ovE.classList.remove('hold');
    quit();
  }, 900);
}
function endStop() {
  if (!ovE.classList.contains('hold')) return;
  clearTimeout(endT);
  ovE.classList.remove('hold');
  const was = 'Rudi macht ein kurzes Nickerchen.';
  ovP.textContent = 'Halte „Runde beenden“ gedrückt.';
  clearTimeout(endH);
  endH = setTimeout(() => st === 'pause' && (ovP.textContent = was), 2500);
}
ovE.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  endGo();
});
for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) ovE.addEventListener(ev, endStop);
for (const ev of ['keydown', 'keyup'])
  ovE.addEventListener(ev, (e) => {
    if (e.code !== 'Enter' && e.code !== 'Space') return;
    e.preventDefault();
    e.stopPropagation();
    if (ev === 'keyup') endStop();
    else if (!e.repeat) endGo();
  });
// Home: after the round straight to the start screen (js/game/flow.js). In the pause it asks first,
// as the round ends there: what counts, then "Zum Start" or "Weiterspielen". Escape or a tap
// beside the popup leaves it in the pause. Built on first use, in the look of the passphrase popup
let hDlg = null;
function homeAsk() {
  if (st === 'over') return home();
  // in the round it pauses first; closing the popup leaves the pause
  pause();
  if (st !== 'pause') return;
  if (!hDlg) {
    hDlg = document.createElement('dialog');
    hDlg.id = 'homeF';
    hDlg.setAttribute('aria-labelledby', 'homeT');
    hDlg.setAttribute('aria-describedby', 'homeR homeD');
    hDlg.innerHTML =
      '<form><canvas class="hd" width="23" height="19" aria-hidden="true"></canvas>' +
      '<h2 id="homeT">Runde beenden?</h2><div class="res" id="homeR"><span><b></b>' +
      '<small>Punkte</small></span><span><b><canvas width="44" height="44" aria-hidden="true">' +
      '</canvas><i></i></b><small>Leckerlis</small></span></div><p id="homeD"></p>' +
      '<div class="hfB"><button type="button" class="hfS">Zum Start</button>' +
      '<button type="button" class="hfC">Weiterspielen</button></div></form>';
    treatIcon(hDlg.querySelector('.res canvas'));
    // no game keys behind it (sound, pause); Escape still closes it
    hDlg.addEventListener('keydown', (e) => e.stopPropagation());
    hDlg.addEventListener('click', (e) => e.target === hDlg && hDlg.close());
    hDlg.querySelector('.hfS').addEventListener('click', () => {
      hDlg.close();
      home();
      ovC.focus({ preventScroll: true });
    });
    hDlg.querySelector('.hfC').addEventListener('click', () => {
      hDlg.close();
      press();
    });
    document.body.append(hDlg);
  }
  const c = hDlg.querySelector('.hd').getContext('2d'),
    [pts, trs] = hDlg.querySelectorAll('.res b');
  c.clearRect(0, 0, 23, 19);
  c.drawImage($('mHead'), 0, 0);
  pts.textContent = fmt(score);
  trs.lastChild.textContent = fmt(R.treats);
  hDlg.querySelector('.res').classList.toggle('rec', !DEV && score > best);
  hDlg.querySelector('p').textContent = DEV
    ? 'Ein Entwicklerlauf zählt nicht, dann geht es zum Start.'
    : 'Das zählt, dann geht es zum Start.';
  hDlg.showModal();
  hDlg.querySelector('.hfS').focus();
}
$('tH').addEventListener('click', homeAsk);
const tMenu = $('tMenu'),
  isMo = () => document.body.classList.contains('mo');
const menuEl = $('menu'),
  cabEl = document.querySelector('.cab');
function menuSet(o) {
  document.body.classList.toggle('mo', o);
  if (!o) idleOn();
  tMenu.setAttribute('aria-expanded', o);
  cabEl.inert = o;
  if (o) {
    menuEl.setAttribute('role', 'dialog');
    menuEl.setAttribute('aria-modal', 'true');
    menuEl.setAttribute('aria-label', 'Menü');
  } else ['role', 'aria-modal', 'aria-label'].forEach((a) => menuEl.removeAttribute(a));
  if (o) {
    pause();
    lbFresh(30000);
    tabSet(0);
    $('mClose').focus({ preventScroll: true });
  } else tMenu.focus({ preventScroll: true });
}
// touch devices have the burger menu: sound and music sit in its bar, left of the close button,
// pause sits in the bottom right corner; elsewhere all three stay in the HUD
{
  const mq = TOUCH,
    snd = [$('tS'), $('tM')],
    tP = $('tP'),
    hb = tP.parentNode,
    place = () => {
      // the pause button moves to the bottom right corner of the screen, in thumb reach
      if (mq.matches) {
        $('mClose').before(...snd);
        scr.append(tP);
      } else {
        hb.append(tP, ...snd);
      }
    };
  tP.addEventListener('pointerdown', (e) => e.stopPropagation());
  place();
  mq.addEventListener('change', place);
}
// the menu's tabs: the game (leaderboard, outfits, missions), help and options, one panel at a
// time, from its top. The burger menu always opens on the game; the column beside the game keeps
// the tab chosen
const mTabs = $('mTabs'),
  mPanels = menuEl.querySelectorAll('.mp');
function tabSet(i) {
  mTab = i;
  mTabs.elements[i].checked = true;
  mPanels.forEach((p, j) => (p.hidden = j !== i));
  menuEl.scrollTop = 0;
  if (!i) fitsShown();
}
mTabs.addEventListener('change', (e) => tabSet(+e.target.value));
tMenu.addEventListener('click', () => menuSet(true));
// the window grows wide enough for the menu column: the open burger menu closes
BURGER.addEventListener('change', () => {
  if (!BURGER.matches && isMo()) menuSet(false);
});
$('mClose').addEventListener('click', () => menuSet(false));
$('tP').addEventListener('click', () => {
  if (st === 'run') pause();
  else if (st === 'pause') {
    audioInit();
    run();
  }
});
$('tS').addEventListener('click', toggleMute);
$('tM').addEventListener('click', () => {
  audioInit();
  musicOn = !musicOn;
  store.set('rudiMusic', musicOn);
  sndUI();
});
// outfits: a click (tap) on an unlocked one puts it on, on a locked one shows it on the stage
// with its price; pointing at one (mouse) or reaching it with the keyboard tries it on there
{
  const el = $('fits');
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]');
    if (!b) return;
    const id = b.dataset.f;
    if (!fitOk(FITS.find((f) => f[0] === id))) return fitStage(id);
    fitTried(id);
    if (id === fit) return;
    fit = id;
    store.set('rudiFit', fit);
    cloudSave();
    renderFits();
    hero();
    if (st !== 'run') draw();
  });
  const look = (e) => {
    const b = e.target.closest('[data-f]');
    if (!b) return;
    fitStage(b.dataset.f);
    if (fitOk(FITS.find((f) => f[0] === b.dataset.f))) fitTried(b.dataset.f);
  };
  el.addEventListener('pointerover', (e) => e.pointerType === 'mouse' && look(e));
  el.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && fitStage(fit));
  el.addEventListener('focusin', (e) => e.target.matches(':focus-visible') && look(e));
  el.addEventListener('focusout', (e) => !el.contains(e.relatedTarget) && fitStage(fit));
}
const sleep = () => {
  pause();
  keepOpen();
  audioOff();
  glOff();
};
// iOS may purge the pixels of the cached canvases (scenery, sky, sprites) while the app sleeps;
// they come back transparent and every frame smears over the last. The sky is always opaque,
// so one pixel tells. Rebuilding every cache in place is not reliable, so the page reloads.
function wake() {
  if (!document.hidden && sky && sky.getContext('2d').getImageData(0, 0, 1, 1).data[3] === 0)
    return location.reload();
  stir();
  glOn();
  if (st !== 'run') draw();
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) sleep();
  else wake();
});
addEventListener('pagehide', sleep);
addEventListener('pageshow', (e) => {
  if (e.persisted) wake();
});
addEventListener('blur', pause);
let rt = 0;
addEventListener('resize', () => {
  clearTimeout(rt);
  rt = setTimeout(() => {
    if (layout() && st !== 'run') draw();
  }, 150);
});

glOn();
// the start screen's line below the button, with a keyboard about the space bar (Home sets it again)
const HINT = matchMedia('(hover: hover) and (pointer: fine)').matches
  ? 'Leertaste zum Springen, halten springt höher.'
  : ovP.textContent;
ovP.textContent = HINT;
// the world is placed after the layout, which sets its size; the first frame is drawn below
layout();
reset();
for (const el of document.querySelectorAll('input[name=fps]')) {
  el.checked = +el.value === (MIN_FRAME ? 60 : 120);
  el.addEventListener('change', () => {
    MIN_FRAME = el.value === '60' ? FRAME_60 : 0;
    store.set('rudiFps', +el.value);
  });
}
if (canBuzz) {
  $('vibF').hidden = false;
  for (const el of document.querySelectorAll('input[name=vib]')) {
    el.checked = +el.value === vib;
    el.addEventListener('change', () => {
      vib = +el.value;
      store.set('rudiVib', vib);
      buzz(30);
    });
  }
}
for (const el of document.querySelectorAll('input[name=calm]')) {
  el.checked = +el.value === calm;
  el.addEventListener('change', () => {
    calm = +el.value;
    store.set('rudiCalm', calm);
    document.documentElement.classList.toggle('calm', !!calm);
  });
}
// app icon in the system's light/dark mode: home screens copy the icon once when the app is
// added (iOS never updates it), so the mode at that moment decides between day and night
const darkMQ = matchMedia('(prefers-color-scheme: dark)');
function appIcons() {
  const day = !darkMQ.matches;
  $('aIcon').href = day ? 'icon-light-180.png' : 'icon-180.png';
  $('mf').href = day ? 'manifest-light.webmanifest' : 'manifest.webmanifest';
}
appIcons();
darkMQ.addEventListener('change', appIcons);
// offline play and instant repeat visits; only on https (GitHub Pages), never on a local dev server.
// A new release waits in its own worker until all its files are loaded (sw.js); then the button
// offers it, and a tap lets it take over and reloads. Without a tap it starts with the next visit
const updBtn = $('upd');
let updGo = false;
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  const sw = navigator.serviceWorker,
    offer = (reg) => reg.waiting && sw.controller && (updBtn.hidden = false);
  addEventListener('load', () =>
    sw
      .register('sw.js')
      .then((reg) => {
        offer(reg);
        reg.addEventListener('updatefound', () => {
          const w = reg.installing;
          w?.addEventListener('statechange', () => w.state === 'installed' && offer(reg));
        });
      })
      .catch(() => {}),
  );
  // also fires when the very first worker takes over: reload only after a tap on the button
  sw.addEventListener('controllerchange', () => updGo && location.reload());
}
updBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
updBtn.addEventListener('click', async () => {
  const w = (await navigator.serviceWorker?.getRegistration())?.waiting;
  if (!w) return location.reload();
  updGo = true;
  w.postMessage('skipWaiting');
});
$('ver').textContent = 'Rudi Runs ' + VERSION;
/* developer mode: five taps on the version within three seconds ask for the passphrase, which is
   kept here only as its SHA-256. It unlocks the mode for this tab (sessionStorage), then
   js/dev.js is loaded: normal players never load it. This is no lock (the code is public, the
   console reaches every global); what keeps the mode harmless is that a developer run saves and
   sends nothing, and the database takes only runs registered with rudi_start */
const DEV_H = 'ca5720452864d3cdd56a3f0d5d99717a365b0de7ee831871cac639ff5d5f4fcb';
function devLoad() {
  if (DEV || $('devJs')) return;
  const s = document.createElement('script');
  s.id = 'devJs';
  s.src = 'js/dev.js?v=' + VERSION;
  document.head.append(s);
}
{
  const ver = $('ver');
  let taps = [],
    dlg = null;
  // the passphrase in a popup of its own (built on first use), in the look of the name entry
  // after a round: wherever the version was scrolled to, and on touch above the keyboard
  const devAsk = () => {
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'devF';
      dlg.setAttribute('aria-labelledby', 'devL');
      dlg.innerHTML =
        '<form autocomplete="off"><canvas width="23" height="19" aria-hidden="true"></canvas>' +
        '<label for="devI" id="devL">Passphrase</label><div class="svf">' +
        '<input id="devI" type="password" autocomplete="off" enterkeyhint="go" /></div>' +
        '<button type="submit">Entsperren</button><p id="devM" role="status"></p>' +
        '<button type="button" class="lnk">Abbrechen</button></form>';
      const i = dlg.querySelector('input'),
        m = dlg.querySelector('p');
      // typing stays in the field: no menu, pause or sound keys; Escape still closes it
      dlg.addEventListener('keydown', (e) => e.stopPropagation());
      // a tap beside the popup (the backdrop counts as the dialog itself) or on its empty parts
      // neither closes it nor takes the focus off the field, so the keyboard stays: taps on the
      // version beyond the fifth land there
      const idle = (e) => !e.target.closest('button, input, label');
      dlg.addEventListener('mousedown', (e) => idle(e) && e.preventDefault());
      dlg.addEventListener('click', (e) => idle(e) && i.focus());
      dlg.querySelector('.lnk').addEventListener('click', () => dlg.close());
      dlg.querySelector('form').addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!crypto.subtle) return (m.textContent = 'Nur über https möglich.');
        const h = new Uint8Array(
          await crypto.subtle.digest('SHA-256', new TextEncoder().encode(i.value.trim())),
        );
        if ([...h].map((v) => v.toString(16).padStart(2, '0')).join('') !== DEV_H) {
          i.value = '';
          i.focus();
          return (m.textContent = 'Falsch.');
        }
        try {
          sessionStorage.setItem('rudiDev', '1');
        } catch (err) {}
        dlg.close();
        // the developer card goes on top of the game tab (js/dev.js)
        tabSet(0);
        devLoad();
      });
      document.body.append(dlg);
    }
    const c = dlg.querySelector('canvas').getContext('2d');
    c.clearRect(0, 0, 23, 19);
    c.drawImage($('mHead'), 0, 0);
    dlg.querySelector('input').value = '';
    dlg.querySelector('p').textContent = '';
    dlg.showModal();
    dlg.querySelector('input').focus();
  };
  ver.addEventListener('click', () => {
    const now = performance.now();
    taps = taps.filter((v) => now - v < 3000).concat(now);
    if (taps.length < 5 || DEV || dlg?.open) return;
    taps = [];
    devAsk();
  });
  try {
    if (sessionStorage.getItem('rudiDev') === '1') devLoad();
  } catch (err) {}
}
// a round cut off by a reload or by the system closing the app is booked as if it had been ended
// with "Runde beenden": leaderboard (its run id is known to the database), record, missions, treats
{
  const o = store.get('rudiOpen', null);
  if (o && o.R) {
    const d0 = dist;
    ({ score, dist, R, mReward, mDone, run: runId, ok: runOK } = o);
    lbQueue(score, R.zone | 0, R.treats | 0);
    lbRetry();
    book();
    rollMissions();
    ovP.textContent = `Deine letzte Runde ist gebucht: ${fmt(score)} Punkte, ${fmt(R.treats | 0)} Leckerlis.`;
    score = 0;
    dist = d0;
    mReward = 0;
    mDone = {};
  }
}
// missions a better result already covers count as done, also for saves from before (and a
// restored one); then done and beaten goals are swapped at once
{
  const rw = misImply();
  if (rw) store.set('rudiBank', (bank += rw));
}
menuRudi();
renderFits();
puIcons();
puPre();
rollMissions();
renderMis();
sndUI();
// canvas text (pops, record flag) only appears in a round, long after the font has loaded:
// the start screen needs no second frame for it
draw();
