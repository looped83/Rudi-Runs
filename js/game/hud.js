/*
 * Rudi Runs – missions, outfits and HUD (power-up icons, lives, mission list).
 */
'use strict';
/* ---------- missions & outfits ---------- */
const MS = {
  t15: ['Sammle 15 Leckerlis in einer Runde', 'treats', 15],
  t30: ['Sammle 30 Leckerlis in einer Runde', 'treats', 30, 75],
  sc5: ['Spring über 5 E-Scooter', 'scooter', 5],
  z1: ['Lauf bis zum Spreeufer', 'zone', 1],
  z2: ['Lauf bis zum Tempelhofer Feld', 'zone', 2],
  z3: ['Lauf bis zum Alexanderplatz', 'zone', 3],
  z4: ['Lauf bis zum Brandenburger Tor', 'zone', 4],
  z6: ['Lauf bis zur East Side Gallery', 'zone', 6, 75],
  z9: ['Lauf bis zum Kurfürstendamm', 'zone', 9, 150],
  nm3: ['Schaff 3 knappe Sprünge', 'near', 3],
  p2: ['Sammle 2 Power-ups in einer Runde', 'power', 2],
  c5: ['Erreiche Combo ×5', 'combo', 5],
  r4: ['Spring über 4 Radfahrer oder Skater', 'rider', 4],
  s1500: ['Mach 1.500 Punkte', 'score', 1500],
  // [text, counter in R, target, reward in treats (default 50)]
  t50: ['Sammle 50 Leckerlis in einer Runde', 'treats', 50, 100],
  b5: ['Fang 5 Bälle in einer Runde', 'ball', 5],
  so2: ['Klau 2 Socken in einer Runde', 'sock', 2, 100],
  z5: ['Lauf bis zur Museumsinsel', 'zone', 5, 75],
  z7: ['Lauf bis zum Mauerpark', 'zone', 7, 100],
  z8: ['Lauf bis zum Potsdamer Platz', 'zone', 8, 125],
  // the west, levels 11–14 (ids by level: z10 is the lap)
  lv11: ['Lauf bis zum Schloss Charlottenburg', 'zone', 10, 175],
  lv12: ['Lauf bis zum Funkturm', 'zone', 11, 200],
  lv13: ['Lauf bis zum Olympiastadion', 'zone', 12, 225],
  lv14: ['Lauf bis zum Teufelsberg', 'zone', 13, 250],
  // a lap: all 14 zones (the id is from the time Berlin had ten)
  z10: ['Schaff eine ganze Runde durch Berlin', 'zone', 14, 350],
  nm8: ['Schaff 8 knappe Sprünge', 'near', 8, 75],
  sm3: ['Räum 3 Hindernisse mit Turbo oder Mantel ab', 'smash', 3, 75],
  pr3: ['Spring über 3 Doppel-Hindernisse', 'pair', 3, 100],
  dj5: ['Mach 5 Doppelsprünge mit der Quietsche-Ente', 'dj', 5, 75],
  cl2: ['Lauf ohne Treffer bis zum Tempelhofer Feld', 'clean', 2, 75],
  cl4: ['Lauf ohne Treffer bis zum Brandenburger Tor', 'clean', 4, 150],
  s5000: ['Mach 5.000 Punkte', 'score', 5000, 150],
  // more steps (1.23.0): points to 30.000, combo to ×10 and one or two more of every other kind
  s10000: ['Mach 10.000 Punkte', 'score', 10000, 200],
  s15000: ['Mach 15.000 Punkte', 'score', 15000, 250],
  s20000: ['Mach 20.000 Punkte', 'score', 20000, 300],
  s25000: ['Mach 25.000 Punkte', 'score', 25000, 400],
  s30000: ['Mach 30.000 Punkte', 'score', 30000, 500],
  c8: ['Erreiche Combo ×8', 'combo', 8, 75],
  c10: ['Erreiche Combo ×10', 'combo', 10, 125],
  t75: ['Sammle 75 Leckerlis in einer Runde', 'treats', 75, 150],
  t100: ['Sammle 100 Leckerlis in einer Runde', 'treats', 100, 200],
  b10: ['Fang 10 Bälle in einer Runde', 'ball', 10, 100],
  so4: ['Klau 4 Socken in einer Runde', 'sock', 4, 200],
  p4: ['Sammle 4 Power-ups in einer Runde', 'power', 4, 100],
  sc10: ['Spring über 10 E-Scooter', 'scooter', 10, 100],
  r8: ['Spring über 8 Radfahrer oder Skater', 'rider', 8, 100],
  nm15: ['Schaff 15 knappe Sprünge', 'near', 15, 125],
  pr6: ['Spring über 6 Doppel-Hindernisse', 'pair', 6, 150],
  dj10: ['Mach 10 Doppelsprünge mit der Quietsche-Ente', 'dj', 10, 125],
  sm6: ['Räum 6 Hindernisse mit Turbo oder Mantel ab', 'smash', 6, 125],
  // points to 50.000 (1.25.0)
  s35000: ['Mach 35.000 Punkte', 'score', 35000, 600],
  s40000: ['Mach 40.000 Punkte', 'score', 40000, 700],
  s45000: ['Mach 45.000 Punkte', 'score', 45000, 800],
  s50000: ['Mach 50.000 Punkte', 'score', 50000, 1000],
};
// the same missions in short for their cards: [goal in big type, label]. Level goals (z1–z9,
// lv11–lv14) need none: misShort shows them as LEVEL n with the place below
const MSH = {
  t15: ['15', 'Leckerlis in einer Runde'],
  t30: ['30', 'Leckerlis in einer Runde'],
  t50: ['50', 'Leckerlis in einer Runde'],
  sc5: ['5×', 'über E-Scooter springen'],
  z10: ['Runde', 'einmal ganz durch Berlin'],
  nm3: ['3×', 'knapp drüber springen'],
  nm8: ['8×', 'knapp drüber springen'],
  p2: ['2', 'Power-ups in einer Runde'],
  c5: ['×5', 'Combo erreichen'],
  r4: ['4×', 'über Rad oder Skater springen'],
  s1500: ['1.500', 'Punkte in einer Runde'],
  s5000: ['5.000', 'Punkte in einer Runde'],
  b5: ['5', 'Bälle fangen'],
  so2: ['2', 'Socken klauen'],
  sm3: ['3×', 'Hindernisse abräumen'],
  pr3: ['3×', 'über Doppel-Hindernisse'],
  dj5: ['5×', 'Doppelsprung mit der Ente'],
  cl2: ['Sauber', 'ohne Treffer bis Tempelhof'],
  cl4: ['Sauber', 'ohne Treffer bis Brandenburger Tor'],
  s10000: ['10.000', 'Punkte in einer Runde'],
  s15000: ['15.000', 'Punkte in einer Runde'],
  s20000: ['20.000', 'Punkte in einer Runde'],
  s25000: ['25.000', 'Punkte in einer Runde'],
  s30000: ['30.000', 'Punkte in einer Runde'],
  c8: ['×8', 'Combo erreichen'],
  c10: ['×10', 'Combo erreichen'],
  t75: ['75', 'Leckerlis in einer Runde'],
  t100: ['100', 'Leckerlis in einer Runde'],
  b10: ['10', 'Bälle fangen'],
  so4: ['4', 'Socken klauen'],
  p4: ['4', 'Power-ups in einer Runde'],
  sc10: ['10×', 'über E-Scooter springen'],
  r8: ['8×', 'über Rad oder Skater springen'],
  nm15: ['15×', 'knapp drüber springen'],
  pr6: ['6×', 'über Doppel-Hindernisse'],
  dj10: ['10×', 'Doppelsprung mit der Ente'],
  sm6: ['6×', 'Hindernisse abräumen'],
  s35000: ['35.000', 'Punkte in einer Runde'],
  s40000: ['40.000', 'Punkte in einer Runde'],
  s45000: ['45.000', 'Punkte in einer Runde'],
  s50000: ['50.000', 'Punkte in einer Runde'],
};
const MK = Object.keys(MS);
// the missions in four areas, each from easy to hard: its kinds in this order, then by goal. The
// menu shows them so, a tab each, and each active card has its area: Strecke, Sammeln, then
// Springen or Punkte (rollMissions, js/game/flow.js). Names short enough for four tabs in a row
const MGRP = [
  ['Strecke', ['zone', 'clean']],
  ['Sammeln', ['treats', 'power', 'ball', 'sock']],
  ['Springen', ['scooter', 'rider', 'near', 'pair', 'dj']],
  ['Punkte', ['score', 'combo', 'smash']],
];
const MKR = {};
MGRP.forEach(([, ks], i) => ks.forEach((k, j) => (MKR[k] = i * 10 + j)));
const misArea = (id) => (MKR[MS[id][1]] / 10) | 0,
  misSlot = (id) => Math.min(misArea(id), 2),
  MORD = MK.slice().sort((a, b) => MKR[MS[a][1]] - MKR[MS[b][1]] || MS[a][2] - MS[b][2]);
