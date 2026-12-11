/*
 * Rudi Runs – leaderboard: Supabase REST calls (read the Bestenliste, submit records via rudi_run RPC,
 * rename via rudi_nick),
 * offline queue for unsent records and the name prompt in the game-over overlay.
 * The publishable key is meant to be public; the database only allows reads + the RPCs.
 */
'use strict';
/* ---------- shared leaderboard (Supabase) ---------- */
const SB = 'https://jdjnncjrrreseqxyvyrp.supabase.co/rest/v1/',
  SBK = 'sb_publishable_q9kQ-4MEhCpaHnJZtimiZw_NQ8ZVIKu',
  SBH = { apikey: SBK, 'Content-Type': 'application/json' },
  // places on the list; the database stores and ranks only these (supabase/schema.sql)
  TOP = 5;
// one call to Supabase: a GET of `path`, or a POST of `body` as JSON. Gives up after 10 s, so a
// hanging request never blocks later ones; throws with the database's reason (e.g. "too_fast")
async function sbFetch(path, body) {
  const ac = new AbortController(),
    tm = setTimeout(() => ac.abort(), 10000);
  try {
    const r = await fetch(SB + path, {
      headers: SBH,
      signal: ac.signal,
      ...(body === undefined
        ? { cache: 'no-store' }
        : { method: 'POST', body: JSON.stringify(body) }),
    });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).message || String(r.status));
    return await r.json();
  } finally {
    clearTimeout(tm);
  }
}
// names as shown and sent: allowed characters only, single spaces, and a capital first letter
// (also for names from the list and saves made before that rule). Same result as the filter in
// supabase/schema.sql: letters and plain digits (no ² or ½), cut to 14 and then trimmed
const cleanNick = (v) => {
  const s = String(v || '')
    .replace(/[^\p{L}\p{Nd} .\-_]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
  return (s.charAt(0).toUpperCase() + s.slice(1)).slice(0, 14).trimEnd();
};
let lbBusy = false,
  lbRows = null,
  // when the list was last loaded, and the run of the round that just ended
  lbAt = 0,
  lbLast = '',
  nick = cleanNick(store.get('rudiNick', '')),
  // the player's own entry, as the database last confirmed it (rudi_run keeps it per player);
  // unknown before the first record since 1.28.11: then found by the name
  lbId = Number(store.get('rudiLbId', 0)) || 0;
const uuid = () =>
  crypto.randomUUID
    ? crypto.randomUUID()
    : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) =>
        (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16),
      );
let PID = String(store.get('rudiPid', '') || '');
if (!/^[0-9a-f-]{36}$/.test(PID)) {
  PID = uuid();
  store.set('rudiPid', PID);
}
const lbL = $('lbL'),
  lbM = $('lbM'),
  lbS = $('lbS'),
  lbN = $('lbN'),
  ZNM = ZN.map((z) => z.n),
  // an entry keeps the zone count of its run; until 1.19.0 (released 2026-12-07) Berlin had ten
  // zones, so entries from before then are named after that lap (14 zones since)
  ZN10_AT = Date.parse('2026-12-07T17:00:00Z');
