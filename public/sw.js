const CACHE_NAME = 'parkingshare-v1';
const PRECACHE_URLS = ['/', '/manifest.json', '/index.html', '/favicon.ico'];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.map((key) => { if (key !== CACHE_NAME) return caches.delete(key); })
    ))
  );
  self.clients.claim();
});

// Simple runtime caching: network first for API, cache first for static assets
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // API calls - network first
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(request)
        .then((resp) => { const copy = resp.clone(); caches.open(CACHE_NAME).then(cache=>cache.put(request, copy)); return resp; })
        .catch(()=>caches.match(request))
    );
    return;
  }

  // Static assets - cache first
  if (request.destination === 'image' || request.destination === 'style' || request.destination === 'script'){
    event.respondWith(caches.match(request).then((resp)=>resp || fetch(request).then(r=>{ const c=r.clone(); caches.open(CACHE_NAME).then(cache=>cache.put(request,c)); return r })));
    return;
  }

  // Fallback to network
  event.respondWith(fetch(request).catch(()=>caches.match(request)));
});
