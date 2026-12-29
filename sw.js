// Mất mạng vẫn mở được. "sos-bando" là bản đồ khách tải sẵn (index.html), không được xoá. Có mạng thì lấy bản mới; sóng yếu quá 4 giây thì mở ngay bản đã lưu. Đổi file trong SAN thì tăng số CACHE.
const CACHE = "sos-v3", SAN = ["/", "/manifest.webmanifest", "/icons/sos-192.png", "/fonts/vt323-vietnamese-400-normal.woff2", "/fonts/vt323-latin-ext-400-normal.woff2", "/fonts/vt323-latin-400-normal.woff2"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SAN.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE && x !== "sos-bando").map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== "GET" || u.origin !== location.origin) return;
  if (q.mode !== "navigate") { e.respondWith(caches.match(q).then((r) => r || fetch(q))); return; }
  const mang = fetch(q).then((r) => { if (r.ok && u.pathname === "/") { const b = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put("/", b))); } return r; });
  e.respondWith(Promise.race([mang, new Promise((_, h) => setTimeout(h, 4000))]).catch(async () => (await caches.match("/")) || mang));
});
