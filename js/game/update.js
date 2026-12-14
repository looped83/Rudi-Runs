/*
 * Rudi Runs – game state, collisions, spawning and the update step (update, updDying).
 */
'use strict';
/* ---------- state ---------- */
let st = 'start',
  itemTime = 0,
  t = 0,
  spd = 120,
  dist = 0,
  score = 0,
  bonus = 0,
  // what the HUD shows: score, combo and a key of the power-up line (DOM touched on change only)
  shown = -1,
  cbN = 0,
  dog = { h: 0, vy: 0, air: false, dbl: false },
  // moments of the double jump's ring and the coat's burst of sparks (game time, height)
  // the zone the last heart came in: at most one a zone
  herzZ = -1,
  dblFx = { t: -9, h: 0 },
  heartAt = -9,
  coatFx = { t: -9, h: 0 },
  obs = [],
  items = [],
  parts = [],
  pops = [],
  cars = [],
  tr = { x: 600 },
  boat = { x: 40 },
  plane = { x: 400, y: 30 },
  shoot = null;
let nextObs,
  nextItem,
  nextPow,
  jq = 0,
  held = false,
  // autopilot after the start from the attract run: jumps the obstacles that were already on
  // screen (o.dm), with its own jump hold so it never overrides the player's input
  botHold = false,
  auto = false,
  holdT = 0,
  dustT = 0,
  breathT = 0,
  carT = 2,
  last = 0,
  raf = 0,
  lock = 0;
let zIdx = 0,
  prevZ = null,
  combo = 0,
  comboT = 0,
  mReward = 0,
  mDone = {},
  R = {},
  P_ = { shield: false, zoom: 0, mag: 0, dbl: 0, inv: 0, slow: 0 },
  // speed without the whistle's slow motion: obstacle spacing uses it, so gaps stay fair after it
  spdN = 120,
  pwK = 0,
  // world scroll carried over from the attract run: scenery keeps its place, the round starts at 0
  dOff = 0;
// the counters of one round; the world (scenery, obstacles, Rudi) is left as it is
function resetRun() {
  lives = 3;
  renderLives();
  dieT = stumbleTime = 0;
  dieV = 0;
  dieX = 0;
  chompT = 0;
  score = 0;
  bonus = 0;
  shown = -1;
  cbN = 0;
  jq = 0;
  combo = 0;
  comboT = 0;
  mReward = 0;
  mDone = {};
  // banners still waiting from the last round are dropped
  zbQ.length = 0;
  R = {
    treats: 0,
    scooter: 0,
    zone: 0,
    near: 0,
    power: 0,
    combo: 0,
    rider: 0,
    score: 0,
    ball: 0,
    sock: 0,
    smash: 0,
    pair: 0,
    dj: 0,
    hits: 0,
    clean: 0,
  };
  P_ = { shield: false, zoom: 0, mag: 0, dbl: 0, inv: 0, slow: 0 };
  bestPassed = false;
  sc.textContent = '0';
  cb.textContent = '';
  pw.textContent = '';
  pwK = 0;
}
function reset() {
  decos = [];
  nextDeco = 600;
  fox = null;
  prints = [];
  thought = null;
  thinkT = 8;
  spd = spdN = 120 * tempo;
  dist = 0;
  dOff = 0;
  itemTime = 0;
  t = 0;
  dog = { h: 0, vy: 0, air: false, dbl: false };
  obs = [];
  items = [];
  drain(parts, PPOOL);
  drain(pops, QPOOL);
  cars = [];
  tr = { x: W + 80 };
  boat = { x: W * 0.3 };
  plane = { x: W + 60, y: Math.max(24, G * 0.12) };
  shoot = null;
  nextObs = 170;
  nextItem = 260;
  // no power-ups in the attract run, so the round never starts with one already running
  nextPow = demo ? Infinity : 900;
  zIdx = 0;
  prevZ = null;
  botHold = false;
  auto = false;
  // nothing from the last round's scenery and Rudi's motion carries over
  holdT = 0;
  dustT = 0;
  breathT = 0;
  carT = 2;
  shake = 0;
  flash = 0;
  flock = null;
  gpig = null;
  friendT = 0;
  loveT = 0;
  dblFx.t = -9;
  for (const echo of echoes) echo.time = -9;
  heartAt = -9;
  coatFx.t = -9;
  herzZ = -1;
  tram.x = 500;
  spark = null;
  pickL.i = 0;
  resetRA();
  resetRun();
}
// does box a overlap the rectangle x0, y0, w, h?
const hit = (a, x0, y0, w, h) => a.x < x0 + w && a.x + a.w > x0 && a.y < y0 + h && a.y + a.h > y0;
// Rudi's box, one object updated in place
const DB = { x: 0, y: 0, w: 18, h: 17 };
function dogBox() {
  DB.x = DX + 5;
  DB.y = dog.h - 17;
  return DB;
}
// keeps the entries for which keep() is true, in place: no new array every frame
function prune(a, keep) {
  let n = 0;
  for (let i = 0; i < a.length; i++) if (keep(a[i])) a[n++] = a[i];
  a.length = n;
  return a;
}
/* particles and pops come from pools and go back once faded (fadeOut): one shape each, so a round
   makes no new ones once the pools are filled */
