/* ===== App 4.5 — parte R: Registro e cadastros =====
   - Item 7: no "+" da refeição, além de Receita/Alimento/Tudo: Comidos recentemente (desta refeição primeiro), Mais comidos e Receitas favoritas,
     cada linha com gramas, kcal e % da meta, e caixa para marcar vários.
   - Item 6 e 10: Produto de marca (rótulo tipo FatSecret, fotos, código de barras, tags) e busca no Open Food Facts (internet; sem servidor).
     Dados em D.prod (vão pelo Espelho). Fotos reduzidas no IndexedDB do aparelho e no Firebase em /familias/<código>/fotos (fora do Espelho).
   - Item 9: Comida feita por outros, montada por botões (D.terc). Viram cartões em Alimentos › Feito por outros.
   - Receita própria: ingredientes de Alimentos e produtos, rendimento, preparo, armazenamento e validade (D.urec). Viram cartões em Receitas › Minhas receitas. */
(function () {
  const pct = (a, b) => (b > 0 ? a / b * 100 : 0);
  const num = v => { const n = parseFloat(String(v == null ? '' : v).trim().replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : NaN; };
  const uid = p => p + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
  const MSHORT = m => (m === 'Lanches/Outros' ? 'Lanche' : m);

  /* ================= cartões que nascem dos dados (produtos, terceiros, receitas próprias) ================= */
  function DP() { if (!D.prod || typeof D.prod !== 'object') D.prod = {}; return D.prod; }
  function DT() { if (!D.terc || typeof D.terc !== 'object') D.terc = {}; return D.terc; }
  function DU() { if (!D.urec || typeof D.urec !== 'object') D.urec = {}; return D.urec; }
  const VER = { 'Produtos de marca': 'Pv 31.16: considera um campo e o compra. Escolher bem o que entra em casa também é mordomia.', 'Feito por outros': 'Hb 13.2: não vos esqueçais da hospitalidade. Comer à mesa de outros também é graça.', 'Minhas receitas': 'Pv 31.15: ela se levanta de madrugada e dá mantimento à sua casa.' };
  function fOfProd(p) {
    const n = Object.assign({}, p.n || {});
    return { id: p.id, nome: (p.marca ? p.marca + ' · ' : '') + p.nome, en: '', ms: '', cat: 'Produtos de marca', n, def: p.porG || 100, max: Math.max(1000, (p.porG || 100) * 5), step: 1,
      u: p.porG && p.porL ? [p.porG, p.porL.replace(/^1\s+/, ''), p.porL.replace(/^1\s+/, '')] : null, r: 'aaaa', p: p.papel || '', ben: p.tags && p.tags.length ? p.tags.join(', ') : 'Produto comprado pronto',
      obs: (p.ingr ? 'Ingredientes: ' + p.ingr : '') + (p.ean ? (p.ingr ? ' · ' : '') + 'Código ' + p.ean : ''), freq: '', prep: [['Rótulo', 'Valores por 100 ' + (p.ml ? 'ml' : 'g') + ' do rótulo' + (p.src === 'off' ? ' (Open Food Facts; confira com a embalagem).' : '.')]] };
  }
  function fOfTerc(t) { return { id: t.id, nome: t.nome, en: 'made by others', ms: '', cat: 'Feito por outros', n: t.n, def: t.g || 150, max: Math.max(1500, (t.g || 150) * 4), step: 5, r: 'aaaa', p: '', ben: t.desc || 'Comido fora', obs: t.nota || '', freq: '', prep: [['Estimativa', 'Valores estimados pelo que parecia ter: ' + (t.desc || '') + '.']] }; }
  function fOfUrec(u) { return { id: u.id, nome: u.nome, en: '', ms: '', cat: u.cat || 'Minhas receitas', n: u.n, def: u.por || 150, max: Math.max(2000, u.rend || 500), step: 5, r: 'aaaa', p: u.papel || '', ben: u.quick ? 'Cadastrada só com as macros' : 'Rende ' + nf0.format(u.rend || 0) + ' g', obs: '', freq: '',
    prep: [['Ingredientes', (u.ing || []).length ? (u.ing || []).map(x => esc(x.nm) + ' ' + nf0.format(x.g) + ' g').join(' · ') : 'Cadastrada só com as macros por 100 g.']].concat(u.passo ? [['Preparo', esc(u.passo).replace(/\n/g, '<br>')]] : []) }; }
  const BUILT = {};
  function mk(kind, o) {
    if (!window.ALIM_BUILD) return null;
    const f = kind === 'p' ? fOfProd(o) : kind === 't' ? fOfTerc(o) : fOfUrec(o);
    if (window.ALIM_VERSO && !ALIM_VERSO[f.cat]) ALIM_VERSO[f.cat] = VER[f.cat] || '';
    const r = ALIM_BUILD(f); r.dyn = kind; if (kind === 'u') { r.alim = false; r.urec = true; }
    if (window.CATS_ORDER && CATS_ORDER.indexOf(f.cat) < 0) CATS_ORDER.push(f.cat);
    return r;
  }
  function putRecipe(kind, o, live) {
    const r = mk(kind, o); if (!r) return null;
    const old = RECIPES.findIndex(x => x.id === r.id);
    if (old >= 0) { RECIPES.splice(old, 1); if (views[r.id]) { views[r.id].remove(); delete views[r.id]; } delete S[r.id]; try { delete P100[r.id]; } catch (e) {} }
    RECIPES.push(r); BUILT[r.id] = 1;
    if (live) { try { prep(); const el = buildView(r); $('#rhost').appendChild(el); decorate(r, el); renderRecipe(r); try { syncCats(); } catch (e) {} } catch (e) { window.__v45Err = String(e && e.stack || e); } }
    return r;
  }
  function dropRecipe(id) { const i = RECIPES.findIndex(x => x.id === id); if (i >= 0) RECIPES.splice(i, 1); if (views[id]) { views[id].remove(); delete views[id]; } delete BUILT[id]; }
  function buildAll(live) {
    Object.keys(DP()).forEach(k => { const p = DP()[k]; if (p && !p.del) putRecipe('p', p, live); });
    Object.keys(DT()).forEach(k => { const t = DT()[k]; if (t && !t.del) putRecipe('t', t, live); });
    Object.keys(DU()).forEach(k => { const u = DU()[k]; if (u && !u.del) putRecipe('u', u, live); });
  }
  /* o que chegou do outro celular pelo Espelho */
  const _oe = window.onEspelho;
  window.onEspelho = function (keys) {
    try { _oe && _oe(keys); } catch (e) {}
    try {
      const want = {}; [['p', DP()], ['t', DT()], ['u', DU()]].forEach(z => Object.keys(z[1]).forEach(k => { const o = z[1][k]; if (o && !o.del) want['al_' + k] = [z[0], o]; }));
      Object.keys(BUILT).forEach(id => { if (!want[id]) dropRecipe(id); });
      Object.keys(want).forEach(id => { const w = want[id], r = R(id); if (!r || r._at !== w[1].at) { const nr = putRecipe(w[0], w[1], true); if (nr) nr._at = w[1].at; } });
    } catch (e) { window.__v45Err = String(e && e.stack || e); }
  };

  /* ================= fotos: IndexedDB + Firebase ================= */
  let DBP = null;
  function idb() { if (DBP) return DBP; DBP = new Promise((ok, no) => { try { const r = indexedDB.open('rcp45', 1); r.onupgradeneeded = () => r.result.createObjectStore('fotos'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); } catch (e) { no(e); } }); return DBP; }
  async function fGet(k) { const db = await idb(); return new Promise(ok => { const t = db.transaction('fotos').objectStore('fotos').get(k); t.onsuccess = () => ok(t.result || null); t.onerror = () => ok(null); }); }
  async function fPut(k, v) { const db = await idb(); return new Promise(ok => { const t = db.transaction('fotos', 'readwrite'); t.objectStore('fotos').put(v, k); t.oncomplete = () => ok(true); t.onerror = () => ok(false); }); }
  async function fDel(k) { const db = await idb(); return new Promise(ok => { const t = db.transaction('fotos', 'readwrite'); t.objectStore('fotos').delete(k); t.oncomplete = () => ok(true); t.onerror = () => ok(false); }); }
  const PEND = 'rcpfotos.pend'; /* fora de "receitas.": não vai para o Espelho */
  const pend = () => { try { return JSON.parse(localStorage.getItem(PEND) || '[]'); } catch (e) { return []; } };
  const setPend = a => { try { localStorage.setItem(PEND, JSON.stringify(a)); } catch (e) {} };
  function fotoUrl(k) { return (typeof syncOn === 'function' && syncOn()) ? syncUrl('/fotos/' + k) : null; }
  async function fUp(k) { const u = fotoUrl(k); if (!u) return false; try { const v = await fGet(k); const r = await fetch(u, { method: v ? 'PUT' : 'DELETE', body: v ? JSON.stringify(v) : undefined }); return r.ok; } catch (e) { return false; } }
  async function flush() { const a = pend(); if (!a.length || !navigator.onLine) return; const left = []; for (const k of a) { if (!(await fUp(k))) left.push(k); } setPend(left); }
  function queue(k) { const a = pend(); if (a.indexOf(k) < 0) a.push(k); setPend(a); flush(); }
  window.addEventListener('online', flush); setTimeout(flush, 4000);
  async function fFetch(k) { let v = await fGet(k); if (v) return v; const u = fotoUrl(k); if (!u || !navigator.onLine) return null; try { const r = await fetch(u, { cache: 'no-store' }); if (!r.ok) return null; v = await r.json(); if (typeof v === 'string' && /^data:image\//.test(v)) { await fPut(k, v); return v; } } catch (e) {} return null; }
  function shrink(file, max, q) {
    return new Promise((ok, no) => { const rd = new FileReader(); rd.onload = () => { const im = new Image(); im.onload = () => { const s = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', q)); }; im.onerror = no; im.src = rd.result; }; rd.onerror = no; rd.readAsDataURL(file); });
  }
  const FSLOT = [['emb', 'Embalagem'], ['tab', 'Tabela nutricional'], ['ing', 'Ingredientes'], ['cont', 'Conteúdo']];
  async function paintFotos(root) {
    for (const im of $$('img[data-fk]', root || document)) { if (im.dataset.ok) continue; const v = await fFetch(im.dataset.fk); if (v) { im.src = v; im.dataset.ok = 1; im.closest('.fslot') && im.closest('.fslot').classList.add('has'); } }
  }
  window.V45FOTOS = { paint: paintFotos, flush };

  /* ================= Produto de marca (formulário tipo FatSecret) ================= */
  const PF = [['kcal', 'Calorias', 'kcal', 1], ['fat', 'Gordura total', 'g', 1], ['sat', '  saturada', 'g'], ['trans', '  trans', 'g'], ['mono', '  monoinsaturada', 'g'], ['poly', '  poli-insaturada', 'g'],
    ['carb', 'Carboidrato', 'g', 1], ['sugar', '  açúcares', 'g'], ['fiber', '  fibra', 'g'], ['prot', 'Proteína', 'g', 1], ['na', 'Sódio', 'mg'], ['chol', 'Colesterol', 'mg'], ['k', 'Potássio', 'mg']];
  function prodNew() { return { id: uid('pm_'), marca: '', nome: '', base: '100g', porG: '', porL: '', v: {}, tags: [], ean: '', ingr: '', fotos: [], ml: false }; }
  function prodSheet(o) {
    const p = o.p, base = p.base;
    const seg = (v, l) => '<button type="button" data-a="pdbase" data-v="' + v + '" aria-pressed="' + (base === v) + '">' + l + '</button>';
    const f = (id, l, v, ph, ty) => '<label class="pfl"><small>' + l + '</small><input class="inp" id="pd_' + id + '" type="' + (ty || 'text') + '" value="' + esc(v == null ? '' : v) + '" placeholder="' + esc(ph || '') + '"></label>';
    return sheet(o.edit ? 'Editar produto' : 'Produto de marca',
      '<div class="offbox"><div class="ppsearch">' + ic('globe', 'sm') + '<input id="offq" class="inp" type="search" placeholder="Buscar na internet: marca e produto" value="' + esc(o.q || '') + '"></div>' +
      '<div class="btnrow"><button type="button" class="btn sm pri" data-a="offgo">' + ic('search', 'sm') + ' Buscar</button><button type="button" class="btn sm" data-a="offscan">' + ic('cam', 'sm') + ' Ler código de barras</button></div>' +
      (o.offMsg ? '<p class="hint">' + o.offMsg + '</p>' : '') + (o.res ? '<div class="stack offl">' + (o.res.length ? o.res.map((x, i) => '<button type="button" class="rrow" data-a="offpick" data-v="' + i + '"><span class="rt">' + (x.img ? '<img class="offim" src="' + esc(x.img) + '" alt="" loading="lazy">' : '') + esc((x.brands ? x.brands + ' · ' : '') + (x.name || '')) + '</span><span class="rs">' + (x.n.kcal != null ? nf0.format(x.n.kcal) + ' kcal · P ' + nf1.format(x.n.prot || 0) + ' · C ' + nf1.format(x.n.carb || 0) + ' · G ' + nf1.format(x.n.fat || 0) + ' por 100 g' : 'sem tabela') + (x.qty ? ' · ' + esc(x.qty) : '') + '</span></button>').join('') : '<p class="empty">Nada encontrado. Preencha à mão abaixo.</p>') + '</div>' : '') +
      '<div id="scanbox"></div></div>' +
      '<div class="pfg">' + f('marca', 'Marca', p.marca, 'ex.: Hellmann\'s') + f('nome', 'Nome do produto', p.nome, 'ex.: Maionese') + '</div>' +
      '<label class="lab">Os valores do rótulo são por</label><div class="seg full">' + seg('100g', '100 g') + seg('100ml', '100 ml') + seg('por', '1 porção') + '</div>' +
      (base === 'por' ? '<div class="pfg">' + f('porL', 'Porção (como no rótulo)', p.porL, 'ex.: 1 copo, 2 pedaços') + f('porG', 'Gramas da porção', p.porG, 'ex.: 75', 'number') + '</div>' : '<div class="pfg">' + f('porL', 'Porção comum (opcional)', p.porL, 'ex.: 1 colher de sopa') + f('porG', 'Gramas dessa porção', p.porG, 'ex.: 12', 'number') + '</div>') +
      '<div class="pft">' + PF.map(x => '<label class="pfr' + (x[3] ? ' req' : '') + (/^  /.test(x[1]) ? ' sub' : '') + '"><span>' + esc(x[1].trim()) + (x[3] ? ' *' : '') + '</span><input class="inp sm" id="pdn_' + x[0] + '" type="text" inputmode="decimal" value="' + (p.v[x[0]] != null && p.v[x[0]] !== '' ? String(p.v[x[0]]).replace('.', ',') : '') + '"><small>' + x[2] + '</small></label>').join('') + '</div>' +
      '<p class="hint">* obrigatórios: calorias, gordura, carboidrato e proteína.</p>' +
      '<label class="lab">Fotos</label><div class="fgrid">' + FSLOT.map(s => { const k = p.id + '_' + s[0], has = (p.fotos || []).indexOf(s[0]) >= 0;
        return '<label class="fslot' + (has ? ' has' : '') + '">' + (has ? '<img data-fk="' + k + '" alt="' + s[1] + '">' : ic('cam')) + '<span>' + s[1] + '</span><input type="file" accept="image/*" capture="environment" data-i="pdfoto" data-s="' + s[0] + '" hidden>' + (has ? '<button type="button" class="iconb sm fdel" data-a="pdfdel" data-s="' + s[0] + '" aria-label="Tirar a foto">' + ic('x', 'sm') + '</button>' : '') + '</label>'; }).join('') + '</div>' +
      '<div class="pfg">' + f('ean', 'Código de barras', p.ean, 'números embaixo das barras', 'text') + f('tags', 'Tags (separadas por vírgula)', (p.tags || []).join(', '), 'ex.: molho, geladeira') + '</div>' +
      '<label class="pfl"><small>Ingredientes (do rótulo)</small><textarea class="inp" id="pd_ingr" rows="2">' + esc(p.ingr || '') + '</textarea></label>' +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="pdok">' + ic('check', 'sm') + ' Salvar produto</button>' + (o.edit ? '<button type="button" class="btn" data-a="pddel">' + ic('trash', 'sm') + ' Apagar</button>' : '') + '<button type="button" class="btn" data-a="ovx">Cancelar</button></div>' +
      '<p class="hint">O produto vira um cartão em Alimentos › Produtos de marca, com Sugestão, nutrição e Salvar no dia. Vai para os outros celulares da família pelo Espelho; as fotos vão reduzidas.</p>');
  }
  function readProd(o) {
    const p = o.p, g = id => ($('#pd_' + id) || {}).value;
    ['marca', 'nome', 'porL', 'ean', 'ingr'].forEach(k => { const v = g(k); if (v != null) p[k] = String(v).trim(); });
    const pg = g('porG'); if (pg != null) p.porG = num(pg) > 0 ? num(pg) : '';
    const tg = g('tags'); if (tg != null) p.tags = String(tg).split(',').map(x => x.trim()).filter(Boolean);
    PF.forEach(x => { const el = $('#pdn_' + x[0]); if (el) { const v = num(el.value); p.v[x[0]] = isFinite(v) ? v : ''; } });
    const q = $('#offq'); if (q) o.q = q.value;
  }
  ACT.pdbase = function (b) { const o = U.ov; readProd(o); o.p.base = b.dataset.v; renderOv(); };
  function prodOpen(p, edit) { setOv({ k: 'prod', p, edit: !!edit }); setTimeout(() => paintFotos($('#layer')), 50); }
  ACT.pdnew = function () { prodOpen(prodNew()); };
  window.V45R_PROD = function (nome, then) { const p = prodNew(); p.nome = nome || ''; setOv({ k: 'prod', p, then }); };
  ACT.pdedit = function (b) { const p = DP()[b.dataset.id]; if (!p) return; prodOpen(JSON.parse(JSON.stringify(p.raw || p)), true); };
  INP.pdfoto = async function (t, e) {
    if (e && e.type !== 'change') return; const f = t.files && t.files[0]; if (!f) return; const o = U.ov; readProd(o);
    try { const v = await shrink(f, 720, 0.6), k = o.p.id + '_' + t.dataset.s; await fPut(k, v); if (o.p.fotos.indexOf(t.dataset.s) < 0) o.p.fotos.push(t.dataset.s); o.dirtyF = (o.dirtyF || []).concat([k]); renderOv(); paintFotos($('#layer')); toast('Foto guardada (' + nf0.format(v.length * 0.75 / 1024) + ' KB).'); }
    catch (err) { toast('Não consegui ler a foto.'); }
  };
  ACT.pdfdel = function (b) { const o = U.ov; readProd(o); o.p.fotos = o.p.fotos.filter(x => x !== b.dataset.s); const k = o.p.id + '_' + b.dataset.s; fDel(k).then(() => { o.dirtyF = (o.dirtyF || []).concat([k]); }); renderOv(); paintFotos($('#layer')); };
  ACT.pdok = function () {
    const o = U.ov; readProd(o); const p = o.p;
    if (!p.nome) { toast('Digite o nome do produto.'); return; }
    const miss = PF.filter(x => x[3] && !(p.v[x[0]] >= 0 && p.v[x[0]] !== '')).map(x => x[1].trim()); if (miss.length) { toast('Falta: ' + miss.join(', ') + '.'); return; }
    if (p.base === 'por' && !(p.porG > 0)) { toast('Digite os gramas da porção.'); return; }
    const k = p.base === 'por' ? 100 / p.porG : 1, n = {};
    PF.forEach(x => { const v = p.v[x[0]]; if (v !== '' && v != null && isFinite(v)) n[x[0]] = Math.round(v * k * 100) / 100; });
    const rec = { id: p.id, marca: p.marca, nome: p.nome, porG: p.porG || (p.base === 'por' ? 100 : ''), porL: p.porL, n, ml: p.base === '100ml', tags: p.tags, ean: p.ean, ingr: p.ingr, fotos: p.fotos, src: p.src || 'manual', at: Date.now(), raw: JSON.parse(JSON.stringify(Object.assign({}, p, { raw: undefined }))) };
    DP()[p.id] = rec; save(); (o.dirtyF || []).forEach(queue);
    const r = putRecipe('p', rec, true); if (r) r._at = rec.at;
    U.ov = null; try { v40Act && v40Act('Produto: ' + (p.marca ? p.marca + ' ' : '') + p.nome); } catch (e) {}
    if (o.then) { o.then(r); return; }
    nav({ tab: 'receitas', ak: 'a', cat: 'Produtos de marca', rid: null, page: null }, true); toast('Produto salvo em Alimentos › Produtos de marca.');
  };
  ACT.pddel = function () { const o = U.ov, id = o.p.id; setOv({ k: 'confirm', msg: 'Apagar o produto ' + (o.p.nome || '') + '? Os dias já registrados ficam com a nutrição que tinham.', yes: 'pddelok', yesLabel: 'Apagar' }); U.ov.id = id; U.ov.fotos = o.p.fotos; };
  ACT.pddelok = function () { const o = U.ov, p = DP()[o.id]; if (p) { DP()[o.id] = { del: 1, at: Date.now() }; (o.fotos || []).forEach(s => { const k = o.id + '_' + s; fDel(k).then(() => queue(k)); }); } dropRecipe('al_' + o.id); save(); U.ov = null; nav({ tab: 'receitas', ak: 'a', cat: null, rid: null }, true); toast('Produto apagado.'); };

  /* ---------- Open Food Facts ---------- */
  const OFF = 'https://world.openfoodfacts.org';
  const OFF_F = 'code,product_name,product_name_pt,brands,quantity,serving_size,serving_quantity,nutriments,image_front_small_url,ingredients_text,ingredients_text_pt,categories_tags';
  function offNut(nm) {
    nm = nm || {}; const g = k => (nm[k + '_100g'] != null ? Number(nm[k + '_100g']) : null), o = {};
    const kc = g('energy-kcal') != null ? g('energy-kcal') : g('energy') != null ? g('energy') / 4.184 : null; if (kc != null) o.kcal = Math.round(kc * 10) / 10;
    [['fat', 'fat'], ['sat', 'saturated-fat'], ['trans', 'trans-fat'], ['mono', 'monounsaturated-fat'], ['poly', 'polyunsaturated-fat'], ['carb', 'carbohydrates'], ['sugar', 'sugars'], ['fiber', 'fiber'], ['prot', 'proteins']].forEach(z => { const v = g(z[1]); if (v != null && isFinite(v)) o[z[0]] = Math.round(v * 100) / 100; });
    [['na', 'sodium'], ['chol', 'cholesterol'], ['k', 'potassium']].forEach(z => { const v = g(z[1]); if (v != null && isFinite(v)) o[z[0]] = Math.round(v * 1000 * 10) / 10; });
    return o;
  }
  const offItem = x => ({ code: x.code, name: x.product_name_pt || x.product_name || '', brands: (x.brands || '').split(',')[0].trim(), qty: x.quantity || '', serv: x.serving_size || '', servG: Number(x.serving_quantity) || 0, n: offNut(x.nutriments), img: x.image_front_small_url || '', ingr: x.ingredients_text_pt || x.ingredients_text || '' });
  window.OFF45 = { offNut, offItem };
  ACT.offgo = async function () {
    const o = U.ov; readProd(o); const q = (o.q || '').trim(); if (!q) { toast('Digite a marca e o nome.'); return; }
    if (!navigator.onLine) { o.offMsg = 'Sem internet agora: preencha à mão pelo rótulo.'; renderOv(); return; }
    if (/^\d{8,14}$/.test(q)) return offCode(q);
    o.offMsg = 'Buscando…'; o.res = null; renderOv();
    try {
      const r = await fetch(OFF + '/cgi/search.pl?search_terms=' + encodeURIComponent(q) + '&search_simple=1&action=process&json=1&page_size=20&fields=' + OFF_F);
      const j = await r.json(); if (U.ov !== o) return;
      o.res = (j.products || []).map(offItem); o.offMsg = o.res.length ? o.res.length + ' resultado(s) do Open Food Facts (base aberta). Toque para preencher; confira com a embalagem.' : '';
    } catch (e) { o.offMsg = 'Não consegui buscar agora (internet ou o site fora do ar). Preencha à mão.'; o.res = null; }
    renderOv();
  };
  async function offCode(code) {
    const o = U.ov; o.offMsg = 'Procurando o código ' + code + '…'; renderOv();
    try { const r = await fetch(OFF + '/api/v2/product/' + code + '.json?fields=' + OFF_F); const j = await r.json(); if (U.ov !== o) return;
      if (j && j.product) { o.res = [offItem(Object.assign({ code }, j.product))]; o.offMsg = 'Achei pelo código de barras. Toque para preencher.'; } else { o.res = []; o.offMsg = 'Código ' + code + ' não está no Open Food Facts. Preencha pelo rótulo.'; o.p.ean = code; }
    } catch (e) { o.offMsg = 'Não consegui buscar agora. Preencha à mão.'; o.p.ean = code; }
    renderOv();
  }
  ACT.offpick = function (b) {
    const o = U.ov; readProd(o); const x = o.res[+b.dataset.v]; if (!x) return; const p = o.p;
    p.marca = x.brands || p.marca; p.nome = x.name || p.nome; p.ean = x.code || p.ean; p.ingr = x.ingr || p.ingr; p.base = '100g'; p.src = 'off';
    if (x.servG > 0) { p.porG = x.servG; p.porL = x.serv || ''; }
    PF.forEach(f => { p.v[f[0]] = x.n[f[0]] != null ? x.n[f[0]] : ''; });
    o.res = null; o.offMsg = 'Preenchido com o Open Food Facts. Confira com a embalagem e salve.'; renderOv();
  };
  /* leitor de código de barras pela câmera (BarcodeDetector: Android/Chrome) */
  let SCAN = null;
  function scanStop() { if (SCAN) { try { SCAN.stream.getTracks().forEach(t => t.stop()); } catch (e) {} SCAN.on = false; SCAN = null; } }
  ACT.offscan = async function () {
    const o = U.ov; readProd(o);
    if (!('BarcodeDetector' in window) || !navigator.mediaDevices) { o.offMsg = 'Este aparelho não lê código de barras pelo app (no iPhone ainda não dá). Digite os números do código na busca acima e toque em Buscar.'; renderOv(); return; }
    try {
      const st = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      const box = $('#scanbox'); if (!box) { st.getTracks().forEach(t => t.stop()); return; }
      box.innerHTML = '<video id="scanv" playsinline muted></video><button type="button" class="btn sm" data-a="offscanx">Parar</button>';
      const v = $('#scanv'); v.srcObject = st; await v.play();
      const det = new BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e'] }); SCAN = { stream: st, on: true };
      const loop = async () => { if (!SCAN || !SCAN.on) return; try { const c = await det.detect(v); if (c && c.length) { const code = c[0].rawValue; scanStop(); const q = $('#offq'); if (q) q.value = code; o.q = code; return offCode(code); } } catch (e) {} requestAnimationFrame(loop); };
      loop();
    } catch (e) { o.offMsg = 'A câmera não abriu (permissão?). Digite os números do código.'; renderOv(); }
  };
  ACT.offscanx = function () { scanStop(); const b = $('#scanbox'); if (b) b.innerHTML = ''; };

  /* ================= Comida feita por outros (montagem por botões) ================= */
  const N45 = {
    bolobranca: [380, 55, 6, 15], bolochoc: [390, 52, 5.5, 18], bolocenoura: [370, 50, 5, 17], bolofuba: [360, 55, 5, 13],
    brigadeiro: [360, 55, 6, 13], docedeleite: [315, 55, 7, 7], chantilly: [290, 12, 2, 26], suspiro: [390, 95, 4, 0], geleia: [250, 62, 0.5, 0.1], ninho: [430, 50, 18, 18], ganache: [420, 40, 4, 28], glace: [400, 98, 0, 1], fruta: [50, 12, 0.7, 0.2], morango: [32, 7.7, 0.7, 0.3],
    paoforma: [265, 49, 9, 3.2], paofrances: [290, 58, 9, 3], torrada: [400, 74, 11, 6], paointeg: [250, 43, 12, 3.5], tapioca: [240, 60, 0, 0],
    mussarela: [300, 2.2, 22, 22], presunto: [145, 1.5, 21, 6], peito_peru: [110, 2, 19, 2.5], tomate: [18, 3.9, 0.9, 0.2], alface: [15, 2.9, 1.4, 0.2], manteiga: [717, 0, 0.85, 81], requeijao: [260, 3, 9, 24], ovo: [155, 1.1, 13, 11], azeite: [884, 0, 0, 100], alhoreg: [150, 30, 6, 0.5], frango_desf: [165, 0, 31, 3.6], atum: [116, 0, 26, 1],
    pizza_mus: [270, 33, 11.5, 10], pizza_cal: [290, 32, 12, 13], pizza_frango: [250, 30, 13, 9], pizza_marg: [250, 31, 10.5, 9], pizza_4q: [300, 30, 14, 15],
    paohamb: [280, 50, 9, 4.3], hamb: [254, 0, 25.7, 16], cheddar: [400, 1.3, 23, 33], bacon: [540, 1.4, 37, 42], maionese: [680, 0.6, 1, 75], ketchup: [100, 25, 1, 0.1], batatafrita: [312, 41, 3.4, 15], refri: [42, 10.6, 0, 0], frangofrito: [280, 8, 25, 16],
    coxinha: [290, 30, 9, 15], pastel: [330, 32, 7, 19], esfiha: [260, 35, 10, 9], paoqueijo: [330, 40, 6, 16], kibe: [280, 20, 13, 17], empada: [380, 33, 8, 24],
    arroz: [130, 28, 2.7, 0.3], feijao: [77, 14, 4.8, 0.5], bife: [220, 0, 28, 12], frango_gr: [165, 0, 31, 3.6], peixefrito: [230, 8, 20, 13], salada: [20, 3.5, 1, 0.2], farofa: [400, 60, 2.5, 17], ovofrito: [196, 0.8, 13.6, 15],
    espaguete: [158, 31, 5.8, 0.9], m_tomate: [50, 8, 1.5, 1.5], m_branco: [160, 10, 4, 12], bolonhesa: [140, 6, 9, 9], parmesao: [431, 4, 38, 29], lasanha: [165, 15, 9, 8],
    nasilemak_arroz: [190, 26, 3, 8.5], sambal: [120, 12, 2, 7], ovocozido: [155, 1.1, 13, 11], amendoim: [590, 20, 26, 50], ikanbilis: [330, 0, 45, 15], pepino: [15, 3.6, 0.7, 0.1], ayamgoreng: [280, 8, 25, 16], rendang: [190, 5, 20, 10],
    roticanai: [300, 40, 7, 13], dhal: [110, 15, 6, 3], kari: [130, 5, 9, 8], tehtarik: [70, 11, 2, 2], meegoreng: [180, 24, 6, 7], kweyteow: [190, 25, 6, 8], nasigoreng: [175, 25, 5, 6],
    sushi: [150, 30, 5, 0.8], salmaocru: [208, 0, 20, 13], uramaki: [180, 28, 6, 5], shoyu: [53, 4.9, 8, 0.6],
    sorvete: [207, 24, 3.5, 11], casquinha: [400, 80, 7, 6], calda: [300, 65, 2, 4], acai: [110, 18, 1, 4], granola: [450, 64, 10, 17], leitecond: [320, 54, 8, 8.7]
  };
  const nOf = k => { const a = N45[k]; return a ? { kcal: a[0], carb: a[1], prot: a[2], fat: a[3] } : {}; };
  /* passos: { q, multi, opts: [label, [[chave, gramas]...]] } ; porções: [label, fator] */
  const TERC = [
    { id: 'bolo', n: 'Bolo (fatia)', steps: [
      { q: 'Massa', opts: [['Branca', [['bolobranca', 70]]], ['Chocolate', [['bolochoc', 70]]], ['Cenoura', [['bolocenoura', 70]]], ['Fubá', [['bolofuba', 70]]]] },
      { q: 'Recheio', multi: 1, opts: [['Sem recheio', []], ['Brigadeiro', [['brigadeiro', 25]]], ['Doce de leite', [['docedeleite', 25]]], ['Chantilly', [['chantilly', 20]]], ['Suspiro', [['suspiro', 8]]], ['Geleia / frutas', [['geleia', 20]]], ['Ninho', [['ninho', 20]]]] },
      { q: 'Cobertura', multi: 1, opts: [['Sem cobertura', []], ['Ganache / chocolate', [['ganache', 15]]], ['Chantilly', [['chantilly', 15]]], ['Glacê / pasta americana', [['glace', 15]]], ['Brigadeiro', [['brigadeiro', 15]]]] },
      { q: 'Frutas', multi: 1, opts: [['Sem frutas', []], ['Morango', [['morango', 20]]], ['Outras frutas', [['fruta', 20]]]] }], por: [['Fatia fina', 0.7], ['Fatia média', 1], ['Fatia grande', 1.5]] },
    { id: 'pizza', n: 'Pizza (fatia)', steps: [{ q: 'Sabor', opts: [['Muçarela', [['pizza_mus', 110]]], ['Calabresa', [['pizza_cal', 110]]], ['Frango com catupiry', [['pizza_frango', 110]]], ['Margherita', [['pizza_marg', 110]]], ['Quatro queijos', [['pizza_4q', 110]]]] }], por: [['Fatia pequena', 0.75], ['Fatia média', 1], ['Fatia grande', 1.4]], qty: 1 },
    { id: 'sand', n: 'Sanduíche, torrada ou bruschetta', steps: [
      { q: 'Pão', opts: [['Pão de forma (fatia)', [['paoforma', 25]]], ['Pão francês', [['paofrances', 50]]], ['Torradinha', [['torrada', 8]]], ['Pão integral (fatia)', [['paointeg', 25]]], ['Tapioca', [['tapioca', 50]]]] },
      { q: 'O que tinha em cima (por unidade)', multi: 1, opts: [['Queijo derretido', [['mussarela', 12]]], ['Presunto', [['presunto', 15]]], ['Peito de peru', [['peito_peru', 15]]], ['Tomate', [['tomate', 15]]], ['Alface', [['alface', 5]]], ['Manteiga', [['manteiga', 4]]], ['Requeijão', [['requeijao', 10]]], ['Ovo', [['ovo', 50]]], ['Frango desfiado', [['frango_desf', 25]]], ['Atum', [['atum', 20]]], ['Alho e orégano no azeite', [['azeite', 2], ['alhoreg', 1]]]] }], por: [['Pouco recheio', 0.7], ['Normal', 1], ['Bem recheado', 1.5]], qty: 1, qtyL: 'Quantas unidades' },
    { id: 'hamb', n: 'Hambúrguer / lanche', steps: [
      { q: 'Lanche', opts: [['Hambúrguer de carne', [['paohamb', 60], ['hamb', 110]]], ['Duplo', [['paohamb', 60], ['hamb', 220]]], ['Frango empanado', [['paohamb', 60], ['frangofrito', 120]]]] },
      { q: 'Dentro', multi: 1, opts: [['Queijo', [['cheddar', 20]]], ['Bacon', [['bacon', 15]]], ['Salada', [['alface', 10], ['tomate', 20]]], ['Maionese / molho', [['maionese', 15]]], ['Ketchup', [['ketchup', 15]]]] },
      { q: 'Junto', multi: 1, opts: [['Nada', []], ['Batata frita pequena', [['batatafrita', 80]]], ['Batata frita média', [['batatafrita', 120]]], ['Refrigerante (lata)', [['refri', 350]]]] }], por: [['Normal', 1]] },
    { id: 'salg', n: 'Salgado', steps: [{ q: 'Qual', opts: [['Coxinha', [['coxinha', 80]]], ['Pastel', [['pastel', 90]]], ['Esfiha', [['esfiha', 70]]], ['Pão de queijo', [['paoqueijo', 30]]], ['Kibe', [['kibe', 70]]], ['Empada', [['empada', 60]]]] }], por: [['Mini (festa)', 0.35], ['Normal', 1], ['Grande', 1.6]], qty: 1, qtyL: 'Quantos' },
    { id: 'pf', n: 'Prato feito', steps: [
      { q: 'Base', multi: 1, opts: [['Arroz', [['arroz', 150]]], ['Feijão', [['feijao', 100]]], ['Farofa', [['farofa', 20]]], ['Batata frita', [['batatafrita', 80]]]] },
      { q: 'Carne', opts: [['Bife', [['bife', 120]]], ['Frango grelhado', [['frango_gr', 120]]], ['Peixe frito', [['peixefrito', 120]]], ['Frango frito', [['frangofrito', 130]]], ['Ovo frito', [['ovofrito', 50]]]] },
      { q: 'Salada', opts: [['Com salada', [['salada', 60]]], ['Sem', []]] }], por: [['Prato pequeno', 0.75], ['Prato normal', 1], ['Prato cheio', 1.35]] },
    { id: 'massa', n: 'Massa', steps: [
      { q: 'Massa', opts: [['Espaguete / talharim', [['espaguete', 220]]], ['Lasanha', [['lasanha', 300]]]] },
      { q: 'Molho', opts: [['Tomate', [['m_tomate', 80]]], ['Branco', [['m_branco', 80]]], ['Bolonhesa', [['bolonhesa', 100]]], ['Já vem na lasanha', []]] },
      { q: 'Queijo por cima', opts: [['Com parmesão', [['parmesao', 10]]], ['Sem', []]] }], por: [['Pequeno', 0.7], ['Normal', 1], ['Grande', 1.4]] },
    { id: 'nasilemak', n: 'Nasi lemak', steps: [
      { q: 'Base', opts: [['Arroz de coco com sambal, ovo, amendoim e ikan bilis', [['nasilemak_arroz', 200], ['sambal', 30], ['ovocozido', 25], ['amendoim', 10], ['ikanbilis', 10], ['pepino', 20]]]] },
      { q: 'Acompanhamento', multi: 1, opts: [['Só o básico', []], ['Ayam goreng (frango frito)', [['ayamgoreng', 120]]], ['Rendang', [['rendang', 100]]], ['Ovo frito', [['ovofrito', 50]]]] }], por: [['Bungkus pequeno', 0.7], ['Normal', 1], ['Grande', 1.4]] },
    { id: 'roti', n: 'Roti canai', steps: [{ q: 'Com', multi: 1, opts: [['Dhal', [['dhal', 60]]], ['Curry', [['kari', 60]]], ['Teh tarik', [['tehtarik', 250]]]] }], por: [['Normal', 1]], qty: 1, qtyL: 'Quantos roti', base: [['roticanai', 95]] },
    { id: 'mee', n: 'Mee goreng / kway teow / nasi goreng', steps: [{ q: 'Prato', opts: [['Mee goreng', [['meegoreng', 350]]], ['Char kway teow', [['kweyteow', 330]]], ['Nasi goreng', [['nasigoreng', 330]]]] }, { q: 'Extra', multi: 1, opts: [['Nada', []], ['Ovo frito', [['ovofrito', 50]]], ['Frango', [['ayamgoreng', 80]]]] }], por: [['Pequeno', 0.75], ['Normal', 1], ['Grande', 1.35]] },
    { id: 'sushi', n: 'Sushi / sashimi', steps: [{ q: 'Peças', multi: 1, opts: [['Nigiri / hossomaki', [['sushi', 30]]], ['Uramaki / califórnia', [['uramaki', 30]]], ['Sashimi de salmão', [['salmaocru', 15]]]] }, { q: 'Shoyu', opts: [['Com shoyu', [['shoyu', 5]]], ['Sem', []]] }], por: [['Normal', 1]], qty: 1, qtyL: 'Quantas peças' },
    { id: 'sorv', n: 'Sorvete / açaí', steps: [{ q: 'Base', opts: [['Sorvete (bola)', [['sorvete', 70]]], ['Açaí (tigela 300 ml)', [['acai', 300]]]] }, { q: 'Por cima', multi: 1, opts: [['Nada', []], ['Casquinha', [['casquinha', 15]]], ['Calda', [['calda', 20]]], ['Granola', [['granola', 25]]], ['Leite condensado', [['leitecond', 20]]], ['Frutas', [['fruta', 50]]]] }], por: [['Pequeno', 0.7], ['Médio', 1], ['Grande', 1.4]], qty: 1, qtyL: 'Bolas / tigelas' },
    { id: 'livre', n: 'Outro: montar com ingredientes', free: 1 }
  ];
  window.TERC45 = TERC;
  ACT.tercgo = function () { setOv({ k: 'terc', step: 'pick', meal: (U.ov && U.ov.m) || null }); };
  ACT.tercd = function (b) { const t = TERC.find(x => x.id === b.dataset.v); const o = U.ov; Object.assign(o, { step: 'build', t: t.id, sel: {}, por: (t.por || [[0, 1]]).findIndex(x => x[1] === 1), qty: 1, ing: [], nota: '' }); if (t.por && o.por < 0) o.por = 0; renderOv(); };
  ACT.tercopt = function (b) {
    const o = U.ov, t = TERC.find(x => x.id === o.t), si = +b.dataset.s, oi = +b.dataset.v, st = t.steps[si]; readTerc(o);
    const cur = o.sel[si] || [];
    if (st.multi) { const k = cur.indexOf(oi); if (k >= 0) cur.splice(k, 1); else { cur.push(oi); } const none = st.opts.findIndex(x => !x[1].length); if (oi === none) o.sel[si] = [oi]; else o.sel[si] = cur.filter(x => x !== none); }
    else o.sel[si] = [oi];
    renderOv();
  };
  ACT.tercpor = function (b) { const o = U.ov; readTerc(o); o.por = +b.dataset.v; renderOv(); };
  function readTerc(o) { const q = $('#tcqty'); if (q) o.qty = Math.max(0.25, num(q.value) || 1); const n = $('#tcnota'); if (n) o.nota = n.value; const ex = $('#tcextra'); if (ex) o.extra = ex.value;
    $$('#layer input[data-tci]').forEach(i => { const x = o.ing[+i.dataset.tci]; if (x) x.g = Math.max(0, num(i.value) || 0); }); }
  function tercCalc(o) {
    const t = TERC.find(x => x.id === o.t), comps = [], parts = [];
    if (t.free) (o.ing || []).forEach(x => { const r = R(x.id); if (r && x.g > 0) comps.push({ n: per100(r), g: x.g }); if (x.g > 0) parts.push(x.nm + ' ' + nf0.format(x.g) + ' g'); });
    else {
      (t.base || []).forEach(z => comps.push({ n: nOf(z[0]), g: z[1] }));
      t.steps.forEach((st, si) => (o.sel[si] || []).forEach(oi => { const op = st.opts[oi]; if (!op) return; op[1].forEach(z => comps.push({ n: nOf(z[0]), g: z[1] })); if (op[1].length) parts.push(op[0].toLowerCase()); }));
      const f = (t.por ? t.por[o.por || 0][1] : 1) * (t.qty ? (o.qty || 1) : 1); comps.forEach(c => { c.g *= f; });
    }
    const g = comps.reduce((s, c) => s + c.g, 0), tot = { kcal: 0, carb: 0, prot: 0, fat: 0 };
    comps.forEach(c => Object.keys(tot).forEach(k => { tot[k] += (c.n[k] || 0) * c.g / 100; }));
    return { g, tot, parts, t };
  }
  INP.tcq = function () { const o = U.ov; readTerc(o); const el = $('#tcres'); if (el) el.innerHTML = tercRes(o); };
  INP.tcing = function (t) { U.ov.iq = t.value; const l = $('#tcil'); if (l) l.innerHTML = ingList(U.ov.iq, 'tcadd'); };
  function ingList(q, act) { q = norm(q || '').trim(); if (!q) return ''; return RECIPES.filter(r => norm(r.title).indexOf(q) >= 0).slice(0, 12).map(r => '<button type="button" class="rrow sm" data-a="' + act + '" data-id="' + r.id + '"><span class="rt">' + esc(r.title) + '</span><span class="rs">' + nf0.format(r.m.kcal) + ' kcal/100 g · ' + (r.alim ? 'alimento' : 'receita') + '</span></button>').join(''); }
  ACT.tcadd = function (b) { const o = U.ov; readTerc(o); const r = R(b.dataset.id); o.ing.push({ id: r.id, nm: r.title, g: 50 }); o.iq = ''; renderOv(); };
  ACT.tcdel = function (b) { const o = U.ov; readTerc(o); o.ing.splice(+b.dataset.v, 1); renderOv(); };
  function tercRes(o) { const c = tercCalc(o); return c.g > 0 ? '<b>≈ ' + nf0.format(c.g) + ' g · ' + nf0.format(c.tot.kcal) + ' kcal</b><span>P ' + nf0.format(c.tot.prot) + ' g · C ' + nf0.format(c.tot.carb) + ' g · G ' + nf0.format(c.tot.fat) + ' g</span>' : '<span>Escolha nos botões.</span>'; }
  function tercSheet(o) {
    if (o.step === 'pick') return sheet('Comida feita por outros', '<p class="hint">Restaurante, festa, casa de amigos. Escolha o que mais parece e monte pelos botões: o app estima a nutrição pelas porções comuns. Sempre dá para escrever o que viu numa nota.</p><div class="addg">' + TERC.map(t => '<button type="button" class="addi" data-a="tercd" data-v="' + t.id + '">' + ic(t.free ? 'plus' : 'bag') + '<span><b>' + esc(t.n) + '</b></span></button>').join('') + '</div>');
    const t = TERC.find(x => x.id === o.t);
    let h = '';
    if (t.free) {
      h += '<p class="hint">Ex.: 4 torradinhas = pão de forma 4 × 8 g, 2 tomates-cereja 20 g, queijo derretido 15 g, alho e orégano.</p><div class="stack">' + o.ing.map((x, i) => '<div class="tcir"><span>' + esc(x.nm) + '</span><input class="inp sm" type="text" inputmode="decimal" value="' + nf0.format(x.g) + '" data-tci="' + i + '" data-i="tcq"><small>g</small><button type="button" class="iconb sm" data-a="tcdel" data-v="' + i + '" aria-label="Tirar">' + ic('x', 'sm') + '</button></div>').join('') + '</div>' +
        '<div class="ppsearch">' + ic('search', 'sm') + '<input class="inp" type="search" placeholder="Acrescentar alimento ou receita" value="' + esc(o.iq || '') + '" data-i="tcing"></div><div class="stack" id="tcil">' + ingList(o.iq, 'tcadd') + '</div>';
    } else {
      t.steps.forEach((st, si) => { h += '<label class="lab">' + esc(st.q) + (st.multi ? ' <small class="hint">(pode marcar vários)</small>' : '') + '</label><div class="chips">' + st.opts.map((op, oi) => '<button type="button" class="chip' + ((o.sel[si] || []).indexOf(oi) >= 0 ? ' on' : '') + '" data-a="tercopt" data-s="' + si + '" data-v="' + oi + '">' + esc(op[0]) + '</button>').join('') + '</div>'; });
      if (t.por && t.por.length > 1) h += '<label class="lab">Tamanho</label><div class="chips">' + t.por.map((p, i) => '<button type="button" class="chip' + ((o.por || 0) === i ? ' on' : '') + '" data-a="tercpor" data-v="' + i + '">' + esc(p[0]) + '</button>').join('') + '</div>';
      if (t.qty) h += '<label class="lab" for="tcqty">' + esc(t.qtyL || 'Quantas') + '</label><input id="tcqty" class="inp sm" type="number" inputmode="decimal" min="0.25" step="0.5" value="' + (o.qty || 1) + '" data-i="tcq">';
    }
    h += '<label class="lab" for="tcnota">O que parecia ter (nota, opcional)</label><textarea id="tcnota" class="inp" rows="2" placeholder="ex.: 4 torradinhas com tomate-cereja, queijo derretido, alho e orégano">' + esc(o.nota || '') + '</textarea>';
    const ps = D.people || [], sp = selP && selP(), ms = window.mealsFor ? mealsFor(o.d || todayIso()) : MEALS.map(m => ({ id: m, n: m }));
    if (!o.pids) o.pids = sp ? [sp.id] : []; if (!o.meal) o.meal = ms[0] && ms[0].id;
    h += '<div class="tcres" id="tcres">' + tercRes(o) + '</div>' +
      '<label class="lab">Quem comeu</label><div class="chips">' + ps.map(p => '<button type="button" class="chip' + (o.pids.indexOf(p.id) >= 0 ? ' on' : '') + '" data-a="tcwho" data-v="' + p.id + '">' + esc(p.name) + '</button>').join('') + '</div>' +
      '<div class="agrow"><label><small>Refeição</small><select id="tcmeal" class="inp">' + ms.map(m => '<option value="' + esc(m.id) + '"' + (m.id === o.meal ? ' selected' : '') + '>' + esc(m.n) + '</option>').join('') + '</select></label><label><small>Dia</small><input id="tcd" class="inp" type="date" value="' + (o.d || todayIso()) + '"></label></div>' +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="tercok">' + ic('check', 'sm') + ' Registrar</button><button type="button" class="btn" data-a="tercback">← Outro tipo</button></div>' +
      '<p class="hint">A quantidade acima é para cada pessoa marcada. O prato fica salvo em Alimentos › Feito por outros, para usar de novo.</p>';
    return sheet(t.n, h);
  }
  ACT.tercback = function () { U.ov.step = 'pick'; renderOv(); };
  ACT.tcwho = function (b) { const o = U.ov; readTerc(o); const k = o.pids.indexOf(b.dataset.v); if (k >= 0) o.pids.splice(k, 1); else o.pids.push(b.dataset.v); renderOv(); };
  ACT.tercok = function () {
    const o = U.ov; readTerc(o); o.meal = ($('#tcmeal') || {}).value || o.meal; o.d = ($('#tcd') || {}).value || todayIso();
    const c = tercCalc(o); if (!(c.g > 0)) { toast('Escolha o que foi comido.'); return; }
    if (!o.pids.length) { toast('Marque quem comeu.'); return; }
    const name = c.t.free ? (o.nota ? o.nota.slice(0, 40) : 'Comida feita por outros') : c.t.n.replace(/ \(.*\)$/, '') + (c.parts.length ? ': ' + c.parts.slice(0, 4).join(', ') : '');
    const n100 = {}; Object.keys(c.tot).forEach(k => { n100[k] = Math.round(c.tot[k] / c.g * 100 * 100) / 100; });
    const key = norm(name) + '|' + Math.round(n100.kcal);
    let t = Object.keys(DT()).map(k => DT()[k]).find(x => x && !x.del && x.key === key);
    if (!t) { t = { id: uid('tc_'), key, nome: name, n: n100, g: Math.round(c.g), desc: c.parts.join(', '), nota: o.nota || '', at: Date.now() }; DT()[t.id] = t; const r = putRecipe('t', t, true); if (r) r._at = t.at; }
    const r = R('al_' + t.id); if (!r) return;
    o.pids.forEach(pid => { const L = logOf(pid, o.d, true); L.items.push({ k: o.meal, rid: r.id, g: Math.round(c.g), n: snap(r), terc: 1, nota: o.nota || '' }); });
    save(); U.ov = null; rerender();
    toast(name + ' · ' + nf0.format(c.g) + ' g registrado para ' + o.pids.map(id => ((D.people || []).find(p => p.id === id) || {}).name).join(', ') + '.');
  };

  /* ================= Receita própria ================= */
  ACT.urnew = function () { setOv({ k: 'urec', u: { id: uid('ur_'), nome: '', cat: 'Minhas receitas', ing: [], rend: '', por: 150, passo: '', arm: '', dias: '' } }); };
  function readUrec(o) { const u = o.u, g = id => ($('#ur_' + id) || {}).value; ['nome', 'passo', 'arm', 'cat'].forEach(k => { const v = g(k); if (v != null) u[k] = v; }); ['rend', 'por', 'dias'].forEach(k => { const v = g(k); if (v != null) u[k] = num(v) > 0 ? num(v) : ''; });
    $$('#layer input[data-uri]').forEach(i => { const x = u.ing[+i.dataset.uri]; if (x) x.g = Math.max(0, num(i.value) || 0); }); }
  ACT.uradd = function (b) { const o = U.ov; readUrec(o); const r = R(b.dataset.id); o.u.ing.push({ id: r.id, nm: r.title, g: 100 }); o.iq = ''; renderOv(); };
  ACT.urdel = function (b) { const o = U.ov; readUrec(o); o.u.ing.splice(+b.dataset.v, 1); renderOv(); };
  INP.uring = function (t) { U.ov.iq = t.value; const l = $('#uril'); if (l) l.innerHTML = ingList(U.ov.iq, 'uradd'); };
  INP.urq = function () { const o = U.ov; readUrec(o); const el = $('#urres'); if (el) el.innerHTML = urRes(o.u); };
  function urCalc(u) { const tot = { kcal: 0, carb: 0, prot: 0, fat: 0, fiber: 0, na: 0, sat: 0 }; let raw = 0; (u.ing || []).forEach(x => { const r = R(x.id); if (!r || !(x.g > 0)) return; raw += x.g; const n = per100(r); Object.keys(tot).forEach(k => { tot[k] += (n[k] || 0) * x.g / 100; }); }); const rend = u.rend > 0 ? u.rend : raw; return { tot, raw, rend }; }
  function urRes(u) { const c = urCalc(u); return c.rend > 0 ? 'Ingredientes: ' + nf0.format(c.raw) + ' g · pronto: ' + nf0.format(c.rend) + ' g · <b>' + nf0.format(c.tot.kcal / c.rend * 100) + ' kcal por 100 g</b> (P ' + nf1.format(c.tot.prot / c.rend * 100) + ' · C ' + nf1.format(c.tot.carb / c.rend * 100) + ' · G ' + nf1.format(c.tot.fat / c.rend * 100) + ')' : 'Acrescente os ingredientes.'; }
  function urecSheet(o) {
    const u = o.u, cats = (typeof catNames === 'function' ? catNames() : []).filter(c => c !== 'Sem categoria');
    if (cats.indexOf('Minhas receitas') < 0) cats.unshift('Minhas receitas');
    return sheet(o.edit ? 'Editar receita própria' : 'Receita própria',
      '<label class="pfl"><small>Nome</small><input id="ur_nome" class="inp" value="' + esc(u.nome) + '" placeholder="ex.: Bolo de banana da vó"></label>' +
      '<label class="pfl"><small>Categoria</small><select id="ur_cat" class="inp">' + cats.map(c => '<option' + (c === u.cat ? ' selected' : '') + '>' + esc(c) + '</option>').join('') + '</select></label>' +
      '<label class="lab">Ingredientes (de Alimentos, produtos ou outras receitas)</label><div class="stack">' + u.ing.map((x, i) => '<div class="tcir"><span>' + esc(x.nm) + '</span><input class="inp sm" type="text" inputmode="decimal" value="' + nf0.format(x.g) + '" data-uri="' + i + '" data-i="urq"><small>g</small><button type="button" class="iconb sm" data-a="urdel" data-v="' + i + '" aria-label="Tirar">' + ic('x', 'sm') + '</button></div>').join('') + '</div>' +
      '<div class="ppsearch">' + ic('search', 'sm') + '<input class="inp" type="search" placeholder="Buscar ingrediente" value="' + esc(o.iq || '') + '" data-i="uring"></div><div class="stack" id="uril">' + ingList(o.iq, 'uradd') + '</div>' +
      '<div class="agrow"><label><small>Peso pronto (g)</small><input id="ur_rend" class="inp" type="number" inputmode="decimal" value="' + (u.rend || '') + '" placeholder="pese depois de pronto" data-i="urq"></label><label><small>Porção (g)</small><input id="ur_por" class="inp" type="number" inputmode="decimal" value="' + (u.por || '') + '"></label></div>' +
      '<p class="hint" id="urres">' + urRes(u) + '</p>' +
      '<label class="pfl"><small>Modo de preparo</small><textarea id="ur_passo" class="inp" rows="4">' + esc(u.passo || '') + '</textarea></label>' +
      '<div class="agrow"><label><small>Como armazenar</small><input id="ur_arm" class="inp" value="' + esc(u.arm || '') + '" placeholder="ex.: geladeira, pote fechado"></label><label><small>Dias de validade</small><input id="ur_dias" class="inp" type="number" inputmode="numeric" value="' + (u.dias || '') + '"></label></div>' +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="urok">' + ic('check', 'sm') + ' Salvar receita</button>' + (o.edit ? '<button type="button" class="btn" data-a="urdelr">' + ic('trash', 'sm') + ' Apagar</button>' : '') + '<button type="button" class="btn" data-a="ovx">Cancelar</button></div>');
  }
  ACT.urok = function () {
    const o = U.ov; readUrec(o); const u = o.u;
    if (!u.nome.trim()) { toast('Dê um nome à receita.'); return; }
    if (!u.ing.some(x => x.g > 0)) { toast('Acrescente pelo menos um ingrediente.'); return; }
    const c = urCalc(u), n = {}; Object.keys(c.tot).forEach(k => { n[k] = Math.round(c.tot[k] / c.rend * 100 * 100) / 100; });
    const rec = Object.assign({}, u, { nome: u.nome.trim(), n, rend: Math.round(c.rend), at: Date.now() }); DU()[u.id] = rec;
    if (u.arm || u.dias) { if (!D.val || typeof D.val !== 'object') D.val = {}; D.val['al_' + u.id] = { arm: u.arm || '', dias: u.dias || '' }; }
    save(); const r = putRecipe('u', rec, true); if (r) r._at = rec.at; U.ov = null;
    try { v40Act && v40Act('Receita própria: ' + rec.nome); } catch (e) {}
    if (r) openRecipe(r.id); toast('Receita salva em Receitas › ' + rec.cat + '.');
  };
  ACT.uredit = function (b) { const u = DU()[b.dataset.id]; if (!u) return; setOv({ k: 'urec', u: JSON.parse(JSON.stringify(u)), edit: true }); };
  ACT.urdelr = function () { const id = U.ov.u.id; DU()[id] = { del: 1, at: Date.now() }; dropRecipe('al_' + id); save(); U.ov = null; nav({ tab: 'receitas', ak: 'r', cat: null, rid: null }, true); toast('Receita apagada.'); };
  /* v4.6: receita só com as macros (cadastro rápido pela busca) */
  window.V45R_QUICK = function (nome, n, por) { const id = uid('ur_'), rec = { id, nome, cat: 'Minhas receitas', ing: [], rend: 0, por: por || 150, passo: '', n, quick: 1, at: Date.now() }; DU()[id] = rec; save(); const r = putRecipe('u', rec, true); if (r) r._at = rec.at; return r; };
  /* botão Editar no cartão de produto e de receita própria */
  const _rr = renderRecipe;
  renderRecipe = function (r) {
    _rr(r); if (!r.dyn) return; const el = views[r.id]; if (!el) return;
    if (!el.querySelector('.dynb')) { const raw = r.id.slice(3), act = r.dyn === 'p' ? 'pdedit' : r.dyn === 'u' ? 'uredit' : '';
      if (act) { const b = document.createElement('div'); b.className = 'btnrow dynb'; b.innerHTML = '<button type="button" class="btn sm" data-a="' + act + '" data-id="' + raw + '">' + ic('edit', 'sm') + ' Editar ' + (r.dyn === 'p' ? 'produto' : 'receita') + '</button>'; const hd = el.querySelector('h1,h2'); if (hd) hd.insertAdjacentElement('afterend', b); }
      if (r.dyn === 'p') { const p = DP()[raw]; if (p && p.fotos && p.fotos.length) { const g = document.createElement('div'); g.className = 'fgrid ro dynb'; g.innerHTML = p.fotos.map(s => '<span class="fslot has"><img data-fk="' + raw + '_' + s + '" alt=""><span>' + ((FSLOT.find(z => z[0] === s) || [0, s])[1]) + '</span></span>').join(''); const hd = el.querySelector('.dynb'); if (hd) hd.insertAdjacentElement('afterend', g); } } }
    if (NAV.rid === r.id) paintFotos(el);
  };

  /* ================= Registro: recentes, mais comidos, favoritas ================= */
  function lastG(pid, rid) { let best = null, bd = ''; Object.keys(D.log || {}).forEach(k => { if (k.indexOf(pid + '|') !== 0) return; const d = k.slice(pid.length + 1); if (d <= bd) return; const it = (D.log[k].items || []).find(x => x.rid === rid && x.g > 0); if (it) { bd = d; best = it.g; } }); return best; }
  function gFor(p, r) { const lg = p ? lastG(p.id, r.id) : null; if (lg) return lg; const q = D.plan && D.plan.qty && Object.keys(D.plan.qty).find(k => k.indexOf(r.id + '/') === 0); if (q) { const x = D.plan.qty[q]; if (x.g > 0) return Math.round(x.g / Math.max(1, x.n || 1)); } const st = window.S && S[r.id]; return (st && st.eat) || 100; }
  function rowsFor(kind, p, meal) {
    const out = []; if (!p) return out;
    if (kind === 'fav') { (D.fav || []).forEach(id => { const r = R(id); if (r) out.push(r); }); return out; }
    const ent = []; Object.keys(D.log || {}).forEach(k => { if (k.indexOf(p.id + '|') !== 0) return; const d = k.slice(p.id.length + 1); (D.log[k].items || []).forEach(it => { if (it.g > 0) ent.push({ d, k: it.k, rid: it.rid }); }); });
    if (kind === 'rec') {
      ent.sort((a, b) => (a.k === meal) !== (b.k === meal) ? (a.k === meal ? -1 : 1) : (a.d < b.d ? 1 : a.d > b.d ? -1 : 0));
      const seen = {}; ent.forEach(e => { if (seen[e.rid]) return; seen[e.rid] = 1; const r = R(e.rid); if (r) out.push(Object.assign(r, {})); });
      return out.slice(0, 40).map(r => { const e = ent.find(x => x.rid === r.id); return { r, sub: (e.k === meal ? 'nesta refeição · ' : MSHORT(e.k) + ' · ') + dmy(e.d) }; });
    }
    const since = addDays(todayIso(), -90), cnt = {}; ent.forEach(e => { if (e.d >= since) cnt[e.rid] = (cnt[e.rid] || 0) + 1; });
    return Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]).slice(0, 40).map(id => ({ r: R(id), sub: cnt[id] + (cnt[id] === 1 ? ' vez' : ' vezes') + ' em 90 dias' })).filter(x => x.r);
  }
  function multiList(o) {
    const p = selP(), kt = (p && p.goal.kcal) || 0, rows = rowsFor(o.kd, p, o.m).map(x => (x.r ? x : { r: x, sub: 'favorita' }));
    if (!o.mk) o.mk = {}; if (!o.mg) o.mg = {};
    if (!rows.length) return '<p class="empty">' + (o.kd === 'fav' ? 'Nenhuma receita favorita ainda: toque na estrela dentro da receita.' : 'Nada registrado por ' + esc(p ? p.name : '') + ' ainda.') + '</p>';
    return '<div class="stack mlst">' + rows.map(x => { const r = x.r, g = o.mg[r.id] != null ? o.mg[r.id] : gFor(p, r), kc = per100(r).kcal * g / 100;
      return '<label class="mrow"><input type="checkbox" data-a="xmk" data-id="' + r.id + '"' + (o.mk[r.id] ? ' checked' : '') + '><span class="mrt"><b>' + esc(r.title) + '</b><small>' + esc(x.sub || '') + '</small></span><span class="mrg"><input class="inp sm" type="text" inputmode="decimal" value="' + nf0.format(g) + '" data-i="xmg" data-id="' + r.id + '" aria-label="Gramas"><small>g</small></span><span class="mrk"><b>' + nf0.format(kc) + '</b><small>' + (kt ? nf0.format(pct(kc, kt)) + '%' : '') + '</small></span></label>'; }).join('') + '</div>';
  }
  ACT.xmk = function (b) { const o = U.ov; o.mk = o.mk || {}; o.mk[b.dataset.id] = b.checked; const n = Object.keys(o.mk).filter(k => o.mk[k]).length, bb = $('#xmkb'); if (bb) { bb.textContent = 'Adicionar marcados (' + n + ')'; bb.disabled = !n; } };
  INP.xmg = function (t) { const o = U.ov; o.mg = o.mg || {}; const v = num(t.value); if (v >= 0) o.mg[t.dataset.id] = v; const p = selP(), r = R(t.dataset.id), row = t.closest('.mrow'); if (row && r) { const kc = per100(r).kcal * (v || 0) / 100, kt = (p && p.goal.kcal) || 0; row.querySelector('.mrk').innerHTML = '<b>' + nf0.format(kc) + '</b><small>' + (kt ? nf0.format(pct(kc, kt)) + '%' : '') + '</small>'; } };
  ACT.xmkok = function () {
    const o = U.ov, p = selP(); if (!p) return; const ids = Object.keys(o.mk || {}).filter(k => o.mk[k]); if (!ids.length) return;
    const d = U.sel || todayIso(), L = logOf(p.id, d, true);
    ids.forEach(id => { const r = R(id); if (!r) return; const g = o.mg && o.mg[id] != null ? o.mg[id] : gFor(p, r); if (L.hide) L.hide = L.hide.filter(x => x !== o.m + '|' + id); let it = L.items.find(x => x.k === o.m && x.rid === id); if (!it) { it = { k: o.m, rid: id, g: 0, n: snap(r) }; L.items.push(it); } it.g = Math.round(g); });
    save(); U.ov = null; rerender(); toast(ids.length + (ids.length === 1 ? ' item adicionado' : ' itens adicionados') + ' para ' + p.name + '.');
  };
  const _ov = ovHTML;
  ovHTML = function () {
    const o = U.ov;
    if (o && o.k === 'prod') return prodSheet(o);
    if (o && o.k === 'terc') return tercSheet(o);
    if (o && o.k === 'urec') return urecSheet(o);
    if (o && o.k === 'xpick' && !o.old) {
      if (!o.kd || o.kd === 'rec0') o.kd = 't';
      const tabs = [['t', 'Tudo'], ['rec', 'Recentes'], ['mais', 'Mais comidos'], ['fav', 'Favoritas'], ['r', 'Receita'], ['a', 'Alimento']];
      const head = '<div class="chips ppkind xtabs">' + tabs.map(z => '<button type="button" class="chip' + (o.kd === z[0] ? ' on' : '') + '" data-a="xpk" data-v="' + z[0] + '">' + z[1] + '</button>').join('') + '</div>';
      const extra = '<div class="btnrow xmore"><button type="button" class="btn sm" data-a="tercgo">' + ic('bag', 'sm') + ' Feito por outros</button><button type="button" class="btn sm" data-a="pdnew">' + ic('box', 'sm') + ' Produto de marca</button></div>';
      if (['rec', 'mais', 'fav'].indexOf(o.kd) >= 0) {
        const n = Object.keys(o.mk || {}).filter(k => o.mk[k]).length;
        return sheet('Escolher para ' + MSHORT(o.m), head + multiList(o) + '<div class="btnrow"><button type="button" class="btn pri" id="xmkb" data-a="xmkok"' + (n ? '' : ' disabled') + '>Adicionar marcados (' + n + ')</button></div>' + extra);
      }
      const h = _ov(); return h.replace(/<div class="chips ppkind">[\s\S]*?<\/div>/, head).replace('<div class="stack" id="xlist">', extra + '<div class="stack" id="xlist">');
    }
    return _ov();
  };
  const _xpk = ACT.xpk; ACT.xpk = function (b) { U.ov.kd = b.dataset.v; renderOv(); };

  /* ================= ganchos ================= */
  window.V45R = {
    terc() { setOv({ k: 'terc', step: 'pick' }); },
    prod() { ACT.pdnew(); },
    urec() { ACT.urnew(); },
    late() { try { buildAll(false); prep(); try { syncCats(); } catch (e) {} } catch (e) { window.__v45Err = String(e && e.stack || e); } }
  };
  const _late = window.V45 && V45.late;
  if (window.V45) V45.late = function () { try { V45R.late(); } catch (e) {} return _late.apply(this, arguments); };
  /* Alimentos: botão Adicionar (produto de marca) e Receitas: Adicionar (receita própria) */
  const _sr = screenReceitas;
  window.addEventListener('load', () => {});
  const wrapSR = () => { const f = screenReceitas; screenReceitas = function () { const h = f.apply(this, arguments); if (NAV.cat || NAV.rid) return h; const a = NAV.ak === 'a'; return '<div class="btnrow addtop">' + (a ? '<button type="button" class="btn sm pri" data-a="pdnew">' + ic('plus', 'sm') + ' Adicionar produto de marca</button><button type="button" class="btn sm" data-a="tercgo">' + ic('bag', 'sm') + ' Feito por outros</button>' : '<button type="button" class="btn sm pri" data-a="urnew">' + ic('plus', 'sm') + ' Adicionar receita própria</button><button type="button" class="btn sm" data-a="pdnew">' + ic('box', 'sm') + ' Produto comprado pronto</button>') + '</div>' + h; }; };
  const _late2 = window.V45 && V45.late;
  if (window.V45) V45.late = function () { const r = _late2.apply(this, arguments); wrapSR(); return r; };

  const st = document.createElement('style');
  st.textContent = [
    '.offbox{border:1px solid var(--line);border-radius:12px;padding:10px;margin-bottom:10px;background:var(--soft)}.offl{max-height:300px;overflow:auto;margin-top:6px}.offim{width:28px;height:28px;object-fit:cover;border-radius:6px;vertical-align:middle;margin-right:6px}#scanbox video{width:100%;max-height:220px;border-radius:10px;background:#000;margin-top:6px}',
    '.pfg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 0}.pfl{display:flex;flex-direction:column;gap:3px;margin:6px 0}.pfl small,.pfg small{color:var(--muted)}',
    '.pft{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:12px;overflow:hidden;margin-top:8px}.pfr{display:grid;grid-template-columns:1fr 90px 36px;align-items:center;gap:6px;padding:4px 10px;border-top:1px solid var(--line)}.pfr:first-child{border-top:0}.pfr.sub span{padding-left:14px;color:var(--muted);font-size:.9em}.pfr.req span{font-weight:700}.pfr input{text-align:right}.pfr small{color:var(--muted)}',
    '.fgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0}.fgrid.ro{grid-template-columns:repeat(auto-fill,minmax(90px,1fr));margin:8px 0}.fslot{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;aspect-ratio:1;border:1px dashed var(--line);border-radius:10px;cursor:pointer;color:var(--muted);font-size:.7rem;text-align:center;overflow:hidden;background:var(--surface)}.fslot img{width:100%;height:calc(100% - 18px);object-fit:cover}.fslot.has{border-style:solid}.fslot .fdel{position:absolute;top:2px;right:2px;background:var(--surface)}',
    '.tcir{display:flex;align-items:center;gap:6px}.tcir span{flex:1}.tcir input{width:80px;text-align:right}.tcres{display:flex;flex-direction:column;gap:2px;padding:10px;border-radius:10px;background:var(--soft);margin:10px 0}.rrow.sm{padding:6px 10px}',
    '.xtabs{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none}.xtabs .chip{flex:none!important}.xmore{margin:6px 0}',
    '.mrow{display:grid;grid-template-columns:24px 1fr 84px 54px;gap:6px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line);cursor:pointer}.mrt{display:flex;flex-direction:column;min-width:0}.mrt b{font-weight:600;overflow:hidden;text-overflow:ellipsis}.mrt small,.mrk small,.mrg small{color:var(--muted);font-size:.72rem}.mrg{display:flex;align-items:center;gap:3px}.mrg input{width:58px;text-align:right}.mrk{display:flex;flex-direction:column;align-items:flex-end;font-variant-numeric:tabular-nums}',
    '.addtop{margin-bottom:8px}.dynb{margin:6px 0}.sheet .sb>*{flex-shrink:0}'
  ].join('\n');
  document.head.appendChild(st);
})();
