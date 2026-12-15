/* ===== App 4.0 — Diário por pessoa (no lugar do FatSecret) =====
   - Pessoa escolhida no topo, em todas as telas. Fica só neste aparelho (chave "rcp.pessoa", fora do Espelho), para o celular do Julio abrir no Julio e o da Raquel na Raquel.
   - Calendário › Registro = diário do dia da pessoa: Mês (calendário que abre), semana de domingo a sábado, refeições com gramas de cada um, água, calorias queimadas e resumo.
   - Refeições editáveis (renomear, criar, apagar) só no dia, nos próximos 5 ou 7 dias, ou sempre: D.mealcfg = { perm: [{id, n}], days: { 'aaaa-mm-dd': [{id, n}] } }.
     As 4 refeições de sempre usam o nome antigo como id (é o que o calendário e a Projeção gravam em e.k); refeição nova ganha id 'm_…'.
   - Exercícios e sono: D.ex['pid|data'] = { items: [{ id, t, n, min, km, kcal }], sleep: minutos }. Modelos editáveis em D.extpl.
   - Bioimpedância: p.bio = [{ d, peso, gord, magra, musc, tmb, idade, alt, sexo }] (a mais recente até a data vale) e o arquivo em localStorage "receitas.bio.<pid>".
   - 5º botão da barra: Diário do mês (kcal ingeridas e queimadas por dia, média e total). */
