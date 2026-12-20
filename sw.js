const CACHE = 'iptv-gold-v1';
const FILES = ['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install', e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>k!==CACHE?caches.delete(k):null))));
});
self.addEventListener('fetch', e=>{
  if(e.request.url.includes('.m3u') || e.request.url.includes('.m3u8') || e.request.url.includes('.ts')) return;
  e.respondWith(caches.match(e.request).then(res=>res || fetch(e.request)));
});
