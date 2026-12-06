/* Service worker do PC Pages. Os marcadores __X__ são trocados em scripts/prepare-pwa.cjs. */
const CACHE = 'pc-pages-root-mxbqvk68';
const PREFIX = 'pc-pages-root-';
const CORE = ["/","/offline","/manifest.webmanifest","/icons/icon-192.png","/icons/icon-512.png","/pc-pages-logo.svg"];
const HOME = '/';
const OFFLINE = '/offline';

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => Promise.allSettled(CORE.map(url => cache.add(url))))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    if (self.registration.navigationPreload) await self.registration.navigationPreload.enable().catch(() => undefined);
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

// Navegação: rede primeiro (o visitante sempre vê a versão mais nova); sem rede, a cópia guardada ou a página offline.
async function navigate(event) {
  const cache = await caches.open(CACHE);
  try {
    const response = (await event.preloadResponse) || (await fetch(event.request));
    if (response.ok && !response.redirected) cache.put(event.request, response.clone());
    return response;
  } catch {
    const hit = await cache.match(event.request);
    if (hit) return hit;
    // Início (inclusive /?source=pwa) mostra a cópia da home; qualquer outra rota sem cópia mostra a página offline.
    const isHome = new URL(event.request.url).pathname === HOME;
    return (await cache.match(isHome ? HOME : OFFLINE)) || (await cache.match(OFFLINE)) || Response.error();
  }
}

// Arquivos com hash do Next (/_next/static): nunca mudam, então cache primeiro.
async function immutable(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request);
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok && response.type === 'basic') cache.put(request, response.clone());
  return response;
}

// Ícones, manifest e imagens: mostra a cópia e atualiza em segundo plano.
async function revalidate(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request);
  const fresh = fetch(request).then(response => {
    if (response.ok && response.type === 'basic') cache.put(request, response.clone());
    return response;
  }).catch(() => hit);
  return hit || fresh;
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') { event.respondWith(navigate(event)); return; }
  if (url.pathname.includes('/_next/static/')) { event.respondWith(immutable(request)); return; }
  if (/\.(?:png|jpg|jpeg|webp|avif|svg|ico|webmanifest|woff2?)$/.test(url.pathname)) event.respondWith(revalidate(request));
});
