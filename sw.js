/* Retirement worker for the blog's Workbox 3.3.0 worker at /sw.js. */
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const scope = self.registration.scope;
    if (new URL(scope).pathname === '/') {
      await Promise.all([
        caches.delete('workbox-precache-' + scope),
        caches.delete('workbox-runtime-' + scope),
      ]);
    }
    await self.clients.claim();
    await self.registration.unregister();
  })());
});
