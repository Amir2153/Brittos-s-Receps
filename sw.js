/* Service worker do app Receitas.
   - Na instalação guarda o essencial e todas as receitas listadas em recipes.json.
   - Depois, com internet, busca sempre a versão mais nova (e atualiza o guardado); sem internet, usa o guardado.
   Receita nova = subir recipe-NOME.js e o recipes.json atualizado. Não precisa mexer neste arquivo. */
const CACHE = 'receitas-v34';
const CORE = ['./', 'index.html', 'recipes.json', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'cats.js', 'plan.js', 'plan-meta.js', 'v40.js', 'diario.js', 'v41.js', 'v42.js', 'v43.js', 'v45.js', 'v45p.js', 'v45r.js', 'v45s.js', 'v45l.js', 'v46.js', 'v47.js', 'v48.js', 'v481.js', 'v482.js'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })));
    const list = await (await fetch('recipes.json', { cache: 'reload' })).json();
    await c.addAll(list.map(n => new Request('recipe-' + n + '.js', { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const res = await fetch(req, { cache: 'no-cache' });
      if (res && res.ok) c.put(req, res.clone());
      return res;
    } catch (err) {
      const hit = await c.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === 'navigate') {
        const home = await c.match('index.html');
        if (home) return home;
      }
      throw err;
    }
  })());
});
