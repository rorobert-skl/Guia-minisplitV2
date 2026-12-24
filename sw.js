const CACHE_NAME = "guia-minisplit-v5";
const ARCHIVOS = [
  "./",
  "./index.html",
  "./admin.html",
  "./styles.css",
  "./datos_videos.js",
  "./datos_codigos.js",
  "./datos_inverter.js",
  "./datos_tarjetas.js",
  "./app.js",
  "./manifest.json",
  "./img/icono.png",
  "./img/avatar.png",
  "./img/d-01.png",
  "./img/d-02.png",
  "./img/d-03.png",
  "./img/d-04.png",
  "./img/d-05.png",
  "./img/d-06.png",
  "./img/d-07.png",
  "./img/d-08.png",
  "./img/d-09.png",
  "./img/d-10.png"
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
  // No interceptar ni cachear peticiones no-GET o de otros orígenes (ej. API de Supabase Auth)
  const reqUrl = new URL(e.request.url);
  if (e.request.method !== "GET" || reqUrl.origin !== self.location.origin) {
    return;
  }

  e.respondWith(
    fetch(e.request)
      .then(resp => {
        if (resp && resp.ok) {
          const copia = resp.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(e.request, copia));
        }
        return resp;
      })
      .catch(() => caches.match(e.request))
  );
});
