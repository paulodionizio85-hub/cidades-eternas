/* Service worker das Maquetes vivas.
   - Guarda todos os arquivos no aparelho na primeira visita (uso sem internet).
   - Depois serve do cache na hora e atualiza em segundo plano (as mudanças aparecem na abertura seguinte).
   Ao trocar os arquivos das cidades, aumente VERSAO para forçar um novo download completo. */
const VERSAO = 'v3';
const CACHE = 'maquetes-' + VERSAO;

const NUCLEO = [
  './', 'index.html', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  'lib/voltar.js', 'lib/fonts/fonts.css',
  'lib/three.min.js', 'lib/OrbitControls.js',
  'lib/three/build/three.module.js',
  'lib/three/examples/jsm/controls/OrbitControls.js',
  'lib/three/examples/jsm/utils/BufferGeometryUtils.js',
  'lib/tenochtitlan-tailwind.css',
  'lib/fonts/cinzel-latin-wght-normal.woff2', 'lib/fonts/cinzel-latin-ext-wght-normal.woff2',
  'lib/fonts/inter-latin-wght-normal.woff2', 'lib/fonts/inter-latin-ext-wght-normal.woff2',
  'lib/fonts/cormorant-garamond-latin-wght-normal.woff2', 'lib/fonts/cormorant-garamond-latin-ext-wght-normal.woff2',
  'lib/fonts/cormorant-garamond-latin-wght-italic.woff2', 'lib/fonts/cormorant-garamond-latin-ext-wght-italic.woff2',
  'lib/fonts/eb-garamond-latin-wght-normal.woff2', 'lib/fonts/eb-garamond-latin-ext-wght-normal.woff2',
  'lib/fonts/eb-garamond-latin-wght-italic.woff2', 'lib/fonts/eb-garamond-latin-ext-wght-italic.woff2'
];
const CIDADES = [
  'cidades/atenas.html', 'cidades/jerusalem.html', 'cidades/roma.html',
  'cidades/cordoba.html', 'cidades/tenochtitlan.html',
  'cidades/constantinopla.html', 'cidades/paris.html', 'cidades/rio.html'
];

async function guardar(cache, url) {
  const resp = await fetch(new Request(url, { cache: 'reload' }));
  if (!resp.ok) throw new Error('Falha ao baixar ' + url + ' (' + resp.status + ')');
  await cache.put(url, resp);
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(NUCLEO.map((u) => guardar(cache, u)));      // essencial: se falhar, tenta de novo depois
    await Promise.allSettled(CIDADES.map((u) => guardar(cache, u))); // cidades: o que falhar entra no cache ao ser aberto
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const nomes = await caches.keys();
    await Promise.all(nomes.filter((n) => n.startsWith('maquetes-') && n !== CACHE).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const guardado = await cache.match(req, { ignoreSearch: true });
    const rede = fetch(req).then((resp) => {
      if (resp && resp.ok && resp.type === 'basic') cache.put(req, resp.clone());
      return resp;
    }).catch(() => null);

    if (guardado) { event.waitUntil(rede); return guardado; }
    const resp = await rede;
    if (resp) return resp;
    if (req.mode === 'navigate') {
      const menu = await cache.match('index.html');
      if (menu) return menu;
    }
    return new Response('Sem internet e este arquivo ainda não foi baixado.', {
      status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  })());
});
