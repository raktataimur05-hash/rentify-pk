/* Rentify PK - service-worker KILL SWITCH.
   Rentify PK is online-only. An older version of the app may have installed a service worker
   on a phone or browser that keeps showing a cached copy of the OLD app (for example one that
   opens the home page directly). Browsers re-check this exact file name (sw.js), so shipping this
   file makes the old worker replace itself with this one, delete every cache, remove itself and
   reload the page from the network. It has no fetch handler: nothing is ever served from cache. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    try { var keys = await caches.keys(); await Promise.all(keys.filter(function (k) { return /rentify/i.test(k); }).map(function (k) { return caches.delete(k); })); /* only this app's caches: other projects on the same github.io address keep theirs */ } catch (e) {}
    try { await self.registration.unregister(); } catch (e) {}
    try { var cs = await self.clients.matchAll({ type: 'window' }); cs.forEach(function (c) { c.navigate(c.url); }); } catch (e) {}
  })());
});