if (!Array.isArray(act) || act.length !== 3 || act.some((k) => !MS[k])) act = ['z1', 't15', 'sc5'];
// each card in its area's slot where it can (saves from before the areas, 1.20.0)
{
  const s = [null, null, null],
    rest = [];
  for (const id of act) s[misSlot(id)] === null ? (s[misSlot(id)] = id) : rest.push(id);
  act = s.map((id) => id || rest.shift());
}
// best value of each active mission over the rounds it was active (js/game/flow.js, misBest)
let mBest = store.get('rudiMisB', {});
if (!mBest || typeof mBest !== 'object' || Array.isArray(mBest)) mBest = {};
// every mission done so far (badges in the menu)
const misGot = (a) => [...new Set(Array.isArray(a) ? a : [])].filter((k) => MS[k]);
let mGot = misGot(store.get('rudiMisG', []));
// the medal: every mission done. Once earned it stays, also when missions are added later
// (rudiMed, md in the save). Progress from before that flag earned it with every mission there
// was then: all but these, added since (old): the four levels of the west and every mission
// from 1.23.0 on (1.25.0 too), which MS lists last
const MED0 = ['lv11', 'lv12', 'lv13', 'lv14', ...MK.slice(MK.indexOf('s10000'))];
const medFrom = (g, old) => MK.every((k) => g.includes(k) || (old && MED0.includes(k)));
let medal = store.get('rudiMed', null);
if (typeof medal !== 'boolean') store.set('rudiMed', (medal = medFrom(mGot, medal === null)));
// missions done changed: all of them earn the medal
function medCheck() {
  if (!medal && medFrom(mGot)) store.set('rudiMed', (medal = true));
}
const FITS = [
  ['none', 'Halsband', 0],
  ['muetze', 'Mütze', 100],
  ['schal', 'Schal', 250],
  ['brille', 'Sonnenbrille', 500],
  ['krone', 'Krone', 1000],
  ['fliege', 'Fliege', 1500],
  ['cap', 'Basecap', 2000],
  ['kopfhoerer', 'Kopfhörer', 2500],
  ['partyhut', 'Partyhut', 4000],
  ['flieger', 'Fliegerkappe', 5500],
  ['schein', 'Heiligenschein', 7000],
  // not for sale: every mission done (price -1)
  ['medaille', 'Medaille', -1],
];
const fitOk = (f) => (f[2] < 0 ? medal : bank >= f[2]);
if (!FITS.some((f) => f[0] === fit && fitOk(f))) fit = 'none';
// The atlas follows FITS in reading order. Three rows of four full portraits,
// then two rows of eight accessory slots. Keep 'none' for existing saves.
const outfitSheet = $('outfitSheet');
function fitPic(c, id) {
  const g = c.getContext('2d'),
    i = FITS.findIndex((f) => f[0] === id);
  g.resetTransform();
  g.clearRect(0, 0, c.width, c.height);
  if (outfitSheet.naturalWidth) {
    g.drawImage(
      outfitSheet,
      (i % 4) * 256,
      Math.floor(i / 4) * 240,
      256,
      240,
      0,
      0,
      c.width,
      c.height,
    );
    return;
  }
  // The animated rig doubles as a preview while the atlas is in flight.
  const worn = fit;
  fit = id;
  try {
    g.scale(c.width / 32, c.height / 30);
    onCanvas(g, 1, () => rudi(7, 29, 'sit'));
  } finally {
    fit = worn;
  }
}
function outfitIcons() {
  if (!outfitSheet.naturalWidth) return;
  $('fits')
    .querySelectorAll('.ft canvas')
    .forEach((c, i) => {
      c.getContext('2d').drawImage(
        outfitSheet,
        (i % 8) * 128,
        720 + Math.floor(i / 8) * 128,
        128,
        128,
        0,
        0,
        128,
        128,
      );
    });
}
// touch devices have the burger menu, and so do desktop windows too narrow for the menu column
// (see CSS); on touch, sound, music and pause move out of the HUD
const TOUCH = matchMedia('(pointer: coarse)'),
  BURGER = matchMedia('(pointer: coarse), (max-width: 1099px)');