const PPOOL = [],
  QPOOL = [];
function fadeOut(a, pool) {
  let n = 0;
  for (let i = 0; i < a.length; i++) {
    const v = a[i];
    if (v.life > 0) a[n++] = v;
    else pool.push(v);
  }
  a.length = n;
}
// all of a, back to its pool (a new round)
function drain(a, pool) {
  for (let i = 0; i < a.length; i++) pool.push(a[i]);
  a.length = 0;
}
// a particle; g is its gravity (smoke rises: below 0)
function part(px, py, vx, vy, life, c, g = 110, style = 0) {
  const p = PPOOL.pop() || { x: 0, y: 0, vx: 0, vy: 0, life: 0, c: '', g: 0 };
  p.x = px;
  p.y = py;
  p.vx = vx;
  p.vy = vy;
  p.life = life;
  p.c = c;
  p.g = g;
  p.style = style;
  parts.push(p);
}
const TIMED = ['zoom', 'mag', 'dbl', 'inv', 'slow'],
  // colours of confetti and sparks, and the power-ups to draw from
  CONF = ['#ff5f5f', '#ffd25f', '#5fd3ff', '#b6ff5f', '#a07fc0'],
  CONFW = ['#ffd27a', '#ff5f9f', '#5fd3ff', '#fff'],
  PUR = ['mantel', 'zoom', 'mag', 'dbl', 'pfeife'],
  // the short burst of light where Rudi takes a treat or a power-up (WebGL only): kind, place,
  // strength; drifts back with the street and fades within a fifth of a second
  pickL = { k: 'treat', x: 0, y: 0, i: 0 };
function puff(px, py, n, c, up) {
  for (let i = 0; i < n; i++)
    part(px, py, -15 - rnd() * 35 + (up ? rnd() * 50 : 0), -8 - rnd() * (up ? 40 : 16), 0.4, c);
}
// a score pop: capitals, short; a newer one sits a line above any young one it would cover
function pop(txt, px, py, c, life = 0.9) {
  const q = QPOOL.pop() || { x: 0, y: 0, txt: '', life: 0, t: 0, c: '' };
  q.x = px == null ? DX + 4 : px;
  q.y = py == null ? dog.h - 26 : py;
  q.txt = txt.toUpperCase();
  q.life = q.t = life;
  q.c = c || '#ffd27a';
  // Reserve the space above the shoulders for the rising heart, even on a shield hit.
  if (t - heartAt < 1 && q.y < dog.h - 16) q.x = Math.max(q.x, DX + 25);
  const qw = q.txt.length * 8;
  for (let n = 0, busy = true; busy && n < 4; n++) {
    busy = false;
    for (let i = 0; i < pops.length; i++) {
      const o = pops[i];
      if (
        o.life > 0.3 &&
        Math.abs(o.y - q.y) < 10 &&
        q.x < o.x + o.txt.length * 8 &&
        o.x < q.x + qw
      ) {
        q.y = o.y - 11;
        busy = true;
      }
    }
  }
  pops.push(q);
}
// zone banners carry a small "LEVEL n/14" kicker and show at once; other banners (missions,
// zone effects, leaderboard) queue up and follow one after the other, so none hides another
const zbQ = [];
let zbUntil = 0,
  zbTm = 0;
