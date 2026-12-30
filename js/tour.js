/* Guided tour: points at the real controls one by one. In Indonesian or English. */
(function () {
  'use strict';
  const S = window.Sunny, h = S.h;
  const $$ = (sel) => [...document.querySelectorAll(sel)].find((el) => el.getClientRects().length);
  const UI = {
    id: { next: 'Lanjut', back: 'Kembali', skip: 'Lewati', done: 'Selesai', of: (a, b) => `${a} dari ${b}`, title: 'Tur penggunaan' },
    en: { next: 'Next', back: 'Back', skip: 'Skip', done: 'Done', of: (a, b) => `${a} of ${b}`, title: 'Guided tour' }
  };

  /* route: page to show. at: selectors, first visible one is highlighted. A step whose control is not on screen is left out. */
  const steps = () => {
    const phone = S.layout.compact;
    return [
      { route: 'menu',
        id: ['Selamat datang!', 'Tur ini sekitar satu menit. Kamu akan melihat fungsi tiap tombol. Catatanmu tidak akan berubah.'],
        en: ['Welcome!', 'This takes about a minute and shows what each button does. Nothing in your planner will change.'] },
      { route: 'menu', at: ['#page .taped'],
        id: ['Main Menu', 'Ketuk salah satu kartu untuk membuka halamannya.'],
        en: ['Main Menu', 'Tap any card to open that page.'] },
      { route: 'menu', at: ['#tabs-top'],
        id: ['Tab cepat', 'Calendar: kalender 2027. Favorites: halaman yang kamu tandai bintang. Notes: catatan. To-Do: daftar tugas.'],
        en: ['Quick tabs', 'Calendar: all of 2027. Favorites: pages you starred. Notes: your notes. To-Do: your task list.'] },
      { route: 'menu', at: ['#bottom-months', '#tabs-month'],
        id: ['Tab bulan', (phone ? 'Geser ke samping, lalu ketuk' : 'Klik') + ' JAN sampai DEC untuk membuka kalender bulan itu.'],
        en: ['Month tabs', (phone ? 'Swipe sideways, then tap' : 'Click') + ' JAN to DEC to open that month.'] },
      { route: 'menu', at: ['#open-drawer', '#tabs-side'],
        id: phone ? ['Semua halaman', 'Pages membuka daftar semua halaman, lengkap dengan ikonnya.'] : ['Tab halaman', 'Halaman yang sering dipakai ada di sini. Sisanya ada di Main Menu.'],
        en: phone ? ['Every page', 'Pages opens the full list, with an icon for each page.'] : ['Page tabs', 'Pages you will use often are here. The rest are in the Main Menu.'] },
      { route: 'month/1', at: ['#page .cal-day:not(.out)'],
        id: ['Tambah acara', 'Ketuk tanggal untuk menulis acara dan catatan hari itu.'],
        en: ['Add an event', 'Tap a date to write events and notes for that day.'] },
      { route: 'todo', at: ['#page .pill-row'],
        id: ['Menulis', 'Ketuk baris kosong lalu ketik. Semua tersimpan otomatis di browser ini. Lingkaran di kiri untuk menandai selesai.'],
        en: ['Writing', 'Tap an empty line and type. Everything is saved automatically in this browser. The circle on the left marks it done.'] },
      { route: 'notes', at: ['#fab .btn'],
        id: ['Tombol +', 'Membuat catatan baru. Di To-Do List, tombol yang sama menambah tugas.'],
        en: ['The + button', 'Starts a new note. On the To-Do List, the same button adds a task.'] },
      { route: 'notes', at: ['#page .all-notes'],
        id: ['Semua catatan', 'All notes berisi daftar semua catatan yang pernah kamu tulis. Bisa dicari dan dibuka lagi.'],
        en: ['All notes', 'A list of every note you have written, ready to search and open again.'] },
      { route: 'todo', at: ['#to-cover'],
        id: ['Cover', 'Kembali ke halaman sampul.'],
        en: ['Cover', 'Goes back to the front cover.'] },
      { route: 'todo', at: ['#tools .view-tool', '#tools .segments'],
        id: ['Tampilan', 'Pilih bentuk planner. Portrait: buku dengan ring di atas. Landscape: buku melebar. Auto: mengikuti ukuran layar. Isinya tetap sama.'],
        en: ['View', 'Choose how the planner looks. Portrait: rings on top. Landscape: a wide book. Auto: follows your screen. Your writing stays the same.'] },
      { route: 'todo', at: ['#tools .fave'],
        id: ['Favorite', 'Ketuk bintang ini untuk menyimpan halaman yang sedang dibuka ke tab Favorites.'],
        en: ['Favorite', 'Tap this star to add the page you are on to the Favorites tab.'] },
      { route: 'todo', at: ['#tools .me'],
        id: ['Profile', 'Isi nama dan fotomu. Keduanya tampil di sampul.'],
        en: ['Profile', 'Add your name and photo. Both appear on the cover.'] },
      { route: 'todo', at: ['#tools .gear'],
        id: ['Settings', 'Atur ukuran teks dan mata uang, serta simpan backup. Lakukan backup sesekali karena data hanya ada di browser ini. Tur ini juga bisa diulang dari sini.'],
        en: ['Settings', 'Change text size and currency, and save a backup. Back up now and then, because your data is only in this browser. You can also replay this tour here.'] }
    ];
  };

  S.lang = () => S.state.settings.lang || (/^(id|ms|jv|su)\b/i.test(navigator.language || '') ? 'id' : 'en');
  S.langPick = (after) => S.segments([['id', 'Indonesia'], ['en', 'English']], S.lang(), (v) => { S.state.settings.lang = v; S.save(); after(); }, 'Bahasa / Language');

  S.startTour = function () {
    if (document.querySelector('dialog.tour')) return;
    const home = location.hash || '#/cover';
    let at = 0, timer;
    const hole = h('div', { class: 'tour-hole' }), card = h('div', { class: 'tour-card' });
    const dlg = h('dialog', { class: 'tour', 'aria-labelledby': 'tour-title' }, hole, card);

    const target = () => { for (const sel of steps()[at].at || []) { const el = $$(sel); if (el) return el; } return null; };
    function place() {
      const el = target(), W = window.innerWidth, H = window.innerHeight, gap = 14, edge = 10;
      const c = card.getBoundingClientRect();
      const mid = (v, size, max) => Math.max(edge, Math.min(v - size / 2, max - size - edge));
      if (!el) { hole.className = 'tour-hole none'; card.style.left = mid(W / 2, c.width, W) + 'px'; card.style.top = mid(H / 2, c.height, H) + 'px'; return; }
      const r = el.getBoundingClientRect(), pad = 5;
      const l = Math.max(3, r.left - pad), t = Math.max(3, r.top - pad), R = Math.min(W - 3, r.right + pad), B = Math.min(H - 3, r.bottom + pad);
      hole.className = 'tour-hole';
      Object.assign(hole.style, { left: l + 'px', top: t + 'px', width: R - l + 'px', height: B - t + 'px' });
      let x = mid((l + R) / 2, c.width, W), y;
      if (B + gap + c.height + edge <= H) y = B + gap;
      else if (t - gap - c.height >= edge) y = t - gap - c.height;
      else { // tall target: sit beside it
        y = mid((t + B) / 2, c.height, H);
        x = R + gap + c.width + edge <= W ? R + gap : Math.max(edge, l - gap - c.width);
      }
      card.style.left = x + 'px'; card.style.top = y + 'px';
    }
    function draw(focus) {
      const all = steps(), s = all[at], lang = S.lang(), t = UI[lang], last = at === all.length - 1;
      const go = S.btn(last ? t.done : t.next, () => (last ? dlg.close() : show(at + 1)), { class: 'tour-next' });
      card.lang = lang;
      card.replaceChildren(
        h('div', { class: 'tour-top' }, h('span', { class: 'count' }, t.of(at + 1, all.length)), S.langPick(() => draw(true))),
        h('div', { 'aria-live': 'polite' }, h('h2', { id: 'tour-title' }, s[lang][0]), h('p', null, s[lang][1])),
        h('div', { class: 'tour-actions' }, last ? h('span') : S.btn(t.skip, () => dlg.close(), { class: 'plain' }), at ? S.btn(t.back, () => show(at - 1), { class: 'quiet' }) : null, go));
      place();
      if (focus) go.focus({ preventScroll: true });
    }
    function show(i) {
      const step = i < at ? -1 : 1;
      at = i;
      const s = steps()[at];
      const ready = () => {
        const el = target();
        if (s.at && !el && at > 0 && at < steps().length - 1) return show(at + step);
        if (el && el.closest('#page')) el.scrollIntoView({ block: 'center', behavior: 'instant' }); else window.scrollTo({ top: 0, behavior: 'instant' });
        draw(true);
      };
      if (location.hash === '#/' + s.route) return ready();
      window.addEventListener('hashchange', () => requestAnimationFrame(ready), { once: true });
      location.replace('#/' + s.route);
    }
    const onScroll = () => place();
    const onResize = () => { clearTimeout(timer); timer = setTimeout(() => { S.applySettings(); S.render(true); show(at); }, 180); };
    dlg.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' && at < steps().length - 1) show(at + 1);
      if (e.key === 'ArrowLeft' && at > 0) show(at - 1);
    });
    dlg.addEventListener('close', () => {
      clearTimeout(timer);
      window.removeEventListener('resize', onResize); window.removeEventListener('scroll', onScroll);
      dlg.remove();
      if (location.hash !== home) location.replace(home);
    });
    window.addEventListener('resize', onResize); window.addEventListener('scroll', onScroll, { passive: true });
    S.state.settings.toured = true; S.save();
    document.body.append(dlg);
    dlg.showModal();
    show(0);
  };

  /* Offered once, the first time someone opens a page. */
  S.offerTour = function () {
    if (S.state.settings.toured || document.querySelector('dialog[open]')) return;
    S.state.settings.toured = true; S.save();
    let start = false;
    const body = h('div', null);
    const dlg = S.dialog('Sunny Planner', body, { class: 'small offer', onclose: () => { if (start) S.startTour(); } });
    const draw = () => {
      const id = S.lang() === 'id';
      body.lang = S.lang();
      body.replaceChildren(S.langPick(draw), h('h3', null, id ? 'Baru di sini?' : 'New here?'),
        h('p', null, id ? 'Ikuti tur singkat untuk mengenal tiap tombol. Bisa diulang kapan saja dari Settings.' : 'Take a short tour of what each button does. You can replay it any time from Settings.'),
        h('div', { class: 'button-row' }, S.btn(id ? 'Mulai tur' : 'Start tour', () => { start = true; dlg.close(); }), S.btn(id ? 'Nanti saja' : 'Not now', () => dlg.close(), { class: 'quiet' })));
    };
    draw();
  };
})();