// outfits unlocked that the player has seen in the menu; one more shows a dot on the burger and
// on the game tab. Seen: the game tab shows, in the column beside the game or the burger menu open
const fitsOpen = () => FITS.filter(fitOk).length;
let fitSeen = +store.get('rudiFitSeen', -1),
  mTab = 0; // the menu's tab: 0 the game, 1 help, 2 options (js/ui.js)
if (fitSeen < 0) store.set('rudiFitSeen', (fitSeen = fitsOpen()));
function fitDot() {
  const n = fitsOpen();
  if (!mTab && n !== fitSeen && (!BURGER.matches || document.body.classList.contains('mo')))
    store.set('rudiFitSeen', (fitSeen = n));
  const nw = n > fitSeen,
    b = $('tMenu');
  b.classList.toggle('dot', nw);
  b.setAttribute('aria-label', nw ? 'Menü öffnen, neues Outfit' : 'Menü öffnen');
  $('mTabs').classList.toggle('dot', nw);
  $('mTabN').hidden = !nw;
}
// the game tab shows: new outfits are seen (the dots go), the stage shows the outfit worn, the
// badges and levels are brought up to date
function fitsShown() {
  fitDot();
  fitStage(fit);
  renderBadges();
}
// a treat on a 44 × 44 canvas
function treatIcon(c) {
  const g = c.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.setTransform(4, 0, 0, 4, 0, 12);
  onCanvas(g, 0, () => drawItem({ x: 2, y: -G, k: 'treat', bare: 1 }));
}
// outfits unlocked since the menu last showed them: marked new (an orange square, like the dot on
// the burger) until tried on or worn. rudiFitHad: the ones unlocked then; none at first, so
// nothing counts as new for saves from before the mark
let fitHad = store.get('rudiFitHad', null),
  fitNew = store.get('rudiFitNew', []);
