const CACHE_NAME = 'index-v1';
const assets = [
  './',
  './index.html',
  './manifest.json',
  './logo.png'
];

// Install and Cache Assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Caching assets');
      return cache.addAll(assets);
    })
  );
});

// Fetch Strategy: Cache first, then Network
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      // Return cached file if found, otherwise fetch from internet
      return cachedResponse || fetch(event.request);
    })
  );
});