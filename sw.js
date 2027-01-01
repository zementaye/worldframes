// Lets the app install and open offline. The page is always fetched fresh when online;
// pinned scripts and your photo thumbnails are cached on the device.
const CACHE = 'wf-shell-v8', PHOTOS = 'wf-photos-v1', SHARE = 'wf-share';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== PHOTOS && k !== SHARE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method === 'POST' && u.pathname === '/share-target') {   // photos shared from the phone's Share menu
    e.respondWith((async () => {
      try {
        const fd = await r.formData();
        const files = fd.getAll('photos').filter((f) => f && f.type && f.type.startsWith('image/')).slice(0, 20);
        await caches.delete(SHARE);
        const c = await caches.open(SHARE);
        await Promise.all(files.map((f, i) => c.put('/shared/' + i, new Response(f, { headers: { 'Content-Type': f.type } }))));
      } catch (err) {}
      return Response.redirect('/?shared=1', 303);
    })());
    return;
  }
  if (r.method !== 'GET') return;
  if (u.hostname === 'cdn.jsdelivr.net') {
    e.respondWith(caches.open(CACHE).then(async (c) => {
      const hit = await c.match(r); if (hit) return hit;
      const res = await fetch(r); if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res;
    }));
    return;
  }
  if (u.origin !== location.origin) return;
  if (u.pathname === '/api/photo') {            // photos never change once saved: cache first
    e.respondWith(caches.open(PHOTOS).then(async (c) => {
      const hit = await c.match(r); if (hit) return hit;
      const res = await fetch(r); if (res.ok) c.put(r, res.clone()); return res;
    }));
    return;
  }
  if (u.pathname.startsWith('/api/')) return;
  if (u.pathname.startsWith('/travel')) {      // checklist code must also work offline
    e.respondWith(caches.open(CACHE).then((c) => fetch(r).then((res) => { if (res.ok) c.put(r, res.clone()); return res; }).catch(() => c.match(r))));
    return;
  }
  e.respondWith(
    fetch(r).then((res) => {
      if (r.mode === 'navigate' && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('/', copy)); }
      return res;
    }).catch(() => caches.match(r.mode === 'navigate' ? '/' : r))
  );
});
