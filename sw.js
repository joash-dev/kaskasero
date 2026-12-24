/* Keeps a copy of the game so it opens and plays without internet.
   The page itself is fetched fresh whenever there is a connection, so updates arrive on the next visit.
   Files in vendor/ never change under the same name: give a new version a new name, and list it here. */
const CACHE = 'kaskasero-1';
const FILES = ['./', 'manifest.webmanifest', 'favicon.svg', 'favicon.ico', 'apple-touch-icon.png',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png',
  'vendor/three-r128.min.js', 'vendor/peerjs-1.5.4.min.js',
  'vendor/fonts/bowlby-one-latin-400-normal.woff2',
  'vendor/fonts/rubik-latin-500-normal.woff2', 'vendor/fonts/rubik-latin-700-normal.woff2',
  'vendor/fonts/rubik-latin-ext-500-normal.woff2', 'vendor/fonts/rubik-latin-ext-700-normal.woff2'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' })))).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('kaskasero-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

const good = r => r.ok && r.type === 'basic' && !r.redirected;

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url), home = new URL('./', self.registration.scope).pathname;
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;

  if (e.request.mode === 'navigate') {
    if (url.pathname !== home && url.pathname !== home + 'index.html') return;
    const saved = () => caches.match('./', { cacheName: CACHE });
    const fresh = fetch(e.request).then(async r => {
      if (r.status >= 500) throw new Error('server ' + r.status);
      if (good(r)) await (await caches.open(CACHE)).put('./', r.clone());
      return r;
    });
    e.waitUntil(fresh.catch(() => {}));
    // on a very slow connection, open the saved copy instead of making the player wait
    const slow = new Promise(ok => setTimeout(ok, 4000)).then(saved).then(r => r || fresh);
    e.respondWith(Promise.race([fresh, slow]).catch(async () => (await saved()) || Response.error()));
    return;
  }

  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    if (hit && url.pathname.includes('/vendor/')) return hit;
    const fresh = fetch(e.request).then(async r => { if (hit || url.pathname.includes('/vendor/')) if (good(r)) await c.put(e.request, r.clone()); return r; });
    if (!hit) return fresh;
    e.waitUntil(fresh.catch(() => {}));
    return hit;
  }));
});