function banner(a, b, lvl) {
  if (demo) return;
  if (lvl) {
    zbShow(a, b, lvl);
    zbUntil = performance.now() + 2400;
  } else zbQ.push([a, b]);
  zbNext();
}
function zbNext() {
  clearTimeout(zbTm);
  if (!zbQ.length) return;
  const wait = zbUntil - performance.now();
  if (wait > 0) {
    zbTm = setTimeout(zbNext, wait);
    return;
  }
  zbShow(...zbQ.shift());
  zbUntil = performance.now() + 2800;
  zbNext();
}
function zbShow(a, b, lvl) {
  zbK.textContent = lvl ? 'LEVEL ' + lvl + '/' + NZ : '';
  zbT.textContent = a;
  zbS.textContent = b;
  zb.classList.toggle('lvl', !!lvl);
  // keep the banner below the HUD (score, zone bar, record, hearts), whatever its layout
  const top = scr.getBoundingClientRect().top;
  let hb = 0;
  for (const e of scr.querySelectorAll('.hud .l > *, .hud .r > *')) {
    const r = e.getBoundingClientRect();
    if (r.height) hb = Math.max(hb, r.bottom - top);
  }
  zb.style.top = Math.max(hb + 10, scr.clientHeight * 0.2) + 'px';
  zb.classList.remove('show');
  void zb.offsetWidth;
  zb.classList.add('show');
}
function check(k) {
  if (demo || DEV) return;
  for (let i = 0; i < act.length; i++) {
    const id = act[i];
    const [txt, kk, n] = MS[id];
    if (kk === k && !mDone[id] && R[k] >= n) {
      const rw = MS[id][3] || 50;
      mDone[id] = true;
      mReward += rw;
      sfx('mission');
      banner('Mission geschafft!', txt + ' · +' + rw + ' aufs Konto');
    }
  }
}
function smash(o, free) {
  sfx('smash');
  shake = Math.max(shake, 2.5);
  o.flee = true;
  o.fvx = spd + 60;
  o.fvy = -140;
  o.spin = 1;
  if (!free) {
    bonus += 5;
    R.smash++;
    check('smash');
  }
  for (let i = 0; i < 6; i++)
    part(o.x + 4, -8, spd * 0.5 + rnd() * 60, -40 - rnd() * 50, 0.5, CONF[i % 4]);
}
// effects of the current zone (ZN[].fx): gravity, spacing, pairs, item odds, hearts (herz),
// power-up time (dur), combo time (combo), near-miss bonus (near)
const zfx = () => ZN[zIdx % NZ].fx || FX0;
// difficulty once the speed cap is near: tension grows from zone 4 to zone 10; from 40,000
// distance (ten zones) a step comes every 20,000, without end: a little more speed (up to +35 %),
// more pairs and more moving obstacles, scarcer and shorter power-ups. The spacing never drops
// below what one jump can handle. Bound to the distance, so more zones leave the balance as it is
const lap = () => (dist < 10 * ZLEN ? 0 : 1 + Math.floor((dist - 10 * ZLEN) / (5 * ZLEN)));
const tension = () => Math.min(1, Math.max(0, (dist - 3 * ZLEN) / (6 * ZLEN)));
// hearts get rarer from zone 5 to zone 10 (to about a third), and come at most once a zone
const herzP = () =>
  (zfx().herz || 0.35) * Math.max(0.35, 1 - (0.65 * Math.max(0, dist - 4 * ZLEN)) / (6 * ZLEN));
// static ground obstacles: the only ones used for back-to-back pairs
const lowGround = (k) => !OB[k].fly && !OB[k].sp;
// late steps weigh obstacles with a speed of their own (runners, flyers) a little more
const obW = (k, w) => (OB[k].sp ? w * (1 + 0.15 * lap()) : w);
function pickObs(ent) {
  let tot = 0;
  for (const [k, w] of ent) tot += obW(k, w);
  let r = rnd() * tot;
  for (const [k, w] of ent) if ((r -= obW(k, w)) < 0) return k;
  return ent[0][0];
}
function spawnObs() {
  const Z = ZN[zIdx % NZ],
    fx = zfx(),
    ent = Object.entries(Z.ob).filter(([k]) => dist >= (OB[k].min || 0)),
    k = pickObs(ent),
    tn = tension(),
    gap = Math.max(0.7, (1 - 0.22 * tn - 0.03 * lap()) * (fx.gap || 1)),
    // where the obstacle would be had it come exactly at nextObs: the frame rate decides the rest
    x0 = W + 12 - (dist - nextObs),
    // something with a speed of its own starts further out, so it reaches Rudi when a standing
    // one would: the spacing below then holds on every screen width, not only on narrow ones
    o = { k, x: x0 + ((x0 - DX) * (OB[k].sp || 0)) / spd, fy: 0, gap: 99 };
  OB[k].init && OB[k].init(o);
  obs.push(o);
  let extra = 0;
  const low = lowGround(k) && ent.filter(([kk]) => lowGround(kk));
  if (low && low.length && rnd() < Math.min(0.45, 0.18 * tn + 0.04 * lap()) + (fx.pair || 0)) {
    // second obstacle with just enough room to land and jump again (longer on floaty gravity)
    const k2 = pickObs(low),
      off = OB[k].mw + spdN * 0.6 * Math.max(1, 1 / (fx.g || 1)) + 26,
      o2 = { k: k2, x: x0 + off, fy: 0, gap: 99, pair: 1 };
    OB[k2].init && OB[k2].init(o2);
    obs.push(o2);
    extra = off;
  }
  nextObs = dist + extra + (spdN * 0.85 + rnd() * spdN * 0.9) * gap + 40 + (OB[k].sp || 0) * 0.7;
  if (!extra && !OB[k].fly && !OB[k].sp && rnd() < (fx.row || 0.3))
    for (let i = 0; i < 5; i++)
      items.push({
        x: x0 + OB[k].mw / 2 - 20 + i * 10,
        y: -16 - Math.sin((i / 4) * Math.PI) * 24,
        k: 'treat',
        phase: i / 12,
        gold: fx.gold,
      });
}

