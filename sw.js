/* ==========================================================================
   SHINING 3D FINDER — SERVICE WORKER (mode hors connexion)
   --------------------------------------------------------------------------
   Stratégie « réseau d'abord » :
     - avec du réseau : on charge toujours la dernière version en ligne
       (donc pas de vieille version bloquée sur l'iPhone) et on en garde
       une copie ;
     - sans réseau : on affiche la dernière copie gardée.
   Pour forcer un nettoyage complet, augmentez le numéro de VERSION.
   ========================================================================== */

const VERSION = 'finder-v8';

// Fichiers indispensables, gardés dès l'installation
const FICHIERS_DE_BASE = [
  './',
  'index.html',
  'styles.css',
  'data.js',
  'app.js',
  'manifest.webmanifest',
  'icons/logo-finder.png',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png'
];

// Installation : on garde les fichiers de base
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(VERSION)
      .then(cache => cache.addAll(FICHIERS_DE_BASE))
      .then(() => self.skipWaiting())
  );
});

// Activation : on supprime les copies des anciennes versions
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(cles => Promise.all(cles.filter(cle => cle !== VERSION).map(cle => caches.delete(cle))))
      .then(() => self.clients.claim())
  );
});

// Chaque chargement : réseau d'abord, copie en secours
self.addEventListener('fetch', event => {
  const requete = event.request;

  // On ne s'occupe que des lectures de notre propre site
  if (requete.method !== 'GET' || new URL(requete.url).origin !== self.location.origin) return;

  event.respondWith(
    fetch(requete)
      .then(reponse => {
        if (reponse.ok) {
          const copie = reponse.clone();
          caches.open(VERSION).then(cache => cache.put(requete, copie));
        }
        return reponse;
      })
      .catch(() =>
        caches.match(requete).then(copie => copie || caches.match('index.html'))
      )
  );
});
