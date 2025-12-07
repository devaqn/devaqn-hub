/* ============================================================
   SERVICE WORKER - Cache e Modo Offline
   ============================================================
   
   ⚠️ ATENÇÃO: ATUALIZANDO IMAGENS COM PWA/CACHE
   
   Se você trocou a imagem do avatar e ela não aparece:
   
   1. INCREMENTE A VERSÃO DO CACHE ABAIXO:
      Mude 'devaqn-v1' para 'devaqn-v2' (ou v3, v4, etc.)
   
   2. OU LIMPE O CACHE NO NAVEGADOR:
      - DevTools (F12) → Application → Service Workers → Unregister
      - DevTools → Application → Storage → Clear site data
   
   3. OU EXECUTE NO CONSOLE DO NAVEGADOR:
      navigator.serviceWorker.getRegistrations().then(r => r.forEach(reg => reg.unregister()));
      caches.keys().then(names => names.forEach(name => caches.delete(name)));
      location.reload(true);
   
   ============================================================ */

// ⬇️ INCREMENTE ESTA VERSÃO PARA FORÇAR ATUALIZAÇÃO DO CACHE ⬇️
const CACHE_NAME = 'devaqn-v2';
// Exemplo: mude para 'devaqn-v2' após trocar a imagem do avatar

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json'
  // Se quiser pré-cachear a imagem do avatar, adicione:
  // '/assets/avatar.jpg',
  // '/assets/avatar@2x.jpg',
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  // skipWaiting força a ativação imediata do novo service worker
  self.skipWaiting();
});

// Activate event - clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

// Fetch event - stale-while-revalidate strategy
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') return;

  // Skip chrome-extension and other non-http requests
  if (!event.request.url.startsWith('http')) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cachedResponse = await cache.match(event.request);
      
      const fetchPromise = fetch(event.request)
        .then((networkResponse) => {
          // Only cache successful responses
          if (networkResponse && networkResponse.status === 200) {
            cache.put(event.request, networkResponse.clone());
          }
          return networkResponse;
        })
        .catch(() => {
          // Network failed, return cached response or offline fallback
          return cachedResponse;
        });

      // Return cached response immediately, update cache in background
      return cachedResponse || fetchPromise;
    })
  );
});
