'use strict';
const CACHE = 'sword-arena-pwa-v4-controls';
const FILES = [
  './', './index.html', './manifest.json', './icon-192.png', './icon-512.png',
  './8-13-game.g0.txt', './9-14-game.g1.txt', './10-15-game.g2.txt',
  './11-16-game.g3.txt', './12-17-game.g4.txt', './13-18-game.g5.txt', './14-19-game.g6.txt'
];
self.addEventListener('install', event => {
  // Installation succeeds only after the complete game is saved.
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('sword-arena-pwa-') && name !== CACHE).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (event.request.mode === 'navigate') {
      return (await cache.match('./index.html')) || fetch(event.request);
    }
    return (await cache.match(event.request)) || fetch(event.request);
  })());
});
