// Code Quest service worker: precache the app so lessons work offline after the first load.
// Only same-origin GET requests are cached; AI API calls always go to the network.
const CACHE = 'codeQuest-sw10-202612060335-102a39abd0';
const FILES = ["./","app.css","app.js","family-sync.js","family-wallet.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","index.html","kit/music.js","kit/ocarina.js","kit/pack.js","kit/skin.js","manifest.webmanifest","templates/arcade-shooter.html","templates/platformer.html","templates/puzzle-match.html","templates/temple-adventure.html","trials.js"];
self.addEventListener('install', (e) => {
  // fresh copies from the server (never from the browser's HTTP cache), so a new version can't be filled with old files
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('codeQuest-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// The app shell (the page, app.js, app.css) is network-first so an update always shows when online;
// kit/ and templates/ stay cache-first.
const SHELL = /(\/|\/index\.html|\/app\.js|\/app\.css)$/;
function putCopy(req, res) { if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; }
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.cache === 'no-store' || /\/v1\//.test(url.pathname)) return; // never cache API answers
  if (req.mode === 'navigate' || SHELL.test(url.pathname)) {
    e.respondWith(fetch(url.href, { cache: 'no-cache', credentials: 'same-origin' }).then((res) => putCopy(req, res))
      .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./') : Response.error()))));
    return;
  }
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => putCopy(req, res))
      .catch(() => (req.mode === 'navigate' ? caches.match('./') : Response.error())))
  );
});
