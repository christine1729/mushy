/* 永不空军 · Never Skunked — service worker (hand-written, no Workbox).
 *
 * Caches
 *   ns-shell-<build>     precached app shell: every exported HTML page + RSC .txt payloads + JS/CSS chunks
 *                        (list from /sw-manifest.json written by scripts/postbuild.mjs). Old builds are purged.
 *   ns-pages-v1          pages/assets visited at runtime (network-first for navigations)
 *   ns-fonts-v1          self-hosted font subsets: Latin precached at install; all subsets (incl. CJK) stored by
 *                        the offline downloader; others cached on first use
 *   ns-glyphs-v1         MapLibre label glyph PBFs (OpenFreeMap font endpoint; small font files, not tiles)
 *   ns-region-<region>   region packages written by the /offline page (data files, PMTiles, basemap tiles)
 *   ns-tiles-runtime-v1  USGS topo / Terrarium DEM tiles seen while browsing (both permit caching)
 *
 * Range requests (PMTiles) for /data/** are answered from a cached FULL file by slicing its Blob and
 * returning 206 + Content-Range (self.NSRange from /sw-range.js, transpiled from src/lib/offline/range.ts).
 * Esri imagery and OpenFreeMap requests are never intercepted or cached.
 */
/* eslint-disable no-restricted-globals */
const BUILD_ID = 't2Cms6nBLOhaSqbgNHesI';
// URL prefix for sub-path deployments ('' at the root, '/mushy' on GitHub Pages); stamped by scripts/postbuild.mjs
const BASE = '/mushy';
const SHELL = `ns-shell-${BUILD_ID}`;
const PAGES = 'ns-pages-v1';
const FONTS = 'ns-fonts-v1';
const RUNTIME_TILES = 'ns-tiles-runtime-v1';
const GLYPHS = 'ns-glyphs-v1';
const RUNTIME_TILE_LIMIT = 3000;
const NETWORK_TIMEOUT_MS = 4500;

importScripts(BASE + '/sw-range.js');

const CACHEABLE_TILE_HOSTS = [
  /^https:\/\/basemap\.nationalmap\.gov\/arcgis\/rest\/services\/USGSTopo\/MapServer\/tile\//,
  /^https:\/\/s3\.amazonaws\.com\/elevation-tiles-prod\/terrarium\//,
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL);
      let list = [];
      let fonts = [];
      try {
        const res = await fetch(BASE + '/sw-manifest.json', { cache: 'no-store' });
        if (res.ok) {
          const m = await res.json();
          list = m.precache || [];
          fonts = (m.fonts && m.fonts.latin) || [];
        }
      } catch (e) {
        /* offline install: nothing to precache */
      }
      // small batches; one failing URL must not abort the install
      for (let i = 0; i < list.length; i += 12) {
        await Promise.all(
          list.slice(i, i + 12).map((url) =>
            fetch(url, { cache: 'no-cache' })
              .then((r) => (r.ok ? cache.put(url, r) : null))
              .catch(() => null),
          ),
        );
      }
      // Latin web-font subsets (small) so the UI keeps its typography offline; CJK subsets are stored by the
      // offline downloader, other subsets on first use
      const fc = await caches.open(FONTS);
      await Promise.all(fonts.map((url) => fetch(url).then((r) => (r.ok ? fc.put(url, r) : null)).catch(() => null)));
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(names.filter((n) => n.startsWith('ns-shell-') && n !== SHELL).map((n) => caches.delete(n)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (event) => {
  const d = event.data || {};
  if (d.type === 'ns:skipWaiting') self.skipWaiting();
  if (d.type === 'ns:ping' && event.ports && event.ports[0]) event.ports[0].postMessage({ type: 'ns:pong', build: BUILD_ID });
});

function withTimeout(p, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout')), ms);
    p.then(
      (v) => {
        clearTimeout(t);
        resolve(v);
      },
      (e) => {
        clearTimeout(t);
        reject(e);
      },
    );
  });
}

/** Match across every cache, ignoring the query string (RSC `_rsc=` params, cache-busters). */
async function matchAny(req, opts) {
  return caches.match(req, Object.assign({ ignoreSearch: true, ignoreVary: true }, opts || {}));
}

async function trimCache(name, max) {
  const c = await caches.open(name);
  const keys = await c.keys();
  if (keys.length <= max) return;
  await Promise.all(keys.slice(0, keys.length - max).map((k) => c.delete(k)));
}

async function serveRange(request) {
  const url = new URL(request.url);
  url.search = '';
  const hit = await caches.match(url.href, { ignoreSearch: true, ignoreVary: true });
  if (!hit) return fetch(request);
  const blob = await hit.blob();
  const type = hit.headers.get('content-type') || 'application/octet-stream';
  const etag = hit.headers.get('etag');
  const base = { 'Content-Type': type, 'X-NS-Cache': 'region-package' };
  if (etag) base.ETag = etag;
  return self.NSRange.rangeResponseFromBlob(blob, request.headers.get('range'), base);
}

