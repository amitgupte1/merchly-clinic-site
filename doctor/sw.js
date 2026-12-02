// Keeps the app shell available so it opens instantly and installs on Android. The queue itself is always live.
const SHELL = "clinic-queue-v20";
const FILES = ["/doctor/", "/doctor/index.html", "/doctor/manifest.webmanifest", "/doctor/icon-192.png", "/doctor/icon-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== SHELL).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // Network first so updates show straight away; fall back to the saved copy when offline.
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(SHELL).then((c) => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request)));
});

// Phone alerts: show the notification even when the app is closed, and open the app when it's tapped.
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: e.data ? e.data.text() : "Clinic Queue" }; }
  e.waitUntil(self.registration.showNotification(d.title || "Clinic Queue", {
    body: d.body || "", tag: d.tag || undefined, renotify: !!d.tag, icon: "/doctor/icon-192.png", badge: "/doctor/icon-192.png",
    vibrate: [120, 80, 120], data: { url: d.url || "/doctor/" },
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL(e.notification.data?.url || "/doctor/", self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    const open = list.find((c) => c.url.startsWith(self.location.origin + "/doctor/"));
    return open ? open.focus() : self.clients.openWindow(url);
  }));
});
