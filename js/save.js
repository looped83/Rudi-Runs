/*
 * Rudi Runs – cloud save: progress (treats, records, outfit, missions, name) is backed up in
 * Supabase under a private 12-character code (8 until December 2026; those stay valid). Entering
 * the code after a reinstall or on another
 * device restores it, together with the player id of the leaderboard (supabase/schema.sql).
 */
'use strict';
const CODE_AB = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no I, L, O, 0, 1: easy to copy by hand
// 31^12 codes: far too many to guess at the 30 wrong tries a minute the database allows
// (supabase/schema.sql). Never starting with RUDI, so a code typed without "RUDI-" is never cut
const CODE_RE = /^[A-Z2-9]{8}(?:[A-Z2-9]{4})?$/;
let saveCode = String(store.get('rudiCode', '') || '');
if (!CODE_RE.test(saveCode)) {
  do {
    saveCode = '';
    while (saveCode.length < 12)
      for (const b of crypto.getRandomValues(new Uint8Array(16)))
        if (b < 248 && saveCode.length < 12) saveCode += CODE_AB[b % 31];
  } while (saveCode.startsWith('RUDI'));
  store.set('rudiCode', saveCode);
}
const fmtCode = (c) => 'RUDI-' + c.match(/.{4}/g).join('-');
const svM = $('svM'),
  svS = $('svS');
$('svC').textContent = fmtCode(saveCode);
// below the code: when the progress was last saved, or why not (err: the last attempt's error)
const SAVE_ERR = {
  offline: 'keine Verbindung, kommt automatisch nach',
  busy: 'gerade viel los, neuer Versuch in ein paar Minuten',
  full: 'der Speicher ist voll',
  forbidden: 'dieser Code gehört zu einem anderen Spielstand',
};
function saveState(err) {
  const at = +store.get('rudiSavedAt', 0),
    d = new Date(at),
    day = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(at).setHours(0, 0, 0, 0)) / 864e5),
    when = at
      ? 'Zuletzt gesichert: ' +
        (day === 0 ? 'heute' : day === 1 ? 'gestern' : d.toLocaleDateString('de-DE')) +
        ', ' +
        d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) +
        '.'
      : // saved before this line existed, but not when
        store.get('rudiSaved', '')
        ? 'Gesichert.'
        : '';
  svS.textContent = err
    ? 'Nicht gesichert: ' +
      (SAVE_ERR[err] || 'gerade keine Verbindung, neuer Versuch gleich') +
      '. ' +
      when
    : when ||
      (bank || best ? 'Wird gleich gesichert.' : 'Gesichert wird nach deiner ersten Runde.');
}
saveState();

// v 2: the medal flag md, sent only once earned, so the database (which keeps the keys a save
// leaves out) never loses it; a v 1 save earned it with every mission there was (medFrom)
const saveData = () =>
  JSON.stringify({
    v: 2,
    bank,
    best,
    bestD,
    fit,
    mis: act,
    mb: mBest,
    mg: mGot,
    ...(medal && { md: 1 }),
    nick,
  });
let saveT = 0;
// called after every change worth keeping; sends at most once per change, a moment later
function cloudSave(wait = 1500) {
  clearTimeout(saveT);
  saveT = setTimeout(async () => {
    const d = saveData();
    if ((!bank && !best) || d === store.get('rudiSaved', '')) return;
    // offline: the 'online' event below sends it
    if (navigator.onLine === false) return saveState('offline');
    try {
      const r = await sbFetch('rpc/rudi_save', {
        p_player: PID,
        p_code: saveCode,
        p_data: JSON.parse(d),
      });
      store.set('rudiSaved', d);
      store.set('rudiSavedAt', Date.now());
      saveState();
      cloudTake(r);
    } catch (e) {
      const m = e.message;
      saveState(m);
      // full and forbidden stay until something changes; anything else is tried again
      if (m === 'too_fast') cloudSave(4000);
      else if (m === 'busy') cloudSave(5 * 6e4);
      else if (m !== 'full' && m !== 'forbidden') cloudSave(6e4);
    }
  }, wait);
}
addEventListener('online', () => cloudSave());
// the database keeps the higher progress of every device on this code (supabase/schema.sql) and
// answers with it: take over treats, records, mission best values and badges another device
// reached. Not during a round (records and the flag must not move mid-run): the next save brings it
function cloudTake(r) {
  if (!r || typeof r !== 'object' || (st !== 'start' && st !== 'over')) return;
  // a change made while the save was on its way (a name entered, an outfit chosen) is not in the
  // database yet: then nothing counts as saved, and the save that change asked for sends it all
  const before = saveData(),
    sent = before === store.get('rudiSaved', ''),
    n = (v) => Math.max(0, Math.floor(+v) || 0);
  if (n(r.bank) > bank) store.set('rudiBank', (bank = n(r.bank)));
  if (n(r.best) > best) {
    store.set('rudiBest', (best = n(r.best)));
    hi.textContent = 'REKORD ' + fmt(best);
    $('stB').textContent = fmt(best);
  }
  if (n(r.bestD) > bestD) store.set('rudiBestD', (bestD = n(r.bestD)));
  if (r.mb && typeof r.mb === 'object')
    for (const id of act)
      if (n(r.mb[id]) > (mBest[id] | 0)) store.set('rudiMisB', ((mBest[id] = n(r.mb[id])), mBest));
  const g = misGot([...mGot, ...(Array.isArray(r.mg) ? r.mg : [])]);
  if (g.length > mGot.length) store.set('rudiMisG', (mGot = g));
  if (!medal && (r.md === 1 || medFrom(mGot, r.v !== 2))) store.set('rudiMed', (medal = true));
  // taken over: the next save sends it back only if something changes again
  const d = saveData();
  if (sent) store.set('rudiSaved', d);
  if (d !== before) renderFits();
}

