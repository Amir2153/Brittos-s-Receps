/* Service worker do app Receitas (4.9).
   - Na instalação guarda o essencial e todas as receitas listadas em recipes.json.
   - Abre na hora pelo que está guardado (mesmo sem internet) e, por trás, busca a versão nova de cada arquivo para a próxima vez.
     Quando este arquivo muda (versão nova, CACHE abaixo), tudo é baixado de novo e o app recarrega sozinho.
   - precos.csv e recipes.json: tenta a internet primeiro (até 3 s) para os preços virem frescos.
   Receita nova = subir recipe-NOME.js e o recipes.json atualizado e subir o número do CACHE. */
const CACHE = 'receitas-v39';
const CORE = ['./', 'index.html', 'recipes.json', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'cats.js', 'plan.js', 'plan-meta.js', 'v40.js', 'diario.js', 'v41.js', 'v42.js', 'v43.js', 'v45.js', 'v45p.js', 'v45r.js', 'v45s.js', 'v45l.js', 'v46.js', 'v47.js', 'v48.js', 'v481.js', 'v482.js', 'v49.js', 'v491.js', 'v492.js', 'v493.js'];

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

const fresh = p => /\/(precos\.csv|recipes\.json)$/.test(p);
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const key = req.mode === 'navigate' ? 'index.html' : req;
    const net = fetch(req, { cache: 'no-cache' }).then(res => { if (res && res.ok) c.put(key, res.clone()); return res; });
    const hit = await c.match(key, { ignoreSearch: true });
    if (fresh(url.pathname)) {
      try { return await Promise.race([net, new Promise((_, no) => setTimeout(() => no(new Error('lento')), 3000))]); }
      catch (err) { if (hit) return hit; return net; }
    }
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    try { return await net; } catch (err) { const home = await c.match('index.html'); if (req.mode === 'navigate' && home) return home; throw err; }
  })());
});
