/* ===== Várias categorias por receita (app 3.6.1) =====
   D.cats.map[idDaReceita] passa a ser uma lista de categorias (string antiga vira lista de 1; '' vira lista vazia).
   r.m.cats = lista; r.m.cat = nomes juntos (para mostrar e buscar). inCat(r, c) diz se a receita está na categoria c. */
function catsOf(r) { return (r && r.m && r.m.cats) || []; }
function inCat(r, c) { if (!r || !r.m) return false; const l = catsOf(r); return c === NOCAT ? !l.length : l.indexOf(c) >= 0; }
function baseCats(r) { const b = baseCat(r); return b ? [b] : []; }
function rawCats(r) {
  const C = catsData();
  if (!hasOwn(C.map, r.id)) return baseCats(r);
  const v = C.map[r.id];
  return Array.isArray(v) ? v.slice() : (v ? [v] : []);
}
syncCats = function () {
  const C = catsData();
  RECIPES.forEach(r => { const c = baseCat(r); if (c && cidx(C.list, c) < 0 && cidx(C.gone, c) < 0) C.list.push(c); });
  RECIPES.forEach(r => {
    const out = [];
    rawCats(r).forEach(c => { const i = cidx(C.list, c); if (i >= 0 && out.indexOf(C.list[i]) < 0) out.push(C.list[i]); });
    out.sort((a, b) => cidx(C.list, a) - cidx(C.list, b));
    if (r.m) { r.m.cats = out; r.m.cat = out.length ? out.join(', ') : NOCAT; }
  });
};
catCount = function (name) { return RECIPES.filter(r => inCat(r, name)).length; };
catNames = function () { const C = catsData(); return C.list.concat(RECIPES.some(r => inCat(r, NOCAT)) ? [NOCAT] : []); };
function catSetList(rid, list) {
  const C = catsData(), r = R(rid), b = r ? baseCats(r) : [];
  const same = list.length === b.length && list.every(x => b.some(y => ccmp(x, y))) && b.every(y => cidx(C.list, y) >= 0);
  if (same) delete C.map[rid]; else C.map[rid] = list.slice();
}
catAssign = function (rid, name) { catSetList(rid, name ? [name] : []); };
catRename = function (old, nw) {
  const C = catsData(), i = cidx(C.list, old); if (i < 0) return;
  const cur = {}; RECIPES.forEach(r => { cur[r.id] = rawCats(r); });
  C.list[i] = nw;
  RECIPES.forEach(r => { const l = cur[r.id]; if (l.some(x => ccmp(x, old))) C.map[r.id] = l.map(x => ccmp(x, old) ? nw : x); });
  Object.keys(C.map).forEach(id => { const v = C.map[id]; if (typeof v === 'string' && ccmp(v, old)) C.map[id] = [nw]; });
  if (cidx(C.gone, old) < 0) C.gone.push(old);
  const g = cidx(C.gone, nw); if (g >= 0) C.gone.splice(g, 1);
  if (NAV.cat && ccmp(NAV.cat, old)) NAV.cat = nw;
};
catDelete = function (name) {
  const C = catsData(), i = cidx(C.list, name); if (i < 0) return 0;
  let n = 0;
  RECIPES.forEach(r => { const l = rawCats(r); if (l.some(x => ccmp(x, name))) { C.map[r.id] = l.filter(x => !ccmp(x, name)); n++; } });
  C.list.splice(i, 1);
  if (cidx(C.gone, name) < 0) C.gone.push(name);
  if (NAV.cat && ccmp(NAV.cat, name)) NAV.cat = null;
  return n;
};
catBtnHTML = function (r) {
  const l = catsOf(r);
  return ic('tag', 'sm') + '<span>' + esc(l.length ? l.join(', ') : 'Sem categoria') + '</span>' + ic('down', 'sm');
};
const _catSheet = catSheetHTML;
catSheetHTML = function (o) {
  let h = _catSheet(o);
  const r = o.rid ? R(o.rid) : null; if (!r) return h;
  const C = catsData(), cur = catsOf(r), none = !cur.length;
  /* marcações: várias categorias */
  C.list.forEach((c, i) => {
    const on = cur.indexOf(c) >= 0, was = '<button type="button" class="rrow" data-a="catpick" data-i="' + i + '" aria-pressed="';
    const k = h.indexOf(was); if (k < 0) return;
    const end = h.indexOf('</button>', k) + 9;
    const n = catCount(c);
    h = h.slice(0, k) + '<button type="button" class="rrow" data-a="catpick" data-i="' + i + '" aria-pressed="' + on + '"><span class="rt">' + (on ? ic('check', 'sm') + ' ' : '<span class="cbox"></span> ') + esc(c) + '</span><span class="rs">' + n + (n === 1 ? ' receita' : ' receitas') + '</span></button>' + h.slice(end);
  });
  const nb = h.indexOf('<button type="button" class="rrow" data-a="catpick" data-i="-1"');
  if (nb >= 0) { const end = h.indexOf('</button>', nb) + 9; h = h.slice(0, nb) + '<button type="button" class="rrow" data-a="catpick" data-i="-1" aria-pressed="' + none + '"><span class="rt">' + (none ? ic('check', 'sm') + ' ' : '') + 'Sem categoria</span><span class="rs">tira a receita de todas as categorias</span></button>' + h.slice(end); }
  h = h.replace(/Toque numa categoria para mudar\./, 'Marque <b>uma ou mais</b> categorias: a receita aparece em todas as marcadas.');
  const bc = baseCat(r);
  if (hasOwn(C.map, r.id) && bc && h.indexOf('data-a="catorig"') < 0) h = h.replace('<div class="stack">', '<button type="button" class="btn sm" data-a="catorig">Voltar à categoria original: ' + esc(bc) + '</button><div class="stack">');
  h = h.replace(/<h4>Nova categoria<\/h4>/, '<div class="btnrow"><button type="button" class="btn pri" data-a="ovx">Pronto</button></div><h4>Nova categoria</h4>');
  h = h.replace(' Criar e usar', ' Criar e marcar');
  return h;
};
ACT.catpick = function (b) {
  const o = U.ov, r = R(o.rid), i = Number(b.dataset.i), C = catsData();
  if (!r) return;
  let l = catsOf(r).slice();
  if (i < 0) l = [];
  else { const name = C.list[i], k = l.indexOf(name); if (k >= 0) l.splice(k, 1); else l.push(name); }
  catSetList(r.id, l); syncCats(); save(); render(); setOv(o);
  toast(l.length ? 'Categorias: ' + catsOf(r).join(', ') + '.' : 'Sem categoria.');
};
const _catnew = ACT.catnew;
ACT.catnew = function () {
  const o = U.ov;
  if (!o || !o.rid) return _catnew();
  const r = R(o.rid), name = cleanCatName(($('#catnew') || {}).value), err = catCheckName(name);
  if (err) { toast(err); return; }
  catCreate(name); catSetList(r.id, catsOf(r).concat([name])); syncCats(); save(); render(); setOv(o);
  toast('Categoria “' + name + '” criada e marcada nesta receita.');
};
(function () { const s = document.createElement('style'); s.textContent = '.cbox{display:inline-block;width:14px;height:14px;border:1.5px solid var(--line);border-radius:4px;vertical-align:-2px}'; document.head.appendChild(s); })();
