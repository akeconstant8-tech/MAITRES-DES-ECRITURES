const CACHE_NAME = "maitre-des-ecritures-v2";

const URLS_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./questions.js",
  "./manifest.json",
  "./icon/icon-192.png",
  "./icon-512.png",
  "./sounds/freesound_community-buzzerwav-14769.mp3",
  "./sounds/freesound_community-correct-6033.mp3",
  "./sounds/freesound_community-door-lock-82542.mp3",
  "./sounds/meldix-success-340660.mp3",
  "./sounds/pwlpl-applause-sound-effect-521104.mp3",
  "./sounds/universfield-clock-ticking-149907.mp3",
  "./sounds/universfield-computer-mouse-click-352734.mp3",
  "./sounds/universfield-level-up-06-370051.mp3",
  "./sounds/universfield-new-level-unlocked-143027.mp3"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(URLS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
          return Promise.resolve();
        })
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(event.request)
        .then((networkResponse) => {
          if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== "basic") {
            return networkResponse;
          }

          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });

          return networkResponse;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