if (!Array.isArray(fitNew)) fitNew = [];
function fitNewUpd() {
  const open = FITS.filter(fitOk).map((f) => f[0]),
    nw = fitNew.filter((id) => open.includes(id) && id !== fit);
  if (Array.isArray(fitHad))
    for (const id of open) if (!fitHad.includes(id) && !nw.includes(id) && id !== fit) nw.push(id);
  if (String(open) !== String(fitHad)) store.set('rudiFitHad', (fitHad = open));
  if (String(nw) !== String(fitNew)) store.set('rudiFitNew', (fitNew = nw));
}
// tried on (hover) or worn: no longer new
function fitTried(id) {
  if (!fitNew.includes(id)) return;
  store.set('rudiFitNew', (fitNew = fitNew.filter((k) => k !== id)));
  $('fits')
    .querySelector('[data-f="' + id + '"]')
    .classList.remove('nw');
}
// the stage above the tiles: Rudi in outfit id, its name and what it takes. The outfit worn, one
// tried on (hover, keyboard) or a locked one looked at (a tap), dimmed, with its price
const stgC = $('stgC');
let stgF = '';
function fitStage(id) {
  const f = FITS.find((g) => g[0] === id),
    ok = fitOk(f);
  if (stgF !== id) fitPic(stgC, (stgF = id));
  $('stgN').textContent = f[1];
  $('stg').classList.toggle('lk', !ok);
  $('stgS').textContent =
    id === fit
      ? 'Angezogen'
      : ok
        ? 'Klick zum Anziehen'
        : f[2] < 0
          ? 'Für alle ' + MK.length + ' Missionen · noch ' + (MK.length - mGot.length)
          : 'Ab ' + fmt(f[2]) + ' Leckerlis · noch ' + fmt(f[2] - bank);
  for (const b of $('fits').children) b.classList.toggle('pv', b.dataset.f === id && id !== fit);
}
// the tiles: each outfit's own picture (the stage shows it worn), worn in gold, locked ones as a
// shadow; below a locked one its price (the medal: missions done), below the next one also how
// far it is to it
function renderFits() {
  menuRudi();
  eggPic(eggB.classList.contains('up'));
  const el = $('fits');
  if (!el.firstChild) {
    // the treats in front of the account and of the round's result, drawn once
    treatIcon($('bankC'));
    treatIcon($('ovGC'));
    el.innerHTML = FITS.map(
      ([id, n, p]) =>
        '<button type="button" class="fc" data-f="' +
        id +
        '"><span class="ft"><canvas width="128" height="128" aria-hidden="true"></canvas></span><small aria-hidden="true">' +
        (p < 0 ? '' : '<canvas width="44" height="44"></canvas>' + fmt(p)) +
        '</small><i class="b3" aria-hidden="true"><u></u></i><span class="sr">' +
        n +
        '</span><span class="sr"></span></button>',
    ).join('');
    outfitIcons();
    for (const c of el.querySelectorAll('small canvas'))
      c.getContext('2d').drawImage($('bankC'), 0, 0);
  }
  fitNewUpd();
  const ni = FITS.findIndex((f) => f[2] > bank);
  FITS.forEach((f, i) => {
    const [id, , p] = f,
      b = el.children[i],
      lk = !fitOk(f);
    b.classList.toggle('on', id === fit);
    b.classList.toggle('lk', lk);
    b.classList.toggle('nx', i === ni);
    b.classList.toggle('nw', fitNew.includes(id));
    b.setAttribute('aria-pressed', id === fit);
    if (p < 0) b.querySelector('small').textContent = lk ? mGot.length + '/' + MK.length : '';
    if (i === ni)
      b.querySelector('u').style.transform =
        'scaleX(' + Math.max(0, (bank - FITS[i - 1][2]) / (p - FITS[i - 1][2])) + ')';
    b.lastChild.textContent =
      id === fit
        ? ', angezogen'
        : lk
          ? ', noch nicht freigeschaltet, ' + (p < 0 ? 'für alle Missionen' : fmt(p) + ' Leckerlis')
          : fitNew.includes(id)
            ? ', neu'
            : '';
  });
  $('bankN').textContent = fmt(bank);
  fitStage(fit);
  fitDot();
  // desktops have no burger: the menu is always on the page, its mission badges kept current
  if (!BURGER.matches) renderBadges();
}
function puIcons() {
  // the point tiles: treat, ball and sock as on their missions
  for (const c of document.querySelectorAll('canvas[data-i]'))
    c.getContext('2d').drawImage(icon(c.dataset.i), 0, 0);
  for (const c of document.querySelectorAll('canvas[data-k]')) {
    const g = c.getContext('2d');
    g.setTransform(4, 0, 0, 4, 0, 0);
    g.imageSmoothingEnabled = false;
    onCanvas(g, 0, () => drawItem({ x: 2, y: 2 - G, k: c.dataset.k, bare: 1 }));
  }
}
// the overlay's Rudi, drawn 10 times a second while it shows (flow.js), in one of four moods:
// sit (standing portrait), sleep (pause: lies on the ground, z's rise), joy (new record:
// hops with his tongue out and sparks around him) and daze (crash: stars circle his head).
// The calm picture keeps him on the ground and the z's and stars in place
let ht = 0,
  heroM = 'sit',
  portraitFit = '',
  portraitBlink = false;
