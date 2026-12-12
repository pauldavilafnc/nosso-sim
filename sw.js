const CACHE = 'nosso-sim-pwa-v491';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('nosso-sim-pwa-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
 const r = e.request; if (r.method !== 'GET' || r.mode !== 'navigate' || !r.url.startsWith(self.registration.scope)) return;
 e.respondWith(fetch(r).then(async res => { if (res.ok) { const c = await caches.open(CACHE); await c.put(new URL('./index.html', self.registration.scope).href, res.clone()); } return res; }).catch(() => caches.match(new URL('./index.html', self.registration.scope).href)));
});
