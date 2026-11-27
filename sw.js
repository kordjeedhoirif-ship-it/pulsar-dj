// Service worker Pulsar DJ : mode hors ligne + isolation (SharedArrayBuffer pour l'IA multi-cœurs)
const CACHE = 'pulsar-dj-1e0a06d3e5';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  'ort/ort.wasm.min.js', 'ort/ort-wasm-simd-threaded.wasm', 'ort/ort-wasm-simd-threaded.mjs', 'models/manifest.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
function isolate(res) {
  if (!res || res.status === 0 || res.type === 'opaque') return res;
  const h = new Headers(res.headers);
  h.set('Cross-Origin-Opener-Policy', 'same-origin'); h.set('Cross-Origin-Embedder-Policy', 'require-corp'); h.set('Cross-Origin-Resource-Policy', 'same-origin');
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const isModel = url.pathname.includes('/models/') && url.pathname.endsWith('.onnx');
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    if (req.mode === 'navigate') {
      // page : réseau d'abord (mises à jour), cache si hors ligne
      try { const r = await fetch(req); if (r.ok) c.put('index.html', r.clone()); return isolate(r); }
      catch (err) { return isolate(await c.match('index.html')); }
    }
    let res = await c.match(req, { ignoreSearch: true });
    if (!res) {
      res = await fetch(req);
      if (res.ok && !isModel) c.put(req, res.clone()); // les modèles IA sont gardés par l'app elle-même
    }
    return isolate(res);
  })());
});