function hero() {
  const c = $('hero'),
    portrait = heroM === 'sit' && outfitSheet.naturalWidth,
    scale = portrait ? 8 : 2;
  if (c.width !== 32 * scale) {
    c.width = 32 * scale;
    c.height = 30 * scale;
    c.classList.toggle('portrait', !!portrait);
    portraitFit = '';
  }
  if (portrait) {
    // The eye is registered at the same spot in every portrait. Only
    // redraw when Rudi blinks or changes outfits.
    const blink = !calm && fit !== 'brille' && ht % 3.2 > 3.03;
    if (portraitFit === fit && portraitBlink === blink) return;
    portraitFit = fit;
    portraitBlink = blink;
    fitPic(c, fit);
    if (blink) {
      const g = c.getContext('2d');
      V.el(g, 194, 82, 6, 5, '#ab6733');
      V.qc(g, 189, 82, 194, 85, 199, 81, 2, '#452012');
    }
    return;
  }
  const hg = c.getContext('2d');
  hg.setTransform(2, 0, 0, 2, 0, 0);
  hg.clearRect(0, 0, 32, 30);
  onCanvas(hg, ht, heroPic);
}
function heroPic() {
  const mv = !calm;
  if (heroM === 'daze') {
    x.save();
    x.imageSmoothingEnabled = false;
    drawStumble(STUMBLE_CLIP.frames[stumbleIndex()], 3, 29);
    dazeStars(3, 29);
    x.restore();
  } else if (heroM === 'sleep') {
    rudiLie(3, 29, heroM);
    x.fillStyle = '#b8bde0';
    for (let i = 0; i < 3; i++) {
      // z's rise up and to the right from his head, one after the other
      const k = mv ? (ht / 2.4 + i / 3) % 1 : 0.15 + i * 0.3,
        zx = 21 + k * 6,
        zy = 19 - k * 14;
      x.globalAlpha = Math.sin(k * Math.PI);
      x.fillRect(zx, zy, 2, 0.5);
      x.fillRect(zx + 1, zy + 0.5, 0.5, 0.5);
      x.fillRect(zx + 0.5, zy + 1, 0.5, 0.5);
      x.fillRect(zx, zy + 1.5, 2, 0.5);
    }
    x.globalAlpha = 1;
  } else if (heroM === 'joy') {
    const up = mv ? Math.max(0, Math.sin(ht * 6)) * 5 : 0;
    // his shadow stays on the ground and shrinks while he is up
    x.globalAlpha = 0.35 - up * 0.04;
    x.fillStyle = '#0c0d26';
    x.beginPath();
    x.ellipse(15, 29.2, 8 - up * 0.6, 1, 0, 0, 7);
    x.fill();
    x.globalAlpha = 1;
    // Leave room above tall hats at the top of the hop.
    x.save();
    x.translate(16, 29 - up);
    const scale = fit === 'partyhut' ? 0.8 : 0.9;
    x.scale(scale, scale);
    rudi(-9, 0, 'sit', { tongue: 1, ear: -0.9, tail: Math.sin(ht * 20) });
    x.restore();
    // golden sparks blink around him
    x.fillStyle = '#ffd25f';
    for (let i = 0; i < 4; i++) {
      if (mv && ((ht * 10 + i * 3) | 0) % 6 > 2) continue;
      const sx = [3, 27, 5, 28][i],
        sy = [8, 6, 17, 16][i];
      x.fillRect(sx - 0.5, sy, 1.5, 0.5);
      x.fillRect(sx, sy - 0.5, 0.5, 1.5);
    }
  } else rudi(7, 29, 'sit', 0);
}
// sets the overlay's Rudi to a mood and draws him at once
function heroMood(k) {
  heroM = k;
  hero();
}
// the menu's pictures of Rudi, drawn once (no loop): his head in front of the title in the menu
// bar, and Rudi asleep on the ground above the version. Easter egg: a tap wakes him for a moment,
// he lifts his head, barks and hops, then he dozes off again
const eggB = $('egg'),
  eggG = $('eggC').getContext('2d');
let eggT = 0;
// 32 × 20 picture (64 × 40 pixels), in his chosen outfit
function eggPic(awake) {
  eggG.setTransform(2, 0, 0, 2, 0, 0);
  eggG.clearRect(0, 0, 32, 20);
  onCanvas(eggG, null, () => rudiLie(3, 19, awake ? 'wake' : 'sleep'));
}
// The small portrait follows the worn outfit, independently of hover previews.
function menuRudi() {
  if (!outfitSheet.naturalWidth) return;
  const g = $('mHead').getContext('2d'),
    i = FITS.findIndex((f) => f[0] === fit),
    high = fit === 'partyhut' || fit === 'schein',
    size = high || wearsBand() ? 116 : 96,
    top = high ? 5 : wearsBand() ? 46 : 27;
  g.clearRect(0, 0, 96, 96);
  g.drawImage(
    outfitSheet,
    (i % 4) * 256 + 182 - size / 2,
    Math.floor(i / 4) * 240 + top,
    size,
    size,
    0,
    0,
    96,
    96,
  );
}
if (!outfitSheet.complete)
  outfitSheet.addEventListener(
    'load',
    () => {
      outfitIcons();
      if (stgF) fitPic(stgC, stgF);
      menuRudi();
      hero();
    },
    { once: true },
  );
eggB.addEventListener('click', () => {
  clearTimeout(eggT);
  eggPic(true);
  audioInit();
  sfx('wuff');
  buzz(20);
  eggB.classList.remove('up');
  void eggB.offsetWidth;
  eggB.classList.add('up');
  eggT = setTimeout(() => {
    eggB.classList.remove('up');
    eggPic(false);
  }, 1600);
});
const HEART = (on) =>
  '<svg viewBox="0 0 7 6" shape-rendering="crispEdges"><path fill="#0c0d26" d="M0 1h1V0h2v1h1V0h2v1h1v2H6v1H5v1H4v1H3V5H2V4H1V3H0z"/><path fill="' +
  (on ? '#ff4a5a' : '#3a3d6a') +
  '" d="M1 1h2v1h1V1h2v2H5v1H4v1H3V4H2V3H1z"/>' +
  (on ? '<path fill="#ffb0b8" d="M1 1h1v1H1z"/>' : '') +
  '</svg>';
