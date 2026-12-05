const CACHE_NAME = 'elsa-jaya-pwa-shell-v3';
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './favicon-32.png'
];

self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      // Cache tiap file satu per satu agar 1 file yang gagal tidak menggagalkan instalasi Service Worker
      return Promise.all(
        SHELL_ASSETS.map(function(assetUrl) {
          return cache.add(assetUrl).catch(function() {});
        })
      );
    }).then(function() {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(key) {
          return key !== CACHE_NAME;
        }).map(function(oldKey) {
          return caches.delete(oldKey);
        })
      );
    }).then(function() {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function(event) {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Jangan intercept request ke Google Apps Script / domain lain agar data selalu real-time
  if (url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    fetch(req)
      .then(function(networkRes) {
        if (networkRes && networkRes.status === 200) {
          const cloned = networkRes.clone();
          caches.open(CACHE_NAME).then(function(cache) {
            cache.put(req, cloned).catch(function() {});
          });
        }
        return networkRes;
      })
      .catch(function() {
        return caches.match(req).then(function(cached) {
          return cached || caches.match('./index.html');
        });
      })
  );
});
