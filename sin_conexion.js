// Copia en el aparato de los archivos de la app, para abrirla sin conexión.
// herramientas/compilar_web.py pone la versión y la lista. Una versión nueva se
// descarga completa y se usa la próxima vez que se abra la app.
const VERSION = 'fd52704e0724';
const ARCHIVOS = ["./", "assets/AssetManifest.bin", "assets/AssetManifest.bin.json", "assets/FontManifest.json", "assets/NOTICES", "assets/assets/fuentes/Roboto-Bold.ttf", "assets/assets/fuentes/Roboto-Regular.ttf", "assets/colon/Colon-400.ttf", "assets/colon/Colon-700.ttf", "assets/colon/LICENSE.txt", "assets/fonts/MaterialIcons-Regular.otf", "assets/fonts/fallback/Roboto-Regular.ttf", "assets/packages/cupertino_icons/assets/CupertinoIcons.ttf", "assets/packages/material_ui/shaders/ink_sparkle.frag", "assets/shaders/ink_sparkle.frag", "assets/shaders/stretch_effect.frag", "canvaskit/canvaskit.js", "canvaskit/canvaskit.wasm", "favicon.png", "flutter.js", "flutter.js.map", "flutter_bootstrap.js", "icons/Icon-192.png", "icons/Icon-512.png", "icons/Icon-maskable-192.png", "icons/Icon-maskable-512.png", "icons/apple-touch-icon.png", "main.dart.js", "manifest.json", "sqlite3.wasm", "version.json", "zxing/LICENSE.txt", "zxing/index.js", "zxing/zxing_reader.wasm"];
const PREFIJO = 'california-';

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(PREFIJO + VERSION);
  await c.addAll(ARCHIVOS.map(a => new Request(a, { cache: 'reload' })));
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const n of await caches.keys()) {
    if (n.startsWith(PREFIJO) && n !== PREFIJO + VERSION) await caches.delete(n);
  }
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  // Google y las imágenes van siempre por internet.
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(PREFIJO + VERSION);
    const pedido = e.request.mode === 'navigate' ? './' : e.request;
    return await c.match(pedido, { ignoreSearch: true }) ?? fetch(e.request);
  })());
});