// the level an entry's run ended in (0–13)
function lbZone(v) {
  const z = Number(v.zone) | 0,
    n = Date.parse(v.created_at) < ZN10_AT ? 10 : NZ;
  return ((z % n) + n) % n;
}
let lbErr = false;
const lbEl = (t, c, v) => {
  const e = document.createElement(t);
  e.className = c;
  e.textContent = v;
  return e;
};
// one row: place, name (the player's own with Rudi's head, framed in gold), the landmark of the
// level the run ended in, points
function lbRow(pl, name, z, sc, you) {
  const li = lbEl('li', you ? 'you' : '', ''),
    n = lbEl('span', 'n', name),
    ic = lvIcon(z);
  ic.className = 'z';
  ic.title = 'Level ' + (z + 1) + ' · ' + ZNM[z];
  if (you) {
    const h = document.createElement('canvas');
    h.width = 23;
    h.height = 19;
    h.className = 'rh';
    h.setAttribute('aria-hidden', 'true');
    h.getContext('2d').drawImage($('mHead'), 0, 0);
    n.prepend(h);
  }
  li.append(
    lbEl('b', '', pl),
    n,
    ic,
    lbEl('span', 'sr', ', Level ' + (z + 1) + ', ' + ZNM[z] + ', '),
    lbEl('span', 'p', fmt(sc)),
  );
  return li;
}
// the list and the line under the title: the player's place and how far to the next one, the
// place the record would reach (not sent, e.g. from before the name, with a name field), how far
// it is to the last place (the record then below the list), or why there is no list
function lbRender() {
  const rows = lbRows || [],
    pl = lbOthers().filter((r) => (Number(r.score) | 0) > best).length + 1,
    mi = rows.findIndex((r) => (Number(r.score) | 0) === best && lbMine(r)),
    scAt = (i) => Number(rows[i].score) | 0,
    me = (s) => [lbEl('b', '', s)];
  let line;
  if (lbRows) {
    lbL.textContent = '';
    rows.forEach((v, i) =>
      lbL.append(lbRow(String(i + 1), cleanNick(v.nick) || '–', lbZone(v), scAt(i), i === mi)),
    );
    for (let i = rows.length; i < TOP; i++) {
      const li = lbEl('li', 'free', '');
      li.append(lbEl('b', '', String(i + 1)), lbEl('span', 'n', 'noch frei'));
      lbL.append(li);
    }
    if (best && mi < 0 && pl > TOP) {
      lbL.append(lbEl('li', 'sep', '· · ·'));
      lbL.append(lbRow('–', nick || 'Du', Math.min(NZ - 1, Math.floor(bestD / ZLEN)), best, true));
    }
  } else if (lbErr && !lbL.querySelector('.n')) {
    // no list yet and none to load: five empty places
    lbL.textContent = '';
    for (let i = 0; i < TOP; i++) {
      const li = lbEl('li', 'free off', '');
      li.append(lbEl('b', '', String(i + 1)));
      lbL.append(li);
    }
  }
  if (lbErr && !lbRows) line = ['Gerade nicht erreichbar'];
  else if (!best) line = ['Noch kein Rekord – lauf los!'];
  else if (!lbRows) line = ['Dein Rekord ', ...me(fmt(best))];
  else if (mi === 0)
    line = [
      'Du bist auf ',
      ...me('Platz 1'),
      rows.length > 1 ? ' · ' + fmt(best - scAt(1)) + ' vor Platz 2' : '',
    ];
  else if (mi > 0)
    line = [
      'Du bist auf ',
      ...me('Platz ' + (mi + 1)),
      ' · noch ' + fmt(scAt(mi - 1) - best + 1) + ' bis Platz ' + mi,
    ];
  else if (pl > TOP)
    line = [
      'Dein Rekord ',
      ...me(fmt(best)),
      ' · noch ' + fmt(scAt(TOP - 1) - best + 1) + ' bis Platz ' + TOP,
    ];
  else line = ['Dein Rekord ', ...me(fmt(best)), ' · reicht für Platz ' + pl];
  lbS.replaceChildren(...line);
  // a record that would make the list but has no name yet: the name field right below it
  lbN.hidden = !(lbRows && best && !nick && mi < 0 && pl <= TOP);
}
async function lbLoad() {
  try {
    lbRows = await sbFetch(
      'rudi_runs?select=id,nick,score,zone,created_at&order=score.desc,created_at.asc&limit=' + TOP,
    );
    lbAt = Date.now();
    lbErr = false;
  } catch (e) {
    lbErr = true;
  }
  lbRender();
}
// reloads the list only when it is older than `age` ms (menu, return to the app)
function lbFresh(age) {
  if (Date.now() - lbAt > age) lbLoad();
}
// every round registers its run id with the database first (rudi_start), which notes the time:
// only rounds it knows reach the Top 5, checked against how long they ran (supabase/schema.sql).
// runOK: null while the call is under way, then true or false (offline, no connection)
let runId = '',
  runOK = null;
