/* Service worker do app Receitas (4.9).
   - Na instalação guarda o essencial e todas as receitas listadas em recipes.json.
   - Abre na hora pelo que está guardado (mesmo sem internet) e, por trás, busca a versão nova de cada arquivo para a próxima vez.
     Quando este arquivo muda (versão nova, CACHE abaixo), tudo é baixado de novo e o app recarrega sozinho.
   - precos.csv e recipes.json: tenta a internet primeiro (até 3 s) para os preços virem frescos.
   Receita nova = subir recipe-NOME.js e o recipes.json atualizado e subir o número do CACHE. */
const CACHE = 'receitas-6.8.1';
const CORE = ['./', 'index.html', 'app.js?v=6.8.1', 'app.css?v=6.8.1', 'receitas.js?v=6.8.1', 'recipes.json?v=6.8.1', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })));
    await Promise.all(["fotos/cachorroquente-bacon-1.webp","fotos/cachorroquente-bacon-2.webp","fotos/cachorroquente-calabresa-1.webp","fotos/cachorroquente-carioca-1.webp","fotos/cachorroquente-forno-1.webp","fotos/cachorroquente-gratinado-1.webp","fotos/cachorroquente-nordestino-1.webp","fotos/cachorroquente-paulista-2.webp","fotos/cachorroquente-trad-1.webp","fotos/cachorroquente-trad-2.webp","fotos/cachorroquente-trad-3.webp","fotos/cachorroquente-trad-4.webp","fotos/cachorroquente-trad-5.webp","fotos/macarrao-alhooleo.webp","fotos/macarrao-atum.webp","fotos/macarrao-bolonhesa.webp","fotos/macarrao-brancobacon.webp","fotos/macarrao-camarao.webp","fotos/macarrao-carbonara.webp","fotos/macarrao-forno.webp","fotos/macarrao-frango.webp","fotos/macarrao-linguica.webp","fotos/macarrao-portuguesa.webp","fotos/macarrao-quatroqueijos.webp","fotos/macarrao-umapanela.webp"].map(u => c.add(u).catch(() => {})));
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
