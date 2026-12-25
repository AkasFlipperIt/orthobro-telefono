// Conserva solo i file del programma, cosi' l'app si apre anche senza rete. Nessun dato dei pazienti passa di qui.
const N = "orthobro-2.1.1-5096abd2c8", L = "orthobro-lettura-f6297c9f33", F = ["./", "index.html", "manifest.webmanifest", "icona-180.png", "icona-192.png", "icona-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(N).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== N && x !== L).map(x => caches.delete(x)))).then(() => self.clients.claim())));
// il lettore di tessere e fogli (circa 7 MB) si scarica una volta sola, con calma, dopo l'apertura
self.addEventListener("message", e => { if (Array.isArray(e.data)) e.waitUntil(caches.open(L).then(async c => { for (const x of e.data) if (/^lettura\/[\w.-]+$/.test(x) && !(await c.match(x))) try { await c.add(x); } catch (z){} })); });
self.addEventListener("fetch", e => { if (e.request.method !== "GET") return; const let_ = new URL(e.request.url).pathname.includes("/lettura/");
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request).then(x => { if (let_ && x.ok){ const k = x.clone(); e.waitUntil(caches.open(L).then(c => c.put(e.request, k))); } return x; }))); });
