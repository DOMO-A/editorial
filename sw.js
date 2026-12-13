/*
 * Service Worker de retirada.
 *
 * Fins al 08-07-2026 aquest fitxer era el Service Worker de Gatsby, que
 * desava la portada al navegador i la servia sense passar per la xarxa.
 * Qui el té instal·lat encara veu aquella portada, amb Google Analytics.
 * Aquest el substitueix: esborra el que hi havia desat, es desregistra i
 * torna a carregar les pestanyes obertes des de la xarxa.
 *
 * Cap pàgina no el registra. No esborrar-lo: els navegadors que tenen
 * l'antic vénen a buscar aquesta adreça per actualitzar-se.
 */
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (key) { return caches.delete(key); }));
      })
      .then(function () { return self.registration.unregister(); })
      .then(function () { return self.clients.matchAll({ type: 'window' }); })
      .then(function (tabs) {
        // Sense waitUntil: la navegació espera que acabi l'activació
        tabs.forEach(function (tab) { tab.navigate(tab.url).catch(function () {}); });
      })
  );
});
