/*
 * Rudi Runs – service worker: offline play and instant repeat visits.
 *
 * One cache per release, filled whole or not at all. Each release changes VERSION below (the same
 * as in js/core.js, the smoke test checks it), so the browser installs a new worker on the next
 * visit. On install it reads the new index.html and loads every local file it references into
 * rudi-<VERSION>; if any of them fails, the install fails and the old release stays as it was.
 * The new worker then waits: the page offers "Neue Version laden", and only that (or the next
 * start of the app) lets it take over, so a page never mixes files of two releases. Until then
 * every request is answered from the current release's cache. Cross-origin requests (Supabase)
 * are never touched.
 */
'use strict';
const VERSION = '1.62.0';
const CACHE = 'rudi-' + VERSION;
// referenced only from the manifests, the CSS and js/ui.js, not from index.html
const EXTRA = [
  'manifest.webmanifest',
  'manifest-light.webmanifest',
  'icon-180.png',
  'icon-192.png',
  'icon-512.png',
  'icon-light-180.png',
  'icon-light-192.png',
  'icon-light-512.png',
  'icon-maskable-512.png',
  'icon-light-maskable-512.png',
  'fonts/dm-sans-latin-600-normal.woff2',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    (async () => {
      // a worker of the same release can install again (sw.js changed without a new VERSION, or
      // registered under another URL): its failure must not take the running release's cache
      const had = await caches.has(CACHE);
      try {
        const res = await fetch('./', { cache: 'no-cache' });
        if (!res.ok) throw new Error('index.html: ' + res.status);
        const urls = new Set(EXTRA);
        for (const [, u] of (await res.clone().text()).matchAll(/(?:src|href)="([^"#:]+)"/g))
          urls.add(u);
        const cache = await caches.open(CACHE);
        // addAll fails as a whole when one file fails; the page itself goes in last
        await cache.addAll([...urls].map((u) => new Request(u, { cache: 'no-cache' })));
        await cache.put('./', res);
      } catch (err) {
        if (!had) await caches.delete(CACHE);
        throw err;
      }
    })(),
  );
});

// the page's "Neue Version laden"
self.addEventListener('message', (e) => {
  if (e.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      // only this game's caches: the origin (looped83.github.io) is shared with other projects
      for (const k of await caches.keys())
        if (k.startsWith('rudi-') && k !== CACHE) await caches.delete(k);
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request,
    url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  // pages: only the game itself (./ or index.html, with any query) comes from the cache
  const page = req.mode === 'navigate',
    root = new URL('./', self.registration.scope).pathname;
  if (page && url.pathname !== root && url.pathname !== root + 'index.html') return;
  e.respondWith(
    (async () => {
      const hit = await (await caches.open(CACHE)).match(page ? './' : req, { ignoreSearch: page });
      return hit || fetch(req);
    })(),
  );
});
