const CACHE = 'smart-look-v3';
const CORE = ['./', './index.html', './manifest.json', './data/products.json', './data/i18n.json',
  './images/wasp-8.jpg', './images/blaze-pro.jpg', './images/court-air.jpg',
  './images/street-onyx.jpg', './images/trail-terra.jpg', './images/hoop-apex.jpg',
  './images/pulse-court.jpg', './images/solaris-retro.jpg',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-192.png', './icons/maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Cache-first; CDN (Tailwind, fonts, Font Awesome) di-cache saat pertama kali dimuat online
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match('./index.html'))));
});
