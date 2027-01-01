/* State: one schema describes every module's defaults AND validates whatever is loaded or imported. */
(function () {
  'use strict';
  const S = window.Sunny;
  const KEY = 'sunny-planner-2027';
  const VERSION = 1;

  /* ---------- schema ---------- */
  const str = (d, max) => ({ k: 'str', d: d || '', max: max || 50000 });
  const img = () => ({ k: 'str', d: '', max: 3000000 });
  const num = (d) => ({ k: 'num', d: d === undefined ? null : d });
  const int = (d, lo, hi) => ({ k: 'int', d, lo, hi });
  const bool = () => ({ k: 'bool' });
  const one = (...opts) => ({ k: 'one', opts });
  const obj = (f) => ({ k: 'obj', f });
  const list = (of, make) => ({ k: 'list', of, make: make || (() => []) });
  const fixed = (of, n) => ({ k: 'fixed', of, n });
  const map = (of, re) => ({ k: 'map', of, re });

  const DATE = /^2027-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
  const ANYDATE = /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
  const MONTH = /^([0-9]|1[01])$/;
  const row = obj({ t: str(), d: bool() });
  const amount = obj({ n: str(), a: num() });
  const expense = obj({ n: str(), b: num(), s: num() });
  const times = (n, f) => Array.from({ length: n }, (_, i) => f(i));

  const T = {
    event: obj({ time: str(), text: str(), done: bool() }),
    todo: obj({ text: str(), done: bool(), priority: one('', 'low', 'medium', 'high') }),
    explore: obj({ text: str(), done: bool(), when: str() }),
    week: obj({ label: str(), notes: str(), goals: str(), days: fixed(fixed(row, 8), 7) }),
    wishlist: obj({ name: str(), items: list(obj({ t: str(), p: num() }), () => times(12, () => ({ t: '', p: null }))) }),
    habit: obj({ name: str(), days: map(bool(), ANYDATE) }),
    tile: obj({ t: str(), c: int(0, 0, 8) }),
    book: obj({ title: str(), author: str(), category: str(), pages: num(), status: one('to read', 'reading', 'finished'), rating: int(0, 0, 5), notes: str(), img: img(), color: int(0, 0, 7), slot: int(-1, -1, 53) }),
    movie: obj({ title: str(), date: str(), rating: int(0, 0, 5), notes: str(), img: img() }),
    cast: obj({ label: str(), name: str(), img: img() }),
    track: obj({ title: str(), artist: str(), link: str(), img: img() }),
    note: obj({ title: str(), body: str(), paper: one('grid', 'lined', 'dots', 'blank'), at: str() }),
    cornell: obj({ topic: str(), ideas: str(), notes: str(), summary: str(), at: str() }),
    blank: obj({ body: str(), paper: one('blank', 'lined', 'grid', 'dots'), at: str() })
  };
  const CAST = ['Top Dudes !', 'Queen Bees !', 'Power Squads', 'Wingmen / Wingwomen', 'Hero Vibes', 'Villain Squad', 'Laugh Masters', 'Emo Feels', 'Family Dynamics'];

  const SCHEMA = obj({
    settings: obj({ edition: one('auto', 'portrait', 'landscape'), scale: int(100, 90, 115), currency: one('plain', 'USD', 'IDR'), lang: one('', 'id', 'en'), toured: bool() }),
    profile: obj({ name: str('', 60), about: str('', 200), img: img() }),
    favorites: list(str('', 40), () => ['challenge']),
    days: map(obj({ events: list(T.event), note: str() }), DATE),
    months: map(obj({ notes: str(), overview: str(), todo: fixed(row, 8), goals: fixed(row, 8) }), MONTH),
    todo: list(T.todo),
    daily: map(obj({
      hours: map(str(), /^(0[1-9]|1\d|2[0-4])$/), affirmation: str(), water: fixed(bool(), 6), mood: one('', 'happy', 'laugh', 'calm', 'upset'),
      goal: str(), todo: fixed(row, 6), buy: fixed(row, 6), contact: fixed(row, 6), sort: fixed(row, 6), thoughts: str()
    }), DATE),
    weekly: list(T.week, () => times(3, () => ({}))),
    shopping: list(T.wishlist, () => times(3, () => ({}))),
    finances: map(obj({ income: fixed(amount, 3), priority: str(), fixed: fixed(expense, 9), extra: fixed(expense, 9), savings: fixed(amount, 6), debt: fixed(amount, 6) }), MONTH),
    overview: fixed(obj({ goals: str(), highlights: str(), notes: str() }), 12),
    habits: obj({ list: list(T.habit), notes: map(str(), /^20\d\d-\d\d(-\d\d)?$/) }),
    tracker: obj({ title: str(), cells: map(bool(), DATE), notes: fixed(str(), 31) }),
    challenge: obj({ title: str(), tiles: list(T.tile, () => times(30, () => ({}))) }),
    explore: list(T.explore),
    gratitude: map(obj({ today: str(), tomorrow: str() }), DATE),
    books: list(T.book),
    movies: list(T.movie, () => times(9, () => ({}))),
    cast: list(T.cast, () => CAST.map((label) => ({ label }))),
    playlist: obj({ title: str(), tracks: list(T.track, () => times(9, () => ({}))) }),
    notes: list(T.note, () => [{}]),
    cornell: list(T.cornell, () => [{}]),
    blank: list(T.blank, () => [{}])
  });

  /* Returns a value that always matches the schema: wrong types become defaults, unknown keys are dropped. */
  function conform(s, v) {
    switch (s.k) {
      case 'str': return typeof v === 'string' ? v.slice(0, s.max) : s.d;
      case 'num': return typeof v === 'number' && Number.isFinite(v) ? v : s.d;
      case 'int': return Number.isInteger(v) && v >= s.lo && v <= s.hi ? v : s.d;
      case 'bool': return v === true;
      case 'one': return s.opts.includes(v) ? v : s.opts[0];
      case 'obj': {
        const o = isObj(v) ? v : {}, out = {};
        for (const k of Object.keys(s.f)) out[k] = conform(s.f[k], own(o, k));
        return out;
      }
      case 'list': return (Array.isArray(v) ? v : s.make()).map((x) => conform(s.of, x));
      case 'fixed': return times(s.n, (i) => conform(s.of, Array.isArray(v) ? v[i] : undefined));
      case 'map': {
        const out = {};
        if (isObj(v)) for (const k of Object.keys(v)) if (s.re.test(k)) out[k] = conform(s.of, v[k]);
        return out;
      }
    }
  }
  const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
  const own = (o, k) => (Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined);

  /* Pages create map entries just by being viewed; drop the ones still at their defaults before writing. */
  function compact(s, v) {
    if (s.k === 'obj') { const out = {}; for (const k of Object.keys(s.f)) out[k] = compact(s.f[k], v[k]); return out; }
    if (s.k === 'list' || s.k === 'fixed') return v.map((x) => compact(s.of, x));
    if (s.k === 'map') {
      const out = {}, empty = JSON.stringify(compact(s.of, conform(s.of)));
      for (const k of Object.keys(v)) { const c = compact(s.of, v[k]); if (JSON.stringify(c) !== empty) out[k] = c; }
      return out;
    }
    return v;
  }

  /* ---------- migrations: MIGRATIONS[n] turns version n into n + 1 ---------- */
  const MIGRATIONS = {
    0: (data) => data // unversioned data: conform() fills in anything missing
  };
  class NewerVersion extends Error {}
  function migrate(raw) {
    if (!isObj(raw)) throw new Error('not a planner object');
    let v = Number.isInteger(raw.schemaVersion) && raw.schemaVersion >= 0 ? raw.schemaVersion : 0;
    if (v > VERSION) throw new NewerVersion('schemaVersion ' + v);
    let data = raw;
    for (; v < VERSION; v++) data = MIGRATIONS[v](data);
    return conform(SCHEMA, data);
  }
  const serialise = () => ({ schemaVersion: VERSION, savedAt: new Date().toISOString(), ...compact(SCHEMA, S.state) });

  /* ---------- load / save ---------- */
  let timer = null, blocked = false, rev = 0;
  const setStatus = (t, bad) => { const el = document.getElementById('save-status'); if (el) { el.dataset.t = t; el.textContent = S.t(t); el.classList.toggle('bad', !!bad); } };

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  S.load = function () {
    const raw = read();
    if (raw === null) { S.state = conform(SCHEMA); return null; }
    try {
      const parsed = JSON.parse(raw);
      S.state = migrate(parsed);
      if ((parsed.schemaVersion || 0) < VERSION) keep('before-v' + VERSION, raw);
      return null;
    } catch (e) {
      S.state = conform(SCHEMA);
      if (e instanceof NewerVersion) {
        blocked = true;
        return 'Your saved planner comes from a newer version of this app. It is untouched, and changes made here will not be saved. Reload to get the latest version.';
      }
      if (keep('unreadable', raw)) return `Your saved planner could not be read. The original text is kept in this browser under "${KEY}:unreadable".`;
      blocked = true;
      return 'Your saved planner could not be read. It is untouched, and changes made here will not be saved.';
    }
  };
  function keep(suffix, raw) { try { localStorage.setItem(`${KEY}:${suffix}`, raw); return true; } catch (e) { return false; } }

  S.flush = function () {
    clearTimeout(timer);
    if (timer === null) return true;
    timer = null;
    if (blocked) { setStatus('Not saving', true); return false; }
    try {
      localStorage.setItem(KEY, JSON.stringify(serialise()));
      setStatus('Saved');
      return true;
    } catch (e) {
      timer = undefined; // still unsaved: the next flush tries again
      setStatus('Not saved', true);
      S.toast('This browser\'s storage is full or blocked, so the last change is not saved. Remove some images, or export a backup now.', null, true);
      return false;
    }
  };
  S.save = function () {
    rev++;
    clearTimeout(timer);
    setStatus('Saving...');
    timer = setTimeout(S.flush, 300);
  };
  S.isDirty = () => timer !== null;

  /* Runs a destructive change and offers Undo until something else is edited. */
  S.undoable = function (msg, change) {
    const before = structuredClone(S.state);
    change();
    S.save();
    const at = rev;
    S.render();
    S.toast(msg, { label: 'Undo', run: () => {
      if (rev !== at) return S.toast('Too late to undo: the planner has changed since.');
      S.state = before; S.save(); S.applySettings(); S.render(); S.toast('Restored.');
    } });
  };

  // Another tab saved: take its version unless this tab has edits waiting.
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY || !e.newValue || S.isDirty() || blocked) return;
    try { S.state = migrate(JSON.parse(e.newValue)); S.applySettings(); if (!document.querySelector('dialog[open]')) S.render(); } catch (err) { /* keep ours */ }
  });
  window.addEventListener('pagehide', () => S.flush());
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') S.flush(); });

  /* ---------- record helpers ---------- */
  S.make = (type, init) => conform(T[type], init);
  S.entry = function (module, key) {
    const m = S.state[module];
    if (!own(m, key)) m[key] = conform(SCHEMA.f[module].of);
    return m[key];
  };
  S.resetModule = (keys) => { for (const k of keys) S.state[k] = conform(SCHEMA.f[k]); };
  S.resetAll = () => { const { settings, profile } = S.state; Object.assign((S.state = conform(SCHEMA)), { settings, profile }); };

  /* ---------- backup ---------- */
  S.exportJson = function () {
    const body = JSON.stringify({ app: KEY, exportedAt: new Date().toISOString(), schemaVersion: VERSION, data: serialise() }, null, 2);
    const a = S.h('a', { href: URL.createObjectURL(new Blob([body], { type: 'application/json' })), download: `sunny-planner-2027-backup-${S.iso(new Date())}.json` });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    S.toast('Backup downloaded.');
  };
  S.importJson = async function (file) {
    let next;
    try {
      const parsed = JSON.parse(await file.text());
      if (!isObj(parsed) || parsed.app !== KEY || !isObj(parsed.data)) return S.toast('That is not a Sunny Planner backup file. Nothing was changed.');
      next = migrate(parsed.data);
    } catch (e) {
      return S.toast(e instanceof NewerVersion ? 'That backup comes from a newer version of the planner. Nothing was changed.' : 'That file is not readable JSON. Nothing was changed.');
    }
    if (!(await S.confirm('Restore backup?', 'Everything currently in this planner will be replaced by the backup.', 'Replace'))) return;
    S.undoable('Backup restored.', () => { S.state = next; S.applySettings(); });
  };
})();
