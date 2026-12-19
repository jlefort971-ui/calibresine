// Service worker : permet à l'application de fonctionner sans internet.
// Principe : au premier chargement on garde les fichiers en mémoire (le « cache »),
// ensuite on les ressert depuis le cache avant d'aller sur internet.

// Si tu modifies un fichier du site, change ce nom (v1 -> v2) : les visiteurs recevront la nouvelle version.
var NOM_CACHE = 'calibresin-simple-v3';

// La liste des fichiers à garder.
var FICHIERS = [
  './', 'index.html', 'style.css', 'app.js', 'mesure-xy.gif', 'mesure-z.gif', 'confidentialite.html',
  'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/favicon.png', 'icons/apple-touch-icon.png'
];

// À l'installation : on remplit le cache.
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(NOM_CACHE).then(function (cache) { return cache.addAll(FICHIERS); }));
  self.skipWaiting();                    // on active tout de suite la nouvelle version
});

// À l'activation : on supprime les anciens caches.
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (noms) {
      return Promise.all(noms.filter(function (n) { return n !== NOM_CACHE; }).map(function (n) { return caches.delete(n); }));
    }).then(function () { return self.clients.claim(); })
  );
});

// À chaque demande de fichier :
//  - les pages (index.html...) : internet d'abord, pour toujours avoir la dernière version (cache si hors ligne) ;
//  - les autres fichiers (images, GIF, css, js) : cache d'abord, c'est plus rapide.
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(function () { return caches.match(e.request).then(function (r) { return r || caches.match('index.html'); }); }));
    return;
  }
  e.respondWith(
    caches.match(e.request).then(function (enCache) { return enCache || fetch(e.request); })
  );
});