let lives = 3;
function renderLives(hit) {
  const lv = $('lv');
  lv.innerHTML = [0, 1, 2].map((i) => HEART(i < lives)).join('');
  lv.setAttribute('aria-label', 'Leben: ' + lives + ' von 3');
  if (hit) {
    lv.classList.remove('hit');
    void lv.offsetWidth;
    lv.classList.add('hit');
  }
}
function hurt(o) {
  lives--;
  R.hits++;
  renderLives(1);
  combo = 0;
  comboT = 0;
  if (lives <= 0) {
    over();
    return true;
  }
  sfx('hurt');
  buzz(40);
  shake = 5;
  flash = 0.3;
  P_.inv = 2;
  o.flee = true;
  o.fvx = spd + 40;
  o.fvy = -60;
  o.spin = 1;
  dog.vy = -170;
  dog.air = true;
  dog.dbl = false;
  pop(
    lives === 1 ? 'AUTSCH! LETZTES LEBEN' : 'AUTSCH! NOCH ' + lives + ' LEBEN',
    DX - 8,
    dog.h - 30,
    '#ff6a7a',
  );
  for (let i = 0; i < 10; i++)
    part(
      DX + 14,
      dog.h - 10,
      spd * 0.5 + Math.cos(i * 0.63) * 55,
      Math.sin(i * 0.63) * 55 - 20,
      0.45,
      i % 2 ? '#ff4a5a' : '#fff',
    );
  return false;
}
/* ---------- mission cards (start, pause, game over) ---------- */
// the card's picture (js/game/icons.js) on its 22 × 22 canvas; CSS scales it up in pixels
function misArt(c, id) {
  const g = c.getContext('2d');
  g.clearRect(0, 0, 22, 22);
  g.drawImage(icon(id), 0, 0);
}
// short form for a card: [kicker, goal in big type, label]; a zone goal is LEVEL n as the zone
// banner counts it (zone index + 1), with the place's name below
function misShort(id) {
  const [, k, n] = MS[id];
  return k === 'zone' && n < NZ ? ['LEVEL', String(n + 1), ZN[n].n] : ['', ...MSH[id]];
}
// a mission's best value outside a round. A zone goal's best is also the farthest run ever
// (bestD), so runs from before the mission came up count as well; a goal the record already beat
// (it still comes up until done once, rollMissions) counts its rounds only
const misB = (id) =>
  Math.max(mBest[id] | 0, MS[id][1] === 'zone' && !misBeaten(id) ? Math.floor(bestD / ZLEN) : 0);
// one card: badge, goal, label and reward; the badge's ring shows the progress v of n, a piece
// per step (one piece from 13 steps on), the numbers only for screen readers. cls marks done
// (ok, new) or just in (fresh). i is its place on screen, s its slot in act
function misCard(id, i, live, cls, s = i) {
  const [txt, k, n] = MS[id],
    [kick, w, lb] = misShort(id),
    rw = misRw(id),
    ok = !!mDone[id],
    v = ok ? n : Math.min(n, (live ? R[k] : misB(id)) | 0),
    // zones reached count in levels too (Kreuzberg is level 1); the lap (z10) in zones
    lv = (k === 'zone' || k === 'clean') && n < NZ ? 1 : 0,
    // on the start screen a level goal never reached shows no "1/n": Kreuzberg is no progress
    none = !live && lv && !v,
    steps = n + lv,
    pv = ok
      ? 'Geschafft!'
      : none
        ? 'noch nicht erreicht'
        : !live && v
          ? 'Bisher ' + (k === 'score' ? fmt(v) : v + lv + '/' + steps)
          : k === 'score'
            ? fmt(v) + '/' + fmt(n)
            : v + lv + '/' + steps;
  return (
    '<li class="' +
    cls +
    '" data-s="' +
    s +
    '" style="--i:' +
    i +
    ';--p:' +
    (none ? 0 : (v + lv) / steps) +
    (steps > 12 ? ';--n:1;--g:0deg' : ';--n:' + steps) +
    '"><span class="sr">' +
    (cls === 'fresh' ? 'Neue Mission: ' : '') +
    txt +
    ', ' +
    pv +
    ', +' +
    rw +
    ' Leckerlis</span><span class="bd" aria-hidden="true"><canvas width="22" height="22"></canvas></span><b aria-hidden="true" class="' +
    (w.length > 6 ? 'l' : w.length > 4 ? 'm' : '') +
    '">' +
    (kick ? '<span class="k">' + kick + '</span>' : '') +
    w +
    // a short word with a hyphen (E-Scooter) stays whole, a long one may break after it
    '</b><small aria-hidden="true">' +
    lb.replace(/\S+-\S+/g, (m) => (m.length > 10 ? m : '<span class="nb">' + m + '</span>')) +
    '</small><em aria-hidden="true">+' +
    rw +
    '</em>' +
    (ok ? MSTAMP : cls === 'fresh' ? '<span class="nw" aria-hidden="true">NEU</span>' : '') +
    '</li>'
  );
}
// the cards: picture, goal in big type, short label and reward, the progress in the badge's ring:
// the best value so far on the start screen, this round's value in the pause and after the round.
// Missions done in the round glow and get a stamp; after the round they pop in one by one.
// Each card keeps its place, as its slot is its area: Strecke, Sammeln, Springen or Punkte
const misRw = (id) => MS[id][3] || 50;
function renderMis() {
  hero();
  const live = st !== 'start',
    over = st === 'over';
  // the treat in front of each reward: drawn once, then a picture for the cards' CSS
  if (!ovM.style.getPropertyValue('--trt')) {
    const c = document.createElement('canvas');
    c.width = c.height = 44;
    treatIcon(c);
    ovM.style.setProperty('--trt', 'url(' + c.toDataURL() + ')');
  }
  ovM.innerHTML = act
    .map((id, s) => misCard(id, s, live, mDone[id] ? 'ok' + (over ? ' new' : '') : ''))
    .join('');
  ovM.querySelectorAll('canvas').forEach((c, i) => misArt(c, act[i]));
  $('ovMn').textContent = mGot.length + '/' + MK.length;
}
// after the round, once missions are rolled (flow.js): a card done turns away a moment after its
// stamp and comes back as the mission that takes its place. Driven by the CSS animation's end,
// so a card hidden behind the name prompt waits until it shows
function misFlip() {
  for (const li of ovM.querySelectorAll('li.ok')) {
    const i = +li.style.getPropertyValue('--i'),
      s = +li.dataset.s;
    li.classList.add('flip');
    li.addEventListener('animationend', (e) => {
      if (e.target !== li || !/^misOut/.test(e.animationName) || !li.isConnected) return;
      li.insertAdjacentHTML('afterend', misCard(act[s], i, false, 'fresh', s));
      misArt(li.nextSibling.querySelector('canvas'), act[s]);
      li.remove();
    });
  }
}
const MSTAMP =
  '<svg class="stamp" viewBox="-1 0 9 9" shape-rendering="crispEdges" aria-hidden="true"><rect x="-1" width="9" height="9" rx="2" fill="#ffd27a"/><path fill="#2a1606" d="M6 2h1v1H6zM5 3h2v1H5zM0 4h1v1H0zM4 4h2v1H4zM0 5h2v1H0zM3 5h2v1H3zM1 6h3v1H1zM2 7h1v1H2z"/></svg>';
