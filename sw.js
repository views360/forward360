// Forward360's service worker. It exists only so Forward360 can be installed as an app.
// It caches nothing, so every visit gets the latest Forward360.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
