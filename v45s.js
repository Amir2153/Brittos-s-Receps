/* ===== App 4.5 — parte S: Lista de compras por semana e por compra (itens 2 e 18 da fila do Julio) =====
   - Aba "Semana" na lista: domingo a sábado, setas ‹ › para outras semanas.
   - Compras cadastradas: principal (dia e período) e parciais (+ / −), em PD().cfg.compras.
   - Itens acrescentados à mão: semana, compra e repetição (como o Google Agenda, mais "em toda compra"). D.shop.it45.
   - "Comprar parte": ligado, ticar um item com quantidade pergunta quanto foi comprado (D.shop.part). Desligado, ticar marca tudo. */
(function () {
  const PER = ['manhã', 'tarde', 'noite'];
  const PD = () => PLAN_API.PD();
  const num = v => { const n = parseFloat(String(v == null ? '' : v).trim().replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : NaN; };
  const wsOf = d => addDays(d, -fromIso(d).getDay());
  const dayDiff = (a, b) => Math.round((fromIso(b) - fromIso(a)) / 864e5);
  function CF() { const c = PD().cfg; if (!c.compras) c.compras = { main: { wd: 5, per: 'manhã' }, parc: [] }; return c.compras; }
  function SH() { if (!D.shop.it45) D.shop.it45 = []; if (!D.shop.part) D.shop.part = {}; return D.shop; }
  function compras() { const c = CF(); return [{ id: 'm', n: 'Compra principal', wd: c.main.wd, per: c.main.per }].concat(c.parc.map((p, i) => ({ id: 'p' + i, n: 'Parcial ' + (i + 1), wd: p.wd, per: p.per }))); }
  const cDate = (ws, c) => addDays(ws, c.wd);
  const cLab = c => c.n + ' · ' + DSEM[c.wd].toLowerCase() + ' ' + c.per;
  /* sem escolha: a semana da próxima compra principal (no sábado, depois da compra de sexta, já mostra a semana seguinte) */
  function wk0() { const t = todayIso(), ws = wsOf(t); return addDays(ws, CF().main.wd) < t ? 1 : 0; }
  const weekWs = () => addDays(wsOf(todayIso()), 7 * (U.shwk == null ? wk0() : U.shwk));
  /* intervalo da lista quando a aba Semana está ligada */
  function range() {
    /* v4.7.1: a lista é sempre por semana (domingo a sábado), a semana inteira */
    const ws = weekWs();
    return { start: ws, days: 7, ws };
  }
  /* o item aparece nesta semana, em qual compra */
  function occurs(it, ws) {
    const cs = compras(), c = cs.find(x => x.id === it.c) || cs[0];
    if (ws < it.wk) return null;
    const r = it.rep || { t: 'none' };
    if (r.t === 'each') return cs.map(x => x.id);
    if (r.t === 'none') return it.wk === ws ? [c.id] : null;
    const r2 = r.t === 'custom' && r.u === 'w' ? Object.assign({}, r, { wd: [c.wd] }) : r;
    const ds = REP45.dates(cDate(it.wk, c), r2, Math.max(60, dayDiff(it.wk, ws) + 14));
    return ds.some(d => d >= ws && d <= addDays(ws, 6)) ? [c.id] : null;
  }
  const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  function wkTitle(ws) {
    const a = fromIso(ws), b = fromIso(addDays(ws, 6));
    return a.getMonth() === b.getMonth() ? a.getDate() + ' a ' + b.getDate() + ' de ' + MESES[b.getMonth()] + ' de ' + b.getFullYear()
      : a.getDate() + ' de ' + MESES[a.getMonth()] + (a.getFullYear() !== b.getFullYear() ? ' de ' + a.getFullYear() : '') + ' a ' + b.getDate() + ' de ' + MESES[b.getMonth()] + ' de ' + b.getFullYear();
  }
  function itemsOf(ws) { const out = {}; SH().it45.forEach(it => { const o = occurs(it, ws); if (o) o.forEach(cid => (out[cid] = out[cid] || []).push(it)); }); return out; }

  /* ---------- tela ---------- */
  const _pc = pageCompras;
  pageCompras = function () {
    let h = _pc.apply(this, arguments);
    if (U.shopMode === 'pantry') return h;
    const P = PD(), W = range(), sh = SH();
    /* chips: Semana + 3/7/14/30 + Comprar parte */
    h = h.replace(/<button type="button" class="chip[^"]*" data-a="shdays" data-v="\d+">[^<]*<\/button>/g, '');
    h = h.replace(/<div class="chips">(\s*<\/div>)/, '<div class="chips shch">$1');
    h = h.replace(/(<div class="chips shch">[\s\S]*?)<\/div>/, '$1<button type="button" class="chip shpart' + (sh.partMode ? ' on' : '') + '" data-a="shpart" aria-pressed="' + !!sh.partMode + '">' + ic('cart', 'sm') + ' Comprar parte</button></div>');
    let top = '';
    if (W) {
      const ws = W.ws;
      top = '<div class="card shwk"><div class="hwkn"><button type="button" class="iconb sm" data-a="shwk" data-v="-1" aria-label="Semana anterior">' + ic('left', 'sm') + '</button><b class="shwt">' + wkTitle(ws) + '<small>' + (ws === wsOf(todayIso()) ? 'Esta semana' : ws === addDays(wsOf(todayIso()), 7) ? 'Próxima semana' : ws === addDays(wsOf(todayIso()), -7) ? 'Semana passada' : 'Semana') + ' · pela Projeção e pelo Calendário</small></b><button type="button" class="iconb sm" data-a="shwk" data-v="1" aria-label="Próxima semana">' + ic('right', 'sm') + '</button></div>' +
        '<div class="shcs">' + compras().map(c => '<span class="shc"><b>' + esc(c.n) + '</b> ' + DSEM[c.wd].toLowerCase() + ' ' + dmy(cDate(ws, c)).slice(0, 5) + ', ' + c.per + '</span>').join('') + '<button type="button" class="chip" data-a="shcfg">' + ic('gear', 'sm') + ' Compras</button></div></div>';
    }
    if (W) { const miss = []; for (let i = 0; i < 7; i++) { const d = addDays(W.ws, i); if (!(window.PROJ_DAY && PROJ_DAY(d)) && !calOf(d).length) miss.push(d); }
      if (miss.length) top += '<p class="hint shmiss">' + (miss.length === 7 ? 'Esta semana ainda não tem Projeção nem receitas salvas.' : miss.length + (miss.length === 1 ? ' dia' : ' dias') + ' sem Projeção nem receitas salvas (' + miss.map(d => DSEM[fromIso(d).getDay()]).join(', ') + ').') + ' <button type="button" class="linkb" data-a="shproj" data-d="' + W.ws + '">Planejar na Projeção</button></p>'; }
    h = h.replace(/(<div class="chips shch">[\s\S]*?<\/div>)/, top + '$1');
    /* "Outros itens" vira itens por compra (com semana e repetição) */
    const ws = W ? W.ws : wsOf(todayIso()), by = itemsOf(ws);
    const row = (it, cid) => { const k = 'i|' + it.id + '|' + ws + '|' + cid;
      return '<div class="sub3"><label class="chk"><input type="checkbox" data-i="sdone" data-k="' + esc(k) + '"' + (D.shop.done[k] ? ' checked' : '') + '><span>' + esc(it.n) + (it.q ? ' <b>' + esc(it.q) + '</b>' : '') + (it.rep && it.rep.t !== 'none' ? ' <small class="hint">↻ ' + esc(REP45.label(it.rep)) + '</small>' : '') + '</span></label><button type="button" class="iconb" data-a="s45ed" data-id="' + it.id + '" aria-label="Editar">' + ic('edit', 'sm') + '</button></div>'; };
    const old = D.shop.extra.map((x, i) => '<div class="sub3"><label class="chk"><input type="checkbox" data-i="sdone" data-k="x|' + esc(x) + '"' + (D.shop.done['x|' + x] ? ' checked' : '') + '><span>' + esc(x) + '</span></label><button type="button" class="iconb" data-a="sxdel" data-i="' + i + '" aria-label="Remover">' + ic('x') + '</button></div>').join('');
    const groups = compras().map(c => { const l = by[c.id] || []; return l.length ? '<h4 class="shg">' + esc(cLab(c)) + ' · ' + dmy(cDate(ws, c)).slice(0, 5) + '</h4>' + l.map(it => row(it, c.id)).join('') : ''; }).join('');
    const card = '<div class="card"><h3>Outros itens</h3>' + (groups || old ? groups + old : '<p class="hint">Nada acrescentado para esta semana.</p>') +
      '<div class="addrow"><input id="sx" class="inp" type="text" placeholder="Item"><button type="button" class="btn" data-a="s45add">Adicionar</button></div></div>';
    h = h.replace(/<div class="card"><h3>Outros itens<\/h3>[\s\S]*?data-a="sxadd">Adicionar<\/button><\/div><\/div>/, card);
    setTimeout(paintPart, 0);
    return h;
  };
  function paintPart() {
    const sh = SH(); $$('input[data-i="sdone"][data-k^="a|"]').forEach(i => { const p = sh.part[i.dataset.k.slice(2)]; if (!p) return; const shl = i.closest('.shl') || i.closest('label'); if (!shl || shl.querySelector('.shpt')) return;
      const s = document.createElement('small'); s.className = 'shpt'; s.textContent = 'Comprado ' + qfmt(p.v, p.u) + ' de ' + qfmt(p.of, p.u) + (p.of > p.v ? ' · falta ' + qfmt(p.of - p.v, p.u) : ''); shl.appendChild(s); });
  }
  const qfmt = (v, u) => (window.PLAN_API && PLAN_API.qfmt ? PLAN_API.qfmt(v, u) : nf0.format(v) + ' ' + u);

  ACT.shproj = function (b) { if (window.PROJ_GO) PROJ_GO(b.dataset.d); nav({ tab: 'calendario', cal: 'projecao', page: null, rid: null }, true); };
  ACT.shwk = function (b) { U.shwk = (U.shwk == null ? wk0() : U.shwk) + (+b.dataset.v); rerender(); };
  const _sd = ACT.shdays; ACT.shdays = function (b) { if (b.dataset.v === 'w') { PD().cfg.shop = 'w'; U.shwk = null; save(); rerender(); return; } return _sd.apply(this, arguments); };
  ACT.shpart = function () { const sh = SH(); sh.partMode = !sh.partMode; save(); rerender(); toast(sh.partMode ? 'Comprar parte ligado: ticar um item pergunta quanto você comprou.' : 'Comprar parte desligado: ticar marca o item inteiro.'); };

  /* ticar com "Comprar parte" */
  const _sdone = INP.sdone;
  INP.sdone = function (t) {
    const k = t.dataset.k || '', sh = SH();
    if (/^a\|/.test(k)) {
      const ak = k.slice(2);
      if (!t.checked && sh.part[ak]) delete sh.part[ak];
      if (t.checked && sh.partMode) {
        const S2 = window.SD45 ? SD45() : null, a = S2 && S2.items.find(x => x.k === ak);
        const need = a ? (a.falta > 1e-6 ? a.falta : a.v) : 0;
        if (a && need > 0 && !(a.u === 'un' && need <= 1)) { t.checked = false; setOv({ k: 'shpart', ak, n: a.n, u: a.u, of: need, v: sh.part[ak] ? sh.part[ak].v : '' }); return; }
      }
    }
    return _sdone.apply(this, arguments);
  };
  function partSheet(o) {
    const big = o.u === 'g' ? ['kg', 1000] : o.u === 'ml' ? ['l', 1000] : null;
    return sheet('Comprar parte · ' + o.n, '<p>A lista pede <b>' + esc(qfmt(o.of, o.u)) + '</b>.</p><label class="lab" for="sppv">Quanto você comprou</label><div class="addrow"><input id="sppv" class="inp" type="text" inputmode="decimal" value="' + (o.v ? String(o.v).replace('.', ',') : '') + '" autocomplete="off"><div class="seg mini"><button type="button" data-a="sppu" data-v="1" aria-pressed="' + (!o.big) + '">' + (o.u === 'un' ? 'un.' : o.u) + '</button>' + (big ? '<button type="button" data-a="sppu" data-v="' + big[1] + '" aria-pressed="' + (!!o.big) + '">' + big[0] + '</button>' : '') + '</div></div>' +
      '<div class="chips">' + [0.25, 0.5, 0.75, 1].map(f => '<button type="button" class="chip" data-a="sppf" data-v="' + f + '">' + (f === 1 ? 'Tudo' : nf0.format(f * 100) + '%') + '</button>').join('') + '</div>' +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="sppok">Salvar</button><button type="button" class="btn" data-a="ovx">Cancelar</button></div><p class="hint">Fica marcado como comprado só quando chegar ao total. O que falta continua na lista.</p>', true);
  }
  ACT.sppu = function (b) { const o = U.ov, v = ($('#sppv') || {}).value; o.big = b.dataset.v !== '1'; renderOv(); if ($('#sppv')) $('#sppv').value = v; };
  ACT.sppf = function (b) { const o = U.ov, v = o.of * (+b.dataset.v); $('#sppv').value = String(Math.round((o.big ? v / 1000 : v) * 100) / 100).replace('.', ','); };
  ACT.sppok = function () {
    const o = U.ov, sh = SH(); let v = num(($('#sppv') || {}).value); if (!(v > 0)) { toast('Digite quanto comprou.'); return; } if (o.big) v *= 1000;
    sh.part[o.ak] = { v, u: o.u, of: o.of, d: todayIso() };
    if (v >= o.of - 1e-6) D.shop.done['a|' + o.ak] = true; else delete D.shop.done['a|' + o.ak];
    save(); U.ov = null; rerender();
  };

  /* ---------- acrescentar item (semana, compra, repetição) ---------- */
  function itemSheet(o) {
    const cs = compras(), ws0 = wsOf(todayIso()), wks = [];
    for (let i = -1; i < 9; i++) wks.push(addDays(ws0, 7 * i));
    return sheet(o.id ? 'Editar item da lista' : 'Item na lista de compras',
      '<div class="agrow"><label><small>Item</small><input id="s45n" class="inp" value="' + esc(o.n || '') + '" placeholder="ex.: papel-toalha"></label><label><small>Quantidade (opcional)</small><input id="s45q" class="inp" value="' + esc(o.q || '') + '" placeholder="ex.: 2 pacotes"></label></div>' +
      '<label class="lab" for="s45w">Semana</label><select id="s45w" class="inp">' + wks.map(w => '<option value="' + w + '"' + (w === o.wk ? ' selected' : '') + '>' + (w === ws0 ? 'Esta semana · ' : '') + dmy(w).slice(0, 5) + ' a ' + dmy(addDays(w, 6)).slice(0, 5) + '</option>').join('') + '</select>' +
      '<label class="lab">Em qual compra</label><div class="chips">' + cs.map(c => '<button type="button" class="chip' + (o.c === c.id ? ' on' : '') + '" data-a="s45c" data-v="' + c.id + '">' + esc(cLab(c)) + '</button>').join('') + '</div>' +
      REP45.html(o.rep, 's45', [['each', 'Em toda compra']]) +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="s45ok">' + ic('check', 'sm') + ' Salvar</button>' + (o.id ? '<button type="button" class="btn" data-a="s45del">' + ic('trash', 'sm') + ' Tirar da lista</button>' : '') + '<button type="button" class="btn" data-a="ovx">Cancelar</button></div>' +
      '<p class="hint">Repetir: a cada 15 dias = Personalizado › a cada 2 semanas. "Em toda compra" põe o item na principal e nas parciais.</p>');
  }
  function keep() { const o = U.ov; if (!o || o.k !== 's45') return; const g = id => ($('#' + id) || {}).value; if (g('s45n') != null) o.n = g('s45n'); if (g('s45q') != null) o.q = g('s45q'); if (g('s45w') != null) o.wk = g('s45w'); }
  function openItem(it, n) {
    const W = range();
    const o = Object.assign({ k: 's45', n: n || '', q: '', wk: W ? W.ws : wsOf(todayIso()), c: 'm' }, it ? JSON.parse(JSON.stringify(it)) : {}, { repc: 's45' });
    if (!o.rep) o.rep = REP45.make(); o.rep_s45 = o.rep;
    setOv(o);
  }
  ACT.s45add = function () { const v = (($('#sx') || {}).value || '').trim(); openItem(null, v); };
  ACT.s45ed = function (b) { const it = SH().it45.find(x => x.id === b.dataset.id); if (it) openItem(it); };
  ACT.s45c = function (b) { keep(); U.ov.c = b.dataset.v; renderOv(); };
  ACT.s45ok = function () {
    keep(); const o = U.ov; if (!String(o.n || '').trim()) { toast('Digite o item.'); return; }
    if (o.rep && o.rep.t === 'custom' && o.rep.u === 'w') { const c = compras().find(x => x.id === o.c) || compras()[0]; o.rep.wd = [c.wd]; }
    const sh = SH(), it = { id: o.id || 'si' + Date.now().toString(36), n: o.n.trim(), q: (o.q || '').trim(), wk: o.wk, c: o.c, rep: o.rep, at: Date.now() };
    const i = sh.it45.findIndex(x => x.id === it.id); if (i >= 0) sh.it45[i] = it; else sh.it45.push(it);
    save(); U.ov = null;
    if (NAV.page !== 'compras') nav({ tab: 'inicio', page: 'compras', rid: null, alvo: null }, true); else rerender();
    toast(it.n + ' na lista' + (it.rep && it.rep.t !== 'none' ? ', ' + REP45.label(it.rep) : '') + '.');
  };
  ACT.s45del = function () { const sh = SH(), id = U.ov.id; sh.it45 = sh.it45.filter(x => x.id !== id); Object.keys(D.shop.done).forEach(k => { if (k.indexOf('i|' + id + '|') === 0) delete D.shop.done[k]; }); save(); U.ov = null; rerender(); };

  /* ---------- configurar compras ---------- */
  function cfgSheet(o) {
    const c = o.c, line = (x, i) => '<div class="shcf"><b>' + (i < 0 ? 'Principal' : 'Parcial ' + (i + 1)) + '</b><select class="inp sm" data-i="shcf" data-x="' + i + '" data-f="wd">' + DSEM.map((d, j) => '<option value="' + j + '"' + (x.wd === j ? ' selected' : '') + '>' + d + '</option>').join('') + '</select><select class="inp sm" data-i="shcf" data-x="' + i + '" data-f="per">' + PER.map(p => '<option' + (x.per === p ? ' selected' : '') + '>' + p + '</option>').join('') + '</select>' +
      (i >= 0 ? '<button type="button" class="iconb sm" data-a="shcfm" data-v="' + i + '" aria-label="Tirar">−</button>' : '<span></span>') + '</div>';
    return sheet('Compras da semana', '<p class="hint">A compra principal e as parciais (para frescos: frutas, verduras, pão, leite). Elas aparecem na aba Semana da lista e na escolha de cada item.</p>' + line(c.main, -1) + c.parc.map(line).join('') +
      '<div class="btnrow"><button type="button" class="btn sm" data-a="shcfp">+ Compra parcial</button></div><div class="btnrow"><button type="button" class="btn pri" data-a="shcfok">Salvar</button><button type="button" class="btn" data-a="ovx">Cancelar</button></div>');
  }
  ACT.shcfg = function () { setOv({ k: 'shcfg', c: JSON.parse(JSON.stringify(CF())) }); };
  INP.shcf = function (t) { const o = U.ov, i = +t.dataset.x, x = i < 0 ? o.c.main : o.c.parc[i]; if (!x) return; x[t.dataset.f] = t.dataset.f === 'wd' ? +t.value : t.value; };
  document.addEventListener('change', e => { const t = e.target; if (t && t.dataset && t.dataset.i === 'shcf') INP.shcf(t); });
  ACT.shcfp = function () { const o = U.ov; o.c.parc.push({ wd: o.c.parc.length ? (o.c.parc[o.c.parc.length - 1].wd + 2) % 7 : 2, per: 'noite' }); renderOv(); };
  ACT.shcfm = function (b) { U.ov.c.parc.splice(+b.dataset.v, 1); renderOv(); };
  ACT.shcfok = function () { PD().cfg.compras = U.ov.c; save(); U.ov = null; rerender(); toast('Compras salvas.'); };

  const _ov = ovHTML;
  ovHTML = function () { const o = U.ov; if (o && o.k === 's45') return itemSheet(o); if (o && o.k === 'shcfg') return cfgSheet(o); if (o && o.k === 'shpart') return partSheet(o); return _ov(); };

  window.V45S = { range, keep, addItem() { openItem(null, ''); }, itemsOf, compras };
  /* a 4.5 abre a lista na aba Semana uma vez */
  const _l = window.V45 && V45.late;
  if (window.V45) V45.late = function () { try { const c = PD().cfg; if (!c.shop45) { c.shop45 = 1; c.shop = 'w'; } } catch (e) {} return _l.apply(this, arguments); };

  const st = document.createElement('style');
  st.textContent = '.shwk{padding:10px 12px}.shwk .hwkn{display:flex;align-items:center;justify-content:space-between;gap:8px}.shcs{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px;font-size:.82rem}.shc{padding:3px 8px;border-radius:999px;background:var(--soft)}' +
    '.shch{flex-wrap:wrap}.shpart.on{background:var(--accent);color:var(--accent-ink)}.shpt{display:block;color:var(--warn,#b45309);font-size:.75rem;margin-top:2px}.shg{margin:10px 0 4px;font-size:.85rem;color:var(--muted)}' +
    '.shcf{display:grid;grid-template-columns:80px 1fr 1fr 36px;gap:6px;align-items:center;margin:6px 0}';
  document.head.appendChild(st);
})();