// missions a better result already covers count as done, active or not, and pay their reward once:
// a level reached on the farthest run (bestD) or a record (best) beyond the goal, and every
// mission of the same kind with a lower goal than one done (Level 8 covers Level 2–7, 50 treats
// cover 30 and 15, clean to Level 5 covers clean to Level 3). The lap is no such goal: until 1.19.0
// it was ten levels, so the levels beyond count by the farthest run only. Returns the treats to pay
function misImply() {
  let rw = 0;
  for (const id of MK) {
    const [, k, n] = MS[id];
    if (mGot.includes(id)) continue;
    if (misBeaten(id) || mGot.some((g) => g !== 'z10' && MS[g][1] === k && MS[g][2] >= n)) {
      mGot.push(id);
      rw += misRw(id);
    }
  }
  if (rw) {
    store.set('rudiMisG', mGot);
    medCheck();
  }
  return rw;
}
// after a round: the best value of each mission still open; done ones leave the list
function misBest() {
  for (const id of act) {
    if (mDone[id]) delete mBest[id];
    else mBest[id] = Math.max(mBest[id] | 0, R[MS[id][1]] | 0);
  }
  for (const id in mBest) if (!act.includes(id)) delete mBest[id];
  store.set('rudiMisB', mBest);
  mGot = misGot([...mGot, ...Object.keys(mDone)]);
  store.set('rudiMisG', mGot);
  medCheck();
}
/* ---------- badges in the menu: every mission, done ones in colour ---------- */
// built when the menu first opens (one small picture each), then only their state changes. A tab
// per area shows its badges, the details of the chosen one below them (at first the area's
// active mission); the tab stays while the page is open
const bdg = $('msL'),
  bdgI = $('msI'),
  // digits 0–9 in 3 × 5 pixels, row by row
  DIG3 = [
    '111101101101111',
    '010110010010111',
    '111001111100111',
    '111001011001111',
    '101101111001001',
    '111100111001111',
    '111100111101111',
    '111001010010010',
    '111101111101111',
    '111101111001111',
  ];
let bdgSel = '',
  bdgTab = 0;
const bdgState = (id) =>
  mGot.includes(id) ? 'Geschafft' : act.includes(id) ? 'Gerade aktiv' : 'Noch offen';
// a badge's picture; the shield of a clean run carries its level in a tag at the lower right,
// so the two never look alike (levels 2–10: one digit)
function bdgArt(c, id) {
  misArt(c, id);
  if (MS[id][1] !== 'clean') return;
  const g = c.getContext('2d'),
    d = DIG3[(MS[id][2] + 1) % 10];
  g.fillStyle = '#0c0d26';
  g.fillRect(14, 13, 7, 9);
  g.fillStyle = '#fff6d0';
  for (let i = 0; i < 15; i++) if (d[i] === '1') g.fillRect(16 + (i % 3), 15 + ((i / 3) | 0), 1, 1);
}
// the areas as tabs (radio buttons, so arrow keys switch them), each with how many are done; below
// them the badges of the chosen one
const bdgArea = (i) => MORD.filter((id) => misArea(id) === i),
  bdgFirst = (i) => bdgArea(i).find((id) => act.includes(id)) || bdgArea(i)[0];
