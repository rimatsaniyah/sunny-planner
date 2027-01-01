/* Shell: routing, tabs, edition switching, toolbar, settings. */
(function () {
  'use strict';
  const S = window.Sunny, h = S.h, P = S.pages;
  const $ = (id) => document.getElementById(id);

  S.MONTH_TONES = ['#415437', '#89af75', '#afc2a6', '#e7efe2', '#c8931d', '#edc366', '#dbbf81', '#cebf9f', '#a25805', '#ab7334', '#a88d6d', '#b8ada1'];
  S.LIGHT_INK = [0, 8, 9];
  const SIDE = {
    landscape: [['daily', '#869499'], ['weekly', '#c4d5db'], ['shopping', '#b3b5a4'], ['finances', '#d8c4bd'], ['overview', '#cdcac9']],
    portrait: [['year'], ['daily'], ['habits'], ['shopping'], ['overview']]
  };
  const SIDE_LABEL = { year: 'Year Calendar', daily: 'Daily Routine', weekly: 'Weekly Checklist', habits: 'Habit Tracker', shopping: 'Shopping Stuff !', finances: 'Monthly Finances', overview: 'Year Overview' };

  /* ---------- layout ---------- */
  function readLayout() {
    const set = S.state.settings.edition, w = window.innerWidth;
    return { edition: set === 'auto' ? (w >= 1024 ? 'landscape' : 'portrait') : set, compact: w < 760 };
  }
  S.applySettings = function () {
    document.documentElement.style.setProperty('--scale', S.state.settings.scale / 100);
    S.layout = readLayout();
    document.body.dataset.edition = S.layout.edition;
    document.body.classList.toggle('compact', S.layout.compact);
    $('print-size').textContent = `@page { size: A4 ${S.layout.edition}; margin: 8mm; }`;
    S.translateShell();
    drawToolbar();
  };

  /* ---------- routing ---------- */
  let current = { id: 'cover', param: '' };
  function parse() {
    const [id, ...rest] = location.hash.replace(/^#\/?/, '').split('/');
    const page = Object.prototype.hasOwnProperty.call(P, id) ? P[id] : null;
    if (!page) return { id: 'cover', param: '' };
    return { id, param: page.param ? page.param(rest.join('/')) : '' };
  }
  // Pages whose heading sits beside the tabs in the portrait PDF return nothing here in that layout.
  const headInTabs = (page) => page.sticker && S.layout.edition === 'portrait' && !S.layout.compact;
  S.head = (id) => (headInTabs(P[id]) ? null : S.title(id, P[id].title, { variant: S.layout.edition === 'portrait' ? 'sticker' : 'shadow' }));

  S.render = function (keepScroll) {
    const { id, param } = current, page = P[id], main = $('page');
    const y = window.scrollY;
    document.body.dataset.page = id;
    document.body.classList.toggle('bare', !!page.bare);
    main.className = `sheet paper-${page.paper || 'plain'} page-${id}`;
    const tone = typeof page.tone === 'function' ? page.tone(param) : page.tone || '#ab948c';
    document.body.style.setProperty('--frame', tone);
    main.replaceChildren(...[page.render(param)].flat().filter(Boolean));
    S.growAll(main);
    document.title = S.t(page.label ? page.label(param) : page.name) + ' | Sunny Planner 2027';
    // The + button sits outside the page so it stays in reach while a long list scrolls.
    $('fab').replaceChildren(...(page.add ? [S.btn(page.add[0], page.add[1], { icon: 'plus', class: 'fab' })] : []));
    document.body.classList.toggle('has-fab', !!page.add);
    drawTabs(id, param);
    drawToolbar();
    if (keepScroll) window.scrollTo(0, y);
  };
  function navigate() {
    const next = parse();
    if (next.id !== current.id && P[current.id].leave) P[current.id].leave();
    const moved = next.id !== current.id || next.param !== current.param;
    current = next;
    S.render();
    if (next.id !== 'cover') S.offerTour();
    if (moved) { window.scrollTo(0, 0); $('page').focus({ preventScroll: true }); }
  }

  /* ---------- tabs ---------- */
  const tab = (href, active, kids, cls, tone, label) => h('a', { href: '#/' + href, class: `tab ${cls || ''}${active ? ' active' : ''}`, 'aria-current': active ? 'page' : null, 'aria-label': label, title: label, style: tone ? { '--tone': tone } : null }, kids);
  const tabIcon = (icon, text) => [S.icon(icon), h('small', null, text)];
  function drawTabs(id, param) {
    const land = S.layout.edition === 'landscape';
    const home = tab('menu', id === 'menu', tabIcon('home', 'Menu'), 'home', land ? '#ab948c' : '#ffb0b5', 'Main Menu');
    const year = tab('year', id === 'year', [h('b', null, '2027'), h('small', null, 'Calendar')], 'year', land ? '#4e665c' : null, 'Year Calendar 2027');
    const star = tab('favorites', id === 'favorites', tabIcon('star', 'Favorites'), 'star', land ? '#edc366' : '#ffcd57', 'Favorites');
    const note = tab('notes', id === 'notes', tabIcon('note', 'Notes'), 'note', land ? '#c8931d' : '#d2bc88', 'Notes');
    const todo = tab('todo', id === 'todo', tabIcon('check', 'To-Do'), 'todo', land ? '#a25805' : '#fbe0c8', 'To-Do List');
    $('tabs-top').replaceChildren(...(land ? [home, h('span', { class: 'gap' }), star, todo, note, year] : [year, star, note, todo, h('span', { class: 'gap' })]));
    if (!land) {
      if (headInTabs(P[id])) $('tabs-top').append(S.title(id, P[id].title, { variant: 'sticker', class: 'in-tabs' }));
      if (S.layout.compact) $('tabs-top').append(home);
    }
    $('tabs-side').replaceChildren(...(land ? [] : [home]), ...SIDE[S.layout.edition].map(([k, tone]) => tab(k, id === k, SIDE_LABEL[k], 'module', tone)));
    const months = () => S.MONTHS.map((m, i) => tab(`month/${i + 1}`, id === 'month' && Number(param) === i + 1, m.slice(0, 3).toUpperCase(), 'month' + (land && S.LIGHT_INK.includes(i) ? ' light' : ''), land || S.layout.compact ? S.MONTH_TONES[i] : null, m));
    $('tabs-month').replaceChildren(...months());
    $('bottom-months').replaceChildren(...months().map((t, i) => { t.classList.toggle('light', S.LIGHT_INK.includes(i)); return t; }));
    const on = $('bottom-months').querySelector('.active');
    if (on) $('bottom-months').scrollLeft = on.offsetLeft - $('bottom-months').clientWidth / 2 + on.offsetWidth / 2;
  }
  const PAGE_ICONS = {
    cover: 'cover', menu: 'home', favorites: 'star', year: 'year', month: 'month', daily: 'clock', weekly: 'list', todo: 'check', shopping: 'bag', finances: 'wallet',
    overview: 'cards', habits: 'leaf', tracker: 'bars', challenge: 'trophy', explore: 'compass', gratitude: 'heart',
    books: 'books', reviews: 'quote', movies: 'film', cast: 'people', playlist: 'music', notes: 'note', cornell: 'cornell', blank: 'page', notelist: 'stack'
  };
  const GROUPS = [
    ['Start', '#f3c9c0', ['cover', 'menu', 'favorites']],
    ['Plan', '#ffcd57', ['year', 'month', 'daily', 'weekly', 'todo', 'shopping', 'finances', 'overview']],
    ['Track', '#afc78f', ['habits', 'tracker', 'challenge', 'explore', 'gratitude']],
    ['Enjoy', '#a9cad6', ['books', 'reviews', 'movies', 'cast', 'playlist']],
    ['Write', '#d9c5fb', ['notes', 'notelist', 'cornell', 'blank']]
  ];
  function openDrawer() {
    const tile = (tag, props, icon, text) => h(tag, { ...props, class: 'page-tile ' + (props.class || '') }, h('span', { class: 'disc' }, S.icon(icon)), h('span', null, text));
    const link = (route) => tile('a', { href: '#/' + route, class: current.id === route ? 'active' : '', 'aria-current': current.id === route ? 'page' : null, onclick: () => dlg.close() }, PAGE_ICONS[route], P[route].name);
    const help = tile('button', { type: 'button', onclick: () => { dlg.close(); setTimeout(S.startTour); } }, 'help', S.lang() === 'id' ? 'Cara pakai' : 'How to use');
    const dlg = S.dialog('All pages', h('nav', { class: 'drawer-nav', 'aria-label': 'All pages' }, GROUPS.map(([name, tone, routes], i) =>
      h('section', { style: { '--tone': tone } }, h('h3', null, name), h('div', { class: 'page-tiles' }, routes.map(link), i ? null : help)))), { class: 'drawer' });
  }

  /* ---------- toolbar ---------- */
  const EDITIONS = [['auto', 'Auto', 'auto'], ['portrait', 'Portrait Edition', 'phone'], ['landscape', 'Landscape Edition', 'wide']];
  const setEdition = (v) => { S.state.settings.edition = v; S.save(); S.applySettings(); S.render(true); };
  const EDITION_HINT = { auto: 'Follows your screen size', portrait: 'A tall book with rings on top', landscape: 'A wide book with colored tabs' };
  const editionList = (after) => h('div', { class: 'edition-list', role: 'radiogroup', 'aria-label': 'Edition' }, EDITIONS.map(([v, t, i]) =>
    h('label', null, h('input', { type: 'radio', name: 'edition', checked: S.state.settings.edition === v, onchange: () => { setEdition(v); if (after) after(); } }), S.icon(i), h('span', null, t, h('small', null, EDITION_HINT[v])))));
  function openView() {
    const dlg = S.dialog('View', [editionList(), h('p', { class: 'hint' }, 'Only the look changes. Everything you wrote stays the same.')], { class: 'small', actions: [S.btn('Done', () => dlg.close())] });
  }
  const setScale = (n) => { S.state.settings.scale = Math.min(115, Math.max(90, n)); S.save(); S.applySettings(); S.growAll(document); };
  const scaler = () => {
    const out = h('output', { 'aria-live': 'polite' }, S.state.settings.scale + '%');
    const step = (n) => () => { setScale(S.state.settings.scale + n); out.textContent = S.state.settings.scale + '%'; };
    return h('div', { class: 'scaler', role: 'group', 'aria-label': 'Text size' }, h('button', { type: 'button', 'aria-label': 'Smaller text', onclick: step(-5) }, 'A\u2212'), out, h('button', { type: 'button', 'aria-label': 'Larger text', onclick: step(5) }, 'A+'));
  };
  function drawToolbar() {
    const s = S.state.settings, id = current.id, faves = s && S.state.favorites;
    const active = document.activeElement, bar = $('tools');
    const at = bar.contains(active) ? [...bar.querySelectorAll('button')].indexOf(active) : -1;
    const canStar = !['cover', 'menu', 'favorites'].includes(id), on = faves.includes(id);
    const star = S.toolBtn('star', on && canStar ? 'Added' : 'Favorite', on ? 'Remove this page from favorites' : 'Add this page to favorites', () => {
      if (on) S.removeFrom(faves, id); else faves.push(id);
      S.save(); drawToolbar(); S.toast(on ? 'Removed from favorites.' : 'Added to favorites.');
    }, 'fave', !canStar);
    const who = S.state.profile.name.trim();
    const profile = S.toolBtn(S.avatar(), 'Profile', who ? `Profile: ${who}` : 'Profile', S.openProfile, 'me');
    const view = EDITIONS.find((e) => e[0] === s.edition);
    if (id === 'cover') $('to-cover').setAttribute('aria-current', 'page'); else $('to-cover').removeAttribute('aria-current');
    star.setAttribute('aria-pressed', String(on && canStar));
    bar.replaceChildren(...(S.layout.compact ? [S.toolBtn(view[2], 'View', `View: ${view[1]}`, openView, 'view-tool')] : [S.segments(EDITIONS, s.edition, setEdition, 'Edition'), scaler()]), star, profile, S.toolBtn('gear', 'Settings', 'Settings and backup', openSettings, 'gear'));
    if (at >= 0) { const b = bar.querySelectorAll('button')[at]; if (b) b.focus({ preventScroll: true }); }
  }
  /* ---------- profile: kept in this browser with the rest of the planner, there is no sign-in ---------- */
  S.avatar = function () {
    const me = S.state.profile, src = S.safeImage(me.img), first = [...me.name.trim()][0];
    const plain = () => (first ? h('span', { class: 'initial' }, S.raw(first.toUpperCase())) : S.icon('user'));
    const img = src ? h('img', { src, alt: '' }) : null;
    if (img) img.addEventListener('error', () => img.replaceWith(plain()));
    return h('span', { class: 'avatar', 'aria-hidden': 'true' }, img || plain());
  };
  S.openProfile = function () {
    const me = S.state.profile;
    const dlg = S.dialog('My profile', [
      h('div', { class: 'profile-form' }, S.imageSlot(me, { label: 'Profile photo', on: drawToolbar }),
        h('div', null, h('label', { class: 'field' }, 'Name', S.input(me, 'name', { on: drawToolbar, placeholder: 'Your name', maxlength: 60 })),
          h('label', { class: 'field' }, 'About me', S.area(me, 'about', { rows: 3, class: 'boxed', placeholder: 'A motto, a goal, anything' , maxlength: 200 })))),
      h('p', { class: 'hint' }, 'Your profile stays in this browser and is included in your backups. It is not an online account.')
    ], {
      class: 'small', onclose: () => S.render(true),
      actions: [me.name || me.about || me.img ? S.btn('Clear profile', () => { dlg.close(); S.undoable('Profile cleared.', () => S.resetModule(['profile'])); }, { class: 'quiet' }) : null, S.btn('Done', () => dlg.close())]
    });
  };
  function openSettings() {
    const page = P[current.id];
    const file = h('input', { type: 'file', accept: 'application/json,.json', class: 'sr-only', id: 'import-file', onchange: () => { const f = file.files[0]; dlg.close(); if (f) S.importJson(f); } });
    const resetPage = async () => {
      dlg.close();
      const shared = { books: ' Book Tracker and Book Review share the same books.', reviews: ' Book Tracker and Book Review share the same books.', year: ' This clears every event and day note in the year.', month: ' This clears every month\'s boxes and all day entries.' }[current.id] || '';
      if (await S.confirm(`Reset ${page.name}?`, `Everything written in ${page.name} goes back to blank.${shared}`, 'Reset')) S.undoable(`${page.name} was reset.`, () => S.resetModule(page.keys));
    };
    const resetAll = async () => {
      dlg.close();
      if (await S.confirm('Reset the whole planner?', 'Every page goes back to blank. Export a backup first if you might want anything back.', 'Reset everything')) S.undoable('The planner was reset.', () => S.resetAll());
    };
    let used = 0;
    try { used = new Blob([localStorage.getItem('sunny-planner-2027') || '']).size; } catch (e) { /* storage blocked */ }
    const dlg = S.dialog('Settings and backup', [
      h('section', null, h('h3', null, 'Language'), S.langPick(() => { dlg.close(); openSettings(); }), h('p', { class: 'hint' }, 'The menus and buttons change. What you wrote stays as it is.')),
      h('section', null, h('h3', null, 'Help'), h('div', { class: 'button-row' }, S.btn(S.lang() === 'id' ? 'Mulai tur penggunaan' : 'Take the guided tour', () => { dlg.close(); setTimeout(S.startTour); }, { icon: 'help' }))),
      h('section', null, h('h3', null, 'Edition'), editionList()),
      h('section', null, h('h3', null, 'Text size'), scaler()),
      h('section', null, h('h3', null, 'Numbers and currency'), S.select([['plain', 'Plain: 1,234.50'], ['USD', 'Dollar: $1,234.50'], ['IDR', 'Indonesian rupiah: Rp 1.234,50']], S.state.settings.currency, (v) => { S.state.settings.currency = v; S.save(); S.render(true); }, 'Numbers and currency')),
      h('section', null, h('h3', null, 'Backup'), h('p', { class: 'hint' }, `Your planner lives only in this browser (about ${Math.max(1, Math.round(used / 1024)).toLocaleString('en-US')} KB used). Export a backup now and then, and use it to move to another device.`),
        h('div', { class: 'button-row' }, S.btn('Export backup', S.exportJson), h('label', { class: 'btn quiet', for: 'import-file' }, 'Restore backup'), file)),
      h('section', null, h('h3', null, 'Start over'), h('div', { class: 'button-row' }, page.keys.length ? S.btn(`Reset ${page.name}`, resetPage, { class: 'quiet' }) : null, S.btn('Reset everything', resetAll, { class: 'danger' })))
    ], { class: 'settings' });
  }

  /* ---------- start ---------- */
  const problem = S.load();
  S.applySettings();
  $('open-drawer').addEventListener('click', openDrawer);
  $('open-drawer').prepend(S.icon('menu'));
  $('to-cover').firstChild.append(S.icon('cover'));
  $('bottom-home').prepend(S.icon('home'));
  window.addEventListener('hashchange', navigate);
  let resize;
  window.addEventListener('resize', () => {
    clearTimeout(resize);
    resize = setTimeout(() => {
      const next = readLayout();
      if (next.edition === S.layout.edition && next.compact === S.layout.compact) return S.growAll(document);
      S.applySettings();
      if (!document.querySelector('dialog[open]')) S.render(true);
    }, 120);
  });
  window.addEventListener('beforeprint', () => S.growAll(document));
  // CSS backgrounds cannot report a missing file, so check the one that needs a different layout.
  const probe = new Image();
  probe.onerror = () => document.documentElement.classList.add('no-taped-card');
  probe.src = 'assets/art/taped-card.webp';
  current = parse();
  S.render();
  if (problem) S.toast(problem, null, true);
  else if (current.id !== 'cover') S.offerTour();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => { /* offline copy is optional */ });
})();
