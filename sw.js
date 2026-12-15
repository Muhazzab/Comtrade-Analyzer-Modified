// Comtrade Analyzer service worker: lets the installed app (Android, iPhone, desktop) open offline.
// The page itself is fetched from the network first, so a new upload to GitHub Pages shows at once;
// the cached copy is only used when there is no connection. The chart / export libraries are kept with
// the app in lib/ (1.44.0, no CDN) and have fixed version numbers in their names, so they are served from
// the cache once fetched.
const CACHE = 'comtrade-analyzer-v2';
const APP_SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
const LIBS = ['./lib/chart-4.6.2.umd.min.js', './lib/hammer-2.0.8.min.js', './lib/chartjs-plugin-zoom-2.0.1.min.js', './lib/xlsx-0.18.5.full.min.js']
    .map(u => new URL(u, self.location).href);

self.addEventListener('install', (e) => {
    e.waitUntil(caches.open(CACHE).then(c => Promise.all(
        [...APP_SHELL, ...LIBS].map(u => c.add(u).catch(() => {}))   // one missing file never blocks the install
    )).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
    e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('comtrade-analyzer-') && k !== CACHE).map(k => caches.delete(k))))
        .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
    const req = e.request;
    if (req.method !== 'GET') return;
    const url = new URL(req.url);
    if (LIBS.includes(req.url)) {                      // fixed-version library: cache first
        e.respondWith(caches.match(req.url).then(hit => hit || fetch(req).then(res => {
            if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req.url, copy)); }
            return res;
        })));
        return;
    }
    if (url.origin !== self.location.origin) return;
    // the app page and its own files: network first, cached copy when offline
    e.respondWith(fetch(req).then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req.mode === 'navigate' ? './' : req, copy)); }
        return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || (req.mode === 'navigate' ? caches.match('./') : undefined))
        .then(hit => hit || Response.error())));
});
