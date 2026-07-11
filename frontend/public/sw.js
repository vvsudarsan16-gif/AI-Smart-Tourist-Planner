const CACHE_NAME = 'voyager-pwa-cache-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/favicon.ico',
  '/manifest.json'
];

// Install Event - Caching basic shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[Service Worker] Pre-caching application shell assets.');
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate Event - Cleaning old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            console.log('[Service Worker] Deleting obsolete cache:', cache);
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Cache-First fallback to Network
self.addEventListener('fetch', (event) => {
  // Only intercept HTTP/HTTPS queries (skip chrome-extension:// or internal requests)
  if (!event.request.url.startsWith('http')) return;

  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response; // Return cached shell asset
        }
        
        return fetch(event.request)
          .then((networkResponse) => {
            // Dynamic cache for loaded scripts/assets (skip caching API endpoints)
            if (networkResponse && networkResponse.status === 200 && !event.request.url.includes('/api/')) {
              const cacheCopy = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(event.request, cacheCopy);
              });
            }
            return networkResponse;
          })
          .catch((err) => {
            console.log("[Service Worker] Fetch failed, client is offline.", err);
            // Default browser offline fallback is handled natively
          });
      })
  );
});
