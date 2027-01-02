/* World of Celestian — service worker mínimo (Fase 1 da app).
   Sem cache: todos os pedidos vão à rede, exatamente como sem service worker.
   Serve apenas de base para a instalação como PWA/TWA. */
self.addEventListener('install', function (event) { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (event) { event.respondWith(fetch(event.request)); });
