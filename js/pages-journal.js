/* Trackers, challenge, gratitude, books, movies, cast, playlist, notes. */
(function () {
  'use strict';
  const S = window.Sunny, h = S.h, P = S.pages;
  const del = (msg, key, item, cls) => S.iconBtn('x', 'Delete', () => S.undoable(msg, () => {
    const list = key.split('.').reduce((o, k) => o[k], S.state); S.removeFrom(list, item);
  }), 'ghosty ' + (cls || 'corner'));

  /* ---------- habit tracker: one set of dated ticks, seen by week or by month ---------- */
  P.habits = {
    name: 'Habit Tracker', menu: 'Weekly Habit Tracker', keys: ['habits'], tone: '#73a08f', sticker: true, title: 'Habit Tracker!',
    render() {
      const H = S.state.habits;
      H.list = H.list.filter((x) => x.name.trim() || Object.values(x.days).some(Boolean));
      const v = (S.view.habits = S.view.habits || { mode: 'week', day: S.startDate() });
      const base = S.fromIso(v.day), week = v.mode === 'week';
      const mon = S.monday(base), month = base.getMonth();
      const days = week ? Array.from({ length: 7 }, (_, i) => S.addDays(mon, i)) : Array.from({ length: S.daysIn(month) }, (_, i) => new Date(S.YEAR, month, i + 1));
      const isos = days.map(S.iso), short = (d) => S.DAYS[d.getDay()].slice(0, 3);
      const move = (n) => {
        const d = week ? S.addDays(mon, n * 7) : new Date(S.YEAR, month + n, 1);
        const last = week ? S.addDays(d, 6) : d;
        if (last < new Date(S.YEAR, 0, 1) || d > new Date(S.YEAR, 11, 31)) return;
        // The first week of 2027 starts in December 2026; keep the anchor day inside the year.
        v.day = S.iso(d.getFullYear() < S.YEAR ? new Date(S.YEAR, 0, 1) : d); S.render(true);
      };
      const foot = isos.map(() => h('td', { class: 'sum' })), grand = h('td', { class: 'sum' });
      const totals = [];
      const recount = () => {
        totals.forEach(([x, el]) => { el.textContent = `${isos.filter((k) => x.days[k]).length}/${isos.length}`; });
        let all = 0;
        isos.forEach((k, i) => { const n = H.list.filter((x) => x.days[k]).length; all += n; foot[i].textContent = n || ''; });
        grand.textContent = String(all);
      };
      const row = (x, join) => {
        const total = h('td', { class: 'total' });
        totals.push([x, total]);
        const touch = () => { if (join) { join(); join = null; } recount(); };
        return h('tr', null, h('th', { scope: 'row' }, h('div', { class: 'habit-name' }, S.line(x, 'name', { label: 'Habit', on: touch }), join ? null : del('Habit deleted.', 'habits.list', x, ''))),
          isos.map((k, i) => h('td', { class: 'tick' }, S.check(x.days, k, { class: 'round', label: `${short(days[i])} ${days[i].getDate()}`, on: touch }), week ? h('span', { class: 'under', 'aria-hidden': 'true' }, short(days[i])[0]) : null)), total);
      };
      const rows = H.list.map((x) => row(x));
      for (let i = 0; i < Math.max(2, (S.layout.compact ? 5 : 12) - H.list.length); i++) { const [x, join] = S.ghost(H.list, () => S.make('habit')); rows.push(row(x, join)); }
      recount();
      const noteKey = week ? S.iso(mon) : isos[0].slice(0, 7);
      if (!(noteKey in H.notes)) H.notes[noteKey] = '';
      const range = week ? `${mon.getDate()} ${S.MONTHS[mon.getMonth()].slice(0, 3)} - ${days[6].getDate()} ${S.MONTHS[days[6].getMonth()].slice(0, 3)}` : S.MONTHS[month];
      return [S.head('habits'), h('div', { class: 'controls' }, S.segments([['week', 'Weekly'], ['month', 'Monthly']], v.mode, (m) => { v.mode = m; S.render(true); }, 'View'),
        h('div', { class: 'week-of' }, S.iconBtn('prev', 'Earlier', () => move(-1)), h('strong', null, week ? 'Week of : ' : 'Month : ', h('span', null, range)), S.iconBtn('next', 'Later', () => move(1)))),
      h('div', { class: 'table-scroll', tabindex: week ? null : '0' }, h('table', { class: 'habit-table by-' + v.mode },
        h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Habit'), days.map((d) => h('th', { scope: 'col' }, week ? short(d) : String(d.getDate()))), h('th', { scope: 'col' }, 'Total'))),
        h('tbody', { 'data-lines': true }, rows), h('tfoot', null, h('tr', null, h('th', { scope: 'row' }, 'Daily total'), foot, grand)))),
      h('section', { class: 'notes-strip' }, h('h2', null, 'Notes'), S.area(H.notes, noteKey, { label: 'Habit notes', rows: 3, class: 'ruled' })), S.footer()];
    }
  };

  /* ---------- daily tracker: 31 days x 12 months ---------- */
  P.tracker = {
    name: 'Daily Tracker', keys: ['tracker'], tone: '#afc2a6', sticker: true, title: 'Daily Tracker',
    render() {
      const T = S.state.tracker, today = S.today();
      const key = (m, d) => `2027-${String(m + 1).padStart(2, '0')}-${String(d + 1).padStart(2, '0')}`;
      const rowTotals = [], colTotals = S.MONTHS.map(() => h('td', { class: 'total' })), all = h('td', { class: 'total' });
      const range = (n) => Array.from({ length: n }, (_, i) => i);
      const recount = () => {
        const on = (m, d) => (T.cells[key(m, d)] ? 1 : 0);
        let sum = 0;
        rowTotals.forEach((el, d) => { const n = range(12).reduce((t, m) => t + on(m, d), 0); el.textContent = n || ''; });
        colTotals.forEach((el, m) => { const n = range(31).reduce((t, d) => t + on(m, d), 0); sum += n; el.textContent = n || ''; });
        all.textContent = String(sum);
      };
      const body = range(31).map((d) => {
        const total = h('td', { class: 'total' }); rowTotals.push(total);
        return h('tr', null, h('th', { scope: 'row' }, String(d + 1)), range(12).map((m) => (d < S.daysIn(m)
          ? h('td', { class: 'tick' + (key(m, d) === today ? ' today' : '') }, S.check(T.cells, key(m, d), { class: 'cell', label: `${d + 1} ${S.MONTHS[m]}`, on: recount }))
          : h('td', { class: 'void' }))), total, h('td', { class: 'note' }, S.line(T.notes, d, { label: `Note, day ${d + 1}` })));
      });
      recount();
      return [S.head('tracker'), h('label', { class: 'write-in' }, 'Tracking :', S.input(T, 'title', { label: 'What are you tracking?', placeholder: 'e.g. read before bed' })),
        h('div', { class: 'table-scroll', tabindex: '0' }, h('table', { class: 'day-table' },
          h('thead', null, h('tr', null, h('th', null, h('span', { class: 'sr-only' }, 'Day')), S.MONTHS.map((m) => h('th', { scope: 'col', 'aria-label': m }, m[0])), h('th', { scope: 'col' }, 'Total'), h('th', { scope: 'col' }, 'Note'))),
          h('tbody', { 'data-lines': true }, body), h('tfoot', null, h('tr', null, h('th', { scope: 'row' }, '\u03a3'), colTotals, all, h('td', null))))), S.footer()];
    }
  };

  /* ---------- challenge ---------- */
  const TILE_COLORS = [['Green', '#89af75'], ['Sage', '#afc2a6'], ['Mustard', '#edc366'], ['Terracotta', '#cf7f3a'], ['Blush', '#f0b3ae'], ['Sky', '#a9cad6'], ['Lilac', '#cdb9e6'], ['Sand', '#dbbf81']];
  P.challenge = {
    name: 'Challenge', menu: 'Challenge !', keys: ['challenge'], tone: '#ab7334',
    render() {
      const C = S.state.challenge, count = h('span', { class: 'count' });
      const recount = () => { count.textContent = S.t(`${C.tiles.filter((t) => t.c).length} of ${C.tiles.length} done`); };
      recount();
      const brush = () => S.view.brush || 1;
      const palette = h('div', { class: 'palette', role: 'radiogroup', 'aria-label': 'Tile color' });
      const drawPalette = () => palette.replaceChildren(...TILE_COLORS.map(([n, c], i) => h('button', { type: 'button', role: 'radio', 'aria-checked': String(brush() === i + 1), 'aria-label': n, title: n, style: { '--c': c }, onclick: () => { S.view.brush = i + 1; drawPalette(); } })));
      drawPalette();
      const tile = (t, i) => {
        const btn = h('button', { type: 'button', class: 'tile-check', onclick: () => { t.c = t.c === brush() ? 0 : brush(); draw(); recount(); S.save(); } }, h('span', null, String(i + 1)), S.icon('check'));
        const el = h('div', { class: 'tile' }, btn, S.line(t, 't', { label: `Tile ${i + 1} text` }));
        const draw = () => { el.classList.toggle('on', !!t.c); el.style.setProperty('--c', t.c ? TILE_COLORS[t.c - 1][1] : 'transparent'); btn.setAttribute('aria-label', S.t(`Tile ${i + 1}, ${t.c ? 'done' : 'not done'}`)); btn.setAttribute('aria-pressed', String(!!t.c)); };
        draw();
        return el;
      };
      return [h('header', { class: 'challenge-head' }, S.input(C, 'title', { label: 'Challenge name', placeholder: '30-day...' }), S.title('challenge', 'Challenge!')),
        h('div', { class: 'controls' }, palette, count),
        h('div', { class: 'tiles', 'data-lines': true }, C.tiles.map(tile)),
        h('div', { class: 'controls bottom' }, S.btn('Add 5 tiles', () => { for (let i = 0; i < 5; i++) C.tiles.push(S.make('tile')); S.save(); S.render(true); }, { icon: 'plus' }),
          C.tiles.length > 5 ? S.btn('Remove last 5', () => S.undoable('Five tiles removed.', () => S.state.challenge.tiles.splice(-5)), { class: 'quiet' }) : null), S.footer()];
    }
  };

  /* ---------- gratitude ---------- */
  P.gratitude = {
    name: 'Gratitude Log', keys: ['gratitude'], tone: '#d8c4bd', sticker: true, title: 'Gratitude Log',
    render() {
      const m = S.view.gMonth == null ? S.fromIso(S.startDate()).getMonth() : S.view.gMonth;
      const pick = (x) => { S.view.gMonth = (x + 12) % 12; S.render(true); };
      return [S.head('gratitude'), h('div', { class: 'controls' }, S.iconBtn('prev', 'Previous month', () => pick(m - 1)), S.monthPicker(m, pick), S.iconBtn('next', 'Next month', () => pick(m + 1))),
        h('table', { class: 'gratitude' }, h('thead', null, h('tr', null, h('th', null, h('span', { class: 'sr-only' }, 'Day')), h('th', { scope: 'col' }, 'Things I\'m grateful for today'), h('th', { scope: 'col' }, 'Tomorrow, I look forward to'))),
          h('tbody', { 'data-lines': true }, Array.from({ length: S.daysIn(m) }, (_, i) => {
            const e = S.entry('gratitude', `2027-${String(m + 1).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}`);
            const ph = S.layout.compact;
            return h('tr', null, h('th', { scope: 'row' }, String(i + 1)), h('td', null, S.line(e, 'today', { label: `Day ${i + 1}, grateful for`, placeholder: ph ? 'Grateful for...' : '' })), h('td', null, S.line(e, 'tomorrow', { label: `Day ${i + 1}, look forward to`, placeholder: ph ? 'Tomorrow, I look forward to...' : '' })));
          }))), S.footer()];
    }
  };

  /* ---------- books: the bookshelf line art is the picker, quads below trace each spine ---------- */
  const lower = (q, dy) => q.map((n, i) => (i % 2 ? n + dy : n));
  const SHELF_A = [[542, 92, 915, 95, 915, 168, 542, 168], [524, 170, 935, 172, 935, 250, 530, 258], [608, 258, 1150, 255, 1145, 352, 610, 355], [575, 358, 1120, 358, 1120, 450, 575, 446], [1352, 87, 1458, 83, 1464, 458, 1352, 455], [1460, 42, 1530, 43, 1528, 458, 1465, 460], [1542, 60, 1622, 65, 1625, 458, 1537, 460], [1624, 112, 1706, 115, 1698, 455, 1628, 458]];
  const SHELF_B = [[52, 725, 120, 722, 118, 1045, 57, 1045], [120, 652, 204, 652, 206, 1045, 120, 1045], [206, 675, 314, 672, 317, 1043, 206, 1045], [555, 733, 610, 795, 380, 1038, 318, 968], [678, 676, 736, 708, 565, 1048, 500, 1012], [722, 735, 800, 775, 670, 1057, 585, 1008], [807, 672, 860, 674, 848, 1060, 796, 1058], [862, 740, 935, 740, 938, 1058, 850, 1060], [935, 708, 1020, 706, 1022, 1057, 938, 1058], [1052, 970, 1440, 968, 1445, 1064, 1055, 1060], [1447, 657, 1505, 660, 1513, 1066, 1447, 1066], [1512, 640, 1588, 640, 1585, 1066, 1515, 1066], [1592, 782, 1692, 768, 1733, 1040, 1636, 1060]];
  const SHELF_C = [[402, 1228, 502, 1228, 510, 1624, 405, 1622], [512, 1315, 588, 1265, 758, 1595, 672, 1638], [676, 1315, 740, 1290, 843, 1612, 778, 1634], [723, 1225, 787, 1202, 886, 1520, 822, 1543], [886, 1265, 988, 1262, 992, 1636, 890, 1636], [1006, 1312, 1458, 1315, 1463, 1381, 1008, 1378], [1070, 1384, 1515, 1382, 1512, 1443, 1072, 1443], [1036, 1446, 1483, 1446, 1480, 1512, 1036, 1510], [1006, 1512, 1456, 1514, 1456, 1574, 1008, 1568], [1075, 1572, 1525, 1576, 1528, 1645, 1080, 1640], [1510, 1328, 1565, 1306, 1643, 1622, 1592, 1646], [1550, 1256, 1610, 1232, 1723, 1610, 1655, 1642]];
  const SHELF_D = [[48, 1892, 130, 1888, 126, 2237, 57, 2236], [130, 1840, 213, 1836, 215, 2237, 130, 2237], [222, 1818, 294, 1816, 291, 2237, 224, 2237], [296, 1860, 403, 1863, 402, 2235, 291, 2237], [840, 1872, 1210, 1867, 1210, 1944, 838, 1944], [820, 1948, 1230, 1946, 1225, 2036, 820, 2030], [605, 2033, 1147, 2032, 1145, 2130, 610, 2128], [628, 2134, 1183, 2134, 1180, 2220, 632, 2228]];
  const SLOTS = [...SHELF_A, ...SHELF_B, ...SHELF_C, ...SHELF_D, ...SHELF_B.map((q) => lower(q, 1763))];
  const PLANKS = [[0, 440, 500], [15, 1045, 1110], [5, 1625, 1690], [5, 2230, 2285], [15, 2808, 2873]];
  const SPINES = ['#89af75', '#edc366', '#cf7f3a', '#a9cad6', '#f0b3ae', '#cdb9e6', '#dbbf81', '#73a08f'];
  const freeSlot = () => { const used = new Set(S.state.books.map((b) => b.slot)); const i = SLOTS.findIndex((_, n) => !used.has(n)); return i; };
  const newBook = (slot) => S.make('book', { slot, color: Math.max(0, slot) % SPINES.length });
  const STATUS = [['to read', 'To read'], ['reading', 'Reading'], ['finished', 'Finished']];
  const pages = (b, on) => h('input', { type: 'number', min: 0, max: 99999, inputmode: 'numeric', 'aria-label': 'Pages', value: b.pages == null ? '' : b.pages, oninput: (e) => { const n = parseInt(e.target.value, 10); b.pages = n >= 0 ? n : null; if (on) on(); S.save(); } });

  function bookDialog(b, join) {
    const isNew = !!join;
    const on = () => { if (join) { join(); join = null; } };
    const colors = h('div', { class: 'palette', role: 'radiogroup', 'aria-label': 'Spine color' });
    const draw = () => colors.replaceChildren(...SPINES.map((c, i) => h('button', { type: 'button', role: 'radio', 'aria-checked': String(b.color === i), 'aria-label': `Color ${i + 1}`, style: { '--c': c }, onclick: () => { b.color = i; draw(); S.save(); } })));
    draw();
    const field = (t, el) => h('label', { class: 'field' }, t, el);
    const dlg = S.dialog(isNew ? 'Add a book' : b.title || 'Book', h('div', { class: 'book-form' }, S.imageSlot(b, { label: 'Book cover', on }),
      h('div', { class: 'book-fields' }, field('Title', S.input(b, 'title', { on })), field('Author', S.input(b, 'author', { on })), field('Categories', S.input(b, 'category', { on })), field('Pages', pages(b, on)),
        field('Status', S.select(STATUS, b.status, (v) => { b.status = v; on(); S.save(); }, 'Status')), h('div', { class: 'field' }, 'Rating', S.stars(b, 'rating', { on })), h('div', { class: 'field' }, 'Spine color', colors)),
      h('label', { class: 'field wide' }, 'Review notes', S.area(b, 'notes', { rows: 4, on, class: 'boxed' }))), {
      onclose: () => S.render(true),
      actions: [isNew ? null : S.btn('Delete book', () => { dlg.close(); S.undoable('Book deleted.', () => S.removeFrom(S.state.books, b)); }, { class: 'quiet' }), S.btn('Done', () => dlg.close())]
    });
  }
  const addBook = (slot) => { const [b, join] = S.ghost(S.state.books, () => newBook(slot)); bookDialog(b, join); };
  P.books = {
    name: 'Book Tracker', keys: ['books'], tone: '#a88d6d', sticker: true, title: 'Book Tracker',
    render() {
      const books = S.state.books, bySlot = new Map(books.map((b) => [b.slot, b]));
      const shelf = S.svg('svg', { viewBox: '-6 -6 1759 2899', class: 'shelf', role: 'group', 'aria-label': 'Bookshelf' });
      const spines = S.svg('g', { class: 'spines' });
      SLOTS.forEach((q, i) => {
        const b = bySlot.get(i), label = b ? `${b.title || S.t('Untitled book')}, ${S.t(b.status)}` : S.t(`Empty spot ${i + 1}, add a book`);
        const open = () => (b ? bookDialog(b) : addBook(i));
        const poly = S.svg('polygon', { points: q.join(' '), fill: b ? SPINES[b.color] : '#fffdf6', 'fill-opacity': b ? (b.status === 'finished' ? 1 : b.status === 'reading' ? 0.6 : 0.28) : 0, tabindex: b || i === freeSlot() ? '0' : '-1', role: 'button', 'aria-label': label, class: b ? 'filled' : '', onclick: open, onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } } });
        poly.append(S.svg('title', {}, b && b.title ? S.raw(b.title) : b ? 'Untitled book' : 'Add a book'));
        spines.append(poly);
      });
      const art = S.svg('image', { href: 'assets/art/bookshelf.webp', x: 0, y: 0, width: 1747, height: 2887, class: 'shelf-art' });
      art.addEventListener('error', () => { shelf.classList.add('no-art'); art.remove(); PLANKS.forEach(([x, a, b]) => shelf.append(S.svg('rect', { x, y: a, width: 1730 - x, height: b - a, class: 'plank', rx: 8 }))); });
      shelf.append(spines, art);
      const read = books.filter((b) => b.status === 'finished');
      const pagesRead = read.reduce((t, b) => t + (b.pages || 0), 0);
      return [S.head('books'), h('div', { class: 'books' }, h('div', { class: 'shelf-wrap' }, shelf),
        h('section', { class: 'log' }, h('div', { class: 'controls' }, S.btn('Add book', () => addBook(freeSlot()), { icon: 'plus' }), h('span', { class: 'count' }, `${read.length} finished, ${pagesRead.toLocaleString(S.state.settings.currency === 'IDR' ? 'id-ID' : 'en-US')} pages read`)),
          books.length ? h('ul', { class: 'log-list' }, books.map((b) => h('li', null, h('button', { type: 'button', onclick: () => bookDialog(b) }, h('i', { style: { background: SPINES[b.color] } }),
            h('span', { class: 'log-title' }, b.title ? S.raw(b.title) : 'Untitled book', h('small', null, S.raw([b.author, b.category, b.pages != null ? S.t(`${b.pages} pages`) : ''].filter(Boolean).join(' - ')))),
            h('span', { class: 'log-status' }, STATUS.find((s) => s[0] === b.status)[1], h('small', null, '\u2605'.repeat(b.rating) + '\u2606'.repeat(5 - b.rating)))))))
            : h('p', { class: 'hint' }, 'Tap any blank book on the shelf to add one. Its spine colors in as you go: pale for to read, half for reading, full when finished.'))), S.footer()];
    }
  };
  P.reviews = {
    name: 'Book Review', keys: ['books'], tone: '#dbbf81', sticker: true, title: 'Book Review',
    render() {
      const books = S.state.books;
      const cardFor = (b, join) => {
        const on = () => { if (join) { b.slot = freeSlot(); b.color = Math.max(0, b.slot) % SPINES.length; join(); join = null; } };
        return h('article', { class: 'review' }, S.imageSlot(b, { label: 'Book cover', on }),
          h('div', { class: 'review-main' }, S.line(b, 'title', { label: 'Book title', placeholder: 'Title', class: 'strong', on }), S.stars(b, 'rating', { on }),
            h('label', null, 'Categories :', S.input(b, 'category', { on })), h('label', null, 'Pages :', pages(b, on))),
          h('div', { class: 'quote' }, h('span', { 'aria-hidden': 'true' }, '\u201c'), S.area(b, 'notes', { label: 'Review notes', rows: 3, class: 'ruled', on })),
          join ? null : del('Book deleted.', 'books', b));
      };
      const cards = books.map((b) => cardFor(b));
      for (let i = 0; i < Math.max(books.length % 2 ? 1 : 2, (S.layout.compact ? 3 : 8) - books.length); i++) { const [b, join] = S.ghost(books, () => newBook(-1)); cards.push(cardFor(b, join)); }
      return [S.head('reviews'), h('div', { class: 'reviews' }, cards), S.footer()];
    }
  };

  /* ---------- movies ---------- */
  P.movies = {
    name: 'Movie Tracker', keys: ['movies'], tone: '#a25805', sticker: true, title: 'Movie Tracker',
    render: () => [S.head('movies'), h('div', { class: 'movies' }, S.state.movies.map((m) => h('article', { class: 'movie' }, S.imageSlot(m, { label: 'Movie poster' }),
      S.line(m, 'title', { label: 'Movie title', placeholder: 'Title', class: 'strong center' }), S.stars(m, 'rating'), h('label', { class: 'watched' }, 'Watched', S.input(m, 'date', { type: 'date' })),
      S.area(m, 'notes', { label: 'Movie notes', rows: 4, class: 'ruled thin' }), del('Movie deleted.', 'movies', m)))),
    h('div', { class: 'controls bottom' }, S.btn('Add movie', () => { S.state.movies.push(S.make('movie')); S.save(); S.render(true); }, { icon: 'plus' })), S.footer()]
  };

  /* ---------- favorite cast ---------- */
  P.cast = {
    name: 'Favorite Cast', keys: ['cast'], tone: '#edc366', sticker: true, title: 'Favorite Cast',
    render: () => [S.head('cast'), h('div', { class: 'cast' }, S.state.cast.map((c) => h('article', { class: 'polaroid' }, S.imageSlot(c, { label: c.label || 'Cast photo' }),
      S.line(c, 'label', { label: 'Category', class: 'hand' }), S.line(c, 'name', { label: 'Who', placeholder: 'Who?', class: 'who' }), del('Card deleted.', 'cast', c)))),
    h('div', { class: 'controls bottom' }, S.btn('Add card', () => { S.state.cast.push(S.make('cast', { label: S.t('New category') })); S.save(); S.render(true); }, { icon: 'plus' })), S.footer()]
  };

  /* ---------- playlist ---------- */
  function embedFor(link) {
    let u; try { u = new URL(link); } catch (e) { return null; }
    const host = u.hostname.replace(/^(www|m|music)\./, '');
    const yt = host === 'youtu.be' ? u.pathname.slice(1) : host === 'youtube.com' ? u.searchParams.get('v') : null;
    if (yt && /^[\w-]{6,20}$/.test(yt)) return { src: `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1`, ratio: '16 / 9' };
    const sp = u.hostname === 'open.spotify.com' && u.pathname.match(/\/(track|album|playlist|episode)\/([A-Za-z0-9]+)/);
    return sp ? { src: `https://open.spotify.com/embed/${sp[1]}/${sp[2]}`, height: sp[1] === 'track' ? '152px' : '352px' } : null;
  }
  P.playlist = {
    name: 'Playlist', menu: 'Playlist !', keys: ['playlist'], tone: '#7a5f1d',
    leave: () => { S.view.playing = null; },
    render() {
      const L = S.state.playlist, v = S.view;
      const playable = () => L.tracks.filter((t) => S.safeUrl(t.link));
      const play = (t) => {
        if (!t || !t.link) return S.toast('Add a link to this track first.');
        if (!/^https?:\/\//i.test(t.link) || !S.safeUrl(t.link)) return S.toast('That link needs to start with https://');
        if (embedFor(t.link)) { v.playing = t; S.render(true); } else window.open(t.link, '_blank', 'noopener');
      };
      const jump = (from, n) => {
        const list = playable(); if (!list.length) return play(null);
        if (v.shuffle && list.length > 1) { const rest = list.filter((t) => t !== from); return play(rest[Math.floor(Math.random() * rest.length)]); }
        const i = list.indexOf(from) + n;
        if (!v.repeat && (i < 0 || i >= list.length)) return S.toast(n > 0 ? 'End of the playlist.' : 'Start of the playlist.');
        play(list[(i + list.length) % list.length]);
      };
      const flag = (k, icon, t) => { const b = S.iconBtn(icon, t, () => { v[k] = !v[k]; document.querySelectorAll('.' + k).forEach((x) => x.setAttribute('aria-pressed', String(!!v[k]))); }, k); b.setAttribute('aria-pressed', String(!!v[k])); return b; };
      return [h('header', { class: 'playlist-head' }, S.input(L, 'title', { label: 'Playlist name', placeholder: 'My...' }), S.title('playlist', 'Playlist!')),
        h('div', { class: 'tracks' }, L.tracks.map((t) => {
          const on = v.playing === t, em = on && embedFor(t.link);
          return h('article', { class: 'track' + (on ? ' playing' : '') },
            em ? h('iframe', { class: 'embed', src: em.src, title: t.title || 'Player', allow: 'autoplay; encrypted-media; fullscreen', referrerpolicy: 'strict-origin-when-cross-origin', style: em.ratio ? { 'aspect-ratio': em.ratio } : { height: em.height } }) : S.imageSlot(t, { label: 'Track cover' }),
            S.line(t, 'title', { label: 'Title', placeholder: 'Title', class: 'strong' }), S.line(t, 'artist', { label: 'Artist', placeholder: 'Artist' }), S.line(t, 'link', { label: 'Link', placeholder: 'Paste a YouTube, Spotify or other link', class: 'link', max: 2000 }),
            h('div', { class: 'progress', 'aria-hidden': 'true' }),
            h('div', { class: 'player' }, flag('shuffle', 'shuffle', 'Shuffle'), S.iconBtn('skipb', 'Previous track', () => jump(t, -1)),
              S.iconBtn(on ? 'pause' : 'play', on ? 'Stop' : 'Play', () => { if (on) { v.playing = null; S.render(true); } else play(t); }, 'big'),
              S.iconBtn('skipf', 'Next track', () => jump(t, 1)), flag('repeat', 'repeat', 'Repeat')), del('Track deleted.', 'playlist.tracks', t));
        })), h('div', { class: 'controls bottom' }, S.btn('Add track', () => { L.tracks.push(S.make('track')); S.save(); S.render(true); }, { icon: 'plus' })), S.footer()];
    }
  };

  /* ---------- notes, cornell, blank: stacks of pages with one pager ---------- */
  const KINDS = { notes: ['note', 'Notes', 'note'], cornell: ['cornell', 'Cornell', 'cornell'], blank: ['blank', 'Blank Page', 'page'] };
  const textOf = (n) => [n.title, n.topic, n.body, n.ideas, n.notes, n.summary].filter((x) => x && x.trim());
  const written = () => Object.keys(KINDS).flatMap((key) => S.state[key].map((n, i) => ({ key, n, i, text: textOf(n) }))).filter((x) => x.text.length);
  const allLabel = () => S.t(`All notes (${written().length})`);
  const stamp = (n) => () => { n.at = new Date().toISOString(); document.querySelector('.all-notes').lastChild.textContent = allLabel(); };
  // An untouched page is reused, so tapping + twice does not pile up empty pages.
  const addPage = (key) => () => {
    const list = S.state[key];
    let i = list.findIndex((n) => !textOf(n).length);
    if (i < 0) { i = list.push(S.make(KINDS[key][0])) - 1; S.save(); }
    S.view[key] = i;
    S.render();
    window.scrollTo(0, 0);
    document.querySelector('#page :is(.note-title, .writing)').focus({ preventScroll: true });
  };
  // Sits right after the paper choices. Phones show the short word so the row stays on one line.
  const addBtn = (key) => {
    const text = key === 'notes' ? 'New note' : 'New page', b = S.btn(S.layout.compact && key !== 'cornell' ? 'New' : text, addPage(key), { icon: 'plus', class: 'add-note' });
    b.setAttribute('aria-label', S.t(text));
    return b;
  };
  function pager(key, view) {
    const list = S.state[key];
    if (!list.length) list.push(S.make(KINDS[key][0]));
    const at = Math.min(S.view[key] || 0, list.length - 1), show = (i) => { S.view[key] = i; S.render(true); };
    const bar = h('div', { class: 'controls' }, S.iconBtn('prev', 'Previous page', () => show(at - 1), '', at === 0), h('span', { class: 'count' }, `Page ${at + 1} of ${list.length}`), S.iconBtn('next', 'Next page', () => show(at + 1), '', at === list.length - 1),
      S.btn(allLabel(), () => S.go('notelist'), { class: 'quiet all-notes', icon: 'stack' }), list.length > 1 ? S.btn('Delete page', () => S.undoable('Page deleted.', () => S.removeFrom(S.state[key], list[at])), { class: 'quiet' }) : null, h('div', { class: 'paper-row' }, view && view(list[at]), addBtn(key)));
    return [list[at], bar];
  }
  const paperPick = (n) => S.segments([['lined', 'Lined'], ['grid', 'Grid'], ['dots', 'Dots'], ['blank', 'Blank']], n.paper, (p) => { n.paper = p; S.save(); S.render(true); }, 'Paper');
  P.notes = {
    name: 'Notes', keys: ['notes'], tone: '#c8931d', sticker: true, title: 'Notes!',
    render() {
      const [n, bar] = pager('notes', paperPick), on = stamp(n);
      return [S.head('notes'), bar, h('div', { class: 'pad' }, h('div', { class: 'pad-inner paper-' + n.paper }, S.input(n, 'title', { label: 'Note title', placeholder: 'Title', class: 'note-title', on }), S.area(n, 'body', { label: 'Note', rows: 22, class: 'writing', on }))), S.footer()];
    }
  };
  P.cornell = {
    name: 'Cornell Notes', keys: ['cornell'], tone: '#c8931d', sticker: true, title: 'Cornell Notes',
    render() {
      const [n, bar] = pager('cornell'), on = stamp(n);
      const part = (k, t, rows) => h('label', { class: 'co-' + k }, h('span', null, t), S.area(n, k, { label: t, rows, class: 'writing', on }));
      return [S.head('cornell'), bar, h('div', { class: 'pad' }, h('div', { class: 'pad-inner paper-grid cornell' }, part('topic', 'Topic / Essential Question :', 2), part('ideas', 'Question & Ideas :', S.layout.compact ? 6 : 16), part('notes', 'Notes :', S.layout.compact ? 12 : 16), part('summary', 'Summary :', 4))), S.footer()];
    }
  };
  P.blank = {
    name: 'Blank Page', keys: ['blank'], tone: '#cebf9f', sticker: true, title: 'Blank Page',
    render() {
      const [n, bar] = pager('blank', paperPick);
      return [S.head('blank'), bar, h('div', { class: 'blank-page paper-' + n.paper }, S.area(n, 'body', { label: 'Blank page', rows: 26, class: 'writing', placeholder: 'Write anything...', on: stamp(n) })), S.footer()];
    }
  };

  /* ---------- all notes: everything written on the three pages above, newest first ---------- */
  P.notelist = {
    name: 'All Notes', keys: [], tone: '#c8931d',
    render() {
      const v = (S.view.notelist = S.view.notelist || { q: '', kind: 'all' });
      const all = written().sort((a, b) => b.n.at.localeCompare(a.n.at) || b.i - a.i);
      const grid = h('div', { class: 'note-list' }), count = h('span', { class: 'count', role: 'status' });
      const day = (iso) => { const d = new Date(iso); return iso && !isNaN(d) ? d.toLocaleDateString(S.lang() === 'id' ? 'id-ID' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : ''; };
      const card = ({ key, n, i, text }) => {
        const [first, ...rest] = text, head = first.trim().split('\n')[0];
        const more = [first.trim().slice(head.length), ...rest].join(' ').replace(/\s+/g, ' ').trim();
        return h('article', { class: 'note-card' },
          h('button', { type: 'button', class: 'note-open', onclick: () => { S.view[key] = i; S.go(key); } }, h('strong', null, S.raw(head.slice(0, 120))), more ? h('span', { class: 'snip' }, S.raw(more.slice(0, 220))) : null,
            h('span', { class: 'note-meta' }, S.icon(KINDS[key][2]), KINDS[key][1], day(n.at) ? h('time', { datetime: n.at }, day(n.at)) : null)),
          S.iconBtn('x', `Delete ${head.slice(0, 40)}`, () => S.undoable('Note deleted.', () => S.removeFrom(S.state[key], n)), 'ghosty corner'));
      };
      const draw = () => {
        const q = v.q.trim().toLowerCase();
        const hits = all.filter((x) => (v.kind === 'all' || x.key === v.kind) && (!q || x.text.join('\n').toLowerCase().includes(q)));
        count.textContent = S.t(`${hits.length} ${hits.length === 1 ? 'note' : 'notes'}`);
        grid.replaceChildren(...(hits.length ? hits.map(card) : [h('p', { class: 'hint center' }, all.length ? 'No note matches.' : 'Nothing written yet. Tap New note to start.')]));
      };
      draw();
      return [S.title('notelist', 'All Notes'),
        h('div', { class: 'controls' }, h('input', { type: 'search', class: 'note-search', placeholder: 'Search notes...', 'aria-label': 'Search notes', value: v.q, oninput: (e) => { v.q = e.target.value; draw(); } }),
          S.segments([['all', 'All'], ...Object.entries(KINDS).map(([k, x]) => [k, x[1].split(' ')[0]])], v.kind, (k) => { v.kind = k; S.render(true); }, 'Kind of note'),
          S.btn('New note', () => { S.go('notes'); window.addEventListener('hashchange', addPage('notes'), { once: true }); }, { icon: 'plus', class: 'add-note' }), count),
        grid, S.footer()];
    }
  };
})();
