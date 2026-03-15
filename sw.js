const CACHE_NAME = 'spelling-bee-cache-v1';
const urlsToCache = [
  './spelling_bee.html',
  './manifest.json',
  './icon.png'
];

// 安裝 Service Worker 並快取檔案
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// 攔截網路請求，提供離線支援
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // 如果在快取中找到，就直接從手機讀取；否則才透過網路抓取
        return response || fetch(event.request);
      })
  );
});