(function () {
  const SELK = 'rcp.pessoa';
  const MSHORT = { 'Café da manhã': 'Café da manhã', 'Almoço': 'Almoço', 'Janta': 'Janta', 'Lanches/Outros': 'Lanches/Outros' };
  const MICON = { 'Café da manhã': '#FBB800', 'Almoço': '#00AEEF', 'Janta': '#F99468', 'Lanches/Outros': '#9B5FC0' };
  const CP = '#c2410c', CC = '#3fa9cf', CG = '#c99a12';
  const pct = (a, b) => (b > 0 ? a / b * 100 : 0);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  Object.assign(IC, {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    run: '<circle cx="14" cy="4.5" r="1.8"/><path d="M6 21l3.5-6 3 2.5V22M9.5 15l1.5-5.5 4 2.5 3.5-.5M11 9.5L8 10.5 6.5 13"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    drop: '<path d="M12 3c3.5 4.5 6 7.8 6 11a6 6 0 0 1-12 0c0-3.2 2.5-6.5 6-11z"/>',
    diary: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 3v18M11 8h6M11 12h6M11 16h4"/>',
    fork: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 21V3c-2 1.5-3 4-3 7h3"/>',
    chevu: '<path d="M6 15l6-6 6 6"/>',
    file: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6"/>'
  });

  /* ---------- pessoa escolhida ---------- */
  function selId() { try { return localStorage.getItem(SELK) || ''; } catch (e) { return ''; } }
  window.selP = function () { const ps = D.people || []; return ps.find(p => p.id === selId()) || ps[0] || null; };
  function setSel(id) { try { localStorage.setItem(SELK, id); } catch (e) {} U.mp = id; }
  ACT.pessel = function () { setOv({ k: 'pessel' }); };
  ACT.pesset = function (b) { setSel(b.dataset.id); U.ov = null; rerender(); toast('Mostrando ' + (selP() || {}).name + '.'); };
  curPerson = function () { return selP(); };

  /* ---------- semana de domingo a sábado ---------- */
  const wkStart = d => addDays(d, -fromIso(d).getDay());

  /* ---------- refeições do dia ---------- */
  function MC() { if (!D.mealcfg || typeof D.mealcfg !== 'object') D.mealcfg = {}; return D.mealcfg; }
  function permMeals() { const c = D.mealcfg; return c && Array.isArray(c.perm) && c.perm.length ? c.perm : MEALS.map(m => ({ id: m, n: MSHORT[m] })); }
  function mealsFor(d) { const c = D.mealcfg; return c && c.days && Array.isArray(c.days[d]) ? c.days[d] : permMeals(); }
  window.mealsFor = mealsFor;
  const mName = (d, id) => { const m = mealsFor(d).find(x => x.id === id); return m ? m.n : id === 'Lanches/Outros' ? 'Lanches/Outros' : id; };
  const mCol = (id, i) => MICON[id] || ['#2a9d8f', '#e76f51', '#8ab17d', '#577590'][i % 4];

  /* ---------- nutrição do que a pessoa comeu ---------- */
  const NK = ['kcal', 'prot', 'carb', 'fat'];
  function itNut(it) { const f = (it.g || 0) / 100, n = it.n || {}, o = {}; ['kcal', 'prot', 'carb', 'fat', 'fiber', 'sat', 'na', 'addsugar', 'ca', 'fe', 'k'].forEach(k => { o[k] = (n[k] || 0) * f; }); return o; }
  function sumN(list) { const o = { kcal: 0, prot: 0, carb: 0, fat: 0, fiber: 0, sat: 0, na: 0, addsugar: 0, ca: 0, fe: 0, k: 0 }; list.forEach(x => Object.keys(o).forEach(k => { o[k] += x[k] || 0; })); return o; }
  function hideK(m, id) { return m + '|' + id; }
  /* linhas de uma refeição: o que foi planejado no calendário (gramas a preencher) + o que a pessoa registrou */
  /* v4.6.1: cada item salvo é uma linha própria (e.iid), mesmo com a mesma receita duas vezes; e.who = só algumas pessoas */
  const rkE = e => (e.iid ? e.id + '~' + e.iid : e.id), rkI = it => (it.iid ? it.rid + '~' + it.iid : it.rid);
  const forP = (e, p) => !e.who || !e.who.length || e.who.indexOf(p.id) >= 0;
  function mealRows(p, d, mid) {
    const L = logOf(p.id, d), items = L ? L.items : [], hide = (L && L.hide) || [], seen = {}, zs = [];
    calOf(d).forEach(e => { if (e.k !== mid || e.id === '_s' || !forP(e, p)) return; const rk = rkE(e); if (hide.indexOf(hideK(mid, rk)) >= 0 || seen[rk]) return; seen[rk] = 1; zs.push({ rk, id: e.id, e }); });
    items.forEach(it => { if (it.k !== mid) return; const rk = rkI(it); if (seen[rk]) return; seen[rk] = 1; zs.push({ rk, id: it.rid }); });
    return zs.map(z => { const r = R(z.id); if (!r) return null; const it = items.find(x => x.k === mid && rkI(x) === z.rk);
      return { id: z.rk, rid: z.id, r, it, g: it ? it.g : 0, n: it ? itNut(it) : itNut({ g: 0 }), planned: !!z.e, e: z.e }; }).filter(Boolean);
  }
  /* nutrição por 100 g do item como foi salvo (variação, opções e quantidade dele), não do estado da receita aberta */
  function entrySnap(e, r) {
    const keep = S[r.id]; delete S[r.id];
    try {
      const st = stateOf(r), v = e.v;
      if (v && r.variants && v !== st.v && r.variants.some(z => z.id === v)) { st.v = v; st.amount = E(r, st).amount.def; applyVariantOpts(r, st); }
      if (e.a) st.amount = e.a; applyEntryOpts(st, e.o);
      if (!e.o) return snap(r);
      const c = r.compute(st), mx = mixOf(r, st, c), n = mixNutri(mx.comps, mx.cookedG), o = {};
      SNAPK.forEach(k => { o[k] = Math.round((n[k] || 0) * 100) / 100; }); return o;
    } catch (err) { return snap(r); } finally { if (keep) S[r.id] = keep; else delete S[r.id]; }
  }
  window.ENTRY_SNAP = entrySnap;
  function dayIn(p, d) { const L = logOf(p.id, d); return sumN(((L && L.items) || []).filter(it => it.g > 0).map(itNut)); }
  window.dayIn = dayIn;

  /* ---------- registro: gravar gramas, trocar, excluir ---------- */
  function setG(p, d, k, rk, g) {
    const rid = String(rk).split('~')[0], iid = String(rk).split('~')[1], L = logOf(p.id, d, true), r = R(rid); let it = L.items.find(x => x.k === k && rkI(x) === rk);
    if (!it) { const e = calOf(d).find(x => x.k === k && rkE(x) === rk); it = { k, rid, g: 0, n: e ? entrySnap(e, r) : snap(r) }; if (iid) it.iid = iid; L.items.push(it); }
    it.g = g; return it;
  }
  setItem = function (k, rid, g) { const p = selP(); return setG(p, U.sel || todayIso(), k, rid, g); };
  function dropIt(p, d, m, id) {
    const L = logOf(p.id, d, true), it = L.items.find(x => x.k === m && rkI(x) === id);
    L.items = L.items.filter(x => !(x.k === m && rkI(x) === id));
    if (calOf(d).some(e => e.k === m && rkE(e) === id)) { L.hide = L.hide || []; if (L.hide.indexOf(hideK(m, id)) < 0) L.hide.push(hideK(m, id)); }
    return it;
  }
  let dirty = false;
  INP.dg = function (t) {
    const p = selP(); if (!p) return; const g = Math.max(0, Math.min(5000, parseFloat(String(t.value).replace(',', '.')) || 0));
    setG(p, U.sel, t.dataset.k, t.dataset.id, g); save(); dirty = true;
    const row = t.closest('.dit'), it = (logOf(p.id, U.sel) || { items: [] }).items.find(x => x.k === t.dataset.k && rkI(x) === t.dataset.id);
    const ds = $('.dsum'); if (ds) ds.innerHTML = dsumIn(dayIn(p, U.sel), p.goal.kcal || 0);
    if (row && it) { const n = itNut(it); const s = row.querySelector('.dik'); if (s) s.textContent = nf0.format(n.kcal); const m = row.querySelector('.dim'); if (m) m.innerHTML = macroCells(n, p); }
  };
  document.addEventListener('focusout', e => { if (dirty && e.target && e.target.dataset && e.target.dataset.i === 'dg') { dirty = false; setTimeout(() => { if (!(document.activeElement && document.activeElement.dataset && document.activeElement.dataset.i === 'dg')) rerender(); }, 50); } });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target && e.target.dataset && e.target.dataset.i === 'dg') e.target.blur(); });
  ACT.openE = function (b) {
    const d = U.sel || todayIso(), rk = b.dataset.id, rid = rk.split('~')[0], e = calOf(d).find(x => x.k === b.dataset.k && rkE(x) === rk);
    if (e && window.OPEN_WITH) { OPEN_WITH(rid, e.v, { o: e.o || {}, a: e.a }); return; }
    ACT.open({ dataset: { id: rid, v: b.dataset.v || '' } });
  };
  ACT.xdel = function (b) { const p = selP(); if (!p) return; dropIt(p, U.sel, b.dataset.k, b.dataset.id); save(); rerender(); toast('Tirado do registro de ' + p.name + '.'); };
  ACT.xrec = function (b) {
    const o = U.ov, p = selP(); if (!p) return; const d = U.sel; let g = 0;
    if (o.old) { const it = dropIt(p, d, o.m, o.old); g = it ? it.g : 0; }
    const L = logOf(p.id, d, true); if (L.hide) L.hide = L.hide.filter(x => x !== hideK(o.m, b.dataset.id));
    let rk = b.dataset.id; if (L.items.some(x => x.k === o.m && x.rid === rk) || calOf(d).some(e => e.k === o.m && e.id === rk && forP(e, p))) rk = rk + '~' + newIid();
    setG(p, d, o.m, rk, g); save(); U.ov = null; rerender(); toast(o.old ? 'Trocado.' : 'Adicionado em ' + mName(d, o.m) + '.');
  };
  INP.water = function (t) { const p = selP(); if (!p) return; const L = logOf(p.id, U.sel, true); L.water = Math.max(0, Math.min(10000, Number(t.value) || 0)); save(); const b = $('#wbar'); if (b) b.style.width = clamp(pct(L.water, p.goal.agua || 2000), 0, 100) + '%'; };
  ACT.wadd = function (b) { const p = selP(); if (!p) return; const L = logOf(p.id, U.sel, true), v = Number(b.dataset.v); L.water = v ? (L.water || 0) + v : 0; save(); rerender(); };

  /* ---------- tela: Registro do dia (estilo diário) ---------- */
  function macroCells(n, p) { const kt = (p && p.goal && p.goal.kcal) || 0; return '<span>' + nf1.format(n.prot) + '</span><span>' + nf1.format(n.carb) + '</span><span>' + nf1.format(n.fat) + '</span><span>' + (kt ? nf0.format(pct(n.kcal, kt)) + '%' : '—') + '</span>'; }
  function donut(n) {
    const p = n.prot * 4, c = n.carb * 4, g = n.fat * 9, s = p + c + g; if (!(s > 0)) return '';
    const R0 = 30, C = 2 * Math.PI * R0; let off = 0;
    const seg = (v, col) => { const L = C * v / s; const h = '<circle cx="40" cy="40" r="' + R0 + '" fill="none" stroke="' + col + '" stroke-width="14" stroke-dasharray="' + Math.max(0, L - 1.5) + ' ' + C + '" stroke-dashoffset="' + (-off) + '" transform="rotate(-90 40 40)"/>'; off += L; return h; };
    return '<div class="dnut"><div class="leg col"><span><i style="background:' + CP + '"></i>Proteína: ' + nf0.format(p / s * 100) + '%</span><span><i style="background:' + CC + '"></i>Carboidrato: ' + nf0.format(c / s * 100) + '%</span><span><i style="background:' + CG + '"></i>Gordura: ' + nf0.format(g / s * 100) + '%</span></div>' +
      '<svg viewBox="0 0 80 80" role="img" aria-label="Divisão das calorias">' + seg(p, CP) + seg(c, CC) + seg(g, CG) + '</svg></div>';
  }
  function dsumIn(tot, kt) { return '<div><small>Proteína</small><b>' + nf1.format(tot.prot) + '</b></div><div><small>Carboidrato</small><b>' + nf1.format(tot.carb) + '</b></div><div><small>Gordura</small><b>' + nf1.format(tot.fat) + '</b></div><div><small>Meta</small><b>' + (kt ? nf0.format(pct(tot.kcal, kt)) + '%' : '—') + '</b></div><div class="dk"><small>Calorias</small><b>' + nf0.format(tot.kcal) + '</b></div>'; }
  function weekStrip(p, d) {
    const s = wkStart(d), t = todayIso();
    return '<div class="wstrip">' + [0, 1, 2, 3, 4, 5, 6].map(i => { const x = addDays(s, i), L = logOf(p.id, x), has = !!(L && L.items.some(it => it.g > 0));
      return '<button type="button" class="wd' + (x === d ? ' cur' : '') + (has ? ' has' : '') + (x > t ? ' fut' : '') + '" data-a="dday" data-d="' + x + '" aria-label="' + esc(dlong(x)) + '"><i>' + (has ? ic('check', 'sm') : '') + '</i><span>' + DSEM[fromIso(x).getDay()].charAt(0).toUpperCase() + '</span></button>'; }).join('') + '</div>';
  }
  ACT.dday = function (b) { U.sel = b.dataset.d; rerender(); };
  ACT.dstep = function (b) { U.sel = addDays(U.sel || todayIso(), +b.dataset.d); rerender(); };
  ACT.dtoday = function () { U.sel = todayIso(); rerender(); };
  ACT.dmes = function () { U.regMes = !U.regMes; if (U.regMes) { const f = fromIso(U.sel || todayIso()); U.cm = { y: f.getFullYear(), m: f.getMonth() }; } rerender(); };
  ACT.dmtog = function (b) { U.mOpen = U.mOpen || {}; U.mOpen[b.dataset.k] = !(U.mOpen[b.dataset.k] !== false); rerender(); };
  const _cday = ACT.cday;
  ACT.cday = function (b) { const r = _cday.apply(this, arguments); if (NAV.tab === 'calendario' && NAV.cal === 'registro') { U.regMes = false; rerender(); } return r; };
  const _famReg = screenRegistro;
  function screenDiario() {
    if (!U.sel) U.sel = todayIso();
    const p = selP(), d = U.sel;
    if (!p) return famForm();
    const ms = mealsFor(d), tot = dayIn(p, d), kt = p.goal.kcal || 0, L = logOf(p.id, d), water = (L && L.water) || 0;
    let h = '<div class="dhead"><button type="button" class="cnav" data-a="dstep" data-d="-1" aria-label="Dia anterior">' + ic('left') + '</button><div class="dht"><b>' + (d === todayIso() ? 'Hoje · ' : '') + esc(dlong(d)) + '</b><span>' + esc(p.name) + '</span></div>' +
      '<button type="button" class="cnav" data-a="dstep" data-d="1" aria-label="Próximo dia">' + ic('right') + '</button></div>' +
      '<div class="dtools"><button type="button" class="btn sm' + (U.regMes ? ' pri' : '') + '" data-a="dmes">' + ic('cal', 'sm') + ' Mês ' + ic(U.regMes ? 'chevu' : 'down', 'sm') + '</button>' + (d !== todayIso() ? '<button type="button" class="btn sm" data-a="dtoday">Hoje</button>' : '') + '<button type="button" class="btn sm" data-a="medit2">' + ic('edit', 'sm') + ' Editar refeições</button></div>' +
      (U.regMes ? '<div class="card">' + calGrid('cday', { sel: d }) + '<p class="hint">Os pontos mostram as refeições salvas no calendário. Toque num dia para ir até ele.</p></div>' : '') +
      weekStrip(p, d) +
      '<div class="dsum">' + dsumIn(tot, kt) + '</div>';
    h += '<div class="dmlab"><span>Proteína</span><span>Carboi&shy;drato</span><span>Gordura</span><span>% meta</span></div>';
    const known = ms.map(m => m.id);
    const extra = []; ((L && L.items) || []).forEach(it => { if (known.indexOf(it.k) < 0 && extra.indexOf(it.k) < 0) extra.push(it.k); });
    calOf(d).forEach(e => { if (e.id !== '_s' && known.indexOf(e.k) < 0 && extra.indexOf(e.k) < 0 && MEALS.indexOf(e.k) >= 0) extra.push(e.k); });
    ms.concat(extra.map(k => ({ id: k, n: k + ' (fora da lista)' }))).forEach((m, i) => {
      const rows = mealRows(p, d, m.id), mt = sumN(rows.map(x => x.n)), open = !(U.mOpen && U.mOpen[m.id] === false);
      const kb = ' data-k="' + esc(m.id) + '"';
      h += '<section class="dmeal"><div class="dmh"><span class="mdot" style="background:' + mCol(m.id, i) + '"></span><b>' + esc(m.n) + '</b><span class="dmk">' + (mt.kcal ? '<b>' + nf0.format(mt.kcal) + '</b><small>kcal</small>' : '') + '</span>' +
        '<button type="button" class="iconb dadd" data-a="xadd"' + kb + ' aria-label="Adicionar em ' + esc(m.n) + '">' + ic('plus') + '</button></div>' +
        (rows.length ? '<button type="button" class="dmm" data-a="dmtog"' + kb + ' aria-expanded="' + open + '"><span class="dim">' + macroCells(mt, p) + '</span>' + ic(open ? 'chevu' : 'down', 'sm') + '</button>' : '');
      if (rows.length && open) h += rows.map(x => {
        const ib = ' data-k="' + esc(m.id) + '" data-id="' + x.id + '"';
        /* v4.5: linha 1 = nome, trocar e excluir; linha 2 = macros e % da meta, kcal e gramas */
        const gp = x.e && x.e.gp && x.e.gp[p.id] > 0 ? Math.round(x.e.gp[p.id]) : (x.e && x.e.sob && x.e.sob.pp > 0 ? Math.round(x.e.sob.pp) : 0);
        return '<div class="dit dit45"><div class="dit1"><button type="button" class="rlink" data-a="openE" data-k="' + esc(m.id) + '" data-id="' + esc(x.id) + '"' + (x.e && x.e.v ? ' data-v="' + esc(x.e.v) + '"' : '') + '>' + esc(x.e ? entryName(x.e, x.r) : x.r.title) + (x.e && x.e.who && x.e.who.length < (D.people || []).length ? ' <small class="pwho">só ' + esc(D.people.filter(q => x.e.who.indexOf(q.id) >= 0).map(q => q.name.split(' ')[0]).join(', ')) + '</small>' : '') + '</button>' +
          '<span class="xbtns"><button type="button" class="iconb sm" data-a="xswap"' + ib + ' aria-label="Trocar" title="Trocar">' + ic('swap', 'sm') + '</button><button type="button" class="iconb sm" data-a="xdel"' + ib + ' aria-label="Excluir" title="Excluir">' + ic('trash', 'sm') + '</button></span></div>' +
          '<div class="dit2"><div class="dim sm">' + macroCells(x.n, p) + '</div><span class="dik">' + nf0.format(x.n.kcal) + '</span><label class="dgin"><input type="number" inputmode="decimal" min="0" max="5000" step="5" placeholder="' + (gp || 0) + '" value="' + (x.g || '') + '" data-i="dg"' + ib + ' aria-label="Gramas de ' + esc(x.r.title) + ' que ' + esc(p.name) + ' comeu"><span>g</span></label></div>' +
          (x.planned && !x.g ? '<small class="dpl">planejado' + (gp ? ': ' + gp + ' g para ' + esc(p.name) + (x.e && x.e.sob ? (x.e.sob.lid ? ' (sobra do lote)' : ' (sobra)') : '') : '') + '</small>' : '') + '</div>';
      }).join('');
      h += '</section>';
    });
    /* água e calorias queimadas */
    const wg = p.goal.agua || 2000, bu = burnedDay(p, d);
    h += '<section class="dmeal"><div class="dmh">' + ic('drop', 'sm') + '<b>Água</b><span class="dmk"><b>' + nf0.format(water) + '</b><small>de ' + nf0.format(wg) + ' ml</small></span></div><div class="pbar"><i id="wbar" style="width:' + clamp(pct(water, wg), 0, 100) + '%"></i></div>' +
      '<div class="wrow2"><button type="button" class="btn sm" data-a="wadd" data-v="250">+250</button><button type="button" class="btn sm" data-a="wadd" data-v="500">+500</button><input class="ginp sm" type="number" inputmode="numeric" min="0" max="10000" step="50" value="' + (water || '') + '" data-i="water" aria-label="Água em ml"><button type="button" class="btn sm" data-a="wadd" data-v="0">Zerar</button></div></section>' +
      '<button type="button" class="dburn" data-a="exgo" data-d="' + d + '">' + ic('run') + '<b>Calorias queimadas</b><span>' + (bu ? nf0.format(bu.total) : '—') + '</span>' + ic('right', 'sm') + '</button>';
    /* resumo */
    const rem = kt - tot.kcal;
    h += '<section class="card dres"><h3>Resumo</h3><div class="dres1"><div><div class="dr"><span>Calorias restantes</span><b class="' + (rem < 0 ? 'red' : '') + '">' + nf0.format(rem) + '</b></div><div class="dr"><span>Calorias consumidas</span><b>' + nf0.format(tot.kcal) + '</b></div>' +
      '<div class="dr it"><span>' + nf0.format(pct(tot.kcal, kt)) + '% da meta de calorias</span><b>' + nf0.format(kt) + '</b></div>' + (bu ? '<div class="dr"><span>Saldo (consumidas − queimadas)</span><b>' + nf0.format(tot.kcal - bu.total) + '</b></div>' : '') + '</div>' +
      '<div class="grid100" aria-hidden="true">' + Array.from({ length: 100 }, (x, i) => '<i class="' + (((9 - Math.floor(i / 10)) * 10 + i % 10) < Math.round(clamp(pct(tot.kcal, kt), 0, 100)) ? 'on' : '') + '"></i>').join('') + '</div></div>' + donut(tot) +
      '<div class="dnl">' + [['Proteína', tot.prot, 'g', p.goal.prot], ['Carboidrato', tot.carb, 'g', p.goal.carb], ['Gordura', tot.fat, 'g', p.goal.fat], ['Gordura saturada', tot.sat, 'g'], ['Fibra', tot.fiber, 'g', p.goal.fiber], ['Açúcar adicionado', tot.addsugar, 'g'], ['Sódio', tot.na, 'mg'], ['Cálcio', tot.ca, 'mg'], ['Ferro', tot.fe, 'mg'], ['Potássio', tot.k, 'mg']].map(x => '<div class="dr"><span>' + x[0] + '</span><b>' + (x[2] === 'mg' ? nf0.format(x[1]) : nf1.format(x[1])) + ' ' + x[2] + (x[3] ? ' <small>de ' + nf0.format(x[3]) + '</small>' : '') + '</b></div>').join('') + '</div></section>';
    /* planejamento da família no dia (o calendário de antes) */
    const fam = _famReg.apply(this, arguments), i0 = fam.indexOf('<div class="card"><h3>');
    h += '<details class="card dfam"><summary>Calendário da família neste dia</summary>' + (i0 >= 0 ? fam.slice(i0) : fam) + '</details>';
    return h;
  }
  screenRegistro = screenDiario;

  /* ---------- editar refeições ---------- */
  ACT.medit2 = function () { setOv({ k: 'medit', list: mealsFor(U.sel).map(m => ({ id: m.id, n: m.n })), scope: 'dia' }); };
  ACT.mescope = function (b) { mread(); U.ov.scope = b.dataset.v; renderOv(); };
  function mread() { $$('#layer input[data-mi]').forEach(i => { const x = U.ov.list[+i.dataset.mi]; if (x) x.n = i.value; }); }
  ACT.meadd = function () { mread(); U.ov.list.push({ id: 'm_' + Date.now().toString(36), n: '' }); renderOv(); const ins = $$('#layer input[data-mi]'); if (ins.length) ins[ins.length - 1].focus(); };
  ACT.medel = function (b) { mread(); U.ov.list.splice(+b.dataset.v, 1); renderOv(); };
  ACT.memv = function (b) { mread(); const l = U.ov.list, i = +b.dataset.v, j = i + +b.dataset.d; if (j < 0 || j >= l.length) return; const t = l[i]; l[i] = l[j]; l[j] = t; renderOv(); };
  ACT.mereset = function () { U.ov.list = MEALS.map(m => ({ id: m, n: MSHORT[m] })); renderOv(); };
  ACT.mesave = function () {
    mread(); const o = U.ov, list = o.list.map(x => ({ id: x.id, n: String(x.n || '').trim().slice(0, 30) })).filter(x => x.n);
    if (!list.length) { toast('Deixe pelo menos uma refeição.'); return; }
    const c = MC(); c.days = c.days || {};
    const n = o.scope === 'dia' ? 1 : o.scope === '5' ? 5 : o.scope === '7' ? 7 : 0;
    const d0 = o.d || U.sel;
    if (n) for (let i = 0; i < n; i++) c.days[addDays(d0, i)] = list.map(x => Object.assign({}, x));
    else { c.perm = list; Object.keys(c.days).forEach(d => { if (d >= d0) delete c.days[d]; }); }
    save(); U.ov = null; rerender();
    try { v40Act('Refeições editadas (' + (n ? (n === 1 ? 'só ' + dlong(d0) : 'próximos ' + n + ' dias') : 'sempre') + ')'); } catch (e) {}
    toast('Refeições salvas.');
  };

  /* ---------- exercícios, sono e bioimpedância ---------- */
  const EXDEF = [
    { id: 'cam', n: 'Caminhada', f: 'mk', vel: 'walk' }, { id: 'corr', n: 'Corrida', f: 'mk', vel: 'run' }, { id: 'bike', n: 'Bicicleta', f: 'mk', vel: 'bike' },
    { id: 'musc', n: 'Musculação (moderada)', f: 'm', met: 3.5 }, { id: 'muscp', n: 'Musculação (pesada)', f: 'm', met: 6 }, { id: 'nat', n: 'Natação', f: 'm', met: 6 },
    { id: 'fut', n: 'Futebol', f: 'm', met: 7 }, { id: 'hiit', n: 'HIIT / funcional', f: 'm', met: 8 }, { id: 'yoga', n: 'Yoga / alongamento', f: 'm', met: 2.5 },
    { id: 'esc', n: 'Subir escada', f: 'm', met: 4 }, { id: 'casa', n: 'Tarefas de casa', f: 'm', met: 3 }, { id: 'kids', n: 'Brincar com as crianças', f: 'm', met: 3.5 }
  ];
  const VELN = { walk: 'Caminhada', run: 'Corrida', bike: 'Bicicleta' };
  function tpls() { return Array.isArray(D.extpl) && D.extpl.length ? D.extpl : EXDEF; }
  /* MET (Compêndio de Atividades Físicas) pela velocidade em km/h */
  function metVel(kind, kmh) {
    const T = kind === 'run' ? [[6.4, 6], [8, 8.3], [9.7, 9.8], [11.3, 11], [12.9, 11.8], [16, 14.5]] : kind === 'bike' ? [[12, 3.5], [16, 5.8], [19, 6.8], [22, 8], [25.5, 10], [30, 12]] : [[2.7, 2.3], [3.2, 2.8], [4, 3], [4.8, 3.5], [5.6, 4.3], [6.4, 5], [7.2, 7]];
    if (!(kmh > 0)) return T[Math.floor(T.length / 2)][1];
    if (kmh <= T[0][0]) return T[0][1]; if (kmh >= T[T.length - 1][0]) return T[T.length - 1][1];
    for (let i = 1; i < T.length; i++) if (kmh <= T[i][0]) { const a = T[i - 1], b = T[i]; return a[1] + (b[1] - a[1]) * (kmh - a[0]) / (b[0] - a[0]); }
    return 3.5;
  }
  function bioAt(p, d) { const l = (p.bio || []).filter(b => !d || b.d <= d).sort((a, b) => a.d < b.d ? 1 : -1); return l[0] || (p.bio || []).slice().sort((a, b) => a.d < b.d ? 1 : -1)[0] || null; }
  /* taxa metabólica basal: a do laudo; senão Katch-McArdle pela massa magra; senão Mifflin-St Jeor; senão 22 kcal por kg */
  function bmrOf(p, d) {
    const b = bioAt(p, d); if (!b) return null;
    if (b.tmb > 0) return { v: b.tmb, how: 'do laudo de bioimpedância' };
    let mm = b.magra > 0 ? b.magra : b.peso > 0 && b.gord > 0 ? b.peso * (1 - b.gord / 100) : 0;
    if (mm > 0) return { v: 370 + 21.6 * mm, how: 'pela massa magra (Katch-McArdle)' };
    if (b.peso > 0 && b.alt > 0 && b.idade > 0) return { v: 10 * b.peso + 6.25 * b.alt - 5 * b.idade + (b.sexo === 'F' ? -161 : 5), how: 'por peso, altura e idade (Mifflin)' };
    if (b.peso > 0) return { v: 22 * b.peso, how: 'estimada pelo peso' };
    return null;
  }
  const SLEEPF = 0.95, RESTF = 1.35; /* v41: acordado sem exercício = atividades leves da casa (1,35 × basal) */
  function exKcal(p, d, t, min, km) {
    const bm = bmrOf(p, d); if (!bm || !(min > 0)) return 0;
    const met = t.vel ? metVel(t.vel, km > 0 ? km / (min / 60) : 0) : (Number(t.met) || 3);
    return met * bm.v / 24 * (min / 60);
  }
  function exRec(p, d) { return (D.ex && D.ex[p.id + '|' + d]) || null; }
  function burnedDay(p, d, force) {
    const rec = exRec(p, d); if (!rec && !force) return null;
    const bm = bmrOf(p, d), items = (rec && rec.items) || [];
    /* v4.3: exercício salvo antes da bioimpedância ficava com 0 kcal; recalcula quando a taxa basal existe */
    if (bm) items.forEach(x => { if (!(x.kcal > 0) && x.t !== 'csv' && x.min > 0) { const t = tpls().find(y => y.id === x.t) || { met: 3 }; x.kcal = Math.round(exKcal(p, d, t, x.min, x.km)); } });
    const exM = items.reduce((s, x) => s + (x.min || 0), 0), exK = items.reduce((s, x) => s + (x.kcal || 0), 0);
    const sl = rec && rec.sleep != null ? rec.sleep : (p.sleepDef != null ? p.sleepDef : 480), rest = Math.max(0, 1440 - sl - exM);
    const bmm = bm ? bm.v / 1440 : 0;
    return { exK, exM, sl, rest, slK: sl * SLEEPF * bmm, restK: rest * RESTF * bmm, total: exK + (sl * SLEEPF + rest * RESTF) * bmm, bm, items };
  }
  window.burnedDay = burnedDay;
  const hm = m => { m = Math.round(m || 0); const h = Math.floor(m / 60), r = m % 60; return h ? h + ' h' + (r ? ' ' + r + ' min' : '') : r + ' min'; };
  function exData(p, d) { if (!D.ex || typeof D.ex !== 'object') D.ex = {}; const k = p.id + '|' + d; if (!D.ex[k]) D.ex[k] = { items: [], sleep: p.sleepDef != null ? p.sleepDef : 480 }; return D.ex[k]; }
  ACT.exgo = function (b) { U.exd = b.dataset.d || U.sel || todayIso(); nav({ page: 'exdia', rid: null, alvo: null }, true); };
  ACT.exstep = function (b) { U.exd = addDays(U.exd, +b.dataset.d); rerender(); };
  function pageEx() {
    const p = selP(); if (!p) return famForm();
    const d = U.exd || todayIso(), bu = burnedDay(p, d, true), rec = exRec(p, d), bm = bu.bm;
    let h = '<button type="button" class="back" data-a="back">← Voltar</button><div class="dhead"><button type="button" class="cnav" data-a="exstep" data-d="-1" aria-label="Dia anterior">' + ic('left') + '</button><div class="dht"><b>' + (d === todayIso() ? 'Hoje · ' : '') + esc(dlong(d)) + '</b><span>' + esc(p.name) + '</span></div><button type="button" class="cnav" data-a="exstep" data-d="1" aria-label="Próximo dia">' + ic('right') + '</button></div>';
    if (!bm) h += '<div class="alert">' + ic('bell', 'sm') + '<span>Para calcular as calorias, preencha a bioimpedância de <b>' + esc(p.name) + '</b> (peso e massa magra ou a taxa metabólica basal).</span><button type="button" class="btn sm" data-a="biogo">Bioimpedância</button></div>';
    h += '<div class="dsum ex"><div class="dk"><small>Calorias queimadas</small><b>' + (rec ? nf0.format(bu.total) : '—') + '</b></div></div>';
    h += '<section class="dmeal"><div class="dmh">' + ic('run', 'sm') + '<b>Exercício</b><span class="dmk"><b>' + nf0.format(bu.exK) + '</b><small>' + hm(bu.exM) + '</small></span><button type="button" class="iconb dadd" data-a="exadd" aria-label="Adicionar exercício">' + ic('plus') + '</button></div>' +
      (bu.items.length ? bu.items.map((x, i) => '<div class="dit"><div class="dit1"><b>' + esc(x.n) + '</b><span class="dik">' + nf0.format(x.kcal) + '</span></div><div class="dit2"><small>' + hm(x.min) + (x.km ? ' · ' + nf1.format(x.km) + ' km (' + nf1.format(x.km / (x.min / 60)) + ' km/h)' : '') + '</small><span class="xbtns"><button type="button" class="iconb sm" data-a="exedit" data-v="' + i + '" aria-label="Editar">' + ic('edit', 'sm') + '</button><button type="button" class="iconb sm" data-a="exdel" data-v="' + i + '" aria-label="Excluir">' + ic('trash', 'sm') + '</button></span></div></div>').join('') : '<p class="empty">Nenhum exercício neste dia.</p>') + '</section>';
    h += '<section class="dmeal"><div class="dmh">' + ic('moon', 'sm') + '<b>Sono e descanso</b><span class="dmk"><b>' + nf0.format(bu.slK + bu.restK) + '</b><small>' + hm(bu.sl + bu.rest) + '</small></span></div>' +
      '<div class="dit"><div class="dit1"><b>Dormindo</b><span class="dik">' + nf0.format(bu.slK) + '</span></div><div class="dit2"><span class="hmin"><input class="ginp sm" type="number" inputmode="numeric" min="0" max="24" step="1" value="' + Math.floor(bu.sl / 60) + '" data-i="exsleep" data-u="h" aria-label="Horas de sono"><span>h</span><input class="ginp sm" type="number" inputmode="numeric" min="0" max="59" step="1" value="' + Math.round(bu.sl % 60) + '" data-i="exsleep" data-u="m" aria-label="Minutos de sono"><span>min</span></span><small>de sono</small></div></div>' +
      '<div class="dit"><div class="dit1"><b>Descansando e rotina leve</b><span class="dik">' + nf0.format(bu.restK) + '</span></div><div class="dit2"><small>' + hm(bu.rest) + ' (o resto do dia)</small></div></div></section>';
    h += '<div class="btnrow"><button type="button" class="btn pri" data-a="exsave">' + ic('check', 'sm') + ' Salvar o dia</button><button type="button" class="btn" data-a="exdef">Usar este sono como padrão</button><button type="button" class="btn" data-a="extpl">Modelos de exercício</button></div>';
    h += '<p class="hint">' + (bm ? 'Taxa metabólica basal de ' + esc(p.name) + ': <b>' + nf0.format(bm.v) + ' kcal/dia</b>, ' + bm.how + '. ' : '') + 'Exercício = MET da atividade × taxa basal por hora × horas (MET do Compêndio de Atividades Físicas; caminhada, corrida e bicicleta pela velocidade). Sono conta 0,95 e o resto do dia 1,35 da taxa basal (acordado, atividades leves da casa). As 24 horas somam o gasto do dia.</p>';
    return h;
  }
  INP.exsleep = function (t) { const p = selP(); if (!p) return; const box = t.closest('.hmin'), hh = box ? box.querySelector('[data-u="h"]') : t, mm = box ? box.querySelector('[data-u="m"]') : null; const h = parseFloat(String(hh.value).replace(',', '.')) || 0, m = mm ? (parseFloat(String(mm.value).replace(',', '.')) || 0) : 0; const v = h * 60 + m; if (!(v >= 0 && v <= 1440)) return; exData(p, U.exd).sleep = Math.round(v); save(); };
  document.addEventListener('focusout', e => { if (e.target && e.target.dataset && e.target.dataset.i === 'exsleep') rerender(); });
  ACT.exsave = function () { const p = selP(); if (!p) return; exData(p, U.exd); save(); rerender(); toast('Dia salvo para ' + p.name + '.'); };
  ACT.exdef = function () { const p = selP(); if (!p) return; const r = exData(p, U.exd); p.sleepDef = r.sleep; save(); rerender(); toast('Padrão de sono de ' + p.name + ': ' + hm(r.sleep) + '.'); };
  ACT.exdel = function (b) { const p = selP(); const r = exData(p, U.exd); r.items.splice(+b.dataset.v, 1); save(); rerender(); };
  ACT.exadd = function () { setOv({ k: 'exadd', step: 'tpl' }); };
  ACT.exedit = function (b) { const p = selP(), x = exData(p, U.exd).items[+b.dataset.v]; const t = tpls().find(y => y.id === x.t) || { id: x.t, n: x.n, f: x.km ? 'mk' : 'm', met: 3 }; setOv({ k: 'exadd', step: 'form', t: t.id, tt: t, idx: +b.dataset.v, min: x.min, km: x.km || '' }); };
  ACT.expick = function (b) { const t = tpls().find(y => y.id === b.dataset.v); setOv({ k: 'exadd', step: 'form', t: t.id, tt: t, min: 30, km: '' }); };
  function exPrev() { const o = U.ov, p = selP(); const min = parseFloat(String(($('#exmin') || {}).value || o.min).replace(',', '.')) || 0, km = parseFloat(String(($('#exkm') || {}).value || o.km || '').replace(',', '.')) || 0; o.min = min; o.km = km; return { min, km, kcal: exKcal(p, U.exd, o.tt, min, km) }; }
  INP.exf = function () { const x = exPrev(), el = $('#exprev'); if (el) el.textContent = nf0.format(x.kcal) + ' kcal' + (U.ov.tt.vel && x.km > 0 && x.min > 0 ? ' · ' + nf1.format(x.km / (x.min / 60)) + ' km/h' : ''); };
  ACT.exok = function () { const o = U.ov, p = selP(), x = exPrev(); if (!(x.min > 0)) { toast('Digite o tempo.'); return; } const r = exData(p, U.exd), it = { id: 'e' + Date.now().toString(36), t: o.tt.id, n: o.tt.n, min: x.min, km: o.tt.f === 'mk' ? x.km : 0, kcal: Math.round(x.kcal) };
    if (o.idx != null) r.items[o.idx] = it; else r.items.push(it); save(); U.ov = null; rerender(); try { v40Act(p.name + ': ' + it.n + ' (' + hm(it.min) + ', ' + it.kcal + ' kcal)'); } catch (e) {} };
  /* modelos */
  ACT.extpl = function () { setOv({ k: 'extpl', list: JSON.parse(JSON.stringify(tpls())) }); };
  function tread() { $$('#layer [data-tf]').forEach(i => { const x = U.ov.list[+i.dataset.ti]; if (!x) return; const f = i.dataset.tf; x[f] = f === 'met' ? parseFloat(String(i.value).replace(',', '.')) || 0 : i.value; if (f === 'vel') { x.f = i.value ? 'mk' : 'm'; if (!i.value) delete x.vel; } }); }
  ACT.exta = function () { tread(); U.ov.list.push({ id: 't' + Date.now().toString(36), n: '', f: 'm', met: 4 }); renderOv(); };
  ACT.extd = function (b) { tread(); U.ov.list.splice(+b.dataset.v, 1); renderOv(); };
  ACT.exts = function () { tread(); const l = U.ov.list.filter(x => String(x.n || '').trim()).map(x => Object.assign(x, { n: String(x.n).trim() })); D.extpl = l; save(); U.ov = null; rerender(); toast('Modelos salvos.'); };
  ACT.extr = function () { U.ov.list = JSON.parse(JSON.stringify(EXDEF)); renderOv(); };

  /* bioimpedância (dentro de Configurações do aplicativo) */
  ACT.biogo = function () { nav({ page: 'bio', rid: null, alvo: null }, true); };
  const BIOF = [['d', 'Data do exame', 'date'], ['peso', 'Peso (kg)', 'n'], ['gord', 'Gordura corporal (%)', 'n'], ['magra', 'Massa magra (kg)', 'n'], ['musc', 'Massa muscular esquelética (kg)', 'n'], ['tmb', 'Taxa metabólica basal (kcal/dia)', 'n'], ['agua', 'Água corporal (%)', 'n'], ['visc', 'Gordura visceral (nível)', 'n'], ['idade', 'Idade (anos)', 'n'], ['alt', 'Altura (cm)', 'n']];
  function bioFile(pid) { try { return JSON.parse(localStorage.getItem('receitas.bio.' + pid) || 'null'); } catch (e) { return null; } }
  function pageBio() {
    const p = selP(); if (!p) return famForm();
    const b = bioAt(p, null) || {}, f = bioFile(p.id), bm = bmrOf(p, todayIso()), hist = (p.bio || []).slice().sort((x, y) => x.d < y.d ? 1 : -1);
    return '<button type="button" class="back" data-a="back">← Voltar</button><h2>Bioimpedância · ' + esc(p.name) + '</h2>' +
      '<p class="hint">Vale para quem está escolhido no topo. Os exercícios usam a medida mais recente até o dia do exercício. Para trocar de pessoa, toque no nome lá em cima.</p>' +
      '<section class="card"><h3>Arquivo do exame</h3>' + (f ? '<p>' + ic('file', 'sm') + ' <b>' + esc(f.name) + '</b> <small class="hint">(' + dmy(f.at) + ')</small></p>' + (/^data:image/.test(f.data) ? '<img class="bioimg" src="' + f.data + '" alt="Exame de bioimpedância">' : '') : '<p class="hint">Nenhum arquivo ainda.</p>') +
      '<div class="btnrow"><label class="btn' + (f ? '' : ' pri') + '">' + ic('up', 'sm') + ' Subir PDF ou foto<input type="file" accept="application/pdf,image/*" data-i="biofile" hidden></label>' + (f ? '<button type="button" class="btn" data-a="bioopen">Abrir</button><button type="button" class="btn" data-a="biodel">Tirar arquivo</button>' : '') + '</div>' +
      '<p class="hint">O app guarda o arquivo, mas não consegue ler os números sozinho. Digite abaixo os valores do laudo (ou mande o arquivo para o Claude no projeto, que ele preenche).</p></section>' +
      '<section class="card"><h3>' + (b.d ? 'Nova medida (a última foi em ' + dlong(b.d) + ')' : 'Valores do exame') + '</h3>' + BIOF.map(x => '<label class="lab" for="bio-' + x[0] + '">' + x[1] + '</label><input id="bio-' + x[0] + '" class="inp" type="' + (x[2] === 'date' ? 'date' : 'text') + '"' + (x[2] === 'n' ? ' inputmode="decimal"' : '') + ' value="' + esc(x[0] === 'd' ? todayIso() : b[x[0]] != null ? String(b[x[0]]).replace('.', ',') : '') + '">').join('') +
      '<label class="lab">Sexo</label><div class="seg mini"><button type="button" data-a="biosx" data-v="M" aria-pressed="' + ((U.biosx || b.sexo || 'M') === 'M') + '">Masculino</button><button type="button" data-a="biosx" data-v="F" aria-pressed="' + ((U.biosx || b.sexo) === 'F') + '">Feminino</button></div>' +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="biosave">Salvar medida</button></div>' +
      (bm ? '<p class="hint">Taxa basal usada hoje: <b>' + nf0.format(bm.v) + ' kcal/dia</b>, ' + bm.how + '.</p>' : '') + '</section>' +
      (hist.length ? '<section class="card"><h3>Histórico</h3><div class="table-wrap"><table class="rtab"><thead><tr><th>Data</th><th class="q">Peso</th><th class="q">Gord. %</th><th class="q">Magra</th><th class="q">TMB</th><th></th></tr></thead><tbody>' +
        hist.map((x, i) => '<tr><td>' + dmy(x.d) + '/' + x.d.slice(2, 4) + '</td><td class="q">' + (x.peso ? nf1.format(x.peso) : '—') + '</td><td class="q">' + (x.gord ? nf1.format(x.gord) : '—') + '</td><td class="q">' + (x.magra ? nf1.format(x.magra) : '—') + '</td><td class="q">' + (x.tmb ? nf0.format(x.tmb) : '—') + '</td><td><button type="button" class="iconb sm" data-a="biodelm" data-v="' + esc(x.d) + '" aria-label="Apagar medida">' + ic('trash', 'sm') + '</button></td></tr>').join('') + '</tbody></table></div></section>' : '');
  }
  ACT.biosx = function (b) { U.biosx = b.dataset.v; $$('[data-a="biosx"]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); };
  ACT.biosave = function () {
    const p = selP(), o = {}; BIOF.forEach(x => { const v = ($('#bio-' + x[0]) || {}).value || ''; if (x[2] === 'date') o.d = v || todayIso(); else { const n = parseFloat(String(v).replace(/\./g, '').replace(',', '.')); if (n > 0) o[x[0]] = n; } });
    if (o.alt && o.alt < 3) o.alt *= 100; o.sexo = U.biosx || (bioAt(p, null) || {}).sexo || 'M';
    if (!o.peso && !o.tmb && !o.magra) { toast('Preencha pelo menos o peso, a massa magra ou a taxa basal.'); return; }
    p.bio = (p.bio || []).filter(x => x.d !== o.d).concat([o]); save(); rerender(); try { v40Act('Bioimpedância de ' + p.name + ' (' + dmy(o.d) + ')'); } catch (e) {} toast('Medida salva.');
  };
  ACT.biodelm = function (b) { const p = selP(); p.bio = (p.bio || []).filter(x => x.d !== b.dataset.v); save(); rerender(); };
  ACT.biodel = function () { const p = selP(); localStorage.removeItem('receitas.bio.' + p.id); rerender(); };
  ACT.bioopen = function () { const f = bioFile(selP().id); if (!f) return; const w = window.open(); if (w) { if (/^data:application\/pdf/.test(f.data)) w.document.write('<iframe src="' + f.data + '" style="border:0;width:100%;height:100vh"></iframe>'); else w.document.write('<img src="' + f.data + '" style="max-width:100%">'); } };
  INP.biofile = function (t, e) {
    if (e && e.type !== 'change') return; const fl = t.files && t.files[0]; if (!fl) return; const p = selP();
    const done = data => { try { localStorage.setItem('receitas.bio.' + p.id, JSON.stringify({ name: fl.name, at: todayIso(), data })); rerender(); toast('Arquivo guardado.'); } catch (err) { toast('Arquivo grande demais para guardar no app. Tente uma foto.'); } };
    if (/^image\//.test(fl.type)) {
      const img = new Image(), url = URL.createObjectURL(fl);
      img.onload = () => { const s = Math.min(1, 1400 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); done(c.toDataURL('image/jpeg', 0.75)); };
      img.src = url;
    } else { if (fl.size > 1.5e6) { toast('PDF acima de 1,5 MB: mande uma foto do laudo.'); return; } const r = new FileReader(); r.onload = () => done(r.result); r.readAsDataURL(fl); }
  };

  /* ---------- 5º botão: Diário do mês ---------- */
  ACT.dmon = function (b) { const m = U.dm || { y: new Date().getFullYear(), m: new Date().getMonth() }; let mm = m.m + +b.dataset.d, y = m.y; if (mm < 0) { mm = 11; y--; } if (mm > 11) { mm = 0; y++; } U.dm = { y, m: mm }; rerender(); };
  ACT.dfood = function (b) { U.sel = b.dataset.d; U.regMes = false; nav({ tab: 'calendario', cal: 'registro', page: null, rid: null, alvo: null }, true); };
  function screenMes() {
    const p = selP(); if (!p) return famForm();
    const m = U.dm || (U.dm = { y: new Date().getFullYear(), m: new Date().getMonth() }), t = todayIso(), n = new Date(m.y, m.m + 1, 0).getDate();
    const last = m.y + '-' + pad(m.m + 1) + '-' + pad(n), endD = last < t ? n : t.slice(0, 7) === m.y + '-' + pad(m.m + 1) ? +t.slice(8) : 0;
    let sF = 0, nF = 0, sE = 0, nE = 0, rows = '';
    for (let i = endD; i >= 1; i--) {
      const d = m.y + '-' + pad(m.m + 1) + '-' + pad(i), fi = dayIn(p, d), bu = burnedDay(p, d), dow = DSEM[fromIso(d).getDay()];
      if (fi.kcal > 0) { sF += fi.kcal; nF++; } if (bu) { sE += bu.total; nE++; }
      rows += '<div class="mr' + (fromIso(d).getDay() === 0 ? ' sun' : '') + '"><div class="mrd"><b>' + i + '</b><span>' + dow + '</span></div>' +
        '<button type="button" class="mrc" data-a="dfood" data-d="' + d + '">' + ic('fork', 'sm') + (fi.kcal > 0 ? '<b>' + nf0.format(fi.kcal) + '</b>' : ic('plus', 'sm')) + '</button>' +
        '<button type="button" class="mrc" data-a="exgo" data-d="' + d + '">' + ic('run', 'sm') + (bu ? '<b>' + nf0.format(bu.total) + '</b>' : ic('plus', 'sm')) + '</button></div>';
    }
    const kt = p.goal.kcal || 0;
    return '<div class="calh"><button type="button" class="cnav" data-a="dmon" data-d="-1" aria-label="Mês anterior">' + ic('left') + '</button><b>' + MESES[m.m] + ' ' + m.y + ' · ' + esc(p.name) + '</b><button type="button" class="cnav" data-a="dmon" data-d="1" aria-label="Próximo mês">' + ic('right') + '</button></div>' +
      '<div class="mr mh"><span></span><span>' + ic('fork', 'sm') + ' Ingeridas</span><span>' + ic('run', 'sm') + ' Queimadas</span></div>' +
      (rows || '<p class="empty">Este mês ainda não começou.</p>') +
      '<section class="card msum"><h3>Resumo do mês</h3><div class="mr mh"><span></span><span>Ingeridas</span><span>Queimadas</span></div>' +
      '<div class="mr"><div class="mrd"><b>Média</b></div><div class="mrv">' + (nF ? nf0.format(sF / nF) : '—') + (nF && kt ? '<small>' + nf0.format(pct(sF / nF, kt)) + '% da meta</small>' : '') + '</div><div class="mrv">' + (nE ? nf0.format(sE / nE) : '—') + '</div></div>' +
      '<div class="mr"><div class="mrd"><b>Total</b></div><div class="mrv">' + nf0.format(sF) + '<small>' + nF + (nF === 1 ? ' dia' : ' dias') + '</small></div><div class="mrv">' + nf0.format(sE) + '<small>' + nE + (nE === 1 ? ' dia' : ' dias') + '</small></div></div>' +
      (nF && nE ? '<div class="dr msal"><span>Saldo médio por dia (ingerida − queimada)</span><b class="' + (sF / nF - sE / nE > 0 ? 'red' : '') + '">' + nf0.format(sF / nF - sE / nE) + ' kcal</b></div>' : '') +
      '<p class="hint">Toque no garfo para abrir o registro do dia (o que ' + esc(p.name) + ' comeu) e no boneco para exercícios e sono.</p></section>';
  }

  /* ---------- instalação ---------- */
  TTL.outros = 'Diário'; TABS[4] = ['outros', 'diary', 'Diário'];
  PAGES.config = 'Configurações do aplicativo'; PAGES.exdia = 'Exercícios e sono'; PAGES.bio = 'Bioimpedância';
  screenOutros = screenMes;
  const _ph = pageHTML;
  pageHTML = function (p) {
    if (p === 'exdia') return pageEx();
    if (p === 'bio') return pageBio();
    if (p === 'config') {
      const sp = selP();
      return '<button type="button" class="back" data-a="back">← Início</button>' +
        '<section class="card"><h3>Dados</h3><div class="btnrow"><button type="button" class="btn" data-a="hgo" data-t="page" data-p="backup">' + ic('save', 'sm') + ' Fazer backup</button><button type="button" class="btn" data-a="hgo" data-t="page" data-p="restaurar">' + ic('up', 'sm') + ' Restaurar backup</button></div></section>' + pageConfig();
    }
    return _ph(p);
  };
  const _ovD = ovHTML;
  ovHTML = function () {
    const o = U.ov;
    if (o && o.k === 'pessel') {
      const s = selP();
      return sheet('Quem você está vendo?', (D.people || []).length ? '<div class="stack">' + D.people.map(p => '<button type="button" class="rrow' + (s && s.id === p.id ? ' on' : '') + '" data-a="pesset" data-id="' + p.id + '"><span class="rt">' + (s && s.id === p.id ? ic('check', 'sm') + ' ' : '') + esc(p.name) + '</span><span class="rs">' + nf0.format(p.goal.kcal || 0) + ' kcal · P ' + nf0.format(p.goal.prot || 0) + ' · C ' + nf0.format(p.goal.carb || 0) + ' · G ' + nf0.format(p.goal.fat || 0) + ' g</span></button>').join('') + '</div>' +
        '<p class="hint">O app inteiro passa a mostrar esta pessoa: Registro, Metas, Diário, exercícios e bioimpedância. A escolha fica só neste celular.</p><div class="btnrow"><button type="button" class="btn sm" data-a="hgo" data-t="members">Membros da família</button></div>' : famForm(), true);
    }
    if (o && o.k === 'medit') {
      const sc = (v, l) => '<button type="button" class="chip' + (o.scope === v ? ' on' : '') + '" data-a="mescope" data-v="' + v + '">' + l + '</button>';
      return sheet('Refeições', '<div class="stack">' + o.list.map((m, i) => '<div class="mer"><input class="inp" type="text" data-mi="' + i + '" value="' + esc(m.n) + '" placeholder="Nome da refeição" maxlength="30">' +
        '<button type="button" class="iconb sm" data-a="memv" data-v="' + i + '" data-d="-1" aria-label="Subir"' + (i ? '' : ' disabled') + '>' + ic('chevu', 'sm') + '</button><button type="button" class="iconb sm" data-a="memv" data-v="' + i + '" data-d="1" aria-label="Descer"' + (i < o.list.length - 1 ? '' : ' disabled') + '>' + ic('down', 'sm') + '</button>' +
        '<button type="button" class="iconb sm" data-a="medel" data-v="' + i + '" aria-label="Apagar">' + ic('trash', 'sm') + '</button></div>').join('') + '</div>' +
        '<div class="btnrow"><button type="button" class="btn sm" data-a="meadd">' + ic('plus', 'sm') + ' Nova refeição</button><button type="button" class="btn sm" data-a="mereset">Voltar às 4 de sempre</button></div>' +
        '<h4>Vale para</h4><div class="chips">' + sc('dia', 'Só ' + dlong(o.d || U.sel)) + sc('5', '5 dias a partir daí') + sc('7', '7 dias a partir daí') + sc('perm', 'Sempre (a partir deste dia)') + '</div>' +
        '<p class="hint">Café da manhã, Almoço, Janta e Lanches recebem o que foi salvo no calendário e na Projeção, mesmo renomeadas. Refeição nova serve para registrar o que cada um comeu (ex.: Pré-treino, Ceia).</p>' +
        '<div class="btnrow"><button type="button" class="btn pri" data-a="mesave">Salvar</button><button type="button" class="btn" data-a="ovx">Cancelar</button></div>');
    }
    if (o && o.k === 'exadd') {
      if (o.step === 'tpl') return sheet('Qual exercício?', '<div class="stack">' + tpls().map(t => '<button type="button" class="rrow" data-a="expick" data-v="' + esc(t.id) + '"><span class="rt">' + esc(t.n) + '</span><span class="rs">' + (t.vel ? 'tempo e distância · MET pela velocidade' : 'tempo · MET ' + nf1.format(t.met || 0)) + '</span></button>').join('') + '</div><div class="btnrow"><button type="button" class="btn sm" data-a="extpl">Criar ou editar modelos</button></div>');
      const t = o.tt, p = selP(), x = exKcal(p, U.exd, t, o.min, o.km);
      return sheet(t.n + ' · ' + (p ? p.name : ''), '<label class="lab" for="exmin">Tempo (minutos)</label><input id="exmin" class="inp" type="text" inputmode="decimal" data-i="exf" value="' + (o.min || '') + '">' +
        (t.f === 'mk' ? '<label class="lab" for="exkm">Distância (km)</label><input id="exkm" class="inp" type="text" inputmode="decimal" data-i="exf" value="' + (o.km ? String(o.km).replace('.', ',') : '') + '" placeholder="Opcional: sem distância usa ritmo médio">' : '') +
        '<div class="res" id="exprev">' + nf0.format(x) + ' kcal</div>' + (bmrOf(p, U.exd) ? '' : '<p class="hint">Sem bioimpedância desta pessoa, a conta dá zero.</p>') +
        '<div class="btnrow"><button type="button" class="btn pri" data-a="exok">Salvar</button><button type="button" class="btn" data-a="ovx">Cancelar</button></div>', true);
    }
    if (o && o.k === 'extpl') {
      return sheet('Modelos de exercício', '<p class="hint">Nome, e como calcular: um MET fixo (gasto em vezes a taxa basal) ou pela velocidade (pede tempo e distância).</p><div class="stack">' + o.list.map((t, i) => '<div class="tpr"><input class="inp" type="text" data-ti="' + i + '" data-tf="n" value="' + esc(t.n) + '" placeholder="Nome">' +
        '<select class="sel sm" data-ti="' + i + '" data-tf="vel"><option value="">MET fixo</option>' + Object.keys(VELN).map(k => '<option value="' + k + '"' + (t.vel === k ? ' selected' : '') + '>Velocidade: ' + VELN[k] + '</option>').join('') + '</select>' +
        '<input class="inp sm" type="text" inputmode="decimal" data-ti="' + i + '" data-tf="met" value="' + (t.met != null ? String(t.met).replace('.', ',') : '') + '" placeholder="MET" aria-label="MET">' +
        '<button type="button" class="iconb sm" data-a="extd" data-v="' + i + '" aria-label="Apagar">' + ic('trash', 'sm') + '</button></div>').join('') + '</div>' +
        '<div class="btnrow"><button type="button" class="btn sm" data-a="exta">' + ic('plus', 'sm') + ' Novo</button><button type="button" class="btn sm" data-a="extr">Voltar aos de fábrica</button></div><p class="hint">Referências de MET: caminhada leve 3, musculação 3,5 a 6, natação 6, futebol 7, HIIT 8.</p>' +
        '<div class="btnrow"><button type="button" class="btn pri" data-a="exts">Salvar modelos</button></div>');
    }
    return _ovD();
  };
  /* Registro no topo = diário do dia; Metas mostra a pessoa escolhida */
  ACT.alvo = function () { if (!(D.people || []).length) { setOv({ k: 'people' }); return; } U.sel = U.sel || todayIso(); nav({ tab: 'calendario', cal: 'registro', page: null, rid: null, alvo: null }, true); };
  const _mpick = ACT.mpick; ACT.mpick = function (b) { setSel(b.dataset.id); return _mpick.apply(this, arguments); };
  const _sm = screenMetas;
  screenMetas = function () { const s = selP(); if (s) U.mp = s.id; let h = _sm.apply(this, arguments); return h.replace(/<div class="chips" role="radiogroup" aria-label="Pessoa">[\s\S]*?<\/div>/, '<p class="hint">Metas de <b>' + esc(s ? s.name : '') + '</b>. Troque a pessoa no nome lá em cima.</p>').replace('Os registros vêm do alvo vermelho no topo, pessoa por pessoa.', 'Os registros vêm do botão Registro no topo (prancheta), da pessoa escolhida.'); };

  window.DIARIO = {
    late() {
      const _bs = buildShell;
      buildShell = function () { _bs.apply(this, arguments); const hb = $('#top .hbtns'); if (hb) hb.insertAdjacentHTML('afterbegin', '<button type="button" class="hpes" data-a="pessel" aria-label="Escolher a pessoa">' + ic('user', 'sm') + '<span id="hpn"></span>' + ic('down', 'sm') + '</button>'); };
      const _r = render;
      render = function () {
        _r.apply(this, arguments);
        const s = selP(), n = $('#hpn'); if (n) n.textContent = s ? s.name : 'Família';
        if (NAV.page === 'exdia' || NAV.page === 'bio') $('#ttl').textContent = PAGES[NAV.page];
        if (NAV.tab === 'calendario' && NAV.cal === 'registro' && !NAV.page && !NAV.rid) { const rb = $('#top .hreg'); if (rb) rb.setAttribute('aria-pressed', 'true'); }
      };
    }
  };

  const css = document.createElement('style');
  css.textContent = [
    '.hpes{display:flex;align-items:center;gap:4px;height:40px;padding:0 8px 0 10px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-weight:700;font-size:.85rem;cursor:pointer;max-width:120px}.hpes span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#top .hbtns{gap:6px}#top h1{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '@media (max-width:400px){#top h1{font-size:1.1rem}.hreg,.alvo{width:40px!important;height:40px!important}#top{gap:6px;padding:10px 12px}}',
    '.dhead{display:flex;align-items:center;gap:8px;margin:4px 0 8px}.dht{flex:1;display:flex;flex-direction:column;align-items:center}.dht span{font-size:.78rem;color:var(--muted)}',
    '.dtools{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}',
    '.wstrip{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:6px 0 10px}.wd{display:flex;flex-direction:column;align-items:center;gap:2px;background:none;border:0;cursor:pointer;color:var(--muted);font:inherit;font-size:.72rem;padding:0}',
    '.wd i{width:34px;height:34px;border-radius:50%;border:2px solid var(--line);display:grid;place-items:center;color:#fff}.wd.has i{background:color-mix(in srgb,var(--accent) 70%,var(--surface));border-color:transparent}.wd.cur i{outline:3px solid var(--accent);outline-offset:1px}.wd.cur{color:var(--ink);font-weight:700}.wd.fut i{border-style:dashed}',
    '.dsum{display:grid;grid-template-columns:repeat(4,1fr) 1.3fr;gap:4px;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:10px;margin-bottom:10px;text-align:center}.dsum small{display:block;color:var(--muted);font-size:.72rem}.dsum b{font-variant-numeric:tabular-nums;font-size:.95rem}.dsum .dk b{font-size:1.25rem;font-family:var(--font-display)}.dsum.ex{grid-template-columns:1fr}',
    '.dmeal{background:var(--surface);border:1px solid var(--line);border-radius:14px;margin-bottom:8px;overflow:hidden;padding:0 0 4px}.dmh{display:flex;align-items:center;gap:8px;padding:10px 10px 8px 12px}.dmh>b{flex:1;font-size:1.02rem}.dmh .ic{color:var(--accent)}',
    '.dmk{display:flex;flex-direction:column;align-items:flex-end;line-height:1.1}.dmk b{font-size:1.05rem;font-variant-numeric:tabular-nums}.dmk small{font-size:.7rem;color:var(--muted)}.dadd{color:var(--accent);flex:none}',
    '.dmm{display:flex;align-items:center;width:100%;gap:6px;background:var(--soft);border:0;border-top:1px solid var(--line);padding:6px 10px 6px 12px;font:inherit;color:var(--ink);cursor:pointer}.dmm .dim{flex:1}',
    '.dim{display:grid;grid-template-columns:repeat(4,1fr);font-size:.8rem;font-variant-numeric:tabular-nums;text-align:center}.dim.sm{color:var(--muted);font-size:.74rem;margin-top:2px}.dmlab{display:grid;grid-template-columns:repeat(4,1fr);font-size:.7rem;color:var(--muted);text-align:center;margin:0 44px 6px 12px}',
    '.dit{padding:8px 12px;border-top:1px solid var(--line)}.dit1{display:flex;justify-content:space-between;gap:8px;align-items:baseline}.dit1 .rlink,.dit1 b{font-weight:600;text-align:left}.dik{font-variant-numeric:tabular-nums;font-weight:700}',
    '.dit2{display:flex;align-items:center;gap:8px;margin-top:4px}.dit2 .xbtns{margin-left:auto;display:flex;gap:4px}.dit2 small{color:var(--muted);font-size:.76rem}.dpl{font-style:italic}',
    '.dgin{display:flex;align-items:center;gap:3px;color:var(--accent);font-weight:700}.dgin input{width:72px;font:inherit;font-weight:700;color:var(--accent);border:1px solid var(--line);border-radius:8px;padding:4px 6px;background:var(--bg);text-align:right}',
    '.wrow2{display:flex;gap:6px;align-items:center;padding:0 12px 8px}.wrow2 .btn{flex:1;min-width:0}.wrow2 .ginp{width:80px;flex:none;padding:6px;border:1px solid var(--line);border-radius:10px;font:inherit;background:var(--bg);color:var(--ink);text-align:right}.dmeal .pbar{margin:0 12px 8px}.dburn{display:flex;align-items:center;gap:10px;width:100%;font:inherit;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px;color:var(--ink);cursor:pointer;margin-bottom:10px}.dburn b{flex:1;text-align:left}.dburn>span{font-weight:800;color:var(--good);font-size:1.05rem}.dburn .ic{color:var(--accent)}',
    '.dres1{display:grid;grid-template-columns:1fr 96px;gap:10px;align-items:center}.dr{display:flex;justify-content:space-between;gap:8px;padding:3px 0;font-size:.88rem}.dr b{font-variant-numeric:tabular-nums}.dr.it{font-style:italic;color:var(--muted);border-top:1px solid var(--line);margin-top:3px;padding-top:5px}.dr small{color:var(--muted);font-weight:400}',
    '.grid100{display:grid;grid-template-columns:repeat(10,1fr);gap:2px}.grid100 i{aspect-ratio:1;background:var(--line);border-radius:1px}.grid100 i.on{background:var(--good)}',
    '.dnut{display:flex;align-items:center;justify-content:space-between;gap:10px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin:10px 0;padding:10px 0}.dnut svg{width:96px;height:96px;flex:none}.leg.col{flex-direction:column;gap:6px;font-size:.88rem}.dnl .dr{font-size:.84rem}',
    '.dfam summary{cursor:pointer;font-weight:700}.dfam>.card{border:0;padding:0;margin:8px 0 0}',
    '.mer,.tpr{display:flex;gap:4px;align-items:center}.mer .inp,.tpr .inp{flex:1;min-width:0;margin:0}.tpr .sel{max-width:130px;font-size:.8rem}.tpr .inp.sm{flex:0 0 58px}',
    '.mr{display:grid;grid-template-columns:52px 1fr 1fr;gap:6px;align-items:stretch;margin-bottom:6px}.mr.mh{font-size:.75rem;color:var(--muted);margin:6px 0}.mr.mh span{display:flex;align-items:center;gap:4px;justify-content:center}.mr.sun .mrd b{color:var(--accent)}',
    '.mrd{display:flex;flex-direction:column;justify-content:center;line-height:1.05}.mrd b{font-size:1.35rem;font-family:var(--font-display)}.mrd span{font-size:.72rem;color:var(--muted)}',
    '.mrc{display:flex;align-items:center;justify-content:space-between;gap:6px;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:10px 12px;font:inherit;color:var(--muted);cursor:pointer}.mrc b{color:var(--ink);font-size:1.02rem;font-variant-numeric:tabular-nums}',
    '.mrv{display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:700;font-variant-numeric:tabular-nums}.mrv small{font-weight:400;color:var(--muted);font-size:.72rem}.msum{margin-top:12px}.msal{border-top:1px solid var(--line);margin-top:6px;padding-top:8px}',
    '.bioimg{max-width:100%;border-radius:10px;border:1px solid var(--line);margin:6px 0}.hwide{width:100%;justify-content:center;padding:14px}'
  ].join('\n');
  document.head.appendChild(css);
})();
