/* Offline copy of the app shell. Network first, so a new deploy shows up on the next online visit. */
const CACHE = 'sunny-planner-2027-v6';
const art = ['bookshelf', 'cover-landscape', 'cover-portrait', 'daisies-left', 'daisies-right', 'daisy-big', 'daisy-cluster', 'daisy-leaf', 'paper-green', 'stem-double', 'stem-single', 'taped-card', 'torn-dark-bottom', 'torn-dark-top', 'torn-menu-bottom', 'torn-top', 'torn-wide'];
const fonts = ['caveat-latin-600', 'kaushan-script-latin-400', 'montserrat-latin-500', 'montserrat-latin-600', 'montserrat-latin-700', 'poppins-latin-400', 'poppins-latin-500', 'poppins-latin-700', 'space-mono-latin-400'];
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'css/base.css', 'css/notebook.css', 'css/pages.css', 'css/print.css',
  'js/lettering.js', 'js/util.js', 'js/i18n.js', 'js/store.js', 'js/pages-planning.js', 'js/pages-journal.js', 'js/tour.js', 'js/app.js', 'assets/icons/icon-192.png',
  ...art.map((n) => `assets/art/${n}.webp`), ...fonts.map((n) => `assets/fonts/${n}-normal.woff2`)];

self.addEventListener('install', (e) => {
  // Added one by one: art slots may be removed or swapped, and one missing file must not block the rest.
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('sunny-planner-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(e.request);
      if (res.ok) cache.put(e.request, res.clone());
      return res;
    } catch (err) {
      return (await cache.match(e.request, { ignoreSearch: true })) || Response.error();
    }
  })());
});
