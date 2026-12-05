// The service worker from when the app lived at the root of this site. The app
// now has its own worker under /app/, so this one only retires itself: it removes
// its registration and reloads the pages it was controlling. No page here
// registers a worker, so nothing new is cached or sent from the website.
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    self.registration
      .unregister()
      .then(() => self.clients.matchAll({ type: "window" }))
      .then((clients) => Promise.all(clients.map((client) => client.navigate(client.url)))),
  );
});