function lbStart() {
  const id = (runId = uuid());
  runOK = null;
  if (navigator.onLine === false) return (runOK = false);
  sbFetch('rpc/rudi_start', { p_player: PID, p_run: id }).then(
    () => id === runId && (runOK = true),
    () => id === runId && (runOK = false),
  );
}
// one entry per player: only a new record can change it. Would it make the Top 5?
// (unknown list: let the database decide; `best` is still the record before the round)
const lbFits = (sc) =>
  sc > best && (!lbRows || lbRows.length < TOP || sc > (Number(lbRows[TOP - 1].score) | 0));
// the player's own entry: by its id, else by the name it follows (another player may share it)
const lbMine = (r) => (lbId ? Number(r.id) === lbId : !!nick && cleanNick(r.nick) === nick);
// the others on the list: every entry but the player's own
const lbOthers = () => (lbRows || []).filter((r) => !lbMine(r));
// a list of names: "A", "A und B", "A, B und C"
const lbNames = (a) => (a.length > 1 ? a.slice(0, -1).join(', ') + ' und ' : '') + a[a.length - 1];
// below the game-over title: whom to overtake next, the next one above the player's best (this
// run or before), and how many points more than this run's it takes, as they stand right above
function lbGap(sc) {
  const base = Math.max(sc, best),
    up = lbOthers().filter((r) => (Number(r.score) | 0) >= base),
    t = up[up.length - 1];
  return t
    ? 'Noch ' +
        fmt((Number(t.score) | 0) - sc + 1) +
        ' Punkte, um ' +
        cleanNick(t.nick) +
        ' zu überholen'
    : '';
}
// the database names the reason of a refusal (e.g. "implausible"), see supabase/schema.sql
const lbCall = (p) =>
  sbFetch('rpc/rudi_run', {
    p_player: PID,
    p_nick: nick,
    p_score: p.sc,
    p_zone: p.zone,
    p_treats: p.treats,
    p_run: p.run,
  });
/* runs not sent yet (no name, offline) wait in rudiLbPend, best first, at most 5; the database
   forgets a start after 7 days (supabase/schema.sql), so older ones are dropped without a word */