async function networkFirst(request, cacheName) {
  // only race the network against a timeout when there is a cached copy to fall back to
  const cached = await matchAny(request);
  if (!cached && !cacheName) return fetch(request);
  try {
    const res = cached ? await withTimeout(fetch(request), NETWORK_TIMEOUT_MS) : await fetch(request);
    if (res && res.ok && cacheName && request.method === 'GET') {
      const copy = res.clone();
      caches.open(cacheName).then((c) => c.put(request, copy)).catch(() => {});
    }
    return res;
  } catch (e) {
    const hit = cached || (await matchAny(request));
    if (hit) return hit;
    throw e;
  }
}

async function cacheFirst(request, cacheName) {
  const hit = await matchAny(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res && res.ok && cacheName) {
    const copy = res.clone();
    caches.open(cacheName).then((c) => c.put(request, copy)).catch(() => {});
  }
  return res;
}

/**
 * Build assets: exact URL match first (module workers read bootstrap config from their own URL's query, and a
 * worker's location is taken from the response URL — a query-less cached copy would break them). Offline, fall
 * back to a query-insensitive match, re-wrapped so the response carries no foreign URL.
 */
async function staticAsset(request, cacheName) {
  const exact = await caches.match(request, { ignoreVary: true });
  if (exact) return exact;
  try {
    const res = await fetch(request);
    if (res && res.ok) {
      const copy = res.clone();
      caches.open(cacheName).then((c) => c.put(request, copy)).catch(() => {});
    }
    return res;
  } catch (e) {
    const loose = await matchAny(request);
    if (!loose) throw e;
    return new Response(await loose.blob(), { status: 200, headers: loose.headers });
  }
}

async function navigation(request) {
  try {
    return await networkFirst(request, PAGES);
  } catch (e) {
    const url = new URL(request.url);
    const candidates = [url.pathname, url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname + '/', BASE + '/offline/', BASE + '/'];
    for (const c of candidates) {
      const hit = await caches.match(c, { ignoreSearch: true });
      if (hit) return hit;
    }
    return new Response('<!doctype html><meta charset="utf-8"><title>永不空军 · offline</title><body style="font-family:system-ui;background:#12251a;color:#f8f3e6;padding:2rem"><h1>Offline</h1><p>This page has not been saved for offline use yet. Open the app online once, then download a region package on the Offline page.</p></body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  // the offline downloader fetches with cache:'no-store' and writes Cache Storage itself — don't double-store
  if (request.cache === 'no-store' && !request.headers.has('range')) return;

  if (url.origin === self.location.origin) {
    if (url.pathname.startsWith(BASE + '/api/')) return; // live API: never cached here
    // Turbopack module workers read their bootstrap config from the script URL's #fragment, which a cached
    // response would drop; let the browser load them directly (offline → planner falls back to the main thread)
    if (request.destination === 'worker') return;
    if (url.pathname === BASE + '/sw.js' || url.pathname === BASE + '/sw-manifest.json') return;
    if (url.pathname.startsWith(BASE + '/data/')) {
      if (request.headers.has('range')) {
        event.respondWith(serveRange(request));
        return;
      }
      // data: fresh when online, region package / previously seen copy when offline
      event.respondWith(networkFirst(request, null));
      return;
    }
    if (request.mode === 'navigate') {
      event.respondWith(navigation(request));
      return;
    }
    if (url.pathname.startsWith(BASE + '/_next/static/media/')) {
      event.respondWith(staticAsset(request, FONTS));
      return;
    }
    if (url.pathname.startsWith(BASE + '/_next/static/')) {
      event.respondWith(staticAsset(request, PAGES));
      return;
    }
    // RSC payloads, icons, textures, manifest
    event.respondWith(networkFirst(request, PAGES));
    return;
  }

  // MapLibre label glyphs (OFL-licensed Noto Sans PBFs, a handful of small files — not map tiles)
  if (/^https:\/\/tiles\.openfreemap\.org\/fonts\//.test(request.url)) {
    event.respondWith(cacheFirst(request, GLYPHS));
    return;
  }

  if (CACHEABLE_TILE_HOSTS.some((re) => re.test(request.url))) {
    event.respondWith(
      cacheFirst(request, RUNTIME_TILES).then((res) => {
        if (Math.random() < 0.02) trimCache(RUNTIME_TILES, RUNTIME_TILE_LIMIT);
        return res;
      }),
    );
  }
  // everything else (Esri imagery, OpenFreeMap, fonts/glyphs, iNat photos): browser default, not cached
});
