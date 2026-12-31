// 인터넷 없이 열기 — 앱 파일만 담는다(노트와 구글 드라이브는 건드리지 않는다). 새 판은 앱을 완전히 닫았다 열 때 자리를 바꾼다
const V = "bindy-37528d2eb6c3", FILES = ["./","assets/index-BXSqW5Zk.css","assets/index-Be-3ST_e.js","assets/pdf-B6WRkujM.js","assets/pdf.worker.min-CIqJB0yW.mjs","assets/sqlite3-1OfyVWLO.wasm","assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("bindy-") && k !== V).map((k) => caches.delete(k))))));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const mine = async (r) => (await caches.open(V)).match(r, { ignoreSearch: true });
  // 첫 화면 — 새 판이 있으면 그것을, 3초 안에 안 오면 담아 둔 것을
  if (e.request.mode === "navigate") return void e.respondWith((async () => {
    const net = fetch(e.request).then((r) => (r.ok ? r : Promise.reject(r))), late = new Promise((_, no) => setTimeout(no, 3000));
    try { return await Promise.race([net, late]); } catch { return (await mine("./")) ?? net; }
  })());
  e.respondWith(mine(e.request).then((r) => r ?? fetch(e.request)));
});