const LB_KEEP = 6.5 * 864e5;
function lbPend() {
  const p = store.get('rudiLbPend', null);
  if (!p) return [];
  // up to 1.6.8 a single object without run id; up to 1.28.9 without the time it was queued
  return (Array.isArray(p) ? p : [p])
    .map((q) => ({ ...q, run: q.run || uuid(), at: q.at || Date.now() }))
    .filter((q) => Date.now() - q.at < LB_KEEP);
}
function lbQueue(sc, zone, treats) {
  if (!lbFits(sc) || runOK === false) return '';
  const q = lbPend(),
    run = runId;
  q.push({ sc, zone, treats, run, at: Date.now() });
  q.sort((a, b) => b.sc - a.sc);
  store.set('rudiLbPend', q.slice(0, 5));
  return run;
}
function lbDrop(run) {
  const q = lbPend().filter((p) => p.run !== run);
  store.set('rudiLbPend', q.length ? q : null);
}
// a new record that makes the Top 5 replaces the player's entry; sent only with a name. Below
// the game-over title: whom to overtake next, or why the run does not count. lbWas: the others
// ahead of the old record, to name whom the run overtook once the database confirms it
let lbWas = [];
function lbSubmit(sc, zone, treats) {
  ovRk.hidden = true;
  ovR.classList.remove('up');
  lbLast = lbQueue(sc, zone, treats);
  lbWas = lbOthers().filter((r) => (Number(r.score) | 0) >= best);
  ovR.textContent =
    lbFits(sc) && runOK === false
      ? 'Ohne Verbindung gestartet – zählt nicht für die Bestenliste'
      : lbGap(sc);
  lbRetry();
}
async function lbRetry() {
  if (lbBusy || !nick || navigator.onLine === false) return;
  lbBusy = true;
  let sent = false;
  for (let q = lbPend(); q.length; q = lbPend()) {
    const p = q[0];
    // keep a generated run id, so a resend after a lost answer is recognised
    store.set('rudiLbPend', q);
    try {
      const res = await lbCall(p);
      lbDrop(p.run);
      sent = true;
      lbM.textContent = '';
      if (res && Number(res.id) > 0) store.set('rudiLbId', (lbId = Number(res.id)));
      if (res && res.rank > 0 && res.rank <= TOP) {
        // the round that just ended: its place lands as a third number beside points and treats,
        // with a fanfare, a happy Rudi and whom it overtook (the overlay covers the banners);
        // runs sent later (offline, during a round) get a banner
        if (st === 'over' && p.run === lbLast) {
          const by = lbWas
            .filter((r) => (Number(r.score) | 0) < p.sc)
            .map((r) => cleanNick(r.nick));
          ovRk.firstChild.textContent = '#' + res.rank;
          ovRk.hidden = false;
          if (by.length) {
            ovR.textContent = 'Du hast ' + lbNames(by) + ' überholt!';
            ovR.classList.add('up');
          }
          heroMood('joy');
          sfx('top');
          buzz([30, 60, 30, 60, 80]);
        } else banner('Bestenliste', 'Platz ' + res.rank + ' mit ' + fmt(p.sc) + ' Punkten');
      }
    } catch (e) {
      if (e.message === 'too_fast') {
        await new Promise((f) => setTimeout(f, 3200));
        continue;
      }
      if (['implausible', 'invalid', 'no_start'].includes(e.message)) {
        // refused for good: never resend it
        lbDrop(p.run);
        lbM.textContent = 'Dieser Lauf wurde von der Bestenliste nicht angenommen.';
        continue;
      }
      lbM.textContent = 'Dein Lauf wird nachgereicht, sobald die Verbindung wieder steht.';
      break;
    }
  }
  lbBusy = false;
  if (sent) lbLoad();
}
addEventListener('online', lbRetry);
/* name prompt in game-over overlay: pend = a run for the Bestenliste is waiting for a name */
const ovR = $('ovR'),
  nf = $('nf'),
  nfI = $('nfI'),
  nfS = $('nfS'),
  ovRk = $('ovRk'),
  svNI = $('svNI'),
  svNM = $('svNM'),
  ovMh = $('ovMh');
let pend = false;
svNI.value = nick;
function nfShow() {
  nf.hidden = false;
  ovMh.hidden = ovM.hidden = ovC.hidden = true;
  if (matchMedia('(pointer:fine)').matches) nfI.focus({ preventScroll: true });
}
function nfDone() {
  nf.hidden = true;
  nfI.blur();
  ovMh.hidden = ovM.hidden = ovC.hidden = false;
  lock = Math.max(lock, performance.now() + 400);
  pend = false;
  lbRetry();
}
nf.addEventListener('pointerdown', (e) => e.stopPropagation());
// the player's entry follows the name. Asked for after the first run that makes the list, given
// below the list (a record from before) and changed in the menu under "Spielstand"
function setNick(v) {
  nick = svNI.value = v;
  store.set('rudiNick', v);
  cloudSave();
  lbRender();
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
}
nf.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = cleanNick(nfI.value);
  if (v) setNick(v);
  nfDone();
});
nfS.addEventListener('click', nfDone);
// the name fields under "Spielstand" and below the list (msg: where the answer shows)
function nickForm(f, inp, msg) {
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = cleanNick(inp.value);
    inp.blur();
    if (!v) return (msg.textContent = 'Bitte gib einen Namen ein.');
    if (v === nick) return (msg.textContent = 'So heißt du schon.');
    setNick(v);
    // renames the entry at once; offline, the next run sent takes the name along
    sbFetch('rpc/rudi_nick', { p_player: PID, p_nick: v }).then(lbLoad, () => {});
    lbRetry();
    msg.textContent = 'Gespeichert. In der Bestenliste stehst du jetzt als „' + v + '“.';
  });
}
nickForm($('svN'), svNI, svNM);
nickForm(lbN, $('lbNI'), lbM);
lbRender();
lbLoad();
lbRetry();
// back in the foreground: reload the list only when it is older than a minute
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) lbFresh(60000);
});
