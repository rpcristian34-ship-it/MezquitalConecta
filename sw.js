const CACHE_NAME = "mezquitalconecta-v21";
const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/styles.css",
  "./js/data.js",
  "./db/firestore-adapter.js",
  "./js/app.js",
  "./img/logo-mezquitalconecta.png",
  "./img/logo.png",
  "./img/carousel-1.jpg",
  "./img/carousel-2.jpg",
  "./img/carousel-3.jpg",
  "./imagenes/logo_xd.JPG",
  "./imagenes/images.jpeg",
  "./imagenes/images (1).jpeg",
  "./imagenes/bfb05d6d425603b47c62e98ad74f40a7.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(event.request))
    );
  }
});
