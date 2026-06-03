const CACHE_NAME = 'brainbridge-pro-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/tasks.html',
  '/notes.html',
  '/goals.html',
  '/analytics.html',
  '/settings.html',
  '/assets/css/style.css',
  '/assets/js/app.js',
  '/assets/js/tasks.js',
  '/assets/js/timer.js',
  '/assets/js/analytics.js',
  '/assets/js/goals.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});