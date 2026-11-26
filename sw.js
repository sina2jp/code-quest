// Code Quest service worker: precache the app so lessons work offline after the first load.
// Only same-origin GET requests are cached; AI API calls always go to the network.
const CACHE = 'codeQuest-202611262037-4d50caa4ef';
const FILES = ["./","app.css","app.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","index.html","kit/music.js","kit/ocarina.js","kit/pack.js","kit/skin.js","manifest.webmanifest","templates/arcade-shooter.html","templates/platformer.html","templates/puzzle-match.html","templates/temple-adventure.html"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('codeQuest-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.cache === 'no-store' || /\/v1\//.test(url.pathname)) return; // never cache API answers
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => (req.mode === 'navigate' ? caches.match('./') : Response.error())))
  );
});
