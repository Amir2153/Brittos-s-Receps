/* ===== App 4.8 — lista de compras: fechar compra e compras fechadas =====
   - "Fechar compra" (no topo da lista): o que está marcado sai da lista desta semana, entra na Despensa (P.buys)
     e vira uma compra guardada em D.shop.closed = [{ id, d, ws, it: [{ k, n, q, local, cost, ok }], lojas: { local: { rec, pago } }, pago }].
   - "Compras fechadas": data da compra com setas (anteriores e futuras), itens por mercado com caixinha, subtotal
     e "Enviar recibo" de cada mercado; "OK, compra paga" no fim.
   - Comprar parte: o item comprado em parte entra na Despensa com o que foi comprado e continua na lista com o que falta. */
(function () {
  const SH = () => { D.shop = D.shop || { extra: [], done: {} }; D.shop.closed = D.shop.closed || []; D.shop.closedK = D.shop.closedK || {}; D.shop.part = D.shop.part || {}; return D.shop; };
  const money = v => (window.PLAN_MONEY ? PLAN_MONEY(v) : 'RM ' + nf2.format(v));
  const qf = (v, u) => (window.PLAN_API && PLAN_API.qfmt ? PLAN_API.qfmt(v, u) : nf0.format(v) + ' ' + u);
  const newId = () => 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

  function marked() {
    const sh = SH(), S2 = window.SD45 ? SD45() : null; if (!S2) return [];
    const W = V45S.range(), CK = sh.closedK[W.ws] || {};
    return S2.items.filter(a => sh.done['a|' + a.k] && !CK[a.k]);
  }
  /* ---------- fechar ---------- */
  ACT.shclose = function () {
    const L = marked(); if (!L.length) { toast('Marque os itens comprados primeiro.'); return; }
    setOv({ k: 'shclose', n: L.length, d: todayIso() });
  };
  ACT.shcloseok = function () {
    const sh = SH(), P = PLAN_API.PD(), L = marked(), W = V45S.range(), d = ($('#scd') || {}).value || todayIso();
    const c = { id: newId(), d, ws: W.ws, it: [], lojas: {}, pago: false };
    P.buys = P.buys || []; sh.closedK[W.ws] = sh.closedK[W.ws] || {};
    L.forEach(a => {
      const part = sh.part[a.k], b = a.b1, local = b ? b.o.local : 'Sem preço';
      let q, cost = 0, buy;
      if (part && part.v > 0 && part.v < part.of) {
        q = qf(part.v, part.u); cost = b ? b.cost * part.v / Math.max(part.of, 1e-9) : 0;
        buy = { key: a.key, n: a.n, v: part.v, u: part.u, q: 1 };
      } else if (b) {
        q = b.n + ' × ' + qf(b.o.v, b.o.u); cost = b.cost; buy = { key: a.key, n: a.n, v: b.o.v, u: b.o.u, q: b.n };
        sh.closedK[W.ws][a.k] = c.id;
      } else {
        const need = a.falta > 1e-6 ? a.falta : a.v; q = qf(need, a.u); buy = { key: a.key, n: a.n, v: need, u: a.u, q: 1 };
        sh.closedK[W.ws][a.k] = c.id;
      }
      P.buys.push(Object.assign(buy, { d, local, raw: 0, cur: 'RM', at: Date.now(), cid: c.id }));
      c.it.push({ k: a.k, n: a.n, q, local, cost: Math.round(cost * 100) / 100, ok: false });
      delete sh.done['a|' + a.k]; delete sh.part[a.k];
      if (!c.lojas[local]) c.lojas[local] = { rec: null, pago: false };
    });
    sh.closed.push(c); sh.closed.sort((x, y) => (x.d < y.d ? -1 : x.d > y.d ? 1 : 0));
    save(); U.ov = null; U.shCl = c.id; rerender();
    toast(L.length + (L.length === 1 ? ' item foi' : ' itens foram') + ' para a compra de ' + dmy(d) + '. Veja em Compras fechadas.');
  };
  function closeSheet(o) {
    return sheet('Fechar compra', '<p>' + o.n + (o.n === 1 ? ' item marcado sai' : ' itens marcados saem') + ' da lista desta semana e ' + (o.n === 1 ? 'vai' : 'vão') + ' para a Despensa. Itens comprados em parte continuam na lista com o que falta.</p>' +
      '<label class="pfl"><small>Data da compra</small><input id="scd" class="inp" type="date" value="' + o.d + '"></label>' +
      '<div class="btnrow"><button type="button" class="btn pri" data-a="shcloseok">' + ic('check', 'sm') + ' Fechar compra</button><button type="button" class="btn" data-a="ovx">Cancelar</button></div>');
  }

  /* ---------- compras fechadas ---------- */
  ACT.shclosed = function () { U.shopMode = 'closed'; const l = SH().closed; if (!U.shCl && l.length) U.shCl = pickNear(l).id; rerender(); };
  ACT.shback = function () { U.shopMode = 'list'; rerender(); };
  const pickNear = l => { const t = todayIso(); return l.filter(c => c.d <= t).slice(-1)[0] || l[0]; };
  ACT.shcnav = function (b) { const l = SH().closed, i = l.findIndex(c => c.id === U.shCl), j = Math.max(0, Math.min(l.length - 1, i + (+b.dataset.v))); if (l[j]) U.shCl = l[j].id; rerender(); };
  /* v4.8.2: no mercado, cada item recebe quantidade (bq) e preço por unidade (bp); só tica com os dois, e o total do carrinho sobe na barra fixa */
  const num = v => { const n = parseFloat(String(v == null ? '' : v).replace(/\s/g, '').replace(',', '.')); return n > 0 ? n : 0; };
  const valid = x => num(x.bq) > 0 && num(x.bp) > 0;
  const paid = x => valid(x) ? num(x.bq) * num(x.bp) : 0;
  function sums(c, loc) { const its = loc ? c.it.filter(x => x.local === loc) : c.it; let tot = 0, cart = 0, falta = 0, n = 0, xn = 0, xv = 0;
    its.forEach(x => { if (x.extra) { xn++; if (x.ok && valid(x)) xv += paid(x); } else tot += x.cost || 0; if (x.ok && valid(x)) { cart += paid(x); n++; } else if (!x.extra) falta += x.cost || 0; }); return { tot, cart, falta, n, all: its.length, xn, xv }; }
  /* v4.8.3: item de última hora na compra fechada (fica em vermelho e soma numa linha própria da barra) */
  ACT.shcadd = function (b) {
    const c = SH().closed.find(x => x.id === b.dataset.c); if (!c) return; const box = b.closest('.shcadd'), ni = box.querySelector('.shcan'), li = box.querySelector('.shcal');
    const n = (ni && ni.value || '').trim(), loc = (b.dataset.l || (li && li.value) || '').trim() || 'Outro mercado';
    if (!n) { toast('Escreva o nome do item.'); if (ni) ni.focus(); return; }
    c.it.push({ k: 'x|' + newId(), n: n.charAt(0).toUpperCase() + n.slice(1), q: '', local: loc, cost: 0, extra: 1 }); save(); rerender(); toast(n + ' adicionado em ' + loc + '. Coloque a quantidade e o valor para ticar.');
  };
  ACT.shcxdel = function (b) { const c = SH().closed.find(x => x.id === b.dataset.c); if (!c) return; const i = +b.dataset.n; if (c.it[i] && c.it[i].extra) { c.it.splice(i, 1); save(); rerender(); } };
  function updLive(c, t) {
    const row = t.closest('.shci2'), x = c.it[+t.dataset.n], ok = valid(x);
    if (row) { const cb = row.querySelector('input[type=checkbox]'); if (cb) { cb.disabled = !ok; if (!ok && cb.checked) cb.checked = false; } const lt = row.querySelector('.shclt'); if (lt) lt.textContent = ok ? money(paid(x)) : ''; row.classList.toggle('done', !!x.ok); }
    const S = sums(c), set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    set('shcb1', money(S.tot)); set('shcb2', money(S.cart)); set('shcbx', money(S.xv)); set('shcbxn', S.xn + (S.xn === 1 ? ' item' : ' itens')); set('shcb3', money(S.falta)); set('shcb2n', S.n + ' de ' + S.all);
    const sb = document.querySelector('.shsubv[data-l="' + CSS.escape(x.local) + '"]'); if (sb) { const L = sums(c, x.local); sb.textContent = money(L.cart) + ' de ' + money(L.tot); }
  }
  function onNum(t, f) { const c = SH().closed.find(x => x.id === t.dataset.c); if (!c) return; const x = c.it[+t.dataset.n]; if (!x) return; x[f] = t.value; if (x.ok && !valid(x)) x.ok = false; save(); updLive(c, t); }
  INP.shcq = t => onNum(t, 'bq');
  INP.shcp = t => onNum(t, 'bp');
  INP.shcok = function (t) { const c = SH().closed.find(x => x.id === t.dataset.c); if (!c) return; const it = c.it[+t.dataset.n]; if (!it) return;
    if (t.checked && !valid(it)) { t.checked = false; toast('Coloque a quantidade e o valor antes de ticar.'); return; }
    it.ok = t.checked; save(); updLive(c, t); };
  ACT.shcall = function (b) { const c = SH().closed.find(x => x.id === b.dataset.c); if (!c) return; const its = c.it.filter(x => x.local === b.dataset.l), can = its.filter(valid), on = !can.length || !can.every(x => x.ok);
    if (on && !can.length) { toast('Coloque a quantidade e o valor dos itens antes de ticar.'); return; }
    can.forEach(x => { x.ok = on; }); if (!on) its.forEach(x => { x.ok = false; }); save(); rerender(); if (on && can.length < its.length) toast((its.length - can.length) + ' sem quantidade ou valor ficaram sem ticar.'); };
  ACT.shcpay = function (b) { const c = SH().closed.find(x => x.id === b.dataset.c); if (!c) return; c.pago = !c.pago; if (c.pago) Object.keys(c.lojas).forEach(l => { c.lojas[l].pago = true; }); save(); rerender(); toast(c.pago ? 'Compra salva como paga.' : 'Compra reaberta.'); };
  ACT.shcdel = function (b) {
    const sh = SH(), i = sh.closed.findIndex(x => x.id === b.dataset.c); if (i < 0) return; const c = sh.closed[i];
    if (!b.dataset.ok) { b.dataset.ok = '1'; b.textContent = 'Toque de novo para desfazer'; return; }
    const P = PLAN_API.PD(); P.buys = (P.buys || []).filter(x => x.cid !== c.id);
    Object.keys(sh.closedK).forEach(ws => { Object.keys(sh.closedK[ws]).forEach(k => { if (sh.closedK[ws][k] === c.id) delete sh.closedK[ws][k]; }); });
    sh.closed.splice(i, 1); U.shCl = sh.closed.length ? pickNear(sh.closed).id : null; save(); rerender(); toast('Compra desfeita: os itens voltaram para a lista.');
  };
  /* recibo: foto reduzida (JPEG) ou PDF pequeno, guardado com a compra (vai para a família pelo Espelho) */
  INP.shrec = function (t) {
    const f = t.files && t.files[0], c = SH().closed.find(x => x.id === t.dataset.c), l = t.dataset.l; if (!f || !c) return;
    const done = url => { c.lojas[l] = c.lojas[l] || {}; c.lojas[l].rec = { name: f.name, at: todayIso(), url }; save(); rerender(); toast('Recibo de ' + l + ' guardado.'); };
    if (/^image\//.test(f.type)) {
      const rd = new FileReader(); rd.onload = () => { const im = new Image(); im.onload = () => { const s = Math.min(1, 1100 / Math.max(im.width, im.height)), cv = document.createElement('canvas'); cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); done(cv.toDataURL('image/jpeg', 0.6)); }; im.src = rd.result; }; rd.readAsDataURL(f);
    } else if (f.size <= 400 * 1024) { const rd = new FileReader(); rd.onload = () => done(rd.result); rd.readAsDataURL(f); }
    else { c.lojas[l] = c.lojas[l] || {}; c.lojas[l].rec = { name: f.name, at: todayIso(), url: '' }; save(); rerender(); toast('PDF grande: guardei só o nome. Para guardar o recibo, mande uma foto.'); }
  };
  ACT.shrecv = function (b) { const c = SH().closed.find(x => x.id === b.dataset.c), r = c && c.lojas[b.dataset.l] && c.lojas[b.dataset.l].rec; if (!r || !r.url) return; const w = window.open(); if (w) w.document.write(/^data:image/.test(r.url) ? '<img src="' + r.url + '" style="max-width:100%">' : '<iframe src="' + r.url + '" style="border:0;width:100%;height:100vh"></iframe>'); };
  ACT.shrecdel = function (b) { const c = SH().closed.find(x => x.id === b.dataset.c); if (c && c.lojas[b.dataset.l]) { c.lojas[b.dataset.l].rec = null; save(); rerender(); } };

  function closedHTML() {
    const sh = SH(), l = sh.closed;
    let h = '<div class="btnrow"><button type="button" class="btn" data-a="shback">' + ic('left', 'sm') + ' Voltar para a lista</button></div>';
    if (!l.length) return h + '<p class="empty">Nenhuma compra fechada ainda. Na lista, marque o que comprou e toque em Fechar compra.</p>';
    let c = l.find(x => x.id === U.shCl); if (!c) { c = pickNear(l); U.shCl = c.id; }
    const i = l.indexOf(c), t = todayIso();
    h += '<div class="card shwk"><div class="hwkn"><button type="button" class="iconb sm" data-a="shcnav" data-v="-1"' + (i ? '' : ' disabled') + ' aria-label="Compra anterior">' + ic('left', 'sm') + '</button><b class="shwt">Compra de ' + esc(dlong(c.d)) +
      '<small>' + (i + 1) + ' de ' + l.length + (c.d > t ? ' · futura' : '') + (c.pago ? ' · paga' : ' · a conferir') + '</small></b><button type="button" class="iconb sm" data-a="shcnav" data-v="1"' + (i < l.length - 1 ? '' : ' disabled') + ' aria-label="Próxima compra">' + ic('right', 'sm') + '</button></div></div>';
    const by = {}; c.it.forEach((x, n) => { (by[x.local] = by[x.local] || []).push(Object.assign({ n2: n }, x)); });
    const S = sums(c);
    h += '<div class="shcbar" id="shcbar"><div class="shh"><span>Total da lista</span><b id="shcb1">' + money(S.tot) + '</b></div>' +
      (S.xn ? '<div class="shh shcbx"><span>Adicionados de última hora <small id="shcbxn">' + S.xn + (S.xn === 1 ? ' item' : ' itens') + '</small></span><b id="shcbx">' + money(S.xv) + '</b></div>' : '') +
      '<div class="shh shcb2"><span>No carrinho <small id="shcb2n">' + S.n + ' de ' + S.all + '</small></span><b id="shcb2">' + money(S.cart) + '</b></div>' +
      '<div class="shh"><span>Falta comprar</span><b id="shcb3">' + money(S.falta) + '</b></div></div>' + (window.SHCAT ? SHCAT.sortSeg() : '');
    const row = x => { const ok = valid(x), dis = !ok;
      return '<div class="shci2' + (x.ok ? ' done' : '') + (x.extra ? ' shxtra' : '') + '"><label class="chk shci"><input type="checkbox" data-i="shcok" data-c="' + c.id + '" data-n="' + x.n2 + '"' + (x.ok ? ' checked' : '') + (dis ? ' disabled' : '') + '><span>' + esc(x.n) + ' <small>' + esc(x.q) + (x.cost ? ' · est. ' + money(x.cost) : '') + (x.extra ? 'última hora' : '') + '</small></span></label>' + (x.extra ? '<button type="button" class="iconb sm" data-a="shcxdel" data-c="' + c.id + '" data-n="' + x.n2 + '" aria-label="Tirar ' + esc(x.n) + '">' + ic('x', 'sm') + '</button>' : '') +
        '<div class="shcin"><input class="inp" type="text" inputmode="decimal" data-i="shcq" data-c="' + c.id + '" data-n="' + x.n2 + '" value="' + esc(x.bq || '') + '" placeholder="Qtd" aria-label="Quantidade de ' + esc(x.n) + '"><span>×</span><input class="inp" type="text" inputmode="decimal" data-i="shcp" data-c="' + c.id + '" data-n="' + x.n2 + '" value="' + esc(x.bp || '') + '" placeholder="RM/un" aria-label="Valor da unidade de ' + esc(x.n) + '"><b class="shclt">' + (ok ? money(paid(x)) : '') + '</b></div></div>'; };
    let tot = 0;
    Object.keys(by).sort((a, b) => a.localeCompare(b, 'pt-BR')).forEach(loc => {
      const its = by[loc], L = sums(c, loc), sub = L.tot, Lj = c.lojas[loc] || {}, rec = Lj.rec; tot += sub;
      h += '<div class="card shcl"><div class="shh"><b>' + esc(loc) + '</b><button type="button" class="chip' + (its.every(x => x.ok) ? ' on' : '') + '" data-a="shcall" data-c="' + c.id + '" data-l="' + esc(loc) + '">' + ic('check', 'sm') + ' Marcar todos</button></div>' +
        (window.SHGRP ? SHGRP(its, x => x.n, null, row) : its.map(row).join('')) +
        '<div class="addrow shcadd"><input class="inp shcan" type="text" placeholder="Adicionar item em ' + esc(loc) + '" aria-label="Item de última hora em ' + esc(loc) + '"><button type="button" class="btn sm" data-a="shcadd" data-c="' + c.id + '" data-l="' + esc(loc) + '">' + ic('plus', 'sm') + ' Adicionar</button></div>' +
        '<div class="shh shsub"><span>Subtotal ' + esc(loc) + ' <small>no carrinho de estimado</small></span><b class="shsubv" data-l="' + esc(loc) + '">' + money(L.cart) + ' de ' + money(sub) + '</b></div>' +
        '<div class="btnrow">' + (rec ? '<button type="button" class="btn sm" data-a="shrecv" data-c="' + c.id + '" data-l="' + esc(loc) + '"' + (rec.url ? '' : ' disabled') + '>' + ic('file', 'sm') + ' Recibo de ' + esc(loc) + ' (' + dmy(rec.at).slice(0, 5) + ')</button><button type="button" class="btn sm" data-a="shrecdel" data-c="' + c.id + '" data-l="' + esc(loc) + '">Trocar</button>'
          : '<label class="btn sm pri">' + ic('up', 'sm') + ' Enviar recibo de ' + esc(loc) + '<input type="file" accept="image/*,application/pdf" data-i="shrec" data-c="' + c.id + '" data-l="' + esc(loc) + '" hidden></label>') + '</div></div>';
    });
    const locs = Object.keys(by);
    h += '<div class="card"><h3>' + ic('plus', 'sm') + ' Adicionar item de última hora</h3><div class="addrow shcadd"><input class="inp shcan" type="text" placeholder="Item"><input class="inp shcal" type="text" list="shcdl" placeholder="Mercado" value="' + esc(locs[0] || '') + '"><datalist id="shcdl">' + locs.map(l => '<option value="' + esc(l) + '">').join('') + '</datalist><button type="button" class="btn" data-a="shcadd" data-c="' + c.id + '">Adicionar</button></div><p class="hint">Entra em vermelho no mercado escolhido e soma na linha "Adicionados de última hora" lá em cima.</p></div>';
    const nOk = c.it.filter(x => x.ok).length;
    h += '<div class="card shtot"><div class="shh"><b>Total estimado</b><b>' + money(tot) + '</b></div><div class="shh"><span>Pago no carrinho</span><b>' + money(S.cart) + '</b></div><p class="hint">' + nOk + ' de ' + c.it.length + ' itens no carrinho. Para ticar um item, coloque a quantidade e o valor da unidade. A estimativa vem do arquivo de preços; o recibo de cada mercado fica guardado aqui.</p>' +
      '<div class="btnrow"><button type="button" class="btn ' + (c.pago ? '' : 'pri') + '" data-a="shcpay" data-c="' + c.id + '">' + ic('check', 'sm') + (c.pago ? ' Paga (reabrir)' : ' OK, compra paga') + '</button><button type="button" class="btn" data-a="shcdel" data-c="' + c.id + '">Desfazer esta compra</button></div></div>';
    return h;
  }

  const _ov = ovHTML;
  ovHTML = function () { const o = U.ov; if (o && o.k === 'shclose') return closeSheet(o); return _ov(); };
  const _pc = pageCompras;
  pageCompras = function () {
    if (U.shopMode === 'closed') return closedHTML();
    let h = _pc.apply(this, arguments);
    if (U.shopMode === 'pantry') return h;
    const n = marked().length, nc = SH().closed.length;
    const bar = '<div class="btnrow shclb"><button type="button" class="btn' + (n ? ' pri' : '') + '" data-a="shclose"' + (n ? '' : ' disabled') + '>' + ic('cart', 'sm') + ' Fechar compra' + (n ? ' (' + n + ')' : '') + '</button>' +
      (nc ? '<button type="button" class="btn" data-a="shclosed">' + ic('check', 'sm') + ' Compras fechadas (' + nc + ')</button>' : '') + '</div>';
    return h.replace(/(<div class="card shwk">)/, bar + '$1');
  };
  /* marcar/desmarcar atualiza o contador do botão */
  const _sd = INP.sdone;
  INP.sdone = function () { const r = _sd.apply(this, arguments); try { const b = document.querySelector('[data-a="shclose"]'); if (b) { const n = marked().length; b.disabled = !n; b.classList.toggle('pri', !!n); b.innerHTML = ic('cart', 'sm') + ' Fechar compra' + (n ? ' (' + n + ')' : ''); } } catch (e) {} return r; };

  const st = document.createElement('style');
  st.textContent = '.shclb{margin:0 0 10px}.shrh{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}.shrh h3{margin:0}.shhr{display:flex;align-items:center;gap:8px}.chip.shall{font-size:.75rem}' +
    '.shcl .shci{display:flex;align-items:center;gap:8px}.shcl .shci span{flex:1}.shcl .shci.done span{text-decoration:line-through;opacity:.6}.shcl .shci small{color:var(--muted)}.shxtra .shci span,.shxtra .shci small{color:var(--bad,#c62828)}.shci2.shxtra .shci{flex:1}.shci2.shxtra{display:flex;flex-wrap:wrap;align-items:center}.shci2.shxtra .shcin{flex-basis:100%}.shcbar .shcbx{color:var(--bad,#c62828)}.shcadd{display:flex;gap:6px;margin:8px 0 2px}.shcadd .inp{flex:1;min-width:0}.shci2{border-bottom:1px solid var(--line);padding:4px 0 6px}.shci2.done .shclt{color:var(--muted);text-decoration:line-through}.shci2.done .shci span{text-decoration:line-through;opacity:.6}.shcin{display:flex;align-items:center;gap:6px;padding-left:30px}.shcin .inp{width:5.2em;padding:6px 8px;min-height:0}.shcin .shclt{margin-left:auto;white-space:nowrap}.shcl .shci input:disabled{opacity:.35}' +
    '.shcbar{position:sticky;top:var(--toph,56px);z-index:15;background:var(--surface,#fff);border:1px solid var(--line);border-radius:12px;padding:8px 12px;margin:0 0 10px;box-shadow:0 4px 10px rgba(0,0,0,.08)}.shcbar .shh{display:flex;justify-content:space-between;padding:2px 0}.shcbar .shcb2{font-size:1.05rem;color:var(--ok,#1b7f3b)}.shcbar small{color:var(--muted);font-weight:400}' +
    '.shsub{border-top:1px solid var(--line);margin-top:6px;padding-top:6px}';
  document.head.appendChild(st);
})();