// the slide after the last life: speed at its start (px/s) and its braking (px/s²), about 26 px
const DIE_V = 72,
  DIE_B = 100;
function updDying(dt) {
  dieT += dt;
  spd *= Math.pow(0.08, dt);
  dist += spd * dt;
  t += dt;
  if (dog.h < 0) {
    // from the air he drops onto his belly, a puff of snow where he lands
    dog.vy += 900 * dt;
    dog.h = Math.min(0, dog.h + dog.vy * dt);
    if (!dog.h) puff(DX + 14, -1, 8, SN, 1);
  } else if (dieV > 0) {
    // dieV: his sliding speed; snow sprays up in front of his nose while he slides
    dieX += dieV * dt;
    dieV = Math.max(0, dieV - DIE_B * dt);
    if (rnd() < dieV / 40)
      part(DX + dieX + 27, -1, dieV * 0.8 + rnd() * 30, -25 - rnd() * 45, 0.35, SN, 320);
  }
  stepStumble(dt);
  stepObs(dt, true);
  for (let i = 0; i < items.length; i++) items[i].x -= spd * dt;
  stepParts(dt);
  fadeOut(parts, PPOOL);
  stepPops(dt, false);
  fadeOut(pops, QPOOL);
  stepSnow(dt, false);
  shake = Math.max(0, shake - dt * 10);
  flash = Math.max(0, flash - dt * 1.6);
  if (dieT > 1.9) finish();
}
/* the hot loops of update and updDying, as small functions of their own: the engine optimises
   them early, while the long update runs unoptimised for a while (its arithmetic then makes
   new number objects every frame) */
function stepObs(dt, dying) {
  for (let i = 0; i < obs.length; i++) {
    const o = obs[i],
      ob = OB[o.k];
    o.x -= (spd + (o.flee || dying ? 0 : ob.sp || 0)) * dt;
    if (o.flee) {
      o.x += o.fvx * dt;
      o.fy += o.fvy * dt;
      if (o.spin && !dying) o.fvy += 300 * dt;
      // things knocked away tumble (creatures run or fly off)
      if (ob.tum) o.rot = (o.rot || 0) + ob.tum * dt;
    }
    if (!dying && ob.upd) ob.upd(o, dt);
  }
}
// a bouncing ball: apex above the pavement and the time of one hop; BALL_G puts it on the ground
const BOUNCE = { h: 52, p: 1 },
  BALL_G = 4;
// treats and balls drift to Rudi with the sausage (mag); a bouncing ball hops along
function stepItems(dt) {
  itemTime += dt * (spd / spdN);
  for (let i = 0; i < items.length; i++) {
    const b = items[i];
    const oldX = b.x,
      oldY = b.y;
    b.x -= spd * dt;
    if (b.bh) {
      const p = ((t - b.b0) / BOUNCE.p) % 1;
      b.y = -BALL_G - b.bh * 4 * p * (1 - p);
      // it lands: a little dust and a soft bump while it is in view
      if (p < b.lp && b.x < W && b.x > -8) {
        puff(b.x + 2, -1, 3, SN);
        sfx('bump');
      }
      b.lp = p;
    }
    if (P_.mag > 0 && (b.k === 'treat' || b.k === 'ball') && b.x < DX + 140 && b.x > DX - 10) {
      b.bh = 0;
      b.x += (DX + 14 - b.x) * 6 * dt;
      b.y += (dog.h - 10 - b.y) * 6 * dt;
    }
    if (b.k === 'ball')
      b.spin = b.bh
        ? -2 * Math.PI * b.lp
        : (b.spin || 0) - Math.hypot(b.x - oldX, b.y - oldY) * 0.06;
  }
}
function stepParts(dt) {
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    p.x += (p.vx - spd * 0.5) * dt;
    p.y += p.vy * dt;
    p.vy += p.g * dt;
    p.life -= dt;
  }
}
// pops rise, in a round with a quick start
function stepPops(dt, rise) {
  for (let i = 0; i < pops.length; i++) {
    const p = pops[i];
    p.y -= (rise ? 18 + 70 * Math.max(0, p.life - 0.7) : 18) * dt;
    p.life -= dt;
  }
}
// snow falls; in a round it also drifts with the wind and the run
function stepSnow(dt, drift) {
  for (let i = 0; i < snow.length; i++) {
    const f = snow[i];
    f.y += f.s * dt;
    if (drift) f.x -= (wind + spd * (f.z ? 0.45 : 0.2)) * dt;
    if (f.y > H) {
      f.y = -2;
      f.x = rnd() * W;
    }
    if (drift && f.x < -2) f.x += W + 4;
  }
}
const keepCar = (c) => c.x > -80,
  keepOb = (o) => o.x > -40 && o.x < W + 400 && o.fy > -H;
