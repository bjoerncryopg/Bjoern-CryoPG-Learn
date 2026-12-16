const CACHE='cryopg-learn-v2';
const ASSETS=['.','index.html','styles.css','app.js','manifest.webmanifest','data/catalog.json','locales/de.json','locales/en.json','data/learning-paths.json','data/glossary.json','icons/icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request))));
