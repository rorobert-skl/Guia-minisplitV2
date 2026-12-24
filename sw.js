const CACHE_NAME = "guia-minisplit-v4";
const ARCHIVOS = [
  "./",
  "./index.html",
  "./styles.css",
  "./datos_videos.js",
  "./datos_codigos.js",
  "./datos_inverter.js",
  "./datos_tarjetas.js",
  "./app.js",
  "./manifest.json",
  "./img/icono.png",
  "./img/avatar.png",
  "./img/d01.png",
  "./img/d02.png",
  "./img/d03.png",
  "./img/d04.png",
  "./img/d05.png",
  "./img/d06.png",
  "./img/d07.png",
  "./img/d08.png",
  "./img/d09.png",
  "./img/d10.png"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ARCHIVOS))
  );
});

self.addEventListener("message", e => {
  if (e.data && e.data.action === "skipWaiting") {
    self.skipWaiting();
  }
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  e.respondWith(
    fetch(e.request)
      .then(resp => {
        const copia = resp.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(e.request, copia));
        return resp;
      })
      .catch(() => caches.match(e.request))
  );
});
