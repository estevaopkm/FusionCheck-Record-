/* Guarda o programa para funcionar sem internet. Os dados das fichas não passam por aqui. */
const V = 'fcr-44fe10ce8d0b', ARQ = ['./', 'index.html', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(ARQ)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('fcr-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => { const c = await caches.open(V), g = await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' ? await c.match('index.html') : null);
    const rede = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }); if (!g) return rede; if (e.request.mode !== 'navigate') { rede.catch(() => {}); return g; }
    return Promise.race([rede.catch(() => g), new Promise(s => setTimeout(() => s(g), 3000))]); })()); });