const crumbs = [
  ['#cb8041', '#ffd58a', '#efa350'],
  ['#ffcc39', '#fffabb', '#ffdf61'],
  ['#cced34', '#f2ffc4', '#b0d528'],
  ['#fffdf4', '#ef5048', '#5986e5'],
];
// an item Rudi reaches is taken (false: drop it from the list), one he passed is dropped
function takeItem(b) {
  const d = DB;
  if (b.x < -12) return false;
  const pu = b.k !== 'treat' && b.k !== 'ball' && b.k !== 'socke';
  if (!(pu ? hit(d, b.x - 2, b.y - 2, 12, 12) : hit(d, b.x, b.y, 7, 5))) return true;
  pickL.tint = null;
  pickL.k = b.k;
  pickL.x = b.x + 4;
  pickL.y = G + b.y + 3;
  if (pu) {
    pickL.i = 1.3;
    R.power++;
    sfx('power');
    buzz(15);
    flash = 0.6;
    check('power');
    if (b.k === 'herz') {
      heartAt = t;
      lives = Math.min(3, lives + 1);
      renderLives();
      sfx('life');
    } else if (b.k === 'mantel') P_.shield = true;
    else {
      const du = (zfx().dur || 1) * Math.max(0.7, 1 - 0.05 * lap());
      if (b.k === 'zoom') P_.zoom = 4.5 * du;
      else if (b.k === 'mag') P_.mag = 9 * du;
      else if (b.k === 'pfeife') P_.slow = 6 * du;
      else P_.dbl = 10 * du;
    }
    pop(PU_NAME[b.k], b.k === 'herz' ? DX + 25 : b.x - 10, b.y - 6, '#8ccfff');
    for (let i = 0; i < 12; i++)
      part(
        b.x + 4,
        b.y + 4,
        spd * 0.5 + Math.cos(i * 0.52) * 60,
        Math.sin(i * 0.52) * 60,
        0.4,
        '#8ccfff',
      );
    return false;
  }
  combo = comboT > 0 ? Math.min(10, combo + 1) : 1;
  comboT = 1.8 * (zfx().combo || 1);
  R.combo = Math.max(R.combo, combo);
  check('combo');
  // brighter the longer the combo runs
  pickL.i = Math.min(1.3, 0.6 + combo * 0.07);
  if (b.k === 'socke') {
    R.sock++;
    check('sock');
  } else if (b.k === 'ball') {
    R.ball++;
    check('ball');
  }
  sfx(b.k === 'treat' ? 'treat' : 'ball', combo);
  chompT = 0.14;
  const v =
    (b.k === 'socke' ? 100 : b.k === 'ball' ? 50 : 25) *
    combo *
    (P_.zoom > 0 ? 2 : 1) *
    (b.gold ? 2 : 1);
  bonus += v;
  R.treats++;
  check('treats');
  const kind = b.k === 'socke' ? 3 : b.k === 'ball' ? 2 : b.gold ? 1 : 0;
  pickL.tint = crumbs[kind][0];
  for (let i = 0; i < (calm ? 3 : 8); i++) {
    const a = i * 2.4,
      speed = (calm ? 12 : 32) + (i % 3) * 7;
    part(
      b.x + 3.5,
      b.y + 2.5,
      Math.cos(a) * speed,
      Math.sin(a) * speed - 12,
      0.22 + (i % 3) * 0.035,
      crumbs[kind][i % 3],
      kind === 3 ? 55 : 110,
      kind + 1,
    );
  }
  pop(b.k === 'socke' ? 'SOCKE! +' + v : '+' + v, b.x - 4, b.y - 4);
  return false;
}
// speed and distance; a new zone is announced, the next one built ahead
function advance(dt) {
  // every step (40,000 distance) raises the top speed a little; the attract run keeps the start speed
  const base =
    tempo * (demo ? 120 : Math.min(maxSpd * Math.min(1.35, 1 + 0.05 * lap()), 120 + dist / 140));
  spdN = base * (P_.zoom > 0 ? 1.35 : 1);
  // dog whistle: slow motion, easing back to full speed over its last second
  spd = spdN * (1 - 0.35 * Math.min(1, P_.slow));
  dist += spd * dt;
  const zi = Math.floor(dist / ZLEN);
  if (zi !== zIdx) {
    prevZ = zIdx % NZ;
    zIdx = zi;
    R.zone = Math.max(R.zone, zi);
    if (!R.hits) R.clean = zi;
    const Z = ZN[zi % NZ];
    banner(Z.n, Z.s, (zi % NZ) + 1);
    if (Z.fx) banner(Z.fx.t, Z.fx.d);
    zpName();
    sfx('zone');
    check('zone');
    check('clean');
  }
  // the next zone is built in small steps in the background, ready long before it starts
  if (dist > zIdx * ZLEN + ZLEN * 0.45) {
    zonePre((zIdx + 1) % NZ);
    walkPre(zIdx + 1);
  }
}
// power-ups run out, shake and flash fade, combo and short timers count down
function stepTimers(dt) {
  for (let i = 0; i < TIMED.length; i++) {
    const k = TIMED[i];
    P_[k] = Math.max(0, P_[k] - dt);
  }
  shake = Math.max(0, shake - dt * 14);
  flash = Math.max(0, flash - dt * 1.6);
  if (pickL.i > 0) {
    pickL.i = Math.max(0, pickL.i - dt * 6);
    pickL.x -= spd * dt;
  }
  chompT = Math.max(0, chompT - dt);
  if ((comboT -= dt) <= 0) combo = 0;
}
// a jump asked for (also the double jump), the flight with its held-jump gravity, the landing;
// dust and breath on the ground, the turbo's trail
function stepJump(dt) {
  if (jq > 0) {
    jq -= dt;
    if (!dog.air) {
      dog.vy = -250;
      dog.air = true;
      holdT = 0;
      jq = 0;
      puff(DX + 6, -1, 4, SN);
      sfx('jump');
    } else if (P_.dbl > 0 && !dog.dbl) {
      dog.dbl = true;
      R.dj++;
      check('dj');
      sfx('dbl');
      dog.vy = -235;
      holdT = 0.12;
      jq = 0;
      dblFx.t = t;
      dblFx.h = dog.h;
      for (let i = 0; i < 10; i++)
        part(
          DX + 12,
          dog.h,
          spd * 0.5 + Math.cos(i * 0.63) * 40,
          Math.sin(i * 0.63) * 40,
          0.35,
          '#ffd25f',
        );
    }
  }
  if (dog.air) {
    const gm = zfx().g || 1;
    // exact for constant gravity, the step split where the held jump's low gravity ends, so a
    // jump is equally high at any frame rate (at most two splits: hold time up, top reached)
    for (let r = dt, i = 0; r > 0 && i < 3; i++) {
      const hold = (held || botHold) && dog.vy < 0 && holdT < 0.2,
        g = (hold ? 380 : 900) * gm,
        s = hold ? Math.min(r, 0.2 - holdT, -dog.vy / g) : r;
      dog.h += dog.vy * s + 0.5 * g * s * s;
      dog.vy += g * s;
      if (hold) holdT = s === 0.2 - holdT ? 0.2 : holdT + s;
      r -= s;
    }
    if (dog.h >= 0) {
      dog.h = 0;
      dog.vy = 0;
      dog.air = false;
      dog.dbl = false;
      botHold = false;
      puff(DX + 10, -1, 8, SN, 1);
      sfx('land');
      shake = Math.max(shake, 1);
    }
  } else if ((dustT -= dt) < 0) {
    dustT = 0.1;
    puff(DX + 3, -1, 2, SN);
  }
  if (!dog.air && (breathT -= dt) < 0) {
    breathT = 0.8;
    for (let i = 0; i < 3; i++)
      part(
        DX + 28,
        dog.h - 12 + rnd() * 2,
        spd * 0.5 + 15 + rnd() * 15,
        -6 - rnd() * 6,
        0.45,
        '#dfe4f5',
      );
  }
  if (P_.zoom > 0)
    part(DX + 2, dog.h - 6 - rnd() * 8, -20, -10 + rnd() * 20, 0.3, CONF[(rnd() * 5) | 0]);
}
// obstacles, treats and power-ups come in at their distances
function spawnAll() {
  if (dist >= nextObs) spawnObs();
  if (dist >= nextItem) {
    const near = obs.some((o) => o.x > W - 50),
      fx = zfx(),
      // a ball only comes where it can bounce freely; next to obstacles it is a treat instead
      r = rnd() < (fx.sock || 0.025) ? 'socke' : rnd() < (fx.ball || 0.15) ? 'ball' : 'treat',
      k = r === 'ball' && near ? 'treat' : r,
      it = {
        x: W + 10,
        phase: (dist % 97) / 97,
        y: near || rnd() < 0.4 ? -40 : -13,
        k,
        gold: fx.gold,
      };
    // every ball bounces along the pavement: catch it low in passing or time a jump; no
    // obstacle comes up beside it, so the timing is all that counts
    if (k === 'ball') {
      it.bh = BOUNCE.h;
      it.b0 = t - rnd() * BOUNCE.p;
      it.lp = 1;
      it.y = -BALL_G;
      nextObs = Math.max(nextObs, dist + W * 0.5 + 120);
    }
    items.push(it);
    nextItem = dist + 180 + rnd() * 280;
  }
  if (dist >= nextPow) {
    const zn = Math.floor(dist / ZLEN),
      herzOK = lives < 3 && herzZ !== zn;
    const k = herzOK && rnd() < herzP() ? 'herz' : PUR[(rnd() * 5) | 0];
    if (k === 'herz') herzZ = zn;
    items.push({ x: W + 10, y: -36, k });
    nextPow = dist + (1600 + rnd() * 1600) * (zfx().pow || 1) * Math.min(1.5, 1 + 0.08 * lap());
  }
}
// tram, its sparks, boat, flock, plane and shooting star
function stepBackdrop(dt) {
  stepU1(dt);
  tram.x -= (spd * 0.6 + 40) * dt;
  if (tram.x < -130) tram.x = W + 300 + rnd() * 900;
  if (zIdx % NZ === 3 && tram.x > -60 && tram.x < W - 40 && rnd() < dt * 1.2)
    spark = { x: tram.x + 56, y: G - 30, i: 1 };
  if (spark) {
    spark.i -= dt * 5;
    spark.x -= (spd * 0.6 + 40) * dt;
    if (spark.i <= 0) spark = null;
  }
  boat.x += (25 - spd * 0.12) * dt;
  if (boat.x < -80) boat.x = W + 40;
  if (boat.x > W + 90) boat.x = -70;
  if (!flock && rnd() < dt * 0.06) flock = { x: W + 30, y: G * (0.12 + rnd() * 0.25) };
  if (flock) {
    flock.x -= (16 + spd * 0.05) * dt;
    if (flock.x < -40) flock = null;
  }
  plane.x -= 9 * dt;
  if (plane.x < -12) {
    plane.x = W + 300;
    plane.y = G * (0.06 + rnd() * 0.14);
  }
  if (!shoot && rnd() < dt * 0.07)
    shoot = { x: W * 0.3 + rnd() * W * 0.7, y: 4 + rnd() * G * 0.25, life: 0.6 };
  if (shoot && (shoot.life -= dt) < 0) shoot = null;
}
// traffic on the road in front (only where it is shown, see ROAD, and not where the zone has none)
function stepCars(dt) {
  if (ROAD && !ZN[zIdx % NZ].noCars) {
    if ((carT -= dt) < 0) {
      carT = 2.5 + rnd() * 5;
      // one draw for kind and colour: small car, saloon, van or taxi (k, CAR_T) in CARC[ci]
      const q = rnd();
      cars.push({
        x: W + 40,
        k: (q * 4) | 0,
        ci: ((q * 4 * CARC.length) | 0) % CARC.length,
        v: 80 + rnd() * 60,
        bus: rnd() < 0.3,
      });
    }
  }
  for (let i = 0; i < cars.length; i++) cars[i].x -= (spd + cars[i].v) * dt;
  prune(cars, keepCar);
}
// Rudi meets items and obstacles: near misses, passes, smashes, the shield; true when a hit ends
// the update (hurt)
function collide() {
  const d = dogBox();
  prune(items, takeItem);
  for (let i = 0; i < obs.length; i++) {
    const o = obs[i];
    if (o.flee) continue;
    let hitIt = false;
    for (let j = 0; j < OB[o.k].box.length; j++) {
      const bx_ = OB[o.k].box[j];
      const qx = o.x + bx_[0] + 1,
        qy = bx_[1] + o.fy + 1,
        qw = bx_[2] - 2,
        qh = bx_[3] - 1;
      if (qx < d.x + d.w && qx + qw > d.x) {
        const gp = qy + qh <= d.y ? d.y - (qy + qh) : qy >= d.y + d.h ? qy - (d.y + d.h) : -1;
        o.gap = Math.min(o.gap, gp);
      }
      if (hit(d, qx, qy, qw, qh)) hitIt = true;
    }
    if (hitIt) {
      if (P_.zoom > 0) {
        smash(o);
        continue;
      }
      if (P_.inv > 0 || demo) continue;
      // an obstacle left over from the attract run never costs a life, nor any in the developer
      // mode's invulnerability (both smash it without points)
      if (o.dm || DEV?.god) {
        smash(o, 1);
        continue;
      }
      if (P_.shield) {
        sfx('shield');
        buzz(30);
        shake = 4;
        flash = 0.5;
        P_.shield = false;
        P_.inv = 1.2;
        coatFx.t = t;
        coatFx.h = dog.h;
        for (let j = 0; j < 14; j++) {
          const a = j * 0.449;
          part(
            DX + 13,
            dog.h - 10,
            Math.cos(a) * 70,
            Math.sin(a) * 70,
            0.5,
            j % 2 ? '#8ccfff' : '#fff',
          );
        }
        smash(o);
        pop('MANTEL HÄLT!', DX - 6, dog.h - 30, '#8ccfff');
        continue;
      }
      if (hurt(o)) return true;
      continue;
    }
    if (!o.counted && !o.dm && o.x + OB[o.k].mw < DX + 5) {
      o.counted = true;
      if (o.k === 'scooter') {
        R.scooter++;
        check('scooter');
      }
      if (o.pair) {
        R.pair++;
        check('pair');
      }
      if (o.k === 'rad' || o.k === 'skater') {
        R.rider++;
        check('rider');
      }
      if (o.gap >= 0 && o.gap < 4) {
        const nb = 10 * (zfx().near || 1);
        sfx('near');
        R.near++;
        bonus += nb;
        pop('KNAPP! +' + nb, DX - 4, dog.h - 30, '#b6ff5f');
        check('near');
      }
    }
  }
  return false;
}
// passing the flag of the farthest run so far
function passBest() {
  if (!bestPassed && !demo && !DEV && bestD >= 300 && dist > bestD) {
    bestPassed = true;
    sfx('mission');
    buzz([30, 40, 30]);
    pop('WEITER ALS JE ZUVOR!', DX - 14, null, null, 1.6);
    for (let i = 0; i < 16; i++)
      part(
        DX + 30,
        -22,
        Math.cos(i * 0.4) * 60 - spd * 0.3,
        Math.sin(i * 0.4) * 60 - 40,
        0.8,
        CONFW[i % 4],
      );
  }
}
// score, combo and the power-up line in the HUD, written only when they change
function hudUpd() {
  score = Math.floor(dist / 10) + bonus;
  R.score = score;
  if (score !== shown) {
    shown = score;
    sc.textContent = fmt(score);
    check('score');
  }
  const cn = combo > 1 ? combo : 0;
  if (cn !== cbN) {
    cbN = cn;
    cb.textContent = cn ? 'COMBO ×' + cn : '';
  }
  // the power-up line changes only with a shown second: a number as key, the text only then
  const zs = Math.ceil(P_.zoom),
    ms = Math.ceil(P_.mag),
    ds = Math.ceil(P_.dbl),
    ss = Math.ceil(P_.slow),
    pk = (P_.shield ? 1 : 0) + 2 * (zs + 8 * (ms + 16 * (ds + 16 * ss)));
  if (pk !== pwK) {
    pwK = pk;
    pw.textContent = [
      P_.shield ? 'MANTEL' : '',
      zs ? 'TURBO ' + zs : '',
      ms ? 'WURST ' + ms : '',
      ds ? 'ENTE ' + ds : '',
      ss ? 'PFEIFE ' + ss : '',
    ]
      .filter(Boolean)
      .join(' · ');
  }
}
function update(dt) {
  if (st === 'dying') return updDying(dt);
  t += dt;
  if (auto) autoBot();
  else if (DEV) DEV.bot();
  advance(dt);
  stepTimers(dt);
  stepJump(dt);
  spawnAll();
  stepObs(dt, false);
  stepItems(dt);
  stepParts(dt);
  stepPops(dt, true);
  stepBackdrop(dt);
  updWorld(dt);
  updCharm(dt);
  updDecos(dt);
  stepSnow(dt, true);
  stepCars(dt);
  prune(obs, keepOb);
  fadeOut(parts, PPOOL);
  fadeOut(pops, QPOOL);
  if (collide()) return;
  passBest();
  animRudi(dt, dog.air ? 'air' : 'run');
  zpUpd();
  hudUpd();
}
const PU_NAME = {
  mantel: 'Hundemantel!',
  herz: 'Extra-Leben!',
  zoom: 'Turbo!',
  mag: 'Fleischwurst!',
  dbl: 'Quietsche-Ente!',
  pfeife: 'Hundepfeife!',
};
