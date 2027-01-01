/* Sunny Planner 2027 - shared helpers: DOM builder, dates, money, form controls, dialogs. */
(function () {
  'use strict';
  const S = (window.Sunny = { pages: {}, view: {} });

  /* ---------- DOM ---------- */
  S.h = function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'style') for (const [p, x] of Object.entries(v)) el.style.setProperty(p, x);
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'value' || k === 'checked' || k === 'disabled') el[k] = v;
      else el.setAttribute(k, v === true ? '' : LABELS.has(k) ? S.t(v) : v);
    }
    append(el, kids);
    return el;
  };
  const LABELS = new Set(['aria-label', 'placeholder', 'title']);
  function append(el, kids) {
    for (const k of kids.flat(Infinity)) {
      if (k == null || k === false) continue;
      el.append(typeof k === 'string' ? S.t(k) : k);
    }
  }
  const h = S.h;
  const NS = 'http://www.w3.org/2000/svg';
  S.svg = function (tag, attrs, ...kids) {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v);
    }
    append(el, kids);
    return el;
  };

  /* ---------- icons (24x24 line icons) ---------- */
  const ICONS = {
    home: '<path fill="currentColor" stroke="none" d="M12 2.6 1.6 11.4l1.5 1.8L12 5.7l8.9 7.5 1.5-1.8-3.4-2.9V4h-2.8v2.1zM12 7.6l-7.4 6.2V21h5.6v-5.2h3.6V21h5.6v-7.2z"/>',
    star: '<path d="m12 3 2.7 5.9 6.3.7-4.7 4.3 1.3 6.3L12 17l-5.6 3.2 1.3-6.3L3 9.6l6.3-.7z"/>',
    note: '<path d="M18 11V4.500a1.500 1.500 0 0 0-1.500-1.500h-11A1.500 1.500 0 0 0 4 4.500v15A1.500 1.500 0 0 0 5.500 21h11a1.500 1.500 0 0 0 1.500-1.500V18M7.500 7.500h7M7.500 11h5M7.500 14.500h3.500M21 8.500l-7 7-.8 2.800 2.800-.8 7-7z"/>',
    check: '<path d="M20 11.500V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10.500M8 11.500l3.500 3.500L21 5"/>',
    gear: '<circle cx="12" cy="12" r="2.900"/><path d="M10.2 5.2L10.5 2.5L13.5 2.5L13.8 5.2L15.5 5.9L17.6 4.2L19.8 6.4L18.1 8.5L18.8 10.2L21.5 10.5L21.5 13.5L18.8 13.8L18.1 15.5L19.8 17.6L17.6 19.8L15.5 18.1L13.8 18.8L13.5 21.5L10.5 21.5L10.2 18.8L8.5 18.1L6.4 19.8L4.2 17.6L5.9 15.5L5.2 13.8L2.5 13.5L2.5 10.5L5.2 10.2L5.9 8.5L4.2 6.4L6.4 4.2L8.5 5.9z"/>',
    cover: '<path d="M6.500 3H18a1.500 1.500 0 0 1 1.500 1.500v15A1.500 1.500 0 0 1 18 21H6.500A2 2 0 0 1 4.500 19V5a2 2 0 0 1 2-2zM8 3v18"/><circle cx="13.700" cy="10.500" r="1.200"/><circle cx="13.700" cy="7.900" r="1.300"/><circle cx="16.200" cy="9.700" r="1.300"/><circle cx="15.200" cy="12.600" r="1.300"/><circle cx="12.200" cy="12.600" r="1.300"/><circle cx="11.200" cy="9.700" r="1.300"/>',
    year: '<rect x="3.500" y="5" width="17" height="15.500" rx="2"/><path d="M3.500 10h17M8 3v4M16 3v4"/><path fill="currentColor" stroke="none" d="M7 12.300h2v2H7zM11 12.300h2v2h-2zM15 12.300h2v2h-2zM7 16h2v2H7zM11 16h2v2h-2z"/>',
    month: '<rect x="3.500" y="5" width="17" height="15.500" rx="2"/><path d="M3.500 10h17M8 3v4M16 3v4M9.500 13.500 12 12v6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6.500V12l3.500 2.500"/>',
    list: '<path d="m3.500 6 1.500 1.500L8 4.500M3.500 12 5 13.500l3-3M3.500 18 5 19.500l3-3M11.500 6H20M11.500 12H20M11.500 18H20"/>',
    bag: '<path d="M5.500 8h13l1 12.500h-15zM8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500"/>',
    wallet: '<path d="M18 7.500V5a1.500 1.500 0 0 0-1.500-1.500H5.500a2 2 0 0 0 0 4H19A1.500 1.500 0 0 1 20.500 9v10a1.500 1.500 0 0 1-1.500 1.500H5.500a2 2 0 0 1-2-2v-13M20.500 12H16a2 2 0 0 0 0 4h4.500"/>',
    cards: '<rect x="3.500" y="3.500" width="7" height="7" rx="1.500"/><rect x="13.500" y="3.500" width="7" height="7" rx="1.500"/><rect x="3.500" y="13.500" width="7" height="7" rx="1.500"/><rect x="13.500" y="13.500" width="7" height="7" rx="1.500"/>',
    leaf: '<path d="M5 19c0-9 4-14 15-15 .500 11-4.500 16-13 14.500M4 21C6 16 9.500 12 14 9.500"/>',
    bars: '<path d="M4 20.500h16M6.500 17v-5M12 17V5M17.500 17V8.500"/>',
    trophy: '<path d="M7.500 4h9v6a4.500 4.500 0 0 1-9 0zM7.500 5.500H4c0 3.500 1.500 5 3.800 5M16.500 5.500H20c0 3.500-1.500 5-3.800 5M12 14.500V18M8 20.500h8M9.500 18h5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.500 8.500-2 5-5 2 2-5z"/>',
    heart: '<path d="M12 20C5 15 3 12 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 12 19 15 12 20z"/>',
    books: '<path d="M4 4h4v16H4zM8 6.500h4V20H8zM13.200 7.200l3.700-1.200 4 13-3.700 1.200zM4 16h4M8 10h4"/>',
    quote: '<path d="M4 4.500h16v12h-9L6.500 20.500v-4H4z"/><path d="m12 7 1.100 2.200 2.400.300-1.800 1.700.5 2.400L12 12.500l-2.200 1.100.5-2.400-1.800-1.700 2.400-.300z"/>',
    film: '<rect x="3.500" y="9.500" width="17" height="11" rx="1.500"/><path d="M3.500 9.500 3 6.500l16.500-3 .5 3zM8 5.600l2 2.900M13.500 4.600l2 2.900"/>',
    people: '<circle cx="9" cy="8.500" r="3.500"/><path d="M2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M15.500 5.300a3.500 3.500 0 0 1 0 6.400M18 14.700c2 .8 3.200 2.600 3.500 5.300"/>',
    music: '<circle cx="6.500" cy="17.500" r="3"/><circle cx="17" cy="15.500" r="3"/><path d="M9.500 17.500V6L20 4v11.500"/>',
    cornell: '<rect x="4" y="3.500" width="16" height="17" rx="1.500"/><path d="M4 7.500h16M9.500 7.500v8.500M4 16h16"/>',
    stack: '<path d="M7 7.500h13V21H7zM4 17.500V4h12.500M10 11.500h7M10 14.500h7M10 17.500h4"/>',
    page: '<path d="M6 3h8.500L19 7.500V21H6zM14 3v5h5"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.300 9.500c0-3.600 5.400-3.400 5.400-.2 0 2-2.700 2.200-2.700 4.400M12 16.700v.3"/>',
    user: '<circle cx="12" cy="8.500" r="4"/><path d="M4.500 20.500c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    prev: '<path d="m15 5-7 7 7 7"/>',
    next: '<path d="m9 5 7 7-7 7"/>',
    image: '<rect x="2.500" y="4" width="19" height="16" rx="2"/><circle cx="8" cy="9.500" r="1.700"/><path d="m3 18 6-5 3.500 3 4-5.500 5 6.500"/>',
    play: '<path fill="currentColor" stroke="none" d="M8 5v14l11-7z"/>',
    pause: '<path fill="currentColor" stroke="none" d="M7 5h3.600v14H7zM13.400 5H17v14h-3.600z"/>',
    skipb: '<path fill="currentColor" d="M19 6v12L9 12z"/><path d="M6 6v12"/>',
    skipf: '<path fill="currentColor" d="M5 6v12l10-6z"/><path d="M18 6v12"/>',
    shuffle: '<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18.500 4.500 21 7l-2.500 2.500M18.500 14.500 21 17l-2.500 2.500"/>',
    repeat: '<path d="M5 12V9a2.500 2.500 0 0 1 2.500-2.500H18M15.500 4 18 6.500 15.500 9M19 12v3a2.500 2.500 0 0 1-2.500 2.500H6M8.500 20 6 17.500 8.500 15"/>',
    phone: '<rect x="6.500" y="3" width="11" height="18" rx="2"/>',
    wide: '<rect x="3" y="6.500" width="18" height="11" rx="2"/>',
    auto: '<path d="M4 9V5.500A1.500 1.500 0 0 1 5.500 4H9M15 4h3.500A1.500 1.500 0 0 1 20 5.500V9M20 15v3.500a1.500 1.500 0 0 1-1.500 1.500H15M9 20H5.500A1.500 1.500 0 0 1 4 18.500V15M9 15l3-7 3 7M10 13h4"/>',
    drop: '<path d="M12 2.500C9 8 5.500 11.500 5.500 15.500a6.500 6.500 0 0 0 13 0C18.500 11.500 15 8 12 2.500z"/>',
    happy: '<circle cx="12" cy="12" r="9.500"/><path d="M8.500 9.500v.6M15.500 9.500v.6M8 14.500c2 2.600 6 2.600 8 0"/>',
    laugh: '<circle cx="12" cy="12" r="9.500"/><path d="m7 8 2.500 1.500L7 11M17 8l-2.500 1.500L17 11M7.500 13.500h9c0 5-9 5-9 0z"/>',
    calm: '<circle cx="12" cy="12" r="9.500"/><path d="M7 10.500c.8 1 2.200 1 3 0M14 10.500c.8 1 2.200 1 3 0M9 15.500h6"/>',
    upset: '<circle cx="12" cy="12" r="9.500"/><path d="m7 8 2.500 1.500L7 11M17 8l-2.500 1.500L17 11M8.500 16.500c1.500-2.200 5.500-2.200 7 0"/>'
  };
  S.icon = function (name, cls) {
    const s = S.svg('svg', { viewBox: '0 0 24 24', class: 'icon ' + (cls || ''), 'aria-hidden': 'true', focusable: 'false' });
    s.innerHTML = ICONS[name] || ''; // static strings above only
    return s;
  };

  /* ---------- artwork slots with SVG fallbacks ---------- */
  const petal = (n, rx, ry, d) => Array.from({ length: n }, (_, i) =>
    `<ellipse cx="50" cy="${50 - d}" rx="${rx}" ry="${ry}" transform="rotate(${(360 / n) * i} 50 50)"/>`).join('');
  const flower = (n, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g fill="#fffefb" stroke="#d9cfb8" stroke-width="1.500">${petal(n, 10, 20, 26)}</g><circle cx="50" cy="50" r="9" fill="#f2c566"/></g>`;
  const leaf = (x, y, r, s) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="#73a08f" d="M0 0C10-18 34-20 52-6 38 12 14 14 0 0z"/>`;
  const wrap = (vb, body) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${body}</svg>`);
  const FALLBACK = {
    'daisies-left': () => wrap('0 0 100 105', flower(6, 14, 0, 0.7) + flower(6, 0, 62, 0.36) + flower(6, 58, 58, 0.4)),
    'daisies-right': () => wrap('0 0 100 78', flower(6, 0, 0, 0.6) + flower(6, 54, 34, 0.44)),
    'daisy-leaf': () => wrap('0 0 107 100', leaf(55, 45, -10, 1) + flower(5, 0, 0, 1)),
    'daisy-big': () => wrap('0 0 107 100', leaf(55, 45, -10, 1) + flower(5, 0, 0, 1)),
    'daisy-cluster': () => wrap('0 0 100 104', leaf(44, 20, -30, 0.6) + leaf(10, 88, -5, 0.4) + flower(5, 0, 0, 0.7) + flower(7, 52, 44, 0.46)),
    'stem-double': () => wrap('0 0 64 100', '<path fill="none" stroke="#2c4f4c" stroke-width=".8" d="M30 100C28 70 36 50 44 18M30 66 14 38"/>' + leaf(36, 48, -30, 0.36) + leaf(27, 60, 190, 0.32) + flower(12, 26, -2, 0.36) + flower(9, 0, 20, 0.28)),
    'stem-single': () => wrap('0 0 44 100', '<path fill="none" stroke="#2c4f4c" stroke-width=".8" d="M24 100C20 70 22 50 22 24"/>' + leaf(22, 52, -40, 0.36) + leaf(21, 60, 210, 0.36) + flower(9, 2, 0, 0.4))
  };
  S.art = function (name, cls) {
    const img = h('img', { class: 'art ' + (cls || ''), alt: '', src: `assets/art/${name}.webp`, draggable: 'false' });
    img.addEventListener('error', () => { if (FALLBACK[name]) img.src = FALLBACK[name](); }, { once: true });
    return img;
  };

  /* ---------- hand-lettered headings ---------- */
  S.lettering = function (key, text, variant) {
    text = S.t(text);
    // The PDF lettering is English. Months are numbered keys: they all switch together, so the style does not change from month to month.
    const english = S.lang() === 'en' || key === 'sunny' || key === '2027' || key === 'playlist';
    const L = english && (window.SUNNY_LETTERING || {})[key];
    if (!L) return h('span', { class: `script script-${variant || 'shadow'}` }, text);
    const [vh, w, d] = L;
    const u = 1000 / w; // path units per width unit, keeps outline weight equal between words
    const svg = S.svg('svg', { viewBox: `0 0 1000 ${vh}`, class: `lettering`, 'aria-hidden': 'true', focusable: 'false', style: `--w:${w}` });
    if (variant === 'sticker') svg.append(S.svg('path', { d, fill: '#fff', stroke: '#fff', 'stroke-width': 9 * u, 'stroke-linejoin': 'round' }));
    else svg.append(S.svg('path', { d, class: 'lettering-shadow', transform: `translate(${1.6 * u} ${1.6 * u})` }));
    svg.append(S.svg('path', { d, fill: 'currentColor' }));
    return h('span', { class: 'letter-wrap' }, svg, h('span', { class: 'sr-only' }, text));
  };
  S.title = function (key, text, opts) {
    const o = opts || {};
    return h(o.tag || 'h1', { class: 'page-title ' + (o.class || '') },
      o.daisies === false ? null : S.art('daisies-left', 'daisy-l'),
      S.lettering(key, text, o.variant),
      o.daisies === false ? null : S.art('daisies-right', 'daisy-r'));
  };
  S.footer = () => h('footer', { class: 'signature' }, S.art('daisy-leaf', 'flip'), S.lettering('sunny', '@bysunny', 'sticker'), S.art('daisy-leaf'));

  /* ---------- dates (all local, planner year only) ---------- */
  S.YEAR = 2027;
  const p2 = (n) => String(n).padStart(2, '0');
  S.iso = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  S.fromIso = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  S.addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  S.daysIn = (m) => new Date(S.YEAR, m + 1, 0).getDate();
  S.inYear = (s) => /^2027-\d\d-\d\d$/.test(s) && S.iso(S.fromIso(s)) === s;
  S.today = () => { const t = S.iso(new Date()); return S.inYear(t) ? t : null; };
  S.startDate = () => S.today() || '2027-01-01';
  S.longDate = (s) => { const d = S.fromIso(s); return `${S.DAYS[d.getDay()]}, ${d.getDate()} ${S.MONTHS[d.getMonth()]} ${d.getFullYear()}`; };
  S.monday = (d) => S.addDays(d, -((d.getDay() + 6) % 7));

  /* ---------- money ---------- */
  const isIdr = () => S.state.settings.currency === 'IDR';
  S.parseMoney = function (text) {
    let t = String(text).replace(/[^\d.,-]/g, '');
    if (!/\d/.test(t)) return null;
    const neg = t.startsWith('-');
    t = t.replace(/-/g, '');
    const [group, dec] = isIdr() ? ['.', ','] : [',', '.'];
    // "12,5" typed in dot-decimal mode (or "12.5" in IDR) is clearly a decimal, not a group of three.
    const parts = t.split(group);
    if (!t.includes(dec) && parts.length === 2 && parts[1].length !== 3) t = parts.join(dec);
    t = t.split(group).join('');
    // Two or more decimal marks ("1.500.000" in dot-decimal mode) can only be thousands.
    if (t.split(dec).length > 2) t = t.split(dec).join('');
    const i = t.indexOf(dec);
    if (i >= 0) t = t.slice(0, i) + '.' + t.slice(i + 1).split(dec).join('');
    const n = Math.round(parseFloat(t) * 100) / 100;
    if (!Number.isFinite(n) || n > 1e13) return null;
    return neg ? -n : n;
  };
  S.fmt = function (n, symbol) {
    if (n == null) return '';
    const whole = Number.isInteger(n);
    const s = Math.abs(n).toLocaleString(isIdr() ? 'id-ID' : 'en-US', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 });
    const sym = !symbol ? '' : isIdr() ? 'Rp ' : S.state.settings.currency === 'USD' ? '$' : '';
    return (n < 0 ? '-' : '') + sym + s;
  };
  // Sum in hundredths so 0.1 + 0.2 stays 0.3.
  S.sum = (rows, key) => rows.reduce((t, r) => t + Math.round((r[key] || 0) * 100), 0) / 100;

  /* ---------- form controls bound to state ---------- */
  const autoGrow = !(window.CSS && CSS.supports && CSS.supports('field-sizing', 'content'));
  function grow(el) { if (autoGrow && el.isConnected) { el.style.height = 'auto'; el.style.height = el.scrollHeight + 'px'; } }
  S.growAll = (root) => { if (autoGrow) root.querySelectorAll('textarea').forEach(grow); };

  function changed(o) { if (o.on) o.on(); S.save(); }

  /* One ruled line. Wraps instead of clipping; Enter moves to the next line. */
  S.line = function (obj, key, opts) {
    const o = opts || {};
    const el = h('textarea', {
      class: 'line ' + (o.class || ''), rows: '1', 'aria-label': o.label, placeholder: o.placeholder, value: obj[key], enterkeyhint: 'next', maxlength: o.max || 500,
      oninput: () => {
        if (/\n/.test(el.value)) el.value = el.value.replace(/\s*\n\s*/g, ' ');
        obj[key] = el.value; grow(el); changed(o);
      },
      onkeydown: (e) => {
        if (e.key !== 'Enter' || e.isComposing) return;
        e.preventDefault();
        const scope = el.closest('[data-lines]') || document;
        const all = [...scope.querySelectorAll('textarea.line')];
        const next = all[all.indexOf(el) + 1];
        if (next) next.focus(); else el.blur();
      }
    });
    return el;
  };
  S.area = function (obj, key, opts) {
    const o = opts || {};
    const el = h('textarea', {
      class: 'area ' + (o.class || ''), rows: o.rows || 3, style: { '--rows': o.rows || 3 }, 'aria-label': o.label, placeholder: o.placeholder, value: obj[key], maxlength: o.maxlength || 50000,
      oninput: () => { obj[key] = el.value; grow(el); changed(o); }
    });
    return el;
  };
  S.input = function (obj, key, opts) {
    const o = opts || {};
    const el = h('input', {
      class: o.class, type: o.type || 'text', min: o.min, max: o.max, 'aria-label': o.label, placeholder: o.placeholder, value: obj[key], maxlength: o.type ? null : o.maxlength || 300,
      oninput: () => { obj[key] = el.value; changed(o); }
    });
    return el;
  };
  S.check = function (obj, key, opts) {
    const o = opts || {};
    const el = h('input', {
      type: 'checkbox', class: 'chk ' + (o.class || ''), 'aria-label': o.label, checked: !!obj[key], disabled: o.disabled,
      onchange: () => { obj[key] = el.checked; changed(o); }
    });
    return el;
  };
  // Separators are about half as wide as digits.
  S.charWidth = (t) => Math.max(1, t.length - (t.match(/[.,]/g) || []).length / 2);
  S.money = function (obj, key, opts) {
    const o = opts || {};
    const fit = () => { el.dataset.long = el.value.length > 12 ? '2' : el.value.length > 8 ? '1' : '0'; el.style.setProperty('--n', S.charWidth(el.value)); };
    const el = h('input', {
      class: 'money', type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-label': o.label, value: S.fmt(obj[key]),
      oninput: () => { obj[key] = S.parseMoney(el.value); fit(); changed(o); },
      onblur: () => { el.value = S.fmt(obj[key]); fit(); },
      onkeydown: (e) => {
        if (e.key !== 'Enter') return;
        const all = [...(el.closest('[data-lines]') || document).querySelectorAll('input.money')];
        const next = all[all.indexOf(el) + 1];
        if (next) next.focus(); else el.blur();
      }
    });
    fit();
    return el;
  };
  S.select = function (options, value, onchange, label, cls) {
    const el = h('select', { 'aria-label': label, class: cls, onchange: () => onchange(el.value) },
      options.map(([v, t]) => h('option', { value: v }, t)));
    el.value = String(value);
    return el;
  };
  S.stars = function (obj, key, opts) {
    const o = opts || {};
    const wrap = h('div', { class: 'stars', role: 'group', 'aria-label': o.label || 'Rating' });
    const draw = () => [...wrap.children].forEach((b, i) => {
      b.classList.toggle('on', i < obj[key]);
      b.setAttribute('aria-pressed', String(i < obj[key]));
    });
    for (let i = 1; i <= 5; i++) {
      wrap.append(h('button', { type: 'button', 'aria-label': `${i} star${i > 1 ? 's' : ''}`, onclick: () => { obj[key] = obj[key] === i ? 0 : i; draw(); changed(o); } }, S.icon('star')));
    }
    draw();
    return wrap;
  };
  S.btn = (label, onclick, opts) => {
    const o = opts || {};
    return h('button', { type: 'button', class: 'btn ' + (o.class || ''), onclick, 'aria-label': o.aria, disabled: o.disabled, title: o.title }, o.icon ? S.icon(o.icon) : null, label);
  };
  S.iconBtn = (icon, aria, onclick, cls, disabled) => h('button', { type: 'button', class: 'icon-btn ' + (cls || ''), 'aria-label': aria, title: aria, onclick, disabled }, S.icon(icon));
  /* Icon with its name underneath, so nobody has to guess what it does. */
  S.toolBtn = (icon, caption, aria, onclick, cls, disabled) => h('button', { type: 'button', class: 'tool ' + (cls || ''), 'aria-label': aria, title: aria, onclick, disabled }, h('span', { class: 'disc' }, typeof icon === 'string' ? S.icon(icon) : icon), h('small', null, caption));
  // "Portrait Edition" drops the word Edition when space is short; Indonesian puts that word first.
  const segmentText = (t) => {
    if (!t.endsWith(' Edition')) return t;
    const name = t.replace(' Edition', '');
    return S.lang() === 'id' ? [h('span', { class: 'ed' }, 'Edisi '), name] : [name, h('span', { class: 'ed' }, ' Edition')];
  };
  S.segments = (items, value, onpick, label) => h('div', { class: 'segments', role: 'group', 'aria-label': label },
    items.map(([v, t, icon]) => h('button', { type: 'button', 'aria-pressed': String(v === value), 'aria-label': icon ? t : null, title: icon ? t : null, onclick: () => onpick(v) }, icon ? S.icon(icon) : null, h('span', null, segmentText(t)))));

  /* ---------- toasts and dialogs ---------- */
  let toastTimer;
  S.toast = function (msg, action, sticky) {
    const box = document.getElementById('toast');
    clearTimeout(toastTimer);
    box.replaceChildren(h('span', null, msg),
      action ? h('button', { type: 'button', onclick: () => { S.hideToast(); action.run(); } }, action.label) : '',
      sticky ? S.iconBtn('x', 'Dismiss', () => S.hideToast()) : '');
    box.hidden = false;
    if (!sticky) toastTimer = setTimeout(S.hideToast, action ? 8000 : 3500);
  };
  S.hideToast = () => { document.getElementById('toast').hidden = true; };

  S.dialog = function (title, body, opts) {
    const o = opts || {};
    const back = document.activeElement;
    const dlg = h('dialog', { class: 'dialog ' + (o.class || ''), 'aria-label': title });
    dlg.close_ = () => dlg.close();
    dlg.append(h('div', { class: 'dialog-head' }, h('h2', null, title), S.iconBtn('x', 'Close', () => dlg.close())),
      h('div', { class: 'dialog-body' }, body), o.actions ? h('div', { class: 'dialog-actions' }, o.actions) : '');
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { dlg.remove(); if (o.onclose) o.onclose(); if (back && back.isConnected) back.focus({ preventScroll: true }); });
    document.body.append(dlg);
    dlg.showModal();
    S.growAll(dlg);
    return dlg;
  };
  S.confirm = (title, message, yes) => new Promise((resolve) => {
    let ok = false;
    const dlg = S.dialog(title, h('p', null, message), {
      class: 'small', onclose: () => resolve(ok),
      actions: [S.btn('Cancel', () => dlg.close(), { class: 'quiet' }), S.btn(yes, () => { ok = true; dlg.close(); }, { class: 'danger' })]
    });
  });

  /* ---------- image cards ---------- */
  // Uploads are shrunk before storing: browsers cap localStorage at roughly 5 MB.
  S.shrink = (file, max) => new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const c = h('canvas');
      c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
      const g = c.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', 0.8));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('unreadable image')); };
    img.src = url;
  });
  S.safeUrl = function (u) {
    try { const x = new URL(u, 'https://x.invalid/'); return x.protocol === 'https:' || x.protocol === 'http:' ? u : ''; } catch (e) { return ''; }
  };
  const safeImage = S.safeImage = (u) => (/^data:image\/(png|jpeg|webp|gif);base64,/.test(u) ? u : S.safeUrl(u));
  S.imageSlot = function (obj, opts) {
    const o = opts || {};
    const btn = h('button', { type: 'button', class: 'image-slot ' + (o.class || ''), onclick: open });
    function draw() {
      const src = safeImage(obj.img);
      const img = src ? h('img', { src, alt: '' }) : null;
      if (img) img.addEventListener('error', () => { img.replaceWith(S.icon('image')); });
      btn.replaceChildren(img || S.icon('image'));
      btn.setAttribute('aria-label', S.t(`${src ? 'Change' : 'Add'} image: ${o.label}`));
    }
    function set(v) { obj.img = v; draw(); changed(o); }
    function open() {
      const file = h('input', { type: 'file', accept: 'image/*', class: 'file', 'aria-label': 'Choose an image file', onchange: async () => {
        if (!file.files[0]) return;
        try { set(await S.shrink(file.files[0], 480)); dlg.close(); } catch (e) { S.toast('That file could not be read as an image.'); }
      } });
      const path = h('input', { type: 'text', placeholder: 'assets/user/photo.jpg or https://...', value: obj.img.startsWith('data:') ? '' : obj.img });
      const dlg = S.dialog(o.label, [
        h('label', { class: 'field' }, 'Upload from this device', file),
        h('form', { class: 'field', onsubmit: (e) => { e.preventDefault(); const v = path.value.trim(); if (v && !S.safeUrl(v)) return S.toast('Use an assets/ path or an http(s) address.'); set(v); dlg.close(); } },
          h('label', null, 'Or use a file in assets/ or a web address', path), h('button', { class: 'btn', type: 'submit' }, 'Use this image'))
      ], { class: 'small', actions: obj.img ? [S.btn('Remove image', () => { set(''); dlg.close(); }, { class: 'quiet' })] : null });
    }
    draw();
    return btn;
  };
})();
