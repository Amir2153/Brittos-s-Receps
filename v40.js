/* ===== App 4.0 — Início em painel, Análise, Metas e Registro no topo, Configurações na barra, Calendário (Registro, Agora, Projeção),
   colunas livres no Agora, tabela do dia no Registro, trocar/excluir no registro de consumo.
   Arquivo à parte: redefine funções da casca. Dados novos ficam dentro de D (entram no backup e no Espelho da família):
   D.act (últimas atualizações), D.bk (data do último backup), D.tcols (colunas das tabelas), D.ana (os dois gráficos da Análise),
   p.gAt em cada pessoa (quando as metas mudaram), L.hide no registro (itens planejados que a pessoa tirou). */
(function () {
  const PA = () => window.PLAN_API || null;
  const MSH = ['Café', 'Almoço', 'Janta', 'Lanche'];
  const CP = '#c2410c', CC = '#3fa9cf', CG = '#c99a12'; /* proteína, carboidrato, gordura (validado para daltonismo, sempre com rótulo) */
  Object.assign(IC, {
    reg: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4M8.5 12.5l2.2 2.2 4.8-4.8M8.5 18h7"/>',
    pie: '<path d="M12 3v9h9A9 9 0 1 1 12 3z"/><path d="M15 2.6A9 9 0 0 1 21.4 9H15z"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    sel: '<path d="M8 9l4-4 4 4M8 15l4 4 4-4"/>'
  });
  const pct = (a, b) => (b > 0 ? a / b * 100 : 0);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- Últimas atualizações e backup ---------- */
  window.v40Act = function (msg) {
    if (!Array.isArray(D.act)) D.act = [];
    D.act.unshift({ t: new Date().toISOString(), m: String(msg).slice(0, 160) }); D.act = D.act.slice(0, 40); save();
  };
  const _bk = doBackup;
  doBackup = function () { D.bk = todayIso(); save(); return _bk.apply(this, arguments); };
  function ago(t) {
    const s = (Date.now() - new Date(t).getTime()) / 1000;
    if (s < 90) return 'agora'; if (s < 3600) return Math.round(s / 60) + ' min'; if (s < 86400) return Math.round(s / 3600) + ' h';
    const d = Math.round(s / 86400); return d === 1 ? 'ontem' : d + ' dias';
  }

  /* ---------- Barra de baixo, topo e páginas ---------- */
  TTL.outros = 'Configurações';
  TABS[4] = ['outros', 'gear', 'Configurações'];
  PAGES.metas = 'Metas';
  PAGES.conversor = 'Conversões de medidas';
  screenOutros = function () { return pageConfig(); };
  const _ph = pageHTML;
  pageHTML = function (p) {
    let h = _ph(p);
    return h.replace('← Outros', p === 'metas' ? '← Voltar' : '← Início');
  };
  buildShell = function () {
    $('#app').innerHTML = '<header id="top"><h1 id="ttl"></h1><div class="hbtns"><button type="button" class="hreg" data-a="alvo" aria-label="Registro: o que cada pessoa comeu" title="Registro">' + ic('reg') + '</button>' +
      '<button type="button" class="alvo" data-a="gometas" aria-label="Metas" title="Metas">' + ic('target') + '</button></div></header>' +
      '<main id="screen" class="wrap"></main><div id="rhost"></div><nav id="tabs" aria-label="Seções">' + TABS.map(t => '<button type="button" data-a="tab" data-t="' + t[0] + '">' + ic(t[1]) + '<span>' + t[2] + '</span></button>').join('') + '</nav>' +
      '<div id="layer" hidden></div><div id="toast" role="status" hidden></div>';
  };
  ACT.gometas = function () { U.ov = null; nav({ page: 'metas', rid: null, alvo: null, cat: null }, NAV.page !== 'metas'); };
  ACT.rnotes = function (b) { U.ncur = b.dataset.id; nav({ rid: null, tab: 'inicio', page: 'notas' }, true); };
  ACT.hgo = function (b) {
    const t = b.dataset.t;
    if (t === 'metas') return ACT.gometas();
    if (t === 'cal') { if (b.dataset.d) U.sel = b.dataset.d; return nav({ tab: 'calendario', cal: b.dataset.v || 'registro', page: null, rid: null, alvo: null }, true); }
    if (t === 'page') { U.ncur = null; return nav({ tab: 'inicio', page: b.dataset.p, rid: null, alvo: null }, true); }
    if (t === 'tab') return nav({ tab: b.dataset.v, page: null, rid: null, alvo: null, cat: null, ak: b.dataset.k || NAV.ak }, true);
    if (t === 'members') { nav({ page: 'metas', rid: null, alvo: null }, true); setOv({ k: 'members' }); return; }
    if (t === 'reg') return ACT.alvo();
    if (t === 'bio') return ACT.biogo();
    if (t === 'shop') { U.shopMode = 'list'; const P = PA() && PA().PD(); if (P) P.cfg.shopView = 'item'; return nav({ tab: 'inicio', page: 'compras', rid: null, alvo: null }, true); }
    if (t === 'pantry') { U.shopMode = 'pantry'; return nav({ tab: 'inicio', page: 'compras', rid: null, alvo: null }, true); }
  };

  /* metas: guarda quando mudaram (para o lembrete do Início) */
  ['mfsave', 'mallsave'].forEach(nm => { const f = ACT[nm]; ACT[nm] = function () { const before = JSON.stringify((D.people || []).map(p => [p.goal, p.micro]));
    const r = f.apply(this, arguments); const after = (D.people || []).map(p => [p.goal, p.micro]);
    try { const b = JSON.parse(before); let ch = 0; (D.people || []).forEach((p, i) => { if (JSON.stringify(after[i]) !== JSON.stringify(b[i])) { p.gAt = todayIso(); ch++; } }); if (ch) v40Act('Metas atualizadas (' + ch + (ch === 1 ? ' pessoa' : ' pessoas') + ')'); else save(); } catch (e) {}
    return r; }; });
  /* registros de atividade nas ações principais */
  const LOGA = {
    rstipo: () => { const s = (U.ov && U.ov.snap) || {}, r = R(U.ov && U.ov.rid); return (s.vt || (r && r.title) || 'Receita') + ' salva em ' + dlong(U.ov.date); },
    arec: () => 'Refeição adicionada em ' + dlong(U.ov.date),
    accday: () => 'Dia da Projeção salvo',
    pacc2: () => 'Dia da Projeção salvo',
    ldrunall: () => 'Dia limpo: ' + dlong(U.ov.date), lprun: () => 'Período limpo no calendário',
    famadd: () => 'Membros adicionados', mfdel2: () => 'Membro removido',
    shhok: () => 'Estoque atualizado na lista de compras', catnew: () => 'Categoria criada', catrenok: () => 'Categoria renomeada'
  };
  Object.keys(LOGA).forEach(nm => { const f = ACT[nm]; if (!f) return; ACT[nm] = function () { let msg = ''; try { msg = LOGA[nm](); } catch (e) {} const r = f.apply(this, arguments); if (msg) try { v40Act(msg); } catch (e) {} return r; }; });
  const _shp = INP.shprices; if (_shp) INP.shprices = function (t, e) { const r = _shp.apply(this, arguments); if (!e || e.type === 'change') setTimeout(() => { if (D.plan && D.plan.prices) v40Act('Preços enviados (' + (D.plan.prices.name || 'precos.csv') + ')'); }, 600); return r; };

  /* ---------- Calendário: Registro, Agora, Projeção ---------- */
  screenCalendario = function () {
    const sub = (v, l) => '<button type="button" data-a="csub" data-v="' + v + '" aria-pressed="' + (NAV.cal === v) + '">' + l + '</button>';
    return '<div class="seg full">' + sub('registro', 'Registro') + sub('agora', 'Agora') + sub('projecao', 'Projeção') + '</div>' +
      (NAV.cal === 'registro' ? screenRegistro() : NAV.cal === 'projecao' ? screenProjecao() : screenAgora());
  };

  /* ---------- Tabelas: todas as colunas podem ser marcadas e reordenadas ---------- */
  function ctxOf(T) { return T === U.t.now ? 'now' : 'cat'; }
  function TC(ctx) {
    if (!D.tcols || typeof D.tcols !== 'object') D.tcols = {};
    let c = D.tcols[ctx];
    if (!c || !Array.isArray(c.all)) c = { all: BASECOLS.concat(EXTRACOLS), vis: BASECOLS.concat((U.t[ctx] && U.t[ctx].cols) || []) };
    Object.keys(COLS).forEach(k => { if (c.all.indexOf(k) < 0) c.all.push(k); });
    c.all = c.all.filter(k => COLS[k]); c.vis = (c.vis || []).filter(k => COLS[k]);
    return c;
  }
  function TCset(ctx, c) { D.tcols = D.tcols && typeof D.tcols === 'object' ? D.tcols : {}; D.tcols[ctx] = { all: c.all.slice(), vis: c.vis.slice() }; save(); }
  const visCols = ctx => { const c = TC(ctx); return c.all.filter(k => c.vis.indexOf(k) >= 0); };
  const _tv = tableView;
  tableView = function (ctx, list) { const T = U.t[ctx], kb = BASECOLS.slice(), kc = T.cols; const v = visCols(ctx); BASECOLS.length = 0; T.cols = v;
    try { return _tv.apply(this, arguments); } finally { BASECOLS.length = 0; kb.forEach(x => BASECOLS.push(x)); T.cols = kc; } };
  INP.ccol = function (t) { const ctx = U.ov.ctx, c = TC(ctx), v = t.dataset.v, i = c.vis.indexOf(v); if (t.checked && i < 0) c.vis.push(v); if (!t.checked && i >= 0) c.vis.splice(i, 1); TCset(ctx, c); rerender(); };
  ACT.tcmv = function (b) { const ctx = U.ov.ctx, c = TC(ctx), v = b.dataset.v, i = c.all.indexOf(v), j = i + Number(b.dataset.d); if (i < 0 || j < 0 || j >= c.all.length) return; c.all.splice(i, 1); c.all.splice(j, 0, v); TCset(ctx, c); const sb = $('#layer .sb'), y = sb ? sb.scrollTop : 0; rerender(); const s2 = $('#layer .sb'); if (s2) s2.scrollTop = y; };
  ACT.tcall = function (b) { const ctx = U.ov.ctx, c = TC(ctx); c.vis = b.dataset.v === '1' ? c.all.slice() : []; TCset(ctx, c); rerender(); };
  ACT.tcreset = function () { const ctx = U.ov.ctx; delete D.tcols[ctx]; save(); rerender(); };

  /* ---------- Agora: ingrediente principal com P, C, G e busca ---------- */
  let MMAC = null;
  function mainMacros() {
    if (MMAC && MMAC._n === RECIPES.length) return MMAC;
    const foods = RECIPES.filter(r => r.alim), KW = [
      [/frango|carne|peixe|salm|atum|bacalhau|camar|lula|ovo|clara|tofu|tempeh|paneer|ricota|iogurte|cottage|whey|sardinha|tilapia|kembung|bufalo|feta|queijo|lentilha|dal|grao-de-bico|feijao|rajma|besan|leite/, 'P'],
      [/arroz|farinha|atta|aveia|macarr|massa|pao|batata|mandioca|milho|tortilha|polvilho|dangmyeon|banana|fruta|manga|mamao|uva|maca|pera|abacaxi|melancia|melao|tamara|lentilha|dal|grao-de-bico|feijao|rajma|besan|ervilha|legumes|abobora|beterraba|cenoura|leite/, 'C'],
      [/azeite|oleo|ghee|manteiga|coco|abacate|castanha|amendoa|amendoim|caju|gergelim|chia|linhaca|semente|queijo|cheddar|muçarela|mucarela|parmes|sardinha|salm|pasta de amendoim/, 'G']
    ];
    const out = {};
    allMains().forEach(nm => {
      const n = norm(nm), f = foods.find(r => norm(r.title) === n) || foods.find(r => norm(r.title).indexOf(n) === 0) || foods.find(r => n.indexOf(norm(r.title).split(' (')[0]) === 0);
      let s = '';
      if (f && f.m && f.m.kcal > 5) { const k = f.m.kcal; if (f.m.prot * 4 / k >= 0.25) s += 'P'; if (f.m.carb * 4 / k >= 0.45) s += 'C'; if (f.m.fat * 9 / k >= 0.45) s += 'G'; }
      if (!s) KW.forEach(w => { if (w[0].test(n)) s += w[1]; });
      out[nm] = s;
    });
    out._n = RECIPES.length; MMAC = out; return out;
  }
  function tmainsList(o) {
    const T = U.t[o.ctx], mm = mainMacros(), f = o.f || [], q = norm(o.q || '').trim();
    const list = allMains().filter(m => (!f.length || f.some(c => (mm[m] || '').indexOf(c) >= 0)) && (!q || norm(m).indexOf(q) >= 0));
    if (!list.length) return '<p class="empty">Nada encontrado' + (q ? ' para “' + esc(o.q) + '”' : '') + '.</p>';
    const tag = c => (PA() ? PA().slotTag(c) : c);
    return list.map(m => '<label class="chk"><input type="checkbox" data-i="mchk" data-v="' + esc(m) + '"' + (T.mains.indexOf(m) >= 0 ? ' checked' : '') + '><span>' + ((mm[m] || '').split('').map(tag).join('') + ' ' + esc(m)).trim() + '</span></label>').join('');
  }
  ACT.tmf = function (b) { const o = U.ov, v = b.dataset.v; if (!v) o.f = []; else { o.f = o.f || []; const k = o.f.indexOf(v); if (k >= 0) o.f.splice(k, 1); else o.f.push(v); } const q = $('#tmq'), had = q && document.activeElement === q; renderOv(); if (had && $('#tmq')) $('#tmq').focus(); };
  ACT.tmsel = function () { const o = U.ov, T = U.t[o.ctx]; $$('#tmlist input[data-i="mchk"]').forEach(c => { if (T.mains.indexOf(c.dataset.v) < 0) T.mains.push(c.dataset.v); }); rerender(); };
  INP.tmq = function (t) { U.ov.q = t.value; const l = $('#tmlist'); if (l) l.innerHTML = tmainsList(U.ov); };

  /* ---------- Folhas novas ---------- */
  const _ov = ovHTML;
  ovHTML = function () {
    const o = U.ov;
    if (o && o.k === 'tcols') {
      const c = TC(o.ctx), n = c.all.length;
      return sheet('Colunas da tabela', '<p class="hint">Marque as colunas que quer ver e use as setas para mudar a ordem. Nenhuma fica presa.</p>' +
        '<div class="btnrow"><button type="button" class="btn sm" data-a="tcall" data-v="1">Marcar todas</button><button type="button" class="btn sm" data-a="tcall" data-v="0">Desmarcar todas</button><button type="button" class="btn sm" data-a="tcreset">Padrão</button></div>' +
        '<div class="stack tcl">' + c.all.map((k, i) => '<div class="tcr"><label class="chk"><input type="checkbox" data-i="ccol" data-v="' + k + '"' + (c.vis.indexOf(k) >= 0 ? ' checked' : '') + '><span>' + COLS[k].l + '</span></label>' +
          '<button type="button" class="iconb sm" data-a="tcmv" data-v="' + k + '" data-d="-1" aria-label="Subir ' + esc(COLS[k].l) + '"' + (i === 0 ? ' disabled' : '') + '>' + ic('chevu', 'sm') + '</button>' +
          '<button type="button" class="iconb sm" data-a="tcmv" data-v="' + k + '" data-d="1" aria-label="Descer ' + esc(COLS[k].l) + '"' + (i === n - 1 ? ' disabled' : '') + '>' + ic('down', 'sm') + '</button></div>').join('') + '</div>', true);
    }
    if (o && o.k === 'tmains') {
      const f = o.f || [], tag = c => (PA() ? PA().slotTag(c) : c);
      const fchip = (v, l) => '<button type="button" class="chip' + ((v ? f.indexOf(v) >= 0 : !f.length) ? ' on' : '') + '" data-a="tmf" data-v="' + v + '">' + (v ? tag(v) + ' ' : '') + l + '</button>';
      return sheet('Ingrediente principal', '<div class="chips ppf">' + fchip('', 'Todos') + fchip('P', 'Proteína') + fchip('C', 'Carboidrato') + fchip('G', 'Gordura') + '</div>' +
        '<div class="ppsearch">' + ic('search', 'sm') + '<input id="tmq" class="inp" type="search" data-i="tmq" placeholder="Buscar ingrediente" value="' + esc(o.q || '') + '" autocomplete="off"></div>' +
        '<div class="stack" id="tmlist">' + tmainsList(o) + '</div><div class="btnrow"><button type="button" class="btn sm" data-a="tmsel">Marcar os da lista</button><button type="button" class="btn sm" data-a="mclear">Limpar</button><button type="button" class="btn sm pri" data-a="ovx">Pronto</button></div>', true);
    }
    if (o && o.k === 'xpick') {
      const kd = o.kd || 'r';
      return sheet((o.old ? 'Trocar ' : 'Escolher para ') + (o.m === 'Lanches/Outros' ? 'Lanche' : o.m), '<div class="chips ppkind">' + [['r', 'Receita'], ['a', 'Alimento'], ['t', 'Tudo']].map(z => '<button type="button" class="chip' + (kd === z[0] ? ' on' : '') + '" data-a="xpk" data-v="' + z[0] + '">' + z[1] + '</button>').join('') + '</div>' +
        '<div class="ppsearch">' + ic('search', 'sm') + '<input id="xq" class="inp" type="search" data-i="xq" placeholder="Buscar" value="' + esc(o.q || '') + '" autocomplete="off"></div><div class="stack" id="xlist">' + xList(o) + '</div>');
    }
    return _ov();
  };

  /* ---------- Registro de consumo por pessoa: trocar e excluir ao lado da receita ---------- */
  function xList(o) {
    const q = norm(o.q || '').trim(), kd = o.kd || 'r';
    const list = RECIPES.filter(r => (kd === 't' || (kd === 'a') === !!r.alim) && (!q || norm(r.title + ' ' + (r.m.cat || '')).indexOf(q) >= 0)).sort((a, b) => a.title.localeCompare(b.title, 'pt-BR')).slice(0, 120);
    return list.length ? list.map(r => '<button type="button" class="rrow" data-a="xrec" data-id="' + r.id + '"><span class="rt">' + esc(r.title) + '</span><span class="rs">' + nf0.format(r.m.kcal) + ' kcal · P ' + nf1.format(r.m.prot) + ' · C ' + nf1.format(r.m.carb) + ' · G ' + nf1.format(r.m.fat) + ' g por 100 g</span></button>').join('') : '<p class="empty">Nada encontrado.</p>' + (window.V46 ? V46.cadHTML(o.q) : '');
  }
  INP.xq = function (t) { U.ov.q = t.value; const l = $('#xlist'); if (l) l.innerHTML = xList(U.ov); };
  ACT.xpk = function (b) { U.ov.kd = b.dataset.v; renderOv(); };
  ACT.xadd = function (b) { setOv({ k: 'xpick', m: b.dataset.k, q: '' }); };
  ACT.xswap = function (b) { setOv({ k: 'xpick', m: b.dataset.k, old: b.dataset.id, q: '' }); };
  function hideKey(m, id) { return m + '|' + id; }
  function dropItem(L, m, id) {
    const it = L.items.find(x => x.k === m && x.rid === id);
    L.items = L.items.filter(x => !(x.k === m && x.rid === id));
    if (calOf(NAV.alvo.date).some(e => e.k === m && e.id === id)) { L.hide = L.hide || []; if (L.hide.indexOf(hideKey(m, id)) < 0) L.hide.push(hideKey(m, id)); }
    return it;
  }
  ACT.xrec = function (b) {
    const o = U.ov, p = curPerson(); if (!p) return;
    const L = logOf(p.id, NAV.alvo.date, true); let g = 0;
    if (o.old) { const it = dropItem(L, o.m, o.old); g = it ? it.g : 0; }
    if (L.hide) L.hide = L.hide.filter(x => x !== hideKey(o.m, b.dataset.id));
    setItem(o.m, b.dataset.id, g); save(); U.ov = null; rerender();
    toast(o.old ? 'Trocado.' : 'Adicionado.');
  };
  ACT.xdel = function (b) { const p = curPerson(); if (!p) return; const L = logOf(p.id, NAV.alvo.date, true); dropItem(L, b.dataset.k, b.dataset.id); save(); rerender(); toast('Tirado do registro de ' + p.name + '.'); };
  personRows = function (p, d) {
    const L = logOf(p.id, d), items = L ? L.items : [], hide = (L && L.hide) || [];
    return MEALS.map(m => {
      const ids = calOf(d).filter(e => e.k === m && hide.indexOf(hideKey(m, e.id)) < 0).map(e => e.id);
      items.forEach(it => { if (it.k === m && ids.indexOf(it.rid) < 0) ids.push(it.rid); });
      const rows = ids.filter((x, i) => ids.indexOf(x) === i).map(id => {
        const r = R(id); if (!r) return '';
        const it = items.find(x => x.k === m && x.rid === id), n = per100(r), g = it ? it.g : '';
        const kb = ' data-k="' + esc(m) + '" data-id="' + id + '"';
        return '<div class="prow xrow"><div class="pinfo"><div class="xname"><b>' + esc(r.title) + '</b><span class="xbtns"><button type="button" class="iconb sm" data-a="xswap"' + kb + ' aria-label="Trocar ' + esc(r.title) + '" title="Trocar">' + ic('swap', 'sm') + '</button>' +
          '<button type="button" class="iconb sm" data-a="xdel"' + kb + ' aria-label="Excluir ' + esc(r.title) + '" title="Excluir">' + ic('trash', 'sm') + '</button></span></div>' +
          '<span class="rs">Base 100 g: ' + nf0.format(n.kcal) + ' kcal · P ' + nf1.format(n.prot) + ' g · C ' + nf1.format(n.carb) + ' g · G ' + nf1.format(n.fat) + ' g</span></div>' +
          '<div class="gfield"><label><span class="sr">Gramas ingeridas de ' + esc(r.title) + '</span><input class="ginp" type="number" inputmode="decimal" min="0" max="5000" step="5" placeholder="0" value="' + (g === '' ? '' : g) + '" data-i="g" data-k="' + m + '" data-id="' + id + '"></label><span class="gu">gramas</span></div>' +
          '<div class="pk2"><span data-rk="' + m + '" data-rid="' + id + '">' + (g ? nf0.format(n.kcal * g / 100) : '0') + '</span> kcal</div></div>';
      }).join('');
      return '<section class="card"><div class="mhead"><span class="mdot" style="background:' + MCOL[m] + '"></span><h3>' + (m === 'Lanches/Outros' ? 'Lanche ou outro' : m) + '</h3></div>' +
        (rows || '') + '<button type="button" class="pnm pempty xaddb" data-a="xadd" data-k="' + esc(m) + '">' + ic('plus', 'sm') + (rows ? ' Adicionar outro item' : ' Escolher o que foi comido') + '</button></section>';
    }).join('');
  };

  /* ---------- Registro do calendário: tabela do dia ---------- */
  const _reg = screenRegistro;
  function dayTable(d) {
    const who = U.regWho || 'fam', P = PA();
    const fmt0 = v => nf0.format(v || 0), fmt1 = v => nf1.format(v || 0);
    const rowsBy = {};
    if (who === 'fam') {
      calOf(d).forEach(e => { const r = e.id === '_s' ? null : R(e.id); if (e.id !== '_s' && !r) return; const n = P ? P.entryNut(e) : { g: 0, kcal: 0, prot: 0, carb: 0, fat: 0 };
        const name = e.id === '_s' ? (e.nm || e.s) : entryName(e, r);
        const sub = [e.a ? nf0.format(e.a) + ' ' + (e.u || '') : '', e.m || '', e.x && e.x.length ? 'sem ' + e.x.join(', ') : '', e.cu && e.cu.length ? '+ ' + e.cu.join(', ') : ''].filter(Boolean).join(' · ');
        (rowsBy[e.k] = rowsBy[e.k] || []).push({ id: r && r.id, v: e.v, name, sub, n }); });
    } else {
      const L = logOf(who, d);
      (L ? L.items : []).forEach(it => { if (!(it.g > 0)) return; const r = R(it.rid), f = it.g / 100, n = it.n || {};
        (rowsBy[it.k] = rowsBy[it.k] || []).push({ id: r && r.id, name: r ? r.title : it.rid, sub: '', n: { g: it.g, kcal: (n.kcal || 0) * f, prot: (n.prot || 0) * f, carb: (n.carb || 0) * f, fat: (n.fat || 0) * f } }); });
    }
    const tot = { g: 0, kcal: 0, prot: 0, carb: 0, fat: 0 };
    let body = '';
    MEALS.forEach(m => {
      const rs = rowsBy[m]; if (!rs || !rs.length) return;
      const st = { g: 0, kcal: 0, prot: 0, carb: 0, fat: 0 };
      body += '<tr class="rmh"><td colspan="6"><span class="mdot" style="background:' + MCOL[m] + '"></span>' + (m === 'Lanches/Outros' ? 'Lanche' : m) + '</td></tr>';
      rs.forEach(x => { Object.keys(st).forEach(k => { st[k] += x.n[k] || 0; });
        body += '<tr><td class="rn">' + (x.id ? '<button type="button" class="rlink" data-a="open" data-id="' + x.id + '"' + (x.v ? ' data-v="' + esc(x.v) + '"' : '') + '>' + esc(x.name) + '</button>' : esc(x.name)) + (x.sub ? '<small>' + esc(x.sub) + '</small>' : '') + '</td>' +
          '<td class="q">' + (x.n.g ? fmt0(x.n.g) : '—') + '</td><td class="q">' + fmt0(x.n.kcal) + '</td><td class="q">' + fmt1(x.n.prot) + '</td><td class="q">' + fmt1(x.n.carb) + '</td><td class="q">' + fmt1(x.n.fat) + '</td></tr>'; });
      body += '<tr class="rst"><td>Soma ' + (m === 'Lanches/Outros' ? 'do lanche' : m === 'Café da manhã' ? 'do café' : m === 'Almoço' ? 'do almoço' : 'da janta') + '</td><td class="q">' + fmt0(st.g) + '</td><td class="q">' + fmt0(st.kcal) + '</td><td class="q">' + fmt1(st.prot) + '</td><td class="q">' + fmt1(st.carb) + '</td><td class="q">' + fmt1(st.fat) + '</td></tr>';
      Object.keys(tot).forEach(k => { tot[k] += st[k]; });
    });
    const chips = '<div class="chips regwho">' + [['fam', 'Família (receitas salvas)']].concat((D.people || []).map(p => [p.id, p.name])).map(c => '<button type="button" class="chip' + (who === c[0] ? ' on' : '') + '" data-a="regwho" data-v="' + esc(c[0]) + '">' + esc(c[1]) + '</button>').join('') + '</div>';
    if (!body) return chips + '<p class="empty">' + (who === 'fam' ? 'Nenhuma refeição neste dia.' : 'Nada registrado para esta pessoa neste dia. Use o botão de Registro no topo.') + '</p>';
    let h = chips + '<div class="table-wrap"><table class="rtab"><thead><tr><th>Item</th><th class="q">g</th><th class="q">kcal</th><th class="q">P g</th><th class="q">C g</th><th class="q">G g</th></tr></thead><tbody>' + body + '</tbody>' +
      '<tfoot><tr><td>Total do dia</td><td class="q">' + fmt0(tot.g) + '</td><td class="q">' + fmt0(tot.kcal) + '</td><td class="q">' + fmt1(tot.prot) + '</td><td class="q">' + fmt1(tot.carb) + '</td><td class="q">' + fmt1(tot.fat) + '</td></tr></tfoot></table></div>';
    h += '<p class="hint">' + (who === 'fam' ? 'Receita inteira como foi salva no dia (a quantidade de toda a família). g = prato pronto. P proteína, C carboidrato, G gordura.' : 'O que esta pessoa registrou, em gramas comidas.') + '</p>';
    return h;
  }
  ACT.regwho = function (b) { U.regWho = b.dataset.v; rerender(); };
  screenRegistro = function () {
    if (!U.sel) U.sel = todayIso();
    const h = _reg.apply(this, arguments), ml = mealLines(U.sel);
    const i = h.indexOf(ml);
    return i >= 0 ? h.slice(0, i) + dayTable(U.sel) + h.slice(i + ml.length) : h;
  };

  /* ---------- Início: painel ---------- */
  function ring(p, col, label, sub) {
    const r = 26, c = 2 * Math.PI * r, v = clamp(p, 0, 100);
    return '<div class="ring"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="' + r + '" class="rbg"/><circle cx="32" cy="32" r="' + r + '" class="rfg" style="stroke:' + col + '" stroke-dasharray="' + (c * v / 100) + ' ' + c + '" transform="rotate(-90 32 32)"/></svg>' +
      '<b>' + label + '</b><span>' + sub + '</span></div>';
  }
  function cfgStatus() {
    const P = (PA() && PA().PD()) || D.plan || {}, ppl = D.people || [];
    const goalsOk = ppl.length && ppl.every(p => p.goal && p.goal.kcal > 0 && p.goal.prot > 0 && p.goal.carb > 0 && p.goal.fat > 0 && Math.abs((p.goal.prot * 4 + p.goal.carb * 4 + p.goal.fat * 9) - p.goal.kcal) / p.goal.kcal <= 0.15);
    const sy = typeof syncOn === 'function' && syncOn();
    const prices = !!(P.prices) || false;
    const qn = Object.keys(P.qty || {}).length, mn = Object.keys(P.meta || {}).length;
    const bk = D.bk && (fromIso(todayIso()) - fromIso(D.bk)) / 864e5 <= 30;
    return [
      { ok: !!ppl.length, l: 'Família cadastrada', s: ppl.length ? ppl.map(p => p.name).join(', ') : 'Ninguém ainda', go: 'data-t="members"' },
      goalItem(ppl),
      { ok: !!sy, l: 'Configurações gerais', s: 'Backup, tema, idioma, Espelho da família (' + (sy ? 'ligado' : 'desligado') + ')', go: 'data-t="page" data-p="config"' },
      { ok: ppl.length > 0 && ppl.every(p => (p.bio || []).length), l: 'Bioimpedância', s: ppl.filter(p => (p.bio || []).length).length ? 'Com medida: ' + ppl.filter(p => (p.bio || []).length).map(p => p.name).join(', ') : 'Nenhuma medida (exercícios precisam dela)', go: 'data-t="bio"' },
      { ok: prices, l: 'Preços (precos.csv)', s: prices ? 'Enviados no app' : 'Sem arquivo enviado no app', go: 'data-t="page" data-p="compras"' },
      { ok: true, l: 'Planejamento das receitas', s: 'Todas as ' + RECIPES.filter(r => !r.alim).length + ' receitas com papel P/C/G e quantidades ajustadas às metas de Julio e Raquel' + (mn ? ' (' + mn + ' revisadas por você)' : ''), go: 'data-t="tab" data-v="receitas" data-k="r"' },
      { ok: !!bk, l: 'Backup recente', s: D.bk ? 'Último: ' + dlong(D.bk) : 'Nunca feito neste app', go: 'data-t="page" data-p="backup"' }
    ];
  }
  /* v41: diz qual é o problema das metas (falta preencher / não fecham com as calorias / bioimpedância nova) */
  function goalItem(ppl) {
    const lb = p => ((p.bio || []).map(x => x.d).sort().pop() || '');
    const miss = ppl.filter(p => !(p.goal && p.goal.kcal > 0 && p.goal.prot > 0 && p.goal.carb > 0 && p.goal.fat > 0));
    const off = ppl.filter(p => miss.indexOf(p) < 0 && Math.abs((p.goal.prot * 4 + p.goal.carb * 4 + p.goal.fat * 9) - p.goal.kcal) / p.goal.kcal > 0.15);
    const nb = ppl.filter(p => lb(p) && lb(p) > (p.gAt || ''));
    const nm = l => l.map(p => p.name).join(', ');
    let s2 = 'Preenchidas e batendo com as calorias';
    if (miss.length) s2 = 'Falta preencher: ' + nm(miss);
    else if (off.length) s2 = 'Não fecham com as calorias: ' + off.map(p => p.name + ' (' + Math.round(p.goal.prot * 4 + p.goal.carb * 4 + p.goal.fat * 9) + ' kcal nas macros, meta ' + Math.round(p.goal.kcal) + ')').join('; ');
    else if (nb.length) s2 = 'Bioimpedância nova de ' + nm(nb) + ': revise se precisar';
    return { ok: !!ppl.length && !miss.length && !off.length && !nb.length, q: !miss.length && !off.length && nb.length > 0, l: 'Metas de macronutrientes (proteína, carboidrato, gordura)', s: s2, go: 'data-t="metas"' };
  }
  function wkLabel(s) { const e = addDays(s, 6), a = fromIso(s), b = fromIso(e); return a.getMonth() === b.getMonth() ? a.getDate() + ' a ' + dmy(e) : dmy(s) + ' a ' + dmy(e); }
  function waterWeek() {
    const ps = (D.people || []); if (!ps.length || !window.logOf) return null; const t = todayIso(), ws = addDays(t, -fromIso(t).getDay()); let v = 0, g = 0, any = false;
    for (let d = ws; d <= t; d = addDays(d, 1)) ps.forEach(p => { const L = logOf(p.id, d); if (L && L.water) { any = true; v += L.water; } g += (p.goal && p.goal.agua) || 2000; });
    return any ? { v, g } : null;
  }
  ACT.hcfg = function () { const e = $('#hcfg'); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  ACT.hshop = function (b) { U.homeShop = b.dataset.v; rerender(); };
  ACT.hweek = function (b) {
    const s = b.dataset.s, t = todayIso(), A = PA(); let st = s < t ? t : s; const end = addDays(s, 6);
    const mf = d => (window.mealsFor ? mealsFor(d).map(m => m.id) : MEALS);
    while (st <= end && mf(st).every(k => calOf(st).some(e => e.k === k))) st = addDays(st, 1);
    if (st > end) { toast('Essa semana já está toda planejada.'); return; }
    if (window.PROJ_GO) PROJ_GO(st, Math.round((fromIso(end) - fromIso(st)) / 864e5) + 1);
    nav({ tab: 'calendario', cal: 'projecao', page: null, rid: null, alvo: null }, true);
    toast('Projeção de ' + dlong(st) + ' a ' + dlong(end) + ': confira e salve.');
  };
  ACT.hcons = function (b) { U.cons = { k: b.dataset.k, v: (U.cons && U.cons.v) || 'item', who: (U.cons && U.cons.who) || 'p' }; nav({ tab: 'inicio', page: 'consumo', rid: null, alvo: null }, true); };
  function planGaps() {
    const P = (PA() && PA().PD()) || { cfg: { meals: [0, 1, 2] } }, ms = ((P.cfg && P.cfg.meals) || [0, 1, 2]).slice().sort(), t = todayIso();
    const days = [0, 1, 2, 3, 4, 5, 6].map(i => { const d = addDays(t, i), es = calOf(d); return { d, cells: ms.map(mi => es.some(e => e.k === MEALS[mi])) }; });
    const ws = PA() ? PA().weekStart(t) : t;
    const mf = d => (window.mealsFor ? mealsFor(d).map(m => m.id) : MEALS);
    const weeks = [0, 1, 2, 3].map(w => { const s = addDays(ws, w * 7); let f = 0, n = 0; for (let i = 0; i < 7; i++) { const d = addDays(s, i); const es = calOf(d); mf(d).forEach(k => { n++; if (es.some(e => e.k === k)) f++; }); } return { s, f, n }; });
    return { ms, days, weeks };
  }
  function weekBalance() {
    const A = PA(); if (!A) return null; const G = A.famGoal(); if (!G) return null;
    const t = todayIso(), ws = A.weekStart(t), acc = { kcal: 0, prot: 0, carb: 0, fat: 0 }, tgt = { kcal: 0, prot: 0, carb: 0, fat: 0 }; let nd = 0;
    for (let d = ws; d <= t; d = addDays(d, 1)) {
      const lg = A.loggedDay(d);
      if (lg) { nd++; Object.keys(acc).forEach(k => { acc[k] += lg[k]; tgt[k] += G[k]; }); }
      else { const em = A.entryKeysByMeal(d); let any = false; em.forEach((ks, mi) => { if (ks.length) { any = true; const mn = A.mealNut(ks, mi, G); Object.keys(acc).forEach(k => { acc[k] += mn[k]; tgt[k] += G[k] * A.SHARE[mi]; }); } }); if (any) nd++; }
    }
    return { acc, tgt, nd, G };
  }
  function hbars(rows, opt) {
    opt = opt || {}; const mx = opt.max || Math.max.apply(null, rows.map(r => r.v).concat([1]));
    return '<div class="hbs">' + rows.map(r => '<div class="hb" title="' + esc(r.l + ': ' + (r.t || r.v)) + '"' + (r.a ? ' ' + r.a : '') + '><span class="hl">' + esc(r.l) + '</span><span class="hbar"><i style="width:' + clamp(pct(r.v, mx), r.v > 0 ? 1.5 : 0, 100) + '%;' + (r.c ? 'background:' + r.c : '') + '"></i>' + (opt.goal ? '<em style="left:' + clamp(pct(opt.goal, mx), 0, 100) + '%"></em>' : '') + '</span><b>' + esc(r.t != null ? r.t : nf0.format(r.v)) + '</b></div>').join('') + '</div>';
  }
  screenInicio = function () {
    const st = cfgStatus(), okN = st.filter(x => x.ok).length, gp = planGaps(), A = PA();
    const todayCells = gp.days[0].cells, todayF = todayCells.filter(Boolean).length;
    const wkF = gp.days.reduce((s, x) => s + x.cells.filter(Boolean).length, 0), wkN = gp.days.length * gp.ms.length;
    let shop = null; try { shop = A ? A.shopData(7) : null; } catch (e) { shop = null; }
    const low = shop ? shop.items.filter(a => a.falta > 1e-6).sort((a, b) => (a.have > 0) - (b.have > 0) || b.falta / (b.v || 1) - a.falta / (a.v || 1)) : [];
    let h = '<div class="dash">';
    const sp = window.selP && selP(), ti = sp && window.dayIn ? dayIn(sp, todayIso()) : null, kg = sp ? sp.goal.kcal || 0 : 0;
    h += '<div class="rings">' + (sp ? '<button type="button" class="ringb" data-a="hgo" data-t="reg">' + ring(pct(ti.kcal, kg), pct(ti.kcal, kg) > 110 ? 'var(--crit)' : 'var(--accent)', nf0.format(ti.kcal), esc(sp.name) + ' hoje, de ' + nf0.format(kg) + ' kcal') + '</button>' : ring(pct(todayF, todayCells.length), 'var(--accent)', todayF + '/' + todayCells.length, 'refeições de hoje')) + '<button type="button" class="ringb" data-a="hgo" data-t="cal" data-v="projecao" aria-label="Abrir a Projeção">' + ring(pct(wkF, wkN), 'var(--accent)', nf0.format(pct(wkF, wkN)) + '%', 'próximos 7 dias') + '</button>' + '<button type="button" class="ringb" data-a="hcfg" aria-label="Ir para a configuração">' + ring(pct(okN, st.length), okN === st.length ? 'var(--good)' : 'var(--warn)', okN + '/' + st.length, 'configuração') + '</button><button type="button" class="ringb" data-a="hgo" data-t="shop" aria-label="Abrir a lista de compras por item">' + ring(low.length ? 100 : 0, low.length ? 'var(--crit)' : 'var(--good)', String(low.length), low.length === 1 ? 'item para comprar' : 'itens para comprar') + '</button></div>';

    /* avisos de planejamento */
    const cell = (ok, d, mi) => '<button type="button" class="hc' + (ok ? ' on' : '') + '" data-a="hgo" data-t="cal" data-v="' + (ok ? 'registro' : 'projecao') + '" data-d="' + d + '" title="' + esc(dlong(d) + ' · ' + MSH[mi] + (ok ? ': planejada' : ': sem refeição')) + '" aria-label="' + esc(dlong(d) + ', ' + MSH[mi] + (ok ? ', planejada' : ', sem refeição')) + '"></button>';
    const miss = wkN - wkF;
    h += '<section class="card dc"><div class="dch">' + ic('cal', 'sm') + '<h3>Planejamento</h3>' + (miss ? '<span class="bdg warn">' + miss + (miss === 1 ? ' refeição sem plano' : ' refeições sem plano') + '</span>' : '<span class="bdg ok">Tudo planejado</span>') + '</div>' +
      '<div class="hgrid" style="grid-template-columns:auto repeat(' + gp.days.length + ',1fr)"><span></span>' + gp.days.map(x => '<span class="hd">' + DSEM[fromIso(x.d).getDay()].slice(0, 3) + '<small>' + x.d.slice(8) + '</small></span>').join('') +
      gp.ms.map((mi, k) => '<span class="hm">' + MSH[mi] + '</span>' + gp.days.map(x => cell(x.cells[k], x.d, mi)).join('')).join('') + '</div>' +
      '<p class="hint"><i class="lgd on"></i> planejada <i class="lgd"></i> sem refeição. Toque num quadrado vazio para abrir a Projeção.</p>' +
      '<h4 class="dh4">Próximas semanas</h4>' + hbars(gp.weeks.map((w, i) => ({ l: 'Semana de ' + wkLabel(w.s) + (i === 0 ? ' (esta)' : ''), v: pct(w.f, w.n), t: w.f + ' de ' + w.n + ' refeições', c: w.f >= w.n ? 'var(--good)' : w.f ? 'var(--accent)' : 'var(--crit)', a: 'data-a="hweek" data-hweek="1" data-s="' + w.s + '" role="button" tabindex="0"' })), { max: 100, num: true }) + '<p class="hint">Toque numa semana para abrir a Projeção já nos dias que faltam dela.</p>' +
      '<div class="btnrow"><button type="button" class="btn sm pri" data-a="hgo" data-t="cal" data-v="projecao">Abrir Projeção</button></div></section>';

    /* metas e equilíbrio da semana */
    const wb = weekBalance(), hd = A && A.famGoal() ? A.famGoal().hard : '';
    h += '<section class="card dc"><div class="dch">' + ic('target', 'sm') + '<h3>Equilíbrio da semana</h3><span class="bdg">desde domingo</span></div>';
    if (wb && wb.nd) {
      const wa = waterWeek();
      h += hbars([['prot', 'Proteína', CP], ['carb', 'Carboidrato', CC], ['fat', 'Gordura', CG], ['kcal', 'Calorias', 'var(--muted)']].map(z => ({ l: z[1], v: pct(wb.acc[z[0]], wb.tgt[z[0]]), t: nf0.format(pct(wb.acc[z[0]], wb.tgt[z[0]])) + '%', c: z[2], a: 'data-a="hcons" data-k="' + z[0] + '" role="button" tabindex="0"' }))
        .concat(wa ? [{ l: 'Água', v: pct(wa.v, wa.g), t: nf0.format(pct(wa.v, wa.g)) + '%', c: '#3182ce', a: 'data-a="hcons" data-k="agua" role="button" tabindex="0"' }] : []), { max: 150, goal: 100 }) +
        '<p class="hint">Toque numa barra para ver o que foi comido (por alimento ou por dia).</p>' +
        '<p class="hint">% do que já devia ter sido comido pela família nos ' + wb.nd + (wb.nd === 1 ? ' dia' : ' dias') + ' com registro ou plano. A linha marca 100%.' + (hd ? ' A sugestão mira as proporções de <b>' + esc(hd) + '</b>, que tem a meta mais difícil.' : '') + '</p>';
    } else h += '<p class="empty">' + (D.people && D.people.length ? 'Nada registrado ou planejado nesta semana ainda.' : 'Cadastre a família e as metas para ver o equilíbrio.') + '</p>';
    const sun = addDays(todayIso(), -fromIso(todayIso()).getDay()), lastBio = p => ((p.bio || []).map(x => x.d).sort().pop() || '');
    const old = (D.people || []).filter(p => !p.gAt || p.gAt < sun || lastBio(p) > p.gAt);
    if (old.length) h += '<div class="alert">' + ic('bell', 'sm') + '<span><b>Domingo é dia de bioimpedância e metas.</b> Suba a bioimpedância e revise as metas de ' + esc(old.map(p => p.name).join(', ')) + (old.some(p => lastBio(p) > (p.gAt || '')) ? ' (tem bioimpedância nova)' : ' (não revisadas desde domingo)') + '.</span><button type="button" class="btn sm" data-a="hgo" data-t="metas">Metas</button></div>';
    h += '</section>';

    /* compras */
    const hp = U.homeShop === 'pantry', pl = hp && A && A.pantryList ? A.pantryList() : [];
    h += '<section class="card dc"><div class="dch">' + ic('cart', 'sm') + '<div class="seg mini hsh"><button type="button" data-a="hshop" data-v="list" aria-pressed="' + !hp + '">Compras</button><button type="button" data-a="hshop" data-v="pantry" aria-pressed="' + hp + '">Despensa</button></div>' + (hp ? '<span class="bdg">' + pl.length + ' itens</span>' : low.length ? '<span class="bdg crit">' + low.length + ' em falta</span>' : '<span class="bdg ok">Estoque ok</span>') + '</div>';
    if (hp) h += pl.length ? '<div class="stk">' + pl.slice(0, 8).map(a => '<div class="sk"><div class="skt"><b>' + esc(a.n) + '</b><span>' + esc(A.qfmt(a.have, a.u)) + (a.est ? ' ~' : '') + '</span></div></div>').join('') + '</div>' + (pl.length > 8 ? '<p class="hint">e mais ' + (pl.length - 8) + '.</p>' : '') : '<p class="empty">Nada na Despensa ainda. Suba o arquivo de compras.</p>';
    else if (!shop || !shop.n) h += '<p class="empty">Nenhuma refeição salva nos próximos 7 dias. Salve a Projeção para a lista sair sozinha.</p>';
    else if (!low.length) h += '<p class="hint">Tudo que as refeições dos próximos 7 dias pedem está em casa.</p>';
    else {
      h += '<div class="stk">' + low.slice(0, 6).map(a => { const p2 = pct(a.have, a.v); const qf = (v, u) => (u === 'g' && v >= 1000 ? nf1.format(v / 1000) + ' kg' : u === 'ml' && v >= 1000 ? nf1.format(v / 1000) + ' l' : nf0.format(Math.round(v)) + ' ' + (u === 'un' ? 'un.' : u));
        return '<div class="sk"><div class="skt"><b>' + esc(a.n) + '</b><span>falta ' + esc(qf(a.falta, a.u)) + '</span></div><div class="pbar' + (a.have ? '' : ' bad') + '"><i style="width:' + clamp(p2, 0, 100) + '%"></i></div><small>tem ' + esc(qf(a.have, a.u)) + ' de ' + esc(qf(a.v, a.u)) + '</small></div>'; }).join('') + '</div>' +
        (low.length > 6 ? '<p class="hint">e mais ' + (low.length - 6) + '.</p>' : '');
    }
    h += '<div class="btnrow">' + (hp ? '<button type="button" class="btn sm pri" data-a="hgo" data-t="pantry">' + ic('home', 'sm') + ' Abrir a Despensa</button>' : '<button type="button" class="btn sm pri" data-a="hgo" data-t="shop">' + ic('cart', 'sm') + ' Lista de compras</button>') + '</div></section>';

    /* configuração */
    h += '<section class="card dc" id="hcfg"><div class="dch">' + ic('gear', 'sm') + '<h3>Configuração</h3><span class="bdg' + (okN === st.length ? ' ok' : ' warn') + '">' + okN + ' de ' + st.length + '</span></div><div class="cfl">' +
      st.map(x => '<button type="button" class="cfr' + (x.ok ? ' ok' : x.q ? ' q' : '') + '" data-a="hgo" ' + x.go + '><span class="cfi">' + (x.ok ? ic('check', 'sm') : x.q ? '?' : '!') + '</span><span><b>' + esc(x.l) + '</b><small>' + esc(x.s) + '</small></span>' + ic('right', 'sm') + '</button>').join('') + '</div></section>';

    /* últimas atualizações */
    const act = Array.isArray(D.act) ? D.act.slice(0, 6) : [];
    h += '<section class="card dc"><div class="dch">' + ic('clock', 'sm') + '<h3>Últimas atualizações</h3></div>' +
      (act.length ? '<div class="acts">' + act.map(a => '<div class="act"><span>' + esc(a.m) + '</span><small>' + ago(a.t) + '</small></div>').join('') + '</div>' : '<p class="hint">As mudanças que você ou a Raquel fizerem aparecem aqui.</p>') +
      '<details class="news"><summary>Novidades da versão ' + VERSION + '</summary><ul><li>Início em painel, com Planejamento, Equilíbrio da semana, Compras e Configuração.</li><li>Receitas e Alimentos ganhou a página Análise, com dois gráficos para comparar.</li><li>No topo: a pessoa escolhida (vale para o app inteiro), Registro (prancheta) e Metas (alvo).</li><li>Registro no estilo diário: semana de domingo a sábado, botão Mês, gramas de cada pessoa, refeições editáveis e resumo.</li><li>Botão Diário na barra: calorias ingeridas e queimadas do mês. Exercícios e sono calculados pela bioimpedância.</li><li>Projeção só com P, C e G; sugestão pela meta mais difícil da família; outras 3 opções ao passar o dedo ou o mouse no nome; Salvar todos pergunta o dia e se sobrepõe.</li><li>Calendário na ordem Registro, Agora, Projeção; tabela do dia com somas.</li></ul></details></section>';

    /* atalhos e receitas */
    const sc = (p, i, l) => '<button type="button" class="hs" data-a="hgo" data-t="page" data-p="' + p + '">' + ic(i) + '<span>' + l + '</span></button>';
    h += '<div class="hsg">' + sc('compras', 'cart', 'Lista de compras') + '<button type="button" class="hs" data-a="hgo" data-t="pantry">' + ic('home') + '<span>Despensa</span></button>' + sc('conversor', 'ruler', 'Conversões de medidas') + sc('notas', 'note', 'Notas e substituições') + '</div>';
    const chipR = ids => ids.map(R).filter(Boolean).slice(0, 10).map(r => '<button type="button" class="chip" data-a="open" data-id="' + r.id + '">' + esc(r.title) + '</button>').join('');
    if (D.fav.length) h += '<section><h2 class="dh2">Favoritos</h2><div class="hscroll">' + chipR(D.fav) + '</div></section>';
    h += '<button type="button" class="btn hwide" data-a="hgo" data-t="page" data-p="config">' + ic('gear', 'sm') + ' Configurações do aplicativo</button>';
    return h + '</div>';
  };

  /* ---------- Análise (ao lado de Receitas e Alimentos) ---------- */
  const AXP = ['Frango', 'Carne', 'Peixe', 'Ovos', 'Laticínios', 'Leguminosas', 'Tofu e soja'];
  const AXC = ['Brasileira', 'Italiana', 'Indiana', 'Mexicana', 'Oriente Médio', 'Japonesa', 'Chinesa e coreana', 'Malaia e tailandesa', 'Grega e portuguesa', 'Caseira'];
  const AXR = ['Café da manhã', 'Almoço', 'Janta', 'Lanche'];
  const AXT = ['Prato principal', 'Acompanhamento', 'Sopa', 'Pães e massas', 'Molhos e temperos', 'Base caseira', 'Doce', 'Sobremesa'];
  const AXM = ['Forno', 'Panela de pressão', 'Air fryer', 'Fermentado', 'Sem fogo'];
  const cats = r => (r.m && r.m.cats) || [];
  /* v41: cada barra de grupo guarda os itens (ids) para abrir a lista ao tocar */
  const byAxis = (list, ax, other) => { const o = {}, ids = {}; ax.forEach(a => { o[a] = 0; ids[a] = []; }); const oth = []; list.forEach(r => { let hit = false; ax.forEach(a => { if (cats(r).indexOf(a) >= 0) { o[a]++; ids[a].push(r.id); hit = true; } }); if (!hit) oth.push(r.id); }); const rows = ax.map(a => ({ l: a, v: o[a], ids: ids[a] })).filter(x => x.v > 0).sort((a, b) => b.v - a.v); if (other && oth.length) rows.push({ l: 'Outros', v: oth.length, ids: oth }); return rows; };
  const bins = (list, f, edges, unit) => { const rows = edges.map((e, i) => ({ l: i === edges.length - 1 ? e + '+ ' + unit : e + '–' + edges[i + 1] + ' ' + unit, v: 0, ids: [] })); list.forEach(r => { const v = f(r); if (!(v >= 0)) return; let i = edges.length - 1; while (i > 0 && v < edges[i]) i--; rows[i].v++; rows[i].ids.push(r.id); }); return rows; };
  const ALST = {}; let ALN = 0;
  const top = (list, f, fmt, asc, n) => list.map(r => ({ r, v: f(r) })).filter(x => isFinite(x.v) && x.v > 0).sort((a, b) => asc ? a.v - b.v : b.v - a.v).slice(0, n || 10).map(x => ({ l: x.r.title, v: x.v, t: fmt(x.v), id: x.r.id }));
  const N = r => per100(r) || {};
  const macroAvg = (list, ax) => ax.map(a => { const l = list.filter(r => cats(r).indexOf(a) >= 0 && r.m.kcal > 0); if (!l.length) return null; const s = { p: 0, c: 0, g: 0 }; l.forEach(r => { const k = r.m.kcal; s.p += r.m.prot * 4 / k; s.c += r.m.carb * 4 / k; s.g += r.m.fat * 9 / k; }); const t = s.p + s.c + s.g || 1; return { l: a + ' (' + l.length + ')', s: [s.p / t * 100, s.c / t * 100, s.g / t * 100] }; }).filter(Boolean);
  function usage(days) { const t = todayIso(), a = addDays(t, -days), cnt = {}, last = {}; Object.keys(D.cal).forEach(d => { D.cal[d].forEach(e => { const r = R(e.id); if (!r) return; if (d >= a && d <= t) cnt[r.id] = (cnt[r.id] || 0) + 1; if (d <= t && (!last[r.id] || d > last[r.id])) last[r.id] = d; }); }); return { cnt, last }; }
  const CH = [
    ['Composição', [
      ['ptipo', 'Tipos de proteína', l => ({ bars: byAxis(l, AXP, true) })],
      ['kcalf', 'Faixas de calorias (kcal em 100 g)', l => ({ bars: bins(l, r => r.m.kcal, [0, 100, 150, 200, 250, 300], 'kcal') })],
      ['cozinha', 'Nacionalidade (cozinha)', l => ({ bars: byAxis(l, AXC, true) })],
      ['refeicao', 'Para qual refeição', l => ({ bars: byAxis(l, AXR, true) })],
      ['tipo', 'Tipo de prato', l => ({ bars: byAxis(l, AXT, true) })],
      ['preparo', 'Preparo (forno, pressão…)', l => ({ bars: byAxis(l, AXM, true) })],
      ['papel', 'Papel no prato (P, C, G)', l => { const A = PA(), o = { 'Proteína (P)': 0, 'Carboidrato (C)': 0, 'Gordura (G)': 0, 'Prato completo': 0, 'Sem papel': 0 }; l.forEach(r => { if (!A) return; const it = A.byKey(r.id + '/' + (r.variants ? (r.variantDef || r.variants[0].id) : '')) || A.byKey(r.id + '/'); if (!it) return; const m = A.metaOf(it), ro = A.rolesOf(m); if ((m.p || '').indexOf('X') >= 0) o['Prato completo']++; else if (!ro.length) o['Sem papel']++; else ro.forEach(c => { o[c === 'P' ? 'Proteína (P)' : c === 'C' ? 'Carboidrato (C)' : 'Gordura (G)']++; }); }); return { bars: Object.keys(o).map(k => ({ l: k, v: o[k], c: /\(P\)/.test(k) ? CP : /\(C\)/.test(k) ? CC : /\(G\)/.test(k) ? CG : '' })).filter(x => x.v) }; }],
      ['protf', 'Faixas de proteína (g em 100 g)', l => ({ bars: bins(l, r => r.m.prot, [0, 5, 10, 15, 20, 25], 'g') })],
      ['dens', 'Proteína por caloria (g em 100 kcal)', l => ({ bars: bins(l, r => r.m.kcal > 0 ? r.m.prot / r.m.kcal * 100 : NaN, [0, 3, 6, 9, 12, 15], 'g') })],
      ['tempo', 'Tempo ativo', l => ({ bars: bins(l, r => r.m.ativo, [0, 10, 20, 30, 45, 60], 'min') })],
      ['ttotal', 'Tempo total', l => ({ bars: bins(l, r => r.m.total, [0, 30, 60, 120, 240, 480], 'min') })],
      ['ning', 'Número mínimo de ingredientes', l => ({ bars: bins(l, r => r.m.ingMin, [0, 4, 7, 10, 13, 16], '') })],
      ['equip', 'Equipamento', l => { const o = {}; l.forEach(r => String(r.m.eq || '').split(/,|\be\b|·/).map(s => s.trim()).filter(Boolean).forEach(s => { const k = s.charAt(0).toUpperCase() + s.slice(1); o[k] = (o[k] || 0) + 1; })); return { bars: Object.keys(o).map(k => ({ l: k, v: o[k] })).sort((a, b) => b.v - a.v).slice(0, 12) }; }],
      ['catalim', 'Alimentos por categoria', l => { const o = {}; l.filter(r => r.alim).forEach(r => { const c = r.acat || r.m.cat; o[c] = (o[c] || 0) + 1; }); return { bars: Object.keys(o).map(k => ({ l: k, v: o[k] })).sort((a, b) => b.v - a.v) }; }]
    ]],
    ['Rankings (10 primeiros)', [
      ['topprot', 'Mais proteína em 100 g', l => ({ bars: top(l, r => r.m.prot, v => nf1.format(v) + ' g') })],
      ['topdens', 'Mais proteína por caloria', l => ({ bars: top(l, r => r.m.kcal > 0 ? r.m.prot / r.m.kcal * 100 : 0, v => nf1.format(v) + ' g/100 kcal') })],
      ['lowkcal', 'Menos calorias em 100 g', l => ({ bars: top(l, r => r.m.kcal, v => nf0.format(v) + ' kcal', true) })],
      ['highkcal', 'Mais calorias em 100 g', l => ({ bars: top(l, r => r.m.kcal, v => nf0.format(v) + ' kcal') })],
      ['topcarb', 'Mais carboidrato em 100 g', l => ({ bars: top(l, r => r.m.carb, v => nf1.format(v) + ' g') })],
      ['topfat', 'Mais gordura em 100 g', l => ({ bars: top(l, r => r.m.fat, v => nf1.format(v) + ' g') })],
      ['topfib', 'Mais fibra em 100 g', l => ({ bars: top(l, r => r.m.fiber, v => nf1.format(v) + ' g') })],
      ['topna', 'Mais sódio em 100 g', l => ({ bars: top(l, r => N(r).na, v => nf0.format(v) + ' mg') })],
      ['rapidas', 'Mais rápidas (tempo ativo)', l => ({ bars: top(l, r => r.m.ativo, v => nf0.format(v) + ' min', true) })]
    ]],
    ['Comparações', [
      ['macrocoz', 'Macros por cozinha (% das calorias)', l => ({ stack: macroAvg(l, AXC) })],
      ['macroprot', 'Macros por tipo de proteína (% das calorias)', l => ({ stack: macroAvg(l, AXP) })],
      ['macrotipo', 'Macros por tipo de prato (% das calorias)', l => ({ stack: macroAvg(l, AXT) })],
      ['kcalcoz', 'Calorias médias por cozinha (100 g)', l => ({ bars: AXC.map(a => { const x = l.filter(r => cats(r).indexOf(a) >= 0); return x.length ? { l: a, v: x.reduce((s, r) => s + r.m.kcal, 0) / x.length, t: nf0.format(x.reduce((s, r) => s + r.m.kcal, 0) / x.length) + ' kcal' } : null; }).filter(Boolean).sort((a, b) => b.v - a.v) })],
      ['protcoz', 'Proteína média por cozinha (100 g)', l => ({ bars: AXC.map(a => { const x = l.filter(r => cats(r).indexOf(a) >= 0); return x.length ? { l: a, v: x.reduce((s, r) => s + r.m.prot, 0) / x.length, t: nf1.format(x.reduce((s, r) => s + r.m.prot, 0) / x.length) + ' g' } : null; }).filter(Boolean).sort((a, b) => b.v - a.v) })],
      ['scatter', 'Proteína × calorias (cada ponto é uma receita)', l => ({ scatter: l.filter(r => r.m.kcal > 0).map(r => ({ x: r.m.kcal, y: r.m.prot, l: r.title, id: r.id })) })]
    ]],
    ['Uso no calendário', [
      ['maisfeitas', 'Mais feitas (últimos 90 dias)', l => { const u = usage(90); return { bars: l.filter(r => u.cnt[r.id]).map(r => ({ l: r.title, v: u.cnt[r.id], t: u.cnt[r.id] + '×', id: r.id })).sort((a, b) => b.v - a.v).slice(0, 10) }; }],
      ['esquecidas', 'Há mais tempo sem fazer', l => { const u = usage(9999), t = todayIso(); return { bars: l.filter(r => u.last[r.id]).map(r => { const d = Math.round((fromIso(t) - fromIso(u.last[r.id])) / 864e5); return { l: r.title, v: d, t: d + (d === 1 ? ' dia' : ' dias'), id: r.id }; }).sort((a, b) => b.v - a.v).slice(0, 10) }; }],
      ['nunca', 'Nunca feitas (por cozinha)', l => { const u = usage(9999); return { bars: byAxis(l.filter(r => !u.last[r.id]), AXC, true) }; }],
      ['cozfeitas', 'Cozinhas mais feitas (90 dias)', l => { const u = usage(90), o = {}; l.forEach(r => { if (!u.cnt[r.id]) return; const c = cats(r).find(x => AXC.indexOf(x) >= 0) || 'Outros'; o[c] = (o[c] || 0) + u.cnt[r.id]; }); return { bars: Object.keys(o).map(k => ({ l: k, v: o[k] })).sort((a, b) => b.v - a.v) }; }],
      ['semanas', 'Refeições salvas por semana (12 semanas)', () => { const A = PA(), t = todayIso(), ws = A ? A.weekStart(t) : t; return { cols: Array.from({ length: 12 }, (x, i) => { const s = addDays(ws, (i - 11) * 7); let n = 0; for (let k = 0; k < 7; k++) n += calOf(addDays(s, k)).length; return { l: dmy(s), v: n }; }) }; }],
      ['kcaldia', 'Calorias registradas por dia (14 dias, família)', () => { const A = PA(), t = todayIso(); return { cols: Array.from({ length: 14 }, (x, i) => { const d = addDays(t, i - 13), lg = A ? A.loggedDay(d) : null; return { l: d.slice(8), v: lg ? lg.kcal : 0 }; }) }; }],
      ['macrodia', 'Macros registrados por dia (14 dias, % das calorias)', () => { const A = PA(), t = todayIso(); return { stack: Array.from({ length: 14 }, (x, i) => { const d = addDays(t, i - 13), lg = A ? A.loggedDay(d) : null; if (!lg || !(lg.kcal > 0)) return null; const p = lg.prot * 4, c = lg.carb * 4, g = lg.fat * 9, s = p + c + g || 1; return { l: dlong(d), s: [p / s * 100, c / s * 100, g / s * 100] }; }).filter(Boolean) }; }]
    ]]
  ];
  const CHF = {}; CH.forEach(g => g[1].forEach(c => { CHF[c[0]] = c; }));
  function anaCfg() { if (!Array.isArray(D.ana) || !D.ana.length) D.ana = [{ t: 'ptipo', base: 'r', cat: '' }, { t: 'cozinha', base: 'r', cat: '' }]; return D.ana; }
  function anaList(c) { return RECIPES.filter(r => (c.base === 't' || (c.base === 'a') === !!r.alim) && (!c.cat || inCat(r, c.cat))); }
  function drawBars(rows, linkable) {
    if (!rows || !rows.length) return '<p class="empty">Sem dados para este gráfico com estes filtros.</p>';
    const mx = Math.max.apply(null, rows.map(r => r.v).concat([1]));
    return '<div class="hbs">' + rows.map(r => { let k = ''; if (!r.id && r.ids && r.ids.length) { k = 'l' + (++ALN); ALST[k] = { t: r.l, ids: r.ids }; } return '<div class="hb"' + (r.id ? ' data-a="open" data-id="' + r.id + '" role="button" tabindex="0"' : k ? ' data-a="analist" data-k="' + k + '" role="button" tabindex="0"' : '') + ' title="' + esc(r.l + ': ' + (r.t != null ? r.t : nf0.format(r.v))) + '"><span class="hl">' + esc(r.l) + '</span><span class="hbar"><i style="width:' + clamp(pct(r.v, mx), 1.5, 100) + '%' + (r.c ? ';background:' + r.c : '') + '"></i></span><b>' + esc(r.t != null ? r.t : nf0.format(r.v)) + '</b></div>'; }).join('') + '</div>';
  }
  function drawStack(rows) {
    if (!rows || !rows.length) return '<p class="empty">Sem dados para este gráfico com estes filtros.</p>';
    return '<div class="leg"><span><i style="background:' + CP + '"></i>Proteína</span><span><i style="background:' + CC + '"></i>Carboidrato</span><span><i style="background:' + CG + '"></i>Gordura</span></div><div class="hbs">' + rows.map(r => '<div class="hb sb2" title="' + esc(r.l + ': P ' + nf0.format(r.s[0]) + '% · C ' + nf0.format(r.s[1]) + '% · G ' + nf0.format(r.s[2]) + '%') + '"><span class="hl">' + esc(r.l) + '</span><span class="hbar st">' +
      r.s.map((v, i) => '<i style="width:' + v + '%;background:' + [CP, CC, CG][i] + '">' + (v >= 14 ? nf0.format(v) : '') + '</i>').join('') + '</span></div>').join('') + '</div>';
  }
  function drawCols(cols) {
    if (!cols || !cols.length || !cols.some(c => c.v > 0)) return '<p class="empty">Sem dados neste período.</p>';
    const W = 320, H = 150, pl = 34, pb = 22, pt = 8, mx = Math.max.apply(null, cols.map(c => c.v)) * 1.1 || 1, sl = (W - pl - 4) / cols.length, bw = Math.min(18, sl * 0.62);
    const y = v => pt + (H - pt - pb) * (1 - v / mx);
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="chart" role="img">';
    for (let i = 0; i <= 3; i++) { const v = mx / 1.1 * i / 3; s += '<line x1="' + pl + '" x2="' + W + '" y1="' + y(v) + '" y2="' + y(v) + '" class="gl"/><text x="' + (pl - 4) + '" y="' + (y(v) + 3) + '" class="tx" text-anchor="end">' + nf0.format(v) + '</text>'; }
    cols.forEach((c, i) => { const x = pl + sl * i + (sl - bw) / 2; s += '<g><title>' + esc(c.l + ': ' + nf0.format(c.v)) + '</title><rect x="' + (pl + sl * i) + '" y="' + pt + '" width="' + sl + '" height="' + (H - pt - pb) + '" fill="transparent"/>' + (c.v > 0 ? '<rect x="' + x + '" y="' + y(c.v) + '" width="' + bw + '" height="' + Math.max(1, y(0) - y(c.v)) + '" rx="3" class="cb"/>' : '') + '</g>';
      if (cols.length <= 14 || i % 2 === 0) s += '<text x="' + (x + bw / 2) + '" y="' + (H - 6) + '" class="tx" text-anchor="middle">' + esc(c.l) + '</text>'; });
    return s + '</svg>';
  }
  function drawScatter(pts) {
    if (!pts || !pts.length) return '<p class="empty">Sem dados.</p>';
    const W = 320, H = 200, pl = 34, pb = 26, pt = 8, pr = 8, mx = Math.max.apply(null, pts.map(p => p.x)) * 1.05, my = Math.max.apply(null, pts.map(p => p.y)) * 1.1 || 1;
    const X = v => pl + (W - pl - pr) * v / mx, Y = v => pt + (H - pt - pb) * (1 - v / my);
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="chart" role="img">';
    for (let i = 0; i <= 3; i++) { const v = my / 1.1 * i / 3; s += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" class="gl"/><text x="' + (pl - 4) + '" y="' + (Y(v) + 3) + '" class="tx" text-anchor="end">' + nf0.format(v) + '</text>'; }
    for (let i = 0; i <= 4; i++) { const v = mx / 1.05 * i / 4; s += '<text x="' + X(v) + '" y="' + (H - 10) + '" class="tx" text-anchor="middle">' + nf0.format(v) + '</text>'; }
    s += '<text x="' + (W - pr) + '" y="' + (H - 1) + '" class="tx" text-anchor="end">kcal em 100 g →</text><text x="' + 2 + '" y="' + (pt + 2) + '" class="tx">P g</text>';
    pts.forEach(p => { s += '<circle cx="' + X(p.x) + '" cy="' + Y(p.y) + '" r="4" class="sp" data-a="open" data-id="' + p.id + '"><title>' + esc(p.l + ': ' + nf0.format(p.x) + ' kcal, ' + nf1.format(p.y) + ' g de proteína') + '</title></circle>'; });
    return s + '</svg><p class="hint">Mais para cima e para a esquerda: mais proteína com menos calorias. Toque num ponto para abrir.</p>';
  }
  function chartPanel(i) {
    const c = anaCfg()[i], def = CHF[c.t] || CHF.ptipo, data = def[2](anaList(c));
    const opts = CH.map(g => '<optgroup label="' + esc(g[0]) + '">' + g[1].map(x => '<option value="' + x[0] + '"' + (x[0] === def[0] ? ' selected' : '') + '>' + esc(x[1]) + '</option>').join('') + '</optgroup>').join('');
    const seg = (v, l) => '<button type="button" data-a="anab" data-n="' + i + '" data-v="' + v + '" aria-pressed="' + (c.base === v) + '">' + l + '</button>';
    const cn = catNames();
    const body = data.bars ? drawBars(data.bars) : data.stack ? drawStack(data.stack) : data.cols ? drawCols(data.cols) : data.scatter ? drawScatter(data.scatter) : '';
    const n = anaList(c).length;
    const ed = !!U.anaEdit, L = anaCfg().length;
    return '<section class="card anap' + (ed ? ' aned' : '') + '" data-ai="' + i + '"' + (ed ? ' draggable="true"' : '') + '><div class="anah">' + (ed ? '<span class="adrag" title="Arraste para mudar de lugar" aria-hidden="true">⠿</span>' : '') + '<span class="anan">' + (i + 1) + '</span><select class="sel" data-i="anat" data-n="' + i + '" aria-label="Gráfico ' + (i + 1) + '">' + opts + '</select>' + (ed ? '<button type="button" class="iconb sm" data-a="anamv" data-n="' + i + '" data-d="-1" aria-label="Para trás"' + (i ? '' : ' disabled') + '>' + ic('left', 'sm') + '</button><button type="button" class="iconb sm" data-a="anamv" data-n="' + i + '" data-d="1" aria-label="Para frente"' + (i < L - 1 ? '' : ' disabled') + '>' + ic('right', 'sm') + '</button><button type="button" class="iconb sm" data-a="anadel" data-n="' + i + '" aria-label="Tirar este gráfico"' + (L > 1 ? '' : ' disabled') + '>' + ic('trash', 'sm') + '</button>' : '') + '</div>' +
      '<div class="anaf"><div class="seg mini">' + seg('r', 'Receitas') + seg('a', 'Alimentos') + seg('t', 'Tudo') + '</div><select class="sel sm" data-i="anac" data-n="' + i + '" aria-label="Categoria"><option value="">Todas as categorias</option>' + cn.map(x => '<option' + (x === c.cat ? ' selected' : '') + '>' + esc(x) + '</option>').join('') + '</select></div>' +
      '<h3 class="anat">' + esc(def[1]) + '</h3><p class="hint">' + n + (n === 1 ? ' item' : ' itens') + (c.cat ? ' em ' + esc(c.cat) : '') + '</p>' + body + '</section>';
  }
  INP.anat = function (t) { const c = anaCfg(); c[+t.dataset.n].t = t.value; save(); rerender(); };
  INP.anac = function (t) { const c = anaCfg(); c[+t.dataset.n].cat = t.value; save(); rerender(); };
  ACT.anab = function (b) { const c = anaCfg(); c[+b.dataset.n].base = b.dataset.v; save(); rerender(); };
  ACT.anaswap = function () { const c = anaCfg(); D.ana = [c[1], c[0]]; save(); rerender(); };
  ACT.anaadd = function () { const c = anaCfg(), used = c.map(x => x.t), nx = Object.keys(CHF).find(k => used.indexOf(k) < 0) || 'ptipo'; c.push({ t: nx, base: 'r', cat: '' }); save(); rerender(); };
  ACT.anadel = function (b) { const c = anaCfg(); if (c.length > 1) c.splice(+b.dataset.n, 1); save(); rerender(); };
  ACT.anamv = function (b) { const c = anaCfg(), i = +b.dataset.n, j = i + +b.dataset.d; if (j < 0 || j >= c.length) return; const t = c[i]; c[i] = c[j]; c[j] = t; save(); rerender(); };
  ACT.anaed = function () { U.anaEdit = !U.anaEdit; rerender(); };
  ACT.analist = function (b) { const x = ALST[b.dataset.k]; if (!x) return; U.alist = x; nav({ tab: 'inicio', page: 'analist', rid: null, alvo: null }, true); };
  /* arrastar os gráficos (modo Editar, mouse) */
  let ADR = null;
  document.addEventListener('dragstart', e => { const s = e.target.closest && e.target.closest('.anap.aned'); if (!s) return; ADR = +s.dataset.ai; e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', String(ADR)); } catch (er) {} s.classList.add('adragging'); });
  document.addEventListener('dragover', e => { const s = e.target.closest && e.target.closest('.anap.aned'); if (s && ADR != null) { e.preventDefault(); $$('.anap.adrop').forEach(x => x.classList.remove('adrop')); s.classList.add('adrop'); } });
  document.addEventListener('drop', e => { const s = e.target.closest && e.target.closest('.anap.aned'); if (!s || ADR == null) return; e.preventDefault(); const c = anaCfg(), to = +s.dataset.ai, it = c.splice(ADR, 1)[0]; c.splice(to, 0, it); ADR = null; save(); rerender(); });
  document.addEventListener('dragend', () => { ADR = null; $$('.anap').forEach(x => x.classList.remove('adragging', 'adrop')); });
  function screenAnalise() {
    const c = anaCfg();
    return '<div class="anatb"><p class="hint">Escolha o que cada gráfico mostra (há ' + Object.keys(CHF).length + ' opções) e os filtros de cada um. Toque numa barra para ver a lista daquele grupo.</p><button type="button" class="btn sm' + (U.anaEdit ? ' pri' : '') + '" data-a="anaed">' + ic('edit', 'sm') + (U.anaEdit ? ' Pronto' : ' Editar') + '</button></div>' +
      (U.anaEdit ? '<p class="hint">Arraste pelo ⠿ (no computador) ou use as setas para mudar a ordem; a lixeira tira o gráfico.</p>' : '') +
      '<div class="anag">' + c.map((x, i) => chartPanel(i)).join('') + '<button type="button" class="anaplus" data-a="anaadd" aria-label="Adicionar gráfico">' + ic('plus') + '<span>Adicionar gráfico</span></button></div>';
  }
  function pageAnaList() {
    const x = U.alist; if (!x) return '<p class="empty">—</p>';
    const L = x.ids.map(R).filter(Boolean);
    return '<button type="button" class="back" data-a="back">← Voltar</button><h2>' + esc(x.t) + '</h2><p class="hint">' + L.length + (L.length === 1 ? ' item' : ' itens') + '.</p><div class="table-wrap"><table class="rtab"><thead><tr><th>Nome</th><th class="q">kcal/100 g</th><th class="q">P g</th><th class="q">C g</th><th class="q">G g</th></tr></thead><tbody>' +
      L.map(r => '<tr><td><button type="button" class="rlink" data-a="open" data-id="' + r.id + '">' + esc(r.title) + '</button></td><td class="q">' + nf0.format(r.m.kcal || 0) + '</td><td class="q">' + nf1.format(r.m.prot || 0) + '</td><td class="q">' + nf1.format(r.m.carb || 0) + '</td><td class="q">' + nf1.format(r.m.fat || 0) + '</td></tr>').join('') + '</tbody></table></div>';
  }
  window.pageAnaList = pageAnaList;

  /* ---------- instalação tardia: depois das receitas e dos alimentos carregarem ---------- */
  window.V40 = {
    late() {
      const _sr = screenReceitas;
      screenReceitas = function () { if (NAV.tab === 'receitas' && !NAV.cat && (NAV.ak == null || NAV.ak === 'n')) return screenAnalise(); return _sr.apply(this, arguments); };
      const _render = render;
      render = function () {
        _render.apply(this, arguments);
        if (NAV.tab === 'receitas' && !NAV.rid && !NAV.alvo && !NAV.page) {
          const k = NAV.ak === 'a' ? 'a' : NAV.ak === 'r' ? 'r' : 'n';
          $('#ttl').innerHTML = '<span class="rk"><button type="button" data-a="rk" data-v="n" aria-pressed="' + (k === 'n') + '">Análise</button><button type="button" data-a="rk" data-v="r" aria-pressed="' + (k === 'r') + '">Receitas</button><button type="button" data-a="rk" data-v="a" aria-pressed="' + (k === 'a') + '">Alimentos</button></span>';
        }
        if (NAV.page === 'metas') $('#ttl').textContent = 'Metas';
        const ab = $('#top .alvo'); if (ab) ab.setAttribute('aria-pressed', String(NAV.page === 'metas'));
        const rb = $('#top .hreg'); if (rb) rb.setAttribute('aria-pressed', String(!!NAV.alvo));
      };
      ACT.rk = function (b) { nav({ ak: b.dataset.v, cat: null }, false); };
      try { TABS[1][2] = 'Receitas e Alimentos'; } catch (e) {}
    }
  };

  /* ---------- estilos ---------- */
  const css = document.createElement('style');
  css.textContent = [
    '.hbtns{display:flex;gap:8px;align-items:center}.hreg{width:46px;height:46px;border-radius:50%;border:1px solid color-mix(in srgb,var(--accent) 40%,transparent);background:var(--soft);color:var(--accent);display:grid;place-items:center;cursor:pointer;flex:none}.hreg .ic{width:25px;height:25px}',
    '.hreg[aria-pressed="true"],.alvo[aria-pressed="true"]{outline:2px solid currentColor;outline-offset:2px}',
    '#ttl .rk{gap:2px}#ttl .rk button{padding:4px 8px}#ttl .rk .ra{margin-left:0}@media(max-width:520px){#top #ttl span.rk button{padding:4px 5px;font-size:.82rem}#ttl:has(.rk){min-width:0;overflow-x:auto;scrollbar-width:none}#top .hpes svg:last-child{display:none}#top .hpes{padding:0 8px}}',
    '.tcr{display:flex;align-items:center;gap:4px}.tcr .chk{flex:1}.tcr .iconb[disabled]{opacity:.3}',
    '.xname{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.xname b{flex:1;min-width:0}.xbtns{display:flex;gap:4px}.xaddb{display:flex;align-items:center;gap:4px;width:100%;margin-top:8px;padding:8px 10px}',
    '.rtab{width:100%;border-collapse:collapse;font-size:.84rem}.rtab th,.rtab td{padding:6px 5px;border-bottom:1px solid var(--line);vertical-align:top}.rtab th{font-size:.74rem;color:var(--muted);text-align:left}.rtab .q{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}',
    '.rtab .rn small{display:block;color:var(--muted);font-size:.72rem}.rtab .rmh td{background:var(--soft);font-weight:700;font-size:.8rem}.rtab .rmh .mdot{display:inline-block;margin-right:6px;vertical-align:-1px}',
    '.rtab .rst td{font-weight:600;font-style:italic;color:var(--muted)}.rtab tfoot td{font-weight:800;border-top:2px solid var(--ink);border-bottom:0;font-size:.88rem}.regwho{margin-bottom:8px}',
    '.dash{display:flex;flex-direction:column;gap:12px}.dash .card{margin:0}',
    '.rings{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.ring{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:10px 4px;display:flex;flex-direction:column;align-items:center;text-align:center;position:relative}',
    '.ring svg{width:64px;height:64px}.ring .rbg{fill:none;stroke:var(--line);stroke-width:7}.ring .rfg{fill:none;stroke-width:7;stroke-linecap:round}.ring b{position:absolute;top:31px;font-family:var(--font-display);font-size:.95rem;transform:translateY(-50%)}.ring span{font-size:.7rem;color:var(--muted);line-height:1.2;margin-top:4px}',
    '.dch{display:flex;align-items:center;gap:8px;margin-bottom:8px}.dch h3{flex:1;margin:0}.dch .ic{color:var(--accent)}',
    '.bdg{font-size:.72rem;font-weight:700;border-radius:999px;padding:3px 9px;background:var(--soft);color:var(--muted)}.bdg.ok{background:var(--good-bg);color:var(--good)}.bdg.warn{background:var(--warn-bg);color:var(--warn)}.bdg.crit{background:var(--crit-bg);color:var(--crit)}',
    '.hgrid{display:grid;gap:4px;align-items:center}.hd{font-size:.7rem;text-align:center;color:var(--muted);display:flex;flex-direction:column;line-height:1.1}.hd small{font-weight:700;color:var(--ink)}.hm{font-size:.74rem;color:var(--muted);padding-right:4px}',
    '.hc{height:26px;border-radius:6px;border:1.5px dashed color-mix(in srgb,var(--crit) 55%,transparent);background:transparent;cursor:pointer;padding:0}.hc.on{background:var(--accent);border:1.5px solid var(--accent)}',
    '.lgd{display:inline-block;width:12px;height:12px;border-radius:3px;border:1.5px dashed var(--crit);vertical-align:-2px;margin:0 2px 0 6px}.lgd.on{background:var(--accent);border:1.5px solid var(--accent)}.dh4{font-size:.85rem;margin:12px 0 4px}',
    '.hbs{display:flex;flex-direction:column;gap:5px}.hb{display:grid;grid-template-columns:minmax(0,38%) 1fr auto;gap:8px;align-items:center;font-size:.8rem}.hb[data-a]{cursor:pointer}.hl{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.hbar{position:relative;height:14px;background:color-mix(in srgb,var(--line) 55%,transparent);border-radius:4px;overflow:visible;display:flex}.hbar i{display:block;height:100%;background:var(--accent);border-radius:0 4px 4px 0}.hbar em{position:absolute;top:-3px;bottom:-3px;width:2px;background:var(--ink);opacity:.6}',
    '.hb b{font-variant-numeric:tabular-nums;font-size:.76rem;min-width:44px;text-align:right}.hbar.st{overflow:hidden;border-radius:4px}.hbar.st i{border-radius:0;color:#fff;font-size:.62rem;font-style:normal;font-weight:700;text-align:center;line-height:14px;border-right:2px solid var(--surface)}.hbar.st i:last-child{border-right:0}.sb2{grid-template-columns:minmax(0,38%) 1fr}',
    '.leg{display:flex;flex-wrap:wrap;gap:10px;font-size:.75rem;margin-bottom:6px}.leg i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:4px;vertical-align:-1px}',
    '.alert{display:flex;gap:8px;align-items:center;background:var(--warn-bg);color:var(--ink);border-radius:12px;padding:10px;margin-top:10px;font-size:.84rem}.alert .ic{color:var(--warn);flex:none}.alert span{flex:1}',
    '.stk{display:flex;flex-direction:column;gap:8px}.sk .skt{display:flex;justify-content:space-between;gap:8px;font-size:.84rem}.sk .skt span{color:var(--crit);font-weight:600}.sk .pbar{margin:4px 0 2px;height:8px}.sk small{color:var(--muted);font-size:.72rem}',
    '.cfl{display:flex;flex-direction:column;gap:6px}.cfr{display:flex;align-items:center;gap:10px;text-align:left;font:inherit;background:transparent;border:1px solid var(--line);border-radius:12px;padding:8px 10px;color:var(--ink);cursor:pointer}.cfr>span:nth-child(2){flex:1;display:flex;flex-direction:column}.cfr small{color:var(--muted);font-size:.74rem}',
    '.cfi{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--warn-bg);color:var(--warn);font-weight:800;flex:none}.cfr.ok .cfi{background:var(--good-bg);color:var(--good)}',
    '.acts{display:flex;flex-direction:column}.act{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px solid var(--line);font-size:.84rem}.act small{color:var(--muted);white-space:nowrap}.news{margin-top:8px;font-size:.84rem}.news summary{cursor:pointer;font-weight:600}.news ul{margin:6px 0 0 18px;padding:0}',
    '.hsg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.hs{font:inherit;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:14px 6px;color:var(--ink);cursor:pointer;font-size:.8rem;font-weight:600}.hs .ic{color:var(--accent);width:26px;height:26px}',
    '.dh2{font-size:1rem;margin:4px 0 6px}.hscroll{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px}.hscroll .chip{white-space:nowrap}.hbk .btn{flex:1}.ringb{background:none;border:0;padding:0;font:inherit;color:inherit;cursor:pointer;text-align:inherit}.ringb .ring{height:100%}',
    '.anag{display:grid;grid-template-columns:1fr;gap:12px}@media (min-width:760px){.anag{grid-template-columns:1fr 1fr}#screen.wrap:has(.anag){max-width:1100px}}',
    '.anap{margin:0;min-width:0}.anah{display:flex;gap:8px;align-items:center}.anah .sel{flex:1;min-width:0}.anan{width:26px;height:26px;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;font-weight:800;flex:none}',
    '.anaf{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}.anaf .sel{flex:1;min-width:120px;font-size:.84rem;padding:6px}.anat{font-size:.95rem;margin:8px 0 0}',
    '.chart .cb{fill:var(--accent)}.chart .sp{fill:var(--accent);stroke:var(--surface);stroke-width:2;cursor:pointer}.chart .sp:hover{r:6}',
    '@media (max-width:420px){.rings{grid-template-columns:repeat(2,minmax(0,1fr))}.rtab{font-size:.78rem}.rtab th,.rtab td{padding:5px 3px}}'
  ].join('\n');
  document.head.appendChild(css);
})();
