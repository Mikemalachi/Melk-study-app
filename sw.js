const CACHE_NAME = 'memory-garden-v4-8';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];
const SCAN_FILES = [
  "./vendor/ocr/amh.traineddata.gz",
  "./vendor/ocr/eng.traineddata.gz",
  "./vendor/ocr/tesseract-core-lstm.js",
  "./vendor/ocr/tesseract-core-lstm.wasm",
  "./vendor/ocr/tesseract.esm.min.js",
  "./vendor/ocr/worker.min.js",
  "./vendor/pdf/iccs/CGATS001Compat-v2-micro.icc",
  "./vendor/pdf/pdf.min.js",
  "./vendor/pdf/pdf.worker.min.js",
  "./vendor/pdf/standard_fonts/FoxitDingbats.pfb",
  "./vendor/pdf/standard_fonts/FoxitFixed.pfb",
  "./vendor/pdf/standard_fonts/FoxitFixedBold.pfb",
  "./vendor/pdf/standard_fonts/FoxitFixedBoldItalic.pfb",
  "./vendor/pdf/standard_fonts/FoxitFixedItalic.pfb",
  "./vendor/pdf/standard_fonts/FoxitSerif.pfb",
  "./vendor/pdf/standard_fonts/FoxitSerifBold.pfb",
  "./vendor/pdf/standard_fonts/FoxitSerifBoldItalic.pfb",
  "./vendor/pdf/standard_fonts/FoxitSerifItalic.pfb",
  "./vendor/pdf/standard_fonts/FoxitSymbol.pfb",
  "./vendor/pdf/standard_fonts/LiberationSans-Bold.ttf",
  "./vendor/pdf/standard_fonts/LiberationSans-BoldItalic.ttf",
  "./vendor/pdf/standard_fonts/LiberationSans-Italic.ttf",
  "./vendor/pdf/standard_fonts/LiberationSans-Regular.ttf",
  "./vendor/pdf/wasm/jbig2.wasm",
  "./vendor/pdf/wasm/openjpeg.wasm",
  "./vendor/pdf/wasm/openjpeg_nowasm_fallback.js",
  "./vendor/pdf/wasm/qcms_bg.wasm"
];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    // An interrupted scanner download must not prevent offline study.
    await Promise.allSettled(SCAN_FILES.map(url => cache.add(url)));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('memory-garden-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const hit = await cache.match(request);
    if (hit) return hit;
    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic' && response.status !== 206) {
        try { await cache.put(request, response.clone()); } catch (e) { /* Still usable online. */ }
      }
      return response;
    } catch (e) {
      if (request.mode === 'navigate') return (await cache.match('./index.html')) || Response.error();
      return Response.error();
    }
  })());
});
self.addEventListener('notificationclick', event => {
  if (event.notification.tag !== 'memory-garden-practice') return;
  event.notification.close();
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const app = windows.find(c => c.url.startsWith(self.registration.scope));
    return app ? app.focus() : self.clients.openWindow(self.registration.scope);
  })());
});
