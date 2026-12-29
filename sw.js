// Lưu trang chuyển hướng để gõ sos.luuvantuan.com lúc mất mạng vẫn chạy.
const CACHE = "sos-v1";
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.add("/")).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const b = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put("/", b))); } return r; }).catch(() => caches.match("/")));
});
