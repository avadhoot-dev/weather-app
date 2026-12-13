const CACHE_NAME = "skycast-v1";

const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./JS/app.js",
  "./JS/utility.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    }),
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    }),
  );
});
