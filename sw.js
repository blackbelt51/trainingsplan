// Bei jeder Änderung an den Dateien die Versionsnummer erhöhen,
// damit installierte Apps die neue Fassung laden.
const CACHE = "trainingskarte-v4";
const FILES = ["./", "./index.html", "./manifest.webmanifest",
               "./apple-touch-icon.png", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Erst aus dem Zwischenspeicher, sonst aus dem Netz (funktioniert offline).
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request)));
});
