const CACHE_NAME = 'our-ludo-v66';
const CORE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/favicon-32.png',
  './icons/favicon-64.png',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-192-maskable.png',
  './icons/icon-512-maskable.png'
];

// Versioned CDN libraries & font files used by index.html
const IMMUTABLE_HOSTS = /^(cdn\.jsdelivr\.net|www\.gstatic\.com|fonts\.gstatic\.com)$/;

// Live Firebase Realtime Database, Auth & Google APIs (never cache)
const LIVE_HOSTS = /(firebasedatabase\.app|firebaseio\.com|firebaseapp\.com|identitytoolkit\.googleapis\.com|securetoken\.googleapis\.com)$/;

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.allSettled(CORE_URLS.map(url => cache.add(url)))
    )
  );
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)));
    if (self.registration.navigationPreload) {
      await self.registration.navigationPreload.enable().catch(() => {});
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  const data = event.data || {};
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (data.type === 'seed' && typeof data.url === 'string') {
    try {
      const url = new URL(data.url, self.location.origin);
      if (url.origin !== self.location.origin) return;
      event.waitUntil(
        caches.open(CACHE_NAME).then(async cache => {
          const res = await fetch(url.href, { cache: 'no-cache' });
          if (res.ok && res.status === 200) await cache.put(url.href, res);
        }).catch(() => {})
      );
    } catch (e) {}
  }
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // Let the browser fetch sw.js directly so updateViaCache: 'none' works reliably
  if (url.origin === self.location.origin && url.pathname.endsWith('/sw.js')) return;

  // Never intercept live Firebase / Auth / Google API traffic (except Google Fonts CSS)
  if (LIVE_HOSTS.test(url.hostname) || (url.hostname.endsWith('googleapis.com') && url.hostname !== 'fonts.googleapis.com')) {
    return;
  }

  // Pass through HTTP Range requests (e.g. audio streaming/seeking in music/ or sounds/)
  if (req.headers.has('range')) return;

  // App shell navigation (?room=, ?mode=bot, ?mode=pass, ?mode=join): network-first + navigation preload, offline fallback
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const preloaded = await event.preloadResponse;
        const res = preloaded || await fetch(req);
        if (res && res.ok && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put('./index.html', copy)).catch(() => {});
        }
        return res;
      } catch (e) {
        return (
          (await caches.match(req, { ignoreSearch: true })) ||
          (await caches.match('./index.html')) ||
          (await caches.match('./')) ||
          new Response('Offline — open Our Ludo once while online to cache it.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          })
        );
      }
    })());
    return;
  }

  // Versioned CDN dependencies & fonts: cache-first
  if (IMMUTABLE_HOSTS.test(url.hostname)) {
    event.respondWith(
      caches.match(req).then(cached => {
        if (cached) return cached;
        return fetch(req).then(res => {
          if (res.ok && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, copy)).catch(() => {});
          }
          return res;
        }).catch(() => new Response('', { status: 504, statusText: 'Offline' }));
      })
    );
    return;
  }

  // Same-origin static assets (sounds/, music/, icons/, manifest) & Google Fonts CSS: stale-while-revalidate
  if (url.origin === self.location.origin || url.hostname === 'fonts.googleapis.com') {
    event.respondWith(
      caches.match(req).then(cached => {
        const networkFetch = fetch(req).then(res => {
          if (res.ok && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, copy)).catch(() => {});
          }
          return res;
        }).catch(() => null);

        if (cached) {
          event.waitUntil(networkFetch);
          return cached;
        }
        return networkFetch.then(res => res || new Response('', { status: 504, statusText: 'Offline' }));
      })
    );
  }
});
