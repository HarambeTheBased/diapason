// Diapasón sin conexión: todo se sirve desde el móvil y, al abrir, se comprueba si hay algo nuevo en el servidor.
// Si añades un archivo a la carpeta, ponlo también en esta lista.
const CAJA = 'diapason';
const ARCHIVOS = [
  './',
  'index.html',
  'letras.css',
  'estilo.css',
  'teoria.js',
  'sonido.js',
  'partitura.js',
  'contenido.js',
  'nucleo.js',
  'pantallas.js',
  'estudio.js',
  'inicio.js',
  'vexflow.js',
  'bajo.mp3',
  'piano.mp3',
  'guitarra.mp3',
  'vibrafono.mp3',
  'coro.mp3',
  'bateria.mp3',
  'manifest.webmanifest',
  'icono-192.png'
];

// Se guarda sin caducidad propia: así, al recargar, el navegador siempre pregunta aquí.
const guarda = (caja, u, r) => {
  const h = new Headers(r.headers);
  h.set('cache-control', 'no-cache');
  h.delete('content-encoding');
  return caja.put(u, new Response(r.body, { status: r.status, headers: h }));
};

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const caja = await caches.open(CAJA);
    await Promise.all(ARCHIVOS.map(async u => {
      const r = await fetch(u, { cache: 'reload' });
      if (!r.ok) throw Error(u);
      await guarda(caja, u, r);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(CAJA).then(c => c.match(r, { ignoreSearch: true })).then(x => x || fetch(r)));
});

self.addEventListener('message', e => {
  if (e.data === 'revisa') e.waitUntil(revisa().catch(() => {}));
});

const marca = r => r && (r.headers.get('etag') || r.headers.get('last-modified'));

// Descarga lo que haya cambiado. Solo lo guarda si ha llegado todo, para no mezclar versiones.
async function revisa() {
  const caja = await caches.open(CAJA);
  const nuevos = [];
  for (const u of ARCHIVOS) {
    const antes = await caja.match(u);
    const ahora = await fetch(u, { cache: 'no-cache' });
    if (!ahora.ok) return;
    if (marca(antes) !== marca(ahora)) nuevos.push([u, ahora]);
  }
  if (!nuevos.length) return;
  await Promise.all(nuevos.map(([u, r]) => guarda(caja, u, r)));
  for (const c of await self.clients.matchAll()) c.postMessage('nueva');
}
