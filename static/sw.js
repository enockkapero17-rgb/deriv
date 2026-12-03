const CACHE_NAME = "deriv-account-portal-v1";
const APP_SHELL = [
  "/",
  "/index.html",
  "/manifest.webmanifest",
  "/user-profile.js",
  "/homepage/index.html",
  "/portfolio/index.html",
  "/profile/index.html",
  "/icons/app-icon-180.png",
  "/icons/app-icon-192.png",
  "/icons/app-icon-280.png",
  "/icons/app-icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) =>
                key.startsWith("deriv-account-portal-") && key !== CACHE_NAME,
            )
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const requestUrl = new URL(request.url);

  if (request.method !== "GET" || requestUrl.origin !== self.location.origin) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (!response.ok) return response;
          return caches
            .open(CACHE_NAME)
            .then((cache) => cache.put(request, response.clone()))
            .then(() => response)
            .catch((error) => {
              console.warn("Unable to cache app page:", error);
              return response;
            });
        })
        .catch(async () => {
          const cachedPage = await caches.match(request);
          return cachedPage || caches.match("/index.html");
        }),
    );
    return;
  }

  if (["script", "style", "image", "font"].includes(request.destination)) {
    event.respondWith(
      caches.match(request).then(
        (cachedResponse) =>
          cachedResponse ||
          fetch(request).then((response) => {
            if (!response.ok) return response;
            return caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(request, response.clone()))
              .then(() => response)
              .catch((error) => {
                console.warn("Unable to cache app asset:", error);
                return response;
              });
          }),
      ),
    );
  }
});