// below the badges: the whole mission, its state (active ones with the best so far, as on the
// start screen) and its reward
function bdgShow() {
  const id = bdgSel,
    [txt, k, n] = MS[id],
    lv = (k === 'zone' || k === 'clean') && n < NZ ? 1 : 0,
    v = Math.min(n, misB(id)),
    state = mGot.includes(id)
      ? 'Geschafft'
      : act.includes(id)
        ? '<em>Gerade aktiv</em>' +
          (lv && !v
            ? ''
            : ' · bisher ' + (k === 'score' ? fmt(v) + '/' + fmt(n) : v + lv + '/' + (n + lv)))
        : 'Noch offen';
  bdgI.innerHTML =
    '<b>' + txt + ':</b> <span class="nw">' + state + ' · +' + fmt(misRw(id)) + ' Leckerlis</span>';
  for (const b of bdg.querySelectorAll('button')) b.classList.toggle('sel', b.dataset.m === id);
}
function renderBadges() {
  if (!bdg.firstChild) {
    bdg.innerHTML =
      '<fieldset class="seg bdt"><legend>Bereich</legend>' +
      MGRP.map(
        ([t], i) =>
          '<label><input type="radio" name="bdt" value="' +
          i +
          '"' +
          (i === bdgTab ? ' checked' : '') +
          ' /><span>' +
          t +
          ' <b></b></span></label>',
      ).join('') +
      '</fieldset>' +
      MGRP.map(
        (_, i) =>
          '<ul class="bdg' +
          (i === bdgTab ? ' cur' : '') +
          '">' +
          bdgArea(i)
            .map(
              (id) =>
                '<li><button type="button" data-m="' +
                id +
                '"><canvas width="22" height="22" aria-hidden="true"></canvas><span class="sr"></span></button></li>',
            )
            .join('') +
          '</ul>',
      ).join('');
    bdg.querySelectorAll('canvas').forEach((c, i) => bdgArt(c, MORD[i]));
    bdgSel = bdgFirst(bdgTab);
  }
  bdg.querySelectorAll('.bdt b').forEach((b, i) => {
    const ids = bdgArea(i);
    b.textContent = ids.filter((id) => mGot.includes(id)).length + '/' + ids.length;
  });
  for (const b of bdg.querySelectorAll('button')) {
    const id = b.dataset.m;
    b.className = mGot.includes(id) ? 'ok' : act.includes(id) ? 'on' : '';
    b.querySelector('.sr').textContent = MS[id][0] + ' · ' + bdgState(id);
  }
  $('msN').textContent = mGot.length + '/' + MK.length;
  bdgShow();
  lvRender();
}
// another tab: its area's badges, its active mission (or its first) chosen
bdg.addEventListener('change', (e) => {
  bdgTab = +e.target.value;
  bdg.querySelectorAll('.bdg').forEach((u, i) => u.classList.toggle('cur', i === bdgTab));
  bdgSel = bdgFirst(bdgTab);
  bdgShow();
});
// a tap shows the whole mission and its state below the badges
bdg.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  bdgSel = b.dataset.m;
  bdgShow();
});
/* ---------- help in the menu: power-ups and levels, a tap shows the details ---------- */
// a bold lead and the text right after it, in the boxes below the tiles
function dtSet(el, lead, txt) {
  const b = document.createElement('b');
  b.textContent = lead + ':';
  el.replaceChildren(b, ' ' + txt);
}
const puL = $('puL');
puL.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  for (const o of puL.children) o.setAttribute('aria-pressed', o === b);
  dtSet($('puI'), b.querySelector('.sr').textContent, b.dataset.p);
});
// every level's landmark (Kreuzberg its own, the others their level goal's), as a canvas of its own
const lvIcon = (i) => {
  const c = document.createElement('canvas');
  c.width = c.height = 22;
  c.setAttribute('aria-hidden', 'true');
  c.getContext('2d').drawImage(icon(i ? (i < 10 ? 'z' + i : 'lv' + (i + 1)) : 'kb'), 0, 0);
  return c;
};
// "Level": the levels not reached yet dimmed, their effect hidden; the farthest reached is chosen
// until the player picks another (and again once a run goes farther)
const lvL = $('lvL');
let lvFar = -1,
  lvSel = 0;
function lvRender() {
  const far = Math.min(NZ - 1, Math.floor(bestD / ZLEN));
  if (!lvL.firstChild)
    ZN.forEach((z, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.l = i;
      b.append(lvIcon(i), document.createElement('span'));
      b.lastChild.className = 'sr';
      lvL.append(b);
    });
  if (far !== lvFar) lvSel = lvFar = far;
  [...lvL.children].forEach((b, i) => {
    b.classList.toggle('no', i > far);
    b.setAttribute('aria-pressed', i === lvSel);
    b.lastChild.textContent =
      'Level ' + (i + 1) + ', ' + ZN[i].n + (i > far ? ', noch nicht erreicht' : '');
  });
  const z = ZN[lvSel],
    f = lvSel > far ? null : z.fx;
  dtSet(
    $('lvI'),
    'Level ' + (lvSel + 1) + ' · ' + z.n + (f ? ' · ' + f.t : ''),
    lvSel > far
      ? 'Noch nicht erreicht.'
      : f
        ? f.d + '.'
        : 'Hier geht es los, noch ohne Besonderheit.',
  );
}
lvL.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  lvSel = +b.dataset.l;
  lvRender();
});
/* ---------- progress to the next zone ---------- */
const zp = $('zp'),
  zpB = $('zpB');
let zpP = -1;
// new zone: the line starts over
function zpName() {
  zpP = -1;
  zpUpd();
}
// whole percent steps only, so the bar touches the DOM about 100 times per zone
function zpUpd() {
  const p = Math.min(100, Math.floor(((dist - zIdx * ZLEN) / ZLEN) * 100));
  if (p === zpP) return;
  zpP = p;
  zpB.style.clipPath = 'inset(0 ' + (100 - p) + '% 0 0)';
  zp.style.setProperty('--f', p / 100);
}
