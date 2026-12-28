/* Retirement worker for the blog's Workbox 3.3.0 worker at /sw.js. */
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const scope = self.registration.scope;
    if (new URL(scope).pathname === '/') {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter(key => key.startsWith('workbox-') && key.endsWith(scope))
          .map(key => caches.delete(key)),
      );
    }
    await self.clients.claim();
    await self.registration.unregister();
  })());
});
