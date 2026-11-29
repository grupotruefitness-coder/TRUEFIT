const CACHE_NAME = 'true-fitness-v8';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './Logo.jpeg',
  './perfil1.jpeg',
  './perfil2.jpeg',
  './perfil3.jpeg',
  './perfil4.jpeg',
  './pesas.jpeg',
  './pesas2.jpeg',
  './pesas3.jpg',
  './pesas4.jpeg',
  './definicionmuscular.jpeg',
  './fullbody.jpeg',
  './fuerzapotencia.jpeg',
  './nutricion.jpg',
  './comidasana.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return (
        cached ||
        fetch(event.request).catch(() => caches.match('./index.html'))
      );
    })
  );
});