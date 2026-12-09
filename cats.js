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

/* ===== 3.7.2: Atribuir em lote =====
   Uma folha com três modos (Adicionar, Tirar, Substituir), várias categorias e várias receitas de uma vez.
   Atalhos: copiar as categorias de uma receita, filtrar receitas por busca ou por categoria, marcar todas as visíveis. */
(function () {
  const LT = () => { const o = U.ov; if (!o.tags) { o.tags = []; o.recs = []; o.mode = 'add'; o.q = ''; o.fc = ''; } return o; };
  const recName = r => r.family || r.title;
  function visRecs(o) {
    const q = norm(o.q || '').trim();
    return RECIPES.slice().sort((a, b) => recName(a).localeCompare(recName(b), 'pt-BR')).filter(r => {
      if (o.fc === '__none') { if (catsOf(r).length) return false; }
      else if (o.fc && !inCat(r, o.fc)) return false;
      return !q || norm(recName(r) + ' ' + (r.m && r.m.cat || '')).indexOf(q) >= 0;
    });
  }
  function listHTML(o) {
    const vs = visRecs(o);
    return vs.length ? vs.map(r => { const on = o.recs.indexOf(r.id) >= 0;
      return '<button type="button" class="rrow" data-a="ltrec" data-id="' + r.id + '" aria-pressed="' + on + '"><span class="rt">' + (on ? ic('check', 'sm') + ' ' : '<span class="cbox"></span> ') + esc(recName(r)) + '</span><span class="rs">' + esc(catsOf(r).join(', ') || 'Sem categoria') + '</span></button>'; }).join('')
      : '<p class="empty">Nenhuma receita com esse filtro.</p>';
  }
  function summary(o) {
    const nt = o.tags.length, nr = o.recs.length;
    if (!nr) return 'Marque as receitas.';
    if (!nt && o.mode !== 'set') return 'Marque as categorias.';
    const t = nt + (nt === 1 ? ' categoria' : ' categorias'), rr = nr + (nr === 1 ? ' receita' : ' receitas');
    return o.mode === 'add' ? 'Vai <b>adicionar</b> ' + t + ' em ' + rr + '. O que elas já têm continua.'
      : o.mode === 'rem' ? 'Vai <b>tirar</b> ' + t + ' de ' + rr + '. As outras categorias delas continuam.'
      : (nt ? 'Vai deixar ' + rr + ' <b>só</b> com ' + t + '. As outras categorias delas saem.' : 'Vai deixar ' + rr + ' <b>sem categoria</b>.');
  }
  function loteHTML(o) {
    const C = catsData(), seg = (v, l) => '<button type="button" data-a="ltmode" data-v="' + v + '" aria-pressed="' + (o.mode === v) + '">' + l + '</button>';
    const opt = (v, l, cur) => '<option value="' + esc(v) + '"' + (cur === v ? ' selected' : '') + '>' + esc(l) + '</option>';
    return sheet('Atribuir em lote',
      '<div class="seg full">' + seg('add', 'Adicionar') + seg('rem', 'Tirar') + seg('set', 'Substituir') + '</div>' +
      '<p class="hint">Marque várias categorias e várias receitas: vale para uma categoria em muitas receitas, muitas categorias numa receita, ou muitas em muitas.</p>' +
      '<h4>1. Categorias <small>(' + o.tags.length + ' marcadas)</small></h4><div class="chips">' +
      C.list.map((c, i) => '<button type="button" class="chip' + (o.tags.indexOf(c) >= 0 ? ' on' : '') + '" data-a="lttag" data-i="' + i + '">' + esc(c) + '</button>').join('') + '</div>' +
      '<div class="btnrow"><button type="button" class="btn sm" data-a="lttagall">Todas</button><button type="button" class="btn sm" data-a="lttagnone">Nenhuma</button></div>' +
      '<label class="lab" for="ltsrc">Copiar as categorias de uma receita</label><select id="ltsrc" class="inp" data-i="ltsrc">' + opt('', 'Escolha uma receita…', '') +
      RECIPES.slice().sort((a, b) => recName(a).localeCompare(recName(b), 'pt-BR')).map(r => opt(r.id, recName(r) + ' (' + (catsOf(r).join(', ') || 'sem categoria') + ')', '')).join('') + '</select>' +
      '<h4>2. Receitas <small data-x="ltn">(' + o.recs.length + ' marcadas)</small></h4>' +
      '<div class="addrow"><input id="ltq" class="inp" type="search" data-i="ltq" placeholder="Buscar receita" value="' + esc(o.q || '') + '" autocomplete="off"></div>' +
      '<select class="inp" data-i="ltfc" aria-label="Mostrar receitas da categoria">' + opt('', 'Todas as categorias', o.fc) + opt('__none', 'Sem categoria', o.fc) + C.list.map(c => opt(c, c, o.fc)).join('') + '</select>' +
      '<div class="btnrow"><button type="button" class="btn sm" data-a="ltall">Marcar as visíveis</button><button type="button" class="btn sm" data-a="ltnone">Desmarcar todas</button></div>' +
      '<div class="stack" id="ltlist">' + listHTML(o) + '</div>' +
      '<p class="hint" id="ltsum">' + summary(o) + '</p>' +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="ltok">Aplicar</button><button type="button" class="btn" data-a="ovx">Fechar</button></div>');
  }
  function refreshList() { const o = U.ov, l = $('#ltlist'); if (!l) return; l.innerHTML = listHTML(o); const s = $('#ltsum'); if (s) s.innerHTML = summary(o); const n = $('[data-x="ltn"]'); if (n) n.textContent = '(' + o.recs.length + ' marcadas)'; }
  const keepScroll = fn => { const sb = $('#layer .sb'), y = sb ? sb.scrollTop : 0; fn(); const s2 = $('#layer .sb'); if (s2) s2.scrollTop = y; };
  const _ov3 = ovHTML;
  ovHTML = function () { const o = U.ov; if (o && o.k === 'lote') return loteHTML(LT()); return _ov3(); };
  Object.assign(ACT, {
    catlote() { setOv({ k: 'lote' }); },
    ltmode(b) { LT().mode = b.dataset.v; keepScroll(renderOv); },
    lttag(b) { const o = LT(), c = catsData().list[+b.dataset.i], k = o.tags.indexOf(c); if (k >= 0) o.tags.splice(k, 1); else o.tags.push(c); keepScroll(renderOv); },
    lttagall() { LT().tags = catsData().list.slice(); keepScroll(renderOv); },
    lttagnone() { LT().tags = []; keepScroll(renderOv); },
    ltrec(b) { const o = LT(), id = b.dataset.id, k = o.recs.indexOf(id); if (k >= 0) o.recs.splice(k, 1); else o.recs.push(id); keepScroll(refreshList); },
    ltall() { const o = LT(); visRecs(o).forEach(r => { if (o.recs.indexOf(r.id) < 0) o.recs.push(r.id); }); keepScroll(refreshList); },
    ltnone() { LT().recs = []; keepScroll(refreshList); },
    ltok() {
      const o = LT(), C = catsData();
      if (!o.recs.length) { toast('Marque pelo menos uma receita.'); return; }
      if (!o.tags.length && o.mode !== 'set') { toast('Marque pelo menos uma categoria.'); return; }
      let n = 0;
      o.recs.forEach(id => {
        const r = R(id); if (!r) return;
        const cur = catsOf(r).slice(); let l;
        if (o.mode === 'add') l = cur.concat(o.tags.filter(t => cur.indexOf(t) < 0));
        else if (o.mode === 'rem') l = cur.filter(t => o.tags.indexOf(t) < 0);
        else l = o.tags.slice();
        l = l.filter(t => cidx(C.list, t) >= 0);
        if (l.length !== cur.length || l.some((t, i) => cur.indexOf(t) < 0)) n++;
        catSetList(id, l);
      });
      syncCats(); save(); render();
      const nr = o.recs.length; o.recs = [];
      setOv(o);
      toast(n ? n + (n === 1 ? ' receita mudou.' : ' receitas mudaram.') : 'Nada mudou: as receitas já estavam assim.' + (nr ? '' : ''));
    }
  });
  INP.ltq = function (t) { U.ov.q = t.value; refreshList(); };
  INP.ltfc = function (t) { U.ov.fc = t.value; refreshList(); };
  INP.ltsrc = function (t) { const r = R(t.value); if (!r) return; LT().tags = catsOf(r).slice(); keepScroll(renderOv); toast('Categorias de ' + recName(r) + ' marcadas no passo 1.'); };
  const _sr = screenReceitas;
  screenReceitas = function () {
    return _sr().replace(' Gerenciar categorias</button></div>', ' Gerenciar categorias</button></div><div class="btnrow"><button type="button" class="btn" data-a="catlote">' + ic('check', 'sm') + ' Atribuir em lote</button></div>');
  };
})();
