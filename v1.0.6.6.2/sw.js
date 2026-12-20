// ============================================================================
// FILE START: 2026-12-20T14:41:43Z
// v1.0.6.6.2/sw.js — service worker for offline use (tiles Shopping mode, high contrast)
// Version 1.0.6.6.2
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// VERSION HISTORY
// - 1.0.6.6.2 First version (built by tools/build-looks.js).
// Cache names start with "sptt-" so the source app's service worker on the same
// github.io site (which removes old "spt-*" caches) never deletes them, and this
// one never deletes any other cache: every look and revision keeps working offline.
// ============================================================================
const CACHE = 'sptt-1.0.6.6.2';
const SHELL = ['shopping_price_checker.html', 'manifest.webmanifest', 'icon.svg'];

// Install: store the app shell
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
// Activate: keep every cache (other looks and revisions use theirs)
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
// Fetch: same-origin GETs only; network first, fall back to cache when offline
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
// ============================================================================
// FILE END: 2026-12-20T14:41:43Z
// Copyright © 2026 Naresh Seegobin · www.nareshseegobin.com · All rights reserved · Developed with AI assistance from Claude (Anthropic)
// ============================================================================