$('svCp').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(fmtCode(saveCode));
    svM.textContent = 'Code kopiert.';
  } catch (e) {
    svM.textContent = 'Kopieren ging nicht – bitte abschreiben.';
  }
});
$('svF').addEventListener('submit', async (e) => {
  e.preventDefault();
  let c = $('svI')
    .value.toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
  // the "RUDI" in front belongs to the format, not to the code
  if (c.length === 12 || c.length === 16) c = c.replace(/^RUDI/, '');
  if (!CODE_RE.test(c))
    return (svM.textContent =
      'Der Code hat die Form RUDI-XXXX-XXXX-XXXX (ältere: RUDI-XXXX-XXXX).');
  if (c === saveCode) return (svM.textContent = 'Das ist schon dein Code.');
  svM.textContent = 'Lädt …';
  let d;
  try {
    d = await sbFetch('rpc/rudi_load', { p_code: c });
  } catch (er) {
    // the database refuses codes for a minute when too many wrong ones came in (guessing)
    return (svM.textContent =
      er.message === 'too_fast'
        ? 'Gerade zu viele Versuche – bitte in einer Minute nochmal.'
        : 'Gerade keine Verbindung – versuch es gleich nochmal.');
  }
  if (!d || !/^[0-9a-f-]{36}$/.test(d.pid)) return (svM.textContent = 'Diesen Code gibt es nicht.');
  const n = Math.max(bank, Number(d.bank) | 0);
  if (!confirm('Spielstand mit ' + fmt(n) + ' Leckerlis laden?')) {
    svM.textContent = '';
    return;
  }
  // keep whatever is higher; the restored device takes over code, player id and name.
  // Outfit and missions are checked again on start (js/game/hud.js).
  store.set('rudiBank', n);
  store.set('rudiBest', Math.max(best, Number(d.best) | 0));
  store.set('rudiBestD', Math.max(bestD, Number(d.bestD) | 0));
  if (typeof d.fit === 'string') store.set('rudiFit', d.fit);
  if (Array.isArray(d.mis)) store.set('rudiMis', d.mis);
  if (d.mb && typeof d.mb === 'object' && !Array.isArray(d.mb)) store.set('rudiMisB', d.mb);
  // badges and medal from both devices
  const g = misGot([...mGot, ...(Array.isArray(d.mg) ? d.mg : [])]);
  store.set('rudiMisG', g);
  if (medal || d.md === 1 || medFrom(g, d.v !== 2)) store.set('rudiMed', true);
  if (typeof d.nick === 'string' && d.nick) store.set('rudiNick', cleanNick(d.nick));
  store.set('rudiPid', d.pid);
  store.set('rudiCode', c);
  store.set('rudiSaved', null);
  store.set('rudiSavedAt', null);
  // runs still waiting were started under this device's old player id: the database would refuse
  // them under the restored one
  store.set('rudiLbPend', null);
  // the restored player's entry is found by its name until its next record
  store.set('rudiLbId', null);
  location.reload();
});
// privacy: deletes everything stored for this player, in the database and on this device (records,
// treats, outfit, name, player id, save code); settings such as sound and frame rate stay
$('prD').addEventListener('click', async () => {
  const prM = $('prM');
  if (
    !confirm(
      'Deine Einträge in der Bestenliste und dein Spielstand werden gelöscht, auch auf diesem Gerät. Fortfahren?',
    )
  )
    return;
  clearTimeout(saveT);
  prM.textContent = 'Wird gelöscht …';
  try {
    // with a cloud save, the database also asks for its code
    await sbFetch('rpc/rudi_forget', { p_player: PID, p_code: saveCode });
  } catch (e) {
    return (prM.textContent =
      e.message === 'forbidden'
        ? 'Löschen ging nicht: Dein Spielstand ist unter einem anderen Code gesichert.'
        : 'Gerade keine Verbindung – versuch es gleich nochmal.');
  }
  for (const k of [
    'Bank',
    'Best',
    'BestD',
    'Fit',
    'FitSeen',
    'Mis',
    'MisB',
    'MisG',
    'Med',
    'Nick',
    'Pid',
    'Code',
    'Saved',
    'SavedAt',
    'LbPend',
    'LbId',
    'Open',
  ])
    try {
      localStorage.removeItem('rudi' + k);
    } catch (e) {}
  location.reload();
});
cloudSave(3000);
