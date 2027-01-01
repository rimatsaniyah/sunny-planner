/* Cover, menu, calendars, lists, routines, shopping, finances, year overview. */
(function () {
  'use strict';
  const S = window.Sunny, h = S.h, P = S.pages;
  const go = (route) => { location.hash = '#/' + route; };
  S.go = go;

  /* A blank row that joins its list on the first keystroke, so empty lines are writable like paper. */
  S.ghost = function (list, make, onadd) {
    const item = make();
    let live = false;
    return [item, () => { if (!live) { live = true; list.push(item); if (onadd) onadd(item); } }];
  };
  const removeFrom = (list, item) => { const i = list.indexOf(item); if (i >= 0) list.splice(i, 1); };
  S.removeFrom = removeFrom;

  S.monthPicker = (value, onpick, label) => S.select(S.MONTHS.map((m, i) => [i, m]), value, (v) => onpick(Number(v)), label || 'Month', 'pill-select');

  /* ---------- cover ---------- */
  P.cover = {
    name: 'Cover', keys: [], bare: true,
    render: () => h('section', { class: 'cover' },
      h('div', { class: 'cover-center' },
        h('button', { type: 'button', class: 'cover-owner', onclick: () => S.openProfile() }, S.state.profile.img ? S.avatar() : null, h('span', null, S.state.profile.name.trim() ? S.raw(S.state.profile.name.trim()) : 'Add your name')),
        h('span', { class: 'cover-rule' }), h('h1', null, 'Planner of 2027'),
        h('div', { class: 'button-row cover-buttons' }, S.btn('Open planner', () => go('menu'), { class: 'cover-open' }), S.btn(S.lang() === 'id' ? 'Cara pakai' : 'How to use', () => S.startTour(), { class: 'cover-open', icon: 'help' }))),
      S.footer())
  };

  /* ---------- menus ---------- */
  const card = (route) => {
    const [text, id] = [P[route.split('/')[0]].menu || P[route].name, route];
    return h('a', { class: 'taped', href: '#/' + id }, h('span', null, text.replace(' !', '\u202f!')));
  };
  const LANDSCAPE = ['month', 'todo', 'daily', 'weekly', 'shopping', 'finances', 'overview', 'notes'];
  const MORE = ['cover', 'year', 'favorites', 'habits', 'tracker', 'challenge', 'explore', 'gratitude', 'books', 'reviews', 'movies', 'cast', 'playlist', 'cornell', 'blank'];
  const PORTRAIT = ['year', 'todo', 'daily', 'habits', 'shopping', 'overview', 'challenge', 'explore', 'gratitude', 'tracker', 'books', 'reviews', 'movies', 'cast', 'playlist', 'notes', 'notelist', 'cornell', 'blank', 'month', 'weekly', 'finances'];
  S.ALL_PAGES = PORTRAIT;
  P.menu = {
    name: 'Main Menu', keys: [], tone: '#ab948c', paper: 'menu',
    render: () => S.layout.edition === 'landscape'
      ? h('div', { class: 'menu-spread' },
        h('div', { class: 'leaf dots' }, S.title('2027', '2027', { tag: 'h2', class: 'menu-year' }), h('nav', { class: 'cards cards-more', 'aria-label': 'More pages' }, MORE.map(card))),
        h('div', { class: 'leaf grid' }, S.title('menu', 'Main Menu'), h('nav', { class: 'cards cards-main', 'aria-label': 'Main pages' }, LANDSCAPE.map(card)), S.footer()))
      : [S.title('menu', 'Main Menu'), h('nav', { class: 'cards', 'aria-label': 'Pages' }, (S.layout.compact ? [...PORTRAIT, 'favorites'] : PORTRAIT).map(card)), S.footer()]
  };
  P.favorites = {
    name: 'Favorites', keys: ['favorites'], tone: '#edc366', paper: 'menu',
    render() {
      const list = S.state.favorites.filter((r) => P[r]);
      return [S.title('favorites', 'Favorites'),
        list.length ? h('nav', { class: 'cards', 'aria-label': 'Favorite pages' }, list.map(card)) : null,
        h('p', { class: 'hint center' }, list.length ? 'Tap the star at the top of any page to add or remove it here.' : 'No favorites yet. Open a page you use often and tap the star at the top.'),
        S.footer()];
    }
  };

  /* ---------- day pop-up, shared by both calendars ---------- */
  const eventsOf = (iso) => (S.state.days[iso] ? S.state.days[iso].events.filter((e) => e.text) : []);
  const hasDay = (iso) => eventsOf(iso).length > 0 || !!(S.state.days[iso] && S.state.days[iso].note);
  const byTime = (a, b) => (a.time || '99').localeCompare(b.time || '99');
  S.eventsOf = (iso) => eventsOf(iso).sort(byTime);

  S.openDay = function (iso) {
    const day = S.entry('days', iso);
    day.events = day.events.filter((e) => e.text).sort(byTime);
    const listEl = h('div', { class: 'day-events', 'data-lines': true });
    const addRow = (ev, onadd) => {
      const row = h('div', { class: 'day-event' }, S.check(ev, 'done', { label: 'Done' }),
        S.input(ev, 'time', { type: 'time', label: 'Time' }),
        S.line(ev, 'text', { label: 'Event', placeholder: onadd ? 'Add an event...' : '', on: () => { if (onadd) { onadd(); onadd = null; blank(); } } }),
        S.iconBtn('x', 'Delete event', () => { removeFrom(day.events, ev); S.save(); row.remove(); if (!listEl.children.length) blank(); }, 'ghosty'));
      listEl.append(row);
    };
    const blank = () => { const [ev, add] = S.ghost(day.events, () => S.make('event')); addRow(ev, add); };
    day.events.forEach((e) => addRow(e));
    blank();
    let next = null;
    const dlg = S.dialog(S.longDate(iso), [
      h('h3', null, 'Events'), listEl, h('h3', null, 'Notes'),
      S.area(day, 'note', { label: 'Notes for this day', rows: 4, placeholder: 'Anything to remember about this day' })
    ], {
      onclose: () => { if (next) go(next); else S.render(true); },
      actions: [S.btn('Open Daily Routine', () => { next = 'daily/' + iso; dlg.close(); }, { class: 'quiet' }), S.btn('Done', () => dlg.close())]
    });
  };
  const dayLabel = (iso) => { const n = eventsOf(iso).length; const extra = n ? `${n} event${n > 1 ? 's' : ''}` : hasDay(iso) ? 'has notes' : ''; return S.longDate(iso) + (extra && ', ' + S.t(extra)); };

  /* ---------- year calendar ---------- */
  P.year = {
    name: 'Year Calendar', keys: ['days'], tone: '#4e665c', paper: 'green',
    render() {
      const today = S.today();
      return [h('header', { class: 'torn-head' }, S.art('daisy-cluster', 'corner-l'), S.title('2027', '2027 Year Calendar'), S.art('daisy-big', 'corner-r')),
        h('div', { class: 'year-grid' }, S.MONTHS.map((name, m) => h('section', { class: 'mini-month' },
          h('h2', null, h('a', { href: `#/month/${m + 1}` }, name)),
          h('div', { class: 'mini-days' }, S.DAYS.map((d) => h('span', { class: 'dow', 'aria-hidden': 'true' }, d[0])),
            Array.from({ length: S.daysIn(m) }, (_, i) => {
              const d = new Date(S.YEAR, m, i + 1), iso = S.iso(d);
              return h('button', {
                type: 'button', class: [d.getDay() % 6 ? '' : 'weekend', hasDay(iso) ? 'marked' : '', iso === today ? 'today' : ''].join(' '),
                style: i === 0 ? { 'grid-column': d.getDay() + 1 } : null, 'aria-label': dayLabel(iso), onclick: () => S.openDay(iso)
              }, String(i + 1));
            }))))),
        S.footer()];
    }
  };

  /* ---------- monthly calendar ---------- */
  const checkRows = (rows, label) => h('div', { class: 'check-rows', 'data-lines': true }, rows.map((r, i) =>
    h('div', { class: 'check-row' }, S.check(r, 'd', { label: `${label} ${i + 1} done` }), S.line(r, 't', { label: `${label} ${i + 1}` }))));
  S.checkRows = checkRows;
  P.month = {
    name: 'Monthly Calendar', keys: ['months', 'days'], paper: 'green', tone: (p) => S.MONTH_TONES[(Number(p) || 1) - 1],
    param: (p) => (Number(p) >= 1 && Number(p) <= 12 ? String(Number(p)) : String(S.fromIso(S.startDate()).getMonth() + 1)),
    label: (p) => S.MONTHS[p - 1],
    render(param) {
      const m = Number(param) - 1, data = S.entry('months', String(m)), today = S.today();
      const first = new Date(S.YEAR, m, 1), start = S.addDays(first, -first.getDay());
      const cells = Array.from({ length: 42 }, (_, i) => {
        const d = S.addDays(start, i), iso = S.iso(d), out = d.getMonth() !== m, ev = S.eventsOf(iso);
        const cls = ['cal-day', out ? 'out' : '', d.getDay() % 6 ? '' : 'weekend', iso === today ? 'today' : '', hasDay(iso) ? 'marked' : ''].join(' ');
        return h('button', { type: 'button', class: cls, disabled: !S.inYear(iso), 'aria-label': dayLabel(iso), onclick: () => S.openDay(iso) },
          h('span', { class: 'num' }, String(d.getDate())),
          h('span', { class: 'chips' }, ev.slice(0, 3).map((e) => h('span', { class: 'chip' + (e.done ? ' done' : '') }, S.raw(e.text))), ev.length > 3 ? h('span', { class: 'more' }, `+${ev.length - 3} more`) : null,
            !ev.length && S.state.days[iso] && S.state.days[iso].note ? h('span', { class: 'chip note' }, S.raw(S.state.days[iso].note)) : null));
      });
      const calendar = h('div', { class: 'calendar' }, h('div', { class: 'cal-inner' },
        S.DAYS.map((d, i) => h('div', { class: 'cal-dow' + (i % 6 ? '' : ' weekend'), 'aria-hidden': 'true' }, h('span', { class: 'long' }, d), h('span', { class: 'mid' }, d.slice(0, 3)))), cells));
      const boxes = {
        notes: ['Notes', () => S.area(data, 'notes', { label: 'Month notes', rows: 4 })],
        todo: ['To Do', () => checkRows(data.todo, 'To do')],
        goals: ['Goals', () => checkRows(data.goals, 'Goal')],
        overview: ['Overview', () => S.area(data, 'overview', { label: 'Month overview', rows: 4 })]
      };
      const box = (k) => h('section', { class: `box box-${k}`, id: `box-${k}` }, h('h2', null, boxes[k][0]), boxes[k][1]());
      const items = Object.entries(boxes).map(([k, v]) => [k, v[0]]);

      if (S.layout.edition === 'landscape' && !S.layout.compact) {
        const pick = S.view.monthBox || 'notes';
        return h('div', { class: 'month-spread' }, calendar, h('div', { class: 'month-side' },
          h('div', { class: 'month-year' }, S.art('daisies-right', 'daisy-r'), S.lettering('2027', '2027'), S.art('daisies-left', 'daisy-l'), S.art('daisy-big', 'big')),
          S.title(String(m + 1), S.MONTHS[m], { variant: 'sticker', daisies: false }),
          S.segments(items, pick, (k) => { S.view.monthBox = k; S.render(true); }, 'Month sections'), box(pick), S.footer()));
      }
      return [h('header', { class: 'torn-head' }, S.art('daisy-cluster', 'corner-l'), S.title(String(m + 1), S.MONTHS[m]), S.art('daisy-big', 'corner-r')),
        h('nav', { class: 'quickbar', 'aria-label': 'Jump to section' }, items.map(([k, t]) => h('button', { type: 'button', onclick: () => document.getElementById('box-' + k).scrollIntoView({ behavior: 'smooth', block: 'center' }) }, t))),
        calendar, h('div', { class: 'month-boxes' }, box('notes'), box('todo'), box('goals'), box('overview')), S.footer()];
    }
  };

  /* ---------- to-do list and explore share the same pill rows ---------- */
  const PRIO = [['', 'Priority'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High']];
  const isOpen = (v) => v.show !== 'done' && v.prio === 'any';
  const addPill = (key) => () => {
    if (!isOpen(S.view[key])) { S.view[key] = { show: 'all', prio: 'any' }; S.render(); }
    let el = document.querySelector('.pill-row.is-blank textarea');
    if (!el) { S.render(true); el = document.querySelector('.pill-row.is-blank textarea'); } // every blank row has been used
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: 'center' });
  };
  function pillPage(cfg) {
    return function () {
      const v = (S.view[cfg.key] = S.view[cfg.key] || { show: 'all', prio: 'any' });
      const list = S.state[cfg.key] = S.state[cfg.key].filter((x) => x.text.trim() || x.done);
      const shown = list.filter((x) => (v.show === 'all' || (v.show === 'done') === x.done) && (v.prio === 'any' || x.priority === v.prio));
      const count = h('span', { class: 'count' });
      const recount = () => { const real = list.filter((x) => x.text.trim()); count.textContent = S.t(`${real.filter((x) => x.done).length} of ${real.length} done`); };
      recount();
      const rows = h('div', { class: 'pill-rows ' + cfg.key, 'data-lines': true });
      const addRow = (item, join) => {
        const row = h('div', { class: 'pill-row' + (item.done ? ' is-done' : '') });
        const touch = () => { if (join) { join(); join = null; row.classList.remove('is-blank'); } recount(); };
        if (join) row.classList.add('is-blank');
        const third = cfg.third(item, touch);
        row.append(S.check(item, 'done', { class: 'round', label: 'Done', on: () => { touch(); row.classList.toggle('is-done', item.done); } }),
          h('div', { class: 'pill' }, S.line(item, 'text', { label: cfg.itemLabel, on: touch }),
            S.iconBtn('x', 'Delete', () => S.undoable('Deleted.', () => removeFrom(S.state[cfg.key], item)), 'ghosty')),
          h('div', { class: 'pill pill-third' }, third));
        rows.append(row);
      };
      shown.forEach((x) => addRow(x));
      const open = isOpen(v);
      const pad = open ? Math.max(3, (S.layout.compact ? 8 : S.layout.edition === 'landscape' ? cfg.wide : 11) - shown.length) : 0;
      for (let i = 0; i < pad; i++) { const [item, join] = S.ghost(list, () => S.make(cfg.type)); addRow(item, join); }
      return [S.title(cfg.key, cfg.title, { variant: S.layout.edition === 'portrait' ? 'sticker' : 'shadow' }),
        h('div', { class: 'controls' }, S.segments([['all', 'All'], ['open', 'Open'], ['done', 'Done']], v.show, (x) => { v.show = x; S.render(); }, 'Show'),
          cfg.key === 'todo' ? S.select([['any', 'Any priority'], ...PRIO.slice(1)], v.prio, (x) => { v.prio = x; S.render(); }, 'Filter by priority', 'pill-select') : null, count),
        shown.length || pad ? rows : h('p', { class: 'hint center' }, 'Nothing here with this filter.'), S.footer()];
    };
  }
  P.todo = {
    name: 'To-Do List', menu: 'To Do List !', keys: ['todo'], tone: '#a25805', paper: 'torn', add: ['New to-do', addPill('todo')],
    render: pillPage({
      key: 'todo', type: 'todo', title: 'To-Do List!', itemLabel: 'To-do', wide: 24,
      third: (item, touch) => { const el = S.select(PRIO, item.priority, (x) => { item.priority = x; el.dataset.p = x; touch(); S.save(); }, 'Priority', 'prio'); el.dataset.p = item.priority; return el; }
    })
  };
  P.explore = {
    name: 'Explore Something New', menu: 'Explore New Things', keys: ['explore'], tone: '#89af75', paper: 'torn', add: ['New idea', addPill('explore')],
    render: pillPage({
      key: 'explore', type: 'explore', title: 'Explore Something New!', itemLabel: 'New thing to try', wide: 16,
      third: (item, touch) => S.line(item, 'when', { label: 'When or where', placeholder: 'When?', on: touch })
    })
  };

  /* ---------- daily routine ---------- */
  P.daily = {
    name: 'Daily Routine', keys: ['daily'], tone: '#869499', sticker: true, title: 'Daily Routine!',
    param: (p) => (S.inYear(p || '') ? p : S.view.day || S.startDate()),
    label: (p) => `Daily Routine, ${S.longDate(p)}`,
    render(iso) {
      S.view.day = iso;
      const d = S.fromIso(iso), day = S.entry('daily', iso);
      const step = (n) => { const x = S.iso(S.addDays(d, n)); return S.inYear(x) ? () => go('daily/' + x) : null; };
      const arrow = (n, icon, t) => { const f = step(n); return S.iconBtn(icon, t, f, '', !f); };
      const date = h('input', { type: 'date', value: iso, min: '2027-01-01', max: '2027-12-31', 'aria-label': 'Date', onchange: (e) => { if (S.inYear(e.target.value)) go('daily/' + e.target.value); else e.target.value = iso; } });
      const sunday = S.addDays(d, -d.getDay());
      const events = S.eventsOf(iso);
      const list = (k, t) => h('section', { class: 'dr-list dr-' + k }, h('h2', null, t), checkRows(day[k], t));
      const moods = h('div', { class: 'moods', role: 'radiogroup', 'aria-label': 'Mood' });
      const drawMood = () => moods.replaceChildren(...[['happy', 'Happy'], ['laugh', 'Laughing'], ['calm', 'Calm'], ['upset', 'Upset']].map(([k, t]) =>
        h('button', { type: 'button', role: 'radio', 'aria-checked': String(day.mood === k), 'aria-label': t, title: t, onclick: () => { day.mood = day.mood === k ? '' : k; drawMood(); S.save(); } }, h('span', { class: 'sq' }), S.icon(k))));
      drawMood();
      return [S.head('daily'), h('div', { class: 'daily' },
        h('section', { class: 'dr-date' }, h('h2', null, 'Date:'), h('div', { class: 'date-row' }, arrow(-1, 'prev', 'Previous day'), date, arrow(1, 'next', 'Next day')),
          h('div', { class: 'dow-pick', role: 'group', 'aria-label': 'Day of the week' }, S.DAYS.map((name, i) => {
            const x = S.iso(S.addDays(sunday, i));
            return h('button', { type: 'button', 'aria-pressed': String(i === d.getDay()), 'aria-label': name, disabled: !S.inYear(x), onclick: () => go('daily/' + x) }, name[0]);
          })),
          events.length ? h('ul', { class: 'today-events' }, events.map((e) => h('li', { class: e.done ? 'done' : '' }, e.time ? h('b', null, e.time + ' ') : null, S.raw(e.text)))) : null),
        h('section', { class: 'dr-hours', 'aria-label': 'Schedule', 'data-lines': true }, Array.from({ length: 24 }, (_, i) => {
          const k = String(i + 1).padStart(2, '0');
          if (!(k in day.hours)) day.hours[k] = '';
          return h('div', { class: 'hour' }, h('span', { class: 'time' }, k + ':00'), S.line(day.hours, k, { label: `${k}:00` }));
        })),
        h('section', { class: 'dr-water' }, h('h2', null, 'Water tracker:'), h('div', { class: 'water' }, day.water.map((_, i) => h('label', { class: 'glass' }, S.check(day.water, i, { label: `Glass ${i + 1}` }), S.icon('drop'))))),
        h('section', { class: 'dr-mood' }, h('h2', null, 'Mood:'), moods),
        h('section', { class: 'dr-goal' }, h('h2', null, 'Daily goal:'), S.area(day, 'goal', { label: 'Daily goal', rows: 3, class: 'boxed' })),
        h('section', { class: 'dr-aff' }, h('h2', null, 'Affirmation:'), S.area(day, 'affirmation', { label: 'Affirmation', rows: 4, class: 'ruled' })),
        list('todo', 'To do'), list('buy', 'To buy'), list('contact', 'To contact'), list('sort', 'To sort'),
        h('section', { class: 'dr-thoughts' }, h('h2', null, 'Thoughts:'), S.area(day, 'thoughts', { label: 'Thoughts', rows: 6, class: 'ruled' }))), S.footer()];
    }
  };

  /* ---------- weekly checklist ---------- */
  P.weekly = {
    name: 'Weekly Checklist', keys: ['weekly'], tone: '#c4d5db',
    render() {
      const weeks = S.state.weekly, one = S.layout.compact;
      const at = Math.min(S.view.week || 0, Math.max(0, weeks.length - 1));
      const add = () => { weeks.push(S.make('week')); S.view.week = weeks.length - 1; S.save(); S.render(true); };
      const week = (w, i) => h('section', { class: `week tone-${i % 3}`, 'aria-label': w.label || `Week ${i + 1}` },
        h('label', { class: 'week-tag' }, 'Week :', S.input(w, 'label', { label: 'Week' })),
        S.iconBtn('x', 'Delete this week', () => S.undoable('Week deleted.', () => removeFrom(S.state.weekly, w)), 'ghosty corner'),
        h('div', { class: 'week-grid' }, h('div', { class: 'week-free' }, h('h2', null, 'Notes'), S.area(w, 'notes', { label: 'Week notes', rows: 7, class: 'ruled' })),
          S.DAYS.map((d, j) => h('div', { class: 'week-day' }, h('h2', null, d), checkRows(w.days[j], d))),
          h('div', { class: 'week-free' }, h('h2', null, 'Goals'), S.area(w, 'goals', { label: 'Week goals', rows: 7, class: 'ruled' }))));
      return [S.title('weekly', 'Weekly Checklist'),
        h('div', { class: 'controls' }, one && weeks.length > 1 ? S.segments(weeks.map((w, i) => [i, `${i + 1}`]), at, (i) => { S.view.week = i; S.render(true); }, 'Week') : null, S.btn('Add week', add, { icon: 'plus' })),
        h('div', { class: 'weeks' }, one ? weeks.slice(at, at + 1).map((w) => week(w, at)) : weeks.map(week)), S.footer()];
    }
  };

  /* ---------- shopping ---------- */
  P.shopping = {
    name: 'Shopping Stuff', menu: 'Shopping Stuff !', keys: ['shopping'], tone: '#b3b5a4',
    render() {
      const lists = S.state.shopping, overall = h('output', null);
      const total = () => { overall.textContent = S.fmt(S.sum(lists.flatMap((l) => l.items), 'p'), true); };
      total();
      return [S.title('shopping', 'Shopping Stuff!'), h('div', { class: 'wishlists' }, lists.map((l, i) => {
        const out = h('output', null);
        const sum = () => { out.textContent = S.fmt(S.sum(l.items, 'p'), true); total(); };
        const rows = h('div', { class: 'wish-rows', 'data-lines': true });
        const addRow = (it) => rows.append(h('div', { class: 'wish-row' }, h('i', { class: 'coil', 'aria-hidden': 'true' }), S.line(it, 't', { label: 'Item' }), S.money(it, 'p', { label: 'Price', on: sum })));
        l.items.forEach(addRow); sum();
        return h('section', { class: 'wishlist', 'aria-label': l.name || `Wishlist ${i + 1}` },
          h('label', { class: 'wish-tag' }, 'Wishlist for :', S.input(l, 'name', { label: 'Wishlist for' })),
          S.iconBtn('x', 'Delete this wishlist', () => S.undoable('Wishlist deleted.', () => removeFrom(S.state.shopping, l)), 'ghosty corner'),
          h('div', { class: 'wish-page' }, h('div', { class: 'wish-cols', 'aria-hidden': 'true' }, h('span', null, 'Item'), h('span', null, 'Price')), rows,
            S.btn('Add line', () => { const it = { t: '', p: null }; l.items.push(it); addRow(it); S.save(); rows.lastElementChild.querySelector('textarea').focus(); }, { class: 'quiet tiny', icon: 'plus' })),
          h('div', { class: 'wish-total' }, 'Total :', out), S.art(i % 2 ? 'stem-single' : 'stem-double', 'stem'));
      })),
      h('div', { class: 'controls bottom' }, h('div', { class: 'grand' }, 'Overall total :', overall), S.btn('Add wishlist', () => { lists.push(S.make('wishlist')); S.save(); S.render(true); }, { icon: 'plus' })), S.footer()];
    }
  };

  /* ---------- finances ---------- */
  function financeBlock(m, onpick) {
    const f = S.entry('finances', String(m)), outs = [];
    const out = (fn, cls) => { const el = h('output', { class: cls }); outs.push(() => { const v = fn(); el.textContent = S.fmt(v, cls === 'net'); el.style.setProperty('--n', S.charWidth(el.textContent)); if (cls === 'net') el.classList.toggle('minus', v < 0); }); return el; };
    const refresh = () => outs.forEach((fn) => fn());
    const table = (cls, rows, name, cols, totalLabel) => h('section', { class: `fin fin-${cls} cols-${cols.length}` },
      h('div', { class: 'fin-head' }, h('h3', null, name), cols.map(([, t]) => h('span', null, t))),
      h('div', { class: 'fin-body', 'data-lines': true }, rows.map((r, i) => h('div', { class: 'fin-row' }, S.line(r, 'n', { label: `${name} ${i + 1}` }), cols.map(([k, t]) => S.money(r, k, { label: `${name} ${i + 1}, ${t}`, on: refresh })))),
        h('div', { class: 'fin-row fin-total' }, h('span', null, totalLabel), cols.map(([k]) => out(() => S.sum(rows, k))))));
    const cents = (k) => S.sum([{ v: S.sum(f.fixed, k) }, { v: S.sum(f.extra, k) }], 'v');
    const budget = () => cents('b'), spent = () => cents('s');
    const el = h('section', { class: 'fin-block', 'aria-label': S.MONTHS[m] },
      h('label', { class: 'fin-month' }, 'Month:', S.monthPicker(m, onpick)),
      h('div', { class: 'fin-grid' },
        table('income', f.income, 'Income sources', [['a', 'Amount']], 'Total:'),
        h('section', { class: 'fin fin-prio' }, h('div', { class: 'fin-head' }, h('h3', null, 'Prioritize things to buy/pay')), h('div', { class: 'fin-body' }, S.area(f, 'priority', { label: 'Prioritize things to buy or pay', rows: 5 }))),
        table('fixed', f.fixed, 'Fixed expenses', [['b', 'Budget'], ['s', 'Spent']], 'Total:'),
        table('extra', f.extra, 'Additional expenses', [['b', 'Budget'], ['s', 'Spent']], 'Total:'),
        table('savings', f.savings, 'Savings', [['a', 'Amount']], 'Total savings:'),
        table('debt', f.debt, 'Debt', [['a', 'Paid']], 'Total paid:')),
      h('div', { class: 'fin-net' }, h('span', null, 'Total budget ', out(budget)), h('b', null, '\u2212'), h('span', null, 'Total spent ', out(spent)), h('b', null, '='), out(() => S.sum([{ v: budget() }, { v: -spent() }], 'v'), 'net')));
    refresh();
    return el;
  }
  P.finances = {
    name: 'Monthly Finances', keys: ['finances'], tone: '#d8c4bd',
    param: (p) => (Number(p) >= 1 && Number(p) <= 12 ? String(Number(p)) : String(S.view.fin || S.fromIso(S.startDate()).getMonth() + 1)),
    render(param) {
      S.view.fin = Number(param);
      const two = S.layout.edition === 'landscape' && !S.layout.compact;
      const a = Number(param) - 1, b = S.view.finB != null && S.view.finB !== a ? S.view.finB : (a + 1) % 12;
      const step = (n) => { S.view.finB = null; go('finances/' + (((a + n + 12) % 12) + 1)); };
      return [S.title('finances', 'Monthly Finances'),
        h('div', { class: 'controls' }, S.btn('Previous', () => step(two ? -2 : -1), { icon: 'prev', class: 'quiet' }), S.btn('Next', () => step(two ? 2 : 1), { icon: 'next', class: 'quiet flip-icon' }),
          S.select([['plain', '1,234.50'], ['USD', '$ dollar'], ['IDR', 'Rp rupiah']], S.state.settings.currency, (v) => { S.state.settings.currency = v; S.save(); S.render(true); }, 'Number format', 'pill-select')),
        h('div', { class: 'fin-blocks' + (two ? ' two' : '') }, financeBlock(a, (m) => go('finances/' + (m + 1))), two ? financeBlock(b, (m) => { S.view.finB = m; S.render(true); }) : null), S.footer()];
    }
  };

  /* ---------- year overview ---------- */
  P.overview = {
    name: 'Year Overview', keys: ['overview'], tone: '#cdcac9',
    render: () => [S.title('overview', 'Year Overview'), h('div', { class: 'overview' }, S.MONTHS.map((name, m) => {
      const o = S.state.overview[m];
      return h('section', { class: 'ov-card', style: { '--tone': S.MONTH_TONES[m], '--ink': S.LIGHT_INK.includes(m) ? '#fbf3e2' : '#483a00' } }, h('h2', null, h('a', { href: `#/month/${m + 1}` }, name)),
        h('div', { class: 'ov-body' }, [['goals', 'Goals'], ['highlights', 'Highlights'], ['notes', 'Notes']].map(([k, t]) => h('label', null, h('span', null, t), S.area(o, k, { rows: 2, label: `${name} ${t.toLowerCase()}` })))));
    })), S.footer()]
  };
})();
