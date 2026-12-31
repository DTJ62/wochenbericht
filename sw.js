/* Service Worker: App offline startbar machen. Bei Updates VERSION hier und APP_VERSION in index.html erhöhen. */
const VERSION = 'wb-38';
const SHELL = ['./', './index.html', './config.js', './manifest.webmanifest', './hilfe.json', './icons/icon-192.png', './icons/icon-512.png'];
const CDN = ['cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, {cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if(req.method !== 'GET') return;
  const url = new URL(req.url);
  /* Eigene Dateien: erst Netz (immer aktuell), sonst Zwischenspeicher */
  if(url.origin === location.origin){
    if(url.searchParams.has('t')) return;   /* Versionsprüfung geht immer direkt ins Netz */
    /* no-cache: beim Server nachfragen statt die alte Kopie des Browsers zu nehmen */
    e.respondWith(fetch(req, {cache:'no-cache'}).then(res => {
      const copy = res.clone();
      if(res.ok) caches.open(VERSION).then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
    return;
  }
  /* Bibliotheken und Schriften: Zwischenspeicher zuerst */
  if(CDN.includes(url.hostname)){
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      const copy = res.clone();
      if(res.ok || res.type === 'opaque') caches.open(VERSION).then(c => c.put(req, copy));
      return res;
    })));
  }
  /* Google-Anmeldung und Drive: nie zwischenspeichern */
});
