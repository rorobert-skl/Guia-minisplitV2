const CACHE_NAME = "guia-minisplit-v2";
const ARCHIVOS = [
  "./",
  "./index.html",
  "./styles.css",
  "./datos_videos.js",
  "./datos_codigos.js",
  "./app.js",
  "./manifest.json"
  "./icono.png"

];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ARCHIVOS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(resp => resp || fetch(e.request))
  );
});
