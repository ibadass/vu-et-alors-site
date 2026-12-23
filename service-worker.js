const CACHE_NAME = "vu-et-alors-v6";
const APP_FILES = [
  "./", "./index.html", "./style.css", "./app.js", "./manifest.webmanifest",
  "./icon.svg", "./icon-192.png", "./icon-512.png",
  "./gifs/nasa-shrug.gif", "./gifs/nasa-shrug.png",
  "./gifs/nasa-think.gif", "./gifs/nasa-think.png",
  "./gifs/nasa-facepalm.gif", "./gifs/nasa-facepalm.png",
  "./gifs/nasa-dab.gif", "./gifs/nasa-dab.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_FILES.map((file) => new Request(file, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key.startsWith("vu-et-alors-") && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method === "GET" && new URL(event.request.url).origin === self.location.origin) {
    event.respondWith(caches.match(event.request).then((response) => response || fetch(event.request)));
  }
});
